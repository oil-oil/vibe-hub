import {
  AGENT_SCHEMA_VERSION,
  getCatalogRevision,
} from "../../../../site/catalog/agent-contract.ts";
import {
  DEFAULT_SITE_URL,
  getCanonicalSiteOrigin,
  normalizeSiteOrigin,
} from "../../../../site/site-config.ts";

const PUBLIC_CACHE_CONTROL = "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400";

function requestFallbackOrigin(request: Request): string {
  const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const requestOrigin = normalizeSiteOrigin(request.url, DEFAULT_SITE_URL);
  if (forwardedHost) {
    return normalizeSiteOrigin(`${forwardedProto || "https"}://${forwardedHost}`, requestOrigin);
  }
  return requestOrigin;
}

export function siteUrlFromRequest(request: Request): string {
  return getCanonicalSiteOrigin(requestFallbackOrigin(request));
}

export function agentResponse(
  data: unknown,
  { status = 200, cache = true }: { status?: number; cache?: boolean } = {},
): Response {
  return Response.json(
    {
      schemaVersion: AGENT_SCHEMA_VERSION,
      revision: getCatalogRevision(),
      data,
    },
    {
      status,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": cache ? PUBLIC_CACHE_CONTROL : "no-store",
        "Content-Type": "application/json; charset=utf-8",
        Vary: "Accept-Encoding",
      },
    },
  );
}

export function agentError(code: string, message: string, status: number = 400): Response {
  return Response.json(
    {
      schemaVersion: AGENT_SCHEMA_VERSION,
      revision: getCatalogRevision(),
      error: { code, message },
    },
    {
      status,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "no-store",
        "Content-Type": "application/json; charset=utf-8",
      },
    },
  );
}

export function agentOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Max-Age": "86400",
    },
  });
}
