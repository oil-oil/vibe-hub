"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { SceneControls, VisualStage } from "../shared-runtime";
import type { Locale } from "../shared-runtime";

function t(locale: Locale, zh: string, en: string): string {
  return locale === "en" ? en : zh;
}

type RippleHit = {
  id: number;
  x: number;
  y: number;
  kind: "blocked" | "pass";
};

export function PointerEventsVisual({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState(0); // 0: auto blocking, 1: none pass-through, 2: fake disabled trap
  const [overlayHits, setOverlayHits] = useState(0);
  const [buttonHits, setButtonHits] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [overlayFlash, setOverlayFlash] = useState(false);
  const [ripple, setRipple] = useState<RippleHit | null>(null);
  const [fakeSubmits, setFakeSubmits] = useState(0);
  const [realSubmits, setRealSubmits] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const fakeBtnRef = useRef<HTMLButtonElement>(null);
  const flashTimerRef = useRef<number | null>(null);
  const rippleTimerRef = useRef<number | null>(null);
  const rippleIdRef = useRef(0);

  useEffect(() => {
    return () => {
      if (flashTimerRef.current !== null) window.clearTimeout(flashTimerRef.current);
      if (rippleTimerRef.current !== null) window.clearTimeout(rippleTimerRef.current);
    };
  }, []);

  const spawnRipple = (event: MouseEvent<HTMLElement>, kind: "blocked" | "pass") => {
    const box = stageRef.current?.getBoundingClientRect();
    if (!box) return;
    const x = Math.max(24, Math.min(box.width - 24, event.clientX - box.left));
    const y = Math.max(24, Math.min(box.height - 24, event.clientY - box.top));
    rippleIdRef.current += 1;
    setRipple({ id: rippleIdRef.current, x, y, kind });
    if (rippleTimerRef.current !== null) window.clearTimeout(rippleTimerRef.current);
    rippleTimerRef.current = window.setTimeout(() => setRipple(null), 900);
  };

  const handleOverlayClick = (event: MouseEvent<HTMLDivElement>) => {
    if (mode !== 0) return;
    setOverlayHits((n) => n + 1);
    setOverlayFlash(true);
    spawnRipple(event, "blocked");
    if (flashTimerRef.current !== null) window.clearTimeout(flashTimerRef.current);
    flashTimerRef.current = window.setTimeout(() => setOverlayFlash(false), 320);
  };

  const handlePlayClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setButtonHits((n) => n + 1);
    setIsPlaying((v) => !v);
    spawnRipple(event, "pass");
  };

  const handleVideoSurfaceClick = (event: MouseEvent<HTMLDivElement>) => {
    if (mode !== 1) return;
    spawnRipple(event, "pass");
  };

  return (
    <VisualStage
      label={t(locale, "CSS pointer-events 命中测试实验", "CSS pointer-events hit-testing sandbox")}
      className="mex-stage"
      onPrevious={() => setMode((v) => Math.max(0, v - 1))}
      onNext={() => setMode((v) => Math.min(2, v + 1))}
    >
      <div className="mex-toolbar">
        <SceneControls
          items={[
            t(locale, "默认 auto（挡住点击）", "auto (blocks clicks)"),
            t(locale, "穿透 none（放行点击）", "none (pass-through)"),
            t(locale, "假禁用陷阱（键盘仍触发）", "Fake-disabled trap"),
          ]}
          value={mode}
          onChange={(next) => {
            setMode(next);
            setRipple(null);
          }}
        />
        <div className="mex-toolbar-actions">
          <button
            type="button"
            className="mex-action-btn"
            onClick={() => {
              setOverlayHits(0);
              setButtonHits(0);
              setIsPlaying(false);
              setFakeSubmits(0);
              setRealSubmits(0);
              setRipple(null);
            }}
          >
            {t(locale, "清零状态", "Reset")}
          </button>
        </div>
      </div>

      <div className="mex-canvas">
        {mode !== 2 ? (
          <>
            <div
              ref={stageRef}
              className={`mex-pe-video-stage${isPlaying ? " is-playing" : ""}`}
              onClick={handleVideoSurfaceClick}
            >
              {/* Ambient scenic backdrop SVG */}
              <svg
                className="mex-pe-bg-svg"
                viewBox="0 0 640 240"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="mex-pe-glow" cx="50%" cy="45%" r="55%">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect width="640" height="240" fill="url(#mex-pe-glow)" />
                <path
                  d="M0 240V168L112 118L218 164L344 96L476 154L572 114L640 144V240Z"
                  fill="rgba(15, 23, 42, 0.52)"
                />
                <path
                  d="M0 240V196L150 158L298 192L464 146L640 184V240Z"
                  fill="rgba(15, 23, 42, 0.78)"
                />
              </svg>

              {/* Top metadata */}
              <div className="mex-pe-top-row">
                <span className={`mex-pe-live-pill${isPlaying ? " is-playing" : ""}`}>
                  <i className="mex-pe-live-dot" aria-hidden="true" />
                  {isPlaying
                    ? t(locale, "正在播放 · 00:18", "Playing · 00:18")
                    : t(locale, "HD 1080p · 已暂停", "HD 1080p · Paused")}
                </span>
              </div>

              {/* Center Play/Pause Button (underlying target) */}
              <div className="mex-pe-center-controls">
                <button
                  type="button"
                  className={`mex-pe-target${isPlaying ? " is-playing" : ""}`}
                  aria-label={
                    isPlaying
                      ? t(locale, "暂停预告片", "Pause trailer")
                      : t(locale, "播放预告片", "Play trailer")
                  }
                  onClick={handlePlayClick}
                >
                  {isPlaying ? (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="6.5" y="5" width="4" height="14" rx="1.2" fill="currentColor" />
                      <rect x="13.5" y="5" width="4" height="14" rx="1.2" fill="currentColor" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8 5.2 19.2 12 8 18.8Z" fill="currentColor" />
                    </svg>
                  )}
                </button>
                <span className="mex-pe-target-label">
                  {isPlaying
                    ? t(locale, "点击暂停播放", "Click to pause")
                    : t(locale, "点我播放预告片", "Click to play trailer")}
                </span>
              </div>

              {/* Bottom video bar */}
              <div className="mex-pe-bottom-row">
                <div className="mex-pe-title-group">
                  <strong>
                    {t(locale, "VibeHub 2026 产品发布预告", "VibeHub 2026 Launch Trailer")}
                  </strong>
                  <span>{t(locale, "下层真实视频控件", "Real interactive layer underneath")}</span>
                </div>
                <span className="mex-pe-duration">01:42</span>
              </div>
              <div className="mex-pe-timeline" aria-hidden="true">
                <span className={`mex-pe-timeline-fill${isPlaying ? " is-running" : ""}`} />
              </div>

              {/* Top decorative translucent overlay */}
              <div
                className={`mex-pe-overlay${mode === 1 ? " is-passthrough" : ""}${
                  overlayFlash ? " is-hit" : ""
                }`}
                onClick={mode === 0 ? handleOverlayClick : undefined}
                aria-hidden={mode === 1}
              >
                <span className={`mex-pe-overlay-chip${mode === 1 ? " is-pass" : " is-block"}`}>
                  {mode === 0
                    ? t(
                        locale,
                        "遮罩 · pointer-events: auto（拦截）",
                        "Overlay · pointer-events: auto (blocks)",
                      )
                    : t(
                        locale,
                        "遮罩 · pointer-events: none（穿透）",
                        "Overlay · pointer-events: none (pass)",
                      )}
                </span>
              </div>

              {/* Click-point ripple feedback */}
              {ripple && (
                <div
                  key={ripple.id}
                  className={`mex-pe-ripple is-${ripple.kind}`}
                  style={{ left: `${ripple.x}px`, top: `${ripple.y}px` }}
                  aria-hidden="true"
                >
                  <span className="mex-pe-ripple-ring" />
                  <span className="mex-pe-ripple-tag">
                    {ripple.kind === "blocked"
                      ? t(locale, "× 遮罩拦截", "× Blocked")
                      : t(locale, "✓ 穿透命中", "✓ Hit through")}
                  </span>
                </div>
              )}
            </div>

            <div className="mex-pe-counters">
              <span className={`mex-meta-pill${overlayHits > 0 && mode === 0 ? " is-warn" : ""}`}>
                {t(locale, `遮罩截走：${overlayHits} 次`, `Overlay intercepted: ${overlayHits}`)}
              </span>
              <span className={`mex-meta-pill${buttonHits > 0 ? " is-ok" : ""}`}>
                {t(locale, `播放按钮命中：${buttonHits} 次`, `Play button hits: ${buttonHits}`)}
              </span>
              <span className={`mex-meta-pill${isPlaying ? " is-ok" : ""}`}>
                {isPlaying
                  ? t(locale, "播放器状态：播放中", "Player: Playing")
                  : t(locale, "播放器状态：暂停", "Player: Paused")}
              </span>
            </div>
          </>
        ) : (
          <div className="mex-pe-trap-grid">
            <div className="mex-pe-trap-card">
              <div className="mex-pe-trap-head">
                <strong>
                  {t(locale, "错误：只加 pointer-events: none", "Wrong: pointer-events: none only")}
                </strong>
                <span className="mex-meta-pill is-warn">
                  {t(locale, "可键盘触发", "Keyboard leaks")}
                </span>
              </div>
              <button
                ref={fakeBtnRef}
                type="button"
                className="mex-pe-fake-btn"
                onClick={() => setFakeSubmits((n) => n + 1)}
              >
                {t(locale, "提交订单（假禁用）", "Submit order (fake disabled)")}
              </button>
              <button
                type="button"
                className="mex-action-btn"
                onClick={() => {
                  fakeBtnRef.current?.focus();
                  setFakeSubmits((n) => n + 1);
                }}
              >
                {t(locale, "模拟键盘 Tab + 回车", "Simulate Tab + Enter")}
              </button>
              <span className={`mex-meta-pill${fakeSubmits > 0 ? " is-warn" : ""}`}>
                {t(locale, `被键盘误触发：${fakeSubmits} 次`, `Keyboard triggers: ${fakeSubmits}`)}
              </span>
            </div>

            <div className="mex-pe-trap-card">
              <div className="mex-pe-trap-head">
                <strong>
                  {t(locale, "正确：使用原生 disabled 属性", "Right: native disabled attribute")}
                </strong>
                <span className="mex-meta-pill is-ok">
                  {t(locale, "完全禁用", "Truly disabled")}
                </span>
              </div>
              <button
                type="button"
                className="mex-pe-real-btn"
                disabled
                onClick={() => setRealSubmits((n) => n + 1)}
              >
                {t(locale, "提交订单（原生禁用）", "Submit order (native disabled)")}
              </button>
              <span className="mex-meta-pill is-ok">
                {t(
                  locale,
                  `鼠标与键盘均拦截（触发 ${realSubmits} 次）`,
                  `Blocks mouse & keyboard (${realSubmits})`,
                )}
              </span>
            </div>
          </div>
        )}
      </div>

      <p className="mex-caption">
        {mode === 0
          ? t(
              locale,
              "点击中间播放按钮试试：红圈落点说明半透明遮罩在 pointer-events: auto 下把点击截走了，视频始终无法播放。",
              "Try clicking the Play button: the red ripple shows default pointer-events: auto intercepts the click on the overlay before it reaches Play.",
            )
          : mode === 1
            ? t(
                locale,
                "切换为 pointer-events: none 后再点播放按钮：蓝圈穿透遮罩直接命中并切换真实播放状态。",
                "With pointer-events: none on the overlay, the blue ripple passes straight through and toggles real playback.",
              )
            : t(
                locale,
                "假禁用陷阱：只靠 pointer-events: none 挡得住鼠标，却挡不住键盘 Tab 聚焦后按回车提交；真正禁用必须用原生 disabled。",
                "Fake-disabled trap: pointer-events: none blocks mouse clicks, but keyboard Tab + Enter still triggers the button; always use native disabled.",
              )}
      </p>
    </VisualStage>
  );
}
