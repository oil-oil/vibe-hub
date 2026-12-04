import { useCallback, useEffect, useMemo, useState } from "react";
import type { SpecialPage, UiStrings } from "../../app-types";
import type { ClientCatalogEntry } from "../../catalog/client-catalog.ts";
import { ensurePacks } from "../shell/style-resources.ts";
import type { FavoritesView } from "./favorites-page.tsx";
import { useFavoriteActions, useFavorites, useFavoritesHydrated } from "./favorites-store.ts";

export function useShellFavorites(
  entries: readonly Pick<ClientCatalogEntry, "id" | "cat">[],
  specialPage: SpecialPage | null,
  strings: Pick<UiStrings, "favoriteAdded" | "favoriteRemoved">,
  showToast: (text: string) => void,
) {
  const validFavoriteIds = useMemo(() => new Set(entries.map((entry) => entry.id)), [entries]);
  const favorites = useFavorites(validFavoriteIds);
  const favoritesHydrated = useFavoritesHydrated();
  const toggleFavoriteRecord = useFavoriteActions();
  const [favoritesView, setFavoritesView] = useState<FavoritesView>("category");
  const favoriteIds = useMemo(
    () => new Set(favorites.map((favorite) => favorite.termId)),
    [favorites],
  );
  const toggleFavorite = useCallback(
    (id: string) => {
      const saved = toggleFavoriteRecord(id);
      showToast(saved ? strings.favoriteAdded : strings.favoriteRemoved);
    },
    [strings.favoriteAdded, strings.favoriteRemoved, showToast, toggleFavoriteRecord],
  );

  useEffect(() => {
    if (specialPage !== "favorites" || favoriteIds.size === 0) return;
    const favoriteEntries = entries.filter((entry) => favoriteIds.has(entry.id));
    ensurePacks((api) => api.packsForEntries(favoriteEntries)).catch(() => {});
  }, [entries, favoriteIds, specialPage]);

  return {
    favorites,
    favoritesHydrated,
    favoriteIds,
    favoritesView,
    setFavoritesView,
    toggleFavorite,
  };
}
