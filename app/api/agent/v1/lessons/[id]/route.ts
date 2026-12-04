import { createLessonDetail } from "../../../../../../site/catalog/agent-contract.ts";
import { agentError, agentOptions, agentResponse, siteUrlFromRequest } from "../../http.ts";
import { localeFromRequest } from "../../locale";
import type { IdRouteContext } from "../../../../../route-types";

export const dynamic = "force-dynamic";

export async function GET(request: Request, { params }: IdRouteContext) {
  const { id } = await params;
  const locale = localeFromRequest(request);
  if (!locale) return agentError("invalid_locale", "locale must be zh or en");

  const siteUrl = siteUrlFromRequest(request);
  const lesson = createLessonDetail(id, { siteUrl, locale });
  if (!lesson) {
    return agentError("lesson_not_found", `No VibeHub lesson found for id: ${id}`, 404);
  }
  return agentResponse(lesson);
}

export const OPTIONS = agentOptions;
