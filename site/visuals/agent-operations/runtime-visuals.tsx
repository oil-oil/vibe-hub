import { useContext } from "react";
import { useManualSteps, VisualChoices, VisualLocaleContext, VisualStage } from "../shared-runtime";

const AGENT_TRACE = [
  { round: 1, icon: "读", text: 'read_file("nav.jsx")' },
  { round: 1, icon: "看", text: "观察：84 行，没有小屏媒体查询" },
  { round: 2, icon: "改", text: "patch nav.jsx：小屏横向滚动" },
  { round: 2, icon: "跑", text: "npm run build → ✓ 通过" },
];

const AGENT_SCENE_STEPS = [
  {
    phase: "收到目标",
    messages: [{ from: "user", text: "把导航栏在小屏下溢出的问题修掉，修完自己验证一遍。" }],
    evidence: "任务已登记：修复小屏导航溢出，完成后自行验证。",
    status: "开始",
    traceCount: 0,
    caption: "目标可以跨多步；Agent 先登记任务和验证标准，而不是急着给答案。",
  },
  {
    phase: "判断下一步",
    messages: [],
    evidence: '提出行动：read_file("nav.jsx")',
    status: "继续",
    traceCount: 0,
    caption: "模型根据当前任务状态选择：先读什么、调用哪个工具、是否需要追问。",
  },
  {
    phase: "执行并观察",
    messages: [],
    evidence: "读取 84 行导航代码：没有找到小屏的媒体查询。",
    status: "继续",
    traceCount: 2,
    caption: "真正的读写由产品及工具执行；新观察会改变下一步的判断。",
  },
  {
    phase: "再判断、再行动",
    messages: [],
    evidence: "基于观察提出修改：小屏改为横向滚动。",
    status: "继续",
    traceCount: 3,
    caption: "权限和高风险确认仍由产品控制，模型只提出动作。",
  },
  {
    phase: "验证结果",
    messages: [],
    evidence: "构建通过；小屏页宽不再溢出。",
    status: "继续",
    traceCount: 4,
    caption: "用真实检查结果判断是否可以结束，而不是“看起来改了”。",
  },
  {
    phase: "达到条件，停止",
    messages: [{ from: "ai", text: "已修复：小屏下导航改为横向滚动，构建通过，页面不再溢出。" }],
    evidence: "完成条件达成：构建通过 + 小屏无溢出 → 停止循环并汇报。",
    status: "停止",
    traceCount: 4,
    caption: "达到完成条件、遇到风险或需要决定时，就应该停下来。",
  },
];

