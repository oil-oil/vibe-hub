"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { SceneControls, VisualStage } from "../shared-runtime";
import type { Locale } from "../shared-runtime";

function t(locale: Locale, zh: string, en: string): string {
  return locale === "en" ? en : zh;
}

/* ---- 6. View Transition (视图过渡) ---- */

const VT_CARDS = [
  {
    id: "type",
    tone: "tone-a",
    zh: "排版节奏手记",
    en: "Typography Notes",
    subZh: "字号与行距",
    subEn: "Scale & line height",
    bodyZh: "详情页通过同一个 view-transition-name 接住缩略图快照，放大成顶部头图。",
    bodyEn:
      "The detail header pairs the same view-transition-name to morph smoothly from the card cover.",
  },
  {
    id: "dark",
    tone: "tone-b",
    zh: "深色模式配色",
    en: "Dark Mode Palette",
    subZh: "对比度与层级",
    subEn: "Contrast & layers",
    bodyZh: "点左上角返回时，详情头图再原路缩回对应卡片槽位，视线始终知道回到了哪。",
    bodyEn:
      "Clicking Back shrinks the detail header back into its exact gallery slot so context stays clear.",
  },
  {
    id: "pace",
    tone: "tone-c",
    zh: "界面动效规范",
    en: "Motion Spec",
    subZh: "时长与缓动",
    subEn: "Timing & easing",
    bodyZh: "同一帧画面内每个共享名称必须唯一；旧浏览器无 startViewTransition 时直接切换。",
    bodyEn:
      "Each active transition name must be unique on screen; older browsers simply switch directly.",
  },
] as const;

type RectBox = { left: number; top: number; width: number; height: number };

