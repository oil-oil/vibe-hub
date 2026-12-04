import { MOCK_SCENES } from "./mock-scenes.ts";
import { renderMockSource } from "./render-mock-source.ts";

/* Server-side fallback used by generators and validators. */
function renderMock(
  key: string,
  bad = false,
  summary = "",
  locale = "zh",
  sourceOverride?: string,
): string {
  const source = sourceOverride ?? (MOCK_SCENES as Readonly<Record<string, string>>)[key];
  return renderMockSource(source, bad, summary, locale);
}

export { MOCK_SCENES, renderMock, renderMockSource };
