<div align="center">

# AirDesk

**Turn your dusty old tablet into a zero-latency, aesthetic Windows & macOS desk companion display**

Fluid Bilingual Lyrics · 400-Shard Wind Cover Transition · AI Coding Dynamic Island & System Alerts · 1-Click Audio Output Switch · Ultra-Cool Pure USB Eco Mode

[简体中文](README.md) · **English**

[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE)
[![Platform](https://img.shields.io/badge/Host-Windows%2010%2F11%20%7C%20macOS%2013%2B-0078D6)](#compatibility)
[![Client](https://img.shields.io/badge/Client-Android%208.0%2B%20%7C%20HarmonyOS%20%7C%20iPadOS-3DDC84)](#compatibility)
[![Latency](https://img.shields.io/badge/USB%20Latency-%3C%202ms-5fd4a1)](#why-airdesk)
[![APK](https://img.shields.io/badge/Native%20Shell-66KB%20APK-orange)](#security)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Try%20Full%20Frontend%20Online-8a63f6)](https://1105355879zzy.github.io/AirDesk/)

[Demo & Motion](#demo) · [Windows Quick Start](#quick-start) · [macOS Quick Start](#macos-quick-start) · [Highlights](#highlights) · [Compatibility](#compatibility) · [macOS Notes](#macos-notes) · [Privacy & Security](#security) · [Live Online Demo](https://1105355879zzy.github.io/AirDesk/)

<br/>

<img src="docs/screenshots/hero_showcase.png" alt="AirDesk Hero Showcase: 3:2 Landscape Fluid Lyrics + Native Portrait Tablet" width="96%" />

</div>

---

<a id="why-airdesk"></a>
## Why AirDesk?

Traditional virtual-display streaming apps continuously encode/decode high-res video streams — making old tablets run hot, draining battery, compressing fonts, and leaving you with an empty desktop you still have to drag windows onto.

**AirDesk takes a completely different approach:** zero video streaming, zero virtual display drivers, near-zero GPU/CPU overhead. Over a standard USB cable (`adb reverse` local loopback) or PIN-protected LAN / USB Internet Sharing bridge, it syncs just a few KB/s of state while your tablet renders every font, frosted glass card, ambient glow, and particle transition **natively at full display sharpness**.

| Comparison | Traditional Video-Streaming Secondary Displays | AirDesk (Native Companion Display) |
| :--- | :--- | :--- |
| **Latency & Sharpness** | Video compression artifacts & occasional frame drops | **Native pixel-sharp rendering**, `< 2ms` USB loopback |
| **Thermals & Power** | Warm tablet & battery drain under constant video decode | **Runs ice-cool** + Android Pure USB Eco Mode (pauses Wi-Fi/BT, drops to 60Hz, auto-restores on exit) |
| **Desk Aesthetics** | Blank screen requiring manual window management | Auto-switches between **Fluid Lyrics** & **Minimalist StandBy Clock** |
| **AI Coding Companion** | Constantly alt-tabbing to check CLI/IDE agent status | **Dynamic Island + System Notifications** monitor **Antigravity / Codex / Claude Code** with edge glow & OS alerts |
| **Try Before Installing** | Must install drivers & apps first | **[100% Real Frontend Live Demo](https://1105355879zzy.github.io/AirDesk/)** (~502 KB, runs directly in your browser) |

---

<a id="demo"></a>
## ✨ Demo & Motion

### Track-Switch Showcase: 400-Shard Wind Dispersal & Fluid Color Morph

> Captured frame-by-frame at 30fps (TrueColor WebP, zero GIF dithering). Full `1860×1224` HD MP4: [`docs/screenshots/airdesk_cover_wind.mp4`](docs/screenshots/airdesk_cover_wind.mp4).  
> 💡 **Want to swipe covers and try the real animations yourself?** Open the **[Live Online Demo](https://1105355879zzy.github.io/AirDesk/)** (exact production frontend, no installation needed).

<div align="center">
  <img src="docs/screenshots/airdesk_cover_wind.webp" alt="400-Shard Wind Dispersal and Fluid Ambient Color Morph" width="88%" />
</div>

<br/>

<div align="center">
  <img src="docs/screenshots/feature_particle_transition.png" alt="400-Shard Wind Dispersal Freeze Frame" width="96%" />
  <br/><br/>
  <img src="docs/screenshots/feature_ai_island.png" alt="AI Coding Dynamic Island: Working, Amber Waiting Alert, Emerald Completed Result Card" width="96%" />
  <br/><br/>
  <img src="docs/screenshots/feature_desk_essentials.png" alt="Desk Essentials: 1-Click Audio Output Switch, Quick Dock, StandBy Clock, 66KB Native Shell" width="96%" />
</div>

---

<a id="quick-start"></a>
## 🚀 Windows Quick Start (3 Minutes)

### Option A: Zero-Dependency Portable Build (Recommended — No Python or Node.js Required)
1. Download **`AirDesk-v1.0.0-win64-standalone.zip`** from **[Releases · v1.0.0](https://github.com/1105355879zzy/AirDesk/releases/tag/v1.0.0)** and unzip it.
2. Double-click **`AirDesk.exe`** *(since this is an unsigned indie open-source binary, click "More info → Run anyway" if Windows SmartScreen prompts)* — AirDesk quietly docks into your Windows system tray and auto-configures `adb`.
3. Preview immediately at `http://127.0.0.1:18720` in your PC browser, or plug in your tablet below.

> Prefer a super-lightweight (~850 KB) prebuilt-frontend package (requires Python 3.11+, no Node.js)? Grab **`AirDesk-v1.0.0-windows.zip`** from the same release and double-click `start_airdesk.bat`.

### Option B: Run from Source (Developers)
- **Requirements**: Windows 10/11 · **Python 3.11+** (`uv` auto-detected if installed) · **Node.js 20+** (`pnpm` auto-detected if installed)

```bash
git clone https://github.com/1105355879zzy/AirDesk.git
cd AirDesk
```
Double-click **`start_airdesk.bat`** — first launch automatically creates `backend/.venv`, installs dependencies, builds the frontend, and starts the system tray app.

### Connect Your Android / HarmonyOS Tablet (One-Time Setup)
1. On your Android / HarmonyOS 2–4 tablet, enable **Developer Options → USB Debugging** and plug it into your PC with a **data-capable USB cable** (approve the RSA prompt with *Always allow*).
2. Right-click the **AirDesk tray icon** → **Open on Tablet (AirDesk App)** — it automatically installs the **66 KB native fullscreen WebView shell** via USB and launches it!
3. *(Prefer no APK?)* Choose **Open in Tablet Browser** instead and use "Add to Home Screen".

---

<a id="macos-quick-start"></a>
## 🍎 macOS Quick Start

- **Requirements**: macOS 13+ (Apple Silicon / Intel) · **Python 3.11+** (`uv` auto-detected if installed) · **Node.js 20+** (`pnpm` auto-detected if installed)

```bash
git clone https://github.com/1105355879zzy/AirDesk.git
cd AirDesk
```

### Option A: One-Click Menu Bar Launch (Recommended)
- Double-click **`start_airdesk.command`** in Finder — first launch automatically creates `backend/.venv`, installs dependencies, builds the frontend, and starts the macOS menu bar companion (`scripts/tray_macos.py`).
- Click the **AirDesk menu bar icon** to:
  - Open the **iPad QR Pairing Page** (`http://127.0.0.1:18720/pair`) or copy the recommended URL;
  - Toggle **Agent System Notifications**, **Launch at Login** (`LaunchAgents`), and **Allow LAN / iPad Access (`0.0.0.0`)**;
  - Control wired Android / HarmonyOS tablets via the USB submenu (downloads Darwin `adb` on demand).

### Option B: Headless CLI Launch
```bash
backend/.venv/bin/python scripts/launch_airdesk.py --lan
```
> Note: iPad / LAN mode needs no `adb`. Pass `--adb` if you also want to auto-download Android Platform-Tools for wired Android / HarmonyOS tablets on macOS.

---

<a id="highlights"></a>
## 🎯 Highlights

- **Fluid Lyrics & Cover Gestures**: Reads Windows global SMTC (Spotify, Apple Music, NetEase Cloud Music, QQ Music, browsers) and macOS AppleScript/JXA players (Apple Music, Spotify, VLC). Features frameless `30px` rounded covers, 10s tidal ambient glow, **1.4s 400-shard diagonal wind dispersal**, pre-lit synced lyrics, plus **swipe left/right to skip, double-tap to like, single-tap play/pause**, and Pure Focus mode.
- **AI Coding Dynamic Island & Agent System Notifications**: Zero-config local read-only monitoring for **Antigravity**, **Codex**, and **Claude Code** (auto-stacked carousel when multiple agents run). Expands to a 4-stage phase track & recent activity trail; triggers **amber edge breathing glow when waiting for your input** and an **emerald light result card** (modified files + duration + 1-click archive) on completion.
  - **macOS Menu Bar Notifications**: `tray_macos.py` includes an **Agent System Notifications** toggle that fires native macOS notifications on task completion, waiting-for-user prompts, and errors;
  - **Frontend Dock 3-Mode Switch**: Toggle freely between **System Notifications** (`系统通知`), **Notifications + Dynamic Island** (`通知 + 灵动岛`), and **Dynamic Island Only** (`仅灵动岛`) in the bottom quick bar.
- **Practical Desk Touches**: **1-click Headphones ⇄ Speaker switcher** tucked inside the floating volume capsule (native Windows COM `IPolicyConfig` / macOS `CoreAudio`, zero external deps); 3-state CPU/GPU/VRAM/Temp badge (`always / high-load auto / hidden`, supporting Windows NVIDIA GPUs and macOS Apple Silicon unified memory / Intel GPUs); StandBy big clock with host-cached weather, circadian ambient glow (day / dusk / night), **local-only Daily Footprint quiet card** (songs, top loop, AI completions, focus minutes + 1-tap `1080×1350` PNG share export), and graceful 5-second fallback to local clock on disconnect.
- **66 KB Native Fullscreen Shell & Selectable USB Eco Mode**: Zero-dependency `AirDesk.apk` for Android (immersive fullscreen, physical `FLAG_KEEP_SCREEN_ON`, 4-way gravity auto-rotation); binds to your dedicated tablet serial, lets you toggle 5 individual Eco switches (Wi-Fi / Bluetooth / 60Hz / DND / Background Sync) with instant per-item hot-restore, and self-heals USB / WebSocket links after sleep/wake.

---

<a id="compatibility"></a>
## 📱 Compatibility & iPad / Campus Network Setup

| Device | Connection | Status | Notes |
| :--- | :--- | :---: | :--- |
| **Android / HarmonyOS 2–4 Tablets** (Android 8.0+) | USB Wired + 66 KB Native APK | **Full Support** | Primary-tuned on 3:2 11.5" MatePad Air; works across brands (ROM-specific 60Hz refresh keys gracefully skip if unsupported) |
| **HarmonyOS NEXT 5.0+ Tablets** | LAN Wi-Fi Browser PWA | **Browser PWA** | HarmonyOS NEXT 5.0+ no longer runs Android APKs or standard ADB; scan `/pair` or enter the 4-digit PIN in the system browser |
| **Android Phones** (Android 8.0+) | USB Wired / LAN | **Responsive Support** | Isolated `<540px` portrait & `<430px` landscape breakpoints with 24px edge-swipe guard |
| **iPad / iPhone (Safari PWA)** | `/pair` QR + Bonjour `.local` / USB Internet Sharing | **Ready Out of the Box** | Scan the host `/pair` QR for automatic 4-digit PIN login (auto-strips `?pin=` from the URL), then Add to Home Screen (disable Auto-Lock in Settings) |

### iPad Pairing & AP-Isolated Campus Wi-Fi
1. **One-Scan QR Auto-Login**: Open **Show iPad Pairing QR** from the macOS menu bar (or visit `http://127.0.0.1:18720/pair`). Scanning the QR on your iPad auto-verifies the 4-digit PIN and connects preferentially via Bonjour **`http://<Mac>.local:18720`**.
2. **Behind AP-Isolated Campus Wi-Fi?** Plug the iPad into your Mac over USB and enable **System Settings → General → Sharing → Internet Sharing** to **iPad USB**. AirDesk `/pair` automatically discovers the **`bridge100`** USB network bridge so Safari connects directly over the cable.
3. **Loopback-Only Mode**: Toggle off **Allow LAN / iPad Access (`0.0.0.0`)** in the macOS menu bar on untrusted networks to bind strictly to `127.0.0.1`.

---

<a id="macos-notes"></a>
## 💻 macOS Platform Notes

AirDesk's macOS host strictly uses documented, zero-`sudo` system APIs without bypassing OS security boundaries:

- **GPU Telemetry (Apple Silicon & Intel)**: Queries `IOAccelerator` via sudo-free `/usr/sbin/ioreg` (no administrator privileges or `powermetrics` required) to report Apple Silicon (M1–M4 unified memory) and Intel GPU names, utilization, and memory usage.
- **Audio Output Switching & Volume**: Calls macOS **`CoreAudio`** directly through Python `ctypes` for 1-click Headphones ⇄ Speaker switching, virtual-device filtering, and volume/mute control with zero external binaries.
- **Media Metadata & Playback Controls**: Uses official macOS Automation (**AppleScript / JXA**) for **Apple Music**, **Spotify**, and **VLC**.
  - **Transparency**: **macOS 15.4+ restricts third-party access to private `MediaRemote.framework`**, and AirDesk intentionally stays within sanctioned public interfaces rather than attempting entitlement bypasses.
  - Windows `netease_probe.py` is **Windows-only**; on macOS, bilingual lyrics matching and `800×800` album art fallback use public APIs.

---

<a id="security"></a>
## 🔒 Privacy & Security Transparency

- **100% Local-First**: All media telemetry, AI task summaries, and hardware metrics stay strictly on `127.0.0.1` (or your PIN-protected LAN). No analytics, no telemetry uploads.
- **`AirDesk.apk` Verification (v1.1.0)**:
  - Size: `66,343 bytes`
  - SHA256: `EB5E86184C672EDC89BF08C405CB7CC4F1C52CC4545CA764C42B39AEAE354EBE`
  - Permissions: **Only `android.permission.INTERNET`** (`allowBackup="false"`). Full Java source & Gradle-free build script in [`android-shell/`](android-shell/).
- **NetEase Read-Only Probe (`netease_probe.py`, Windows-only)**: Strictly read-only lookup of the current song ID/position to fetch 800×800 covers & bilingual lyrics — zero memory writes, zero credential access, zero data exfiltration.
- **LAN 4-Digit PIN Rate Limiting & Loopback-Only Pairing**: Localhost & USB `adb reverse` are always passwordless; `/api/lan-info` and `/pair` are strictly loopback-only (`HTTP 403` for non-loopback clients); non-loopback LAN clients require the 4-digit PIN with **5-failure 60-second lockout** (`HTTP 429` / `WS 4429`) and strict WebSocket `Origin` validation.

---

## 🧭 Design Boundaries (Non-Goals) & Verified Devices

To preserve AirDesk's quiet, weightless desk-companion feel, the following are **explicitly out of scope**:
- **No chat / email / OS notification mirroring**: A calm companion screen should never become a noisy alert feed (system notifications are scoped strictly to AI coding agent milestones and can be switched to Dynamic Island-only anytime).
- **No generic widget marketplace or drag-and-drop dashboard**: One carefully crafted layout beats a cluttered patchwork.
- **No video-stream screen mirroring / virtual display drivers**: Dedicated streaming tools already exist; AirDesk stays cool and crisp via native client-side rendering.

> **Verified Devices**: Windows + Android primary-tuned on **Huawei MatePad Air 11.5" (2023 / HarmonyOS 4.2)**; macOS host live-verified on **Apple Silicon Mac** (Apple M4 GPU telemetry, CoreAudio switching, menu bar companion, and iPad `/pair` QR pairing). Tested another device? Submit a quick report via the [Device Compatibility template](.github/ISSUE_TEMPLATE/device_compatibility.md)!

---

## 🏗️ Project Structure & Dev / Test Commands

```text
airdesk/
├── .github/workflows/ci.yml  # Dual-platform GitHub Actions CI (Windows & macOS pytest + frontend build)
├── backend/                  # FastAPI + WebSocket server (Windows & macOS)
│   ├── pairing.py            # Pure-Python QR SVG encoder, LAN/Bonjour/bridge100 discovery & /pair page
│   ├── app_paths.py          # Runtime path abstraction (env-configurable data, tools, log & dist dirs)
│   ├── collectors/           # Windows SMTC/NetEase probe, macOS JXA media/CoreAudio/ioreg GPU, lyrics, AI monitor, weather & daily stats
│   ├── tests/                # 178 cross-platform automated backend regression tests
│   └── requirements.txt      # Cross-platform deps with OS markers (dev/test deps in requirements-dev.txt)
├── frontend/                 # React 19 + TypeScript + Vite + Tailwind CSS v4 fluid UI
├── android-shell/            # Zero-dependency 66 KB native Android WebView fullscreen shell & build script
├── scripts/                  # Windows tray, macOS menu bar (tray_macos.py), CLI launcher & Claude Code hook
├── docs/                     # 100% production frontend GitHub Pages demo (~502 KB) & showcase media
├── start_airdesk.bat         # Windows 1-click setup & windowless tray launcher
├── restore_tablet.bat        # Windows 1-click tablet Eco-mode restore helper
├── start_airdesk.command     # macOS 1-click setup & menu bar launcher
└── restore_tablet.command    # macOS 1-click tablet Eco-mode restore helper
```

```bash
# Install test deps and run full backend regression suite (178 tests; on Windows use .\backend\.venv\Scripts\python.exe)
backend/.venv/bin/python -m pip install -r backend/requirements-dev.txt
backend/.venv/bin/python -m pytest backend/tests -v

# Frontend typecheck & production build
cd frontend && pnpm typecheck && pnpm build
```

---

## 📄 License & Community

Licensed under **[GNU General Public License v3.0 (GPL-3.0)](LICENSE)**.  
Special thanks to the **[LINUX DO](https://linux.do)** open-source community!

<div align="center">
  If <b>AirDesk</b> brought your dusty tablet back to life, please consider giving it a ⭐ <b>Star</b>!
</div>
