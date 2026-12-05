"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { CLIENT_ENTRIES, type ClientCatalogEntry } from "./catalog/client-catalog.ts";
import { STR } from "./i18n.ts";
import { loadPracticeQuestions } from "./features/practice/practice-resources.ts";
import { SiteFooter, ToastHost } from "./features/shell/feedback.tsx";
import { OilBookPromo } from "./features/shell/oil-book-promo.tsx";
import { OssAnnouncementBanner } from "./features/shell/oss-announcement-banner.tsx";
import { DemoModal } from "./features/shell/demo-modal.tsx";
import { SiteNavigation } from "./features/shell/site-navigation.tsx";
import { useSeenEntries } from "./features/shell/use-seen-entries.ts";
import { useThemePreference } from "./features/shell/use-theme-preference.ts";
import { createDemoDelegation, useDemoProgressBars } from "./features/shell/demo-delegation.ts";
import { useClientDocumentHead } from "./features/shell/use-client-document-head.ts";
import { useEntryCopy } from "./features/shell/use-entry-copy.ts";
import { usePopNavigation } from "./features/shell/use-pop-navigation.ts";
import { useRouteWarmup } from "./features/shell/use-route-warmup.ts";
import { useShellNavigation } from "./features/shell/use-shell-navigation.ts";
import { loadStylePackApi, prefetchStylePacks } from "./features/shell/style-resources.ts";
import { useShellRoute } from "./features/shell/use-shell-route.ts";
import { CatalogPage } from "./features/catalog/catalog-page.tsx";
import { useCatalogView } from "./features/catalog/use-catalog-view.ts";
import { useCategoryScroll } from "./features/catalog/use-category-scroll.ts";
import { FavoritesPage } from "./features/favorites/favorites-page.tsx";
import { useShellFavorites } from "./features/favorites/use-shell-favorites.ts";
import { prefetchEntryNavigation } from "./features/detail/detail-resources.tsx";
import { DetailPage } from "./features/detail/detail-page.tsx";
import {
  useDetailNavigation,
  type DetailTransitionDirection,
} from "./features/detail/use-detail-navigation.ts";
import { useDetailKeyboard } from "./features/detail/use-detail-keyboard.ts";
import { renderDemo } from "./features/detail/detail-render-helpers.ts";
import type { AppEntry, SiteAppProps, ToastApi } from "./app-types";
import { useShellDetail } from "./features/detail/use-shell-detail.ts";
import {
  loadAntiAiFlavorPage,
  prefetchAntiAiFlavorPage,
  prefetchPracticePage,
  ShellSpecialPage,
} from "./features/shell/shell-special-page.tsx";

const STATIC_CATALOG_ENTRIES = CLIENT_ENTRIES as readonly (ClientCatalogEntry & AppEntry)[];

