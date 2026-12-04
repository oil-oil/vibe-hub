/** A locally saved term and the timestamps used to order it. */
export interface FavoriteRecord {
  readonly termId: string;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface FavoritesSnapshot {
  readonly version: 1;
  readonly items: readonly FavoriteRecord[];
}

export const FAVORITES_VERSION = 1 as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

/** Keep invalid dates out of the store while accepting standard ISO strings. */
export function isValidFavoriteTimestamp(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0 && Number.isFinite(Date.parse(value));
}

export function isValidFavoriteRecord(value: unknown): value is FavoriteRecord {
  if (!isRecord(value)) return false;
  const termId = value.termId;
  return (
    typeof termId === "string" &&
    termId.trim().length > 0 &&
    isValidFavoriteTimestamp(value.createdAt) &&
    isValidFavoriteTimestamp(value.updatedAt)
  );
}

/**
 * Parse the versioned localStorage payload. Invalid records are ignored, duplicate
 * ids keep their last valid value, and an optional catalog set removes stale ids.
 */
export function parseFavorites(
  input: unknown,
  validIds?: ReadonlySet<string>,
): readonly FavoriteRecord[] {
  let value = input;
  if (typeof input === "string") {
    try {
      value = JSON.parse(input) as unknown;
    } catch {
      return [];
    }
  }
  if (!isRecord(value) || value.version !== FAVORITES_VERSION || !Array.isArray(value.items)) {
    return [];
  }

  const unique = new Map<string, FavoriteRecord>();
  for (const item of value.items) {
    if (!isValidFavoriteRecord(item)) continue;
    const termId = item.termId.trim();
    if (validIds && !validIds.has(termId)) continue;
    unique.set(termId, {
      termId,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    });
  }
  return [...unique.values()];
}

/** Backwards-friendly name for callers that deal in a raw storage string. */
export const parseFavoritesSnapshot = parseFavorites;

export function isFavorite(items: readonly FavoriteRecord[], termId: string): boolean {
  return items.some((item) => item.termId === termId);
}

export function toggleFavorite(
  items: readonly FavoriteRecord[],
  termId: string,
  now = new Date().toISOString(),
): readonly FavoriteRecord[] {
  const normalizedId = termId.trim();
  if (!normalizedId) return items;
  if (isFavorite(items, normalizedId)) {
    return items.filter((item) => item.termId !== normalizedId);
  }
  const timestamp = isValidFavoriteTimestamp(now) ? now : new Date().toISOString();
  return [...items, { termId: normalizedId, createdAt: timestamp, updatedAt: timestamp }];
}

export function sortByRecent(items: readonly FavoriteRecord[]): readonly FavoriteRecord[] {
  return items
    .map((item, index) => ({ item, index }))
    .sort((a, b) => {
      const difference = Date.parse(b.item.updatedAt) - Date.parse(a.item.updatedAt);
      return difference || a.index - b.index;
    })
    .map(({ item }) => item);
}
