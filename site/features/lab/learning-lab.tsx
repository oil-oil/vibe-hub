"use client";

import { useEffect, useMemo, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import {
  createResultText,
  DEFAULT_CONTROLS,
  getLearningActivityCopy,
  normalizeResult,
  normalizeSpec,
} from "./learning-activity.ts";
import type {
  LearningCheck,
  LearningControls,
  LearningModuleId,
  LearningPriority,
  LearningResult,
  LearningSpec,
} from "./learning-activity.ts";

type Locale = "zh" | "en";
type LabCopy = typeof LAB_COPY.zh;
type ActivityCopy = ReturnType<typeof getLearningActivityCopy>;
type CssVariables = CSSProperties & Record<`--${string}`, string>;

const LAB_COPY = {
  zh: {
    preview: "页面预览",
    currentPriority: "当前重点 · ",
    emphasizeOne: "先突出一个重点",
    competingContent: "内容差不多抢眼",
    examplePage: "示例页面",
    previewNavAria: "示例页面导航",
    nav: ["产品", "案例", "价格"],
    login: "登录",
    creator: "为独立创作者准备",
    productTitle: (
      <>
        把想法变成
        <br />
        可以分享的作品
      </>
    ),
    productDescription: "从第一张画布到最终发布，把创作过程放进一个安静、顺手的工作空间。",
    startFree: "免费开始",
    seeWork: "看看作品",
    creators: "位创作者正在使用",
    rating: "用户评分",
    springNotes: "春日笔记",
    breadcrumbAria: "面包屑",
    lab: "组合练习",
    generated: "Agent 组合了 ",
    interactions: " 个互动",
    combinedCase: "组合案例 · ",
    intro: "先比较做法，再决定第一眼要看到什么。调整完成以后，离开参数检查一次真实感受。",
    routeAria: "练习步骤",
    stageAria: "组合互动练习",
    practicing: "正在练习 · ",
    stageTitle: "先让首页说清楚一件事",
    restart: "重来一次",
    choicesAria: "选择页面方案",
    optionA: "方案 A",
    optionATitle: "内容差不多抢眼",
    optionADescription: "标题、说明和按钮保持接近的强调程度。",
    optionB: "方案 B",
    optionBTitle: "先突出一个重点",
    optionBDescription: "让主标题和主要操作先被看到。",
    compareInstruction: "切换两个方案看完效果，再选择更适合当前页面的方向。",
    chooseDirection: "选择这个方向",
    insightPrefix: "你刚才看到的是",
    sentenceEnd: "。",
    priorityAria: "选择页面重点",
    priorityStep: "接着决定",
    priorityTitle: "别人打开页面时，第一眼应该知道什么？",
    priorityDescription: "没有标准答案，只看这个页面现在最需要完成什么。",
    tuningAria: "调整页面表现",
    tuningStep: "然后自己调",
    tuningTitle: "把重点做到刚刚好",
    tuningDescription: "拖动三项，直接看页面里的阅读顺序怎么变化。",
    startCheck: "调好了，开始检查",
    titleControl: "主标题更明显",
    spacingControl: "内容之间更松",
    quietControl: "说明文字更安静",
    verifyAria: "检查调整结果",
    verifyStep: "最后检查",
    verifyTitle: "先别看参数，只看页面",
    verifyDescription: "下面三句话都符合你的真实感受，再把结果交给 Agent。",
    checked: "这次调整已经通过你的检查。",
    unchecked: "按你看到的结果选择，不需要勉强全部通过。",
    prepareRequest: "整理成修改要求",
    complete: "这次练习已经完成",
    resultTitle: "现在可以让 Agent 修改真实页面了",
    resultDescription: "页面会把你的选择、调整幅度和检查结果一起带回去。",
    copied: "已复制",
    copyRequest: "复制修改要求",
    copyExercise: "复制这个练习",
  },
  en: {
    preview: "Page preview",
    currentPriority: "Current priority · ",
    emphasizeOne: "Lead with one main point",
    competingContent: "Everything competes for attention",
    examplePage: "Example page",
    previewNavAria: "Example page navigation",
    nav: ["Product", "Stories", "Pricing"],
    login: "Log in",
    creator: "Made for independent creators",
    productTitle: (
      <>
        Turn ideas into
        <br />
        work you can share
      </>
    ),
    productDescription:
      "From the first canvas to launch, keep your creative process in one calm, practical workspace.",
    startFree: "Start for free",
    seeWork: "View examples",
    creators: " creators are using it",
    rating: " user rating",
    springNotes: "Spring Notes",
    breadcrumbAria: "Breadcrumb",
    lab: "Learning Lab",
    generated: "Your Agent combined ",
    interactions: " interactions",
    combinedCase: "Combined exercise · ",
    intro:
      "Compare two approaches first, then decide what people should notice at first glance. When you finish adjusting, check the page based on how it actually feels—not the settings.",
    routeAria: "Exercise steps",
    stageAria: "Combined interactive exercise",
    practicing: "Practicing · ",
    stageTitle: "Help the homepage communicate one clear thing",
    restart: "Start over",
    choicesAria: "Choose a page approach",
    optionA: "Option A",
    optionATitle: "Everything competes for attention",
    optionADescription:
      "Keep the heading, description, and buttons at a similar level of emphasis.",
    optionB: "Option B",
    optionBTitle: "Lead with one main point",
    optionBDescription: "Make the main heading and primary action the first things people notice.",
    compareInstruction:
      "Switch between both approaches, then choose the direction that fits this page better.",
    chooseDirection: "Choose this direction",
    insightPrefix: "What you just saw was ",
    sentenceEnd: ". ",
    priorityAria: "Choose the page priority",
    priorityStep: "Then decide",
    priorityTitle: "What should someone understand first when they open this page?",
    priorityDescription:
      "There is no single right answer. Choose what this page needs to accomplish now.",
    tuningAria: "Adjust the page",
    tuningStep: "Adjust it yourself",
    tuningTitle: "Make the priority feel just right",
    tuningDescription:
      "Move the three controls and watch how the reading order changes on the page.",
    startCheck: "Ready to check it",
    titleControl: "Make the main heading clearer",
    spacingControl: "Give content more room",
    quietControl: "Make supporting text quieter",
    verifyAria: "Check the result",
    verifyStep: "Final check",
    verifyTitle: "Look at the page, not the settings",
    verifyDescription:
      "Check all three statements only if they match what you actually see, then send the result to your Agent.",
    checked: "This adjustment passes your checks.",
    unchecked: "Choose based on what you see. You do not need to force every statement to pass.",
    prepareRequest: "Turn this into an edit request",
    complete: "This exercise is complete",
    resultTitle: "You can now ask your Agent to edit the real page",
    resultDescription:
      "The edit request will include your choices, adjustment levels, and checklist results.",
    copied: "Copied",
    copyRequest: "Copy edit request",
    copyExercise: "Copy this exercise",
  },
};

function encodePayload(value: unknown): string {
  const bytes = new TextEncoder().encode(JSON.stringify(value));
  let binary = "";
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return window.btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function decodePayload(value: string | null): Record<string, unknown> | null {
  if (!value) return null;
  if (value.length > 4096) throw new Error("Activity payload is too large");
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
  const binary = window.atob(padded);
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  const parsed: unknown = JSON.parse(new TextDecoder().decode(bytes));
  return typeof parsed === "object" && parsed !== null ? (parsed as Record<string, unknown>) : null;
}

function readLocationState(locale: Locale): { spec: LearningSpec; result: LearningResult | null } {
  try {
    const params = new URLSearchParams(window.location.hash.slice(1));
    return {
      spec: normalizeSpec(decodePayload(params.get("spec")), locale),
      result: normalizeResult(decodePayload(params.get("result"))),
    };
  } catch {
    return { spec: normalizeSpec(null, locale), result: null };
  }
}

function ProductPreview({
  enhanced,
  priority,
  controls,
  copy,
  activityCopy,
}: {
  enhanced: boolean;
  priority: LearningPriority | null;
  controls: LearningControls;
  copy: LabCopy;
  activityCopy: ActivityCopy;
}) {
  const resolvedPriority = priority || "value";
  const priorityCopy = activityCopy.priorities[resolvedPriority];
  const previewStyle: CssVariables = {
    "--learning-title": `${38 + Math.round(controls.title * 0.22)}px`,
    "--learning-gap": `${22 + Math.round(controls.spacing * 0.22)}px`,
    "--learning-muted": String(Math.max(0.4, 1 - controls.quiet * 0.006)),
  };

  return (
    <div
      className={`learning-product${enhanced ? " is-enhanced" : " is-flat"} priority-${resolvedPriority}`}
      style={previewStyle}
    >
      <div className="learning-preview-caption">
        <span>{copy.preview}</span>
        <b>
          {enhanced
            ? priority
              ? `${copy.currentPriority}${priorityCopy.shortLabel}`
              : copy.emphasizeOne
            : copy.competingContent}
        </b>
      </div>

      <header className="learning-product-nav">
        <span className="learning-product-brand">
          <i aria-hidden="true" />
          {copy.examplePage}
        </span>
        <nav aria-label={copy.previewNavAria}>
          {copy.nav.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </nav>
        <span className="learning-product-login">{copy.login}</span>
      </header>

      <div className="learning-product-hero">
        <div className="learning-product-copy">
          <small>{copy.creator}</small>
          <h2>{copy.productTitle}</h2>
          <p>{copy.productDescription}</p>
          <div className="learning-product-actions">
            <span>{copy.startFree}</span>
            <span>{copy.seeWork}</span>
          </div>
          <div className="learning-product-proof">
            <span>
              <b>12,800</b>
              {copy.creators}
            </span>
            <span>
              <b>4.9</b>
              {copy.rating}
            </span>
          </div>
        </div>

        <div className="learning-product-art" aria-hidden="true">
          <div className="learning-art-orbit orbit-one" />
          <div className="learning-art-orbit orbit-two" />
          <div className="learning-art-card card-back">
            <span />
            <span />
          </div>
          <div className="learning-art-card card-front">
            <i />
            <strong>{copy.springNotes}</strong>
            <span />
            <span />
          </div>
          <div className="learning-art-dot dot-one" />
          <div className="learning-art-dot dot-two" />
        </div>
      </div>
    </div>
  );
}

function ControlRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="learning-control">
      <span>{label}</span>
      <input
        type="range"
        min="0"
        max="100"
        value={value}
        onInput={(event) => onChange(Number(event.currentTarget.value))}
      />
      <output>{value}</output>
    </label>
  );
}

function ModuleHeading({
  step,
  title,
  description,
  action,
}: {
  step: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <header className="learning-module-heading">
      <div>
        <small>{step}</small>
        <h3>{title}</h3>
        {description ? <p>{description}</p> : null}
      </div>
      {action}
    </header>
  );
}

export default function LearningLab({
  locale = "zh",
  onBack,
}: {
  locale?: Locale;
  onBack: () => void;
}) {
  const copy = (LAB_COPY[locale] ?? LAB_COPY.zh) as LabCopy;
  const activityCopy = getLearningActivityCopy(locale);
  const [spec, setSpec] = useState(() => normalizeSpec(null, locale));
  const [view, setView] = useState<"a" | "b">("a");
  const [priority, setPriority] = useState<LearningPriority | null>(null);
  const [controls, setControls] = useState<LearningControls>(DEFAULT_CONTROLS);
  const [checks, setChecks] = useState<LearningCheck[]>([]);
  const [unlocked, setUnlocked] = useState<number>(0);
  const [completed, setCompleted] = useState<boolean>(false);
  const [copied, setCopied] = useState<"result" | "link" | null>(null);

  const modules = useMemo(
    () => spec.modules.map((moduleId) => ({ id: moduleId, ...activityCopy.modules[moduleId] })),
    [activityCopy.modules, spec.modules],
  );
  const moduleIds = useMemo(() => modules.map((module) => module.id), [modules]);
  const focus = activityCopy.focus[spec.focus] || activityCopy.focus.hierarchy;
  const effectivePriority = priority || "value";
  const decisionText = createResultText(spec, view, effectivePriority, controls, locale);
  const verifyIds = Object.keys(activityCopy.verifyItems) as LearningCheck[];
  const allChecked = verifyIds.every((itemId) => checks.includes(itemId));

  useEffect(() => {
    const locationState = readLocationState(locale);
    setSpec(locationState.spec);
    if (locationState.result) {
      setView(locationState.result.choice);
      setPriority(locationState.result.priority);
      setControls(locationState.result.controls);
      setChecks([...locationState.result.checks]);
      setUnlocked(Math.max(0, locationState.spec.modules.length - 1));
      setCompleted(true);
    }
  }, [locale]);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(null), 1600);
    return () => window.clearTimeout(timer);
  }, [copied]);

  function moduleIndex(moduleId: LearningModuleId) {
    return moduleIds.indexOf(moduleId);
  }

  function isVisible(moduleId: LearningModuleId) {
    const index = moduleIndex(moduleId);
    return index !== -1 && index <= unlocked;
  }

  function advanceFrom(moduleId: LearningModuleId) {
    const index = moduleIndex(moduleId);
    if (index === -1) return;
    setUnlocked((current) => Math.min(modules.length - 1, Math.max(current, index + 1)));
  }

  function selectView(nextView: "a" | "b") {
    setView(nextView);
    setUnlocked(Math.max(0, moduleIndex("observe")));
    setChecks([]);
    setCompleted(false);
  }

  function chooseDirection() {
    if (moduleIds.includes("observe")) advanceFrom("observe");
    else setUnlocked(0);
  }

  function choosePriority(nextPriority: LearningPriority) {
    setPriority(nextPriority);
    advanceFrom("prioritize");
    setCompleted(false);
  }

  function changeControl(key: keyof LearningControls, value: number) {
    setControls((current) => ({ ...current, [key]: value }));
    setChecks([]);
    setCompleted(false);
  }

  function finishTuning() {
    if (moduleIds.includes("verify")) advanceFrom("tune");
    else completeActivity();
  }

  function toggleCheck(itemId: LearningCheck) {
    setChecks((current) =>
      current.includes(itemId)
        ? current.filter((currentId) => currentId !== itemId)
        : [...current, itemId],
    );
    setCompleted(false);
  }

  function writeUrl(includeResult: boolean): string {
    const params = new URLSearchParams();
    params.set("spec", encodePayload(spec));
    if (includeResult) {
      params.set(
        "result",
        encodePayload({
          choice: view,
          priority: effectivePriority,
          controls,
          checks,
        }),
      );
    }
    window.history.replaceState(
      window.history.state,
      "",
      `${window.location.pathname}${window.location.search}#${params}`,
    );
    return window.location.href;
  }

  function completeActivity() {
    setCompleted(true);
    window.requestAnimationFrame(() => writeUrl(true));
  }

  async function copyOutput(kind: "result" | "link") {
    const text = kind === "link" ? writeUrl(true) : decisionText;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(kind);
    } catch {
      setCopied(null);
    }
  }

  function reset() {
    setView("a");
    setPriority(null);
    setControls(DEFAULT_CONTROLS);
    setChecks([]);
    setUnlocked(0);
    setCompleted(false);
    setCopied(null);
    window.requestAnimationFrame(() => writeUrl(false));
  }

  const currentModuleIndex = completed
    ? modules.length - 1
    : Math.min(unlocked, modules.length - 1);

  return (
    <div className="learning-lab-page">
      <div className="learning-lab-shell">
        <header className="learning-lab-topbar">
          <nav className="detail-breadcrumb" aria-label={copy.breadcrumbAria}>
            <button className="breadcrumb-link" type="button" onClick={onBack}>
              VibeHub Skill
            </button>
            <span className="breadcrumb-separator" aria-hidden="true">
              ›
            </span>
            <span className="breadcrumb-current" aria-current="page">
              {copy.lab}
            </span>
          </nav>
          <span className="learning-generated">
            <i className="ti ti-sparkles" aria-hidden="true" />
            {copy.generated}
            {modules.length}
            {copy.interactions}
          </span>
        </header>

        <section className="learning-intro">
          <div className="learning-intro-context">
            {copy.combinedCase}
            {spec.context}
          </div>
          <h1>{spec.goal}</h1>
          <p>{copy.intro}</p>
          <ol className="learning-route" aria-label={copy.routeAria}>
            {modules.map((module, index) => (
              <li
                className={[
                  index === currentModuleIndex ? "is-current" : "",
                  index < currentModuleIndex || completed ? "is-done" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                key={module.id}
              >
                {module.label}
              </li>
            ))}
          </ol>
        </section>

        <section className="learning-stage" aria-label={copy.stageAria}>
          <header className="learning-stage-header">
            <div>
              <small>
                {copy.practicing}
                {focus.name}
              </small>
              <h2>{copy.stageTitle}</h2>
            </div>
            <button className="learning-reset" type="button" onClick={reset}>
              <i className="ti ti-refresh" aria-hidden="true" />
              {copy.restart}
            </button>
          </header>

          <ProductPreview
            enhanced={view === "b"}
            priority={priority}
            controls={controls}
            copy={copy}
            activityCopy={activityCopy}
          />

          {moduleIds.includes("observe") ? (
            <>
              <div className="learning-compare-row">
                <div className="learning-option-cards" aria-label={copy.choicesAria}>
                  <button
                    className={view === "a" ? "is-active" : ""}
                    type="button"
                    aria-pressed={view === "a"}
                    onClick={() => selectView("a")}
                  >
                    <i className="ti ti-check" aria-hidden="true" />
                    <small>{copy.optionA}</small>
                    <b>{copy.optionATitle}</b>
                    <span>{copy.optionADescription}</span>
                  </button>
                  <button
                    className={view === "b" ? "is-active" : ""}
                    type="button"
                    aria-pressed={view === "b"}
                    onClick={() => selectView("b")}
                  >
                    <i className="ti ti-check" aria-hidden="true" />
                    <small>{copy.optionB}</small>
                    <b>{copy.optionBTitle}</b>
                    <span>{copy.optionBDescription}</span>
                  </button>
                </div>
              </div>
              <div className="learning-observe-action">
                <p>{copy.compareInstruction}</p>
                <button className="learning-choose" type="button" onClick={chooseDirection}>
                  {copy.chooseDirection}
                  <i className="ti ti-arrow-right" aria-hidden="true" />
                </button>
              </div>
            </>
          ) : null}

          {unlocked > moduleIndex("observe") && moduleIds.includes("observe") ? (
            <p className="learning-insight">
              {copy.insightPrefix}
              <b>{focus.name}</b>
              {copy.sentenceEnd}
              {focus.insight}
            </p>
          ) : null}

          {isVisible("prioritize") ? (
            <section className="learning-module learning-priority" aria-label={copy.priorityAria}>
              <ModuleHeading
                step={copy.priorityStep}
                title={copy.priorityTitle}
                description={copy.priorityDescription}
              />
              <div className="learning-priority-options">
                {(
                  Object.entries(activityCopy.priorities) as [
                    LearningPriority,
                    (typeof activityCopy.priorities)[LearningPriority],
                  ][]
                ).map(([priorityId, option]) => (
                  <button
                    className={priority === priorityId ? "is-active" : ""}
                    type="button"
                    aria-pressed={priority === priorityId}
                    onClick={() => choosePriority(priorityId)}
                    key={priorityId}
                  >
                    <i className="ti ti-check" aria-hidden="true" />
                    <b>{option.label}</b>
                    <span>{option.description}</span>
                  </button>
                ))}
              </div>
            </section>
          ) : null}

          {isVisible("tune") ? (
            <section className="learning-module learning-tuning" aria-label={copy.tuningAria}>
              <ModuleHeading
                step={copy.tuningStep}
                title={copy.tuningTitle}
                description={copy.tuningDescription}
                action={
                  <button className="learning-next" type="button" onClick={finishTuning}>
                    {copy.startCheck}
                    <i className="ti ti-arrow-right" aria-hidden="true" />
                  </button>
                }
              />
              <div className="learning-controls">
                <ControlRow
                  label={copy.titleControl}
                  value={controls.title}
                  onChange={(value) => changeControl("title", value)}
                />
                <ControlRow
                  label={copy.spacingControl}
                  value={controls.spacing}
                  onChange={(value) => changeControl("spacing", value)}
                />
                <ControlRow
                  label={copy.quietControl}
                  value={controls.quiet}
                  onChange={(value) => changeControl("quiet", value)}
                />
              </div>
            </section>
          ) : null}

          {isVisible("verify") ? (
            <section className="learning-module learning-verify" aria-label={copy.verifyAria}>
              <ModuleHeading
                step={copy.verifyStep}
                title={copy.verifyTitle}
                description={copy.verifyDescription}
              />
              <div className="learning-checks">
                {(Object.entries(activityCopy.verifyItems) as [LearningCheck, string][]).map(
                  ([itemId, label]) => (
                    <button
                      className={checks.includes(itemId) ? "is-checked" : ""}
                      type="button"
                      aria-pressed={checks.includes(itemId)}
                      onClick={() => toggleCheck(itemId)}
                      key={itemId}
                    >
                      <i className="ti ti-check" aria-hidden="true" />
                      <span>{label}</span>
                    </button>
                  ),
                )}
              </div>
              <div className="learning-verify-action">
                <p>{allChecked ? copy.checked : copy.unchecked}</p>
                <button
                  className="learning-finish"
                  type="button"
                  disabled={!allChecked}
                  onClick={completeActivity}
                >
                  {copy.prepareRequest}
                  <i className="ti ti-arrow-right" aria-hidden="true" />
                </button>
              </div>
            </section>
          ) : null}

          {completed ? (
            <section className="learning-result" aria-live="polite">
              <div>
                <small>{copy.complete}</small>
                <h3>{copy.resultTitle}</h3>
                <p>{copy.resultDescription}</p>
              </div>
              <div className="learning-result-actions">
                <button type="button" onClick={() => copyOutput("result")}>
                  <i
                    className={`ti ${copied === "result" ? "ti-check" : "ti-copy"}`}
                    aria-hidden="true"
                  />
                  {copied === "result" ? copy.copied : copy.copyRequest}
                </button>
                <button type="button" onClick={() => copyOutput("link")}>
                  <i
                    className={`ti ${copied === "link" ? "ti-check" : "ti-link"}`}
                    aria-hidden="true"
                  />
                  {copied === "link" ? copy.copied : copy.copyExercise}
                </button>
              </div>
            </section>
          ) : null}
        </section>
      </div>
    </div>
  );
}
