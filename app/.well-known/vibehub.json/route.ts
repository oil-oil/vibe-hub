import { createAgentManifest } from "../../../site/catalog/agent-contract.ts";
import { agentOptions, agentResponse, siteUrlFromRequest } from "../../api/agent/v1/http.ts";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const siteUrl = siteUrlFromRequest(request);
  return agentResponse(createAgentManifest(siteUrl));
}

export const OPTIONS = agentOptions;
