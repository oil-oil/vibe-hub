"use client";

import { useId, useRef, useState } from "react";
import type { ComponentType } from "react";
import type { InteractiveExample } from "../../src/content/model/types";
import {
  MATERIAL_EXPANSION_VISUAL_IDS,
  type MaterialExpansionVisualId,
} from "./concept-visual-ids";
import { SceneControls, VisualLocaleContext, VisualStage, type Locale } from "./shared-runtime";
import "./material-expansion-visuals.css";

function t(locale: Locale, zh: string, en: string): string {
  return locale === "en" ? en : zh;
}

/* ---- 1. Film Grain (纸纹与胶片噪点) ---- */

function FilmGrainVisual({ locale }: { locale: Locale }) {
  const [preset, setPreset] = useState(1); // 0: off, 1: warm paper, 2: fine film
  const [opacityPct, setOpacityPct] = useState(5);
  const [splitCompare, setSplitCompare] = useState(true);
  const filterId = useId().replace(/:/g, "");
  const sliderId = useId();

  const isOff = preset === 0;
  const isFilm = preset === 2;
  const effectivePct = isOff ? 0 : opacityPct;
  const statusTone =
    effectivePct === 0
      ? "is-neutral"
      : effectivePct <= 8
        ? "is-ok"
        : effectivePct <= 13
          ? "is-mid"
          : "is-warn";

  const statusLabel =
    effectivePct === 0
      ? t(locale, "0% · 纯平塑料感", "0% · Flat digital fill")
      : effectivePct <= 8
        ? t(locale, `${effectivePct}% · 克制推荐区间`, `${effectivePct}% · Sweet spot`)
        : effectivePct <= 13
          ? t(
              locale,
              `${effectivePct}% · 肌理偏强（仅海报）`,
              `${effectivePct}% · Strong (posters only)`,
            )
          : t(locale, `${effectivePct}% · 过度发脏警示`, `${effectivePct}% · Too noisy / muddy`);

  // Boost SVG filter visibility gently so 3%-22% reads accurately on standard sRGB displays
  const visualOpacity = isOff ? 0 : Math.min(0.88, (effectivePct / 100) * (isFilm ? 3.2 : 2.8));

  return (
    <VisualStage
      label={t(
        locale,
        "纸纹与胶片噪点实时对比演示",
        "Film grain and paper texture live comparison",
      )}
      className="matx-stage"
      onPrevious={() => setPreset((prev) => Math.max(0, prev - 1))}
      onNext={() => setPreset((prev) => Math.min(2, prev + 1))}
    >
      <div className="matx-toolbar">
        <SceneControls
          items={[
            t(locale, "关闭噪点", "Grain off"),
            t(locale, "暖纸微纹", "Warm paper"),
            t(locale, "胶片细颗粒", "Fine film"),
          ]}
          value={preset}
          onChange={(next) => {
            setPreset(next);
            if (next === 1 && opacityPct === 0) setOpacityPct(5);
            if (next === 2 && opacityPct === 0) setOpacityPct(6);
          }}
        />
        <div className="matx-toolbar-actions">
          <button
            type="button"
            className={`matx-toggle-btn${splitCompare ? " on" : ""}`}
            aria-pressed={splitCompare}
            onClick={() => setSplitCompare((v) => !v)}
          >
            {splitCompare
              ? t(locale, "左右对比：开", "Split compare: on")
              : t(locale, "左右对比：关", "Split compare: off")}
          </button>
          <button
            type="button"
            className={`matx-toggle-btn${!isOff && opacityPct >= 18 ? " is-danger" : ""}`}
            onClick={() => {
              if (isOff) setPreset(1);
              setOpacityPct((cur) => (cur >= 18 ? 5 : 18));
            }}
          >
            {opacityPct >= 18 && !isOff
              ? t(locale, "回到 5% 克制", "Reset to 5%")
              : t(locale, "试看 18% 显脏", "Preview 18% pitfall")}
          </button>
        </div>
      </div>

      <div className="matx-canvas">
        <div className="matx-slider-row">
          <label htmlFor={sliderId} className="matx-slider-label">
            {t(locale, `噪点透明度：${effectivePct}%`, `Grain opacity: ${effectivePct}%`)}
          </label>
          <input
            id={sliderId}
            type="range"
            min={0}
            max={24}
            step={1}
            value={effectivePct}
            onChange={(e) => {
              const val = Number(e.target.value);
              if (val > 0 && isOff) setPreset(1);
              if (val === 0) setPreset(0);
              setOpacityPct(val);
            }}
            className="matx-range"
          />
          <span className={`matx-pill ${statusTone}`}>{statusLabel}</span>
        </div>

        <div className={`matx-grain-showcase${isFilm ? " is-film" : " is-paper"}`}>
          <svg className="matx-svg-defs" aria-hidden="true">
            <filter id={`matx-noise-${filterId}`}>
              <feTurbulence
                type="fractalNoise"
                baseFrequency={isFilm ? "0.92" : "0.72"}
                numOctaves={isFilm ? 4 : 3}
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>
          </svg>

          <div
            className="matx-grain-overlay"
            aria-hidden="true"
            style={{
              opacity: visualOpacity,
              left: splitCompare ? "50%" : "0%",
            }}
          >
            <svg width="100%" height="100%">
              <rect width="100%" height="100%" filter={`url(#matx-noise-${filterId})`} />
            </svg>
          </div>

          {splitCompare && <div className="matx-split-divider" aria-hidden="true" />}

          <div className="matx-grain-top">
            <span className="matx-grain-badge">
              {splitCompare
                ? t(locale, "左侧：0% 纯色平涂", "Left: 0% Flat fill")
                : isOff
                  ? t(locale, "0% 纯色平涂", "0% Flat fill")
                  : t(
                      locale,
                      `全幅：${effectivePct}% feTurbulence`,
                      `Full: ${effectivePct}% feTurbulence`,
                    )}
            </span>
            {splitCompare && (
              <span className="matx-grain-badge is-right">
                {t(
                  locale,
                  `右侧：${effectivePct}% ${isFilm ? "胶片颗粒" : "暖纸微纹"}`,
                  `Right: ${effectivePct}% ${isFilm ? "Film grain" : "Paper grain"}`,
                )}
              </span>
            )}
          </div>

          <div className="matx-grain-copy">
            <span className="matx-grain-eyebrow">
              {isFilm
                ? t(locale, "ISSUE 04 · 暗棚胶片冲印", "ISSUE 04 · ANALOG DARKROOM")
                : t(locale, "EDITION 04 · 特种棉纸印刷", "EDITION 04 · COTTON STOCK")}
            </span>
            <strong>
              {t(
                locale,
                "让数字表面拥有真实的呼吸感",
                "Give digital surfaces quiet tactile warmth",
              )}
            </strong>
            <p>
              {t(
                locale,
                "3%–6% 的静态微噪点既能消除纯色块塑料感与渐变色带，又不会拖累正文清晰度。",
                "3%–6% static micro grain removes plastic flatness and gradient banding without hurting copy legibility.",
              )}
            </p>
          </div>
        </div>
      </div>

      <p className="matx-caption" role="status" aria-atomic="true">
        {effectivePct >= 14
          ? t(
              locale,
              "警示：超过 14% 后颗粒明显发灰发脏，小字边缘开始变毛糙；实际界面应控制在 3%–6%。",
              "Warning: above 14% the texture turns gritty and muddy around small text; keep production UI within 3%–6%.",
            )
          : isOff
            ? t(
                locale,
                "纯平底色最适合表格与高频表单，但在大面积品牌首屏或暖色卡片上容易略显单薄。",
                "Flat fills fit dense tables and forms, while large brand heroes can feel slightly sterile without subtle texture.",
              )
            : t(
                locale,
                "用内联 SVG feTurbulence 叠在 pointer-events: none 覆盖层上，零图片请求、几乎零渲染开销。",
                "Inline SVG feTurbulence on a pointer-events: none layer needs zero image fetches and barely touches compositing cost.",
              )}
      </p>
    </VisualStage>
  );
}

