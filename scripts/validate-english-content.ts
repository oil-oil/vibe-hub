import assert from "node:assert/strict";
import { catalogEntries } from "../site/catalog/index.ts";
import { getEntry } from "../site/catalog/index.ts";
import { JOURNEYS } from "../site/catalog/journeys.ts";
import { JOURNEYS_EN } from "../site/catalog/copy/en/journeys.ts";
import { MOCK_SCENES, renderMock } from "../site/catalog/mocks.ts";

const CJK = /[\u3400-\u9fff]/u;
const CHINESE_PUNCTUATION = /[，。！？：；（）《》【】]/u;
type MockItem = { m?: string; bad?: boolean; t?: string };
type LegacyEntry = Record<string, unknown> & {
  id: string;
  name?: string;
  quote?: string;
  tagline?: string;
  desc?: string;
  demo?: string;
  en?: unknown;
  demoDetail?: string;
  scenes?: readonly string[];
  sceneUI?: readonly string[];
  use?: readonly MockItem[];
  dont?: readonly MockItem[];
  principles?: readonly unknown[];
  history?: readonly unknown[];
  learning?: unknown;
  modules?: readonly unknown[];
  distinctions?: readonly unknown[];
  prompt?: unknown;
  lessonPractice?: unknown;
  lessonAgentPrompt?: unknown;
  flowLesson?: unknown;
  anatomy?: { demo?: string; parts?: readonly { label?: string; desc?: string }[] };
  variants?: readonly { label?: string; demo?: string; when?: string }[];
};
const failures: string[] = [];
let usageMockRenderCount = 0;
const MACHINE_ENGLISH = [
  /\bstatistical caliber\b/i,
  /\bsubject to the actual page\b/i,
  /\baccording to actual information\b/i,
  /\bnot optional\b/i,
  /\bthe past is irreducible\b/i,
  /\bnetwork exception\b/i,
  /\bsave successfully\b/i,
  /\bconfirm to (delete|remove|cancel)\b/i,
  /\b(?:Lin Xiaohu|Chen Xiaoji)\b/i,
  /\bworking methods?.*subject to\b/i,
  /\bDoes invoicing support\b/i,
  /\bHow to unsubscribe\b/i,
  /\breplay of the online live broadcast\b/i,
  /\bNo works yet\b/i,
  /\bNew features are online\b/i,
  /\bDangerous area\b/i,
  /\bExperience Environment\b/i,
  /\b(?:Price Rule|Service Scope|Case Information) Description\b/i,
  /\bfirst time mud play\b/i,
  /\bThose with more memes\b/i,
  /\bcontainer that slides out from the welt\b/i,
  /\bIf you have something to say\b/i,
  /\bGood results need to be visible\b/i,
  /\bA short result prompt that floats\b/i,
  /\bIf a small problem fails\b/i,
  /\bFAQs before purchasing\b/i,
  /\bCan I try it out first\b/i,
  /\bEvidence display location\b/i,
  /\bCustomer identification\b/i,
  /\bSource can be checked\b/i,
  /\bBeginner[’']s clay experience\b/i,
  /\bHomepage redesign design\b/i,
  /\bProject Collaboration Desk\b/i,
  /\b(?:Button Button|Input box Input|Switch Switch)\b/i,
  /\b(?:Request REQUEST|Response RESPONSE)\b/i,
  /\bOfficial website 2\.0 is online\b/i,
  /\b(?:account entrance|personal center)\b/i,
  /\b(?:Spindle|main axis of the tube|cross axis of the tube)\b/i,
  /\b(?:local|cloud|remote) warehouse\b/i,
  /\bnew mimicry\b/i,
  /\bcontinuous filleting\b/i,
  /\bcomplex enterprise plans can be inquired\b/i,
  /\bleaving it empty but not empty\b/i,
  /\bHave demonstrable engineering practical experience\b/i,
  /\bHeat temperature\b/i,
  /\bfirst wisp of white gas\b/i,
  /\bthe sweetness will subside\b/i,
  /\bwhen going online\b/i,
  /\baccording to the actual\b/i,
  /\bresults can be reviewed\b/i,
  /\bstatistical range\b/i,
  /\b(?:Source description|Verification information)\b/i,
  /\bthe group title will be sucked\b/i,
  /\bAutomatic renewal if not activated\b/i,
  /\bBrowser press record\b/i,
  /\bPrioritize mobile phones individually\b/i,
  /\bpage entrances\b/i,
  /\bWherever you bend, that's where the speed is\b/i,
  /\bceiling them\b/i,
  /\bcentered in the center\b/i,
  /\bone place declares the whole pipe\b/i,
  /\bWelcome to be a guest\b/i,
  /\bbackground music is newly included\b/i,
  /\bContinue writing at this moment\b/i,
  /\bOne for each kiln\b/i,
  /\bPrice to be added\b/i,
  /\bfew entrances\b/i,
  /\bYou can click, click\b/i,
  /\bwhole pipe\b/i,
  /\bfriction.*shakes\b/i,
  /\bretract single columns\b/i,
  /\bestablish an entrance for a paragraph\b/i,
  /\bNew products · Homework · Mine\b/i,
  /\bTransparent water-glow\b/i,
  /\bBe the first to purchase more\b/i,
  /\bCotton and linen four-piece set\b/i,
  /\bUndyed cotton, linen bone\b/i,
  /\bStone pottery tea cup\b/i,
  /\bhandwritten card by the author\b/i,
  /\baccessible entrance needs to be continuously visible\b/i,
  /\bBrand logo, convention, click back to home page\b/i,
  /\bCrisp and neat, tool-type product\b/i,
  /\bcontrol element changes\b/i,
  /\bMasked and placeholder content appears quietly\b/i,
  /\bUse native disabled on the right\b/i,
  /\bAlex Chen Collect\b/i,
  /\bDisable before request return\b/i,
  /\bthe appearance value is verified by the system\b/i,
  /\bTo be started\b/i,
  /\bpeople (?:participated|will participate)\b/i,
  /\brequirements sorting\b/i,
  /\bzero-based experience\b/i,
  /\bAudit comments\b/i,
  /\bInterface joint debugging\b/i,
  /\bRelease the mouse and upload\b/i,
  /\bMake an appointment with a customer\b/i,
  /\bProject dynamics\b/i,
  /\bneither crowded nor separated\b/i,
  /\bPayment reconstruction\b/i,
  /\bOperation log\b/i,
  /\breleased "official website revision v2"\b/i,
  /\bGood things store\b/i,
  /\bstanding in a row\b/i,
  /\bVibe illustrated book\b/i,
  /\bMy cloud disk\b/i,
  /\b2026 official website revision\b/i,
  /\bVisual Draft\b/i,
  /\bUpdated at 18:02 yesterday\b/i,
  /\bShadow deepens and floats\b/i,
  /\bAI Illustrated Book\b/i,
  /\bZero Basics Getting Started\b/i,
  /\bZero-Based Components\b/i,
  /\bNew version of official website\b/i,
  /\bProject establishment\b/i,
  /\bProject file\b/i,
  /\bHome page revision plan\.fig\b/i,
  /\bEfficiency box\b/i,
  /\bCloud disk file\b/i,
  /\bEfficiency Tools Official Website\b/i,
  /\bPet Community Mini Program\b/i,
  /\bOfficial website landing page development\b/i,
  /\bLook at the case\b/i,
  /\bclick to return to the homepage\b/i,
  /\bMost official websites with less content\b/i,
  /\bcontinuously provide navigation entrances\b/i,
  /\bLuxury white space\b/i,
  /\bfrosted glass material\b/i,
  /\bsuspension relationship\b/i,
  /\bSans serif large font\b/i,
  /\bA lot of white space\b/i,
  /\bRight angle \/ slightly rounded angle\b/i,
  /\bZero shadow zero gradient\b/i,
  /\bFine font\b/i,
  /\bclear reading position\b/i,
  /\bcontrol rhythm and relationships\b/i,
  /\bSave a version\b/i,
  /\bSync a copy to the Internet\b/i,
  /\bDownload and connect to the new version\b/i,
  /\bgit clone project address\b/i,
  /\bClone is the first time to obtain a project\b/i,
  /\.gitignore Write \.env\b/i,
  /\bWill record\b/i,
  /\bBuild product\b/i,
  /\bcopy the entire copy\b/i,
  /\bcontrolled push\b/i,
  /\bDuring acceptance\b/i,
  /\bAccuracy 98%\b/i,
  /\bAlready used by 200,000 teams\b/i,
  /\b12 lecturers · 8 places left\b/i,
];

function inspect(value: unknown, path: string): void {
  if (typeof value === "string") {
    if (CJK.test(value)) failures.push(`${path}: ${JSON.stringify(value.slice(0, 140))}`);
    for (const pattern of MACHINE_ENGLISH) {
      if (pattern.test(value)) {
        failures.push(`${path}: machine-translated English ${JSON.stringify(value.slice(0, 180))}`);
        break;
      }
    }
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => inspect(item, `${path}[${index}]`));
    return;
  }
  if (!value || typeof value !== "object") return;
  Object.entries(value).forEach(([key, item]) => {
    if (["cn", "secondaryLabel", "cat", "references", "aliases"].includes(key)) return;
    inspect(item, `${path}.${key}`);
  });
}

