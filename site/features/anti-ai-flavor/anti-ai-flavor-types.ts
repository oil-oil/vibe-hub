import type { AppLocale } from "../../app-types";

export type WritingCategoryId = "zh" | "en";
export type InterfaceCategoryId = "ui" | "ux";
export type CategoryId = WritingCategoryId | InterfaceCategoryId;

export type WritingPreviewKind =
  | "catch"
  | "verbs"
  | "quotes"
  | "metaphor"
  | "elevate"
  | "engineering"
  | "validate"
  | "contrast"
  | "conclusion"
  | "fragmented-bullets"
  | "invite"
  | "plain-talk"
  | "phantom-faq"
  | "solemn-fillers"
  | "filler-adverbs"
  | "personification"
  | "hype-buzzwords"
  | "press-release"
  | "translationese"
  | "guarantees"
  | "unnamed-authority"
  | "abstract"
  | "delve"
  | "landscape"
  | "opening"
  | "not-just-en"
  | "em-dash-triads"
  | "boosted-adjectives"
  | "essay-transitions"
  | "backtick-plurals"
  | "hype-buzzwords-en"
  | "press-release-en"
  | "stacked-hedges-en"
  | "unsourced-claims-en"
  | "chat-pleasantries-en";

export type MarketingPreviewKind = "centered" | "three-cards" | "glow" | "heavy-headline" | "emoji";

export type InterfacePreviewKind =
  | "rounded"
  | "divider-everywhere"
  | "left-border-callouts"
  | "motion"
  | "responsive"
  | "sidebar-copy"
  | "naming-drift"
  | "inert"
  | "icon-maze";

export type PreviewKind = WritingPreviewKind | MarketingPreviewKind | InterfacePreviewKind;

interface FlavorEntryBase {
  readonly id: string;
  readonly title: string;
  readonly name: string;
  readonly request: string;
  readonly quote: string;
  readonly better?: string;
  readonly tagline: string;
  readonly why: string;
  readonly examples: readonly string[];
  readonly normal: string;
  readonly avoid: string;
  readonly prompt: string;
  readonly related: readonly string[];
}

export type WritingFlavorEntry = FlavorEntryBase & {
  readonly category: WritingCategoryId;
  readonly preview: WritingPreviewKind;
  readonly better: string;
};

export type InterfaceFlavorEntry = FlavorEntryBase & {
  readonly category: InterfaceCategoryId;
  readonly preview: MarketingPreviewKind | InterfacePreviewKind;
};

export type FlavorEntry = WritingFlavorEntry | InterfaceFlavorEntry;

export interface FlavorPageCopy {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly boundary: string;
  readonly items: string;
  readonly back: string;
  readonly quote: string;
  readonly why: string;
  readonly examples: string;
  readonly boundaryTitle: string;
  readonly avoid: string;
  readonly prompt: string;
  readonly related: string;
  readonly writingVisual: string;
  readonly interfaceVisual: string;
  readonly before: string;
  readonly feedback: string;
  readonly after: string;
  readonly copyMarkdown: string;
  readonly copied: string;
  readonly prevEntry: string;
  readonly nextEntry: string;
  readonly copyPrompt: string;
}

export type FlavorRelatedLabels = Readonly<Record<AppLocale, Readonly<Record<string, string>>>>;
