export const FRONTEND_EXPANSION_VISUAL_IDS = [
  "viewport",
  "safe-area",
  "stacking-context",
  "container-query",
  "focus-trap",
  "optimistic-ui",
  "virtual-list",
] as const;

export type FrontendExpansionVisualId = (typeof FRONTEND_EXPANSION_VISUAL_IDS)[number];

export const FRONTEND_EXPANSION_VISUAL_ID_SET: ReadonlySet<string> = new Set(
  FRONTEND_EXPANSION_VISUAL_IDS,
);
