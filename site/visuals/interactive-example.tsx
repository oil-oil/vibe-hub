"use client";

import { Suspense, useId, useRef, useState } from "react";
import type { InteractiveExample } from "../../src/content/model/types";
import { createPreloadedComponent } from "../features/detail/preloaded-component";
import {
  GIT_EXPANSION_STEP_PREFIX_TO_ID,
  GIT_EXPANSION_VISUAL_ID_SET,
  LAYOUT_EXPANSION_VISUAL_ID_SET,
  MATERIAL_EXPANSION_VISUAL_ID_SET,
  MOTION_EXPANSION_VISUAL_ID_SET,
  craftDomains,
  WEB_MOTION_EXPANSION_VISUAL_ID_SET,
  type GitExpansionVisualId,
} from "./concept-visual-ids";

const craftResources = new Map<
  string,
  ReturnType<typeof createPreloadedComponent<{ kind: string; locale: "zh" | "en" }>>
>([
  [
    "charts",
    createPreloadedComponent<{ kind: string; locale: "zh" | "en" }>(() => import("./craft/charts")),
  ] as const,
  [
    "identity",
    createPreloadedComponent<{ kind: string; locale: "zh" | "en" }>(
      () => import("./craft/identity"),
    ),
  ] as const,
  [
    "lettering",
    createPreloadedComponent<{ kind: string; locale: "zh" | "en" }>(
      () => import("./craft/lettering"),
    ),
  ] as const,
  [
    "movement",
    createPreloadedComponent<{ kind: string; locale: "zh" | "en" }>(
      () => import("./craft/movement"),
    ),
  ] as const,
]);
function craftResource(kind?: string, example?: InteractiveExample) {
  const id = kind || example?.steps[0]?.id.split("__")[0] || "";
  return craftResources.get(craftDomains.get(id) ?? "");
}
const motionExpansionResource = createPreloadedComponent<{
  example: InteractiveExample;
  locale: "zh" | "en";
}>(() =>
  import("./expansion/motion-expansion-visuals").then((mod) => ({
    default: function MotionExpansionWrapper({
      example,
      locale,
    }: {
      example: InteractiveExample;
      locale: "zh" | "en";
    }) {
      return mod.renderMotionExpansionVisual(example, locale);
    },
  })),
);

const materialExpansionResource = createPreloadedComponent<{
  example: InteractiveExample;
  locale: "zh" | "en";
}>(() =>
  import("./material-expansion-visuals").then((mod) => ({
    default: function MaterialExpansionWrapper({
      example,
      locale,
    }: {
      example: InteractiveExample;
      locale: "zh" | "en";
    }) {
      return mod.renderMaterialExpansionVisual(example, locale);
    },
  })),
);

const gitExpansionResource = createPreloadedComponent<{
  kind: GitExpansionVisualId;
  example: InteractiveExample;
  locale: "zh" | "en";
}>(() =>
  import("./expansion/git-expansion-visuals").then((mod) => ({
    default: mod.GitExpansionVisual,
  })),
);

const layoutExpansionResource = createPreloadedComponent<{
  kind?: string;
  example: InteractiveExample;
  locale: "zh" | "en";
}>(() =>
  import("./layout-expansion-visuals").then((mod) => ({
    default: function LayoutExpansionWrapper({
      kind,
      example,
      locale,
    }: {
      kind?: string;
      example: InteractiveExample;
      locale: "zh" | "en";
    }) {
      return mod.renderLayoutExpansionVisual(example, locale, kind);
    },
  })),
);

const webMotionExpansionResource = createPreloadedComponent<{
  example: InteractiveExample;
  locale: "zh" | "en";
}>(() =>
  import("./web-motion-expansion-visuals").then((mod) => ({
    default: function WebMotionExpansionWrapper({
      example,
      locale,
    }: {
      example: InteractiveExample;
      locale: "zh" | "en";
    }) {
      return mod.renderWebMotionExpansionVisual(example, locale);
    },
  })),
);

