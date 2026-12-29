# 安全政策与隐私保护 / Security Policy

## 支持范围 / Supported Versions

| 版本 / Version | 状态 / Status | 说明 / Notes |
| --- | --- | --- |
| `0.2.2` | 当前待发布 / Current (`2026-12-29`) | 新增 `protocol: "responses"` 声明（需配套桌面端与网关支持）；兼容 SciNexus `v0.4.1` / min `0.4.0` / Adds `protocol: "responses"` declaration (requires desktop & gateway support); compatible with SciNexus `v0.4.1` (min `0.4.0`) |
| `0.2.1` | 上一正式版 / Previous (`2026-12-26`) | 仅更新星航·暮蓝图标；可直接更新至 `0.2.2` 无需先卸载 / Icon update only; update directly to `0.2.2` without uninstalling first |
| `0.2.0` | 历史正式版 / Older release | 沿用旧 ID 与连接，可直接更新至 `0.2.2` 无需先卸载 / Update directly to `0.2.2` without uninstalling first |
| `0.2.0-rc.1` / `0.1.0` | 历史预览 / Legacy | 早期 `0.1.0` 仍须先关闭并移除后再升级，勿并存 / Disable & remove legacy `0.1.0` first |

## 数据边界与个人信息保护 / Data & Privacy Boundaries

- 本插件仅在喜鹊 **Agent** 页激活期间向 `~/.config/openscience-enhanced/magpie.json` 写入 `version`、`protocol`（固定为 `"responses"`）、`baseUrl`、`apiKey`、`defaultModel`、`models` 与可选 `effort`。
- **只接受本机回环地址**：`connect()` 严格拒绝非 `127.0.0.1`、`localhost`、`[::1]` 的网关地址及含空白/控制字符的凭据，并净化模型能力字段与原型污染键。
- **零遥测与隔离**：插件不读取对话记录、用户项目文件或其他凭据，不发起外部网络请求或统计上报；SciNexus 主程序在使用 `--user-data-dir` 隔离启动时也不会读取默认 `magpie.json`。

## 如何回报安全问题 / Reporting a Vulnerability

- **切勿在公开 Issue 披露漏洞细节或私密信息**：提交任何报告前，请删除 `apiKey`、`magpie.json` 原文、本机用户名、个人绝对路径、未公开科研数据及可利用载荷。
- **插件安全漏洞私下通道**：请通过 GitHub 私密安全公告提交：[magpie-agent-scinexus Security Advisories](https://github.com/Lenin19171107/magpie-agent-scinexus/security/advisories/new)（**Security → Advisories → Report a vulnerability**）。
- **主程序与上游边界**：涉及 SciNexus 桌面端（安装器、主进程/IPC、`%APPDATA%\OpenScience Enhanced`、协作或语音密钥）的漏洞，请提交至 [scinexus-desktop Security Advisories](https://github.com/Lenin19171107/scinexus-desktop/security/advisories/new)；仅属于上游 `OpenScience 2.0.156` 运行时的问题请直接报告给 Synthetic Sciences。
