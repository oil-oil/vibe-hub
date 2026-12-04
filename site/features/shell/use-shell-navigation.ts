import type { Dispatch, MutableRefObject, RefObject, SetStateAction } from "react";
import type { AppEntry, AppLocale, SpecialPage } from "../../app-types";
import type { PracticeQuestion } from "../../catalog/practice-model.ts";
import type { ClientCatalogEntry } from "../../catalog/client-catalog.ts";
import { ensureClientEntryDetail } from "../../catalog/client-catalog.ts";
import { CLIENT_ENTRIES } from "../../catalog/client-catalog.ts";
import { localePreferenceCookie } from "../../locale";
import {
  antiAiFlavorPath,
  changelogPath,
  entryPath,
  favoritesPath,
  labPath,
  listPathForMacro,
  practicePath,
  skillPath,
} from "../../routes";
import { searchCatalog } from "../../search.ts";
import { ensurePacks } from "./style-resources.ts";
import { createInitialRouteView, type RouteView } from "./use-shell-state.ts";
import {
  macroToParam,
  runViewTransition,
  scrollTopInstant,
  syncUrl,
} from "./navigation-helpers.ts";

function alternateLocaleHref({
  activeMacro,
  current,
  locale,
  specialPage,
}: {
  readonly activeMacro: string;
  readonly current: AppEntry | null | undefined;
  readonly locale: AppLocale;
  readonly specialPage: SpecialPage | null;
}): string {
  const alternateLocale = locale === "en" ? "zh" : "en";
  return specialPage === "practice"
    ? practicePath(alternateLocale)
    : specialPage === "anti-ai-flavor"
      ? antiAiFlavorPath(alternateLocale)
      : specialPage === "favorites"
        ? favoritesPath(alternateLocale)
        : specialPage === "changelog"
          ? changelogPath(alternateLocale)
          : specialPage === "lab"
            ? labPath(alternateLocale)
            : specialPage === "skill"
              ? skillPath(alternateLocale)
              : current
                ? entryPath(current.id, alternateLocale)
                : listPathForMacro(macroToParam(activeMacro), alternateLocale);
}

