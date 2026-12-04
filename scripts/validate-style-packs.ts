import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PACK_STYLESHEETS } from "../site/styles/generated-pack-manifest.ts";
import { buildStylePack, normalizeLineEndings, STYLE_PACK_FILES } from "./lib/style-packs.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const stylesRoot = path.join(root, "site/styles");
const publicDir = path.join(root, "public/styles/packs");

function fail(message: string): never {
  throw new Error(`[validate-style-packs] ${message}`);
}

if (normalizeLineEndings("first\r\nsecond\rthird\nfourth") !== "first\nsecond\nthird\nfourth") {
  fail("line-ending normalization is not platform independent");
}

for (const id of Object.keys(STYLE_PACK_FILES) as Array<keyof typeof STYLE_PACK_FILES>) {
  const files = STYLE_PACK_FILES[id];
  const expectedCss = buildStylePack(stylesRoot, files);
  const generatedCss = fs.readFileSync(path.join(publicDir, `${id}.css`), "utf8");
  if (generatedCss !== `${expectedCss}\n`) {
    fail(`${id}.css does not match normalized source CSS`);
  }
  if (generatedCss.includes("\r")) {
    fail(`${id}.css contains CRLF or carriage-return bytes`);
  }

  const revision = createHash("sha256").update(expectedCss).digest("hex").slice(0, 12);
  const expectedUrl = `/styles/packs/${id}.css?v=${revision}`;
  if (PACK_STYLESHEETS[id] !== expectedUrl) {
    fail(`${id} manifest revision does not match normalized CSS`);
  }
}

if (PACK_STYLESHEETS.product !== PACK_STYLESHEETS.technology) {
  fail("product must reuse the technology stylesheet revision");
}
if (PACK_STYLESHEETS.testing !== PACK_STYLESHEETS.technology) {
  fail("testing must reuse the technology stylesheet revision");
}

console.log(
  `[validate-style-packs] ${Object.keys(STYLE_PACK_FILES).length} packs use stable LF content and revisions.`,
);
