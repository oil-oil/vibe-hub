"use client";

import { useId, useRef, useState } from "react";
import type { InteractiveExample } from "../../src/content/model/types";
import { renderMotionExpansionVisual } from "./expansion/motion-expansion-visuals";
import { GitExpansionVisual, resolveGitExpansionVisualId } from "./expansion/git-expansion-visuals";
import { renderDesignExpansionVisual } from "./expansion/design-expansion-visuals";

export default function InteractiveExampleVisual({
  kind,
  example,
  locale,
}: {
  kind?: string;
  example: InteractiveExample;
  locale: "zh" | "en";
}) {
  const gitExpansionId = resolveGitExpansionVisualId(kind, example);
  const [index, setIndex] = useState(0);
  const panelId = useId();
  const controlsRef = useRef<HTMLDivElement>(null);
  const motionExpansionVisual = renderMotionExpansionVisual(example, locale);
  if (motionExpansionVisual) return motionExpansionVisual;
  if (gitExpansionId) {
    return <GitExpansionVisual kind={gitExpansionId} example={example} locale={locale} />;
  }
  const designVisual = renderDesignExpansionVisual(example, locale);
  if (designVisual) return designVisual;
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
