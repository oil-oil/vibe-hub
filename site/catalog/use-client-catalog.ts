"use client";

import { useSyncExternalStore } from "react";
import { getServerSnapshot, getSnapshot, subscribe } from "./client-catalog.ts";
import type { ClientCatalogSnapshot } from "./client-catalog.ts";

export function useClientCatalog(): ClientCatalogSnapshot {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
