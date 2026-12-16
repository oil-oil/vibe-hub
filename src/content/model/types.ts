/**
 * Catalog contracts shared by build-time validation, server data, client
 * payloads, and the public Agent API.
 *
 * Legacy domain modules do not expose `kind` yet. Source entry types therefore
 * accept an optional kind while resolved entry types make it required.
 */

export type Locale = "zh" | "en";

export const MACRO_IDS = [
  "frontend",
  "backend",
  "product",
  "testing",
  "technology",
  "ai",
  "git",
  "design",
] as const;
export type MacroId = (typeof MACRO_IDS)[number];

export const CATEGORY_IDS = [
  "网页基础",
  "小程序",
  "按钮与链接",
  "表单",
  "内容展示",
  "弹窗与提示",
  "导航",
  "官网区块",
  "页面布局",
  "CSS 布局",
  "文字",
  "外观",
  "动画",
  "鼠标",
  "网络与地址",
  "接口与数据",
  "数据库",
  "后端开发",
  "账号与权限",
  "上线与排错",
  "用户与需求",
  "产品规划",
  "数据与验证",
  "测试",
  "开发工具",
  "技术栈",
  "编程语言",
  "前端框架",
  "CSS 与组件",
  "AI 基础",
  "上下文",
  "请求与输出",
  "Agent 与工具",
  "连接与配置",
  "规则与扩展",
  "权限与运行",
  "性能与成本",
  "Git",
  "设计风格",
  "数据可视化",
  "品牌标识",
  "布光与镜头",
  "材质与肌理",
  "色彩与构图",
] as const;
export type CategoryId = (typeof CATEGORY_IDS)[number];

export type EntryKind = "component" | "concept" | "flow";
export type ConceptDetailKind =
  "foundation-concept" | "testing-delivery-concept" | "technology" | "ai-concept";

export interface UsageItem {
  readonly t: string;
  readonly m: string;
  readonly bad?: boolean;
}

export interface Reference {
  readonly title: string;
  readonly source: string;
  readonly url: string;
  readonly title_en?: string;
}

export interface Distinction {
  readonly label: string;
  readonly text: string;
  readonly targetId?: string;
}

export interface ComparisonDimension {
  readonly label: string;
  readonly current: string;
  readonly other: string;
}

export interface TermComparison {
  readonly title: string;
  readonly decision: string;
  readonly currentLabel: string;
  readonly otherLabel: string;
  readonly otherId?: string;
  readonly dimensions: readonly ComparisonDimension[];
  readonly scenario: {
    readonly title: string;
    readonly text: string;
  };
}

export interface LearningGoal {
  readonly assumes: string;
  readonly outcome: string;
}

export interface PracticeOption {
  readonly id?: string;
  readonly label: string;
  readonly feedback: string;
  readonly correct?: boolean;
  readonly title?: string;
  readonly html?: string;
  readonly ariaLabel?: string;
}

export interface Practice {
  readonly title: string;
  readonly instruction?: string;
  readonly options: readonly PracticeOption[];
  readonly en?: LocalizedPractice;
}

export interface LocalizedPractice {
  readonly title?: string;
  readonly instruction?: string;
  readonly options?: readonly PracticeOption[];
}

export interface InteractivePractice extends Practice {
  readonly className: string;
  readonly pageLabel: string;
  readonly initial: {
    readonly title: string;
    readonly feedback: string;
  };
  readonly en?: {
    readonly title: string;
    readonly instruction: string;
    readonly pageLabel: string;
    readonly initial: {
      readonly title: string;
      readonly feedback: string;
    };
    readonly options: readonly PracticeOption[];
  };
}

export interface AgentPrompt {
  readonly title: string;
  readonly text: string;
  readonly en?: {
    readonly title: string;
    readonly text: string;
  };
}

export interface AnatomyPart {
  readonly key: string;
  readonly cn: string;
  readonly en: string;
  readonly desc: string;
  readonly desc_en?: string;
}

export interface Anatomy {
  readonly demo: string;
  readonly demo_en?: string;
  readonly parts: readonly AnatomyPart[];
}

export interface Variant {
  readonly cn: string;
  readonly en: string;
  readonly demo: string;
  readonly demo_en?: string;
  readonly when: string;
  readonly when_en?: string;
}

export interface HistoryItem {
  readonly year?: string;
  readonly title: string;
  readonly desc: string;
  readonly year_en?: string;
  readonly title_en?: string;
  readonly desc_en?: string;
}

