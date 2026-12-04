import { CatalogSourceEntrySchema } from "./model/schemas.ts";
import type { CatalogSourceEntry } from "./model/types.ts";
import { deepFreeze } from "./model/immutable.ts";

/**
 * Defines one complete term module. Runtime validation happens once when the
 * generated registry is loaded, never during React rendering.
 */
export function defineTerm<const T extends CatalogSourceEntry>(term: T): Readonly<T> {
  const parsed = CatalogSourceEntrySchema.parse(term) as T;
  return deepFreeze(structuredClone(parsed));
}
