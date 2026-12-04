import path from "node:path";
import { readCssBundleSync } from "./read-css-bundle.mjs";

export const STYLE_PACK_FILES = {
  backend: [
    "domains/web/network.css",
    "domains/platform/tooling-foundations.css",
    "domains/platform/app-foundations.css",
    "domains/platform/testing-delivery.css",
    "domains/platform/backend-expansion.css",
  ],
  technology: [
    "domains/technology/foundations.css",
    "domains/technology/expansion.css",
    "domains/platform/tooling-foundations.css",
    "domains/platform/testing-delivery.css",
  ],
  ai: ["domains/ai/foundations.css", "domains/ai/agent-skill.css"],
  git: [
    "domains/git/core-operations.css",
    "domains/git/collaboration.css",
    "domains/git/diagram-kit.css",
  ],
  design: [
    "domains/design/modern-styles.css",
    "domains/design/classic-styles.css",
    "domains/design/expressive-styles.css",
    "domains/design/mainstream-styles.css",
    "domains/design/style-bauhaus.css",
    "domains/design/style-art-deco.css",
    "domains/design/style-design-expansion.css",
  ],
  skill: ["skill-page.css", "learning-lab.css"],
} as const;

export function normalizeLineEndings(value: string): string {
  return value.replace(/\r\n?/g, "\n");
}

export function buildStylePack(stylesRoot: string, files: readonly string[]): string {
  return normalizeLineEndings(
    files
      .map((file) => `/* ${file} */\n${readCssBundleSync(path.join(stylesRoot, file)).trim()}`)
      .join("\n\n"),
  );
}
