"use client";

import type { ComponentType } from "react";
import type { InteractiveExample } from "../../../src/content/model/types";
import { VisualLocaleContext, type Locale } from "../shared-runtime";
import { PointerEventsVisual } from "./motion-pointer-visual";
import { MicroInteractionVisual, StaggerVisual } from "./motion-rhythm-visuals";
import { ParallaxVisual, ScrollDrivenVisual } from "./motion-spatial-visuals";
import { LayoutAnimationVisual, ViewTransitionVisual } from "./motion-transition-visuals";
import "./motion-expansion-visuals.css";
import "./motion-spatial-visuals.css";

export const MOTION_EXPANSION_VISUAL_IDS = [
  "stagger",
  "micro-interaction",
  "layout-animation",
  "scroll-driven-animation",
  "parallax",
  "view-transition",
  "pointer-events",
] as const;

export type MotionExpansionVisualId = (typeof MOTION_EXPANSION_VISUAL_IDS)[number];

type MotionExpansionComponent = ComponentType<{ locale: Locale }>;

const MOTION_EXPANSION_VISUALS: Readonly<
  Record<MotionExpansionVisualId, MotionExpansionComponent>
> = {
  stagger: StaggerVisual,
  "micro-interaction": MicroInteractionVisual,
  "layout-animation": LayoutAnimationVisual,
  "scroll-driven-animation": ScrollDrivenVisual,
  parallax: ParallaxVisual,
  "view-transition": ViewTransitionVisual,
  "pointer-events": PointerEventsVisual,
};

function inferMotionVisualId(example: InteractiveExample): MotionExpansionVisualId | null {
  const firstStepId = example.steps[0]?.id ?? "";
  const separatorIndex = firstStepId.indexOf("__");
  if (separatorIndex <= 0) return null;
  const candidate = firstStepId.slice(0, separatorIndex) as MotionExpansionVisualId;
  return candidate in MOTION_EXPANSION_VISUALS ? candidate : null;
}

export function renderMotionExpansionVisual(example: InteractiveExample, locale: Locale) {
  const id = inferMotionVisualId(example);
  if (!id) return null;
  const Visual = MOTION_EXPANSION_VISUALS[id];
  return (
    <VisualLocaleContext.Provider value={locale === "en" ? "en" : "zh"}>
      <Visual locale={locale === "en" ? "en" : "zh"} />
    </VisualLocaleContext.Provider>
  );
}
