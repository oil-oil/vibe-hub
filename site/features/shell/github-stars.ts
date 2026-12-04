const STORAGE_PREFIX = "vibehub-github-stars-v1:";
const POSITIVE_CACHE_TTL_MS = 20 * 60 * 1000;
const ZERO_CACHE_TTL_MS = 5 * 60 * 1000;
const VALID_SLUG_SEGMENT = /^[A-Za-z0-9._-]+$/;

export const OSS_BANNER_STORAGE_KEY = "vibehub-oss-banner-dismissed-v1";
export const OSS_BANNER_INIT_SCRIPT = `(function(){try{if(localStorage.getItem("${OSS_BANNER_STORAGE_KEY}")==="1"){document.documentElement.dataset.ossBannerDismissed="1"}}catch(e){}})();`;

interface StarCacheRecord {
  readonly count: number;
  readonly ts: number;
}

const memoryCache = new Map<string, StarCacheRecord>();
const inFlightRequests = new Map<string, Promise<number | null>>();

export function parseGithubRepoSlug(repoUrl: string): string | null {
  const trimmed = repoUrl.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    const host = parsed.hostname.toLowerCase();
    if (host !== "github.com" && host !== "www.github.com") return null;
    const segments = parsed.pathname.replace(/^\/+|\/+$/g, "").split("/");
    if (segments.length !== 2) return null;
    const owner = segments[0] ?? "";
    const repo = (segments[1] ?? "").replace(/\.git$/i, "");
    if (!owner || !repo || !VALID_SLUG_SEGMENT.test(owner) || !VALID_SLUG_SEGMENT.test(repo)) {
      return null;
    }
    return `${owner}/${repo}`;
  } catch {
    return null;
  }
}

export function formatStarCount(count: number): string {
  const normalized = Math.max(0, Math.floor(count));
  if (normalized < 1000) return String(normalized);
  if (normalized < 100_000) {
    return `${(normalized / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  }
  return `${Math.round(normalized / 1000)}k`;
}

function getStorageCandidates(): Storage[] {
  const candidates: Storage[] = [];
  for (const name of ["localStorage", "sessionStorage"] as const) {
    try {
      const storage = globalThis[name];
      if (storage) candidates.push(storage);
    } catch {
      // Storage access may throw in privacy-restricted contexts.
    }
  }
  return candidates;
}

function isFreshRecord(record: StarCacheRecord, now: number): boolean {
  const ttl = record.count > 0 ? POSITIVE_CACHE_TTL_MS : ZERO_CACHE_TTL_MS;
  return now >= record.ts && now - record.ts < ttl;
}

function parseCacheRecord(raw: string | null): StarCacheRecord | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<StarCacheRecord>;
    if (
      typeof parsed.count === "number" &&
      Number.isInteger(parsed.count) &&
      parsed.count >= 0 &&
      typeof parsed.ts === "number" &&
      Number.isFinite(parsed.ts)
    ) {
      return { count: parsed.count, ts: parsed.ts };
    }
  } catch {
    // Ignore corrupted storage entries.
  }
  return null;
}

export function readCachedStarRecord(
  slug: string,
  now: number = Date.now(),
): {
  readonly count: number;
  readonly fresh: boolean;
} | null {
  const mem = memoryCache.get(slug);
  if (mem) {
    return { count: mem.count, fresh: isFreshRecord(mem, now) };
  }
  const key = `${STORAGE_PREFIX}${slug}`;
  for (const storage of getStorageCandidates()) {
    try {
      const record = parseCacheRecord(storage.getItem(key));
      if (record) {
        memoryCache.set(slug, record);
        return { count: record.count, fresh: isFreshRecord(record, now) };
      }
    } catch {
      // Fall through to the next storage backend.
    }
  }
  return null;
}

export function writeCachedStarRecord(slug: string, count: number, now: number = Date.now()): void {
  const record: StarCacheRecord = { count, ts: now };
  memoryCache.set(slug, record);
  const key = `${STORAGE_PREFIX}${slug}`;
  const serialized = JSON.stringify(record);
  for (const storage of getStorageCandidates()) {
    try {
      storage.setItem(key, serialized);
      return;
    } catch {
      // Try fallback storage when primary storage is restricted or full.
    }
  }
}

export interface FetchGithubStarCountOptions {
  readonly fetcher?: typeof fetch;
  readonly now?: () => number;
  readonly signal?: AbortSignal;
}

export async function fetchGithubStarCount(
  slug: string,
  options: FetchGithubStarCountOptions = {},
): Promise<number | null> {
  const nowFn = options.now ?? Date.now;
  const cached = readCachedStarRecord(slug, nowFn());
  if (cached?.fresh) return cached.count;

  const existingRequest = inFlightRequests.get(slug);
  if (existingRequest) return existingRequest;

  const fetcher = options.fetcher ?? globalThis.fetch;
  if (typeof fetcher !== "function") return cached ? cached.count : null;

  const request = (async (): Promise<number | null> => {
    try {
      const response = await fetcher(`https://api.github.com/repos/${slug}`, {
        headers: { Accept: "application/vnd.github+json" },
        signal: options.signal,
      });
      if (!response.ok) {
        return cached ? cached.count : null;
      }
      const data = (await response.json()) as { stargazers_count?: unknown };
      if (
        typeof data.stargazers_count === "number" &&
        Number.isInteger(data.stargazers_count) &&
        data.stargazers_count >= 0
      ) {
        writeCachedStarRecord(slug, data.stargazers_count, nowFn());
        return data.stargazers_count;
      }
      return cached ? cached.count : null;
    } catch {
      return cached ? cached.count : null;
    } finally {
      inFlightRequests.delete(slug);
    }
  })();

  inFlightRequests.set(slug, request);
  return request;
}

export function resetGithubStarCacheForTests(): void {
  memoryCache.clear();
  inFlightRequests.clear();
}
