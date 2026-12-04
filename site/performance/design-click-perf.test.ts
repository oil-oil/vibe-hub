import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { renderDemo } from "../features/detail/detail-render-helpers.ts";
import {
  AGENT_OPERATIONS_VISUAL_IDS,
  AI_MODEL_VISUAL_IDS,
  DESIGN_EXPANSION_VISUAL_IDS,
  FOUNDATION_CONCEPT_VISUAL_IDS,
  GIT_EXPANSION_VISUAL_IDS,
  MOTION_EXPANSION_VISUAL_IDS,
  PRODUCT_PLANNING_VISUAL_IDS,
  STACK_FRAMEWORK_VISUAL_IDS,
  TESTING_DELIVERY_VISUAL_IDS,
} from "../visuals/concept-visual-ids.ts";
import type { AppEntry } from "../app-types.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

function readRepoFile(relativePath: string): string {
  return readFileSync(path.join(root, relativePath), "utf8");
}

function extractObjectKeys(source: string, exportName: string): string[] {
  const start = source.indexOf(`export const ${exportName}`);
  assert.ok(start >= 0, `Missing export ${exportName}`);
  const openBrace = source.indexOf("{", start);
  const closeBrace = source.indexOf("\n}", openBrace);
  assert.ok(openBrace > 0 && closeBrace > openBrace, `Could not parse ${exportName}`);
  const block = source.slice(openBrace, closeBrace);
  return [...block.matchAll(/^  (?:"([^"]+)"|([a-zA-Z0-9_-]+)):/gm)].map(
    (match) => match[1] ?? match[2] ?? "",
  );
}

test("client-catalog avoids dynamic Zod schema import on cold detail clicks", () => {
  const source = readRepoFile("site/catalog/client-catalog.ts");
  assert.doesNotMatch(
    source,
    /import\(["'][^"']*schemas\.ts["']\)/,
    "client-catalog.ts must not download Zod schemas.ts at runtime on card click",
  );
  assert.match(
    source,
    /DETAIL_PAYLOAD_FORMAT_VERSION/,
    "client-catalog.ts must still validate the payload format version",
  );
});

