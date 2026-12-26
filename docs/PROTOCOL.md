# 前后端协议

以下协议由反混淆前端（`frontend-deobf/`）与原版二进制字符串表互证整理，重建版实现与之保持一致。

## invoke 命令（27）

`get_state`、`get_display_pose`、`get_settings_state`、`set_hit_regions{regions}`、`set_hit_regions_3d{regions}`、`request_permission{kind}`、
`open_privacy_settings{kind}`、`begin_drag`、`reset_window_bounds{width,height}`、`diag_note{note}`、
`update_settings{patch}`、`renderer_heartbeat`、`pet_hidden`、`set_pet_hidden{hidden}`、
`autostart_enabled`、`set_autostart{enabled}`、`open_link{url}`、`reveal_download{path}`、
`check_update`、`download_update{file}`、`cancel_update`、`show_pet_menu`、
`present_win7_frame`（raw body + headers `x-width/x-height/x-rx/x-ry/x-rw/x-rh`）、
`pick_fullscreen_app`、`list_running_apps`、`reset_position`、`quit_app`

## 事件

| 事件 | 方向 | 载荷 | 监听 target |
|---|---|---|---|
| `pet-input` | Rust→主窗口 | `InputFrame`（seq/keys/buttons/pulses/cursor/mouseDelta/privacy/systemPrivacy/paused/capsLock/inputLayout/typingActive/permissions/atMs） | `main` |
| `gamepad-frame` | Rust→主窗口 | `GamepadFrame`（connected/lx..ry/lt/rt/a..menu/touchActive/touchX/touchY/seq） | 任意 |
| `dj-audio` | Rust→主窗口 | `AudioStatus`（status/playing/energy/bass/mid/high/vuLeft/vuRight/beat/bpm） | 任意 |
| `pet-action` | Rust→主窗口 | 字符串：`hide`/`show`（全屏隐藏切换） | 任意 |
| `pet-settings` | Rust→所有窗口 | 完整 Settings（含 `systemLanguage`） | 任意 |
| `panel-status` | Rust→设置窗 | `{permissions,paused,systemPrivacy}` | `settings` |
| `settings-navigate` | Rust→设置窗 | 页面 id：`general\|cats\|input\|privacy\|about\|coffee` | 任意 |
| `pet-dpi-changed` | Rust→主窗口 | — | 任意 |
| `update-progress` | Rust→设置窗 | `{downloaded,total}` | 任意 |

## 设置（37 字段）

camelCase；`settings.json` 结构为 `{settings, position, positions}`。

language, keyboardLayout, workMode(desk|dj|game), gamepadStyle(xbox|ps5|hitbox),
christmasAccessory(hat|antlers), christmasTestMode, breed, breedNames, favoriteBreeds,
handoverAnimation, duelVoice, autoSwap, autoSwapMinutes, autoSwapTimes, autoSwapFavoritesOnly,
keyboardSound, mouseSound, keyboardTone(mx-clear|mx-blue|mahjong), mouseTone(crisp|g502),
keyboardVolume, mouseVolume, scale, mirrorMode, showKeyLabels, showNumpad, showKeyBubbles,
privacyMode, paused, clickThrough, hoverFade, hoverOpacity(1-90), streamBackground(transparent|green),
alwaysOnTop, showOnAllSpaces, reducedMotion, hideInFullscreen, fullscreenTargets[{id,name,dir?}]

配置文件目录：`%APPDATA%\dev.mossling.companion\`（`settings.json`、`diag.log`）。
`diag.log` 每行格式为 `<epoch_ms> <message>`。

## 更新

- 清单：`https://gitee.com/chingyim/clack-clack/raw/master/latest.json` →
  `https://raw.githubusercontent.com/Chingyim/Clack-Clack/main/latest.json`
- 签名：同 URL 加 `.sig?t=<ms>`，base64(64 字节) Ed25519，**对 latest.json 原始字节**验签；
  公钥：`khDm1TiyNrxVZXTKAB2t4OpQctDpG0W/xs9xMAMDRog=`
- 资产 key：`windows-x64` / `windows7-x64`（win7 表面模式时）/ `macos-arm64` / `macos-intel`；
  下载：`{gitee|github}/releases/download/v{version}/{file}`，校验 size + sha256，rfd 另存对话框

## 托盘菜单 id

`swap-<breed>`、`no-favorites`、`open-cats`、`work-mode-menu`（子菜单）、`mode-desk`、`mode-dj`、
`mode-game`、`visibility`、`settings`、`pause`、`privacy`、`clickthrough`、`reset`、`restart`、`quit`、
`toggle-work-mode`；托盘 id `mossling-tray`。菜单文案 9 语言取自原版字符串表。

## 重建实现要点（前端约定 / 踩坑记录）

- **坐标空间**：前端画布固定为 564×480 逻辑像素（1.25 DPI 下物理 705×600）。`pet-input` 的 `cursor`
  必须是**窗口内逻辑坐标** `(屏幕物理坐标 − 窗口外框物理原点) / scale_factor`；`set_hit_regions` 的
  region（`rect` / `ellipse`）同样是窗口内逻辑坐标。
- **mouseDelta**：前端按“每帧增量”消费，并凭它续期约 700ms 的握鼠标状态（`gripUntil`）。Rust 侧必须在
  每帧 `pet-input` 发出后把累计增量清零，否则猫会一直握着鼠标。
