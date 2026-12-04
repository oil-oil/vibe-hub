"use client";

import type { ComponentType } from "react";
import type { FrontendExpansionVisualId } from "./frontend-expansion-visual-ids";
import {
  ContainerQueryVisual,
  SafeAreaVisual,
  StackingContextVisual,
  ViewportVisual,
} from "./frontend-layout-visuals";
import {
  FocusTrapVisual,
  OptimisticUiVisual,
  VirtualListVisual,
} from "./frontend-interaction-visuals";

export const FRONTEND_EXPANSION_VISUALS = {
  viewport: ViewportVisual,
  "safe-area": SafeAreaVisual,
  "stacking-context": StackingContextVisual,
  "container-query": ContainerQueryVisual,
  "focus-trap": FocusTrapVisual,
  "optimistic-ui": OptimisticUiVisual,
  "virtual-list": VirtualListVisual,
} as const satisfies Record<FrontendExpansionVisualId, ComponentType>;

export default function FrontendExpansionVisual({ kind }: { kind: string }) {
  const Component = FRONTEND_EXPANSION_VISUALS[kind as keyof typeof FRONTEND_EXPANSION_VISUALS];
  return Component ? <Component /> : null;
}
