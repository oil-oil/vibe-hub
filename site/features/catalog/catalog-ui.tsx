"use client";

import { memo, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { AppEntry, CatalogCardProps, CssVariables } from "../../app-types";
import { TECH_BRAND_ICONS } from "../../tech-brand-icons.ts";
import { FavoriteButton } from "../favorites/favorite-button.tsx";
import { createPreviewResumeCache } from "./preview-resume.ts";
import {
  HOVER_PREFETCH_DELAY_MS,
  scheduleIntentPrefetch,
  shouldSkipSpeculativePrefetch,
} from "./intent-prefetch.ts";
import { COMPACT_LIST_PREVIEW_IDS, NATURAL_LIST_PREVIEW_IDS } from "./list-preview-profiles.ts";

/** Prefetch margin for list demos (px). Keep in sync with isNearViewport checks. */
const LIST_DEMO_MARGIN_PX = 320;
const LIST_DEMO_MAX_ACTIVATIONS_PER_FRAME = 2;
/** 只恢复离开前可见的预览；浏览历史不能绕过分帧挂载预算。 */
const visibleListPreviewIds = createPreviewResumeCache();
/** Keep the list snapshot geometry stable when an activated preview remounts. */
const listPreviewFrameSizes = new Map<
  string,
  { readonly height: number; readonly viewportWidth: number }
>();

type ListDemoTarget = {
  readonly activate: () => void;
  readonly onVisibilityChange: (isVisible: boolean) => void;
  active: boolean;
  isInPreloadRange: boolean;
  isVisible: boolean;
};

/** Lazy-mount list demos and pause mounted animations at their viewport boundary. */
const listDemoVisibility = {
  preloadObserver: null as IntersectionObserver | null,
  visibilityObserver: null as IntersectionObserver | null,
  fallbackListening: false,
  frameId: 0,
  targets: new Map<Element, ListDemoTarget>(),
  pendingTargets: new Set<Element>(),
  intersectionQueue: new Set<Element>(),

  ensureFallback() {
    if (typeof window === "undefined" || this.fallbackListening) return;
    window.addEventListener("scroll", this.handleFallbackViewportChange, { passive: true });
    window.addEventListener("resize", this.handleFallbackViewportChange);
    this.fallbackListening = true;
  },

  ensure() {
    if (typeof window === "undefined") return;
    if (this.fallbackListening || (this.preloadObserver && this.visibilityObserver)) return;
    if (typeof IntersectionObserver === "undefined") {
      this.ensureFallback();
      return;
    }

    try {
      this.preloadObserver = new IntersectionObserver(
        (entries) => {
          let shouldSchedule = false;
          for (const entry of entries) {
            const target = this.targets.get(entry.target);
            if (!target || target.active) continue;
            target.isInPreloadRange = entry.isIntersecting;
            if (!entry.isIntersecting) {
              this.intersectionQueue.delete(entry.target);
              continue;
            }
            this.intersectionQueue.add(entry.target);
            shouldSchedule = true;
          }
          if (shouldSchedule) this.schedule();
        },
        {
          root: null,
          rootMargin: `${LIST_DEMO_MARGIN_PX}px 0px`,
          threshold: 0,
        },
      );
      this.visibilityObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const target = this.targets.get(entry.target);
            if (!target || !target.active) continue;
            target.isVisible = entry.isIntersecting;
            target.onVisibilityChange(entry.isIntersecting);
          }
        },
        {
          root: null,
          rootMargin: "0px",
          threshold: 0,
        },
      );
    } catch {
      this.stopObservers();
      this.ensureFallback();
    }
  },

  handleFallbackViewportChange: () => {
    listDemoVisibility.schedule();
  },

  stopObservers() {
    this.preloadObserver?.disconnect();
    this.visibilityObserver?.disconnect();
    this.preloadObserver = null;
    this.visibilityObserver = null;
    this.intersectionQueue.clear();
  },

  stopFallback() {
    if (typeof window === "undefined" || !this.fallbackListening) return;
    window.removeEventListener("scroll", this.handleFallbackViewportChange);
    window.removeEventListener("resize", this.handleFallbackViewportChange);
    this.fallbackListening = false;
  },

  hasObservers() {
    return Boolean(this.preloadObserver && this.visibilityObserver);
  },

  schedule() {
    if (this.frameId || typeof window === "undefined") return;
    this.frameId = window.requestAnimationFrame(() => {
      this.frameId = 0;
      if (this.hasObservers()) this.processIntersectionQueue();
      else this.checkAll();
    });
  },

  checkAll() {
    if (this.hasObservers()) return;
    /* Fallback checks both boundaries in one layout read and respects the shared frame budget. */
    let activated = 0;
    for (const node of [...this.targets.keys()]) {
      const target = this.targets.get(node);
      if (!target) continue;
      if (!node.isConnected) {
        this.unobserve(node);
        continue;
      }

      const state = getViewportState(node, LIST_DEMO_MARGIN_PX);
      if (!state) continue;
      if (target.active) {
        if (target.isVisible !== state.visible) {
          target.isVisible = state.visible;
          target.onVisibilityChange(state.visible);
        }
      } else if (state.near && activated < LIST_DEMO_MAX_ACTIVATIONS_PER_FRAME) {
        target.isVisible = state.visible;
        target.onVisibilityChange(state.visible);
        this.fire(node, target);
        activated += 1;
      }
    }
    if (activated >= LIST_DEMO_MAX_ACTIVATIONS_PER_FRAME && this.pendingTargets.size)
      this.schedule();
  },

  processIntersectionQueue() {
    /* Cap activations per frame while only consuming targets returned by the preload observer. */
    let activated = 0;
    for (const node of this.intersectionQueue) {
      this.intersectionQueue.delete(node);
      const target = this.targets.get(node);
      if (!target || target.active || !target.isInPreloadRange) continue;
      if (!node.isConnected) {
        this.unobserve(node);
        continue;
      }
      this.fire(node, target);
      activated += 1;
      if (activated >= LIST_DEMO_MAX_ACTIVATIONS_PER_FRAME) break;
    }
    if (this.intersectionQueue.size) this.schedule();
  },

  fire(node: Element, target: ListDemoTarget): void {
    if (target.active) return;
    target.active = true;
    this.pendingTargets.delete(node);
    this.preloadObserver?.unobserve(node);
    if (this.visibilityObserver) {
      try {
        this.visibilityObserver.observe(node);
      } catch {
        this.stopObservers();
        this.ensureFallback();
        this.schedule();
      }
    }
    target.activate();
  },

  observe(
    node: Element | null,
    activate: () => void,
    onVisibilityChange: (isVisible: boolean) => void,
    active = false,
  ): () => void {
    if (!node || typeof activate !== "function") return () => {};
    this.ensure();
    const target: ListDemoTarget = {
      activate,
      onVisibilityChange,
      active,
      isInPreloadRange: false,
      isVisible: false,
    };
    this.targets.set(node, target);
    if (!active) this.pendingTargets.add(node);
    try {
      if (this.hasObservers()) {
        (active ? this.visibilityObserver : this.preloadObserver)?.observe(node);
      } else {
        this.ensureFallback();
      }
    } catch {
      this.stopObservers();
      this.ensureFallback();
    }
    if (!this.hasObservers()) this.schedule();
    return () => this.unobserve(node);
  },

  unobserve(node: Element | null): void {
    if (!node) return;
    try {
      this.preloadObserver?.unobserve(node);
      this.visibilityObserver?.unobserve(node);
    } catch {
      /* ignore */
    }
    this.intersectionQueue.delete(node);
    this.pendingTargets.delete(node);
    this.targets.delete(node);
    if (!this.targets.size) {
      this.stopObservers();
      this.stopFallback();
      if (this.frameId && typeof window !== "undefined") {
        window.cancelAnimationFrame(this.frameId);
        this.frameId = 0;
      }
    }
  },
};

