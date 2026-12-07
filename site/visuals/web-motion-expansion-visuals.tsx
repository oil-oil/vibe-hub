"use client";

import type { ComponentType } from "react";
import type { InteractiveExample } from "../../src/content/model/types";
import { VisualLocaleContext, type Locale } from "./shared-runtime";
import {
  WEB_MOTION_EXPANSION_VISUAL_IDS,
  type WebMotionExpansionVisualId,
} from "./concept-visual-ids";
import {
  DampedDrawerVisual,
  RollingCounterVisual,
  ScrollRevealVisual,
} from "./expansion/web-motion-interactive-a";
import {
  ClipPathRevealVisual,
  HeroRevealVisual,
  HorizontalScrollVisual,
  MarqueeVisual,
} from "./expansion/web-motion-interactive-b";
import "./expansion/web-motion-expansion-visuals.css";

export { WEB_MOTION_EXPANSION_VISUAL_IDS };
export type { WebMotionExpansionVisualId };

type WebMotionComponent = ComponentType<{ locale: Locale }>;

const WEB_MOTION_VISUALS: Readonly<Record<WebMotionExpansionVisualId, WebMotionComponent>> = {
  "rolling-counter": RollingCounterVisual,
  "damped-drawer": DampedDrawerVisual,
  "scroll-reveal": ScrollRevealVisual,
  "hero-reveal": HeroRevealVisual,
  marquee: MarqueeVisual,
  "horizontal-scroll": HorizontalScrollVisual,
  "clip-path-reveal": ClipPathRevealVisual,
};

function inferWebMotionVisualId(example: InteractiveExample): WebMotionExpansionVisualId | null {
  const firstStepId = example.steps[0]?.id ?? "";
  const separatorIndex = firstStepId.indexOf("__");
  if (separatorIndex <= 0) return null;
  const candidate = firstStepId.slice(0, separatorIndex) as WebMotionExpansionVisualId;
  return candidate in WEB_MOTION_VISUALS ? candidate : null;
}

export function renderWebMotionExpansionVisual(example: InteractiveExample, locale: Locale) {
  const id = inferWebMotionVisualId(example);
  if (!id) return null;
  const Visual = WEB_MOTION_VISUALS[id];
  const normalized: Locale = locale === "en" ? "en" : "zh";
  return (
    <VisualLocaleContext.Provider value={normalized}>
      <Visual locale={normalized} />
    </VisualLocaleContext.Provider>
  );
}
