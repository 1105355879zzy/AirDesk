"""Portable entry point. Normal launches use the project's tray unchanged."""
from __future__ import annotations
import hashlib
import json
from pathlib import Path
import sys


def migrate(source: Path, target: Path) -> list[str]:
    """Import a stopped installation into an unused portable copy."""
    import tempfile
    import time

    root = source.resolve(strict=True)
    old = root / ('_internal/backend/.cache' if (root / '_internal').is_dir() else 'backend/.cache')
    if not old.is_dir() or old.resolve() == target.resolve():
        raise ValueError('请选择旧版 AirDesk.exe 或 start_airdesk.bat 所在的文件夹。')
    occupied = '新版数据目录已存在。请重新解压到空文件夹，首次运行前再迁移。'
    if target.exists():
        raise ValueError(occupied)
    backup = old / 'tablet_eco_backup.json'
    if backup.exists() and json.loads(backup.read_text('utf8')) != {}:
        raise ValueError('旧版有待恢复的平板设置。请用旧版连接原平板，恢复成功并退出后再试。')

    records = {}
    for name in ('settings.json', 'daily_stats.json', 'usb_device.json'):
        item = old / name
        if not item.is_file():
            continue
        raw = item.read_bytes()
        data = json.loads(raw.decode('utf8'))
        if not isinstance(data, dict) or (name == 'usb_device.json' and
                not (isinstance(data.get('bound_serial'), str) and data['bound_serial'].strip())):
            raise ValueError(f'旧版的 {name} 格式异常，已取消迁移。')
        records[name] = raw
    if not records:
        raise ValueError('没有找到可迁移的设置、足迹或绑定记录。')

    target.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=target.parent) as tmp:
        stage = Path(tmp) / 'data'
        stage.mkdir()
        for name, raw in records.items():
            (stage / name).write_bytes(raw)
        # Windows can briefly lock a just-written file. Retry only the atomic
        # rename, never replace a directory created by another copy meanwhile.
        retries = 5
        for attempt in range(retries + 1):
            if target.exists():
                raise ValueError(occupied)
            try:
                stage.rename(target)
                break
            except FileExistsError as exc:
                raise ValueError(occupied) from exc
            except PermissionError:
                if attempt == retries:
                    raise
                time.sleep(.02 * 2 ** attempt)
    return list(records)


def migrate_ui(source: Path) -> int:
    import ctypes
    import os
    from scripts.tray_airdesk import ROOT, _single_instance

    try:
        with _single_instance(int(os.getenv('AIRDESK_PORT', '18720'))) as acquired:
            if not acquired:
                raise ValueError('请先从系统托盘正常退出 AirDesk，再重新迁移。')
            records = migrate(source, ROOT / 'backend/.cache')
    except (OSError, ValueError) as exc:
        ctypes.windll.user32.MessageBoxW(0, str(exc), 'AirDesk · 未迁移', 0x30)
        return 1
    ctypes.windll.user32.MessageBoxW(0, f'已导入 {len(records)} 项数据。旧版保留，可启动新版 AirDesk.exe。',
                                    'AirDesk · 迁移完成', 0x40)
    return 0