function getViewportState(
  node: Element | null,
  margin: number,
): { readonly near: boolean; readonly visible: boolean } | null {
  if (!node || typeof window === "undefined") return null;
  const rect = node.getBoundingClientRect();
  /* Zero-size nodes (display:none / not laid out yet) are never "near". */
  if (rect.width <= 0 && rect.height <= 0) return null;
  return {
    near: rect.top < window.innerHeight + margin && rect.bottom > -margin,
    visible: rect.top < window.innerHeight && rect.bottom > 0,
  };
}

function TechBrandIcon({ entry }: { entry: AppEntry }) {
  const icon = TECH_BRAND_ICONS[entry.id as keyof typeof TECH_BRAND_ICONS];
  if (!icon) return null;
  return (
    <span
      className="tech-brand-icon"
      style={{ "--tech-brand-color": `#${icon.hex}` } as CssVariables}
      title={`${icon.title} Logo · Simple Icons`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" focusable="false">
        <path d={icon.path} />
      </svg>
    </span>
  );
}

const PREVIEW_CATEGORY_PROFILES = new Map([
  ["设计风格", "style"],
  ["数据可视化", "diagram"],
  ["品牌标识", "diagram"],
  ["材质与肌理", "diagram"],
  ["色彩与构图", "diagram"],
  ["官网区块", "site"],
  ["网页基础", "diagram"],
  ["小程序", "diagram"],
  ["页面布局", "diagram"],
  ["网络与地址", "diagram"],
  ["接口与数据", "diagram"],
  ["数据库", "diagram"],
  ["后端开发", "diagram"],
  ["账号与权限", "diagram"],
  ["上线与排错", "diagram"],
  ["开发工具", "diagram"],
  ["测试", "diagram"],
  ["Git", "diagram"],
]);
const PREVIEW_PROFILE_WIDTHS = { style: 640, site: 560, diagram: 400 };
type PrefetchEntry = (entry: AppEntry) => void | Promise<unknown>;

/**
 * Shared ResizeObserver for scaled list previews.
 * Reading `entry.contentRect` avoids per-card observers, `getComputedStyle()`,
 * and forced synchronous layout reflows during fast scrolling.
 */
const scaledPreviewSizer = {
  observer: null as ResizeObserver | null,
  targets: new Map<
    HTMLElement,
    { readonly canvas: HTMLElement; readonly logicalWidth: number; lastScale: string }
  >(),

  ensure() {
    if (this.observer || typeof ResizeObserver === "undefined") return;
    this.observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const frame = entry.target as HTMLElement;
        const meta = this.targets.get(frame);
        if (!meta) continue;
        const width = entry.contentRect.width;
        const height = entry.contentRect.height;
        if (width <= 0 || height <= 0) continue;
        const logicalHeight = (meta.logicalWidth * 9) / 16;
        const scale = String(Math.min(1, width / meta.logicalWidth, height / logicalHeight));
        if (scale !== meta.lastScale) {
          meta.lastScale = scale;
          meta.canvas.style.setProperty("--preview-scale", scale);
        }
      }
    });
  },

  observe(frame: HTMLElement, canvas: HTMLElement, logicalWidth: number): () => void {
    this.ensure();
    this.targets.set(frame, { canvas, logicalWidth, lastScale: "" });
    this.observer?.observe(frame);
    return () => {
      this.observer?.unobserve(frame);
      this.targets.delete(frame);
      if (!this.targets.size && this.observer) {
        this.observer.disconnect();
        this.observer = null;
      }
    };
  },
};

