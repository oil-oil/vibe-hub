import { Suspense, type ComponentType } from "react";
import type { InteractiveExample } from "../src/content/model/types";
import {
  createPreloadedComponent,
  type PreloadedComponentResource,
} from "./features/detail/preloaded-component";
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
  GIT_EXPANSION_VISUAL_ID_SET,
  LAYOUT_EXPANSION_VISUAL_ID_SET,
  MATERIAL_EXPANSION_VISUAL_ID_SET,
  MOTION_EXPANSION_VISUAL_ID_SET,
  PRODUCT_PLANNING_VISUAL_ID_SET,
  STACK_FRAMEWORK_VISUAL_ID_SET,
  TESTING_DELIVERY_VISUAL_ID_SET,
  craftDomains,
  WEB_MOTION_EXPANSION_VISUAL_ID_SET,
} from "./visuals/concept-visual-ids";
import { VisualLocaleContext, type Locale } from "./visuals/shared-runtime";

function preloadedVisualRegistry(
  loader: () => Promise<Readonly<Record<string, ComponentType>>>,
): PreloadedComponentResource<{ kind: string }> {
  return createPreloadedComponent<{ kind: string }>(() =>
    loader().then((registry) => ({
      default: function RegistryVisual({ kind }: { kind: string }) {
        const Component = registry[kind];
        return Component ? <Component /> : null;
      },
    })),
  );
}

const galleryIds = new Set<string>([
  "rembrandt-lighting",
  "butterfly-lighting",
  "rim-lighting",
  "chiaroscuro",
  "volumetric-lighting",
  "caustics",
  "fresnel-effect",
  "ambient-occlusion",
  "hard-soft-light",
  "bokeh",
  "tilt-shift",
  "anamorphic-flare",
  "focal-length-perspective",
  "dolly-zoom",
  "macro-photography",
  "chromatic-aberration",
  "vignette",
  "negative-prompt",
  "style-reference",
  "anodized-aluminum",
  "brushed-metal",
  "chamfer-highlight",
  "pvd-coating",
  "ceramic-glaze",
  "fluted-glass",
  "liquid-metal",
  "board-formed-concrete",
  "louvered-light",
  "cantilever",
  "material-juxtaposition",
  "diffused-skylight",
  "teal-and-orange",
  "high-low-key",
  "negative-space",
  "rule-of-thirds",
  "golden-ratio",
  "frame-within-a-frame",
  "leading-lines",
  "scale-contrast",
]);
const galleryResource = createPreloadedComponent<{ kind: string; locale: Locale }>(
  () => import("./visuals/gallery"),
);
const Gallery = galleryResource.Component;
const colorIds = new Set<string>([
  "color-rule-60-30-10",
  "monochromatic-accent",
  "hue-shifting",
  "split-complementary",
  "muted-palette",
]);
const colorResource = createPreloadedComponent<{ kind: string; locale: Locale }>(
  () => import("./visuals/craft/color"),
);
const ColorDemo = colorResource.Component;
const foundationConceptResource = createPreloadedComponent<{ kind: string; locale?: Locale }>(
  () => import("./foundation-concept-visuals"),
);
const testingDeliveryResource = createPreloadedComponent<{ kind: string; locale?: Locale }>(
  () => import("./testing-delivery-visuals"),
);
const agentOperationsResource = preloadedVisualRegistry(() =>
  import("./visuals/agent-operations-visuals").then((m) => m.AGENT_OPERATIONS_VISUALS),
);
const aiModelResource = preloadedVisualRegistry(() =>
  import("./visuals/ai-model-visuals").then((m) => m.AI_MODEL_VISUALS),
);
const productPlanningResource = preloadedVisualRegistry(() =>
  import("./visuals/product-planning-visuals").then((m) => m.PRODUCT_PLANNING_VISUALS),
);
const stackFrameworkResource = preloadedVisualRegistry(() =>
  import("./visuals/stack-framework-visuals").then((m) => m.STACK_FRAMEWORK_VISUALS),
);
const webFoundationResource = createPreloadedComponent<{ kind: string }>(
  () => import("./visuals/web-foundation-visuals"),
);
const frontendExpansionResource = createPreloadedComponent<{ kind: string }>(
  () => import("./visuals/expansion/frontend-expansion-visuals"),
);
const backendSystemResource = createPreloadedComponent<{ kind: string; locale?: Locale }>(
  () => import("./visuals/backend-system-visuals"),
);
const backendExpansionResource = createPreloadedComponent<{ kind: string; locale?: Locale }>(
  () => import("./visuals/expansion/backend-expansion-visuals"),
);
const aiToolsResource = createPreloadedComponent<{ kind: AiToolsVisualId }>(
  () => import("./visuals/ai-tools-visuals"),
);
const technologyExpansionResource = createPreloadedComponent<{
  kind: TechnologyExpansionVisualId;
  locale?: Locale;
}>(() => import("./visuals/expansion/technology-expansion-visuals"));
const aiExpansionResource = createPreloadedComponent<{
  kind: AiExpansionVisualId;
  locale?: Locale;
}>(() => import("./visuals/expansion/ai-expansion-visuals"));
const interactiveExampleResource = createPreloadedComponent<
  {
    kind?: string;
    example: InteractiveExample;
    locale: "zh" | "en";
  },
  typeof import("./visuals/interactive-example")
>(() => import("./visuals/interactive-example"));

