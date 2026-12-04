import type { Locale } from "../../../../src/content/model/types.ts";

export const DEFAULT_AGENT_LOCALE = "zh";
export type AgentLocale = Locale;

/** Returns null for an unsupported explicit locale. */
export function localeFromRequest(request: Request): AgentLocale | null {
  const value = new URL(request.url).searchParams.get("locale");
  if (!value) return DEFAULT_AGENT_LOCALE;
  return value === "zh" || value === "en" ? value : null;
}
