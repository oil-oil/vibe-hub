"use client";

import { useId, useRef, useState } from "react";
import type { InteractiveExample } from "../../../src/content/model/types";
import { VisualLocaleContext } from "../visual-localization";
import {
  GIT_EXPANSION_GRAPHS,
  GIT_EXPANSION_VISUAL_IDS,
  type CommitEdgeSpec,
  type CommitNodeSpec,
  type GitExpansionVisualId,
  type LocalizedText,
  type NodeTone,
} from "./git-expansion-data";

const GIT_EXPANSION_SET: ReadonlySet<string> = new Set(GIT_EXPANSION_VISUAL_IDS);

const STEP_ID_TO_VISUAL_ID = new Map<string, GitExpansionVisualId>(
  GIT_EXPANSION_VISUAL_IDS.flatMap((visualId) =>
    GIT_EXPANSION_GRAPHS[visualId].map((step) => [step.stepId, visualId] as const),
  ),
);

const COL_X: Readonly<Record<CommitNodeSpec["col"], number>> = {
  0: 162,
  1: 278,
  2: 394,
  3: 510,
  4: 622,
};

const LANE_Y: Readonly<Record<CommitNodeSpec["lane"], number>> = {
  0: 78,
  1: 184,
};

export function resolveGitExpansionVisualId(
  kind: string | undefined,
  example: InteractiveExample,
): GitExpansionVisualId | null {
  if (kind && GIT_EXPANSION_SET.has(kind)) return kind as GitExpansionVisualId;
  const firstStepId = example.steps[0]?.id;
  if (!firstStepId) return null;
  return STEP_ID_TO_VISUAL_ID.get(firstStepId) ?? null;
}

function pick(pair: string | LocalizedText, locale: "zh" | "en"): string {
  if (typeof pair === "string") return pair;
  return locale === "en" ? pair[1] : pair[0];
}

function nodeColors(tone: NodeTone): {
  fill: string;
  stroke: string;
  text: string;
  opacity: number;
} {
  switch (tone) {
    case "brand":
      return {
        fill: "var(--brand)",
        stroke: "var(--brand)",
        text: "#ffffff",
        opacity: 1,
      };
    case "success":
      return {
        fill: "var(--green)",
        stroke: "var(--green)",
        text: "#ffffff",
        opacity: 1,
      };
    case "feature":
      return {
        fill: "var(--bg)",
        stroke: "var(--brand)",
        text: "var(--brand)",
        opacity: 1,
      };
    case "danger":
      return {
        fill: "var(--red)",
        stroke: "var(--red)",
        text: "#ffffff",
        opacity: 1,
      };
    case "ghost":
      return {
        fill: "var(--bg-soft)",
        stroke: "var(--border)",
        text: "var(--text-3)",
        opacity: 0.65,
      };
    default:
      return {
        fill: "var(--bg)",
        stroke: "var(--text-2)",
        text: "var(--text)",
        opacity: 1,
      };
  }
}

function edgeStroke(tone: CommitEdgeSpec["tone"]): string {
  switch (tone) {
    case "brand":
      return "var(--brand)";
    case "success":
      return "var(--green)";
    case "danger":
      return "var(--red)";
    default:
      return "var(--border)";
  }
}

function buildEdgePath(from: CommitNodeSpec, to: CommitNodeSpec, kind: CommitEdgeSpec["kind"]) {
  const x1 = COL_X[from.col];
  const y1 = LANE_Y[from.lane];
  const x2 = COL_X[to.col];
  const y2 = LANE_Y[to.lane];

  if (kind === "transfer") {
    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2 - (y1 > y2 ? 12 : -12);
    const startY = y1 > y2 ? y1 - 18 : y1 + 18;
    const endY = y1 > y2 ? y2 + 20 : y2 - 20;
    return `M ${x1} ${startY} Q ${midX} ${midY} ${x2} ${endY}`;
  }

  if (from.lane === to.lane) {
    return `M ${x1 + 17} ${y1} L ${x2 - 17} ${y2}`;
  }

  const ctrlX = x1 + (x2 - x1) * 0.45;
  return `M ${x1} ${y1 + (y2 > y1 ? 17 : -17)} C ${ctrlX} ${y1}, ${ctrlX} ${y2}, ${x2 - 17} ${y2}`;
}

