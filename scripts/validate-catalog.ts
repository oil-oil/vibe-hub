import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  catalogEntries,
  entryNames,
  CAT_ORDER,
  MACRO_GROUPS,
  MOCK_SCENES,
  catalog,
} from "../site/catalog/index.ts";
import { AI_TOOLS_VISUAL_IDS } from "../site/visuals/ai-tools-visual-ids.ts";
import { BACKEND_SYSTEM_VISUAL_IDS } from "../site/visuals/backend-system-visual-ids.ts";
import { digestCatalogValue, withoutEnglish } from "./lib/catalog-baseline.ts";
type TextItem = {
  m?: string;
  t?: string;
  bad?: boolean;
  label?: string;
  text?: string;
  targetId?: string;
};
type LegacyModule = Record<string, unknown> & {
  type?: string;
  title?: string;
  ids?: string[];
  items?: { title?: string; text?: string }[];
  visualKind?: string;
  text?: string;
};
type LegacyEntry = Record<string, unknown> & {
  id: string;
  name?: string;
  cn?: string;
  cat: string;
  quote?: string;
  tagline: string;
  desc: string;
  demo?: string;
  detailKind?: string;
  detailTemplate?: string;
  omitUsage?: boolean;
  use?: TextItem[];
  dont?: TextItem[];
  sceneUI?: string[];
  scenes?: string[];
  modules?: LegacyModule[];
  learning?: { assumes?: string; outcome?: string };
  flowLesson?: LegacyFlowLesson;
  lessonPractice?: LegacyPractice;
  lessonAgentPrompt?: LegacyPrompt;
  aliases?: string[];
  references?: { title?: string; source?: string; url?: string }[];
  distinctions?: TextItem[];
  prerequisites?: string[];
  demoDetail?: unknown;
  anatomy?: unknown;
  variants?: unknown;
  en?: { demo?: string; modules?: LegacyModule[] };
};
type LegacyPractice = {
  title?: string;
  options?: { id?: string; correct?: boolean; label?: string; feedback?: string }[];
  en?: LegacyPractice;
};
type LegacyPrompt = { title?: string; text?: string; en?: LegacyPrompt };
type LegacyFlowLesson = {
  title?: string;
  instruction?: string;
  boundary?: string;
  agentPrompt?: string;
  steps?: { id?: string; label?: string; owner?: string; detail?: string }[];
  focusStepIds?: string[];
  practice?: LegacyPractice;
  en?: LegacyFlowLesson;
};

const EXPECTED = {
  count: 500,
  idDigest: "04195f2f7b46a0a18b91d1bf5a1c8a21db804278520708a22675ffb3f64c831f",
  zhDigest: "5729618a9701ce1099709241638a2205be231f55b54813888e1067a064e94a26",
  categoryCounts: {
    网页基础: 16,
    小程序: 6,
    按钮与链接: 2,
    表单: 19,
    内容展示: 26,
    弹窗与提示: 13,
    导航: 11,
    官网区块: 10,
    页面布局: 15,
    "CSS 布局": 13,
    文字: 9,
    外观: 17,
    动画: 24,
    鼠标: 8,
    网络与地址: 13,
    接口与数据: 10,
    数据库: 11,
    后端开发: 15,
    账号与权限: 7,
    上线与排错: 24,
    用户与需求: 7,
    产品规划: 12,
    数据与验证: 11,
    测试: 20,
    开发工具: 10,
    技术栈: 2,
    编程语言: 6,
    前端框架: 4,
    "CSS 与组件": 3,
    "AI 基础": 8,
    上下文: 8,
    请求与输出: 7,
    "Agent 与工具": 7,
    连接与配置: 7,
    规则与扩展: 5,
    权限与运行: 4,
    性能与成本: 4,
    Git: 20,
    设计风格: 30,
    数据可视化: 7,
    品牌标识: 7,
    布光与镜头: 17,
    材质与肌理: 12,
    色彩与构图: 13,
  },
};

