"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { MACRO_GROUPS } from "../../catalog/config.ts";
import { prefetchStylePacks } from "../shell/style-resources.ts";

interface CatalogFinderProps {
  readonly activeMacro: string;
  readonly favoriteCount: number;
  readonly favoriteLabel: string;
  readonly favoritesActive?: boolean;
  readonly isEn: boolean;
  readonly macroCounts: ReadonlyMap<string, number>;
  readonly onGoFavorites: () => void | Promise<void>;
  readonly onSelectMacro: (macro: string) => void | Promise<void>;
}

export function CatalogFinder({
  activeMacro,
  favoriteCount,
  favoriteLabel,
  favoritesActive = false,
  isEn,
  macroCounts,
  onGoFavorites,
  onSelectMacro,
}: CatalogFinderProps) {
  const finderRef = useRef<HTMLElement | null>(null);
  const finderSentinelRef = useRef<HTMLSpanElement | null>(null);
  const filterListRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const list = filterListRef.current;
    const active = list?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!list || !active || list.scrollWidth <= list.clientWidth) return;
    list.scrollLeft =
      active.offsetLeft - list.offsetLeft - list.clientWidth / 2 + active.offsetWidth / 2;
  }, [activeMacro, favoritesActive]);

  useEffect(() => {
    const finder = finderRef.current;
    const sentinel = finderSentinelRef.current;
    if (!finder || !sentinel) return;

    let observer: IntersectionObserver | null = null;
    const observeStickyThreshold = () => {
      observer?.disconnect();
      const stickyTop = Number.parseFloat(window.getComputedStyle(finder).top) || 0;
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry) return;
          finder.classList.toggle("is-stuck", entry.boundingClientRect.top < stickyTop);
        },
        {
          rootMargin: `-${stickyTop}px 0px 0px 0px`,
          threshold: 0,
        },
      );
      observer.observe(sentinel);
    };

    observeStickyThreshold();
    window.addEventListener("resize", observeStickyThreshold);
    return () => {
      window.removeEventListener("resize", observeStickyThreshold);
      observer?.disconnect();
      finder.classList.remove("is-stuck");
    };
  }, []);

  return (
    <>
      <span ref={finderSentinelRef} className="catalog-finder-sentinel" aria-hidden="true" />
      <section
        ref={finderRef}
        className="catalog-finder"
        aria-label={isEn ? "Browse terms" : "筛选术语"}
      >
        <div className="catalog-finder-row">
          <div className="catalog-filter-list" ref={filterListRef}>
            {MACRO_GROUPS.map((macro) => (
              <button
                key={macro.id}
                type="button"
                className="catalog-filter-chip"
                aria-pressed={!favoritesActive && macro.zh === activeMacro}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse" || event.pointerType === "pen") {
                    prefetchStylePacks([macro.id]);
                  }
                }}
                onFocus={() => {
                  prefetchStylePacks([macro.id]);
                }}
                onClick={() => {
                  void onSelectMacro(macro.zh);
                }}
              >
                {isEn ? macro.en : macro.zh}
                <span>{macroCounts.get(macro.zh) || 0}</span>
              </button>
            ))}
            <button
              type="button"
              className="catalog-filter-chip"
              aria-pressed={favoritesActive}
              onClick={() => {
                void onGoFavorites();
              }}
            >
              {favoriteLabel}
              <span>{favoriteCount}</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
