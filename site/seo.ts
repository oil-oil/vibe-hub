/** Locale-aware technical SEO helpers. Visible term copy stays in the catalog. */
import { catalog, getEntry, listEntries } from "./catalog/index.ts";
import { CAT_MACRO, MACRO_GROUPS } from "./catalog/config.ts";
import { DEFAULT_LOCALE, normalizeLocale } from "./locale";
import {
  antiAiFlavorPath,
  changelogPath,
  entryPath,
  favoritesPath,
  labPath,
  listPathForMacro,
  practicePath,
  skillPath,
} from "./routes";
import type { LocalizedEntry, Locale } from "../src/content/model/types.ts";
import {
  buildEntryStructuredData,
  buildAntiAiFlavorStructuredData,
  buildHomeStructuredData,
  buildLabStructuredData,
  buildMacroStructuredData,
  buildPracticeStructuredData,
  buildSkillStructuredData,
} from "./structured-data";
import { buildSeoEntryTitle, metadataKeywordsForEntry } from "./seo-keyword-strategy.ts";
import { getCanonicalHost } from "./site-config.ts";

import { copyFor } from "./seo/copy.ts";
import {
  absoluteUrl,
  clampMeta,
  getSiteUrl,
  joinSentences,
  jsonLdScript,
  openGraphBase,
  SITE_NAME,
  stripInlineRefs,
  twitterBase,
} from "./seo/metadata-helpers.ts";

export {
  absoluteUrl,
  DEFAULT_SITE_URL,
  getSiteUrl,
  SITE_DOMAIN,
  SITE_NAME,
} from "./seo/metadata-helpers.ts";
export { buildRobotsConfig, buildSitemapEntries } from "./seo/crawl.ts";

function macroName(group: (typeof MACRO_GROUPS)[number], locale: Locale): string {
  return normalizeLocale(locale) === "en" ? group.en : group.zh;
}

function localeAlternates(path: string, locale: Locale) {
  const zh = path === "/" ? "/" : path;
  const en = path === "/" ? "/en" : `/en${path}`;
  return {
    canonical: normalizeLocale(locale) === "en" ? en : zh,
    languages: { "zh-CN": zh, "en-US": en, "x-default": en },
  };
}

function homeDescription(locale: Locale): string {
  return clampMeta(copyFor(locale).homeDescription(), 170);
}

function entryDescription(entry: LocalizedEntry, locale: Locale): string {
  const copy = copyFor(locale);
  const body = joinSentences(entry.tagline, entry.desc);
  const aliasesForLocale = (entry.aliases || []).filter(
    (alias) => locale !== "en" || !/[\u3400-\u9fff]/u.test(alias),
  );
  const aliases = aliasesForLocale.length ? copy.aliases(aliasesForLocale.slice(0, 3)) : "";
  const macro = CAT_MACRO[entry.cat];
  const group = MACRO_GROUPS.find((item) => item.zh === macro);
  return clampMeta(
    `${body} ${aliases} ${copy.entryTail(group ? macroName(group, locale) : macro)}`,
    170,
  );
}

function entryKeywords(entry: LocalizedEntry, locale: Locale): string[] {
  const macro = CAT_MACRO[entry.cat];
  const group = MACRO_GROUPS.find((item) => item.zh === macro);
  const siteDomain = getCanonicalHost();
  const extras =
    locale === "en"
      ? [group?.en, "Vibe Coding", SITE_NAME, siteDomain]
      : [entry.cat, macro, "Vibe Coding", SITE_NAME, siteDomain];
  return metadataKeywordsForEntry(
    entry,
    locale,
    extras.filter((value): value is string => typeof value === "string"),
  );
}

export function documentTitleHome(locale: unknown = DEFAULT_LOCALE): string {
  return copyFor(normalizeLocale(locale)).homeTitle;
}

export function documentTitleSkill(locale: unknown = DEFAULT_LOCALE): string {
  return copyFor(normalizeLocale(locale)).skillTitle;
}

export function documentTitleLab(locale: unknown = DEFAULT_LOCALE): string {
  return copyFor(normalizeLocale(locale)).labTitle;
}

export function documentTitlePractice(locale: unknown = DEFAULT_LOCALE): string {
  return copyFor(normalizeLocale(locale)).practiceTitle;
}

export function documentTitleAntiAiFlavor(locale: unknown = DEFAULT_LOCALE): string {
  return copyFor(normalizeLocale(locale)).antiAiFlavorTitle;
}