/* ---- 2. Specular Border (镜面高光描边) ---- */

function SpecularBorderVisual({ locale }: { locale: Locale }) {
  const [angle, setAngle] = useState(0); // 0: top, 1: top-left 45deg, 2: plain 1px
  const [loupeOn, setLoupeOn] = useState(true);

  const modeKey = angle === 0 ? "is-top" : angle === 1 ? "is-angled" : "is-plain";
  const cssReadout =
    angle === 0
      ? "linear-gradient(180deg, rgba(255,255,255,.32), rgba(255,255,255,.08) 42%, rgba(255,255,255,.02))"
      : angle === 1
        ? "linear-gradient(135deg, rgba(255,255,255,.38), rgba(255,255,255,.08) 38%, rgba(255,255,255,.02))"
        : "border: 1px solid rgba(255,255,255,0.16) /* uniform flat */";

  return (
    <VisualStage
      label={t(locale, "1px 镜面高光描边受光演示", "1px specular border light-angle lab")}
      className="matx-stage"
      onPrevious={() => setAngle((prev) => Math.max(0, prev - 1))}
      onNext={() => setAngle((prev) => Math.min(2, prev + 1))}
    >
      <div className="matx-toolbar">
        <SceneControls
          items={[
            t(locale, "顶部自然光", "Top light"),
            t(locale, "左上 45° 受光", "Top-left 45°"),
            t(locale, "普通 1px 对照", "Plain 1px"),
          ]}
          value={angle}
          onChange={setAngle}
        />
        <div className="matx-toolbar-actions">
          <button
            type="button"
            className={`matx-toggle-btn${loupeOn ? " on" : ""}`}
            aria-pressed={loupeOn}
            onClick={() => setLoupeOn((v) => !v)}
          >
            {loupeOn
              ? t(locale, "4× 边缘放大镜：开", "4× Edge loupe: on")
              : t(locale, "4× 边缘放大镜：关", "4× Edge loupe: off")}
          </button>
        </div>
      </div>

      <div className={`matx-spec-stage ${modeKey}`}>
        <div className="matx-spec-source" aria-hidden="true">
          <span>
            {angle === 0
              ? t(locale, "↓ 顶部光源 180°", "↓ Overhead 180°")
              : angle === 1
                ? t(locale, "↘ 左上光源 135°", "↘ Top-left 135°")
                : t(locale, "× 无方向均匀描边", "× Uniform unlit border")}
          </span>
        </div>

        <div className="matx-spec-grid">
          <div className={`matx-spec-card ${modeKey}`}>
            <span className="matx-spec-rim" aria-hidden="true" />
            <div className="matx-spec-head">
              <span className="matx-spec-icon" aria-hidden="true">
                ◈
              </span>
              <div>
                <strong>{t(locale, "音频母带引擎", "Audio Mastering Engine")}</strong>
                <span>{t(locale, "实时低延迟 · 48kHz", "Low-latency · 48kHz")}</span>
              </div>
              <em className="matx-spec-chip">v2.4</em>
            </div>
            <div className="matx-spec-metrics">
              <div>
                <span>{t(locale, "动态余量", "Headroom")}</span>
                <b>-1.2 dB</b>
              </div>
              <div>
                <span>{t(locale, "延迟", "Latency")}</span>
                <b>2.4 ms</b>
              </div>
              <div>
                <span>{t(locale, "边线", "Rim")}</span>
                <b>{angle === 2 ? "1px Flat" : "1px Specular"}</b>
              </div>
            </div>
          </div>

          {loupeOn && (
            <div className={`matx-spec-loupe ${modeKey}`}>
              <div className="matx-loupe-head">
                <span>{t(locale, "4× 顶角放大视图", "4× Corner Loupe")}</span>
                <code>1px rim</code>
              </div>
              <div className="matx-loupe-preview" aria-hidden="true">
                <div className="matx-loupe-corner">
                  <span className="matx-loupe-label-top">
                    {angle === 2 ? "16%" : angle === 1 ? "38%" : "32%"}
                  </span>
                  <span className="matx-loupe-label-side">{angle === 2 ? "16%" : "8%"}</span>
                </div>
              </div>
              <p className="matx-loupe-note">
                {angle === 2
                  ? t(
                      locale,
                      "四边同亮，转角处没有明暗过渡",
                      "Uniform opacity all around—no directional falloff",
                    )
                  : t(
                      locale,
                      "受光沿高亮，侧边顺圆角自然渐隐至暗部",
                      "Lit edge catches light and fades smoothly down the curve",
                    )}
              </p>
            </div>
          )}
        </div>

        <div className="matx-code-strip">
          <code>{cssReadout}</code>
        </div>
      </div>

      <p className="matx-caption" role="status" aria-atomic="true">
        {angle === 2
          ? t(
              locale,
              "普通均匀 1px 灰线在深色模式里像铁丝网一样生硬，缺少真实物体的受光体积感。",
              "A uniform 1px gray border feels like a rigid wireframe in dark mode with no sense of physical light.",
            )
          : t(
              locale,
              "保持 1px 纤细与单一光源方向：顶边亮（24%–38% 白）、侧边渐隐、底边沉暗，就能做出金属倒角般的克制层次。",
              "Keep a razor-thin 1px stroke with one light source: bright lit edge fading into shadow creates crisp machined depth.",
            )}
      </p>
    </VisualStage>
  );
}

