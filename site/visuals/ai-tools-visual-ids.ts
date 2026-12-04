export const AI_TOOLS_VISUAL_IDS = [
  "provider",
  "base-url",
  "api-proxy",
  "openai-compatible-api",
  "config-file",
  "profile",
  "project-rules",
  "hook",
  "plugin",
  "permission-mode",
  "sandbox",
] as const;

export type AiToolsVisualId = (typeof AI_TOOLS_VISUAL_IDS)[number];
