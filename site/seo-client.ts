/**
 * Client-safe document title helpers.
 * Kept separate from seo.ts so the browser bundle never imports the full catalog.
 */
import { MACRO_GROUPS } from "./catalog/config.ts";
import type { CategoryId, Locale } from "../src/content/model/types.ts";
import { buildSeoEntryTitle } from "./seo-keyword-strategy.ts";

import { SITE_NAME } from "./site-config.ts";

export { SITE_NAME };

const HOME_TITLE = "VibeHub｜Vibe Coding 术语图鉴 · 用大白话找准前端、后端、AI 术语";
const SKILL_TITLE = "VibeHub Skill｜用任何 Agent 学懂 Vibe Coding 术语";
const LAB_TITLE = "定制互动实验｜VibeHub Skill";
const PRACTICE_TITLE = "前端图解练习｜VibeHub";
const ANTI_AI_FLAVOR_TITLE = "防止 AI 味儿｜看懂 AI slop 并学会修改 · VibeHub";
const FAVORITES_TITLE = "我的收藏｜VibeHub";

const EN_HOME_TITLE = "VibeHub | Vibe Coding Terms";
const EN_SKILL_TITLE = "VibeHub Skill | Learn Vibe Coding Terms with Any Agent";
const EN_LAB_TITLE = "Interactive Learning Lab | VibeHub Skill";
const EN_PRACTICE_TITLE = "Frontend Visual Practice | VibeHub";
const EN_ANTI_AI_FLAVOR_TITLE = "Avoid AI Slop in UI and Copy | VibeHub";
const EN_FAVORITES_TITLE = "My Favorites | VibeHub";

type TitleEntry = {
  readonly id: string;
  readonly cat: CategoryId;
  readonly cn: string;
  readonly name: string;
};

export function documentTitleHome(locale: Locale = "zh") {
  return locale === "en" ? EN_HOME_TITLE : HOME_TITLE;
}

export function documentTitleSkill(locale: Locale = "zh") {
  return locale === "en" ? EN_SKILL_TITLE : SKILL_TITLE;
}

export function documentTitleLab(locale: Locale = "zh") {
  return locale === "en" ? EN_LAB_TITLE : LAB_TITLE;
}

export function documentTitlePractice(locale: Locale = "zh") {
  return locale === "en" ? EN_PRACTICE_TITLE : PRACTICE_TITLE;
}

export function documentTitleAntiAiFlavor(locale: Locale = "zh") {
  return locale === "en" ? EN_ANTI_AI_FLAVOR_TITLE : ANTI_AI_FLAVOR_TITLE;
}

export function documentTitleFavorites(locale: Locale = "zh") {
  return locale === "en" ? EN_FAVORITES_TITLE : FAVORITES_TITLE;
}

export function documentTitleForEntry(entry: TitleEntry | null | undefined, locale: Locale = "zh") {
  if (!entry) return documentTitleHome(locale);
  return buildSeoEntryTitle(entry, locale);
}

/** Title for a macro list tab (matches server buildMacroMetadata absolute title). */
export function documentTitleForMacro(macroZhOrId: string, locale: Locale = "zh") {
  const group =
    MACRO_GROUPS.find((item) => item.zh === macroZhOrId || item.id === macroZhOrId) ||
    MACRO_GROUPS[0];
  if (group.id === MACRO_GROUPS[0].id) return documentTitleHome(locale);
  if (locale === "en") return `${group.en} Terms | Visual Vibe Coding Guide · ${SITE_NAME}`;
  return `${group.zh}术语有哪些｜Vibe Coding 可视化图解 · VibeHub`;
}
