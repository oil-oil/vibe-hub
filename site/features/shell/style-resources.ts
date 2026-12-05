import type { StylePackApi } from "../../app-types";
import { THEMES, themeVariables } from "../../themes.ts";

/*
 * 样式包用动态 import，避免 design/git 等 CSS 挂进 SiteApp 主图。
 * layout 已静态注入 frontend，这里标记为已加载。
 * 已加载的 pack 走同步短路，避免点卡片时多余 await 空一拍。
 */
let stylePackApi: StylePackApi | null = null;
let stylePackApiPromise: Promise<StylePackApi> | null = null;

export function loadStylePackApi(): Promise<StylePackApi> {
  if (stylePackApi) return Promise.resolve(stylePackApi);
  if (!stylePackApiPromise) {
    stylePackApiPromise = import("../../styles/style-packs.ts")
      .then((mod) => {
        mod.markStylePackLoaded("frontend");
        stylePackApi = mod;
        return mod;
      })
      .catch((error: unknown) => {
        stylePackApiPromise = null;
        throw error;
      });
  }
  return stylePackApiPromise;
}

export function loadRequiredPacks(select: (api: StylePackApi) => readonly string[]): Promise<void> {
  const run = (api: StylePackApi): Promise<void> => {
    const packs = select(api);
    if (api.areStylePacksReady(packs)) return Promise.resolve();
    return api.ensureStylePacks(packs);
  };
  if (stylePackApi) return run(stylePackApi);
  return loadStylePackApi().then(run);
}

/** Synchronous check for already-loaded style packs; avoids microtask hops on hot card clicks. */
export function arePacksReadySync(select: (api: StylePackApi) => readonly string[]): boolean {
  if (!stylePackApi) return false;
  return stylePackApi.areStylePacksReady(select(stylePackApi));
}

export function ensurePacks(select: (api: StylePackApi) => readonly string[]): Promise<void> {
  return loadRequiredPacks(select).catch(() => {});
}

export function applyThemeVariables(theme: (typeof THEMES)[number]): void {
  const style = document.documentElement.style;
  Object.entries(themeVariables(theme)).forEach(([key, value]) => style.setProperty(key, value));
}

export function prefetchStylePacks(packIds: readonly string[]): void {
  loadStylePackApi()
    .then((api) => api.prefetchStylePacks(packIds))
    .catch(() => {});
}
