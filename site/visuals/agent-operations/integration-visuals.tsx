import { useContext } from "react";
import {
  Terminal,
  useManualSteps,
  VisualChoices,
  VisualLocaleContext,
  VisualStage,
} from "../shared-runtime";

export function HumanInTheLoopVisual() {
  const locale = useContext(VisualLocaleContext);
  const copy =
    locale === "en"
      ? {
          phases: ["Search complete", "Waiting for you", "Approve and ticket", "Reject and stop"],
          eyebrow: "FICTIONAL EXAMPLE · PRICES FOR EXPLANATION ONLY",
          title: "Shanghai ⇄ Tokyo · Weekend trip",
          agent: "Travel Agent",
          flight: "Selected itinerary",
          outbound: "Fri 18:40 · SHA → HND · 2h 45m",
          inbound: "Sun 19:10 · HND → SHA · 3h 10m",
          passenger: "Passenger",
          passengerValue: "Lin · 1 adult",
          baggage: "Baggage",
          baggageValue: "1 × 20 kg checked",
          rules: "Change rule",
          rulesValue: "¥680 fee · non-refundable",
          total: "Total with taxes",
          totalValue: "¥4,260",
          payment: "Payment & ticketing",
          status: [
            "6 options compared; no charge has occurred",
            "PAUSED before charge · your decision is required",
            "Approved · charged and ticketed after approval",
            "Rejected · stopped with no charge",
          ],
          receipt: [
            "Search and comparison are read-only, so the agent can complete them automatically.",
            "The payment tool is interrupted. The dates, passenger, total, and rules are shown before you decide.",
            "Your approval resumes the same run. Ticket TK-2048 is issued only after the approval event.",
            "Your rejection ends this branch. The saved payment method was not used.",
          ],
          outcome: ["RESEARCHED", "AWAITING APPROVAL", "TICKET ISSUED", "NO CHARGE"],
          timeline: ["Compared", "Pause before payment", "Human decision", "Continue or stop"],
          conclusion:
            "Human-in-the-loop keeps low-risk research automatic and places a human decision before the high-risk action.",
        }
      : {
          phases: ["搜索完成", "等你确认", "批准后出票", "拒绝并停止"],
          eyebrow: "虚构示例 · 价格仅用于讲解",
          title: "上海 ⇄ 东京 · 周末行程",
          agent: "旅行 Agent",
          flight: "已选往返方案",
          outbound: "周五 18:40 · SHA → HND · 2 小时 45 分",
          inbound: "周日 19:10 · HND → SHA · 3 小时 10 分",
          passenger: "乘机人",
          passengerValue: "小林 · 成人 1 人",
          baggage: "行李",
          baggageValue: "20 kg 托运 × 1",
          rules: "退改规则",
          rulesValue: "改签费 ¥680 · 不可退",
          total: "含税总价",
          totalValue: "¥4,260",
          payment: "付款与出票",
          status: [
            "已比较 6 个方案，尚未发生扣款",
            "扣款前已暂停 · 等待你的决定",
            "你已批准 · 批准后才扣款出票",
            "你已拒绝 · 流程停止且没有扣款",
          ],
          receipt: [
            "搜索和比较是只读操作，Agent 可以自动完成，不必每查一个航班都来询问。",
            "付款工具被中断；日期、乘机人、总价和退改规则会在你决定前完整展示。",
            "批准事件让同一次运行从暂停点继续；电子票 TK-2048 只在批准后生成。",
            "拒绝会结束这条分支；已保存的支付方式没有被使用。",
          ],
          outcome: ["检索完成", "等待人工批准", "已出票", "未扣款"],
          timeline: ["自动比较", "付款前暂停", "人作出决定", "继续或停止"],
          conclusion: "人在回路让低风险检索保持自动化，同时把人的决定放在真正高风险的动作之前。",
        };
  const { index: step, select: setStep } = useManualSteps(copy.phases.length);
  const tone = step === 2 ? "approved" : step === 3 ? "rejected" : step === 1 ? "waiting" : "";

  return (
    <VisualStage
      label="旅行 Agent 付款前人工确认图解"
      className="hitl-scene"
      onPrevious={() => setStep(step - 1)}
      onNext={() => setStep(step + 1)}
    >
      <VisualChoices
        items={copy.phases}
        index={step}
        onSelect={setStep}
        label={locale === "en" ? "Travel approval stage" : "旅行审批阶段"}
        className="hitl-stage-choices"
      />
      <div className={`hitl-booking ${tone}`.trim()}>
        <header>
          <span>
            <small>{copy.eyebrow}</small>
            <strong>{copy.title}</strong>
          </span>
          <b>
            <i className="ti ti-sparkles"></i>
            {copy.agent}
          </b>
        </header>
        <div className="hitl-runline" aria-hidden="true">
          {copy.timeline.map((item, index) => (
            <span className={index <= step ? "on" : ""} key={item}>
              <i>{index < step ? "✓" : index + 1}</i>
              {item}
            </span>
          ))}
        </div>
        <div className="hitl-body">
          <section className="hitl-ticket">
            <small>{copy.flight}</small>
            <strong>{copy.outbound}</strong>
            <strong>{copy.inbound}</strong>
            <dl>
              <div>
                <dt>{copy.passenger}</dt>
                <dd>{copy.passengerValue}</dd>
              </div>
              <div>
                <dt>{copy.baggage}</dt>
                <dd>{copy.baggageValue}</dd>
              </div>
              <div>
                <dt>{copy.rules}</dt>
                <dd>{copy.rulesValue}</dd>
              </div>
            </dl>
          </section>
          <section className="hitl-decision">
            <small>{copy.payment}</small>
            <div className="hitl-total">
              <span>{copy.total}</span>
              <strong>{copy.totalValue}</strong>
            </div>
            <div className="hitl-gate" aria-live="polite">
              <i
                className={`ti ${
                  step === 2
                    ? "ti-ticket"
                    : step === 3
                      ? "ti-circle-x"
                      : step === 1
                        ? "ti-user-check"
                        : "ti-lock"
                }`}
              ></i>
              <span>
                <b>{copy.outcome[step]}</b>
                <small>{copy.status[step]}</small>
              </span>
            </div>
            <p>{copy.receipt[step]}</p>
          </section>
        </div>
      </div>
      <p className="stage-conclusion">{copy.conclusion}</p>
    </VisualStage>
  );
}