export function documentTitleFavorites(locale: unknown = DEFAULT_LOCALE): string {
  return copyFor(normalizeLocale(locale)).favoritesTitle;
}

export function documentTitleForEntry(
  entry: LocalizedEntry | null | undefined,
  locale: unknown = DEFAULT_LOCALE,
): string {
  const normalized = normalizeLocale(locale);
  if (!entry) return documentTitleHome(normalized);
  return buildSeoEntryTitle(entry, normalized);
}

export function buildRootMetadata(locale: unknown = DEFAULT_LOCALE) {
  const normalized = normalizeLocale(locale);
  const title = documentTitleHome(normalized);
  const description = homeDescription(normalized);
  const path = normalized === "en" ? "/en" : "/";
  return {
    metadataBase: new URL(getSiteUrl()),
    title: { default: title, template: `%s · ${SITE_NAME}` },
    description,
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME, url: absoluteUrl(path) }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: "education",
    alternates: localeAlternates("/", normalized),
    openGraph: openGraphBase({ title, description, url: absoluteUrl(path), locale: normalized }),
    twitter: twitterBase({ title, description, locale: normalized }),
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    other: { "theme-color": "#4338ca" },
  };
}

export function buildHomeMetadata(locale: unknown = DEFAULT_LOCALE) {
  const normalized = normalizeLocale(locale);
  const title = documentTitleHome(normalized);
  const description = homeDescription(normalized);
  const path = normalized === "en" ? "/en" : "/";
  return {
    title: { absolute: title },
    description,
    alternates: localeAlternates("/", normalized),
    openGraph: openGraphBase({ title, description, url: absoluteUrl(path), locale: normalized }),
    twitter: twitterBase({ title, description, locale: normalized }),
  };
}

export function buildMacroMetadata(macroId: string, locale: unknown = DEFAULT_LOCALE) {
  const normalized = normalizeLocale(locale);
  const group = MACRO_GROUPS.find((item) => item.id === macroId) || MACRO_GROUPS[0];
  if (group.id === MACRO_GROUPS[0].id) return buildHomeMetadata(normalized);
  const path = listPathForMacro(group.id, normalized);
  const count = listEntries({ locale: normalized }).filter(
    (entry) => CAT_MACRO[entry.cat] === group.zh,
  ).length;
  const name = macroName(group, normalized);
  const title = copyFor(normalized).macroTitle(name);
  const description = clampMeta(copyFor(normalized).macroDescription(name, count), 170);
  return {
    title: { absolute: title },
    description,
    keywords: [`${name} terms`, "Vibe Coding", SITE_NAME],
    alternates: localeAlternates(listPathForMacro(group.id), normalized),
    openGraph: openGraphBase({ title, description, url: absoluteUrl(path), locale: normalized }),
    twitter: twitterBase({ title, description, locale: normalized }),
  };
}

export function macroJsonLd(
  macroId: string,
  locale: unknown = DEFAULT_LOCALE,
): { __html: string } | null {
  const normalized = normalizeLocale(locale);
  const group = MACRO_GROUPS.find((item) => item.id === macroId);
  if (!group) return null;
  const path = listPathForMacro(group.id, normalized);
  const meta = buildMacroMetadata(group.id, normalized);
  const entries = listEntries({ locale: normalized }).filter(
    (entry) => CAT_MACRO[entry.cat] === group.zh,
  );
  return jsonLdScript(
    buildMacroStructuredData({
      baseUrl: getSiteUrl(),
      description: meta.description,
      entries,
      groupName: macroName(group, normalized),
      locale: normalized,
      path,
      title: meta.title?.absolute || macroName(group, normalized),
    }),
  );
}

interface EntryMetadataOptions {
  embed?: boolean;
  locale?: Locale;
}

export function buildEntryMetadata(
  entry: LocalizedEntry | null | undefined,
  { embed = false, locale = DEFAULT_LOCALE }: EntryMetadataOptions = {},
) {
  if (!entry) return {};
  const normalized = normalizeLocale(locale);
  const title = documentTitleForEntry(entry, normalized);
  const description = entryDescription(entry, normalized);
  const path = entryPath(entry.id, normalized);
  return {
    title: { absolute: title },
    description,
    keywords: entryKeywords(entry, normalized),
    alternates: localeAlternates(entryPath(entry.id), normalized),
    robots: embed ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      ...openGraphBase({
        title,
        description,
        url: absoluteUrl(path),
        locale: normalized,
        type: "article",
      }),
      tags: entryKeywords(entry, normalized).slice(0, 8),
    },
    twitter: twitterBase({ title, description, locale: normalized }),
  };
}

