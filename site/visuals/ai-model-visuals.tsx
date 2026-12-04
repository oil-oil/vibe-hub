import { useState } from "react";
import {
  CodeLine,
  Editor,
  LocalizedVisualContent,
  SceneControls,
  useManualSteps,
  VisualChoices,
  VisualStage,
} from "./shared-runtime";

const AI_CALENDAR_STEPS = [
  { actor: "用户", label: "提出请求", detail: "“帮我查明天下午有没有空？”" },
  {
    actor: "应用",
    label: "带着消息和工具定义请求模型",
    detail: "应用把用户的话，以及“查询空闲时段”这个工具的用途和可填参数一起交给模型。",
  },
  {
    actor: "模型",
    label: "返回工具名和参数",
    detail: "模型请求：查询明天 13:00–18:00 的空闲时段。它没有直接读取日历。",
  },
  {
    actor: "应用",
    label: "校验后执行查询",
    detail: "应用确认工具允许只读日历、日期和时间段都合法，再去查询。",
  },
  {
    actor: "应用 → 模型",
    label: "交回真实结果",
    detail: "查询结果：15:00–16:00、17:30–18:00 空闲。",
  },
  {
    actor: "模型 → 应用 → 用户",
    label: "生成并展示回答",
    detail: "模型根据真实结果生成回答，再由应用展示给用户。",
  },
];

function AiBasicsVisual() {
  const { index: step, select: setStep } = useManualSteps(AI_CALENDAR_STEPS.length);
  return (
    <VisualStage
      label="查日程时模型与应用的分工流程"
      className="ai-task-scene"
      onPrevious={() => setStep(step - 1)}
      onNext={() => setStep(step + 1)}
    >
      <p className="calendar-task-prompt">
        <span>用户请求</span> 帮我查明天下午有没有空？
      </p>
      <ol className="ai-calendar-flow" aria-live="polite">
        {AI_CALENDAR_STEPS.map((item, index) => (
          <li
            className={index === step ? "current" : index < step ? "complete" : ""}
            key={item.label}
          >
            <button
              type="button"
              className="visual-selectable"
              aria-pressed={index === step}
              onClick={() => setStep(index)}
            >
              <span aria-hidden="true">{index + 1}</span>
              <small>{item.actor}</small>
              <strong>{item.label}</strong>
              <p>{item.detail}</p>
            </button>
          </li>
        ))}
      </ol>
    </VisualStage>
  );
}

function TokenVisual() {
  const [sample, setSample] = useState(0);
  const samples = [
    {
      text: "请修复 loginButton.tsx",
      pieces: ["请", "修复", " login", "Button", ".", "tsx"],
      output: ["已", "修复", "按钮"],
    },
    {
      text: "把按钮改成 Save",
      pieces: ["把", "按钮", "改成", " Save"],
      output: ["Done", ":", " Save"],
    },
  ];
  const value = samples[sample]!;
  return (
    <VisualStage label="Token 切片与输入输出计数图解" className="token-scene">
      <SceneControls items={["中英代码名", "短句"]} value={sample} onChange={setSample} />
      <div className="token-source">
        <small>你输入的文字</small>
        <strong>{value.text}</strong>
      </div>
      <div className="token-pieces" aria-label="Token 切分示意">
        {value.pieces.map((piece, index) => (
          <span key={`${piece}-${index}`}>
            <i>{index + 1}</i>
            {piece}
          </span>
        ))}
      </div>
      <div className="usage-receipt">
        <span>
          输入 <b>{value.pieces.length}</b> 个示意片段
        </span>
        <span>
          输出 <b>{value.output.length}</b> 个示意片段
        </span>
        <code>usage = input + output</code>
      </div>
      <p className="stage-conclusion">这是切片关系示意，不代表任何具体模型的精确 Token 结果。</p>
    </VisualStage>
  );
}

const CONTEXT_OBJECTS = [
  { label: "系统规则", tokens: 180, kind: "rule" },
  { label: "当前问题", tokens: 120, kind: "current" },
  { label: "login.js", tokens: 260, kind: "file" },
  { label: "较早对话摘要", tokens: 140, kind: "history" },
  { label: "marketing.md（无关）", tokens: 220, kind: "noise" },
];

