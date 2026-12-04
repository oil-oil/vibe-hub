const DEFAULT_AGENT_LIMIT = 5;
const MAX_AGENT_LIMIT = 20;

/** Parses the shared bounded result limit while preserving route semantics. */
export function limitFromSearchParams(searchParams: URLSearchParams): number | null {
  const rawLimit = searchParams.get("limit") || String(DEFAULT_AGENT_LIMIT);
  const limit = Number(rawLimit);
  return Number.isInteger(limit) && limit >= 1 && limit <= MAX_AGENT_LIMIT ? limit : null;
}
