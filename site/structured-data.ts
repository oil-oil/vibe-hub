import { entryPath } from "./routes";
import { getCanonicalHost, SITE_NAME } from "./site-config.ts";
import { socialCardFor } from "./social-card.ts";
import type { LocalizedEntry, Locale } from "../src/content/model/types.ts";

const LOGO_PATH = "/assets/vh-logo-v4-tight.png";

function absolute(baseUrl: string, path = "/") {
  const base = String(baseUrl || "").replace(/\/$/, "");
  if (!path || path === "/") return `${base}/`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

function language(locale: Locale) {
  return locale === "en" ? "en-US" : "zh-CN";
}

function uniqueNames(values: readonly unknown[]) {
  return [...new Set(values.map((value) => String(value || "").trim()).filter(Boolean))];
}

interface TermItemListOptions {
  baseUrl: string;
  entries: readonly LocalizedEntry[];
  groupName: string;
  locale: Locale;
}

export function buildTermItemList({ baseUrl, entries, groupName, locale }: TermItemListOptions) {
  return {
    "@type": "ItemList",
    name: `${groupName} Vibe Coding terms`,
    numberOfItems: entries.length,
    itemListElement: entries.slice(0, 40).map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: (locale === "en" ? entry.name : `${entry.cn} ${entry.name}`).trim(),
      url: absolute(baseUrl, entryPath(entry.id, locale)),
    })),
  };
}

interface HomeStructuredDataOptions extends TermItemListOptions {
  description: string;
  termSetName: string;
  title: string;
  totalItems?: number;
}

export function buildHomeStructuredData({
  baseUrl,
  description,
  entries,
  locale,
  termSetName,
  title,
  groupName,
  totalItems = entries.length,
}: HomeStructuredDataOptions) {
  const path = locale === "en" ? "/en" : "/";
  const url = absolute(baseUrl, path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${url}#website`,
        name: SITE_NAME,
        alternateName: uniqueNames(["Vibe Hub", getCanonicalHost()]),
        url,
        description,
        inLanguage: language(locale),
        publisher: { "@id": `${url}#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${url}#organization`,
        name: SITE_NAME,
        url,
        logo: {
          "@type": "ImageObject",
          url: absolute(baseUrl, LOGO_PATH),
          width: 512,
          height: 512,
        },
        image: absolute(baseUrl, socialCardFor(locale).path),
      },
      {
        "@type": "DefinedTermSet",
        "@id": `${url}#termset`,
        name: termSetName,
        description,
        url,
        inLanguage: language(locale),
        numberOfItems: totalItems,
      },
      {
        "@type": "CollectionPage",
        "@id": `${url}#homepage`,
        name: title,
        description,
        url,
        inLanguage: language(locale),
        isPartOf: { "@id": `${url}#website` },
        about: { "@id": `${url}#termset` },
        mainEntity: buildTermItemList({ baseUrl, entries, groupName, locale }),
      },
    ],
  };
}

interface EntryStructuredDataOptions {
  aliases: readonly unknown[];
  baseUrl: string;
  description: string;
  entry: LocalizedEntry;
  groupName: string;
  groupPath: string;
  locale: Locale;
  teaches: string | null;
  termSetName: string;
}