def check_installation(report):
    import os, socket, time
    import httpx, pystray
    from websockets.sync.client import connect
    from winrt.windows.media.control import GlobalSystemMediaTransportControlsSessionManager
    from winrt.windows.storage.streams import DataReader
    from pycaw.pycaw import AudioUtilities, IAudioEndpointVolume
    from pycaw.api.policyconfig import IPolicyConfig
    from backend import main, usb_manager
    from scripts import tray_airdesk

    tray_airdesk.LOG_PATH = Path(os.environ['TEMP']) / f'AirDesk-check-{os.getpid()}.log'
    report['nativeImports'] = bool(all((GlobalSystemMediaTransportControlsSessionManager,
        DataReader, AudioUtilities, IAudioEndpointVolume, IPolicyConfig)))
    base = Path(sys._MEIPASS)
    dist = base/'frontend/dist'
    assert main.DIST == dist
    assert usb_manager.TABLET_APK_PATH.is_file()
    assert usb_manager.locate_adb() == base/'backend/tools/platform-tools/adb.exe'
    report['bundled'] = ['apk','adb','frontend']
    # Use the real tray event loop and service, without notifying or connecting to a device.
    async def disabled(*args):
        return
    main.periodic = disabled
    class Samples(main.AirDesk):
        def __init__(self, *args, **kw):
            super().__init__(*args, **kw)
            self.skip_shutdown_restore = True
            self.demo.configure(True, 'music')
        async def command(self, item):
            if self.demo.enabled and item.type in ('media_next','media_play_pause'):
                return await super().command(item)
            return False, 'check_only'
    main.AirDesk = Samples
    with socket.socket() as sock:
        sock.bind(('127.0.0.1',0))
        port = sock.getsockname()[1]
    url = f'http://127.0.0.1:{port}'
    errors = []
    def probe(icon):
        try:
            report['trayLoop'] = True
            with httpx.Client(base_url=url,trust_env=False,timeout=5) as client:
                for _ in range(90):
                    try:
                        assert client.get('/api/health').json()['ok']
                        break
                    except httpx.ConnectError:
                        time.sleep(.1)
                else:
                    raise TimeoutError('startup')
                meta = client.get('/api/snapshot').json()['meta']
                assert client.get('/setup').status_code == 200
                report['version'] = client.get('/api/setup').json()['version']
                assert meta['demoMode'] and meta['demoPreset']=='music'
                report['buildId'] = meta['buildId']
                hashes = {}
                for file in sorted(dist.rglob('*')):
                    if not file.is_file():continue
                    rel = file.relative_to(dist).as_posix()
                    resp = client.get('/'+rel)
                    assert resp.status_code == 200 and resp.content == file.read_bytes()
                    hashes[rel]=hashlib.sha256(resp.content).hexdigest()
                report['verifiedAssets'] = len(hashes)
                report['assetFingerprint'] = hashlib.sha256(json.dumps(hashes,sort_keys=True).encode()).hexdigest()
                with connect(f'ws://127.0.0.1:{port}/ws?compact=1',proxy=None,open_timeout=5,close_timeout=3) as ws:
                    init = json.loads(ws.recv(timeout=5))
                    assert init['media']['isPlaying'] and init['meta']['buildId']==meta['buildId']
                    ws.send('{"type":"media_play_pause"}')
                    assert json.loads(ws.recv(timeout=5))['delta']['media']['isPlaying'] is False
                    assert client.post('/api/control',json={'type':'media_next'}).json()['ok']
                    next_track = json.loads(ws.recv(timeout=5))['delta']['media']
                    assert next_track['title']!=init['media']['title'] and next_track['coverDataUrl'] is None
                    report['compact'] = ['initial','pause','next']
        except BaseException as exc:
            errors.append(exc)
        finally:
            icon.stop()
    class HiddenIcon(pystray.Icon):
        def run(self,setup=None):
            super().run(setup=probe)
    pystray.Icon = HiddenIcon
    os.environ['AIRDESK_TABLET_ECO']='0'
    sys.argv = [sys.argv[0],'--host','127.0.0.1','--port',str(port),'--skip-adb','--restarted']
    code = tray_airdesk.main()
    if errors:raise errors[0]
    assert code==0 and report.get('compact')
    report['exited']=True

def run():
    if len(sys.argv) == 3 and sys.argv[1] == '--migrate':
        return migrate_ui(Path(sys.argv[2]))
    if sys.argv[1:] == ['--self-test']:
        report={'ok':False}
        output=Path(sys.executable).parent/'AirDesk-check.json'
        try:
            check_installation(report)
            report['ok']=True
        except BaseException:
            import traceback
            report['error']=traceback.format_exc()
        output.write_text(json.dumps(report,indent=2,ensure_ascii=False),'utf8')
        return int(not report['ok'])
    from scripts.tray_airdesk import main
    return main()

if __name__=='__main__':
    from multiprocessing import freeze_support
    freeze_support()
    raise SystemExit(run())
