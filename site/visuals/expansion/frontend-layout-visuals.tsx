"use client";

import { useContext, useState } from "react";
import { SceneControls, VisualLocaleContext, VisualStage } from "../shared-runtime";

function useFeLocale() {
  return useContext(VisualLocaleContext) === "en" ? "en" : "zh";
}

function t(locale: "zh" | "en", zh: string, en: string): string {
  return locale === "en" ? en : zh;
}

/* ---- 1. 视口与动态视口：100vh vs 100dvh ---- */

export function ViewportVisual() {
  const locale = useFeLocale();
  const [unit, setUnit] = useState<"vh" | "dvh">("vh");
  const [barExpanded, setBarExpanded] = useState(true);

  const screenHeight = 340;
  const topStatusHeight = 32;
  const barHeight = barExpanded ? 54 : 24;
  const visibleHeight = screenHeight - topStatusHeight - barHeight;
  const pageHeight = unit === "vh" ? screenHeight - topStatusHeight - 24 : visibleHeight;
  const clippedPx = Math.max(0, pageHeight - visibleHeight);

  return (
    <VisualStage
      label={t(
        locale,
        "切换高度单位与手机地址栏状态，看底部按钮是否被遮挡",
        "Switch height unit and mobile address bar state to see whether the bottom button gets clipped",
      )}
      className="wf-stage fe-stage"
      onPrevious={() => setUnit((prev) => (prev === "vh" ? "dvh" : "vh"))}
      onNext={() => setUnit((prev) => (prev === "vh" ? "dvh" : "vh"))}
    >
      <div className="fe-control-bar">
        <SceneControls
          label={t(locale, "切换满屏高度单位", "Switch full-height unit")}
          items={[
            t(locale, "100vh（固定大视口）", "100vh (static large viewport)"),
            t(locale, "100dvh（跟随当前视口）", "100dvh (dynamic viewport)"),
          ]}
          value={unit === "vh" ? 0 : 1}
          onChange={(index) => setUnit(index === 0 ? "vh" : "dvh")}
        />
        <button
          type="button"
          className={`fe-toggle-btn${barExpanded ? " on" : ""}`}
          aria-pressed={barExpanded}
          onClick={() => setBarExpanded((prev) => !prev)}
        >
          {barExpanded
            ? t(locale, "地址栏：展开中（点击收起）", "Address bar: Expanded (collapse)")
            : t(locale, "地址栏：已收起（点击展开）", "Address bar: Collapsed (expand)")}
        </button>
      </div>

      <div className="fe-split-grid">
        <div
          className="fe-phone-shell"
          aria-label={t(locale, "手机浏览器画面", "Mobile browser view")}
        >
          <div className="fe-phone-status">
            <span>9:41</span>
            <i className="fe-phone-notch" aria-hidden="true" />
            <span>5G</span>
          </div>
          <div className="fe-vp-window" style={{ height: `${screenHeight - topStatusHeight}px` }}>
            <div
              className={`fe-vp-page${clippedPx > 0 ? " is-clipped" : " is-fit"}`}
              style={{ height: `${pageHeight}px` }}
            >
              <div className="fe-vp-app-top">
                <div className="fe-vp-app-head">
                  <strong>{t(locale, "记账助手", "Ledger")}</strong>
                  <span className="fe-vp-pill">{t(locale, "本周账单", "This week")}</span>
                </div>
                <div className="fe-vp-summary">
                  <div className="fe-vp-summary-num">
                    <span>{t(locale, "已记录支出", "Total spent")}</span>
                    <strong>{t(locale, "¥ 642", "$142")}</strong>
                  </div>
                  <div className="fe-vp-entry-list">
                    <div className="fe-vp-entry">
                      <span>{t(locale, "手冲咖啡", "Pour-over coffee")}</span>
                      <em>{t(locale, "-¥32", "-$5")}</em>
                    </div>
                    <div className="fe-vp-entry">
                      <span>{t(locale, "地铁通勤", "Subway pass")}</span>
                      <em>{t(locale, "-¥18", "-$3")}</em>
                    </div>
                  </div>
                </div>
              </div>
              <div className="fe-vp-cta-wrap">
                <span className={`fe-vp-cta${clippedPx > 0 ? " danger" : ""}`}>
                  {t(locale, "立即记一笔", "Add expense")}
                </span>
              </div>
            </div>
            <div className="fe-vp-chrome" style={{ height: `${barHeight}px` }}>
              <span className="fe-vp-url">
                {barExpanded ? "ledger.example.com" : "ledger.example"}
              </span>
            </div>
          </div>
        </div>

        <div className="fe-inspector">
          <div className="fe-metric-row">
            <span>{t(locale, "当前可见视口高度", "Visible viewport height")}</span>
            <strong>{visibleHeight}px</strong>
          </div>
          <div className="fe-metric-row">
            <span>{t(locale, "页面容器设定高度", "Page container height")}</span>
            <strong>
              {pageHeight}px ({unit === "vh" ? "100vh" : "100dvh"})
            </strong>
          </div>
          <div className="fe-metric-row">
            <span>{t(locale, "底部主按钮状态", "Bottom CTA status")}</span>
            <strong className={clippedPx > 0 ? "fe-bad" : "fe-ok"}>
              {clippedPx > 0
                ? t(locale, `被地址栏挡住 ${clippedPx}px`, `Clipped by ${clippedPx}px`)
                : t(locale, "完整留在可视区内", "Fully visible above bar")}
            </strong>
          </div>
          <p className="fe-explain">
            {clippedPx > 0
              ? t(
                  locale,
                  "100vh 按地址栏收起后的最大高度计算；地址栏展开时，页面底部的按钮被压在浏览器工具栏后面。",
                  "100vh matches the height when browser chrome is collapsed, so expanding the address bar pushes the bottom button underneath it.",
                )
              : unit === "dvh"
                ? t(
                    locale,
                    "100dvh 会随地址栏展开与收起实时重算，按钮始终贴在当前可见区域的底边之上。",
                    "100dvh recalculates as browser chrome expands or collapses, keeping the button cleanly above the bar.",
                  )
                : t(
                    locale,
                    "地址栏收起时 100vh 暂时刚好对齐，但只要用户刚打开页面或轻滑唤出地址栏，底部就会重新被遮挡。",
                    "100vh only lines up while the bar is collapsed; on initial load or when the bar returns, the bottom clips again.",
                  )}
          </p>
        </div>
      </div>
    </VisualStage>
  );
}

