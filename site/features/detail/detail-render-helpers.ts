import type { AppEntry, AppLocale } from "../../app-types";
import { getClientEntry, hasClientEntry } from "../../catalog/client-catalog.ts";
import type { UsageItem } from "../../../src/content/model/types.ts";
import { renderMockSource } from "../../catalog/render-mock-source.ts";
import { entryPath } from "../../routes.ts";
import { styleIconify } from "../../style-icons.ts";

const DEMO_HTML_CACHE = new Map<string, string>();

export function entryIdFromPathname(pathname: string): string | null {
  const segments = String(pathname || "")
    .split("/")
    .filter(Boolean);
  if (segments[0] === "topics" || segments[0] === "vibehub-skill") return null;
  const candidate = segments[0] === "zh" || segments[0] === "en" ? segments[1] : segments[0];
  return candidate && hasClientEntry(candidate) ? candidate : null;
}

function displayNameKey(value: string | null | undefined): string {
  return String(value || "")
    .normalize("NFKC")
    .trim()
    .replace(/\s+/g, " ")
    .toLocaleLowerCase("en-US");
}

export function namesMatch(
  left: string | null | undefined,
  right: string | null | undefined,
): boolean {
  return Boolean(left && right) && displayNameKey(left) === displayNameKey(right);
}

/* {c:组件id} → 可访问、可直达的站内术语链接 */
export function richText(t: string, locale: AppLocale = "zh"): string {
  const linked = String(t || "").replace(/\{c:([\w-]+)\}/g, (_, id) => {
    const entry = getClientEntry(id);
    if (!entry) return id;
    const main = locale === "en" ? entry.name : entry.cn;
    const sub = locale === "en" || namesMatch(main, entry.name) ? "" : entry.name;
    const secondary = sub ? ` <b>${sub}</b>` : "";
    return `<a class="c-ref c-link" href="${entryPath(id, locale)}" data-ref="${id}" aria-label="${main}${sub ? ` ${sub}` : ""}">${main}${secondary}</a>`;
  });
  return linked.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
}

function usageItem(
  item: UsageItem,
  locale: AppLocale,
  useStyleIcons = false,
  usageMocks?: Readonly<Record<string, string>>,
): string {
  const itemClass = item.m ? ' class="has-usage-mock"' : "";
  const html = `<li${itemClass}><div class="usage-text">${richText(item.t, locale)}</div>${renderMockSource(item.m ? usageMocks?.[item.m] : undefined, item.bad, item.t, locale)}</li>`;
  return useStyleIcons ? styleIconify(html) : html;
}

export function usageItems(
  items: readonly UsageItem[],
  locale: AppLocale,
  useStyleIcons = false,
  usageMocks?: Readonly<Record<string, string>>,
): string {
  const seenMocks = new Set<string>();
  return items
    .map((item) => {
      const mock = item.m && !seenMocks.has(item.m) ? item.m : undefined;
      if (item.m) seenMocks.add(item.m);
      return usageItem(
        { ...item, ...(mock ? { m: mock } : {}) },
        locale,
        useStyleIcons,
        usageMocks,
      );
    })
    .join("");
}

function deferListPreviewImages(html: string): string {
  if (!html.includes("<img")) return html;
  return html.replace(/<img\b([^>]*)>/gi, (match, attrs: string) => {
    let nextAttrs = attrs;
    if (!/\bloading\s*=/i.test(nextAttrs)) nextAttrs += ' loading="lazy"';
    if (!/\bdecoding\s*=/i.test(nextAttrs)) nextAttrs += ' decoding="async"';
    if (!/\bfetchpriority\s*=/i.test(nextAttrs)) nextAttrs += ' fetchpriority="low"';
    return `<img${nextAttrs}>`;
  });
}

export function renderDemo(c: AppEntry, isDetail: boolean, isEn: boolean): string {
  const hasDetailDemo = Boolean(isEn ? c.en?.demoDetail || c.demoDetail : c.demoDetail);
  const cacheKey = `${c.id}|${isDetail ? (hasDetailDemo ? "d1" : "d0") : "l"}|${isEn ? "en" : "zh"}`;
  const cached = DEMO_HTML_CACHE.get(cacheKey);
  if (cached !== undefined) return cached;

  let html: string;
  if (isEn) {
    if (isDetail) html = c.en?.demoDetail || c.demoDetail || c.en?.demo || c.demo || "";
    else html = c.en?.demo || c.demo || "";
  } else {
    html = (isDetail && c.demoDetail) || c.demo || "";
  }
  const iconified = c.cat === "设计风格" ? styleIconify(html) : html;
  const result = isDetail ? iconified : deferListPreviewImages(iconified);
  DEMO_HTML_CACHE.set(cacheKey, result);
  return result;
}

export const FULL_PAGE_SCENE_CATEGORIES = new Set(["官网区块", "页面布局", "设计风格"]);

export { clampMetadata } from "../../metadata-text.ts";
