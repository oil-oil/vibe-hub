interface MarkdownFlowStep {
  readonly id: string;
  readonly label: string;
  readonly owner?: string;
  readonly detail?: string;
}
interface MarkdownPractice {
  readonly title?: string;
  readonly options?: readonly { readonly label: string }[];
}
interface MarkdownFlowLesson {
  readonly title?: string;
  readonly instruction?: string;
  readonly focusStepIds?: readonly string[];
  readonly steps?: readonly MarkdownFlowStep[];
  readonly boundary?:
    | string
    | {
        readonly title?: string;
        readonly detail?: string;
        readonly text?: string;
        readonly label?: string;
      };
  readonly practice?: MarkdownPractice;
  readonly agentPrompt?: string;
}

function quoteMarkdown(text: string): string {
  return String(text || "")
    .split("\n")
    .map((line) => `> ${line}`)
    .join("\n");
}

function boundaryMarkdown(boundary: MarkdownFlowLesson["boundary"], isEn: boolean): string {
  if (!boundary) return "";
  if (typeof boundary === "string") {
    return `> **${isEn ? "Important boundary" : "重要边界"}**\n${quoteMarkdown(boundary)}`;
  }

  const title = boundary.title || (isEn ? "Important boundary" : "重要边界");
  const detail = boundary.detail || boundary.text || boundary.label;
  return [title ? `> **${title}**` : "", detail ? quoteMarkdown(detail) : ""]
    .filter(Boolean)
    .join("\n");
}

export function flowLessonMarkdown(
  lesson: MarkdownFlowLesson | null | undefined,
  isEn: boolean = false,
): string {
  if (!lesson) return "";

  const focusIds = new Set(lesson.focusStepIds || []);
  const steps = (lesson.steps || []).map((step, index) => {
    const owner = step.owner || "";
    const focus = focusIds.has(step.id) ? (isEn ? "Focus" : "本页重点") : "";
    const meta = [owner, focus].filter(Boolean).join(isEn ? " · " : " · ");
    const detail = step.detail ? `${isEn ? ": " : "："}${step.detail}` : "";
    return `${index + 1}. **${step.label}**${meta ? `${isEn ? " (" : "（"}${meta}${isEn ? ")" : "）"}` : ""}${detail}`;
  });

  const practice = lesson.practice;
  const practiceOptions = (practice?.options || []).map(
    (option, index) => `${index + 1}. ${option.label}`,
  );

  return [
    lesson.title ? `## ${lesson.title}` : "",
    lesson.instruction || "",
    steps.length ? `### ${isEn ? "Flow steps" : "流程步骤"}\n${steps.join("\n")}` : "",
    boundaryMarkdown(lesson.boundary, isEn),
    practice
      ? [
          `## ${isEn ? "Quick check" : "选择题"}`,
          practice.title ? `### ${practice.title}` : "",
          practiceOptions.join("\n"),
        ]
          .filter(Boolean)
          .join("\n\n")
      : "",
    lesson.agentPrompt
      ? [
          `## ${isEn ? "You can say this to an AI Agent" : "你可以这样告诉 AI Agent"}`,
          quoteMarkdown(lesson.agentPrompt),
        ].join("\n\n")
      : "",
  ]
    .filter(Boolean)
    .join("\n\n");
}
