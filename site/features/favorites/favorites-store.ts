import { useCallback, useLayoutEffect, useSyncExternalStore } from "react";
import {
  FAVORITES_VERSION,
  isFavorite,
  parseFavorites,
  toggleFavorite,
  type FavoriteRecord,
  type FavoritesSnapshot,
} from "./favorites-model.ts";

export const FAVORITES_STORAGE_KEY = "vibehub:favorites";

const EMPTY: readonly FavoriteRecord[] = [];
let records: readonly FavoriteRecord[] = EMPTY;
let hydrated = false;
let storageListenerAttached = false;
let activeValidIds: ReadonlySet<string> | undefined;
const listeners = new Set<() => void>();

function notify(): void {
  listeners.forEach((listener) => listener());
}

function writeStorage(next: readonly FavoriteRecord[]): void {
  if (typeof window === "undefined") return;
  try {
    const snapshot: FavoritesSnapshot = { version: FAVORITES_VERSION, items: next };
    window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    /* Storage can be blocked or full; the in-memory source remains usable. */
  }
}

function attachStorageListener(): void {
  if (storageListenerAttached || typeof window === "undefined") return;
  storageListenerAttached = true;
  window.addEventListener("storage", (event) => {
    if (event.key !== FAVORITES_STORAGE_KEY && event.key !== null) return;
    const next = parseFavorites(event.newValue, activeValidIds);
    if (sameRecords(records, next)) return;
    records = next;
    notify();
  });
}

function sameRecords(a: readonly FavoriteRecord[], b: readonly FavoriteRecord[]): boolean {
  return (
    a.length === b.length &&
    a.every(
      (item, index) =>
        item.termId === b[index]?.termId &&
        item.createdAt === b[index]?.createdAt &&
        item.updatedAt === b[index]?.updatedAt,
    )
  );
}

/** Hydrate once from storage; after that the module snapshot is authoritative. */
export function hydrateFavorites(validIds?: ReadonlySet<string>): void {
  if (typeof window === "undefined") return;
  if (validIds) activeValidIds = validIds;
  attachStorageListener();
  if (!hydrated) {
    hydrated = true;
    const raw = (() => {
      try {
        return window.localStorage.getItem(FAVORITES_STORAGE_KEY);
      } catch {
        return null;
      }
    })();
    records = parseFavorites(raw, validIds);
    if (validIds) {
      const unfiltered = parseFavorites(raw);
      if (!sameRecords(unfiltered, records)) writeStorage(records);
    }
    notify();
    return;
  }
  if (validIds) {
    const next = records.filter((item) => validIds.has(item.termId));
    if (next.length !== records.length) persistFavorites(next);
  }
}

function persistFavorites(next: readonly FavoriteRecord[]): void {
  records = next;
  writeStorage(next);
  notify();
}

export function getFavoritesSnapshot(): readonly FavoriteRecord[] {
  return records;
}

export function subscribeFavorites(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useFavorites(validIds?: ReadonlySet<string>): readonly FavoriteRecord[] {
  useLayoutEffect(() => {
    hydrateFavorites(validIds);
  }, [validIds]);
  return useSyncExternalStore(subscribeFavorites, getFavoritesSnapshot, () => EMPTY);
}

export function useFavoritesHydrated(): boolean {
  return useSyncExternalStore(
    subscribeFavorites,
    () => hydrated,
    () => false,
  );
}

export function useFavoriteActions(): (termId: string) => boolean {
  return useCallback((termId: string) => {
    hydrateFavorites();
    const next = toggleFavorite(records, termId);
    if (next !== records) persistFavorites(next);
    return isFavorite(next, termId);
  }, []);
}
