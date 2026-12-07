from __future__ import annotations

import asyncio
import json
import logging
import os
import shlex
import tempfile
from collections.abc import Awaitable, Callable
from pathlib import Path

from backend.usb_manager import TOOLS_DIR, UsbManager, locate_adb, parse_devices

BACKUP_PATH = Path(__file__).resolve().parent / '.cache' / 'tablet_eco_backup.json'
GLOBAL_KEYS = ('wifi_on', 'bluetooth_on', 'zen_mode', 'auto_sync')
REFRESH_KEYS = ('system:min_refresh_rate', 'system:peak_refresh_rate',
                'secure:user_refresh_rate', 'system:hw_screen_refresh_rate')
AdbRunner = Callable[..., Awaitable[str | None]]
LOG = logging.getLogger(__name__)


class TabletPowerManager:
    def __init__(self, backup_path: Path | None = None, adb_runner: AdbRunner = UsbManager._adb) -> None:
        self.backup_path = BACKUP_PATH if backup_path is None else backup_path
        self._adb = adb_runner
        self._lock = asyncio.Lock()

    def _load(self) -> dict[str, dict]:
        try:
            data = json.loads(self.backup_path.read_text(encoding='utf-8'))
        except FileNotFoundError:
            return {}
        # Do not treat a damaged backup as missing and overwrite the originals.
        if not isinstance(data, dict) or any(not isinstance(entry, dict) for entry in data.values()):
            raise ValueError('Invalid tablet eco backup')
        return data

    def _save(self, backups: dict[str, dict]) -> None:
        self.backup_path.parent.mkdir(parents=True, exist_ok=True)
        temp_path = None
        try:
            with tempfile.NamedTemporaryFile(mode='w', encoding='utf-8', delete=False,
                                             dir=self.backup_path.parent) as file:
                temp_path = Path(file.name)
                json.dump(backups, file, ensure_ascii=False)
                file.flush()
                os.fsync(file.fileno())
            os.replace(temp_path, self.backup_path)
        finally:
            if temp_path is not None:
                temp_path.unlink(missing_ok=True)

    def has_backup(self, serial: str) -> bool:
        return serial in self._load()

    async def apply_eco(self, executable: Path, serial: str) -> tuple[bool, list[str]]:
        async with self._lock:
            return await self._apply_eco(executable, serial)

    async def _apply_eco(self, executable: Path, serial: str) -> tuple[bool, list[str]]:
        async def shell(*args: str) -> str | None:
            return await self._adb(executable, '-s', serial, 'shell', *args)

        async def change(*args: str) -> str | None:
            # UsbManager runs ADB in a thread. Don't let shutdown restoration
            # race an eco mutation whose subprocess is still running.
            task = asyncio.create_task(shell(*args))
            try:
                return await asyncio.shield(task)
            except asyncio.CancelledError:
                await task
                raise

        backups = self._load()
        if serial not in backups:
            originals = {}
            refresh_rates = {}
            for ns, key in [('global', key) for key in GLOBAL_KEYS] + [key.split(':') for key in REFRESH_KEYS]:
                value = await shell('settings', 'get', ns, key)
                if value is None:
                    # An ADB failure is not the same as Android's unset value.
                    # Retry on the next poll rather than mutate without a backup.
                    return False, []
                value = value.strip()
                if ns == 'global':
                    originals[key] = None if value in ('', 'null') else value
                else:
                    refresh_rates[f'{ns}:{key}'] = None if value in ('', 'null') else value
            backups[serial] = {**originals, 'refresh_rates': refresh_rates, 'touched_refresh_keys': []}
            self._save(backups)

        backup = backups[serial]
        if backup.pop('restored_globals', None):
            # A new eco cycle can mutate these settings again; retain their originals.
            self._save(backups)
        summary = []
        if await change('am', 'kill-all') is not None:
            summary.append('已清理后台缓存')
        dnd = await change('cmd', 'notification', 'set_dnd', 'priority')
        if dnd is not None or await change('settings', 'put', 'global', 'zen_mode', '1') is not None:
            summary.append('已开启勿扰')

        refresh_keys = ['system:peak_refresh_rate', 'system:min_refresh_rate']
        hw_rate = backup['refresh_rates'].get('system:hw_screen_refresh_rate')
        try:
            if hw_rate is not None and float(hw_rate) > 60:
                refresh_keys.append('system:hw_screen_refresh_rate')
        except ValueError:
            pass
        touched = list(backup.get('touched_refresh_keys', []))
        pending = list(backup.get('pending_refresh_keys', []))
        refresh_applied = False
        for name in refresh_keys:
            ns, key = name.split(':')
            # Journal before writing: a crash between ADB and the next save
            # must not lose the fact that this setting may have changed.
            previously_pending = name in pending
            if name not in touched and not previously_pending:
                pending.append(name)
                backup['pending_refresh_keys'] = pending
                self._save(backups)
            if await change('settings', 'put', ns, key, '60') is not None:
                refresh_applied = True
                if name not in touched:
                    touched.append(name)
                if name in pending:
                    pending.remove(name)
            elif name in pending and not previously_pending:
                # A known failure shouldn't add a key to the restore set.
                pending.remove(name)
            backup['touched_refresh_keys'] = touched
            if not pending:
                backup.pop('pending_refresh_keys', None)
            self._save(backups)
        if refresh_applied:
            summary.append('刷新率已降至 60Hz')

        async def toggle_radio(service: str, setting_key: str, enable: bool) -> bool:
            action = 'enable' if enable else 'disable'
            if await change('svc', service, action) is not None:
                return True
            # HarmonyOS 4.2 `svc bluetooth` can exit 137 (Killed) AFTER successfully toggling the radio.
            current = await shell('settings', 'get', 'global', setting_key)
            if current is None:
                return False
            val = current.strip()
            return (val in ('1', '2')) if enable else (val == '0')

        if backup['wifi_on'] in ('1', '2') and await toggle_radio('wifi', 'wifi_on', False):
            summary.append('已暂停 Wi-Fi')
        if backup['bluetooth_on'] == '1' and await toggle_radio('bluetooth', 'bluetooth_on', False):
            summary.append('已暂停蓝牙')
        if backup['auto_sync'] != '0' and await change('settings', 'put', 'global', 'auto_sync', '0') is not None:
            summary.append('已暂停自动同步')

        backup['applied_summary'] = summary
        self._save(backups)
        return bool(summary), summary

    async def restore(self, executable: Path, serial: str) -> bool:
        async with self._lock:
            backups = self._load()
            if serial not in backups:
                return False
            backup = backups[serial]
            restored = set(backup.get('restored_globals', []))
            failed = attempted = False

            async def shell(*args: str) -> str | None:
                nonlocal attempted
                attempted = True
                return await self._adb(executable, '-s', serial, 'shell', *args)

            def record(key: str, ok: bool) -> None:
                nonlocal failed
                if ok:
                    restored.add(key)
                else:
                    failed = True

            for radio, on_values in (('wifi', ('1', '2')), ('bluetooth', ('1',))):
                key = f'{radio}_on'
                if key in restored or backup.get(key) not in on_values:
                    continue
                ok = await shell('svc', radio, 'enable') is not None
                if not ok:
                    # HarmonyOS can report exit 137 even when the radio changed state.
                    current = await shell('settings', 'get', 'global', key)
                    ok = (current or '').strip() in on_values
                record(key, ok)

            if 'zen_mode' not in restored:
                zen = backup.get('zen_mode') or '0'
                mode = {'0': 'off', '1': 'priority', '2': 'none', '3': 'alarms'}.get(zen)
                dnd_ok = mode is not None and await shell('cmd', 'notification', 'set_dnd', mode) is not None
                setting_ok = await shell('settings', 'put', 'global', 'zen_mode', shlex.quote(zen)) is not None
                record('zen_mode', dnd_ok or setting_ok)

            if 'auto_sync' not in restored and backup.get('auto_sync') != '0':
                if backup.get('auto_sync') is None:
                    result = await shell('settings', 'delete', 'global', 'auto_sync')
                else:
                    result = await shell('settings', 'put', 'global', 'auto_sync', '1')
                record('auto_sync', result is not None)

            touched = backup.get('touched_refresh_keys', [])
            pending = backup.get('pending_refresh_keys', [])
            rates = backup.get('refresh_rates', {})
            succeeded = set()
            for name in dict.fromkeys(touched + pending):
                if name not in REFRESH_KEYS or name not in rates:
                    failed = True
                    continue
                ns, key = name.split(':')
                value = rates[name]
                result = (await shell('settings', 'delete', ns, key) if value is None else
                          await shell('settings', 'put', ns, key, shlex.quote(value)))
                if result is None:
                    failed = True
                else:
                    succeeded.add(name)

            if not attempted and not failed:
                state = await self._adb(executable, '-s', serial, 'get-state')
                failed = (state or '').strip() != 'device'
            if failed:
                if restored:
                    backup['restored_globals'] = sorted(restored)
                for key in ('touched_refresh_keys', 'pending_refresh_keys'):
                    if key in backup:
                        backup[key] = [name for name in backup[key] if name not in succeeded]
                self._save(backups)
                return False
            del backups[serial]
            self._save(backups)
            return True


def restore_connected_sync(tools_dir: Path = TOOLS_DIR, backup_path: Path | None = None) -> list[str]:
    """Restore backups for authorized USB devices without starting AirDesk."""
    async def run() -> list[str]:
        executable = locate_adb(tools_dir)
        if executable is None:
            return []
        manager = TabletPowerManager(backup_path, UsbManager._adb)
        devices = parse_devices(await UsbManager._adb(executable, 'devices', '-l') or '')
        restored = []
        for serial, _ in devices:
            try:
                if await manager.restore(executable, serial):
                    restored.append(serial)
            except (OSError, ValueError):
                LOG.exception('Could not restore tablet eco backup for %s', serial)
        return restored

    return asyncio.run(run())