test("special-details and concept-visuals lazy-load domain visual bundles instead of static aggregation", () => {
  const conceptVisuals = readRepoFile("site/concept-visuals.tsx");
  for (const forbiddenStatic of [
    "./foundation-concept-visuals",
    "./testing-delivery-visuals",
    "./visuals/agent-operations-visuals",
    "./visuals/ai-model-visuals",
    "./visuals/product-planning-visuals",
    "./visuals/stack-framework-visuals",
  ]) {
    const staticImport = new RegExp(`^import\\s+[^;]*["']${forbiddenStatic}["']`, "m");
    assert.doesNotMatch(
      conceptVisuals,
      staticImport,
      `concept-visuals.tsx must lazy-load ${forbiddenStatic} instead of statically importing it`,
    );
  }

  const interactiveExample = readRepoFile("site/visuals/interactive-example.tsx");
  for (const expansionModule of [
    "./expansion/motion-expansion-visuals",
    "./expansion/git-expansion-visuals",
    "./expansion/design-expansion-visuals",
  ]) {
    const staticImport = new RegExp(`^import\\s+[^;]*["']${expansionModule}["']`, "m");
    assert.doesNotMatch(
      interactiveExample,
      staticImport,
      `interactive-example.tsx must lazy-load ${expansionModule}`,
    );
  }

  const specialDetails = readRepoFile("site/special-details.tsx");
  assert.doesNotMatch(
    specialDetails,
    /^import\s+[^;]*["']\.\/agent-skill-guide["']/m,
    "special-details.tsx must lazy-load agent-skill-guide",
  );
});

test("concept-visual-ids stay synchronized with underlying visual registries", () => {
  const foundationKeys = extractObjectKeys(
    readRepoFile("site/visuals/foundation-concepts/shared.tsx"),
    "VISUALS",
  );
  assert.deepEqual([...FOUNDATION_CONCEPT_VISUAL_IDS].sort(), foundationKeys.sort());

  const testingBaseKeys = extractObjectKeys(
    readRepoFile("site/visuals/testing-delivery/shared.tsx"),
    "VISUALS",
  );
  const testingExpansionSource = readRepoFile(
    "site/visuals/expansion/testing-expansion-visuals.tsx",
  );
  const testingExpansionKeys = [
    ...testingExpansionSource.matchAll(
      /TESTING_EXPANSION_VISUAL_IDS\s*=\s*new Set\(\[([\s\S]*?)\]\)/g,
    ),
  ].flatMap((match) => [...(match[1] ?? "").matchAll(/"([^"]+)"/g)].map((m) => m[1] ?? ""));
  assert.deepEqual(
    [...TESTING_DELIVERY_VISUAL_IDS].sort(),
    [...testingBaseKeys, ...testingExpansionKeys].sort(),
  );

  const agentKeys = extractObjectKeys(
    readRepoFile("site/visuals/agent-operations-visuals.tsx"),
    "AGENT_OPERATIONS_VISUALS",
  );
  assert.deepEqual([...AGENT_OPERATIONS_VISUAL_IDS].sort(), agentKeys.sort());

  const aiModelKeys = extractObjectKeys(
    readRepoFile("site/visuals/ai-model-visuals.tsx"),
    "AI_MODEL_VISUALS",
  );
  assert.deepEqual([...AI_MODEL_VISUAL_IDS].sort(), aiModelKeys.sort());

  const stackKeys = extractObjectKeys(
    readRepoFile("site/visuals/stack-framework-visuals.tsx"),
    "STACK_FRAMEWORK_VISUALS",
  );
  assert.deepEqual([...STACK_FRAMEWORK_VISUAL_IDS].sort(), stackKeys.sort());

  const productBaseKeys = extractObjectKeys(
    readRepoFile("site/visuals/product-planning-visuals.tsx"),
    "PRODUCT_PLANNING_VISUALS",
  );
  const productExpansionKeys = extractObjectKeys(
    readRepoFile("site/visuals/expansion/product-expansion-visuals.tsx"),
    "PRODUCT_EXPANSION_VISUALS",
  );
  assert.deepEqual(
    [...PRODUCT_PLANNING_VISUAL_IDS].sort(),
    [...productBaseKeys, ...productExpansionKeys].sort(),
  );

  const motionSource = readRepoFile("site/visuals/expansion/motion-expansion-visuals.tsx");
  const motionKeys = [
    ...(motionSource.match(/MOTION_EXPANSION_VISUAL_IDS\s*=\s*\[([\s\S]*?)\]/)?.[1] ?? "").matchAll(
      /"([^"]+)"/g,
    ),
  ].map((m) => m[1] ?? "");
  assert.deepEqual([...MOTION_EXPANSION_VISUAL_IDS].sort(), motionKeys.sort());

  const designSource = readRepoFile("site/visuals/expansion/design-expansion-visuals.tsx");
  const designKeys = [
    ...(designSource.match(/DESIGN_EXPANSION_VISUAL_IDS\s*=\s*\[([\s\S]*?)\]/)?.[1] ?? "").matchAll(
      /"([^"]+)"/g,
    ),
  ].map((m) => m[1] ?? "");
  assert.deepEqual([...DESIGN_EXPANSION_VISUAL_IDS].sort(), designKeys.sort());

  const gitSource = readRepoFile("site/visuals/expansion/git-expansion-data.ts");
  const gitKeys = [
    ...(gitSource.match(/GIT_EXPANSION_VISUAL_IDS\s*=\s*\[([\s\S]*?)\]/)?.[1] ?? "").matchAll(
      /"([^"]+)"/g,
    ),
  ].map((m) => m[1] ?? "");
  assert.deepEqual([...GIT_EXPANSION_VISUAL_IDS].sort(), gitKeys.sort());
});

test("renderDemo defers list preview images and does not poison detail cache before hydration", () => {
  const listOnlyEntry = {
    id: "__test-style-preview-perf__",
    name: "Test Style",
    cn: "测试风格",
    cat: "设计风格",
    tagline: "t",
    desc: "d",
    demo: '<div><img src="/assets/style-imagery/editorial-light-study.webp" alt=""></div>',
    en: { tagline: "t", desc: "d" },
  } as unknown as AppEntry;

  const listHtml = renderDemo(listOnlyEntry, false, false);
  assert.match(listHtml, /\bloading="lazy"/);
  assert.match(listHtml, /\bdecoding="async"/);
  assert.match(listHtml, /\bfetchpriority="low"/);

  const unhydratedDetailHtml = renderDemo(listOnlyEntry, true, false);
  assert.doesNotMatch(unhydratedDetailHtml, /\bfetchpriority="low"/);

  const hydratedEntry = {
    ...listOnlyEntry,
    demoDetail:
      '<div class="full-detail"><img src="/assets/style-imagery/editorial-light-study.webp" alt=""></div>',
  } as unknown as AppEntry;
  const hydratedDetailHtml = renderDemo(hydratedEntry, true, false);
  assert.match(hydratedDetailHtml, /class="full-detail"/);
});

test("view-transition root overlay does not intercept pointer clicks", () => {
  const css = readRepoFile("site/styles/global/01-shell-chrome.css");
  assert.match(
    css,
    /::view-transition\s*\{[^}]*pointer-events\s*:\s*none\s*;/,
    "::view-transition must set pointer-events: none so transitions never swallow card clicks",
  );
});
