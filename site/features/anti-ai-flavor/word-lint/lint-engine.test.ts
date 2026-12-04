import assert from "node:assert/strict";
import test from "node:test";
import { buildWordLintPrompt, LEXICON_CATEGORIES, LINT_SAMPLES } from "./lexicon-data.ts";
import { buildHighlightSegments, lintCopy } from "./lint-engine.ts";
import { LINT_RULES } from "./lint-rules.ts";

test("hard-ban Chinese rules catch stock fillers, tics, metaphors, and speed hype", () => {
  const sample = [
    "这个做法非常直接，解决了一个很具体的痛点。",
    "原因很现实，仔细拆开来看，常被问到的配置其实很简单。",
    "下面用大白话掰开揉碎讲：用顺手之后实打实很实在，而且实在太方便了。",
    "摸透模型的底层脾气，把规则焊死在开头，清掉过程垃圾，避免撞上另一堵墙，把产能拉产能上去。",
    "这套方案可以秒出初稿，一家通吃所有场景。",
  ].join("\n");

  const result = lintCopy(sample);
  const hitRuleIds = new Set(result.matches.map((m) => m.ruleId));

  for (const expectedId of [
    "zh-ban-very-direct",
    "zh-ban-specific-pain",
    "zh-ban-realistic-reason",
    "zh-ban-unpack-closely",
    "zh-ban-often-asked",
    "zh-ban-self-praise",
    "zh-ban-shunshou",
    "zh-ban-shizai",
    "zh-ban-anthropomorphism",
    "zh-ban-derogatory",
    "zh-ban-extreme-mod",
    "zh-ban-stiff-metaphor",
    "zh-ban-hype-speed",
  ]) {
    assert.ok(hitRuleIds.has(expectedId), `Expected hard-ban rule ${expectedId} to trigger`);
  }

  assert.ok(result.counts.ban >= 13);
});

test("negative lookbehind protects 其实在 from false positive on 实在", () => {
  const clean = "其实在配置文件里已经声明了端口，不需要额外设置环境变量。";
  const result = lintCopy(clean);
  assert.equal(result.counts.total, 0);
});

test("English hype clichés and backtick plurals trigger hard ban while normal inline code passes", () => {
  const sample =
    "Delve into this effortless game-changer to seamlessly revolutionize your `Skill`s and `diff`s while keeping `Config` unchanged.";
  const result = lintCopy(sample);

  const hypeHits = result.matches.filter((m) => m.ruleId === "en-ban-hype-cliches");
  const pluralHits = result.matches.filter((m) => m.ruleId === "en-ban-backtick-plural");

  assert.ok(hypeHits.length >= 5, `Expected at least 5 English hype hits, got ${hypeHits.length}`);
  assert.deepEqual(
    pluralHits.map((m) => m.matchedText),
    ["`Skill`s", "`diff`s"],
  );

  const chatEn = lintCopy("Certainly! Great question! You're absolutely right. I hope this helps!");
  const chatHits = chatEn.matches.filter((m) => m.ruleId === "en-warn-chat-residue");
  assert.equal(chatHits.length, 4);
});

test("fenced code blocks, inline code spans, script tags, and URLs are skipped", () => {
  const text = [
    "这是一段干净的说明，提到了 `非常直接` 和 `effortless` 作为规则演示。",
    "参考链接：https://example.com/seamless/game-changer?q=非常直接",
    "",
    "```ts",
    'const ignored = "非常直接 原因很现实 effortless `Skill`s 100% 保证";',
    "```",
    "",
    "~~~md",
    "在当今飞速发展的时代下，未来可期。",
    "~~~",
    "",
    "<script>const x = 'delve into 绝杀';</script>",
  ].join("\n");

  const result = lintCopy(text);
  assert.equal(result.counts.total, 0, `Unexpected findings: ${JSON.stringify(result.matches)}`);
  assert.equal(result.skippedBlockCount, 2);
});

test("contrast template frequency rule only triggers at 2+ occurrences", () => {
  const singleZh = "这次调整不是为了缩短篇幅，而是删掉没有依据的客套话。";
  assert.equal(lintCopy(singleZh).counts.frequency, 0);

  const repeatedZh = [
    "它不是普通的文档工具，而是开发者的效率中心。",
    "我们不去直接写代码，而是先验证数据契约。",
  ].join("\n");
  const zhResult = lintCopy(repeatedZh);
  const zhFreq = zhResult.matches.filter((m) => m.ruleId === "zh-freq-contrast-template");
  assert.equal(zhFreq.length, 2);
  assert.equal(zhFreq[0]?.totalRuleHits, 2);

  const singleEn = "This is not just a formatter, but a static validator for markdown links.";
  assert.equal(lintCopy(singleEn).counts.frequency, 0);

  const repeatedEn = [
    "This is not just a linter, but a writing guide.",
    "It's not a checklist, it's a daily habit.",
  ].join("\n");
  const enResult = lintCopy(repeatedEn);
  const enFreq = enResult.matches.filter((m) => m.ruleId === "en-freq-contrast-template");
  assert.equal(enFreq.length, 2);
});

