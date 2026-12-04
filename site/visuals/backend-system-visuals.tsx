"use client";

import { useState, type KeyboardEvent } from "react";
import type { BackendSystemVisualId } from "./backend-system-visual-ids";
import type { Locale } from "./shared-runtime";
import { DATA_RUNTIME_VISUALS } from "./backend-system/data-runtime-visuals";
import { QUEUE_SCALE_VISUALS } from "./backend-system/queue-scale-visuals";
import { text, type VisualData } from "./backend-system/shared";
import { MIGRATION_SCENES, QUEUE_TASK_SCENES } from "./backend-system/workbench-scenes";
import { ItemList, MigrationWorkbench, QueueTaskWorkbench } from "./backend-system/workbenches";

const VISUALS: Record<BackendSystemVisualId, VisualData> = {
  ...DATA_RUNTIME_VISUALS,
  ...QUEUE_SCALE_VISUALS,
};

export default function BackendSystemVisual({
  kind,
  locale = "zh",
}: {
  kind: string;
  locale?: Locale;
}) {
  const data = VISUALS[kind as BackendSystemVisualId];
  const [index, setIndex] = useState(0);
  if (!data) return null;
  const queueScene = QUEUE_TASK_SCENES[index] ?? QUEUE_TASK_SCENES[0];
  const migrationScene = MIGRATION_SCENES[index] ?? MIGRATION_SCENES[0];
  const standardScene = data.scenes[index] ?? data.scenes[0];
  const currentOutcome =
    data.variant === "queue-task"
      ? queueScene.outcome
      : data.variant === "migration"
        ? migrationScene.outcome
        : standardScene.outcome;
  const isEn = locale === "en";
  const move = (delta: number) => setIndex((value) => Math.max(0, Math.min(2, value + delta)));

  return (
    <section
      className={`system-concept-visual interactive-demo mode-${data.mode} state-${index}`}
      tabIndex={0}
      aria-label={`${text(data.label, locale)}${isEn ? ". Use left and right arrow keys to change state." : "，可用左右方向键切换状态。"}`}
      onKeyDown={(event: KeyboardEvent<HTMLElement>) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        move(event.key === "ArrowLeft" ? -1 : 1);
      }}
    >
      <div
        className="system-visual-controls"
        role="group"
        aria-label={isEn ? "Change visual state" : "切换图解状态"}
      >
        {data.tabs.map((tab, tabIndex) => (
          <button
            type="button"
            className={tabIndex === index ? "is-active" : ""}
            aria-pressed={tabIndex === index}
            onClick={() => setIndex(tabIndex)}
            key={tab[0]}
          >
            {text(tab, locale)}
          </button>
        ))}
      </div>
      {data.variant === "queue-task" ? (
        <QueueTaskWorkbench scene={queueScene} locale={locale} />
      ) : data.variant === "migration" ? (
        <MigrationWorkbench scene={migrationScene} locale={locale} />
      ) : (
        <div className="system-visual-workbench">
          <header>
            <span>{text(data.label, locale)}</span>
            <b>{text(standardScene.badge, locale)}</b>
          </header>
          {data.mode === "observability" && (
            <div className="system-visual-bars" aria-hidden="true">
              {[38, 54 + index * 13, 44 + index * 20, 62 + index * 9, 50 + index * 16].map(
                (height, barIndex) => (
                  <i key={barIndex} style={{ height: `${Math.min(height, 96)}%` }} />
                ),
              )}
            </div>
          )}
          {data.mode === "instances" && (
            <div className="system-visual-router">{isEn ? "traffic / network" : "流量 / 网络"}</div>
          )}
          <ItemList mode={data.mode} items={standardScene.items} locale={locale} />
          <div className="system-visual-evidence">
            <span>{isEn ? "Evidence" : "可观察证据"}</span>
            <b>{text(standardScene.evidence, locale)}</b>
          </div>
        </div>
      )}
      <p>{text(currentOutcome, locale)}</p>
    </section>
  );
}
