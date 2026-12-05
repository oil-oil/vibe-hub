import { useLayoutEffect, type MutableRefObject, type RefObject } from "react";
import type { AppEntry, SpecialPage } from "../../app-types";
import type { ClientCatalogEntry } from "../../catalog/client-catalog.ts";
import { searchCatalog } from "../../search.ts";
import { warmSharedDetailChunks } from "../detail/detail-resources.tsx";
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
    let cancelled = false;
    let idleId = 0;
    let timerId = 0;
    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    const scheduleWarmup = () => {
      if (cancelled) return;
      const warm = () => {
        if (cancelled) return;
        warmSharedDetailChunks();
      };
      if (idleWindow.requestIdleCallback) {
        idleId = idleWindow.requestIdleCallback(warm, { timeout: 800 });
      } else {
        timerId = window.setTimeout(warm, 350);
      }
    };

    (async () => {
      if (initialSpecialPageRef.current) {
        await ensurePacks((api) => api.packsForSpecialPage(initialSpecialPageRef.current));
        scheduleWarmup();
        return;
      }
      if (detailIdRef.current) {
        const entry = catalogEntriesRef.current.find((item) => item.id === detailIdRef.current);
        await prepareEntry(entry, { notify: false });
        scheduleWarmup();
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
      scheduleWarmup();
    })();

    return () => {
      cancelled = true;
      if (idleId) idleWindow.cancelIdleCallback?.(idleId);
      if (timerId) window.clearTimeout(timerId);
    };
  }, [
    activeMacroRef,
    catalogEntriesRef,
    detailIdRef,
    initialQueryRef,
    initialSpecialPageRef,
    prepareEntry,
  ]);
}
