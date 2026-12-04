"use client";

import { useMemo } from "react";
import type { AppEntry, EntryNameResolver } from "../../app-types";
import { entryPath } from "../../routes.ts";
import { CatalogFinder } from "../catalog/catalog-finder.tsx";
import { CatalogCard } from "../catalog/catalog-ui.tsx";
import { sortByRecent, type FavoriteRecord } from "./favorites-model.ts";

export type FavoritesView = "category" | "recent";

export interface FavoritesCopy {
  readonly title: string;
  readonly count: (count: number) => string;
  readonly viewLabel: string;
  readonly byCategory: string;
  readonly recentlySaved: string;
  readonly emptyReason: string;
  readonly browseTerms: string;
  readonly loading: string;
  readonly removeFavorite: string;
}

export interface FavoritesPageProps {
  readonly activeMacro: string;
  readonly entries: readonly AppEntry[];
  readonly favoriteLabel: string;
  readonly favorites: readonly FavoriteRecord[];
  readonly catLabel: (cat: string) => string;
  readonly entryName: EntryNameResolver;
  readonly isEn: boolean;
  readonly hydrated: boolean;
  readonly macroCounts: ReadonlyMap<string, number>;
  readonly copy: FavoritesCopy;
  readonly onBrowseTerms: () => void;
  readonly onGoFavorites: () => void | Promise<void>;
  readonly onSelectMacro: (macro: string) => void | Promise<void>;
  readonly onPrefetch: (entry: AppEntry) => void | Promise<unknown>;
  readonly onToggleFavorite: (id: string) => void;
  readonly onViewChange: (view: FavoritesView) => void;
  readonly renderDemo: (entry: AppEntry, isDetail: boolean, isEn: boolean) => string;
  readonly translate: (entry: AppEntry, field: "tagline" | "desc") => string;
  readonly view: FavoritesView;
}

export function FavoritesPage({
  activeMacro,
  entries,
  favoriteLabel,
  favorites,
  catLabel,
  entryName,
  isEn,
  hydrated,
  macroCounts,
  copy,
  onBrowseTerms,
  onGoFavorites,
  onSelectMacro,
  onPrefetch,
  onToggleFavorite,
  onViewChange,
  renderDemo,
  translate,
  view,
}: FavoritesPageProps) {
  const byId = useMemo(() => new Map(entries.map((entry) => [entry.id, entry])), [entries]);
  const recordsById = useMemo(
    () => new Map(favorites.map((record) => [record.termId, record])),
    [favorites],
  );
  const favoriteEntries = useMemo(
    () =>
      entries.flatMap((entry) => {
        const record = recordsById.get(entry.id);
        return record ? [{ record, entry }] : [];
      }),
    [entries, recordsById],
  );
  const groups = useMemo(() => {
    const grouped = new Map<string, AppEntry[]>();
    for (const { entry } of favoriteEntries) {
      const items = grouped.get(entry.cat) ?? [];
      items.push(entry);
      grouped.set(entry.cat, items);
    }
    return [...grouped.entries()];
  }, [favoriteEntries]);
  const recent = useMemo(
    () =>
      sortByRecent(favoriteEntries.map(({ record }) => record))
        .map((record) => byId.get(record.termId))
        .filter((entry): entry is AppEntry => Boolean(entry)),
    [byId, favoriteEntries],
  );

  const renderCard = (entry: AppEntry) => {
    const name = entryName(entry);
    return (
      <CatalogCard
        key={entry.id}
        entry={entry}
        main={name.main}
        sub={name.sub}
        tagline={translate(entry, "tagline")}
        quote={isEn ? entry.en?.quote : entry.quote}
        demoHtml={renderDemo(entry, false, isEn)}
        detailHref={entryPath(entry.id, isEn ? "en" : "zh")}
        detailLabel={name.main}
        onPrefetch={onPrefetch}
        favorite
        favoriteLabel={copy.removeFavorite}
        onToggleFavorite={onToggleFavorite}
      />
    );
  };

  return (
    <div className="catalog-page favorites-page">
      <div className="catalog-layout catalog-layout-full catalog-directory-layout">
        <CatalogFinder
          activeMacro={activeMacro}
          favoriteCount={favoriteEntries.length}
          favoriteLabel={favoriteLabel}
          favoritesActive
          isEn={isEn}
          macroCounts={macroCounts}
          onGoFavorites={onGoFavorites}
          onSelectMacro={onSelectMacro}
        />
        <div className="grid-wrap">
          <header className="catalog-heading favorites-heading">
            <div className="favorites-heading-copy">
              <h1>{copy.title}</h1>
              {hydrated ? (
                <span className="favorites-count">{copy.count(favoriteEntries.length)}</span>
              ) : null}
            </div>
            <div className="favorites-view-toggle" role="group" aria-label={copy.viewLabel}>
              <button
                type="button"
                aria-pressed={view === "category"}
                className={view === "category" ? "on" : ""}
                onClick={() => onViewChange("category")}
              >
                {copy.byCategory}
              </button>
              <button
                type="button"
                aria-pressed={view === "recent"}
                className={view === "recent" ? "on" : ""}
                onClick={() => onViewChange("recent")}
              >
                {copy.recentlySaved}
              </button>
            </div>
          </header>
          {!hydrated ? (
            <div className="favorites-loading" aria-busy="true" aria-label={copy.loading}>
              <span />
              <span />
              <span />
            </div>
          ) : favoriteEntries.length === 0 ? (
            <div className="favorites-empty">
              <p>{copy.emptyReason}</p>
              <button type="button" className="favorites-browse" onClick={onBrowseTerms}>
                {copy.browseTerms}
              </button>
            </div>
          ) : view === "category" ? (
            groups.map(([cat, items]) => (
              <section className="cat-section" id={`favorites-cat-${cat}`} key={cat}>
                <div className="cat-title">
                  {catLabel(cat)} <span>{copy.count(items.length)}</span>
                </div>
                <div className="grid">{items.map(renderCard)}</div>
              </section>
            ))
          ) : (
            <section className="cat-section">
              <div className="cat-title">
                {copy.recentlySaved} <span>{copy.count(recent.length)}</span>
              </div>
              <div className="grid">{recent.map(renderCard)}</div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
