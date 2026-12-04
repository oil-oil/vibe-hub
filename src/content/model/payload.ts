/** Fields only needed on detail pages — not for list cards or search. */
export const DETAIL_ONLY_KEYS = [
  "sceneUI",
  "sceneUI_en",
  "anatomy",
  "variants",
  "use",
  "dont",
  "principles",
  "history",
  "modules",
  "lessonPractice",
  "lessonAgentPrompt",
  "flowLesson",
  "demoDetail",
  "prompt",
  "prompt_en",
  "promptTitle",
  "promptTitle_en",
  "promptPlacement",
  "promptKind",
  "references",
  "scenes",
  "practice",
  "comparison",
] as const;

export type DetailOnlyKey = (typeof DETAIL_ONLY_KEYS)[number];

/** English sub-fields kept on the list payload (search + list demo). */
export const EN_LIST_KEYS = new Set(["quote", "tagline", "desc", "demo"]);

export const DETAIL_PAYLOAD_FORMAT_VERSION = 2;
