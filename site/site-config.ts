export const SITE_NAME = "VibeHub";
export const DEFAULT_SITE_URL = "https://vibe-hub.org";
export const DEFAULT_GITHUB_REPO_URL = "https://github.com/oil-oil/vibe-hub";

export function normalizeSiteOrigin(
  value: string | undefined,
  fallback: string = DEFAULT_SITE_URL,
): string {
  const trimmed = value?.trim();
  if (!trimmed) return fallback;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.origin;
    }
  } catch {
    // Fall back to the default origin if the configured value is not a valid URL.
  }
  return fallback;
}

export function getCanonicalSiteOrigin(fallback: string = DEFAULT_SITE_URL): string {
  return normalizeSiteOrigin(process.env.NEXT_PUBLIC_SITE_URL, fallback);
}

export function getCanonicalHost(): string {
  return new URL(getCanonicalSiteOrigin()).hostname.toLowerCase();
}

export function getRedirectAliasHost(canonicalHost: string = getCanonicalHost()): string {
  const normalized = canonicalHost.toLowerCase();
  return normalized.startsWith("www.") ? normalized.slice(4) : `www.${normalized}`;
}

export function getGithubRepoUrl(): string {
  const configured = process.env.NEXT_PUBLIC_GITHUB_REPO_URL?.trim();
  if (!configured) return DEFAULT_GITHUB_REPO_URL;
  return configured.replace(/\/+$/, "") || DEFAULT_GITHUB_REPO_URL;
}

export function getGithubRepoSlug(): string {
  try {
    const parsed = new URL(getGithubRepoUrl());
    const slug = parsed.pathname.replace(/^\/+|\/+$/g, "");
    if (slug) return slug;
  } catch {
    // Use default slug when repo URL cannot be parsed.
  }
  return "oil-oil/vibe-hub";
}

export function getGithubIssuesUrl(): string {
  return `${getGithubRepoUrl()}/issues`;
}

export function getTermSuggestionUrl(): string {
  const configured = process.env.NEXT_PUBLIC_TERM_SUGGESTION_URL?.trim();
  if (configured) return configured;
  return `${getGithubRepoUrl()}/issues/new?template=new-term.yml`;
}

export function getXUrl(): string {
  return process.env.NEXT_PUBLIC_X_URL?.trim() || "";
}

export function parsePositiveInteger(value: string | undefined): number | null {
  const trimmed = value?.trim();
  if (!trimmed || !/^\d+$/.test(trimmed)) return null;
  const parsed = Number.parseInt(trimmed, 10);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
}

export function getInitialGithubStarCount(): number | null {
  return parsePositiveInteger(process.env.NEXT_PUBLIC_GITHUB_STARS);
}