export interface ConceptVisualModule {
  readonly type: "concept-visual";
  readonly title: string;
  readonly visualKind: string;
  readonly example?: InteractiveExample;
}

/** 分步示例的正文归词条所有；渲染器只负责切换和呈现。 */
export interface InteractiveExample {
  readonly label: string;
  readonly steps: readonly {
    readonly id: string;
    readonly label: string;
    readonly demo: string;
    readonly caption: string;
    readonly action?: { readonly label: string; readonly target: string };
  }[];
}

export interface PlainExplanationModule {
  readonly type: "plain-explanation";
  readonly title: string;
  readonly items: readonly {
    readonly title: string;
    readonly text: string;
  }[];
}

export interface BoundaryNoteModule {
  readonly type: "boundary-note";
  readonly title: string;
  readonly text: string;
}

export interface LearningPathModule {
  readonly type: "learning-path";
  readonly title: string;
  readonly ids: readonly string[];
}

export interface AgentSkillGuideContent {
  readonly title?: string;
  readonly install: {
    readonly eyebrow: string;
    readonly title: string;
    readonly lead: string;
    readonly prompt: string;
    readonly sources: readonly string[];
    readonly usagePrompt: string;
    readonly usageNote: string;
    readonly boundary: string;
  };
  readonly value: {
    readonly eyebrow: string;
    readonly title: string;
    readonly lead: string;
    readonly workflow: {
      readonly title: string;
      readonly items: readonly string[];
    };
    readonly knowledge: {
      readonly title: string;
      readonly items: readonly string[];
    };
  };
  readonly creation: {
    readonly eyebrow: string;
    readonly title: string;
    readonly lead: string;
    readonly prompt: string;
    readonly steps: readonly string[];
  };
  readonly test: {
    readonly eyebrow: string;
    readonly title: string;
    readonly lead: string;
    readonly task: string;
    readonly without: string;
    readonly with: string;
    readonly metrics: readonly string[];
    readonly boundary: string;
  };
  readonly practices: {
    readonly eyebrow: string;
    readonly title: string;
    readonly lead: string;
    readonly topics: readonly {
      readonly id: string;
      readonly label: string;
      readonly detail: string;
    }[];
  };
}

export interface AgentSkillGuideModule extends AgentSkillGuideContent {
  readonly type: "agent-skill-guide";
  readonly title: string;
}

export type ConceptModule =
  | ConceptVisualModule
  | PlainExplanationModule
  | BoundaryNoteModule
  | LearningPathModule
  | AgentSkillGuideModule;

export interface FlowStep {
  readonly id: string;
  readonly label: string;
  readonly owner: string;
  readonly detail: string;
}

export interface LocalizedFlowLesson {
  readonly title?: string;
  readonly instruction?: string;
  readonly steps?: readonly FlowStep[];
  readonly focusStepIds?: readonly string[];
  readonly boundary?: string;
  readonly practice?: LocalizedPractice;
  readonly agentPrompt?: string;
}

export interface FlowLesson {
  readonly title: string;
  readonly instruction: string;
  readonly steps: readonly FlowStep[];
  readonly focusStepIds: readonly string[];
  readonly boundary: string;
  readonly practice: Practice;
  readonly agentPrompt: string;
  readonly en: LocalizedFlowLesson;
}

export interface EntryTranslation {
  readonly quote: string;
  readonly tagline: string;
  readonly desc: string;
  readonly demo?: string;
  readonly demoDetail?: string;
  readonly prompt?: string;
  readonly use?: readonly UsageItem[];
  readonly dont?: readonly UsageItem[];
  readonly principles?: readonly UsageItem[];
  readonly scenes?: readonly string[];
  readonly sceneUI?: readonly string[];
  readonly learning?: LearningGoal;
  readonly modules?: readonly ConceptModule[];
  readonly distinctions?: readonly Distinction[];
  readonly comparison?: TermComparison;
  readonly anatomy?: {
    readonly demo?: string;
    readonly parts?: readonly {
      readonly label?: string;
      readonly desc?: string;
    }[];
  };
  readonly variants?: readonly {
    readonly label?: string;
    readonly demo: string;
    readonly when: string;
  }[];
  readonly history?: readonly {
    readonly year?: string;
    readonly title: string;
    readonly desc: string;
  }[];
  readonly lessonPractice?: LocalizedPractice;
  readonly lessonAgentPrompt?: {
    readonly title: string;
    readonly text: string;
  };
  readonly guide?: AgentSkillGuideContent;
}

