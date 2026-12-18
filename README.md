<p align="center">
  <img src="./assets/readme/hero-zh.svg" width="100%" alt="VibeHub — Vibe Coding 双语视觉术语网站，演示如何把口语需求转化为准确术语、手绘图解与 AI Agent 提示词">
</p>

<p align="center">
  <strong>简体中文</strong> · <a href="./README.en.md">English</a> ·
  <a href="https://vibe-hub.org">在线访问</a> ·
  <a href="./CONTRIBUTING.md">贡献指南</a> ·
  <a href="./AGENTS.md">协作规范</a>
</p>

---

VibeHub 是面向 AI 编程初学者的双语（中英文）视觉术语站。每个术语页都从真实界面画面和口语需求出发，帮你认出概念、分清边界、完成交互判断练习，并直接给出可复制给 AI Agent 的结构化提示词。

## 核心学习模块

<p align="center">
  <img src="./assets/readme/showcase-zh.svg" width="100%" alt="VibeHub 三大核心模块图解：500 个可视化术语库、辨析练习与防 AI 味儿、Agent 接口与配套 Skill">
</p>

- **500 个双语术语 · 8 大领域**：覆盖前端、后端、产品、测试、技术栈、AI、Git 以及视觉与设计，中文路径 `/<id>`、英文路径 `/en/<id>` 保持稳定。
- **口语需求 → 概念图解 → AI 提示词**：把「你可能会说」的自然语言映射到真实交互演示、易混概念辨析、判断练习和可直接复制给 Cursor / Claude Code / Codex 的结构化 Prompt。
- **分类练习与防止 AI 味儿**：提供场景辨析题库（`/practice`）和常见 AI 写作/界面/交互模式诊断（`/anti-ai-flavor`）。
- **面向 Agent 的标准接口**：提供版本化只读 JSON API（`/api/agent/v1/*`）、`/llms.txt`、`/llms-full.txt`、`/.well-known/vibehub.json` 及可独立导出的配套 Agent Skill（`skills/vibehub/`）。

## 快速开始

环境要求：**Node.js `>=22.19.0`**、**pnpm `10.x`**。

```bash
pnpm install --frozen-lockfile
pnpm run dev
```

启动后访问 `http://localhost:3000`（中文）或 `http://localhost:3000/en`（英文）。

`pnpm run dev` 会自动执行 `predev`（`pnpm run generate:client`），重新生成术语 Registry、更新记录、拆分后的列表/详情 JSON、图标子集和按路由加载的 CSS 样式包。

## 自部署与环境变量

自行部署前，请复制 `.env.example` 为 `.env.local`（或在部署平台配置环境变量）：

| 变量名 | 默认值 | 说明 |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://vibe-hub.org` | 用于 Sitemap、Open Graph、JSON-LD、`llms.txt` 与域名重定向的规范站点地址。自部署时建议改为自己的域名。 |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | 未设置（关闭） | 可选的 Google Analytics 4 衡量 ID（如 `G-XXXXXXXXXX`）。 |
| `NEXT_PUBLIC_ENABLE_VERCEL_ANALYTICS` | `false` | 设为 `true` 时启用 `@vercel/analytics`，自部署默认关闭。 |
| `INDEXNOW_KEY` | 未设置（返回 `404`） | 可选的 IndexNow 校验密钥（8–128 位 ASCII 字母、数字或连字符），暴露在 `/indexnow-key.txt`。 |
| `NEXT_PUBLIC_GITHUB_REPO_URL` | `https://github.com/oil-oil/vibe-hub` | 覆盖页脚仓库链接与默认 Issue 跳转地址。 |
| `NEXT_PUBLIC_TERM_SUGGESTION_URL` | `${NEXT_PUBLIC_GITHUB_REPO_URL}/issues/new?template=new-term.yml` | 可选的「建议新术语」自定义链接。 |
| `NEXT_PUBLIC_X_URL` | 未设置（隐藏） | 可选的 X（Twitter）主页链接，仅在显式配置时显示于页脚。 |