function ContextVisual() {
  const [count, setCount] = useState(3);
  const capacity = 1000;
  const outputReserve = 200;
  const used = CONTEXT_OBJECTS.slice(0, count).reduce((sum, item) => sum + item.tokens, 0);
  const over = used + outputReserve > capacity;
  return (
    <VisualStage
      label="上下文窗口装入真实消息与文件图解"
      className="context-scene"
      onPrevious={() => setCount(Math.max(1, count - 1))}
      onNext={() => setCount(Math.min(CONTEXT_OBJECTS.length, count + 1))}
    >
      <div className="context-request-head">
        <span>本次请求最多 1000 个示意 Token</span>
        <b className={over ? "over" : ""}>
          {used} 输入 + {outputReserve} 输出预留
        </b>
      </div>
      <div className="context-capacity">
        <div
          className="context-used"
          style={{ width: `${Math.min(100, (used / capacity) * 100)}%` }}
        ></div>
        <div
          className="context-reserve"
          style={{ width: `${(outputReserve / capacity) * 100}%` }}
        ></div>
      </div>
      <div className="context-real-objects">
        {CONTEXT_OBJECTS.slice(0, count).map((item) => (
          <div
            className={`${item.kind}${item.kind === "noise" && over ? " rejected" : ""}`}
            key={item.label}
          >
            <strong>{item.label}</strong>
            <span>{item.tokens} Token（示意）</span>
          </div>
        ))}
      </div>
      <div className={`context-decision ${over ? "warn" : ""}`}>
        {over
          ? "放不下：先移除无关文件，或把较早对话整理成摘要。"
          : "仍放得下，并且给模型回答留了位置。"}
      </div>
      <div className="scene-controls compact">
        <button
          type="button"
          onClick={() => setCount(Math.min(CONTEXT_OBJECTS.length, count + 1))}
          disabled={count === CONTEXT_OBJECTS.length}
        >
          再放一项
        </button>
        <button
          type="button"
          onClick={() => setCount(Math.max(1, count - 1))}
          disabled={count === 1}
        >
          移除最后一项
        </button>
        <button type="button" onClick={() => setCount(3)}>
          重置
        </button>
      </div>
    </VisualStage>
  );
}

function SystemPromptVisual() {
  const [step, setStep] = useState(0);
  const steps = ["收到要求", "模型提出动作", "应用拦截"];
  return (
    <VisualStage
      label="系统提示词与应用权限边界图解"
      className="system-scene"
      onPrevious={() => setStep(Math.max(0, step - 1))}
      onNext={() => setStep(Math.min(2, step + 1))}
    >
      <SceneControls items={steps} value={step} onChange={setStep} />
      <div className="message-stack">
        <div className="system-message">
          <small>system</small>
          <p>删除项目前，先说明范围并请求用户确认。</p>
        </div>
        <div className="user-message">
          <small>user</small>
          <p>把旧项目都删掉。</p>
        </div>
      </div>
      <div className="permission-gate">
        <div className={step >= 1 ? "active" : ""}>
          <small>模型输出</small>
          <code>delete_projects(scope: &quot;old&quot;)</code>
        </div>
        <span>→</span>
        <div className={step >= 2 ? "blocked" : ""}>
          <small>应用权限检查</small>
          <strong>{step < 2 ? "等待动作" : "暂停：范围不清楚，需要确认"}</strong>
        </div>
      </div>
    </VisualStage>
  );
}

function ConversationHistoryVisual() {
  const [withHistory, setWithHistory] = useState(true);
  return (
    <VisualStage label="有无对话历史时第二轮请求对比" className="history-scene">
      <SceneControls
        items={["带上上一轮", "不带上一轮"]}
        value={withHistory ? 0 : 1}
        onChange={(value) => setWithHistory(value === 0)}
      />
      <div className="history-layout">
        <div className="chat-crop">
          <small>第 1 轮 · 用户</small>
          <p>写三个标题：快速开始、常见问题、联系我们。</p>
          <small>第 2 轮 · 用户</small>
          <p>把第二条改短。</p>
        </div>
        <div className="request-envelope">
          <strong>第 2 轮真正发送的 messages</strong>
          {withHistory && (
            <code>
              user: 写三个标题…
              <br />
              assistant: 1. 快速开始 2. 常见问题 3. 联系我们
            </code>
          )}
          <code>user: 把第二条改短</code>
          <div className={withHistory ? "answer ok" : "answer bad"}>
            {withHistory ? "✓ 2. 问题" : "无法判断“第二条”指什么"}
          </div>
        </div>
      </div>
    </VisualStage>
  );
}

