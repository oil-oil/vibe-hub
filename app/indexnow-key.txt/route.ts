import type { NextRequest } from "next/server";
import { INDEXNOW_KEY_RE, resolveIndexNowKey } from "../../site/indexnow";

export const dynamic = "force-dynamic";

export function GET(request: NextRequest): Response {
  const key = resolveIndexNowKey();
  if (!key || !INDEXNOW_KEY_RE.test(key)) {
    return new Response("Not Found", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const requested = request?.nextUrl?.searchParams.get("requested");
  if (requested !== null && requested !== undefined && requested !== key) {
    return new Response("Not Found", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  return new Response(key, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
