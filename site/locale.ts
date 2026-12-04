/** Locale primitives shared by App Router, middleware-adjacent helpers, and SEO. */
import type { Locale } from "../src/content/model/types.ts";

export type { Locale } from "../src/content/model/types.ts";

export const SUPPORTED_LOCALES = ["zh", "en"] as const;

export const DEFAULT_LOCALE = "zh";
export const LOCALE_COOKIE = "vibehub-locale";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

const LOCALE_SET: ReadonlySet<string> = new Set(SUPPORTED_LOCALES);

export const LOCALE_META = {
  zh: { htmlLang: "zh-CN", ogLocale: "zh_CN" },
  en: { htmlLang: "en-US", ogLocale: "en_US" },
} satisfies Record<Locale, { htmlLang: string; ogLocale: string }>;

export function isLocale(value: unknown): value is Locale {
  return LOCALE_SET.has(String(value ?? ""));
}

export function normalizeLocale(value: unknown): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

export function localePreferenceCookie(locale: unknown): string {
  return `${LOCALE_COOKIE}=${normalizeLocale(locale)}; Max-Age=${LOCALE_COOKIE_MAX_AGE}; Path=/; SameSite=Lax`;
}

/** Public Chinese URLs are unprefixed; English URLs are rooted at /en. */
export function localePath(pathname: unknown = "/", locale: unknown = DEFAULT_LOCALE): string {
  const safeLocale = normalizeLocale(locale);
  const rawPath = String(pathname || "/");
  const path = rawPath.startsWith("/") ? rawPath : `/${rawPath}`;
  const barePath = stripLocalePrefix(path).pathname;
  if (safeLocale === DEFAULT_LOCALE) return barePath;
  return barePath === "/" ? `/${safeLocale}` : `/${safeLocale}${barePath}`;
}

export interface LocalePathParts {
  locale: Locale;
  pathname: string;
  prefixed: boolean;
}

export function stripLocalePrefix(pathname: unknown = "/"): LocalePathParts {
  const path = String(pathname || "/");
  const match = path.match(/^\/(zh|en)(?=\/|$)/);
  if (!match || !isLocale(match[1])) {
    return { locale: DEFAULT_LOCALE, pathname: path || "/", prefixed: false };
  }
  const rest = path.slice(match[0].length) || "/";
  return { locale: match[1], pathname: rest, prefixed: true };
}
