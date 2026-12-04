import { useEffect, type RefObject } from "react";

export function useDetailStickyTopbar(
  topbarRef: RefObject<HTMLElement | null>,
  enabled: boolean,
): void {
  useEffect(() => {
    const topbar = topbarRef.current;
    if (!topbar || !enabled) return;

    let frame = 0;
    const updateStickyState = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const stickyTop = Number.parseFloat(window.getComputedStyle(topbar).top) || 0;
        topbar.classList.toggle(
          "is-stuck",
          window.scrollY > 0 && topbar.getBoundingClientRect().top <= stickyTop + 0.5,
        );
      });
    };

    updateStickyState();
    window.addEventListener("scroll", updateStickyState, { passive: true });
    window.addEventListener("resize", updateStickyState);
    return () => {
      window.removeEventListener("scroll", updateStickyState);
      window.removeEventListener("resize", updateStickyState);
      if (frame) window.cancelAnimationFrame(frame);
      topbar.classList.remove("is-stuck");
    };
  }, [enabled, topbarRef]);
}
