import { createAgentManifest } from "../../../../../site/catalog/agent-contract.ts";
import { agentError, agentOptions, agentResponse, siteUrlFromRequest } from "../http.ts";
import { localeFromRequest } from "../locale";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const locale = localeFromRequest(request);
  if (!locale) return agentError("invalid_locale", "locale must be zh or en");
  const siteUrl = siteUrlFromRequest(request);
  return agentResponse(createAgentManifest(siteUrl, locale));
}

export const OPTIONS = agentOptions;
