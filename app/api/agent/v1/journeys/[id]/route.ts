import { createJourneyDetail } from "../../../../../../site/catalog/agent-contract.ts";
import { agentError, agentOptions, agentResponse, siteUrlFromRequest } from "../../http.ts";
import { localeFromRequest } from "../../locale";
import type { IdRouteContext } from "../../../../../route-types";

export const dynamic = "force-dynamic";

export async function GET(request: Request, { params }: IdRouteContext) {
  const { id } = await params;
  const locale = localeFromRequest(request);
  if (!locale) return agentError("invalid_locale", "locale must be zh or en");
  const siteUrl = siteUrlFromRequest(request);
  const item = createJourneyDetail(id, { siteUrl, locale });
  if (!item) {
    return agentError("journey_not_found", `No VibeHub journey found for id: ${id}`, 404);
  }
  return agentResponse(item);
}

export const OPTIONS = agentOptions;
