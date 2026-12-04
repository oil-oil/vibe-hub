"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { SceneControls, VisualStage } from "../shared-runtime";
import type { Locale } from "../shared-runtime";

function t(locale: Locale, zh: string, en: string): string {
  return locale === "en" ? en : zh;
}

/* ---- 4. Scroll-driven Animation (滚动驱动动画) ---- */

export function ScrollDrivenVisual({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState(0); // 0: scroll-driven (scrubbed), 1: scroll-triggered (timed)
  const [progress, setProgress] = useState(25);
  const [triggered, setTriggered] = useState(false);
  const [reduced, setReduced] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);

  const syncFromSlider = (next: number) => {
    setProgress(next);
    if (next >= 35) setTriggered(true);
    const box = viewportRef.current;
    if (box) {
      const maxScroll = Math.max(1, box.scrollHeight - box.clientHeight);
      box.scrollTop = (next / 100) * maxScroll;
    }
  };

  const handleScroll = () => {
    const box = viewportRef.current;
    if (!box) return;
    const maxScroll = Math.max(1, box.scrollHeight - box.clientHeight);
    const next = Math.round((box.scrollTop / maxScroll) * 100);
    setProgress(next);
    if (next >= 35) setTriggered(true);
  };

  const barScale = mode === 0 ? progress / 100 : triggered ? 1 : 0;
  const heroScale = reduced
    ? 1
    : mode === 0
      ? 0.9 + (progress / 100) * 0.14
      : triggered
        ? 1.04
        : 0.9;

  return (
    <VisualStage
      label={t(locale, "滚动驱动动画对比演示", "Scroll-driven animation comparison")}
      className="mex-stage"
      onPrevious={() => setMode(0)}
      onNext={() => setMode(1)}
    >
      <div className="mex-toolbar">
        <SceneControls
          items={[
            t(locale, "滚动驱动（绑进度）", "Scroll-driven (scrub)"),
            t(locale, "滚动触发（按时间播完）", "Scroll-triggered (timed)"),
          ]}
          value={mode}
          onChange={(next) => {
            setMode(next);
            setTriggered(progress >= 35);
          }}
        />
        <div className="mex-toolbar-actions">
          <button
            type="button"
            className="mex-action-btn"
            onClick={() => {
              setTriggered(false);
              syncFromSlider(0);
            }}
          >
            {t(locale, "回到顶部", "Back to top")}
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
        <div className="mex-scroll-controls">
          <label htmlFor="mex-scroll-slider">
            {t(locale, `滚动进度：${progress}%`, `Scroll progress: ${progress}%`)}
          </label>
          <input
            id="mex-scroll-slider"
            type="range"
            min={0}
            max={100}
            value={progress}
            onChange={(event) => syncFromSlider(Number(event.target.value))}
            className="mex-range"
          />
          <span className={`mex-meta-pill${mode === 0 ? " is-ok" : ""}`}>
            {mode === 0
              ? t(locale, `进度条 = ${progress}%`, `Bar = ${progress}%`)
              : triggered
                ? t(locale, "已触发 → 固定 100%", "Triggered → stays 100%")
                : t(locale, "未过 35% 阈值", "Below 35% threshold")}
          </span>
        </div>

        <div className="mex-scroll-frame">
          <div className="mex-scroll-progress-track">
            <div
              className="mex-scroll-progress-bar"
              style={{
                transform: `scaleX(${barScale})`,
                transition: mode === 1 && !reduced ? "transform 700ms ease-out" : "none",
              }}
            />
          </div>
          <div
            ref={viewportRef}
            className="mex-scroll-viewport"
            onScroll={handleScroll}
            tabIndex={0}
            aria-label={t(locale, "可滚动文章预览区", "Scrollable article preview")}
          >
            <div
              className="mex-scroll-hero-card"
              style={{
                transform: `scale(${heroScale.toFixed(3)})`,
                transition: mode === 1 && !reduced ? "transform 500ms ease-out" : "none",
              }}
            >
              <strong>
                {t(locale, "产品发布长文 · 顶部视觉卡", "Launch article · Hero card")}
              </strong>
              <span>{`scale(${heroScale.toFixed(2)})`}</span>
            </div>
            <p className="mex-scroll-para">
              {t(
                locale,
                "第一段：往下滚动这段内容或拖动上方滑块，观察顶部蓝色进度条与视觉卡缩放怎样变化。",
                "Paragraph 1: Scroll this pane or drag the slider above to watch the progress bar and hero card respond.",
              )}
            </p>
            <p className="mex-scroll-para">
              {t(
                locale,
                "第二段（约 40%）：在“滚动驱动”模式下，停在这里就停在当前比例；往上回滚，进度条会立刻跟着缩短。",
                "Paragraph 2 (~40%): In scroll-driven mode, pausing holds the exact frame and scrolling back up shrinks the bar immediately.",
              )}
            </p>
            <p className="mex-scroll-para">
              {t(
                locale,
                "第三段（约 75%）：切换到“滚动触发”模式后，一旦越过 35% 阈值就会按定时器自动播满 100%，往上回滚也不会退回去。",
                "Paragraph 3 (~75%): In scroll-triggered mode, passing 35% plays to 100% on a clock and ignores scrolling back up.",
              )}
            </p>
            <p className="mex-scroll-para">
              {t(
                locale,
                "文末（100%）：阅读进度条与随滚展图适合滚动驱动；普通段落一次性淡入则用滚动触发更稳妥。",
                "End (100%): Reading meters fit scroll-driven timelines; one-time section reveals fit scroll triggers.",
              )}
            </p>
          </div>
        </div>
      </div>

      <p className="mex-caption">
        {mode === 0
          ? t(
              locale,
              "滚动驱动模式：先把滑块拖到 60%，再往回拖到 20%——顶部进度条和卡片缩放严格 1:1 跟手同步并倒放。",
              "Scroll-driven mode: drag to 60% then back to 20%—the bar and scale scrub forward and reverse 1:1 with scroll position.",
            )
          : t(
              locale,
              "滚动触发模式：越过 35% 后就按固定时间播到 100%，再往回滚也不会缩短，所以不适合实时阅读进度条。",
              "Scroll-triggered mode: once past 35% it plays to 100% on a timer and never reverses on scroll up, making it wrong for a reading meter.",
            )}
      </p>
    </VisualStage>
  );
}

