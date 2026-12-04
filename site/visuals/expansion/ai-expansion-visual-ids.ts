export const AI_EXPANSION_VISUAL_IDS = [
  "prompt-caching",
  "context-compaction",
  "ai-eval",
  "guardrail",
  "embedding",
] as const;

export type AiExpansionVisualId = (typeof AI_EXPANSION_VISUAL_IDS)[number];

export const AI_EXPANSION_VISUAL_ID_SET: ReadonlySet<string> = new Set(AI_EXPANSION_VISUAL_IDS);
