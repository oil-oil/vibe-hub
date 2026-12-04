import { WEB_FOUNDATION_VISUAL_IDS } from "../../visuals/web-foundation-visual-ids.ts";

export const COMPACT_LIST_PREVIEW_IDS: ReadonlySet<string> = new Set([
  "domain",
  "dns",
  "url",
  "http",
  "https",
  "cdn",
  ...WEB_FOUNDATION_VISUAL_IDS,
]);

/** These examples reflow vertically instead of fitting a fixed canvas; OAuth is included because its rows become too small when scaled on mobile. */
export const NATURAL_LIST_PREVIEW_IDS: ReadonlySet<string> = new Set([
  "mini-program",
  "wxml",
  "wxss",
  "rpx",
  "page-lifecycle",
  "subpackage",
  // OAuth 的对比卡只有两行，缩放到 16:9 画布后手机上字会过小，改为自然高度。
  "oauth",
]);
