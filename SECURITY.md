# Security Policy / 安全政策

## Reporting a Vulnerability (English)

Please do **not** report unpatched security vulnerabilities in public GitHub issues or pull requests.

Instead, submit a private report through [GitHub Security Advisories](https://github.com/oil-oil/vibe-hub/security/advisories/new) with:

- Affected route, file path, or API endpoint
- Reproduction steps or proof of concept
- Expected impact and any suggested remediation

Maintainers will review the report, confirm reproduction, and coordinate a fix and disclosure timeline.

> **For forks and self-hosted deployments**: `/security/advisories/new` requires GitHub Private Vulnerability Reporting to be enabled in repository settings (`Settings → Code security → Private vulnerability reporting`). If you maintain a fork or self-hosted instance, enable that setting or document a maintainer security contact in your copy of `SECURITY.md`.

### Secret & Configuration Hygiene

- Never commit API keys, tokens, credentials, internal accounts, or real production environment values.
- Document any new environment variables only as empty or placeholder entries in `.env.example`.

---

## 报告安全漏洞（中文）

请**不要**在公开的 GitHub Issue 或 Pull Request 中披露尚未修复的安全问题。

请通过仓库的 [GitHub Security Advisories](https://github.com/oil-oil/vibe-hub/security/advisories/new) 私下提交报告，并尽量提供：

- 受影响的路由、文件路径或接口地址
- 复现步骤或验证方式
- 影响范围与建议修复方案

维护者确认后会协调修复与披露节奏。

> **Fork 与自部署说明**：`/security/advisories/new` 需要在仓库设置中开启 GitHub Private Vulnerability Reporting（`Settings → Code security → Private vulnerability reporting`）。如果你维护公开 Fork 或自部署实例，请确保开启该功能，或在你的 `SECURITY.md` 中补充维护者安全联系邮箱。

### 密钥与配置规范

- 禁止向仓库提交任何密钥、令牌、账号凭据或真实生产配置。
- 新增环境变量时，仅在 `.env.example` 中补充变量名和安全的占位说明。
