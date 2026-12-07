"use client";

import { useState } from "react";
import { SceneControls, VisualStage } from "./shared-runtime";
import type { Locale } from "./shared-runtime";

function t(locale: Locale, zh: string, en: string): string {
  return locale === "en" ? en : zh;
}

/* ---- 4. Swiss Index (瑞士编目索引) ---- */

type SwissEntry = {
  id: string;
  no: string;
  zhTitle: string;
  enTitle: string;
  cat: "systems" | "type" | "motion";
  zhCat: string;
  enCat: string;
  year: string;
  zhDetail: string;
  enDetail: string;
};

const SWISS_ENTRIES: readonly SwissEntry[] = [
  {
    id: "grid-sys",
    no: "01",
    zhTitle: "12 栏网格视觉系统",
    enTitle: "12-Column Grid System",
    cat: "systems",
    zhCat: "系统",
    enCat: "Systems",
    year: "2026",
    zhDetail: "定义桌面与移动两套统一列轨、基线间距与 1px 细线规范，减少跨页视觉漂移。",
    enDetail: "Unified desktop and mobile column tracks, baseline spacing, and 1px hairline rules.",
  },
  {
    id: "type-archive",
    no: "02",
    zhTitle: "无衬线字形实验档案",
    enTitle: "Neo-Grotesk Type Archive",
    cat: "type",
    zhCat: "排版",
    enCat: "Typography",
    year: "2026",
    zhDetail: "对比等宽数字 tabular-nums 与紧凑字距在高密度目录表格里的扫读速度。",
    enDetail: "Benchmarks tabular-nums and tight display tracking inside dense editorial tables.",
  },
  {
    id: "motion-guide",
    no: "03",
    zhTitle: "交互动效节奏手册",
    enTitle: "Interaction Motion Guide",
    cat: "motion",
    zhCat: "动效",
    enCat: "Motion",
    year: "2025",
    zhDetail: "整理悬停、展开与页面切换的克制缓动曲线，并统一 prefers-reduced-motion 降级。",
    enDetail:
      "Curated easing curves for hover, expand, and transitions with reduced-motion fallbacks.",
  },
  {
    id: "brand-index",
    no: "04",
    zhTitle: "设计工作室案例目录",
    enTitle: "Studio Case Directory",
    cat: "systems",
    zhCat: "系统",
    enCat: "Systems",
    year: "2025",
    zhDetail: "用纯表格化编目替代冗余缩略图墙，单屏即可快速扫完 12 个历史项目。",
    enDetail:
      "Replaces bloated thumbnail walls with a crisp tabular directory scanning 12 projects per view.",
  },
  {
    id: "display-scale",
    no: "05",
    zhTitle: "流式展示字号比例尺",
    enTitle: "Fluid Display Type Scale",
    cat: "type",
    zhCat: "排版",
    enCat: "Typography",
    year: "2024",
    zhDetail: "基于 clamp() 建立从 390px 到 1440px 平滑过渡的标题比例与安全行高。",
    enDetail: "Smooth clamp()-based headline scale spanning 390px mobile to 1440px desktop.",
  },
];

const SWISS_FILTERS = [
  { id: "all", zh: "全部 (5)", en: "All (5)" },
  { id: "systems", zh: "系统", en: "Systems" },
  { id: "type", zh: "排版", en: "Typography" },
  { id: "motion", zh: "动效", en: "Motion" },
] as const;

