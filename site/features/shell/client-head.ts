import type { ClientHeadState } from "../../app-types";
import { socialCardFor } from "../../social-card.ts";

/*
 * Next owns the initial route head, while this shell deliberately keeps the
 * same React tree alive across pushState navigation. That means the Metadata
 * API can finish streaming an old route *after* this client effect has run.
 * Keep one explicit owner for every mutable page-level value and remove any
 * late Metadata API copies instead of hoping querySelector picked the right
 * one. The observer is intentionally module-scoped: one SiteApp is mounted
 * per document and it must also cover back/forward navigation.
 */
const CLIENT_HEAD_JSON_LD_ID = "vibehub-page-jsonld";
let clientHeadState: ClientHeadState | null = null;
let clientHeadObserver: MutationObserver | null = null;
let clientHeadCleanupQueued = false;

function ownedHeadNode<T extends HTMLElement>(selector: string, key: string, create: () => T): T {
  const nodes = [...document.head.querySelectorAll(selector)];
  let owner = (nodes.find(
    (node) => node instanceof HTMLElement && node.dataset.vibehubHead === key,
  ) || nodes[0]) as T | undefined;
  if (!owner) {
    owner = create();
    document.head.appendChild(owner);
  }
  owner.dataset.vibehubHead = key;
  for (const node of nodes) {
    if (node !== owner) node.remove();
  }
  return owner;
}

function ownedDocumentNode<T extends HTMLElement>(
  selector: string,
  key: string,
  create: () => T,
): T {
  const nodes = [...document.querySelectorAll(selector)];
  let owner = (nodes.find(
    (node) => node instanceof HTMLElement && node.dataset.vibehubHead === key,
  ) || nodes[0]) as T | undefined;
  if (!owner) {
    owner = create();
    document.head.appendChild(owner);
  }
  owner.dataset.vibehubHead = key;
  for (const node of nodes) {
    if (node !== owner) node.remove();
  }
  return owner;
}

