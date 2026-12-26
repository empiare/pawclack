# NOTICE / 第三方与版权声明

本项目 **PawClack**（爪敲）是闭源桌宠 **Clack Clack** 的非官方开源重建，**与原作者无关联，未经原作者授权**。

## 原版资源

以下内容的版权归原作者 **Chingyim**（官方仓库：<https://github.com/Chingyim/Clack-Clack>）所有，
取自官方公开发布的 Windows x64 0.2.45 安装包，仅用于学习、研究与兼容性目的重新分发，
**不在本仓库 MIT 许可证的覆盖范围内**：

- "Clack Clack" 名称、产品图标与应用标识（`dev.mossling.companion`）；
- `frontend/`：HTML / JavaScript / CSS、8 个 WAV 音效、1 个 JPG 图片、帧计时 Worker（其中 `assets/3d/` 与 `index.html` 中新增的 3D 模块脚本引用为本仓库新增内容，不属于原版资源）；
- `frontend-deobf/`：上述前端资源的反混淆可读版本（同样的内容与音效 / 图片资源）；
- `src-tauri/icons/`：由原版可执行文件 PE 图标资源还原的图标；
- 原版更新清单地址、Ed25519 公钥与 9 国语言托盘文案。

## 重建代码

`src-tauri/` 下的 Rust 实现与 `frontend/assets/3d/pawclack3d.js`（3D 渲染器）为本项目独立编写的代码，以 MIT 许可证发布，见 `LICENSE`。

## 第三方开源组件

- **three.js**（r188，MIT License，Copyright © 2010-2026 three.js authors）：`frontend/assets/3d/three.module.js`、`frontend/assets/3d/three.core.js`，许可证全文见 `frontend/assets/3d/THREE-LICENSE.txt`。用于 3D 猫咪渲染。

## 致敬与灵感

- 原版 Clack Clack：<https://github.com/Chingyim/Clack-Clack>
- Party Time 创作灵感：<https://github.com/buyicxp/DJPet>（DJPet）
- 原版桌宠创作灵感：抖音博主「米粒」《有人能get到吗🐱》

## 权利主张

若原作者或权利人认为本仓库的分发方式不妥，请通过本仓库 Issue 联系，将立即删除相关资源或下架仓库。
建议所有用户优先下载和支持官方版本。