const FoundationConceptVisual = foundationConceptResource.Component;
const TestingDeliveryVisual = testingDeliveryResource.Component;
const AgentOperationsVisual = agentOperationsResource.Component;
const AiModelVisual = aiModelResource.Component;
const ProductPlanningVisual = productPlanningResource.Component;
const StackFrameworkVisual = stackFrameworkResource.Component;
const WebFoundationVisual = webFoundationResource.Component;
const FrontendExpansionVisual = frontendExpansionResource.Component;
const BackendSystemVisual = backendSystemResource.Component;
const BackendExpansionVisual = backendExpansionResource.Component;
const AiToolsVisual = aiToolsResource.Component;
const TechnologyExpansionVisual = technologyExpansionResource.Component;
const AiExpansionVisual = aiExpansionResource.Component;
const InteractiveExampleVisual = interactiveExampleResource.Component;
const AI_TOOLS_VISUAL_ID_SET: ReadonlySet<string> = new Set(AI_TOOLS_VISUAL_IDS);

function resourceForVisualKind(kind: string): PreloadedComponentResource<never> | null {
  if (galleryIds.has(kind)) return galleryResource as PreloadedComponentResource<never>;
  if (colorIds.has(kind)) return colorResource as PreloadedComponentResource<never>;
  if (BACKEND_SYSTEM_VISUAL_ID_SET.has(kind))
    return backendSystemResource as PreloadedComponentResource<never>;
  if (BACKEND_EXPANSION_VISUAL_ID_SET.has(kind))
    return backendExpansionResource as PreloadedComponentResource<never>;
  if (AI_TOOLS_VISUAL_ID_SET.has(kind)) return aiToolsResource as PreloadedComponentResource<never>;
  if (AI_EXPANSION_VISUAL_ID_SET.has(kind))
    return aiExpansionResource as PreloadedComponentResource<never>;
  if (WEB_FOUNDATION_VISUAL_ID_SET.has(kind))
    return webFoundationResource as PreloadedComponentResource<never>;
  if (FRONTEND_EXPANSION_VISUAL_ID_SET.has(kind))
    return frontendExpansionResource as PreloadedComponentResource<never>;
  if (TECHNOLOGY_EXPANSION_VISUAL_ID_SET.has(kind))
    return technologyExpansionResource as PreloadedComponentResource<never>;
  if (STACK_FRAMEWORK_VISUAL_ID_SET.has(kind))
    return stackFrameworkResource as PreloadedComponentResource<never>;
  if (AI_MODEL_VISUAL_ID_SET.has(kind)) return aiModelResource as PreloadedComponentResource<never>;
  if (PRODUCT_PLANNING_VISUAL_ID_SET.has(kind))
    return productPlanningResource as PreloadedComponentResource<never>;
  if (AGENT_OPERATIONS_VISUAL_ID_SET.has(kind))
    return agentOperationsResource as PreloadedComponentResource<never>;
  if (TESTING_DELIVERY_VISUAL_ID_SET.has(kind))
    return testingDeliveryResource as PreloadedComponentResource<never>;
  if (FOUNDATION_CONCEPT_VISUAL_ID_SET.has(kind))
    return foundationConceptResource as PreloadedComponentResource<never>;
  return null;
}

function usesInteractiveExampleChunk(kind: string, example?: InteractiveExample): boolean {
  return Boolean(
    example ||
    craftDomains.has(kind) ||
    MOTION_EXPANSION_VISUAL_ID_SET.has(kind) ||
    LAYOUT_EXPANSION_VISUAL_ID_SET.has(kind) ||
    MATERIAL_EXPANSION_VISUAL_ID_SET.has(kind) ||
    WEB_MOTION_EXPANSION_VISUAL_ID_SET.has(kind) ||
    GIT_EXPANSION_VISUAL_ID_SET.has(kind),
  );
}

/**
 * Preload the domain visual chunk for a concept entry in parallel with its detail JSON
 * so ConceptVisual mounts synchronously without a secondary/tertiary Suspense waterfall.
 */
export async function preloadConceptVisual(
  kind: string | null | undefined,
  example?: InteractiveExample,
): Promise<void> {
  if (!kind && !example) return;
  const resolvedKind = kind || "";
  if (usesInteractiveExampleChunk(resolvedKind, example)) {
    const mod = await interactiveExampleResource.preloadModule();
    await mod.preloadInteractiveExampleVisual(resolvedKind, example);
    return;
  }
  const resource = resourceForVisualKind(resolvedKind);
  if (resource) {
    await resource.preload();
    return;
  }
  if (resolvedKind) {
    // Some concept terms only expose `example` inside their detail JSON; warm the
    // lightweight InteractiveExample shell in parallel when no static visual ID matches.
    await interactiveExampleResource.preload();
  }
}

export function isConceptVisualReady(
  kind: string | null | undefined,
  example?: InteractiveExample,
): boolean {
  if (!kind && !example) return true;
  const resolvedKind = kind || "";
  if (usesInteractiveExampleChunk(resolvedKind, example)) {
    const mod = interactiveExampleResource.getModule();
    if (!mod) return false;
    return mod.isInteractiveExampleVisualReady(resolvedKind, example);
  }
  const resource = resourceForVisualKind(resolvedKind);
  if (resource) return resource.isReady();
  return interactiveExampleResource.isReady();
}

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
  if (colorIds.has(kind))
    return (
      <Suspense fallback={null}>
        <ColorDemo key={kind} kind={kind} locale={normalizedLocale} />
      </Suspense>
    );
  if (galleryIds.has(kind))
    return (
      <Suspense fallback={null}>
        <Gallery key={kind} kind={kind} locale={normalizedLocale} />
      </Suspense>
    );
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
