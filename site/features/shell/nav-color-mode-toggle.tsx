"use client";

import { useEffect, useRef, useState } from "react";
import { createColorModeController, type ColorMode } from "./color-mode.ts";

export function NavColorModeToggle({ isEn }: { readonly isEn: boolean }) {
  const [mode, setMode] = useState<ColorMode>("light");
  const controller = useRef<ReturnType<typeof createColorModeController> | null>(null);
  useEffect(() => {
    const preference = createColorModeController(setMode);
    controller.current = preference;
    return () => {
      preference.dispose();
      controller.current = null;
    };
  }, []);
  const label = isEn
    ? mode === "dark"
      ? "Switch to light mode"
      : "Switch to dark mode"
    : mode === "dark"
      ? "切换到白天模式"
      : "切换到黑夜模式";
  return (
    <button
      type="button"
      className="nav-color-mode"
      aria-label={label}
      title={label}
      onClick={() => controller.current?.toggle()}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <g className="color-mode-sun" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </g>
        <path
          className="color-mode-moon"
          strokeLinejoin="round"
          d="M20.5 14.1A8.7 8.7 0 0 1 9.9 3.5a8.8 8.8 0 1 0 10.6 10.6Z"
        />
      </svg>
    </button>
  );
}
