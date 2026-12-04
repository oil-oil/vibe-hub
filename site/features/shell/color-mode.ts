export type ColorMode = "light" | "dark";
export const COLOR_MODE_STORAGE_KEY = "vibehub-color-mode";
export const COLOR_MODE_QUERY = "(prefers-color-scheme: dark)";

export function parseColorMode(value: string | null): ColorMode | null {
  return value === "light" || value === "dark" ? value : null;
}

/** 正文绘制前执行；存储不可用时仍能跟随系统。 */
export const COLOR_MODE_INIT_SCRIPT = `(function(){var mode=null;try{mode=localStorage.getItem(${JSON.stringify(COLOR_MODE_STORAGE_KEY)})}catch(e){}if(mode!=="light"&&mode!=="dark"){mode=window.matchMedia(${JSON.stringify(COLOR_MODE_QUERY)}).matches?"dark":"light"}document.documentElement.dataset.colorMode=mode})();`;

/** 保存、系统变化和跨标签页同步共用一个入口，不触发页面过渡。 */
export function createColorModeController(onChange: (mode: ColorMode) => void) {
  const media = window.matchMedia(COLOR_MODE_QUERY);
  let preference: ColorMode | null = null;
  try {
    preference = parseColorMode(localStorage.getItem(COLOR_MODE_STORAGE_KEY));
  } catch {}
  let current: ColorMode;
  const apply = () => {
    current = preference ?? (media.matches ? "dark" : "light");
    document.documentElement.dataset.colorMode = current;
    onChange(current);
  };
  const onSystemChange = () => {
    if (!preference) apply();
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key !== COLOR_MODE_STORAGE_KEY && event.key !== null) return;
    preference = parseColorMode(event.newValue);
    apply();
  };
  apply();
  media.addEventListener("change", onSystemChange);
  window.addEventListener("storage", onStorage);
  return {
    toggle() {
      preference = current === "dark" ? "light" : "dark";
      apply();
      try {
        localStorage.setItem(COLOR_MODE_STORAGE_KEY, preference);
      } catch {}
    },
    dispose() {
      media.removeEventListener("change", onSystemChange);
      window.removeEventListener("storage", onStorage);
    },
  };
}