## 单一数据源与构建管线

<p align="center">
  <img src="./assets/readme/architecture.svg" width="100%" alt="VibeHub 单源内容编译管线：术语源码在构建期编译为静态 Registry、拆分 JSON 与按需样式包">
</p>

每个术语仅维护一个源码目录（`src/content/terms/<id>/index.ts`），所有词条共用 `app/[locale]/[id]/page.tsx`。构建脚本在编译期生成不可变静态 Registry、拆分详情 JSON 与按域 CSS 样式包，运行时零文件系统扫描。

<details>
<summary><strong>仓库目录结构</strong></summary>

| 目录 | 职责 |
| --- | --- |
| `app/` | Next.js App Router 页面、多语言布局、SEO/元数据路由与 `/api/agent/v1/*` 接口 |
| `src/content/terms/<id>/` | 单个术语的唯一内容源（`index.ts` 导出 `defineTerm(...)`） |
| `src/content/model/` | 共享 TypeScript 类型、Zod Schema、载荷契约常量与深冻结工具 |
| `site/catalog/` | 目录构建器、搜索、学习路径、练习题生成、更新记录与术语编写 SOP |
| `site/features/` | 按功能拆分的界面模块（`catalog`、`detail`、`practice`、`favorites`、`lab`、`anti-ai-flavor`、`shell`） |
| `site/visuals/` | 共享图解运行时（`shared-runtime.tsx`）与按领域拆分的交互图解模块 |
| `site/styles/` | 主题变量、按路由样式包（`packs/`）、`StylePackGate` 与模块化领域样式分片 |
| `scripts/` | 构建期生成脚本（`generate:*`）、新词脚手架（`term:new`）与校验门禁（`validate:*`） |
| `public/` | 静态资源、发音音频、拆分后的详情 JSON 与编译后的 CSS 样式包 |
| `open-source/vibehub-skill/` | 配套 VibeHub Agent Skill（`skills/vibehub/`）的独立开源导出目录 |

</details>

内容合同、按需样式包与模块边界说明见 [AGENTS.md](./AGENTS.md) 与 [单术语目录合同](./src/content/terms/README.md)。

## 参与贡献与新增术语

修改代码或内容前请先阅读 [AGENTS.md](./AGENTS.md) 与 [CONTRIBUTING.md](./CONTRIBUTING.md)，新增或改写术语请遵循 [术语编写规范（SOP）](./site/catalog/TERM-COMMUNICATION-SOP.md)：

```bash
# 1. 创建新术语脚手架
pnpm run term:new my-term

# 2. 编辑 src/content/terms/my-term/index.ts 后重新生成产物并校验
pnpm run generate:client
pnpm run validate:term my-term

# 3. 提 PR 前运行跨平台 PR 门禁
pnpm run check:pr
```

> **关于发音音频（`public/audio/pronunciations/*.mp3`）**：运行 `pnpm run generate:pronunciations` 需要本机 TTS 引擎（macOS `say`、Windows `System.Speech` 或 Linux `espeak-ng`/`espeak`）与 `ffmpeg`。若本机无 TTS，无需本地生成音频——通过 `pnpm run check:pr` 并在 PR 说明中备注由维护者合入前补齐即可。

<details>
<summary><strong>常用脚本与自动生成文件</strong></summary>