/* ---- MCP：一次真实工单查询 ---- */

const MCP_STEPS = [
  {
    label: "提出问题",
    part: "host",
    call: "等待选择工具",
    status: "还没有访问外部系统",
    detail: "用户只说想查什么；AI 应用负责接住问题，并决定这次可以使用哪些连接。",
  },
  {
    label: "找到工具",
    part: "server",
    call: "发现 get_ticket",
    status: "工具说明：按编号读取一条工单",
    detail: "工单服务通过 MCP 告诉应用：这里有一个 get_ticket 工具，以及它需要的参数。",
  },
  {
    label: "发送查询",
    part: "link",
    call: "get_ticket({ id: 1024 })",
    status: "请求沿 MCP 连接交给工单服务",
    detail: "模型提出工具名和参数，应用中的 MCP Client 按协议把这次查询发给工单服务。",
  },
  {
    label: "检查权限",
    part: "system",
    call: "get_ticket({ id: 1024 })",
    status: "当前测试账号：允许只读工单 ✓",
    detail: "工单系统仍会检查当前账号是否能读取 #1024；使用 MCP 不会跳过登录和授权。",
  },
  {
    label: "显示结果",
    part: "result",
    call: "get_ticket({ id: 1024 })",
    status: "真实结果已经返回",
    detail: "应用把工单系统返回的负责人展示给用户；“小林”不是模型猜出来的。",
  },
];