export function buildEntryStructuredData({
  aliases,
  baseUrl,
  description,
  entry,
  groupName,
  groupPath,
  locale,
  teaches,
  termSetName,
}: EntryStructuredDataOptions) {
  const url = absolute(baseUrl, entryPath(entry.id, locale));
  const home = absolute(baseUrl, locale === "en" ? "/en" : "/");
  const name = locale === "en" ? entry.name : `${entry.cn} ${entry.name}`.trim();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: home },
          { "@type": "ListItem", position: 2, name: groupName, item: absolute(baseUrl, groupPath) },
          { "@type": "ListItem", position: 3, name, item: url },
        ],
      },
      {
        "@type": "DefinedTerm",
        "@id": `${url}#term`,
        name,
        alternateName: uniqueNames(aliases),
        description,
        url,
        inLanguage: language(locale),
        termCode: entry.id,
        inDefinedTermSet: {
          "@type": "DefinedTermSet",
          "@id": `${home}#termset`,
          name: termSetName,
          url: home,
        },
      },
      {
        "@type": "LearningResource",
        "@id": `${url}#resource`,
        name,
        description,
        url,
        inLanguage: language(locale),
        learningResourceType: ["glossary entry", "Definition"],
        isAccessibleForFree: true,
        educationalLevel: "Everyone",
        teaches: teaches || name,
        about: { "@id": `${url}#term` },
        isPartOf: { "@id": `${home}#website` },
        image: absolute(baseUrl, socialCardFor(locale).path),
      },
    ],
  };
}

interface MacroStructuredDataOptions extends TermItemListOptions {
  description: string;
  path: string;
  title: string;
}

export function buildMacroStructuredData({
  baseUrl,
  description,
  entries,
  groupName,
  locale,
  path,
  title,
}: MacroStructuredDataOptions) {
  const url = absolute(baseUrl, path);
  const home = absolute(baseUrl, locale === "en" ? "/en" : "/");
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url,
    inLanguage: language(locale),
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: home },
    about: { "@type": "DefinedTermSet", name: `${groupName} Vibe Coding terms`, url },
    mainEntity: buildTermItemList({ baseUrl, entries, groupName, locale }),
  };
}

interface SkillStructuredDataOptions {
  baseUrl: string;
  description: string;
  locale: Locale;
  path: string;
}

interface PracticeStructuredDataOptions {
  baseUrl: string;
  description: string;
  locale: Locale;
  path: string;
  title: string;
}

interface AntiAiFlavorStructuredDataOptions {
  baseUrl: string;
  description: string;
  locale: Locale;
  path: string;
  title: string;
}

export function buildAntiAiFlavorStructuredData({
  baseUrl,
  description,
  locale,
  path,
  title,
}: AntiAiFlavorStructuredDataOptions) {
  const url = absolute(baseUrl, path);
  const home = absolute(baseUrl, locale === "en" ? "/en" : "/");
  return {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: title,
    description,
    url,
    inLanguage: language(locale),
    learningResourceType: ["guide", "interactive example"],
    isAccessibleForFree: true,
    educationalLevel: "Beginner",
    teaches:
      locale === "en"
        ? "Recognize and revise recurring AI slop patterns in web UI and product copy"
        : "识别并修改网页 UI 与产品文案中反复出现的 AI 味",
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: home },
  };
}

export function buildPracticeStructuredData({
  baseUrl,
  description,
  locale,
  path,
  title,
}: PracticeStructuredDataOptions) {
  const url = absolute(baseUrl, path);
  const home = absolute(baseUrl, locale === "en" ? "/en" : "/");
  return {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: title,
    description,
    url,
    inLanguage: language(locale),
    learningResourceType: ["practice", "interactive exercise"],
    isAccessibleForFree: true,
    educationalLevel: "Beginner",
    teaches:
      locale === "en"
        ? "Recognize and judge vibe coding concepts in real scenarios"
        : "在真实场景中识别并判断 Vibe Coding 术语",
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: home },
  };
}

export function buildSkillStructuredData({
  baseUrl,
  description,
  locale,
  path,
}: SkillStructuredDataOptions) {
  const url = absolute(baseUrl, path);
  const home = absolute(baseUrl, locale === "en" ? "/en" : "/");
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "VibeHub Skill",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description,
    url,
    isAccessibleForFree: true,
    inLanguage: language(locale),
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: home },
  };
}

interface LabStructuredDataOptions extends SkillStructuredDataOptions {
  title: string;
}

export function buildLabStructuredData({
  baseUrl,
  description,
  locale,
  path,
  title,
}: LabStructuredDataOptions) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url: absolute(baseUrl, path),
    inLanguage: language(locale),
  };
}
