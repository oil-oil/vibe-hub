"use client";

import type { Locale } from "../shared-runtime";
import {
  p,
  text,
  type MigrationScene,
  type QueueTaskScene,
  type VisualItem,
  type VisualMode,
} from "./shared";

export function ItemList({
  mode,
  items,
  locale,
}: {
  mode: VisualMode;
  items: readonly VisualItem[];
  locale: Locale;
}) {
  return (
    <div className={`system-visual-items mode-${mode}`}>
      {items.map((entry, index) => (
        <div
          className={`system-visual-item state-${entry.state}`}
          key={`${entry.label[0]}-${index}`}
        >
          <i aria-hidden="true" />
          <span>{text(entry.label, locale)}</span>
          <strong>{text(entry.value, locale)}</strong>
        </div>
      ))}
    </div>
  );
}

export function QueueTaskWorkbench({ scene, locale }: { scene: QueueTaskScene; locale: Locale }) {
  const nodes = [scene.page, scene.queue, scene.worker, scene.result];
  return (
    <div className="system-special-workbench system-queue-workbench">
      <header>
        <span>{text(p("报表导出任务", "Report export job"), locale)}</span>
        <b>{text(scene.badge, locale)}</b>
      </header>
      <div className="system-job-id">{text(scene.jobId, locale)}</div>
      <div
        className="system-queue-flow"
        aria-label={text(p("导出任务处理链路", "Export job processing path"), locale)}
      >
        {nodes.map((node) => (
          <div className={`system-queue-node state-${node.state}`} key={node.title[0]}>
            <i aria-hidden="true" />
            <span>{text(node.title, locale)}</span>
            <strong>{text(node.detail, locale)}</strong>
          </div>
        ))}
      </div>
      <div className="system-visual-evidence">
        <span>{text(p("可观察证据", "Evidence"), locale)}</span>
        <b>{text(scene.evidence, locale)}</b>
      </div>
    </div>
  );
}

export function MigrationWorkbench({ scene, locale }: { scene: MigrationScene; locale: Locale }) {
  return (
    <div className="system-special-workbench system-migration-workbench">
      <header>
        <span>
          {text(p("真实 users 表与迁移记录", "Live users table and migration log"), locale)}
        </span>
        <b>{text(scene.badge, locale)}</b>
      </header>
      <div className="system-migration-layout">
        <div className="system-data-table">
          <div className="system-data-row is-head">
            <span>id</span>
            <span>{text(p("name", "name"), locale)}</span>
            <span>status</span>
          </div>
          {scene.rows.map((row) => (
            <div className={`system-data-row state-${row.state}`} key={row.id}>
              <span>{row.id}</span>
              <strong>{text(row.name, locale)}</strong>
              <code>{text(row.statusValue, locale)}</code>
            </div>
          ))}
        </div>
        <ol className="system-migration-steps">
          {scene.steps.map((step) => (
            <li className={`state-${step.state}`} key={step.version[0]}>
              <i aria-hidden="true" />
              <span>{text(step.version, locale)}</span>
              <strong>{text(step.detail, locale)}</strong>
            </li>
          ))}
        </ol>
      </div>
      <div className="system-migration-history">
        <span>{text(p("执行记录", "Applied history"), locale)}</span>
        <code>{text(scene.history, locale)}</code>
      </div>
      <div className="system-visual-evidence">
        <span>{text(p("可观察证据", "Evidence"), locale)}</span>
        <b>{text(scene.evidence, locale)}</b>
      </div>
    </div>
  );
}