export function McpVisual() {
  const { index: step, select: setStep } = useManualSteps(MCP_STEPS.length);
  const currentStep = MCP_STEPS[step]!;
  const on = (part: string) => (currentStep.part === part ? " current" : "");
  return (
    <VisualStage
      label="MCP 查询真实工单图解"
      className="mcp-scene"
      onPrevious={() => setStep(step - 1)}
      onNext={() => setStep(step + 1)}
    >
      <VisualChoices
        items={MCP_STEPS.map((item) => item.label)}
        index={step}
        onSelect={setStep}
        label="查工单阶段"
        className="mcp-stage-choices"
      />
      <div className="mcp-case-study">
        <header className={on("host")}>
          <small>用户问题</small>
          <strong>“工单 #1024 谁负责？”</strong>
        </header>
        <div className="mcp-case-path">
          <button
            type="button"
            className={`mcp-case-node visual-selectable${on("host")}`}
            aria-pressed={currentStep.part === "host"}
            onClick={() => setStep(0)}
          >
            <small>Host</small>
            <strong>AI 应用</strong>
            <span>MCP Client 在应用内</span>
          </button>
          <button
            type="button"
            className={`mcp-case-link visual-selectable${on("link")}`}
            aria-pressed={currentStep.part === "link"}
            onClick={() => setStep(2)}
          >
            <i aria-hidden="true">→</i>
            <code>{currentStep.call}</code>
          </button>
          <button
            type="button"
            className={`mcp-case-node visual-selectable${on("server")}`}
            aria-pressed={currentStep.part === "server"}
            onClick={() => setStep(1)}
          >
            <small>MCP Server</small>
            <strong>工单服务</strong>
            <code>get_ticket</code>
          </button>
          <button
            type="button"
            className={`mcp-case-node visual-selectable${on("system")}`}
            aria-pressed={currentStep.part === "system"}
            onClick={() => setStep(3)}
          >
            <small>外部系统</small>
            <strong>工单系统</strong>
            <span>{step >= 3 ? "只读权限 ✓" : "保存真实工单"}</span>
          </button>
        </div>
        <button
          type="button"
          className={`mcp-case-result visual-selectable${on("result")}`}
          aria-pressed={currentStep.part === "result"}
          onClick={() => setStep(4)}
        >
          <span>
            <small>本轮状态</small>
            <strong>{currentStep.status}</strong>
          </span>
          <code>{step >= 4 ? "#1024 登录失败 · 负责人：小林" : "结果等待中"}</code>
        </button>
      </div>
      <p className="scene-caption" aria-live="polite">
        {currentStep.detail}
      </p>
      <p className="stage-conclusion">
        MCP 统一工具怎样被发现和调用；真实数据与访问权限仍由外部系统负责。
      </p>
    </VisualStage>
  );
}

/* ---- Agent Skill：一份说明，按需带上配套材料 ---- */

const SKILL_FILES = [
  {
    id: "skill",
    name: "SKILL.md",
    kind: "入口",
    when: "先看说明",
    action: "读取入口",
    detail: "SKILL.md 写清这个 Skill 做什么、什么时候使用，以及应该怎样完成任务。",
    preview: (
      <div className="skill-doc">
        <div className="skill-rules">
          <span>这个 Skill：帮助发布视频</span>
          <span>什么时候用：准备发布或检查视频时</span>
          <span>怎么做：读取规则 → 检查 → 生成结果</span>
        </div>
      </div>
    ),
  },
  {
    id: "references",
    name: "references/平台规则.md",
    kind: "可选",
    when: "读取资料",
    action: "读取文件",
    detail: "Agent 可以读取文件，所以较长的平台规则和团队知识可以和 Skill 放在一起。",
    preview: (
      <div className="skill-doc">
        <div className="skill-rules">
          <span>视频比例：9:16</span>
          <span>标题：不超过 20 字</span>
          <span>发布前：检查封面和字幕</span>
        </div>
      </div>
    ),
  },
  {
    id: "scripts",
    name: "scripts/检查视频.mjs",
    kind: "可选",
    when: "执行命令",
    action: "执行脚本",
    detail: "Agent 可以执行命令，所以重复、固定的检查可以直接交给脚本完成。",
    preview: <Terminal>{"$ node scripts/检查视频.mjs\n✓ 尺寸正确\n✓ 字幕存在"}</Terminal>,
  },
  {
    id: "assets",
    name: "assets/封面模板.png",
    kind: "可选",
    when: "使用模板",
    action: "使用模板",
    detail: "模板和素材也可以放进文件夹，Agent 完成任务时直接使用。",
    preview: (
      <div className="skill-assets">
        <div className="skill-slide">
          <b>视频封面</b>
          <i></i>
          <i></i>
        </div>
        <div className="skill-slide">
          <b>标题位置</b>
          <i></i>
        </div>
        <div className="skill-slide">
          <b>产品画面</b>
          <i></i>
          <i></i>
        </div>
      </div>
    ),
  },
];

export function AgentSkillVisual() {
  const { index: step, select: setStep } = useManualSteps(SKILL_FILES.length);
  const file = SKILL_FILES[step]!;
  return (
    <VisualStage
      label="Skill 组成与按需加载图解"
      className="skill-scene"
      onPrevious={() => setStep(step - 1)}
      onNext={() => setStep(step + 1)}
    >
      <div className="skill-task-strip">
        <span>
          <small>当前任务</small>
          <strong>准备一条视频并完成发布前检查</strong>
        </span>
        <em>{file.when}</em>
      </div>
      <div className="skill-layout">
        <div className="project-tree skill-tree">
          <strong>
            video-publisher/<small>一个 Skill 文件夹</small>
          </strong>
          {SKILL_FILES.map((item, index) => (
            <button
              type="button"
              className={`visual-selectable${index === step ? " active" : ""}`}
              aria-pressed={index === step}
              onClick={() => setStep(index)}
              key={item.id}
            >
              <b>⌁ {item.name}</b>
              <em>{item.kind}</em>
            </button>
          ))}
        </div>
        <div className="skill-agent-node">
          <div className="skill-agent-face" aria-hidden="true">
            <i className="ti ti-ai-agent"></i>
          </div>
          <small>Agent</small>
          <strong>{file.action}</strong>
          <i className="skill-agent-link left" aria-hidden="true"></i>
          <i className="skill-agent-link right" aria-hidden="true"></i>
        </div>
        <div className="skill-preview" aria-live="polite">
          <div className="skill-preview-head">
            <small>{file.when}</small>
            <strong>{file.name}</strong>
          </div>
          {file.preview}
          <p>{file.detail}</p>
        </div>
      </div>
      <p className="stage-conclusion">
        Skill 是一个文件夹，入口是 SKILL.md；其他文件按任务需要添加。
      </p>
    </VisualStage>
  );
}

