# Clack Clack 0.2.45 逆向分析报告

> 目标：官方 Windows x64 安装包 `Clack-Clack-0.2.45-Windows-x64-setup.exe`
> SHA-256 `7ce92c90302e120b878012a022db53758186ab4e0320b16e7fb824afb14ececd`

> 本文记录 0.2.45 主程序的静态逆向与重建过程。文中引用的 REA / Ghidra 证据文件（`ev/`、`ghidra_proj/` 等）未随本仓库分发。

## 1. 包结构与安装器

- `file`: `PE32 executable (GUI) Intel i386, Nullsoft Installer self-extracting archive, 5 sections`。
- 7-Zip 识别为 `Nsis`（`SubType = NSIS-3 Unicode BadCmd=13`，LZMA 固实压缩）。内容（9 项，解包后 7.8MB）：
  - `clack-clack.exe` 7,700,992 字节（PE32+ x64，Tauri 应用主程序）
  - `WebView2Loader.dll` 160,880 字节
  - `$PLUGINSDIR/`：`nsis_tauri_utils.dll`、`nsDialogs.dll`、`StartMenu.dll`、`NSISdl.dll`、`nsExec.dll`、
    `System.dll`、`modern-wizard.bmp`
- 标准 **Tauri bundler NSIS 安装器**（currentUser 模式，写 HKCU `Uninstall\Clack Clack`、
  开始菜单快捷方式，含 nsis_tauri_utils 插件）。
- 安装包内两个文件与官方安装后目录中同名文件的 SHA-256 完全一致：
  `clack-clack.exe` = `6105c02f…`，`WebView2Loader.dll` = `86545b66…`。

上游信息（来自可公开访问的 GitHub API / raw）：
- 仓库 `Chingyim/Clack-Clack`（仅 README/GIF/latest.json，无源码；Gitee 镜像 `chingyim/clack-clack`）；
- latest.json：`version 0.2.45`、`published 2026-12-20`、`assets{macos-arm64, macos-intel, windows-x64, windows7-x64}`，
  其中 `windows-x64` 的 sha256 与官方安装包一致；
- release tag `v0.2.45`，资产名 `Clack-Clack-0.2.45-Windows-x64-setup.exe` 等。

## 2. 主程序静态特征（REA）

- PE32+ x86-64，ImageBase `0x140000000`，10 个段（.text 0x3eaaa0、.rdata 0x32c0e8 …），
  未签名（无证书表），见 `pe_hardening.json`。
- 导入表 38 DLL / 397 函数（`pe_imports.json`），imphash `a07d357617d9736aef17628878723879`；
  含 d3d11.dll、dwmapi.dll、winmm.dll、ole32、xinput（动态 LoadLibrary）等。
- 无 cargo-auditable `.dep-v0` 段；`rustc commit 20ddd01716a87c0fcf06ae4752d85a4abc15bcdf`。
- 构建机路径泄露：`~/.cargo/registry/src/rsproxy.cn-e3de039b2554c837/<crate>-<ver>/…`，
  因此可列出全部依赖与版本：
  `tauri 2.12.7 / tauri-utils 2.10.4 / tauri-runtime-wry 2.12.5 / wry 0.57.3 / tao 0.37.3 /
   tauri-plugin-autostart 2.7.0 / tauri-macros 2.7.6 / tauri-codegen 2.7.6 / muda 0.20.0 /
   tray-icon 0.25.1 / webview2-com 0.39.1 / windows 0.62.2 / windows-core 0.62.2 /
   windows-registry 0.6.1 / reqwest 0.12.28 / hyper 1.12 / rustls 0.23.46 / ring 0.17.14 /
   rustls-webpki 0.103.17 / tokio 1.54.1 / rfd 0.15.4 / image 0.25.10 / png 0.18.1 /
   phf 0.13.1 / base64 0.22.1+0.23.1 / sha2 0.10.9 / semver 1.0.28 / glob 0.3.4 / regex 1.13.2 /
   time 0.3.55 / anyhow 1.0.105 / cfb 0.14.0 / softbuffer 0.4.8 / ctor 1.0.14 …`
- 应用自身模块（panic 路径）：`src/lib.rs`、`src/state.rs`、`src/settings.rs`、`src/update.rs`、
  `src/audio_monitor.rs`、`src/fullscreen.rs`、`src/win7_surface.rs`、`src/platform/windows.rs`、`src/error.rs`、`src/util.rs`。
