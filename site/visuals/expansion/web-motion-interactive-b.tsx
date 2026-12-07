"use client";

import { useRef, useState } from "react";
import { SceneControls, VisualStage } from "../shared-runtime";
import type { Locale } from "../shared-runtime";

function t(locale: Locale, zh: string, en: string): string {
  return locale === "en" ? en : zh;
}

/* ---- 4. Hero Reveal (首屏开场动效) ---- */

export function HeroRevealVisual({ locale }: { locale: Locale }) {
  const [lcpSafe, setLcpSafe] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [runId, setRunId] = useState(1);

  const replayWith = (safe: boolean) => {
    setLcpSafe(safe);
    setRunId((n) => n + 1);
  };

  return (
    <VisualStage
      label={t(
        locale,
        "首屏开场动效与 LCP 保护演示",
        "Hero reveal choreography and LCP safety demo",
      )}
      className="wmx-stage"
      onPrevious={() => replayWith(true)}
      onNext={() => replayWith(false)}
    >
      <div className="wmx-toolbar">
        <SceneControls
          items={[
            t(locale, "LCP 友好编排（推荐）", "LCP-safe (recommended)"),
            t(locale, "阻塞首屏（反例）", "Blocking splash (anti-pattern)"),
          ]}
          value={lcpSafe ? 0 : 1}
          onChange={(v) => replayWith(v === 0)}
        />
        <div className="wmx-toolbar-actions">
          <button
            type="button"
            className="wmx-action-btn is-primary"
            onClick={() => setRunId((n) => n + 1)}
          >
            {t(locale, "重播开场", "Replay intro")}
          </button>
          <button
            type="button"
            className={`wmx-toggle-btn${reduced ? " on" : ""}`}
            aria-pressed={reduced}
            onClick={() => {
              setReduced((v) => !v);
              setRunId((n) => n + 1);
            }}
          >
            {reduced
              ? t(locale, "减少动效：开", "Reduced motion: on")
              : t(locale, "减少动效：关", "Reduced motion: off")}
          </button>
        </div>
      </div>

      <div className="wmx-canvas">
        <div className="wmx-canvas-head">
          <strong>{t(locale, "品牌官网首屏舞台", "Product landing hero stage")}</strong>
          <span className={`wmx-meta-pill${lcpSafe || reduced ? " is-ok" : " is-warn"}`}>
            {reduced
              ? "LCP 0ms · static"
              : lcpSafe
                ? "LCP 0ms · total 420ms"
                : "LCP +950ms · blocked"}
          </span>
        </div>

        <div
          key={runId}
          className={`wmx-hero-mock${lcpSafe ? " is-safe" : " is-blocking"}${reduced ? " is-reduced" : ""}`}
        >
          {!lcpSafe && !reduced && (
            <div className="wmx-hero-curtain" aria-hidden="true">
              <span>{t(locale, "全屏遮罩等待中…", "Splash curtain blocking…")}</span>
            </div>
          )}

          <div className="wmx-hero-copy">
            <span className="wmx-hero-eyebrow wmx-hero-layer-2">
              {t(locale, "2026 全新发布", "2026 RELEASE")}
            </span>
            <h4 className="wmx-hero-title wmx-hero-layer-1">
              {t(locale, "让每个界面动效都有物理直觉", "Craft interfaces with tactile physics")}
            </h4>
            <p className="wmx-hero-desc wmx-hero-layer-2">
              {t(
                locale,
                "主标题 0ms 首帧即刻可读，副标题与按钮按 80ms 节奏轻柔接力。",
                "The primary headline paints immediately at 0ms while subtitle and CTAs follow in an 80ms cadence.",
              )}
            </p>
            <div className="wmx-hero-actions wmx-hero-layer-3">
              <span className="wmx-hero-primary-cta">{t(locale, "免费开始", "Start free")}</span>
              <span className="wmx-hero-secondary-cta">{t(locale, "查看文档", "Read docs")}</span>
            </div>
          </div>

          <div className="wmx-hero-preview wmx-hero-layer-3" aria-hidden="true">
            <div className="wmx-hero-preview-bar">
              <i />
              <i />
              <i />
            </div>
            <div className="wmx-hero-preview-body">
              <div className="wmx-hero-metric-pill">60fps</div>
              <div className="wmx-hero-bars">
                <span style={{ width: "86%" }} />
                <span style={{ width: "64%" }} />
                <span style={{ width: "74%" }} />
              </div>
            </div>
          </div>
        </div>

        <div
          className="wmx-hero-timeline"
          aria-label={t(locale, "首屏出场时间轴", "Hero entrance timeline")}
        >
          <div className="wmx-tl-row">
            <span>{t(locale, "主标题 (LCP)", "Headline (LCP)")}</span>
            <div className="wmx-tl-track">
              <i
                className={`wmx-tl-bar${lcpSafe || reduced ? " is-ok" : " is-warn"}`}
                style={{
                  left: reduced ? "0%" : lcpSafe ? "0%" : "58%",
                  width: reduced ? "8%" : lcpSafe ? "42%" : "36%",
                }}
              >
                {reduced ? "0ms" : lcpSafe ? "0ms" : "+700ms"}
              </i>
            </div>
          </div>
          <div className="wmx-tl-row">
            <span>{t(locale, "副标题与标签", "Subtitle & tag")}</span>
            <div className="wmx-tl-track">
              <i
                className="wmx-tl-bar"
                style={{
                  left: reduced ? "0%" : lcpSafe ? "18%" : "68%",
                  width: reduced ? "8%" : lcpSafe ? "44%" : "28%",
                }}
              >
                {reduced ? "0ms" : lcpSafe ? "+80ms" : "+820ms"}
              </i>
            </div>
          </div>
          <div className="wmx-tl-row">
            <span>{t(locale, "CTA 与展示卡", "CTA & visual")}</span>
            <div className="wmx-tl-track">
              <i
                className="wmx-tl-bar is-soft"
                style={{
                  left: reduced ? "0%" : lcpSafe ? "36%" : "78%",
                  width: reduced ? "8%" : lcpSafe ? "48%" : "22%",
                }}
              >
                {reduced ? "0ms" : lcpSafe ? "+160ms" : "+950ms"}
              </i>
            </div>
          </div>
        </div>
      </div>

      <p className="wmx-caption">
        {lcpSafe
          ? t(
              locale,
              "LCP 友好编排：主标题在 0ms 即刻可见不白屏，副标题（+80ms）与 CTA/配图（+160ms）紧随其后，整套开场在 420ms 内收尾。",
              "LCP-safe choreography paints the headline at 0ms, then brings in the subtitle (+80ms) and CTA/visual (+160ms) to finish in ~420ms.",
            )
          : t(
              locale,
              "反例：先盖一层遮罩并把主标题藏在 opacity: 0 里干等 700ms，用户面对大片空白且 LCP 成绩严重下滑。",
              "Anti-pattern: a splash curtain and 700ms opacity delay leave visitors staring at an empty frame and hurt LCP.",
            )}
      </p>
    </VisualStage>
  );
}

