from __future__ import annotations

import asyncio
import json
import logging
import os
import shutil
import subprocess
import tempfile
import zipfile
from pathlib import Path

import httpx

from backend.atomic_io import atomic_replace

TOOLS_DIR = Path(__file__).resolve().parent / 'tools'
DEVICE_CONFIG_PATH = Path(__file__).resolve().parent / '.cache' / 'usb_device.json'
LOG = logging.getLogger(__name__)
PLATFORM_TOOLS_URL = 'https://dl.google.com/android/repository/platform-tools-latest-windows.zip'
ARCHIVE_NAME = 'platform-tools-latest-windows.zip'
MAX_ARCHIVE_BYTES = 100 * 1024**2
TABLET_APP_PACKAGE = 'com.airdesk.display'
TABLET_APP_COMPONENT = f'{TABLET_APP_PACKAGE}/.MainActivity'
TABLET_APK_PATH = Path(__file__).resolve().parents[1] / 'android-shell' / 'dist' / 'AirDesk.apk'


def locate_adb(tools_dir: Path = TOOLS_DIR) -> Path | None:
    bundled = tools_dir / 'platform-tools' / 'adb.exe'
    if bundled.is_file():
        return bundled.resolve()
    if executable := shutil.which('adb.exe'):
        return Path(executable).resolve()
    return None


def parse_devices(output: str) -> list[tuple[str, str | None]]:
    devices = []
    for line in output.splitlines():
        fields = line.split()
        if len(fields) < 2 or fields[1] != 'device' or fields[0].startswith(('-', '*')):
            continue
        # This manager reports USB links, not emulators or TCP/mDNS devices.
        serial = fields[0]
        if serial.startswith('emulator-') or ':' in serial or serial.endswith('._adb-tls-connect._tcp'):
            continue
        model = next((item[6:].replace('_', ' ') for item in fields[2:] if item.startswith('model:')), None)
        devices.append((serial, model))
    return devices


class UsbManager:
    def __init__(self, port: int, tools_dir: Path = TOOLS_DIR, config_path: Path | None = None) -> None:
        self.port = port
        self.tools_dir = tools_dir
        self.config_path = config_path if config_path is not None else (
            DEVICE_CONFIG_PATH if tools_dir == TOOLS_DIR else tools_dir / 'usb_device.json'
        )
        self._check_lock = asyncio.Lock()
        self.last_serial: str | None = None
        self.last_executable: Path | None = None

    @staticmethod
    async def _adb(executable: Path, *args: str) -> str | None:
        def run():
            try:
                result = subprocess.run([str(executable), *args], capture_output=True, check=True,
                                        timeout=4, encoding='utf-8', errors='replace',
                                        creationflags=getattr(subprocess, 'CREATE_NO_WINDOW', 0))
                return result.stdout
            except (OSError, subprocess.SubprocessError):
                return None

        return await asyncio.to_thread(run)

    def _select_device(self, devices: list[tuple[str, str | None]]) -> tuple[str, str | None] | None:
        bound = os.getenv('AIRDESK_DEVICE_SERIAL', '').strip()
        if not bound:
            try:
                data = json.loads(self.config_path.read_text(encoding='utf-8'))
            except FileNotFoundError:
                data = {}
            if not isinstance(data, dict):
                raise ValueError('Invalid USB device config')
            bound = data.get('bound_serial')
            if 'bound_serial' in data and (not isinstance(bound, str) or not bound.strip()):
                raise ValueError('Invalid bound USB serial')
        if bound:
            return next((device for device in devices if device[0] == bound), None)

        serial, model = devices[0]
        self.config_path.parent.mkdir(parents=True, exist_ok=True)
        tmp = None
        try:
            with tempfile.NamedTemporaryFile(mode='w', encoding='utf-8', delete=False,
                                             dir=self.config_path.parent) as file:
                tmp = Path(file.name)
                json.dump({'bound_serial': serial}, file)
                file.flush()
                os.fsync(file.fileno())
            atomic_replace(tmp, self.config_path)
        finally:
            if tmp is not None:
                tmp.unlink(missing_ok=True)
        return serial, model

    async def check(self, force_verify: bool = False) -> tuple[bool, str | None]:
        async with self._check_lock:
            self.last_serial = None
            executable = await asyncio.to_thread(locate_adb, self.tools_dir)
            if executable is None:
                return False, None
            devices = parse_devices(await self._adb(executable, 'devices', '-l') or '')
            if not devices:
                return False, None
            try:
                device = await asyncio.to_thread(self._select_device, devices)
            except (OSError, ValueError):
                LOG.exception('Could not load or save the USB device binding')
                return False, None
            if device is None:
                return False, None
            serial, model = device
            endpoint = f'tcp:{self.port}'
            # After wake, a listed mapping may no longer forward traffic.
            mappings = None if force_verify else await self._adb(executable, '-s', serial, 'reverse', '--list')
            if not any(row.split()[-2:] == [endpoint, endpoint] for row in (mappings or '').splitlines()):
                if await self._adb(executable, '-s', serial, 'reverse', endpoint, endpoint) is None:
                    return False, None
            self.last_serial, self.last_executable = serial, executable
            return True, model

    async def ensure_adb_installed(self) -> Path | None:
        return await ensure_adb_installed(self.tools_dir)