const isReleaseMode =
  process.argv.includes("--release") || process.env.VIBEHUB_RELEASE_CHECK === "1";

const errors: string[] = [];
const notices: string[] = [];
const fail = (message: string): void => {
  errors.push(message);
};
const notice = (message: string): void => {
  notices.push(message);
};
const releaseGate = (message: string): void => {
  if (isReleaseMode) fail(message);
  else notice(message);
};

const ids = catalogEntries.map((entry) => entry.id);
const idSet = new Set(ids);

for (const visualId of BACKEND_SYSTEM_VISUAL_IDS) {
  const entry = catalogEntries.find((item) => item.id === visualId) as LegacyEntry | undefined;
  const zhVisual = entry?.modules?.find((item) => item.type === "concept-visual");
  const enVisual = entry?.en?.modules?.find((item) => item.type === "concept-visual");
  if (!entry) fail(`${visualId}: backend visual has no matching term entry`);
  if (zhVisual?.visualKind !== visualId)
    fail(`${visualId}: Chinese backend visual is missing or points to another renderer`);
  if (enVisual?.visualKind !== visualId)
    fail(`${visualId}: English backend visual is missing or points to another renderer`);
}

if (catalogEntries.length !== EXPECTED.count)
  releaseGate(
    `Expected ${EXPECTED.count} entries, found ${catalogEntries.length} (run pnpm run baseline:sync before release)`,
  );
if (idSet.size !== catalogEntries.length) fail("Catalog entry ids must be unique");
if (catalog.size !== catalogEntries.length) fail("Registry size does not match the legacy catalog");
if (digestCatalogValue(ids) !== EXPECTED.idDigest)
  releaseGate(
    "Entry order or ids changed from the approved business baseline (run pnpm run baseline:sync before release)",
  );
if (digestCatalogValue(catalogEntries.map(withoutEnglish)) !== EXPECTED.zhDigest)
  releaseGate(
    "Chinese catalog data changed from the approved business baseline (run pnpm run baseline:sync before release)",
  );
for (const id of ids) {
  const entry = catalogEntries.find((item) => item.id === id);
  if (!entry?.quote?.trim() || !entry.tagline.trim() || !entry.desc.trim()) {
    fail(`${id}: Chinese quote, tagline, and desc are required`);
  }
}

const actualCategoryCounts = Object.fromEntries(
  CAT_ORDER.map((category) => [
    category,
    catalogEntries.filter((entry) => entry.cat === category).length,
  ]),
);
for (const [category, expectedCount] of Object.entries(EXPECTED.categoryCounts)) {
  if (actualCategoryCounts[category] !== expectedCount) {
    releaseGate(
      `${category}: expected ${expectedCount} entries, found ${actualCategoryCounts[category] ?? 0} (run pnpm run baseline:sync before release)`,
    );
  }
}
if (Object.keys(actualCategoryCounts).length !== Object.keys(EXPECTED.categoryCounts).length) {
  releaseGate(`Category set changed: ${JSON.stringify(actualCategoryCounts)}`);
}

const macroCategories = MACRO_GROUPS.flatMap((group) => group.cats);
const aiVisualCategories = new Set<string>(
  MACRO_GROUPS.filter((group) => group.id === "ai").flatMap((group) => group.cats),
);
const aiToolsVisualIds = new Set<string>(AI_TOOLS_VISUAL_IDS);
if (new Set(macroCategories).size !== macroCategories.length)
  fail("A category appears in more than one macro group");
if (JSON.stringify(macroCategories) !== JSON.stringify(CAT_ORDER))
  fail("Category order does not match macro-group order");

