"use client";

import { useEffect, useState } from "react";
import type { AgentSkillGuideContent } from "../src/content/model/types.ts";

type Locale = "zh" | "en";
type GuideData = AgentSkillGuideContent["install"];
type Choice = AgentSkillGuideContent["practices"]["topics"][number];

function GuideHeading({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <header className="asg-heading">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {lead && <p>{lead}</p>}
    </header>
  );
}

function StateControls({
  items,
  value,
  onChange,
  label,
}: {
  items: readonly Choice[];
  value: number;
  onChange: (index: number) => void;
  label: string;
}) {
  return (
    <div className="asg-controls" role="group" aria-label={label}>
      {items.map((item, index) => (
        <button
          type="button"
          className={value === index ? "is-active" : ""}
          aria-pressed={value === index}
          onClick={() => onChange(index)}
          key={item.id}
        >
          <span>{index + 1}</span>
          {item.label}
        </button>
      ))}
    </div>
  );
}

function CopyButton({ text, isEn }: { text: string; isEn: boolean }) {
  const [copied, setCopied] = useState<boolean>(false);

  async function copy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
  }

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(timer);
  }, [copied]);

  return (
    <button className="asg-copy" type="button" onClick={copy}>
      <i className={`ti ${copied ? "ti-check" : "ti-copy"}`} aria-hidden="true" />
      {copied ? (isEn ? "Copied" : "已复制") : isEn ? "Copy" : "复制"}
    </button>
  );
}

function PromptWindow({
  title,
  text,
  copyable = false,
  isEn,
}: {
  title: string;
  text: string;
  copyable?: boolean;
  isEn: boolean;
}) {
  return (
    <div className="asg-chat-window">
      <header>
        <span className="asg-chat-avatar">{isEn ? "You" : "你"}</span>
        <strong>{title}</strong>
        {copyable && <CopyButton text={text} isEn={isEn} />}
      </header>
      <pre>{text}</pre>
    </div>
  );
}

function InstallScene({ data, isEn }: { data: GuideData; isEn: boolean }) {
  return (
    <section className="asg-section">
      <GuideHeading eyebrow={data.eyebrow} title={data.title} lead={data.lead} />
      <div className="asg-install-scene">
        <PromptWindow
          title={isEn ? "Send these two lines to your agent" : "把这两行发给 Agent"}
          text={data.prompt}
          copyable
          isEn={isEn}
        />
        <div className="asg-install-arrow" aria-hidden="true">
          →
        </div>
        <div className="asg-installed-folder">
          <i className="ti ti-folder-check" aria-hidden="true" />
          <span>
            <small>{isEn ? "Installed" : "安装完成"}</small>
            <strong>skills/vibehub/</strong>
            <em>{isEn ? "Your agent can use it now" : "Agent 已经可以使用"}</em>
          </span>
        </div>
      </div>
      <p className="asg-source-line">
        <strong>{isEn ? "A Skill can also come from: " : "Skill 也可以来自："}</strong>
        {data.sources.join(isEn ? ", " : "、")}
      </p>
      <div className="asg-use-example">
        <div>
          <small>{isEn ? "How to use it after installation" : "安装以后怎么用"}</small>
          <strong>
            {isEn ? "Tell your agent what you want to do" : "直接告诉 Agent 你要做什么"}
          </strong>
          <p>{data.usageNote}</p>
        </div>
        <PromptWindow title={isEn ? "For example" : "例如"} text={data.usagePrompt} isEn={isEn} />
      </div>
      <p className="asg-boundary-line">{data.boundary}</p>
    </section>
  );
}

