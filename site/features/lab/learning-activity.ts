export const LEARNING_MODULES = {
  observe: {
    label: "看差异",
    description: "比较两种做法",
  },
  prioritize: {
    label: "定下第一眼",
    description: "选择页面重点",
  },
  tune: {
    label: "自己调整",
    description: "控制差别程度",
  },
  verify: {
    label: "离开参数检查",
    description: "确认实际感受",
  },
} as const;
export type LearningModuleId = keyof typeof LEARNING_MODULES;
export type LearningFocus = keyof typeof FOCUS_COPY;
export type LearningPriority = keyof typeof PRIORITIES;
export type LearningCheck = keyof typeof VERIFY_ITEMS;
export interface LearningSpec {
  readonly v: 1;
  readonly goal: string;
  readonly context: string;
  readonly focus: LearningFocus;
  readonly modules: readonly LearningModuleId[];
}
export interface LearningControls {
  readonly title: number;
  readonly spacing: number;
  readonly quiet: number;
}
export interface LearningResult {
  readonly choice: "a" | "b";
  readonly priority: LearningPriority;
  readonly controls: LearningControls;
  readonly checks: readonly LearningCheck[];
}
type UnknownRecord = Record<string, unknown>;

export const DEFAULT_SPEC: LearningSpec = {
  v: 1,
  goal: "让产品首页更有高级感",
  context: "准备上线的 AI 产品首页",
  focus: "hierarchy",
  modules: ["observe", "prioritize", "tune", "verify"],
};

export const DEFAULT_CONTROLS = {
  title: 72,
  spacing: 62,
  quiet: 68,
};

export const PRIORITIES = {
  value: {
    label: "先看懂它能做什么",
    shortLabel: "产品价值",
    description: "让主标题和一句说明先被看到。",
  },
  action: {
    label: "先开始体验",
    shortLabel: "开始使用",
    description: "让主要按钮成为最明确的下一步。",
  },
  proof: {
    label: "先确认它是否可信",
    shortLabel: "使用证明",
    description: "让使用人数和评价更容易被注意到。",
  },
};

export const VERIFY_ITEMS = {
  firstLook: "第一眼能找到最重要的信息",
  nextAction: "知道接下来应该点哪里",
  noCompetition: "说明文字没有和重点抢注意力",
};

export const FOCUS_COPY = {
  hierarchy: {
    name: "视觉层级",
    insight: "页面不需要每一处都醒目，只要让人知道应该先看哪里。",
  },
  spacing: {
    name: "间距节奏",
    insight: "相关内容靠近一些，不同内容拉开一些，页面关系就会更清楚。",
  },
  contrast: {
    name: "对比关系",
    insight: "重要信息和次要信息有足够差别，重点才会自然出现。",
  },
};

export const LEARNING_ACTIVITY_EN = {
  modules: {
    observe: {
      label: "Compare",
      description: "Compare two approaches",
    },
    prioritize: {
      label: "Choose the first impression",
      description: "Decide what matters most",
    },
    tune: {
      label: "Adjust it",
      description: "Control how strong the contrast feels",
    },
    verify: {
      label: "Check the page",
      description: "Judge the result without looking at settings",
    },
  },
  defaultSpec: {
    ...DEFAULT_SPEC,
    goal: "Make the product homepage feel more polished",
    context: "An AI product homepage that is almost ready to launch",
  },
  priorities: {
    value: {
      label: "Understand what the product does first",
      shortLabel: "Product value",
      description: "Make the main heading and one supporting sentence stand out first.",
    },
    action: {
      label: "Start trying it first",
      shortLabel: "Get started",
      description: "Make the primary button the clearest next step.",
    },
    proof: {
      label: "See whether it is trustworthy first",
      shortLabel: "Proof",
      description: "Make usage numbers and ratings easier to notice.",
    },
  },
  verifyItems: {
    firstLook: "The most important information is clear at first glance",
    nextAction: "The next action is easy to find",
    noCompetition: "Supporting text does not compete with the main point",
  },
  focus: {
    hierarchy: {
      name: "visual hierarchy",
      insight:
        "Not everything needs to stand out. The page only needs to make the reading order clear.",
    },
    spacing: {
      name: "spacing rhythm",
      insight:
        "Keep related content closer and separate unrelated content so the page structure is easier to read.",
    },
    contrast: {
      name: "contrast",
      insight:
        "The main point becomes clear when important and supporting information look meaningfully different.",
    },
  },
};

export function getLearningActivityCopy(locale: string = "zh") {
  if (locale === "en") return LEARNING_ACTIVITY_EN;
  return {
    modules: LEARNING_MODULES,
    defaultSpec: DEFAULT_SPEC,
    priorities: PRIORITIES,
    verifyItems: VERIFY_ITEMS,
    focus: FOCUS_COPY,
  };
}

