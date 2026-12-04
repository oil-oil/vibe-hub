import { startSiteViewTransition } from "../../view-transition.ts";
import {
  useEffect,
  useRef,
  type Dispatch,
  type MutableRefObject,
  type RefObject,
  type SetStateAction,
} from "react";
import { flushSync } from "react-dom";
import type { AppEntry } from "../../app-types";
import { hasClientEntry } from "../../catalog/client-catalog.ts";
import { entryIdFromPathname } from "../detail/detail-render-helpers.ts";
import type { DetailTransitionDirection } from "../detail/use-detail-navigation.ts";
import { ensurePacks } from "./style-resources.ts";
import { canVT, scrollTopInstant, syncUrl } from "./navigation-helpers.ts";
import { routeViewFromLocation, type RouteView } from "./use-shell-state.ts";

export function usePopNavigation({
  activeMacroRef,
  cancelPendingNavigation,
  catalogEntriesRef,
  detailIdRef,
  dispatchRoute,
  popDirectionRef,
  prepareEntry,
  requestRef,
  routeViewRef,
  setActiveCat,
  transitionToCatalog,
}: {
  readonly activeMacroRef: MutableRefObject<string>;
  readonly cancelPendingNavigation: () => void;
  readonly catalogEntriesRef: MutableRefObject<readonly AppEntry[]>;
  readonly detailIdRef: RefObject<string | null>;
  readonly dispatchRoute: Dispatch<{ type: "navigate"; view: RouteView }>;
  readonly popDirectionRef: MutableRefObject<DetailTransitionDirection | "">;
  readonly prepareEntry: (
    entry: AppEntry | null | undefined,
    options?: { notify?: boolean },
  ) => Promise<boolean>;
  readonly requestRef: MutableRefObject<number>;
  readonly routeViewRef: MutableRefObject<RouteView>;
  readonly setActiveCat: Dispatch<SetStateAction<string | null>>;
  readonly transitionToCatalog: (view: RouteView, fromId: string | null) => Promise<void>;
}): void {
  const popNavigationRequestRef = useRef(0);

  useEffect(() => {
    function onPop() {
      cancelPendingNavigation();
      requestRef.current += 1;
      const historyState =
        window.history.state && typeof window.history.state === "object"
          ? (window.history.state as Record<string, unknown>)
          : null;
      if (
        historyState?.aifCatalogPath === window.location.pathname &&
        window.location.hash === ""
      ) {
        return;
      }
      cancelPendingNavigation();
      const requestId = ++popNavigationRequestRef.current;
      const expectedLocation = `${window.location.pathname}${window.location.search}`;
      const nextRoute = routeViewFromLocation({
        pathname: window.location.pathname,
        search: window.location.search,
        historyState: window.history.state,
        fallbackMacro: activeMacroRef.current,
        entryIdFromPathname,
        isEntryId: hasClientEntry,
      });
      const { detailId: id, specialPage: nextSpecialPage, activeMacro: nextMacro } = nextRoute;
      const direction = popDirectionRef.current;
      popDirectionRef.current = "";
      const commit = () => {
        flushSync(() => {
          dispatchRoute({ type: "navigate", view: nextRoute });
          setActiveCat(null);
        });
        scrollTopInstant();
      };
      const warm = (async () => {
        if (nextSpecialPage) {
          await ensurePacks((api) => api.packsForSpecialPage(nextSpecialPage));
        } else if (id) {
          const entry = catalogEntriesRef.current.find((item) => item.id === id);
          return prepareEntry(entry);
        } else {
          await ensurePacks((api) => api.packsForMacro(nextMacro));
        }
        return true;
      })();
      warm.then((ready) => {
        if (
          requestId !== popNavigationRequestRef.current ||
          `${window.location.pathname}${window.location.search}` !== expectedLocation
        ) {
          return;
        }
        if (ready === false) {
          syncUrl(routeViewRef.current);
          return;
        }
        if (nextRoute.kind === "catalog" && detailIdRef.current) {
          void transitionToCatalog(nextRoute, detailIdRef.current);
          return;
        }
        if (!id || !detailIdRef.current || id === detailIdRef.current || !canVT()) {
          commit();
          return;
        }
        const currentIndex = catalogEntriesRef.current.findIndex(
          (c) => c.id === detailIdRef.current,
        );
        const targetIndex = catalogEntriesRef.current.findIndex((c) => c.id === id);
        document.documentElement.dataset.dir =
          direction || (targetIndex > currentIndex ? "next" : "prev");
        const body = document.querySelector<HTMLElement>(".detail-body");
        if (body) body.style.viewTransitionName = "detail-body";
        const transition = startSiteViewTransition(() => {
          commit();
          const nextBody = document.querySelector<HTMLElement>(".detail-body");
          if (nextBody) nextBody.style.viewTransitionName = "detail-body";
        });
        transition.finished.finally(() => {
          const nextBody = document.querySelector<HTMLElement>(".detail-body");
          if (nextBody) nextBody.style.viewTransitionName = "";
          document.documentElement.dataset.dir = "";
        });
      });
    }
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [
    activeMacroRef,
    cancelPendingNavigation,
    catalogEntriesRef,
    detailIdRef,
    dispatchRoute,
    popDirectionRef,
    prepareEntry,
    requestRef,
    routeViewRef,
    setActiveCat,
    transitionToCatalog,
  ]);
}
