"use client";

import { useState } from "react";
import {
  BoxModelVisual,
  BrowserStorageVisual,
  ComponentVisual,
  CorsVisual,
  OverflowVisual,
  PortVisual,
  RedirectVisual,
  SeoVisual,
  StateVisual,
} from "./visuals/foundation-concepts/layout-web-visuals";
import { Stage, VISUALS, type Locale, type VisualData } from "./visuals/foundation-concepts/shared";
import {
  ChartVisual,
  ChatUiVisual,
  DarkModeVisual,
  DesignTokenVisual,
  FilterVisual,
  HallucinationVisual,
  ResponsiveVisual,
  SearchVisual,
} from "./visuals/foundation-concepts/ui-data-visuals";

function VisualBody({ kind, locale, index }: { kind: string; locale: Locale; index: number }) {
  if (kind === "component") return <ComponentVisual locale={locale} index={index} />;
  if (kind === "state") return <StateVisual locale={locale} index={index} />;
  if (kind === "port") return <PortVisual locale={locale} index={index} />;
  if (kind === "box-model") return <BoxModelVisual locale={locale} index={index} />;
  if (kind === "overflow") return <OverflowVisual locale={locale} index={index} />;
  if (kind === "cors") return <CorsVisual locale={locale} index={index} />;
  if (kind === "browser-storage") return <BrowserStorageVisual locale={locale} index={index} />;
  if (kind === "seo") return <SeoVisual locale={locale} index={index} />;
  if (kind === "redirect") return <RedirectVisual locale={locale} index={index} />;
  if (kind === "ai-hallucination") return <HallucinationVisual locale={locale} index={index} />;
  if (kind === "chat-ui") return <ChatUiVisual locale={locale} index={index} />;
  if (kind === "responsive-design") return <ResponsiveVisual locale={locale} index={index} />;
  if (kind === "search") return <SearchVisual locale={locale} index={index} />;
  if (kind === "filter") return <FilterVisual locale={locale} index={index} />;
  if (kind === "chart") return <ChartVisual locale={locale} index={index} />;
  if (kind === "dark-mode") return <DarkModeVisual locale={locale} index={index} />;
  if (kind === "design-token") return <DesignTokenVisual locale={locale} index={index} />;
  return null;
}

export const FOUNDATION_VISUAL_IDS = new Set(Object.keys(VISUALS));

export default function FoundationConceptVisual({
  kind,
  locale = "zh",
}: {
  kind: string;
  locale?: Locale;
}) {
  const data: VisualData | undefined = VISUALS[kind as keyof typeof VISUALS];
  const [index, setIndex] = useState<number>(0);
  if (!data) return null;
  return (
    <Stage kind={kind} data={data} locale={locale} index={index} setIndex={setIndex}>
      <VisualBody kind={kind} locale={locale} index={index} />
    </Stage>
  );
}
