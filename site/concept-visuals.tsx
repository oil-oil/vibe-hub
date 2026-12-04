import { lazy, Suspense, type ComponentType } from "react";
import type { InteractiveExample } from "../src/content/model/types";
import { WEB_FOUNDATION_VISUAL_ID_SET } from "./visuals/web-foundation-visual-ids";
import { FRONTEND_EXPANSION_VISUAL_ID_SET } from "./visuals/expansion/frontend-expansion-visual-ids";
import { BACKEND_SYSTEM_VISUAL_ID_SET } from "./visuals/backend-system-visual-ids";
import { BACKEND_EXPANSION_VISUAL_ID_SET } from "./visuals/expansion/backend-expansion-visual-ids";
import {
  TECHNOLOGY_EXPANSION_VISUAL_ID_SET,
  type TechnologyExpansionVisualId,
} from "./visuals/expansion/technology-expansion-visual-ids";
import { AI_TOOLS_VISUAL_IDS, type AiToolsVisualId } from "./visuals/ai-tools-visual-ids";
import {
  AI_EXPANSION_VISUAL_ID_SET,
  type AiExpansionVisualId,
} from "./visuals/expansion/ai-expansion-visual-ids";
import {
  AGENT_OPERATIONS_VISUAL_ID_SET,
  AI_MODEL_VISUAL_ID_SET,
  FOUNDATION_CONCEPT_VISUAL_ID_SET,
  PRODUCT_PLANNING_VISUAL_ID_SET,
  STACK_FRAMEWORK_VISUAL_ID_SET,
  TESTING_DELIVERY_VISUAL_ID_SET,
} from "./visuals/concept-visual-ids";
import { VisualLocaleContext, type Locale } from "./visuals/shared-runtime";

function lazyVisualRegistry(
  loader: () => Promise<Readonly<Record<string, ComponentType>>>,
): ComponentType<{ kind: string }> {
  return lazy(() =>
    loader().then((registry) => ({
      default: function RegistryVisual({ kind }: { kind: string }) {
        const Component = registry[kind];
        return Component ? <Component /> : null;
      },
    })),
  );
}

const FoundationConceptVisual = lazy(() => import("./foundation-concept-visuals"));
const TestingDeliveryVisual = lazy(() => import("./testing-delivery-visuals"));
const AgentOperationsVisual = lazyVisualRegistry(() =>
  import("./visuals/agent-operations-visuals").then((m) => m.AGENT_OPERATIONS_VISUALS),
);
const AiModelVisual = lazyVisualRegistry(() =>
  import("./visuals/ai-model-visuals").then((m) => m.AI_MODEL_VISUALS),
);
const ProductPlanningVisual = lazyVisualRegistry(() =>
  import("./visuals/product-planning-visuals").then((m) => m.PRODUCT_PLANNING_VISUALS),
);
const StackFrameworkVisual = lazyVisualRegistry(() =>
  import("./visuals/stack-framework-visuals").then((m) => m.STACK_FRAMEWORK_VISUALS),
);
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

export default function ConceptVisual({
  kind,
  locale = "zh",
  example,
}: {
  kind: string;
  locale?: Locale;
  example?: InteractiveExample;
}) {
  const normalizedLocale = locale === "en" ? "en" : "zh";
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
      <VisualLocaleContext.Provider value={normalizedLocale}>
        <Suspense fallback={null}>
          <BackendExpansionVisual kind={kind} locale={locale} />
        </Suspense>
      </VisualLocaleContext.Provider>
    );
  }
  if (AI_TOOLS_VISUAL_ID_SET.has(kind)) {
    return (
      <VisualLocaleContext.Provider value={normalizedLocale}>
        <Suspense fallback={null}>
          <AiToolsVisual kind={kind as AiToolsVisualId} />
        </Suspense>
      </VisualLocaleContext.Provider>
    );
  }
  if (AI_EXPANSION_VISUAL_ID_SET.has(kind)) {
    return (
      <VisualLocaleContext.Provider value={normalizedLocale}>
        <Suspense fallback={null}>
          <AiExpansionVisual kind={kind as AiExpansionVisualId} locale={locale} />
        </Suspense>
      </VisualLocaleContext.Provider>
    );
  }
  if (WEB_FOUNDATION_VISUAL_ID_SET.has(kind)) {
    return (
      <VisualLocaleContext.Provider value={normalizedLocale}>
        <Suspense fallback={null}>
          <WebFoundationVisual kind={kind} />
        </Suspense>
      </VisualLocaleContext.Provider>
    );
  }
  if (FRONTEND_EXPANSION_VISUAL_ID_SET.has(kind)) {
    return (
      <VisualLocaleContext.Provider value={normalizedLocale}>
        <Suspense fallback={null}>
          <FrontendExpansionVisual kind={kind} />
        </Suspense>
      </VisualLocaleContext.Provider>
    );
  }
  if (TECHNOLOGY_EXPANSION_VISUAL_ID_SET.has(kind)) {
    return (
      <VisualLocaleContext.Provider value={normalizedLocale}>
        <Suspense fallback={null}>
          <TechnologyExpansionVisual kind={kind as TechnologyExpansionVisualId} locale={locale} />
        </Suspense>
      </VisualLocaleContext.Provider>
    );
  }
  if (STACK_FRAMEWORK_VISUAL_ID_SET.has(kind)) {
    return (
      <VisualLocaleContext.Provider value={normalizedLocale}>
        <Suspense fallback={null}>
          <StackFrameworkVisual kind={kind} />
        </Suspense>
      </VisualLocaleContext.Provider>
    );
  }
  if (AI_MODEL_VISUAL_ID_SET.has(kind)) {
    return (
      <VisualLocaleContext.Provider value={normalizedLocale}>
        <Suspense fallback={null}>
          <AiModelVisual kind={kind} />
        </Suspense>
      </VisualLocaleContext.Provider>
    );
  }
  if (PRODUCT_PLANNING_VISUAL_ID_SET.has(kind)) {
    return (
      <VisualLocaleContext.Provider value={normalizedLocale}>
        <Suspense fallback={null}>
          <ProductPlanningVisual kind={kind} />
        </Suspense>
      </VisualLocaleContext.Provider>
    );
  }
  if (AGENT_OPERATIONS_VISUAL_ID_SET.has(kind)) {
    return (
      <VisualLocaleContext.Provider value={normalizedLocale}>
        <Suspense fallback={null}>
          <AgentOperationsVisual kind={kind} />
        </Suspense>
      </VisualLocaleContext.Provider>
    );
  }
  if (TESTING_DELIVERY_VISUAL_ID_SET.has(kind)) {
    return (
      <Suspense fallback={null}>
        <TestingDeliveryVisual kind={kind} locale={locale} />
      </Suspense>
    );
  }
  if (FOUNDATION_CONCEPT_VISUAL_ID_SET.has(kind)) {
    return (
      <Suspense fallback={null}>
        <FoundationConceptVisual kind={kind} locale={locale} />
      </Suspense>
    );
  }
  return null;
}
