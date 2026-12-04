import { createElement, type ComponentProps, type ComponentType } from "react";
import type { AppEntry } from "../../app-types";
import { ensureClientEntryDetail, prefetchEntryDetail } from "../../catalog/client-catalog.ts";
import type { ClientCatalogEntry } from "../../catalog/client-catalog.ts";
import { ensurePacks } from "../shell/style-resources.ts";

type DefaultModule<Props extends object> = {
  readonly default: ComponentType<Props>;
};

/**
 * React.lazy keeps its own unresolved state even when the same import was
 * prefetched elsewhere. Keep the resolved component beside the preload
 * promise so a prepared client navigation renders the whole detail snapshot
 * synchronously instead of briefly committing an empty Suspense fallback.
 */
function createPreloadedComponent<Props extends object>(
  loader: () => Promise<DefaultModule<Props>>,
) {
  let resolved: ComponentType<Props> | null = null;
  let pending: Promise<ComponentType<Props>> | null = null;

  const preload = (): Promise<ComponentType<Props>> => {
    if (resolved) return Promise.resolve(resolved);
    if (!pending) {
      pending = loader()
        .then((module) => {
          resolved = module.default;
          return resolved;
        })
        .catch((error: unknown) => {
          pending = null;
          throw error;
        });
    }
    return pending;
  };

  function PreloadedComponent(props: Props) {
    if (!resolved) throw preload();
    return createElement(resolved, props);
  }

  return { Component: PreloadedComponent, preload };
}

type SpecialDetailsProps = ComponentProps<(typeof import("../../special-details.tsx"))["default"]>;
type FlowDetailsProps = ComponentProps<(typeof import("../../flow-details.tsx"))["default"]>;
type LessonExtrasProps = ComponentProps<(typeof import("../../lesson-extras.tsx"))["default"]>;
type StandardDetailSectionsProps = ComponentProps<
  (typeof import("./standard-detail-sections.tsx"))["default"]
>;

const specialDetailsResource = createPreloadedComponent<SpecialDetailsProps>(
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

/* Entry detail subtrees only — loaded when opening a term, not for the list shell. */
export const SpecialDetails = specialDetailsResource.Component;
export const FlowDetails = flowDetailsResource.Component;
export const LessonExtras = lessonExtrasResource.Component;
export const StandardDetailSections = standardDetailSectionsResource.Component;

export const detailChunkLoaders = {
  special: specialDetailsResource.preload,
  flow: flowDetailsResource.preload,
  lesson: lessonExtrasResource.preload,
  standard: standardDetailSectionsResource.preload,
};

function entryDetailChunkLoader(entry: AppEntry | null | undefined) {
  if (entry?.detailTemplate === "flow") return detailChunkLoaders.flow;
  if (entry?.detailKind && entry.detailKind !== "component") return detailChunkLoaders.special;
  return () => Promise.all([detailChunkLoaders.standard(), detailChunkLoaders.lesson()]);
}

/** Warm likely navigation resources without mutating React state. */
export async function prefetchEntryNavigation(entry: AppEntry | null | undefined): Promise<void> {
  if (!entry) return;
  await Promise.allSettled([
    prefetchEntryDetail(entry.id),
    entryDetailChunkLoader(entry)(),
    ensurePacks((api) => api.packsForEntry(entry as ClientCatalogEntry)),
  ]);
}

/** Warm JS chunks needed for an entry before paint when possible. */
export function preloadEntryChunks(entry: AppEntry | null | undefined): Promise<void> {
  if (!entry) return Promise.resolve();
  return Promise.all([ensureClientEntryDetail(entry.id), entryDetailChunkLoader(entry)()]).then(
    () => undefined,
  );
}