/* ---- 3. Tonal Layering (明度分区层次) ---- */

const TONAL_LEVELS = [
  {
    id: "s0",
    zh: "S0 画布底座",
    en: "S0 Canvas",
    lightHex: "#EEF2F6",
    lightL: "L 95%",
    lightDelta: "Base",
    darkHex: "#0B0E14",
    darkL: "L 6%",
    darkDelta: "Base",
  },
  {
    id: "s1",
    zh: "S1 侧栏区块",
    en: "S1 Sidebar",
    lightHex: "#F6F8FB",
    lightL: "L 97%",
    lightDelta: "+2% L",
    darkHex: "#121722",
    darkL: "L 10%",
    darkDelta: "+4% L",
  },
  {
    id: "s2",
    zh: "S2 主内容卡",
    en: "S2 Main Card",
    lightHex: "#FFFFFF",
    lightL: "L 100%",
    lightDelta: "+3% L",
    darkHex: "#1B2333",
    darkL: "L 15%",
    darkDelta: "+5% L",
  },
  {
    id: "s3",
    zh: "S3 浮层弹窗",
    en: "S3 Popover",
    lightHex: "#FFFFFF",
    lightL: "L 100%",
    lightDelta: "Soft lift",
    darkHex: "#253046",
    darkL: "L 21%",
    darkDelta: "+6% L",
  },
] as const;