/** Shared ResizeObserver for natural-height list previews (remembers height on return). */
const naturalPreviewSizer = {
  observer: null as ResizeObserver | null,
  targets: new Map<HTMLElement, string>(),

  ensure() {
    if (this.observer || typeof ResizeObserver === "undefined") return;
    this.observer = new ResizeObserver((entries) => {
      const viewportWidth = typeof window === "undefined" ? 0 : window.innerWidth;
      for (const entry of entries) {
        const frame = entry.target as HTMLElement;
        const id = this.targets.get(frame);
        if (!id) continue;
        const borderBox = entry.borderBoxSize?.[0];
        const height = borderBox ? borderBox.blockSize : entry.contentRect.height;
        if (height > 0) {
          listPreviewFrameSizes.set(id, { height, viewportWidth });
        }
      }
    });
  },

  observe(frame: HTMLElement, id: string): () => void {
    this.ensure();
    this.targets.set(frame, id);
    this.observer?.observe(frame);
    return () => {
      this.observer?.unobserve(frame);
      this.targets.delete(frame);
      if (!this.targets.size && this.observer) {
        this.observer.disconnect();
        this.observer = null;
      }
    };
  },
};

/* 复杂界面预览保留固定逻辑画布，再按卡片宽度等比缩放；
   普通控件预览仍使用自然流式布局，避免按钮和表单被无谓缩小。
   视口外的 demo 延后挂载：卡片壳层保留占位高度，展示与交互不变。 */