- 资源：RT_ICON×6（16/24/32/48/64/256，PNG 内嵌），RT_GROUP_ICON 引用之；已还原 `original_icon.ico`。
- 版本资源：ProductName `Clack Clack`，ProductVersion `0.2.45`。

## 3. Tauri 配置与内嵌前端

- identifier `dev.mossling.companion`，description `An original local-first desktop input companion`，
  CSP `default-src 'self'; img-src 'self' asset: http://asset.localhost data:; style-src 'self' 'unsafe-inline'; connect-src 'self' ipc: http://ipc.localhost; script-src 'self'`。
- 主窗口（前端 `c-DwdWpPjb` 中的默认 window 配置，Rust 侧实际创建）：
  label `main`、title `Clack Clack`、564×480（逻辑，1.25DPI 下物理 705×600）、
  resizable=false、decorations=false、transparent=true、shadow=false、alwaysOnTop=true、
  skipTaskbar=true、focus=false、focusable=false、backgroundThrottling=disabled、背景 `#00000000`。
- 附加 WebView2 参数（diag.log 实测）：
  `--disable-features=msWebOOUI,msPdfOOUI,msSmartScreenProtection,CalculateNativeWinOcclusion --disable-background-timer-throttling --disable-backgrounding-occluded-windows --disable-renderer-backgrounding`
- 内嵌前端（brotli 压缩、phf map @ file 0x66FEE8，16 项）：
  `/index.html`、`/settings.html`、
  `/assets/e-DoTqr9-l.js`（主窗口入口，1.36MB 混淆）、`/assets/c-DwdWpPjb.js`（i18n 词典/默认设置/Tauri API 封装，755KB）、
  `/assets/c-NnxDdNV-.js`（渲染核心+设置面板，2.17MB）、`/assets/e-Bc9pLvLb.js`（设置窗口壳，226KB）、
  `/assets/frame-clock.worker-CY0b4jYD.js`（帧计时 Worker，169B）、
  `r-CHAdmMsD.css`（24KB）、`r-aRLm1GxX.jpg`（460×460 微信赞赏码）、8 个 wav（键盘/鼠标音效+猫叫）。
- 前端 JS 被 **javascript-obfuscator** 混淆（字符串数组、控制流平坦化、`_0x` 随机名）；
  webcrack 2.16 去混淆后可读（见 `frontend-deobf/`）。
- 默认设置对象、15 个品种列表、9 国语言词典均在 `c-DwdWpPjb.js`；
  关键常量：版本 `0.2.45`、口味（键盘 tone：mx-clear/mx-blue/mahjong；鼠标：crisp/g502）、
  15 种猫：black/wangcai/siamese/tuxedo/huangzongzi/golden/silver/ragdoll/lioncat/calico/lihua/bengal/amshort/bluewhite/blue。

## 4. 前后端协议（从去混淆 JS + 二进制字符串互证）

（完整表见 [`docs/PROTOCOL.md`](PROTOCOL.md)「前后端协议」一节。）

- 25 个 invoke 命令名出现在二进制字符串表（`get_stateset_hit_regionsregionsget_settings_state…` 合并串，
  offset 4395487）与前端调用处一一对应。
- 事件名：`pet-input`、`pet-settings`、`pet-action`、`panel-status`、`pet-dpi-changed`、`dj-audio`、
  `gamepad-frame`、`settings-navigate`、`update-progress`。
- 结构体字段名串（offset 4359032–4366544）与前端字段逐一对应：
  `InputFrame`(ly/rx/ry/lt/rt/…/keys/buttons/cursor/mouseDelta/pulses/privacy/capsLock/inputLayout/typingActive/atMs/permissions)；
  `Settings` 全部 camelCase 字段；`HitRegion{x,y,width,height,kind(rect|ellipse)}`；
  `FullscreenTarget{id,name,dir}`；`RunningApp{id,appName,title,dir}`；`UpdateCheckResult{available,current,version,notes,size,file}`；
  `AutostartState{enabled,requiresApproval}`。
- 设置校验：`cat-name-unknown/duplicate/long/empty/invalid`（>16 字符、控制字符、重名，前端与 Rust 均校验）、
  `Scale must be a finite number`、`Stored scale is invalid`。
