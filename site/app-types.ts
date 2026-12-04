import type { CSSProperties, Dispatch, MutableRefObject, SetStateAction } from "react";
import type {
  AgentPrompt,
  Anatomy,
  ConceptModule,
  Distinction,
  EntryTranslation,
  FlowLesson,
  HistoryItem,
  InteractivePractice,
  LearningGoal,
  LocalizedEntry,
  LocalizedFlowLesson,
  Reference,
  UsageItem,
  Variant,
  TermComparison,
} from "../src/content/model/types.ts";
import type { PracticeQuestion } from "./catalog/practice-model.ts";

export type AppLocale = "zh" | "en";
export type SpecialPage =
  "skill" | "lab" | "practice" | "anti-ai-flavor" | "favorites" | "changelog";
export type CssVariables = CSSProperties & Record<`--${string}`, string | number>;
export type UiStrings = (typeof import("./i18n"))["STR"][AppLocale];
export type EntryField = "tagline" | "desc" | "use" | "dont" | "principles" | "scenes";

/** Hydrated client catalog entry used by the long-lived shell. */
export interface AppEntry {
  readonly id: string;
  readonly name: string;
  readonly cn: string;
  readonly cat: string;
  readonly tagline: string;
  readonly desc: string;
  readonly demo: string;
  readonly quote: string;
  readonly en: EntryTranslation & {
    readonly flowLesson?: FlowLesson;
  };
  readonly aliases: readonly string[];
  readonly prerequisites: readonly string[];
  readonly distinctions: readonly Distinction[];
  readonly comparison?: TermComparison;
  readonly references: readonly Reference[];
  readonly detailKind?: string;
  readonly detailTemplate?: "flow";
  readonly flowLesson?: FlowLesson;
  readonly demoDetail?: string;
  readonly use: readonly UsageItem[];
  readonly dont: readonly UsageItem[];
  readonly principles: readonly UsageItem[];
  readonly history?: readonly HistoryItem[];
  readonly anatomy?: Anatomy;
  readonly variants?: readonly Variant[];
  readonly scenes: readonly string[];
  readonly sceneUI: readonly string[];
  readonly sceneUI_en?: readonly string[];
  readonly prompt?: string;
  readonly prompt_en?: string;
  readonly promptTitle?: string;
  readonly promptTitle_en?: string;
  readonly promptPlacement?: string;
  readonly promptKind?: string;
  readonly omitUsage?: boolean;
  readonly practice?: InteractivePractice;
  readonly usageMocks?: Readonly<Record<string, string>>;
  readonly learning?: LearningGoal;
  readonly modules?: readonly ConceptModule[];
  readonly lessonPractice?: InteractivePractice;
  readonly lessonAgentPrompt?: AgentPrompt;
}

export interface EntryDisplayName {
  readonly main: string;
  readonly sub: string;
}

export type EntryNameSource = Pick<AppEntry, "cn" | "name">;
export type EntryNameResolver = (entry: EntryNameSource) => EntryDisplayName;
export type TranslateItem = {
  (entry: AppEntry, field: "use" | "dont" | "principles", index: number): UsageItem;
  (entry: AppEntry, field: "scenes", index: number): string;
};

export type StylePackApi = typeof import("./styles/style-packs");

export interface ClientHeadState {
  readonly locale: AppLocale;
  readonly title: string;
  readonly description: string;
  readonly paths: Record<AppLocale, string>;
  readonly jsonLd: object;
  readonly type: string;
}

export interface ToastApi {
  show(text: string): void;
}

export interface Toast {
  readonly id: string;
  readonly text: string;
  readonly leaving: boolean;
}

export interface SiteAppProps {
  readonly locale?: AppLocale | string;
  readonly initialId?: string | null;
  readonly initialEntry?: AppEntry | LocalizedEntry | null;
  readonly initialTab?: string | null;
  readonly initialQuery?: string;
  readonly initialSpecialPage?: SpecialPage | null;
  readonly initialPracticeQuestions?: readonly PracticeQuestion[];
  readonly initialEmbed?: boolean;
  readonly initialStylePacks?: readonly string[];
}

export interface DetailMarkdownOptions {
  readonly flowLesson?: FlowLesson | LocalizedFlowLesson | null;
  readonly isEn?: boolean;
}

export interface CatalogCardProps {
  readonly entry: AppEntry;
  readonly main: string;
  readonly sub: string;
  readonly tagline: string;
  readonly quote: string | undefined;
  readonly demoHtml: string;
  readonly detailHref: string;
  readonly detailLabel: string;
  readonly favorite?: boolean;
  readonly favoriteLabel?: string;
  readonly onToggleFavorite?: (id: string) => void;
}

export interface ToastHostProps {
  readonly apiRef: MutableRefObject<ToastApi | null>;
}

export type StringSetter = Dispatch<SetStateAction<string>>;