export interface BaseSourceEntry {
  readonly id: string;
  readonly name: string;
  readonly cn: string;
  readonly cat: string;
  readonly tagline: string;
  readonly desc: string;
  readonly demo: string;
  readonly en: EntryTranslation;
  readonly quote: string;
  readonly aliases?: readonly string[];
  readonly references?: readonly Reference[];
  readonly distinctions?: readonly Distinction[];
  readonly comparison?: TermComparison;
  readonly prerequisites?: readonly string[];
  readonly learning?: LearningGoal;
  readonly lessonPractice?: Practice;
  readonly lessonAgentPrompt?: AgentPrompt;
}

export interface ComponentSourceEntry extends BaseSourceEntry {
  readonly kind?: "component";
  readonly detailKind?: never;
  readonly detailTemplate?: never;
  readonly use?: readonly UsageItem[];
  readonly dont?: readonly UsageItem[];
  readonly scenes?: readonly string[];
  readonly sceneUI?: readonly string[];
  readonly sceneUI_en?: readonly string[];
  readonly anatomy?: Anatomy;
  readonly variants?: readonly Variant[];
  readonly principles?: readonly UsageItem[];
  readonly history?: readonly HistoryItem[];
  readonly demoDetail?: string;
  readonly prompt?: string;
  readonly prompt_en?: string;
  readonly promptTitle?: string;
  readonly promptTitle_en?: string;
  readonly promptPlacement?: string;
  readonly promptKind?: string;
  readonly omitUsage?: boolean;
  readonly practice?: InteractivePractice;
}

export interface ConceptSourceEntry extends BaseSourceEntry {
  readonly kind?: "concept";
  readonly detailKind: ConceptDetailKind;
  readonly detailTemplate?: never;
  readonly modules: readonly ConceptModule[];
}

export interface FlowSourceEntry extends BaseSourceEntry {
  readonly kind?: "flow";
  readonly detailTemplate: "flow";
  readonly detailKind?: never;
  readonly flowLesson: FlowLesson;
  readonly use?: readonly UsageItem[];
  readonly dont?: readonly UsageItem[];
  readonly scenes?: readonly string[];
  readonly sceneUI?: readonly string[];
  readonly sceneUI_en?: readonly string[];
  readonly anatomy?: Anatomy;
  readonly variants?: readonly Variant[];
  readonly demoDetail?: string;
  readonly omitUsage?: boolean;
}

export type CatalogSourceEntry = ComponentSourceEntry | ConceptSourceEntry | FlowSourceEntry;

export interface ComponentEntry extends ComponentSourceEntry {
  readonly kind: "component";
  readonly cat: CategoryId;
}

export interface ConceptEntry extends ConceptSourceEntry {
  readonly kind: "concept";
  readonly cat: CategoryId;
}

export interface FlowEntry extends FlowSourceEntry {
  readonly kind: "flow";
  readonly cat: CategoryId;
}

export type ResolvedCatalogEntry = ComponentEntry | ConceptEntry | FlowEntry;

export interface LocalizedAnatomyPart extends AnatomyPart {
  readonly label?: string;
  readonly secondaryLabel?: string;
}

export interface LocalizedAnatomy extends Omit<Anatomy, "parts"> {
  readonly parts: readonly LocalizedAnatomyPart[];
}

export interface LocalizedVariant extends Variant {
  readonly label?: string;
  readonly secondaryLabel?: string;
}

export interface LocalizedComponentEntry extends Omit<ComponentEntry, "anatomy" | "variants"> {
  readonly anatomy?: LocalizedAnatomy;
  readonly variants?: readonly LocalizedVariant[];
}

export type LocalizedConceptEntry = ConceptEntry;

export interface LocalizedFlowEntry extends Omit<FlowEntry, "anatomy" | "variants"> {
  readonly anatomy?: LocalizedAnatomy;
  readonly variants?: readonly LocalizedVariant[];
}

export type LocalizedEntry = LocalizedComponentEntry | LocalizedConceptEntry | LocalizedFlowEntry;

