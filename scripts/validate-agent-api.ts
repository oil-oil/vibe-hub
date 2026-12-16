import {
  createAgentManifest,
  createJourneyDetail,
  createLessonDetail,
  getCatalogRevision,
  searchJourneys,
  searchLessons,
} from "../site/catalog/agent-contract.ts";
import { listEntries } from "../site/catalog/index.ts";
import { listJourneys } from "../site/catalog/journeys.ts";

type JudgmentPractice = {
  title?: string;
  options?: readonly { correct?: boolean; label?: string; feedback?: string }[];
};
const errors: string[] = [];
const fail = (message: string): void => {
  errors.push(message);
};
const siteUrl = "https://vibehub.example";
const forbiddenKeys = new Set(["demo", "demoDetail", "sceneUI", "anatomy", "variants", "modules"]);
const requiredLearningIds = [
  "data-validation",
  "authentication",
  "authorization",
  "env-var",
  "push",
  "merge",
  "deployment",
  "sql",
  "system-prompt",
  "structured-output",
  "tool-calling",
  "rate-limit",
  "select",
  "dropdown",
  "auto-complete",
  "spinner",
  "progress",
  "steps",
  "modal",
  "popconfirm",
  "focus",
  "skip-link",
];

function walk(value: unknown, path = "data"): void {
  if (Array.isArray(value)) {
    value.forEach((item, index) => walk(item, `${path}[${index}]`));
    return;
  }
  if (!value || typeof value !== "object") return;
  for (const [key, item] of Object.entries(value)) {
    const isPublicActivityModules = key === "modules" && path.startsWith("data.activityProtocol");
    if (forbiddenKeys.has(key) && !isPublicActivityModules)
      fail(`${path}: leaked internal field ${key}`);
    if (typeof item === "string" && /<\/?[a-z][^>]*>/i.test(item)) {
      fail(`${path}.${key}: leaked HTML markup`);
    }
    walk(item, `${path}.${key}`);
  }
}

function rejectChinese(value: unknown, path = "data"): void {
  if (typeof value === "string") {
    if (/[\u3400-\u9fff]/u.test(value)) fail(`${path}: English response leaked Chinese text`);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => rejectChinese(item, `${path}[${index}]`));
    return;
  }
  if (!value || typeof value !== "object") return;
  Object.entries(value).forEach(([key, item]) => rejectChinese(item, `${path}.${key}`));
}

const manifest = createAgentManifest(siteUrl);
if (manifest.siteUrl !== siteUrl) fail("Manifest siteUrl changed unexpectedly");
if (!manifest.endpoints.search.includes("/api/agent/v1/search"))
  fail("Manifest search endpoint is missing");
if (!manifest.endpoints.activity.includes("/vibehub-skill/lab#spec="))
  fail("Manifest activity endpoint is missing");
if (manifest.activityProtocol?.modules?.length !== 4) fail("Manifest activity modules are missing");
if (
  !manifest.activityProtocol.modules.some((activityModule) => activityModule.id === "prioritize")
) {
  fail("Manifest prioritize activity module is missing");
}
if (!/^[a-f0-9]{16}$/.test(getCatalogRevision()))
  fail("Catalog revision must be a stable 16-character digest");
walk(manifest);
const englishManifest = createAgentManifest(siteUrl, "en");
if (englishManifest.language !== "en-US") fail("English manifest language is incorrect");
if (!englishManifest.endpoints.activity.includes("/en/vibehub-skill/lab#spec=")) {
  fail("English manifest activity endpoint is not localized");
}
rejectChinese(englishManifest, "manifest/en");

const entries = listEntries();
const entryIds = new Set(entries.map((entry) => entry.id));

function validateJudgmentPractice(id: string, practice: JudgmentPractice | null | undefined): void {
  if (!practice?.title?.trim() || !Array.isArray(practice.options)) {
    fail(`${id}: missing public judgment practice`);
    return;
  }
  if (practice.options.length < 2 || practice.options.length > 4) {
    fail(`${id}: judgment practice must have 2–4 options`);
  }
  if (practice.options.filter((option) => option.correct).length !== 1) {
    fail(`${id}: judgment practice must have exactly one correct answer`);
  }
  if (practice.options.some((option) => !option.label?.trim() || !option.feedback?.trim())) {
    fail(`${id}: every judgment option needs label and feedback`);
  }
}

