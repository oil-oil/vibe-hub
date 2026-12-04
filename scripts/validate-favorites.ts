import assert from "node:assert/strict";
import {
  isFavorite,
  parseFavorites,
  sortByRecent,
  toggleFavorite,
  type FavoriteRecord,
} from "../site/features/favorites/favorites-model.ts";
import {
  FAVORITES_STORAGE_KEY,
  getFavoritesSnapshot,
  hydrateFavorites,
  subscribeFavorites,
} from "../site/features/favorites/favorites-store.ts";

const old = "2026-07-30T10:00:00.000Z";
const latest = "2026-07-31T10:00:00.000Z";
const validIds = new Set(["button", "link"]);

const parsed = parseFavorites(
  JSON.stringify({
    version: 1,
    items: [
      { termId: "button", createdAt: old, updatedAt: old },
      { termId: "button", createdAt: old, updatedAt: latest },
      { termId: "", createdAt: old, updatedAt: old },
      { termId: "link", createdAt: "not-a-date", updatedAt: latest },
      { termId: "stale", createdAt: old, updatedAt: old },
    ],
  }),
  validIds,
);
assert.deepEqual(parsed, [{ termId: "button", createdAt: old, updatedAt: latest }]);
assert.deepEqual(parseFavorites("not-json"), []);
assert.deepEqual(parseFavorites({ version: 2, items: [] }), []);

const added = toggleFavorite([], "component", latest);
assert.equal(isFavorite(added, "component"), true);
assert.deepEqual(toggleFavorite(added, "component", latest), []);
assert.deepEqual(toggleFavorite([], "   ", latest), []);

const records: FavoriteRecord[] = [
  { termId: "old", createdAt: old, updatedAt: old },
  { termId: "new", createdAt: old, updatedAt: latest },
];
assert.deepEqual(
  sortByRecent(records).map((record) => record.termId),
  ["new", "old"],
);

let storedValue = JSON.stringify({
  version: 1,
  items: [
    { termId: "button", createdAt: old, updatedAt: old },
    { termId: "stale", createdAt: old, updatedAt: old },
  ],
});
let storageListener:
  ((event: { readonly key: string | null; readonly newValue: string | null }) => void) | undefined;
const fakeWindow = {
  localStorage: {
    getItem: (key: string) => (key === FAVORITES_STORAGE_KEY ? storedValue : null),
    setItem: (key: string, value: string) => {
      if (key === FAVORITES_STORAGE_KEY) storedValue = value;
    },
  },
  addEventListener: (type: string, listener: EventListener) => {
    if (type === "storage") {
      storageListener = listener as unknown as typeof storageListener;
    }
  },
};
Object.defineProperty(globalThis, "window", {
  configurable: true,
  value: fakeWindow,
});

let notifications = 0;
const unsubscribe = subscribeFavorites(() => {
  notifications += 1;
});
hydrateFavorites(validIds);
assert.deepEqual(
  getFavoritesSnapshot().map((record) => record.termId),
  ["button"],
);
assert.deepEqual(
  parseFavorites(storedValue).map((record) => record.termId),
  ["button"],
);
storageListener?.({
  key: FAVORITES_STORAGE_KEY,
  newValue: JSON.stringify({
    version: 1,
    items: [
      { termId: "link", createdAt: latest, updatedAt: latest },
      { termId: "stale", createdAt: latest, updatedAt: latest },
    ],
  }),
});
assert.deepEqual(
  getFavoritesSnapshot().map((record) => record.termId),
  ["link"],
);
storageListener?.({ key: null, newValue: null });
assert.deepEqual(getFavoritesSnapshot(), []);
assert.ok(notifications >= 2);
unsubscribe();
delete (globalThis as { window?: unknown }).window;

console.log(
  "Favorites valid: versioned parsing, dedupe, stale-id cleanup, toggling, recency sorting, persistence cleanup, and cross-tab set/clear sync.",
);
