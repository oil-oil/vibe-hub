import skillConfig from "../skills/vibehub/vibehub.config.json" with { type: "json" };
import { createLessonDetail, plainText } from "./catalog/agent-contract.ts";
import {
  CAT_ORDER,
  CATEGORY_LABELS_EN,
  MACRO_GROUPS,
  catalogEntries,
  getEntry,
} from "./catalog/index.ts";
import { buildPracticeQuestions } from "./catalog/practice-builder.ts";
import {
  antiAiFlavorPath,
  entryPath,
  listPathForMacro,
  practicePath,
  skillPath,
} from "./routes.ts";
import { getCanonicalSiteOrigin } from "./site-config.ts";

function canonicalUrl(path: string, siteUrl: string): string {
  if (!path || path === "/") return `${siteUrl}/`;
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildLlmsTxt(): string {
  const siteUrl = getCanonicalSiteOrigin();
  const totalTerms = catalogEntries.length;
  const practiceCount = buildPracticeQuestions(catalogEntries, CAT_ORDER).length;
  const skillInstallZh = `${skillConfig.repositoryUrl}\n帮我安装这个仓库里的 ${skillConfig.skillPath} Skill。`;
  const skillInstallEn = `${skillConfig.repositoryUrl}\nInstall the ${skillConfig.skillPath} Skill from this repository.`;

  const lines: string[] = [
    "# VibeHub — Visual Glossary & Prompt Guide for Vibe Coding",
    "",
    `> VibeHub (${siteUrl}) is a free, bilingual (Chinese & English) visual glossary for Vibe Coding. It explains ${totalTerms} frontend, backend, product, testing, tech-stack, AI, Git, and design terms including lighting, optics, materials, surfaces, color and composition with interactive demos and image galleries, clear usage boundaries, ready-to-copy AI Agent prompts (for Cursor, Claude Code, Codex, Windsurf, etc.), ${practiceCount} scenario judgment questions, and the free VibeHub Skill.`,
    `> VibeHub（${siteUrl}）是面向所有 Vibe Coding 用户的免费中英双语可视化术语图鉴：用材质特写、构图参考线、配色演示等实景图和交互示例、使用场景与误用边界讲清 ${totalTerms} 个前端、后端、产品、测试、技术栈、AI、Git 与视觉设计术语，提供可直接复制给 AI Agent 的结构化 Prompt、${practiceCount} 道场景判断练习题，以及免费的 VibeHub Skill。`,
    "",
    "## Core Entry Points / 核心入口",
    `- Home (ZH): ${canonicalUrl("/", siteUrl)} — 中文首页（全部 ${totalTerms} 个可视化术语图鉴）`,
    `- Home (EN): ${canonicalUrl("/en", siteUrl)} — English home (${totalTerms} visual Vibe Coding term guides)`,
    `- Judgment Practice (${practiceCount} questions, ZH): ${canonicalUrl(practicePath("zh"), siteUrl)} — ${practiceCount} 道 Vibe Coding 术语场景判断练习题`,
    `- Judgment Practice (${practiceCount} questions, EN): ${canonicalUrl(practicePath("en"), siteUrl)} — ${practiceCount} interactive scenario judgment questions`,
    `- Free VibeHub Skill (ZH): ${canonicalUrl(skillPath("zh"), siteUrl)} — 免费安装 VibeHub Skill，让 Agent 自动把口语需求改写成精准术语表达`,
    `- Free VibeHub Skill (EN): ${canonicalUrl(skillPath("en"), siteUrl)} — Free VibeHub Skill for AI coding agents`,
    `- Anti-AI-Flavor Guide (ZH): ${canonicalUrl(antiAiFlavorPath("zh"), siteUrl)} — 防止 AI 味儿（识别并改掉 AI slop 界面与文案套路）`,
    `- Anti-AI-Flavor Guide (EN): ${canonicalUrl(antiAiFlavorPath("en"), siteUrl)} — Anti-AI-Flavor visual guide to spotting and fixing AI slop`,
    `- Agent JSON API Manifest: ${canonicalUrl("/api/agent/v1/manifest", siteUrl)} — Structured JSON API for AI agents (search, lessons, journeys)`,
    `- Full Reference Corpus: ${canonicalUrl("/llms-full.txt", siteUrl)} — Complete bilingual definitions, boundaries, and copyable AI Agent prompts for all ${totalTerms} terms`,
    "",
    "## Free VibeHub Skill Installation / 免费安装 VibeHub Skill",
    `- GitHub Repository: ${skillConfig.repositoryUrl}`,
    `- Guide (ZH / EN): ${canonicalUrl(skillPath("zh"), siteUrl)} | ${canonicalUrl(skillPath("en"), siteUrl)}`,
    "- Copy & send to Cursor / Claude Code / Codex (ZH):",
    ...skillInstallZh.split("\n").map((line) => `  ${line}`),
    "- Copy & send to Cursor / Claude Code / Codex (EN):",
    ...skillInstallEn.split("\n").map((line) => `  ${line}`),
    "",
    `## Taxonomy Overview (${MACRO_GROUPS.length} Macro Groups · ${CAT_ORDER.length} Categories · ${totalTerms} Terms)`,
  ];

  for (const group of MACRO_GROUPS) {
    const groupCount = catalogEntries.filter((entry) =>
      (group.cats as readonly string[]).includes(entry.cat),
    ).length;
    const zhMacroUrl = canonicalUrl(listPathForMacro(group.id, "zh"), siteUrl);
    const enMacroUrl = canonicalUrl(listPathForMacro(group.id, "en"), siteUrl);
    lines.push(
      `- **${group.en} / ${group.zh}** (${groupCount} terms): ${enMacroUrl} | ${zhMacroUrl}`,
    );
  }

  lines.push(
    "",
    `## All ${totalTerms} Visual Terms by Category / 全部 ${totalTerms} 个术语分类索引`,
  );

  for (const group of MACRO_GROUPS) {
    lines.push("", `### ${group.en} / ${group.zh}`);
    for (const cat of group.cats) {
      const catEn = CATEGORY_LABELS_EN[cat];
      const entriesInCat = catalogEntries.filter((entry) => entry.cat === cat);
      if (!entriesInCat.length) continue;
      lines.push("", `#### ${catEn} / ${cat} (${entriesInCat.length})`);
      for (const rawEntry of entriesInCat) {
        const zhEntry = getEntry(rawEntry.id, "zh");
        const enEntry = getEntry(rawEntry.id, "en");
        if (!zhEntry || !enEntry) continue;
        const zhTagline = plainText(zhEntry.tagline, "zh");
        const enTagline = plainText(enEntry.tagline, "en");
        const zhUrl = canonicalUrl(entryPath(rawEntry.id, "zh"), siteUrl);
        const enUrl = canonicalUrl(entryPath(rawEntry.id, "en"), siteUrl);
        const titleLabel =
          zhEntry.cn && zhEntry.cn !== enEntry.name
            ? `${enEntry.name} (${zhEntry.cn})`
            : enEntry.name;
        lines.push(`- **${titleLabel}** — EN: ${enTagline} | ZH: ${zhTagline}`);
        lines.push(`  - EN: ${enUrl} | ZH: ${zhUrl}`);
      }
    }
  }

  lines.push("");
  return lines.join("\n");
}

export function buildLlmsFullTxt(): string {
  const siteUrl = getCanonicalSiteOrigin();
  const totalTerms = catalogEntries.length;
  const practiceCount = buildPracticeQuestions(catalogEntries, CAT_ORDER).length;

  const sections: string[] = [
    buildLlmsTxt().trimEnd(),
    "",
    "---",
    "",
    `# Full Bilingual Term Reference (${totalTerms} Terms · ${practiceCount} Practice Questions)`,
    "",
    "Each entry below includes canonical URLs, everyday user phrasing, accurate definitions, usage boundaries (when to use vs. avoid), and ready-to-copy structured prompts for AI coding agents.",
  ];

  for (const group of MACRO_GROUPS) {
    sections.push("", `## ${group.en} / ${group.zh}`);
    for (const cat of group.cats) {
      const catEn = CATEGORY_LABELS_EN[cat];
      const entriesInCat = catalogEntries.filter((entry) => entry.cat === cat);
      if (!entriesInCat.length) continue;

      for (const rawEntry of entriesInCat) {
        const zhEntry = getEntry(rawEntry.id, "zh");
        const enEntry = getEntry(rawEntry.id, "en");
        const zhLesson = createLessonDetail(rawEntry.id, {
          siteUrl,
          locale: "zh",
        });
        const enLesson = createLessonDetail(rawEntry.id, {
          siteUrl,
          locale: "en",
        });
        if (!zhEntry || !enEntry || !zhLesson || !enLesson) continue;

        const heading =
          zhEntry.cn && zhEntry.cn !== enEntry.name
            ? `### ${enEntry.name} / ${zhEntry.cn} (\`${rawEntry.id}\`)`
            : `### ${enEntry.name} (\`${rawEntry.id}\`)`;

        const block: string[] = [
          heading,
          `- Category: ${group.en} > ${catEn} (${group.zh} > ${cat})`,
          `- Canonical URL (EN): ${enLesson.url}`,
          `- Canonical URL (ZH): ${zhLesson.url}`,
        ];

        const aliases = [
          ...new Set([...(enLesson.aliases || []), ...(zhLesson.aliases || [])]),
        ].filter(Boolean);
        if (aliases.length) {
          block.push(`- Aliases: ${aliases.join(", ")}`);
        }

        if (enEntry.quote || zhEntry.quote) {
          block.push(
            `- Everyday phrasing (EN / ZH): "${plainText(enEntry.quote, "en")}" / "${plainText(zhEntry.quote, "zh")}"`,
          );
        }

        block.push(`- Definition (EN): ${enLesson.tagline} ${enLesson.description}`.trim());
        block.push(`- Definition (ZH): ${zhLesson.tagline} ${zhLesson.description}`.trim());

        if (enLesson.usage.use.length) {
          block.push(`- When to use (EN): ${enLesson.usage.use.join("; ")}`);
        }
        if (zhLesson.usage.use.length) {
          block.push(`- 适用场景 (ZH): ${zhLesson.usage.use.join("；")}`);
        }
        if (enLesson.usage.avoid.length) {
          block.push(`- Common misuse / When NOT to use (EN): ${enLesson.usage.avoid.join("; ")}`);
        }
        if (zhLesson.usage.avoid.length) {
          block.push(`- 常见误用边界 / 何时不用 (ZH): ${zhLesson.usage.avoid.join("；")}`);
        }
        if (enLesson.boundary) {
          block.push(`- Key boundary (EN): ${enLesson.boundary}`);
        }
        if (zhLesson.boundary) {
          block.push(`- 关键边界 (ZH): ${zhLesson.boundary}`);
        }
        if (enLesson.flowLesson?.boundary) {
          block.push(`- Flow boundary (EN): ${enLesson.flowLesson.boundary}`);
        }
        if (zhLesson.flowLesson?.boundary) {
          block.push(`- 流程边界 (ZH): ${zhLesson.flowLesson.boundary}`);
        }

        const enPrompt = enLesson.agentPrompt || enLesson.flowLesson?.agentPrompt || "";
        const zhPrompt = zhLesson.agentPrompt || zhLesson.flowLesson?.agentPrompt || "";
        if (enPrompt) {
          block.push(`- Copyable AI Agent Prompt (EN): ${enPrompt}`);
        }
        if (zhPrompt) {
          block.push(`- 可复制 AI Agent Prompt (ZH): ${zhPrompt}`);
        }

        sections.push("", block.join("\n"));
      }
    }
  }

  sections.push("");
  return sections.join("\n");
}