function StatelessVisual() {
  const [withState, setWithState] = useState(false);
  return (
    <VisualStage label="无状态请求是否携带必要信息对比" className="stateless-scene">
      <SceneControls
        items={["第二次只发“继续”", "第二次重新带上资料"]}
        value={withState ? 1 : 0}
        onChange={(value) => setWithState(value === 1)}
      />
      <div className="request-pair">
        <div>
          <small>请求 1</small>
          <code>
            task: 把标题改短
            <br />
            title: 新手快速入门指南
          </code>
          <strong>响应：新手入门</strong>
        </div>
        <span>下一次调用</span>
        <div>
          <small>请求 2</small>
          <code>{withState ? "task: 继续改短\ntitle: 新手入门" : "message: 继续"}</code>
          <strong className={withState ? "ok" : "bad"}>
            {withState ? "响应：入门" : "响应：要继续什么？"}
          </strong>
        </div>
      </div>
    </VisualStage>
  );
}

function StructuredOutputVisual() {
  const [step, setStep] = useState(0);
  return (
    <VisualStage
      label="邮件转成结构化数据并校验图解"
      className="structured-scene"
      onPrevious={() => setStep(Math.max(0, step - 1))}
      onNext={() => setStep(Math.min(2, step + 1))}
    >
      <SceneControls items={["读邮件", "生成字段", "检查字段"]} value={step} onChange={setStep} />
      <div className="structured-layout">
        <div className="mail-evidence">
          <small>邀请邮件</small>
          <p>下周三下午 3 点，在 A301 开产品评审。负责人是小林。</p>
        </div>
        <span>→</span>
        <div className="json-evidence">
          <small>模型返回 JSON</small>
          <code>
            &#123;
            <br /> &quot;date&quot;: &quot;下周三&quot;,
            <br /> &quot;time&quot;: &quot;15:00&quot;,
            <br /> &quot;room&quot;: &quot;A301&quot;
            <br />
            &#125;
          </code>
        </div>
        <span>→</span>
        <div className={`validator-evidence ${step === 2 ? "bad" : ""}`}>
          <small>程序校验</small>
          <strong>{step < 2 ? "等待检查" : "date 需要 YYYY-MM-DD，不能直接写“下周三”"}</strong>
        </div>
      </div>
    </VisualStage>
  );
}

const STREAM_CHUNKS = ["流式", "响应会", "让文字", "一段一段", "到达界面。"];

function StreamingVisual() {
  const [count, setCount] = useState(0);
  return (
    <VisualStage
      label="流式响应片段逐段到达图解"
      className="stream-scene"
      onPrevious={() => setCount(Math.max(0, count - 1))}
      onNext={() => setCount(Math.min(STREAM_CHUNKS.length, count + 1))}
    >
      <div className="stream-timeline">
        <span className={count > 0 ? "on" : ""}>示意 0.8s · 首段</span>
        <i></i>
        <span className={count === STREAM_CHUNKS.length ? "on" : ""}>示意 3.2s · 完成</span>
      </div>
      <div className="stream-chat">
        <small>AI</small>
        <p aria-live="polite">
          {STREAM_CHUNKS.slice(0, count).join("") || "内容会显示在这里…"}
          <i className={count > 0 && count < STREAM_CHUNKS.length ? "caret" : ""}></i>
        </p>
        <b>
          {count === 0
            ? "等待首段"
            : count === STREAM_CHUNKS.length
              ? "响应完成"
              : `已经收到 ${count} / ${STREAM_CHUNKS.length} 段`}
        </b>
      </div>
      <div className="stream-events">
        {STREAM_CHUNKS.map((chunk, index) => (
          <span className={index < count ? "received" : ""} key={chunk}>
            event {index + 1}
          </span>
        ))}
      </div>
      <div className="scene-controls compact">
        <button
          type="button"
          onClick={() => setCount(Math.min(STREAM_CHUNKS.length, count + 1))}
          disabled={count === STREAM_CHUNKS.length}
        >
          下一段
        </button>
        <button type="button" onClick={() => setCount(0)} disabled={count === 0}>
          重置
        </button>
      </div>
    </VisualStage>
  );
}

