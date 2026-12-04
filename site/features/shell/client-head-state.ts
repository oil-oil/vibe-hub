import { CAT_MACRO, MACRO_GROUPS } from "../../catalog/config.ts";
import type { AppEntry, AppLocale, ClientHeadState, SpecialPage } from "../../app-types";
import type { LocalizedEntry } from "../../../src/content/model/types.ts";
import { clampMetadata } from "../../metadata-text.ts";
import {
  antiAiFlavorPath,
  changelogPath,
  entryPath,
  favoritesPath,
  labPath,
  listPathForMacro,
  practicePath,
  skillPath,
} from "../../routes";
import {
  documentTitleAntiAiFlavor,
  documentTitleFavorites,
  documentTitleForEntry,
  documentTitleForMacro,
  documentTitleHome,
  documentTitleLab,
  documentTitlePractice,
  documentTitleSkill,
} from "../../seo-client.ts";
import {
  buildAntiAiFlavorStructuredData,
  buildEntryStructuredData,
  buildHomeStructuredData,
  buildLabStructuredData,
  buildMacroStructuredData,
  buildPracticeStructuredData,
  buildSkillStructuredData,
} from "../../structured-data.ts";

export interface ClientHeadInput {
  readonly activeMacro: string;
  readonly current: AppEntry | null;
  readonly entries: readonly AppEntry[];
  readonly locale: AppLocale;
  readonly origin: string;
  readonly specialPage: SpecialPage | null;
  readonly translate: (entry: AppEntry, field: "tagline" | "desc") => string;
}

