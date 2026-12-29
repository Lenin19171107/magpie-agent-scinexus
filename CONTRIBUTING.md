# 参与贡献 / Contributing

感谢参与 **SciNexus · 科研枢纽** 喜鹊 Agent 插件（`Lenin19171107/magpie-agent-scinexus`，当前版本 `v0.2.2`）。本仓库仅维护喜鹊插件入口、清单、测试与双语文档；**SciNexus 主程序（安装器、工作区、模型页、协作、科研记录）的问题与 PR 请前往 [scinexus-desktop](https://github.com/Lenin19171107/scinexus-desktop)**。

## 开发与适配原则

1. **先查官方规范**：涉及喜鹊协议或字段变更时，先核对 [喜鹊 Agent 插件文档](https://usemagpie.ai/docs/zh/plugins#agents) 与 [发布规范](https://usemagpie.ai/docs/zh/plugins#publish)，不假称获得官方审阅或收录。
2. **保持沙箱与零依赖**：插件入口运行于喜鹊 `moejs` 沙箱，须保持零运行时依赖、无 `postinstall` 脚本、无外部模块导入；仅限写入 `~/.config/openscience-enhanced/magpie.json`。
3. **保持向后兼容**：不得破坏 `openscience-enhanced` Agent ID、`~/.config/openscience-enhanced/magpie.json` 路径或 `ose-magpie` 协议结构，避免与旧版升级或手工配置冲突；尊重喜鹊 `0.1.7582` 推理档由网关侧管理的实际限制。
4. **脱敏与边界**：禁止提交真实 `apiKey`、喜鹊 Token、本机用户名、个人绝对路径、未公开研究数据，以及绕过付费限制或自动触发模型调用的代码。修改用户可见说明时保持中文与英文语义同步。

## 本地检查

使用 Node.js 24（或兼容版本）在仓库根目录运行合成输入测试，不要读取或改动真实用户目录：

```powershell
node --check .\openscience-enhanced.agent.js
node --test
```

提交 PR 时请聚焦单一主题，并写明实际执行的检查与结果（未做真机测试请如实说明）。

---

This repository maintains only the Magpie Agent plugin (`v0.2.2`). Direct desktop-app issues and PRs to [scinexus-desktop](https://github.com/Lenin19171107/scinexus-desktop). Keep the entry dependency-free for Magpie's `moejs` sandbox, preserve `openscience-enhanced` / `magpie.json` compatibility and gateway-side effort caveats, keep Chinese and English docs aligned, redact all keys/personal paths/research data, and run `node --check` + `node --test` locally with synthetic inputs only.
