"use client";

import { useEffect, useMemo, useState } from "react";
import type { KeyboardEvent } from "react";
import { useStepAutoplay } from "./concept-visuals";
import type { FlowEntry, FlowLesson } from "../src/content/model/types.ts";
import { shufflePracticeOptions } from "./catalog/practice-shuffle.ts";

type BrowserState = "editing" | "sending" | "waiting" | "refreshing" | "loading" | "success";
type ApiState = "idle" | "request" | "response" | "read";
type BackendState = "idle" | "checking" | "writing" | "reading" | "done";
type DatabaseState = "stale" | "writing" | "saved" | "reading";
type Packet = "out" | "at-backend" | "at-db" | "in" | "out-read" | null;
type Zone = "frontend" | "api" | "backend" | "database";
type Scene = {
  browser: BrowserState;
  api: ApiState;
  backend: BackendState;
  database: DatabaseState;
  packet: Packet;
  activeZones: readonly Zone[];
};
type BoundaryData =
  | string
  | {
      readonly title?: string;
      readonly detail?: string;
      readonly text?: string;
      readonly label?: string;
    }
  | null
  | undefined;

const ZONE_META = {
  frontend: {
    zh: "前端 · 浏览器",
    en: "Frontend · Browser",
    hintZh: "用户看得到、点得到的一层",
    hintEn: "What users see and touch",
  },
  api: {
    zh: "API · 约定",
    en: "API · Contract",
    hintZh: "请求与响应的共同约定",
    hintEn: "Shared request / response rules",
  },
  backend: {
    zh: "后端",
    en: "Backend",
    hintZh: "可信规则真正执行的地方",
    hintEn: "Where trusted rules run",
  },
  database: {
    zh: "数据库",
    en: "Database",
    hintZh: "长期保存数据的地方",
    hintEn: "Where data stays long-term",
  },
};

/** 每个步骤对应的图解状态：四区 + 飞包位置，而不是文字卡片。 */
function sceneFor(stepId: string | undefined): Scene {
  switch (stepId) {
    case "input":
      return {
        browser: "editing",
        api: "idle",
        backend: "idle",
        database: "stale",
        packet: null,
        activeZones: ["frontend"],
      };
    case "request":
      return {
        browser: "sending",
        api: "request",
        backend: "idle",
        database: "stale",
        packet: "out",
        activeZones: ["frontend", "api"],
      };
    case "validate":
      return {
        browser: "waiting",
        api: "request",
        backend: "checking",
        database: "stale",
        packet: "at-backend",
        activeZones: ["api", "backend"],
      };
    case "write":
      return {
        browser: "waiting",
        api: "request",
        backend: "writing",
        database: "writing",
        packet: "at-db",
        activeZones: ["backend", "database"],
      };
    case "response":
      return {
        browser: "waiting",
        api: "response",
        backend: "done",
        database: "saved",
        packet: "in",
        activeZones: ["backend", "api"],
      };
    case "refresh":
      return {
        browser: "refreshing",
        api: "idle",
        backend: "idle",
        database: "saved",
        packet: null,
        activeZones: ["frontend"],
      };
    case "read":
      return {
        browser: "loading",
        api: "read",
        backend: "reading",
        database: "reading",
        packet: "out-read",
        activeZones: ["backend", "database"],
      };
    case "display":
      return {
        browser: "success",
        api: "response",
        backend: "done",
        database: "saved",
        packet: null,
        activeZones: ["frontend"],
      };
    default:
      return {
        browser: "editing",
        api: "idle",
        backend: "idle",
        database: "stale",
        packet: null,
        activeZones: [],
      };
  }
}

function focusZonesFor(entryId: string): Zone[] {
  if (entryId === "frontend") return ["frontend"];
  if (entryId === "api") return ["api"];
  if (entryId === "backend") return ["backend"];
  if (entryId === "database") return ["database"];
  return [];
}