function safeText(value: unknown, fallback: string, maxLength: number): string {
  if (typeof value !== "string") return fallback;
  const text = value.trim().replace(/\s+/g, " ");
  return text ? text.slice(0, maxLength) : fallback;
}

function safeControl(value: unknown, fallback: number): number {
  const number = Number(value);
  return Number.isFinite(number) ? Math.min(100, Math.max(0, number)) : fallback;
}

function safeModules(value: unknown): LearningModuleId[] {
  if (!Array.isArray(value)) return [...DEFAULT_SPEC.modules];
  const modules = [...new Set(value)]
    .filter(
      (moduleId): moduleId is LearningModuleId =>
        typeof moduleId === "string" && Object.hasOwn(LEARNING_MODULES, moduleId),
    )
    .slice(0, 6);
  return modules.length ? modules : [...DEFAULT_SPEC.modules];
}

export function normalizeSpec(
  value: UnknownRecord | null | undefined,
  locale: string = "zh",
): LearningSpec {
  const copy = getLearningActivityCopy(locale);
  const defaultSpec = copy.defaultSpec;
  const focus: LearningFocus =
    typeof value?.focus === "string" && Object.hasOwn(FOCUS_COPY, value.focus)
      ? (value.focus as LearningFocus)
      : DEFAULT_SPEC.focus;
  return {
    v: 1,
    goal: safeText(value?.goal, defaultSpec.goal, 80),
    context: safeText(value?.context, defaultSpec.context, 100),
    focus,
    modules: safeModules(value?.modules),
  };
}

export function normalizeResult(value: UnknownRecord | null | undefined): LearningResult | null {
  if (!value || (value.choice !== "a" && value.choice !== "b")) return null;
  const priority =
    typeof value.priority === "string" && Object.hasOwn(PRIORITIES, value.priority)
      ? (value.priority as LearningPriority)
      : "value";
  const checks = Array.isArray(value.checks)
    ? value.checks.filter(
        (itemId): itemId is LearningCheck =>
          typeof itemId === "string" && Object.hasOwn(VERIFY_ITEMS, itemId),
      )
    : Object.keys(VERIFY_ITEMS);

  return {
    choice: value.choice,
    priority,
    controls: {
      title: safeControl(
        isRecord(value.controls) ? value.controls.title : undefined,
        DEFAULT_CONTROLS.title,
      ),
      spacing: safeControl(
        isRecord(value.controls) ? value.controls.spacing : undefined,
        DEFAULT_CONTROLS.spacing,
      ),
      quiet: safeControl(
        isRecord(value.controls) ? value.controls.quiet : undefined,
        DEFAULT_CONTROLS.quiet,
      ),
    },
    checks: [...new Set(checks)] as LearningCheck[],
  };
}

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null;
}

export function createResultText(
  spec: LearningSpec,
  choice: "a" | "b",
  priority: LearningPriority,
  controls: LearningControls,
  locale: string = "zh",
): string {
  const copy = getLearningActivityCopy(locale);
  const focus = copy.focus[spec.focus] || copy.focus.hierarchy;
  const priorityCopy = copy.priorities[priority] || copy.priorities.value;
  if (locale === "en") {
    const direction =
      choice === "a"
        ? "Keep the content at a similar level of emphasis because its priorities are similar."
        : "Emphasize one main point first, then let supporting text and secondary actions recede.";
    const tuning =
      choice === "b"
        ? `Adjustment guide: emphasis ${controls.title}/100, spacing ${controls.spacing}/100, supporting information reduction ${controls.quiet}/100.`
        : "Keep the information compact and parallel; there is no need to create an extra focal point.";

    return [
      `I’m working on ${spec.context} and want to ${spec.goal.replace(/^Make /, "make ")}.`,
      `At first glance, lead with “${priorityCopy.shortLabel}.” ${direction}`,
      `This pass focuses on ${focus.name}: ${focus.insight}`,
      tuning,
      "Please update the current page in this direction. Then check what stands out first and whether the next action is clear.",
    ].join("\n");
  }
  const direction =
    choice === "a"
      ? "不同内容可以保持接近的强调程度，因为它们的优先级差不多。"
      : "先突出一个重点，再让说明和次要操作退后。";
  const tuning =
    choice === "b"
      ? `调整参考：重点 ${controls.title}/100，留白 ${controls.spacing}/100，次要信息弱化 ${controls.quiet}/100。`
      : "保留紧凑、平行的信息结构，不需要额外制造一个重点。";

  return [
    `我正在调整「${spec.context}」，希望${spec.goal}。`,
    `第一眼先让人看到「${priorityCopy.shortLabel}」。${direction}`,
    `这次主要调整${focus.name}：${focus.insight}`,
    tuning,
    "请先按这个方向修改当前页面。改完以后，再检查第一眼看到了什么、下一步是否明确。",
  ].join("\n");
}
