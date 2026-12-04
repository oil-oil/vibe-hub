import type { MetadataRoute } from "next";
import { listIndexableRouteGroups } from "../indexable-routes.ts";
import { absoluteUrl, getSiteUrl } from "./metadata-helpers.ts";

export function buildSitemapEntries(): MetadataRoute.Sitemap {
  return listIndexableRouteGroups().flatMap<MetadataRoute.Sitemap[number]>(([zhPath, enPath]) => {
    const zh = absoluteUrl(zhPath);
    if (!enPath) return [{ url: zh }];

    const en = absoluteUrl(enPath);
    const alternates = { languages: { "zh-CN": zh, "en-US": en, "x-default": en } };
    return [
      { url: zh, alternates },
      { url: en, alternates },
    ];
  });
}

const ROBOTS_ALLOWED_BOTS = [
  "*",
  "Googlebot",
  "Bingbot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "Amazonbot",
  "DuckAssistBot",
  "Bravebot",
  "Baiduspider",
  "Bytespider",
] as const;

export function buildRobotsConfig(): MetadataRoute.Robots {
  const isPreview =
    process.env.VERCEL_ENV === "preview" ||
    (process.env.VERCEL === "1" && process.env.VERCEL_ENV !== "production");

  if (isPreview) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
    };
  }

  return {
    rules: ROBOTS_ALLOWED_BOTS.map((userAgent) => ({
      userAgent,
      allow: "/",
      disallow: ["/api/", "/vibehub-skill/lab", "/en/vibehub-skill/lab"],
    })),
    sitemap: absoluteUrl("/sitemap.xml"),
    host: getSiteUrl(),
  };
}