function zoneClass(zone: Zone, scene: Scene, focusZones: readonly Zone[]): string {
  const parts = [`fj-zone`, `fj-${zone}`];
  if (scene.activeZones.includes(zone)) parts.push("is-active");
  if (focusZones.includes(zone)) parts.push("is-focus");
  return parts.join(" ");
}

function BrowserScene({ state, isEn }: { state: BrowserState; isEn: boolean }) {
  const name = isEn ? "Aiko" : "小林";
  const showSaved = state === "success";
  const showPending = state === "sending" || state === "waiting";
  const showRefresh = state === "refreshing";
  const showLoading = state === "loading";
  const busyField = showPending || showLoading || showRefresh;
  const buttonLabel = showSaved
    ? isEn
      ? "Saved"
      : "已保存"
    : showPending
      ? isEn
        ? "Saving…"
        : "保存中…"
      : showLoading
        ? isEn
          ? "Loading…"
          : "读取中…"
        : isEn
          ? "Save"
          : "保存";

  return (
    <div className={`fj-browser-frame browser-${state}`}>
      <div className="fj-browser-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>app.example.com/profile</span>
      </div>
      <div className="fj-browser-page">
        <div className="fj-profile-card">
          <div className="fj-avatar" aria-hidden="true">
            {name.slice(0, 1)}
          </div>
          <div className="fj-profile-fields">
            <label>
              <span>{isEn ? "Display name" : "昵称"}</span>
              <div
                className={`fj-input${busyField ? " is-busy" : ""}${showSaved ? " is-saved" : ""}`}
              >
                {showRefresh ? "…" : name}
              </div>
            </label>
            <button
              type="button"
              className={`fj-save-btn${showPending || showLoading ? " is-busy" : ""}${showSaved ? " is-done" : ""}`}
              tabIndex={-1}
            >
              {buttonLabel}
            </button>
          </div>
        </div>
        {showSaved && (
          <div className="fj-toast is-ok" aria-hidden="true">
            {isEn ? "Updated from the real response" : "已按服务端真实结果更新"}
          </div>
        )}
        {showRefresh && (
          <div className="fj-toast is-info" aria-hidden="true">
            {isEn ? "Page reloading…" : "页面正在刷新…"}
          </div>
        )}
        {showLoading && (
          <div className="fj-toast is-info" aria-hidden="true">
            {isEn ? "Reading the same saved record…" : "正在读取同一条已保存记录…"}
          </div>
        )}
      </div>
    </div>
  );
}

function ApiScene({ state, isEn }: { state: ApiState; isEn: boolean }) {
  const isRead = state === "read";
  const showRequest = state === "request" || state === "read" || state === "response";
  const showResponse = state === "response";
  const method = isRead ? "GET" : "POST";

  return (
    <div className={`fj-api-card api-${state}`}>
      <div
        className={`fj-api-block${showRequest && !showResponse ? " is-on" : ""}${showResponse ? " is-done" : ""}${!showRequest ? " is-idle" : ""}`}
      >
        {showRequest ? (
          <>
            <div className="fj-api-line">
              <b>{method}</b>
              <code>/api/profile</code>
            </div>
            <pre>
              {isRead ? (isEn ? "id = 7" : "id = 7") : `{ "name": "${isEn ? "Aiko" : "小林"}" }`}
            </pre>
          </>
        ) : (
          <>
            <div className="fj-api-line">
              <b>API</b>
              <code>/api/profile</code>
            </div>
            <pre>{isEn ? "URL · method · body" : "地址 · 方法 · 数据"}</pre>
          </>
        )}
      </div>
      <div className="fj-api-arrow" aria-hidden="true">
        {showResponse ? "←" : showRequest ? "→" : "·"}
      </div>
      <div
        className={`fj-api-block response${showResponse ? " is-on" : ""}${!showResponse ? " is-idle" : ""}`}
      >
        {showResponse ? (
          <>
            <div className="fj-api-line">
              <b className="ok">200</b>
              <code>{isEn ? "OK" : "成功"}</code>
            </div>
            <pre>{`{ "ok": true }`}</pre>
          </>
        ) : (
          <>
            <div className="fj-api-line">
              <b className="muted">—</b>
              <code>{isEn ? "response" : "响应"}</code>
            </div>
            <pre>{isEn ? "status · body" : "状态码 · 内容"}</pre>
          </>
        )}
      </div>
    </div>
  );
}