const MotionExpansionVisual = motionExpansionResource.Component;
const LayoutExpansionVisual = layoutExpansionResource.Component;
const MaterialExpansionVisual = materialExpansionResource.Component;
const WebMotionExpansionVisual = webMotionExpansionResource.Component;
const GitExpansionVisual = gitExpansionResource.Component;

function isLayoutExpansionExample(example?: InteractiveExample, kind?: string): boolean {
  if (kind && LAYOUT_EXPANSION_VISUAL_ID_SET.has(kind)) return true;
  const firstStepId = example?.steps[0]?.id ?? "";
  const separatorIndex = firstStepId.indexOf("__");
  if (separatorIndex <= 0) return false;
  return LAYOUT_EXPANSION_VISUAL_ID_SET.has(firstStepId.slice(0, separatorIndex));
}

function isWebMotionExpansionExample(example?: InteractiveExample, kind?: string): boolean {
  if (kind && WEB_MOTION_EXPANSION_VISUAL_ID_SET.has(kind)) return true;
  const firstStepId = example?.steps[0]?.id ?? "";
  const separatorIndex = firstStepId.indexOf("__");
  if (separatorIndex <= 0) return false;
  return WEB_MOTION_EXPANSION_VISUAL_ID_SET.has(firstStepId.slice(0, separatorIndex));
}

function isMotionExpansionExample(example?: InteractiveExample, kind?: string): boolean {
  if (kind && MOTION_EXPANSION_VISUAL_ID_SET.has(kind)) return true;
  const firstStepId = example?.steps[0]?.id ?? "";
  const separatorIndex = firstStepId.indexOf("__");
  if (separatorIndex <= 0) return false;
  return MOTION_EXPANSION_VISUAL_ID_SET.has(firstStepId.slice(0, separatorIndex));
}

function isMaterialExpansionExample(example?: InteractiveExample, kind?: string): boolean {
  if (kind && MATERIAL_EXPANSION_VISUAL_ID_SET.has(kind)) return true;
  const firstStepId = example?.steps[0]?.id ?? "";
  const separatorIndex = firstStepId.indexOf("__");
  if (separatorIndex <= 0) return false;
  return MATERIAL_EXPANSION_VISUAL_ID_SET.has(firstStepId.slice(0, separatorIndex));
}

function resolveGitVisualId(
  kind: string | undefined,
  example?: InteractiveExample,
): GitExpansionVisualId | null {
  if (kind && GIT_EXPANSION_VISUAL_ID_SET.has(kind)) return kind as GitExpansionVisualId;
  const firstStepId = example?.steps[0]?.id ?? "";
  if (!firstStepId) return null;
  for (const [prefix, id] of GIT_EXPANSION_STEP_PREFIX_TO_ID) {
    if (firstStepId.startsWith(prefix)) return id;
  }
  return null;
}

export function preloadInteractiveExampleVisual(
  kind: string | undefined,
  example?: InteractiveExample,
): Promise<void> {
  const craft = craftResource(kind, example);
  if (craft) return craft.preload().then(() => undefined);
  if (isMotionExpansionExample(example, kind)) {
    return motionExpansionResource.preload().then(() => undefined);
  }
  if (isLayoutExpansionExample(example, kind)) {
    return layoutExpansionResource.preload().then(() => undefined);
  }
  if (isMaterialExpansionExample(example, kind)) {
    return materialExpansionResource.preload().then(() => undefined);
  }
  if (isWebMotionExpansionExample(example, kind)) {
    return webMotionExpansionResource.preload().then(() => undefined);
  }
  if (resolveGitVisualId(kind, example)) {
    return gitExpansionResource.preload().then(() => undefined);
  }
  return Promise.resolve();
}

