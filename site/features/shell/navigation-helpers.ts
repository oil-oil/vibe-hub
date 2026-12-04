import {
  canStartSiteViewTransition as canVT,
  startSiteViewTransition,
} from "../../view-transition.ts";
import { flushSync } from "react-dom";
import {
  antiAiFlavorPath,
  changelogPath,
  entryPath,
  favoritesPath,
  labPath,
  listPathForMacro,
  macroIdFromZh,
  macroZhFromId,
  practicePath,
  skillPath,
} from "../../routes";
import type { RouteView } from "./use-shell-state.ts";

export { canStartSiteViewTransition as canVT } from "../../view-transition.ts";

export function scrollTopInstant(): void {
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}

export function runViewTransition(fn: () => void, fx?: string): void {
  if (!canVT()) {
    flushSync(fn);
    return;
  }
  if (fx) document.documentElement.dataset.fx = fx;
  const transition = startSiteViewTransition(() => flushSync(fn));
  transition.finished.finally(() => {
    if (fx) document.documentElement.dataset.fx = "";
  });
}

/* 单语言路由：默认列表 /，其它大类 /topics/:macro，详情 /:id。 */
export function macroFromParam(param: string | null | undefined): string | null {
  return param ? macroZhFromId(param) : null;
}

export function macroToParam(value: string): string {
  return macroIdFromZh(value);
}

export function syncUrl(
  view: RouteView,
  state: Record<string, unknown> = {},
  { replace = false }: { replace?: boolean } = {},
): void {
  if (typeof window === "undefined") return;
  const restState: Record<string, unknown> = {};
  Object.entries(state).forEach(([key, value]) => {
    if (key !== "detailFrom" && key !== "detailOrigin" && key !== "listTab") {
      restState[key] = value;
    }
  });
  const params = new URLSearchParams();
  if (view.query.trim()) params.set("q", view.query);
  let pathname: string;
  if (view.kind === "detail") {
    pathname = entryPath(view.detailId, view.locale);
    if (view.embedded) params.set("embed", "1");
  } else if (view.kind === "special") {
    pathname =
      view.specialPage === "practice"
        ? practicePath(view.locale)
        : view.specialPage === "anti-ai-flavor"
          ? antiAiFlavorPath(view.locale)
          : view.specialPage === "lab"
            ? labPath(view.locale)
            : view.specialPage === "favorites"
              ? favoritesPath(view.locale)
              : view.specialPage === "changelog"
                ? changelogPath(view.locale)
                : skillPath(view.locale);
  } else {
    pathname = listPathForMacro(macroToParam(view.activeMacro), view.locale);
  }
  const query = params.toString();
  const url = query ? `${pathname}?${query}` : pathname;
  if (`${window.location.pathname}${window.location.search}` !== url) {
    window.history[replace ? "replaceState" : "pushState"](
      {
        ...restState,
        listTab: macroToParam(view.activeMacro),
        ...(view.kind === "detail" && view.detailReturnId
          ? { detailFrom: view.detailReturnId }
          : {}),
        ...(view.kind === "detail" && view.detailOrigin ? { detailOrigin: view.detailOrigin } : {}),
      },
      "",
      url,
    );
  }
}
