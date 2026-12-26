<div align="center">

# AirDesk

**把闲置平板变成 Windows 桌面伴侣屏**

同步双语歌词 · 星海时钟与月相 · 专注计时 · AI 任务提醒 · 硬件趋势 · USB 离线显示

**简体中文** · [English](README_EN.md)

[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE)
[![Platform](https://img.shields.io/badge/Host-Windows%2010%20%2F%2011-0078D6?logo=windows&logoColor=white)](#compatibility)
[![Client](https://img.shields.io/badge/Client-Android%208.0%2B%20%7C%20HarmonyOS%20%7C%20iPad-3DDC84?logo=android&logoColor=white)](#compatibility)
[![APK](https://img.shields.io/badge/Native%20Shell-66KB%20APK-orange)](#security)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-%E5%8E%9F%E7%89%88%E5%89%8D%E7%AB%AF%E5%9C%A8%E7%BA%BF%E4%BD%93%E9%AA%8C-8a63f6)](https://1105355879zzy.github.io/AirDesk/)

[效果与动效](#-demo) · [3 分钟快速上手](#-quick-start) · [核心亮点](#-features) · [设备兼容](#compatibility) · [隐私与安全](#security) · [在线交互体验](https://1105355879zzy.github.io/AirDesk/)

<br/>

<img src="docs/screenshots/airdesk-2-desk.jpg" alt="AirDesk 2.0 · 星海时钟与 USB 桌面场景" width="96%" />

</div>

---

<a id="why-airdesk"></a>
## 为什么做 AirDesk？

想看一眼正在唱哪一句、专注还剩多久，或是 AI 有没有在等你确认，不用从手头的窗口切出去。AirDesk 通过 USB 数据线（`adb reverse` 本地回环）同步状态，平板自己绘制画面。连接后，平板不需要联网。

| 对比维度 | 传统投屏 / 虚拟副屏方案 | AirDesk（USB 原生伴侣屏） |
| :--- | :--- | :--- |
| **显示** | 编码和传输桌面视频 | 按平板分辨率渲染文字与动效，只同步状态和相关资源 |
| **功耗** | 持续解码视频流 | 可选 USB 省电模式，按需设置 Wi-Fi、蓝牙、刷新率等 |
| **桌搭美学** | 干巴巴的空扩展屏，需要自己折腾小组件 | 放歌自动切入 **流体双语歌词**，停播优雅回归 **StandBy 极简大时钟** |
| **AI 编程联动** | 需要反复切窗口盯终端 / IDE 进度 | 顶部 **AI 灵动岛**自动监听进度，**等待确认 / 跑完任务时屏幕边缘呼吸光提醒** |
| **体验** | 通常需要安装驱动与客户端 | 支持浏览器在线体验和单文件离线演示 |

---

<a id="-demo"></a>
## ✨ 界面与动效演示

### AirDesk 2.0 RC2 · 一线入轨

从星海时钟点一下歌名，进入声轨。换歌时封面随风散开，回到专注页，计时继续。下图为新版界面与三维桌面合成的宣传片画面。可在 [发布列表](https://github.com/1105355879zzy/AirDesk/releases) 查看可用版本，或从本仓库生成[单文件演示](#build)。

<img src="docs/screenshots/airdesk-2-sound.jpg" width="49%" alt="声轨与歌词" /> <img src="docs/screenshots/airdesk-2-focus.jpg" width="49%" alt="星环专注计时" />

---

<a id="-quick-start"></a>
## 快速上手

### 方式 A：Windows x64 便携版

1. 使用本地 2.0 RC4 的 `AirDesk-2.0.0-rc.4-Windows-x64.zip` 时，将整个文件夹解压到可写位置，保留 `_internal`。不需要安装 Python 或 Node.js。
2. 双击 `AirDesk.exe`。右键 Windows 托盘中的 AirDesk → **连接引导与诊断**，或打开 `http://127.0.0.1:18720/setup`。页面会随连接和授权状态自动更新。
3. 需要自检时，运行 `自检.bat`。程序使用独立端口和模拟音乐，不会操作真实播放器或平板。

**从旧版迁移**：先保持平板连接，取消旧版开机启动，从旧托盘正常退出，确认设置已恢复。新版解压到空目录，首次运行前把旧版目录拖到 `迁移旧版数据.bat` 上。它只复制设置、USB 绑定和每日足迹，不覆盖已有数据。使用同一外壳和端口可延续平板上的外观与计时。按需重新开启自启动。详见[更新说明](CHANGELOG.md)。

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

首次绑定时只连接要用作副屏的设备。若检测到多台 USB 调试设备（含待授权或离线的设备），AirDesk 会等待选择；可暂时拔掉其他设备，或在启动前用 `AIRDESK_DEVICE_SERIAL` 指定序列号。绑定后，即便只剩手机在线，也不会把安装、唤起或省电操作转给手机。

### 第 3 步：一键安装 66KB 平板全屏外壳（或直接用浏览器）
- 右键 Windows 托盘 **AirDesk 图标** → 点击 **「在平板打开 AirDesk App」**，首次会自动通过 USB 安装 66KB 原生沉浸全屏壳并拉起；
- 如不想安装任何 APK，也可在托盘点 **「在平板浏览器打开」**，再通过浏览器菜单「添加到桌面」全屏使用。

---

<a id="-features"></a>
## 🎯 核心亮点一览

- **快捷栏与控制中心**：点底栏的「菜单」，或从底边上滑展开。上滑后别松手，横移到「自动、时钟、音乐、专注」之一，看到预览后松手即可切换。只向上滑不会切页，移出预览区再松手可以取消。也可以展开后轻点或横滑选页，下滑收起。空间足够时，打开快捷栏仍能直接点播放键或切歌。控制中心顶部可切换纯净显示和全屏，下方可调整外观、亮度、方向及省电选项。「屏幕方向」和「底部读数」支持横滑预选。双击空白处或从底边上滑退出纯净显示。
- **外观**：打开「菜单 → 控制中心 → 外观」，左右滑动预览图换整套搭配，轻点其中一张单独选景。点旋转图标可预览另一种屏幕方向。时钟和专注页右上角也能直接进入选景，音乐页右上角可切换布局和动效。在「实景试看」里，按住场景名看原样，松开看新款。返回外观会保留草稿，点「取消」放弃修改。在任一界面点「应用」会保存所有更改并回到原页面，7 秒内可以撤销。
- **从时钟或专注页听歌**：点小封面或歌名进入音乐，点旁边的进度环直接暂停或继续。要回到原页，点左上角，或按住封面往下拉，看到「松开」提示后松手。想留在音乐页就往回推，等提示消失再松手。专注计时会继续走。
- **音乐**：三种布局的背景、当前歌词、进度条和播放键都从封面取色。经典模式在平板上左侧显示封面、右侧显示歌词，映词放大当前句，波峰随播放位置移动、换句时起伏。声轨的星尘沿封面下缘流动，暂停、关闭音乐律动或开启系统减少动态时静止。开关双语译文时，原句尽量保持在同一位置。播放器支持跳转时，上下拨动封面右侧的亮星，封面下缘会显示目标时间和歌词，松手后定位；想取消时，横向移开手指再松手。轻点封面播放或暂停，左右滑动切歌，双击为支持的曲目切换红心。缺图时根据曲目信息在本地绘制封套。右上角可单独开关切歌飘散与暂停像素化；音量菜单支持静音、调节音量和更换电脑输出设备。
- **完整封套**：在音乐页点歌名，或点播放键左侧的展开图标。支持红心的播放器保留收藏键，也可以点曲目信息进入。轻点大图只看原比例封面，再点一次显示曲目信息。点左上角返回音乐。电脑上按 Esc 可逐层返回。
- **歌词**：播放器通过 Windows SMTC 提供可跳转的时间轴时，轻点歌词重听，或拖动进度条预览。经典模式划过歌词不会选句。映词和声轨还可以上下拖动歌词，松手播放高亮句，转屏或切歌会取消拖动；不支持跳转时仅预览，松手约 1.35 秒后恢复跟唱。使用滚轮或方向键浏览时，点「回到当前」恢复跟唱，播放中停留 9 秒也会自动恢复。
- **待机时钟**：左右滑动空白处切换星海（新设备默认）、月汐、雾松小屋、蓝调末班车和地平线。星海的内圈亮星指时，外圈四芒星指分。外圈每点一分钟，长刻度标出整刻。轻点夜空连星，上下拖动改变星带视角，松手后缓缓回正。左右拖动月亮查看前后 30 天的月相，水面倒影随之变化，轻点回到今天。地平线用半圆刻度指时，太阳从 06:00 走到 18:00，夜里换成当天的月相。云层、山谷能见度和湖面波纹跟随电脑同步的天气变化。自动模式断线 5 秒后回到本地时钟。
- **月历与纪念日**：点时钟上的日期打开月历。左右滑动翻月，点年月可跳到其他年份。点年轮查看所选日期当地 21:00 的月相和亮面比例，从月汐进入会直接显示月相。选好日期，给它取个名字再点「固定到时钟」，就能看到还剩或已过多少天。星海会在星盘外加一圈年历，用菱形标出固定的日期。
- **今日足迹与七日星图**：点今日统计或快捷栏的足迹图标。选听歌、AI 或专注，再横滑星图回看任一天。打开「仅统计」，卡片和分享图会隐藏曲名、艺人、AI 来源名称和专注标签。浏览器可下载 `1080×1350` 的日卡和七日星图；原生壳内轻点全屏预览，截屏保存，再点返回。
- **AI 任务**：本地监听 Antigravity、Codex 和 Claude Code。待确认和报错优先显示，点顶部灵动岛可切换任务、查看阶段、足迹和文件变更。「标为已读」只收起当前提醒。需隐藏任务内容时，在控制中心打开「AI 仅显示状态」。
- **硬件趋势**：底栏默认显示 CPU 和 GPU 两条小曲线，没有 GPU 负载数据时改看内存。刚连接时先显示数字，连续采样满 15 秒后显示曲线。CPU 负载、显卡温度或显存占用偏高时，优先显示对应数字。右端箭头切换曲线和读数，记住上次选择。「控制中心 → 底部读数」可设为常驻、高负载或隐藏，隐藏后仍可从控制中心查看趋势。
  - 点曲线或数字查看近 60 秒。CPU（浅蓝）和 GPU（琥珀色）默认同图显示，点眼睛图标开关对照。平均值和峰值始终对应主线。
  - 点「峰值」或在图中滑动选定时刻，切换指标仍看同一时刻。断线和开始采样前的空白处显示「未采样」。滑到最右端松手，或点「回到最新」恢复跟踪。
- **平板供电**：在「控制中心 → 副屏省电模式」查看绑定平板的电量、接电状态、充电状态和电池温度。约每 30 秒采样，满 5 分钟后显示最近最多 30 分钟的电量曲线，断线、电脑休眠或接电状态改变后重新计时。省电关闭时也能查看。连续点按多个开关会合并保存；若电脑未确认，页面会提示核对。
- **USB 平板省电**：默认暂停 Wi-Fi、蓝牙和自动同步，开启勿扰。每次启用「减少后台活动」清理一次缓存进程，USB 重连时不重复清理。AirDesk 保持完整画质和动效。屏幕刷新率默认跟随系统，另可手动限制至 60 Hz。关闭单项时，仅恢复 AirDesk 改过的对应设置。已保存的选项会继续沿用。
- **66KB 原生壳**：零依赖原生 WebView 支持防息屏、无地址栏和四向旋转。USB 绑定指定的平板，电脑休眠唤醒后自动恢复连接。
- **专注场景**：新设备默认星环，按住圆环显示分钟刻度，每圈 60 分钟，最多三圈。松手保存，轻点时间可微调。计时开始后山谷渐亮，暂停时云雾停住，倒计时结束时日出、圆环转金。正计时满一小时后保留晨光。右上角可在星环、无尽浅海与孤碑、日蚀巨塔之间切换。日蚀巨塔的缆车随倒计时穿过云海，半程时日月重合成金环，到站时塔灯亮起。切换不打断计时。运行中 7 秒无操作会收起计时按钮，轻点空白处唤回。底栏变淡后仍可直接点按；高负载或断连时保持原亮度。
- **专注计时与足迹**：点标签更改任务，点数字上方的「倒计时」或「正计时」切换模式。倒计时开始前，在数字上向上滑动加时，向下滑动减时，每档 5 分钟。松手保存，横向移开到出现「松手取消」时松开即可撤销本次调整。轻点数字打开微调。点刻度或拖动选取 1–180 分钟，用加减键逐分钟微调。预计结束时间会跟着变化，跨午夜会标明「明天」。点「开始」直接计时，点「完成」只保存时长。运行或暂停时可加 5 分钟，总时长上限 180 分钟。刷新后可恢复进度。专注满 1 分钟可「结束并记录」，暂停后重置会先询问是否放弃。休息和重置不计入足迹，离线记录在重连后按结束日期补传，同一段只记一次。
- **休息后接着做**：在快捷栏的「专注计时」里点时间可开始、暂停或继续，打开「专注页」可调整任务和时长。也可设置休息时长（3、5、10 或 15 分钟）。休息中、暂停时或休息到点后，点专注页或计时面板的「回到…」，就能用原来的任务、时长和计时方式开始新一轮。点「结束休息」或「暂不开始」则回到待机。休息时改名或加时不影响下一轮。

---

<a id="compatibility"></a>
## 📱 设备兼容性

| 设备类型 | 连接方式 | 兼容状态 | 说明 |
| :--- | :--- | :---: | :--- |
| **3:2 / 16:10 Android & HarmonyOS 平板**（Android 8.0+） | USB 有线 + 66KB 原生 App | **完整支持** | 主力实机调校于华为 MatePad Air 11.5"（3:2），跨品牌通用；个别 ROM 锁 60Hz 键值不同会自动安全跳过 |
| **Android 手机**（Android 8.0+） | USB 有线 / 局域网 | **自适应可用** | 独立隔离 `<540px` 窄竖屏单列与 `<430px` 矮横屏模式，避让边缘返回手势 |
| **iPad / iPhone** | 局域网 Wi-Fi + 4 位配对码 | **网页 PWA 可用** | 启动服务端绑定局域网地址后，Safari 打开输入 4 位配对码并「添加到主屏幕」（需系统关闭自动锁屏） |

> 欢迎在 [Issues · 设备兼容反馈](.github/ISSUE_TEMPLATE/device_compatibility.md) 提交你的实测机型！

---

<a id="security"></a>
## 🔒 隐私、安全与透明说明

1. **纯本地架构，零遥测上传**：所有媒体状态、AI 会话摘要与硬件数据均仅在你的本机回环（`127.0.0.1`）或受配对码保护的局域网内传输，不向任何第三方服务器上传隐私数据（仅按需从公开接口拉取歌词、封面与本机天气）。
2. **关于 66KB `AirDesk.apk` 的校验与权限**：
   - **文件大小**：`66,343 bytes`（v1.1.0）
   - **SHA256**：`EB5E86184C672EDC89BF08C405CB7CC4F1C52CC4545CA764C42B39AEAE354EBE`
   - **声明权限**：仅 `android.permission.INTERNET` **1 项权限**（`allowBackup="false"`，无存储/定位/通讯录/后台常驻权限）
   - 全部 Java 源码与无 Gradle 构建脚本均在 [`android-shell/`](android-shell/) 目录完全透明，可随时自行签名重建。
3. **关于网易云音乐高清封面/红心增强探针（`netease_probe.py`）**：
   - 为弥补 Windows SMTC 不提供网易云歌曲 ID 与红心状态的局限，`netease_probe.py` 仅对本机网易云进程执行**只读读取**（仅提取当前歌曲 ID 与播放进度用于获取 800×800 高清封面与精准双语歌词），**零内存写入、零账号读取、零数据外发**；如个别安全软件提示只读进程访问，属于正常启发式提醒，亦可随时切回任意其他播放器仅走 Windows 原生 SMTC。
4. **局域网 4 位配对码防爆破护栏**：
   - 本机浏览器与 USB `adb reverse`（loopback）永远免密零感知；
   - 非回环局域网客户端必须提供 4 位配对码（默认持久化保存于 `backend/.cache/lan_pin.txt`，可在托盘查看或通过 `AIRDESK_LAN_PIN` 自定义），**连续输错 5 次自动触发 60 秒冷却锁定（HTTP 429 / WS 4429）**，同时强制校验 WebSocket `Origin`。

---

## ⚙️ 进阶配置与常见问题

<details>
<summary><b>🤖 AI 编程助手接入（含可选 Claude Code 毫秒级 Hook 与自定义 API）</b></summary>

AirDesk 默认**零配置自动只读监听**以下本地目录：
- **Antigravity**：`~/.gemini/antigravity/brain/*/.system_generated/logs/transcript.jsonl`
- **Codex**：`~/.codex/sessions/**/rollout-*.jsonl`（支持 `exec_command` / `shell_command` / `update_plan` / `apply_patch`）
- **Claude Code**：`~/.claude/projects/**/*.jsonl`（支持 `TodoWrite` / `Read` / `Edit` / `Bash` / `AskUserQuestion`）

**可选：为 Claude Code 开启毫秒级精确通知（Hook）**  
在 `~/.claude/settings.json` 中加入（将 `<AirDesk目录>` 替换为本机实际路径）：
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
| `AIRDESK_DEVICE_SERIAL` | 首次单设备自动绑定 | 指定 USB 副屏序列号，优先于本地绑定 |
</details>

<details>
<summary><b>❓ 常见问题（连不上 / 断电恢复 / 自行重编 APK）</b></summary>

- **平板插上线没反应？** 确认使用支持数据传输的 USB 线（非纯充电线），开启 USB 调试并允许 RSA 授权；右键托盘 → **连接引导与诊断**查看原因。
- **突然拔线或电脑断电，平板 Wi-Fi/蓝牙怎么恢复？** AirDesk 会在省电前备份原设置。服务运行时关闭省电，若显示「重连后恢复」或「恢复未完成」，接回原设备后会自动重试剩余项。也可点击托盘的「立即恢复平板设置」，或退出服务后连接设备并运行 **`restore_tablet.bat`**。
- **如何自己重新编译 `AirDesk.apk`？** 配置好 JDK、Pillow 与 `ANDROID_HOME`（Android SDK 34），设置 `AIRDESK_KEYSTORE_PASS` 后运行 `python android-shell/build_apk.py` 即可生成并校验签名。
</details>

---

## 🧭 设计边界（不做清单 / Non-Goals）与已验证机型

为了守住 AirDesk 的「轻」与安静桌面器物感，以下方向**明确不做**：
- **不做聊天 / 邮件 / 系统全量通知转发**：避免把安静的伴侣屏变成制造焦虑的弹窗屏。
- **不做通用小组件商店 / 自由拖拽看板**：宁可把一套布局雕琢到像素级耐看，也不做成臃肿杂货铺。
- **不做视频流投屏 / 虚拟显卡扩展屏**：已有成熟串流工具负责该场景，AirDesk 专注零解码发烫的原生渲染伴侣屏。

> **已验证机型**：目前主力实机验证于 **华为 MatePad Air 11.5" (2023 / HarmonyOS 4.2)**；欢迎实测其他机型后通过 [设备兼容反馈模板](.github/ISSUE_TEMPLATE/device_compatibility.md) 提交报告。

---

<a id="build"></a>
## 🏗️ 项目结构与开发命令

```text
airdesk/
├── backend/                # FastAPI + WebSocket 服务端（独立 SMTC / COM 音频线程）
│   ├── collectors/         # 媒体 SMTC、网易云只读探针、双语歌词、AI 监听、今日足迹、硬件与天气
│   ├── tests/              # 后端自动化回归测试
│   └── requirements.txt    # 运行依赖（开发测试见 requirements-dev.txt）
├── frontend/               # React 19 + TypeScript + Vite + Tailwind CSS v4 流体界面
├── android-shell/          # 零依赖 66KB 原生 Android WebView 沉浸全屏外壳与构建脚本
├── scripts/                # Windows 系统托盘常驻、启动器与 Claude Code Hook
├── docs/                   # 已构建的 GitHub Pages 演示与截图
├── start_airdesk.bat       # Windows 一键初始化与无黑框托盘启动器
└── restore_tablet.bat      # 一键恢复平板省电设置工具
```

```powershell
# 安装测试依赖并运行全量后端单测
.\backend\.venv\Scripts\python.exe -m pip install -r backend/requirements-dev.txt
.\backend\.venv\Scripts\python.exe -m pytest backend/tests -v

# 专注计时回归测试（使用 Node.js 22.22 验证）
node --experimental-strip-types --test frontend/tests/focusJournal.test.mjs frontend/tests/systemHistory.test.mjs

# 前端类型检查与生产构建（输出到 frontend/dist）
pnpm --dir frontend typecheck
pnpm --dir frontend build

# 单文件演示（独立于 USB 版和 docs）
pnpm --dir frontend build:offline
```

没有平板时，运行 `pnpm --dir frontend exec node scripts/offline.mjs --studio`，双击 `frontend/dist-offline/Studio.html`。在「画幅」可选 930×612 或 1245×818 并横竖切换，也可预览 390×844 手机布局。听歌、时钟和专注可以连续切换，侧栏直接换景，不打断模拟播放或计时。纯音乐、休息续接和任务提醒是独立演示，进入时重新开始。拖入本地图片，点「展开封套」查看原幅；非方形图片还可拖动滑块选取方形构图。关闭试用页后不保留图片或设置。

双击 `frontend/dist-offline/AirDesk.html` 即可在支持 import maps 的浏览器中离线体验。底部「演示」可切换待机、音乐与三种 AI 状态。播放进度、系统指标及设备列表均为模拟数据；演示计时单独保存在本地。下面的参数可以接在文件地址后面，临时预览不会改写已选的外观和视图：

| 参数示例 | 打开画面 |
| --- | --- |
| `?clockPreview=lunar` | 月汐时钟 |
| `?musicPreview=vinyl&demoTrack=3` | 声轨布局、《引力以外》与本地生成的封套 |
| `?musicPreview=classic&demoTrack=4` | 《永夜之海》、无歌词专辑页 |
| `?clockPreview=horizon&demoWeather=rain` | 雨天地平线（演示天气可选 `clear`、`partly_cloudy`、`cloudy`、`fog`、`rain`、`snow`、`storm`） |
| `?focusPreview=orbit&focusState=running&focusProgress=0.35` | 星环计时预览 |
| `?demoPreset=ai_waiting` | 模拟 AI 等待确认 |

需要单独部署静态文件时，可运行 `pnpm --dir frontend exec vite build --mode pages --outDir dist-pages`，通过静态服务器访问 `frontend/dist-pages/`。仓库中的 `build:pages` 会更新 `docs/`。

---

## 📄 开源协议与社区

本项目基于 **[GNU General Public License v3.0 (GPL-3.0)](LICENSE)** 协议开源。  
你可以自由免费使用、学习与修改；如果你修改并二次分发本项目或其衍生版本，请遵循 GPL-3.0 协议同样保持开源并保留原作者署名。

感谢 **[LINUX DO](https://linux.do)** 社区的开源氛围与交流分享，欢迎各位佬友试用、提 Issue 或 PR！

---

<div align="center">
  如果 <b>AirDesk</b> 让你的吃灰旧平板重新亮了起来，欢迎点一颗右上角的 ⭐ <b>Star</b> 支持一下！
</div>