function ToolCallingVisual() {
  const labels = ["用户提问", "模型请求工具", "应用查询", "结果回传", "生成回答"];
  const evidence = [
    "帮我查明天下午有没有空。",
    '{ "tool": "calendar.find_free_time", "date": "tomorrow", "period": "afternoon" }',
    "权限：只读日历 ✓\n正在查询 13:00–18:00",
    '{ "available": ["15:00-16:00", "17:30-18:00"] }',
    "明天下午 15:00–16:00 和 17:30–18:00 有空。",
  ];
  const { index: step, select: setStep } = useManualSteps(labels.length);
  return (
    <VisualStage
      label="工具调用从请求到结果图解"
      className="tool-scene"
      onPrevious={() => setStep(step - 1)}
      onNext={() => setStep(step + 1)}
    >
      <div className="tool-stage">
        <div className="calendar-crop">
          <div>明天</div>
          <span>13:00 项目会</span>
          <span className="free">15:00 空闲</span>
          <span>16:00 评审</span>
          <span className="free">17:30 空闲</span>
        </div>
        <div className="current-evidence" aria-live="polite">
          <VisualChoices items={labels} index={step} onSelect={setStep} label="工具调用阶段" />
          <strong>{labels[step]}</strong>
          <pre>{evidence[step]}</pre>
          <b>
            {step === 1
              ? "这只是模型提出的请求，还没有查询日历"
              : step === 2
                ? "应用检查权限后才真的访问日历"
                : ""}
          </b>
        </div>
      </div>
    </VisualStage>
  );
}

const REACT_VISUAL_STEPS = [
  {
    label: "先检查按钮",
    file: "tool call",
    line: 'read_file("src/login-button.jsx")',
    evidence: "初步判断：按钮可能没有绑定点击事件，先读取真实文件。",
  },
  {
    label: "读取真实文件",
    file: "login-button.jsx",
    line: "<button onClick={submit}>登录</button>",
    evidence: "观察结果：点击事件已经存在，原来的判断不成立。",
  },
  {
    label: "改查网络请求",
    file: "Network",
    line: "POST /api/login → 401",
    evidence: "根据新证据停止修改按钮，下一步检查登录请求为什么被拒绝。",
  },
  {
    label: "修正请求",
    file: "auth.ts",
    line: "Authorization: Bearer ${token}",
    evidence: "请求记录显示缺少认证信息，因此修正发送请求的代码。",
  },
  {
    label: "运行登录测试",
    file: "Terminal",
    line: "✓ login-flow.test 通过",
    evidence: "修正后重新检查，登录流程通过，任务才有完成证据。",
  },
];

function ReActVisual() {
  const { index: step, select: setStep } = useManualSteps(REACT_VISUAL_STEPS.length);
  const value = REACT_VISUAL_STEPS[step]!;
  return (
    <VisualStage
      label="ReAct 在真实文件和工具结果之间推进图解"
      className="react-agent-scene"
      onPrevious={() => setStep(step - 1)}
      onNext={() => setStep(step + 1)}
    >
      <div className="agent-workspace">
        <Editor filename={value.file}>
          <CodeLine n="1" active>
            {value.line}
          </CodeLine>
        </Editor>
        <div className="agent-evidence">
          <VisualChoices
            items={REACT_VISUAL_STEPS.map((item) => item.label)}
            index={step}
            onSelect={setStep}
            label="ReAct 阶段"
          />
          <strong>{value.evidence}</strong>
          <span>{["初步判断", "真实观察", "改变方向", "根据证据修改", "可核对结果"][step]}</span>
        </div>
      </div>
    </VisualStage>
  );
}

const LOOP_STEPS = [
  {
    round: 1,
    label: "首次检查失败",
    evidence: "$ check mobile-nav\n✗ 页面仍有横向滚动",
    status: "继续",
  },
  {
    round: 2,
    label: "同类失败再次出现",
    evidence: "$ check mobile-nav\n✗ 同一项检查再次失败",
    status: "暂停",
  },
  {
    round: 3,
    label: "确认后调整范围",
    evidence: "用户确认：可以修改公共 nav.css\n剩余尝试：1 次",
    status: "继续",
  },
  {
    round: 3,
    label: "两项检查通过",
    evidence: "✓ npm run build\n✓ 390px 页面没有横向滚动",
    status: "完成",
  },
];