function ValueScene({ data, isEn }: { data: AgentSkillGuideContent["value"]; isEn: boolean }) {
  return (
    <section className="asg-section">
      <GuideHeading eyebrow={data.eyebrow} title={data.title} lead={data.lead} />
      <div className="asg-value-scene">
        <div className="asg-workflow-sheet">
          <span>
            <i className="ti ti-list-check" aria-hidden="true" />
            {data.workflow.title}
          </span>
          <ol>
            {data.workflow.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
        <div className="asg-skill-core">
          <i className="ti ti-folder" aria-hidden="true" />
          <strong>Skill</strong>
        </div>
        <div className="asg-knowledge-files">
          <span>
            <i className="ti ti-books" aria-hidden="true" />
            {data.knowledge.title}
          </span>
          {data.knowledge.items.map((item) => (
            <code key={item}>
              <i className="ti ti-file" aria-hidden="true" />
              {item}
            </code>
          ))}
        </div>
      </div>
      <div
        className="asg-value-labels"
        aria-label={isEn ? "Two things a Skill does" : "Skill 的两个作用"}
      >
        <span>
          <b>1</b>
          <strong>{isEn ? "Standardize a workflow" : "固化工作流"}</strong>
          <small>{isEn ? "Use the same steps each time" : "每次按同一套步骤做"}</small>
        </span>
        <span>
          <b>2</b>
          <strong>{isEn ? "Provide new knowledge" : "提供新知识"}</strong>
          <small>
            {isEn ? "Give the agent information it did not have" : "把 Agent 原本没有的资料交给它"}
          </small>
        </span>
      </div>
    </section>
  );
}

function CreationScene({
  data,
  isEn,
}: {
  data: AgentSkillGuideContent["creation"];
  isEn: boolean;
}) {
  return (
    <section className="asg-section">
      <GuideHeading eyebrow={data.eyebrow} title={data.title} lead={data.lead} />
      <div className="asg-create-scene">
        <PromptWindow
          title={isEn ? "Tell your agent this" : "直接这样告诉 Agent"}
          text={data.prompt}
          copyable
          isEn={isEn}
        />
        <div className="asg-create-arrow" aria-hidden="true">
          →
        </div>
        <div className="asg-created-skill">
          <i className="ti ti-folder-plus" aria-hidden="true" />
          <span>
            <strong>video-publisher/</strong>
            <code>SKILL.md</code>
            <code>scripts/</code>
            <code>references/</code>
          </span>
        </div>
      </div>
      <ol className="asg-create-steps">
        {data.steps.map((item, index) => (
          <li key={item}>
            <span>{index + 1}</span>
            <p>{item}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function TestScene({ data, isEn }: { data: AgentSkillGuideContent["test"]; isEn: boolean }) {
  return (
    <section className="asg-section">
      <GuideHeading eyebrow={data.eyebrow} title={data.title} lead={data.lead} />
      <div className="asg-test-task">
        <small>
          {isEn ? "Same model · same input · same task" : "相同模型 · 相同输入 · 相同任务"}
        </small>
        <strong>{data.task}</strong>
      </div>
      <div className="asg-test-lanes">
        <article>
          <header>
            <i className="ti ti-user-question" aria-hidden="true" />
            <strong>{isEn ? "Without a Skill" : "没有 Skill"}</strong>
          </header>
          <p>{data.without}</p>
          <div className="asg-test-output is-rough">
            <i></i>
            <i></i>
            <span>{isEn ? "Results vary more" : "结果容易变化"}</span>
          </div>
        </article>
        <article>
          <header>
            <i className="ti ti-folder-check" aria-hidden="true" />
            <strong>{isEn ? "With the Skill loaded" : "加载 Skill"}</strong>
          </header>
          <p>{data.with}</p>
          <div className="asg-test-output is-ready">
            <i></i>
            <i></i>
            <span>{isEn ? "Results are easier to reproduce" : "结果更容易复现"}</span>
          </div>
        </article>
      </div>
      <div className="asg-test-metrics">
        {data.metrics.map((item) => (
          <span key={item}>
            <i></i>
            {item}
          </span>
        ))}
      </div>
      <p className="asg-boundary-line">{data.boundary}</p>
    </section>
  );
}

function PracticeEvidence({ item, isEn }: { item: Choice; isEn: boolean }) {
  if (item.id === "description") {
    return (
      <div className="asg-skill-editor">
        <header>
          <i></i>
          <i></i>
          <i></i>
          <b>SKILL.md</b>
        </header>
        <code>
          <em>name:</em> video-publisher
        </code>
        <code className="is-highlighted">
          <em>description:</em>{" "}
          {isEn
            ? "Publish videos and check platform requirements. Use when someone is preparing to publish, checking dimensions, or making a cover image."
            : "发布视频并检查平台要求。用户准备发布、检查尺寸或生成封面时使用。"}
        </code>
        <code>
          {isEn
            ? "Complete the checks, generation, and pre-publish confirmation in order."
            : "按顺序完成检查、生成和发布前确认。"}
        </code>
      </div>
    );
  }

  if (item.id === "scripts") {
    return (
      <div className="asg-script-evidence">
        <div>
          <i className="ti ti-file-code" aria-hidden="true" />
          <strong>scripts/check-video.mjs</strong>
          <span>{isEn ? "Let the script handle repeatable checks" : "固定检查交给程序"}</span>
        </div>
        <pre>
          $ node scripts/check-video.mjs{"\n"}✓ {isEn ? "Dimensions are correct" : "尺寸正确"}
          {"\n"}✓ {isEn ? "Captions found" : "字幕存在"}
        </pre>
      </div>
    );
  }

  return (
    <div className="asg-concise-evidence">
      <div className="asg-skill-editor">
        <header>
          <i></i>
          <i></i>
          <i></i>
          <b>SKILL.md</b>
        </header>
        <code>{isEn ? "1. Read the platform rules" : "1. 读取平台规则"}</code>
        <code>{isEn ? "2. Run the check script" : "2. 运行检查脚本"}</code>
        <code>{isEn ? "3. Generate a pre-publish checklist" : "3. 生成发布前清单"}</code>
      </div>
      <p>
        <strong>{isEn ? "Keep only what the task needs" : "只保留完成任务需要的信息"}</strong>
        <span>{isEn ? "Short, clear, and easy to find" : "短、清楚、容易定位"}</span>
      </p>
    </div>
  );
}

function PracticeScene({
  data,
  isEn,
}: {
  data: AgentSkillGuideContent["practices"];
  isEn: boolean;
}) {
  const [step, setStep] = useState<number>(0);
  const item = data.topics[step] ?? data.topics[0];
  if (!item) return null;

  return (
    <section className="asg-section">
      <GuideHeading eyebrow={data.eyebrow} title={data.title} lead={data.lead} />
      <div className="asg-practice">
        <StateControls
          items={data.topics}
          value={step}
          onChange={setStep}
          label={isEn ? "Switch Skill best practices" : "切换 Skill 最佳实践"}
        />
        <div className="asg-practice-stage" aria-live="polite">
          <PracticeEvidence item={item} isEn={isEn} />
        </div>
        <p className="asg-result-note">
          <strong>{item.label}：</strong>
          {item.detail}
        </p>
      </div>
    </section>
  );
}

export default function AgentSkillGuide({
  module,
  locale,
}: {
  module?: AgentSkillGuideContent;
  locale: Locale;
}) {
  if (!module) return null;
  const isEn = locale === "en";

  return (
    <div className="agent-skill-guide">
      <InstallScene data={module.install} isEn={isEn} />
      <ValueScene data={module.value} isEn={isEn} />
      <CreationScene data={module.creation} isEn={isEn} />
      <TestScene data={module.test} isEn={isEn} />
      <PracticeScene data={module.practices} isEn={isEn} />
    </div>
  );
}
