export const TECHNOLOGY_EXPANSION_VISUAL_IDS = [
  "lockfile",
  "monorepo",
  "runtime",
  "hydration",
  "headless-ui",
] as const;

export type TechnologyExpansionVisualId = (typeof TECHNOLOGY_EXPANSION_VISUAL_IDS)[number];

export const TECHNOLOGY_EXPANSION_VISUAL_ID_SET: ReadonlySet<string> = new Set(
  TECHNOLOGY_EXPANSION_VISUAL_IDS,
);
