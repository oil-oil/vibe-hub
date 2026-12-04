import type { FlavorEntry, FlavorPageCopy } from "./anti-ai-flavor-types";

export function buildEntryMarkdown(entry: FlavorEntry, copy: FlavorPageCopy) {
  return [
    `# ${entry.title}`,
    "",
    `> ${entry.request}`,
    "",
    entry.tagline,
    "",
    `## ${copy.why}`,
    "",
    entry.why,
    "",
    `## ${copy.examples}`,
    "",
    ...entry.examples.map((example) => `- ${example}`),
    "",
    `## ${copy.boundaryTitle}`,
    "",
    entry.normal,
    "",
    `## ${copy.avoid}`,
    "",
    entry.avoid,
    "",
    `## ${copy.prompt}`,
    "",
    entry.prompt,
  ].join("\n");
}
