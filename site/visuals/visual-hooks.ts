import { useEffect, useState } from "react";

/* 轮播式步骤导航：默认自动播放，悬停或手动选择后暂停，遵循减弱动效偏好。 */
export function useStepAutoplay(count: number, interval = 3200) {
  const [index, setIndex] = useState<number>(0);
  const [hovering, setHovering] = useState<boolean>(false);
  const [manual, setManual] = useState<boolean>(false);

  useEffect(() => {
    if (hovering || manual) return undefined;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    )
      return undefined;
    const timer = setTimeout(() => setIndex((value) => (value + 1) % count), interval);
    return () => clearTimeout(timer);
  }, [index, hovering, manual, count, interval]);

  const select = (next: number) => {
    setManual(true);
    setIndex(Math.max(0, Math.min(count - 1, next)));
  };

  const nudge = (delta: number) => {
    setManual(true);
    setIndex((value) => Math.max(0, Math.min(count - 1, value + delta)));
  };

  return {
    index,
    select,
    nudge,
    stageProps: {
      onPointerEnter: () => setHovering(true),
      onPointerLeave: () => setHovering(false),
    },
  };
}

export function useManualSteps(count: number) {
  const [index, setIndex] = useState<number>(0);
  const select = (next: number) => {
    setIndex(Math.max(0, Math.min(count - 1, next)));
  };
  return { index, select };
}
