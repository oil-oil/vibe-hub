"use client";

import { useRef, useState } from "react";
import { SceneControls, VisualStage } from "./shared-runtime";
import type { Locale } from "./shared-runtime";

function t(locale: Locale, zh: string, en: string): string {
  return locale === "en" ? en : zh;
}

/* ---- 1. Editorial Split (编辑部不对称分栏) ---- */

const EDITORIAL_MODES = [
  {
    id: "asymmetric",
    ratioLabel: "4 : 8",
    zhTab: "4:8 编辑部不对称",
    enTab: "4:8 Editorial",
    zhNote: "左栏克制留白承载导语，右栏 8 栏宽度释放主视觉呼吸感，主次一眼分明。",
    enNote:
      "The narrow 4-column rail anchors crisp copy while the 8-column visual frame breathes with clear hierarchy.",
  },
  {
    id: "even",
    ratioLabel: "6 : 6",
    zhTab: "50/50 均分（平庸）",
    enTab: "50/50 Even",
    zhNote: "左右各占一半，视觉权重相同，容易显得像常见默认模板且留白松散。",
    enNote:
      "Equal halves split visual weight evenly, feeling generic while cramping the hero frame.",
  },
  {
    id: "inverted",
    ratioLabel: "7 : 5",
    zhTab: "5:7 反转焦点",
    enTab: "7:5 Inverted",
    zhNote: "相邻章节改为左图右文的 7:5 不对称反转，维持长页面阅读节奏不单调。",
    enNote:
      "Flipping the wide visual left in an alternating section sustains asymmetric rhythm down long pages.",
  },
] as const;