/* ---- 2. 安全区：env(safe-area-inset-*) ---- */

export function SafeAreaVisual() {
  const locale = useFeLocale();
  const [safeOn, setSafeOn] = useState(false);
  const [orientation, setOrientation] = useState<"portrait" | "landscape">("portrait");

  return (
    <VisualStage
      label={t(
        locale,
        "切换安全区适配与屏幕方向，观察按钮与刘海、手势条的位置关系",
        "Toggle safe area inset and screen orientation to see button placement against the notch and home bar",
      )}
      className="wf-stage fe-stage"
      onPrevious={() => setSafeOn(false)}
      onNext={() => setSafeOn(true)}
    >
      <div className="fe-control-bar">
        <SceneControls
          label={t(locale, "切换安全区适配", "Toggle safe area inset")}
          items={[
            t(locale, "未适配安全区", "Without safe area"),
            t(locale, "已留出 env(safe-area-inset-*)", "With env(safe-area-inset-*)"),
          ]}
          value={safeOn ? 1 : 0}
          onChange={(index) => setSafeOn(index === 1)}
        />
        <SceneControls
          label={t(locale, "切换方向", "Switch orientation")}
          items={[t(locale, "竖屏底栏", "Portrait bar"), t(locale, "横屏刘海", "Landscape notch")]}
          value={orientation === "portrait" ? 0 : 1}
          onChange={(index) => setOrientation(index === 0 ? "portrait" : "landscape")}
        />
      </div>

      <div className="fe-split-grid">
        {orientation === "portrait" ? (
          <div className="fe-phone-shell fe-sa-portrait">
            <div className="fe-phone-status">
              <span>9:41</span>
              <i className="fe-phone-notch" aria-hidden="true" />
              <span>5G</span>
            </div>
            <div className="fe-sa-screen-body">
              <div className="fe-sa-app-body">
                <div className="fe-sa-app-head">
                  <strong>{t(locale, "确认订单", "Order Summary")}</strong>
                  <span>{t(locale, "2 件商品", "2 items")}</span>
                </div>
                <div className="fe-sa-order-list">
                  <div className="fe-sa-order-item">
                    <i className="fe-sa-item-dot" aria-hidden="true" />
                    <div>
                      <strong>{t(locale, "设计系统手册", "Design System Guide")}</strong>
                      <span>{t(locale, "电子版 + 组件规范", "eBook + Figma specs")}</span>
                    </div>
                    <em>{t(locale, "¥98", "$29")}</em>
                  </div>
                  <div className="fe-sa-order-item">
                    <i className="fe-sa-item-dot is-alt" aria-hidden="true" />
                    <div>
                      <strong>{t(locale, "布局模板合集", "Layout Starter Kit")}</strong>
                      <span>{t(locale, "16 套响应式页", "16 responsive templates")}</span>
                    </div>
                    <em>{t(locale, "¥30", "$10")}</em>
                  </div>
                </div>
              </div>
              <div className={`fe-sa-bottom-bar${safeOn ? " is-safe" : " is-unsafe"}`}>
                <div className="fe-sa-bar-content">
                  <span>{t(locale, "¥ 128", "$39")}</span>
                  <span className="fe-sa-cta">{t(locale, "立即结算", "Checkout")}</span>
                </div>
                {safeOn && (
                  <div className="fe-sa-inset-strip">
                    <code>env(safe-area-inset-bottom)</code>
                  </div>
                )}
              </div>
            </div>
            <div className="fe-sa-home-bar" aria-hidden="true" />
          </div>
        ) : (
          <div className="fe-sa-landscape">
            <div className="fe-sa-notch-left" aria-hidden="true" />
            <div className={`fe-sa-land-nav${safeOn ? " is-safe" : " is-unsafe"}`}>
              <span className="fe-sa-back-btn">{t(locale, "← 返回", "← Back")}</span>
              <strong>{t(locale, "课程播放页", "Lesson Player")}</strong>
              <span className="fe-sa-land-tag">03 / 12</span>
            </div>
            <div className="fe-sa-land-body">
              <div className="fe-sa-player">
                <div className="fe-sa-player-screen">
                  <span className="fe-sa-play-dot" aria-hidden="true">
                    ▶
                  </span>
                  <span>
                    {t(locale, "第 3 节 · 全面屏安全区适配", "Lesson 3 · Edge-to-edge Safe Areas")}
                  </span>
                </div>
                <div className="fe-sa-player-bar">
                  <div className="fe-sa-player-track">
                    <i />
                  </div>
                  <span>04:12 / 12:30</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="fe-inspector">
          <div className="fe-metric-row">
            <span>{t(locale, "当前样式写法", "Applied CSS")}</span>
            <code>
              {orientation === "portrait"
                ? safeOn
                  ? "padding-bottom: calc(12px + env(safe-area-inset-bottom))"
                  : "padding-bottom: 12px"
                : safeOn
                  ? "padding-left: calc(14px + env(safe-area-inset-left))"
                  : "padding-left: 14px"}
            </code>
          </div>
          <div className="fe-metric-row">
            <span>{t(locale, "交互验收结果", "Usability check")}</span>
            <strong className={safeOn ? "fe-ok" : "fe-bad"}>
              {safeOn
                ? t(
                    locale,
                    "底色铺满边缘，按钮落在安全区内",
                    "Background fills edge; control stays clear",
                  )
                : orientation === "portrait"
                  ? t(
                      locale,
                      "按钮与系统手势条重叠，容易误滑退出",
                      "Button overlaps home bar; easy to mis-swipe",
                    )
                  : t(
                      locale,
                      "返回按钮被左侧刘海遮住一半",
                      "Back button clipped behind left notch",
                    )}
            </strong>
          </div>
          <p className="fe-explain">
            {safeOn
              ? t(
                  locale,
                  "网页端需先在 meta viewport 中加上 viewport-fit=cover，再用 calc() 把基础间距与 env(safe-area-inset-*) 叠加。",
                  "On the web, set viewport-fit=cover in the viewport meta tag first, then add env(safe-area-inset-*) to your base padding with calc().",
                )
              : t(
                  locale,
                  "在无实体按键的异形屏手机上，贴边固定栏若不避开硬件遮挡区，会直接与系统手势条或刘海打架。",
                  "On edge-to-edge phones, fixed edge bars that ignore hardware insets collide directly with the home gesture bar or notch.",
                )}
          </p>
        </div>
      </div>
    </VisualStage>
  );
}

/* ---- 3. 层叠上下文：为什么 z-index: 9999 仍被盖住 ---- */

type StackingMode = "none" | "zindex" | "transform";

export function StackingContextVisual() {
  const locale = useFeLocale();
  const [mode, setMode] = useState<StackingMode>("zindex");
  const trapped = mode !== "none";

  const wrapperStyle =
    mode === "zindex"
      ? { position: "relative" as const, zIndex: 1 }
      : mode === "transform"
        ? { transform: "translateY(0)" }
        : {};

  return (
    <VisualStage
      label={t(
        locale,
        "切换父容器属性，现场观察 z-index: 9999 的下拉菜单为何被 z-index: 2 的卡片盖住",
        "Switch parent container CSS to watch why a z-index: 9999 dropdown gets covered by a z-index: 2 card",
      )}
      className="wf-stage fe-stage"
      onPrevious={() =>
        setMode((prev) => (prev === "none" ? "transform" : prev === "zindex" ? "none" : "zindex"))
      }
      onNext={() =>
        setMode((prev) => (prev === "none" ? "zindex" : prev === "zindex" ? "transform" : "none"))
      }
    >
      <SceneControls
        label={t(locale, "选择卡片 A 外层属性", "Choose Card A wrapper CSS")}
        items={[
          t(locale, "外层无新上下文（正常浮起）", "No parent context (floats on top)"),
          t(locale, "外层有 z-index: 1（被锁住）", "Parent has z-index: 1 (trapped)"),
          t(locale, "外层有 transform（隐形锁住）", "Parent has transform (silently trapped)"),
        ]}
        value={mode === "none" ? 0 : mode === "zindex" ? 1 : 2}
        onChange={(index) => setMode(index === 0 ? "none" : index === 1 ? "zindex" : "transform")}
      />

      <div className="fe-split-grid">
        <div className="fe-sc-canvas">
          <div className={`fe-sc-card-a${trapped ? " is-trapped" : ""}`} style={wrapperStyle}>
            <div className="fe-sc-card-head">
              <div className="fe-sc-title-row">
                <strong>{t(locale, "顶部筛选区 A", "Filter Bar A")}</strong>
                <span className="fe-sc-filter-pill">
                  {t(locale, "状态：全部 ▾", "Status: All ▾")}
                </span>
              </div>
              <code>
                {mode === "none"
                  ? "z-index: auto"
                  : mode === "zindex"
                    ? "position: relative; z-index: 1"
                    : "transform: translateY(0)"}
              </code>
            </div>
            <div className="fe-sc-dropdown">
              <div className="fe-sc-drop-head">
                <strong>{t(locale, "筛选下拉菜单", "Filter Dropdown")}</strong>
                <code>z-index: 9999</code>
              </div>
              <div className="fe-sc-drop-item is-active">
                <span>✓ {t(locale, "仅看进行中", "In progress only")}</span>
                <em>12</em>
              </div>
              <div className="fe-sc-drop-item">
                <span>○ {t(locale, "仅看已完成", "Completed only")}</span>
                <em>28</em>
              </div>
              <div className="fe-sc-drop-item">
                <span>○ {t(locale, "已归档项目", "Archived items")}</span>
                <em>9</em>
              </div>
            </div>
          </div>

          <div className={`fe-sc-card-b${trapped ? " is-covering" : ""}`}>
            <div className="fe-sc-card-head">
              <strong>{t(locale, "下方内容卡 B", "Content Card B")}</strong>
              <code>position: relative; z-index: 2</code>
            </div>
            <div className="fe-sc-card-b-meta">
              <span>{t(locale, "Q4 发版进度 · 78%", "Q4 Release Progress · 78%")}</span>
              <div className="fe-sc-progress" aria-hidden="true">
                <i />
              </div>
            </div>
            <p className={trapped ? "fe-sc-verdict is-bad" : "fe-sc-verdict is-ok"}>
              {trapped
                ? t(
                    locale,
                    "只有 z-index: 2，但把上方 9999 菜单压住了",
                    "Only z-index: 2, yet it covers the 9999 dropdown",
                  )
                : t(
                    locale,
                    "下拉菜单正常浮在内容卡上方",
                    "Dropdown floats cleanly above this card",
                  )}
            </p>
          </div>
        </div>

        <div className="fe-inspector">
          <div className="fe-sc-tree">
            <div className="fe-sc-tree-root">
              {t(locale, "根层叠上下文（页面）", "Root Stacking Context (Page)")}
            </div>
            <div className={`fe-sc-tree-node${trapped ? " is-trapped" : ""}`}>
              <span>
                {mode === "none"
                  ? t(locale, "筛选区 A（未建新分组）", "Filter Bar A (no new context)")
                  : mode === "zindex"
                    ? t(locale, "筛选区 A [新建分组 · z: 1]", "Filter Bar A [New context · z: 1]")
                    : t(
                        locale,
                        "筛选区 A [transform 新建分组 · 相当于 z: 0]",
                        "Filter Bar A [transform context · effective z: 0]",
                      )}
              </span>
              <div className="fe-sc-tree-child">
                {t(locale, "↳ 下拉菜单 (z-index: 9999)", "↳ Dropdown (z-index: 9999)")}
              </div>
            </div>
            <div className="fe-sc-tree-node is-sibling">
              <span>
                {t(locale, "内容卡 B [新建分组 · z: 2]", "Content Card B [New context · z: 2]")}
              </span>
            </div>
          </div>

          <p className="fe-explain">
            {mode === "none"
              ? t(
                  locale,
                  "筛选区 A 没有建立独立层叠上下文，下拉菜单直接和内容卡 B 在同一层比较：9999 > 2，菜单浮在上面。",
                  "Filter Bar A does not create a stacking context, so the dropdown compares directly with Card B: 9999 > 2.",
                )
              : mode === "zindex"
                ? t(
                    locale,
                    "筛选区 A 建立了 z-index: 1 的分组；里面的 9999 只能在 A 内部排第一，对外仍按 A 的 1 去和 B 的 2 比较，因此被 B 盖住。",
                    "Filter Bar A creates a z-index: 1 context; its child's 9999 only wins inside A, while A (1) loses to B (2).",
                  )
                : t(
                    locale,
                    "哪怕外层没写 z-index，只要加了 transform、opacity < 1、filter 或 isolation: isolate，也会悄悄建立新上下文把子菜单关在里面。",
                    "Even without z-index on the wrapper, properties like transform, opacity < 1, filter, or isolation: isolate silently create a new context and trap the menu.",
                  )}
          </p>
        </div>
      </div>
    </VisualStage>
  );
}

/* ---- 4. 容器查询：@container vs @media（同屏宽主栏 + 窄侧栏实时对比 + 宽度滑块） ---- */

function CourseCardMock({
  locale,
  horizontal,
  cramped,
}: {
  locale: "zh" | "en";
  horizontal: boolean;
  cramped: boolean;
}) {
  return (
    <div
      className={`fe-cq-card${horizontal ? " is-row" : " is-col"}${cramped ? " is-cramped" : ""}`}
    >
      <div className="fe-cq-thumb" aria-hidden="true">
        <div className="fe-cq-thumb-ui">
          <span className="fe-cq-thumb-bar" />
          <div className="fe-cq-thumb-grid">
            <i />
            <i />
          </div>
        </div>
      </div>
      <div className="fe-cq-meta">
        <strong>{t(locale, "设计系统入门指南", "Design System Starter Guide")}</strong>
        <p className="fe-cq-sub">
          {t(locale, "12 节实战 · 含组件标注", "12 lessons · Component specs")}
        </p>
        <button type="button" className="fe-cq-btn">
          {t(locale, "查看课程", "Open guide")}
        </button>
      </div>
    </div>
  );
}

export function ContainerQueryVisual() {
  const locale = useFeLocale();
  const [strategy, setStrategy] = useState<"media" | "container">("container");
  const [mainWidth, setMainWidth] = useState<number>(460);

  const breakpoint = 360;
  const sidebarWidth = 220;

  const mainHorizontal = strategy === "media" ? true : mainWidth >= breakpoint;
  const mainCramped = strategy === "media" && mainWidth < breakpoint;

  const sideHorizontal = strategy === "media" ? true : sidebarWidth >= breakpoint;
  const sideCramped = strategy === "media";

  return (
    <VisualStage
      label={t(
        locale,
        "保持桌面窗口 1280px 不变，同屏对比宽主栏与窄侧栏里的同一张卡片，并拖动滑块改变主栏宽度",
        "Keep the desktop window fixed at 1280px to compare the same card in a wide main slot and a narrow sidebar, and drag the slider to resize the main slot",
      )}
      className="wf-stage fe-stage"
      onPrevious={() => setStrategy((prev) => (prev === "media" ? "container" : "media"))}
      onNext={() => setStrategy((prev) => (prev === "media" ? "container" : "media"))}
    >
      <div className="fe-control-bar">
        <SceneControls
          label={t(locale, "选择响应式规则", "Choose layout rule")}
          items={[
            t(locale, "@media（看整个屏幕 1280px）", "@media (reads 1280px viewport)"),
            t(locale, "@container（看父容器宽度）", "@container (reads slot width)"),
          ]}
          value={strategy === "media" ? 0 : 1}
          onChange={(index) => setStrategy(index === 0 ? "media" : "container")}
        />
        <label className="fe-cq-slider-wrap">
          <span>{t(locale, `主栏宽度：${mainWidth}px`, `Main slot: ${mainWidth}px`)}</span>
          <input
            type="range"
            min={240}
            max={500}
            step={10}
            value={mainWidth}
            onChange={(event) => setMainWidth(Number(event.target.value))}
            aria-label={t(locale, "拖动调整主栏容器宽度", "Drag to resize main container width")}
          />
        </label>
      </div>

      <div className="fe-cq-browser">
        <div className="fe-cq-bar">
          <div className="fe-cq-bar-title">
            <span className="fe-cq-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span>
              {t(
                locale,
                "浏览器窗口宽度：固定 1280px（桌面端）",
                "Browser viewport: fixed 1280px (desktop)",
              )}
            </span>
          </div>
          <code>
            {strategy === "media" ? "@media (min-width: 768px)" : "@container (min-width: 360px)"}
          </code>
        </div>

        <div className="fe-cq-workspace">
          <div className="fe-cq-pane fe-cq-pane-main">
            <div className="fe-cq-slot" style={{ width: `min(100%, ${mainWidth}px)` }}>
              <div className="fe-cq-slot-ruler">
                <span>
                  {t(locale, `主内容区 · ${mainWidth}px`, `Main column · ${mainWidth}px`)}
                </span>
                <strong className={mainCramped ? "fe-bad" : "fe-ok"}>
                  {mainCramped
                    ? t(locale, "横排硬挤", "Cramped row")
                    : mainHorizontal
                      ? t(locale, "宽槽位 → 横排", "Wide → Row")
                      : t(locale, "窄槽位 → 竖排", "Narrow → Stack")}
                </strong>
              </div>
              <CourseCardMock locale={locale} horizontal={mainHorizontal} cramped={mainCramped} />
            </div>
          </div>

          <div className="fe-cq-pane fe-cq-pane-side">
            <div className="fe-cq-slot fe-cq-slot-side">
              <div className="fe-cq-slot-ruler">
                <span>
                  {t(locale, `窄侧边栏 · ${sidebarWidth}px`, `Sidebar · ${sidebarWidth}px`)}
                </span>
                <strong className={sideCramped ? "fe-bad" : "fe-ok"}>
                  {sideCramped
                    ? t(locale, "横排硬挤", "Cramped row")
                    : t(locale, "自动竖排", "Auto stack")}
                </strong>
              </div>
              <CourseCardMock locale={locale} horizontal={sideHorizontal} cramped={sideCramped} />
            </div>
          </div>
        </div>

        <p className="fe-explain">
          {strategy === "media"
            ? t(
                locale,
                "桌面窗口仍是 1280px，@media 以为空间很宽，强行把右侧 220px 侧栏里的卡片也保持横排，标题和按钮立刻挤成一团。",
                "Because the desktop viewport stays at 1280px, @media forces a horizontal row inside the 220px sidebar as well, squeezing the title and button.",
              )
            : t(
                locale,
                "同一份卡片代码放进两个槽位：主栏宽于 360px 时横排展开，220px 侧栏自动切竖排；向左拖动上方滑块把主栏拉窄到 360px 以下，主栏卡片也会立刻自动变竖排。",
                "The exact same card adapts per slot: horizontal above 360px in the main column and stacked inside the 220px sidebar. Drag the slider below 360px to watch the main card flip automatically.",
              )}
        </p>
      </div>
    </VisualStage>
  );
}
