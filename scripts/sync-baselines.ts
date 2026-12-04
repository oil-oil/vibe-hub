import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { CAT_ORDER, catalogEntries } from "../site/catalog/index.ts";
import { computeCatalogBaseline, formatExpectedBlock } from "./lib/catalog-baseline.ts";
import {
  CLIENT_BUNDLE_BUDGET_BYTES,
  INSPECTED_BUNDLE_ROUTES,
  inspectBundleRoutes,
} from "./lib/client-bundle.ts";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const validateCatalogPath = path.join(projectRoot, "scripts", "validate-catalog.ts");
const expectedBlockPattern = /const EXPECTED = \{[\s\S]*?\n\};/;

const source = fs.readFileSync(validateCatalogPath, "utf8");
if (!expectedBlockPattern.test(source)) {
  throw new Error(
    "Could not locate `const EXPECTED = { ... };` block in scripts/validate-catalog.ts",
  );
}

const baseline = computeCatalogBaseline(catalogEntries, CAT_ORDER);
const nextBlock = formatExpectedBlock(baseline);
const updated = source.replace(expectedBlockPattern, () => nextBlock);

if (updated === source) {
  console.log(
    `[baseline:sync] scripts/validate-catalog.ts is already up to date (${baseline.count} entries, ${Object.keys(baseline.categoryCounts).length} categories).`,
  );
} else {
  fs.writeFileSync(validateCatalogPath, updated, "utf8");
  console.log(
    `[baseline:sync] updated scripts/validate-catalog.ts EXPECTED baseline (${baseline.count} entries, idDigest=${baseline.idDigest.slice(0, 12)}..., zhDigest=${baseline.zhDigest.slice(0, 12)}...).`,
  );
}

const distDir = process.env.NEXT_DIST_DIR || ".next";
const manifestPath = path.join(projectRoot, distDir, "app-build-manifest.json");
if (fs.existsSync(manifestPath)) {
  const results = inspectBundleRoutes(
    projectRoot,
    distDir,
    INSPECTED_BUNDLE_ROUTES,
    (content) => gzipSync(Buffer.from(content)).byteLength,
  );
  const largest = results.reduce((current, result) =>
    result.bytes > current.bytes ? result : current,
  );
  console.log(
    `[baseline:sync] current client bundle (${distDir}): largest route ${largest.route} = ${(largest.bytes / 1000).toFixed(1)} kB gzip (budget ${(CLIENT_BUNDLE_BUDGET_BYTES / 1000).toFixed(0)} kB).`,
  );
} else {
  console.log(
    `[baseline:sync] ${distDir}/app-build-manifest.json not found; run \`pnpm run build\` to report current client bundle sizes.`,
  );
}