function BackendScene({ state, isEn }: { state: BackendState; isEn: boolean }) {
  const pastCheck = state === "writing" || state === "done" || state === "reading";
  const checks = isEn
    ? [
        { id: "auth", label: "Signed-in user?", pass: state !== "idle", run: state === "checking" },
        {
          id: "rules",
          label: "Name length OK?",
          pass: pastCheck || state === "checking",
          run: state === "checking",
        },
        { id: "perm", label: "Allowed to update?", pass: pastCheck, run: state === "checking" },
        {
          id: "persist",
          label: state === "reading" ? "Query by same id" : "Write only after checks",
          pass: state === "writing" || state === "done" || state === "reading",
          run: state === "writing" || state === "reading",
        },
      ]
    : [
        { id: "auth", label: "已登录？", pass: state !== "idle", run: state === "checking" },
        {
          id: "rules",
          label: "昵称长度合法？",
          pass: pastCheck || state === "checking",
          run: state === "checking",
        },
        { id: "perm", label: "有权限改这条？", pass: pastCheck, run: state === "checking" },
        {
          id: "persist",
          label: state === "reading" ? "按同一 id 查询" : "校验通过再写入",
          pass: state === "writing" || state === "done" || state === "reading",
          run: state === "writing" || state === "reading",
        },
      ];

  const statusLabel =
    {
      idle: isEn ? "Waiting for request" : "等待请求",
      checking: isEn ? "Checking rules…" : "正在检查规则…",
      writing: isEn ? "Writing to database…" : "正在写入数据库…",
      reading: isEn ? "Reading from database…" : "正在查询数据库…",
      done: isEn ? "Returning result" : "正在返回结果",
    }[state] || (isEn ? "Idle" : "空闲");

  return (
    <div className={`fj-backend-panel backend-${state}`}>
      <div className="fj-backend-status">
        <span
          className={`fj-pulse${state !== "idle" && state !== "done" ? " is-on" : ""}`}
          aria-hidden="true"
        />
        <strong>{statusLabel}</strong>
      </div>
      <ul className="fj-check-list">
        {checks.map((item) => (
          <li
            className={`${item.pass ? "is-pass" : ""}${item.run && !item.pass ? " is-run" : ""}`}
            key={item.id}
          >
            <i aria-hidden="true">{item.pass ? "✓" : "·"}</i>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DatabaseScene({ state, isEn }: { state: DatabaseState; isEn: boolean }) {
  const saved = state === "writing" || state === "saved" || state === "reading";
  const name = saved ? (isEn ? "Aiko" : "小林") : isEn ? "Momo" : "小明";
  const stamp = saved ? (isEn ? "just now" : "刚刚") : isEn ? "yesterday" : "昨天";

  return (
    <div className={`fj-db-panel db-${state}`}>
      <div className="fj-db-head">
        <strong>profiles</strong>
        <span>{isEn ? "table" : "表"}</span>
      </div>
      <table className="fj-db-table">
        <thead>
          <tr>
            <th>id</th>
            <th>{isEn ? "name" : "昵称"}</th>
            <th>{isEn ? "updated" : "更新"}</th>
          </tr>
        </thead>
        <tbody>
          <tr
            className={`fj-db-row${state === "writing" ? " is-writing" : ""}${state === "saved" ? " is-saved" : ""}${state === "reading" ? " is-reading" : ""}${state === "stale" ? " is-stale" : ""}`}
          >
            <td>7</td>
            <td>
              <b>{name}</b>
              {state === "writing" && <em>{isEn ? "writing…" : "写入中…"}</em>}
              {state === "reading" && <em>{isEn ? "read" : "读出"}</em>}
            </td>
            <td>{stamp}</td>
          </tr>
        </tbody>
      </table>
      <div className="fj-db-disk" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

/**
 * 区间连接：纯 CSS 水平箭头，避免字符字形基线不齐导致“歪”。
 * 方法信息由 API 区自己展示（POST / GET / 200）。
 */
function PathLink({ live, reverse = false }: { live: boolean; reverse?: boolean }) {
  return (
    <div
      className={`fj-path${live ? " is-live" : ""}${reverse ? " is-back" : ""}`}
      aria-hidden="true"
    >
      <span className="fj-path-arrow" />
    </div>
  );
}

/**
 * 一次保存的系统旅程图解：浏览器 → API 约定 → 后端 → 数据库。
 * 步骤控制只保留一条：上一步 / 当前说明 / 下一步。
 */
function FlowJourney({
  lesson,
  entryId,
  isEn,
}: {
  lesson: FlowLesson;
  entryId: string;
  isEn: boolean;
}) {
  const steps = lesson.steps || [];
  const focusIds = lesson.focusStepIds || [];
  const focusZones = focusZonesFor(entryId);
  const { index, select, nudge, stageProps } = useStepAutoplay(Math.max(1, steps.length), 3200);
  const active = steps[index];
  const scene = sceneFor(active?.id);
  const isFocusStep = focusIds.includes(active?.id ?? "");
  const total = steps.length;
  const packet = scene.packet;
  const path1Live = packet === "out" || packet === "out-read" || packet === "in";
  const path1Back = packet === "in";
  const path2Live = packet === "at-backend";
  const path3Live = packet === "at-db";

  if (!steps.length) return null;

  return (
    <div
      className="flow-journey"
      tabIndex={0}
      aria-label={
        isEn
          ? "Save journey diagram; use arrow keys to switch steps"
          : "一次保存的系统旅程图解，可用左右方向键切换步骤"
      }
      onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          nudge(-1);
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          nudge(1);
        }
      }}
      {...stageProps}
    >
      <div className="fj-scene" data-step={active?.id || ""}>
        <div className={zoneClass("frontend", scene, focusZones)}>
          <header className="fj-zone-head">
            <strong>{isEn ? ZONE_META.frontend.en : ZONE_META.frontend.zh}</strong>
          </header>
          <BrowserScene state={scene.browser} isEn={isEn} />
        </div>

        <PathLink live={path1Live} reverse={path1Back} />

        <div className={zoneClass("api", scene, focusZones)}>
          <header className="fj-zone-head">
            <strong>{isEn ? ZONE_META.api.en : ZONE_META.api.zh}</strong>
          </header>
          <ApiScene state={scene.api} isEn={isEn} />
        </div>

        <PathLink live={path2Live} />

        <div className={zoneClass("backend", scene, focusZones)}>
          <header className="fj-zone-head">
            <strong>{isEn ? ZONE_META.backend.en : ZONE_META.backend.zh}</strong>
          </header>
          <BackendScene state={scene.backend} isEn={isEn} />
        </div>

        <PathLink live={path3Live} />

        <div className={zoneClass("database", scene, focusZones)}>
          <header className="fj-zone-head">
            <strong>{isEn ? ZONE_META.database.en : ZONE_META.database.zh}</strong>
          </header>
          <DatabaseScene state={scene.database} isEn={isEn} />
        </div>
      </div>

      <div className="fj-control" role="group" aria-label={isEn ? "Step controls" : "步骤切换"}>
        <button
          type="button"
          className="fj-nav"
          disabled={index <= 0}
          onClick={() => select(index - 1)}
        >
          {isEn ? "Previous" : "上一步"}
        </button>
        <div className="fj-now" aria-live="polite">
          <div className="fj-now-head">
            <span className="fj-now-index">
              {index + 1} / {total}
            </span>
            <strong>{active?.label}</strong>
            {isFocusStep && <em>{isEn ? "Focus" : "本页重点"}</em>}
          </div>
          {(active?.detail || active?.owner) && (
            <p className="fj-now-detail">
              {active?.owner ? <span>{active.owner}</span> : null}
              {active?.detail}
            </p>
          )}
        </div>
        <button
          type="button"
          className="fj-nav"
          disabled={index >= total - 1}
          onClick={() => select(index + 1)}
        >
          {isEn ? "Next" : "下一步"}
        </button>
      </div>
    </div>
  );
}

function flowLessonFor(entry: FlowEntry, isEn: boolean): FlowLesson | null {
  const lesson = entry.flowLesson;
  if (!isEn || !lesson.en) return lesson;
  return {
    ...lesson,
    ...lesson.en,
    steps: lesson.en.steps ?? lesson.steps,
    focusStepIds: lesson.en.focusStepIds ?? lesson.focusStepIds,
    boundary: lesson.en.boundary ?? lesson.boundary,
    practice: {
      ...lesson.practice,
      ...lesson.en.practice,
      options: lesson.en.practice?.options ?? lesson.practice.options,
    },
    agentPrompt: lesson.en.agentPrompt ?? lesson.agentPrompt,
  };
}

function Boundary({ boundary }: { boundary: BoundaryData }) {
  if (!boundary) return null;
  if (typeof boundary === "string") {
    return <aside className="flow-boundary">{boundary}</aside>;
  }

  return (
    <aside className="flow-boundary">
      {boundary.title && <strong>{boundary.title}</strong>}
      <span>{boundary.detail || boundary.text || boundary.label}</span>
    </aside>
  );
}

/**
 * Data contract:
 * entry.flowLesson = { title, instruction, steps, focusStepIds, boundary,
 *   practice: { title, options }, agentPrompt, en?: same shape }
 */
export default function FlowDetails({
  entry,
  isEn,
  showPractice = true,
  showAgentPrompt = false,
}: {
  entry: FlowEntry;
  isEn: boolean;
  showPractice?: boolean;
  showAgentPrompt?: boolean;
}) {
  const lesson = flowLessonFor(entry, isEn);
  const [selectedId, setSelectedId] = useState<string | undefined>(undefined);
  const [promptLang, setPromptLang] = useState<"zh" | "en">("zh");
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const lessonKey = `${entry.id}-${isEn ? "en" : "zh"}`;

  useEffect(() => {
    setSelectedId(undefined);
    setPromptLang("zh");
    setCopiedPrompt(false);
  }, [lessonKey]);

  useEffect(() => {
    if (!copiedPrompt) return;
    const timer = window.setTimeout(() => setCopiedPrompt(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copiedPrompt]);

  const practice = lesson?.practice;
  const options = useMemo(() => {
    const rawOptions = practice?.options || [];
    return shufflePracticeOptions(rawOptions, `${entry.id}:${lessonKey}`);
  }, [practice?.options, entry.id, lessonKey]);
  const selected = useMemo(
    () => options.find((option) => option.id === selectedId) || null,
    [options, selectedId],
  );

  if (!lesson) return null;

  return (
    <div className="flow-details">
      <section className="flow-overview" aria-labelledby="flow-lesson-title">
        <h2 id="flow-lesson-title">{lesson.title}</h2>
        <p>{lesson.instruction}</p>
      </section>

      <FlowJourney key={lessonKey} lesson={lesson} entryId={entry.id} isEn={isEn} />

      <Boundary boundary={lesson.boundary} />

      {showPractice && practice && (
        <section className="flow-practice" aria-labelledby="flow-practice-title">
          <div className="flow-practice-heading">
            <span className="flow-practice-kicker">{isEn ? "Quick check" : "选择题"}</span>
            <span className="flow-practice-hint">
              {isEn ? "Choose the best answer" : "选择一个你认为最合适的答案"}
            </span>
          </div>
          <h2 id="flow-practice-title">{practice.title}</h2>
          <div className="flow-practice-options" role="radiogroup" aria-label={practice.title}>
            {options.map((option, index) => {
              const isSelected = selectedId === option.id;
              const answerState = isSelected
                ? option.correct
                  ? " is-correct"
                  : " is-incorrect"
                : "";
              return (
                <button
                  className={`flow-practice-option${answerState}`}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  aria-describedby={isSelected ? "flow-practice-feedback" : undefined}
                  key={option.id}
                  onClick={() => setSelectedId(option.id)}
                >
                  <span className="flow-practice-marker" aria-hidden="true">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="flow-practice-label">{option.label}</span>
                  {isSelected && (
                    <span className="flow-practice-state" aria-hidden="true">
                      {option.correct ? "✓" : "×"}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          {selected && (
            <div
              className={`flow-practice-feedback${selected.correct ? " is-correct" : " is-incorrect"}`}
              id="flow-practice-feedback"
              role="status"
              aria-live="polite"
            >
              <span className="flow-practice-feedback-icon" aria-hidden="true">
                {selected.correct ? "✓" : "!"}
              </span>
              <div>
                <strong>
                  {selected.correct
                    ? isEn
                      ? "Correct"
                      : "回答正确"
                    : isEn
                      ? "Try again"
                      : "这个答案不太对"}
                </strong>
                <p>{selected.feedback}</p>
              </div>
            </div>
          )}
        </section>
      )}

      {showAgentPrompt &&
        lesson.agentPrompt &&
        (() => {
          const zhPrompt = entry.flowLesson?.agentPrompt || lesson.agentPrompt;
          const enPrompt = entry.flowLesson?.en?.agentPrompt || "";
          const hasBilingual = !isEn && Boolean(enPrompt && enPrompt !== zhPrompt);
          const showEnglish = isEn || (hasBilingual && promptLang === "en");
          const activePrompt = showEnglish ? enPrompt || zhPrompt : zhPrompt;
          const copyLabel = isEn
            ? copiedPrompt
              ? "Copied prompt"
              : "Copy prompt"
            : copiedPrompt
              ? "已复制这段要求"
              : "复制这段要求";

          return (
            <section
              className="flow-agent-prompt"
              aria-label={isEn ? "Agent prompt" : "Agent 提示词"}
            >
              <div className="flow-agent-head">
                <h2>{isEn ? "You can say this to an AI Agent" : "你可以这样告诉 AI Agent"}</h2>
                {hasBilingual && (
                  <div className="prompt-lang-toggle" role="group" aria-label="提示词语言切换">
                    <button
                      type="button"
                      className={promptLang === "zh" ? "is-active" : undefined}
                      aria-pressed={promptLang === "zh"}
                      onClick={() => setPromptLang("zh")}
                    >
                      中文
                    </button>
                    <button
                      type="button"
                      className={promptLang === "en" ? "is-active" : undefined}
                      aria-pressed={promptLang === "en"}
                      onClick={() => setPromptLang("en")}
                    >
                      EN
                    </button>
                  </div>
                )}
              </div>
              <blockquote lang={showEnglish ? "en" : undefined}>
                <span className="flow-agent-quote" aria-hidden="true">
                  “
                </span>
                <p>{activePrompt}</p>
                <button
                  type="button"
                  className={`prompt-copy flow-agent-copy${copiedPrompt ? " is-copied" : ""}`}
                  aria-label={copyLabel}
                  title={copyLabel}
                  onClick={() => {
                    const result = navigator.clipboard?.writeText(activePrompt);
                    if (result?.then)
                      result.then(
                        () => setCopiedPrompt(true),
                        () => setCopiedPrompt(true),
                      );
                    else setCopiedPrompt(true);
                  }}
                >
                  {copiedPrompt ? (
                    <svg className="ui-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="m5 12.5 4.2 4.2L19 7" />
                    </svg>
                  ) : (
                    <svg className="ui-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect x="8" y="8" width="11" height="11" rx="2" />
                      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
                    </svg>
                  )}
                </button>
              </blockquote>
            </section>
          );
        })()}
    </div>
  );
}