export function ViewTransitionVisual({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState(0); // 0: shared element, 1: crossfade, 2: instant cut
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [reduced, setReduced] = useState(false);

  const coverRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const heroRef = useRef<HTMLDivElement>(null);
  const fromRectRef = useRef<RectBox | null>(null);

  const selectedCard = VT_CARDS.find((card) => card.id === selectedId) ?? null;

  const openCard = (id: string) => {
    const el = coverRefs.current[id];
    if (el) {
      const r = el.getBoundingClientRect();
      fromRectRef.current = { left: r.left, top: r.top, width: r.width, height: r.height };
    }
    setSelectedId(id);
  };

  const closeCard = () => {
    const el = heroRef.current;
    if (el) {
      const r = el.getBoundingClientRect();
      fromRectRef.current = { left: r.left, top: r.top, width: r.width, height: r.height };
    }
    setSelectedId(null);
  };

  useLayoutEffect(() => {
    const prev = fromRectRef.current;
    if (!prev || reduced || mode !== 0) {
      fromRectRef.current = null;
      return;
    }
    const target = selectedId ? heroRef.current : null;
    if (!target) {
      fromRectRef.current = null;
      return;
    }
    const next = target.getBoundingClientRect();
    if (!next.width || !next.height) return;
    const dx = prev.left - next.left;
    const dy = prev.top - next.top;
    const sx = prev.width / next.width;
    const sy = prev.height / next.height;

    target.style.transition = "none";
    target.style.transformOrigin = "top left";
    target.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
    void target.offsetWidth;
    target.style.transition = "transform 340ms cubic-bezier(0.22, 1, 0.36, 1)";
    target.style.transform = "translate(0, 0) scale(1, 1)";
    fromRectRef.current = null;
  }, [selectedId, mode, reduced]);

  return (
    <VisualStage
      label={t(locale, "视图过渡交互演示", "View transition interactive demo")}
      className="mex-stage"
      onPrevious={() => setMode((v) => Math.max(0, v - 1))}
      onNext={() => setMode((v) => Math.min(2, v + 1))}
    >
      <div className="mex-toolbar">
        <SceneControls
          items={[
            t(locale, "共享元素过渡", "Shared element"),
            t(locale, "整页交叉淡化", "Cross-fade"),
            t(locale, "硬切（无过渡）", "Instant cut"),
          ]}
          value={mode}
          onChange={setMode}
        />
        <div className="mex-toolbar-actions">
          <button
            type="button"
            className={`mex-toggle-btn${reduced ? " on" : ""}`}
            aria-pressed={reduced}
            onClick={() => setReduced((v) => !v)}
          >
            {reduced
              ? t(locale, "减少动效：开", "Reduced motion: on")
              : t(locale, "减少动效：关", "Reduced motion: off")}
          </button>
        </div>
      </div>

      <div className="mex-canvas">
        <div className="mex-canvas-head">
          <strong>
            {selectedCard
              ? t(locale, `详情视图 · ${selectedCard.zh}`, `Detail view · ${selectedCard.en}`)
              : t(locale, "列表视图 · 点击任意卡片进入详情", "Gallery view · Click any card")}
          </strong>
          <span className="mex-meta-pill">
            {selectedCard
              ? `view-transition-name: cover-${selectedCard.id}`
              : t(locale, "名称按卡片 ID 唯一区分", "Unique name per card ID")}
          </span>
        </div>

        <div className="mex-vt-stage-box">
          {!selectedCard ? (
            <div className="mex-vt-grid">
              {VT_CARDS.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  className="mex-vt-card"
                  onClick={() => openCard(card.id)}
                >
                  <div
                    ref={(node) => {
                      coverRefs.current[card.id] = node;
                    }}
                    className={`mex-vt-cover ${card.tone}`}
                  >
                    <span className="mex-vt-cover-tag">{t(locale, card.subZh, card.subEn)}</span>
                  </div>
                  <strong>{t(locale, card.zh, card.en)}</strong>
                  <span>{t(locale, "点击打开详情 →", "Open detail →")}</span>
                </button>
              ))}
            </div>
          ) : (
            <div
              key={selectedCard.id}
              className={`mex-vt-detail${mode === 1 && !reduced ? " is-crossfade" : ""}`}
            >
              <div ref={heroRef} className={`mex-vt-detail-hero ${selectedCard.tone}`}>
                <span>{t(locale, selectedCard.zh, selectedCard.en)}</span>
                <span className="mex-vt-hero-sub">
                  {t(locale, selectedCard.subZh, selectedCard.subEn)}
                </span>
              </div>
              <div className="mex-vt-detail-body">
                <p>{t(locale, selectedCard.bodyZh, selectedCard.bodyEn)}</p>
                <button type="button" className="mex-action-btn" onClick={closeCard}>
                  {t(locale, "← 返回列表", "← Back to list")}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <p className="mex-caption">
        {reduced
          ? t(
              locale,
              "减少动效开启：取消封面大幅变形位移，直接稳定切换视图内容。",
              "Reduced motion on: large shared-element morphing is disabled so views switch cleanly without travel.",
            )
          : mode === 0
            ? t(
                locale,
                "共享元素过渡：点开卡片时，旧缩略图平滑放大衔接成详情页头图，空间归属一目了然。",
                "Shared element: clicking a card smoothly expands its cover into the detail header, preserving spatial continuity.",
              )
            : mode === 1
              ? t(
                  locale,
                  "整页交叉淡化：不配对共享元素时的默认视图过渡，柔和自然，适合无对应物体的页面切换。",
                  "Cross-fade: the default whole-view transition when no shared element pairs across views.",
                )
              : t(
                  locale,
                  "硬切：列表瞬间被详情替换，没有过渡衔接；也是旧浏览器不支持 API 时的安全兜底。",
                  "Instant cut: views swap in one frame—also the safe progressive fallback on unsupported browsers.",
                )}
      </p>
    </VisualStage>
  );
}

/* ---- 7. Layout Animation / FLIP (布局动画) ---- */

type TaskItem = {
  id: string;
  zh: string;
  en: string;
  tagZh: string;
  tagEn: string;
  priority: "high" | "med" | "low";
  priorityZh: string;
  priorityEn: string;
  avatar: string;
  avatarTone: "av-blue" | "av-teal" | "av-violet" | "av-amber";
  status: "active" | "done";
};

const INITIAL_TASKS: readonly TaskItem[] = [
  {
    id: "t1",
    zh: "首页视觉走查",
    en: "Homepage visual review",
    tagZh: "设计",
    tagEn: "Design",
    priority: "high",
    priorityZh: "高优先",
    priorityEn: "High",
    avatar: "LY",
    avatarTone: "av-blue",
    status: "active",
  },
  {
    id: "t2",
    zh: "接口字段联调",
    en: "API schema integration",
    tagZh: "接口",
    tagEn: "API",
    priority: "low",
    priorityZh: "常规",
    priorityEn: "Low",
    avatar: "ZM",
    avatarTone: "av-teal",
    status: "done",
  },
  {
    id: "t3",
    zh: "深色模式配色",
    en: "Dark mode tokens",
    tagZh: "主题",
    tagEn: "Theme",
    priority: "med",
    priorityZh: "中优先",
    priorityEn: "Med",
    avatar: "KX",
    avatarTone: "av-violet",
    status: "active",
  },
  {
    id: "t4",
    zh: "手机端断点核对",
    en: "Mobile breakpoint audit",
    tagZh: "响应式",
    tagEn: "Mobile",
    priority: "high",
    priorityZh: "高优先",
    priorityEn: "High",
    avatar: "WN",
    avatarTone: "av-amber",
    status: "active",
  },
];

export function LayoutAnimationVisual({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState(0); // 0: FLIP 320ms, 1: snap (none), 2: slow FLIP 900ms
  const [listView, setListView] = useState(false);
  const [onlyActive, setOnlyActive] = useState(false);
  const [order, setOrder] = useState<readonly TaskItem[]>(INITIAL_TASKS);
  const [reduced, setReduced] = useState(false);

  const nodeMapRef = useRef<Map<string, HTMLButtonElement>>(new Map());
  const prevRectsRef = useRef<Map<string, DOMRect>>(new Map());

  const captureFirst = () => {
    const rects = new Map<string, DOMRect>();
    nodeMapRef.current.forEach((node, id) => {
      rects.set(id, node.getBoundingClientRect());
    });
    prevRectsRef.current = rects;
  };

  const visibleTasks = onlyActive ? order.filter((item) => item.status === "active") : order;

  useLayoutEffect(() => {
    const prevRects = prevRectsRef.current;
    if (!prevRects.size || reduced || mode === 1) {
      prevRectsRef.current = new Map();
      return;
    }
    const duration = mode === 2 ? 900 : 320;
    const animatedNodes: HTMLButtonElement[] = [];

    nodeMapRef.current.forEach((node, id) => {
      const first = prevRects.get(id);
      if (!first) return;
      const last = node.getBoundingClientRect();
      const dx = first.left - last.left;
      const dy = first.top - last.top;
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;

      node.style.transition = "none";
      node.style.transform = `translate(${dx}px, ${dy}px)`;
      animatedNodes.push(node);
    });

    if (animatedNodes.length > 0) {
      void animatedNodes[0]!.offsetWidth;
      for (const node of animatedNodes) {
        node.style.transition = `transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1)`;
        node.style.transform = "translate(0, 0)";
      }
    }
    prevRectsRef.current = new Map();
  }, [order, listView, onlyActive, mode, reduced]);

  const pinLastToTop = () => {
    captureFirst();
    setOrder((prev) => {
      const last = prev[prev.length - 1];
      if (!last) return prev;
      return [last, ...prev.slice(0, -1)];
    });
  };

  const pinTaskToTop = (taskId: string) => {
    if (order[0]?.id === taskId) return;
    captureFirst();
    setOrder((prev) => {
      const target = prev.find((item) => item.id === taskId);
      if (!target) return prev;
      return [target, ...prev.filter((item) => item.id !== taskId)];
    });
  };

  const toggleColumns = () => {
    captureFirst();
    setListView((v) => !v);
  };

  const toggleFilter = () => {
    captureFirst();
    setOnlyActive((v) => !v);
  };

  return (
    <VisualStage
      label={t(locale, "布局动画 FLIP 交互演示", "FLIP layout animation demo")}
      className="mex-stage"
      onPrevious={() => setMode((v) => Math.max(0, v - 1))}
      onNext={() => setMode((v) => Math.min(2, v + 1))}
    >
      <div className="mex-toolbar">
        <SceneControls
          items={[
            t(locale, "FLIP 布局动画", "FLIP enabled"),
            t(locale, "无动画（瞬移）", "No animation (snap)"),
            t(locale, "慢放看轨迹 (0.9s)", "Slow motion (0.9s)"),
          ]}
          value={mode}
          onChange={setMode}
        />
        <div className="mex-toolbar-actions">
          <button type="button" className="mex-action-btn" onClick={pinLastToTop}>
            {t(locale, "把末项置顶", "Pin last to top")}
          </button>
          <button
            type="button"
            className={`mex-toggle-btn${listView ? " on" : ""}`}
            aria-pressed={listView}
            onClick={toggleColumns}
          >
            {listView ? t(locale, "单列视图", "1-col list") : t(locale, "双列网格", "2-col grid")}
          </button>
          <button
            type="button"
            className={`mex-toggle-btn${onlyActive ? " on" : ""}`}
            aria-pressed={onlyActive}
            onClick={toggleFilter}
          >
            {onlyActive
              ? t(locale, "仅看进行中", "Active only")
              : t(locale, "全部任务", "All tasks")}
          </button>
          <button
            type="button"
            className={`mex-toggle-btn${reduced ? " on" : ""}`}
            aria-pressed={reduced}
            onClick={() => setReduced((v) => !v)}
          >
            {reduced
              ? t(locale, "减少动效：开", "Reduced motion: on")
              : t(locale, "减少动效：关", "Reduced motion: off")}
          </button>
        </div>
      </div>

      <div className="mex-canvas">
        <div className="mex-canvas-head">
          <strong>
            {t(
              locale,
              "点击任意任务卡置顶，或用上方按钮切换列数与筛选",
              "Click any task card to pin it, or toggle columns & filter above",
            )}
          </strong>
          <span className={`mex-meta-pill${mode === 1 && !reduced ? " is-warn" : " is-ok"}`}>
            {reduced || mode === 1
              ? t(locale, "直接落位", "Instant snap")
              : mode === 2
                ? t(locale, "FLIP · 900ms transform", "FLIP · 900ms transform")
                : t(locale, "FLIP · 320ms transform", "FLIP · 320ms transform")}
          </span>
        </div>

        <div className={`mex-flip-board${listView ? " is-list" : ""}`}>
          {visibleTasks.map((task) => (
            <button
              key={task.id}
              type="button"
              ref={(node) => {
                if (node) nodeMapRef.current.set(task.id, node);
                else nodeMapRef.current.delete(task.id);
              }}
              className="mex-flip-card"
              onClick={() => pinTaskToTop(task.id)}
            >
              <div className="mex-flip-card-main">
                <div className="mex-flip-card-title">
                  <i className={`mex-prio-dot is-${task.priority}`} aria-hidden="true" />
                  <strong>{t(locale, task.zh, task.en)}</strong>
                </div>
                <div className="mex-flip-card-meta">
                  <span className="mex-flip-tag">{t(locale, task.tagZh, task.tagEn)}</span>
                  <span className="mex-flip-prio">
                    {t(locale, task.priorityZh, task.priorityEn)}
                  </span>
                </div>
              </div>
              <div className="mex-flip-card-side">
                <span className={`mex-flip-avatar ${task.avatarTone}`} aria-hidden="true">
                  {task.avatar}
                </span>
                <span className={`mex-flip-badge${task.status === "active" ? " is-active" : ""}`}>
                  {task.status === "active"
                    ? t(locale, "进行中", "In progress")
                    : t(locale, "已完成", "Done")}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <p className="mex-caption">
        {reduced
          ? t(
              locale,
              "减少动效开启：重排时直接落到最终位置，不做位移滑行。",
              "Reduced motion on: cards settle directly into their new positions without gliding.",
            )
          : mode === 0
            ? t(
                locale,
                "FLIP 布局动画：先测旧位置、直接更新 DOM 到新排版、用 transform 拉回旧位再平滑滑向 0，文字圆角不拉伸且不卡顿。",
                "FLIP measures old bounds, lets the DOM settle into the new layout, inverts via transform, and glides smoothly to zero.",
              )
            : mode === 1
              ? t(
                  locale,
                  "无布局动画：置顶或切列时所有卡片瞬间跳位，用户需要重新找刚操作的那一项。",
                  "No layout animation: cards teleport instantly on reorder or column change, making it harder to track what moved.",
                )
              : t(
                  locale,
                  "慢放（0.9s）：清楚观察每张卡片怎样只通过 transform 从旧槽位滑入新槽位。",
                  "Slow motion (0.9s): watch each card glide cleanly from its old slot to its new slot using transform alone.",
                )}
      </p>
    </VisualStage>
  );
}
