import { useReducer } from "react";
import type { AppLocale, SpecialPage } from "../../app-types";
import {
  antiAiFlavorPath,
  changelogPath,
  favoritesPath,
  labPath,
  macroZhFromId,
  macroZhFromPathname,
  practicePath,
  skillPath,
} from "../../routes.ts";

export type RouteView =
  | {
      readonly kind: "catalog";
      readonly locale: AppLocale;
      readonly activeMacro: string;
      readonly query: string;
      readonly embedded: false;
      readonly detailId: null;
      readonly detailOrigin: null;
      readonly detailReturnId: null;
      readonly specialPage: null;
    }
  | {
      readonly kind: "detail";
      readonly locale: AppLocale;
      readonly activeMacro: string;
      readonly query: string;
      readonly embedded: boolean;
      readonly detailId: string;
      readonly detailOrigin: "favorites" | null;
      readonly detailReturnId: string | null;
      readonly specialPage: null;
    }
  | {
      readonly kind: "special";
      readonly locale: AppLocale;
      readonly activeMacro: string;
      readonly query: string;
      readonly embedded: false;
      readonly detailId: null;
      readonly detailOrigin: null;
      readonly detailReturnId: null;
      readonly specialPage: SpecialPage;
    };

export type ShellState = RouteView;
export type ShellAction = { readonly type: "navigate"; readonly view: ShellState };

export function shellReducer(_current: ShellState, action: ShellAction): ShellState {
  return action.view;
}

export interface InitialRouteView {
  readonly locale: AppLocale;
  readonly activeMacro: string;
  readonly query: string;
  readonly detailId: string | null;
  readonly detailOrigin?: "favorites" | null;
  readonly detailReturnId?: string | null;
  readonly specialPage: SpecialPage | null;
  readonly embedded: boolean;
}

export function createInitialRouteView({
  locale,
  activeMacro,
  query,
  detailId,
  detailOrigin = null,
  detailReturnId = null,
  specialPage,
  embedded,
}: InitialRouteView): RouteView {
  if (detailId) {
    return {
      kind: "detail",
      locale,
      activeMacro,
      query,
      embedded,
      detailId,
      detailOrigin,
      detailReturnId,
      specialPage: null,
    };
  }
  if (specialPage) {
    return {
      kind: "special",
      locale,
      activeMacro,
      query,
      embedded: false,
      detailId: null,
      detailOrigin: null,
      detailReturnId: null,
      specialPage,
    };
  }
  return {
    kind: "catalog",
    locale,
    activeMacro,
    query,
    embedded: false,
    detailId: null,
    detailOrigin: null,
    detailReturnId: null,
    specialPage: null,
  };
}

export interface RouteLocationInput {
  readonly pathname: string;
  readonly search: string;
  readonly historyState: unknown;
  readonly fallbackMacro: string;
  readonly entryIdFromPathname: (pathname: string) => string | null;
  readonly isEntryId: (id: string) => boolean;
}

function localeFromPathname(pathname: string): AppLocale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "zh";
}

function routeHistoryState(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" ? (value as Record<string, unknown>) : {};
}

export function routeViewFromLocation({
  pathname,
  search,
  historyState,
  fallbackMacro,
  entryIdFromPathname,
  isEntryId,
}: RouteLocationInput): RouteView {
  const locale = localeFromPathname(pathname);
  const searchParams = new URLSearchParams(search);
  const query = searchParams.get("q") || "";
  const state = routeHistoryState(historyState);
  const detailId = entryIdFromPathname(pathname);
  const specialPage =
    pathname === practicePath(locale)
      ? "practice"
      : pathname === antiAiFlavorPath(locale)
        ? "anti-ai-flavor"
        : pathname === labPath(locale)
          ? "lab"
          : pathname === skillPath(locale)
            ? "skill"
            : pathname === favoritesPath(locale)
              ? "favorites"
              : pathname === changelogPath(locale)
                ? "changelog"
                : null;
  const stateMacro = typeof state.listTab === "string" ? macroZhFromId(state.listTab) : null;
  const activeMacro =
    (detailId || specialPage ? stateMacro : macroZhFromPathname(pathname)) || fallbackMacro;

  if (detailId) {
    const detailFrom = typeof state.detailFrom === "string" ? state.detailFrom : null;
    return createInitialRouteView({
      locale,
      activeMacro,
      query,
      detailId,
      detailOrigin: state.detailOrigin === "favorites" ? "favorites" : null,
      detailReturnId:
        detailFrom && detailFrom !== detailId && isEntryId(detailFrom) ? detailFrom : null,
      specialPage: null,
      embedded: searchParams.get("embed") === "1",
    });
  }
  return createInitialRouteView({
    locale,
    activeMacro,
    query,
    detailId: null,
    detailOrigin: null,
    specialPage,
    embedded: false,
  });
}

export function useShellState(initialView: ShellState) {
  return useReducer(shellReducer, initialView);
}
