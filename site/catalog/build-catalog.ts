import { CatalogSourceEntriesSchema } from "../../src/content/model/schemas.ts";
import type { CatalogSourceEntry } from "../../src/content/model/types.ts";
import { deepFreeze } from "../../src/content/model/immutable.ts";

/**
 * Validates and freezes the complete term modules without mutating their source.
 * Copy, taxonomy, terminology and lesson data already live with each term.
 */
export function buildCatalog(entries: unknown): readonly CatalogSourceEntry[] {
  const parsed = CatalogSourceEntriesSchema.parse(entries);
  const ids = new Set<string>();
  for (const entry of parsed) {
    if (ids.has(entry.id)) throw new Error(`Duplicate catalog id: ${entry.id}`);
    ids.add(entry.id);
  }
  return deepFreeze(structuredClone(parsed));
}
