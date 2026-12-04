# 单术语目录合同

每个已发布术语只有一个稳定目录：`src/content/terms/<id>`。目录名必须等于公开术语 ID 和 URL slug。

只有 `index.ts` 必需。它默认直接导出一个包含最终中文、英文、引用和练习内容的 `defineTerm({ ... })`。内容确实很长时，才在同一目录拆出：

- `zh.ts`
- `en.ts`
- `references.ts`
- `demo.ts`
- `visual.tsx`
- `visual.css`
- `visual.test.tsx`

禁止空模板、未被术语导入的孤立文件和同一术语内重复的引用 URL。

## 依赖边界

术语可以导入 `define-term.ts` 和自己目录内的文件。只有经过批准的 `visual.tsx` 或 `visual.test.tsx` 可以导入 React。

禁止导入：

- 其他术语；
- Next 路由；
- SiteShell；
- Catalog Hook 或 Store；
- 全局状态；
- 旧领域数据；
- 术语目录外的其他包或实现。

所有术语继续共用 `app/[locale]/[id]/page.tsx`，不能新增自己的 `page.tsx`、`route.ts` 或 `layout.tsx`。

## 命令

```bash
pnpm run term:new my-term
pnpm run validate:term my-term
pnpm run generate:client
```

`term-order.json` 是唯一顺序清单。新增词条的位置由维护者审核；不要重排已有 ID。

完整内容门槛和人工验收见根目录 `CONTRIBUTING.md` 与 `site/catalog/TERM-COMMUNICATION-SOP.md`。
