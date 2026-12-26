from __future__ import annotations

import argparse
import asyncio
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from backend.tablet_power import restore_connected_sync
from backend.usb_manager import (
    USB_HELP,
    UsbManager,
    ensure_adb_installed,
    install_tablet_app,
    locate_adb,
    open_tablet_app,
    open_tablet_browser,
)


SELECT_DEVICE = "首次连接有多台 USB 设备，请只保留目标副屏，或用 AIRDESK_DEVICE_SERIAL 指定序列号。"


def _try_open_on_tablet(adb: Path, port: int, serial: str) -> bool:
    ok, _ = open_tablet_app(adb, port, auto_install=False, serial=serial)
    return ok or open_tablet_browser(adb, port, serial=serial)


async def _prepare_usb(port: int, open_tablet: bool) -> None:
    adb = locate_adb()
    if adb is None:
        print("[AirDesk] 未检测到 adb，正在自动下载官方 Android Platform-Tools ...")
        try:
            adb = await ensure_adb_installed()
            if adb is None:
                print("[AirDesk] 自动下载 adb 未成功（请检查网络，或手动放入 backend/tools/platform-tools）")
                return
            print(f"[AirDesk] adb 已就绪: {adb}")
        except Exception as exc:
            print(f"[AirDesk] 自动下载 adb 失败（稍后可手动放入 backend/tools/platform-tools）: {exc}")
            return

    mgr = UsbManager(port)
    connected, model = await mgr.check()
    if connected:
        print(f"[AirDesk] 已检测到 USB 平板: {model or 'Android/HarmonyOS 设备'}")
        print(f"[AirDesk] 已自动打通 USB 本地回环端口: 127.0.0.1:{port}")
        if open_tablet and mgr.last_serial and _try_open_on_tablet(adb, port, mgr.last_serial):
            print("[AirDesk] 已在平板端自动唤起 AirDesk 页面")
    elif mgr.selection_required:
        print(f"[AirDesk] {SELECT_DEVICE}")
    else:
        print('[AirDesk] ' + '。'.join(USB_HELP[mgr.status]))


def main() -> None:
    parser = argparse.ArgumentParser(description="Launch AirDesk Windows Companion Server")
    parser.add_argument("--port", type=int, default=int(os.getenv("AIRDESK_PORT", "18720")))
    parser.add_argument("--host", default=os.getenv("AIRDESK_HOST", "127.0.0.1"))
    parser.add_argument("--open-tablet", action="store_true", help="Auto-open AirDesk URL on connected tablet")
    parser.add_argument("--skip-adb", action="store_true", help="Skip automatic ADB setup check")
    parser.add_argument("--no-eco", action="store_true", help="Start with USB tablet eco mode disabled")
    parser.add_argument("--restore-tablet", action="store_true", help="Restore connected tablets and exit (stop AirDesk first)")
    parser.add_argument("--install-app", action="store_true", help="Install/update the native AirDesk Android shell APK on the connected tablet and exit")
    args = parser.parse_args()

    if args.install_app:
        adb = locate_adb()
        if adb is None:
            print("[AirDesk] 未检测到 adb，请先运行一次 AirDesk 自动配置 adb。")
            return
        mgr = UsbManager(args.port)
        target = asyncio.run(mgr.resolve_device(adb))
        if not target:
            print('[AirDesk] 未安装。' + '。'.join(USB_HELP[mgr.status]))
            return
        ok, status = install_tablet_app(adb, serial=target[0])
        print(f"[AirDesk] 平板端 App 安装{'成功' if ok else '失败'}: {status}")
        return

    if args.restore_tablet:
        restored = restore_connected_sync()
        if restored:
            print(f"[AirDesk] 已恢复平板设置: {', '.join(restored)}")
        else:
            print("[AirDesk] 未恢复任何平板；如有未恢复的设置，请连接平板并允许 USB 调试后重试。")
        return
    if args.no_eco:
        os.environ["AIRDESK_TABLET_ECO"] = "0"

    print("=" * 56)
    print("  AirDesk · 华为 MatePad Air 静谧伴侣屏")
    print("=" * 56)

    if not args.skip_adb:
        asyncio.run(_prepare_usb(args.port, args.open_tablet))

    print(f"  平板 USB 访问地址 : http://127.0.0.1:{args.port}")
    print(f"  电脑本地预览地址  : http://127.0.0.1:{args.port}")
    eco_enabled = os.getenv("AIRDESK_TABLET_ECO", "1").strip().lower() not in {"0", "false", "off", "no"}
    if eco_enabled:
        print("  极致纯 USB 省电模式已默认开启；按 Ctrl+C 停止服务时会自动恢复平板 Wi-Fi/蓝牙/勿扰/刷新率。")
    else:
        print("  极致纯 USB 省电模式已关闭；按 Ctrl+C 停止服务。")
    print("=" * 56)

    os.environ["AIRDESK_PORT"] = str(args.port)
    import uvicorn
    from backend.main import create_app

    app = create_app(port=args.port)
    uvicorn.run(app, host=args.host, port=args.port, log_level="warning")


if __name__ == "__main__":
    main()
