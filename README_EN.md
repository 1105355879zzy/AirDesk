<div align="center">

# AirDesk

**A companion screen for your Windows desk, drawn on your tablet**

Synced bilingual lyrics · A clock with lunar phases · Focus timers · AI task alerts · Hardware trends · USB display

[简体中文](README.md) · **English**

[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE)
[![Platform](https://img.shields.io/badge/Host-Windows%2010%20%2F%2011-0078D6?logo=windows&logoColor=white)](#compatibility)
[![Client](https://img.shields.io/badge/Client-Android%208.0%2B%20%7C%20HarmonyOS%20%7C%20iPad-3DDC84?logo=android&logoColor=white)](#compatibility)
[![APK](https://img.shields.io/badge/Native%20Shell-66KB%20APK-orange)](#security)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Try%20Full%20Frontend%20Online-8a63f6)](https://1105355879zzy.github.io/AirDesk/)

[Demo & Motion](#demo) · [Quick Start](#quick-start) · [Highlights](#highlights) · [Compatibility](#compatibility) · [Privacy & Security](#security) · [Live Online Demo](https://1105355879zzy.github.io/AirDesk/)

<br/>

<img src="docs/screenshots/airdesk-2-desk.jpg" alt="AirDesk 2.0 · Galaxy clock on a USB desk display" width="96%" />

</div>

---

<a id="why-airdesk"></a>
## Why AirDesk?

Read the current lyric, check your timer or see which coding assistant needs input without switching windows. AirDesk sends state and artwork over USB (`adb reverse`). The tablet renders the interface locally and can stay offline.

| Comparison | Traditional Video-Streaming Secondary Displays | AirDesk (Native USB Companion Display) |
| :--- | :--- | :--- |
| **Display** | Encodes and transmits the desktop as video | Renders text, artwork and motion at the tablet’s resolution |
| **Power** | Continuous video decoding | Optional USB Eco settings, including a 60 Hz limit on supported devices |
| **At your desk** | Arrange windows on a second desktop | Switch automatically between music and a standby clock |
| **AI Coding Companion** | Constantly alt-tabbing to check CLI/IDE agent status | **Dynamic Island** monitors **Antigravity / Codex / Claude Code** with edge breathing glow alerts |
| **Try Before Installing** | Usually requires drivers and apps | [Published demo](https://1105355879zzy.github.io/AirDesk/) or a [single offline file](#offline) built from this checkout |

---

<a id="demo"></a>
## ✨ Demo & Motion

### AirDesk 2.0 RC2 · In Orbit

Tap the song on the clock to open the player. Return to Focus without interrupting the timer. These film stills combine the current interface with a rendered desk. See [available releases](https://github.com/1105355879zzy/AirDesk/releases) or [build the offline demo](#offline).

<img src="docs/screenshots/airdesk-2-sound.jpg" width="49%" alt="Music with lyrics" /> <img src="docs/screenshots/airdesk-2-focus.jpg" width="49%" alt="Orbit focus timer" />

---

<a id="quick-start"></a>
## Quick start

### Option A: Portable edition for Windows x64

1. Extract the local `AirDesk-2.0.0-rc.4-Windows-x64.zip` to a writable folder. Keep `_internal`. No Python or Node.js installation is needed.
2. Launch `AirDesk.exe`. Choose **连接引导与诊断** from the tray or go to `http://127.0.0.1:18720/setup`. The local status page updates automatically.
3. Run `自检.bat` for an isolated smoke test using simulated media and a temporary port.

**Upgrading:** Disable the old startup entry. Keep the tablet connected, exit normally and let Eco restore the device. Before first launch, drag the old folder onto `迁移旧版数据.bat` in a fresh copy. This imports settings, pairing and activity history without replacing existing data. Keep the same Android shell and port to preserve local display preferences. Re-enable startup if desired.

### Option B: Run from Source (Developers)
- **Requirements**: Windows 10/11 · **Python 3.11+** (`uv` auto-detected if installed) · **Node.js 20+** (`pnpm` auto-detected if installed)

```bash
git clone https://github.com/1105355879zzy/AirDesk.git
cd AirDesk
```
Double-click **`start_airdesk.bat`** — first launch automatically creates `backend/.venv`, installs dependencies, builds the frontend, and starts the system tray app.

### Connect Your Tablet (One-Time Setup)
1. On your Android / HarmonyOS tablet, enable **Developer Options → USB Debugging** and plug it into your PC with a **data-capable USB cable** (approve the RSA prompt with *Always allow*).
2. Right-click the **AirDesk tray icon** → **Open on Tablet (AirDesk App)** — it automatically installs the **66 KB native fullscreen WebView shell** via USB and launches it!
3. *(Prefer no APK?)* Choose **Open in Tablet Browser** instead and use "Add to Home Screen".

For initial pairing, connect only the intended display. If multiple USB debugging devices are present, including offline or pending devices, AirDesk waits until only one remains or you set `AIRDESK_DEVICE_SERIAL` before launching. Once paired, AirDesk targets the selected serial for installation, launch and Eco mode.

---

<a id="highlights"></a>
## 🎯 Highlights

- **Quick Bar and Control Center**: Tap Menu or swipe up from the bottom. Keep your finger down and slide sideways to preview Auto, Clock, Music or Focus. Release to switch, or move clear of the choices to cancel. A straight upward swipe only opens the bar. You can also tap or slide across the open bar, then swipe down to close it. When space permits, playback buttons remain available above the bar. Control Center includes Pure Display, fullscreen, appearance, dimming, orientation and Eco settings. Slide across the orientation and reading options to preview them. Double-tap empty space or swipe up from the bottom to leave Pure Display.
- **Appearance**: Open Menu → Control Center → Appearance. Swipe the images to try another set, tap an image to change just that page, or tap the rotation icon to preview the other orientation. The top right button on Clock and Focus opens that page’s scenes. On Music it opens layouts and effects. In Live Preview, hold the style name to compare with the original and release to see your choice. Back keeps the draft, and Cancel discards it. Apply from either screen saves all changes on this device and returns to the original page. Undo is available for seven seconds.
- **Music from Clock or Focus**: Tap the thumbnail or title to open Music, or tap the progress ring beside it to pause or resume. To go back, tap the top left corner or pull the cover down until the release prompt appears, then let go. To stay in Music, slide back up until the prompt disappears before releasing. Your focus timer keeps running.
- **Music**: Choose Classic, a large lyric view or Sound Orbit. All three layouts take their background, active lyric, progress bar and play button colours from the cover. On tablets, Classic places the artwork on the left and lyrics on the right. The large lyric view shows a moving crest over the playhead that rises with each new line. In Sound Orbit, stardust flows along the lower edge of the artwork. It stops when you pause playback, disable music motion or enable reduced motion. Toggling translations keeps the original in place whenever space allows. On a seekable track, drag the bright star to the right of the cover up or down to preview the time and lyric. Release to jump, or move sideways before releasing to cancel. Tap the cover to play or pause, swipe left or right to change tracks, or double-tap to like a supported track. With no artwork, AirDesk draws a cover locally from the track information. Toggle wind dispersal and pause pixelation separately. Open the volume menu to mute, adjust volume or switch outputs.
- **Full artwork**: Tap the title on the music page or the expand icon beside the playback controls. On sources that support likes, the heart stays in place and the title still opens the artwork. Tap the image to see the entire original at its own aspect ratio. Tap again to restore the credits. Use the top left button to return to Music, or press Esc to go back one step.
- **Lyrics**: When the player exposes a seekable Windows SMTC timeline, tap a line to replay it or use the seek bar to preview lyrics. Swiping over the lyrics in Classic leaves playback alone. In the large lyric view and Sound Orbit, drag vertically and release to play the highlighted line. Rotation and track changes cancel a drag. If seeking is unavailable, these two views return to the current line about 1.35 seconds after release. With a wheel or keyboard, return manually or wait nine seconds during playback.
- **AI tasks**: Monitor Antigravity, Codex and Claude Code locally. Requests for input and errors take priority. Tap the island to inspect a task or mark its current alert as read. Turn on status-only mode in Control Center to hide task details.
- **Standby clock**: Swipe the background to choose Galaxy (default), Moon Coast, Cabin in the Mist, Last Train at Dusk or Horizon. In Galaxy, the inner star marks the hour and the outer four-pointed star marks the minute. Each outer dot marks a minute, with longer marks at the quarter hours. Tap to trace a constellation, or drag up and down to tilt the rings. Release to ease back to the original view. Drag the moon to explore 30 days in either direction. Its reflection changes with the lunar phase. Tap to return to today. Horizon uses a semicircular dial: the sun marks local time from 06:00 to 18:00, followed by the current lunar phase. Cloud cover, visibility and ripples change with the weather from the PC. In Auto, the clock takes over after five seconds offline.
- **Calendar**: Tap the date to pin a countdown or anniversary. Swipe to change months or tap the month heading to jump between years. Tap the year ring to view the selected date’s lunar phase at 21:00 local time. Moon Coast opens directly in this view. In Galaxy, a diamond on the outer year ring marks the pinned date.
- **Daily Footprint**: Tap the daily totals and slide through the past week of music, AI or focus activity. Totals Only hides track and artist names, AI providers and focus labels in the card and both exports. Download a daily or weekly `1080×1350` PNG in the browser. In the native app, take a screenshot of the fullscreen preview and tap to return.
- **Hardware monitoring**: The bottom bar starts with CPU and GPU readings and switches to small charts after 15 seconds of continuous samples. RAM replaces GPU when GPU load is unavailable. High CPU usage, GPU temperature or VRAM usage brings the relevant numbers into view. The arrow on the right toggles between charts and readings and remembers your choice. In Control Center, set readings to always show, appear under high load or stay hidden. The charts remain available there even when the readings are hidden.
  - Tap a chart or reading to see the last 60 seconds. CPU (light blue) and GPU (amber) share one chart by default. Tap the eye to toggle the second line. Average and peak always refer to the primary line.
  - Tap Peak or drag across the chart to select a time. Switching metrics keeps that time selected. Gaps before sampling or during disconnections have no reading. Drag to the right edge and release, or tap Return to latest, to resume live tracking.
- **Tablet battery**: Open Control Center → Eco mode for the paired tablet’s battery level, external power, charging status and battery temperature, where available. AirDesk samples every 30 seconds, even with Eco mode off. After five minutes the chart shows up to 30 minutes of readings. A disconnect, PC sleep or change in external power starts a fresh chart. Quick edits are grouped and the panel flags changes the PC could not confirm.
- **USB Eco mode**: By default, AirDesk pauses Wi-Fi, Bluetooth and automatic sync and enables Do Not Disturb on the paired tablet. It clears cached processes once when background reduction starts, without repeating that step on USB reconnect. Visual quality and animations stay the same. The display follows the system refresh policy unless you opt into a 60 Hz cap. Turning off an option restores only the corresponding settings AirDesk changed. Saved preferences carry over.
- **66 KB native shell**: The fullscreen WebView keeps the screen awake and supports four-way rotation. USB pairing targets one tablet and reconnects after the PC wakes.
- **Focus scenes**: Drag around Orbit (default) to set the timer. Hold the ring to see minute marks. Each turn represents 60 minutes, up to 180. Release to save or tap the digits for fine adjustments. The valley brightens as you work. Pause to still the clouds. The sun rises and the ring turns gold when the countdown ends. In stopwatch mode, daylight stays after the first hour. Switch to Eclipse Tower or The Shallows and the Monolith without interrupting the timer. In Eclipse Tower, a cable car crosses the clouds as the timer runs. The sun forms a ring at the halfway point, and the tower lights up when the car arrives. Controls fade after seven seconds of inactivity while running. Tap the background to bring them back. The bottom bar stays interactive when dimmed and retains its brightness under high load or when disconnected.
- **Focus timers**: Tap the label to edit your task. Switch between countdown and stopwatch above the digits. Before starting a countdown, slide up or down on the digits to add or subtract five minutes per step. Release to save, or slide sideways until the cancel prompt appears and release to undo the adjustment. Tap the digits for fine control. Tap a mark or drag to select 1–180 minutes. Use plus and minus for individual minutes. The estimated finish time updates as you adjust and indicates when the countdown ends tomorrow. Tap Start to begin or Done to save the duration for later. Add five minutes while running or paused, up to 180 minutes total. Reloading restores progress. After one minute you can end and log the session, or pause and confirm a reset to discard it. Breaks and resets are excluded. Offline sessions sync on reconnection and count once on the date they ended.
- **After a break**: In the Quick Bar timer, tap the time to start, pause or resume. Open Focus to edit the task or duration. Choose a 3, 5, 10 or 15 minute break. While a break is running, paused or over, tap the return action in Focus or the Quick Bar timer to start a new round with your previous task, duration and mode. Renaming or extending the break leaves these settings intact. Choose End Break or Not Now to return to idle.

<a id="offline"></a>
## Offline demo

To preview without a tablet, run `pnpm --dir frontend exec node scripts/offline.mjs --studio` and open `frontend/dist-offline/Studio.html`. Choose a 930×612 or 1245×818 tablet, rotate it or try a 390×844 phone. Switch between music, clock and focus or change scenery in the sidebar without restarting playback or the timer. Instrumental music, break and task reminders start separate demo sessions. Drop in an image and open the artwork at its original aspect ratio, or use the slider for a square crop. Closing the page discards the image and settings.

With frontend dependencies installed, run `pnpm --dir frontend build:offline` and open `frontend/dist-offline/AirDesk.html` in a browser with import map support. The file includes its artwork, music simulation and scenes. It runs without a server and stores demo timers separately. Use the Demo menu to switch presets or append a query to the file address:

| Query | View |
| :--- | :--- |
| `?clockPreview=lunar` | Moon Coast |
| `?musicPreview=vinyl&demoTrack=3` | Sound Orbit with a locally drawn cover |
| `?musicPreview=classic&demoTrack=4` | Album art for an instrumental track |
| `?clockPreview=horizon&demoWeather=rain` | Horizon in rain (demo weather: `clear`, `partly_cloudy`, `cloudy`, `fog`, `rain`, `snow`, `storm`) |
| `?focusPreview=orbit&focusState=running&focusProgress=0.35` | Simulated Orbit countdown |
| `?demoPreset=ai_waiting` | An AI task waiting for input |

For a static server, build into `frontend/dist-pages/` with `pnpm --dir frontend exec vite build --mode pages --outDir dist-pages`. The separate `build:pages` command writes to `docs/`.

---

<a id="compatibility"></a>
## 📱 Compatibility

| Device | Connection | Status | Notes |
| :--- | :--- | :---: | :--- |
| **Android / HarmonyOS Tablets** (Android 8.0+) | USB Wired + 66 KB Native APK | **Full Support** | Primary-tuned on 3:2 11.5" MatePad Air; works across brands (ROM-specific 60Hz refresh keys gracefully skip if unsupported) |
| **Android Phones** (Android 8.0+) | USB Wired / LAN | **Responsive Support** | Isolated `<540px` portrait & `<430px` landscape breakpoints with 24px edge-swipe guard |
| **iPad / iPhone** | LAN Wi-Fi + 4-Digit PIN | **Safari PWA** | Bind `AIRDESK_HOST=0.0.0.0`, open in Safari, enter the 4-digit PIN once, and Add to Home Screen |

---

<a id="security"></a>
## 🔒 Privacy & Security Transparency

- **100% Local-First**: All media telemetry, AI task summaries, and hardware metrics stay strictly on `127.0.0.1` (or your PIN-protected LAN). No analytics, no telemetry uploads.
- **`AirDesk.apk` Verification (v1.1.0)**:
  - Size: `66,343 bytes`
  - SHA256: `EB5E86184C672EDC89BF08C405CB7CC4F1C52CC4545CA764C42B39AEAE354EBE`
  - Permissions: **Only `android.permission.INTERNET`** (`allowBackup="false"`). Full Java source & Gradle-free build script in [`android-shell/`](android-shell/).
- **NetEase Read-Only Probe (`netease_probe.py`)**: Strictly read-only lookup of the current song ID/position to fetch 800×800 covers & bilingual lyrics — zero memory writes, zero credential access, zero data exfiltration.
- **LAN 4-Digit PIN Rate Limiting**: Localhost & USB `adb reverse` are always passwordless; non-loopback LAN clients require the 4-digit PIN with **5-failure 60-second lockout** (`HTTP 429` / `WS 4429`) and strict WebSocket `Origin` validation.

---

## 🧭 Design Boundaries (Non-Goals) & Verified Devices

To preserve AirDesk's quiet, weightless desk-companion feel, the following are **explicitly out of scope**:
- **No chat / email / OS notification mirroring**: A calm companion screen should never become a noisy alert feed.
- **No generic widget marketplace or drag-and-drop dashboard**: One carefully crafted layout beats a cluttered patchwork.
- **No video-stream screen mirroring / virtual display drivers**: Dedicated streaming tools already exist; AirDesk stays cool and crisp via native client-side rendering.

> **Verified Devices**: Primary-tuned on **Huawei MatePad Air 11.5" (2023 / HarmonyOS 4.2)**. Tested another tablet or phone? Submit a quick report via the [Device Compatibility template](.github/ISSUE_TEMPLATE/device_compatibility.md) to help grow the verified list!

---

## 📄 License & Community

Licensed under **[GNU General Public License v3.0 (GPL-3.0)](LICENSE)**.  
Special thanks to the **[LINUX DO](https://linux.do)** open-source community!

<div align="center">
  If <b>AirDesk</b> brought your dusty tablet back to life, please consider giving it a ⭐ <b>Star</b>!
</div>
