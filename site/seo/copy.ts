import type { Locale } from "../../src/content/model/types.ts";
import { catalog } from "../catalog/index.ts";
import { normalizeLocale } from "../locale";
import { getCanonicalHost } from "../site-config.ts";

interface SeoCopy {
  homeTitle: string;
  skillTitle: string;
  labTitle: string;
  practiceTitle: string;
  antiAiFlavorTitle: string;
  favoritesTitle: string;
  homeDescription: () => string;
  macroTitle: (name: string) => string;
  macroDescription: (name: string, count: number) => string;
  entryTail: (macro: string | undefined) => string;
  aliases: (names: readonly string[]) => string;
  skillDescription: () => string;
  labDescription: string;
  practiceDescription: string;
  antiAiFlavorDescription: string;
  favoritesDescription: string;
  notFound: string;
  termSet: string;
}

const COPY = {
  zh: {
    homeTitle: "VibeHub｜Vibe Coding 术语图鉴 · 用大白话找准前端、后端、AI 术语",
    skillTitle: "VibeHub Skill｜用任何 Agent 学懂 Vibe Coding 术语",
    labTitle: "定制互动实验｜VibeHub Skill",
    practiceTitle: "Vibe Coding 术语判断练习｜VibeHub",
    antiAiFlavorTitle: "防止 AI 味儿｜看懂 AI slop 并学会修改 · VibeHub",
    favoritesTitle: "我的收藏｜VibeHub",
    homeDescription: () =>
      `VibeHub（${getCanonicalHost()}）是面向所有 Vibe Coding 用户的可视化术语图鉴：用界面示例、使用场景与边界讲清前端、后端、产品、测试、技术栈、AI、Git 与设计概念。用大白话也能搜到准确名称，更清楚向 AI 表达需求。共 ${catalog.size} 个条目。`,
    macroTitle: (name) => `${name}术语有哪些｜Vibe Coding 可视化图解 · VibeHub`,
    macroDescription: (name, count) =>
      `VibeHub「${name}」分类共 ${count} 个术语：面向所有 Vibe Coding 用户的可视化图解，讲清常见概念、使用场景与边界，帮你用大白话搜到准确名称，更清楚向 AI 表达需求。`,
    entryTail: (macro) => `VibeHub 可视化图解与使用边界 · ${macro || "Vibe Coding"}术语。`,
    aliases: (names) => `也常被叫作${names.join("、")}。`,
    skillDescription: () =>
      `安装 VibeHub Skill 后，Agent 可帮你：描述效果找术语、学习具体主题、结合当前项目练习，不知道学什么时主动推荐下一步。覆盖 ${catalog.size} 个可视化术语与多条项目学习路线。`,
    labDescription:
      "由 Agent 根据当前项目组合的 VibeHub 互动学习实验。内容因用户而异，不作为公开收录页。",
    practiceDescription:
      "通过真实场景练习前端、后端、产品、测试、技术栈、AI 与 Git 术语：先作出判断，再用即时反馈和完整术语详情理解对应概念。",
    antiAiFlavorDescription:
      "像查术语一样浏览中文口癖、英文 AI slop 和 UI 模板感，查看完整例子、正常边界、具体改法和 Agent 请求。",
    favoritesDescription: "保存在当前浏览器里的 VibeHub 术语收藏。",
    notFound: "页面走丢了",
    termSet: "VibeHub Vibe Coding 术语图鉴",
  },
  en: {
    homeTitle: "VibeHub | Vibe Coding Terms",
    skillTitle: "VibeHub Skill | Learn Vibe Coding Terms with Any Agent",
    labTitle: "Interactive Learning Lab | VibeHub Skill",
    practiceTitle: "Vibe Coding Term Practice | VibeHub",
    antiAiFlavorTitle: "Avoid AI Slop in UI and Copy | VibeHub",
    favoritesTitle: "My Favorites | VibeHub",
    homeDescription: () =>
      `A visual glossary for people building with vibe coding. Explore frontend, backend, product, testing, tech stack, AI, Git, and design terms through interfaces, real use cases, and clear boundaries. ${catalog.size} entries.`,
    macroTitle: (name) => `${name} Terms | Visual Vibe Coding Guide · VibeHub`,
    macroDescription: (name, count) =>
      `${count} ${name.toLowerCase()} terms explained with visual examples, real use cases, and clear boundaries for people building with vibe coding.`,
    entryTail: (macro) =>
      `Visual explanation and practical boundaries for this ${macro || "Vibe Coding"} term.`,
    aliases: (names) => `Also known as ${names.join(", ")}.`,
    skillDescription: () =>
      `Install VibeHub Skill to help your agent identify terms from a description, teach a topic, and practice in your current project. It covers ${catalog.size} visual terms and project learning paths.`,
    labDescription:
      "An interactive VibeHub learning lab assembled by an agent for the current project. It is personalized and not a public reference page.",
    practiceDescription:
      "Practice frontend, backend, product, testing, tech stack, AI, and Git terms through real scenarios, immediate feedback, and complete term guides.",
    antiAiFlavorDescription:
      "Browse recurring Chinese writing tells, English AI slop, and UI defaults with examples, valid boundaries, revision rules, and agent requests.",
    favoritesDescription: "VibeHub terms saved in this browser.",
    notFound: "Page not found",
    termSet: "VibeHub Vibe Coding Terms",
  },
} satisfies Record<Locale, SeoCopy>;

export function copyFor(locale: Locale): SeoCopy {
  return COPY[normalizeLocale(locale)];
}
