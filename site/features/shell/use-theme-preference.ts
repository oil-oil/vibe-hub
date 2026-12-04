import { useEffect, useState } from "react";
import { THEMES } from "../../themes.ts";
import { runViewTransition } from "./navigation-helpers.ts";
import { applyThemeVariables } from "./style-resources.ts";

export function useThemePreference() {
  const [theme, setTheme] = useState("klein");

  useEffect(() => {
    try {
      const savedTheme = THEMES.find(
        (item) => item.id === localStorage.getItem("vibe-guide-theme"),
      );
      if (savedTheme) {
        setTheme(savedTheme.id);
        applyThemeVariables(savedTheme);
      }
    } catch {}
  }, []);

  function applyTheme(nextTheme: (typeof THEMES)[number]): void {
    runViewTransition(() => {
      setTheme(nextTheme.id);
      applyThemeVariables(nextTheme);
    });
    try {
      localStorage.setItem("vibe-guide-theme", nextTheme.id);
    } catch {}
  }

  return { applyTheme, theme };
}
