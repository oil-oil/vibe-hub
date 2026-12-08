"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { SceneControls, VisualStage } from "../shared-runtime";
import type { Locale } from "../shared-runtime";

function t(locale: Locale, zh: string, en: string): string {
  return locale === "en" ? en : zh;
}

function easeOutCubic(p: number): number {
  return 1 - Math.pow(1 - p, 3);
}

/* ---- 1. Rolling Counter (数值滚动变化) ---- */

const METRIC_PRESETS = [
  { users: 12480, mrr: 48200, rate: 68.4 },
  { users: 18111, mrr: 71840, rate: 81.2 },
  { users: 24860, mrr: 96420, rate: 94.6 },
] as const;

export function RollingCounterVisual({ locale }: { locale: Locale }) {
  const [presetIndex, setPresetIndex] = useState(0);
  const [tabular, setTabular] = useState(true);

  const preset = METRIC_PRESETS[presetIndex] ?? METRIC_PRESETS[0];
  const [displayUsers, setDisplayUsers] = useState<number>(preset.users);
  const [displayMrr, setDisplayMrr] = useState<number>(preset.mrr);
  const [displayRate, setDisplayRate] = useState<number>(preset.rate);

  const currentRef = useRef<{ users: number; mrr: number; rate: number }>({
    users: preset.users,
    mrr: preset.mrr,
    rate: preset.rate,
  });

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      currentRef.current = { users: preset.users, mrr: preset.mrr, rate: preset.rate };
      setDisplayUsers(preset.users);
      setDisplayMrr(preset.mrr);
      setDisplayRate(preset.rate);
      return;
    }

    const from = { ...currentRef.current };
    const start = performance.now();
    const duration = 520;
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = easeOutCubic(progress);
      const nextUsers = Math.round(from.users + (preset.users - from.users) * eased);
      const nextMrr = Math.round(from.mrr + (preset.mrr - from.mrr) * eased);
      const nextRate = Number((from.rate + (preset.rate - from.rate) * eased).toFixed(1));
      currentRef.current = { users: nextUsers, mrr: nextMrr, rate: nextRate };
      setDisplayUsers(nextUsers);
      setDisplayMrr(nextMrr);
      setDisplayRate(nextRate);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [preset.users, preset.mrr, preset.rate]);

  return (
    <VisualStage
      label={t(locale, "数值滚动变化交互演示", "Rolling counter interactive demo")}
      className="wmx-stage"
      onPrevious={() =>
        setPresetIndex((i) => (i - 1 + METRIC_PRESETS.length) % METRIC_PRESETS.length)
      }
      onNext={() => setPresetIndex((i) => (i + 1) % METRIC_PRESETS.length)}
    >
      <div className="wmx-toolbar">
        <button
          type="button"
          className="wmx-action-btn is-primary"
          onClick={() => setPresetIndex((i) => (i + 1) % METRIC_PRESETS.length)}
        >
          {t(locale, "切换数据", "Update numbers")}
        </button>
        <button
          type="button"
          className={`wmx-toggle-btn${tabular ? " on" : ""}`}
          aria-pressed={tabular}
          onClick={() => setTabular((v) => !v)}
        >
          {tabular
            ? t(locale, "等宽防抖：开", "Tabular numbers: On")
            : t(locale, "等宽防抖：关", "Tabular numbers: Off")}
        </button>
      </div>

      <div className="wmx-counter-board">
        <div className="wmx-counter-cell">
          <span className="wmx-counter-label">{t(locale, "月活用户", "Monthly active")}</span>
          <div className={`wmx-counter-readout${tabular ? " is-tabular" : " is-proportional"}`}>
            <span className="wmx-counter-num" aria-hidden="true">
              {displayUsers.toLocaleString("en-US")}
            </span>
            <span className="wmx-counter-suffix">{t(locale, "人", "")}</span>
          </div>
          <span className="wmx-sr-only" aria-live="polite">
            {preset.users}
          </span>
        </div>

        <div className="wmx-counter-cell">
          <span className="wmx-counter-label">{t(locale, "本月收入", "Monthly revenue")}</span>
          <div className={`wmx-counter-readout${tabular ? " is-tabular" : " is-proportional"}`}>
            <span className="wmx-counter-symbol">{t(locale, "¥", "$")}</span>
            <span className="wmx-counter-num" aria-hidden="true">
              {displayMrr.toLocaleString("en-US")}
            </span>
          </div>
        </div>

        <div className="wmx-counter-cell">
          <span className="wmx-counter-label">{t(locale, "完成率", "Completion")}</span>
          <div className={`wmx-counter-readout${tabular ? " is-tabular" : " is-proportional"}`}>
            <span className="wmx-counter-num" aria-hidden="true">
              {displayRate.toFixed(1)}
            </span>
            <span className="wmx-counter-suffix">%</span>
          </div>
        </div>
      </div>

      <p className="wmx-caption">
        {tabular
          ? t(
              locale,
              "等宽防抖已开启：点「切换数据」，每个数字占宽一致，后缀稳稳对齐。",
              "Tabular numbers on: click Update numbers and watch digits roll smoothly without shifting.",
            )
          : t(
              locale,
              "等宽防抖已关闭：再点「切换数据」，注意看数字和百分号会明显左右晃动。",
              "Tabular numbers off: click Update numbers and watch the digits and suffix wobble horizontally.",
            )}
      </p>
    </VisualStage>
  );
}

