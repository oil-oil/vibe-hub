import crypto from "node:crypto";
import { CAT_MACRO, CATEGORY_LABELS_EN, MACRO_GROUPS, getEntry, listEntries } from "./index.ts";
import { getJourney, listJourneys } from "./journeys.ts";
import { getLearningActivityCopy } from "../features/lab/learning-activity.ts";
import { entryPath } from "../routes.ts";
import { normalizeSearchText, scoreFieldMatch, searchCatalog, searchTokens } from "../search.ts";
import type {
  AgentJourney,
  AgentJourneySummary,
  AgentLesson,
  AgentLessonSummary,
  ConceptModule,
  FlowLesson,
  Locale,
  LocalizedEntry,
  Practice,
  Reference,
  TermComparison,
  UsageItem,
} from "../../src/content/model/types.ts";
import type { Journey } from "./journeys.ts";

type AgentEntry = LocalizedEntry & {
  readonly use?: readonly UsageItem[];
  readonly dont?: readonly UsageItem[];
  readonly scenes?: readonly string[];
  readonly modules?: readonly ConceptModule[];
  readonly practice?: Practice;
  readonly flowLesson?: FlowLesson;
  readonly demoDetail?: string;
  readonly anatomy?: object;
  readonly variants?: readonly object[];
  readonly sceneUI?: readonly string[];
  readonly prompt?: string;
  readonly comparison?: TermComparison;
};
type AgentOptions = { readonly siteUrl: string; readonly locale?: Locale };
type SearchLessonOptions = {
  readonly query?: string;
  readonly siteUrl: string;
  readonly category?: string;
  readonly limit?: number;
  readonly locale?: Locale;
};

export const AGENT_SCHEMA_VERSION = "1";
export const AGENT_API_PATH = "/api/agent/v1";

let cachedRevision: string | undefined;

function categoryTitle(category: string, locale: Locale): string {
  return locale === "en"
    ? CATEGORY_LABELS_EN[category as keyof typeof CATEGORY_LABELS_EN] || category
    : category;
}

function categoryKey(category: string | undefined, locale: Locale): string | undefined {
  if (!category || locale !== "en") return category;
  return (
    Object.entries(CATEGORY_LABELS_EN).find(
      ([, title]) =>
        title.toLocaleLowerCase("en-US") === String(category).toLocaleLowerCase("en-US"),
    )?.[0] || category
  );
}

function unique<T>(values: readonly (T | null | undefined | false)[]): T[] {
  return [...new Set(values.filter((value): value is T => Boolean(value)))];
}

function decodeEntities(value: string): string {
  return value
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_match: string, code: string) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_match: string, code: string) =>
      String.fromCodePoint(Number.parseInt(code, 16)),
    );
}

function entryTitle(entry: AgentEntry | null | undefined, locale: Locale = "zh"): string {
  if (!entry) return "";
  return locale === "en" ? entry.name : entry.cn || entry.name;
}