export function buildSkillMetadata(locale: unknown = DEFAULT_LOCALE) {
  const normalized = normalizeLocale(locale);
  const title = documentTitleSkill(normalized);
  const description = clampMeta(copyFor(normalized).skillDescription(), 170);
  const path = skillPath(normalized);
  return {
    title: { absolute: title },
    description,
    alternates: localeAlternates(skillPath(), normalized),
    openGraph: openGraphBase({ title, description, url: absoluteUrl(path), locale: normalized }),
    twitter: twitterBase({ title, description, locale: normalized }),
  };
}

export function buildLabMetadata(locale: unknown = DEFAULT_LOCALE) {
  const normalized = normalizeLocale(locale);
  const title = documentTitleLab(normalized);
  const description = copyFor(normalized).labDescription;
  const path = labPath(normalized);
  return {
    title: { absolute: title },
    description,
    alternates: localeAlternates(labPath(), normalized),
    robots: { index: false, follow: false },
    openGraph: openGraphBase({ title, description, url: absoluteUrl(path), locale: normalized }),
    twitter: twitterBase({ title, description, locale: normalized }),
  };
}

export function buildPracticeMetadata(locale: unknown = DEFAULT_LOCALE) {
  const normalized = normalizeLocale(locale);
  const title = documentTitlePractice(normalized);
  const description = copyFor(normalized).practiceDescription;
  const path = practicePath(normalized);
  return {
    title: { absolute: title },
    description,
    alternates: localeAlternates(practicePath(), normalized),
    openGraph: openGraphBase({ title, description, url: absoluteUrl(path), locale: normalized }),
    twitter: twitterBase({ title, description, locale: normalized }),
  };
}

export function buildAntiAiFlavorMetadata(locale: unknown = DEFAULT_LOCALE) {
  const normalized = normalizeLocale(locale);
  const title = documentTitleAntiAiFlavor(normalized);
  const description = copyFor(normalized).antiAiFlavorDescription;
  const path = antiAiFlavorPath(normalized);
  return {
    title: { absolute: title },
    description,
    alternates: localeAlternates(antiAiFlavorPath(), normalized),
    openGraph: openGraphBase({ title, description, url: absoluteUrl(path), locale: normalized }),
    twitter: twitterBase({ title, description, locale: normalized }),
  };
}

export function buildFavoritesMetadata(locale: unknown = DEFAULT_LOCALE) {
  const normalized = normalizeLocale(locale);
  const title = documentTitleFavorites(normalized);
  const description = copyFor(normalized).favoritesDescription;
  const path = favoritesPath(normalized);
  return {
    title: { absolute: title },
    description,
    alternates: localeAlternates(favoritesPath(), normalized),
    robots: { index: false, follow: true },
    openGraph: openGraphBase({ title, description, url: absoluteUrl(path), locale: normalized }),
    twitter: twitterBase({ title, description, locale: normalized }),
  };
}

export function buildChangelogMetadata(locale: unknown = DEFAULT_LOCALE) {
  const normalized = normalizeLocale(locale);
  const isEn = normalized === "en";
  const title = isEn ? "Changelog · VibeHub" : "更新日志 · VibeHub";
  const description = isEn
    ? "Explore the development timeline of VibeHub: newly added terms, product features, and engineering milestones."
    : "VibeHub 迭代时间轴：记录每一次新功能发布、练习升级与新增技术词汇。";
  const path = changelogPath(normalized);
  return {
    title: { absolute: title },
    description,
    alternates: localeAlternates(changelogPath(), normalized),
    openGraph: openGraphBase({ title, description, url: absoluteUrl(path), locale: normalized }),
    twitter: twitterBase({ title, description, locale: normalized }),
  };
}

