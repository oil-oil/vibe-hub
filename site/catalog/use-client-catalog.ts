"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  getClientEntry,
  getServerClientEntry,
  getServerSnapshot,
  getSnapshot,
  subscribe,
  subscribeClientEntry,
} from "./client-catalog.ts";
import type { ClientCatalogEntry, ClientCatalogSnapshot } from "./client-catalog.ts";

export function useClientCatalog(): ClientCatalogSnapshot {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** Subscribe to hydration updates for one detail entry without re-rendering the list shell. */
export function useClientEntry(id: string | null): ClientCatalogEntry | null {
  const subscribeEntry = useCallback(
    (listener: () => void) => subscribeClientEntry(id, listener),
    [id],
  );
  const getEntry = useCallback(() => (id ? getClientEntry(id) : null), [id]);
  const getServerEntry = useCallback(() => getServerClientEntry(id), [id]);
  return useSyncExternalStore(subscribeEntry, getEntry, getServerEntry);
}