export function EditorialSplitVisual({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState(0);
  const current = EDITORIAL_MODES[mode] ?? EDITORIAL_MODES[0];

  return (
    <VisualStage
      label={t(locale, "编辑部不对称分栏对比演示", "Editorial split ratio comparison")}
      className="lex-stage"
      onPrevious={() => setMode((m) => Math.max(0, m - 1))}
      onNext={() => setMode((m) => Math.min(EDITORIAL_MODES.length - 1, m + 1))}
    >
      <div className="lex-toolbar">
        <SceneControls
          items={EDITORIAL_MODES.map((m) => t(locale, m.zhTab, m.enTab))}
          value={mode}
          onChange={setMode}
        />
        <span className={`lex-pill${mode === 1 ? "" : " is-ok"}`}>
          {t(locale, `栏宽比 ${current.ratioLabel}`, `Grid ${current.ratioLabel}`)}
        </span>
      </div>

      <div className="lex-canvas">
        <div className={`lex-ed-stage is-${current.id}`}>
          <div className="lex-ed-col-copy">
            <div className="lex-ed-top">
              <span className="lex-ed-tag">
                {t(locale, "ISSUE 09 · 空间与秩序", "ISSUE 09 · SPACE & ORDER")}
              </span>
              <h4>{t(locale, "让主视觉拥有呼吸感", "Give the focal frame room to breathe")}</h4>
              <p>
                {t(
                  locale,
                  "左栏只保留期号、标题与两行导语，把 65% 的横向空间留给真正需要展示的画面。",
                  "Keep the narrow rail to an eyebrow, headline, and two-line lead so the primary media commands attention.",
                )}
              </p>
            </div>
            <div className="lex-ed-foot">
              <span className="lex-ed-btn">{t(locale, "阅读完整案例 →", "Read case study →")}</span>
              <span className="lex-ed-cols-tag">
                {mode === 0 ? "4 cols" : mode === 1 ? "6 cols" : "5 cols"}
              </span>
            </div>
          </div>

          <div className="lex-ed-col-media">
            <div className="lex-ed-media-top">
              <span className="lex-ed-media-badge">{current.ratioLabel}</span>
              <span className="lex-ed-media-cols">
                {mode === 0 ? "8 cols" : mode === 1 ? "6 cols" : "7 cols"}
              </span>
            </div>
            <div className="lex-ed-poster" aria-hidden="true">
              <span className="lex-ed-sun" />
              <span className="lex-ed-arch-big" />
              <span className="lex-ed-pillar" />
            </div>
            <div className="lex-ed-media-cap">
              <span>{t(locale, "图 01 — 建筑光影展陈页", "Fig. 01 — Architectural study")}</span>
              <span>2026</span>
            </div>
          </div>
        </div>

        <p className="lex-caption" role="status" aria-live="polite">
          {t(locale, current.zhNote, current.enNote)}
        </p>
      </div>
    </VisualStage>
  );
}

/* ---- 2. Bleed Type (出血大字排版) ---- */

export function BleedTypeVisual({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState(0); // 0: bleed, 1: contained, 2: unclipped bug
  const [tight, setTight] = useState(true);

  const tracking = tight ? "-0.055em" : "0.02em";
  const lineHeight = tight ? 0.84 : 1.08;

  return (
    <VisualStage
      label={t(locale, "出血大字排版边界对比", "Bleed type framing comparison")}
      className="lex-stage"
      onPrevious={() => setMode((m) => Math.max(0, m - 1))}
      onNext={() => setMode((m) => Math.min(2, m + 1))}
    >
      <div className="lex-toolbar">
        <SceneControls
          items={[
            t(locale, "贴边出血（overflow: clip）", "Edge bleed (overflow: clip)"),
            t(locale, "容器内常规对齐", "Contained alignment"),
            t(locale, "漏加裁切（横向溢出）", "Unclipped (overflow bug)"),
          ]}
          value={mode}
          onChange={setMode}
        />
        <button
          type="button"
          className={`lex-toggle${tight ? " on" : ""}`}
          aria-pressed={tight}
          onClick={() => setTight((v) => !v)}
        >
          {tight
            ? t(locale, "紧凑字距 -0.055em", "Tight tracking -0.055em")
            : t(locale, "宽松字距 +0.02em", "Loose tracking +0.02em")}
        </button>
      </div>

      <div className="lex-canvas">
        <div className="lex-bl-viewport">
          <div className={`lex-bl-stage is-mode-${mode}`}>
            <span className="lex-bl-margin-line is-l" aria-hidden="true" />
            <span className="lex-bl-margin-line is-r" aria-hidden="true" />
            <div className="lex-bl-top-row">
              <span>{t(locale, "展示词 · 1–2 个短词", "DISPLAY WORDMARK · 1–2 WORDS")}</span>
              <span className={`lex-pill${mode === 2 ? " is-err" : " is-ok"}`}>
                {mode === 0
                  ? "overflow: clip · 0px x-scroll"
                  : mode === 1
                    ? "padding: 24px"
                    : t(locale, "撑出横向滚动条!", "Horizontal scrollbar!")}
              </span>
            </div>
            <div
              className="lex-bl-display"
              style={{ letterSpacing: tracking, lineHeight }}
              aria-hidden="true"
            >
              ATELIER
            </div>
            <div className="lex-bl-bottom-row">
              <span>
                {t(
                  locale,
                  `字距 ${tracking} · 行高 ${lineHeight}`,
                  `tracking ${tracking} · lh ${lineHeight}`,
                )}
              </span>
              <span>clamp(3.2rem, 13vw, 10rem)</span>
            </div>
          </div>
          {mode === 2 && (
            <div className="lex-bl-fake-scrollbar" aria-hidden="true">
              <span className="lex-bl-thumb" />
            </div>
          )}
        </div>

        <p className="lex-caption" role="status" aria-live="polite">
          {mode === 0
            ? t(
                locale,
                "超大字形收紧字距后紧贴左右画框，容器用 overflow: clip 干净裁边，既具海报张力又不撑破整页宽度。",
                "Tight tracking pushes the wordmark flush against the frame while overflow: clip trims edges cleanly with zero horizontal scrolling.",
              )
            : mode === 1
              ? t(
                  locale,
                  "常规内边距对齐安全稳妥，适合普通章节标题；但作为品牌视觉锚点时张力明显收敛。",
                  "Standard inner padding is safe for normal headings, though it trades away edge-to-edge poster scale.",
                )
              : t(
                  locale,
                  "反例：忘记在容器加 overflow: clip 时，负边距字符会直接顶破页面，在手机和桌面都出现难看的横向滚动条。",
                  "Pitfall: without overflow: clip on the section wrapper, oversized glyphs widen the viewport and force horizontal scrolling.",
                )}
        </p>
      </div>
    </VisualStage>
  );
}

/* ---- 3. Sticky Split (吸顶分栏滚动) ---- */

const STICKY_CHAPTERS = [
  {
    id: "ch1",
    num: "01",
    zhTitle: "自动接入数据源",
    enTitle: "Connect live data",
    zhSummary: "连接仓库或文档后自动解析结构，无需手动配置字段。",
    enSummary:
      "Link your repository or docs to index structure automatically with zero manual mapping.",
    zhMetric: "初始化耗时 1.4s",
    enMetric: "Setup in 1.4s",
  },
  {
    id: "ch2",
    num: "02",
    zhTitle: "变更实时增量同步",
    enTitle: "Sync every change",
    zhSummary: "右侧展开长流程说明时，左侧标题与当前进度始终钉在视口顶部不滑走。",
    enSummary:
      "While long cards scroll past on the right, the left overview stays anchored at top: 12px.",
    zhMetric: "增量同步 180ms",
    enMetric: "Delta sync 180ms",
  },
  {
    id: "ch3",
    num: "03",
    zhTitle: "一键发布与回滚",
    enTitle: "Publish & roll back",
    zhSummary: "滚到最后一章触底时，左侧吸顶栏随父容器自然松开，绝不盖住下方页脚。",
    enSummary:
      "At the end of the final section, the sticky rail releases cleanly with its parent container.",
    zhMetric: "零停机回滚",
    enMetric: "Zero-downtime rollback",
  },
] as const;

export function StickySplitVisual({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);
  const scrollerRef = useRef<HTMLDivElement>(null);

  const jumpTo = (idx: number) => {
    setActive(idx);
    const box = scrollerRef.current;
    if (!box) return;
    const card = box.querySelectorAll<HTMLElement>(".lex-ss-item")[idx];
    if (card) {
      box.scrollTo({ top: Math.max(0, card.offsetTop - 12), behavior: "smooth" });
    }
  };

  const handleScroll = () => {
    const box = scrollerRef.current;
    if (!box) return;
    const maxScroll = Math.max(1, box.scrollHeight - box.clientHeight);
    const ratio = box.scrollTop / maxScroll;
    const next = ratio < 0.34 ? 0 : ratio < 0.72 ? 1 : 2;
    setActive(next);
  };

  const current = STICKY_CHAPTERS[active] ?? STICKY_CHAPTERS[0];

  return (
    <VisualStage
      label={t(locale, "吸顶分栏滚动实时演示", "Sticky split live scroll demo")}
      className="lex-stage"
      onPrevious={() => jumpTo(Math.max(0, active - 1))}
      onNext={() => jumpTo(Math.min(STICKY_CHAPTERS.length - 1, active + 1))}
    >
      <div className="lex-toolbar">
        <SceneControls
          items={STICKY_CHAPTERS.map((c) => `${c.num} ${t(locale, c.zhTitle, c.enTitle)}`)}
          value={active}
          onChange={jumpTo}
        />
        <span className="lex-pill is-ok">{t(locale, "右侧可真实滚动", "Scroll right pane")}</span>
      </div>

      <div className="lex-canvas">
        <div
          ref={scrollerRef}
          className="lex-ss-viewport"
          onScroll={handleScroll}
          tabIndex={0}
          aria-label={t(locale, "吸顶分栏可滚动舞台", "Scrollable sticky split stage")}
        >
          <div className="lex-ss-inner">
            <aside className="lex-ss-sticky-rail">
              <span className="lex-ss-badge">position: sticky · top: 12px</span>
              <h4>{t(locale, "三步完成发布闭环", "Three-step shipping loop")}</h4>
              <p className="lex-ss-rail-sub">{t(locale, current.zhMetric, current.enMetric)}</p>
              <div className="lex-ss-nav" role="list">
                {STICKY_CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.id}
                    type="button"
                    className={`lex-ss-nav-btn${active === idx ? " is-active" : ""}`}
                    onClick={() => jumpTo(idx)}
                  >
                    <code>{ch.num}</code>
                    <span>{t(locale, ch.zhTitle, ch.enTitle)}</span>
                  </button>
                ))}
              </div>
            </aside>

            <div className="lex-ss-cards">
              {STICKY_CHAPTERS.map((ch, idx) => (
                <article
                  key={ch.id}
                  className={`lex-ss-item${active === idx ? " is-active" : ""}`}
                  onClick={() => jumpTo(idx)}
                >
                  <div className="lex-ss-item-head">
                    <code>{ch.num}</code>
                    <span>{t(locale, ch.zhMetric, ch.enMetric)}</span>
                  </div>
                  <h5>{t(locale, ch.zhTitle, ch.enTitle)}</h5>
                  <p>{t(locale, ch.zhSummary, ch.enSummary)}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <p className="lex-caption" role="status" aria-live="polite">
          {t(
            locale,
            `当前高亮第 ${current.num} 节：滚动右侧卡片时，左侧摘要栏稳稳停留在顶部并同步切换激活态。`,
            `Active beat ${current.num}: scroll the right column to watch the left rail stay pinned and track the active section.`,
          )}
        </p>
      </div>
    </VisualStage>
  );
}
