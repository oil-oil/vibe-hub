import assert from "node:assert/strict";
import test from "node:test";
import { readCssBundle } from "../scripts/lib/read-css-bundle.mjs";

test("catalog finder background does not use a bare viewport width", async () => {
  const styles = await readCssBundle(new URL("../app/globals.css", import.meta.url));
  const finderBackground = styles.match(/\.catalog-finder::before\s*\{([\s\S]*?)\}/u)?.[1];

  assert.ok(finderBackground, "Expected the shared catalog finder background rule");
  assert.match(finderBackground, /(?:^|\n)\s*width:\s*100%\s*;/u);
  assert.doesNotMatch(finderBackground, /(?:^|\n)\s*width:\s*100vw\s*;/u);
});