export function AiAgentVisual() {
  const { index: step, select: setStep } = useManualSteps(AGENT_SCENE_STEPS.length);
  const value = AGENT_SCENE_STEPS[step]!;
  const messages = AGENT_SCENE_STEPS.slice(0, step + 1).flatMap((item) => item.messages);
  return (
    <VisualStage
      label="AI Agent 工作循环图解"
      className="agent-scene"
      onPrevious={() => setStep(step - 1)}
      onNext={() => setStep(step + 1)}
    >
      <div className="agent-layout">
        <div className="vibe-chat">
          <div className="vibe-chat-head">
            <i className="ti ti-sparkles" aria-hidden="true"></i>AI Agent
          </div>
          <div className="vibe-chat-body">
            {messages.length === 0 && <div className="agent-chat-idle">对话会显示在这里</div>}
            {messages.map((message, index) => (
              <div
                className={`vibe-msg ${message.from}${index >= messages.length - value.messages.length ? " fresh" : ""}`}
                key={`${message.from}-${index}`}
              >
                <small>{message.from === "user" ? "你" : "Agent"}</small>
                <p>{message.text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="agent-panel">
          <div className="agent-panel-head">
            <small>Agent 运行时</small>
            <div className="agent-panel-tags">
              <i>权限：项目文件</i>
              <i>高风险需确认</i>
              <span className={value.status === "停止" ? "halt" : ""}>{value.status}</span>
            </div>
          </div>
          <VisualChoices
            items={AGENT_SCENE_STEPS.map((item) => item.phase)}
            index={step}
            onSelect={setStep}
            label="Agent 工作阶段"
            className="agent-phase-choices"
          />
          <ol className="agent-trace" aria-label="工具调用轨迹">
            {AGENT_TRACE.map((item, index) => (
              <li className={index < value.traceCount ? "" : "pending"} key={item.text}>
                <b>{item.icon}</b>
                <span>{item.text}</span>
                <small>第 {item.round} 轮</small>
              </li>
            ))}
          </ol>
          <div className="agent-evidence-box" aria-live="polite">
            <pre>{value.evidence}</pre>
          </div>
        </div>
      </div>
      <p className="scene-caption" aria-live="polite">
        {value.caption}
      </p>
      <p className="stage-conclusion">
        Agent 的关键不是会聊天，而是能在受控范围内依据结果继续行动，也知道何时停止。
      </p>
    </VisualStage>
  );
}

/* ---- 上下文工程：有限预算内的取舍与装箱 ---- */

const CE_ITEMS = [
  {
    label: "本轮目标",
    note: "修复登录按钮无反应",
    tokens: 120,
    action: "keep",
    tag: "放入",
    detail: "先保留这轮要完成的任务，Agent 才能判断其他资料是否有关。",
  },
  {
    label: "确认的限制",
    note: "不能修改公共组件",
    tokens: 180,
    action: "keep",
    tag: "放入",
    detail: "刚确认的限制必须继续出现，避免下一轮为了修按钮改动公共组件。",
  },
  {
    label: "login-button.jsx",
    note: "正在修改的文件",
    tokens: 260,
    action: "keep",
    tag: "放入",
    detail: "正在修改的文件直接带入，让 Agent 能对照目标和限制检查代码。",
  },
  {
    label: "旧讨论原文",
    note: "原文 800 Token",
    tokens: 60,
    action: "compress",
    tag: "压缩成摘要",
    detail: "旧讨论只保留仍然有效的决定，并留下原文件位置供需要时读取。",
  },
  {
    label: "营销页面资料",
    note: "与当前任务无关",
    tokens: 220,
    action: "drop",
    tag: "排除",
    detail: "营销页面与登录故障无关，这一轮不发送，避免掩盖当前限制。",
  },
];

const CE_CAPACITY = 1000;

export function ContextEngineeringVisual() {
  const { index: step, select: setStep } = useManualSteps(CE_ITEMS.length);
  const current = CE_ITEMS[step]!;
  const kept = CE_ITEMS.slice(0, step + 1).filter((item) => item.action !== "drop");
  const used = kept.reduce((sum, item) => sum + item.tokens, 0);
  return (
    <VisualStage
      label="上下文工程取舍图解"
      className="ce-scene"
      onPrevious={() => setStep(step - 1)}
      onNext={() => setStep(step + 1)}
    >
      <div className="ce-layout">
        <div className="ce-pool">
          <small>可用材料</small>
          {CE_ITEMS.map((item, index) => (
            <button
              type="button"
              className={`ce-item visual-selectable${index === step ? " current" : ""}${index < step ? ` done-${item.action}` : ""}`}
              aria-pressed={index === step}
              onClick={() => setStep(index)}
              key={item.label}
            >
              <strong>{item.label}</strong>
              <span>{item.note}</span>
              <b className="ce-tokens">{item.tokens} Token</b>
              {index < step && <em>{item.tag}</em>}
            </button>
          ))}
        </div>
        <div className="ce-gate" aria-hidden="true">
          <i className="ti ti-filter"></i>
        </div>
        <div className="ce-box">
          <small>本次请求的上下文 · 预算 {CE_CAPACITY} Token</small>
          {kept.map((item) => (
            <div className={`ce-kept ${item.action}`} key={item.label}>
              <strong>{item.action === "compress" ? "旧讨论摘要" : item.label}</strong>
              <span>
                {item.action === "compress"
                  ? "一句决定 · 原文：notes/decisions.md"
                  : `${item.tokens} Token`}
              </span>
            </div>
          ))}
          <div className="ce-meter" aria-label={`已使用 ${used} / ${CE_CAPACITY} Token`}>
            <div className="ce-meter-bar">
              <i style={{ width: `${Math.min(100, (used / CE_CAPACITY) * 100)}%` }}></i>
            </div>
            <span>
              {used} / {CE_CAPACITY} · 给回答留出 {CE_CAPACITY - used}
            </span>
          </div>
          {step >= CE_ITEMS.length - 1 && (
            <div className="ce-dropped">营销页面资料的 220 Token 留在了上下文之外</div>
          )}
        </div>
      </div>
      <p className="scene-caption" aria-live="polite">
        {current.detail}
      </p>
      <p className="stage-conclusion">
        下一轮只带完成当前任务需要的内容；旧记录用摘要和文件位置保留线索。
      </p>
    </VisualStage>
  );
}

/* ---- Harness Engineering：重复失败时，环境需要补什么 ---- */

export function HarnessEngineeringVisual() {
  const locale = useContext(VisualLocaleContext);
  const copy =
    locale === "en"
      ? {
          phases: [
            "Page renders but fails",
            "A new session repeats work",
            "Code breaks repository rules",
          ],
          scenario: "CLASSIC FAILURE",
          failure: "WHAT YOU CAN SEE",
          harness: "ADD TO THE HARNESS",
          feedback: "FEEDBACK TO THE NEXT TURN",
          proof: "WHAT COUNTS AS BETTER",
          cases: [
            {
              title: "The page looks finished, but the main flow is broken",
              source: "Anthropic · frontend application harness",
              failures: [
                "A static screenshot looks plausible",
                "Clicking Play does nothing",
                "The agent still reports “done”",
              ],
              evidence: 'playwright.click("Play")\n✗ no state change\nfunctionality: 1 / 5',
              artifacts: [
                "Independent evaluator",
                "Playwright interaction",
                "Screenshots + four criteria",
              ],
              feedbackText:
                "The evaluator returns the failed click, screenshot, and critique to the generator for another pass.",
              result: "A person can complete the main flow",
              resultDetail:
                "The run ends only after the live page works and the evaluator’s check passes.",
              takeaway:
                "A screenshot proves that a page can render. An evaluator that actually operates it proves whether the experience works.",
            },
            {
              title: "A long task restarts or declares victory too early",
              source: "Anthropic · long-running agent harness",
              failures: [
                "The next session repeats setup",
                "Completed and unfinished work are mixed",
                "No one knows the next safe step",
              ],
              evidence: "new session\n? what was finished\n? what should run next",
              artifacts: ["feature_list.json", "claude-progress.txt", "init.sh + Git commits"],
              feedbackText:
                "Each session reads the feature list, progress note, and Git history, then runs a basic smoke test.",
              result: "The next session resumes one unfinished feature",
              resultDetail:
                "It marks a feature complete only after testing and leaves durable evidence for the next run.",
              takeaway:
                "Chat history is not durable project state. Files, tests, and commits make progress recoverable.",
            },
            {
              title: "A large repository gets harder to change every week",
              source: "OpenAI · agent-first repository harness",
              failures: [
                "The agent starts in the wrong directory",
                "New code violates an architecture rule",
                "Documentation falls out of sync",
              ],
              evidence: "lint: domain layer\n✗ must not import UI layer\n→ docs/architecture.md",
              artifacts: [
                "Short AGENTS.md map",
                "Structured docs/ source",
                "Custom lint + structural tests",
              ],
              feedbackText:
                "A failing rule names the invalid dependency and points to the documented remediation for the next turn.",
              result: "Invalid changes are blocked before they spread",
              resultDetail:
                "The repository explains the correct path and CI supplies proof instead of relying on memory.",
              takeaway:
                "Instructions help the agent find the path; executable rules keep the repository on that path.",
            },
          ],
          conclusion:
            "When a failure repeats, improve the environment that exposes, records, and corrects it—not just the prompt.",
        }
      : {
          phases: ["页面能显示但不能操作", "换一轮就重复旧工作", "代码逐渐违反原有规则"],
          scenario: "经典故障现场",
          failure: "你能看到的失败",
          harness: "补入 Harness",
          feedback: "反馈怎样回到下一轮",
          proof: "什么结果才算改善",
          cases: [
            {
              title: "页面看起来完成了，主流程却根本不能用",
              source: "Anthropic · 前端应用 Harness 案例",
              failures: ["静态截图看起来像成品", "点击「开始」没有反应", "Agent 仍然自评“已完成”"],
              evidence: 'playwright.click("开始")\n✗ 页面没有变化\n功能评分：1 / 5',
              artifacts: ["独立评审器", "Playwright 实际操作", "截图 + 四类评分"],
              feedbackText: "评审器把失败点击、现场截图和具体批评送回生成器，让下一轮按证据修正。",
              result: "真人可以完成主流程",
              resultDetail: "只有真实页面能操作、评审检查通过，这轮任务才结束。",
              takeaway:
                "截图只能证明页面能显示；会实际操作页面的评审器，才能证明体验是否真的可用。",
            },
            {
              title: "长任务一换会话，就重做旧工作或过早宣布完成",
              source: "Anthropic · 长时间运行 Agent Harness 案例",
              failures: ["新一轮重复搭脚手架", "已完成和未完成混在一起", "没人知道下一步该接哪里"],
              evidence: "新会话开始\n? 昨天完成了什么\n? 下一步该跑什么",
              artifacts: ["feature_list.json", "claude-progress.txt", "init.sh + Git 提交"],
              feedbackText:
                "每轮先读取功能清单、进度记录和提交历史，再跑一次基础检查确认当前状态。",
              result: "下一轮只接着做一个未完成项",
              resultDetail: "功能经过测试才标记完成，并把可恢复的进度继续留给下一轮。",
              takeaway: "聊天记录不是可靠的项目状态；文件、测试和提交才能让进度真正可恢复。",
            },
            {
              title: "大仓库越改越乱，错误做法还会不断复制",
              source: "OpenAI · Agent 优先仓库 Harness 案例",
              failures: ["Agent 从错误目录开始", "新代码违反架构约束", "项目文档逐渐失效"],
              evidence: "lint：业务层\n✗ 不得引用界面层\n→ docs/architecture.md",
              artifacts: ["短 AGENTS.md 项目地图", "结构化 docs/ 知识源", "自定义 lint + 结构测试"],
              feedbackText: "规则失败时指出哪条依赖不合法，并把修正路径和对应文档交给下一轮。",
              result: "错误改动在扩散前被拦住",
              resultDetail: "仓库告诉 Agent 正确路径，CI 再提供通过证据，不依赖它临时记住规则。",
              takeaway: "说明文件帮助 Agent 找到路；可执行规则确保它不会慢慢偏离这条路。",
            },
          ],
          conclusion:
            "同一种失败反复出现时，应补能暴露、记录并纠正它的环境支持，而不是只把提示词写得更长。",
        };
  const { index: step, select: setStep } = useManualSteps(copy.phases.length);
  const current = copy.cases[step] ?? copy.cases[0]!;

  return (
    <VisualStage
      label={
        locale === "en"
          ? "Three classic harness engineering failures"
          : "三个经典 Harness Engineering 故障案例"
      }
      className="harness-scene"
      onPrevious={() => setStep(step - 1)}
      onNext={() => setStep(step + 1)}
    >
      <VisualChoices
        items={copy.phases}
        index={step}
        onSelect={setStep}
        label={locale === "en" ? "Classic harness scenarios" : "经典 Harness 场景"}
        className="harness-stage-choices"
      />
      <div className={`harness-caseboard case-${step}`}>
        <header>
          <span>{copy.scenario}</span>
          <strong>{current.title}</strong>
          <small>{current.source}</small>
        </header>
        <div className="harness-case-grid">
          <section className="harness-failure">
            <small>{copy.failure}</small>
            <ul>
              {current.failures.map((failure) => (
                <li key={failure}>{failure}</li>
              ))}
            </ul>
            <pre aria-live="polite">{current.evidence}</pre>
          </section>
          <section className="harness-support">
            <small>{copy.harness}</small>
            <div className="harness-artifact-list">
              {current.artifacts.map((artifact, index) => (
                <code key={artifact}>
                  <i>{index + 1}</i>
                  {artifact}
                </code>
              ))}
            </div>
            <p>
              <b>{copy.feedback}</b>
              {current.feedbackText}
            </p>
          </section>
          <section className="harness-proof">
            <small>{copy.proof}</small>
            <i className="ti ti-circle-check"></i>
            <strong>{current.result}</strong>
            <p>{current.resultDetail}</p>
          </section>
        </div>
      </div>
      <p className="scene-caption" aria-live="polite">
        {current.takeaway}
      </p>
      <p className="stage-conclusion">{copy.conclusion}</p>
    </VisualStage>
  );
}

/* ---- Human-in-the-loop：旅行 Agent 在付款前交还决定权 ---- */
