/* 主题色板（全站唯一来源：app.tsx 与 layout 内联防闪烁脚本共用） */
/* 现代 SaaS 取向:600 级主色 + 700 级 hover + 400 级 accent */
export interface Theme {
  readonly id: string;
  readonly name: string;
  readonly brand: string;
  readonly hover: string;
  readonly accent: string;
}

export const THEMES: readonly Theme[] = [
  { id: "klein", name: "靛蓝", brand: "#3559d8", hover: "#2a46b4", accent: "#7b93ea" },
  { id: "violet", name: "紫罗兰", brand: "#7c3aed", hover: "#6d28d9", accent: "#a78bfa" },
  { id: "teal", name: "黛绿", brand: "#0f766e", hover: "#115e59", accent: "#2dd4bf" },
  { id: "amber", name: "蜜橙", brand: "#c2410c", hover: "#9a3412", accent: "#fb923c" },
  { id: "rose", name: "玫红", brand: "#e11d48", hover: "#be123c", accent: "#fb7185" },
  { id: "pink", name: "樱粉", brand: "#db2777", hover: "#be185d", accent: "#f472b6" },
  { id: "yellow", name: "赤金", brand: "#b45309", hover: "#92400e", accent: "#fbbf24" },
  { id: "zinc", name: "石墨", brand: "#525963", hover: "#414751", accent: "#646d78" },
];

/**
 * 首屏初始化与主题色切换使用同一份变量，明暗模式由 CSS 决定。
 * 白天模式的 --accent 与 --brand 同色，因此只下发 --theme-brand；accent 仅用于生成暗色品牌色。
 */
export function themeVariables(theme: Theme): Record<string, string> {
  return {
    "--theme-brand": theme.brand,
    "--theme-brand-hover": theme.hover,
    "--theme-dark-brand": theme.id === "zinc" ? "#b7bec9" : theme.accent,
  };
}

export const THEME_VARIABLES = Object.fromEntries(
  THEMES.map((theme) => [theme.id, themeVariables(theme)]),
);