| 命令 | 说明 |
| --- | --- |
| `pnpm run dev` | 重新生成产物并启动 Next.js 开发服务器 |
| `pnpm run build` | 重新生成产物并执行生产构建 |
| `pnpm run generate:client` | 重新生成术语 Registry、更新记录、目录 JSON、Tabler 子集与 CSS 样式包 |
| `pnpm run term:new <id>` | 在 `src/content/terms/<id>/` 下创建新术语脚手架 |
| `pnpm run validate:term <id>` | 校验单个术语的 Schema、视觉契约、中英搜索与 Agent 课程路由 |
| `pnpm run check:pr` | 外部贡献者 PR 门禁（`typecheck`、`lint`、`format:check`、单测、`validate:artifacts`、`build`、`validate:production` 及 PR 模式目录/包体积检查） |
| `pnpm run check` | 维护者发布全量门禁（在以上基础上增加 `--release` 严格基线、`.mp3` 音频强校验与 `593 kB` gzip 硬上限） |
| `pnpm run baseline:sync` | 同步 `scripts/validate-catalog.ts` 中的目录基线摘要 |

请勿手工修改自动生成文件（`src/content/generated-registry.ts`、`site/catalog/generated/**`、`public/catalog/**`、`site/styles/generated-pack-manifest.ts`、`public/styles/packs/*.css`），改动源内容后运行 `pnpm run generate:client` 即可。

</details>

## 关联仓库

- [**oil-oil/vibe-hub-skill**](https://github.com/oil-oil/vibe-hub-skill) — 配套 VibeHub Agent Skill 的独立分发仓库（支持 `npx skills add oil-oil/vibe-hub-skill`）。其源文件维护在本仓库的 `skills/vibehub/` 与 `open-source/vibehub-skill/` 中，通过 `pnpm run export:skill` 导出同步。

## 延伸阅读：Oil Book

<p align="center">
  <a href="https://book.oiloil.org/?utm_source=github&utm_medium=readme-zh&utm_campaign=vibe-hub">
    <img src="./assets/readme/case-oil-book.svg" width="100%" alt="Oil Book — AI 实战课程与精译专栏，包含免费基石长文与 Pro 体系化实战">
  </a>
</p>

查完术语、想把完整项目跑通时，可以继续阅读同作者维护的 [**Oil Book**](https://book.oiloil.org/?utm_source=github&utm_medium=readme-zh&utm_campaign=vibe-hub)（含免费基石长文与 Pro 体系化实战专栏）。以下几篇与 VibeHub 读者最直接相关：

- [《如何从 0 到 1 Vibe Coding 一个个人网站》](https://book.oiloil.org/articles/vibe-coding-website-from-scratch?utm_source=github&utm_medium=readme-zh&utm_campaign=vibe-hub) — 从需求拆解到上线部署的完整建站实操。
- [《从 0 到 1 学会使用 Git 与 GitHub》](https://book.oiloil.org/articles/git-from-scratch?utm_source=github&utm_medium=readme-zh&utm_campaign=vibe-hub) — 面向初学者的分支、提交、PR 与协作主线。
- [《如何使用 AI 做出有高级感的设计》](https://book.oiloil.org/articles/ai-ui-design?utm_source=github&utm_medium=readme-zh&utm_campaign=vibe-hub) — 搭配「防止 AI 味儿」模块，建立界面审美与修改判断标准。
- [《怎样用好子 Agent》](https://book.oiloil.org/articles/subagent-workflow?utm_source=github&utm_medium=readme-zh&utm_campaign=vibe-hub) — 拆解多 Agent 分工、上下文隔离与验收流程。

## 规范、安全与许可

- [项目协作规范（AGENTS.md）](./AGENTS.md) · [贡献指南](./CONTRIBUTING.md) · [术语编写规范（SOP）](./site/catalog/TERM-COMMUNICATION-SOP.md)
- [行为准则（CODE_OF_CONDUCT.md）](./CODE_OF_CONDUCT.md) · [安全策略（SECURITY.md）](./SECURITY.md)

本仓库代码与原创学习内容基于 [MIT License](./LICENSE) 开源。Tabler Icons 字体子集上游 MIT 许可、Unsplash 图片素材来源、第三方 AI 工具图标商标声明及发音音频来源边界详见根目录 [NOTICE](./NOTICE)。