function normalizeClientHead(): void {
  if (!clientHeadState || typeof document === "undefined") return;
  const { locale, title, description, paths, jsonLd, type } = clientHeadState;
  const socialCard = socialCardFor(locale);
  const origin = window.location.origin;
  const canonicalPath = locale === "en" ? paths.en : paths.zh;
  const absolute = (path: string): string => new URL(path, `${origin}/`).href;
  const setMeta = (key: string, selector: string, attributes: Record<string, string>) => {
    const node = ownedHeadNode(selector, key, () => document.createElement("meta"));
    Object.entries(attributes).forEach(([name, value]) => {
      if (node.getAttribute(name) !== value) node.setAttribute(name, value);
    });
  };
  const setLink = (key: string, selector: string, attributes: Record<string, string>) => {
    const node = ownedHeadNode(selector, key, () => document.createElement("link"));
    Object.entries(attributes).forEach(([name, value]) => {
      if (node.getAttribute(name) !== value) node.setAttribute(name, value);
    });
  };

  const titleNode = ownedHeadNode("title", "title", () => document.createElement("title"));
  if (titleNode.textContent !== title) titleNode.textContent = title;
  if (document.title !== title) document.title = title;
  setMeta("description", 'meta[name="description"]', { name: "description", content: description });
  setMeta("og-title", 'meta[property="og:title"]', { property: "og:title", content: title });
  setMeta("og-description", 'meta[property="og:description"]', {
    property: "og:description",
    content: description,
  });
  setMeta("og-url", 'meta[property="og:url"]', {
    property: "og:url",
    content: absolute(canonicalPath),
  });
  setMeta("og-type", 'meta[property="og:type"]', { property: "og:type", content: type });
  setMeta("og-site-name", 'meta[property="og:site_name"]', {
    property: "og:site_name",
    content: "VibeHub",
  });
  setMeta("og-locale", 'meta[property="og:locale"]', {
    property: "og:locale",
    content: locale === "en" ? "en_US" : "zh_CN",
  });
  setMeta("og-locale-alternate", 'meta[property="og:locale:alternate"]', {
    property: "og:locale:alternate",
    content: locale === "en" ? "zh_CN" : "en_US",
  });
  setMeta("og-image", 'meta[property="og:image"]', {
    property: "og:image",
    content: absolute(socialCard.path),
  });
  setMeta("og-image-width", 'meta[property="og:image:width"]', {
    property: "og:image:width",
    content: String(socialCard.width),
  });
  setMeta("og-image-height", 'meta[property="og:image:height"]', {
    property: "og:image:height",
    content: String(socialCard.height),
  });
  setMeta("og-image-alt", 'meta[property="og:image:alt"]', {
    property: "og:image:alt",
    content: socialCard.alt,
  });
  setMeta("twitter-card", 'meta[name="twitter:card"]', {
    name: "twitter:card",
    content: "summary_large_image",
  });
  setMeta("twitter-title", 'meta[name="twitter:title"]', { name: "twitter:title", content: title });
  setMeta("twitter-description", 'meta[name="twitter:description"]', {
    name: "twitter:description",
    content: description,
  });
  setMeta("twitter-image", 'meta[name="twitter:image"]', {
    name: "twitter:image",
    content: absolute(socialCard.path),
  });
  setLink("canonical", 'link[rel="canonical"]', {
    rel: "canonical",
    href: absolute(canonicalPath),
  });
  setLink("hreflang-zh", 'link[rel="alternate"][hreflang="zh-CN"]', {
    rel: "alternate",
    hreflang: "zh-CN",
    href: absolute(paths.zh),
  });
  setLink("hreflang-en", 'link[rel="alternate"][hreflang="en-US"]', {
    rel: "alternate",
    hreflang: "en-US",
    href: absolute(paths.en),
  });
  setLink("hreflang-default", 'link[rel="alternate"][hreflang="x-default"]', {
    rel: "alternate",
    hreflang: "x-default",
    href: absolute(paths.en),
  });

  const script = ownedDocumentNode(`script#${CLIENT_HEAD_JSON_LD_ID}`, "jsonld", () => {
    const node = document.createElement("script");
    node.id = CLIENT_HEAD_JSON_LD_ID;
    node.type = "application/ld+json";
    return node;
  });
  script.id = CLIENT_HEAD_JSON_LD_ID;
  script.type = "application/ld+json";
  script.dataset.vibehubHead = "jsonld";
  const jsonText = JSON.stringify(jsonLd).replace(/</g, "\\u003c");
  if (script.textContent !== jsonText) script.textContent = jsonText;
}

function ensureClientHeadObserver(): void {
  if (clientHeadObserver || typeof MutationObserver === "undefined") return;
  clientHeadObserver = new MutationObserver((mutations) => {
    const hasRelevantMutation = mutations.some((mutation) => {
      const target =
        mutation.target?.nodeType === Node.ELEMENT_NODE
          ? mutation.target
          : mutation.target?.parentElement;
      if (target && (target === document.head || document.head.contains(target))) return true;
      return [...mutation.addedNodes].some((node) => {
        if (!(node instanceof Element)) return false;
        return (
          node.matches(`script#${CLIENT_HEAD_JSON_LD_ID}`) ||
          node.querySelector(`script#${CLIENT_HEAD_JSON_LD_ID}`)
        );
      });
    });
    if (!hasRelevantMutation || clientHeadCleanupQueued) return;
    clientHeadCleanupQueued = true;
    queueMicrotask(() => {
      clientHeadCleanupQueued = false;
      normalizeClientHead();
    });
  });
  if (document.head) {
    clientHeadObserver.observe(document.head, {
      childList: true,
      subtree: true,
      characterData: true,
    });
  }
  if (document.body) {
    clientHeadObserver.observe(document.body, {
      childList: true,
    });
  }
}

export function syncClientHead({
  locale,
  title,
  description,
  paths,
  jsonLd,
  type = "website",
}: ClientHeadState): void {
  if (typeof document === "undefined") return;
  clientHeadState = { locale, title, description, paths, jsonLd, type };
  normalizeClientHead();
  ensureClientHeadObserver();
}