/* ---- 2. Damped Drawer (阻尼抽屉) ---- */

const DRAWER_HEIGHT = 176;
const DISMISS_THRESHOLD = 68;

export function DampedDrawerVisual({ locale }: { locale: Locale }) {
  const [dampedMode, setDampedMode] = useState(true);
  const [isOpen, setIsOpen] = useState(true);
  const [offsetY, setOffsetY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [status, setStatus] = useState<"open" | "overpull" | "dismissing" | "closed">("open");
  const [reduced, setReduced] = useState(false);

  const dragStartYRef = useRef(0);
  const lastYRef = useRef(0);
  const lastTimeRef = useRef(0);
  const velocityRef = useRef(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const applyDragDelta = (rawDelta: number) => {
    if (rawDelta < 0) {
      if (!dampedMode) {
        setOffsetY(0);
        setStatus("open");
        return;
      }
      const abs = Math.abs(rawDelta);
      const damped = -(abs / (1 + abs * 0.018));
      setOffsetY(Math.max(-34, damped));
      setStatus("overpull");
      return;
    }
    const clamped = Math.min(DRAWER_HEIGHT, rawDelta);
    setOffsetY(clamped);
    setStatus(clamped >= DISMISS_THRESHOLD ? "dismissing" : "open");
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!isOpen) return;
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    dragStartYRef.current = event.clientY;
    lastYRef.current = event.clientY;
    lastTimeRef.current = performance.now();
    velocityRef.current = 0;
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const now = performance.now();
    const dt = Math.max(1, now - lastTimeRef.current);
    velocityRef.current = (event.clientY - lastYRef.current) / dt;
    lastYRef.current = event.clientY;
    lastTimeRef.current = now;
    applyDragDelta(event.clientY - dragStartYRef.current);
  };

  const handlePointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    const shouldClose = offsetY >= DISMISS_THRESHOLD || velocityRef.current > 0.45;
    if (shouldClose) {
      setIsOpen(false);
      setOffsetY(DRAWER_HEIGHT);
      setStatus("closed");
    } else {
      setOffsetY(0);
      setStatus("open");
    }
  };

  const simulateOverpull = () => {
    if (!isOpen) {
      setIsOpen(true);
      setOffsetY(0);
    }
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setDragging(false);
    applyDragDelta(-96);
    timerRef.current = window.setTimeout(() => {
      setOffsetY(0);
      setStatus("open");
    }, 560);
  };

  const openDrawer = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setIsOpen(true);
    setOffsetY(0);
    setStatus("open");
  };

  const closeDrawer = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setIsOpen(false);
    setOffsetY(DRAWER_HEIGHT);
    setStatus("closed");
  };

  const progress = isOpen ? Math.max(0, Math.min(1, 1 - Math.max(0, offsetY) / DRAWER_HEIGHT)) : 0;
  const effectiveK =
    offsetY < 0 && dampedMode ? (Math.abs(offsetY) / 96).toFixed(2) : dampedMode ? "0.28" : "0.00";

  return (
    <VisualStage
      label={t(locale, "阻尼抽屉真实拖拽演示", "Damped drawer interactive drag demo")}
      className="wmx-stage"
      onPrevious={() => setDampedMode(true)}
      onNext={() => setDampedMode(false)}
    >
      <div className="wmx-toolbar">
        <SceneControls
          items={[
            t(locale, "阻尼跟手（推荐）", "Damped physics"),
            t(locale, "无阻尼硬停（对照）", "Rigid clamp"),
          ]}
          value={dampedMode ? 0 : 1}
          onChange={(v) => setDampedMode(v === 0)}
        />
        <div className="wmx-toolbar-actions">
          <button type="button" className="wmx-action-btn" onClick={simulateOverpull}>
            {t(locale, "模拟向上超拉", "Simulate over-pull")}
          </button>
          <button
            type="button"
            className="wmx-action-btn"
            onClick={isOpen ? closeDrawer : openDrawer}
          >
            {isOpen ? t(locale, "下滑收起", "Dismiss") : t(locale, "重新打开", "Reopen")}
          </button>
          <button
            type="button"
            className={`wmx-toggle-btn${reduced ? " on" : ""}`}
            aria-pressed={reduced}
            onClick={() => setReduced((v) => !v)}
          >
            {reduced
              ? t(locale, "减少动效：开", "Reduced motion: on")
              : t(locale, "减少动效：关", "Reduced motion: off")}
          </button>
        </div>
      </div>

      <div className="wmx-canvas">
        <div className="wmx-canvas-head">
          <strong>
            {t(locale, "按住抽屉顶部手柄上下拖拽", "Drag the sheet handle up or down")}
          </strong>
          <div className="wmx-pill-group">
            <span className="wmx-meta-pill">{`ΔY ${Math.round(offsetY)}px`}</span>
            <span
              className={`wmx-meta-pill${status === "overpull" ? " is-ok" : status === "dismissing" ? " is-warn" : ""}`}
            >
              {`k=${effectiveK} · ${status}`}
            </span>
          </div>
        </div>

        <div className="wmx-drawer-stage">
          <div className="wmx-drawer-backdrop" style={{ opacity: progress * 0.45 }} />
          <div className="wmx-drawer-underlying">
            <span className="wmx-drawer-app-title">
              {t(locale, "剪辑工程 · 导出设置", "Project · Export Settings")}
            </span>
            {!isOpen && (
              <button type="button" className="wmx-drawer-reopen-btn" onClick={openDrawer}>
                {t(locale, "打开底部抽屉", "Open bottom sheet")}
              </button>
            )}
          </div>

          <div
            className={`wmx-drawer-panel${dragging ? " is-dragging" : ""}${reduced ? " is-reduced" : ""}${!isOpen ? " is-closed" : ""}`}
            style={{
              transform: reduced
                ? undefined
                : `translate3d(0, ${isOpen ? offsetY : DRAWER_HEIGHT + 12}px, 0)`,
            }}
          >
            <div
              className="wmx-drawer-grip-zone"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              role="slider"
              aria-label={t(locale, "拖拽抽屉手柄", "Drag drawer handle")}
              aria-valuemin={-34}
              aria-valuemax={DRAWER_HEIGHT}
              aria-valuenow={Math.round(offsetY)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Escape" || e.key === "ArrowDown") closeDrawer();
                if (e.key === "ArrowUp") simulateOverpull();
              }}
            >
              <span className="wmx-drawer-grip" />
              <span className="wmx-drawer-hint">
                {t(locale, "按住上下拖拽 · 下滑过 35% 收起", "Drag up/down · Past 35% dismisses")}
              </span>
            </div>
            <div className="wmx-drawer-items">
              <div className="wmx-drawer-item">
                <span>{t(locale, "导出分辨率", "Resolution")}</span>
                <strong>4K · 60fps</strong>
              </div>
              <div className="wmx-drawer-item">
                <span>{t(locale, "色彩空间", "Color profile")}</span>
                <strong>Display P3</strong>
              </div>
              <div className="wmx-drawer-item">
                <span>{t(locale, "硬件加速编码", "Hardware encode")}</span>
                <strong>HEVC</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="wmx-caption">
        {dampedMode
          ? t(
              locale,
              "向上越界拖拽时，位移经阻尼函数 Δ/(1+|Δ|·k) 柔和衰减并弹性归位；向下拖过阈值或快速下甩时平滑收起，背景遮罩同步淡出。",
              "Pulling upward applies rubber-band damping Δ/(1+|Δ|·k) and springs back on release; dragging past 35% or flicking downward dismisses while fading the backdrop.",
            )
          : t(
              locale,
              "无阻尼硬停模式下，向上拖到顶边瞬间锁死（k=0），缺乏橡皮筋缓冲，手感生硬。",
              "In rigid clamp mode, upward drags hit a hard wall at 0px with zero elastic resistance.",
            )}
      </p>
    </VisualStage>
  );
}

