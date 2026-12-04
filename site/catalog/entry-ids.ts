import { ROUTE_ENTRY_IDS } from "./generated/route-ids.ts";

// 路由只校验术语 ID 时，不加载双语目录及全部预览数据。
const entryIds = new Set<string>(ROUTE_ENTRY_IDS);

export function isKnownEntryId(id: string): boolean {
  return entryIds.has(id);
}
