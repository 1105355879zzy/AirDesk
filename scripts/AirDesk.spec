# Build from a populated checkout using the backend environment and PyInstaller.
from pathlib import Path
from PyInstaller.utils.hooks import collect_data_files, collect_submodules
from scripts.tray_airdesk import render_tray_icon

root = Path(SPECPATH).parent
icon = Path(workpath) / 'AirDesk.ico'
render_tray_icon(True, True).save(icon, sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
assets = [('frontend/dist', 'frontend/dist'),
          ('backend/setup.html', 'backend'),
          ('android-shell/dist/AirDesk.apk', 'android-shell/dist')]
tools = 'backend/tools/platform-tools'
assets += [(f'{tools}/{name}', tools) for name in ('adb.exe', 'AdbWinApi.dll', 'AdbWinUsbApi.dll')]
analysis = Analysis(
    [str(root / 'scripts/portable.py')], pathex=[str(root)],
    datas=[(str(root / src), dest) for src, dest in assets] + collect_data_files('winrt'),
    hiddenimports=['pystray._win32'] + collect_submodules('uvicorn') + collect_submodules('websockets'),
    excludes=['pytest', 'tkinter'],
)
pyz = PYZ(analysis.pure)
exe = EXE(pyz, analysis.scripts, [], exclude_binaries=True, name='AirDesk',
          upx=False, console=False, icon=str(icon))
coll = COLLECT(exe, analysis.binaries, analysis.datas, upx=False, name='AirDesk')
