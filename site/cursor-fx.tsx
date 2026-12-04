"use client";

import { useEffect, useRef } from "react";
import { attachCursorMotion } from "./cursor-motion.ts";

export default function CursorFX() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const embedded =
      root.dataset.vhEmbed === "1" ||
      new URLSearchParams(window.location.search).get("embed") === "1";
    if (embedded) {
      root.classList.remove("has-cursor-fx");
      return;
    }
    if (!matchMedia("(pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = ref.current;
    if (!el) return;

    // 独立修改过渡伪元素，避免每帧向 html 写入可继承的坐标变量。
    const sheet = document.createElement("style");
    document.head.append(sheet);
    let transitionStyle: CSSStyleDeclaration | null = null;
    if (CSS.supports("view-transition-name: vh-cursor")) {
      sheet.sheet?.insertRule("::view-transition-group(vh-cursor) {}");
      transitionStyle = (sheet.sheet?.cssRules[0] as CSSStyleRule | undefined)?.style ?? null;
    }
    const detach = attachCursorMotion(el, transitionStyle);
    root.classList.add("has-cursor-fx");
    return () => {
      detach();
      sheet.remove();
      root.classList.remove("has-cursor-fx");
    };
  }, []);

  return (
    <div className="cursor-fx" ref={ref} aria-hidden="true">
      <svg className="cf-arrow" viewBox="0 0 24 24" width="22" height="22">
        <path d="M5.5 3.2 L18.8 11.4 L12.6 12.8 L9.9 19.6 Z" />
      </svg>
      <i className="cf-ring" />
      <i className="cf-text" />
    </div>
  );
}