- settings.json 真实样本（`%APPDATA%\dev.mossling.companion\settings.json`）：
  `{settings{…37 字段}, position{x,y}, positions{"2560x1440@0,0":{x,y}}}`；
  `diag.log` 每行 `<epoch_ms> <message>`，实测日志如
  `d3d11 swapchain ready driver=1 level=0xb100 705x600`、
  `win10+ dedicated d3d11 transparent surface installed`、
  `webview2 startup version=159.0.4402.78 win7_surface=true args=…`、
  `webview2 process_failed_handler_installed`、
  `click_through reset on launch`、
  `window jumped from Some((2128, -190)) to (1825, 750) Ok((705, 600))`。

## 5. 原生实现要点（字符串 + REA/Ghidra 证据）

- **命令分发**：Ghidra 分析出 Tauri `generate_handler!` 生成的巨型 match（`FUN_1401c2a52`，2923 行伪代码，
  `ev/FUN_1401c2a52.c`）：按命令名长度+字节比较（如 `get_state` = 8 字节常量 + 'e'），
  反序列化参数、调用各命令；含 "Settings are unavailable" 等错误构造。
  `get_state` 字符串 xrefs → 0x1401c3539/40（`ev/xrefs_get_state.json`）。
- **原生表面**（`src/win7_surface.rs`）：相关字符串
  `CLACK_NATIVE_SURFACE`、`CLACK_WIN7_LAYERED`、`win_arm64 host detected; using UpdateLayeredWindow`、
  `d3d11 init failed; falling back to UpdateLayeredWindow`、`win7 layered surface installed`、
  `win10+ dedicated d3d11 transparent surface installed`、`Failed to create native pet surface`、
  `d3d11 present failed hr=0x`、`mossling-d3d11-present`、类名 `ClackClackSurface`。
  前端在 CPU 表面模式下用离屏 canvas 逐帧 `getImageData`（RGBA 直通 alpha，只推 dirty rect），
  通过 `present_win7_frame` raw body + headers（x-width/x-height/x-rx/x-ry/x-rw/x-rh）送入；
  Rust 端校验 `Invalid frame dimensions` / `Frame byte length mismatch` / `Invalid frame sub-rectangle`。
  线程 DPI 上下文注意点：IPC 回调线程上下文可能被 WebView2 切换，导致 UpdateLayeredWindow 坐标被当逻辑坐标
  （本次重建排查时实证，重建版调用前已强制切到 PER_MONITOR_AWARE_V2）。
- **输入**：RAWINPUT 隐藏消息窗（类名 `ClackClackRawInputSink`，线程 `mossling-input-windows`）注册
  keyboard/mouse `RIDEV_INPUTSINK`；`code` 名采用 KeyboardEvent.code 命名（ShiftLeft/KeyA/Numpad0…，
  完整表见二进制 offset 6,988,720 起 keyboard-types 字符串）；
  鼠标键 `MouseLeft/MouseRight/MouseMiddle/MouseBack/MouseForward`，滚轮 `WheelUp/WheelDown`（及横向 WheelLeft/WheelRight）；
  `SetProcessInformation/SetThreadInformation`（EcoQoS 抑制）、`IsWow64Process2`（arm64 检测）。
- **手柄**：动态载入 xinput1_4.dll→xinput1_3.dll→xinput9_1_0.dll（`XInputGetState`）；
  前端三种布局 xbox/ps5/hitbox；`gamepad-frame` 事件。
- **音频**（`src/audio_monitor.rs`）：WASAPI loopback（`dj-audio-win: started ch= … bits= … float= …`、
  `default audio endpoint changed, reconnecting`、`device lost, reconnecting`、`Start failed hr=0x…`），
  线程名 `clack-dj-audio`；计算 energy/bass/mid/high/vuLeft/vuRight/beat/bpm → `dj-audio`。
- **全屏检测**（`src/fullscreen.rs`）：枚举前台窗口，排除 `explorer.exe/shellexperiencehost.exe/
  searchhost.exe/startmenuexperiencehost.exe`，覆盖所在显示器矩形即全屏 → `pet-action` hide/show；
  日志 `fullscreen wanted=… hits=… default_hide=…`；`list_running_apps`、`pick_fullscreen_app`
  （rfd 选 exe，标题「选择要隐藏桌宠的程序」）。
