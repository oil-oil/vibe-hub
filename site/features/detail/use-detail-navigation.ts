"use client";

import { startSiteViewTransition } from "../../view-transition.ts";
import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import type { Dispatch, RefObject } from "react";
import { flushSync } from "react-dom";
import {
  getClientEntry,
  hasClientEntry,
  type ClientCatalogEntry,
} from "../../catalog/client-catalog.ts";
import type { AppEntry, AppLocale } from "../../app-types.ts";
import { canVT, scrollTopInstant, syncUrl } from "../shell/navigation-helpers.ts";
import {
  createInitialRouteView,
  type RouteView,
  type ShellAction,
} from "../shell/use-shell-state.ts";
import { loadRequiredPacks } from "../shell/style-resources.ts";
import { preloadEntryChunks } from "./detail-resources.tsx";

type CatalogEntry = ClientCatalogEntry & AppEntry;
export type DetailTransitionDirection = "next" | "prev";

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
  const committedEntriesRef = useRef(catalogEntries);
  const catalogCommitWaitersRef = useRef(new Map<CatalogEntry, Set<() => void>>());

  useLayoutEffect(() => {
    committedEntriesRef.current = catalogEntries;
    catalogEntries.forEach((entry) => {
      const waiters = catalogCommitWaitersRef.current.get(entry);
      if (!waiters) return;
      catalogCommitWaitersRef.current.delete(entry);
      waiters.forEach((resolve) => resolve());
    });
  }, [catalogEntries]);

  useEffect(
    () => () => {
      catalogCommitWaitersRef.current.forEach((waiters) => {
        waiters.forEach((resolve) => resolve());
      });
      catalogCommitWaitersRef.current.clear();
    },
    [],
  );

  const waitForCatalogCommit = useCallback((entry: CatalogEntry): Promise<void> => {
    if (committedEntriesRef.current.includes(entry)) return Promise.resolve();
    return new Promise((resolve) => {
      const waiters = catalogCommitWaitersRef.current.get(entry) || new Set<() => void>();
      waiters.add(resolve);
      catalogCommitWaitersRef.current.set(entry, waiters);
    });
  }, []);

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
  }, [clearOpeningCard]);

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

  const openDetail = useCallback(
    async (id: string, cardEl: HTMLElement, origin: "favorites" | null = null): Promise<void> => {
      if (openingCardRef.current) return;
      const requestId = ++navigationRequestRef.current;
      openingCardRef.current = cardEl;
      cardEl.classList.add("is-opening");
      cardEl.setAttribute("aria-busy", "true");
      const entry = catalogEntries.find((item) => item.id === id);
      if (!(await prepareEntry(entry)) || requestId !== navigationRequestRef.current) {
        clearOpeningCard();
        return;
      }

      const preparedEntry = getClientEntry(id) as CatalogEntry | null;
      if (preparedEntry && preparedEntry !== entry) {
        await waitForCatalogCommit(preparedEntry);
        if (requestId !== navigationRequestRef.current) {
          clearOpeningCard();
          return;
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
        liveCard.classList.add("is-opening");
        liveCard.setAttribute("aria-busy", "true");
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
      catalogEntries,
      catalogRef,
      clearOpeningCard,
      dispatchRoute,
      locale,
      markSeen,
      prepareEntry,
      query,
      waitForCatalogCommit,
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
      const requestId = ++navigationRequestRef.current;
      const entry = catalogEntries.find((item) => item.id === id);
      if (!(await prepareEntry(entry)) || requestId !== navigationRequestRef.current) return;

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
      catalogEntries,
      detailOrigin,
      dispatchRoute,
      embedded,
      locale,
      markSeen,
      prepareEntry,
      query,
    ],
  );

  return {
    cancelPendingNavigation,
    detailIdRef,
    goDetail,
    goHome,
    openDetail,
    prepareEntry,
    transitionToCatalog,
  };
}
