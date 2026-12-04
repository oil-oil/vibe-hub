export const VIEW_TRANSITION_START = "vh:view-transition-start";
export const VIEW_TRANSITION_END = "vh:view-transition-end";

/** 窄屏和触摸设备使用普通切换，包括横屏手机；仅桌面精确指针启用整页过渡。 */
export function canStartSiteViewTransition(): boolean {
  return (
    typeof document !== "undefined" &&
    typeof document.startViewTransition === "function" &&
    typeof window !== "undefined" &&
    window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

let pendingTransitions = 0;

/** 所有整页过渡共用生命周期，避免鼠标层在重叠或失败的过渡中提前停止跟随。 */
export function startSiteViewTransition(update: () => void): Pick<ViewTransition, "finished"> {
  // 入口再次检查，覆盖绕过导航 helper 的调用及异步准备期间的视口变化。
  if (!canStartSiteViewTransition()) {
    update();
    return { finished: Promise.resolve() };
  }
  if (pendingTransitions++ === 0) document.dispatchEvent(new Event(VIEW_TRANSITION_START));
  const finish = () => {
    if (--pendingTransitions === 0) document.dispatchEvent(new Event(VIEW_TRANSITION_END));
  };
  try {
    const transition = document.startViewTransition(update);
    void transition.finished.then(finish, finish);
    return transition;
  } catch (error) {
    finish();
    throw error;
  }
}