export function SwissIndexVisual({ locale }: { locale: Locale }) {
  const [filterIdx, setFilterIdx] = useState(0);
  const [openId, setOpenId] = useState<string | null>("type-archive");
  const filterId = SWISS_FILTERS[filterIdx]?.id ?? "all";

  const rows =
    filterId === "all" ? SWISS_ENTRIES : SWISS_ENTRIES.filter((entry) => entry.cat === filterId);

  return (
    <VisualStage
      label={t(locale, "瑞士编目索引交互演示", "Swiss index interactive demo")}
      className="lex-stage"
      onPrevious={() => setFilterIdx((i) => Math.max(0, i - 1))}
      onNext={() => setFilterIdx((i) => Math.min(SWISS_FILTERS.length - 1, i + 1))}
    >
      <div className="lex-toolbar">
        <SceneControls
          items={SWISS_FILTERS.map((f) => t(locale, f.zh, f.en))}
          value={filterIdx}
          onChange={setFilterIdx}
        />
        <span className="lex-pill">tabular-nums · 1px rules</span>
      </div>

      <div className="lex-canvas">
        <div className="lex-sw-table">
          <div className="lex-sw-thead" aria-hidden="true">
            <span>NO.</span>
            <span>{t(locale, "条目名称", "TITLE")}</span>
            <span>{t(locale, "分类", "CATEGORY")}</span>
            <span className="is-right">{t(locale, "年份", "YEAR")}</span>
          </div>

          <div className="lex-sw-tbody">
            {rows.map((row) => {
              const isOpen = openId === row.id;
              return (
                <div key={row.id} className={`lex-sw-tr${isOpen ? " is-open" : ""}`}>
                  <button
                    type="button"
                    className="lex-sw-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : row.id)}
                  >
                    <code className="lex-sw-no">{row.no}</code>
                    <strong className="lex-sw-title">{t(locale, row.zhTitle, row.enTitle)}</strong>
                    <span className="lex-sw-cat">{t(locale, row.zhCat, row.enCat)}</span>
                    <em className="lex-sw-year">{row.year}</em>
                  </button>
                  {isOpen && (
                    <div className="lex-sw-detail">
                      <p>{t(locale, row.zhDetail, row.enDetail)}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <p className="lex-caption" role="status" aria-live="polite">
          {t(
            locale,
            "点击任意编目行可在原位展开简介；切换上方分类筛选时，所有列轨位置始终笔直对齐不跳动。",
            "Click any row to expand its summary in place; column rails stay locked vertically across every filter.",
          )}
        </p>
      </div>
    </VisualStage>
  );
}

/* ---- 5. Glass Dock (磨砂悬浮坞) ---- */

const DOCK_ITEMS = [
  {
    id: "home",
    zh: "首页",
    en: "Home",
    glyph: "⌂",
    grad: "linear-gradient(145deg, #60a5fa, #2563eb)",
  },
  {
    id: "layers",
    zh: "图层",
    en: "Layers",
    glyph: "❖",
    grad: "linear-gradient(145deg, #34d399, #059669)",
  },
  {
    id: "studio",
    zh: "画布",
    en: "Canvas",
    glyph: "✦",
    grad: "linear-gradient(145deg, #fb923c, #ea580c)",
  },
  {
    id: "palette",
    zh: "色板",
    en: "Palette",
    glyph: "◐",
    grad: "linear-gradient(145deg, #c084fc, #7c3aed)",
  },
  {
    id: "export",
    zh: "导出",
    en: "Export",
    glyph: "↗",
    grad: "linear-gradient(145deg, #f472b6, #db2777)",
  },
] as const;

export function GlassDockVisual({ locale }: { locale: Locale }) {
  const [backdrop, setBackdrop] = useState(0); // 0: light mesh, 1: dark mesh, 2: low-contrast pitfall
  const [activeIdx, setActiveIdx] = useState(2);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const activeItem = DOCK_ITEMS[activeIdx] ?? DOCK_ITEMS[0];

  const scaleFor = (idx: number) => {
    if (hoverIdx === null) return 1;
    const dist = Math.abs(hoverIdx - idx);
    if (dist === 0) return 1.34;
    if (dist === 1) return 1.15;
    return 1;
  };

  const liftFor = (idx: number) => {
    if (hoverIdx === null) return 0;
    const dist = Math.abs(hoverIdx - idx);
    if (dist === 0) return -8;
    if (dist === 1) return -3;
    return 0;
  };

  return (
    <VisualStage
      label={t(locale, "磨砂悬浮坞实时交互演示", "Glass dock live magnification demo")}
      className="lex-stage"
      onPrevious={() => setBackdrop((b) => Math.max(0, b - 1))}
      onNext={() => setBackdrop((b) => Math.min(2, b + 1))}
    >
      <div className="lex-toolbar">
        <SceneControls
          items={[
            t(locale, "浅色壁纸", "Light backdrop"),
            t(locale, "深色壁纸", "Dark backdrop"),
            t(locale, "无底色兜底（反例）", "No tint (pitfall)"),
          ]}
          value={backdrop}
          onChange={setBackdrop}
        />
        <span className={`lex-pill${backdrop === 2 ? " is-err" : " is-ok"}`}>
          {backdrop === 2 ? t(locale, "对比度不足", "Low contrast") : "backdrop-filter: blur(16px)"}
        </span>
      </div>

      <div className="lex-canvas">
        <div className={`lex-dk-stage is-theme-${backdrop}`}>
          <div className="lex-dk-wallpaper-text" aria-hidden="true">
            <span>
              {t(
                locale,
                "画布内容层 · 滑动鼠标体验 Dock 波浪放大",
                "Canvas layer · Hover icons for wave magnification",
              )}
            </span>
            <strong>
              {t(locale, `当前激活：${activeItem.zh}`, `Active shortcut: ${activeItem.en}`)}
            </strong>
          </div>

          <div
            className={`lex-dk-bar is-theme-${backdrop}`}
            role="toolbar"
            aria-label={t(locale, "磨砂悬浮坞示例", "Glass dock demo")}
            onMouseLeave={() => setHoverIdx(null)}
          >
            {DOCK_ITEMS.map((item, idx) => {
              const scale = scaleFor(idx);
              const lift = liftFor(idx);
              const isActive = activeIdx === idx;
              const isHovered = hoverIdx === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`lex-dk-btn${isActive ? " is-active" : ""}`}
                  aria-label={t(locale, item.zh, item.en)}
                  aria-pressed={isActive}
                  onMouseEnter={() => setHoverIdx(idx)}
                  onFocus={() => setHoverIdx(idx)}
                  onBlur={() => setHoverIdx(null)}
                  onClick={() => setActiveIdx(idx)}
                >
                  {isHovered && <span className="lex-dk-tip">{t(locale, item.zh, item.en)}</span>}
                  <span
                    className="lex-dk-tile"
                    style={{
                      background: item.grad,
                      transform: `translateY(${lift}px) scale(${scale})`,
                    }}
                  >
                    {item.glyph}
                  </span>
                  <i className="lex-dk-dot" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>

        <p className="lex-caption" role="status" aria-live="polite">
          {backdrop === 2
            ? t(
                locale,
                "反例：完全去掉半透明底色与高光描边后，悬浮坞失去轮廓边界，图标与下方花哨文字直接打架。",
                "Pitfall: removing the tinted translucent fill and 1px rim leaves icons fighting directly against the noisy background.",
              )
            : t(
                locale,
                "鼠标滑过图标触发平滑放大波浪并显示标签，点击切换底部激活圆点；真实 backdrop-filter 让壁纸色彩柔和透出。",
                "Hover icons for smooth wave magnification and tooltips, click to move the active indicator dot, and inspect real backdrop-filter translucency.",
              )}
        </p>
      </div>
    </VisualStage>
  );
}

/* ---- 6. Scrollytelling (滚动叙事) ---- */

const STORY_ACTS = [
  {
    id: "act1",
    no: "01",
    zhTitle: "第一幕 · 初始基线",
    enTitle: "Act 1 · Baseline",
    zhBody: "改版前首屏信息堆砌，读者在前 5 秒内找不到核心行动入口，次日留存停在 32%。",
    enBody:
      "Before the redesign, dense copy buried the primary CTA and retention stayed flat at 32%.",
    metric: "32%",
    zhMetricLabel: "改版前次日留存",
    enMetricLabel: "Initial retention",
    cx: 36,
    cy: 84,
    bars: [32, 28, 34],
  },
  {
    id: "act2",
    no: "02",
    zhTitle: "第二幕 · 结构拐点",
    enTitle: "Act 2 · Inflection",
    zhBody: "改用不对称主视觉与固定指引舞台后，用户阅读完成率翻倍，留存跃升至 64%。",
    enBody:
      "Introducing a pinned visual stage doubled story completion and pushed retention to 64%.",
    metric: "64%",
    zhMetricLabel: "重构后拐点跃升",
    enMetricLabel: "Post-redesign lift",
    cx: 120,
    cy: 48,
    bars: [32, 64, 58],
  },
  {
    id: "act3",
    no: "03",
    zhTitle: "第三幕 · 规模收束",
    enTitle: "Act 3 · Peak Scale",
    zhBody: "补齐移动端重排与跳章导航后，全渠道完成率稳定在 91%，形成完整叙事闭环。",
    enBody: "Adding mobile stacking and direct chapter jumps lifted completion to a steady 91%.",
    metric: "91%",
    zhMetricLabel: "全端稳定留存",
    enMetricLabel: "Cross-device peak",
    cx: 204,
    cy: 18,
    bars: [32, 64, 91],
  },
] as const;

export function ScrollytellingVisual({ locale }: { locale: Locale }) {
  const [actIdx, setActIdx] = useState(0);
  const act = STORY_ACTS[actIdx] ?? STORY_ACTS[0];

  return (
    <VisualStage
      label={t(locale, "滚动叙事固定舞台联动演示", "Scrollytelling pinned stage demo")}
      className="lex-stage"
      onPrevious={() => setActIdx((i) => Math.max(0, i - 1))}
      onNext={() => setActIdx((i) => Math.min(STORY_ACTS.length - 1, i + 1))}
    >
      <div className="lex-toolbar">
        <SceneControls
          items={STORY_ACTS.map(
            (a) => `${a.no} ${t(locale, a.zhTitle.slice(5), a.enTitle.slice(8))}`,
          )}
          value={actIdx}
          onChange={setActIdx}
        />
        <span className="lex-pill is-ok">
          {t(locale, `固定舞台 · 第 ${act.no} 幕`, `Pinned stage · Act ${act.no}`)}
        </span>
      </div>

      <div className="lex-canvas">
        <div className="lex-sc-demo">
          <div className="lex-sc-pinned">
            <div className="lex-sc-pinned-head">
              <span className="lex-sc-pinned-tag">
                {t(locale, `PHASE ${act.no}`, `PHASE ${act.no}`)}
              </span>
              <strong className="lex-sc-big-num">{act.metric}</strong>
            </div>
            <p className="lex-sc-pinned-sub">{t(locale, act.zhMetricLabel, act.enMetricLabel)}</p>

            <svg
              className="lex-sc-svg"
              viewBox="0 0 240 108"
              role="img"
              aria-label={t(locale, "叙事数据趋势图", "Narrative metric trend chart")}
            >
              <line x1="16" y1="92" x2="224" y2="92" className="lex-sc-axis" />
              <line x1="16" y1="54" x2="224" y2="54" className="lex-sc-gridline" />
              <line x1="16" y1="18" x2="224" y2="18" className="lex-sc-gridline" />
              {act.bars.map((val, idx) => {
                const h = Math.round((val / 100) * 68);
                const x = 22 + idx * 84;
                const isFocus = idx === actIdx;
                return (
                  <rect
                    key={idx}
                    x={x}
                    y={92 - h}
                    width="28"
                    height={h}
                    rx="5"
                    className={`lex-sc-bar${isFocus ? " is-focus" : ""}`}
                  />
                );
              })}
              <path
                d="M 36 84 C 76 80, 86 54, 120 48 C 156 42, 174 26, 204 18"
                fill="none"
                className="lex-sc-curve"
              />
              <circle cx={act.cx} cy={act.cy} r="11" className="lex-sc-halo" />
              <circle cx={act.cx} cy={act.cy} r="5.5" className="lex-sc-point" />
            </svg>
          </div>

          <div className="lex-sc-beats">
            {STORY_ACTS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`lex-sc-beat${actIdx === idx ? " is-active" : ""}`}
                onClick={() => setActIdx(idx)}
              >
                <div className="lex-sc-beat-top">
                  <code>{item.no}</code>
                  <strong>{t(locale, item.zhTitle, item.enTitle)}</strong>
                </div>
                <p>{t(locale, item.zhBody, item.enBody)}</p>
              </button>
            ))}
          </div>
        </div>

        <p className="lex-caption" role="status" aria-live="polite">
          {t(
            locale,
            "切换任意故事章节时，左侧固定舞台不重新加载整张图，而是平滑移动焦点圆点与柱高，保持空间连续性。",
            "Switching story beats morphs the pinned chart in place—shifting focal marker and bar emphasis smoothly without jarring page reloads.",
          )}
        </p>
      </div>
    </VisualStage>
  );
}
