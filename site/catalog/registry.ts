import {
  CatalogSourceEntriesSchema,
  ComponentEntrySchema,
  ConceptEntrySchema,
  FlowEntrySchema,
} from "../../src/content/model/schemas.ts";
import type {
  CatalogSourceEntry,
  ComponentEntry,
  ConceptEntry,
  FlowEntry,
  LocalizedComponentEntry,
  LocalizedConceptEntry,
  LocalizedEntry,
  LocalizedFlowEntry,
  Locale,
  ResolvedCatalogEntry,
} from "../../src/content/model/types.ts";

function mergeLocalizedValue(base: unknown, translated: unknown): unknown {
  if (translated === undefined) return base;
  if (Array.isArray(translated)) {
    if (!Array.isArray(base)) return translated;
    return translated.map((item, index) =>
      typeof item === "object" && item !== null ? mergeLocalizedValue(base[index], item) : item,
    );
  }
  if (typeof translated === "object" && translated !== null) {
    const source =
      typeof base === "object" && base !== null ? (base as Record<string, unknown>) : {};
    const patch = translated as Record<string, unknown>;
    return Object.fromEntries(
      [...new Set([...Object.keys(source), ...Object.keys(patch)])].map((key) => [
        key,
        mergeLocalizedValue(source[key], patch[key]),
      ]),
    );
  }
  return translated;
}

function mergeLocalized<T>(base: T, translated: unknown): T {
  return mergeLocalizedValue(base, translated) as T;
}

function mergeItemArray<T extends object>(
  base: readonly T[] | undefined,
  translated: readonly Partial<T>[] | undefined,
): readonly T[] {
  return (base ?? []).map((item, index) => ({
    ...item,
    ...(translated?.[index] ?? {}),
  }));
}

function localizeCommon<T extends ResolvedCatalogEntry>(entry: T): T {
  const translated = entry.en;
  const promptFallback = "prompt_en" in entry ? entry.prompt_en : undefined;

  return {
    ...entry,
    ...(translated.quote ? { quote: translated.quote } : {}),
    ...(translated.tagline ? { tagline: translated.tagline } : {}),
    ...(translated.desc ? { desc: translated.desc } : {}),
    ...(translated.demo ? { demo: translated.demo } : {}),
    ...(translated.demoDetail ? { demoDetail: translated.demoDetail } : {}),
    ...(translated.prompt || promptFallback ? { prompt: translated.prompt || promptFallback } : {}),
    ...(translated.learning
      ? { learning: mergeLocalized(entry.learning, translated.learning) }
      : {}),
    ...(translated.distinctions
      ? {
          distinctions: mergeLocalized(entry.distinctions, translated.distinctions),
        }
      : {}),
    ...(translated.comparison
      ? { comparison: mergeLocalized(entry.comparison, translated.comparison) }
      : {}),
    ...(entry.lessonPractice?.en
      ? {
          lessonPractice: mergeLocalized(entry.lessonPractice, entry.lessonPractice.en),
        }
      : {}),
    ...(entry.lessonAgentPrompt?.en
      ? {
          lessonAgentPrompt: mergeLocalized(entry.lessonAgentPrompt, entry.lessonAgentPrompt.en),
        }
      : {}),
  } as T;
}

function localizeAnatomy(entry: ComponentEntry | FlowEntry): LocalizedComponentEntry["anatomy"] {
  if (!entry.anatomy) return undefined;
  const translated = entry.en.anatomy;
  return {
    ...entry.anatomy,
    demo: translated?.demo || entry.anatomy.demo_en || entry.anatomy.demo,
    parts: entry.anatomy.parts.map((part, index) => ({
      ...part,
      label: translated?.parts?.[index]?.label || part.en,
      secondaryLabel: part.cn,
      desc: translated?.parts?.[index]?.desc || part.desc_en || part.desc,
    })),
  };
}

function localizeVariants(entry: ComponentEntry | FlowEntry): LocalizedComponentEntry["variants"] {
  if (!entry.variants) return undefined;
  return entry.variants.map((variant, index) => ({
    ...variant,
    label: entry.en.variants?.[index]?.label || variant.en,
    secondaryLabel: variant.cn,
    demo: entry.en.variants?.[index]?.demo || variant.demo_en || variant.demo,
    when: entry.en.variants?.[index]?.when || variant.when_en || variant.when,
  }));
}

