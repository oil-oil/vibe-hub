import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile, mkdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { readCssBundle, readCssBundleSync } from "./read-css-bundle.mjs";

test("readCssBundle and readCssBundleSync inline local @import recursively in order", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "vibehub-css-bundle-"));
  try {
    await mkdir(path.join(root, "parts"), { recursive: true });
    await writeFile(path.join(root, "parts", "tokens.css"), ":root { --a: 1; }\n");
    await writeFile(
      path.join(root, "parts", "base.css"),
      '@import "./tokens.css";\n.box { color: red; }\n',
    );
    await writeFile(
      path.join(root, "entry.css"),
      [
        '/* @import "./ignored.css"; */',
        '@import "https://example.com/remote.css";',
        "@import './parts/base.css';",
        ".code::before { content: '@import \"./missing.css\";'; }",
        ".quote::after { content: \"@import './also-missing.css';\"; }",
        ".tail { display: block; }",
        "",
      ].join("\n"),
    );

    const expected = [
      '/* @import "./ignored.css"; */',
      '@import "https://example.com/remote.css";',
      ":root { --a: 1; }",
      ".box { color: red; }",
      ".code::before { content: '@import \"./missing.css\";'; }",
      ".quote::after { content: \"@import './also-missing.css';\"; }",
      ".tail { display: block; }",
      "",
    ].join("\n");

    assert.equal(readCssBundleSync(path.join(root, "entry.css")), expected);
    assert.equal(await readCssBundle(path.join(root, "entry.css")), expected);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("readCssBundle and readCssBundleSync handle CRLF line endings and top-level comment-followed imports", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "vibehub-css-crlf-"));
  try {
    await writeFile(path.join(root, "a.css"), ".a { color: blue; }\r\n");
    await writeFile(path.join(root, "b.css"), ".b { color: green; }\r\n");
    await writeFile(
      path.join(root, "entry.css"),
      '/* header */\r\n@import "./a.css";\r\n@import "./b.css";\r\n',
    );

    const expected = "/* header */\r\n.a { color: blue; }\r\n.b { color: green; }\r\n";
    assert.equal(readCssBundleSync(path.join(root, "entry.css")), expected);
    assert.equal(await readCssBundle(path.join(root, "entry.css")), expected);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("readCssBundle and readCssBundleSync reject unsupported local @import syntax", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "vibehub-css-unsupported-"));
  try {
    await writeFile(path.join(root, "part.css"), ".x { display: block; }\n");
    const cases = [
      '@import "./part.css" layer(base);\n',
      '@import "./part.css" screen and (min-width: 768px);\n',
      '@import "./part.css" supports(display: grid);\n',
      '@import /* comment */ "./part.css";\n',
    ];

    for (const [index, content] of cases.entries()) {
      const entry = path.join(root, `bad-${index}.css`);
      await writeFile(entry, content);
      assert.throws(() => readCssBundleSync(entry), /Unsupported local CSS @import syntax/);
      await assert.rejects(() => readCssBundle(entry), /Unsupported local CSS @import syntax/);
    }
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("readCssBundle and readCssBundleSync reject circular @import chains", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "vibehub-css-cycle-"));
  try {
    await writeFile(path.join(root, "a.css"), '@import "./b.css";\n');
    await writeFile(path.join(root, "b.css"), '@import "./a.css";\n');

    assert.throws(() => readCssBundleSync(path.join(root, "a.css")), /Circular CSS @import/);
    await assert.rejects(() => readCssBundle(path.join(root, "a.css")), /Circular CSS @import/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
