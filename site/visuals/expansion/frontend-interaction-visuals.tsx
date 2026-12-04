"use client";

import { useContext, useEffect, useRef, useState } from "react";
import { SceneControls, VisualLocaleContext, VisualStage } from "../shared-runtime";

function useFeLocale() {
  return useContext(VisualLocaleContext) === "en" ? "en" : "zh";
}

function t(locale: "zh" | "en", zh: string, en: string): string {
  return locale === "en" ? en : zh;
}

/* ---- 5. 焦点陷阱：弹窗打开时的 Tab 循环与关闭归位 ---- */

type FocusNodeId =
  "bg-nav" | "bg-search" | "bg-trigger" | "modal-close" | "modal-cancel" | "modal-confirm" | "lost";

const MODAL_ORDER: readonly FocusNodeId[] = ["modal-close", "modal-cancel", "modal-confirm"];
const LEAK_ORDER: readonly FocusNodeId[] = [
  "modal-close",
  "modal-cancel",
  "modal-confirm",
  "bg-nav",
  "bg-search",
  "bg-trigger",
];

export function FocusTrapVisual() {
  const locale = useFeLocale();
  const [trapOn, setTrapOn] = useState(true);
  const [open, setOpen] = useState(true);
  const [focused, setFocused] = useState<FocusNodeId>("modal-close");

  const activeOrder = trapOn ? MODAL_ORDER : LEAK_ORDER;
  const leaked =
    open && (focused === "bg-nav" || focused === "bg-search" || focused === "bg-trigger");

  function stepFocus(delta: 1 | -1) {
    if (!open) {
      setOpen(true);
      setFocused("modal-close");
      return;
    }
    const idx = activeOrder.indexOf(focused);
    const start = idx < 0 ? 0 : idx;
    const next = (start + delta + activeOrder.length) % activeOrder.length;
    setFocused(activeOrder[next]!);
  }

  function toggleModal() {
    if (open) {
      setOpen(false);
      setFocused(trapOn ? "bg-trigger" : "lost");
    } else {
      setOpen(true);
      setFocused("modal-close");
    }
  }

  function handleModeChange(index: number) {
    const nextTrap = index === 1;
    setTrapOn(nextTrap);
    setOpen(true);
    setFocused("modal-close");
  }

  return (
    <VisualStage
      label={t(
        locale,
        "模拟按 Tab、Shift+Tab 和 Esc，对比开启与未开启焦点陷阱的焦点走向",
        "Simulate Tab, Shift+Tab, and Escape to compare focus movement with and without a focus trap",
      )}
      className="wf-stage fe-stage"
      onPrevious={() => stepFocus(-1)}
      onNext={() => stepFocus(1)}
    >
      <div className="fe-control-bar">
        <SceneControls
          label={t(locale, "切换焦点陷阱开关", "Toggle focus trap")}
          items={[
            t(locale, "未开启（焦点泄漏到背景）", "Off (focus leaks behind)"),
            t(locale, "已开启（焦点锁在弹窗内）", "On (focus stays in modal)"),
          ]}
          value={trapOn ? 1 : 0}
          onChange={handleModeChange}
        />
        <div className="fe-key-actions">
          <button type="button" className="fe-toggle-btn" onClick={() => stepFocus(-1)}>
            {t(locale, "← Shift+Tab", "← Shift+Tab")}
          </button>
          <button type="button" className="fe-toggle-btn on" onClick={() => stepFocus(1)}>
            {t(locale, "按 Tab →", "Press Tab →")}
          </button>
          <button type="button" className="fe-toggle-btn" onClick={toggleModal}>
            {open
              ? t(locale, "按 Esc 关闭", "Press Esc to close")
              : t(locale, "重新打开弹窗", "Reopen modal")}
          </button>
        </div>
      </div>

      <div className="fe-ft-stage">
        <div className={`fe-ft-bg${open ? " is-dimmed" : ""}`}>
          <div className="fe-ft-bg-bar">
            <span className={`fe-ft-el${focused === "bg-nav" ? " is-focus" : ""}`}>
              {t(locale, "项目列表", "Projects")}
            </span>
            <span className={`fe-ft-el${focused === "bg-search" ? " is-focus" : ""}`}>
              {t(locale, "搜索框", "Search")}
            </span>
          </div>
          <div className="fe-ft-bg-card">
            <span>{t(locale, "2026 季度计划文档", "2026 Quarterly Plan")}</span>
            <span className={`fe-ft-el is-trigger${focused === "bg-trigger" ? " is-focus" : ""}`}>
              {t(locale, "删除项目（触发按钮）", "Delete project (trigger)")}
            </span>
          </div>
        </div>

        {open && (
          <div
            className="fe-ft-dialog"
            role="dialog"
            aria-label={t(locale, "示例删除弹窗", "Sample delete dialog")}
          >
            <div className="fe-ft-dialog-head">
              <strong>{t(locale, "确认删除该项目？", "Delete this project?")}</strong>
              <span className={`fe-ft-el${focused === "modal-close" ? " is-focus" : ""}`}>×</span>
            </div>
            <p>{t(locale, "删除后无法恢复。", "This action cannot be undone.")}</p>
            <div className="fe-ft-dialog-actions">
              <span className={`fe-ft-el${focused === "modal-cancel" ? " is-focus" : ""}`}>
                {t(locale, "取消", "Cancel")}
              </span>
              <span
                className={`fe-ft-el is-danger${focused === "modal-confirm" ? " is-focus" : ""}`}
              >
                {t(locale, "确认删除", "Confirm delete")}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="fe-ft-status">
        <strong className={leaked || focused === "lost" ? "fe-bad" : "fe-ok"}>
          {!open
            ? focused === "bg-trigger"
              ? t(
                  locale,
                  "弹窗已关闭：焦点准确回到原“删除项目”按钮",
                  "Modal closed: focus returned to the original Delete button",
                )
              : t(
                  locale,
                  "弹窗已关闭：焦点丢失，键盘用户被迫从页面顶部重新 Tab",
                  "Modal closed: focus was lost and dropped back to page top",
                )
            : leaked
              ? t(
                  locale,
                  "焦点已穿透遮罩落到背景页面！按回车可能误触发背后的导航或按钮",
                  "Focus escaped behind the backdrop! Pressing Enter could trigger hidden page controls",
                )
              : trapOn
                ? t(
                    locale,
                    "焦点在「× → 取消 → 确认删除」之间循环，不会越出弹窗",
                    "Focus cycles strictly across × → Cancel → Confirm delete inside the dialog",
                  )
                : t(
                    locale,
                    "焦点目前还在弹窗内；继续点「按 Tab →」超过最后一个按钮就会泄漏到背景",
                    "Focus is still inside the dialog; press Tab past the last button to watch it leak behind",
                  )}
        </strong>
      </div>
    </VisualStage>
  );
}

/* ---- 6. 乐观更新：先即时响应，失败自动回滚（3 条可独立勾选/收藏的微内容卡片） ---- */

type ReqPhase = "idle" | "pending" | "committed" | "rolled-back";

interface OptItemState {
  readonly id: string;
  readonly titleZh: string;
  readonly titleEn: string;
  readonly tagZh: string;
  readonly tagEn: string;
  readonly starred: boolean;
  readonly count: number;
  readonly phase: ReqPhase;
}

const INITIAL_OPT_ITEMS: readonly OptItemState[] = [
  {
    id: "motion",
    titleZh: "前端动效检查清单",
    titleEn: "Frontend Motion Checklist",
    tagZh: "体验",
    tagEn: "UX",
    starred: false,
    count: 128,
    phase: "idle",
  },
  {
    id: "safe-area",
    titleZh: "全面屏安全区验收表",
    titleEn: "Mobile Safe-Area Audit",
    tagZh: "布局",
    tagEn: "Layout",
    starred: true,
    count: 64,
    phase: "idle",
  },
  {
    id: "form-error",
    titleZh: "表单校验提示文案规范",
    titleEn: "Form Error Copy Specs",
    tagZh: "交互",
    tagEn: "Forms",
    starred: false,
    count: 92,
    phase: "idle",
  },
];

export function OptimisticUiVisual() {
  const locale = useFeLocale();
  const [strategy, setStrategy] = useState<"wait" | "optimistic">("optimistic");
  const [networkOk, setNetworkOk] = useState(true);
  const [items, setItems] = useState<readonly OptItemState[]>(INITIAL_OPT_ITEMS);
  const [lastPhase, setLastPhase] = useState<ReqPhase>("idle");
  const [lastTargetId, setLastTargetId] = useState<string | null>(null);
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
    };
  }, []);

  function clearAllTimers() {
    timersRef.current.forEach((timer) => clearTimeout(timer));
    timersRef.current.clear();
  }

  function resetDemo(nextStrategy?: "wait" | "optimistic", nextNet?: boolean) {
    clearAllTimers();
    if (nextStrategy) setStrategy(nextStrategy);
    if (typeof nextNet === "boolean") setNetworkOk(nextNet);
    setItems(INITIAL_OPT_ITEMS);
    setLastPhase("idle");
    setLastTargetId(null);
  }

  function handleToggleItem(id: string) {
    const target = items.find((item) => item.id === id);
    if (!target || target.phase === "pending") return;

    const prevStarred = target.starred;
    const prevCount = target.count;
    const nextStarred = !prevStarred;
    const nextCount = prevCount + (nextStarred ? 1 : -1);

    setLastTargetId(id);
    setLastPhase("pending");
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        return {
          ...item,
          phase: "pending",
          starred: strategy === "optimistic" ? nextStarred : prevStarred,
          count: strategy === "optimistic" ? nextCount : prevCount,
        };
      }),
    );

    const timer = setTimeout(() => {
      timersRef.current.delete(id);
      if (networkOk) {
        setItems((prev) =>
          prev.map((item) =>
            item.id === id
              ? { ...item, starred: nextStarred, count: nextCount, phase: "committed" }
              : item,
          ),
        );
        setLastPhase("committed");
      } else {
        setItems((prev) =>
          prev.map((item) =>
            item.id === id
              ? { ...item, starred: prevStarred, count: prevCount, phase: "rolled-back" }
              : item,
          ),
        );
        setLastPhase("rolled-back");
      }
    }, 520);

    timersRef.current.set(id, timer);
  }

  const lastItem = lastTargetId ? items.find((item) => item.id === lastTargetId) : null;
  const lastTitle = lastItem ? t(locale, lastItem.titleZh, lastItem.titleEn) : "";

  return (
    <VisualStage
      label={t(
        locale,
        "点击任意条目收藏按钮，体验保守等待与乐观更新在网络正常和失败时的界面表现",
        "Click any item's Star button to compare wait-for-server vs optimistic UI when the network succeeds or fails",
      )}
      className="wf-stage fe-stage"
    >
      <div className="fe-control-bar">
        <SceneControls
          label={t(locale, "选择更新策略", "Choose update strategy")}
          items={[
            t(locale, "保守等待（等接口 520ms）", "Wait for server (520ms)"),
            t(locale, "乐观更新（0ms 响应 + 失败回滚）", "Optimistic UI (0ms + rollback)"),
          ]}
          value={strategy === "wait" ? 0 : 1}
          onChange={(index) => resetDemo(index === 0 ? "wait" : "optimistic")}
        />
        <SceneControls
          label={t(locale, "模拟接口结果", "Simulate server result")}
          items={[
            t(locale, "接口成功 (200)", "Request succeeds (200)"),
            t(locale, "模拟失败 (500)", "Request fails (500)"),
          ]}
          value={networkOk ? 0 : 1}
          onChange={(index) => resetDemo(undefined, index === 0)}
        />
      </div>

      <div className="fe-split-grid">
        <div className="fe-opt-feed">
          <div className="fe-opt-feed-head">
            <strong>{t(locale, "常用验收清单", "QA Checklists")}</strong>
            <span>{t(locale, "点击任意一条收藏", "Click any item to star")}</span>
          </div>
          <div className="fe-opt-list">
            {items.map((item) => {
              const title = t(locale, item.titleZh, item.titleEn);
              const tag = t(locale, item.tagZh, item.tagEn);
              return (
                <div
                  key={item.id}
                  className={`fe-opt-row${item.phase === "rolled-back" ? " is-error" : ""}`}
                >
                  <div className="fe-opt-row-info">
                    <div className="fe-opt-row-title">
                      <span className="fe-opt-tag">{tag}</span>
                      <strong>{title}</strong>
                    </div>
                    <span className="fe-opt-row-sub">
                      {item.phase === "pending"
                        ? strategy === "optimistic"
                          ? t(locale, "界面已即时切换 · 后台同步中…", "Updated locally · Syncing…")
                          : t(locale, "等待接口返回中…", "Waiting for server…")
                        : item.phase === "committed"
                          ? t(locale, "服务端已确认保存", "Saved on server")
                          : item.phase === "rolled-back"
                            ? t(locale, "请求失败，已撤回原状态", "Failed — rolled back")
                            : t(locale, "点击右侧按钮实测手感", "Click button to test")}
                    </span>
                  </div>
                  <button
                    type="button"
                    className={`fe-opt-star${item.starred ? " is-starred" : ""}${item.phase === "pending" ? " is-pending" : ""}`}
                    onClick={() => handleToggleItem(item.id)}
                    disabled={item.phase === "pending"}
                    aria-pressed={item.starred}
                  >
                    <span>{item.starred ? "★" : "☆"}</span>
                    <span>
                      {item.phase === "pending" && strategy === "wait"
                        ? t(locale, "请求中…", "Saving…")
                        : item.count}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
          {lastPhase === "rolled-back" && (
            <div className="fe-opt-toast" role="status">
              {strategy === "optimistic"
                ? t(
                    locale,
                    `保存失败（500）：「${lastTitle}」已自动回滚到原状态`,
                    `Save failed (500): "${lastTitle}" rolled back to its prior state.`,
                  )
                : t(
                    locale,
                    `保存失败（500）：「${lastTitle}」状态未改变`,
                    `Save failed (500): "${lastTitle}" stayed unchanged.`,
                  )}
            </div>
          )}
        </div>

        <div className="fe-inspector">
          <div className="fe-metric-row">
            <span>{t(locale, "界面反馈延迟", "UI feedback delay")}</span>
            <strong className={strategy === "optimistic" ? "fe-ok" : ""}>
              {strategy === "optimistic" ? "0ms" : "520ms"}
            </strong>
          </div>
          <div className="fe-metric-row">
            <span>{t(locale, "最近一次请求阶段", "Latest request phase")}</span>
            <strong
              className={
                lastPhase === "rolled-back" ? "fe-bad" : lastPhase === "committed" ? "fe-ok" : ""
              }
            >
              {lastPhase === "idle" && t(locale, "等待点击左侧条目", "Idle — click any Star")}
              {lastPhase === "pending" &&
                (strategy === "optimistic"
                  ? t(locale, "界面已提前更新 · 后台同步中", "UI updated optimistically · Syncing")
                  : t(locale, "按钮等待中 · 界面尚未变化", "Waiting for server · UI unchanged"))}
              {lastPhase === "committed" &&
                t(locale, "服务端已确认，状态保留", "Server confirmed; state kept")}
              {lastPhase === "rolled-back" &&
                (strategy === "optimistic"
                  ? t(
                      locale,
                      "接口报错 → 已自动撤回并提示",
                      "Server failed → Rolled back with error",
                    )
                  : t(
                      locale,
                      "接口报错 → 保持原状态并提示",
                      "Server failed → Original state kept",
                    ))}
            </strong>
          </div>
          <div className="fe-metric-row">
            <span>{t(locale, "当前已收藏条目数", "Starred items")}</span>
            <strong>
              {items.filter((item) => item.starred).length} / {items.length}
            </strong>
          </div>
          <p className="fe-explain">
            {t(
              locale,
              "乐观更新的核心不是“只改前端”，而是先立即反馈、同时发请求，并在失败时把数据和界面安全撤回原值。",
              "Optimistic UI is not a fake frontend toggle: it updates immediately, syncs in the background, and cleanly rolls back if the server rejects it.",
            )}
          </p>
        </div>
      </div>
    </VisualStage>
  );
}

/* ---- 7. 虚拟列表：1,000 条数据只挂载可见窗口 ---- */

const TOTAL_ROWS = 1000;
const ROW_HEIGHT = 40;
const VIEWPORT_HEIGHT = 200;
const VISIBLE_COUNT = Math.ceil(VIEWPORT_HEIGHT / ROW_HEIGHT);
const OVERSCAN = 2;

export function VirtualListVisual() {
  const locale = useFeLocale();
  const [virtualOn, setVirtualOn] = useState(true);
  const [scrollTop, setScrollTop] = useState(0);
  const scrollerRef = useRef<HTMLDivElement>(null);

  const firstVisible = Math.min(
    TOTAL_ROWS - VISIBLE_COUNT,
    Math.max(0, Math.floor(scrollTop / ROW_HEIGHT)),
  );
  const startIndex = Math.max(0, firstVisible - OVERSCAN);
  const endIndex = Math.min(TOTAL_ROWS - 1, firstVisible + VISIBLE_COUNT + OVERSCAN - 1);
  const mountedCount = virtualOn ? endIndex - startIndex + 1 : TOTAL_ROWS;
  const topSpacer = startIndex * ROW_HEIGHT;
  const bottomSpacer = (TOTAL_ROWS - 1 - endIndex) * ROW_HEIGHT;

  const visibleIndices = Array.from(
    { length: endIndex - startIndex + 1 },
    (_, offset) => startIndex + offset,
  );

  function jumpToRow(rowIndex: number) {
    const targetTop = rowIndex * ROW_HEIGHT;
    setScrollTop(targetTop);
    if (scrollerRef.current) {
      scrollerRef.current.scrollTop = targetTop;
    }
  }

  return (
    <VisualStage
      label={t(
        locale,
        "上下滚动 1,000 条日志列表，对比全量渲染与虚拟列表实际挂载的 DOM 节点数",
        "Scroll a 1,000-row log list to compare full rendering vs virtual list mounted DOM nodes",
      )}
      className="wf-stage fe-stage"
    >
      <div className="fe-control-bar">
        <SceneControls
          label={t(locale, "选择渲染模式", "Choose render mode")}
          items={[
            t(locale, "普通全量渲染（1,000 节点）", "Full render (1,000 nodes)"),
            t(locale, "虚拟列表（只渲染可见窗口）", "Virtual list (window only)"),
          ]}
          value={virtualOn ? 1 : 0}
          onChange={(index) => setVirtualOn(index === 1)}
        />
        <div className="fe-key-actions">
          <button type="button" className="fe-toggle-btn" onClick={() => jumpToRow(0)}>
            {t(locale, "跳到 #1", "Jump #1")}
          </button>
          <button type="button" className="fe-toggle-btn" onClick={() => jumpToRow(480)}>
            {t(locale, "跳到 #481", "Jump #481")}
          </button>
          <button type="button" className="fe-toggle-btn" onClick={() => jumpToRow(990)}>
            {t(locale, "跳到 #991", "Jump #991")}
          </button>
        </div>
      </div>

      <div className="fe-split-grid">
        <div className="fe-vl-frame">
          <div className="fe-vl-head">
            <span>
              {t(locale, "操作日志（可真实上下滚动）", "Activity log (scroll vertically)")}
            </span>
            <code>
              #{firstVisible + 1} – #{Math.min(TOTAL_ROWS, firstVisible + VISIBLE_COUNT)}
            </code>
          </div>
          <div
            ref={scrollerRef}
            className="fe-vl-scroller"
            style={{ height: `${VIEWPORT_HEIGHT}px` }}
            onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}
            tabIndex={0}
            aria-label={t(locale, "1000 条示例日志滚动区", "1,000-row sample log scroll area")}
          >
            <div style={{ height: `${topSpacer}px` }} aria-hidden="true" />
            {visibleIndices.map((rowIndex) => {
              const inView = rowIndex >= firstVisible && rowIndex < firstVisible + VISIBLE_COUNT;
              return (
                <div
                  key={rowIndex}
                  className={`fe-vl-row${inView ? " is-inview" : " is-buffer"}`}
                  style={{ height: `${ROW_HEIGHT}px` }}
                >
                  <code>#{String(rowIndex + 1).padStart(4, "0")}</code>
                  <span>{t(locale, `构建任务记录 · 状态正常`, `Build task log · Status OK`)}</span>
                  <em>{inView ? t(locale, "可见", "Visible") : t(locale, "缓冲", "Buffer")}</em>
                </div>
              );
            })}
            <div style={{ height: `${bottomSpacer}px` }} aria-hidden="true" />
          </div>
        </div>

        <div className="fe-inspector">
          <div className="fe-metric-row">
            <span>{t(locale, "总数据条数", "Total data items")}</span>
            <strong>{TOTAL_ROWS.toLocaleString()}</strong>
          </div>
          <div className="fe-metric-row">
            <span>{t(locale, "实际挂载的 DOM 行节点", "Mounted DOM row nodes")}</span>
            <strong className={virtualOn ? "fe-ok" : "fe-bad"}>
              {mountedCount.toLocaleString()}
            </strong>
          </div>
          <div className="fe-metric-row">
            <span>{t(locale, "上下占位高度（模拟滚动条）", "Top / bottom spacer height")}</span>
            <code>
              {virtualOn
                ? `${topSpacer}px / ${bottomSpacer}px`
                : t(locale, "无（全部撑开）", "None (all mounted)")}
            </code>
          </div>
          <p className="fe-explain">
            {virtualOn
              ? t(
                  locale,
                  "无论滚到第 1 条还是第 991 条，页面里始终只维护约 9 个真实 DOM 行节点，其余高度由上下空白占位撑起。",
                  "Whether you are at row #1 or #991, the DOM only keeps ~9 real row nodes alive while top and bottom spacers preserve the full scrollbar.",
                )
              : t(
                  locale,
                  "全量渲染会把 1,000 条（甚至上万条）全部插入 DOM 树，首屏挂载慢、内存高，滚动时极易掉帧。",
                  "Full rendering inserts all 1,000 (or 10,000+) rows into the DOM at once, slowing initial mount and causing scroll jank.",
                )}
          </p>
        </div>
      </div>
    </VisualStage>
  );
}
