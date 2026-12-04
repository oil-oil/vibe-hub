import assert from "node:assert/strict";
import {
  createInitialRouteView,
  routeViewFromLocation,
  shellReducer,
} from "../site/features/shell/use-shell-state.ts";

const knownIds = new Set(["button", "link"]);
const entryIdFromPathname = (pathname: string): string | null => {
  const match = pathname.match(/^\/(?:en\/)?([^/]+)\/?$/);
  const id = match?.[1] ?? null;
  return id && knownIds.has(id) ? id : null;
};
const isEntryId = (id: string): boolean => knownIds.has(id);

const initial = createInitialRouteView({
  locale: "zh",
  activeMacro: "前端",
  query: "",
  detailId: null,
  specialPage: null,
  embedded: false,
});
assert.equal(initial.kind, "catalog");

const detail = routeViewFromLocation({
  pathname: "/en/button",
  search: "?q=state&embed=1",
  historyState: { listTab: "technology", detailFrom: "link" },
  fallbackMacro: "前端",
  entryIdFromPathname,
  isEntryId,
});
assert.deepEqual(detail, {
  kind: "detail",
  locale: "en",
  activeMacro: "技术栈",
  query: "state",
  embedded: true,
  detailId: "button",
  detailOrigin: null,
  detailReturnId: "link",
  specialPage: null,
});

const topic = routeViewFromLocation({
  pathname: "/topics/backend",
  search: "?q=api",
  historyState: {},
  fallbackMacro: "前端",
  entryIdFromPathname,
  isEntryId,
});
assert.equal(topic.kind, "catalog");
assert.equal(topic.activeMacro, "后端");
assert.equal(topic.query, "api");

const skill = routeViewFromLocation({
  pathname: "/en/vibehub-skill",
  search: "",
  historyState: { listTab: "ai" },
  fallbackMacro: "前端",
  entryIdFromPathname,
  isEntryId,
});
assert.equal(skill.kind, "special");
assert.equal(skill.locale, "en");
assert.equal(skill.specialPage, "skill");
assert.equal(skill.activeMacro, "AI");

const favorites = routeViewFromLocation({
  pathname: "/favorites",
  search: "",
  historyState: { listTab: "frontend" },
  fallbackMacro: "前端",
  entryIdFromPathname,
  isEntryId,
});
assert.equal(favorites.kind, "special");
assert.equal(favorites.specialPage, "favorites");

const favoriteDetail = routeViewFromLocation({
  pathname: "/en/button",
  search: "",
  historyState: { detailOrigin: "favorites", listTab: "frontend" },
  fallbackMacro: "前端",
  entryIdFromPathname,
  isEntryId,
});
assert.equal(favoriteDetail.kind, "detail");
assert.equal(favoriteDetail.detailOrigin, "favorites");

const next = createInitialRouteView({
  locale: "zh",
  activeMacro: "后端",
  query: "数据库",
  detailId: null,
  specialPage: null,
  embedded: false,
});
assert.strictEqual(shellReducer(initial, { type: "navigate", view: next }), next);

console.log(
  "Shell route state valid: discriminated views, locale, macro, query, embed, detail origin, return target, and atomic navigation.",
);