/* ---- 5. Parallax (视差滚动) ---- */

export function ParallaxVisual({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState(0); // 0: subtle, 1: flat, 2: excessive pitfall
  const [scrollPos, setScrollPos] = useState(35);
  const [reduced, setReduced] = useState(false);

  const effectiveMode = reduced ? 1 : mode;
  const normalized = (scrollPos - 50) / 50; // -1 .. 1

  const farOffset =
    effectiveMode === 0
      ? Math.round(normalized * -14)
      : effectiveMode === 1
        ? Math.round(normalized * -36)
        : Math.round(normalized * 54);
  const midOffset =
    effectiveMode === 0
      ? Math.round(normalized * -24)
      : effectiveMode === 1
        ? Math.round(normalized * -36)
        : Math.round(normalized * -68);
  const frontOffset = Math.round(normalized * -36);

  return (
    <VisualStage
      label={t(locale, "多层视差滚动速度演示", "Multi-layer parallax speed demo")}
      className="mex-stage"
      onPrevious={() => setMode((v) => Math.max(0, v - 1))}
      onNext={() => setMode((v) => Math.min(2, v + 1))}
    >
      <div className="mex-toolbar">
        <SceneControls
          items={[
            t(locale, "克制视差", "Subtle parallax"),
            t(locale, "无视差（同速）", "Flat (1.0x)"),
            t(locale, "过度视差（反例）", "Excessive (pitfall)"),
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
        <div className="mex-scroll-controls">
          <label htmlFor="mex-px-slider">
            {t(locale, `模拟页面滚动：${scrollPos}%`, `Simulated scroll: ${scrollPos}%`)}
          </label>
          <input
            id="mex-px-slider"
            type="range"
            min={0}
            max={100}
            value={scrollPos}
            onChange={(event) => setScrollPos(Number(event.target.value))}
            className="mex-range"
          />
          <button type="button" className="mex-action-btn" onClick={() => setScrollPos(10)}>
            {t(locale, "顶部", "Top")}
          </button>
          <button type="button" className="mex-action-btn" onClick={() => setScrollPos(90)}>
            {t(locale, "底部", "Bottom")}
          </button>
        </div>

        <div className="mex-px-viewport">
          <div
            className="mex-px-layer mex-px-far"
            style={{ transform: `translateY(${farOffset}px)` }}
          >
            {effectiveMode === 0
              ? t(locale, "远景层 · 0.4x", "Far layer · 0.4x")
              : effectiveMode === 1
                ? t(locale, "远景层 · 1.0x", "Far layer · 1.0x")
                : t(locale, "远景反向冲撞 · -1.5x", "Far opposing · -1.5x")}
          </div>
          <div
            className="mex-px-layer mex-px-mid"
            style={{ transform: `translateY(${midOffset}px)` }}
          >
            {effectiveMode === 0
              ? t(locale, "中景装饰 · 0.7x", "Midground · 0.7x")
              : effectiveMode === 1
                ? t(locale, "中景装饰 · 1.0x", "Midground · 1.0x")
                : t(locale, "中景剧烈位移 · 1.9x", "Midground surge · 1.9x")}
          </div>
          <div
            className="mex-px-layer mex-px-front"
            style={{ transform: `translateY(${frontOffset}px)` }}
          >
            <strong>{t(locale, "山野徒步指南 2026", "Trail Guide 2026")}</strong>
            <span>
              {t(
                locale,
                "前景标题与正文保持 1.0x 正常滚动",
                "Foreground copy moves at normal 1.0x",
              )}
            </span>
          </div>
        </div>

        <div className="mex-px-metrics">
          <span className="mex-meta-pill">
            {t(locale, `远景 ${farOffset}px`, `Far ${farOffset}px`)}
          </span>
          <span className="mex-meta-pill">
            {t(locale, `中景 ${midOffset}px`, `Mid ${midOffset}px`)}
          </span>
          <span className={`mex-meta-pill${effectiveMode === 2 ? " is-warn" : " is-ok"}`}>
            {t(locale, `前景 ${frontOffset}px`, `Front ${frontOffset}px`)}
          </span>
        </div>
      </div>

      <p className="mex-caption">
        {reduced
          ? t(
              locale,
              "减少动效已开启：所有图层统一回到 1.0x 同速平面滚动，避免前后景错位引发眩晕。",
              "Reduced motion on: all layers lock to 1.0x flat scrolling so opposing depth motion cannot trigger dizziness.",
            )
          : mode === 0
            ? t(
                locale,
                "克制视差：远景慢、中景居中、前景正常滚，文字卡片始终稳妥可读。",
                "Subtle parallax: distant layers drift slightly slower than the foreground card, creating depth while keeping copy readable.",
              )
            : mode === 1
              ? t(
                  locale,
                  "无视差同速：三层位移像素完全一致，适合正文阅读、后台界面和移动端降级。",
                  "Flat scroll: every layer moves identically—best for reading sections, dashboards, and mobile fallbacks.",
                )
              : t(
                  locale,
                  "过度视差（反例）：图层反向且大幅度乱跑，迅速引起视觉疲劳并干扰前景文字阅读。",
                  "Excessive parallax (pitfall): opposing high-speed layers collide visually with copy and trigger motion discomfort.",
                )}
      </p>
    </VisualStage>
  );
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
                    {t(locale, card.subZh, card.subEn)}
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
                <span>{t(locale, selectedCard.subZh, selectedCard.subEn)}</span>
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
  status: "active" | "done";
};

const INITIAL_TASKS: readonly TaskItem[] = [
  { id: "t1", zh: "首页视觉走查", en: "Homepage visual review", status: "active" },
  { id: "t2", zh: "接口字段联调", en: "API schema integration", status: "done" },
  { id: "t3", zh: "深色模式配色", en: "Dark mode tokens", status: "active" },
  { id: "t4", zh: "手机端断点核对", en: "Mobile breakpoint audit", status: "active" },
];

export function LayoutAnimationVisual({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState(0); // 0: FLIP 320ms, 1: snap (none), 2: slow FLIP 900ms
  const [listView, setListView] = useState(false);
  const [onlyActive, setOnlyActive] = useState(false);
  const [order, setOrder] = useState<readonly TaskItem[]>(INITIAL_TASKS);
  const [reduced, setReduced] = useState(false);

  const nodeMapRef = useRef<Map<string, HTMLDivElement>>(new Map());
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
    const animatedNodes: HTMLDivElement[] = [];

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
              "点上方「把末项置顶 / 切列 / 筛选」触发重排",
              "Click Pin, Column toggle, or Filter to reflow",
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
            <div
              key={task.id}
              ref={(node) => {
                if (node) nodeMapRef.current.set(task.id, node);
                else nodeMapRef.current.delete(task.id);
              }}
              className="mex-flip-card"
            >
              <div className="mex-flip-card-main">
                <strong>{t(locale, task.zh, task.en)}</strong>
                <span>{`#${task.id}`}</span>
              </div>
              <span className={`mex-flip-badge${task.status === "active" ? " is-active" : ""}`}>
                {task.status === "active"
                  ? t(locale, "进行中", "In progress")
                  : t(locale, "已完成", "Done")}
              </span>
            </div>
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
