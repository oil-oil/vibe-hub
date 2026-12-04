import { useLayoutEffect, type MutableRefObject, type RefObject } from "react";
import type { AppEntry, SpecialPage } from "../../app-types";
import type { ClientCatalogEntry } from "../../catalog/client-catalog.ts";
import { searchCatalog } from "../../search.ts";
import { detailChunkLoaders } from "../detail/detail-resources.tsx";
import { ensurePacks } from "./style-resources.ts";

export function useRouteWarmup({
  activeMacroRef,
  catalogEntriesRef,
  detailIdRef,
  initialQueryRef,
  initialSpecialPageRef,
  prepareEntry,
}: {
  readonly activeMacroRef: MutableRefObject<string>;
  readonly catalogEntriesRef: MutableRefObject<readonly AppEntry[]>;
  readonly detailIdRef: RefObject<string | null>;
  readonly initialQueryRef: MutableRefObject<string>;
  readonly initialSpecialPageRef: MutableRefObject<SpecialPage | null>;
  readonly prepareEntry: (
    entry: AppEntry | null | undefined,
    options?: { notify?: boolean },
  ) => Promise<boolean>;
}): void {
  useLayoutEffect(() => {
    (async () => {
      if (initialSpecialPageRef.current) {
        await ensurePacks((api) => api.packsForSpecialPage(initialSpecialPageRef.current));
        return;
      }
      if (detailIdRef.current) {
        const entry = catalogEntriesRef.current.find((item) => item.id === detailIdRef.current);
        await prepareEntry(entry, { notify: false });
        return;
      }
      await ensurePacks((api) => api.packsForMacro(activeMacroRef.current));
      const initialQueryValue = initialQueryRef.current.trim();
      if (initialQueryValue) {
        const hits = searchCatalog({
          query: initialQueryValue,
          entries: catalogEntriesRef.current as readonly ClientCatalogEntry[],
        }).map((item) => item.entry);
        await ensurePacks((api) => api.packsForEntries(hits));
      }
      const warm = () => {
        detailChunkLoaders.lesson().catch(() => {});
        detailChunkLoaders.special().catch(() => {});
      };
      const idleWindow = window as Window & {
        requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      };
      if (idleWindow.requestIdleCallback) {
        idleWindow.requestIdleCallback(warm, { timeout: 5000 });
      } else {
        window.setTimeout(warm, 2000);
      }
    })();
  }, [
    activeMacroRef,
    catalogEntriesRef,
    detailIdRef,
    initialQueryRef,
    initialSpecialPageRef,
    prepareEntry,
  ]);
}