def _install(tools_dir: Path) -> Path | None:
    if executable := locate_adb(tools_dir):
        return executable
    try:
        tools_dir.mkdir(parents=True, exist_ok=True)
        with tempfile.TemporaryDirectory(prefix='platform-tools-', dir=tools_dir) as work:
            staging = Path(work)
            archive = staging / ARCHIVE_NAME
            with httpx.stream('GET', PLATFORM_TOOLS_URL, timeout=30) as response:
                response.raise_for_status()
                size = 0
                with archive.open('wb') as file:
                    for chunk in response.iter_bytes():
                        size += len(chunk)
                        if size > MAX_ARCHIVE_BYTES:
                            return None
                        file.write(chunk)
            with zipfile.ZipFile(archive) as source:
                if sum(info.file_size for info in source.infolist()) > 3 * MAX_ARCHIVE_BYTES:
                    return None
                # Only install the Windows adb binaries, never extract arbitrary ZIP paths.
                for name in ('adb.exe', 'AdbWinApi.dll', 'AdbWinUsbApi.dll'):
                    with source.open('platform-tools/' + name) as data, (staging / name).open('wb') as file:
                        shutil.copyfileobj(data, file)
            target = tools_dir / 'platform-tools'
            target.mkdir(exist_ok=True)
            for name in ('AdbWinApi.dll', 'AdbWinUsbApi.dll', 'adb.exe'):
                (staging / name).replace(target / name)
            return (target / 'adb.exe').resolve()
    except (OSError, httpx.HTTPError, zipfile.BadZipFile, KeyError, RuntimeError):
        return None


async def ensure_adb_installed(tools_dir: Path = TOOLS_DIR) -> Path | None:
    """Find adb or download the official Windows package; never download implicitly on polling."""
    return await asyncio.to_thread(_install, tools_dir)


def _run_adb_sync(adb: Path, args: list[str], serial: str | None = None, timeout: float = 8) -> subprocess.CompletedProcess | None:
    cmd = [str(adb)]
    if serial:
        cmd.extend(['-s', serial])
    cmd.extend(args)
    try:
        return subprocess.run(
            cmd,
            capture_output=True,
            text=True,
            encoding='utf-8',
            errors='replace',
            timeout=timeout,
            check=False,
            creationflags=getattr(subprocess, 'CREATE_NO_WINDOW', 0),
        )
    except (OSError, subprocess.SubprocessError):
        return None


def is_tablet_app_installed(adb: Path, serial: str | None = None) -> bool:
    res = _run_adb_sync(adb, ['shell', 'pm', 'path', TABLET_APP_PACKAGE], serial=serial, timeout=6)
    return bool(res and res.returncode == 0 and 'package:' in res.stdout)


def install_tablet_app(adb: Path, apk_path: Path = TABLET_APK_PATH, serial: str | None = None) -> tuple[bool, str]:
    if not apk_path.is_file():
        return False, 'apk_missing'
    res = _run_adb_sync(adb, ['install', '-r', '-d', str(apk_path)], serial=serial, timeout=90)
    if res is None:
        return False, 'adb_error'
    combined = (res.stdout + '\n' + res.stderr).strip()
    if res.returncode == 0 and 'Success' in combined:
        return True, 'installed'
    return False, combined or f'exit_{res.returncode}'


def open_tablet_browser(adb: Path, port: int, serial: str | None = None) -> bool:
    res = _run_adb_sync(
        adb,
        ['shell', 'am', 'start', '-a', 'android.intent.action.VIEW', '-d', f'http://127.0.0.1:{port}'],
        serial=serial,
        timeout=8,
    )
    return bool(res and res.returncode == 0)


def open_tablet_app(
    adb: Path,
    port: int,
    *,
    auto_install: bool = True,
    apk_path: Path = TABLET_APK_PATH,
    serial: str | None = None,
) -> tuple[bool, str]:
    installed = is_tablet_app_installed(adb, serial=serial)
    if not installed:
        if not auto_install:
            return False, 'not_installed'
        ok, status = install_tablet_app(adb, apk_path=apk_path, serial=serial)
        if not ok:
            return False, status
    res = _run_adb_sync(
        adb,
        [
            'shell', 'am', 'start',
            '-n', TABLET_APP_COMPONENT,
            '--es', 'url', f'http://127.0.0.1:{port}',
        ],
        serial=serial,
        timeout=8,
    )
    if res and res.returncode == 0 and 'Error' not in res.stdout and 'Error' not in res.stderr:
        return True, 'opened'
    detail = ((res.stdout if res else '') + ' ' + (res.stderr if res else '')).strip()
    return False, detail or 'launch_failed'
