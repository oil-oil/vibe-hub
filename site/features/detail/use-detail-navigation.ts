"use client";

import { startSiteViewTransition } from "../../view-transition.ts";
import { useCallback, useRef, useState } from "react";
import type { Dispatch, RefObject } from "react";
import { flushSync } from "react-dom";
import { hasClientEntry, type ClientCatalogEntry } from "../../catalog/client-catalog.ts";
import type { AppEntry, AppLocale } from "../../app-types.ts";
import { canVT, scrollTopInstant, syncUrl } from "../shell/navigation-helpers.ts";
import {
  createInitialRouteView,
  type RouteView,
  type ShellAction,
} from "../shell/use-shell-state.ts";
import { arePacksReadySync, loadRequiredPacks } from "../shell/style-resources.ts";
import { isEntryChunksReadySync, preloadEntryChunks } from "./detail-resources.tsx";

type CatalogEntry = ClientCatalogEntry & AppEntry;
export type DetailTransitionDirection = "next" | "prev";

/**
 * Brief head-start budget (ms) before launching the morph transition progressively.
 * On fast/cached networks the full detail finishes well within 36ms for a single-pass
 * transition; on high-RTT connections we never stall the click and immediately expand
 * the hero using in-memory list data while the detail body streams in behind the morph.
 */
const PROGRESSIVE_MORPH_BUDGET_MS = 36;

function waitBudget(ms: number): Promise<"timeout"> {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve("timeout"), ms);
  });
}

interface UseDetailNavigationOptions {
  readonly activeMacroRef: RefObject<string>;
  readonly catalogEntries: readonly CatalogEntry[];
  readonly catalogRef: RefObject<HTMLDivElement | null>;
  readonly detailId: string | null;
  readonly detailOrigin: "favorites" | null;
  readonly detailLoadFailed: string;
  readonly dispatchRoute: Dispatch<ShellAction>;
  readonly embedded: boolean;
  readonly locale: AppLocale;
  readonly markSeen: (id: string) => void;
  readonly query: string;
  readonly showToast: (text: string) => void;
}

interface UseDetailNavigationResult {
  readonly cancelPendingNavigation: () => void;
  readonly detailIdRef: RefObject<string | null>;
  readonly detailLoadErrorId: string | null;
  readonly detailReadyTick: number;
  readonly goDetail: (
    id: string,
    direction: DetailTransitionDirection,
    returnId?: string | null,
  ) => Promise<void>;
  readonly goHome: (nextMacro?: string, nextQuery?: string) => Promise<void>;
  readonly openDetail: (
    id: string,
    card: HTMLElement,
    origin?: "favorites" | null,
  ) => Promise<void>;
  readonly prepareEntry: (
    entry: AppEntry | null | undefined,
    options?: { notify?: boolean },
  ) => Promise<boolean>;
  readonly retryCurrentDetail: () => void;
  readonly transitionToCatalog: (nextRoute: RouteView, sourceId: string | null) => Promise<void>;
}

