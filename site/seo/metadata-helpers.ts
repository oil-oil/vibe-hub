import type { Locale } from "../../src/content/model/types.ts";
import { LOCALE_META, normalizeLocale } from "../locale";
import { openGraphImageFor, socialCardFor } from "../social-card.ts";
import { getCanonicalHost, getCanonicalSiteOrigin, SITE_NAME } from "../site-config.ts";

export { SITE_NAME };
export const SITE_DOMAIN = getCanonicalHost();
export const DEFAULT_SITE_URL = getCanonicalSiteOrigin();

export function stripInlineRefs(text: unknown = ""): string {
  return String(text)
    .replace(/\{c:([^}]+)\}/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export function clampMeta(text: unknown, max = 160): string {
  const value = stripInlineRefs(text);
  if (value.length <= max) return value;
  const cut = value.slice(0, max - 1);
  const boundary = Math.max(
    cut.lastIndexOf("。"),
    cut.lastIndexOf("，"),
    cut.lastIndexOf(" "),
    cut.lastIndexOf("；"),
  );
  return `${(boundary > max * 0.55 ? cut.slice(0, boundary) : cut).replace(/[，,;；\s]+$/u, "")}…`;
}

export function joinSentences(...parts: readonly unknown[]): string {
  return parts
    .map(stripInlineRefs)
    .filter(Boolean)
    .map((part) => (/[。！？.!?…]$/u.test(part) ? part : `${part}.`))
    .join(" ");
}

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return getCanonicalSiteOrigin();
  return process.env.NODE_ENV === "production" ? getCanonicalSiteOrigin() : "http://localhost:3100";
}

export function absoluteUrl(path = "/"): string {
  const base = getSiteUrl();
  if (!path || path === "/") return `${base}/`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

interface OpenGraphBaseOptions {
  title: string;
  description: string;
  url: string;
  locale: Locale;
  type?: "website" | "article";
}

export function openGraphBase({
  title,
  description,
  url,
  locale,
  type = "website",
}: OpenGraphBaseOptions) {
  const normalized = normalizeLocale(locale);
  const other = normalized === "en" ? "zh_CN" : "en_US";
  return {
    title,
    description,
    url,
    siteName: SITE_NAME,
    locale: LOCALE_META[normalized].ogLocale,
    alternateLocale: [other],
    type,
    images: [openGraphImageFor(normalized)],
  };
}

export function twitterBase({
  title,
  description,
  locale,
}: Pick<OpenGraphBaseOptions, "title" | "description" | "locale">) {
  return { card: "summary_large_image", title, description, images: [socialCardFor(locale).path] };
}

export function jsonLdScript(data: unknown): { __html: string } {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
