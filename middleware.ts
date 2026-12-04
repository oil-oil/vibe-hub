import { NextResponse, type NextRequest } from "next/server";
import { ROUTE_ENTRY_IDS } from "./site/catalog/generated/route-ids.ts";
import { isLocale, LOCALE_COOKIE } from "./site/locale";
import { listPathForMacro, SPECIAL_ROOT_SEGMENTS } from "./site/routes.ts";
import { getCanonicalSiteOrigin, getRedirectAliasHost } from "./site/site-config.ts";
import { MACRO_IDS, type Locale } from "./src/content/model/types.ts";

const MACRO_ID_SET = new Set<string>(MACRO_IDS);
const ENTRY_IDS: ReadonlySet<string> = new Set(ROUTE_ENTRY_IDS);
const SPECIAL_PAGE_IDS: ReadonlySet<string> = new Set(SPECIAL_ROOT_SEGMENTS);
const PUBLIC_FILE = /\.[^/]+$/;

function redirectCanonicalHost(req: NextRequest): NextResponse | null {
  const canonicalUrl = new URL(getCanonicalSiteOrigin());
  const aliasHost = getRedirectAliasHost(canonicalUrl.hostname);
  const forwardedHost = req.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const requestHost = forwardedHost || req.headers.get("host") || req.nextUrl.hostname;
  const hostname = requestHost.replace(/:\d+$/, "").toLowerCase();
  if (!aliasHost || hostname !== aliasHost) return null;
  const target = req.nextUrl.clone();
  target.protocol = canonicalUrl.protocol;
  target.hostname = canonicalUrl.hostname;
  target.port = canonicalUrl.port;
  return NextResponse.redirect(target, 308);
}

function redirect(
  req: NextRequest,
  pathname: string,
  { removeTab = false }: { removeTab?: boolean } = {},
): NextResponse {
  const target = req.nextUrl.clone();
  target.pathname = pathname;
  if (removeTab) target.searchParams.delete("tab");
  return NextResponse.redirect(target);
}

function localeFromAcceptLanguage(value: string | null): Locale | null {
  if (!value) return null;
  const languages = value
    .split(",")
    .map((part, index) => {
      const [tag, ...parameters] = part.trim().toLowerCase().split(";");
      const qualityParameter = parameters.find((parameter) => parameter.trim().startsWith("q="));
      const quality = qualityParameter ? Number.parseFloat(qualityParameter.trim().slice(2)) : 1;
      return {
        index,
        quality: Number.isFinite(quality) ? quality : 0,
        tag,
      };
    })
    .filter(({ quality, tag }) => quality > 0 && tag && tag !== "*")
    .sort((a, b) => b.quality - a.quality || a.index - b.index);

  for (const { tag } of languages) {
    if (!tag) continue;
    if (tag === "zh" || tag.startsWith("zh-")) return "zh";
    if (tag === "en" || tag.startsWith("en-")) return "en";
  }
  /* English is the fallback for browsers whose language is not available. */
  return languages.length ? "en" : null;
}

function preferredRootLocale(req: NextRequest): Locale | null {
  const savedLocale = req.cookies.get(LOCALE_COOKIE)?.value;
  if (isLocale(savedLocale)) return savedLocale;
  return localeFromAcceptLanguage(req.headers.get("accept-language"));
}

function redirectRootForLocale(req: NextRequest): NextResponse | null {
  if (preferredRootLocale(req) !== "en") return null;
  const response = redirect(req, "/en");
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}

function withEmbedRobots(response: NextResponse, searchParams: URLSearchParams): NextResponse {
  if (searchParams.get("embed") === "1") {
    response.headers.set("X-Robots-Tag", "noindex, follow");
  }
  return response;
}

