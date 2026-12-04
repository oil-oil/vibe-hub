import type { KeyboardEvent, MouseEvent, MutableRefObject, PointerEvent, RefObject } from "react";
import { useEffect } from "react";
import type { AppEntry, SpecialPage } from "../../app-types";
import type { DetailTransitionDirection } from "../detail/use-detail-navigation.ts";

function anatomyItemFrom(target: EventTarget | null): HTMLElement | null {
  return target instanceof Element
    ? target.closest<HTMLElement>(".anat-part, .anat-stage .ap")
    : null;
}

function anatomyMatch(wrap: HTMLElement, selector: string, key: string): HTMLElement | null {
  return (
    [...wrap.querySelectorAll<HTMLElement>(selector)].find((item) => item.dataset.ap === key) ||
    null
  );
}

function setAnatomyActive(wrap: HTMLElement, key: string | null): void {
  wrap
    .querySelectorAll(".is-anat-active")
    .forEach((item) => item.classList.remove("is-anat-active"));
  wrap
    .querySelectorAll<HTMLElement>(".anat-stage .ap[data-callout]")
    .forEach((item) => delete item.dataset.callout);
  delete wrap.dataset.activeAp;
  if (!key) return;

  const row = anatomyMatch(wrap, ".anat-part[data-ap]", key);
  const parts = [...wrap.querySelectorAll<HTMLElement>(".anat-stage .ap[data-ap]")].filter(
    (part) => part.dataset.ap === key,
  );
  if (!row || !parts.length) return;
  for (const part of parts) {
    part.dataset.callout = row.querySelector(".idx")?.textContent?.trim() || "";
    part.classList.add("is-anat-active");
  }
  row.classList.add("is-anat-active");
  wrap.dataset.activeAp = key;
}

function clearAnatomyLock(wrap: HTMLElement): void {
  delete wrap.dataset.lockedAp;
  wrap.querySelectorAll(".anat-part.is-anat-locked").forEach((row) => {
    row.classList.remove("is-anat-locked");
    row.querySelector(".anat-part-trigger")?.setAttribute("aria-pressed", "false");
  });
  setAnatomyActive(wrap, null);
}

function toggleAnatomyLock(wrap: HTMLElement, key: string | undefined): void {
  if (!key || wrap.dataset.lockedAp === key) {
    clearAnatomyLock(wrap);
    return;
  }
  clearAnatomyLock(wrap);
  wrap.dataset.lockedAp = key;
  const row = anatomyMatch(wrap, ".anat-part[data-ap]", key);
  row?.classList.add("is-anat-locked");
  row?.querySelector(".anat-part-trigger")?.setAttribute("aria-pressed", "true");
  setAnatomyActive(wrap, key);
}

function closeCustomSelect(select: Element): void {
  select.classList.remove("open");
  select.querySelector("[data-custom-select-trigger]")?.setAttribute("aria-expanded", "false");
}

export function animateDemoProgressBars(root: HTMLElement | null): void {
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      root?.querySelectorAll<HTMLElement>(".bar-fill").forEach((el) => {
        el.style.width = (el.dataset.fill || 0) + "%";
      });
    }),
  );
}

export interface DemoDelegationOptions {
  readonly rootRef: RefObject<HTMLDivElement | null>;
  readonly isEn: boolean;
  readonly specialPage: SpecialPage | null;
  readonly catalogEntries: readonly AppEntry[];
  readonly detailSequence: readonly AppEntry[];
  readonly currentIndex: number;
  readonly detailIdRef: RefObject<string | null>;
  readonly popDirectionRef: MutableRefObject<DetailTransitionDirection | "">;
  readonly onShowToast: (text: string) => void;
  readonly onOpenModal: () => void;
  readonly onGoDetail: (
    id: string,
    direction: DetailTransitionDirection,
    returnId?: string | null,
  ) => void;
  readonly onGoHome: () => void;
  readonly onOpenDetail: (id: string, card: HTMLElement, origin?: "favorites" | null) => void;
}

