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


USB_HELP = {
    'checking': ('正在检查 USB', '稍等几秒，状态会自动更新。'),
    'no_adb': ('USB 工具尚未就绪', '首次启动请等待下载完成；若一直停在这里，请重新解压完整便携包。'),
    'adb_error': ('USB 工具未响应', '关闭占用 USB 调试的手机助手，再从托盘重启后端服务。'),
    'absent': ('等待连接平板', '用可传数据的 USB 线连接平板，在开发者选项中开启 USB 调试。'),
    'unauthorized': ('请在平板上允许 USB 调试', '解锁平板，核对电脑后点击「允许」。没有弹窗时重新插拔数据线。'),
    'offline': ('平板暂时离线', '解锁平板并重新连接 USB 线，等待设备恢复在线。'),
    'select': ('首次绑定请只连接目标副屏', '暂时拔掉其他 USB 调试设备，待首次绑定完成后再接回。'),
    'missing': ('等待已绑定的平板', '连接原来绑定的副屏。为避免误操作，不会自动改用其他设备。'),
    'binding_error': ('无法读取或保存绑定', '检查数据目录的写入权限和 usb_device.json，保留原文件再修复。'),
    'reverse_error': ('USB 通道建立失败', '请重新插拔 USB 线；若仍失败，检查平板是否允许 USB 调试和端口转发。'),
    'ready': ('USB 通道已就绪', '右键电脑托盘里的 AirDesk，选择「在平板打开（AirDesk App）」，首次安装请在平板上确认。'),
}


def _usb_rows(output: str):
    for line in output.splitlines():
        fields = line.split()
        if len(fields) < 2 or fields[1] not in {'device', 'unauthorized', 'offline'} or fields[0].startswith(('-', '*')):
            continue
        # This manager reports USB links, not emulators or TCP/mDNS devices.
        serial = fields[0]
        if serial.startswith('emulator-') or ':' in serial or serial.endswith('._adb-tls-connect._tcp'):
            continue
        model = next((item[6:].replace('_', ' ') for item in fields[2:] if item.startswith('model:')), None)
        yield serial, fields[1], model


def parse_devices(output: str) -> list[tuple[str, str | None]]:
    return [(serial, model) for serial, state, model in _usb_rows(output) if state == 'device']


class UsbManager:
    def __init__(self, port: int, tools_dir: Path = TOOLS_DIR, config_path: Path | None = None) -> None:
        self.port = port
        self.tools_dir = tools_dir
        self.config_path = config_path if config_path is not None else (
            DEVICE_CONFIG_PATH if tools_dir == TOOLS_DIR else tools_dir / 'usb_device.json'
        )
        self._check_lock = asyncio.Lock()
        self.selection_required = False
        self.status = 'checking'
        self.last_serial: str | None = None
        self.last_executable: Path | None = None

    @staticmethod
    async def _adb(executable: Path, *args: str) -> str | None:
        # `devices` also starts the Windows ADB server. Killing that first
        # client too early closes the daemon's startup acknowledgement pipe.
        timeout = 12 if args[:1] == ('devices',) else 4

        def run():
            try:
                result = subprocess.run([str(executable), *args], capture_output=True, check=True,
                                        timeout=timeout, encoding='utf-8', errors='replace',
                                        creationflags=getattr(subprocess, 'CREATE_NO_WINDOW', 0))
                return result.stdout
            except (OSError, subprocess.SubprocessError):
                return None

        return await asyncio.to_thread(run)

    def _select_device(self, rows: list[tuple[str, str, str | None]]) -> tuple[str, str | None] | None:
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
            rows = [row for row in rows if row[0] == bound]
        if len(rows) != 1:
            self.selection_required = len(rows) > 1
            self.status = 'select' if self.selection_required else ('missing' if bound else 'absent')
            return None
        serial, state, model = rows[0]
        if state != 'device':
            self.status = state
            return None
        if bound:
            return serial, model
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

    async def resolve_device(self, executable: Path) -> tuple[str, str | None] | None:
        """Share the same binding rules with the standalone APK installer."""
        self.selection_required = False
        output = await self._adb(executable, 'devices', '-l')
        if output is None:
            self.status = 'adb_error'
            return None
        try:
            return await asyncio.to_thread(self._select_device, list(_usb_rows(output)))
        except (OSError, ValueError):
            self.status = 'binding_error'
            LOG.exception('Could not load or save the USB device binding')
            return None

    async def check(self, force_verify: bool = False) -> tuple[bool, str | None]:
        async with self._check_lock:
            executable = await asyncio.to_thread(locate_adb, self.tools_dir)
            device = await self.resolve_device(executable) if executable else None
            if device is None or executable is None:
                self.last_serial = None
                if executable is None:
                    self.selection_required = False
                    self.status = 'no_adb'
                return False, None
            serial, model = device
            endpoint = f'tcp:{self.port}'
            # After wake, a listed mapping may no longer forward traffic.
            mappings = None if force_verify else await self._adb(executable, '-s', serial, 'reverse', '--list')
            if not any(row.split()[-2:] == [endpoint, endpoint] for row in (mappings or '').splitlines()):
                if await self._adb(executable, '-s', serial, 'reverse', endpoint, endpoint) is None:
                    self.status = 'reverse_error'
                    self.last_serial = None
                    return False, None
            self.last_serial, self.last_executable = serial, executable
            self.status = 'ready'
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
    # Never let adb fall back to whichever device is connected at execution time.
    if not serial:
        return None
    cmd = [str(adb), '-s', serial, *args]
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
    if not serial:
        return False, 'no_target'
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
    if not serial:
        return False, 'no_target'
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