function continueWithLocale(req: NextRequest, locale: Locale): NextResponse {
  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("x-vibehub-locale", locale);
  requestHeaders.set("x-vibehub-path", req.nextUrl.pathname);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

function isUnknownDetailPath(pathname: string): boolean {
  const match = pathname.match(/^\/([^/]+)\/?$/);
  const id = match?.[1];
  return Boolean(id && !SPECIAL_PAGE_IDS.has(id) && !ENTRY_IDS.has(id));
}

function globalNotFound(req: NextRequest, locale: Locale, path: string): NextResponse {
  const target = req.nextUrl.clone();
  /* Three segments intentionally do not match the [locale]/[id] route. */
  target.pathname = "/__vibehub-not-found__/missing/route";
  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("x-vibehub-locale", locale);
  requestHeaders.set("x-vibehub-path", path);
  return NextResponse.rewrite(target, { request: { headers: requestHeaders } });
}

function legacyEntry(pathname: string): string | null {
  return pathname.match(/^\/c\/([\w-]+)\/?$/)?.[1] || null;
}

function canonicalMacroId(value: string | null): string | null {
  if (!value) return null;
  if (value === "ai-tools") return "ai";
  return MACRO_ID_SET.has(value) ? value : null;
}

/**
 * Public routing policy:
 * - zh has no prefix; /zh/* is normalized away.
 * - en keeps /en/*.
 * - unprefixed content requests are internally rewritten to /zh/*.
 * - only the unprefixed home negotiates a first-visit locale.
 * Explicit locale URLs always win over saved and browser preferences.
 */
export function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;
  const hostRedirect = redirectCanonicalHost(req);
  if (hostRedirect) return hostRedirect;
  /* `/api` is a published glossary slug; only API subpaths bypass locale routing. */
  if (pathname.startsWith("/api/")) return NextResponse.next();
  if (PUBLIC_FILE.test(pathname)) return NextResponse.next();

  if (pathname === "/") {
    const localeRedirect = redirectRootForLocale(req);
    if (localeRedirect) return localeRedirect;
  }

  const prefixed = pathname.match(/^\/(zh|en)(?=\/|$)/);
  const locale: Locale = prefixed?.[1] === "en" ? "en" : "zh";
  const contentPath = prefixed ? pathname.slice(prefixed[0].length) || "/" : pathname;
  const tab = searchParams.get("tab");
  const macroId = canonicalMacroId(tab);
  const legacyId = legacyEntry(contentPath);

  if (/^\/topics\/ai-tools\/?$/u.test(contentPath)) {
    return redirect(req, listPathForMacro("ai", locale));
  }

  if (legacyId) {
    return redirect(req, locale === "en" ? `/en/${legacyId}` : `/${legacyId}`);
  }

  if (macroId && contentPath === "/") {
    return redirect(req, listPathForMacro(macroId, locale), { removeTab: true });
  }

  /* /zh/... is never public, including its root. */
  if (prefixed?.[1] === "zh") {
    return redirect(req, contentPath);
  }

  /*
   * Known entries use the statically generated detail route. Send every other
   * one-segment slug to the routing-level global 404 so its complete HTML and
   * locale metadata are available before any client JavaScript runs.
   */
  if (isUnknownDetailPath(contentPath)) {
    return globalNotFound(req, locale, pathname);
  }

  /* English is already a native route. */
  if (prefixed?.[1] === "en") {
    return withEmbedRobots(continueWithLocale(req, locale), searchParams);
  }

  /* Render unprefixed Chinese pages through the same locale route tree. */
  const target = req.nextUrl.clone();
  target.pathname = `/zh${pathname === "/" ? "" : pathname}`;
  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("x-vibehub-locale", locale);
  requestHeaders.set("x-vibehub-path", pathname);
  return withEmbedRobots(
    NextResponse.rewrite(target, { request: { headers: requestHeaders } }),
    searchParams,
  );
}

export const config = {
  /*
   * Locale routing only applies to pages. Keep static files and API subpaths
   * on the filesystem/CDN path so they do not invoke Middleware.
   * `/api` itself remains matched because it is a published glossary slug.
   */
  matcher: ["/((?!api/|_next/|assets/|audio/|fonts/|catalog/|\\.well-known/|.*\\.[^/]+$).*)"],
};