export function createDemoDelegation({
  rootRef,
  isEn,
  specialPage,
  catalogEntries,
  detailSequence,
  currentIndex,
  detailIdRef,
  popDirectionRef,
  onShowToast,
  onOpenModal,
  onGoDetail,
  onGoHome,
  onOpenDetail,
}: DemoDelegationOptions) {
  function onRootClick(e: MouseEvent<HTMLDivElement>): void {
    if (!(e.target instanceof Element)) return;
    if (
      e.target.closest("[data-card-detail]") &&
      (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
    ) {
      return;
    }
    if (e.target.closest(".favorite-button")) return;
    const anatomyStagePart = e.target.closest<HTMLElement>(".anat-stage .ap");
    const anatomyRow = e.target.closest<HTMLElement>(".anat-part");
    const anatomyRowLink = e.target.closest<HTMLElement>(".anat-part .pd a, .anat-part .pd button");
    const anatomyItem = anatomyStagePart || (!anatomyRowLink && anatomyRow);
    if (anatomyItem) {
      const wrap = anatomyItem.closest<HTMLElement>(".anat-wrap");
      if (wrap) {
        e.preventDefault();
        rootRef.current
          ?.querySelectorAll<HTMLElement>(".anat-wrap[data-locked-ap]")
          .forEach((item) => {
            if (item !== wrap) clearAnatomyLock(item);
          });
        toggleAnatomyLock(wrap, anatomyItem.dataset.ap);
        if (anatomyRow && window.matchMedia("(max-width: 720px)").matches) {
          const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth";
          window.requestAnimationFrame(() => {
            wrap.querySelector(".anat-stage")?.scrollIntoView({ behavior, block: "center" });
          });
        }
        return;
      }
    } else {
      rootRef.current
        ?.querySelectorAll<HTMLElement>(".anat-wrap[data-locked-ap]")
        .forEach(clearAnatomyLock);
    }
    const customOption = e.target.closest<HTMLElement>("[data-custom-select-option]");
    if (customOption) {
      const select = customOption.closest<HTMLElement>("[data-custom-select]");
      if (!select) return;
      const value = customOption.dataset.value || customOption.textContent?.trim() || "";
      const valueNode = select.querySelector<HTMLElement>("[data-custom-select-value]");
      if (valueNode) valueNode.textContent = value;
      select.querySelectorAll("[data-custom-select-option]").forEach((option) => {
        const on = option === customOption;
        option.classList.toggle("on", on);
        option.setAttribute("aria-selected", String(on));
      });
      closeCustomSelect(select);
      select.querySelector<HTMLElement>("[data-custom-select-trigger]")?.focus();
      return;
    }
    const customTrigger = e.target.closest<HTMLElement>("[data-custom-select-trigger]");
    if (customTrigger) {
      const select = customTrigger.closest<HTMLElement>("[data-custom-select]");
      if (!select) return;
      const willOpen = !select.classList.contains("open");
      rootRef.current?.querySelectorAll("[data-custom-select].open").forEach((item) => {
        if (item !== select) closeCustomSelect(item);
      });
      select.classList.toggle("open", willOpen);
      customTrigger.setAttribute("aria-expanded", String(willOpen));
      return;
    }
    rootRef.current
      ?.querySelectorAll<HTMLElement>("[data-custom-select].open")
      .forEach(closeCustomSelect);
    const tab = e.target.closest<HTMLElement>(".demo-tabs .tab");
    if (tab) {
      const wrap = tab.closest<HTMLElement>(".demo-tabs-wrap");
      if (!wrap) return;
      wrap.querySelectorAll(".tab").forEach((x) => x.classList.remove("active"));
      tab.classList.add("active");
      const panel = wrap.querySelector(".tabs-panel");
      if (panel) panel.textContent = tab.dataset.panel || null;
      return;
    }
    const closeTag = e.target.closest("[data-close-tag]");
    if (closeTag) {
      closeTag.closest(".demo-tag")?.remove();
      return;
    }
    if (e.target.closest("[data-show-toast]")) {
      onShowToast(isEn ? "Saved" : "保存成功");
      return;
    }
    if (e.target.closest("[data-open-modal]")) {
      onOpenModal();
      return;
    }
    const cref = e.target.closest<HTMLElement>(".c-link");
    if (cref) {
      e.preventDefault();
      const target = cref.dataset.ref;
      const targetIdx = catalogEntries.findIndex((x) => x.id === target);
      if (target && targetIdx >= 0)
        onGoDetail(target, targetIdx > currentIndex ? "next" : "prev", detailIdRef.current);
      return;
    }
    if (e.target.closest("[data-return-detail]")) {
      popDirectionRef.current = "prev";
      window.history.back();
      return;
    }
    if (e.target.closest("[data-back]")) {
      onGoHome();
      return;
    }
    const goto = e.target.closest<HTMLElement>("[data-goto]");
    if (goto) {
      const target = goto.dataset.goto;
      let dir: DetailTransitionDirection;
      const floatNav = goto.closest(".float-nav");
      if (floatNav) {
        dir = floatNav.classList.contains("right") ? "next" : "prev";
      } else {
        const curIdx = detailSequence.findIndex((c) => c.id === detailIdRef.current);
        const tgtIdx = detailSequence.findIndex((c) => c.id === target);
        dir = curIdx >= 0 && tgtIdx >= 0 ? (tgtIdx > curIdx ? "next" : "prev") : "next";
      }
      if (target) onGoDetail(target, dir);
      return;
    }
    if (
      e.target.closest(".card-demo") &&
      e.target.closest(
        "button, input, select, textarea, label, a, [data-drag], .demo-tag, .tip-wrap",
      )
    ) {
      return;
    }
    const card = e.target.closest(".card");
    if (card instanceof HTMLElement && card.dataset.id) {
      onOpenDetail(card.dataset.id, card, specialPage === "favorites" ? "favorites" : null);
    }
  }

  function onRootKeyDown(e: KeyboardEvent<HTMLDivElement>): void {
    if (!(e.target instanceof Element)) return;
    const anatomyWrap = e.target.closest<HTMLElement>(".anat-wrap");
    if (e.key === "Escape" && anatomyWrap?.dataset.lockedAp) {
      e.preventDefault();
      clearAnatomyLock(anatomyWrap);
      return;
    }
    const select = e.target.closest<HTMLElement>("[data-custom-select]");
    if (!select) return;
    const trigger = select.querySelector<HTMLElement>("[data-custom-select-trigger]");
    const options = [...select.querySelectorAll<HTMLElement>("[data-custom-select-option]")];
    const focusedOption = e.target.closest<HTMLElement>("[data-custom-select-option]");
    const optionIndex = focusedOption ? options.indexOf(focusedOption) : -1;
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      closeCustomSelect(select);
      trigger?.focus();
      return;
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      e.stopPropagation();
      if (!select.classList.contains("open")) {
        select.classList.add("open");
        trigger?.setAttribute("aria-expanded", "true");
      }
      const selectedIndex = options.findIndex((option) => option.classList.contains("on"));
      const start = optionIndex >= 0 ? optionIndex : selectedIndex;
      const delta = e.key === "ArrowDown" ? 1 : -1;
      const next =
        optionIndex < 0
          ? Math.max(0, selectedIndex)
          : (start + delta + options.length) % options.length;
      options[next]?.focus();
    }
  }

  function onRootOver(e: MouseEvent<HTMLDivElement>): void {
    const item = anatomyItemFrom(e.target);
    if (!item) return;
    const relatedItem = anatomyItemFrom(e.relatedTarget);
    if (item === relatedItem) return;
    const wrap = item.closest<HTMLElement>(".anat-wrap");
    if (wrap) setAnatomyActive(wrap, item.dataset.ap || null);
  }

  function onRootOut(e: MouseEvent<HTMLDivElement>): void {
    const item = anatomyItemFrom(e.target);
    if (!item) return;
    const wrap = item.closest<HTMLElement>(".anat-wrap");
    if (!wrap) return;
    const nextItem = anatomyItemFrom(e.relatedTarget);
    if (nextItem?.closest(".anat-wrap") === wrap) {
      setAnatomyActive(wrap, nextItem.dataset.ap || null);
      return;
    }
    setAnatomyActive(wrap, wrap.dataset.lockedAp || null);
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>): void {
    if (!(e.target instanceof Element)) return;
    const el = e.target.closest<HTMLElement>("[data-drag]");
    if (!el) return;
    e.preventDefault();
    e.stopPropagation();
    const startX = e.clientX;
    const startY = e.clientY;
    const move = (ev: globalThis.PointerEvent) => {
      el.style.transform = `translate(${ev.clientX - startX}px, ${ev.clientY - startY}px)`;
      el.classList.add("dragging");
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      el.classList.remove("dragging");
      el.style.transition = "transform .35s cubic-bezier(.2,.8,.2,1)";
      el.style.transform = "";
      setTimeout(() => {
        el.style.transition = "";
      }, 400);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  }

  return { onRootClick, onRootKeyDown, onRootOver, onRootOut, onPointerDown };
}

export function useDemoProgressBars(
  rootRef: RefObject<HTMLElement | null>,
  detailId: string | null,
  query: string,
): void {
  useEffect(() => {
    animateDemoProgressBars(rootRef.current);
  }, [detailId, query, rootRef]);
}