function CatalogCardPreview({ entry, html }: { entry: AppEntry; html: string }) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const compact = COMPACT_LIST_PREVIEW_IDS.has(entry.id);
  const profile =
    compact || html.includes("gallery-thumb") || NATURAL_LIST_PREVIEW_IDS.has(entry.id)
      ? null
      : PREVIEW_CATEGORY_PROFILES.get(entry.cat) || null;
  const scaled = Boolean(profile);
  const [active, setActive] = useState(() => visibleListPreviewIds.has(entry.id));
  const [restoredFrameHeight] = useState<number | undefined>(() => {
    if (typeof window === "undefined" || scaled || compact) return undefined;
    const saved = listPreviewFrameSizes.get(entry.id);
    return saved && Math.abs(saved.viewportWidth - window.innerWidth) < 1
      ? saved.height
      : undefined;
  });

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return undefined;

    return listDemoVisibility.observe(
      frame,
      () => {
        setActive(true);
      },
      (isVisible) => {
        visibleListPreviewIds.update(entry.id, isVisible);
        frame.classList.toggle("preview-animations-paused", !isVisible);
      },
      active,
    );
  }, [active, entry.id]);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!active || scaled || compact || !frame) return undefined;
    return naturalPreviewSizer.observe(frame, entry.id);
  }, [active, compact, entry.id, scaled]);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    const canvas = canvasRef.current;
    if (!active || !scaled || !frame || !canvas || !profile) return undefined;
    const logicalWidth = PREVIEW_PROFILE_WIDTHS[profile as keyof typeof PREVIEW_PROFILE_WIDTHS];
    return scaledPreviewSizer.observe(frame, canvas, logicalWidth);
  }, [active, entry.id, profile, scaled]);

  if (!scaled) {
    return (
      <div
        className={`card-demo${compact ? " compact-preview" : ""}`}
        ref={frameRef}
        aria-hidden="true"
        style={
          restoredFrameHeight
            ? { height: restoredFrameHeight, flexBasis: restoredFrameHeight }
            : undefined
        }
      >
        {active ? (
          <div className="card-demo-mount" dangerouslySetInnerHTML={{ __html: html }} />
        ) : null}
      </div>
    );
  }

  return (
    <div
      className={`card-demo scaled-preview ${profile}-preview`}
      ref={frameRef}
      aria-hidden="true"
    >
      {active ? (
        <div
          ref={canvasRef}
          className={`scaled-preview-canvas ${profile}-preview-canvas`}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      ) : null}
    </div>
  );
}