function localizeComponent(entry: ComponentEntry): LocalizedComponentEntry {
  const localized = localizeCommon(entry);
  return {
    ...localized,
    ...(entry.en.use ? { use: mergeItemArray(entry.use, entry.en.use) } : {}),
    ...(entry.en.dont ? { dont: mergeItemArray(entry.dont, entry.en.dont) } : {}),
    ...(entry.en.principles
      ? {
          principles: mergeItemArray(entry.principles, entry.en.principles),
        }
      : {}),
    ...(entry.en.scenes ? { scenes: entry.en.scenes } : {}),
    ...(entry.en.sceneUI ? { sceneUI: entry.en.sceneUI } : {}),
    ...(entry.practice?.en ? { practice: mergeLocalized(entry.practice, entry.practice.en) } : {}),
    ...(entry.anatomy ? { anatomy: localizeAnatomy(entry) } : {}),
    ...(entry.variants ? { variants: localizeVariants(entry) } : {}),
    ...(entry.history
      ? {
          history: entry.history.map((item, index) => ({
            ...item,
            year: entry.en.history?.[index]?.year || item.year_en || item.year,
            title: entry.en.history?.[index]?.title || item.title_en || item.title,
            desc: entry.en.history?.[index]?.desc || item.desc_en || item.desc,
          })),
        }
      : {}),
  };
}

function localizeConcept(entry: ConceptEntry): LocalizedConceptEntry {
  const localized = localizeCommon(entry);
  return {
    ...localized,
    ...(entry.en.modules ? { modules: mergeLocalized(entry.modules, entry.en.modules) } : {}),
  };
}

function localizeFlow(entry: FlowEntry): LocalizedFlowEntry {
  const localized = localizeCommon(entry);
  return {
    ...localized,
    ...(entry.en.use ? { use: mergeItemArray(entry.use, entry.en.use) } : {}),
    ...(entry.en.dont ? { dont: mergeItemArray(entry.dont, entry.en.dont) } : {}),
    ...(entry.en.scenes ? { scenes: entry.en.scenes } : {}),
    ...(entry.en.sceneUI ? { sceneUI: entry.en.sceneUI } : {}),
    ...(entry.anatomy ? { anatomy: localizeAnatomy(entry) } : {}),
    ...(entry.variants ? { variants: localizeVariants(entry) } : {}),
    flowLesson: mergeLocalized(entry.flowLesson, entry.flowLesson.en),
  };
}

function localizeResolvedEntry(entry: ResolvedCatalogEntry, locale: Locale): LocalizedEntry {
  if (locale !== "en") return entry;
  if (entry.kind === "flow") return localizeFlow(entry);
  if (entry.kind === "concept") return localizeConcept(entry);
  return localizeComponent(entry);
}

export function localizeEntry(
  entry: ResolvedCatalogEntry | undefined,
  locale: Locale = "zh",
): LocalizedEntry | undefined {
  return entry ? localizeResolvedEntry(entry, locale) : undefined;
}

function resolveEntry(entry: CatalogSourceEntry): ResolvedCatalogEntry {
  if (entry.detailTemplate === "flow") {
    return FlowEntrySchema.parse({ ...entry, kind: "flow" });
  }
  if (entry.detailKind) {
    return ConceptEntrySchema.parse({ ...entry, kind: "concept" });
  }
  return ComponentEntrySchema.parse({ ...entry, kind: "component" });
}

export interface CatalogListOptions {
  locale?: Locale;
  category?: string;
  ids?: readonly string[];
}

export interface CatalogRegistry {
  readonly size: number;
  has(id: string): boolean;
  getEntry(id: string, locale?: Locale): LocalizedEntry | undefined;
  listEntries(options?: CatalogListOptions): readonly LocalizedEntry[];
}

export function createCatalog(entries: unknown): CatalogRegistry {
  const resolvedEntries = CatalogSourceEntriesSchema.parse(entries).map(resolveEntry);
  const byId = new Map<string, ResolvedCatalogEntry>();

  for (const entry of resolvedEntries) {
    if (byId.has(entry.id)) {
      throw new Error(`Duplicate catalog id: ${entry.id}`);
    }
    byId.set(entry.id, entry);
  }

  return Object.freeze({
    size: resolvedEntries.length,
    has: (id: string) => byId.has(id),
    getEntry: (id: string, locale: Locale = "zh") => localizeEntry(byId.get(id), locale),
    listEntries: ({ locale = "zh", category, ids }: CatalogListOptions = {}) => {
      const idFilter = ids ? new Set(ids) : null;
      return resolvedEntries
        .filter(
          (entry) => (!category || entry.cat === category) && (!idFilter || idFilter.has(entry.id)),
        )
        .map((entry) => localizeResolvedEntry(entry, locale));
    },
  });
}
