import { GENERATED_TERMS } from "../../src/content/generated-registry.ts";
import { buildCatalog } from "./build-catalog.ts";
import { CAT_MACRO, CAT_ORDER, CATEGORY_LABELS_EN, MACRO_GROUPS, PIN_FIRST } from "./config.ts";
import { MOCK_SCENES, renderMock } from "./mocks.ts";
import { createCatalog } from "./registry.ts";

export const catalogEntries = buildCatalog(GENERATED_TERMS);
export const entryNames = Object.freeze(
  Object.fromEntries(catalogEntries.map((entry) => [entry.id, [entry.cn, entry.name] as const])),
);
export const catalog = createCatalog(catalogEntries);
export const getEntry = catalog.getEntry;
export const listEntries = catalog.listEntries;

export {
  CAT_MACRO,
  CAT_ORDER,
  CATEGORY_LABELS_EN,
  MACRO_GROUPS,
  MOCK_SCENES,
  PIN_FIRST,
  renderMock,
};