export const CatalogCard = memo(function CatalogCard({
  entry,
  main,
  sub,
  tagline,
  quote,
  demoHtml,
  detailHref,
  detailLabel,
  onPrefetch,
  favorite = false,
  favoriteLabel,
  onToggleFavorite,
}: CatalogCardProps & { onPrefetch: PrefetchEntry }) {
  const cancelPrefetchRef = useRef<(() => void) | null>(null);
  const cancelPrefetch = () => {
    cancelPrefetchRef.current?.();
    cancelPrefetchRef.current = null;
  };
  const schedulePrefetch = (delay?: number) => {
    cancelPrefetch();
    cancelPrefetchRef.current = scheduleIntentPrefetch(() => onPrefetch(entry), delay);
  };
  useEffect(() => () => cancelPrefetchRef.current?.(), [entry.id, onPrefetch]);

  return (
    <article
      className="card"
      data-id={entry.id}
      onPointerEnter={(event) => {
        if (
          (event.pointerType === "mouse" || event.pointerType === "pen") &&
          !shouldSkipSpeculativePrefetch()
        ) {
          schedulePrefetch(HOVER_PREFETCH_DELAY_MS);
        }
      }}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        const target = event.target instanceof Element ? event.target : null;
        if (target?.closest(".favorite-button")) return;
        if (
          target?.closest(".card-demo") &&
          target.closest(
            "button, input, select, textarea, label, a, [data-drag], .demo-tag, .tip-wrap",
          )
        ) {
          return;
        }
        cancelPrefetch();
        void onPrefetch(entry);
      }}
      onPointerLeave={cancelPrefetch}
      onPointerCancel={cancelPrefetch}
      onFocus={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) schedulePrefetch(0);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) cancelPrefetch();
      }}
    >
      <div className="card-head">
        <a
          className="card-title-group card-title-link"
          href={detailHref}
          aria-label={detailLabel}
          data-card-detail
          onClick={(event) => {
            if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
              event.preventDefault();
            }
          }}
        >
          <TechBrandIcon entry={entry} />
          <h3>
            {main}
            {sub && <span>{sub}</span>}
          </h3>
        </a>
        {favoriteLabel && onToggleFavorite ? (
          <FavoriteButton
            isFavorite={favorite}
            label={favoriteLabel}
            onToggle={() => onToggleFavorite(entry.id)}
          />
        ) : null}
      </div>
      {quote ? (
        <div className="card-tagline card-quote">{quote}</div>
      ) : (
        <div className="card-tagline">{tagline}</div>
      )}
      <CatalogCardPreview entry={entry} html={demoHtml} />
    </article>
  );
});

/* Wide teaching diagrams keep their authored logical width on phones and can
   scroll inside their own viewport. This preserves readable text instead of
   shrinking an entire interface to fit a narrow screen. */
export function ResponsiveDetailDemo({
  entry,
  html,
  isEn,
}: {
  entry: AppEntry;
  html: string;
  isEn: boolean;
}) {
  const profile = PREVIEW_CATEGORY_PROFILES.get(entry.cat) || null;
  const logicalWidth = profile
    ? PREVIEW_PROFILE_WIDTHS[profile as keyof typeof PREVIEW_PROFILE_WIDTHS]
    : null;
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [scrollable, setScrollable] = useState(false);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    if (!profile || !viewport) {
      setScrollable(false);
      return undefined;
    }
    const sync = () => setScrollable(viewport.scrollWidth > viewport.clientWidth + 1);
    sync();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(sync);
    observer?.observe(viewport);
    window.addEventListener("resize", sync);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, [profile, logicalWidth, html]);

  return (
    <div
      className={`dh-demo${profile ? ` responsive-detail-demo ${profile}-detail-demo` : ""}`}
      style={
        logicalWidth ? ({ "--detail-demo-width": `${logicalWidth}px` } as CssVariables) : undefined
      }
    >
      <div
        className="dh-demo-viewport"
        ref={viewportRef}
        role={scrollable ? "region" : undefined}
        aria-label={
          scrollable
            ? isEn
              ? `${entry.name} example; scroll horizontally`
              : `${entry.cn || entry.name}示意图，可横向滚动`
            : undefined
        }
        tabIndex={scrollable ? 0 : undefined}
      >
        <div className="dh-demo-inner" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </div>
  );
}