function TonalLayeringVisual({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState(0); // 0: tonal 4-step, 1: noisy borders + shadows
  const [scheme, setScheme] = useState<"dark" | "light">("dark");
  const [activeLayer, setActiveLayer] = useState<string>("s2");

  const isNoisy = mode === 1;

  return (
    <VisualStage
      label={t(
        locale,
        "4 阶明度分区与硬边框堆叠对比演示",
        "4-step tonal layering vs. heavy borders",
      )}
      className="matx-stage"
      onPrevious={() => setMode(0)}
      onNext={() => setMode(1)}
    >
      <div className="matx-toolbar">
        <SceneControls
          items={[
            t(locale, "4 阶明度分区（推荐）", "4-step tonal layers"),
            t(locale, "硬边框 + 重阴影（嘈杂）", "Heavy borders & shadows"),
          ]}
          value={mode}
          onChange={setMode}
        />
        <div className="matx-toolbar-actions">
          <button
            type="button"
            className={`matx-toggle-btn${scheme === "dark" ? " on" : ""}`}
            aria-pressed={scheme === "dark"}
            onClick={() => setScheme((s) => (s === "dark" ? "light" : "dark"))}
          >
            {scheme === "dark"
              ? t(locale, "当前：深色台阶（切浅色）", "Theme: Dark scale (switch)")
              : t(locale, "当前：浅色台阶（切深色）", "Theme: Light scale (switch)")}
          </button>
        </div>
      </div>

      <div className={`matx-tonal-wrap is-${scheme}${isNoisy ? " is-noisy" : ""}`}>
        <div
          className="matx-tonal-swatches"
          role="group"
          aria-label={t(locale, "选择高亮表面层级", "Highlight surface level")}
        >
          {TONAL_LEVELS.map((lvl) => {
            const hex = scheme === "dark" ? lvl.darkHex : lvl.lightHex;
            const lightness = scheme === "dark" ? lvl.darkL : lvl.lightL;
            const delta = scheme === "dark" ? lvl.darkDelta : lvl.lightDelta;
            const isSelected = activeLayer === lvl.id;
            return (
              <button
                key={lvl.id}
                type="button"
                className={`matx-swatch-btn${isSelected ? " is-active" : ""}`}
                aria-pressed={isSelected}
                onClick={() => setActiveLayer(lvl.id)}
              >
                <span className="matx-swatch-chip" style={{ background: hex }} />
                <span className="matx-swatch-info">
                  <b>{t(locale, lvl.zh, lvl.en)}</b>
                  <em>{isNoisy ? t(locale, "同底色", "Same fill") : `${lightness} · ${delta}`}</em>
                </span>
              </button>
            );
          })}
        </div>

        <div
          className={`matx-ws-canvas${activeLayer === "s0" ? " is-hl" : ""}`}
          onClick={() => setActiveLayer("s0")}
        >
          <span className="matx-layer-tag">S0</span>
          <div className="matx-ws-layout">
            <aside
              className={`matx-ws-sidebar${activeLayer === "s1" ? " is-hl" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                setActiveLayer("s1");
              }}
            >
              <div className="matx-ws-brand">
                <b>Workspace</b>
                <span className="matx-layer-tag">S1</span>
              </div>
              <div className="matx-ws-nav">
                <span className="is-on">{t(locale, "概览", "Overview")}</span>
                <span>{t(locale, "发布记录", "Releases")}</span>
                <span>{t(locale, "团队成员", "Members")}</span>
              </div>
            </aside>

            <div className="matx-ws-main">
              <div
                className={`matx-ws-card${activeLayer === "s2" ? " is-hl" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveLayer("s2");
                }}
              >
                <div className="matx-ws-card-head">
                  <strong>{t(locale, "版本构建管线", "Release Pipeline")}</strong>
                  <span className="matx-layer-tag">S2</span>
                </div>
                <p>
                  {t(
                    locale,
                    "通过相邻 4%–6% 明度台阶区分容器，无需给每个盒子画粗线。",
                    "4%–6% lightness steps separate panels cleanly without boxing every element.",
                  )}
                </p>
                <div className="matx-ws-bars" aria-hidden="true">
                  <span style={{ width: "78%" }} />
                  <span style={{ width: "54%" }} />
                </div>
              </div>

              <div
                className={`matx-ws-popover${activeLayer === "s3" ? " is-hl" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveLayer("s3");
                }}
              >
                <div className="matx-ws-card-head">
                  <b>{t(locale, "快捷操作浮层", "Quick Actions")}</b>
                  <span className="matx-layer-tag">S3</span>
                </div>
                <div className="matx-ws-pop-items">
                  <span>{t(locale, "部署到预发环境", "Deploy to staging")}</span>
                  <span>{t(locale, "复制构建摘要", "Copy build summary")}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="matx-caption" role="status" aria-atomic="true">
        {isNoisy
          ? t(
              locale,
              "反例：四层共用同一底色，全靠粗灰边框与竞争阴影硬隔开，页面立刻变得嘈杂割裂。",
              "Pitfall: sharing one flat background with heavy borders and competing drop shadows fills the screen with chrome noise.",
            )
          : scheme === "dark"
            ? t(
                locale,
                "深色明度台阶（L 6% → 10% → 15% → 21%）：越靠近用户的浮层越亮，几乎不需要硬边框就能一眼分清前后。",
                "Dark tonal scale (L 6% → 10% → 15% → 21%): closer planes step lighter so depth reads instantly without harsh borders.",
              )
            : t(
                locale,
                "浅色明度台阶（L 95% → 97% → 100%）：用柔和冷灰画布托起纯白卡片，顶层浮层配轻阴影完成收口。",
                "Light tonal scale (L 95% → 97% → 100%): a softly tinted canvas lifts crisp white cards, with light elevation on top overlays.",
              )}
      </p>
    </VisualStage>
  );
}

/* ---- 4. Spotlight Stage (暗棚聚光灯) ---- */

function SpotlightStageVisual({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState(1); // 0: flat black, 1: overhead beam, 2: pointer spotlight
  const [coords, setCoords] = useState({ x: 52, y: 34 });
  const stageRef = useRef<HTMLDivElement>(null);

  const updatePointer = (xPct: number, yPct: number) => {
    const clampedX = Math.max(8, Math.min(92, Math.round(xPct)));
    const clampedY = Math.max(8, Math.min(92, Math.round(yPct)));
    if (stageRef.current) {
      stageRef.current.style.setProperty("--mx", `${clampedX}%`);
      stageRef.current.style.setProperty("--my", `${clampedY}%`);
    }
    setCoords({ x: clampedX, y: clampedY });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (mode !== 2 || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    updatePointer(xPct, yPct);
  };

  const modeClass = mode === 0 ? "is-flat" : mode === 1 ? "is-overhead" : "is-pointer";

  return (
    <VisualStage
      label={t(locale, "暗棚聚光灯与鼠标跟随光斑演示", "Dark spotlight stage and cursor glow lab")}
      className="matx-stage"
      onPrevious={() => setMode((prev) => Math.max(0, prev - 1))}
      onNext={() => setMode((prev) => Math.min(2, prev + 1))}
    >
      <div className="matx-toolbar">
        <SceneControls
          items={[
            t(locale, "无光黑底", "Unlit black"),
            t(locale, "顶部柔光棚", "Overhead beam"),
            t(locale, "鼠标跟随聚光", "Pointer spotlight"),
          ]}
          value={mode}
          onChange={setMode}
        />
        {mode === 2 && (
          <div className="matx-toolbar-actions">
            <button type="button" className="matx-toggle-btn" onClick={() => updatePointer(26, 38)}>
              {t(locale, "聚光左卡", "Focus left")}
            </button>
            <button type="button" className="matx-toggle-btn" onClick={() => updatePointer(74, 42)}>
              {t(locale, "聚光右卡", "Focus right")}
            </button>
          </div>
        )}
      </div>

      <div
        ref={stageRef}
        className={`matx-spot-canvas ${modeClass}`}
        style={{ ["--mx" as string]: `${coords.x}%`, ["--my" as string]: `${coords.y}%` }}
        onPointerMove={handlePointerMove}
      >
        <div className="matx-spot-overhead" aria-hidden="true" />
        <div className="matx-spot-cursor" aria-hidden="true" />

        <div className="matx-spot-hud">
          <span className="matx-spot-tag">
            {mode === 0
              ? t(locale, "LIGHT: OFF · 0%", "LIGHT: OFF · 0%")
              : mode === 1
                ? t(locale, "OVERHEAD BEAM · 15%", "OVERHEAD BEAM · 15%")
                : `--mx: ${coords.x}% · --my: ${coords.y}% · 14%`}
          </span>
          {mode === 2 && (
            <span className="matx-spot-hint">
              {t(locale, "移动鼠标或点上方按钮移动光斑", "Move pointer or tap focus buttons")}
            </span>
          )}
        </div>

        <div className="matx-spot-cards">
          <article className="matx-spot-card">
            <span className="matx-spot-badge">01 · CORE</span>
            <strong>{t(locale, "精准色彩管线", "Precision Color Pipeline")}</strong>
            <p>
              {t(
                locale,
                "大半径低不透明度顶光自然聚拢视线，白字对比度始终稳定。",
                "Wide, low-opacity lighting draws focus while keeping white copy crisp.",
              )}
            </p>
          </article>

          <article className="matx-spot-card">
            <span className="matx-spot-badge">02 · MOTION</span>
            <strong>{t(locale, "零重排指针光斑", "Zero-Reflow Cursor Sheen")}</strong>
            <p>
              {t(
                locale,
                "通过 CSS 变量驱动径向渐变坐标，移动端自动退回静态顶光。",
                "CSS variables drive radial coordinates smoothly and fall back to static light on touch.",
              )}
            </p>
          </article>
        </div>
      </div>

      <p className="matx-caption" role="status" aria-atomic="true">
        {mode === 0
          ? t(
              locale,
              "完全无光的扁平黑底缺乏焦点引导，卡片像贴在黑板上的普通色块。",
              "Flat unlit dark canvases lack focal pull and make hero cards feel inert.",
            )
          : mode === 1
            ? t(
                locale,
                "顶部柔光棚（15% 冷白微蓝径向光）不依赖鼠标也能成立，是触屏与减少动效模式的最佳默认形态。",
                "A diffused overhead beam (15% cool radial glow) works without a pointer and serves as the ideal touch and reduced-motion default.",
              )
            : t(
                locale,
                "鼠标跟随聚光将中心透明度克制在 14%、半径放宽至 320px，既有影棚交互感又不冲淡文字对比度。",
                "Capping cursor spotlight opacity at 14% with a generous 320px radius adds tactile stage feel without washing out copy.",
              )}
      </p>
    </VisualStage>
  );
}

/* ---- Registry & Dispatcher ---- */

type MaterialVisualComponent = ComponentType<{ locale: Locale }>;

const MATERIAL_EXPANSION_VISUALS: Readonly<
  Record<MaterialExpansionVisualId, MaterialVisualComponent>
> = {
  "film-grain": FilmGrainVisual,
  "specular-border": SpecularBorderVisual,
  "tonal-layering": TonalLayeringVisual,
  "spotlight-stage": SpotlightStageVisual,
};

function inferMaterialVisualId(example: InteractiveExample): MaterialExpansionVisualId | null {
  const firstStepId = example.steps[0]?.id ?? "";
  const separatorIndex = firstStepId.indexOf("__");
  if (separatorIndex <= 0) return null;
  const candidate = firstStepId.slice(0, separatorIndex) as MaterialExpansionVisualId;
  return (MATERIAL_EXPANSION_VISUAL_IDS as readonly string[]).includes(candidate)
    ? candidate
    : null;
}

export function renderMaterialExpansionVisual(example: InteractiveExample, locale: Locale) {
  const id = inferMaterialVisualId(example);
  if (!id) return null;
  const Visual = MATERIAL_EXPANSION_VISUALS[id];
  const normalized: Locale = locale === "en" ? "en" : "zh";
  return (
    <VisualLocaleContext.Provider value={normalized}>
      <Visual locale={normalized} />
    </VisualLocaleContext.Provider>
  );
}
