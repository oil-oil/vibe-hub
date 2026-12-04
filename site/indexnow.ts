import { listIndexableRouteGroups } from "./indexable-routes.ts";
import { getCanonicalSiteOrigin } from "./site-config.ts";

export const PUBLIC_SITE_URL = getCanonicalSiteOrigin();
export const INDEXNOW_KEY_RE = /^[a-zA-Z0-9-]{8,128}$/;

export function resolveIndexNowKey(override?: string): string {
  return override?.trim() || process.env.INDEXNOW_KEY?.trim() || "";
}

export function listPublicIndexablePaths(): string[] {
  return listIndexableRouteGroups().flatMap((paths) => paths);
}

export function buildIndexNowPayload(
  key: string = resolveIndexNowKey(),
  siteOrigin: string = getCanonicalSiteOrigin(),
  extraPaths: readonly string[] = ["/llms.txt", "/llms-full.txt"],
) {
  const trimmedKey = key.trim();
  if (!INDEXNOW_KEY_RE.test(trimmedKey)) {
    throw new Error("INDEXNOW_KEY must be 8-128 ASCII alphanumeric or hyphen characters.");
  }

  const origin = new URL(siteOrigin);
  if (!["https:", "http:"].includes(origin.protocol) || origin.pathname !== "/") {
    throw new Error("siteOrigin must be a bare HTTP(S) origin.");
  }

  const allPaths = [...listPublicIndexablePaths(), ...extraPaths];
  const urlList = [
    ...new Set(allPaths.map((pathname) => new URL(pathname, origin.origin).toString())),
  ];

  for (const target of urlList) {
    const parsed = new URL(target);
    if (parsed.host !== origin.host) {
      throw new Error(`IndexNow URL host mismatch: ${target}`);
    }
  }

  return {
    host: origin.host,
    key: trimmedKey,
    keyLocation: `${origin.origin}/indexnow-key.txt`,
    urlList,
  };
}