export function isInteractiveExampleVisualReady(
  kind: string | undefined,
  example?: InteractiveExample,
): boolean {
  const craft = craftResource(kind, example);
  if (craft) return craft.isReady();
  if (isMotionExpansionExample(example, kind)) return motionExpansionResource.isReady();
  if (isLayoutExpansionExample(example, kind)) return layoutExpansionResource.isReady();
  if (isMaterialExpansionExample(example, kind)) return materialExpansionResource.isReady();
  if (isWebMotionExpansionExample(example, kind)) return webMotionExpansionResource.isReady();
  return true;
}

export default function InteractiveExampleVisual({
  kind,
  example,
  locale,
}: {
  kind?: string;
  example: InteractiveExample;
  locale: "zh" | "en";
}) {
  const [index, setIndex] = useState(0);
  const panelId = useId();
  const controlsRef = useRef<HTMLDivElement>(null);
  const Craft = craftResource(kind, example)?.Component;
  if (Craft)
    return (
      <Suspense fallback={null}>
        <Craft
          key={kind}
          kind={kind || example.steps[0]?.id.split("__")[0] || ""}
          locale={locale}
        />
      </Suspense>
    );

  if (isMotionExpansionExample(example, kind)) {
    return (
      <Suspense fallback={null}>
        <MotionExpansionVisual example={example} locale={locale} />
      </Suspense>
    );
  }
  if (isLayoutExpansionExample(example, kind)) {
    return (
      <Suspense fallback={null}>
        <LayoutExpansionVisual kind={kind} example={example} locale={locale} />
      </Suspense>
    );
  }
  if (isMaterialExpansionExample(example, kind)) {
    return (
      <Suspense fallback={null}>
        <MaterialExpansionVisual example={example} locale={locale} />
      </Suspense>
    );
  }
  if (isWebMotionExpansionExample(example, kind)) {
    return (
      <Suspense fallback={null}>
        <WebMotionExpansionVisual example={example} locale={locale} />
      </Suspense>
    );
  }
  const gitExpansionId = resolveGitVisualId(kind, example);
  if (gitExpansionId) {
    return (
      <Suspense fallback={null}>
        <GitExpansionVisual kind={gitExpansionId} example={example} locale={locale} />
      </Suspense>
    );
  }
  const step = example.steps[index];
  if (!step) return null;
  return (
    <section className="interactive-demo record-example" aria-label={example.label}>
      <div
        ref={controlsRef}
        className="scene-controls"
        role="group"
        aria-label={locale === "en" ? "Change example state" : "切换示例状态"}
        onKeyDown={(event) => {
          if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
          event.preventDefault();
          event.stopPropagation();
          const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>("button");
          const focusedIndex = Array.from(buttons).findIndex(
            (button) => button === document.activeElement,
          );
          const current = focusedIndex < 0 ? index : focusedIndex;
          const next =
            event.key === "Home"
              ? 0
              : event.key === "End"
                ? example.steps.length - 1
                : Math.max(
                    0,
                    Math.min(
                      example.steps.length - 1,
                      current + (event.key === "ArrowRight" ? 1 : -1),
                    ),
                  );
          setIndex(next);
          buttons[next]?.focus();
        }}
      >
        {example.steps.map((item, position) => (
          <button
            type="button"
            key={item.id}
            className={index === position ? "on" : ""}
            aria-pressed={index === position}
            aria-controls={panelId}
            onClick={() => setIndex(position)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div id={panelId} className="record-example-body" data-step={step.id}>
        <div className="record-example-scene" dangerouslySetInnerHTML={{ __html: step.demo }} />
        <div className="record-example-feedback" role="status" aria-atomic="true">
          <p>{step.caption}</p>
        </div>
        {step.action && (
          <button
            type="button"
            className="record-example-action"
            aria-controls={panelId}
            onClick={() => {
              const next = example.steps.findIndex((item) => item.id === step.action?.target);
              if (next < 0) return;
              setIndex(next);
              controlsRef.current?.querySelectorAll<HTMLButtonElement>("button")[next]?.focus();
            }}
          >
            {step.action.label}
          </button>
        )}
      </div>
    </section>
  );
}