- **CPU 表面帧**：`present_win7_frame` 的 raw body 为 RGBA（straight alpha）像素数据，尺寸与子矩形由
  headers `x-width/x-height/x-rx/x-ry/x-rw/x-rh` 指定；Rust 侧校验 `Invalid frame dimensions` /
  `Frame byte length mismatch` / `Invalid frame sub-rectangle`。
- **WebView2 Environment 参数**：同一用户数据目录下的所有 webview 必须使用完全相同的
  `additional_browser_args`，否则 `CreateCoreWebView2EnvironmentWithOptions` 返回 `0x8007139F`
  （主窗口与设置窗口都使用 `lib.rs` 中的 `WEBVIEW_ARGS`）。
- **分层窗 DPI**：IPC 回调线程的 DPI 上下文可能被 WebView2 切换，`UpdateLayeredWindow` 调用前强制切到
  `PER_MONITOR_AWARE_V2`，否则坐标会被当作逻辑坐标。
- **原生拖动**：CPU 表面模式下 `#pet` canvas 是 `hidden`，前端的 pointer 事件不会触发，拖动由 Rust
  光标监视线程在“左键按下沿 + 光标在命中区域内 + 未穿透 + 未隐藏”时调用 `window.start_dragging()` 完成。

## 3D 渲染层（本仓库新增）

`frontend/assets/3d/pawclack3d.js`（three.js r188）在主窗口原入口脚本之前以 module 方式加载，不修改原前端的
其它资源，也不改变 Rust 侧协议：

- **接入方式**：Tauri 的 `__TAURI_INTERNALS__` 不可写，因此渲染器 hook 的是
  `CanvasRenderingContext2D.prototype.getImageData`。它识别原前端 CPU 表面模式的离屏 2D 画布（未挂载 DOM、
  宽高比 564:480），对请求的子矩形返回 3D 帧对应区域（straight RGBA）。原前端照常计算脏矩形、调用
  `present_win7_frame` 并发送 `x-width/x-height/x-rx/x-ry/x-rw/x-rh`。
- **补帧**：原前端空闲时约 30 fps；3D 渲染器在 `requestAnimationFrame` 中渲染，当距上次 `present_win7_frame`
  超过 22 ms、且原前端仍在活动（`lastOrigPresent < 700ms`、未隐藏）时，自行以全帧 headers 调用
  `present_win7_frame` 把帧率补到 ~60 fps。`win7_surface` 在 `set_visible(false)` 后会抑制 `present` 自动重新显示。
- **`get_display_pose`（新增）**：返回 `{windowX, windowY, windowWidth, windowHeight, monitorLeft, monitorTop,
  monitorWidth, monitorHeight, scaleFactor}`（物理像素），供渲染器计算窗口相对显示器中轴的偏移。
- **朝向逻辑**：
  - 悬停（光标在猫的椭圆区域或键盘区域，按 `scale` 设置的反缩放坐标判定）时：`yaw = 基准角 + (光标相对猫中心的横向比例) × 52°`，`pitch = 纵向比例 × 9°`，可随鼠标左右旋转；
  - 非悬停时：`yaw = -(窗口中心 − 显示器中心) / (显示器宽 / 2) × 24°`，窗口在屏幕左半边时向右转向中心、右半边时向左，中心处为正向；
  - 头部与瞳孔额外跟随光标（本地 look-at），不影响身体朝向。
- **事件与数据**：只用现有 `pet-input` / `pet-settings` / `pet-action` / `gamepad-frame` /
  `dj-audio` 事件，以及 `get_state` / `get_display_pose` 的定时同步；品种、缩放、镜像、工作模式、
  `showKeyBubbles`、`privacyMode`、`paused`、`reducedMotion`、`christmasAccessory` 等设置都从 `pet-settings` 读取。
- **回退**：WebGL 初始化或渲染抛错时置 `fallback2d`，`getImageData` 直接返回原 2D 画布像素。
- **3D 命中区域（`set_hit_regions_3d`，新增）**：渲染器按当前 3D 场景（缩放 / 镜像 / 品种 / 工作模式）把猫、
  键盘（或打碟机 / 手柄）与鼠标的实际投影包围盒投影到窗口逻辑坐标，经 `set_hit_regions_3d` 上报
  （猫为椭圆，设备与鼠标为矩形 / 椭圆）。Rust 的 `hit_regions_3d` 非空时优先于 2D 前端的 `hit_regions`，
  用于光标穿透判定、悬停淡出与原生拖动；悬停旋转的判定同样基于这套投影区域，因此在任意 `scale`
  下点击/拖动/悬停都对准画面里实际看到的 3D 猫。回退 2D 时上报空数组，自动切回 2D 命中区域。
  在 3D 模式下，Rust 原生拖动命中时还会写一行 `drag check regions=N ...` 到 `diag.log`。
- **设备朝向**：键盘、打碟机与手柄的操作面朝向猫咪（空格键 / 操作侧靠近猫，Esc 行靠近观众）：布局先在
  面内旋转 180°，再整体倾斜（`rotation.x = -2.3`）使键面 / 操作面的法线朝上并朝向猫，因此观众看到的是
  设备的底面 / 背面（带背板、橡胶脚垫、铭牌 / 电池仓等细节）；猫爪落在朝猫一侧的键面 / 转盘 / 手柄上
  （按工作模式调整手臂横向位置 ±0.42 / ±0.58 / ±0.62，被设备挡住属正常透视）。
