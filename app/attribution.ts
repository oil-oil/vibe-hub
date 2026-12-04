import { getCanonicalHost } from "../site/site-config";

export interface ReferrerClassification {
  readonly utm_source: string;
  readonly utm_medium: "ai_referral" | "referral";
}

const AI_REFERRER_RULES: ReadonlyArray<{ readonly pattern: RegExp; readonly source: string }> = [
  { pattern: /(^|\.)chatgpt\.com$|(^|\.)chat\.openai\.com$/i, source: "chatgpt" },
  { pattern: /(^|\.)perplexity\.ai$/i, source: "perplexity" },
  { pattern: /(^|\.)claude\.ai$/i, source: "claude" },
  { pattern: /(^|\.)gemini\.google\.com$|(^|\.)bard\.google\.com$/i, source: "gemini" },
  { pattern: /(^|\.)copilot\.microsoft\.com$/i, source: "copilot" },
  { pattern: /(^|\.)deepseek\.com$/i, source: "deepseek" },
  { pattern: /(^|\.)kimi\.moonshot\.cn$|(^|\.)kimi\.com$/i, source: "kimi" },
  { pattern: /(^|\.)doubao\.com$/i, source: "doubao" },
  { pattern: /(^|\.)yuanbao\.tencent\.com$/i, source: "yuanbao" },
  { pattern: /(^|\.)yiyan\.baidu\.com$/i, source: "yiyan" },
  { pattern: /(^|\.)tongyi\.aliyun\.com$|(^|\.)qianwen\.com$/i, source: "qianwen" },
  { pattern: /(^|\.)quark\.cn$/i, source: "quark" },
  { pattern: /(^|\.)metaso\.cn$/i, source: "metaso" },
  { pattern: /(^|\.)genspark\.ai$/i, source: "genspark" },
  { pattern: /(^|\.)grok\.com$|(^|\.)x\.ai$/i, source: "grok" },
  { pattern: /(^|\.)you\.com$/i, source: "you" },
  { pattern: /(^|\.)phind\.com$/i, source: "phind" },
  { pattern: /(^|\.)poe\.com$/i, source: "poe" },
];

export function classifyReferrer(
  referrerUrl: string,
  currentOrigin?: string,
): ReferrerClassification | null {
  if (!referrerUrl) return null;

  let parsed: URL;
  try {
    parsed = new URL(referrerUrl);
  } catch {
    return null;
  }

  const host = parsed.hostname.toLowerCase();
  if (!host) return null;

  if (currentOrigin) {
    try {
      if (new URL(currentOrigin).hostname.toLowerCase() === host) return null;
    } catch {
      // Ignore malformed currentOrigin.
    }
  }

  const canonicalHost = getCanonicalHost().replace(/^www\./, "");
  if (host === canonicalHost || host.endsWith(`.${canonicalHost}`)) {
    return null;
  }

  for (const rule of AI_REFERRER_RULES) {
    if (rule.pattern.test(host)) {
      return { utm_source: rule.source, utm_medium: "ai_referral" };
    }
  }

  return {
    utm_source: host.replace(/^www\./, ""),
    utm_medium: "referral",
  };
}