function pillWidth(text: string): number {
  let units = 0;
  for (const char of text) {
    units += /[\u3400-\u9fff]/u.test(char) ? 14 : 8.5;
  }
  return Math.max(58, Math.min(188, Math.ceil(units + 20)));
}

function badgeClass(tone: "neutral" | "brand" | "success" | "danger" | undefined): string {
  if (tone === "success") return "gitx-badge is-success";
  if (tone === "danger") return "gitx-badge is-danger";
  if (tone === "brand") return "gitx-badge is-brand";
  return "gitx-badge";
}

function valueClass(tone: "neutral" | "brand" | "success" | "danger" | undefined): string {
  if (tone === "success") return "is-success";
  if (tone === "danger") return "is-error";
  if (tone === "brand") return "is-brand";
  return "";
}

export function GitExpansionVisual({
  kind,
  example,
  locale,
}: {
  kind: GitExpansionVisualId;
  example: InteractiveExample;
  locale: "zh" | "en";
}) {
  const [index, setIndex] = useState(0);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const panelId = useId();
  const markerId = useId().replace(/:/g, "");
  const controlsRef = useRef<HTMLDivElement>(null);

  const step = example.steps[index];
  const graphList = GIT_EXPANSION_GRAPHS[kind];
  const graph = graphList.find((item) => item.stepId === step?.id) ?? graphList[index];
  if (!step || !graph) return null;

  const nodeMap = new Map(graph.nodes.map((node) => [node.id, node]));
  const activeNode =
    (selectedNodeId ? nodeMap.get(selectedNodeId) : undefined) ??
    graph.nodes.find((node) => Boolean(node.pointer)) ??
    graph.nodes[graph.nodes.length - 1];

  const selectStep = (nextIndex: number) => {
    setIndex(nextIndex);
    setSelectedNodeId(null);
  };

  return (
    <VisualLocaleContext.Provider value={locale}>
      <section className="interactive-demo record-example gitx-example" aria-label={example.label}>
        <div
          ref={controlsRef}
          className="scene-controls"
          role="group"
          aria-label={locale === "en" ? "Change Git state step" : "切换 Git 状态步骤"}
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
            selectStep(next);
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
              onClick={() => selectStep(position)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div id={panelId} className="record-example-body gitx-body" data-step={step.id}>
          <header className="gitx-head">
            <code className="gitx-cmd">$ {pick(graph.command, locale)}</code>
            <span className={badgeClass(graph.badgeTone)}>{pick(graph.badge, locale)}</span>
          </header>

          <div
            className="gitx-canvas-scroll"
            role="region"
            tabIndex={0}
            aria-label={
              locale === "en"
                ? `${example.label}, scrollable commit tree`
                : `${example.label}，可横向查看的提交树`
            }
          >
            <svg
              className="gitx-svg"
              viewBox="0 0 680 272"
              role="img"
              aria-label={`${example.label}: ${step.label}`}
            >
              <defs>
                {(
                  [
                    ["brand", "var(--brand)"],
                    ["success", "var(--green)"],
                    ["danger", "var(--red)"],
                    ["neutral", "var(--text-3)"],
                  ] as const
                ).map(([toneKey, fill]) => (
                  <marker
                    key={toneKey}
                    id={`${markerId}-${toneKey}`}
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={fill} />
                  </marker>
                ))}
              </defs>

              {([0, 1] as const).map((laneIndex) => (
                <g key={laneIndex}>
                  <line
                    x1="128"
                    y1={LANE_Y[laneIndex]}
                    x2="656"
                    y2={LANE_Y[laneIndex]}
                    className="gitx-lane-guide"
                  />
                  <text
                    x="16"
                    y={LANE_Y[laneIndex] + 5}
                    className="gitx-lane-label"
                    fill="var(--text-2)"
                  >
                    {pick(graph.lanes[laneIndex], locale)}
                  </text>
                </g>
              ))}

              {graph.edges.map((edge, edgeIndex) => {
                const from = nodeMap.get(edge.from);
                const to = nodeMap.get(edge.to);
                if (!from || !to) return null;
                const toneKey = edge.tone ?? "neutral";
                return (
                  <path
                    key={`${edge.from}-${edge.to}-${edgeIndex}`}
                    d={buildEdgePath(from, to, edge.kind)}
                    fill="none"
                    stroke={edgeStroke(edge.tone)}
                    strokeWidth={edge.kind === "transfer" ? 2.5 : 2.5}
                    strokeDasharray={
                      edge.kind === "dashed" ? "5 5" : edge.kind === "transfer" ? "6 4" : undefined
                    }
                    markerEnd={
                      edge.kind === "transfer" ? `url(#${markerId}-${toneKey})` : undefined
                    }
                  />
                );
              })}

              {graph.nodes.map((node) => {
                const cx = COL_X[node.col];
                const cy = LANE_Y[node.lane];
                const colors = nodeColors(node.tone);
                const isSelected = activeNode?.id === node.id;
                const pointerLabel = node.pointer ? pick(node.pointer, locale) : null;
                const width = pointerLabel ? pillWidth(pointerLabel) : 0;
                const pillX = Math.max(124, Math.min(672 - width, cx - width / 2));
                const pillY = node.lane === 0 ? 16 : 236;
                const pointerFill =
                  node.pointerTone === "brand"
                    ? "var(--brand-light)"
                    : node.pointerTone === "success"
                      ? "var(--green-light)"
                      : node.pointerTone === "danger"
                        ? "var(--red-light)"
                        : "var(--bg-soft)";
                const pointerText =
                  node.pointerTone === "brand"
                    ? "var(--brand)"
                    : node.pointerTone === "success"
                      ? "var(--green)"
                      : node.pointerTone === "danger"
                        ? "var(--red)"
                        : "var(--text-2)";

                return (
                  <g
                    key={node.id}
                    className="gitx-node"
                    opacity={colors.opacity}
                    role="button"
                    tabIndex={0}
                    aria-label={`${node.code} (${node.hash}): ${pick(node.detail, locale)}`}
                    onClick={() => setSelectedNodeId(node.id)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setSelectedNodeId(node.id);
                      }
                    }}
                  >
                    {isSelected && (
                      <circle
                        cx={cx}
                        cy={cy}
                        r={22}
                        fill="none"
                        stroke="var(--brand)"
                        strokeWidth={2}
                        strokeDasharray="3 3"
                      />
                    )}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={17}
                      fill={colors.fill}
                      stroke={colors.stroke}
                      strokeWidth={2.5}
                    />
                    <text
                      x={cx}
                      y={cy + 5}
                      textAnchor="middle"
                      className="gitx-node-code"
                      fill={colors.text}
                    >
                      {node.code}
                    </text>
                    <text
                      x={cx}
                      y={cy + 36}
                      textAnchor="middle"
                      className="gitx-node-caption"
                      fill="var(--text-2)"
                    >
                      {pick(node.label, locale)}
                    </text>
                    {pointerLabel && (
                      <g>
                        <rect
                          x={pillX}
                          y={pillY}
                          width={width}
                          height={26}
                          rx={6}
                          fill={pointerFill}
                        />
                        <text
                          x={pillX + width / 2}
                          y={pillY + 18}
                          textAnchor="middle"
                          className="gitx-pointer-text"
                          fill={pointerText}
                        >
                          {pointerLabel}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {activeNode && (
            <div className="gitx-inspect" aria-live="polite">
              <span className="gitx-inspect-hash">{activeNode.hash}</span>
              <span>{pick(activeNode.detail, locale)}</span>
            </div>
          )}

          <div className="record-content gitx-evidence">
            {graph.evidence.map((row) => (
              <div className="record-row" key={row.label[0]}>
                <span>{pick(row.label, locale)}</span>
                <strong className={valueClass(row.tone)}>{pick(row.value, locale)}</strong>
              </div>
            ))}
          </div>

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
                selectStep(next);
                controlsRef.current?.querySelectorAll<HTMLButtonElement>("button")[next]?.focus();
              }}
            >
              {step.action.label}
            </button>
          )}
        </div>
      </section>
    </VisualLocaleContext.Provider>
  );
}