function inspectRenderedMock(html: string, path: string): void {
  if (CJK.test(html)) {
    failures.push(
      `${path}: CJK leaked from a shared mini-mock ${JSON.stringify(html.slice(0, 180))}`,
    );
  }
  if (CHINESE_PUNCTUATION.test(html)) {
    failures.push(
      `${path}: Chinese punctuation leaked from a shared mini-mock ${JSON.stringify(html.slice(0, 180))}`,
    );
  }
  for (const pattern of MACHINE_ENGLISH) {
    if (pattern.test(html)) {
      failures.push(
        `${path}: machine-translated English in a shared mini-mock ${JSON.stringify(html.slice(0, 180))}`,
      );
      break;
    }
  }
}

function renderedHtmlFields(entry: LegacyEntry): Map<string, string> {
  const fields = new Map<string, string>();
  for (const key of ["demo", "demoDetail"]) {
    if (typeof entry[key] === "string") fields.set(key, entry[key]);
  }
  entry.sceneUI?.forEach((html, index) => {
    if (typeof html === "string") fields.set(`sceneUI[${index}]`, html);
  });
  if (typeof entry.anatomy?.demo === "string") {
    fields.set("anatomy.demo", entry.anatomy.demo);
  }
  entry.variants?.forEach((variant, index) => {
    if (typeof variant.demo === "string") {
      fields.set(`variants[${index}].demo`, variant.demo);
    }
  });
  return fields;
}

