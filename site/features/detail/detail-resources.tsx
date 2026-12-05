import type { ComponentProps } from "react";
import type { AppEntry } from "../../app-types";
import {
  ensureClientEntryDetail,
  getClientEntry,
  isClientEntryHydrated,
  prefetchEntryDetail,
} from "../../catalog/client-catalog.ts";
import type { ClientCatalogEntry } from "../../catalog/client-catalog.ts";
import { shouldSkipSpeculativePrefetch } from "../catalog/intent-prefetch.ts";
import { ensurePacks } from "../shell/style-resources.ts";
import { createPreloadedComponent } from "./preloaded-component.ts";

type SpecialDetailsModule = typeof import("../../special-details.tsx");
type SpecialDetailsProps = ComponentProps<SpecialDetailsModule["default"]>;
type FlowDetailsProps = ComponentProps<(typeof import("../../flow-details.tsx"))["default"]>;
type LessonExtrasProps = ComponentProps<(typeof import("../../lesson-extras.tsx"))["default"]>;
type StandardDetailSectionsProps = ComponentProps<
  (typeof import("./standard-detail-sections.tsx"))["default"]
>;
type OilUiProRecommendationProps = ComponentProps<
  (typeof import("./oil-ui-pro-recommendation.tsx"))["OilUiProRecommendation"]
>;

const specialDetailsResource = createPreloadedComponent<SpecialDetailsProps, SpecialDetailsModule>(
  () => import("../../special-details.tsx"),
);
const flowDetailsResource = createPreloadedComponent<FlowDetailsProps>(
  () => import("../../flow-details.tsx"),
);
const lessonExtrasResource = createPreloadedComponent<LessonExtrasProps>(
  () => import("../../lesson-extras.tsx"),
);
const standardDetailSectionsResource = createPreloadedComponent<StandardDetailSectionsProps>(
  () => import("./standard-detail-sections.tsx"),
);
const oilUiProRecommendationResource = createPreloadedComponent<OilUiProRecommendationProps>(() =>
  import("./oil-ui-pro-recommendation.tsx").then((module) => ({
    default: module.OilUiProRecommendation,
  })),
);

/* Entry detail subtrees only — loaded when opening a term, not for the list shell. */
export const SpecialDetails = specialDetailsResource.Component;
export const FlowDetails = flowDetailsResource.Component;
export const LessonExtras = lessonExtrasResource.Component;
export const StandardDetailSections = standardDetailSectionsResource.Component;
export const OilUiProRecommendation = oilUiProRecommendationResource.Component;

export const detailChunkLoaders = {
  special: specialDetailsResource.preload,
  flow: flowDetailsResource.preload,
  lesson: lessonExtrasResource.preload,
  standard: standardDetailSectionsResource.preload,
  oilUiPro: oilUiProRecommendationResource.preload,
};

function isConceptLikeEntry(entry: AppEntry | null | undefined): boolean {
  return Boolean(entry?.detailKind && entry.detailKind !== "component");
}

async function preloadSpecialAndVisuals(entry: AppEntry): Promise<void> {
  const mod = await specialDetailsResource.preloadModule();
  await mod.preloadSpecialEntryVisuals(entry);
}

function entryDetailChunkLoader(entry: AppEntry | null | undefined): () => Promise<unknown> {
  if (!entry) return () => Promise.resolve();
  if (entry.detailTemplate === "flow") {
    return () => Promise.all([detailChunkLoaders.flow(), detailChunkLoaders.oilUiPro()]);
  }
  if (isConceptLikeEntry(entry)) {
    return () => Promise.all([preloadSpecialAndVisuals(entry), detailChunkLoaders.oilUiPro()]);
  }
  return () =>
    Promise.all([
      detailChunkLoaders.standard(),
      detailChunkLoaders.lesson(),
      detailChunkLoaders.oilUiPro(),
    ]);
}

/** Synchronous check: true when detail JSON and all JS chunks for this entry are already in memory. */
export function isEntryChunksReadySync(entry: AppEntry | null | undefined): boolean {
  if (!entry) return false;
  if (!isClientEntryHydrated(entry.id)) return false;
  if (!oilUiProRecommendationResource.isReady()) return false;
  if (entry.detailTemplate === "flow") return flowDetailsResource.isReady();
  if (isConceptLikeEntry(entry)) {
    const specialMod = specialDetailsResource.getModule();
    if (!specialMod) return false;
    const latestEntry = (getClientEntry(entry.id) as AppEntry | null) || entry;
    return specialMod.isSpecialEntryVisualReady(latestEntry);
  }
  return standardDetailSectionsResource.isReady() && lessonExtrasResource.isReady();
}

/** Warm all shared detail shells during browser idle time without touching the initial bundle. */
export function warmSharedDetailChunks(): void {
  if (shouldSkipSpeculativePrefetch()) return;
  detailChunkLoaders.standard().catch(() => {});
  detailChunkLoaders.lesson().catch(() => {});
  detailChunkLoaders.special().catch(() => {});
  detailChunkLoaders.flow().catch(() => {});
  detailChunkLoaders.oilUiPro().catch(() => {});
}

/** Warm likely navigation resources without mutating React state. */
export async function prefetchEntryNavigation(entry: AppEntry | null | undefined): Promise<void> {
  if (!entry) return;
  const tasks: Promise<unknown>[] = [
    prefetchEntryDetail(entry.id),
    entryDetailChunkLoader(entry)(),
    ensurePacks((api) => api.packsForEntry(entry as ClientCatalogEntry)),
  ];
  await Promise.allSettled(tasks);
}

/** Warm JS chunks and detail JSON needed for an entry before paint when possible. */
export async function preloadEntryChunks(entry: AppEntry | null | undefined): Promise<void> {
  if (!entry) return;
  const [hydrated] = await Promise.all([
    ensureClientEntryDetail(entry.id),
    entryDetailChunkLoader(entry)(),
  ]);
  /* If a concept entry's detail JSON specifies a visualKind or interactive example
   * that differs from its bare entry.id, finish warming that visual module too. */
  if (hydrated && isConceptLikeEntry(entry)) {
    const specialMod = specialDetailsResource.getModule();
    if (specialMod && !specialMod.isSpecialEntryVisualReady(hydrated as AppEntry)) {
      await specialMod.preloadSpecialEntryVisuals(hydrated as AppEntry);
    }
  }
}