export function buildClientHeadState({
  activeMacro,
  current,
  entries,
  locale,
  origin,
  specialPage,
  translate,
}: ClientHeadInput): ClientHeadState {
  const isEn = locale === "en";
  let title: string;
  let description: string;
  let paths: Record<AppLocale, string>;
  let type = "website";
  let jsonLd: object;

  if (specialPage === "practice") {
    title = documentTitlePractice(locale);
    description = isEn
      ? "Practice frontend terms through real interface examples, immediate feedback, and links back to the full visual guides."
      : "通过真实界面图解练习前端术语：先观察场景、作出判断，再用即时反馈理解对应概念。";
    paths = { zh: practicePath("zh"), en: practicePath("en") };
    jsonLd = buildPracticeStructuredData({
      baseUrl: origin,
      description,
      locale,
      path: paths[locale],
      title,
    });
  } else if (specialPage === "favorites") {
    title = documentTitleFavorites(locale);
    description = isEn
      ? "VibeHub terms saved in this browser."
      : "保存在当前浏览器里的 VibeHub 术语收藏。";
    paths = { zh: favoritesPath("zh"), en: favoritesPath("en") };
    jsonLd = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: title,
      description,
      url: `${origin}${paths[locale]}`,
    };
  } else if (specialPage === "changelog") {
    title = isEn ? "Changelog · VibeHub" : "更新日志 · VibeHub";
    description = isEn
      ? "Explore the development timeline of VibeHub: newly added terms, product features, and engineering milestones."
      : "VibeHub 迭代时间轴：记录每一次新功能发布、练习升级与新增技术词汇。";
    paths = { zh: changelogPath("zh"), en: changelogPath("en") };
    jsonLd = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: title,
      description,
      url: `${origin}${paths[locale]}`,
    };
  } else if (specialPage === "anti-ai-flavor") {
    title = documentTitleAntiAiFlavor(locale);
    description = isEn
      ? "Browse recurring Chinese writing tells, English AI slop, and UI defaults with examples, valid boundaries, revision rules, and agent requests."
      : "像查术语一样浏览中文口癖、英文 AI slop 和 UI 模板感，查看完整例子、正常边界、具体改法和 Agent 请求。";
    paths = { zh: antiAiFlavorPath("zh"), en: antiAiFlavorPath("en") };
    jsonLd = buildAntiAiFlavorStructuredData({
      baseUrl: origin,
      description,
      locale,
      path: paths[locale],
      title,
    });
  } else if (specialPage === "skill") {
    title = documentTitleSkill(locale);
    description = isEn
      ? "Use VibeHub Skill with any coding agent to identify unfamiliar terms, get plain-English explanations, and learn them in the context of your current project."
      : "把 VibeHub Skill 装进常用 Agent，用通俗解释识别陌生术语，并结合当前项目边做边学。";
    paths = { zh: skillPath("zh"), en: skillPath("en") };
    jsonLd = buildSkillStructuredData({
      baseUrl: origin,
      description,
      locale,
      path: paths[locale],
    });
  } else if (specialPage === "lab") {
    title = documentTitleLab(locale);
    description = isEn
      ? "A personalized, interactive VibeHub lesson created by an agent for the project you are currently building."
      : "由 Agent 根据你当前项目生成的个性化 VibeHub 互动课程。";
    paths = { zh: labPath("zh"), en: labPath("en") };
    jsonLd = buildLabStructuredData({
      baseUrl: origin,
      description,
      locale,
      path: paths[locale],
      title,
    });
  } else if (current) {
    title = documentTitleForEntry(current as LocalizedEntry, locale);
    description = clampMetadata(`${translate(current, "tagline")}. ${translate(current, "desc")}`);
    paths = { zh: entryPath(current.id, "zh"), en: entryPath(current.id, "en") };
    type = "article";
    const group =
      MACRO_GROUPS.find((item) => item.zh === CAT_MACRO[current.cat as keyof typeof CAT_MACRO]) ||
      MACRO_GROUPS[0];
    const aliases =
      locale === "en"
        ? [
            current.name,
            ...(current.aliases || []).filter((alias) => !/[\u3400-\u9fff]/u.test(alias)),
          ]
        : [current.cn, current.name, ...(current.aliases || [])];
    jsonLd = buildEntryStructuredData({
      aliases,
      baseUrl: origin,
      description,
      entry: current as LocalizedEntry,
      groupName: isEn ? group.en : group.zh,
      groupPath: listPathForMacro(group.id, locale),
      locale,
      teaches: translate(current, "tagline"),
      termSetName: isEn ? "VibeHub Vibe Coding Terms" : "VibeHub Vibe Coding 术语图鉴",
    });
  } else {
    const group = MACRO_GROUPS.find((item) => item.zh === activeMacro) || MACRO_GROUPS[0];
    title =
      group.id === MACRO_GROUPS[0].id
        ? documentTitleHome(locale)
        : documentTitleForMacro(group.id, locale);
    description = isEn
      ? `Learn ${group.en.toLowerCase()} terms through visual examples, real use cases, and clear explanations written for people building with vibe coding.`
      : `通过可视化示例、真实场景和通俗解释，学懂${group.zh}相关的 Vibe Coding 术语。`;
    paths = {
      zh: listPathForMacro(group.id, "zh"),
      en: listPathForMacro(group.id, "en"),
    };
    const groupEntries = entries.filter(
      (entry) => CAT_MACRO[entry.cat as keyof typeof CAT_MACRO] === group.zh,
    );
    jsonLd =
      group.id === MACRO_GROUPS[0].id
        ? buildHomeStructuredData({
            baseUrl: origin,
            description,
            entries: groupEntries as LocalizedEntry[],
            groupName: isEn ? group.en : group.zh,
            locale,
            termSetName: isEn ? "VibeHub Vibe Coding Terms" : "VibeHub Vibe Coding 术语图鉴",
            title,
            totalItems: entries.length,
          })
        : buildMacroStructuredData({
            baseUrl: origin,
            description,
            entries: groupEntries as LocalizedEntry[],
            groupName: isEn ? group.en : group.zh,
            locale,
            path: paths[locale],
            title,
          });
  }

  return { locale, title, description, paths, jsonLd, type };
}
