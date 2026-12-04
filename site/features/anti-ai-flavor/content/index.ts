import { EN_TRANSLATIONS } from "./en-translations";
import { ZH_ENTRIES } from "./zh-entries";
import type { FlavorEntry } from "../anti-ai-flavor-types";

export { CATEGORY_COPY, PAGE_COPY, RELATED_LABELS } from "./copy";
export { ZH_ENTRIES } from "./zh-entries";

export const EN_ENTRIES: readonly FlavorEntry[] = ZH_ENTRIES.map((entry) => ({
  ...entry,
  ...EN_TRANSLATIONS[entry.id],
  title: entry.name,
  name: entry.title,
}));
