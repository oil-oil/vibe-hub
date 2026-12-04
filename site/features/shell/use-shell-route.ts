import { useEffect, useRef } from "react";
import type { SiteAppProps } from "../../app-types";
import { MACRO_GROUPS } from "../../catalog/config.ts";
import { hasClientEntry } from "../../catalog/client-catalog.ts";
import { entryIdFromPathname } from "../detail/detail-render-helpers.ts";
import { macroFromParam } from "./navigation-helpers.ts";
import { createInitialRouteView, routeViewFromLocation, useShellState } from "./use-shell-state.ts";

export function useShellRoute({
  locale: initialLocale,
  initialId,
  initialTab,
  initialQuery = "",
  initialSpecialPage = null,
  initialEmbed = false,
}: SiteAppProps) {
  const safeInitialQuery = typeof initialQuery === "string" ? initialQuery : "";
  const initialMacro = macroFromParam(initialTab) || MACRO_GROUPS[0].zh;
  const [routeView, dispatchRoute] = useShellState(
    createInitialRouteView({
      locale: initialLocale === "en" ? "en" : "zh",
      activeMacro: initialMacro,
      query: safeInitialQuery,
      detailId: initialId && hasClientEntry(initialId) ? initialId : null,
      specialPage:
        initialSpecialPage === "skill" ||
        initialSpecialPage === "lab" ||
        initialSpecialPage === "practice" ||
        initialSpecialPage === "anti-ai-flavor" ||
        initialSpecialPage === "favorites" ||
        initialSpecialPage === "changelog"
          ? initialSpecialPage
          : null,
      embedded: Boolean(initialEmbed && initialId),
    }),
  );
  const routeViewRef = useRef(routeView);
  routeViewRef.current = routeView;
  const initialQueryRef = useRef(safeInitialQuery);
  const initialSpecialPageRef = useRef(routeView.specialPage);

  useEffect(() => {
    const routeFromUrl = routeViewFromLocation({
      pathname: window.location.pathname,
      search: window.location.search,
      historyState: window.history.state,
      fallbackMacro: initialMacro,
      entryIdFromPathname,
      isEntryId: hasClientEntry,
    });
    initialQueryRef.current = routeFromUrl.query;
    initialSpecialPageRef.current = routeFromUrl.specialPage;
    dispatchRoute({ type: "navigate", view: routeFromUrl });
  }, [dispatchRoute, initialMacro]);

  return { routeView, dispatchRoute, routeViewRef, initialQueryRef, initialSpecialPageRef };
}