export function useShellNavigation({
  activeMacro,
  activeMacroRef,
  beginNavigation,
  catalogEntries,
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
  requestRef,
  setActiveCat,
  setPracticeQuestions,
  specialPage,
}: {
  readonly activeMacro: string;
  readonly activeMacroRef: MutableRefObject<string>;
  readonly beginNavigation: () => number;
  readonly catalogEntries: readonly AppEntry[];
  readonly current: AppEntry | null | undefined;
  readonly detailId: string | null;
  readonly detailIdRef: RefObject<string | null>;
  readonly detailOrigin: "favorites" | null;
  readonly detailReturnId: string | null;
  readonly dispatchRoute: Dispatch<{ type: "navigate"; view: RouteView }>;
  readonly embedded: boolean;
  readonly favoriteIds: ReadonlySet<string>;
  readonly goHome: (nextMacro?: string, nextQuery?: string) => Promise<void>;
  readonly initialLocale: AppLocale | string;
  readonly loadAntiAiFlavorPage: () => Promise<unknown>;
  readonly loadPracticeQuestions: () => Promise<readonly PracticeQuestion[]>;
  readonly locale: AppLocale;
  readonly practiceQuestions: readonly PracticeQuestion[];
  readonly query: string;
  readonly requestRef: MutableRefObject<number>;
  readonly setActiveCat: Dispatch<SetStateAction<string | null>>;
  readonly setPracticeQuestions: Dispatch<SetStateAction<readonly PracticeQuestion[]>>;
  readonly specialPage: SpecialPage | null;
}) {
  function navigateSpecial(
    nextSpecialPage: SpecialPage | null,
    {
      keepQuery = false,
      queryOverride,
      replace = false,
      onCommit,
    }: {
      keepQuery?: boolean;
      queryOverride?: string;
      replace?: boolean;
      onCommit?: () => void;
    } = {},
  ): void {
    const nextRoute = createInitialRouteView({
      locale,
      activeMacro: activeMacroRef.current,
      query: queryOverride ?? (keepQuery ? query : ""),
      detailId: null,
      specialPage: nextSpecialPage,
      embedded: false,
    });
    syncUrl(nextRoute, {}, { replace });
    runViewTransition(() => {
      onCommit?.();
      dispatchRoute({ type: "navigate", view: nextRoute });
      scrollTopInstant();
    }, "soft");
  }

  async function selectCatalogMacro(next: string): Promise<void> {
    const requestId = beginNavigation();
    await ensurePacks((api) => api.packsForMacro(next));
    if (requestId !== requestRef.current) return;
    const nextRoute = createInitialRouteView({
      locale,
      activeMacro: next,
      query: "",
      detailId: null,
      specialPage: null,
      embedded: false,
    });
    syncUrl(nextRoute);
    runViewTransition(() => {
      dispatchRoute({ type: "navigate", view: nextRoute });
      setActiveCat(null);
    }, "soft");
  }

  function goCatalog(nextQuery: string = query): void {
    beginNavigation();
    navigateSpecial(null, { queryOverride: nextQuery });
  }

  async function goFavoritesPage(): Promise<void> {
    const requestId = beginNavigation();
    if (specialPage === "favorites") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const favoriteEntries = catalogEntries.filter((entry) => favoriteIds.has(entry.id));
    try {
      await ensurePacks((api) => api.packsForEntries(favoriteEntries as ClientCatalogEntry[]));
    } catch {}
    if (requestId !== requestRef.current) return;
    navigateSpecial("favorites");
  }

  async function goSkillPage() {
    const requestId = beginNavigation();
    if (specialPage === "skill") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    await ensurePacks((api) => api.packsForSpecialPage("skill"));
    if (requestId !== requestRef.current) return;
    navigateSpecial("skill", { keepQuery: true });
  }

  async function goPracticePage() {
    const requestId = beginNavigation();
    if (specialPage === "practice") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    let nextQuestions = practiceQuestions;
    if (!nextQuestions.length) {
      try {
        nextQuestions = await loadPracticeQuestions();
      } catch {
        if (requestId !== requestRef.current) return;
        window.location.assign(practicePath(locale));
        return;
      }
    }
    if (requestId !== requestRef.current) return;
    const questions = nextQuestions;
    navigateSpecial("practice", {
      keepQuery: true,
      onCommit: () => setPracticeQuestions(questions),
    });
  }

  async function goAntiAiFlavorPage() {
    const requestId = beginNavigation();
    if (specialPage === "anti-ai-flavor") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    await Promise.all([
      ensurePacks((api) => api.packsForSpecialPage("anti-ai-flavor")),
      loadAntiAiFlavorPage(),
    ]);
    if (requestId !== requestRef.current) return;
    navigateSpecial("anti-ai-flavor", { keepQuery: true });
  }

  function goChangelogPage() {
    const requestId = beginNavigation();
    if (specialPage === "changelog") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (requestId !== requestRef.current) return;
    navigateSpecial("changelog", { keepQuery: true });
  }

  async function goBackFromLab() {
    const requestId = beginNavigation();
    if (window.history.state?.fromSkill) {
      window.history.back();
      return;
    }
    await ensurePacks((api) => api.packsForSpecialPage("skill"));
    if (requestId !== requestRef.current) return;
    navigateSpecial("skill", { keepQuery: true, replace: true });
  }

  async function handleSearchSubmit(value: string): Promise<void> {
    const requestId = beginNavigation();
    const needle = String(value || "").trim();
    if (needle) {
      const hits = searchCatalog({ query: needle, entries: CLIENT_ENTRIES }).map(
        (item) => item.entry,
      );
      await ensurePacks((api) => api.packsForEntries(hits as ClientCatalogEntry[]));
    }
    if (requestId !== requestRef.current) return;
    if (specialPage) {
      goCatalog(value);
      return;
    }
    if (detailIdRef.current) {
      await goHome(activeMacroRef.current, value);
      return;
    }
    const nextRoute = createInitialRouteView({
      locale,
      activeMacro: activeMacroRef.current,
      query: value,
      detailId: null,
      specialPage: null,
      embedded: false,
    });
    syncUrl(nextRoute);
    dispatchRoute({ type: "navigate", view: nextRoute });
  }

  function handleSearchClear(): void {
    beginNavigation();
    const nextRoute = createInitialRouteView({
      locale,
      activeMacro: activeMacroRef.current,
      query: "",
      detailId: detailIdRef.current,
      detailOrigin,
      detailReturnId,
      specialPage,
      embedded,
    });
    syncUrl(nextRoute);
    dispatchRoute({ type: "navigate", view: nextRoute });
  }

  async function selectLocale(nextLocale: AppLocale): Promise<void> {
    if (nextLocale === locale) return;
    const requestId = beginNavigation();
    document.cookie = localePreferenceCookie(nextLocale);
    if (current && initialLocale === "en" && nextLocale === "zh") {
      try {
        await ensureClientEntryDetail(current.id);
      } catch {
        if (requestId !== requestRef.current) return;
        const fallbackUrl = new URL(
          alternateLocaleHref({ activeMacro, current, locale, specialPage }),
          window.location.origin,
        );
        if (query.trim()) fallbackUrl.searchParams.set("q", query);
        if (embedded) fallbackUrl.searchParams.set("embed", "1");
        window.location.assign(`${fallbackUrl.pathname}${fallbackUrl.search}`);
        return;
      }
    }
    if (requestId !== requestRef.current) return;
    const historyState =
      window.history.state && typeof window.history.state === "object"
        ? (window.history.state as Record<string, unknown>)
        : {};
    const nextRoute = createInitialRouteView({
      locale: nextLocale,
      activeMacro,
      query,
      detailId,
      detailOrigin,
      detailReturnId,
      specialPage,
      embedded,
    });
    syncUrl(nextRoute, { ...historyState, locale: nextLocale });
    dispatchRoute({ type: "navigate", view: nextRoute });
  }

  return {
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
  };
}