/* ---- Sub Agent：并行委派、独立执行与汇总冲突 ---- */

const SUB_LANES = [
  {
    id: "research",
    task: "查官方资料",
    input: "目标：核对 API 用法",
    output: "3 条带链接的结论",
    progress: 70,
  },
  {
    id: "review",
    task: "检查代码风险",
    input: "目标：审这次改动",
    output: "2 处风险 + 建议",
    progress: 55,
  },
  {
    id: "build",
    task: "实现不同文件",
    input: "目标：改 nav.jsx",
    output: "patch + 构建通过",
    progress: 80,
  },
];

export function SubAgentVisual() {
  const { index: step, select: setStep } = useManualSteps(SUB_LANES.length + 2);
  const merging = step === SUB_LANES.length + 1;
  const captions = [
    "主 Agent 写清每个子任务的目标、输入、权限和交付格式，避免多个 Agent 做同一件事。",
    ...SUB_LANES.map((lane) => `Sub Agent「${lane.task}」在独立上下文中执行，互不占对方的窗口。`),
    "主 Agent 汇总证据、解决冲突：两个子任务都提到 nav.jsx，保留通过构建的版本。",
  ];
  const laneState = (index: number) => {
    if (step === index + 1) return "running";
    if (step > index + 1) return "done";
    return "idle";
  };
  return (
    <VisualStage
      label="Sub Agent 委派关系图解"
      className="sub-scene"
      onPrevious={() => setStep(step - 1)}
      onNext={() => setStep(step + 1)}
    >
      <div className="sub-layout">
        <button
          type="button"
          className={`sub-main visual-selectable${step === 0 ? " current" : ""}`}
          aria-pressed={step === 0}
          onClick={() => setStep(0)}
        >
          <small>主 Agent</small>
          <strong>{step === 0 ? "拆出 3 个边界清楚的子任务" : "等待各 Sub Agent 交付"}</strong>
        </button>
        <div className="sub-fan" aria-hidden="true">
          <i></i>
          <i></i>
          <i></i>
        </div>
        <div className="sub-lanes">
          {SUB_LANES.map((lane, index) => {
            const state = laneState(index);
            return (
              <button
                type="button"
                className={`sub-lane visual-selectable ${state}`}
                aria-pressed={step === index + 1}
                onClick={() => setStep(index + 1)}
                key={lane.id}
              >
                <small>Sub Agent</small>
                <strong>{lane.task}</strong>
                <span>
                  {state === "done"
                    ? `✓ ${lane.output}`
                    : state === "running"
                      ? "执行中…"
                      : lane.input}
                </span>
                <span className="sub-progress" aria-hidden="true">
                  <i
                    style={{
                      width:
                        state === "done"
                          ? "100%"
                          : state === "running"
                            ? `${lane.progress}%`
                            : "0%",
                    }}
                  ></i>
                </span>
              </button>
            );
          })}
        </div>
        <button
          type="button"
          className={`sub-conflict visual-selectable${merging ? " current" : ""}`}
          aria-pressed={merging}
          onClick={() => setStep(SUB_LANES.length + 1)}
        >
          <small>{merging ? "汇总时发现的冲突" : "汇总结果"}</small>
          <span>
            {merging
              ? "两个子任务都涉及 nav.jsx → 保留构建通过的版本，重新检查一次。"
              : "接收并核对 3 份结果"}
          </span>
        </button>
      </div>
      <p className="scene-caption" aria-live="polite">
        {captions[step]}
      </p>
      <p className="stage-conclusion">
        Sub Agent 适合边界清楚、可以独立验收的工作；拆分本身也会带来协调成本。
      </p>
    </VisualStage>
  );
}
