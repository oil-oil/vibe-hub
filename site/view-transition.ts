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
let activeTransition: Partial<ViewTransition> | null = null;
let skippedAt = 0;
let replayingSkippedClick = false;
const attachedDocuments = new WeakSet<object>();

/**
 * Chromium routes pointer hit-testing to `<html>` while a root ViewTransition
 * is animating. Skipping the in-flight transition on pointerdown and forwarding
 * the resulting `<html>` click to the underlying element ensures users never
 * lose clicks right after returning to a list or switching views.
 */
function ensureTransitionInterruptListeners(): void {
  if (typeof document === "undefined" || attachedDocuments.has(document)) return;
  if (typeof document.addEventListener !== "function") return;
  attachedDocuments.add(document);

  document.addEventListener(
    "pointerdown",
    () => {
      if (!activeTransition) return;
      const current = activeTransition;
      activeTransition = null;
      if (typeof current.skipTransition === "function") {
        skippedAt = typeof performance !== "undefined" ? performance.now() : Date.now();
        try {
          current.skipTransition();
        } catch {
          // Ignore already-finished transitions.
        }
      }
    },
    true,
  );

  document.addEventListener(
    "click",
    (event) => {
      if (replayingSkippedClick || !skippedAt) return;
      const now = typeof performance !== "undefined" ? performance.now() : Date.now();
      const elapsed = now - skippedAt;
      skippedAt = 0;
      if (elapsed > 450 || event.target !== document.documentElement) return;
      if (typeof document.elementFromPoint !== "function") return;
      const realTarget = document.elementFromPoint(event.clientX, event.clientY);
      if (!realTarget || realTarget === document.documentElement || realTarget === document.body) {
        return;
      }
      replayingSkippedClick = true;
      try {
        realTarget.dispatchEvent(
          new MouseEvent("click", {
            bubbles: true,
            cancelable: true,
            composed: true,
            button: event.button,
            buttons: event.buttons,
            clientX: event.clientX,
            clientY: event.clientY,
            ctrlKey: event.ctrlKey,
            shiftKey: event.shiftKey,
            altKey: event.altKey,
            metaKey: event.metaKey,
          }),
        );
      } finally {
        replayingSkippedClick = false;
      }
    },
    true,
  );
}

/** 所有整页过渡共用生命周期，避免鼠标层在重叠或失败的过渡中提前停止跟随。 */
export function startSiteViewTransition(update: () => void): Pick<ViewTransition, "finished"> {
  // 入口再次检查，覆盖绕过导航 helper 的调用及异步准备期间的视口变化。
  if (!canStartSiteViewTransition()) {
    update();
    return { finished: Promise.resolve() };
  }
  ensureTransitionInterruptListeners();
  if (pendingTransitions++ === 0) document.dispatchEvent(new Event(VIEW_TRANSITION_START));
  let transition: ViewTransition | null = null;
  const finish = () => {
    if (transition && activeTransition === transition) activeTransition = null;
    if (--pendingTransitions === 0) document.dispatchEvent(new Event(VIEW_TRANSITION_END));
  };
  try {
    transition = document.startViewTransition(update);
    activeTransition = transition;
    void transition.finished.then(finish, finish);
    return transition;
  } catch (error) {
    finish();
    throw error;
  }
}
