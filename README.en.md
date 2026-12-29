# SciNexus · 科研枢纽 — Magpie Agent Plugin

[简体中文](README.md) · English · [Main Desktop Repo](https://github.com/Lenin19171107/scinexus-desktop) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md) · [Apache 2.0](LICENSE)

**SciNexus (科研枢纽)** is an independent community open-source **Research Agent Workspace** for Windows 11 x64 built around *connecting models, tools, and research* — *making AI research agents accessible to every researcher!*

This plugin (`v0.2.2`) is an **unofficial community Agent plugin** for [Magpie](https://usemagpie.ai). It adds **`SciNexus · 科研枢纽`** to Magpie's **Agents** page and syncs your authorized model catalog and default model into **SciNexus `v0.4.1`** (minimum compatible **SciNexus `0.4.0`**; legacy `OpenScience Enhanced 0.3.0+` shares the same internal IDs). This release adds an explicit `protocol: "responses"` declaration in `magpie.json` for compatible desktop and gateway builds supporting the OpenAI Responses API (`/v1/responses`); actual `/v1/responses` routing and native PDF input depend on desktop/runtime and upstream model support, so installing this plugin alone does not enable Responses on `v0.4.1` or earlier. **Magpie is optional**: SciNexus runs standalone with your own API keys or local models.

> **Unofficial & Unsigned Notice**: This plugin is not reviewed by Magpie and is not curated in `magpie-community/plugins`. The Windows installer `SciNexus-0.4.1-Windows-x64.exe` is **unsigned**, so Windows SmartScreen may show an unknown publisher warning; verify the source is `Lenin19171107/scinexus-desktop` before running. `v0.2.2` is covered by synthetic unit tests; isolated Magpie `0.1.7582` CLI checks were run on the earlier release baseline, and full live desktop GUI, `/v1/responses` end-to-end, or paid-model verification for `v0.2.2` is not claimed.

## 1. Install the Companion Desktop App (SciNexus)

- **Main Repository**: [Lenin19171107/scinexus-desktop](https://github.com/Lenin19171107/scinexus-desktop) (`v0.4.1`, minimum compatible `0.4.0`)
- **Windows 11 x64 Installer**: [SciNexus-0.4.1-Windows-x64.exe](https://github.com/Lenin19171107/scinexus-desktop/releases/download/v0.4.1/SciNexus-0.4.1-Windows-x64.exe) (unsigned)
- Launch SciNexus once with its default profile to initialize the config directory. If Magpie does not detect it right away, install and launch SciNexus first, then refresh Magpie's **Agents** page.

## 2. Install & Update This Plugin (`v0.2.2`)

- **What Changed in `v0.2.2`**: Adds an explicit `protocol: "responses"` declaration in `magpie.json` (actual `/v1/responses` routing and native PDF input depend on desktop/runtime and gateway/model support) while preserving the legacy Agent ID, loopback base URL, and config path.
- **Updating Existing Installs**: If you already have `0.2.0` or `0.2.1` installed, update directly **without uninstalling first and without batch-updating other plugins**. Only if you previously installed the legacy `0.1.0` (`OpenScience-增强版`) plugin or a local dev folder should you switch it off on Magpie's **Agents** page and remove it on **Plugins** first to avoid dual-plugin write conflicts.
- **Magpie Share Entry (opens details in Magpie)**: [usemagpie.ai/p/github/Lenin19171107/magpie-agent-scinexus](https://usemagpie.ai/p/github/Lenin19171107/magpie-agent-scinexus)
- **Install from GitHub (Recommended)**:
  - Magpie CLI: `magpie plugin add github:Lenin19171107/magpie-agent-scinexus`
  - Magpie Desktop: Open **Plugins → Add a plugin** and enter `github:Lenin19171107/magpie-agent-scinexus`, or look under **Plugins → Discover → Unofficial, on GitHub** when tagged `magpie-plugin` (auto-indexed from GitHub; **not** officially reviewed or endorsed by Magpie).
- **Release Archive / Local Folder Install**: Download [magpie-agent-scinexus-0.2.2.zip](https://github.com/Lenin19171107/magpie-agent-scinexus/releases/download/v0.2.2/magpie-agent-scinexus-0.2.2.zip) (or visit [Releases](https://github.com/Lenin19171107/magpie-agent-scinexus/releases)), extract it to a local folder containing `package.json` (e.g., `D:\Plugins\magpie-agent-scinexus`, keep the folder in place), and run:
  ```powershell
  magpie plugin add "D:\Plugins\magpie-agent-scinexus"
  ```
  Or select that folder in Magpie **Plugins → Add a plugin**. Then enable **SciNexus · 科研枢纽** and select a model on Magpie's **Agents** page.

## 3. Compatibility, Config & Effort Limits

- **Preserved Identifiers**: To protect existing projects, manual connections, and in-place upgrades, this plugin keeps:
  - Magpie Agent ID: `openscience-enhanced` (display name updated to `SciNexus · 科研枢纽`)
  - Integration file: `~/.config/openscience-enhanced/magpie.json` (Windows: `%USERPROFILE%\.config\openscience-enhanced\magpie.json`)
  - Desktop internal provider ID: `ose-magpie` (with Windows app ID `org.openscienceenhanced.desktop` and profile `%APPDATA%\OpenScience Enhanced`)
- **Fields & Isolation**: Magpie writes and restores `version: 1`, `protocol: "responses"`, `baseUrl` (loopback `gateway.v1` only), `apiKey`, `defaultModel`, `models`, and optional `effort`; existing `SciNexus v0.4.0+` / `v0.4.1` ignores the unknown `protocol` field to preserve compatibility. Launching SciNexus with `--user-data-dir` intentionally skips reading the default `magpie.json`.
- **New vs. Existing Chats & Manual Settings**: `defaultModel` applies only to **new conversations**; existing chats keep their model choices. Manual API connections and calibrated context/output limits in SciNexus are preserved. Magpie **Library** sync and upstream paid hosted catalogs (such as Ace) are **off by default**.
- **Reasoning-Effort Limitation**: Tested on Magpie `0.1.7582`, the gateway stores the chosen effort on its own side and does not write it into `magpie.json`. The plugin passes each model's `efforts` array so SciNexus offers per-model selection in the workspace; a synced default effort appears only when supplied by the host, with no bidirectional real-time sync promised.

## 4. Disconnecting & Restoring

1. Switch off **SciNexus · 科研枢纽** on Magpie's **Agents** page (or disable/remove the plugin); missing `apiKey` in `magpie.json` is treated as disconnected.
2. If stale state remains after an unexpected exit, close both apps, back up, and delete `~/.config/openscience-enhanced/magpie.json`. Manual connections, existing chats, and research files remain untouched.

## 5. Privacy, Costs & Security Reporting

- **Zero Data Collection**: Free and open source under Apache-2.0, with no telemetry or upload of credentials, keys, catalogs, conversations, or research data. Only loopback gateways (`127.0.0.1`, `localhost`, `::1`) are accepted, and credentials stay in controlled main-process paths.
- **Provider Billing**: Usage costs follow whichever model providers you configure in Magpie.
- **Safe Reporting**: Always redact `apiKey`, `magpie.json` contents, OS usernames, local paths, and confidential research data in public issues. Report desktop-app bugs in [scinexus-desktop Issues](https://github.com/Lenin19171107/scinexus-desktop/issues), and report security vulnerabilities privately per [SECURITY.md](SECURITY.md).

## 6. Provenance & Non-Affiliation

- **Maintainer & License**: Maintained by `Lenin19171107` under the [Apache License 2.0](LICENSE).
- **Upstream Provenance**: SciNexus is an independently maintained Windows community edition based on [OpenScience 2.0.156 by Synthetic Sciences](https://github.com/synthetic-sciences/openscience/tree/v2.0.156). Not an official upstream release. The OpenScience name and original design belong to Synthetic Sciences.
- **Non-Affiliation**: This plugin has no affiliation, partnership, agency, or official endorsement from Synthetic Sciences or Magpie (`yetone/magpie`).
