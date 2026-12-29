# 变更记录 / Changelog

记录 **SciNexus · 科研枢纽** 喜鹊 Agent 插件（`Lenin19171107/magpie-agent-scinexus`）面向 Windows 11 x64 的版本变化。本插件为非官方社区插件，与 Synthetic Sciences 及喜鹊官方无隶属关系。
Tracks changes for the **SciNexus · 科研枢纽** Magpie Agent plugin (`Lenin19171107/magpie-agent-scinexus`) on Windows 11 x64. Unofficial community plugin; not affiliated with Synthetic Sciences or Magpie.

## [0.2.2] - 2026-12-29

- **显式声明 Responses 协议字段**：在 `connect()` 输出的 `version: 1` 连接配置中新增 `protocol: "responses"`，供支持 OpenAI Responses API（`/v1/responses`）的配套桌面端与网关使用；实际 `/v1/responses` 调用与原生 PDF 输入取决于桌面端/运行时及上游模型支持，单独安装本插件不会在 `SciNexus v0.4.1` 及更早版本中自动启用 Responses 路径。
- **向后兼容与平滑更新**：继续沿用 Agent ID `openscience-enhanced`、配置文件 `~/.config/openscience-enhanced/magpie.json`、内部提供商 `ose-magpie` 与本机回环 `baseUrl` 校验；`0.2.0` / `0.2.1` 用户可直接更新无需先卸载，发布包为 `magpie-agent-scinexus-0.2.2.zip`。
- **Explicit Responses protocol declaration**: Adds `protocol: "responses"` to the `version: 1` payload emitted by `connect()` for desktop and gateway builds supporting the OpenAI Responses API (`/v1/responses`); actual `/v1/responses` routing and native PDF input depend on desktop/runtime and upstream model support, and installing this plugin alone does not enable Responses on `SciNexus v0.4.1` or earlier.
- **Backward compatibility & in-place updates**: Preserves Agent ID `openscience-enhanced`, `~/.config/openscience-enhanced/magpie.json`, internal provider ID `ose-magpie`, and loopback `baseUrl` validation; `0.2.0` / `0.2.1` installs update directly without uninstalling first, shipping `magpie-agent-scinexus-0.2.2.zip`.

## [0.2.1] - 2026-12-26

- **仅更新「星航·暮蓝」图标**：将 `icon.svg` 与内嵌图标更新为深空靛蓝背景、月白导航星与三条航道视觉方案；未修改接入协议与读写逻辑。
- **平滑更新、无需先卸载或批量更新**：沿用既有 Agent ID `openscience-enhanced`、配置文件 `~/.config/openscience-enhanced/magpie.json`、内部提供商 `ose-magpie` 与已有连接；已有 `0.2.0` 插件直接更新即可，**无需先卸载，也无需批量更新其他插件**。
- **配套主程序**：同步配套 **SciNexus `v0.4.1`**（`SciNexus-0.4.1-Windows-x64.exe`，未签名；兼容最低 `SciNexus 0.4.0`）与插件发布包 `magpie-agent-scinexus-0.2.1.zip`。
- **Icon-only update (Starways Twilight Blue)**: Updates `icon.svg` and the embedded data URI icon to the twilight indigo sky, moon-white navigation star, and three curved trails; protocol and runtime logic are unchanged.
- **In-place compatibility without uninstalling**: Keeps the existing Agent ID (`openscience-enhanced`), `~/.config/openscience-enhanced/magpie.json`, internal provider ID (`ose-magpie`), and active connections; existing `0.2.0` installs update directly **without uninstalling first or batch-updating other plugins**.
- **Companion release**: Targets **SciNexus `v0.4.1`** (`SciNexus-0.4.1-Windows-x64.exe`, unsigned; minimum compatible `SciNexus 0.4.0`) with release archive `magpie-agent-scinexus-0.2.1.zip`.

## [0.2.0] - 2026-12-26

- **首个公开版本发布**：配套主程序 **SciNexus `v0.4.0`**（`SciNexus-0.4.0-Windows-x64.exe`，未签名；兼容 `0.4.0-rc.1` 与 `OpenScience-增强版 0.3.0+`），提供 `magpie-agent-scinexus-0.2.0.zip` 与喜鹊详情入口；明确升级前须关闭并移除旧版 `0.1.0` 插件，保留旧 ID 与喜鹊 `0.1.7582` 推理档网关侧限制说明。
- **First public release**: Paired with **SciNexus `v0.4.0`** (`SciNexus-0.4.0-Windows-x64.exe`, unsigned; compatible with `0.4.0-rc.1` and `OpenScience Enhanced 0.3.0+`), shipping `magpie-agent-scinexus-0.2.0.zip`, GitHub install & Magpie listing links, legacy `0.1.0` removal guidance, preserved IDs, and Magpie `0.1.7582` gateway-side effort caveats.

## [0.2.0-rc.1] - 本地候选历史 / Local RC History

- **品牌更新与工程基线**：切换为 **SciNexus · 科研枢纽** 显示名与独立图标，完善双语文档、[SECURITY.md](SECURITY.md)、[CONTRIBUTING.md](CONTRIBUTING.md)、`.github/ISSUE_TEMPLATE/` 与 Node CI，并完成合成单元测试及喜鹊 `0.1.7582` CLI 隔离检查。
- **Brand & engineering baseline**: Switched display name to **SciNexus · 科研枢纽** with standalone icon, added bilingual docs, security/contributing guides, issue templates, and Node CI, and passed synthetic unit tests and isolated Magpie `0.1.7582` CLI checks.

## [0.1.0] - 早期本地预览历史 / Early Local Preview History

- 初始 `OpenScience-增强版` 本地 Agent 插件实现：提供 `openscience-enhanced` 接入、`~/.config/openscience-enhanced/magpie.json` 读写、回环网关校验、模型能力净化与合成数据单元测试。
- Initial local `OpenScience-增强版` Agent plugin with `openscience-enhanced` registration, `~/.config/openscience-enhanced/magpie.json` contract, loopback gateway validation, model capability sanitization, and synthetic unit tests.
