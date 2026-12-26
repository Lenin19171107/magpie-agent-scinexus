# 变更记录 / Changelog

记录 **SciNexus · 科研枢纽** 喜鹊 Agent 插件（`Lenin19171107/magpie-agent-scinexus`）面向 Windows 11 x64 的版本变化。本插件为非官方社区插件，与 Synthetic Sciences 及喜鹊官方无隶属关系。

## [0.2.0] - 2026-12-26

- **首个公开版本发布**：配套主程序 **SciNexus `v0.4.0`**（Windows 11 x64 安装包 `SciNexus-0.4.0-Windows-x64.exe`，未签名；亦兼容 `0.4.0-rc.1` 与 `OpenScience-增强版 0.3.0+`），提供插件发布包 `magpie-agent-scinexus-0.2.0.zip` 与喜鹊详情入口。
- **明确安装与旧版迁移**：突出主仓库下载、GitHub 安装（`github:Lenin19171107/magpie-agent-scinexus`）与本地目录安装示例；明确升级前须先在喜鹊关闭并移除旧版 `0.1.0` 插件，避免双插件争写配置。
- **兼容标识与边界保留**：保留原 Agent ID `openscience-enhanced`、配置 `~/.config/openscience-enhanced/magpie.json` 与内部提供商 `ose-magpie`；保留喜鹊 `0.1.7582` 推理档网关侧限制说明，不宣称官方收录或全部实机验证。

## [0.2.0-rc.1] - 本地候选历史

- **品牌更新与工程基线**：切换为 **SciNexus · 科研枢纽** 显示名与独立图标，完善双语 README、[SECURITY.md](SECURITY.md)、[CONTRIBUTING.md](CONTRIBUTING.md)、`.github/ISSUE_TEMPLATE/` 与 Node CI，并完成合成单元测试及喜鹊 `0.1.7582` CLI 隔离检查。

## [0.1.0] - 早期本地预览历史

- 初始 `OpenScience-增强版` 本地 Agent 插件实现：提供 `openscience-enhanced` 接入、`~/.config/openscience-enhanced/magpie.json` 读写、回环网关校验、模型能力净化与合成数据单元测试。