export function plainText(value: unknown, locale: Locale = "zh"): string {
  if (value == null) return "";
  const localized = String(value).replace(/\{c:([\w-]+)\}/g, (_match: string, id: string) => {
    const linked = getEntry(id, locale) as AgentEntry | null;
    return linked ? entryTitle(linked, locale) : id;
  });
  return decodeEntities(localized)
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function lessonPath(id: string, locale: Locale = "zh"): string {
  return entryPath(id, locale);
}

function lessonUrl(siteUrl: string, id: string, locale: Locale = "zh"): string {
  return `${siteUrl}${lessonPath(id, locale)}`;
}

function normalizeList(
  items: readonly (string | UsageItem)[] | undefined,
  locale: Locale,
): string[] {
  return (items || [])
    .map((item) => plainText(typeof item === "string" ? item : item?.t, locale))
    .filter(Boolean);
}

function normalizeReferences(
  references: readonly Reference[] | undefined,
  locale: Locale,
): AgentLesson["references"] {
  return (references || []).map((reference) => ({
    title:
      locale === "en" && reference.title_en
        ? plainText(reference.title_en.replace(/<\/?([a-z][\w-]*)[^>]*>/gi, "$1"), locale)
        : locale === "en" && /[\u3400-\u9fff]/u.test(reference.title)
          ? reference.source
          : plainText(reference.title.replace(/<\/?([a-z][\w-]*)[^>]*>/gi, "$1"), locale),
    source: reference.source,
    url: reference.url,
  }));
}

function normalizeDistinctions(
  entry: AgentEntry,
  siteUrl: string,
  locale: Locale,
): AgentLesson["distinctions"] {
  return (entry.distinctions || []).map((item) => {
    const target = item.targetId ? (getEntry(item.targetId, locale) as AgentEntry | null) : null;
    return {
      label: item.label,
      explanation: plainText(item.text, locale),
      ...(target && {
        target: {
          id: target.id,
          title: entryTitle(target, locale),
          url: lessonUrl(siteUrl, target.id, locale),
        },
      }),
    };
  });
}

function normalizePrerequisites(
  entry: AgentEntry,
  siteUrl: string,
  locale: Locale,
): AgentLesson["prerequisiteLessons"] {
  return (entry.prerequisites || []).map((id) => {
    const prerequisite = getEntry(id, locale) as AgentEntry | null;
    return {
      id,
      title: prerequisite ? entryTitle(prerequisite, locale) : id,
      url: lessonUrl(siteUrl, id, locale),
    };
  });
}

function specialModules(
  entry: AgentEntry,
  siteUrl: string,
  locale: Locale,
): { explanation: AgentLesson["explanation"]; boundary: string; next: AgentLesson["nextLessons"] } {
  const explanation = entry.modules?.find((module) => module.type === "plain-explanation");
  const boundary = entry.modules?.find((module) => module.type === "boundary-note");
  const learningPath = entry.modules?.find((module) => module.type === "learning-path");
  const comparison = entry.comparison;
  const comparisonText = comparison
    ? [
        comparison.decision,
        ...comparison.dimensions.map(
          (item) =>
            `${item.label}: ${comparison.currentLabel} — ${item.current}; ${comparison.otherLabel} — ${item.other}.`,
        ),
        `${comparison.scenario.title}: ${comparison.scenario.text}`,
      ].join(" ")
    : "";

  return {
    explanation: [
      ...(explanation?.items || []).map((item) => ({
        title: plainText(item.title, locale),
        text: plainText(item.text, locale),
      })),
      ...(comparison
        ? [{ title: plainText(comparison.title, locale), text: plainText(comparisonText, locale) }]
        : []),
    ],
    boundary: boundary ? plainText(boundary.text, locale) : "",
    next: (learningPath?.ids || []).map((id) => {
      const nextEntry = getEntry(id, locale) as AgentEntry | null;
      return {
        id,
        title: nextEntry ? entryTitle(nextEntry, locale) : id,
        url: lessonUrl(siteUrl, id, locale),
      };
    }),
  };
}

function visualCapabilities(entry: AgentEntry): string[] {
  return [
    entry.demo && "preview",
    entry.demoDetail && "interactive-detail",
    Boolean(entry.anatomy) && "anatomy",
    entry.variants?.length && "variants",
    entry.sceneUI?.length && "scenarios",
    entry.modules?.some((module) => module.type === "concept-visual") && "concept-visual",
    entry.detailTemplate === "flow" && "flow-lesson",
    (entry.lessonPractice || entry.practice || entry.flowLesson?.practice) && "judgment-practice",
    (entry.lessonAgentPrompt || entry.prompt || entry.flowLesson?.agentPrompt) && "agent-dialogue",
  ].filter((capability): capability is string => Boolean(capability));
}

function normalizePractice(
  practice: Practice | undefined,
  locale: Locale,
): AgentLesson["lessonPractice"] {
  if (!practice) return null;
  return {
    title: plainText(practice.title, locale),
    ...(practice.instruction && { instruction: plainText(practice.instruction, locale) }),
    options: (practice.options || []).map((option) => ({
      label: plainText(option.label, locale),
      ...(option.title && { title: plainText(option.title, locale) }),
      feedback: plainText(option.feedback, locale),
      correct: Boolean(option.correct),
    })),
  };
}

function normalizePrompt(entry: AgentEntry, locale: Locale): string {
  const current = entry.lessonAgentPrompt;
  if (current) return plainText(current.text, locale);
  return plainText(entry.prompt, locale);
}

function normalizeFlowLesson(entry: AgentEntry, locale: Locale): AgentLesson["flowLesson"] {
  if (entry.detailTemplate !== "flow" || !entry.flowLesson) return null;
  return {
    title: plainText(entry.flowLesson.title, locale),
    steps: entry.flowLesson.steps.map((step) => ({
      id: step.id,
      label: plainText(step.label, locale),
      owner: plainText(step.owner, locale),
      detail: plainText(step.detail, locale),
      focused: entry.flowLesson.focusStepIds.includes(step.id),
    })),
    boundary: plainText(entry.flowLesson.boundary, locale),
    practice: normalizePractice(entry.flowLesson.practice, locale),
    agentPrompt: plainText(entry.flowLesson.agentPrompt, locale),
  };
}

function normalizeLessonExtras(
  entry: AgentEntry,
  locale: Locale,
): { practice: AgentLesson["lessonPractice"]; agentPrompt: string } | null {
  const practice = normalizePractice(entry.lessonPractice || entry.practice, locale);
  const agentPrompt = normalizePrompt(entry, locale);
  if (!practice && !agentPrompt) return null;
  return {
    practice,
    agentPrompt,
  };
}

export function createLessonSummary(
  entry: AgentEntry,
  { siteUrl, locale = "zh" }: AgentOptions,
): AgentLessonSummary {
  const localized = (getEntry(entry.id, locale) as AgentEntry | null) || entry;
  const title = entryTitle(localized, locale);
  const secondaryTitle = localized.name;

  return {
    id: localized.id,
    title,
    secondaryTitle: secondaryTitle && secondaryTitle !== title ? secondaryTitle : null,
    category: categoryTitle(localized.cat, locale),
    macroCategory:
      locale === "en"
        ? MACRO_GROUPS.find((group) => group.zh === CAT_MACRO[localized.cat])?.en || null
        : CAT_MACRO[localized.cat] || null,
    tagline: plainText(localized.tagline, locale),
    aliases: unique(localized.aliases || []).filter(
      (alias) => locale !== "en" || !/[\u3400-\u9fff]/u.test(alias),
    ),
    path: lessonPath(localized.id, locale),
    url: lessonUrl(siteUrl, localized.id, locale),
    learningOutcome: localized.learning?.outcome
      ? plainText(localized.learning.outcome, locale)
      : null,
    prerequisites: [...(localized.prerequisites || [])],
  };
}

export function createLessonDetail(
  id: string,
  { siteUrl, locale = "zh" }: AgentOptions,
): AgentLesson | null {
  const entry = getEntry(id, locale) as AgentEntry | null;
  if (!entry) return null;

  const special = specialModules(entry, siteUrl, locale);
  const lessonExtras = normalizeLessonExtras(entry, locale);
  const relatedIds = unique([
    ...special.next.map((item) => item.id),
    ...(entry.distinctions || []).map((item) => item.targetId),
    entry.comparison?.otherId,
  ]);

  return {
    ...createLessonSummary(entry, { siteUrl, locale }),
    description: plainText(entry.desc, locale),
    learning: entry.learning
      ? {
          assumes: plainText(entry.learning.assumes, locale),
          outcome: plainText(entry.learning.outcome, locale),
        }
      : null,
    distinctions: normalizeDistinctions(entry, siteUrl, locale),
    prerequisiteLessons: normalizePrerequisites(entry, siteUrl, locale),
    usage:
      entry.detailTemplate === "flow"
        ? { use: [], avoid: [], scenarios: [] }
        : {
            use: normalizeList(entry.use, locale),
            avoid: normalizeList(entry.dont, locale),
            scenarios: (entry.scenes || []).map((item) => plainText(item, locale)).filter(Boolean),
          },
    explanation: special.explanation,
    boundary: special.boundary || null,
    flowLesson: normalizeFlowLesson(entry, locale),
    lessonPractice: lessonExtras?.practice || null,
    agentPrompt: lessonExtras?.agentPrompt || null,
    nextLessons: special.next,
    relatedLessons: relatedIds.map((relatedId) => {
      const related = getEntry(relatedId, locale);
      return {
        id: relatedId,
        title: related ? entryTitle(related, locale) : relatedId,
        url: lessonUrl(siteUrl, relatedId, locale),
      };
    }),
    visualCapabilities: visualCapabilities(entry),
    references: normalizeReferences(entry.references, locale),
  };
}

export function searchLessons({
  query = "",
  siteUrl,
  category,
  limit = 5,
  locale = "zh",
}: SearchLessonOptions) {
  const safeLimit = Math.min(20, Math.max(1, Number(limit) || 5));
  const resolvedCategory = categoryKey(category, locale);
  return searchCatalog({
    query,
    entries: listEntries({ locale }) as readonly AgentEntry[],
    category: resolvedCategory,
    limit: safeLimit,
    minScore: 1,
  }).map(({ entry, score, matchedFields }) => ({
    ...createLessonSummary(entry as AgentEntry, { siteUrl, locale }),
    score,
    matchedFields,
  }));
}

export function createJourneySummary(item: Journey): AgentJourneySummary {
  return {
    id: item.id,
    title: item.title,
    outcome: item.outcome,
    intentExamples: [...item.intentExamples],
    stageCount: item.stages.length,
  };
}

export function createJourneyDetail(
  id: string,
  { siteUrl, locale = "zh" }: AgentOptions,
): AgentJourney | null {
  const item = getJourney(id, locale);
  if (!item) return null;
  return {
    ...createJourneySummary(item),
    stages: item.stages.map((itemStage, index) => ({
      id: itemStage.id,
      order: index + 1,
      title: itemStage.title,
      action: itemStage.action,
      evidence: itemStage.evidence,
      optionalWhen: itemStage.optionalWhen,
      lessons: itemStage.lessonIds.map((lessonId) => {
        const entry = getEntry(lessonId, locale) as AgentEntry | null;
        return {
          id: lessonId,
          title: entry ? entryTitle(entry, locale) : lessonId,
          url: lessonUrl(siteUrl, lessonId, locale),
          tagline: entry ? plainText(entry.tagline, locale) : "",
        };
      }),
    })),
  };
}

function journeySearchFields(item: Journey): readonly (readonly [string, string, number])[] {
  return [
    ["id", item.id, 120],
    ["title", item.title, 120],
    ["intentExamples", item.intentExamples.join(" "), 100],
    ["outcome", item.outcome, 60],
    [
      "stages",
      item.stages
        .map((itemStage) => `${itemStage.title} ${itemStage.action} ${itemStage.evidence}`)
        .join(" "),
      35,
    ],
  ];
}

function scoreJourney(item: Journey, query: string): { score: number; matchedFields: string[] } {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return { score: 0, matchedFields: [] };
  const tokens = searchTokens(query);
  let score = 0;
  const matchedFields: string[] = [];

  for (const [name, rawValue, weight] of journeySearchFields(item)) {
    const value = normalizeSearchText(rawValue);
    if (!value) continue;
    const fieldScore = scoreFieldMatch(value, normalizedQuery, tokens, weight);
    if (fieldScore) {
      score += fieldScore;
      matchedFields.push(name);
    }
  }
  return { score, matchedFields };
}

export function searchJourneys({
  query = "",
  limit = 5,
  locale = "zh",
}: { query?: string; limit?: number; locale?: Locale } = {}) {
  const safeLimit = Math.min(20, Math.max(1, Number(limit) || 5));
  return listJourneys(locale)
    .map((item, index) => ({ item, index, ...scoreJourney(item, query) }))
    .filter((result) => !query.trim() || result.score > 0)
    .sort((left, right) => right.score - left.score || left.index - right.index)
    .slice(0, safeLimit)
    .map(({ item, score, matchedFields }) => ({
      ...createJourneySummary(item),
      score,
      matchedFields,
    }));
}

export function getCatalogRevision() {
  if (!cachedRevision) {
    const revisionSiteUrl = "https://revision.vibehub.invalid";
    const publicCatalog = {
      lessons: (["zh", "en"] as const).flatMap((locale) =>
        listEntries({ locale }).map((entry) =>
          createLessonDetail(entry.id, { siteUrl: revisionSiteUrl, locale }),
        ),
      ),
      journeys: (["zh", "en"] as const).flatMap((locale) =>
        listJourneys(locale).map((item) =>
          createJourneyDetail(item.id, { siteUrl: revisionSiteUrl, locale }),
        ),
      ),
    };
    cachedRevision = crypto
      .createHash("sha256")
      .update(JSON.stringify(publicCatalog))
      .digest("hex")
      .slice(0, 16);
  }
  return cachedRevision;
}

export function createAgentManifest(siteUrl: string, locale: Locale = "zh") {
  const learningCopy = getLearningActivityCopy(locale);
  const categories = MACRO_GROUPS.map((group) => ({
    id: group.id,
    title: locale === "en" ? group.en : group.zh,
    categories: group.cats.map((category) => ({
      name: categoryTitle(category, locale),
      count: listEntries({ category }).length,
    })),
  }));

  return {
    name: "VibeHub",
    schemaVersion: AGENT_SCHEMA_VERSION,
    revision: getCatalogRevision(),
    siteUrl,
    apiBaseUrl: `${siteUrl}${AGENT_API_PATH}`,
    language: locale === "en" ? "en-US" : "zh-CN",
    capabilities: [
      "search-lessons",
      "get-lesson",
      "browse-taxonomy",
      "resolve-prerequisites",
      "resolve-distinctions",
      "search-journeys",
      "get-journey",
      "open-stateless-activity",
      "compose-stateless-activity",
    ],
    endpoints: {
      manifest: `${siteUrl}${AGENT_API_PATH}/manifest`,
      search: `${siteUrl}${AGENT_API_PATH}/search{?q,category,limit,locale}`,
      lesson: `${siteUrl}${AGENT_API_PATH}/lessons/{id}{?locale}`,
      journeys: `${siteUrl}${AGENT_API_PATH}/journeys{?q,limit,locale}`,
      journey: `${siteUrl}${AGENT_API_PATH}/journeys/{id}{?locale}`,
      activity: `${siteUrl}${locale === "en" ? "/en" : ""}/vibehub-skill/lab#spec={base64url-json}`,
    },
    activityProtocol: {
      version: 1,
      transport: "url-hash",
      persistence: "stateless",
      modules: Object.entries(learningCopy.modules).map(([id, module]) => ({
        id,
        label: module.label,
        description: module.description,
      })),
      specExample: learningCopy.defaultSpec,
    },
    taxonomy: categories,
  };
}
