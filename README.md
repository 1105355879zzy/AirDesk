<div align="center">

# AirDesk

**让吃灰旧平板变身零延迟、高颜值的 Windows / macOS 桌面伴侣屏**

流体双语歌词 · 400 粒子随风切歌 · AI 编程助手灵动岛 & 系统通知 · 一键切耳机/音箱 · 极致纯 USB 省电

**简体中文** · [English](README_EN.md)

[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE)
[![Platform](https://img.shields.io/badge/Host-Windows%2010%2F11%20%7C%20macOS%2013%2B-0078D6)](#compatibility)
[![Client](https://img.shields.io/badge/Client-Android%208.0%2B%20%7C%20HarmonyOS%20%7C%20iPadOS-3DDC84)](#compatibility)
[![Latency](https://img.shields.io/badge/USB%20Latency-%3C%202ms-5fd4a1)](#why-airdesk)
[![APK](https://img.shields.io/badge/Native%20Shell-66KB%20APK-orange)](#security)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-%E5%8E%9F%E7%89%88%E5%89%8D%E7%AB%AF%E5%9C%A8%E7%BA%BF%E4%BD%93%E9%AA%8C-8a63f6)](https://1105355879zzy.github.io/AirDesk/)

[效果与动效](#-demo) · [Windows 快速上手](#-quick-start) · [macOS 快速上手](#macos-quick-start) · [核心亮点](#-features) · [设备兼容与校园网](#compatibility) · [macOS 平台说明](#macos-notes) · [隐私与安全](#security) · [在线交互体验](https://1105355879zzy.github.io/AirDesk/)

<br/>

<img src="docs/screenshots/hero_showcase.png" alt="AirDesk 主视觉：3:2 横屏流体歌词 + 实机原生竖屏" width="96%" />

</div>

---

<a id="why-airdesk"></a>
## 为什么做 AirDesk？

不想让桌角吃灰的旧平板继续接灰，但试了一圈传统的「虚拟副屏推流方案」后发现三个痛点：**持续硬解视频流导致平板发烫掉电、画质压缩不够通透、只给一块空屏还得自己天天拖窗口**。

于是有了 **AirDesk**——不装虚拟显卡驱动、不推视频流，仅靠一根普通 USB 数据线（`adb reverse` 本地回环）或受 4 位配对码保护的局域网/USB 共享网桥每秒同步几 KB 状态数据，全部字体、毛玻璃、流体光晕与粒子动效都在平板端**原生满血分辨率渲染**：

| 对比维度 | 传统投屏 / 虚拟副屏方案 | AirDesk（原生伴侣屏） |
| :--- | :--- | :--- |
| **延迟与清晰度** | 视频流编码传输，偶发掉帧或字体发虚 | **原生像素级清晰度**，`adb reverse` 延迟 `< 2ms` |
| **发热与续航** | 长时间解码视频流，平板温热甚至越充越掉电 | **冰凉省电** + Android 内置「纯 USB 省电模式」（暂停 Wi-Fi/蓝牙、降 60Hz，退出逐项无损恢复） |
| **桌搭美学** | 干巴巴的空扩展屏，需要自己折腾小组件 | 放歌自动切入 **流体双语歌词**，停播优雅回归 **StandBy 极简大时钟** |
| **AI 编程联动** | 需要反复切窗口盯终端 / IDE 进度 | 顶部 **AI 灵动岛 + 系统通知**自动监听进度，**等待确认 / 跑完任务时边缘呼吸光与通知双提醒** |
| **免安装先体验** | 必须先装完驱动和客户端才能看效果 | 提供 **100% 原版成品前端在线体验**（仅 ~500KB，开 GitHub Pages 即点即玩，非简化小样！） |

---

<a id="-demo"></a>
## ✨ 界面与动效演示

### 独立切歌动效特写：400 粒子随风飘散 · 整屏流体换色（双方向无缝循环）

> 30fps 逐帧零丢帧实录（24 位真彩直显，零 GIF 噪点）；如需观看完整 `1860×1224` 超清 MP4（仅 2.47MB），请点击查看 [`docs/screenshots/airdesk_cover_wind.mp4`](docs/screenshots/airdesk_cover_wind.mp4)。  
> 💡 **想亲自点切歌、滑封面体验原版 400 粒子与 AI 灵动岛？** 直接访问在线体验页 `https://1105355879zzy.github.io/AirDesk/`（**100% 真实成品前端直出**，仅约 500 KB，无后端依赖，开启 GitHub Pages 即可用）。

<div align="center">
  <img src="docs/screenshots/airdesk_cover_wind.webp" alt="AirDesk 400 粒子随风飘散切歌与整屏流体换色独立特写" width="88%" />
</div>

<br/>

### 招牌动效定格 · AI 灵动岛三态闭环 · 桌搭效率四件套

<div align="center">
  <img src="docs/screenshots/feature_particle_transition.png" alt="400 粒子随风飘散切歌与封面实时取色流体光" width="96%" />
  <br/><br/>
  <img src="docs/screenshots/feature_ai_island.png" alt="AI 编程助手灵动岛三态闭环：执行中、琥珀光等待确认、翡翠绿完成轻结果卡" width="96%" />
  <br/><br/>
  <img src="docs/screenshots/feature_desk_essentials.png" alt="桌搭效率四件套：一键切耳机音箱、底部快捷胶囊、待机大时钟与 66KB 原生壳" width="96%" />
</div>

---

<a id="-quick-start"></a>
## 🚀 Windows 3 分钟快速上手

### 方式 A：小白免环境绿色版（最推荐，不用装 Python 和 Node.js）
1. 前往 **[Releases · v1.0.0](https://github.com/1105355879zzy/AirDesk/releases/tag/v1.0.0)** 下载 **`AirDesk-v1.0.0-win64-standalone.zip`** 并解压；
2. 直接双击 **`AirDesk.exe`**（首次如遇 Windows 未签名蓝框提醒，点「更多信息 → 仍要运行」），程序会静默常驻在右下角系统托盘并自动配置 `adb`；
3. 电脑浏览器打开 `http://127.0.0.1:18720` 可立即预览（平板连线见下方第 2–3 步）。

> 想要超轻量包（仅 ~850KB，需本机有 Python 3.11+、免 Node.js）？也可在同一 Release 页下载 **`AirDesk-v1.0.0-windows.zip`**，解压双击 `start_airdesk.bat`。

### 方式 B：从源码运行（开发者）
- **环境前提**：Windows 10 / 11 · **Python 3.11+**（有 `uv` 自动优先）· **Node.js 20+**（有 `pnpm` 自动优先）

```bash
git clone https://github.com/1105355879zzy/AirDesk.git
cd AirDesk
```
直接双击根目录下的 **`start_airdesk.bat`**，首次会自动创建 `backend\.venv`、安装依赖、构建前端并拉起右下角系统托盘。

### 第 2 步：在平板上开启 USB 调试（仅首次）
1. 打开平板 **设置 → 关于平板**，连续点击版本号 7 次开启「开发者模式」。
2. 进入 **开发人员选项**，打开 **USB 调试**（部分机型建议顺手打开「仅充电模式下允许 ADB 调试」）。
3. 用**支持数据传输的 USB 线**连接电脑，弹窗时勾选 **「始终允许」** 并确定。

### 第 3 步：一键安装 66KB 平板全屏外壳（或直接用浏览器）
- 右键 Windows 托盘 **AirDesk 图标** → 点击 **「在平板打开 AirDesk App」**，首次会自动通过 USB 安装 66KB 原生沉浸全屏壳并拉起；
- 如不想安装任何 APK，也可在托盘点 **「在平板浏览器打开」**，再通过浏览器菜单「添加到桌面」全屏使用。

---

<a id="macos-quick-start"></a>
## 🍎 macOS 快速上手

- **环境前提**：macOS 13+（Apple Silicon / Intel）· **Python 3.11+**（有 `uv` 自动优先）· **Node.js 20+**（有 `pnpm` 自动优先）

```bash
git clone https://github.com/1105355879zzy/AirDesk.git
cd AirDesk
```

### 方式 A：双击菜单栏一键启动（推荐）
- 在访达中直接双击根目录的 **`start_airdesk.command`**，首次会自动创建 `backend/.venv`、安装依赖、构建前端并拉起右上角 macOS 菜单栏常驻程序（`scripts/tray_macos.py`）。
- 点击屏幕右上角 **AirDesk 菜单栏图标**即可：
  - 一键打开 **iPad 扫码配对页**（`http://127.0.0.1:18720/pair`）或复制推荐访问地址；
  - 开关 **Agent 任务系统通知**、**开机自动启动**（`LaunchAgents`）与 **允许局域网 / iPad 访问 (`0.0.0.0`)**；
  - 通过二级菜单控制已连接的 Android / 鸿蒙 USB 平板（自动按需配置 Darwin `adb`）。

### 方式 B：命令行无头启动
```bash
backend/.venv/bin/python scripts/launch_airdesk.py --lan
```
> 提示：iPad / 局域网模式无需 `adb`；如需在 macOS 上同时通过 USB 连接 Android / 鸿蒙平板，可追加 `--adb` 参数自动配置 Android Platform-Tools。

---

<a id="-features"></a>
## 🎯 核心亮点一览

- **「轻」美学流体歌词 & 封面手势**：Windows 直读全局 SMTC（网易云、QQ 音乐、Spotify、Apple Music、浏览器通吃），macOS 通过官方 AppleScript/JXA 接入 Apple Music / Spotify / VLC；`30px` 无框封面 + 10 秒潮汐光晕 + **1.4 秒 400 粒子随风飘散切歌** + L1 光影微放大双语歌词；封面区支持**左右滑切歌、双击红心、单击暂停/播放**与纯净专注模式。
- **AI 编程助手灵动岛 & Agent 系统通知**：零侵入纯本地只读监听 **Antigravity**、**Codex**、**Claude Code**（多助手叠层轮播）；展开看 4 站阶段轨道与最近足迹；**等待确认（琥珀光）**或**任务完成（翡翠绿轻结果卡 + 改动文件清单 + 一键归档）**时边缘呼吸光提醒。
  - **macOS 菜单栏系统通知**：`tray_macos.py` 内置 **「Agent 任务系统通知」** 开关，在任务完成、等待确认或出错时推送原生 macOS 通知；
  - **前端 Dock 3 档切换**：底部快捷控制栏支持在 **`系统通知`** / **`通知 + 灵动岛`** / **`仅灵动岛`** 三种模式间一键切换，按专注程度自由组合。
- **桌搭高频细节**：悬浮音量胶囊内藏 **一键切耳机 ⇄ 音箱**（Windows 原生 COM `IPolicyConfig` / macOS 原生 `CoreAudio`）；硬件监测支持「常驻 / 高负载自动浮现 / 隐藏」三态（Windows NVIDIA GPU + macOS Apple Silicon 统一内存 / Intel GPU）；待机大时钟带电脑端缓存天气（平板零流量）、**昼夜微光自适应**、夜间护眼与 **纯本地「今日足迹」极简夜卡**（统计听歌数/时长、单曲循环之最、AI 完工数与专注时长，支持一键保存 `1080×1350` 高清分享图）；断线 5 秒优雅滑回本地时钟。
- **66KB 原生壳 & 可选纯 USB 省电**：Android 端提供零依赖纯原生 WebView 壳（防息屏、无地址栏、四向重力感应）；USB 绑定专属副屏序列号防误伤主力手机，支持 **5 项独立省电开关**（Wi-Fi / 蓝牙 / 60Hz / 勿扰 / 后台同步）随时单项热恢复，并内置休眠唤醒无感自愈。

---

<a id="compatibility"></a>
## 📱 设备兼容性与 iPad / 校园网连接

| 设备类型 | 连接方式 | 兼容状态 | 说明 |
| :--- | :--- | :---: | :--- |
| **3:2 / 16:10 Android & HarmonyOS 2–4 平板**（Android 8.0+） | USB 有线 + 66KB 原生 App | **完整支持** | 主力实机调校于华为 MatePad Air 11.5"（3:2），跨品牌通用；个别 ROM 锁 60Hz 键值不同会自动安全跳过 |
| **HarmonyOS NEXT 5.0+ 平板** | 局域网 Wi-Fi 浏览器 PWA | **网页 PWA 可用** | HarmonyOS NEXT 5.0+ 不再兼容 Android APK 与常规 ADB 调试，可通过 `/pair` 扫码或 4 位配对码全屏使用 |
| **Android 手机**（Android 8.0+） | USB 有线 / 局域网 | **自适应可用** | 独立隔离 `<540px` 窄竖屏单列与 `<430px` 矮横屏模式，避让边缘返回手势 |
| **iPad / iPhone（Safari PWA）** | `/pair` 二维码 + Bonjour `.local` / USB 互联网共享 | **开箱即用** | 扫描电脑 `/pair` 二维码自动完成 4 位 PIN 验证并隐藏 URL 参数，添加到主屏幕全屏使用（需在系统设置关闭自动锁屏） |

### iPad 扫码配对与校园网 USB 共享网桥
1. **一步扫码自动登录**：点击 macOS 菜单栏 **「显示 iPad 配对二维码」**（或在电脑浏览器打开 `http://127.0.0.1:18720/pair`），iPad 相机扫码后会自动校验 4 位配对码并清除 URL 中的 `?pin=` 参数；默认优先使用 Bonjour 地址 **`http://<Mac>.local:18720`**。
2. **校园网 AP 隔离（同 Wi-Fi 无法互访）**：用 USB-C / Lightning 线将 iPad 连接至 Mac，在 macOS **系统设置 → 通用 → 共享 → 互联网共享**中开启「通过 **iPad USB** 共享」；`/pair` 会自动识别 **`bridge100`** USB 共享网桥地址，直接绕过校园网 AP 隔离在 Safari 中打开。
3. **仅本机监听模式**：在公共 Wi-Fi 下可在 macOS 菜单栏关闭「允许局域网 / iPad 访问 (`0.0.0.0`)」，使服务仅绑定 `127.0.0.1`，不向局域网暴露端口。

> 欢迎在 [Issues · 设备兼容反馈](.github/ISSUE_TEMPLATE/device_compatibility.md) 提交你的实测机型！

---

<a id="macos-notes"></a>
## 💻 macOS 平台能力与透明说明

为了保证零侵入、免 `sudo` 且完全遵守 macOS 系统安全边界，macOS 端采用以下原生实现方案：

- **GPU 监控（Apple Silicon / Intel）**：通过**免 `sudo`** 的 `/usr/sbin/ioreg` 查询 `IOAccelerator` 性能统计，无需管理员权限或 `powermetrics`，即可获取 Apple Silicon（M1–M4 统一内存）与 Intel Mac 的 GPU 型号、利用率与显存/统一内存占用。
- **音频输出切换与音量同步**：通过 Python `ctypes` 直接调用 macOS 原生 **`CoreAudio`** 框架实现耳机 ⇄ 音箱一键切换、虚拟设备过滤与主音量/静音同步，零外部命令行工具依赖。
- **媒体信息与播放控制**：通过官方自动化接口 **AppleScript / JXA** 接入 **Apple Music、Spotify、VLC**。
  - **透明说明**：**macOS 15.4+ 已对私有 `MediaRemote.framework` 施加严格 entitlement 限制**，AirDesk 明确不采用绕过系统权限检查的私有 Hook；
  - Windows 端的 `netease_probe.py` 为 **Windows 独占模块**；在 macOS 端，双语歌词匹配与 `800×800` 高清封面补全统一通过公开接口完成。

---

<a id="security"></a>
## 🔒 隐私、安全与透明说明

1. **纯本地架构，零遥测上传**：所有媒体状态、AI 会话摘要与硬件数据均仅在你的本机回环（`127.0.0.1`）或受配对码保护的局域网内传输，不向任何第三方服务器上传隐私数据（仅按需从公开接口拉取歌词、封面与本机天气）。
2. **关于 66KB `AirDesk.apk` 的校验与权限**：
   - **文件大小**：`66,343 bytes`（v1.1.0）
   - **SHA256**：`EB5E86184C672EDC89BF08C405CB7CC4F1C52CC4545CA764C42B39AEAE354EBE`
   - **声明权限**：仅 `android.permission.INTERNET` **1 项权限**（`allowBackup="false"`，无存储/定位/通讯录/后台常驻权限）
   - 全部 Java 源码与无 Gradle 构建脚本均在 [`android-shell/`](android-shell/) 目录完全透明，可随时自行签名重建。
3. **关于网易云音乐高清封面/红心增强探针（`netease_probe.py`，仅 Windows）**：
   - 为弥补 Windows SMTC 不提供网易云歌曲 ID 与红心状态的局限，`netease_probe.py` 仅对本机网易云进程执行**只读读取**（仅提取当前歌曲 ID 与播放进度用于获取 800×800 高清封面与精准双语歌词），**零内存写入、零账号读取、零数据外发**；如个别安全软件提示只读进程访问，属于正常启发式提醒，亦可随时切回任意其他播放器仅走 Windows 原生 SMTC。
4. **局域网 4 位配对码防爆破护栏**：
   - 本机浏览器与 USB `adb reverse`（loopback）永远免密零感知；`/api/lan-info` 与 `/pair` 配对二维码页严格限制仅本机回环可访问（非本机返回 HTTP 403）；
   - 非回环局域网客户端必须提供 4 位配对码（默认持久化保存于 `backend/.cache/lan_pin.txt`，可在托盘/菜单栏查看或通过 `AIRDESK_LAN_PIN` 自定义），**连续输错 5 次自动触发 60 秒冷却锁定（HTTP 429 / WS 4429）**，同时强制校验 WebSocket `Origin`。

---

## ⚙️ 进阶配置与常见问题

<details>
<summary><b>🤖 AI 编程助手接入（含可选 Claude Code 毫秒级 Hook 与自定义 API）</b></summary>

AirDesk 默认**零配置自动只读监听**以下本地目录：
- **Antigravity**：`~/.gemini/antigravity/brain/*/.system_generated/logs/transcript.jsonl`
- **Codex**：`~/.codex/sessions/**/rollout-*.jsonl`（支持 `exec_command` / `shell_command` / `update_plan` / `apply_patch`）
- **Claude Code**：`~/.claude/projects/**/*.jsonl`（支持 `TodoWrite` / `Read` / `Edit` / `Bash` / `AskUserQuestion`）

**可选：为 Claude Code 开启毫秒级精确通知（Hook）**  
在 `~/.claude/settings.json` 中加入（将 `<AirDesk目录>` 替换为本机实际路径，macOS 可用 `python3`）：
```json
{
  "hooks": {
    "UserPromptSubmit": [{ "hooks": [{ "type": "command", "command": "python <AirDesk目录>/scripts/claude_hook.py UserPromptSubmit" }] }],
    "PreToolUse": [{ "hooks": [{ "type": "command", "command": "python <AirDesk目录>/scripts/claude_hook.py PreToolUse" }] }],
    "Notification": [{ "hooks": [{ "type": "command", "command": "python <AirDesk目录>/scripts/claude_hook.py Notification" }] }],
    "Stop": [{ "hooks": [{ "type": "command", "command": "python <AirDesk目录>/scripts/claude_hook.py Stop" }] }]
  }
}
```

**自定义脚本推送接口**（`POST http://127.0.0.1:18720/api/ai-event`）：
```json
{
  "id": "my-script:01",
  "provider": "custom",
  "label": "本地训练",
  "status": "completed",
  "summary": "模型微调完成 (loss 0.142)",
  "needsAttention": true
}
```
</details>

<details>
<summary><b>🔧 可选环境变量一览</b></summary>

| 变量名 | 默认值 | 说明 |
| :--- | :--- | :--- |
| `AIRDESK_PORT` | `18720` | 服务监听端口 |
| `AIRDESK_HOST` | `127.0.0.1` | 监听地址（给 iPad 局域网使用时可设为 `0.0.0.0`） |
| `AIRDESK_LAN_PIN` | 自动生成 4 位码 | 自定义局域网配对码（4–16 位） |
| `AIRDESK_TABLET_ECO` | `1` | 设为 `0` 启动时默认关闭纯 USB 省电模式 |
| `AIRDESK_WEATHER_CITY` | 自动定位 | 手动指定天气城市（如 `Shanghai`） |
| `AIRDESK_WEATHER_COORDS` | 自动定位 | 手动指定经纬度（如 `31.23,121.47`） |
| `AIRDESK_DEVICE_SERIAL` | 自动绑定 | 手动指定绑定的 USB 设备序列号 |
| `AIRDESK_DATA_DIR` | `backend/.cache` | 自定义可写数据与缓存目录（设置、PIN、统计、封面、歌词缓存） |
</details>

<details>
<summary><b>❓ 常见问题（连不上 / 断电恢复 / 自行重编 APK）</b></summary>

- **平板插上线没反应？** 确认使用支持数据传输的 USB 线（非纯充电线），开启 USB 调试并允许 RSA 授权；右键托盘 / 点击菜单栏 → **查看运行日志**可查详情。
- **突然拔线或电脑断电，Android 平板 Wi-Fi/蓝牙怎么恢复？** 省电前会自动持久化原设置；重新插上数据线并双击 **`restore_tablet.bat`**（Windows）或 **`restore_tablet.command`**（macOS），或在托盘点「立即恢复平板设置」即可逐项无损还原。
- **如何自己重新编译 `AirDesk.apk`？** 配置好 JDK、Pillow 与 `ANDROID_HOME`（Android SDK 34），设置 `AIRDESK_KEYSTORE_PASS` 后运行 `python android-shell/build_apk.py` 即可生成并校验签名。
</details>

---

## 🧭 设计边界（不做清单 / Non-Goals）与已验证机型

为了守住 AirDesk 的「轻」与安静桌面器物感，以下方向**明确不做**：
- **不做聊天 / 邮件 / 系统全量通知转发**：避免把安静的伴侣屏变成制造焦虑的弹窗屏（仅提供专注的 AI 编程 Agent 任务状态提醒，且可随时切换为纯灵动岛）。
- **不做通用小组件商店 / 自由拖拽看板**：宁可把一套布局雕琢到像素级耐看，也不做成臃肿杂货铺。
- **不做视频流投屏 / 虚拟显卡扩展屏**：已有成熟串流工具负责该场景，AirDesk 专注零解码发烫的原生渲染伴侣屏。

> **已验证机型**：Windows + Android 端主力实机验证于 **华为 MatePad Air 11.5" (2023 / HarmonyOS 4.2)**；macOS 端已实机验证于 **Apple Silicon Mac（M4 GPU + CoreAudio + 菜单栏 + iPad `/pair` 扫码）**；欢迎实测其他机型后通过 [设备兼容反馈模板](.github/ISSUE_TEMPLATE/device_compatibility.md) 提交报告。

---

## 🏗️ 项目结构与开发测试命令

```text
airdesk/
├── .github/workflows/ci.yml  # 双平台 GitHub Actions CI（Windows / macOS pytest + 前端构建）
├── backend/                  # FastAPI + WebSocket 服务端（Windows / macOS 双平台）
│   ├── pairing.py            # 纯 Python QR 码生成、局域网/Bonjour/bridge100 发现与 /pair 配对页
│   ├── app_paths.py          # 可写运行目录与环境变量抽象（支持自定义数据/工具/日志目录）
│   ├── collectors/           # Windows SMTC/网易云探针、macOS JXA 媒体/CoreAudio/ioreg GPU、双语歌词、AI 监听、今日足迹与天气
│   ├── tests/                # 178 项跨平台后端自动化回归测试
│   └── requirements.txt      # 双平台条件依赖（开发测试见 requirements-dev.txt）
├── frontend/                 # React 19 + TypeScript + Vite + Tailwind CSS v4 流体界面
├── android-shell/            # 零依赖 66KB 原生 Android WebView 沉浸全屏外壳与构建脚本
├── scripts/                  # Windows 托盘、macOS 菜单栏 (tray_macos.py)、启动器与 Claude Code Hook
├── docs/                     # 100% 原版前端 GitHub Pages 在线演示包 (~502KB) 与高清宣传素材 (screenshots/)
├── start_airdesk.bat         # Windows 一键初始化与无黑框托盘启动器
├── restore_tablet.bat        # Windows 一键恢复平板省电设置工具
├── start_airdesk.command     # macOS 一键初始化与菜单栏启动器
└── restore_tablet.command    # macOS 一键恢复平板省电设置工具
```

```bash
# 安装测试依赖并运行全量后端单测（178 项；Windows 请用 .\backend\.venv\Scripts\python.exe）
backend/.venv/bin/python -m pip install -r backend/requirements-dev.txt
backend/.venv/bin/python -m pytest backend/tests -v

# 前端类型检查与生产构建
cd frontend && pnpm typecheck && pnpm build
```

---

## 📄 开源协议与社区

本项目基于 **[GNU General Public License v3.0 (GPL-3.0)](LICENSE)** 协议开源。  
你可以自由免费使用、学习与修改；如果你修改并二次分发本项目或其衍生版本，请遵循 GPL-3.0 协议同样保持开源并保留原作者署名。

感谢 **[LINUX DO](https://linux.do)** 社区的开源氛围与交流分享，欢迎各位佬友试用、提 Issue 或 PR！

---

<div align="center">
  如果 <b>AirDesk</b> 让你的吃灰旧平板重新亮了起来，欢迎点一颗右上角的 ⭐ <b>Star</b> 支持一下！
</div>
