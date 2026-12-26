# PawClack（爪敲）· 键鼠同步桌面宠物（Clack Clack 0.2.45 开源重建版）

[![build](https://github.com/empiare/pawclack/actions/workflows/build.yml/badge.svg)](https://github.com/empiare/pawclack/actions/workflows/build.yml)

> 你敲键盘，它也敲键盘。十五只猫轮流陪你上班的键鼠同步桌宠。
>
> **PawClack**（paw + clack，猫爪敲键盘的声音）是闭源桌宠 **Clack Clack 0.2.45**（Windows x64）的**非官方开源重建**：用 Rust + Tauri 2 重新实现了原版 `clack-clack.exe` 的后端，并沿用原版前端资源（HTML / JS / CSS / 音效 / 美术），可自行编译打包为 NSIS 安装程序。为兼容原版前端，应用本体、exe 名（`clack-clack.exe`）与 identifier 保持与原版一致。
>
> 在 0.2.45 重建版基础上，本项目新增了 **3D 猫咪渲染**：全部 15 个品种都是基于原版配色构建的 three.js 程序化 3D 模型——鼠标悬停在猫身上时可以左右旋转，平时会按窗口在屏幕中的位置自动朝屏幕中轴线（屏幕中心）侧身一定角度，营造「你和猫都朝着屏幕正中」的沉浸感。原版 2D 渲染保留为后备（WebGL 不可用时自动回退）。

| 原版 2D 画面 | 3D 猫咪（本仓库新增） |
|---|---|
| ![2D 预览](docs/preview.png) | ![3D 预览](docs/preview-3d.png) |

## ⚠️ 声明与版权

- 本项目是爱好者对官方闭源软件 **Clack Clack** 的逆向学习重建，**与原作者无关，也未经原作者授权**。
- 官方仓库：[Chingyim/Clack-Clack](https://github.com/Chingyim/Clack-Clack)（免费发布官方安装包）。请优先下载和使用官方版本；喜欢的话请支持原作者。
- "Clack Clack" 名称、图标、猫猫美术、音效，以及 `frontend/`、`frontend-deobf/`、`src-tauri/icons/` 中来自官方安装包的资源，版权归原作者所有，**不属于本仓库 MIT 许可的范围**（详见 [NOTICE.md](NOTICE.md)）。
- `src-tauri/` 下的 Rust 实现代码为独立重写，按 MIT 许可证发布（详见 [LICENSE](LICENSE)）。
- 若权利人认为本仓库不妥，请通过 Issue 联系，将立即删除相关内容或下架仓库。

## 功能特性

- **3D 猫咪（本仓库新增）**：15 个品种全部为程序化 3D 模型（three.js），支持鼠标悬停左右旋转、按屏幕中轴线自动侧身朝向、眼睛 / 头部跟随鼠标；配套 3D 键盘（按键下沉）、3D 鼠标（猫爪握持）、3D 键名气泡、Party Time 打碟机与 Game Time 手柄道具——键盘 / 打碟机 / 手柄的**操作面朝向猫咪**（空格键一侧靠近猫），你从正面看到的是它们的底面 / 背面（背板、脚垫、铭牌等细节）；WebGL 不可用时自动回退原版 2D 画面。
- **键鼠同步**：全局 Raw Input 监听键盘 / 鼠标（不读按键内容、不记录历史），猫爪实时敲击，并在键位上方浮出键名气泡。
- **十五只猫**：黑猫、白猫、暹罗猫、奶牛猫、黄粽子、金渐层、银渐层、布偶猫、狮子猫、三花猫、狸花猫、豹猫、美短虎斑、蓝白猫、蓝猫；支持「猫猫图鉴」浏览 / 筛选 / 搜索、收藏、改名、自动换班与换班对峙动画。
- **三种工作模式**：牛马模式（键鼠同步）、Party Time（WASAPI Loopback 本地音频分析，猫猫跟着节拍打碟）、Game Time（XInput 手柄，Xbox / PS5 / Hitbox 外观）。
- **外观与声音**：键盘布局、数字小键盘、3 种键盘音色 × 2 种鼠标音色、音量调节、鼠标悬停半透明（1%–90%）、缩放、镜像模式、圣诞彩蛋配饰。
- **交互**：拖动桌宠、右键菜单、托盘菜单（9 国语言）、完全穿透、显示 / 隐藏、暂停、隐私模式、全屏应用自动隐藏（可指定程序）。
- **系统集成**：开机自启、窗口位置按显示器记忆、设置持久化（`settings.json`）、检查更新（Ed25519 签名校验，沿用官方更新源）。
- 仅面向 **Windows 10/11 x64**；非 Windows 平台在代码中仅有占位分支，未实现。

## 下载安装

1. 打开本仓库的 [Releases](https://github.com/empiare/pawclack/releases) 页面，下载最新的 `Clack.Clack_0.2.45_x64-setup.exe`（由 GitHub Actions 自动构建，GitHub 会把文件名中的空格替换为 `.`）。也可以在 Actions 页面的最近一次运行里下载 Artifact。
2. 运行安装向导（currentUser 模式，无需管理员权限）。Windows 11 自带 WebView2；Windows 10 安装器会在缺少 WebView2 Runtime 时联网补齐。
3. 安装包未做商业代码签名，SmartScreen 提示时选择「更多信息 → 仍要运行」。
4. 首次运行后，配置与诊断日志位于 `%APPDATA%\dev.mossling.companion\`（`settings.json`、`diag.log`）。

> **注意**：重建版与官方版使用相同的应用标识（`dev.mossling.companion`）和安装目录，安装会覆盖官方版本，两者无法共存。若已安装官方版，请先卸载或自行备份。

## 从源码构建

### 方式一：GitHub Actions（推荐）

仓库自带 [`.github/workflows/build.yml`](.github/workflows/build.yml)：

- 推送到 `main` 或提交 Pull Request：在 `windows-latest` 上自动执行 `npm ci && npm run build`，安装包作为 Artifact 上传。
- 推送 `v*` 标签：构建并自动创建 GitHub Release，附带 NSIS 安装包。
- 也可以在 Actions 页面手动 `workflow_dispatch`。

### 方式二：本地 Windows 10/11 x64

**前置条件**

1. [Node.js](https://nodejs.org/) ≥ 20（含 npm）
2. [Rust](https://rustup.rs/) stable 工具链（rustup 安装）
3. C 工具链（二选一）：
   - **MSVC**：安装 Visual Studio Build Tools 2022，勾选「使用 C++ 的桌面开发」。GitHub Actions 走的是这条路径。
   - **GNU**（无需 MSVC）：`rustup toolchain install stable-x86_64-pc-windows-gnu`，并把 MinGW-w64 的 `bin` 目录加入 `PATH`（供 `ring` 等包含 C 代码的 crate 编译）。本次重建最初即在 rustc 1.101 `stable-x86_64-pc-windows-gnu` + MinGW-w64 15.2 下构建验证。
4. 首次执行 `tauri build` 时，Tauri CLI 会自动下载 NSIS 打包工具，需要联网。

**构建步骤**

```bash
git clone https://github.com/empiare/pawclack.git
cd pawclack
npm install
npm run build
```

构建产物：

| 产物 | 路径 |
|---|---|
| 主程序 | `src-tauri/target/release/clack-clack.exe` |
| 安装包 | `src-tauri/target/release/bundle/nsis/Clack Clack_0.2.45_x64-setup.exe` |

**国内网络提示（可选）**

- npm 镜像：`npm config set registry https://registry.npmmirror.com`
- Rust 镜像（rsproxy）：新建 `src-tauri/.cargo/config.toml`（不要提交到仓库）：

  ```toml
  [source.crates-io]
  replace-with = "rsproxy-sparse"
  [source.rsproxy-sparse]
  registry = "sparse+https://rsproxy.cn/index/"
  ```

  同时可设置 `RUSTUP_DIST_SERVER=https://rsproxy.cn` 与 `RUSTUP_UPDATE_ROOT=https://rsproxy.cn/rustup`。
- 下载 NSIS / 依赖如需代理，可设置 `HTTPS_PROXY` 环境变量。

## 目录结构

```
.
├─ frontend/            构建使用的前端资源：原版资源 + 3D 渲染器
│  ├─ index.html        主窗口（桌宠）入口（在原版基础上增加 3D 模块脚本引用）
│  ├─ settings.html     设置窗口入口（原版）
│  └─ assets/           原版 4 个混淆 JS、CSS、8 个 WAV 音效、1 个 JPG、帧计时 Worker
│     └─ 3d/            pawclack3d.js（本仓库 3D 渲染器）、three.module.js / three.core.js（three.js r188，MIT）、THREE-LICENSE.txt
├─ frontend-deobf/      前端反混淆可读版（webcrack + prettier，仅用于阅读，构建未使用）
├─ src-tauri/           Rust 后端（Tauri 2.12.7）
│  ├─ src/              后端源码（见下表）
│  ├─ icons/            应用图标（由原版 PE 图标资源还原）
│  ├─ capabilities/     Tauri 2 能力声明（core:default + autostart:default）
│  ├─ Cargo.toml        依赖版本按原版二进制内嵌的 crate 版本钉死
│  ├─ Cargo.lock
│  ├─ tauri.conf.json   产品名 / identifier / CSP / frontendDist=../frontend / NSIS 配置
│  └─ build.rs          tauri_build::build()（并监听 ../frontend 变化以重新嵌入资源）
├─ docs/
│  ├─ PROTOCOL.md       前后端协议：27 个命令 / 9 个事件 / 37 个设置字段 / 更新与菜单 / 3D 渲染层
│  ├─ REVERSE_ENGINEERING.md  逆向与重建过程记录（0.2.45）
│  ├─ preview.png       2D 预览
│  └─ preview-3d.png    3D 预览
├─ package.json         Tauri CLI 脚本（npm run build）
├─ LICENSE              MIT（覆盖 src-tauri 下重写的代码与 3D 渲染器；原版资源除外）
├─ NOTICE.md            原版资源归属与第三方声明
└─ .github/workflows/build.yml
```

### Rust 后端模块

| 文件 | 职责 |
|---|---|
| `src/main.rs` | 入口 → `clack_clack_lib::run()` |
| `src/lib.rs` | Builder、setup、主窗口、托盘与 9 语言菜单、设置窗口、窗口事件、光标命中 / 悬停 / 拖动、心跳与持久化线程 |
| `src/commands.rs` | 27 个 `#[tauri::command]` 与内部辅助（含 3D 渲染用的 `get_display_pose`、`set_hit_regions_3d`） |
| `src/state.rs` | 运行时状态与事件载荷结构（`InputFrame` / `GamepadFrame` / `AudioStatus` 等） |
| `src/settings.rs` | `Settings` / `SettingsPatch` / `StoredState`，`settings.json` 读写，猫名校验 |
| `src/platform/windows.rs` | RawInput 键鼠监听（`ClackClackRawInputSink`）、XInput 手柄轮询 |
| `src/win7_surface.rs` | 逐像素 alpha 分层窗 `ClackClackSurface`（`present_win7_frame` → `UpdateLayeredWindow`，隐藏时不被帧推送重新显示） |
| `src/audio_monitor.rs` | WASAPI loopback 采集（Party Time）→ `dj-audio` 事件 |
| `src/fullscreen.rs` | 全屏检测线程、运行中应用列表、选择要隐藏的程序 |
| `src/update.rs` | 拉取 `latest.json`（Gitee → GitHub）、Ed25519 验签、semver、下载 / 校验 / 另存 |
| `src/error.rs` / `src/util.rs` | `AppError` / `AppResult`；配置目录、`diag.log`、时间工具 |

前后端协议（命令、事件、设置字段、更新流程、托盘菜单 id）见 [docs/PROTOCOL.md](docs/PROTOCOL.md)；逆向过程见 [docs/REVERSE_ENGINEERING.md](docs/REVERSE_ENGINEERING.md)。

## 与原版的差异 / 已知限制

1. **透明表面**：原版在 Windows 10+ 会优先尝试 D3D11 swapchain 表面，失败后回退 `UpdateLayeredWindow`；重建版统一使用 `UpdateLayeredWindow` 逐像素 alpha 分层窗，可见效果一致。
2. **WebView2 进程崩溃恢复**：原版注册 `ProcessFailed` 回调；重建版保留 `renderer_heartbeat` 心跳看门狗（超时 → reload），未接入 `ProcessFailed`。
3. **键码映射**：scancode → `KeyboardEvent.code` 表覆盖主键区 / 功能键 / 导航键 / 小键盘 / 媒体键，未逐项覆盖部分日文输入法专用键。
4. **音频分析（Party Time）**：原版为专用 DSP；重建版是同样接口上的简化实现（双一阶低通分频 + RMS + 能量阈值节拍检测），`dj-audio` 字段完全一致。
5. **手柄**：使用 XInput（`xinput1_4 → xinput1_3 → xinput9_1_0`），PS5 触摸板 / Hitbox 专属字段恒为 `false` / `0`。
6. **语言与文案**：托盘菜单 9 语言、`diag.log` 与错误文案大部分取自原版字符串表，少数边角错误消息为重建。
7. **更新检查**：沿用原版的更新源与内置公钥，检查到官方新版本时会下载官方安装包（签名校验通过后由用户选择保存位置），不会自动安装。
8. **平台**：只实现并验证了 Windows；macOS 分支仅为占位。
9. **3D 渲染（本仓库新增，非原版功能）**：`frontend/assets/3d/pawclack3d.js` 以 three.js 程序化建模呈现 15 个品种，基于原版配色近似而非原版手绘帧；换猫为即时切换 3D 模型（无原版 2D 换班走位 / 顶头对峙动画）；按键气泡仍显示真实键名，但猫爪落点与键盘按键为近似映射；`frontend/index.html` 增加了一行 3D 模块脚本引用（`frontend/` 中其余原版资源保持逐字节一致）。3D 渲染不改变原版前端的设置、声音、右键/托盘菜单、命中区域与心跳逻辑——它们仍由原版前端在后台运行。2D 经典版存档见 Releases 的 `v0.2.45-2d`（源码标签同名）。

## 相对原版行为修复记录

重建版在 0.2.45 基础上修复了以下问题（前 4 项为重建初期的缺陷，修复后与原版行为一致）：

1. **右键「换班 → 打开图鉴」时设置窗口闪退**：同一 WebView2 用户数据目录下所有 webview 的 Environment 参数必须一致，设置窗口补齐了与主窗口相同的 `additional_browser_args`。
2. **猫眼不跟随鼠标**：`pet-input` 的 `cursor` 改为窗口内逻辑坐标 `(屏幕物理坐标 − 窗口物理原点) / scale_factor`，命中区域同步按 DPI 换算。
3. **打字时一只爪还握着鼠标**：`mouseDelta` 改为真正的每帧增量（发帧后归零），鼠标静止约 0.7s 后双爪回到键盘。
4. **无法拖动桌宠**：CPU 表面模式下 `#pet` canvas 被隐藏，前端的指针拖动收不到事件；改在 Rust 光标监视线程里检测到左键按下沿且光标位于命中区域内时调用 `window.start_dragging()`。
5. **鼠标滚轮向下 / 向左不触发**：`RAWINPUT` 的 `usButtonData` 是 `u16`，原先按无符号比较导致 `delta < 0` 恒为假；改为 `as i16` 后 `WheelDown` / `WheelLeft` 正常触发。

## 参与贡献

欢迎 Issue 与 Pull Request，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 致谢

- 原作者 [Chingyim](https://github.com/Chingyim) 与官方项目 [Clack-Clack](https://github.com/Chingyim/Clack-Clack)。
- Party Time 模式的创意灵感来自开源项目 [DJPet](https://github.com/buyicxp/DJPet)；原版桌宠创作灵感来自抖音博主「米粒」。
- [Tauri](https://tauri.app/)、[Rust](https://www.rust-lang.org/)、[three.js](https://threejs.org/) 及其生态。

## 许可

- `src-tauri/` 下的重建代码与 `frontend/assets/3d/pawclack3d.js`：MIT，见 [LICENSE](LICENSE)。
- 第三方 [three.js](https://threejs.org/)（r188）：MIT，许可证全文见 `frontend/assets/3d/THREE-LICENSE.txt`。
- 原版前端资源（`frontend/` 中除 `assets/3d/` 与 `index.html` 新增行外的部分）、图标、名称与美术：版权归原作者所有，见 [NOTICE.md](NOTICE.md)。