test("stacked hedges trigger frequency warning while single hedges stay clean", () => {
  assert.equal(lintCopy("这项改动可能影响构建耗时。").counts.total, 0);
  assert.equal(lintCopy("This change might affect build times.").counts.total, 0);

  const zhStacked = lintCopy("这项政策可能在一定程度上或许会影响结果。");
  assert.ok(zhStacked.matches.some((m) => m.ruleId === "zh-freq-stacked-hedges"));

  const enStacked = lintCopy("This setting might possibly improve cold starts.");
  assert.ok(enStacked.matches.some((m) => m.ruleId === "en-freq-stacked-hedges"));
});

test("context warnings cover grandiose framing, buzzwords, translationese, absolutes, and chat residue", () => {
  const text = [
    "在当今快速变化的时代下，这项更新标志着团队迈出了重要一步，未来可期。",
    "该方案全面赋能业务，属于降维打击与保姆级教程。",
    "工具随附无头浏览器来量测页面观感，业内普遍认为可 100% 保证永不出错。",
    "当然可以，希望这对你有帮助！",
  ].join("\n");

  const result = lintCopy(text);
  const ids = new Set(result.matches.map((m) => m.ruleId));

  for (const expected of [
    "zh-warn-grandiose-bg",
    "zh-warn-pr-inflation",
    "zh-warn-corporate-buzz",
    "zh-warn-battle-report",
    "zh-warn-translationese",
    "zh-warn-unsourced",
    "zh-warn-absolute-claims",
    "zh-warn-chat-residue",
  ]) {
    assert.ok(ids.has(expected), `Expected context rule ${expected} to trigger`);
  }
});

test("clean natural Chinese and English prose produces zero findings", () => {
  const cleanText = [
    "2026 年 3 月接口升级后，旧版客户端需要重新登录。",
    "仓库内置了本地脚本，用来检查背景色、字号和移动端换行。",
    "我们在桌面 1440px 和手机 390px 视口实测通过，离线重试逻辑尚未覆盖。",
    "Run pnpm run check before opening a pull request to verify types, lint rules, and bundle size.",
  ].join("\n");

  const result = lintCopy(cleanText);
  assert.equal(
    result.counts.total,
    0,
    `Expected 0 findings, got ${JSON.stringify(result.matches)}`,
  );
});

test("buildHighlightSegments reconstructs original text verbatim with no overlap", () => {
  for (const sample of LINT_SAMPLES) {
    const result = lintCopy(sample.text);
    assert.ok(result.counts.total >= 3, `Sample ${sample.id} should trigger at least 3 matches`);

    const segments = buildHighlightSegments(sample.text, result.matches);
    const reconstructed = segments.map((s) => s.text).join("");
    assert.equal(reconstructed, sample.text);
  }
});

test("bilingual lexicon data and prompts are complete and contain no local absolute paths", () => {
  assert.ok(LEXICON_CATEGORIES.length >= 8);
  assert.ok(LEXICON_CATEGORIES.some((c) => c.lang === "zh"));
  assert.ok(LEXICON_CATEGORIES.some((c) => c.lang === "en"));

  for (const category of LEXICON_CATEGORIES) {
    assert.ok(category.title.zh.trim().length > 0);
    assert.ok(category.title.en.trim().length > 0);
    assert.ok(category.subtitle.zh.trim().length > 0);
    assert.ok(category.subtitle.en.trim().length > 0);
    assert.ok(category.why.zh.trim().length > 0);
    assert.ok(category.why.en.trim().length > 0);
    assert.ok(category.rewriteTip.zh.trim().length > 0);
    assert.ok(category.rewriteTip.en.trim().length > 0);
    assert.ok(category.triggers.length > 0);
    assert.ok(category.examples.zh.bad.trim().length > 0);
    assert.ok(category.examples.zh.good.trim().length > 0);
    assert.ok(category.examples.en.bad.trim().length > 0);
    assert.ok(category.examples.en.good.trim().length > 0);
  }

  const promptZh = buildWordLintPrompt("zh");
  const promptEn = buildWordLintPrompt("en");
  assert.ok(promptZh.trim().length > 0);
  assert.ok(promptEn.trim().length > 0);

  const serialized = JSON.stringify({
    rules: LINT_RULES,
    lexicon: LEXICON_CATEGORIES,
    samples: LINT_SAMPLES,
    promptZh,
    promptEn,
  });

  assert.equal(
    /\/Users\/|\/home\/|[A-Z]:\\/u.test(serialized),
    false,
    "Public word-lint data must not embed local absolute filesystem paths",
  );
});
