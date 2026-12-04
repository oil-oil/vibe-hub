import { useMemo } from "react";
import type { AppEntry } from "../../app-types";
import { CAT_MACRO, CAT_ORDER, MACRO_GROUPS, PIN_FIRST } from "../../catalog/config.ts";
import { CLIENT_ENTRIES } from "../../catalog/client-catalog.ts";
import type { ClientCatalogEntry } from "../../catalog/client-catalog.ts";
import { searchCatalog, suggestEntries } from "../../search.ts";

const SEARCH_ENTRIES = CLIENT_ENTRIES as readonly (ClientCatalogEntry & AppEntry)[];

interface CatalogViewOptions {
  readonly activeCategory: string | null;
  readonly activeMacro: string;
  readonly entries: readonly (ClientCatalogEntry & AppEntry)[];
  readonly query: string;
}

export function useCatalogView({
  activeCategory,
  activeMacro,
  entries,
  query,
}: CatalogViewOptions) {
  const q = query.trim();
  const searching = Boolean(q);
  const activeMacroGroup = MACRO_GROUPS.find((macro) => macro.zh === activeMacro);
  const resolvedCategory =
    !searching &&
    (activeMacroGroup?.cats as readonly string[] | undefined)?.includes(activeCategory || "")
      ? activeCategory
      : null;
  const rankedSearch = useMemo(() => {
    if (!q) return null;
    return searchCatalog({ query: q, entries: SEARCH_ENTRIES });
  }, [q]);
  const searchSuggestions = useMemo(() => {
    if (!searching || (rankedSearch && rankedSearch.length)) return [];
    return suggestEntries(q, { limit: 6, entries: SEARCH_ENTRIES });
  }, [q, searching, rankedSearch]);
  const groups = useMemo(() => {
    if (!searching) {
      const filtered = entries.filter((entry) => CAT_MACRO[entry.cat] === activeMacro);
      return CAT_ORDER.map((cat) => ({
        cat,
        items: filtered
          .filter((entry) => entry.cat === cat)
          .sort((left, right) => Number(PIN_FIRST.has(right.id)) - Number(PIN_FIRST.has(left.id))),
      })).filter((group) => group.items.length);
    }

    const scoreById = new Map((rankedSearch || []).map((item) => [item.entry.id, item.score]));
    const filtered = (rankedSearch || []).map((item) => item.entry);
    /* Keep category sections for orientation, but sort each section by relevance. */
    return CAT_ORDER.map((cat) => ({
      cat,
      items: filtered
        .filter((entry) => entry.cat === cat)
        .sort(
          (left, right) =>
            (scoreById.get(right.id) || 0) - (scoreById.get(left.id) || 0) ||
            Number(PIN_FIRST.has(right.id)) - Number(PIN_FIRST.has(left.id)),
        ),
    }))
      .filter((group) => group.items.length)
      .sort((left, right) => {
        const leftScore = Math.max(0, ...left.items.map((item) => scoreById.get(item.id) || 0));
        const rightScore = Math.max(0, ...right.items.map((item) => scoreById.get(item.id) || 0));
        return rightScore - leftScore;
      });
  }, [entries, activeMacro, searching, rankedSearch]);
  const macroCounts = useMemo(
    () =>
      new Map(
        MACRO_GROUPS.map((macro) => [
          macro.zh,
          entries.filter((entry) => CAT_MACRO[entry.cat] === macro.zh).length,
        ]),
      ),
    [entries],
  );
  const showCategoryChips = !searching && (activeMacroGroup?.cats.length || 0) > 1;
  const visibleCategoryKey = useMemo(() => groups.map((group) => group.cat).join("|"), [groups]);

  return {
    activeCategory: resolvedCategory,
    activeMacroGroup,
    groups,
    macroCounts,
    searchSuggestions,
    searching,
    showCategoryChips,
    visibleCategoryKey,
  };
}
