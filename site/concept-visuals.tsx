import { lazy, Suspense } from "react";
import type { InteractiveExample } from "../src/content/model/types";
import FoundationConceptVisual, { FOUNDATION_VISUAL_IDS } from "./foundation-concept-visuals";
import TestingDeliveryVisual, { TESTING_DELIVERY_VISUAL_IDS } from "./testing-delivery-visuals";
import { WEB_FOUNDATION_VISUAL_ID_SET } from "./visuals/web-foundation-visual-ids";
import { FRONTEND_EXPANSION_VISUAL_ID_SET } from "./visuals/expansion/frontend-expansion-visual-ids";
import { AGENT_OPERATIONS_VISUALS } from "./visuals/agent-operations-visuals";
import { BACKEND_SYSTEM_VISUAL_ID_SET } from "./visuals/backend-system-visual-ids";
import { BACKEND_EXPANSION_VISUAL_ID_SET } from "./visuals/expansion/backend-expansion-visual-ids";
import { AI_MODEL_VISUALS } from "./visuals/ai-model-visuals";
import { PRODUCT_PLANNING_VISUALS } from "./visuals/product-planning-visuals";
import { STACK_FRAMEWORK_VISUALS } from "./visuals/stack-framework-visuals";
import {
  TECHNOLOGY_EXPANSION_VISUAL_ID_SET,
  type TechnologyExpansionVisualId,
} from "./visuals/expansion/technology-expansion-visual-ids";
import { AI_TOOLS_VISUAL_IDS, type AiToolsVisualId } from "./visuals/ai-tools-visual-ids";
import {
  AI_EXPANSION_VISUAL_ID_SET,
  type AiExpansionVisualId,
} from "./visuals/expansion/ai-expansion-visual-ids";
import { VisualLocaleContext, type Locale } from "./visuals/shared-runtime";

const WebFoundationVisual = lazy(() => import("./visuals/web-foundation-visuals"));
const FrontendExpansionVisual = lazy(
  () => import("./visuals/expansion/frontend-expansion-visuals"),
);
const BackendSystemVisual = lazy(() => import("./visuals/backend-system-visuals"));
const BackendExpansionVisual = lazy(() => import("./visuals/expansion/backend-expansion-visuals"));
const AiToolsVisual = lazy(() => import("./visuals/ai-tools-visuals"));
const TechnologyExpansionVisual = lazy(
  () => import("./visuals/expansion/technology-expansion-visuals"),
);
const AiExpansionVisual = lazy(() => import("./visuals/expansion/ai-expansion-visuals"));
const InteractiveExampleVisual = lazy(() => import("./visuals/interactive-example"));
const AI_TOOLS_VISUAL_ID_SET: ReadonlySet<string> = new Set(AI_TOOLS_VISUAL_IDS);

export { useStepAutoplay } from "./visuals/shared-runtime";

const VISUALS = {
  ...STACK_FRAMEWORK_VISUALS,
  ...AI_MODEL_VISUALS,
  ...PRODUCT_PLANNING_VISUALS,
  ...AGENT_OPERATIONS_VISUALS,
};

export default function ConceptVisual({
  kind,
  locale = "zh",
  example,
}: {
  kind: string;
  locale?: Locale;
  example?: InteractiveExample;
}) {
  if (example)
    return (
      <Suspense fallback={null}>
        <InteractiveExampleVisual
          key={`${kind}-${locale}`}
          kind={kind}
          example={example}
          locale={locale}
        />
      </Suspense>
    );
  if (BACKEND_SYSTEM_VISUAL_ID_SET.has(kind)) {
    return (
      <Suspense fallback={null}>
        <BackendSystemVisual kind={kind} locale={locale} />
      </Suspense>
    );
  }
  if (BACKEND_EXPANSION_VISUAL_ID_SET.has(kind)) {
    return (
      <VisualLocaleContext.Provider value={locale === "en" ? "en" : "zh"}>
        <Suspense fallback={null}>
          <BackendExpansionVisual kind={kind} locale={locale} />
        </Suspense>
      </VisualLocaleContext.Provider>
    );
  }
  if (AI_TOOLS_VISUAL_ID_SET.has(kind)) {
    return (
      <VisualLocaleContext.Provider value={locale === "en" ? "en" : "zh"}>
        <Suspense fallback={null}>
          <AiToolsVisual kind={kind as AiToolsVisualId} />
        </Suspense>
      </VisualLocaleContext.Provider>
    );
  }
  if (AI_EXPANSION_VISUAL_ID_SET.has(kind)) {
    return (
      <VisualLocaleContext.Provider value={locale === "en" ? "en" : "zh"}>
        <Suspense fallback={null}>
          <AiExpansionVisual kind={kind as AiExpansionVisualId} locale={locale} />
        </Suspense>
      </VisualLocaleContext.Provider>
    );
  }
  if (WEB_FOUNDATION_VISUAL_ID_SET.has(kind)) {
    return (
      <VisualLocaleContext.Provider value={locale === "en" ? "en" : "zh"}>
        <Suspense fallback={null}>
          <WebFoundationVisual kind={kind} />
        </Suspense>
      </VisualLocaleContext.Provider>
    );
  }
  if (FRONTEND_EXPANSION_VISUAL_ID_SET.has(kind)) {
    return (
      <VisualLocaleContext.Provider value={locale === "en" ? "en" : "zh"}>
        <Suspense fallback={null}>
          <FrontendExpansionVisual kind={kind} />
        </Suspense>
      </VisualLocaleContext.Provider>
    );
  }
  if (TECHNOLOGY_EXPANSION_VISUAL_ID_SET.has(kind)) {
    return (
      <VisualLocaleContext.Provider value={locale === "en" ? "en" : "zh"}>
        <Suspense fallback={null}>
          <TechnologyExpansionVisual kind={kind as TechnologyExpansionVisualId} locale={locale} />
        </Suspense>
      </VisualLocaleContext.Provider>
    );
  }
  const Component = VISUALS[kind as keyof typeof VISUALS];
  if (Component) {
    return (
      <VisualLocaleContext.Provider value={locale === "en" ? "en" : "zh"}>
        <Component />
      </VisualLocaleContext.Provider>
    );
  }
  if (TESTING_DELIVERY_VISUAL_IDS.has(kind))
    return <TestingDeliveryVisual kind={kind} locale={locale} />;
  return FOUNDATION_VISUAL_IDS.has(kind) ? (
    <FoundationConceptVisual kind={kind} locale={locale} />
  ) : null;
}