function escapedCodeTagNames(html: string): Set<string> {
  return new Set(
    [...html.matchAll(/&lt;\/?([a-z][\w-]*)\b[\s\S]*?&gt;/giu)].flatMap((match) =>
      match[1] ? [match[1].toLowerCase()] : [],
    ),
  );
}

function rawTagStartCount(html: string, tagName: string): number {
  return [...html.matchAll(new RegExp(`<\\/?${tagName}(?=[\\s>])`, "giu"))].length;
}

function inspectEscapedCodeStructure(
  chineseEntry: LegacyEntry,
  englishEntry: LegacyEntry,
  entryId: string,
): void {
  const chineseFields = renderedHtmlFields(chineseEntry);
  const englishFields = renderedHtmlFields(englishEntry);

  for (const [path, chineseHtml] of chineseFields) {
    const englishHtml = englishFields.get(path);
    if (!englishHtml) continue;

    const rawAngleText = englishHtml.match(/<(span|b|code)\b[^>]*><\/?[^>]*?<\/\1>/giu);
    if (rawAngleText) {
      failures.push(
        `${entryId}.${path}: raw angle-bracket text inside an inline element must use HTML entities ` +
          JSON.stringify(rawAngleText.slice(0, 3)),
      );
    }

    for (const tagName of escapedCodeTagNames(chineseHtml)) {
      const chineseRawCount = rawTagStartCount(chineseHtml, tagName);
      const englishRawCount = rawTagStartCount(englishHtml, tagName);
      if (englishRawCount > chineseRawCount) {
        failures.push(
          `${entryId}.${path}: code-like <${tagName}> text is parsed as HTML ` +
            `(Chinese raw tags: ${chineseRawCount}, English raw tags: ${englishRawCount})`,
        );
      }
    }
  }
}

