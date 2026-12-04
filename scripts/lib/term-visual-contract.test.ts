import assert from "node:assert/strict";
import test from "node:test";
import { InteractiveExampleSchema } from "../../src/content/model/schemas.ts";
import datePicker from "../../src/content/terms/date-picker/index.ts";
import { termVisualIssues } from "./term-visual-contract.ts";
import { MOCK_SCENES } from "../../site/catalog/index.ts";

test("中英文结构说明必须能找到真实高亮目标", () => {
  assert.deepEqual(termVisualIssues(datePicker, MOCK_SCENES), []);
  const broken = {
    ...datePicker,
    anatomy: { ...datePicker.anatomy, demo_en: '<span class="ap" data-ap="grid">grid</span>' },
  };
  assert.ok(
    termVisualIssues(broken, MOCK_SCENES).some((issue) => issue.includes("en 结构说明 box")),
  );
});

test("有 key 但缺少 ap 类也不能触发结构高亮", () => {
  const broken = {
    ...datePicker,
    anatomy: {
      ...datePicker.anatomy,
      demo: datePicker.anatomy.demo.replace('class="ap"', 'class="other"'),
    },
  };
  assert.ok(termVisualIssues(broken, MOCK_SCENES).some((issue) => issue.includes("缺少 ap 类")));
});

test("缺失配图和英文配错顺序会被拦截", () => {
  const broken = {
    ...datePicker,
    en: { ...datePicker.en, use: [{ t: "Example", m: "unknown-mock" }] },
  };
  const issues = termVisualIssues(broken, MOCK_SCENES);
  assert.ok(issues.some((issue) => issue.includes("不存在")));
  assert.ok(issues.some((issue) => issue.includes("顺序不一致")));
});

test("分步操作不允许跳到缺失、重复或当前步骤", () => {
  const first = {
    id: "before",
    label: "操作前",
    demo: "<p>尚未保存</p>",
    caption: "等待操作",
    action: { label: "保存", target: "after" },
  };
  const last = { id: "after", label: "操作后", demo: "<p>已保存</p>", caption: "记录已出现" };
  assert.ok(InteractiveExampleSchema.safeParse({ label: "写入", steps: [first, last] }).success);
  for (const target of ["missing", "before"])
    assert.equal(
      InteractiveExampleSchema.safeParse({
        label: "写入",
        steps: [{ ...first, action: { ...first.action, target } }, last],
      }).success,
      false,
    );
  assert.equal(
    InteractiveExampleSchema.safeParse({ label: "写入", steps: [first, first] }).success,
    false,
  );
});
