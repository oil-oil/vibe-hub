/**
 * Pure ID registries for lazy-loaded visual modules.
 * Keeping ID matching out of visual component bundles prevents `special-details`
 * and `interactive-example` from pulling hundreds of kilobytes of unrelated
 * domain visuals when opening a single term (e.g. Design Styles expansion cards).
 */

export const AGENT_OPERATIONS_VISUAL_IDS = [
  "ai-agent",
  "context-engineering",
  "harness-engineering",
  "human-in-the-loop",
  "mcp",
  "skill",
  "sub-agent",
] as const;

export const AI_MODEL_VISUAL_IDS = [
  "ai-basics",
  "multimodal",
  "token",
  "context-window",
  "system-prompt",
  "conversation-history",
  "stateless-request",
  "structured-output",
  "streaming-response",
  "tool-calling",
  "react-pattern",
  "agent-loop",
  "response-speed",
  "token-cost",
  "rate-limit",
] as const;

export const PRODUCT_PLANNING_VISUAL_IDS = [
  "vibe-coding",
  "mvp",
  "prd",
  "user-flow",
  "user-story",
  "use-case",
  "product-backlog",
  "product-roadmap",
  "user-journey",
  "product-discovery",
  "heuristic-evaluation",
  "ab-test",
  "conversion-funnel",
  "gantt-chart",
  "event-tracking",
  "user-interview",
  "onboarding",
  "information-architecture",
  "retention",
] as const;

export const STACK_FRAMEWORK_VISUAL_IDS = [
  "tech-stack",
  "javascript",
  "typescript",
  "python",
  "react",
  "vue",
  "nextjs",
  "tailwind-css",
  "shadcn-ui",
] as const;

export const TESTING_DELIVERY_VISUAL_IDS = [
  "acceptance-criteria",
  "test-case",
  "unit-test",
  "integration-test",
  "contract-testing",
  "e2e-test",
  "smoke-test",
  "regression-test",
  "build",
  "ci",
  "cd",
  "staging",
  "test-coverage",
  "test-double",
  "test-fixture",
  "flaky-test",
  "lint",
  "monitoring",
  "rollback",
  "feature-flag",
  "canary-release",
  "blue-green-deployment",
  "assertion",
  "visual-regression-test",
  "tdd",
  "edge-case",
] as const;

export const FOUNDATION_CONCEPT_VISUAL_IDS = [
  "component",
  "state",
  "port",
  "box-model",
  "overflow",
  "cors",
  "browser-storage",
  "seo",
  "redirect",
  "ai-hallucination",
  "chat-ui",
  "responsive-design",
  "search",
  "filter",
  "chart",
  "dark-mode",
  "design-token",
] as const;

export const MOTION_EXPANSION_VISUAL_IDS = [
  "stagger",
  "micro-interaction",
  "layout-animation",
  "scroll-driven-animation",
  "parallax",
  "view-transition",
  "pointer-events",
] as const;

export const LAYOUT_EXPANSION_VISUAL_IDS = [
  "editorial-split",
  "bleed-type",
  "sticky-split",
  "swiss-index",
  "glass-dock",
  "scrollytelling",
] as const;

export const MATERIAL_EXPANSION_VISUAL_IDS = [
  "film-grain",
  "specular-border",
  "tonal-layering",
  "spotlight-stage",
] as const;

export type MaterialExpansionVisualId = (typeof MATERIAL_EXPANSION_VISUAL_IDS)[number];

export const WEB_MOTION_EXPANSION_VISUAL_IDS = [
  "rolling-counter",
  "damped-drawer",
  "scroll-reveal",
  "hero-reveal",
  "marquee",
  "horizontal-scroll",
  "clip-path-reveal",
] as const;

export type WebMotionExpansionVisualId = (typeof WEB_MOTION_EXPANSION_VISUAL_IDS)[number];
export const GIT_EXPANSION_VISUAL_IDS = [
  "rebase",
  "cherry-pick",
  "squash-merge",
  "git-tag",
] as const;

export type GitExpansionVisualId = (typeof GIT_EXPANSION_VISUAL_IDS)[number];

export const GIT_EXPANSION_STEP_PREFIX_TO_ID: ReadonlyArray<
  readonly [prefix: string, id: GitExpansionVisualId]
> = [
  ["rebase-", "rebase"],
  ["cherry-pick-", "cherry-pick"],
  ["squash-", "squash-merge"],
  ["git-tag-", "git-tag"],
];

export const AGENT_OPERATIONS_VISUAL_ID_SET: ReadonlySet<string> = new Set(
  AGENT_OPERATIONS_VISUAL_IDS,
);
export const AI_MODEL_VISUAL_ID_SET: ReadonlySet<string> = new Set(AI_MODEL_VISUAL_IDS);
export const PRODUCT_PLANNING_VISUAL_ID_SET: ReadonlySet<string> = new Set(
  PRODUCT_PLANNING_VISUAL_IDS,
);
export const STACK_FRAMEWORK_VISUAL_ID_SET: ReadonlySet<string> = new Set(
  STACK_FRAMEWORK_VISUAL_IDS,
);
export const TESTING_DELIVERY_VISUAL_ID_SET: ReadonlySet<string> = new Set(
  TESTING_DELIVERY_VISUAL_IDS,
);
export const FOUNDATION_CONCEPT_VISUAL_ID_SET: ReadonlySet<string> = new Set(
  FOUNDATION_CONCEPT_VISUAL_IDS,
);
export const MOTION_EXPANSION_VISUAL_ID_SET: ReadonlySet<string> = new Set(
  MOTION_EXPANSION_VISUAL_IDS,
);
export const LAYOUT_EXPANSION_VISUAL_ID_SET: ReadonlySet<string> = new Set(
  LAYOUT_EXPANSION_VISUAL_IDS,
);
export const MATERIAL_EXPANSION_VISUAL_ID_SET: ReadonlySet<string> = new Set(
  MATERIAL_EXPANSION_VISUAL_IDS,
);
export const WEB_MOTION_EXPANSION_VISUAL_ID_SET: ReadonlySet<string> = new Set(
  WEB_MOTION_EXPANSION_VISUAL_IDS,
);
export const GIT_EXPANSION_VISUAL_ID_SET: ReadonlySet<string> = new Set(GIT_EXPANSION_VISUAL_IDS);

export const craftDomains = new Map<string, string>([
  ...[
    "data-ink-ratio",
    "sparkline",
    "small-multiples",
    "sankey-diagram",
    "heatmap",
    "radial-chart",
    "semantic-color-scale",
  ].map((id) => [id, "charts"] as const),
  ...[
    "negative-space-logo",
    "logo-lockup",
    "logo-construction-grid",
    "clear-space",
    "monochrome-reversibility",
    "brand-pattern",
    "dynamic-identity",
    "style-braun",
    "style-risograph",
  ].map((id) => [id, "identity"] as const),
  ...[
    "baseline-grid",
    "modular-scale",
    "counter-aperture",
    "tracking-kerning",
    "variable-font",
  ].map((id) => [id, "lettering"] as const),
  ...["squash-and-stretch", "anticipation", "follow-through", "smear-frame", "hitstop"].map(
    (id) => [id, "movement"] as const,
  ),
]);
