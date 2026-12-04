# 贡献指南 / Contributing Guide

欢迎向 VibeHub 贡献内容、图解、练习题或工程修复。开始修改前，请先阅读 [AGENTS.md](AGENTS.md) 和[行为准则](CODE_OF_CONDUCT.md)，再按本次任务选择对应规范。纯文档、更新记录或工程修复不需要填写术语工作卡。

## 本地环境

- **Node.js**：`>=22.19.0`（Node 22 LTS）
- **pnpm**：`10.x`（`pnpm@10.16.1`）

```bash
pnpm install --frozen-lockfile
pnpm run dev
```

### 可选维护脚本依赖

- **Tabler 图标字体子集化（`pyftsubset`）**：仅在新增或调整 Tabler 图标用量、需要重新生成字体子集时使用。CI 在 Python 3.12 环境中使用 `python -m pip install fonttools==4.63.0 brotli==1.2.0` 安装；当图标集合没有变化时，`scripts/generate-tabler-subset.ts` 会自动复用仓库内已提交的 `site/styles/tabler-icons-subset.css` 与 `public/fonts/tabler-icons-subset.woff2` 并安全跳过，未安装 `pyftsubset` 不影响常规 `pnpm run dev` 与 `pnpm run build`。

## 按任务选择规范

| 任务 | 阅读与编辑入口 |
| --- | --- |
| 新增或优化术语 | [术语 SOP](site/catalog/TERM-COMMUNICATION-SOP.md)、[目录合同](src/content/terms/README.md)；先填写工作卡，再改对应词条 |
| 新增或重写练习 | [练习 SOP](site/catalog/PRACTICE-QUESTION-SOP.md)；同时遵守所属术语的内容边界 |
| 编写产品更新 | [AGENTS.md 第 12 节](AGENTS.md#12-面向用户的更新记录业务口径)；只写读者能理解的业务变化 |
| 修改架构、样式或渲染 | [AGENTS.md 第 14 节](AGENTS.md#14-工程结构与模块边界约定)、[性能验收](site/performance/README.md) |

## 术语贡献

`src/content/terms/<id>/index.ts` 是该术语的唯一内容入口，目录名和已发布 URL 保持稳定。允许的文件与依赖边界见[单术语目录合同](src/content/terms/README.md)。

1. 运行 `pnpm run term:new <id>`。命令会创建术语草稿、把 ID 追加到 `src/content/term-order.json`，并重新生成 Registry。
2. 按工作卡补齐中英文内容、图解和信源。修改词条文件结构或顺序后，先运行 `pnpm run generate:registry`。
3. 运行 `pnpm run validate:term <id>`，检查 Registry、配图引用，以及该词条在中英文列表、搜索与 Agent API 的读取结果。
4. 运行 `pnpm run generate:client`，审查生成物差异。开 PR 前运行 `pnpm run check:pr`。

优先复用现有详情模板和声明式图解。共享图解无法表达学习目标时才增加专属交互，并检查键盘、移动端和全部相关状态。内容是否合格由学习结果、案例、边界和真实信源决定，不以文件数量或页面长度衡量。

## 发音音频与跨平台策略（Linux 友好）

站内术语英文发音音频位于 `public/audio/pronunciations/<id>.mp3`，由 `pnpm run generate:pronunciations` 生成。该脚本在 macOS 使用 `say`、在 Windows 使用 `System.Speech`、在 Linux 支持 `espeak-ng` 或 `espeak`（均配合 `ffmpeg`）；在没有本地 TTS 环境的机器上默认无法生成 `.mp3`。

- **Linux / 无 TTS 环境贡献者**：新增术语时**无需**本地生成 `.mp3` 文件；请运行 `pnpm run check:pr`（PR 门禁不强制要求本地音频），并在 PR 说明中注明“需维护者在合入前补齐发音音频”。
- **已配置 TTS 与 `ffmpeg` 的环境 / 维护者**：可运行 `pnpm run generate:pronunciations` 为新增词条补齐音频，并执行完整 `pnpm run check`。

## 校验与验收（`check:pr` vs `check`）

`pnpm run check:pr` 和 `pnpm run check` 都会执行 `typecheck`、`lint`、`format:check`、单元测试、内容与 Schema 校验、`validate:artifacts`（生成物一致性）、生产构建（`next build`）、客户端包体积检查以及 `validate:production` 生产路由冒烟检查。两者的区别如下：

- **外部贡献者（PR 门禁）**：提交 PR 前请运行：

  ```bash
  pnpm run check:pr
  ```

  `check:pr` 以 PR 模式运行目录与包体积校验：对 `.mp3` 发音音频缺失和目录摘要基线差异仅输出非阻断提示，对客户端首包体积提供 `+25 kB` 软护栏（超过 `593 kB` 预警、超过 `+25 kB` 才失败），可在 Linux 与外部贡献者分支上稳定通过。

- **维护者（合入与发布门禁）**：合入前需确保全量 `--release` 门禁通过：

  ```bash
  pnpm run check
  ```

  `check` 在上述全部检查基础上，额外强制执行 `--release` 严格目录基线（`count` / `idDigest` / `zhDigest` / `categoryCounts`）、全部 `.mp3` 发音音频存在性，以及 `593 kB` gzip 严格首包预算上限。

生成物可以随源文件产生经过审核的变化。通过 `pnpm run validate:artifacts` 检查它们与源文件一致，再审查差异；不要手工修改生成产物。公共页面验收与移动端检查要求见 [AGENTS.md 第 11 节](AGENTS.md#11-验证要求)。

## 提交 Pull Request

1. 从 `main` 切出独立分支进行修改。
2. 如果修改了术语、更新记录或样式包成员，记得运行 `pnpm run generate:client` 同步生成物。
3. 按照 [PR 模板](.github/pull_request_template.md) 填写改动范围、验收命令、中英文/移动端检查结果以及仍未验证的部分（如在 Linux 上暂缺发音音频）。
4. 请勿提交密钥、令牌或本机绝对路径；如发现安全漏洞，请遵循 [SECURITY.md](SECURITY.md) 通过私密通道报告。
