"use client";

import type { Locale } from "../shared-runtime";
import type { AiExpansionVisualId } from "./ai-expansion-visual-ids";
import { ContextCompactionVisual, PromptCachingVisual } from "./ai-expansion-context-visuals";
import { EmbeddingVisual } from "./ai-expansion-embedding-visual";
import { AiEvalVisual, GuardrailVisual } from "./ai-expansion-safety-visuals";

export default function AiExpansionVisual({
  kind,
  locale = "zh",
}: {
  kind: AiExpansionVisualId;
  locale?: Locale;
}) {
  if (kind === "prompt-caching") return <PromptCachingVisual locale={locale} />;
  if (kind === "context-compaction") return <ContextCompactionVisual locale={locale} />;
  if (kind === "ai-eval") return <AiEvalVisual locale={locale} />;
  if (kind === "guardrail") return <GuardrailVisual locale={locale} />;
  if (kind === "embedding") return <EmbeddingVisual locale={locale} />;
  return null;
}