export function SiteShellClient(props: SiteAppProps) {
  const {
    locale: initialLocale = "zh",
    initialId,
    initialEntry = null,
    initialPracticeQuestions = [],
    initialStylePacks = ["frontend"],
  } = props;
  const catalogEntries = STATIC_CATALOG_ENTRIES;
  const { routeView, dispatchRoute, routeViewRef, initialQueryRef, initialSpecialPageRef } =
    useShellRoute(props);
  const {
    activeMacro,
    detailId,
    detailOrigin,
    detailReturnId,
    embedded,
    locale,
    query,
    specialPage,
  } = routeView;
  const S = STR[locale];
  const entryCopy = useEntryCopy(locale);
  const { catLabel, entryName, isEn, tx } = entryCopy;
  const initialStylePackKey = initialStylePacks.join(",");
  useLayoutEffect(() => {
    loadStylePackApi().then((api) => {
      initialStylePackKey
        .split(",")
        .filter(Boolean)
        .forEach((packId) => api.markStylePackLoaded(packId));
    });
  }, [initialStylePackKey]);
  useEffect(() => {
    if (embedded) document.documentElement.dataset.vhEmbed = "1";
    else delete document.documentElement.dataset.vhEmbed;
  }, [embedded]);
  const [practiceQuestions, setPracticeQuestions] = useState(initialPracticeQuestions);
  const [modalOpen, setModalOpen] = useState(false);
  const toastApiRef = useRef<ToastApi | null>(null);
  const markSeen = useSeenEntries();
  const { applyTheme, theme } = useThemePreference();
  const [activeCat, setActiveCat] = useState<string | null>(null);
  const catalogSelectionRequestRef = useRef(0);
  const activeMacroRef = useRef(activeMacro);
  activeMacroRef.current = activeMacro;

  function beginNavigation(): number {
    cancelPendingNavigation();
    return ++catalogSelectionRequestRef.current;
  }

  const showToast = useCallback((text: string) => {
    toastApiRef.current?.show(text);
  }, []);

  const {
    favorites,
    favoritesHydrated,
    favoriteIds,
    favoritesView,
    setFavoritesView,
    toggleFavorite,
  } = useShellFavorites(catalogEntries, specialPage, S, showToast);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const catalogRef = useRef<HTMLDivElement | null>(null);
  const {
    cancelPendingNavigation,
    detailIdRef,
    detailLoadErrorId,
    detailReadyTick,
    goDetail: navigateToDetail,
    goHome: navigateHome,
    openDetail: openCatalogDetail,
    prepareEntry,
    retryCurrentDetail,
    transitionToCatalog,
  } = useDetailNavigation({
    activeMacroRef,
    catalogEntries: catalogEntries,
    catalogRef,
    detailId,
    detailOrigin,
    detailLoadFailed: S.detailLoadFailed,
    dispatchRoute,
    embedded,
    locale,
    markSeen,
    query,
    showToast,
  });

  function goDetail(
    id: string,
    direction: DetailTransitionDirection,
    returnId?: string | null,
  ): Promise<void> {
    beginNavigation();
    return navigateToDetail(id, direction, returnId);
  }

  function goHome(nextMacro?: string, nextQuery?: string): Promise<void> {
    beginNavigation();
    return navigateHome(nextMacro, nextQuery);
  }

  function openDetail(id: string, card: HTMLElement, origin?: "favorites" | null): Promise<void> {
    beginNavigation();
    return openCatalogDetail(id, card, origin);
  }
  const popDirectionRef = useRef<DetailTransitionDirection | "">("");

  const { current, currentIndex, detailProps, detailSequence } = useShellDetail({
    catalogEntries: catalogEntries,
    copy: entryCopy,
    detailId,
    detailIdRef,
    detailLoadErrorId,
    detailOrigin,
    detailReadyTick,
    detailReturnId,
    embedded,
    favoriteIds,
    initialEntry,
    initialId,
    initialLocale,
    locale,
    onRetryDetail: retryCurrentDetail,
    rootRef,
    showToast,
    strings: S,
    toggleFavorite,
  });

  const {
    goAntiAiFlavorPage,
    goBackFromLab,
    goCatalog,
    goChangelogPage,
    goFavoritesPage,
    goPracticePage,
    goSkillPage,
    handleSearchClear,
    handleSearchSubmit,
    selectCatalogMacro,
    selectLocale,
  } = useShellNavigation({
    activeMacro,
    activeMacroRef,
    beginNavigation,
    catalogEntries: catalogEntries,
    current,
    detailId,
    detailIdRef,
    detailOrigin,
    detailReturnId,
    dispatchRoute,
    embedded,
    favoriteIds,
    goHome,
    initialLocale,
    loadAntiAiFlavorPage,
    loadPracticeQuestions,
    locale,
    practiceQuestions,
    query,
    requestRef: catalogSelectionRequestRef,
    setActiveCat,
    setPracticeQuestions,
    specialPage,
  });

  useClientDocumentHead({
    activeMacro,
    current: current ?? null,
    entries: catalogEntries,
    locale,
    specialPage,
    translate: tx,
  });

  const catalogEntriesRef = useRef(catalogEntries);
  catalogEntriesRef.current = catalogEntries;
  const goDetailRef = useRef(goDetail);
  goDetailRef.current = goDetail;
  const handleCatalogGoDetail = useCallback((id: string) => {
    void goDetailRef.current(id, "next");
  }, []);

  const { onRootClick, onRootKeyDown, onRootOver, onRootOut, onPointerDown } = createDemoDelegation(
    {
      rootRef,
      isEn,
      specialPage,
      catalogEntries: catalogEntries,
      detailSequence,
      currentIndex,
      detailIdRef,
      popDirectionRef,
      onShowToast: showToast,
      onOpenModal: () => setModalOpen(true),
      onGoDetail: (id, direction, returnId) => {
        void goDetail(id, direction, returnId);
      },
      onGoHome: () => {
        void goHome();
      },
      onOpenDetail: (id, card, origin) => {
        void openDetail(id, card, origin);
      },
    },
  );
  useDemoProgressBars(rootRef, detailId, query);
  useDetailKeyboard({
    catalogEntriesRef,
    detailIdRef,
    onCloseModal: () => setModalOpen(false),
    onGoDetail: (id, direction) => {
      void goDetailRef.current(id, direction);
    },
  });

  useRouteWarmup({
    activeMacroRef,
    catalogEntriesRef,
    detailIdRef,
    initialQueryRef,
    initialSpecialPageRef,
    prepareEntry,
  });
  usePopNavigation({
    activeMacroRef,
    cancelPendingNavigation,
    catalogEntriesRef,
    detailIdRef,
    dispatchRoute,
    popDirectionRef,
    prepareEntry,
    requestRef: catalogSelectionRequestRef,
    routeViewRef,
    setActiveCat,
    transitionToCatalog,
  });

  /* ---------------- 搜索 ---------------- */
  const {
    activeCategory,
    activeMacroGroup,
    groups,
    macroCounts,
    searchSuggestions,
    searching,
    showCategoryChips,
    visibleCategoryKey,
  } = useCatalogView({
    activeCategory: activeCat,
    activeMacro,
    entries: catalogEntries,
    query,
  });

  const { scrollToCategory } = useCategoryScroll({
    catalogRef,
    current,
    macroCategories: activeMacroGroup?.cats,
    onBeginNavigation: beginNavigation,
    query,
    setActiveCat,
    showCategoryChips,
    specialPage,
    visibleCategoryKey,
  });

  return (
    <div
      className={["site-shell", current ? "is-detail-route" : ""].filter(Boolean).join(" ")}
      ref={rootRef}
      onClick={onRootClick}
      onKeyDown={onRootKeyDown}
      onMouseOver={onRootOver}
      onMouseOut={onRootOut}
      onPointerDown={onPointerDown}
    >
      {!embedded && (
        <SiteNavigation
          isEn={isEn}
          locale={locale}
          onBackFromLab={goBackFromLab}
          onClearSearch={handleSearchClear}
          onGoAntiAiFlavorPage={goAntiAiFlavorPage}
          onGoChangelogPage={goChangelogPage}
          onGoPracticePage={goPracticePage}
          onGoSkillPage={goSkillPage}
          onGoTermsPage={() => goCatalog("")}
          onLogoClick={() => {
            if (specialPage) goCatalog();
            else if (detailIdRef.current) goHome();
            else window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          onPrefetchAntiAiFlavor={prefetchAntiAiFlavorPage}
          onPrefetchPractice={prefetchPracticePage}
          onPrefetchSkill={() => prefetchStylePacks(["skill"])}
          onSearch={handleSearchSubmit}
          onSelectLocale={selectLocale}
          onThemePick={applyTheme}
          query={query}
          specialPage={specialPage}
          strings={S}
          theme={theme}
        />
      )}

      {!embedded && <OssAnnouncementBanner strings={S} />}

      {!embedded && !specialPage && !current && <OilBookPromo isEn={isEn} />}

      <main>
        {specialPage && specialPage !== "favorites" && (
          <ShellSpecialPage
            page={specialPage}
            locale={locale}
            onBackFromLab={goBackFromLab}
            onBrowseTerms={goCatalog}
            onCopyPracticePrompt={() => showToast(S.copiedPrompt)}
            onOpenTerm={(termId) => {
              void goDetail(termId, "next");
            }}
            practiceQuestions={practiceQuestions}
          />
        )}
        {specialPage === "favorites" && (
          <FavoritesPage
            activeMacro={activeMacro}
            entries={catalogEntries}
            favoriteLabel={S.favoritesNav}
            favorites={favorites}
            catLabel={catLabel}
            entryName={entryName}
            isEn={isEn}
            hydrated={favoritesHydrated}
            macroCounts={macroCounts}
            copy={{
              title: S.favoritesTitle,
              count: S.favoritesCount,
              viewLabel: S.favoritesSortLabel,
              byCategory: S.favoritesByCategory,
              recentlySaved: S.favoritesRecent,
              emptyReason: S.favoritesEmptyTitle,
              browseTerms: S.favoritesEmptyAction,
              loading: S.favoritesLoading,
              removeFavorite: S.favoriteRemove,
            }}
            onBrowseTerms={() => goCatalog("")}
            onGoFavorites={goFavoritesPage}
            onSelectMacro={selectCatalogMacro}
            onPrefetch={prefetchEntryNavigation}
            onToggleFavorite={toggleFavorite}
            onViewChange={setFavoritesView}
            renderDemo={renderDemo}
            translate={tx}
            view={favoritesView}
          />
        )}
        {!specialPage && !current && (
          <CatalogPage
            activeCategory={activeCategory}
            activeMacro={activeMacro}
            activeMacroCategories={activeMacroGroup?.cats}
            activeMacroName={
              isEn ? activeMacroGroup?.en || activeMacro : activeMacroGroup?.zh || activeMacro
            }
            catLabel={catLabel}
            catalogRef={catalogRef}
            entryName={entryName}
            groups={groups}
            favoriteCount={favorites.length}
            favoriteIds={favoriteIds}
            isEn={isEn}
            macroCounts={macroCounts}
            onGoFavorites={goFavoritesPage}
            onGoDetail={handleCatalogGoDetail}
            onPrefetch={prefetchEntryNavigation}
            onSelectCategory={scrollToCategory}
            onSelectMacro={selectCatalogMacro}
            onToggleFavorite={toggleFavorite}
            query={query}
            renderDemo={renderDemo}
            searchSuggestions={searchSuggestions}
            searching={searching}
            showCategoryChips={showCategoryChips}
            strings={S}
            translate={tx}
          />
        )}
        {!specialPage && detailProps && <DetailPage {...detailProps} />}
      </main>

      {!embedded && <SiteFooter isEn={isEn} />}
      <ToastHost apiRef={toastApiRef} />
      <DemoModal
        isEn={isEn}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onConfirm={() => {
          setModalOpen(false);
          showToast(isEn ? "Done" : "操作已执行");
        }}
      />
    </div>
  );
}

export default SiteShellClient;
