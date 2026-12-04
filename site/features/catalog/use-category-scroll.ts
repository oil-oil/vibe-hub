import { useEffect, useRef, type Dispatch, type RefObject, type SetStateAction } from "react";
import { runViewTransition } from "../shell/navigation-helpers.ts";

export function useCategoryScroll({
  catalogRef,
  current,
  macroCategories,
  onBeginNavigation,
  query,
  setActiveCat,
  showCategoryChips,
  specialPage,
  visibleCategoryKey,
}: {
  readonly catalogRef: RefObject<HTMLElement | null>;
  readonly current: unknown;
  readonly macroCategories: readonly string[] | undefined;
  readonly onBeginNavigation: () => void;
  readonly query: string;
  readonly setActiveCat: Dispatch<SetStateAction<string | null>>;
  readonly showCategoryChips: boolean;
  readonly specialPage: string | null;
  readonly visibleCategoryKey: string;
}) {
  const categoryScrollLockRef = useRef<{ active: boolean; cat: string | null }>({
    active: false,
    cat: null,
  });
  const categoryScrollLockTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (specialPage || current || !showCategoryChips) return;

    let frame = 0;
    const releaseCategoryScrollLockSoon = () => {
      if (!categoryScrollLockRef.current.active) return;
      if (categoryScrollLockTimerRef.current)
        window.clearTimeout(categoryScrollLockTimerRef.current);
      categoryScrollLockTimerRef.current = window.setTimeout(() => {
        categoryScrollLockRef.current = { active: false, cat: null };
        categoryScrollLockTimerRef.current = null;
      }, 160);
    };

    const updateActiveCategory = () => {
      if (categoryScrollLockRef.current.active) {
        releaseCategoryScrollLockSoon();
        return;
      }
      let nextCategory = null;
      for (const cat of macroCategories || []) {
        const section = document.getElementById(`cat-${cat}`);
        if (!section) continue;
        if (section.getBoundingClientRect().top <= 96) nextCategory = cat;
        else break;
      }
      setActiveCat((previous) => (previous === nextCategory ? previous : nextCategory));
    };

    const scheduleUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateActiveCategory();
      });
    };

    updateActiveCategory();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
      if (categoryScrollLockTimerRef.current)
        window.clearTimeout(categoryScrollLockTimerRef.current);
      categoryScrollLockTimerRef.current = null;
      categoryScrollLockRef.current = { active: false, cat: null };
    };
  }, [
    current,
    macroCategories,
    query,
    setActiveCat,
    showCategoryChips,
    specialPage,
    visibleCategoryKey,
  ]);

  function scrollToCategory(cat: string | null, animate = true): void {
    onBeginNavigation();
    const target = cat ? document.getElementById(`cat-${cat}`) : catalogRef.current;
    if (!target) return;
    if (categoryScrollLockTimerRef.current) window.clearTimeout(categoryScrollLockTimerRef.current);
    categoryScrollLockRef.current = { active: true, cat };
    const update = () => {
      setActiveCat(cat);
      target.scrollIntoView({ behavior: "instant", block: "start" });
    };
    if (animate) runViewTransition(update, "soft");
    else update();
    categoryScrollLockTimerRef.current = window.setTimeout(() => {
      categoryScrollLockRef.current = { active: false, cat: null };
      categoryScrollLockTimerRef.current = null;
    }, 360);
  }

  return { scrollToCategory };
}
