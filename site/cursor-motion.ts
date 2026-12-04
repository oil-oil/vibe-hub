import { VIEW_TRANSITION_END, VIEW_TRANSITION_START } from "./view-transition.ts";

/** 移动路径只写 transform；不读取布局，也不通过 React 更新坐标。 */
export function attachCursorMotion(el: HTMLElement, transitionStyle: CSSStyleDeclaration | null) {
  let frame = 0;
  let x = 0;
  let y = 0;
  let visible = false;
  let transitioning = false;
  let shape = "";

  const syncTransition = () => {
    if (!transitioning || !transitionStyle) return;
    transitionStyle.transform = `translate3d(${x}px, ${y}px, 0)`;
    transitionStyle.visibility = visible ? "visible" : "hidden";
  };
  const flush = () => {
    frame = 0;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    if (!visible) {
      visible = true;
      el.classList.add("on");
    }
    syncTransition();
  };
  const move = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    // 窗口重新获焦时不一定再触发 pointerover，只在重新显示时补一次形态判断。
    if (!visible) updateShape(event.target);
    x = event.clientX;
    y = event.clientY;
    if (!frame) frame = window.requestAnimationFrame(flush);
  };
  const updateShape = (target: EventTarget | null) => {
    if (!(target instanceof Element)) return;
    const next = target.closest("input, textarea, [contenteditable='true']")
      ? "text"
      : target.closest("a, button, [role='button'], select, label, summary, .card, [data-goto]")
        ? "link"
        : "";
    if (next === shape) return;
    shape = next;
    el.classList.toggle("is-text", next === "text");
    el.classList.toggle("is-link", next === "link");
  };
  const over = (event: PointerEvent) => {
    if (event.pointerType === "mouse" || event.pointerType === "pen") updateShape(event.target);
  };
  const hide = () => {
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
    visible = false;
    shape = "";
    el.classList.remove("on", "is-text", "is-link");
    syncTransition();
  };
  const visibility = () => {
    if (document.hidden) hide();
  };
  const startTransition = () => {
    transitioning = true;
    syncTransition();
  };
  const endTransition = () => {
    transitioning = false;
  };

  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerover", over, { passive: true });
  window.addEventListener("blur", hide);
  document.documentElement.addEventListener("pointerleave", hide);
  document.addEventListener("visibilitychange", visibility);
  document.addEventListener(VIEW_TRANSITION_START, startTransition);
  document.addEventListener(VIEW_TRANSITION_END, endTransition);
  return () => {
    hide();
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerover", over);
    window.removeEventListener("blur", hide);
    document.documentElement.removeEventListener("pointerleave", hide);
    document.removeEventListener("visibilitychange", visibility);
    document.removeEventListener(VIEW_TRANSITION_START, startTransition);
    document.removeEventListener(VIEW_TRANSITION_END, endTransition);
  };
}