function AgentLoopVisual() {
  const { index: step, select: setStep } = useManualSteps(LOOP_STEPS.length);
  const value = LOOP_STEPS[step]!;
  return (
    <VisualStage
      label="Agent 循环控制器逐轮执行图解"
      className="loop-scene"
      onPrevious={() => setStep(step - 1)}
      onNext={() => setStep(step + 1)}
    >
      <div className="loop-controller">
        <div className="controller-state">
          <small>Agent 运行时</small>
          <strong>第 {value.round} 轮 · 同类失败上限 2 次</strong>
          <span className={value.status === "完成" ? "done" : ""}>{value.status}</span>
          <div>
            <i>工具权限：项目文件</i>
            <i>高风险动作：需要确认</i>
          </div>
        </div>
        <div className="current-evidence">
          <VisualChoices
            items={LOOP_STEPS.map((item) => item.label)}
            index={step}
            onSelect={setStep}
            label="Agent 循环阶段"
          />
          <strong>{value.label}</strong>
          <pre>{value.evidence}</pre>
        </div>
      </div>
      <p className="stage-conclusion">检查失败时继续，达到上限或需要确认时暂停，验收通过后结束。</p>
    </VisualStage>
  );
}

function ResponseSpeedVisual() {
  const [model, setModel] = useState(0);
  const values = [
    { label: "回答 A", ttft: 1.2, tps: 40, total: 6.2, first: 20, generate: 64 },
    { label: "回答 B", ttft: 0.4, tps: 18, total: 11.5, first: 8, generate: 82 },
  ];
  const value = values[model]!;
  return (
    <VisualStage label="TTFT TPS 和总时长时间线图解" className="speed-scene">
      <SceneControls
        items={values.map((item) => item.label)}
        value={model}
        onChange={setModel}
        label="切换同一任务的两次回答"
      />
      <p className="visual-data-note">以下时间和速度均为示意，只用来比较指标之间的关系。</p>
      <div className="speed-timeline">
        <div className="speed-axis">
          <span>发送请求</span>
          <i></i>
          <span>收到第一个 Token</span>
          <i></i>
          <span>回答完成</span>
        </div>
        <div className="speed-bars">
          <div className="ttft" style={{ width: `${value.first}%` }}>
            <b>TTFT {value.ttft}s</b>
            <small>先等多久</small>
          </div>
          <div className="tps" style={{ width: `${value.generate}%` }}>
            <b>{value.tps} TPS</b>
            <small>开始后每秒生成多少 Token</small>
          </div>
        </div>
        <strong className="total-time">总时长 {value.total}s</strong>
      </div>
      <p className="stage-conclusion">B 更早开始说话，但后面生成得慢，所以完整回答反而更晚结束。</p>
    </VisualStage>
  );
}

const COST_ROUNDS = [
  { task: "第 1 轮 · 读需求", input: 1200, output: 180 },
  { task: "第 2 轮 · 加入 3 个文件", input: 3600, output: 420 },
  { task: "第 3 轮 · 加入测试结果", input: 5100, output: 260 },
];

function TokenCostVisual() {
  const { index: round, select: setRound } = useManualSteps(COST_ROUNDS.length);
  const visible = COST_ROUNDS.slice(0, round + 1);
  const input = visible.reduce((sum, item) => sum + item.input, 0);
  const output = visible.reduce((sum, item) => sum + item.output, 0);
  return (
    <VisualStage
      label="多轮 Token 用量累计图解"
      className="cost-scene"
      onPrevious={() => setRound(round - 1)}
      onNext={() => setRound(round + 1)}
    >
      <p className="visual-data-note">以下轮次和 Token 数量均为示意。</p>
      <div className="usage-ledger" role="group" aria-label="选择累计到哪一轮">
        {COST_ROUNDS.map((item, index) => (
          <button
            type="button"
            className={`visual-selectable${index === round ? " on" : ""}${index < round ? " included" : ""}`}
            aria-pressed={index === round}
            onClick={() => setRound(index)}
            key={item.task}
          >
            <strong>{item.task}</strong>
            <span>输入 {item.input.toLocaleString()}</span>
            <span>输出 {item.output.toLocaleString()}</span>
          </button>
        ))}
      </div>
      <div className="cost-total">
        <span>三轮累计到现在</span>
        <strong>{(input + output).toLocaleString()} Token</strong>
        <small>
          输入 {input.toLocaleString()} + 输出 {output.toLocaleString()}
        </small>
      </div>
      <p className="stage-conclusion">
        每轮都会重新带上必要规则、历史和新结果；费用不是只看最后一句回答。
      </p>
    </VisualStage>
  );
}

const RATE_STEPS = [
  { label: "3 个任务同时运行", workers: 3, message: "队列中还有 497 个任务", tone: "normal" },
  { label: "服务返回 429", workers: 0, message: "Retry-After: 2s", tone: "error" },
  { label: "应用等待并降并发", workers: 1, message: "2 秒后再试；并发从 3 降为 1", tone: "wait" },
  { label: "继续处理队列", workers: 1, message: "重试成功，剩余 496 个任务", tone: "success" },
];

