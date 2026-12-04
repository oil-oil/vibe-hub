import { GENERATED_TERMS } from "../src/content/generated-registry.ts";
import type { Locale } from "../src/content/model/types.ts";
import {
  buildSeoEntryTitle,
  metadataKeywordsForEntry,
  primaryKeywordForEntry,
  secondaryKeywordsForEntry,
  type SeoKeywordEntry,
} from "../site/seo-keyword-strategy.ts";

type GeneratedSeoEntry = SeoKeywordEntry & {
  readonly en?: Partial<SeoKeywordEntry>;
};

function localizedEntry(source: (typeof GENERATED_TERMS)[number], locale: Locale): SeoKeywordEntry {
  const entry = source as unknown as GeneratedSeoEntry;
  if (locale === "zh") return entry;
  return {
    ...entry,
    ...(entry.en || {}),
    aliases: entry.aliases || [],
    distinctions: entry.en?.distinctions || entry.distinctions || [],
  };
}

function normalized(value: string): string {
  return value
    .trim()
    .toLocaleLowerCase()
    .replace(/[\s｜|·:：?？()（）]+/gu, " ");
}

const errors: string[] = [];
const STANDARD_CAMEL_NAMES = new Set([
  "JavaScript",
  "TypeScript",
  "ReAct",
  "PostgreSQL",
  "WebSocket",
]);

for (const locale of ["zh", "en"] as const) {
  const keywordOwners = new Map<string, string>();
  const titleOwners = new Map<string, string>();

  for (const source of GENERATED_TERMS) {
    const entry = localizedEntry(source, locale);
    const primary = primaryKeywordForEntry(entry, locale);
    const title = buildSeoEntryTitle(entry, locale);
    const related = secondaryKeywordsForEntry(entry, locale);
    const metadataKeywords = metadataKeywordsForEntry(entry, locale, ["Vibe Coding", "VibeHub"]);
    const keywordKey = normalized(primary);
    const titleKey = normalized(title);

    if (!primary) errors.push(`${locale}/${entry.id}: 主关键词为空`);
    if (!related.length) errors.push(`${locale}/${entry.id}: 辅助关键词为空`);
    if (metadataKeywords[0] !== primary) {
      errors.push(`${locale}/${entry.id}: metadata keywords 未以主关键词开头`);
    }
    if (related.some((keyword) => !metadataKeywords.includes(keyword))) {
      errors.push(`${locale}/${entry.id}: metadata keywords 缺少辅助关键词`);
    }
    if (new Set(metadataKeywords.map(normalized)).size !== metadataKeywords.length) {
      errors.push(`${locale}/${entry.id}: metadata keywords 存在重复项`);
    }
    if (title.length > 80)
      errors.push(`${locale}/${entry.id}: 标题超过 80 字符（${title.length}）`);
    if (
      locale === "en" &&
      !entry.name.includes(" ") &&
      /[a-z][A-Z]/.test(entry.name) &&
      !STANDARD_CAMEL_NAMES.has(entry.name)
    ) {
      errors.push(`${locale}/${entry.id}: 英文主名称仍包含不自然的 PascalCase：${entry.name}`);
    }
    if (locale === "en" && /[\u3400-\u9fff]/u.test(`${primary}${title}`)) {
      errors.push(`${locale}/${entry.id}: 英文关键词或标题混入中文`);
    }

    const keywordOwner = keywordOwners.get(keywordKey);
    if (keywordOwner)
      errors.push(`${locale}: 主关键词冲突：${keywordOwner} 与 ${entry.id} → ${primary}`);
    else keywordOwners.set(keywordKey, entry.id);

    const titleOwner = titleOwners.get(titleKey);
    if (titleOwner) errors.push(`${locale}: SEO 标题重复：${titleOwner} 与 ${entry.id} → ${title}`);
    else titleOwners.set(titleKey, entry.id);
  }
}

if (errors.length) {
  console.error(`SEO 关键词校验失败（${errors.length} 项）：`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(
  `SEO 关键词校验通过：${GENERATED_TERMS.length} 个术语 × 2 个市场，主关键词和标题均唯一。`,
);
