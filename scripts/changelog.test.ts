import assert from "node:assert/strict";
import test from "node:test";
import { buildChangelog, termDatesFromPrebuilt } from "./generate-changelog.ts";
import { catalogEntries } from "../site/catalog/index.ts";

test("内容相同时重复生成保留时间戳，收录日期变化时更新", () => {
  const dates = new Map([["quality-gate", "2026-09-06"]]);
  const previous = buildChangelog(dates, "2026-09-09T00:00:00.000Z");
  const now = "2026-09-10T00:00:00.000Z";
  assert.deepEqual(buildChangelog(dates, now, previous), previous);
  const changed = buildChangelog(new Map([["quality-gate", "2026-09-05"]]), now, previous);
  assert.equal(changed.generatedAt, now);
  assert.equal(changed.days.find((day) => day.date === "2026-09-05")?.terms[0]?.id, "quality-gate");
});

test("旧文案发生变化时重新生成，不因保留时间戳而沿用旧内容", () => {
  const dates = new Map([["quality-gate", "2026-09-06"]]);
  const previous = buildChangelog(dates, "2026-09-09T00:00:00.000Z");
  const stale = JSON.parse(JSON.stringify(previous));
  stale.days[0].milestone.title = "过时更新标题";
  const now = "2026-09-10T00:00:00.000Z";
  const current = buildChangelog(dates, now, stale);
  assert.equal(current.generatedAt, now);
  assert.doesNotMatch(JSON.stringify(current), /过时更新标题/);
  assert.deepEqual(current, buildChangelog(dates, now));
});

test("没有编辑记录的新日期只展示真实词条，不自动补写更新", () => {
  // 使用未编写发布说明的测试日期，避免与真实新增的更新记录相撞。
  const data = buildChangelog(
    new Map([
      ["quality-gate", "2099-12-30"],
      ["removed-term", "2099-12-31"],
    ]),
  );
  const day = data.days.find((day) => day.date === "2099-12-30");
  assert.equal(day?.terms[0]?.cn, "质量门禁");
  assert.deepEqual(day?.items, []);
  assert.equal(day?.milestone, undefined);
  assert.equal(
    data.days.some((day) => day.date === "2099-12-31"),
    false,
  );
});

test("无 Git 时保留收录日期，但旧缓存里的提交文案和词条副本不会回流", () => {
  const dates = termDatesFromPrebuilt({
    days: [
      {
        date: "2026-09-06",
        milestone: { title: "fix(build): fallback to prebuilt changelog" },
        items: [
          { text: "内容优化：add quality-gate term", textEn: "feat(terms): add quality-gate term" },
        ],
        terms: [{ id: "quality-gate", cn: "过时名称", tagline: "过时文案" }],
      },
    ],
  });
  const data = buildChangelog(dates);
  const day = data.days.find((day) => day.date === "2026-09-06");
  assert.equal(
    day?.terms[0]?.tagline,
    catalogEntries.find((entry) => entry.id === "quality-gate")?.tagline,
  );
  assert.ok(day?.milestone?.title.includes("词条"));
  assert.doesNotMatch(JSON.stringify(data), /feat\(terms\)|fix\(build\)|过时名称|add quality-gate/);
});

test("收录日期恢复忽略无效记录并保留最早日期", () => {
  const dates = termDatesFromPrebuilt({
    days: [
      null,
      { date: "invalid", terms: [{ id: "quality-gate" }] },
      { date: "2026-09-07", terms: [{ id: "quality-gate" }, null] },
      { date: "2026-09-06", terms: [{ id: "quality-gate" }] },
    ],
  });
  assert.deepEqual([...dates], [["quality-gate", "2026-09-06"]]);
  assert.equal(termDatesFromPrebuilt(null).size, 0);
});