for (const entry of entries) {
  const lesson = createLessonDetail(entry.id, { siteUrl });
  if (!lesson) {
    fail(`${entry.id}: detail could not be created`);
    continue;
  }
  if (lesson.id !== entry.id) fail(`${entry.id}: id changed`);
  if (lesson.url !== `${siteUrl}/${entry.id}`) fail(`${entry.id}: URL is not canonical`);
  if (!lesson.title || !lesson.tagline || !lesson.description)
    fail(`${entry.id}: missing core public copy`);
  walk(lesson, entry.id);
  JSON.stringify(lesson);

  const englishLesson = createLessonDetail(entry.id, { siteUrl, locale: "en" });
  if (!englishLesson) {
    fail(`${entry.id}: English detail could not be created`);
  } else {
    if (englishLesson.url !== `${siteUrl}/en/${entry.id}`)
      fail(`${entry.id}: English URL is not canonical`);
    rejectChinese(englishLesson, `lesson/en/${entry.id}`);
    walk(englishLesson, `lesson/en/${entry.id}`);
  }
}

for (const id of requiredLearningIds) {
  const lesson = createLessonDetail(id, { siteUrl });
  if (!lesson) {
    fail(`${id}: required learning detail is missing`);
    continue;
  }
  validateJudgmentPractice(id, lesson.lessonPractice);
  if (!lesson.agentPrompt?.trim()) fail(`${id}: required Agent dialogue is missing`);
}

for (const id of ["frontend", "api", "backend", "database"]) {
  const lesson = createLessonDetail(id, { siteUrl });
  if (!lesson?.visualCapabilities?.includes("flow-lesson"))
    fail(`${id}: flow capability is missing`);
  if (!lesson?.visualCapabilities?.includes("judgment-practice"))
    fail(`${id}: flow practice capability is missing`);
  if (!lesson?.visualCapabilities?.includes("agent-dialogue"))
    fail(`${id}: flow Agent dialogue capability is missing`);
}

const hero = createLessonDetail("hero", { siteUrl });
validateJudgmentPractice("hero legacy practice", hero?.lessonPractice);
if (!hero?.agentPrompt?.trim()) fail("hero legacy prompt is missing from Agent API");

function getLessonCopy(id: string): string {
  const lesson = createLessonDetail(id, { siteUrl });
  if (!lesson) {
    fail(`${id}: regression lesson is missing`);
    return "";
  }
  return [lesson.tagline, lesson.description, lesson.agentPrompt].filter(Boolean).join("\n");
}

const domainCopy = getLessonCopy("domain");
if (/就是空白/.test(domainCopy))
  fail("domain: must explain the missing service outcome, not say '就是空白'");

const deploymentCopy = getLessonCopy("deployment");
if (!/测试|内部|公开/.test(deploymentCopy) || !/运行环境|环境/.test(deploymentCopy)) {
  fail("deployment: must describe target environments beyond a public URL");
}

const branchCopy = getLessonCopy("branch");
if (/独立的提交历史/.test(branchCopy) || !/共享已有历史/.test(branchCopy)) {
  fail("branch: must describe shared history rather than an independent commit history");
}

const autocompleteCopy = getLessonCopy("auto-complete");
if (!/取决于业务规则/.test(autocompleteCopy)) {
  fail("auto-complete: matching suggestions must not be presented as a universal business rule");
}

const urlCopy = getLessonCopy("url");
if (!/相对 URL/.test(urlCopy)) fail("url: must explain relative URLs");

const userVoice = createLessonDetail("user-voice", { siteUrl });
const userVoiceCopy = JSON.stringify(userVoice);
for (const token of ["1,024", "4.8", "8 人协作", "林小hu"]) {
  if (userVoiceCopy.includes(token)) fail(`user-voice: leaked fake evidence token ${token}`);
}

for (const id of [
  "style-saas",
  "style-enterprise",
  "style-commerce",
  "style-dark-tech",
  "style-organic",
]) {
  const prompt = createLessonDetail(id, { siteUrl })?.agentPrompt || "";
  if (
    !/可核验|核验|只使用我提供|只采用我现有/.test(prompt) ||
    !/待补充/.test(prompt) ||
    !/不要编造|不要自行补造|不要虚构/.test(prompt)
  ) {
    fail(
      `${id}: evidence-oriented prompt must constrain its source materials and prohibit fabrication`,
    );
  }
}

const styleEntries = entries.filter((entry) => entry.cat === "设计风格");
for (const cat of ["材质与肌理", "色彩与构图"] as const) {
  for (const { id } of entries.filter((entry) => entry.cat === cat)) {
    if (!createLessonDetail(id, { siteUrl })?.agentPrompt?.trim())
      fail("Missing visual design prompt for " + id);
  }
}