- **托盘**：id `mossling-tray`，菜单 id：`swap`/`swap-<breed>`/`no-favorites`/`open-cats`/`work-mode-menu`/
  `mode-desk`/`mode-dj`/`mode-game`/`toggle-work-mode`/`visibility`/`settings`/`pause`/`privacy`/
  `clickthrough`/`reset`/`restart`/`quit`；9 国语言文案（中文：换班 / 暂无收藏… / 更多猫猫（打开图鉴）… /
  切换模式 / Party Time / Game Time / 牛马模式 / 显示 / 隐藏桌宠 / 设置… / 切换暂停 / 恢复 / 切换隐私模式 /
  切换完全穿透 / 重置桌宠位置 / 重启 Clack Clack / 退出 Clack Clack / Clack Clack — 键鼠桌面伙伴）。
  菜单动作日志 `Clack Clack menu action: <id>`。
- **更新**（`src/update.rs`）：见 [`docs/PROTOCOL.md`](PROTOCOL.md)「更新」；全部中文错误文案（网络不通，无法获取更新信息 /
  更新信息编码异常 / 更新信息格式不正确 / 更新服务返回 … / 更新信息未通过签名校验，已停止 / 内置公钥损坏 /
  下载文件校验失败，已删除，请重新下载 / 选择安装包保存位置 / …）取自原版字符串表。
  已实测：对官方 `latest.json` + `.sig`（89 字节 base64）× 内置公钥 Ed25519 验签通过。
- **崩溃恢复/心跳**：`renderer_heartbeat`（前端 5s 一次）；
  日志 `renderer heartbeat_timeout stale_ms=… allow_reload=…`、`renderer heartbeat_reload result=…`、
  `webview2 process_failed kind=… reason=… exit_code=… recoverable=… allow_reload=…`、
  `webview2 recovery_exhausted`、`桌宠渲染进程多次异常退出（N），自动恢复已暂停。请退出并重新打开 Clack Clack。诊断日志位置：…`。
- **权限**：Windows 下 `open_privacy_settings` 返回「Windows 无对应的输入监控授权页面；可在应用中暂停或开启隐私模式。」；
  未知 kind → `Unknown permission`。
- **启动重置**：`click_through reset on launch`、`Clack Clack resets click-through: …`、
  `Clack Clack resets stream background: …`（green 背景与完全穿透不跨启动保留）。
- **窗口位置**：按显示器 key `${w}x${h}@${x},${y}`（`positions` map）记忆，越界则钳制并记
  `window jumped from Some((x, y)) to (x, y) Ok((w, h))`。

## 6. REA 证据索引（未随仓库分发）

| 文件 | 内容 |
|---|---|
| `artifact_inspect.json` | REA `inspect-artifact`（PE 层） |
| `strings_evidence.json` / `strings_all.tsv` | REA `inspect-file-strings` 全量字符串（20,135 条） |
| `pe_resources.json` `pe_imports.json` `pe_hardening.json` | REA PE 检查 |
| `rustbin.json` | REA `inspect-rust-binary`（无 `.dep-v0`，rustc commit） |
| `ev/procs_full.json` | REA+Ghidra `list-procedures`（8,203 过程；内部 7,809，含 7,409 个 `FUN_*`） |
| `ev/xrefs_get_state.json` | `get_state` 字符串 → 0x1401c3539/0x1401c3540 |
| `ev/FUN_1401c2a52.c` | REA `decompile`：命令分发函数伪代码（2,923 行） |
| `ev/xrefs_update_net.json` | 「网络不通…」字符串 xref → 0x14011ca56（该函数反编译触发 Ghidra
  `Bad instruction count exceeded` 限制，见 `ev/decomp_update_check_summary.json`） |
| `ghidra_proj/clack.gpr` | Ghidra 12.2 已分析工程（`clack-clack.exe`） |
| `ghidra_headless.log` | analyzeHeadless 分析日志 |

> 环境备注：REA MCP 6.7.0 在 Windows 上因 Node `handle.stat().dev` 与 `lstat().dev` 不一致
> （3670135681 vs 0）导致所有 open_binary 报 ESTALE；REA 7.2.0 的 Windows CLI 同样受
> `sameRegularFileState` 影响，且 Ghidra `--snapshot`/现有工程仅支持 Linux/macOS。
> 因此 Ghidra 分析在 Windows `analyzeHeadless`（Ghidra 12.2 + JDK 25）完成，
> REA 7.2.0 在 WSL Ubuntu 中复用该工程（`REA_GHIDRA_PROJECT_PATH`）执行查询。

## 7. 重建对照

见仓库根 `README.md`「与原版的差异 / 已知限制」与 [`docs/PROTOCOL.md`](PROTOCOL.md)。
