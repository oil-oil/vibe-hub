import { Children, cloneElement, createContext, isValidElement, useContext } from "react";
import type { ReactNode } from "react";
import { EN_VISUAL_TEXT_CORE } from "./localization/en-visual-text-core";
import { EN_VISUAL_TEXT_DOMAIN } from "./localization/en-visual-text-domain";

export { VISUAL_STAGE_LABELS } from "./localization/stage-labels";

export type Locale = "zh" | "en";

export const VisualLocaleContext = createContext<Locale>("zh");

// Visual copy stays in the original Chinese source so the Chinese lessons do not
// change. English is resolved at the visual boundary, including interactive
// states and example UI copy, rather than falling back to the Chinese strings.
const EN_VISUAL_TEXT: Readonly<Record<string, string>> = {
  ...EN_VISUAL_TEXT_CORE,
  ...EN_VISUAL_TEXT_DOMAIN,
};

const EN_VISUAL_TEXT_KEYS = Object.keys(EN_VISUAL_TEXT).sort((a, b) => b.length - a.length);
export function translateVisualText(value: string, locale: Locale): string {
  if (locale !== "en" || typeof value !== "string") return value;
  let translated = EN_VISUAL_TEXT[value] || value;
  if (translated === value) {
    for (const chinese of EN_VISUAL_TEXT_KEYS) {
      if (translated.includes(chinese))
        translated = translated.split(chinese).join(EN_VISUAL_TEXT[chinese]);
    }
  }
  // English visuals must never silently surface Chinese. This is a last-resort
  // guard for new source copy; the source audit below keeps it unreachable.
  return translated.replace(/[\u3400-\u9fff]+/g, "");
}

export function localizeVisualValue(value: unknown, locale: Locale): unknown {
  if (typeof value === "string") return translateVisualText(value, locale);
  if (Array.isArray(value)) return value.map((item) => localizeVisualValue(item, locale));
  if (value && typeof value === "object" && !isValidElement(value)) {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, localizeVisualValue(item, locale)]),
    );
  }
  return value;
}

export function LocalizedVisualContent({ children }: { children: ReactNode }) {
  const locale = useContext(VisualLocaleContext);
  const localizeNode = (node: ReactNode): ReactNode => {
    if (typeof node === "string") return translateVisualText(node, locale);
    if (!isValidElement<Record<string, unknown>>(node)) return node;
    const props: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(node.props)) {
      props[key] =
        key === "children"
          ? Children.map(value as ReactNode, localizeNode)
          : localizeVisualValue(value, locale);
    }
    return cloneElement(node, props);
  };
  return <>{Children.map(children, localizeNode)}</>;
}