if (styleEntries.length !== 30) fail(`Expected 30 style lessons, found ${styleEntries.length}`);
for (const entry of styleEntries) {
  if (!createLessonDetail(entry.id, { siteUrl })?.agentPrompt?.trim()) {
    fail(`${entry.id}: legacy style prompt is missing from Agent API`);
  }
}

const journeys = listJourneys();
const journeyIds = new Set(journeys.map((item) => item.id));
if (journeys.length < 15) fail(`Expected at least 15 preset Journeys, found ${journeys.length}`);
if (journeyIds.size !== journeys.length) fail("Journey ids must be unique");
for (const item of journeys) {
  if (
    !item.title?.trim() ||
    !item.outcome?.trim() ||
    !item.intentExamples?.length ||
    !item.stages?.length
  ) {
    fail(`${item.id}: missing title, outcome, intent examples, or stages`);
  }
  const stageIds = new Set();
  for (const itemStage of item.stages || []) {
    if (stageIds.has(itemStage.id)) fail(`${item.id}: duplicate stage id ${itemStage.id}`);
    stageIds.add(itemStage.id);
    if (!itemStage.title?.trim() || !itemStage.action?.trim() || !itemStage.evidence?.trim()) {
      fail(`${item.id}/${itemStage.id}: missing title, action, or evidence`);
    }
    if (!itemStage.lessonIds?.length) fail(`${item.id}/${itemStage.id}: needs at least one lesson`);
    for (const lessonId of itemStage.lessonIds || []) {
      if (!entryIds.has(lessonId))
        fail(`${item.id}/${itemStage.id}: unknown lesson id ${lessonId}`);
    }
  }
  const detail = createJourneyDetail(item.id, { siteUrl });
  if (!detail || detail.stages.length !== item.stages.length)
    fail(`${item.id}: public Journey detail is incomplete`);
  walk(detail, `journey/${item.id}`);
  JSON.stringify(detail);

  const englishDetail = createJourneyDetail(item.id, { siteUrl, locale: "en" });
  if (!englishDetail || englishDetail.stages.length !== item.stages.length) {
    fail(`${item.id}: English Journey detail is incomplete`);
  } else {
    rejectChinese(englishDetail, `journey/en/${item.id}`);
    walk(englishDetail, `journey/en/${item.id}`);
  }
}

const modalResults = searchLessons({ query: "登录弹窗", siteUrl, limit: 10 });
if (!modalResults.some((entry) => entry.id === "modal"))
  fail("Chinese intent search did not find modal");

const controlResults = searchLessons({
  query: "点一下立即生效还是选完统一保存",
  siteUrl,
  limit: 10,
});
if (!controlResults.some((entry) => entry.id === "switch"))
  fail("Behavior search did not find switch");

const browseResults = searchLessons({ siteUrl, limit: 3 });
if (browseResults.length !== 3 || browseResults.some((entry) => entry.score !== 0)) {
  fail("Empty-query catalog browsing is not stable");
}

const englishButtonResults = searchLessons({
  query: "clickable action",
  siteUrl,
  locale: "en",
  limit: 10,
});
if (!englishButtonResults.some((entry) => entry.id === "button")) {
  fail("English lesson search did not find button");
}

const websiteJourneys = searchJourneys({ query: "我想从零做一个网站", limit: 5 });
if (!websiteJourneys.some((item) => item.id === "build-first-website")) {
  fail("Journey search did not find build-first-website");
}
const premiumJourneys = searchJourneys({ query: "让页面看起来更高级", limit: 5 });
if (!premiumJourneys.some((item) => item.id === "improve-visual-quality")) {
  fail("Journey search did not find improve-visual-quality");
}
const deployJourneys = searchJourneys({ query: "把网站发布给别人访问", limit: 5 });
if (!deployJourneys.some((item) => item.id === "deploy-website")) {
  fail("Journey search did not find deploy-website");
}
const englishWebsiteJourneys = searchJourneys({
  query: "build a website from scratch",
  locale: "en",
  limit: 5,
});
if (!englishWebsiteJourneys.some((item) => item.id === "build-first-website")) {
  fail("English Journey search did not find build-first-website");
}

if (errors.length) {
  console.error(`Agent API validation failed with ${errors.length} error(s):`);
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log(
  `Agent API valid: ${entries.length} lessons, ${journeys.length} Journeys, revision ${getCatalogRevision()}.`,
);