/* ---- 3. Scroll Reveal (滚动渐显) ---- */

const REVEAL_CARDS = [
  { id: "c1", zh: "实时多人协作", en: "Live Collaboration", metric: "12ms sync" },
  { id: "c2", zh: "语义化设计令牌", en: "Design Tokens", metric: "Light & Dark" },
  { id: "c3", zh: "合成层零重排", en: "Zero-Reflow Motion", metric: "60fps locked" },
  { id: "c4", zh: "自动无障碍降级", en: "Reduced Motion Safe", metric: "WCAG AA" },
] as const;

export function ScrollRevealVisual({ locale }: { locale: Locale }) {
  const [onceMode, setOnceMode] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [revealedIds, setRevealedIds] = useState<ReadonlySet<string>>(() => new Set(["c1"]));
  const scrollerRef = useRef<HTMLDivElement>(null);

  const evaluateVisibility = (scrollTop: number, clientHeight: number, scrollHeight: number) => {
    const maxScroll = Math.max(1, scrollHeight - clientHeight);
    const pct = Math.round((scrollTop / maxScroll) * 100);
    setScrollPct(pct);

    const thresholdY = scrollTop + clientHeight * 0.84;
    const container = scrollerRef.current;
    if (!container) return;

    const cards = container.querySelectorAll<HTMLElement>("[data-reveal-id]");
    setRevealedIds((prev) => {
      const next = onceMode ? new Set(prev) : new Set<string>();
      cards.forEach((card) => {
        const id = card.dataset.revealId;
        if (!id) return;
        const cardTop = card.offsetTop;
        if (cardTop <= thresholdY) {
          next.add(id);
        } else if (!onceMode) {
          next.delete(id);
        }
      });
      return next;
    });
  };

  const resetScroll = () => {
    const el = scrollerRef.current;
    if (el) el.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    setScrollPct(0);
    setRevealedIds(new Set(["c1"]));
  };

  const autoPlayScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollTop = 0;
    setRevealedIds(new Set(["c1"]));
    const maxScroll = Math.max(1, el.scrollHeight - el.clientHeight);
    if (reduced) {
      el.scrollTop = maxScroll;
      evaluateVisibility(maxScroll, el.clientHeight, el.scrollHeight);
      return;
    }
    const start = performance.now();
    const duration = 1200;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const y = maxScroll * easeOutCubic(p);
      el.scrollTop = y;
      evaluateVisibility(y, el.clientHeight, el.scrollHeight);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  return (
    <VisualStage
      label={t(locale, "滚动渐显视口阈值演示", "Scroll reveal viewport threshold demo")}
      className="wmx-stage"
      onPrevious={() => setOnceMode(true)}
      onNext={() => setOnceMode(false)}
    >
      <div className="wmx-toolbar">
        <SceneControls
          items={[
            t(locale, "仅触发一次（推荐）", "Once lock (recommended)"),
            t(locale, "反复重置（反例）", "Reset on exit (anti-pattern)"),
          ]}
          value={onceMode ? 0 : 1}
          onChange={(v) => {
            setOnceMode(v === 0);
            resetScroll();
          }}
        />
        <div className="wmx-toolbar-actions">
          <button type="button" className="wmx-action-btn is-primary" onClick={autoPlayScroll}>
            {t(locale, "自动滚动演示", "Auto-scroll demo")}
          </button>
          <button type="button" className="wmx-action-btn" onClick={resetScroll}>
            {t(locale, "回到顶部", "Reset top")}
          </button>
          <button
            type="button"
            className={`wmx-toggle-btn${reduced ? " on" : ""}`}
            aria-pressed={reduced}
            onClick={() => setReduced((v) => !v)}
          >
            {reduced
              ? t(locale, "减少动效：开", "Reduced motion: on")
              : t(locale, "减少动效：关", "Reduced motion: off")}
          </button>
        </div>
      </div>

      <div className="wmx-canvas">
        <div className="wmx-canvas-head">
          <strong>
            {t(
              locale,
              "上下滚动模拟视口观察卡片显现",
              "Scroll inside the viewport to trigger reveals",
            )}
          </strong>
          <span className={`wmx-meta-pill${onceMode ? " is-ok" : " is-warn"}`}>
            {t(
              locale,
              `滚动 ${scrollPct}% · 已显现 ${revealedIds.size}/4`,
              `Scroll ${scrollPct}% · ${revealedIds.size}/4 visible`,
            )}
          </span>
        </div>

        <div className="wmx-reveal-viewport-wrap">
          <div className="wmx-reveal-threshold" aria-hidden="true">
            <span>
              {t(
                locale,
                "IntersectionObserver 视口阈值线 (15%)",
                "IntersectionObserver threshold (15%)",
              )}
            </span>
          </div>
          <div
            ref={scrollerRef}
            className="wmx-reveal-scroller"
            onScroll={(e) => {
              const el = e.currentTarget;
              evaluateVisibility(el.scrollTop, el.clientHeight, el.scrollHeight);
            }}
          >
            <div className="wmx-reveal-hero-banner">
              <strong>
                {t(
                  locale,
                  "首屏区域（默认可见，绝不隐藏）",
                  "Above-the-fold Hero (Always visible)",
                )}
              </strong>
              <span>
                {t(
                  locale,
                  "向下滚动或点击「自动滚动演示」查看下方区块",
                  "Scroll down or click Auto-scroll demo",
                )}
              </span>
            </div>
            <div className="wmx-reveal-list">
              {REVEAL_CARDS.map((card, idx) => {
                const isVisible = reduced || revealedIds.has(card.id);
                return (
                  <div
                    key={card.id}
                    data-reveal-id={card.id}
                    className={`wmx-reveal-card${isVisible ? " is-visible" : ""}${reduced ? " is-reduced" : ""}`}
                  >
                    <div className="wmx-reveal-card-left">
                      <span className="wmx-reveal-index">{`0${idx + 1}`}</span>
                      <div>
                        <strong>{t(locale, card.zh, card.en)}</strong>
                        <span>{card.metric}</span>
                      </div>
                    </div>
                    <span className={`wmx-reveal-badge${isVisible ? " is-done" : ""}`}>
                      {isVisible
                        ? onceMode
                          ? t(locale, "✓ 已锁定", "✓ Locked")
                          : t(locale, "可见（回滚会消失）", "Visible (resets)")
                        : t(locale, "等待入屏", "Pending")}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <p className="wmx-caption">
        {onceMode
          ? t(
              locale,
              "滚到底部后再往上回滚：所有已显现的卡片保持锁定可见（unobserve），绝不反复隐藏闪烁。",
              "Scroll down then back up: once revealed, cards stay locked and unobserved so reading back up never blinks.",
            )
          : t(
              locale,
              "反例模式：往下滚显现后再往上回滚，卡片越过阈值线又会重新变透明隐藏，导致阅读反复跳动。",
              "Anti-pattern: scrolling back up resets cards to opacity 0, causing distracting flashes when re-reading.",
            )}
      </p>
    </VisualStage>
  );
}