function demoSkeleton(demo: string | undefined): string {
  return (demo ?? "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/>[^<]+</g, "><")
    .replace(/\sstyle="[^"]*"/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const commonRequiredFields = ["id", "name", "cn", "cat", "tagline", "desc", "demo"];
const legacyRequiredFields = ["use", "dont", "scenes", "sceneUI"];
const newComponentIds = new Set([
  "color-picker",
  "file",
  "header",
  "icon",
  "label",
  "quote",
  "skip-link",
  "spinner",
  "video",
]);
const detailKinds = new Set([
  "component",
  "technology",
  "ai-concept",
  "foundation-concept",
  "testing-delivery-concept",
]);
const specialModuleOrder = [
  "concept-visual",
  "plain-explanation",
  "agent-skill-guide",
  "boundary-note",
  "learning-path",
];
const moduleArrayFields = {
  "plain-explanation": ["items"],
  "learning-path": ["ids"],
};
const newLearningPathIds = new Set([
  "vibe-coding",
  "ai-agent",
  "context-engineering",
  "mcp",
  "skill",
  "sub-agent",
  "prd",
  "mvp",
  "user-flow",
  "user-story",
  "use-case",
  "product-backlog",
  "product-roadmap",
  "user-journey",
  "ab-test",
  "conversion-funnel",
  "gantt-chart",
  "multimodal",
]);
const obsoleteSpecialFields = [
  "mechanism",
  "interactive",
  "observable",
  "example",
  "misconceptions",
  "scenes",
  "sceneUI",
  "fits",
  "limits",
  "combinations",
  "aiCan",
  "verify",
];

function validateFlowLesson(
  entry: LegacyEntry,
  lesson: LegacyFlowLesson | undefined,
  label: string,
): void {
  for (const field of ["title", "instruction", "boundary", "agentPrompt"] as const) {
    if (!lesson?.[field]?.trim()) fail(`${entry.id}: ${label}.${field} must be non-empty text`);
  }
  if (!Array.isArray(lesson?.steps) || lesson.steps.length < 4) {
    fail(`${entry.id}: ${label}.steps needs at least four steps`);
    return;
  }
  const stepIds = lesson.steps.map((step) => step?.id);
  if (new Set(stepIds).size !== stepIds.length)
    fail(`${entry.id}: ${label}.steps ids must be unique`);
  if (lesson.steps.some((step) => !step?.id || !step?.label || !step?.owner || !step?.detail)) {
    fail(`${entry.id}: every ${label}.steps item needs id, label, owner, and detail`);
  }
  if (
    !Array.isArray(lesson.focusStepIds) ||
    lesson.focusStepIds.length === 0 ||
    lesson.focusStepIds.some((id) => !stepIds.includes(id))
  ) {
    fail(`${entry.id}: ${label}.focusStepIds must point to existing steps`);
  }
  const options = lesson.practice?.options;
  if (
    !lesson.practice?.title?.trim() ||
    !Array.isArray(options) ||
    options.length < 2 ||
    options.length > 4
  ) {
    fail(`${entry.id}: ${label}.practice needs a title and 2–4 options`);
    return;
  }
  if (options.filter((option) => option?.correct).length !== 1) {
    fail(`${entry.id}: ${label}.practice needs exactly one correct option`);
  }
  if (options.some((option) => !option?.id || !option?.label || !option?.feedback)) {
    fail(`${entry.id}: every ${label}.practice option needs id, label, and feedback`);
  }
}

function validateLessonExtras(entry: LegacyEntry): void {
  const practice = entry.lessonPractice;
  const prompt = entry.lessonAgentPrompt;
  if (!practice && !prompt) return;
  if (!practice || !prompt) {
    fail(`${entry.id}: lessonPractice and lessonAgentPrompt must be provided together`);
    return;
  }

  const localizedPairs: readonly [string, LegacyPractice | undefined, LegacyPrompt | undefined][] =
    [
      ["lessonPractice", practice, prompt],
      ["lessonPractice.en", practice.en, prompt.en],
    ];
  for (const [label, localizedPractice, localizedPrompt] of localizedPairs) {
    const options = localizedPractice?.options;
    if (
      !localizedPractice?.title?.trim() ||
      !Array.isArray(options) ||
      options.length < 2 ||
      options.length > 4
    ) {
      fail(`${entry.id}: ${label} needs a title and 2–4 options`);
      continue;
    }
    const optionIds = options.map((option) => option?.id);
    if (new Set(optionIds).size !== optionIds.length)
      fail(`${entry.id}: ${label} option ids must be unique`);
    if (options.filter((option) => option?.correct).length !== 1) {
      fail(`${entry.id}: ${label} needs exactly one correct option`);
    }
    if (
      options.some((option) => !option?.id || !option?.label?.trim() || !option?.feedback?.trim())
    ) {
      fail(`${entry.id}: every ${label} option needs id, label, and feedback`);
    }
    if (!localizedPrompt?.title?.trim() || !localizedPrompt?.text?.trim()) {
      fail(
        `${entry.id}: ${label.replace("lessonPractice", "lessonAgentPrompt")} needs title and text`,
      );
    }
  }
}

for (const sourceEntry of catalogEntries) {
  const entry = sourceEntry as unknown as LegacyEntry;
  const detailKind = entry.detailKind || "component";
  for (const [locale, demo] of [
    ["zh", entry.demo],
    ["en", entry.en?.demo],
  ] as const) {
    if (demo?.includes("tech-preview")) {
      fail(`${entry.id}: ${locale} list demo must not use the generic technology template`);
    }
    if (demo?.includes("ai-preview") && demo.includes("foundation-preview")) {
      fail(`${entry.id}: ${locale} list demo must not use the generic foundation template`);
    }
  }
  if (aiVisualCategories.has(entry.cat)) {
    for (const [locale, demo] of [
      ["zh", entry.demo],
      ["en", entry.en?.demo],
    ] as const) {
      if (!demo?.includes("ai-card-visual")) {
        fail(`${entry.id}: ${locale} AI list demo must use a term-specific compact visual`);
      }
      if (demo?.includes("ai-preview")) {
        fail(`${entry.id}: ${locale} AI list demo must not reuse the generic three-step template`);
      }
    }
  }
  if (aiToolsVisualIds.has(entry.id)) {
    const visualKind = entry.modules?.find(
      (module) => module.type === "concept-visual",
    )?.visualKind;
    if (!visualKind || !aiToolsVisualIds.has(visualKind)) {
      fail(`${entry.id}: AI 工具 concept visual is missing from the visual registry contract`);
    }
  }
  if (!detailKinds.has(detailKind)) fail(`${entry.id}: unknown detail kind ${detailKind}`);
  const componentRequiredFields = entry.omitUsage
    ? legacyRequiredFields.filter((field) => field !== "use" && field !== "dont")
    : legacyRequiredFields;
  const requiredFields =
    detailKind === "component"
      ? [...commonRequiredFields, ...componentRequiredFields]
      : [...commonRequiredFields, "learning", "modules"];
  for (const field of requiredFields) {
    const value = entry[field];
    if (value == null || value === "" || (Array.isArray(value) && value.length === 0)) {
      fail(`${entry.id}: missing required field ${field}`);
    }
  }
  if (entry.omitUsage && (entry.use?.length || entry.dont?.length)) {
    fail(`${entry.id}: omitUsage entries must not retain hidden use or dont copy`);
  }
  if (!entryNames[entry.id]) fail(`${entry.id}: missing entryNames entry`);
  if (!(CAT_ORDER as readonly string[]).includes(entry.cat))
    fail(`${entry.id}: unknown category ${entry.cat}`);
  if (Object.hasOwn(entry, "related"))
    fail(`${entry.id}: obsolete related-entry data should not be restored`);
  if (entry.detailTemplate != null && entry.detailTemplate !== "flow") {
    fail(`${entry.id}: unknown detail template ${entry.detailTemplate}`);
  }
  if (entry.detailTemplate === "flow") {
    if (!entry.flowLesson) fail(`${entry.id}: flow detail template needs flowLesson data`);
    else {
      validateFlowLesson(entry, entry.flowLesson, "flowLesson");
      validateFlowLesson(entry, entry.flowLesson.en, "flowLesson.en");
    }
  } else if (entry.flowLesson) {
    fail(`${entry.id}: flowLesson data requires detailTemplate "flow"`);
  }
  if (entry.detailTemplate === "flow" && (entry.lessonPractice || entry.lessonAgentPrompt)) {
    fail(`${entry.id}: flow lessons must not duplicate generic lesson extras`);
  }
  validateLessonExtras(entry);

  if (
    entry.aliases != null &&
    (!Array.isArray(entry.aliases) ||
      entry.aliases.some((item) => typeof item !== "string" || !item.trim()))
  ) {
    fail(`${entry.id}: aliases must be a non-empty string array when present`);
  }
  if (
    entry.references != null &&
    (!Array.isArray(entry.references) ||
      entry.references.some(
        (item) =>
          !item ||
          typeof item.title !== "string" ||
          !item.title.trim() ||
          typeof item.source !== "string" ||
          !item.source.trim() ||
          typeof item.url !== "string" ||
          !/^https:\/\/\S+$/.test(item.url),
      ))
  ) {
    fail(`${entry.id}: references must be an array of { title, source, url } with https urls`);
  }
  if (
    entry.distinctions != null &&
    (!Array.isArray(entry.distinctions) ||
      entry.distinctions.some(
        (item) =>
          !item ||
          typeof item.label !== "string" ||
          !item.label.trim() ||
          typeof item.text !== "string" ||
          !item.text.trim(),
      ))
  ) {
    fail(`${entry.id}: distinctions must contain a label and beginner-facing explanation`);
  }
  for (const item of entry.distinctions || []) {
    if (item.targetId && !idSet.has(item.targetId))
      fail(`${entry.id}: distinction points to unknown id ${item.targetId}`);
    if (item.targetId === entry.id) fail(`${entry.id}: distinction cannot point to itself`);
    if (item.targetId && !item.text?.includes(`{c:${entry.id}}`)) {
      fail(
        `${entry.id}: distinction with ${item.targetId} must link the current entry in its explanation`,
      );
    }
    if (item.targetId && !item.text?.includes(`{c:${item.targetId}}`)) {
      fail(
        `${entry.id}: distinction with ${item.targetId} must link the target entry in its explanation`,
      );
    }
  }
  if (detailKind === "component") {
    for (const field of ["use", "dont"]) {
      const usageItems = entry[field] as TextItem[] | undefined;
      for (const [index, item] of (usageItems || []).entries()) {
        if (!item.m) fail(`${entry.id}: ${field}[${index}] is missing a visual example key`);
        else if (!(item.m in MOCK_SCENES))
          fail(`${entry.id}: ${field}[${index}] points to unknown visual example ${item.m}`);
      }
    }
    if ((entry.sceneUI?.length ?? 0) !== (entry.scenes?.length ?? 0))
      fail(`${entry.id}: sceneUI count must match scenes`);
  } else {
    const modules = entry.modules ?? [];
    const moduleTypes = modules.map((detailModule) => detailModule.type ?? "");
    const moduleIndexes = moduleTypes.map((type) => specialModuleOrder.indexOf(type));
    if (
      moduleTypes[0] !== "concept-visual" ||
      moduleIndexes.some((index) => index < 0) ||
      moduleIndexes.some(
        (index, position) => position > 0 && index <= (moduleIndexes[position - 1] ?? -1),
      )
    ) {
      fail(`${entry.id}: ${detailKind} module order is invalid: ${moduleTypes.join(", ")}`);
    }
    if (!entry.learning?.assumes?.trim() || !entry.learning?.outcome?.trim())
      fail(`${entry.id}: special detail needs a concrete learning contract`);
    for (const field of obsoleteSpecialFields)
      if (Object.hasOwn(entry, field))
        fail(`${entry.id}: obsolete special-detail field remains: ${field}`);
    if (new Set(moduleTypes).size !== moduleTypes.length)
      fail(`${entry.id}: detail modules must not repeat a type`);
    for (const detailModule of modules) {
      if (!detailModule?.type || !detailModule?.title)
        fail(`${entry.id}: every detail module needs a type and title`);
      for (const field of (moduleArrayFields as Record<string, string[]>)[
        detailModule.type ?? ""
      ] || []) {
        if (!Array.isArray(detailModule[field]) || detailModule[field].length === 0)
          fail(`${entry.id}: ${detailModule.type} needs non-empty ${field}`);
      }
      if (detailModule.type === "concept-visual" && detailModule.visualKind !== entry.id)
        fail(`${entry.id}: concept visual must use its entry id as visualKind`);
      if (
        detailModule.type === "plain-explanation" &&
        ((detailModule.items?.length ?? 0) < 2 ||
          (detailModule.items?.length ?? 0) > 3 ||
          detailModule.items?.some((item) => !item?.title?.trim() || !item?.text?.trim()))
      ) {
        fail(`${entry.id}: plain explanation needs 2–3 titled beginner explanations`);
      }
      if (detailModule.type === "agent-skill-guide") {
        const requiredGuideSections = ["install", "value", "creation", "test", "practices"];
        if (entry.id !== "skill")
          fail(`${entry.id}: agent-skill-guide is only valid for the skill entry`);
        for (const section of requiredGuideSections) {
          const content = detailModule[section] as { title?: string; lead?: string } | undefined;
          if (!content?.title?.trim() || !content.lead?.trim()) {
            fail(`${entry.id}: agent-skill-guide.${section} needs a title and lead`);
          }
        }
      }
      if (detailModule.type === "boundary-note" && !detailModule.text?.trim())
        fail(`${entry.id}: boundary note needs concrete text`);
      if (detailModule.type === "learning-path") {
        for (const target of detailModule.ids || [])
          if (!idSet.has(target)) fail(`${entry.id}: learning path points to unknown id ${target}`);
        if (newLearningPathIds.has(entry.id)) {
          const prerequisiteSet = new Set(entry.prerequisites || []);
          const repeatedPrerequisites = (detailModule.ids || []).filter((target) =>
            prerequisiteSet.has(target),
          );
          if (repeatedPrerequisites.length) {
            fail(
              `${entry.id}: learning path repeats prerequisites: ${repeatedPrerequisites.join(", ")}`,
            );
          }
        }
      }
    }
  }
  if (newComponentIds.has(entry.id)) {
    for (const field of ["demo", "demoDetail", "anatomy", "variants"]) {
      const value = entry[field];
      if (value == null || (Array.isArray(value) && value.length === 0))
        fail(`${entry.id}: new component is missing ${field}`);
    }
    if (!entry.aliases?.length || !entry.distinctions?.length)
      fail(`${entry.id}: new component needs aliases and distinctions`);
  }

  const refs = JSON.stringify({
    desc: entry.desc,
    use: entry.use,
    dont: entry.dont,
    anatomy: entry.anatomy,
    distinctions: entry.distinctions,
    modules: entry.modules,
  }).matchAll(/\{c:([\w-]+)\}/g);
  for (const match of refs) {
    const referenceId = match[1];
    if (referenceId && !idSet.has(referenceId))
      fail(`${entry.id}: unknown inline reference ${referenceId}`);
  }
  for (const target of entry.prerequisites || []) {
    if (!idSet.has(target)) fail(`${entry.id}: unknown prerequisite id ${target}`);
    if (target === entry.id) fail(`${entry.id}: prerequisite cannot reference itself`);
  }
}

for (const locale of ["zh", "en"] as const) {
  const skeletonEntries = new Map<string, string[]>();
  for (const sourceEntry of catalogEntries) {
    const entry = sourceEntry as unknown as LegacyEntry;
    const skeleton = demoSkeleton(locale === "zh" ? entry.demo : entry.en?.demo);
    if (!skeleton) continue;
    const entryIds = skeletonEntries.get(skeleton) ?? [];
    entryIds.push(entry.id);
    skeletonEntries.set(skeleton, entryIds);
  }
  for (const entryIds of skeletonEntries.values()) {
    if (entryIds.length > 1) {
      fail(`${locale} list demos reuse one HTML skeleton: ${entryIds.join(", ")}`);
    }
  }
}

const newLearningPathGraph = new Map<string, string[]>(
  (catalogEntries as unknown as LegacyEntry[])
    .filter((entry) => newLearningPathIds.has(entry.id))
    .map((entry) => {
      const learningPath = entry.modules?.find(
        (detailModule) => detailModule.type === "learning-path",
      );
      const nextIds = (learningPath?.ids || []).filter((id) => newLearningPathIds.has(id));
      return [entry.id, nextIds];
    }),
);
const learningPathVisitState = new Map<string, "visiting" | "visited">();
const learningPathStack: string[] = [];
const reportedLearningPathCycles = new Set();

function visitNewLearningPath(id: string): void {
  learningPathVisitState.set(id, "visiting");
  learningPathStack.push(id);

  for (const target of newLearningPathGraph.get(id) || []) {
    if (!newLearningPathGraph.has(target)) continue;
    const targetState = learningPathVisitState.get(target);
    if (targetState === "visiting") {
      const cycleStart = learningPathStack.indexOf(target);
      const cycle = [...learningPathStack.slice(cycleStart), target];
      const cycleKey = cycle.slice(0, -1).sort().join("|");
      if (!reportedLearningPathCycles.has(cycleKey)) {
        reportedLearningPathCycles.add(cycleKey);
        fail(`New-term learning path contains a cycle: ${cycle.join(" -> ")}`);
      }
    } else if (targetState !== "visited") {
      visitNewLearningPath(target);
    }
  }

  learningPathStack.pop();
  learningPathVisitState.set(id, "visited");
}

for (const id of newLearningPathGraph.keys()) {
  if (!learningPathVisitState.has(id)) visitNewLearningPath(id);
}

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const missingAudioIds: string[] = [];
for (const id of ids) {
  const audioPath = path.join(projectRoot, "public", "audio", "pronunciations", `${id}.mp3`);
  const audio = fs.statSync(audioPath, { throwIfNoEntry: false });
  if (!audio) {
    if (isReleaseMode) fail(`${id}: missing public/audio/pronunciations/${id}.mp3`);
    else missingAudioIds.push(id);
  } else if (!audio.isFile() || audio.size < 1000) {
    fail(`${id}: public/audio/pronunciations/${id}.mp3 must be a file of at least 1000 bytes`);
  }
}
if (missingAudioIds.length > 0) {
  const preview = missingAudioIds.slice(0, 5).join(", ");
  const suffix = missingAudioIds.length > 5 ? ` (and ${missingAudioIds.length - 5} more)` : "";
  notice(
    `missing pronunciation audio for ${missingAudioIds.length} term(s): ${preview}${suffix} (enforced in --release mode; run pnpm run generate:pronunciations before release)`,
  );
}
const ignoredDirectories = new Set([".git", "node_modules", ".next", "out"]);
function findNumberedModuleFiles(directory: string): string[] {
  const found: string[] = [];
  for (const item of fs.readdirSync(directory, { withFileTypes: true })) {
    if (item.isDirectory() && (ignoredDirectories.has(item.name) || item.name.startsWith(".next-")))
      continue;
    const fullPath = path.join(directory, item.name);
    if (item.isDirectory()) found.push(...findNumberedModuleFiles(fullPath));
    else if (/^batch\d+\.(?:js|css)$/.test(item.name))
      found.push(path.relative(projectRoot, fullPath).split(path.sep).join("/"));
  }
  return found;
}
for (const filename of findNumberedModuleFiles(projectRoot).sort()) {
  fail(`Numbered content module remains: ${filename}`);
}

if (errors.length) {
  console.error(`Catalog validation failed with ${errors.length} error(s):`);
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

if (notices.length) {
  console.warn(`Catalog PR-mode notices (${notices.length}, enforced in --release mode):`);
  notices.forEach((item) => console.warn(`- ${item}`));
}

console.log(
  `Catalog valid (${isReleaseMode ? "release" : "pr"} mode): ${catalogEntries.length} entries, ${CAT_ORDER.length} categories, Chinese-first core copy.`,
);
