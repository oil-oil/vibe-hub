import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { COMPACT_LIST_PREVIEW_IDS } from "../site/features/catalog/list-preview-profiles.ts";
import { WEB_FOUNDATION_VISUAL_IDS } from "../site/visuals/web-foundation-visual-ids.ts";
import { readCssBundleSync } from "./lib/read-css-bundle.mjs";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors: string[] = [];
type CssRule = {
  selector: string;
  body: string;
  media: string[];
  containers: string[];
};

function collectVisualSources(relativeDirectory: string): string[] {
  const absoluteDirectory = path.join(projectRoot, relativeDirectory);
  return fs.readdirSync(absoluteDirectory, { withFileTypes: true }).flatMap((entry) => {
    const relativePath = path.join(relativeDirectory, entry.name);
    if (entry.isDirectory()) return collectVisualSources(relativePath);
    return entry.isFile() && entry.name.endsWith(".tsx") ? [relativePath] : [];
  });
}

const visualSourceFiles = [
  "site/testing-delivery-visuals.tsx",
  ...collectVisualSources("site/visuals"),
];

for (const file of visualSourceFiles) {
  const source = fs.readFileSync(path.join(projectRoot, file), "utf8");
  const tinyInlineFonts = [...source.matchAll(/fontSize\s*:\s*["'](\d+(?:\.\d+)?)px["']/g)].filter(
    (match) => Number(match[1]) < 14,
  );
  if (tinyInlineFonts.length) {
    errors.push(`${file}: term visuals must not hide labels in inline font sizes below 14px`);
  }
  if (/\bborderLeft\s*:/.test(source)) {
    errors.push(`${file}: term visuals must not use inline left-border emphasis`);
  }
}

const coloredContentBorder =
  /border(?:-(?:top|right|bottom|left|color))?\s*:[^;]*(?:var\(--(?:brand|green|success)\)|color-mix\([^;]*var\(--(?:brand|green|success)\)|#(?:165dff|2563eb|1d4ed8|4f9668|3f7d58|16a34a|22c55e))/i;

const policies = [
  {
    file: "site/styles/concept-visuals.css",
    flatSelectors: [
      ".current-evidence",
      ".agent-evidence",
      ".controller-state",
      ".boundary-note",
      ".plain-explanation-copy",
    ],
    contentHeightSelectors: [".concept-stage", ".current-evidence pre"],
  },
  {
    file: "site/styles/lesson-extras.css",
    flatSelectors: [".lesson-agent-prompt blockquote"],
  },
  {
    file: "site/styles/flow-details.css",
    flatSelectors: [
      ".fj-profile-card",
      ".fj-api-block",
      ".flow-boundary",
      ".flow-agent-prompt blockquote",
    ],
  },
  {
    file: "site/styles/domains/web/site-sections.css",
    flatSelectors: [
      ".detail-entry-hero .prompt-box-dialogue",
      ".detail-entry-hero .prompt-box-dialogue::after",
    ],
  },
  {
    file: "app/globals.css",
    flatSelectors: [
      ".detail-hero",
      ".usage-box",
      ".anat-wrap",
      ".principles-box",
      ".catalog-quote",
    ],
    contentHeightSelectors: [".detail-hero .dh-demo", ".sc-body"],
  },
];

function normalizeSelector(selector: string): string {
  return selector.replace(/\s+/g, " ").trim();
}

function parseRules(css: string): CssRule[] {
  const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const rules: CssRule[] = [];

  function walk(start: number, end: number, media: string[] = [], containers: string[] = []): void {
    let cursor = start;
    while (cursor < end) {
      while (cursor < end && /\s/.test(withoutComments[cursor] ?? "")) cursor += 1;
      if (cursor >= end) break;

      const open = withoutComments.indexOf("{", cursor);
      if (open === -1 || open >= end) break;

      const prelude = withoutComments.slice(cursor, open).trim();
      let depth = 1;
      let close = open + 1;
      while (close < end && depth > 0) {
        if (withoutComments[close] === "{") depth += 1;
        if (withoutComments[close] === "}") depth -= 1;
        close += 1;
      }
      if (depth !== 0) break;

      const blockEnd = close - 1;
      if (/^@media\b/i.test(prelude)) {
        walk(open + 1, blockEnd, [...media, prelude], containers);
      } else if (/^@container\b/i.test(prelude)) {
        walk(open + 1, blockEnd, media, [...containers, prelude]);
      } else if (/^@(supports|layer)\b/i.test(prelude)) {
        walk(open + 1, blockEnd, media, containers);
      } else if (!prelude.startsWith("@")) {
        const body = withoutComments.slice(open + 1, blockEnd);
        for (const selector of prelude.split(",")) {
          const normalized = normalizeSelector(selector ?? "");
          if (normalized) rules.push({ selector: normalized, body, media, containers });
        }
      }
      cursor = close;
    }
  }

  walk(0, withoutComments.length);
  return rules;
}

function rulesBySelector(parsedRules: readonly CssRule[]): Map<string, string[]> {
  const rules = new Map<string, string[]>();
  for (const rule of parsedRules) {
    const entries = rules.get(rule.selector) || [];
    entries.push(rule.body);
    rules.set(rule.selector, entries);
  }
  return rules;
}

function maxWidthPx(rule: CssRule): number | null {
  for (const query of rule.media) {
    const match = query.match(/max-width\s*:\s*(\d+(?:\.\d+)?)px/i);
    if (match) return Number(match[1]);
  }
  return null;
}

function maxContainerWidthPx(rule: CssRule, name: string): number | null {
  for (const query of rule.containers) {
    if (!new RegExp(`^@container\\s+${name}\\b`, "i").test(query)) continue;
    const match = query.match(/max-width\s*:\s*(\d+(?:\.\d+)?)px/i);
    if (match) return Number(match[1]);
  }
  return null;
}

function hasDeclaration(body: string, property: string, expected: RegExp): boolean {
  const pattern = new RegExp(`(?:^|;)\\s*${property.replace("-", "\\-")}\\s*:\\s*([^;]+)`, "i");
  const match = body.match(pattern);
  return match?.[1] ? expected.test(match[1].trim()) : false;
}

for (const policy of policies) {
  const absolutePath = path.join(projectRoot, policy.file);
  const css = readCssBundleSync(absolutePath);
  const parsedRules = parseRules(css);
  const rules = rulesBySelector(parsedRules);

  for (const selector of policy.flatSelectors || []) {
    const bodies = rules.get(selector);
    if (!bodies?.length) {
      errors.push(`${policy.file}: missing protected selector ${selector}`);
      continue;
    }
    if (bodies.some((body) => coloredContentBorder.test(body))) {
      errors.push(`${policy.file}: ${selector} must not use a blue or green content edge`);
    }
  }

  for (const selector of policy.contentHeightSelectors || []) {
    const bodies = rules.get(selector);
    if (!bodies?.length) {
      errors.push(`${policy.file}: missing content-height selector ${selector}`);
      continue;
    }
    const hasNonZeroMinHeight = bodies.some((body) =>
      [...body.matchAll(/min-height\s*:\s*([^;]+)/gi)].some(
        (match) => !/^0(?:px|rem|em|%)?$/.test(match[1]?.trim() ?? ""),
      ),
    );
    if (hasNonZeroMinHeight) {
      errors.push(`${policy.file}: ${selector} must stay content-driven`);
    }
  }
}

const flowFile = "site/styles/flow-details.css";
const flowCss = readCssBundleSync(path.join(projectRoot, flowFile));
const flowRules = parseRules(flowCss);

const desktopScene = flowRules.find(
  (rule) =>
    rule.selector === ".fj-scene" &&
    rule.media.length === 0 &&
    hasDeclaration(rule.body, "grid-template-columns", /minmax\(0,\s*1\.2fr\)/i),
);
if (!desktopScene) {
  errors.push(`${flowFile}: save-flow journey must use a multi-zone desktop scene`);
}

const stackedFlowRules = flowRules.filter((rule) => {
  const width = maxWidthPx(rule);
  return width !== null && width <= 960;
});
const stackedScene = stackedFlowRules.find(
  (rule) =>
    rule.selector === ".fj-scene" &&
    hasDeclaration(rule.body, "grid-template-columns", /^minmax\(0,\s*1fr\)$/i),
);
if (!stackedScene) {
  errors.push(`${flowFile}: save-flow journey must stack to one column by 960px`);
}

const hasBrowserChrome = flowRules.some((rule) => rule.selector === ".fj-browser-frame");
const hasDatabaseTable = flowRules.some((rule) => rule.selector === ".fj-db-table");
const hasPathLink = flowRules.some((rule) => rule.selector === ".fj-path");
if (!hasBrowserChrome || !hasDatabaseTable || !hasPathLink) {
  errors.push(`${flowFile}: save-flow journey must keep browser, path links, and database visuals`);
}

const conceptFile = "site/styles/concept-visuals.css";
const conceptCss = readCssBundleSync(path.join(projectRoot, conceptFile));
const conceptRules = parseRules(conceptCss);
const tabletConceptRules = conceptRules.filter((rule) => {
  const width = maxWidthPx(rule);
  return width !== null && width >= 798;
});

for (const selector of [
  ".request-pair > div",
  ".mail-evidence",
  ".json-evidence",
  ".validator-evidence",
]) {
  const zeroHeightOverride = tabletConceptRules.some(
    (rule) =>
      rule.selector === selector && hasDeclaration(rule.body, "min-height", /^0(?:px|rem|em|%)?$/i),
  );
  if (!zeroHeightOverride) {
    errors.push(`${conceptFile}: ${selector} must reset min-height in the tablet layout`);
  }
}

const streamEvents = conceptRules.find((rule) => rule.selector === ".stream-events");
if (!streamEvents || !hasDeclaration(streamEvents.body, "flex-wrap", /^wrap$/i)) {
  errors.push(`${conceptFile}: streaming event labels must wrap on narrow screens`);
}

const streamEventLabel = conceptRules.find((rule) => rule.selector === ".stream-events span");
if (
  !streamEventLabel ||
  !hasDeclaration(streamEventLabel.body, "overflow-wrap", /^anywhere$/i) ||
  !hasDeclaration(streamEventLabel.body, "white-space", /^normal$/i)
) {
  errors.push(`${conceptFile}: streaming event labels must prefer readable text wrapping`);
}

const calendarFlow = conceptRules.find(
  (rule) => rule.selector === ".ai-calendar-flow" && rule.media.length === 0,
);
if (
  !calendarFlow ||
  !hasDeclaration(
    calendarFlow.body,
    "grid-template-columns",
    /^repeat\(6,\s*minmax\(0,\s*1fr\)\)$/i,
  )
) {
  errors.push(`${conceptFile}: the six-step AI basics flow needs six desktop columns`);
}

const globalFile = "app/globals.css";
const globalCss = readCssBundleSync(path.join(projectRoot, globalFile));
const globalRules = parseRules(globalCss);

const globalSkillNav = globalRules.find((rule) => rule.selector === ".nav-skill-link");
if (
  !globalSkillNav ||
  !hasDeclaration(globalSkillNav.body, "display", /^inline-flex$/i) ||
  !hasDeclaration(globalSkillNav.body, "font-size", /^14px$/i)
) {
  errors.push(`${globalFile}: the persistent Skill nav link must ship with its stable 14px layout`);
}

const skillPageFile = "site/styles/skill-page.css";
const skillPageCss = readCssBundleSync(path.join(projectRoot, skillPageFile));
if (parseRules(skillPageCss).some((rule) => rule.selector.startsWith(".nav-skill-link"))) {
  errors.push(
    `${skillPageFile}: persistent navigation styles must not live in the lazy Skill page pack`,
  );
}

const mobileGlobalRules = globalRules.filter((rule) => {
  const width = maxWidthPx(rule);
  return width !== null && width <= 720;
});

const narrowDetailNavigation = globalRules.some(
  (rule) =>
    rule.selector === ".detail-entry-navigation .float-nav" &&
    maxWidthPx(rule) === 1140 &&
    hasDeclaration(rule.body, "position", /^static$/i) &&
    hasDeclaration(rule.body, "transform", /^none$/i) &&
    hasDeclaration(rule.body, "display", /^flex$/i) &&
    hasDeclaration(rule.body, "min-width", /^0(?:px)?$/i) &&
    hasDeclaration(rule.body, "min-height", /^44px$/i) &&
    hasDeclaration(rule.body, "height", /^auto$/i) &&
    hasDeclaration(rule.body, "white-space", /^normal$/i),
);
if (!narrowDetailNavigation) {
  errors.push(
    `${globalFile}: narrow detail navigation must remain visible in normal flow, wrap text and provide 44px touch targets`,
  );
}

const scrollableDetailDemo = mobileGlobalRules.find(
  (rule) =>
    rule.selector === ".responsive-detail-demo .dh-demo-viewport" &&
    hasDeclaration(rule.body, "overflow-x", /^auto$/i),
);
if (!scrollableDetailDemo) {
  errors.push(
    `${globalFile}: wide mobile diagrams must scroll horizontally instead of shrinking their text`,
  );
}

const unscaledDetailDemo = mobileGlobalRules.find(
  (rule) =>
    rule.selector === ".responsive-detail-demo .dh-demo-inner" &&
    hasDeclaration(rule.body, "transform", /^none$/i),
);
if (!unscaledDetailDemo) {
  errors.push(`${globalFile}: mobile detail diagrams must not use transform scaling`);
}

const prerequisiteBodies = globalRules
  .filter((rule) => rule.selector === ".prerequisite-row")
  .map((rule) => rule.body);
if (prerequisiteBodies.some((body) => /border-top\s*:|padding-top\s*:/i.test(body))) {
  errors.push(`${globalFile}: prerequisite links must not add another divider line`);
}

const separatedUsageItems = globalRules
  .filter((rule) => rule.selector === ".usage-box li + li")
  .some((rule) => /border-(?:top|bottom)\s*:/i.test(rule.body));
if (separatedUsageItems) {
  errors.push(`${globalFile}: usage lists must use spacing instead of internal divider lines`);
}

for (const selector of [".usage-box .mk", ".usage-box .mk-win"]) {
  const flattened = globalRules.find(
    (rule) => rule.selector === selector && hasDeclaration(rule.body, "border", /^0$/i),
  );
  if (!flattened) {
    errors.push(`${globalFile}: ${selector} must not create a nested structural frame`);
  }
}

const responsiveDemoFile = "site/features/catalog/catalog-ui.tsx";
const responsiveDemoSource = fs.readFileSync(path.join(projectRoot, responsiveDemoFile), "utf8");
if (
  !responsiveDemoSource.includes('role={scrollable ? "region" : undefined}') ||
  !responsiveDemoSource.includes("tabIndex={scrollable ? 0 : undefined}")
) {
  errors.push(
    `${responsiveDemoFile}: horizontally scrollable teaching diagrams must be keyboard accessible`,
  );
}

const missingCompactWebFoundationIds = WEB_FOUNDATION_VISUAL_IDS.filter(
  (id) => !COMPACT_LIST_PREVIEW_IDS.has(id),
);
if (missingCompactWebFoundationIds.length) {
  errors.push(
    `${responsiveDemoFile}: web-foundation list diagrams missing the readable compact preview contract: ${missingCompactWebFoundationIds.join(", ")}`,
  );
}

const webFoundationFile = "site/styles/domains/web/site-foundations.css";
const webFoundationCss = readCssBundleSync(path.join(projectRoot, webFoundationFile));
const webFoundationRules = parseRules(webFoundationCss);
const webFoundationCard = webFoundationRules.find(
  (rule) => rule.selector === ".wf-card" && rule.media.length === 0 && rule.containers.length === 0,
);
if (
  !webFoundationCard ||
  !hasDeclaration(webFoundationCard.body, "width", /^100%$/i) ||
  !hasDeclaration(webFoundationCard.body, "height", /^100%$/i) ||
  !hasDeclaration(webFoundationCard.body, "min-height", /^0$/i) ||
  !hasDeclaration(webFoundationCard.body, "flex-wrap", /^wrap$/i)
) {
  errors.push(
    `${webFoundationFile}: web-foundation list diagrams must fill the compact preview without a fixed empty canvas`,
  );
}

const tinyWebFoundationLabels = webFoundationRules.filter(
  (rule) =>
    rule.selector.includes(".wf-card") &&
    [...rule.body.matchAll(/font-size\s*:\s*(\d+(?:\.\d+)?)px/gi)].some(
      (match) => Number(match[1]) < 10,
    ),
);
if (tinyWebFoundationLabels.length) {
  errors.push(
    `${webFoundationFile}: compact web-foundation labels must stay at least 10px (${tinyWebFoundationLabels
      .map((rule) => rule.selector)
      .join(", ")})`,
  );
}

const webFoundationStage = webFoundationRules.find(
  (rule) =>
    rule.selector === ".wf-stage" && rule.media.length === 0 && rule.containers.length === 0,
);
const canonicalStacksByStageWidth = webFoundationRules.some(
  (rule) =>
    rule.selector === ".wf-canonical-evidence" &&
    maxContainerWidthPx(rule, "wf-stage") === 900 &&
    hasDeclaration(rule.body, "grid-template-columns", /^minmax\(0,\s*1fr\)$/i),
);
const faviconStacksByStageWidth = webFoundationRules.some(
  (rule) =>
    rule.selector === ".wf-favicon-evidence" &&
    maxContainerWidthPx(rule, "wf-stage") === 720 &&
    hasDeclaration(rule.body, "grid-template-columns", /^minmax\(0,\s*1fr\)$/i),
);
if (
  !webFoundationStage ||
  !hasDeclaration(webFoundationStage.body, "container", /^wf-stage\s*\/\s*inline-size$/i) ||
  !canonicalStacksByStageWidth ||
  !faviconStacksByStageWidth
) {
  errors.push(
    `${webFoundationFile}: detail diagrams must respond to their actual stage width instead of viewport width alone`,
  );
}

const specialFile = "site/special-details.tsx";
const specialSource = fs.readFileSync(path.join(projectRoot, specialFile), "utf8");
const explanationPosition = specialSource.lastIndexOf("<PlainExplanation");
const boundaryPosition = specialSource.lastIndexOf("<BoundaryNote");
if (
  explanationPosition === -1 ||
  boundaryPosition === -1 ||
  explanationPosition > boundaryPosition
) {
  errors.push(`${specialFile}: explanation must render before the easy-to-confuse boundary note`);
}

if (errors.length) {
  console.error(`Detail style validation failed with ${errors.length} error(s):`);
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log("Detail style validation passed.");
