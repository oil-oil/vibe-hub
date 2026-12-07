"use client";

import type { ComponentType } from "react";
import type { InteractiveExample } from "../../src/content/model/types";
import { VisualLocaleContext, type Locale } from "./shared-runtime";
import { BleedTypeVisual, EditorialSplitVisual, StickySplitVisual } from "./layout-expansion-part1";
import { GlassDockVisual, ScrollytellingVisual, SwissIndexVisual } from "./layout-expansion-part2";
import "./layout-expansion-visuals.css";

export const LAYOUT_EXPANSION_VISUAL_IDS = [
  "editorial-split",
  "bleed-type",
  "sticky-split",
  "swiss-index",
  "glass-dock",
  "scrollytelling",
] as const;

export type LayoutExpansionVisualId = (typeof LAYOUT_EXPANSION_VISUAL_IDS)[number];

type LayoutExpansionComponent = ComponentType<{ locale: Locale }>;

const LAYOUT_EXPANSION_VISUALS: Readonly<
  Record<LayoutExpansionVisualId, LayoutExpansionComponent>
> = {
  "editorial-split": EditorialSplitVisual,
  "bleed-type": BleedTypeVisual,
  "sticky-split": StickySplitVisual,
  "swiss-index": SwissIndexVisual,
  "glass-dock": GlassDockVisual,
  scrollytelling: ScrollytellingVisual,
};

function inferLayoutVisualId(
  example: InteractiveExample,
  kind?: string,
): LayoutExpansionVisualId | null {
  if (kind && kind in LAYOUT_EXPANSION_VISUALS) {
    return kind as LayoutExpansionVisualId;
  }
  const firstStepId = example.steps[0]?.id ?? "";
  const separatorIndex = firstStepId.indexOf("__");
  if (separatorIndex <= 0) return null;
  const candidate = firstStepId.slice(0, separatorIndex) as LayoutExpansionVisualId;
  return candidate in LAYOUT_EXPANSION_VISUALS ? candidate : null;
}

export function renderLayoutExpansionVisual(
  example: InteractiveExample,
  locale: Locale,
  kind?: string,
) {
  const id = inferLayoutVisualId(example, kind);
  if (!id) return null;
  const Visual = LAYOUT_EXPANSION_VISUALS[id];
  const normalized: Locale = locale === "en" ? "en" : "zh";
  return (
    <VisualLocaleContext.Provider value={normalized}>
      <Visual locale={normalized} />
    </VisualLocaleContext.Provider>
  );
}
