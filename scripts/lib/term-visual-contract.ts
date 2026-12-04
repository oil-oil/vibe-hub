import type { Anatomy, ConceptModule, UsageItem } from "../../src/content/model/types.ts";

/** 只校验可证明的连接关系；图文语义仍需按 SOP 冷读。 */
type VisualEntry = {
  readonly id: string;
  readonly anatomy?: Anatomy;
  readonly use?: readonly UsageItem[];
  readonly dont?: readonly UsageItem[];
  readonly modules?: readonly ConceptModule[];
  readonly en?: {
    readonly use?: readonly UsageItem[];
    readonly dont?: readonly UsageItem[];
    readonly modules?: readonly ConceptModule[];
  };
};

export function termVisualIssues(
  entry: VisualEntry,
  mocks: Readonly<Record<string, string>>,
): string[] {
  const issues: string[] = [];
  const fail = (message: string) => issues.push(`${entry.id}: ${message}`);
  if (entry.anatomy) {
    const keys = entry.anatomy.parts.map((part) => part.key);
    if (new Set(keys).size !== keys.length) fail("结构说明 key 重复");
    for (const [locale, html] of [
      ["zh", entry.anatomy.demo],
      ["en", entry.anatomy.demo_en ?? entry.anatomy.demo],
    ] as const) {
      const targets: string[] = [];
      for (const tag of html.match(/<[a-z][^>]*>/gi) ?? []) {
        const key = tag.match(/\bdata-ap\s*=\s*["']([^"']+)["']/)?.[1];
        if (!key) continue;
        const classes = tag.match(/\bclass\s*=\s*["']([^"']*)["']/)?.[1]?.split(/\s+/) ?? [];
        if (!classes.includes("ap")) fail(`${locale} 结构目标 ${key} 缺少 ap 类`);
        if (!keys.includes(key)) fail(`${locale} 结构目标 ${key} 没有对应说明`);
        targets.push(key);
      }
      for (const key of keys)
        if (!targets.includes(key)) fail(`${locale} 结构说明 ${key} 没有对应图形`);
      // 同一说明可以标注多个相关对象，例如 SQL 条件与命中的表格值。
    }
  }
  for (const field of ["use", "dont"] as const) {
    const zh = entry[field] ?? [];
    const en = entry.en?.[field];
    for (const [locale, items] of [
      ["zh", zh],
      ["en", en ?? []],
    ] as const) {
      for (const item of items)
        if (!mocks[item.m]) fail(`${locale} ${field} 的配图 ${item.m} 不存在`);
    }
    if (en && (en.length !== zh.length || en.some((item, index) => item.m !== zh[index]?.m)))
      fail(`${field} 的中英文配图顺序不一致`);
  }
  const zhExample = entry.modules?.find((module) => module.type === "concept-visual")?.example;
  const enExample = entry.en?.modules?.find((module) => module.type === "concept-visual")?.example;
  if (zhExample) {
    if (!enExample) fail("分步图解缺少英文版本");
    else if (
      JSON.stringify(zhExample.steps.map((step) => [step.id, step.action?.target])) !==
      JSON.stringify(enExample.steps.map((step) => [step.id, step.action?.target]))
    )
      fail("分步图解中英文步骤与操作去向不一致");
  }
  return issues;
}
