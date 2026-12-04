"use client";

import { memo, type RefObject } from "react";
import type { AppEntry, EntryNameResolver, UiStrings } from "../../app-types";
import { entryPath } from "../../routes.ts";
import { CatalogFinder } from "./catalog-finder.tsx";
import { CatalogCard } from "./catalog-ui.tsx";

interface CatalogGroup {
  readonly cat: string;
  readonly items: readonly AppEntry[];
}

interface CatalogSectionsProps {
  readonly activeMacroName: string;
  readonly catLabel: (cat: string) => string;
  readonly entryName: EntryNameResolver;
  readonly favoriteIds: ReadonlySet<string>;
  readonly groups: readonly CatalogGroup[];
  readonly isEn: boolean;
  readonly onGoDetail: (id: string) => void;
  readonly onPrefetch: (entry: AppEntry) => void | Promise<unknown>;
  readonly onToggleFavorite: (id: string) => void;
  readonly query: string;
  readonly renderDemo: (entry: AppEntry, isDetail: boolean, isEn: boolean) => string;
  readonly searchSuggestions: readonly AppEntry[];
  readonly searching: boolean;
  readonly strings: UiStrings;
  readonly translate: (entry: AppEntry, field: "tagline" | "desc") => string;
}

/**
 * Memoized card grid isolated from `activeCategory` scroll-spy state so
 * scrolling across category headings never re-renders all catalog cards.
 */
const CatalogSections = memo(function CatalogSections({
  activeMacroName,
  catLabel,
  entryName,
  favoriteIds,
  groups,
  isEn,
  onGoDetail,
  onPrefetch,
  onToggleFavorite,
  query,
  renderDemo,
  searchSuggestions,
  searching,
  strings,
  translate,
}: CatalogSectionsProps) {
  return (
    <div className="grid-wrap">
      <header className="catalog-heading">
        <h1>
          {searching ? strings.searchResults(query.trim()) : strings.catalogTitle(activeMacroName)}
        </h1>
      </header>
      {groups.length === 0 && (
        <div className="search-empty">
          <b>{strings.emptyTitle(query)}</b>
          <span>{strings.emptyDesc}</span>
          {searchSuggestions.length > 0 && (
            <div className="search-suggest">
              <span className="search-suggest-label">{isEn ? "Close matches" : "你可能在找"}</span>
              <div className="search-suggest-list">
                {searchSuggestions.map((entry) => {
                  const name = entryName(entry);
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      className="search-suggest-item"
                      onClick={() => onGoDetail(entry.id)}
                    >
                      <strong>{name.main}</strong>
                      {name.sub ? <span>{name.sub}</span> : null}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
      {groups.map((group) => (
        <section className="cat-section" id={"cat-" + group.cat} key={group.cat}>
          <div className="cat-title">
            {catLabel(group.cat)}
            <span>
              {group.items.length} {strings.items}
            </span>
          </div>
          <div
            className={`grid${group.cat === "官网区块" ? " grid-site-sections" : group.cat === "设计风格" ? " grid-style" : ""}`}
          >
            {group.items.map((entry) => {
              const name = entryName(entry);
              const favorite = favoriteIds.has(entry.id);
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
                  favorite={favorite}
                  favoriteLabel={favorite ? strings.favoriteRemove : strings.favoriteAdd}
                  onPrefetch={onPrefetch}
                  onToggleFavorite={onToggleFavorite}
                />
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
});

interface CatalogPageProps {
  readonly activeCategory: string | null;
  readonly activeMacro: string;
  readonly activeMacroCategories: readonly string[] | undefined;
  readonly activeMacroName: string;
  readonly catLabel: (cat: string) => string;
  readonly catalogRef: RefObject<HTMLDivElement | null>;
  readonly entryName: EntryNameResolver;
  readonly groups: readonly CatalogGroup[];
  readonly favoriteCount: number;
  readonly favoriteIds: ReadonlySet<string>;
  readonly isEn: boolean;
  readonly macroCounts: ReadonlyMap<string, number>;
  readonly onGoFavorites: () => void | Promise<void>;
  readonly onGoDetail: (id: string) => void;
  readonly onPrefetch: (entry: AppEntry) => void | Promise<unknown>;
  readonly onSelectCategory: (cat: string) => void;
  readonly onSelectMacro: (macro: string) => void | Promise<void>;
  readonly onToggleFavorite: (id: string) => void;
  readonly query: string;
  readonly renderDemo: (entry: AppEntry, isDetail: boolean, isEn: boolean) => string;
  readonly searchSuggestions: readonly AppEntry[];
  readonly searching: boolean;
  readonly showCategoryChips: boolean;
  readonly strings: UiStrings;
  readonly translate: (entry: AppEntry, field: "tagline" | "desc") => string;
}

export function CatalogPage({
  activeCategory,
  activeMacro,
  activeMacroCategories,
  activeMacroName,
  catLabel,
  catalogRef,
  entryName,
  groups,
  favoriteCount,
  favoriteIds,
  isEn,
  macroCounts,
  onGoFavorites,
  onGoDetail,
  onPrefetch,
  onSelectCategory,
  onSelectMacro,
  onToggleFavorite,
  query,
  renderDemo,
  searchSuggestions,
  searching,
  showCategoryChips,
  strings,
  translate,
}: CatalogPageProps) {
  return (
    <div className="catalog-page catalog-directory-page">
      <div
        ref={catalogRef}
        className={`catalog-layout catalog-directory-layout${showCategoryChips ? "" : " catalog-layout-full"}`}
      >
        {!searching && (
          <CatalogFinder
            activeMacro={activeMacro}
            favoriteCount={favoriteCount}
            favoriteLabel={strings.favoritesNav}
            isEn={isEn}
            macroCounts={macroCounts}
            onGoFavorites={onGoFavorites}
            onSelectMacro={onSelectMacro}
          />
        )}
        {showCategoryChips && (
          <aside className="catalog-sidebar">
            <nav className="cat-chips" aria-label={isEn ? "Term sections" : "术语目录"}>
              {activeMacroCategories?.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className="catalog-filter-chip"
                  aria-current={activeCategory === cat ? "location" : undefined}
                  aria-pressed={activeCategory === cat}
                  onClick={() => {
                    onSelectCategory(cat);
                  }}
                >
                  {catLabel(cat)}
                </button>
              ))}
            </nav>
          </aside>
        )}
        <CatalogSections
          activeMacroName={activeMacroName}
          catLabel={catLabel}
          entryName={entryName}
          favoriteIds={favoriteIds}
          groups={groups}
          isEn={isEn}
          onGoDetail={onGoDetail}
          onPrefetch={onPrefetch}
          onToggleFavorite={onToggleFavorite}
          query={query}
          renderDemo={renderDemo}
          searchSuggestions={searchSuggestions}
          searching={searching}
          strings={strings}
          translate={translate}
        />
      </div>
    </div>
  );
}