export function useDetailNavigation({
  activeMacroRef,
  catalogEntries,
  catalogRef,
  detailId,
  detailOrigin,
  detailLoadFailed,
  dispatchRoute,
  embedded,
  locale,
  markSeen,
  query,
  showToast,
}: UseDetailNavigationOptions): UseDetailNavigationResult {
  const detailIdRef = useRef(detailId);
  detailIdRef.current = detailId;
  const navigationRequestRef = useRef(0);
  const savedViewRef = useRef<{ id: string | null; top: number }>({ id: null, top: 0 });
  const openingCardRef = useRef<HTMLElement | null>(null);
  const [detailReadyTick, setDetailReadyTick] = useState(0);
  const [detailLoadErrorId, setDetailLoadErrorId] = useState<string | null>(null);

  const clearOpeningCard = useCallback(() => {
    const card = openingCardRef.current;
    if (!card) return;
    card.classList.remove("is-opening");
    card.removeAttribute("aria-busy");
    openingCardRef.current = null;
  }, []);

  const cancelPendingNavigation = useCallback(() => {
    navigationRequestRef.current += 1;
    clearOpeningCard();
    setDetailLoadErrorId(null);
  }, [clearOpeningCard]);

  const isEntryPreparedSync = useCallback((entry: AppEntry | null | undefined): boolean => {
    if (!entry) return false;
    return (
      arePacksReadySync((api) => api.packsForEntry(entry as ClientCatalogEntry)) &&
      isEntryChunksReadySync(entry)
    );
  }, []);

  const prepareEntry = useCallback(
    async (
      entry: AppEntry | null | undefined,
      { notify = true }: { notify?: boolean } = {},
    ): Promise<boolean> => {
      if (!entry) return false;
      try {
        const resources: Promise<unknown>[] = [
          loadRequiredPacks((api) => api.packsForEntry(entry as ClientCatalogEntry)),
          preloadEntryChunks(entry),
        ];
        await Promise.all(resources);
        return true;
      } catch (error) {
        console.error("Failed to prepare catalog entry", error);
        if (notify) showToast(detailLoadFailed);
        return false;
      }
    },
    [detailLoadFailed, showToast],
  );

  const attachBackgroundPrepare = useCallback(
    (entry: AppEntry, requestId: number, preparePromise: Promise<boolean>) => {
      void preparePromise.then((ok) => {
        if (requestId !== navigationRequestRef.current) return;
        if (ok) {
          setDetailLoadErrorId((currentError) => (currentError === entry.id ? null : currentError));
          setDetailReadyTick((tick) => tick + 1);
        } else {
          setDetailLoadErrorId(entry.id);
        }
      });
    },
    [],
  );

  const retryCurrentDetail = useCallback(() => {
    const id = detailIdRef.current;
    if (!id) return;
    const entry = catalogEntries.find((item) => item.id === id);
    if (!entry) return;
    const requestId = ++navigationRequestRef.current;
    setDetailLoadErrorId(null);
    const preparePromise = prepareEntry(entry, { notify: true });
    attachBackgroundPrepare(entry, requestId, preparePromise);
  }, [attachBackgroundPrepare, catalogEntries, prepareEntry]);

  const openDetail = useCallback(
    async (id: string, cardEl: HTMLElement, origin: "favorites" | null = null): Promise<void> => {
      if (openingCardRef.current) return;
      const entry = catalogEntries.find((item) => item.id === id);
      if (!entry) return;

      const requestId = ++navigationRequestRef.current;
      setDetailLoadErrorId(null);
      openingCardRef.current = cardEl;

      const preparedSync = isEntryPreparedSync(entry);
      if (!preparedSync) {
        cardEl.classList.add("is-opening");
        cardEl.setAttribute("aria-busy", "true");

        const packsReadyNow = arePacksReadySync((api) =>
          api.packsForEntry(entry as ClientCatalogEntry),
        );
        const packsPromise = packsReadyNow
          ? Promise.resolve()
          : loadRequiredPacks((api) => api.packsForEntry(entry as ClientCatalogEntry));
        const preparePromise = Promise.all([packsPromise, preloadEntryChunks(entry)])
          .then(() => true)
          .catch((error) => {
            console.error("Failed to prepare catalog entry", error);
            showToast(detailLoadFailed);
            return false;
          });

        if (!packsReadyNow) {
          try {
            await packsPromise;
          } catch {
            clearOpeningCard();
            showToast(detailLoadFailed);
            return;
          }
          if (requestId !== navigationRequestRef.current) {
            clearOpeningCard();
            return;
          }
        }

        const raceResult = await Promise.race([
          preparePromise.then((ok) => (ok ? ("ready" as const) : ("failed" as const))),
          waitBudget(PROGRESSIVE_MORPH_BUDGET_MS),
        ]);
        if (requestId !== navigationRequestRef.current) {
          clearOpeningCard();
          return;
        }
        if (raceResult === "failed") {
          clearOpeningCard();
          return;
        }
        if (raceResult === "timeout") {
          attachBackgroundPrepare(entry, requestId, preparePromise);
        }
      }

      const liveCard =
        (cardEl.isConnected ? cardEl : null) ||
        catalogRef.current?.querySelector<HTMLElement>(`.card[data-id="${id}"]`);
      if (!liveCard) {
        clearOpeningCard();
        return;
      }
      if (openingCardRef.current !== liveCard) {
        clearOpeningCard();
        openingCardRef.current = liveCard;
      }

      savedViewRef.current = { id, top: liveCard.getBoundingClientRect().top };
      const nextRoute = createInitialRouteView({
        locale,
        activeMacro: activeMacroRef.current,
        query,
        detailId: id,
        detailOrigin: origin,
        specialPage: null,
        embedded: false,
      });
      syncUrl(nextRoute);
      const commitDirect = () => {
        liveCard.style.viewTransitionName = "";
        document.documentElement.dataset.dir = "";
        flushSync(() => {
          dispatchRoute({ type: "navigate", view: nextRoute });
        });
        scrollTopInstant();
        clearOpeningCard();
        markSeen(id);
      };

      if (!canVT()) {
        commitDirect();
        return;
      }

      document.documentElement.dataset.dir = "open";
      liveCard.style.viewTransitionName = "morph";
      void liveCard.offsetWidth;
      let transition: Pick<ViewTransition, "finished">;
      try {
        transition = startSiteViewTransition(() => {
          liveCard.style.viewTransitionName = "";
          flushSync(() => {
            dispatchRoute({ type: "navigate", view: nextRoute });
          });
          scrollTopInstant();
          const hero = document.getElementById("detail-hero");
          if (hero) hero.style.viewTransitionName = "morph";
          const body = document.querySelector<HTMLElement>(".detail-body");
          if (body) body.style.viewTransitionName = "detail-body-enter";
        });
      } catch {
        commitDirect();
        return;
      }
      transition.finished.finally(() => {
        const hero = document.getElementById("detail-hero");
        if (hero) hero.style.viewTransitionName = "";
        const body = document.querySelector<HTMLElement>(".detail-body");
        if (body) body.style.viewTransitionName = "";
        document.documentElement.dataset.dir = "";
        clearOpeningCard();
        markSeen(id);
      });
    },
    [
      activeMacroRef,
      attachBackgroundPrepare,
      catalogEntries,
      catalogRef,
      clearOpeningCard,
      detailLoadFailed,
      dispatchRoute,
      isEntryPreparedSync,
      locale,
      markSeen,
      query,
      showToast,
    ],
  );

  const transitionToCatalog = useCallback(
    (nextRoute: RouteView, sourceId: string | null): Promise<void> => {
      const restore = () => {
        const card = sourceId
          ? document.querySelector<HTMLElement>(`.card[data-id="${sourceId}"]`)
          : null;
        const saved = savedViewRef.current;
        if (card && saved.id === sourceId) {
          const docTop = card.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: Math.max(0, docTop - saved.top), behavior: "instant" });
          return card;
        }
        scrollTopInstant();
        return card;
      };
      const commit = () => {
        flushSync(() => {
          dispatchRoute({ type: "navigate", view: nextRoute });
        });
        return restore();
      };
      if (!canVT()) {
        commit();
        return Promise.resolve();
      }

      document.documentElement.dataset.dir = "";
      const hero = document.getElementById("detail-hero");
      if (hero) {
        hero.style.viewTransitionName = "morph";
        void hero.offsetWidth;
      }
      let transition: Pick<ViewTransition, "finished">;
      try {
        transition = startSiteViewTransition(() => {
          const card = commit();
          if (card) card.style.viewTransitionName = "morph";
        });
      } catch {
        if (hero) hero.style.viewTransitionName = "";
        document.documentElement.dataset.dir = "";
        commit();
        return Promise.resolve();
      }
      transition.finished.finally(() => {
        const card = sourceId
          ? document.querySelector<HTMLElement>(`.card[data-id="${sourceId}"]`)
          : null;
        if (card) card.style.viewTransitionName = "";
        document.documentElement.dataset.dir = "";
      });
      return transition.finished.catch(() => {});
    },
    [dispatchRoute],
  );

  const goHome = useCallback(
    (nextMacro: string = activeMacroRef.current, nextQuery: string = query): Promise<void> => {
      cancelPendingNavigation();
      const id = detailIdRef.current;
      const nextRoute = createInitialRouteView({
        locale,
        activeMacro: nextMacro,
        query: nextQuery,
        detailId: null,
        specialPage: detailOrigin,
        embedded: false,
      });
      syncUrl(nextRoute);
      return transitionToCatalog(nextRoute, id);
    },
    [activeMacroRef, cancelPendingNavigation, detailOrigin, locale, query, transitionToCatalog],
  );

  const goDetail = useCallback(
    async (
      id: string,
      direction: DetailTransitionDirection,
      returnId: string | null = null,
    ): Promise<void> => {
      if (id === detailIdRef.current) return;
      const entry = catalogEntries.find((item) => item.id === id);
      if (!entry) return;

      const requestId = ++navigationRequestRef.current;
      setDetailLoadErrorId(null);

      if (!isEntryPreparedSync(entry)) {
        const packsReadyNow = arePacksReadySync((api) =>
          api.packsForEntry(entry as ClientCatalogEntry),
        );
        const packsPromise = packsReadyNow
          ? Promise.resolve()
          : loadRequiredPacks((api) => api.packsForEntry(entry as ClientCatalogEntry));
        const preparePromise = Promise.all([packsPromise, preloadEntryChunks(entry)])
          .then(() => true)
          .catch((error) => {
            console.error("Failed to prepare catalog entry", error);
            showToast(detailLoadFailed);
            return false;
          });

        if (!packsReadyNow) {
          try {
            await packsPromise;
          } catch {
            showToast(detailLoadFailed);
            return;
          }
          if (requestId !== navigationRequestRef.current) return;
        }

        const raceResult = await Promise.race([
          preparePromise.then((ok) => (ok ? ("ready" as const) : ("failed" as const))),
          waitBudget(PROGRESSIVE_MORPH_BUDGET_MS),
        ]);
        if (requestId !== navigationRequestRef.current) return;
        if (raceResult === "failed") return;
        if (raceResult === "timeout") {
          attachBackgroundPrepare(entry, requestId, preparePromise);
        }
      }

      markSeen(id);
      const validReturnId = returnId && hasClientEntry(returnId) ? returnId : null;
      const nextRoute = createInitialRouteView({
        locale,
        activeMacro: activeMacroRef.current,
        query,
        detailId: id,
        detailOrigin,
        detailReturnId: validReturnId,
        specialPage: null,
        embedded,
      });
      syncUrl(nextRoute);
      if (!canVT()) {
        flushSync(() => {
          dispatchRoute({ type: "navigate", view: nextRoute });
        });
        scrollTopInstant();
        return;
      }

      document.documentElement.dataset.dir = direction;
      if (detailIdRef.current) scrollTopInstant();
      const body = document.querySelector<HTMLElement>(".detail-body");
      if (body) body.style.viewTransitionName = "detail-body";
      let transition: Pick<ViewTransition, "finished">;
      try {
        transition = startSiteViewTransition(() => {
          flushSync(() => {
            dispatchRoute({ type: "navigate", view: nextRoute });
          });
          scrollTopInstant();
          const nextBody = document.querySelector<HTMLElement>(".detail-body");
          if (nextBody) nextBody.style.viewTransitionName = "detail-body";
        });
      } catch {
        if (body) body.style.viewTransitionName = "";
        document.documentElement.dataset.dir = "";
        flushSync(() => {
          dispatchRoute({ type: "navigate", view: nextRoute });
        });
        scrollTopInstant();
        return;
      }
      transition.finished.finally(() => {
        const nextBody = document.querySelector<HTMLElement>(".detail-body");
        if (nextBody) nextBody.style.viewTransitionName = "";
        document.documentElement.dataset.dir = "";
      });
    },
    [
      activeMacroRef,
      attachBackgroundPrepare,
      catalogEntries,
      detailLoadFailed,
      detailOrigin,
      dispatchRoute,
      embedded,
      isEntryPreparedSync,
      locale,
      markSeen,
      query,
      showToast,
    ],
  );

  return {
    cancelPendingNavigation,
    detailIdRef,
    detailLoadErrorId,
    detailReadyTick,
    goDetail,
    goHome,
    openDetail,
    prepareEntry,
    retryCurrentDetail,
    transitionToCatalog,
  };
}
