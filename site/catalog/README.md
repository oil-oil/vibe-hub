# 内容目录与更新记录

## 术语内容

`src/content/terms/<id>/index.ts` 是每个术语的唯一内容入口，包含最终中英文、分类、别名、前置知识、易混淆概念、图解、练习和信源。新增或改写前按 [术语 SOP](TERM-COMMUNICATION-SOP.md) 完成收录判断与工作卡。

```text
src/content/terms/<id>/index.ts
→ scripts/generate-term-registry.ts
→ src/content/generated-registry.ts
→ site/catalog/build-catalog.ts
→ site/catalog/index.ts
→ 路由、列表、详情、搜索和 Agent API
```

- `src/content/term-order.json` 维护稳定顺序。
- `src/content/model/` 维护类型和运行时校验合同。
- `build-catalog.ts` 校验、复制并冻结数据；`index.ts` 提供稳定的 `getEntry()`、`listEntries()` 入口。
- `generated/list-entries.ts` 提供轻量列表；`public/catalog/details/<id>.json` 提供按需加载的详情；聚合详情保留用于滚动发布兼容。
- 运行时不扫描文件系统、不添加平行文案覆盖层；依赖边界见 [单术语目录合同](../../src/content/terms/README.md)。

生成与验收入口统一见 [贡献指南](../../CONTRIBUTING.md)。

## 产品更新

```text
site/catalog/changelog-releases.ts（人工编辑的中英文业务变化）
+ 新词收录日期（Git；缺失时沿用生成物中的日期）
→ pnpm run generate:changelog
→ site/catalog/generated/changelog.json
→ 中文与英文更新页
```

写作范围、正反例和发布规则统一见 [AGENTS.md 第 12 节](../../AGENTS.md#12-面向用户的更新记录业务口径)。生成器不读取提交标题，无 Git 时也只恢复日期，不复用旧更新文案。没有人工说明的新增日期只显示真实收录词条。

## 文档性质

本目录中的 SOP（[术语 SOP](TERM-COMMUNICATION-SOP.md)、[练习 SOP](PRACTICE-QUESTION-SOP.md)）是现行专项规范；未收录的候选想法与旧版记录不作为新任务的默认要求。