export interface CatalogListItem {
  readonly searchOutcome?: string;
  readonly id: string;
  readonly name: string;
  readonly cn: string;
  readonly cat: CategoryId;
  readonly tagline: string;
  readonly desc: string;
  readonly demo: string;
  readonly quote: string;
  readonly aliases?: readonly string[];
  readonly distinctions?: readonly Distinction[];
  readonly prerequisites?: readonly string[];
  readonly learning?: LearningGoal;
  readonly omitUsage?: boolean;
  readonly detailKind?: ConceptDetailKind;
  readonly detailTemplate?: "flow";
  readonly en: Pick<EntryTranslation, "quote" | "tagline" | "desc"> &
    Partial<Pick<EntryTranslation, "demo">>;
}

export type CatalogDetail = Partial<
  Pick<
    ComponentSourceEntry,
    | "learning"
    | "sceneUI"
    | "sceneUI_en"
    | "anatomy"
    | "variants"
    | "use"
    | "dont"
    | "principles"
    | "history"
    | "demoDetail"
    | "prompt"
    | "prompt_en"
    | "promptTitle"
    | "promptTitle_en"
    | "promptPlacement"
    | "promptKind"
    | "references"
    | "scenes"
    | "practice"
    | "comparison"
  >
> & {
  readonly modules?: readonly ConceptModule[];
  readonly lessonPractice?: Practice;
  readonly lessonAgentPrompt?: AgentPrompt;
  readonly flowLesson?: FlowLesson;
  readonly en?: Partial<EntryTranslation>;
  readonly usageMocks?: Readonly<Record<string, string>>;
};

export interface DetailPayload {
  readonly __formatVersion: 2;
  readonly __revision: string;
  readonly __entryId: string;
  readonly entry: CatalogDetail;
}

export interface AgentPracticeOption {
  readonly label: string;
  readonly title?: string;
  readonly feedback: string;
  readonly correct: boolean;
}

export interface AgentPractice {
  readonly title: string;
  readonly instruction?: string;
  readonly options: readonly AgentPracticeOption[];
}

export interface AgentLessonSummary {
  readonly id: string;
  readonly title: string;
  readonly secondaryTitle: string | null;
  readonly category: string;
  readonly macroCategory: string | null;
  readonly tagline: string;
  readonly aliases: readonly string[];
  readonly path: string;
  readonly url: string;
  readonly learningOutcome: string | null;
  readonly prerequisites: readonly string[];
}

export interface AgentLesson extends AgentLessonSummary {
  readonly description: string;
  readonly learning: LearningGoal | null;
  readonly distinctions: readonly {
    readonly label: string;
    readonly explanation: string;
    readonly target?: {
      readonly id: string;
      readonly title: string;
      readonly url: string;
    };
  }[];
  readonly prerequisiteLessons: readonly {
    readonly id: string;
    readonly title: string;
    readonly url: string;
  }[];
  readonly usage: {
    readonly use: readonly string[];
    readonly avoid: readonly string[];
    readonly scenarios: readonly string[];
  };
  readonly explanation: readonly {
    readonly title: string;
    readonly text: string;
  }[];
  readonly boundary: string | null;
  readonly flowLesson: {
    readonly title: string;
    readonly steps: readonly (FlowStep & { readonly focused: boolean })[];
    readonly boundary: string;
    readonly practice: AgentPractice | null;
    readonly agentPrompt: string;
  } | null;
  readonly lessonPractice: AgentPractice | null;
  readonly agentPrompt: string | null;
  readonly nextLessons: readonly {
    readonly id: string;
    readonly title: string;
    readonly url: string;
  }[];
  readonly relatedLessons: readonly {
    readonly id: string;
    readonly title: string;
    readonly url: string;
  }[];
  readonly visualCapabilities: readonly string[];
  readonly references: readonly {
    readonly title: string;
    readonly source: string;
    readonly url: string;
  }[];
}

export interface AgentJourneySummary {
  readonly id: string;
  readonly title: string;
  readonly outcome: string;
  readonly intentExamples: readonly string[];
  readonly stageCount: number;
}

export interface AgentJourney extends AgentJourneySummary {
  readonly stages: readonly {
    readonly id: string;
    readonly order: number;
    readonly title: string;
    readonly action: string;
    readonly evidence: string;
    readonly optionalWhen: string | null;
    readonly lessons: readonly {
      readonly id: string;
      readonly title: string;
      readonly url: string;
      readonly tagline: string;
    }[];
  }[];
}
