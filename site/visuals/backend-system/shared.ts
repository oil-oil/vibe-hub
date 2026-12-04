import type { Locale } from "../shared-runtime";

export type Pair = readonly [zh: string, en: string];
export type VisualMode =
  "data" | "runtime" | "queue" | "resilience" | "instances" | "observability";
export type ItemState = "idle" | "active" | "blocked" | "error" | "success";

export type VisualItem = {
  readonly label: Pair;
  readonly value: Pair;
  readonly state: ItemState;
};

export type VisualScene = {
  readonly badge: Pair;
  readonly items: readonly VisualItem[];
  readonly evidence: Pair;
  readonly outcome: Pair;
};

export type VisualData = {
  readonly mode: VisualMode;
  readonly label: Pair;
  readonly tabs: readonly [Pair, Pair, Pair];
  readonly scenes: readonly [VisualScene, VisualScene, VisualScene];
  readonly variant?: "queue-task" | "migration";
};

export const p = (zh: string, en: string): Pair => [zh, en];
export const item = (label: Pair, value: Pair, state: ItemState): VisualItem => ({
  label,
  value,
  state,
});
export const scene = (
  badge: Pair,
  items: readonly VisualItem[],
  evidence: Pair,
  outcome: Pair,
): VisualScene => ({
  badge,
  items,
  evidence,
  outcome,
});
export const visual = (
  mode: VisualMode,
  label: Pair,
  tabs: readonly [Pair, Pair, Pair],
  scenes: readonly [VisualScene, VisualScene, VisualScene],
  variant?: VisualData["variant"],
): VisualData => ({ mode, label, tabs, scenes, variant });

export type QueueFlowNode = {
  readonly title: Pair;
  readonly detail: Pair;
  readonly state: ItemState;
};

export type QueueTaskScene = {
  readonly badge: Pair;
  readonly page: QueueFlowNode;
  readonly queue: QueueFlowNode;
  readonly worker: QueueFlowNode;
  readonly result: QueueFlowNode;
  readonly jobId: Pair;
  readonly evidence: Pair;
  readonly outcome: Pair;
};

export const queueNode = (title: Pair, detail: Pair, state: ItemState): QueueFlowNode => ({
  title,
  detail,
  state,
});

export type MigrationRow = {
  readonly id: string;
  readonly name: Pair;
  readonly statusValue: Pair;
  readonly state: ItemState;
};

export type MigrationStep = {
  readonly version: Pair;
  readonly detail: Pair;
  readonly state: ItemState;
};

export type MigrationScene = {
  readonly badge: Pair;
  readonly rows: readonly [MigrationRow, MigrationRow, MigrationRow];
  readonly steps: readonly [MigrationStep, MigrationStep, MigrationStep, MigrationStep];
  readonly history: Pair;
  readonly evidence: Pair;
  readonly outcome: Pair;
};

export const migrationRow = (
  id: string,
  name: Pair,
  statusValue: Pair,
  state: ItemState,
): MigrationRow => ({
  id,
  name,
  statusValue,
  state,
});

export const migrationStep = (version: Pair, detail: Pair, state: ItemState): MigrationStep => ({
  version,
  detail,
  state,
});

export const text = (pair: Pair, locale: Locale): string => pair[locale === "en" ? 1 : 0];