function visibleEnglish(entry: LegacyEntry): Record<string, unknown> {
  const localized = getEntry(entry.id, "en") as unknown as LegacyEntry;
  return {
    name: localized.name,
    quote: localized.quote,
    tagline: localized.tagline,
    desc: localized.desc,
    demo: localized.demo,
    demoDetail: localized.demoDetail,
    scenes: localized.scenes,
    sceneUI: localized.sceneUI,
    use: localized.use,
    dont: localized.dont,
    principles: localized.principles,
    history: localized.history,
    learning: localized.learning,
    modules: localized.modules,
    distinctions: localized.distinctions,
    prompt: localized.prompt,
    lessonPractice: localized.lessonPractice,
    lessonAgentPrompt: localized.lessonAgentPrompt,
    flowLesson: localized.flowLesson,
    anatomy: localized.anatomy && {
      demo: localized.anatomy.demo,
      parts: (localized.anatomy.parts ?? []).map((part) => ({
        label: part.label,
        desc: part.desc,
      })),
    },
    variants: localized.variants?.map((variant) => ({
      label: variant.label,
      demo: variant.demo,
      when: variant.when,
    })),
  };
}

for (const sourceEntry of catalogEntries) {
  const entry = sourceEntry as unknown as LegacyEntry;
  const localized = getEntry(entry.id, "en") as unknown as LegacyEntry;
  assert.ok(entry.en, `Missing English content for ${entry.id}`);
  for (const field of ["quote", "tagline", "desc", "demo"]) {
    assert.ok(localized[field], `Missing English ${field} for ${entry.id}`);
  }
  for (const field of [
    "use",
    "dont",
    "principles",
    "history",
    "variants",
    "distinctions",
    "modules",
  ]) {
    if (!entry[field]) continue;
    assert.equal(
      (localized[field] as { length?: number } | undefined)?.length,
      (entry[field] as { length?: number }).length,
      `${entry.id}.${field} must stay aligned with Chinese`,
    );
  }
  if (localized.scenes || localized.sceneUI) {
    assert.equal(
      localized.sceneUI?.length,
      localized.scenes?.length,
      `${entry.id}.sceneUI must align with its English scenes`,
    );
  }
  if (entry.anatomy) {
    assert.equal(
      localized.anatomy?.parts?.length,
      entry.anatomy.parts?.length,
      `${entry.id}.anatomy.parts must stay aligned with Chinese`,
    );
  }
  inspect(visibleEnglish(entry), entry.id);
  inspectEscapedCodeStructure(entry, localized, entry.id);

  for (const field of ["use", "dont"]) {
    const items = localized[field] as readonly MockItem[] | undefined;
    items?.forEach((item, index) => {
      if (!item?.m) return;
      assert.ok(
        (MOCK_SCENES as Readonly<Record<string, string>>)[item.m],
        `${entry.id}.${field}[${index}] references unknown mini-mock: ${item.m}`,
      );
      usageMockRenderCount += 1;
      inspectRenderedMock(
        renderMock(item.m, item.bad, item.t, "en"),
        `${entry.id}.${field}[${index}].mock(${item.m})`,
      );
    });
  }
}

for (const key of Object.keys(MOCK_SCENES)) {
  inspectRenderedMock(renderMock(key, false, "", "en"), `MOCK_SCENES.${key}`);
}

assert.equal(
  Object.keys(JOURNEYS_EN).length,
  JOURNEYS.length,
  "Every learning journey must have authored English",
);
for (const journey of JOURNEYS) {
  const copy = (JOURNEYS_EN as Record<string, (typeof JOURNEYS_EN)[keyof typeof JOURNEYS_EN]>)[
    journey.id
  ];
  assert.ok(copy, `Missing English journey: ${journey.id}`);
  assert.equal(
    copy.intentExamples?.length,
    journey.intentExamples.length,
    `${journey.id}.intentExamples must stay aligned`,
  );
  assert.equal(
    copy.stages?.length,
    journey.stages.length,
    `${journey.id}.stages must stay aligned`,
  );
  inspect(copy, `journey.${journey.id}`);
}

if (failures.length) {
  throw new Error(
    `English content contains ${failures.length} language-quality issue(s):\n${failures.slice(0, 80).join("\n")}`,
  );
}

console.log(
  `English content valid: ${catalogEntries.length} authored entries and ${JOURNEYS.length} journeys, ${usageMockRenderCount} usage/don't mini-mock renders and ${Object.keys(MOCK_SCENES).length} shared scenes checked, aligned structures, no Chinese leaks or known machine-English patterns in rendered fields.`,
);
