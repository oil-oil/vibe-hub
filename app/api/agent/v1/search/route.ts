import { searchLessons } from "../../../../../site/catalog/agent-contract.ts";
import { agentError, agentOptions, agentResponse, siteUrlFromRequest } from "../http.ts";
import { localeFromRequest } from "../locale";
import { limitFromSearchParams } from "../params";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const locale = localeFromRequest(request);
  if (!locale) return agentError("invalid_locale", "locale must be zh or en");
  const query = searchParams.get("q") || "";
  const category = searchParams.get("category") || undefined;
  const limit = limitFromSearchParams(searchParams);
  if (limit === null) {
    return agentError("invalid_limit", "limit must be an integer from 1 to 20");
  }

  const siteUrl = siteUrlFromRequest(request);
  const results = searchLessons({ query, siteUrl, category, limit, locale });
  return agentResponse({
    locale,
    query,
    category: category || null,
    count: results.length,
    results,
  });
}

export const OPTIONS = agentOptions;