export function buildNotFoundMetadata(
  locale: unknown = DEFAULT_LOCALE,
  path: string | null = null,
  { includeRobots = true }: { includeRobots?: boolean } = {},
) {
  const normalized = normalizeLocale(locale);
  const title = `${copyFor(normalized).notFound} · ${SITE_NAME}`;
  const description =
    normalized === "en"
      ? "The page you requested does not exist. Return to the VibeHub glossary to keep exploring."
      : "你要找的页面不存在。回到 VibeHub 术语图鉴继续浏览。";
  const canonicalPath = path || (normalized === "en" ? "/en" : "/");
  return {
    metadataBase: new URL(getSiteUrl()),
    title: { absolute: title },
    description,
    /* A 404 must not inherit the homepage canonical or alternate-language set. */
    alternates: { canonical: canonicalPath, languages: {} },
    ...(includeRobots ? { robots: { index: false, follow: true } } : {}),
    openGraph: openGraphBase({
      title,
      description,
      url: absoluteUrl(canonicalPath),
      locale: normalized,
    }),
    twitter: twitterBase({ title, description, locale: normalized }),
  };
}

export function homeJsonLd(locale: unknown = DEFAULT_LOCALE): { __html: string } {
  const normalized = normalizeLocale(locale);
  const copy = copyFor(normalized);
  const frontendGroup = MACRO_GROUPS[0];
  const entries = listEntries({ locale: normalized }).filter(
    (entry) => CAT_MACRO[entry.cat] === frontendGroup.zh,
  );
  return jsonLdScript(
    buildHomeStructuredData({
      baseUrl: getSiteUrl(),
      description: homeDescription(normalized),
      entries,
      groupName: macroName(frontendGroup, normalized),
      locale: normalized,
      termSetName: copy.termSet,
      title: documentTitleHome(normalized),
      totalItems: catalog.size,
    }),
  );
}

export function entryJsonLd(
  entry: LocalizedEntry | null | undefined,
  locale: unknown = DEFAULT_LOCALE,
): { __html: string } | null {
  if (!entry) return null;
  const normalized = normalizeLocale(locale);
  const macro = CAT_MACRO[entry.cat];
  const group = MACRO_GROUPS.find((item) => item.zh === macro);
  const macroPath = listPathForMacro(group?.id || MACRO_GROUPS[0].id, normalized);
  const description = entryDescription(entry, normalized);
  const aliases =
    normalized === "en"
      ? [entry.name, ...(entry.aliases || []).filter((alias) => !/[\u3400-\u9fff]/u.test(alias))]
      : [entry.cn, entry.name, ...(entry.aliases || [])];
  return jsonLdScript(
    buildEntryStructuredData({
      aliases,
      baseUrl: getSiteUrl(),
      description,
      entry,
      groupName: group ? macroName(group, normalized) : macro || "Terms",
      groupPath: macroPath,
      locale: normalized,
      teaches: entry.tagline ? stripInlineRefs(entry.tagline) : null,
      termSetName: copyFor(normalized).termSet,
    }),
  );
}

export function skillJsonLd(locale: unknown = DEFAULT_LOCALE): { __html: string } {
  const normalized = normalizeLocale(locale);
  return jsonLdScript(
    buildSkillStructuredData({
      baseUrl: getSiteUrl(),
      description: buildSkillMetadata(normalized).description,
      locale: normalized,
      path: skillPath(normalized),
    }),
  );
}

export function labJsonLd(locale: unknown = DEFAULT_LOCALE): { __html: string } {
  const normalized = normalizeLocale(locale);
  return jsonLdScript(
    buildLabStructuredData({
      baseUrl: getSiteUrl(),
      description: buildLabMetadata(normalized).description,
      locale: normalized,
      path: labPath(normalized),
      title: documentTitleLab(normalized),
    }),
  );
}

export function practiceJsonLd(locale: unknown = DEFAULT_LOCALE): { __html: string } {
  const normalized = normalizeLocale(locale);
  return jsonLdScript(
    buildPracticeStructuredData({
      baseUrl: getSiteUrl(),
      description: buildPracticeMetadata(normalized).description,
      locale: normalized,
      path: practicePath(normalized),
      title: documentTitlePractice(normalized),
    }),
  );
}

export function antiAiFlavorJsonLd(locale: unknown = DEFAULT_LOCALE): { __html: string } {
  const normalized = normalizeLocale(locale);
  return jsonLdScript(
    buildAntiAiFlavorStructuredData({
      baseUrl: getSiteUrl(),
      description: buildAntiAiFlavorMetadata(normalized).description,
      locale: normalized,
      path: antiAiFlavorPath(normalized),
      title: documentTitleAntiAiFlavor(normalized),
    }),
  );
}

export function getEntryForSeo(
  id: string,
  locale: unknown = DEFAULT_LOCALE,
): LocalizedEntry | undefined {
  return getEntry(id, normalizeLocale(locale));
}
