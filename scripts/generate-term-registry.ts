import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { isTermId } from "./lib/term-id.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentDir = path.join(root, "src/content");
const termsDir = path.join(contentDir, "terms");
const defineTermPath = path.join(contentDir, "define-term.ts");
const orderPath = path.join(contentDir, "term-order.json");
const outputPath = path.join(contentDir, "generated-registry.ts");
const checkOnly = process.argv.includes("--check");
const IMPORT_PATTERN =
  /(?:import|export)\s+(?:type\s+)?(?:[^"'()]*?\s+from\s+)?["']([^"']+)["']|import\s*\(\s*["']([^"']+)["']\s*\)/g;
const ALLOWED_FILES = new Set([
  "WORK-CARD.md",
  "README.md",
  "demo.ts",
  "en.ts",
  "index.ts",
  "references.ts",
  "visual.css",
  "visual.test.tsx",
  "visual.tsx",
  "zh.ts",
]);

function fail(message: string): never {
  throw new Error(`[generate-term-registry] ${message}`);
}

function listSourceFiles(directory: string): string[] {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) return listSourceFiles(target);
    return /\.(?:[cm]?[jt]sx?|css)$/.test(entry.name) ? [target] : [];
  });
}

function resolveLocalImport(file: string, specifier: string): string {
  const target = path.resolve(path.dirname(file), specifier);
  for (const candidate of [
    target,
    `${target}.ts`,
    `${target}.tsx`,
    path.join(target, "index.ts"),
  ]) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  }
  return target;
}

function validateImports(termDir: string): void {
  const sourceFiles = listSourceFiles(termDir);
  const importsByFile = new Map<string, string[]>();
  for (const file of sourceFiles) {
    const source = fs.readFileSync(file, "utf8");
    const localImports: string[] = [];
    const isTestFile = path.basename(file) === "visual.test.tsx";
    if (/\brequire\s*\(/.test(source)) {
      fail(`${path.relative(root, file)} cannot use require()`);
    }
    for (const match of source.matchAll(IMPORT_PATTERN)) {
      const specifier = match[1] ?? match[2];
      if (!specifier) continue;
      if (specifier === "react" || specifier.startsWith("react/")) {
        if (!/^visual(?:\.test)?\.tsx$/.test(path.basename(file))) {
          fail(`${path.relative(root, file)} can import React only from a visual TSX file`);
        }
        continue;
      }
      if (!specifier.startsWith(".")) {
        fail(`${path.relative(root, file)} imports forbidden package: ${specifier}`);
      }
      const resolved = resolveLocalImport(file, specifier);
      const insideTerm = resolved === termDir || resolved.startsWith(`${termDir}${path.sep}`);
      const isDefineTerm = resolved === defineTermPath || resolved === defineTermPath.slice(0, -3);
      if (!insideTerm && !isDefineTerm) {
        fail(`${path.relative(root, file)} imports outside its term boundary: ${specifier}`);
      }
      if (!isTestFile && path.basename(resolved) === "visual.test.tsx") {
        fail(`${path.relative(root, file)} cannot import visual.test.tsx into runtime code`);
      }
      if (insideTerm) localImports.push(resolved);
    }
    importsByFile.set(file, localImports);
  }
  const reachableFiles = new Set<string>();
  const pendingFiles = [path.join(termDir, "index.ts")];
  while (pendingFiles.length) {
    const file = pendingFiles.pop();
    if (!file || reachableFiles.has(file)) continue;
    reachableFiles.add(file);
    pendingFiles.push(...(importsByFile.get(file) ?? []));
  }
  for (const file of sourceFiles) {
    if (path.basename(file) === "visual.test.tsx") continue;
    if (!reachableFiles.has(file)) {
      fail(`${path.relative(root, file)} is not reachable from this term's index.ts`);
    }
  }
}

const parsedTermOrder: unknown = JSON.parse(fs.readFileSync(orderPath, "utf8"));
if (!Array.isArray(parsedTermOrder) || parsedTermOrder.some((id) => typeof id !== "string")) {
  fail("term-order.json must be a string array");
}
const termOrder = parsedTermOrder;
if (new Set(termOrder).size !== termOrder.length) fail("term-order.json contains duplicate ids");
for (const id of termOrder) {
  if (!isTermId(id)) fail(`invalid id in term-order.json: ${id}`);
}

fs.mkdirSync(termsDir, { recursive: true });
const termIds = fs
  .readdirSync(termsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);
const orderIndex = new Map<string, number>(termOrder.map((id, index) => [id, index]));

for (const id of termIds) {
  if (!isTermId(id)) fail(`invalid term directory id: ${id}`);
  if (!orderIndex.has(id)) fail(`term directory is missing from term-order.json: ${id}`);
  const termDir = path.join(termsDir, id);
  for (const entry of fs.readdirSync(termDir, { withFileTypes: true })) {
    const target = path.join(termDir, entry.name);
    if (entry.isDirectory() || !ALLOWED_FILES.has(entry.name)) {
      fail(`unsupported term file: ${path.relative(root, target)}`);
    }
    if (!fs.readFileSync(target, "utf8").trim()) {
      fail(`empty term file: ${path.relative(root, target)}`);
    }
  }
  if (!fs.existsSync(path.join(termDir, "index.ts"))) {
    fail(`term directory is missing index.ts: ${id}`);
  }
  for (const forbidden of ["page.tsx", "route.ts", "layout.tsx"]) {
    if (fs.existsSync(path.join(termDir, forbidden))) {
      fail(`term directory cannot contain ${forbidden}: ${id}`);
    }
  }
  validateImports(termDir);
}

termIds.sort(
  (left, right) => (orderIndex.get(left) ?? Infinity) - (orderIndex.get(right) ?? Infinity),
);
if (termIds.length !== termOrder.length) {
  const present = new Set(termIds);
  fail(`missing term directories: ${termOrder.filter((id) => !present.has(id)).join(", ")}`);
}

for (const id of termIds) {
  const termModule = (await import(pathToFileURL(path.join(termsDir, id, "index.ts")).href)) as {
    default?: { id?: string; references?: readonly { url: string }[] };
  };
  const term = termModule.default;
  if (term?.id !== id) fail(`term directory/id mismatch: ${id} != ${String(term?.id)}`);
  const urls = (term.references || []).map((reference) => reference.url);
  if (new Set(urls).size !== urls.length) fail(`duplicate reference URL in term: ${id}`);
}

const imports = termIds
  .map((id, index) => `import term${index} from "./terms/${id}/index.ts";`)
  .join("\n");
const variables = termIds.map((_, index) => `term${index}`).join(", ");
const source = `/* Auto-generated by scripts/generate-term-registry.ts — do not edit. */
import type { CatalogSourceEntry } from "./model/types.ts";
${imports ? `${imports}\n` : ""}
export const TERM_ORDER = ${JSON.stringify(termOrder)} as const;
export const GENERATED_TERM_IDS = ${JSON.stringify(termIds)} as const;
export const GENERATED_TERMS = [${variables}] as const satisfies readonly CatalogSourceEntry[];
`;

if (checkOnly) {
  if (!fs.existsSync(outputPath) || fs.readFileSync(outputPath, "utf8") !== source) {
    fail("generated-registry.ts is stale; run pnpm run generate:registry");
  }
} else {
  fs.writeFileSync(outputPath, source);
}

console.log(
  `[generate-term-registry] ${termIds.length}/${termOrder.length} term modules${checkOnly ? " verified" : " generated"}.`,
);
