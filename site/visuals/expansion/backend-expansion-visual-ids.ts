export const BACKEND_EXPANSION_VISUAL_IDS = [
  "load-balancer",
  "cursor-pagination",
  "database-index",
  "connection-pool",
  "middleware",
  "rbac",
  "cold-start",
] as const;

export type BackendExpansionVisualId = (typeof BACKEND_EXPANSION_VISUAL_IDS)[number];

export const BACKEND_EXPANSION_VISUAL_ID_SET = new Set<string>(BACKEND_EXPANSION_VISUAL_IDS);
