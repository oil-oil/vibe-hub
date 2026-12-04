import type { AppLocale } from "../../app-types";
import type { UsageItem } from "../../../src/content/model/types.ts";
import { renderMockSource } from "../../catalog/render-mock-source.ts";
import { styleIconify } from "../../style-icons.ts";
import { richText } from "./detail-render-helpers.ts";

function usageItem(
  item: UsageItem,
  locale: AppLocale,
  useStyleIcons = false,
  usageMocks?: Readonly<Record<string, string>>,
): string {
  const itemClass = item.m ? ' class="has-usage-mock"' : "";
  const html = `<li${itemClass}><div class="usage-text">${richText(item.t, locale)}</div>${renderMockSource(item.m ? usageMocks?.[item.m] : undefined, item.bad, item.t, locale)}</li>`;
  return useStyleIcons ? styleIconify(html) : html;
}

export function usageItems(
  items: readonly UsageItem[],
  locale: AppLocale,
  useStyleIcons = false,
  usageMocks?: Readonly<Record<string, string>>,
): string {
  const seenMocks = new Set<string>();
  return items
    .map((item) => {
      const mock = item.m && !seenMocks.has(item.m) ? item.m : undefined;
      if (item.m) seenMocks.add(item.m);
      return usageItem(
        { ...item, ...(mock ? { m: mock } : {}) },
        locale,
        useStyleIcons,
        usageMocks,
      );
    })
    .join("");
}
