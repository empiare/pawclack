# 参与贡献

感谢你愿意改进这个项目！提 Issue 或 Pull Request 前请先看下面几点。

## 开发环境

- Node.js ≥ 20、Rust stable（MSVC 或 GNU 工具链均可，见 [README](README.md#从源码构建)）
- 构建：`npm install` 后 `npm run build`
- 提交前请确保 `cargo check` 无告警（在 `src-tauri/` 下运行）

## 提交规范

- 一个提交只做一件事，提交信息用 `<type>: <描述>`（如 `fix: ...`、`docs: ...`、`refactor: ...`）。
- 不要提交 `src-tauri/target/`、`src-tauri/gen/`、`node_modules/` 以及任何本地代理 / 镜像配置
  （如 `src-tauri/.cargo/config.toml`）。
- 涉及界面行为或修复的改动，请在 PR 描述里说明验证方式（截图、`diag.log` 片段等）。

## 代码风格

- Rust：`cargo fmt` 格式化，避免新增编译告警。
- 前端 `/frontend` 是原版字节一致的构建资源，**不要直接改动**；需要调整前端行为时，优先确认能否在
  Rust 侧通过协议兼容的方式解决（参见 `docs/PROTOCOL.md` 的「实现要点」）。

## 许可与版权

- 提交代码即表示你同意以 MIT 许可证发布你的贡献（仅限 `src-tauri/` 下的代码）。
- 请勿提交来自官方安装包的新资源、商标或美术素材（现有 `frontend/`、`frontend-deobf/`、`src-tauri/icons/`
  中的原版资源版权归原作者所有，见 [NOTICE.md](NOTICE.md)）。
