"use client";

import { useRef, useState } from "react";
import { SceneControls, VisualStage } from "../shared-runtime";
import type { Locale } from "../shared-runtime";

function t(locale: Locale, zh: string, en: string): string {
  return locale === "en" ? en : zh;
}

/* ---- 4. Scroll-driven Animation (滚动驱动动画) ---- */

const SCROLL_CHAPTERS = [
  { id: "ch1", pct: 8, zh: "01 封面展开", en: "01 Hero scale" },
  { id: "ch2", pct: 48, zh: "02 跟手同步", en: "02 Scrub sync" },
  { id: "ch3", pct: 92, zh: "03 适用边界", en: "03 Boundaries" },
] as const;

export function ScrollDrivenVisual({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState(0); // 0: scroll-driven (scrubbed), 1: scroll-triggered (timed)
  const [progress, setProgress] = useState(28);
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
      ? 0.92 + (progress / 100) * 0.1
      : triggered
        ? 1.02
        : 0.92;
  const activeChapterIndex = progress < 34 ? 0 : progress < 72 ? 1 : 2;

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
          <div className="mex-scroll-chrome">
            <span className="mex-scroll-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="mex-scroll-url">vibehub.dev / launch-journal</span>
            <div className="mex-scroll-chapters">
              {SCROLL_CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  className={`mex-chapter-pill${activeChapterIndex === idx ? " is-active" : ""}`}
                  onClick={() => syncFromSlider(ch.pct)}
                >
                  {t(locale, ch.zh, ch.en)}
                </button>
              ))}
            </div>
          </div>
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
              <div className="mex-scroll-cover" aria-hidden="true">
                <svg viewBox="0 0 120 74" preserveAspectRatio="xMidYMid slice">
                  <defs>
                    <linearGradient id="mex-article-grad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#1d4ed8" />
                      <stop offset="55%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#38bdf8" />
                    </linearGradient>
                  </defs>
                  <rect width="120" height="74" fill="url(#mex-article-grad)" />
                  <circle cx="94" cy="20" r="14" fill="rgba(255,255,255,0.28)" />
                  <path d="M0 74V48L34 30L68 50L96 34L120 46V74Z" fill="rgba(15,23,42,0.28)" />
                </svg>
              </div>
              <div className="mex-scroll-hero-info">
                <span className="mex-scroll-kicker">
                  {t(locale, "产品发布长文 · 约 4 分钟", "Launch Journal · 4 min read")}
                </span>
                <strong>
                  {t(
                    locale,
                    "用 CSS scroll() 让阅读进度与封面展图跟手同步",
                    "Sync reading meters and hero visuals with CSS scroll()",
                  )}
                </strong>
              </div>
              <span className="mex-scroll-scale-pill">{`scale(${heroScale.toFixed(2)})`}</span>
            </div>

            <div className={`mex-scroll-section${activeChapterIndex === 0 ? " is-current" : ""}`}>
              <h5>{t(locale, "01 封面展开与实时进度", "01 Hero reveal & live progress")}</h5>
              <p className="mex-scroll-para">
                {t(
                  locale,
                  "往下滚动这段长文或拖动上方滑块，观察顶部蓝色进度条、章节高亮标签与封面展图缩放怎样严格跟手变化。",
                  "Scroll this article or drag the slider above to watch the progress bar, active chapter chip, and hero card respond together.",
                )}
              </p>
            </div>

            <div className={`mex-scroll-section${activeChapterIndex === 1 ? " is-current" : ""}`}>
              <h5>
                {t(locale, "02 停滚即停、回滚即倒放", "02 Pause on stop, reverse on scroll up")}
              </h5>
              <p className="mex-scroll-para">
                {t(
                  locale,
                  "在“滚动驱动”模式下，滚到 48% 停住，进度条就稳稳停在 48%；只要往上回滚，进度条和封面缩放都会立刻按原路退回。",
                  "In scroll-driven mode, pausing at 48% freezes the exact frame; scrolling back up immediately shrinks the bar and reverses the scale.",
                )}
              </p>
            </div>

            <div className={`mex-scroll-section${activeChapterIndex === 2 ? " is-current" : ""}`}>
              <h5>
                {t(locale, "03 对比滚动触发与适用边界", "03 Scroll-triggered vs scroll-driven")}
              </h5>
              <p className="mex-scroll-para">
                {t(
                  locale,
                  "切换到“滚动触发”模式后，一旦越过 35% 阈值就会按固定计时播满 100%，往上回滚也不会缩短。阅读进度条适合滚动驱动，普通段落一次性淡入才用滚动触发。",
                  "In scroll-triggered mode, passing 35% plays to 100% on a timer and never reverses on scroll up—suited for one-time reveals, not reading meters.",
                )}
              </p>
            </div>
          </div>
        </div>
      </div>

      <p className="mex-caption">
        {mode === 0
          ? t(
              locale,
              "滚动驱动模式：拖动滑块或点章节标签，进度条、章节高亮和封面缩放 1:1 跟手同步，往回滚立即倒放。",
              "Scroll-driven mode: scrub or jump chapters—the progress bar, chapter highlight, and hero scale track 1:1 forward and in reverse.",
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

  const cloudOffset =
    effectiveMode === 0
      ? Math.round(normalized * -6)
      : effectiveMode === 1
        ? Math.round(normalized * -34)
        : Math.round(normalized * 48);
  const farOffset =
    effectiveMode === 0
      ? Math.round(normalized * -12) // ~0.35x of 34px
      : effectiveMode === 1
        ? Math.round(normalized * -34) // 1.0x flat
        : Math.round(normalized * 52); // opposing pitfall
  const midOffset =
    effectiveMode === 0
      ? Math.round(normalized * -24) // ~0.7x of 34px
      : effectiveMode === 1
        ? Math.round(normalized * -34) // 1.0x flat
        : Math.round(normalized * -62); // surge pitfall
  const frontOffset = Math.round(normalized * -34); // 1.0x baseline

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
          <button type="button" className="mex-action-btn" onClick={() => setScrollPos(50)}>
            {t(locale, "中段", "Mid")}
          </button>
          <button type="button" className="mex-action-btn" onClick={() => setScrollPos(90)}>
            {t(locale, "底部", "Bottom")}
          </button>
        </div>

        <div className={`mex-px-viewport${effectiveMode === 2 ? " is-excessive" : ""}`}>
          {/* Sky, Sun & Clouds layer */}
          <div
            className="mex-px-sky-layer"
            style={{ transform: `translateY(${cloudOffset}px)` }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 800 320" preserveAspectRatio="xMidYMin slice">
              <defs>
                <radialGradient id="mex-sun-glow" cx="76%" cy="22%" r="24%">
                  <stop offset="0%" stopColor="#fffbeb" stopOpacity="0.98" />
                  <stop offset="32%" stopColor="#fde68a" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="800" height="320" fill="url(#mex-sun-glow)" />
              <circle cx="608" cy="70" r="24" fill="#fffbeb" opacity="0.95" />
              <g fill="rgba(255,255,255,0.68)">
                <path d="M92 78h68a14 14 0 0 0-4-27.4A22 22 0 0 0 116 44a16 16 0 0 0-24 34Z" />
                <path d="M358 64h78a15 15 0 0 0-5-29A24 24 0 0 0 385 27a18 18 0 0 0-27 37Z" />
                <path d="M640 106h58a12 12 0 0 0-3-23.5A18 18 0 0 0 662 78a14 14 0 0 0-22 28Z" />
              </g>
            </svg>
          </div>

          {/* Far mountain range (0.35x) */}
          <div
            className="mex-px-scene-layer mex-px-far-scene"
            style={{ transform: `translateY(${farOffset}px)` }}
          >
            <svg viewBox="0 0 800 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
              <defs>
                <linearGradient id="mex-far-peak" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6b8ec2" />
                  <stop offset="100%" stopColor="#3c5c8c" />
                </linearGradient>
              </defs>
              <path
                d="M0 240V128L96 62L188 118L318 36L436 106L558 46L678 104L800 66V240Z"
                fill="url(#mex-far-peak)"
                opacity="0.88"
              />
              {/* Snow caps */}
              <path
                d="M318 36L354 66L334 61L322 72L305 60L286 68Z M558 46L590 74L572 69L560 79L544 68L528 75Z M96 62L122 84L107 80L96 88L84 79L72 84Z"
                fill="rgba(255,255,255,0.62)"
              />
              {/* Cloud mist band */}
              <path
                d="M0 176 Q190 150 380 172 T800 162 V240 H0 Z"
                fill="rgba(241, 245, 249, 0.34)"
              />
            </svg>
            <span className="mex-px-depth-chip is-far">
              {effectiveMode === 0
                ? t(locale, "远山层 · 0.35x", "Far peaks · 0.35x")
                : effectiveMode === 1
                  ? t(locale, "远山层 · 1.0x", "Far peaks · 1.0x")
                  : t(locale, "远山反向 · -1.5x", "Far opposing · -1.5x")}
            </span>
          </div>

          {/* Midground alpine spruce forest ridge (0.7x) */}
          <div
            className="mex-px-scene-layer mex-px-mid-scene"
            style={{ transform: `translateY(${midOffset}px)` }}
          >
            <svg viewBox="0 0 800 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
              <defs>
                <linearGradient id="mex-mid-ridge" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1e5c5d" />
                  <stop offset="100%" stopColor="#0f343c" />
                </linearGradient>
              </defs>
              <path
                d="M0 200V108L76 80L178 122L294 74L428 126L564 68L688 112L800 84V200Z"
                fill="url(#mex-mid-ridge)"
              />
              {/* Spruce silhouettes */}
              <g fill="#0c2b33">
                <path d="M52 120l10-32 10 32zm18 6l9-28 9 28zm28 4l11-34 11 34zm242-8l12-36 12 36zm22 6l10-30 10 30zm178-16l13-40 13 40zm26 4l11-34 11 34zm28 10l10-30 10 30zm94-6l12-36 12 36zm26 6l10-28 10 28z" />
              </g>
            </svg>
            <span className="mex-px-depth-chip is-mid">
              {effectiveMode === 0
                ? t(locale, "云杉林 · 0.7x", "Spruce ridge · 0.7x")
                : effectiveMode === 1
                  ? t(locale, "云杉林 · 1.0x", "Spruce ridge · 1.0x")
                  : t(locale, "中景冲撞 · 1.8x", "Midground surge · 1.8x")}
            </span>
          </div>

          {/* Foreground trail card (1.0x) */}
          <div className="mex-px-front-card" style={{ transform: `translateY(${frontOffset}px)` }}>
            <div className="mex-px-card-top">
              <span className="mex-px-card-badge">
                {t(locale, "前景内容 · 1.0x", "Foreground · 1.0x")}
              </span>
              <span className="mex-px-card-meta">12.4 km · 2,180m</span>
            </div>
            <strong>{t(locale, "山野徒步指南 2026", "Alpine Trail Guide 2026")}</strong>
            <span>
              {t(
                locale,
                "前景标题与正文保持 1.0x 正常滚速，背景山景以 0.35x / 0.7x 形成自然景深。",
                "Foreground copy scrolls steadily at 1.0x while distant peaks (0.35x) and spruce ridges (0.7x) create depth.",
              )}
            </span>
          </div>
        </div>

        <div className="mex-px-metrics">
          <span className="mex-meta-pill">
            {t(locale, `远山 ${farOffset}px`, `Far ${farOffset}px`)}
          </span>
          <span className="mex-meta-pill">
            {t(locale, `云杉林 ${midOffset}px`, `Mid ${midOffset}px`)}
          </span>
          <span className={`mex-meta-pill${effectiveMode === 2 ? " is-warn" : " is-ok"}`}>
            {t(locale, `前景卡 ${frontOffset}px`, `Front ${frontOffset}px`)}
          </span>
        </div>
      </div>

      <p className="mex-caption">
        {reduced
          ? t(
              locale,
              "减少动效已开启：远山、云杉林与前景卡全部锁定 1.0x 同速滚动，避免前后景错位引发眩晕。",
              "Reduced motion on: peaks, forest, and card lock to 1.0x flat scrolling so opposing depth motion cannot trigger dizziness.",
            )
          : mode === 0
            ? t(
                locale,
                "克制视差：拖动滑块看远山 0.35x、中景云杉林 0.7x、前景步道卡 1.0x 顺滑分层，文字始终稳妥清晰。",
                "Subtle parallax: scrub the slider to see distant peaks (0.35x), spruce ridge (0.7x), and trail card (1.0x) glide smoothly without obscuring copy.",
              )
            : mode === 1
              ? t(
                  locale,
                  "无视差同速：所有图层位移完全一致，适合正文阅读区、后台界面与移动端降级。",
                  "Flat scroll: every layer moves identically—best for reading sections, dashboards, and mobile fallbacks.",
                )
              : t(
                  locale,
                  "过度视差（反例）：远山反向冲撞、中景剧烈跃动，画面晃眼并严重干扰前景阅读。",
                  "Excessive parallax (pitfall): opposing high-speed layers collide behind copy and trigger motion discomfort.",
                )}
      </p>
    </VisualStage>
  );
}