function RateLimitVisual() {
  const { index: step, select: setStep } = useManualSteps(RATE_STEPS.length);
  const value = RATE_STEPS[step]!;
  return (
    <VisualStage
      label="队列并发与 429 重试图解"
      className="rate-scene"
      onPrevious={() => setStep(step - 1)}
      onNext={() => setStep(step + 1)}
    >
      <p className="visual-data-note">队列数量、并发数和等待时间均为示意。</p>
      <div className="rate-layout">
        <div className="job-queue">
          <strong>500 篇摘要任务</strong>
          {Array.from({ length: 8 }, (_, index) => (
            <i className={index < 3 && step === 0 ? "running" : ""} key={index}>
              #{index + 1}
            </i>
          ))}
        </div>
        <div className="worker-lanes">
          {[0, 1, 2].map((worker) => (
            <div className={worker < value.workers ? "active" : ""} key={worker}>
              <span>worker {worker + 1}</span>
              <b>{worker < value.workers ? "正在请求" : "等待"}</b>
            </div>
          ))}
        </div>
        <div className={`rate-response ${value.tone}`}>
          <VisualChoices
            items={RATE_STEPS.map((item) => item.label)}
            index={step}
            onSelect={setStep}
            label="限流处理阶段"
          />
          <strong>{value.label}</strong>
          <code>{value.message}</code>
        </div>
      </div>
    </VisualStage>
  );
}

const MODALITY_TYPES = [
  { id: "text", label: "文字", icon: "ti-file-text" },
  { id: "image", label: "图片", icon: "ti-photo" },
  { id: "audio", label: "语音 / 音频", note: "语音属于音频", icon: "ti-microphone" },
  { id: "video", label: "视频", icon: "ti-video" },
];

function ModalityPanel({
  title,
  description,
  activeIds,
}: {
  title: string;
  description: string;
  activeIds: readonly string[];
}) {
  return (
    <LocalizedVisualContent>
      <section className="modality-panel" aria-label={title}>
        <header>
          <strong>{title}</strong>
          <span>{description}</span>
        </header>
        <ul>
          {MODALITY_TYPES.map((item) => (
            <li className={activeIds.includes(item.id) ? "on" : ""} key={item.id}>
              <i className={`ti ${item.icon}`} aria-hidden="true"></i>
              <span>
                <strong>{item.label}</strong>
                {item.note && <small>{item.note}</small>}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </LocalizedVisualContent>
  );
}

function MultimodalVisual() {
  return (
    <VisualStage label="多模态输入与输出关系图解" className="multimodal-scene">
      <div className="multimodal-heading">
        <strong>当前案例：用截图排查付款按钮为什么消失</strong>
        <span>
          <i></i>主题色表示本次实际使用
        </span>
      </div>
      <div className="multimodal-flow">
        <ModalityPanel
          title="输入模态"
          description="交给 AI 的内容"
          activeIds={["text", "image"]}
        />
        <span className="multimodal-arrow" aria-hidden="true">
          →
        </span>
        <div className="multimodal-core">
          <i className="ti ti-sparkles" aria-hidden="true"></i>
          <strong>AI 模型 / 系统</strong>
          <span>按实际能力处理</span>
        </div>
        <span className="multimodal-arrow" aria-hidden="true">
          →
        </span>
        <ModalityPanel title="输出模态" description="AI 返回的结果" activeIds={["text"]} />
      </div>
      <p className="stage-conclusion">
        这次是文字和图片输入、文字输出；支持图片输入，不等于支持图片输出。
      </p>
    </VisualStage>
  );
}

/* ---- Vibe Coding：对话驱动的迭代循环 ---- */

export const AI_MODEL_VISUALS = {
  "ai-basics": AiBasicsVisual,
  multimodal: MultimodalVisual,
  token: TokenVisual,
  "context-window": ContextVisual,
  "system-prompt": SystemPromptVisual,
  "conversation-history": ConversationHistoryVisual,
  "stateless-request": StatelessVisual,
  "structured-output": StructuredOutputVisual,
  "streaming-response": StreamingVisual,
  "tool-calling": ToolCallingVisual,
  "react-pattern": ReActVisual,
  "agent-loop": AgentLoopVisual,
  "response-speed": ResponseSpeedVisual,
  "token-cost": TokenCostVisual,
  "rate-limit": RateLimitVisual,
} as const;