/* ---- 5. Marquee (无限跑马灯) ---- */

const MARQUEE_ROW_A = [
  { name: "Linear", tone: "#5e6ad2" },
  { name: "Vercel", tone: "#111827" },
  { name: "Stripe", tone: "#635bff" },
  { name: "Figma", tone: "#f24e1e" },
  { name: "Raycast", tone: "#ff6363" },
  { name: "Notion", tone: "#0f172a" },
] as const;

const MARQUEE_ROW_B = [
  { name: "Framer", tone: "#0055ff" },
  { name: "Arc", tone: "#2563eb" },
  { name: "Supabase", tone: "#10b981" },
  { name: "Cloudflare", tone: "#f38020" },
  { name: "Tailwind", tone: "#06b6d4" },
  { name: "Loom", tone: "#625df5" },
] as const;

export function MarqueeVisual({ locale }: { locale: Locale }) {
  const [speedMode, setSpeedMode] = useState<0 | 1 | 2>(0); // 0: normal, 1: slow, 2: paused
  const [dualTrack, setDualTrack] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(false);

  const isPaused = speedMode === 2 || hovered || reduced;
  const durationSec = speedMode === 1 ? 38 : 20;

  return (
    <VisualStage
      label={t(
        locale,
        "无限跑马灯悬停暂停与双轨演示",
        "Infinite marquee hover-pause and track demo",
      )}
      className="wmx-stage"
      onPrevious={() => setSpeedMode((s) => (s > 0 ? ((s - 1) as 0 | 1 | 2) : 0))}
      onNext={() => setSpeedMode((s) => (s < 2 ? ((s + 1) as 0 | 1 | 2) : 2))}
    >
      <div className="wmx-toolbar">
        <SceneControls
          items={[
            t(locale, "匀速 (20s)", "Normal (20s)"),
            t(locale, "慢速 (38s)", "Slow (38s)"),
            t(locale, "手动暂停", "Paused"),
          ]}
          value={speedMode}
          onChange={(v) => setSpeedMode(v as 0 | 1 | 2)}
        />
        <div className="wmx-toolbar-actions">
          <button
            type="button"
            className={`wmx-toggle-btn${dualTrack ? " on" : ""}`}
            aria-pressed={dualTrack}
            onClick={() => setDualTrack((v) => !v)}
          >
            {dualTrack
              ? t(locale, "双轨错向", "Dual tracks")
              : t(locale, "单轨精简", "Single track")}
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
              "把鼠标移入轨道体验自动暂停",
              "Hover over the tracks to pause automatically",
            )}
          </strong>
          <span className={`wmx-meta-pill${hovered ? " is-ok" : ""}`}>
            {reduced
              ? t(locale, "静态换行（减少动效）", "Static wrap (reduced)")
              : hovered
                ? t(locale, "已悬停暂停 · hover", "Paused on hover")
                : speedMode === 2
                  ? t(locale, "已手动暂停", "Paused")
                  : t(locale, `流畅循环 · ${durationSec}s`, `Running · ${durationSec}s`)}
          </span>
        </div>

        <div
          className={`wmx-marquee-stage${reduced ? " is-reduced" : ""}`}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
        >
          <div className="wmx-marquee-viewport">
            <div
              className="wmx-marquee-track"
              style={{
                animationDuration: `${durationSec}s`,
                animationPlayState: isPaused ? "paused" : "running",
              }}
            >
              <div className="wmx-marquee-group">
                {MARQUEE_ROW_A.map((item) => (
                  <span key={`a1-${item.name}`} className="wmx-marquee-pill">
                    <i style={{ background: item.tone }} />
                    {item.name}
                  </span>
                ))}
              </div>
              {!reduced && (
                <div className="wmx-marquee-group" aria-hidden="true">
                  {MARQUEE_ROW_A.map((item) => (
                    <span key={`a2-${item.name}`} className="wmx-marquee-pill">
                      <i style={{ background: item.tone }} />
                      {item.name}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {dualTrack && (
            <div className="wmx-marquee-viewport">
              <div
                className="wmx-marquee-track is-reverse"
                style={{
                  animationDuration: `${durationSec + 4}s`,
                  animationPlayState: isPaused ? "paused" : "running",
                }}
              >
                <div className="wmx-marquee-group">
                  {MARQUEE_ROW_B.map((item) => (
                    <span key={`b1-${item.name}`} className="wmx-marquee-pill">
                      <i style={{ background: item.tone }} />
                      {item.name}
                    </span>
                  ))}
                </div>
                {!reduced && (
                  <div className="wmx-marquee-group" aria-hidden="true">
                    {MARQUEE_ROW_B.map((item) => (
                      <span key={`b2-${item.name}`} className="wmx-marquee-pill">
                        <i style={{ background: item.tone }} />
                        {item.name}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <p className="wmx-caption">
        {t(
          locale,
          '左右边缘通过 mask-image 柔和羽化融入背景，副本轨道标有 aria-hidden="true" 避免读屏重复，鼠标移入即停；开启减少动效后自动转为静态网格。',
          'Both sides feather cleanly via mask-image, cloned tracks carry aria-hidden="true", hovering pauses instantly, and reduced motion switches to a static layout.',
        )}
      </p>
    </VisualStage>
  );
}

/* ---- 6. Horizontal Scroll (横向滚动) ---- */

const GALLERY_CARDS = [
  { id: "01", zh: "极光交互系统", en: "Aurora Motion Kit", tag: "UI System", accent: "is-blue" },
  { id: "02", zh: "空间卡片画廊", en: "Spatial Card Deck", tag: "Gallery", accent: "is-indigo" },
  {
    id: "03",
    zh: "数据叙事看板",
    en: "Editorial Telemetry",
    tag: "Dashboard",
    accent: "is-emerald",
  },
  { id: "04", zh: "手势抽屉规范", en: "Tactile Sheet Spec", tag: "Mobile", accent: "is-amber" },
  { id: "05", zh: "深色材质实验室", en: "Dark Surface Lab", tag: "Theme", accent: "is-slate" },
  { id: "06", zh: "微交互节拍库", en: "Micro-Motion Pack", tag: "Motion", accent: "is-blue" },
] as const;

export function HorizontalScrollVisual({ locale }: { locale: Locale }) {
  const [snapEnabled, setSnapEnabled] = useState(true);
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    const el = railRef.current;
    if (!el) return;
    const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
    const ratio = el.scrollLeft / maxScroll;
    setProgress(Math.round(ratio * 100));
    const cardStep = 232;
    setActiveIndex(Math.min(GALLERY_CARDS.length - 1, Math.round(el.scrollLeft / cardStep)));
  };

  const scrollByCards = (direction: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
    const nextLeft = Math.max(0, Math.min(maxScroll, el.scrollLeft + direction * 232));
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({
      left: nextLeft,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const scrollToHalfCard = () => {
    const el = railRef.current;
    if (!el) return;
    el.scrollTo({ left: 120, behavior: "smooth" });
  };

  return (
    <VisualStage
      label={t(locale, "横向滚动与吸附对齐演示", "Horizontal scroll and snap alignment demo")}
      className="wmx-stage"
      onPrevious={() => setSnapEnabled(true)}
      onNext={() => setSnapEnabled(false)}
    >
      <div className="wmx-toolbar">
        <SceneControls
          items={[
            t(locale, "开启吸附 (scroll-snap)", "Snap aligned (mandatory)"),
            t(locale, "关闭吸附（自由乱停）", "Free scroll (no snap)"),
          ]}
          value={snapEnabled ? 0 : 1}
          onChange={(v) => setSnapEnabled(v === 0)}
        />
        <div className="wmx-toolbar-actions">
          <button type="button" className="wmx-action-btn" onClick={() => scrollByCards(-1)}>
            {t(locale, "← 上一张", "← Prev")}
          </button>
          <button type="button" className="wmx-action-btn" onClick={() => scrollByCards(1)}>
            {t(locale, "下一张 →", "Next →")}
          </button>
          <button type="button" className="wmx-action-btn is-primary" onClick={scrollToHalfCard}>
            {t(locale, "测试半路松手", "Test mid-card stop")}
          </button>
        </div>
      </div>

      <div className="wmx-canvas">
        <div className="wmx-canvas-head">
          <strong>
            {t(
              locale,
              "原生横向作品画廊（支持触控板横滑或点按钮）",
              "Native horizontal showcase rail",
            )}
          </strong>
          <span className={`wmx-meta-pill${snapEnabled ? " is-ok" : " is-warn"}`}>
            {`${activeIndex + 1}/${GALLERY_CARDS.length} · ${progress}%`}
          </span>
        </div>

        <div className="wmx-hscroll-progress" aria-hidden="true">
          <i style={{ width: `${Math.max(12, progress)}%` }} />
        </div>

        <div
          ref={railRef}
          className={`wmx-hscroll-rail${snapEnabled ? " is-snap" : ""}`}
          onScroll={handleScroll}
        >
          {GALLERY_CARDS.map((card, index) => (
            <article
              key={card.id}
              className={`wmx-hscroll-slide ${card.accent}${index === activeIndex ? " is-current" : ""}`}
            >
              <div className="wmx-hscroll-slide-top">
                <span className="wmx-hscroll-num">{card.id}</span>
                <span className="wmx-hscroll-tag">{card.tag}</span>
              </div>
              <h4>{t(locale, card.zh, card.en)}</h4>
              <p>
                {snapEnabled
                  ? "scroll-snap-align: start"
                  : t(locale, "无吸附：可能停在半截", "No snap: can rest half-clipped")}
              </p>
            </article>
          ))}
        </div>
      </div>

      <p className="wmx-caption">
        {snapEnabled
          ? t(
              locale,
              "点击「测试半路松手」或手动横滑：开启 scroll-snap-type: x mandatory 后，松手会自动吸附到完整卡片边缘，同时右侧露出下一张卡片提示可继续滑动。",
              "Click Test mid-card stop or swipe sideways: scroll-snap-type: x mandatory snaps cleanly onto full cards while peeking the next card on the right.",
            )
          : t(
              locale,
              "关闭吸附后，点击「测试半路松手」会看到卡片停在两张之间被裁掉一半，用户不得不反复微调。",
              "With scroll-snap turned off, clicking Test mid-card stop leaves cards awkwardly half-clipped between boundaries.",
            )}
      </p>
    </VisualStage>
  );
}

/* ---- 7. Clip-Path Reveal (遮罩展开) ---- */

type ClipMode = 0 | 1 | 2 | 3; // 0: inset, 1: circle, 2: polygon, 3: plain opacity fade

const CLIP_META = [
  {
    zh: "幕布擦除 inset()",
    en: "Curtain inset()",
    css: "clip-path: inset(0 100% 0 0) → inset(0 0 0 0)",
    className: "is-inset",
  },
  {
    zh: "光圈展开 circle()",
    en: "Iris circle()",
    css: "clip-path: circle(0% at 50% 50%) → circle(92% at 50% 50%)",
    className: "is-circle",
  },
  {
    zh: "斜切揭幕 polygon()",
    en: "Diagonal polygon()",
    css: "clip-path: polygon(0 0, 0 0, 0 100%, 0 100%) → polygon(0 0, 100% 0, 100% 100%, 0 100%)",
    className: "is-polygon",
  },
  {
    zh: "普通淡入 opacity（对照）",
    en: "Plain fade (compare)",
    css: "opacity: 0 → 1 (no geometric clip edge)",
    className: "is-fade",
  },
] as const;

export function ClipPathRevealVisual({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState<ClipMode>(0);
  const [reduced, setReduced] = useState(false);
  const [runId, setRunId] = useState(1);

  const meta = CLIP_META[mode] ?? CLIP_META[0];

  const replayMode = (nextMode: ClipMode) => {
    setMode(nextMode);
    setRunId((n) => n + 1);
  };

  return (
    <VisualStage
      label={t(
        locale,
        "遮罩展开形状与普通淡入对照演示",
        "Clip-path reveal shapes vs plain fade demo",
      )}
      className="wmx-stage"
      onPrevious={() => replayMode(Math.max(0, mode - 1) as ClipMode)}
      onNext={() => replayMode(Math.min(3, mode + 1) as ClipMode)}
    >
      <div className="wmx-toolbar">
        <SceneControls
          items={CLIP_META.map((item) => t(locale, item.zh, item.en))}
          value={mode}
          onChange={(v) => replayMode(v as ClipMode)}
        />
        <div className="wmx-toolbar-actions">
          <button
            type="button"
            className="wmx-action-btn is-primary"
            onClick={() => setRunId((n) => n + 1)}
          >
            {t(locale, "重播展开", "Replay reveal")}
          </button>
          <button
            type="button"
            className={`wmx-toggle-btn${reduced ? " on" : ""}`}
            aria-pressed={reduced}
            onClick={() => {
              setReduced((v) => !v);
              setRunId((n) => n + 1);
            }}
          >
            {reduced
              ? t(locale, "减少动效：开", "Reduced motion: on")
              : t(locale, "减少动效：关", "Reduced motion: off")}
          </button>
        </div>
      </div>

      <div className="wmx-canvas">
        <div className="wmx-canvas-head">
          <strong>{t(locale, "产品发布海报揭幕预览", "Editorial poster reveal stage")}</strong>
          <span className={`wmx-meta-pill${mode < 3 ? " is-ok" : ""}`}>
            {reduced ? "prefers-reduced-motion" : meta.className.replace("is-", "")}
          </span>
        </div>

        <div className="wmx-clip-stage">
          <div className="wmx-clip-backdrop" aria-hidden="true">
            <span>
              {t(
                locale,
                "底层参考网格 · 布局尺寸恒定零重排",
                "Underlying layout grid · Zero reflow",
              )}
            </span>
          </div>
          <div
            key={`${mode}-${runId}`}
            className={`wmx-clip-poster ${meta.className}${reduced ? " is-reduced" : ""}`}
          >
            <div className="wmx-clip-poster-inner">
              <span className="wmx-clip-eyebrow">VIBEHUB MOTION EDITION · 07</span>
              <h4>
                {t(locale, "几何裁切揭幕，画面零拉伸", "Geometric reveal without layout shift")}
              </h4>
              <p>
                {t(
                  locale,
                  "内部排版始终停在最终位置，只推进可见裁切边界并配轻微 1.06 → 1 镜头落定。",
                  "Content stays locked in its final box while the clip boundary sweeps open with a subtle 1.06 → 1 settle.",
                )}
              </p>
            </div>
          </div>
        </div>

        <code className="wmx-clip-code">{meta.css}</code>
      </div>

      <p className="wmx-caption">
        {mode < 3
          ? t(
              locale,
              "对比「普通淡入」可以看到：遮罩展开让已露出的区域始终保持 100% 锐利对比度，且不改变元素盒模型尺寸、零布局重排。",
              "Compared with plain opacity fade, clip-path keeps the uncovered region at 100% crisp contrast while causing zero layout reflow.",
            )
          : t(
              locale,
              "普通 opacity 淡入让整张海报同步从半透明变清晰，适合通用克制场景，但缺少几何边界推进的仪式感。",
              "Plain opacity fades the entire surface uniformly—versatile and subtle, without the directional edge of a clip-path reveal.",
            )}
      </p>
    </VisualStage>
  );
}
