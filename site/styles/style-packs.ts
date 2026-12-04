/**
 * Macro / domain CSS packs.
 * Core + frontend are static in layout; other packs load on demand.
 */
import {
  packsForEntries,
  packsForEntry,
  packsForMacro,
  packsForSpecialPage,
} from "./style-pack-map.ts";
import type { MacroId } from "../../src/content/model/types.ts";

export { packsForEntries, packsForEntry, packsForMacro, packsForSpecialPage };

type StylePackId = MacroId | "skill" | "anti-ai-flavor";
const PACK_LOADERS: Readonly<Record<StylePackId, () => Promise<unknown>>> = {
  frontend: () => import("./packs/frontend.ts"),
  backend: () => import("./packs/backend.ts"),
  product: () => import("./packs/technology.ts"),
  testing: () => import("./packs/technology.ts"),
  technology: () => import("./packs/technology.ts"),
  ai: () => import("./packs/ai.ts"),
  git: () => import("./packs/git.ts"),
  design: () => import("./packs/design.ts"),
  skill: () => import("./packs/skill.ts"),
  "anti-ai-flavor": () => import("./packs/anti-ai-flavor.ts"),
};

const packPromises = new Map<string, Promise<void>>();
/** Packs that have finished loading (sync-checkable). */
const loadedPacks = new Set<string>();

export function markStylePackLoaded(packId: string | null | undefined): void {
  if (!packId) return;
  loadedPacks.add(packId);
  if (!packPromises.has(packId)) packPromises.set(packId, Promise.resolve());
}

export function isStylePackLoaded(packId: string): boolean {
  return loadedPacks.has(packId);
}

/** True when every requested pack is already available (no network/parse wait). */
export function areStylePacksReady(packIds: readonly string[] | null | undefined): boolean {
  const unique = [...new Set((packIds || []).filter(Boolean))];
  if (!unique.length) return true;
  return unique.every((id) => loadedPacks.has(id) || !PACK_LOADERS[id as StylePackId]);
}

function loadOnePack(packId: string): Promise<void> {
  if (loadedPacks.has(packId)) return Promise.resolve();
  if (packPromises.has(packId)) return packPromises.get(packId)!;
  const loader = PACK_LOADERS[packId as StylePackId];
  if (!loader) {
    loadedPacks.add(packId);
    return Promise.resolve();
  }
  const promise = loader()
    .then(() => {
      loadedPacks.add(packId);
    })
    .catch((error) => {
      packPromises.delete(packId);
      throw error;
    });
  packPromises.set(packId, promise);
  return promise;
}

export function ensureStylePacks(packIds: readonly string[] | null | undefined): Promise<void> {
  const unique = [...new Set((packIds || []).filter(Boolean))];
  if (!unique.length) return Promise.resolve();
  if (areStylePacksReady(unique)) return Promise.resolve();
  return Promise.all(unique.map(loadOnePack)).then(() => undefined);
}

export function prefetchStylePacks(packIds: readonly string[] | null | undefined): void {
  for (const id of new Set((packIds || []).filter(Boolean))) {
    if (!loadedPacks.has(id)) loadOnePack(id).catch(() => {});
  }
}
