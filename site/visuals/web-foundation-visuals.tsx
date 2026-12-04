"use client";

import type { ComponentType } from "react";
import type { WebFoundationVisualId } from "./web-foundation-visual-ids";
import {
  FaviconVisual,
  TitleTagVisual,
  PageMetadataVisual,
  OpenGraphVisual,
  AppIconVisual,
  WebAppManifestVisual,
  LogoVisual,
} from "./web-foundations/identity-metadata-visuals";
import {
  NotFoundVisual,
  CacheVisual,
  XmlSitemapVisual,
  RobotsTxtVisual,
  CanonicalUrlVisual,
  WebHostingVisual,
  CssVisual,
  DomVisual,
  BrowserDevtoolsVisual,
  CookieVisual,
} from "./web-foundations/routing-browser-visuals";
import {
  CrudVisual,
  FieldVisual,
  DataTypeVisual,
  SortVisual,
  ImportExportVisual,
  PlaceholderVisual,
  UndoVisual,
} from "./web-foundations/data-interaction-visuals";
import {
  ApiKeyVisual,
  PromptVisual,
  WireframeVisual,
  ContrastVisual,
  VisualHierarchyVisual,
  MoodboardVisual,
  AccessibilityVisual,
} from "./web-foundations/design-prompt-visuals";
import {
  HttpStatusCodeVisual,
  StackTraceVisual,
  TimeoutVisual,
  NodeJsVisual,
} from "./web-foundations/network-runtime-visuals";
import {
  DependencyVisual,
  SemanticVersioningVisual,
  IpAddressVisual,
  WebSocketVisual,
} from "./web-foundations/package-protocol-visuals";
import {
  RegexVisual,
  KeyframeVisual,
  PrefersReducedMotionVisual,
  SemanticHtmlVisual,
} from "./web-foundations/code-motion-visuals";

export const WEB_FOUNDATION_VISUALS = {
  wireframe: WireframeVisual,
  contrast: ContrastVisual,
  "visual-hierarchy": VisualHierarchyVisual,
  moodboard: MoodboardVisual,
  accessibility: AccessibilityVisual,
  sort: SortVisual,
  "import-export": ImportExportVisual,
  placeholder: PlaceholderVisual,
  undo: UndoVisual,
  "api-key": ApiKeyVisual,
  prompt: PromptVisual,
  crud: CrudVisual,
  field: FieldVisual,
  "data-type": DataTypeVisual,
  favicon: FaviconVisual,
  "title-tag": TitleTagVisual,
  "page-metadata": PageMetadataVisual,
  "open-graph": OpenGraphVisual,
  "app-icon": AppIconVisual,
  "web-app-manifest": WebAppManifestVisual,
  logo: LogoVisual,
  "not-found-page": NotFoundVisual,
  cache: CacheVisual,
  "xml-sitemap": XmlSitemapVisual,
  "robots-txt": RobotsTxtVisual,
  "canonical-url": CanonicalUrlVisual,
  "web-hosting": WebHostingVisual,
  "http-status-code": HttpStatusCodeVisual,
  "ip-address": IpAddressVisual,
  websocket: WebSocketVisual,
  regex: RegexVisual,
  keyframe: KeyframeVisual,
  "prefers-reduced-motion": PrefersReducedMotionVisual,
  "semantic-html": SemanticHtmlVisual,
  "stack-trace": StackTraceVisual,
  "node-js": NodeJsVisual,
  dependency: DependencyVisual,
  "semantic-versioning": SemanticVersioningVisual,
  timeout: TimeoutVisual,
  css: CssVisual,
  dom: DomVisual,
  "browser-devtools": BrowserDevtoolsVisual,
  cookie: CookieVisual,
} as const satisfies Record<WebFoundationVisualId, ComponentType>;

export default function WebFoundationVisual({ kind }: { kind: string }) {
  const Component = WEB_FOUNDATION_VISUALS[kind as keyof typeof WEB_FOUNDATION_VISUALS];
  return Component ? <Component /> : null;
}
