import { useContext, useState } from "react";
import {
  BrowserPane,
  CodeLine,
  Editor,
  LocalizedVisualContent,
  useManualSteps,
  VisualChoices,
  VisualLocaleContext,
  VisualStage,
} from "../shared-runtime";

const VIBE_CODE_LINES = [
  { n: 1, text: "function Todo() {" },
  { n: 2, text: "  const [tasks, setTasks] = useState([])" },
  { n: 3, text: "  const add = () => setTasks([...tasks, text])" },
  { n: 4, text: "}" },
];

const VIBE_STEPS = [
  {
    note: "第 1 轮 · 你提出目标",
    messages: [{ from: "user", text: "帮我做一个待办页面：能添加任务，点圆圈标记完成。" }],
    code: [],
    preview: 0,
    caption: "先给目标和现有项目，不必先写成一份僵硬模板。",
  },
  {
    note: "第 1 轮 · AI 生成第一版",
    messages: [{ from: "ai", text: "收到，先搭出能运行的第一版。" }],
    code: VIBE_CODE_LINES,
    preview: 1,
    caption: "工具只产生候选改动，不代表功能已经正确。",
  },
  {
    note: "第 2 轮 · 你运行并观察",
    messages: [{ from: "user", text: "我试了下：添加后输入框没清空，完成的任务也没标记。" }],
    code: VIBE_CODE_LINES,
    preview: 2,
    caption: "打开页面亲手操作，用真实结果判断下一轮该补什么。",
  },
  {
    note: "第 2 轮 · AI 按反馈修改",
    messages: [{ from: "ai", text: "明白：提交后清空输入框，完成的任务划线。" }],
    code: [
      VIBE_CODE_LINES[0],
      VIBE_CODE_LINES[1],
      { n: 3, text: "  const add = () => { setTasks(...); clear(); }", changed: true },
      { n: 4, text: "  const toggle = (id) => markDone(id)", changed: true },
    ],
    preview: 3,
    caption: "把“哪里不对”和期望结果说清楚，AI 再改一轮。",
  },
  {
    note: "第 3 轮 · 继续迭代",
    messages: [
      { from: "user", text: "再加个删除按钮。" },
      { from: "ai", text: "已加上，并重新跑了一遍检查。" },
    ],
    code: [
      VIBE_CODE_LINES[0],
      VIBE_CODE_LINES[1],
      { n: 3, text: "  const add = () => { setTasks(...); clear(); }" },
      { n: 4, text: "  const remove = (id) => drop(id)", changed: true },
    ],
    preview: 4,
    caption: "循环继续；重要改动仍要检查差异和测试。",
  },
];

function VibeTodoPreview({ state }: { state: number }) {
  if (state === 0) {
    return (
      <LocalizedVisualContent>
        <div className="vibe-preview-empty">
          <i className="ti ti-cloud-code" aria-hidden="true"></i>
          <span>还没有页面，等你描述要做什么</span>
        </div>
      </LocalizedVisualContent>
    );
  }
  const done = state >= 3;
  const withDelete = state >= 4;
  return (
    <LocalizedVisualContent>
      <div className={`vibe-todo${state === 2 ? " has-issues" : ""}`}>
        <div className="vibe-todo-input">
          <span>{done ? "" : "买牛奶"}</span>
          <b>添加</b>
          {state === 2 && <em className="vibe-issue-tag">残留文字</em>}
        </div>
        <div className={`vibe-todo-row${done ? " done" : ""}`}>
          <i>{done ? "✓" : "○"}</i>
          <span>买牛奶</span>
          {withDelete && <u>删除</u>}
          {state === 2 && <em className="vibe-issue-tag">完成无标记</em>}
        </div>
        <div className="vibe-todo-row">
          <i>○</i>
          <span>写周报</span>
          {withDelete && <u>删除</u>}
        </div>
      </div>
    </LocalizedVisualContent>
  );
}

export function VibeCodingVisual() {
  const { index: step, select: setStep } = useManualSteps(VIBE_STEPS.length);
  const value = VIBE_STEPS[step]!;
  const messages = VIBE_STEPS.slice(0, step + 1).flatMap((item) => item.messages);
  return (
    <VisualStage
      label="Vibe Coding 对话迭代图解"
      className="vibe-scene"
      onPrevious={() => setStep(step - 1)}
      onNext={() => setStep(step + 1)}
    >
      <VisualChoices
        items={VIBE_STEPS.map((item) => item.note)}
        index={step}
        onSelect={setStep}
        label="选择对话轮次"
        className="vibe-round-choices"
      />
      <div className="vibe-layout">
        <div className="vibe-chat">
          <div className="vibe-chat-head">
            <i className="ti ti-sparkles" aria-hidden="true"></i>AI 编码助手
          </div>
          <div className="vibe-chat-body">
            {messages.map((message, index) => (
              <div
                className={`vibe-msg ${message.from}${index >= messages.length - value.messages.length ? " fresh" : ""}`}
                key={`${message.from}-${index}`}
              >
                <small>{message.from === "user" ? "你" : "AI"}</small>
                <p>{message.text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="vibe-work">
          {value.code.length > 0 ? (
            <Editor filename="todo.jsx">
              {value.code
                .filter((line): line is { n: number; text: string; changed?: boolean } =>
                  Boolean(line),
                )
                .map((line) => (
                  <CodeLine
                    n={line.n}
                    active={Boolean(line.changed)}
                    key={`${line.n}-${line.text}`}
                  >
                    {line.text}
                  </CodeLine>
                ))}
            </Editor>
          ) : (
            <div className="vibe-idle-file">
              <i className="ti ti-file-plus" aria-hidden="true"></i>
              <span>todo.jsx 等待创建</span>
            </div>
          )}
          <BrowserPane url="localhost:3000">
            <VibeTodoPreview state={value.preview} />
          </BrowserPane>
        </div>
      </div>
      <p className="vibe-caption">{value.caption}</p>
      <p className="stage-conclusion">自然语言负责推进，运行结果负责纠偏，检查与测试负责兜底。</p>
    </VisualStage>
  );
}

/* ---- MVP：与完整产品的验证对比 ---- */

function MvpFullMock() {
  return (
    <LocalizedVisualContent>
      <div className="mvp-mock mvp-mock-full" aria-hidden="true">
        <div className="mvp-mock-side">
          <b>催款云</b>
          <span>仪表盘</span>
          <span>客户管理</span>
          <span>发票系统</span>
          <span>催款引擎</span>
          <span>多币种</span>
          <span>团队权限</span>
          <span>移动 App</span>
        </div>
        <div className="mvp-mock-main">
          <i></i>
          <i></i>
          <i></i>
          <i></i>
        </div>
      </div>
    </LocalizedVisualContent>
  );
}

function MvpLeanMock() {
  return (
    <LocalizedVisualContent>
      <div className="mvp-mock mvp-mock-lean" aria-hidden="true">
        <strong>自由职业者的催款提醒</strong>
        <span className="mvp-mock-price">¥29 / 月</span>
        <b className="mvp-mock-pay">立即付费试用</b>
        <small>后台由人工完成催款</small>
      </div>
    </LocalizedVisualContent>
  );
}

export function MvpVisual() {
  const [tested, setTested] = useState(false);
  return (
    <VisualStage label="MVP 与完整产品对比图解" className="mvp-scene">
      <p className="mvp-hypothesis">
        <span>同一个待验证假设</span>自由职业者愿意为“自动催款”付费
      </p>
      <div className="mvp-compare">
        <div className="mvp-side">
          <header>
            <strong>完整产品</strong>
            <span>先把想得到的都做出来</span>
          </header>
          <MvpFullMock />
          <ul className="mvp-facts">
            <li>
              <small>功能</small>12+ 个模块
            </li>
            <li>
              <small>投入</small>约 6 个月
            </li>
            <li>
              <small>验证</small>上线后才知道
            </li>
          </ul>
          {tested && (
            <div className="mvp-result bad">
              <b>第 6 个月</b>才发现没人愿意付费，投入已无法收回
            </div>
          )}
        </div>
        <div className="mvp-side lean">
          <header>
            <strong>MVP</strong>
            <span>只验证最危险的假设</span>
          </header>
          <MvpLeanMock />
          <ul className="mvp-facts">
            <li>
              <small>功能</small>1 个核心动作
            </li>
            <li>
              <small>投入</small>约 2 周
            </li>
            <li>
              <small>验证</small>第 1 周就有真实付费
            </li>
          </ul>
          {tested && (
            <div className="mvp-result ok">
              <b>20 人看到报价，5 人真的付费</b>假设有支撑，继续投入
            </div>
          )}
        </div>
      </div>
      <div className="scene-controls compact">
        <button type="button" onClick={() => setTested(true)} disabled={tested}>
          两种做法都开始验证
        </button>
        <button type="button" onClick={() => setTested(false)} disabled={!tested}>
          重置
        </button>
      </div>
      <p className="stage-conclusion">
        MVP 不是把完整产品做薄，而是用最小投入先验证最可能让产品失败的那个假设。
      </p>
    </VisualStage>
  );
}

/* ---- PRD：一项需求从背景到验收是怎样写出来的 ---- */

const PRD_SECTIONS = [
  {
    id: "background",
    title: "背景与问题",
    caption: "先写清谁、在什么场景、遇到什么问题，并标明哪些是事实、哪些是假设。",
  },
  {
    id: "goal",
    title: "目标与衡量",
    caption: "说明希望什么发生变化，以及用什么信号判断有效，不写无法检查的话。",
  },
  {
    id: "concept",
    title: "概念设计",
    caption: "用一句话说清产品概念：在哪个页面多出什么动作，给用户带来什么。",
  },
  {
    id: "prototype",
    title: "原型设计",
    caption: "只画结构、内容和动作，帮助团队对齐理解，不替最终视觉做决定。",
  },
  {
    id: "scope",
    title: "范围 · 做与不做",
    caption: "写清本次必须覆盖什么、明确不碰什么；非目标和范围同样重要。",
  },
  {
    id: "acceptance",
    title: "验收标准",
    caption: "每一条都要能被检查；写不出验收方式的内容，先标为待确认。",
  },
];

function PrdBackground() {
  return (
    <LocalizedVisualContent>
      <div className="prd-bg">
        <div className="prd-quote">
          <small>用户访谈 · 项目经理</small>
          <p>“每周开完 6 场会，光是整理纪要、逐个转发，就要花掉 40 分钟。”</p>
        </div>
        <div className="prd-facts">
          <div>
            <b>6+ 场</b>
            <span>每周会议</span>
          </div>
          <div>
            <b>40 分钟</b>
            <span>每次整理转发</span>
          </div>
          <div>
            <b>3 人</b>
            <span>深访验证</span>
          </div>
        </div>
        <div className="prd-tags">
          <span className="prd-tag fact">事实 · 来自 3 次访谈</span>
          <span className="prd-tag assume">假设 · 转发对象是真正的读者</span>
        </div>
      </div>
    </LocalizedVisualContent>
  );
}

function PrdGoal() {
  const rows = [
    { label: "导出一份纪要的耗时", from: "40 分钟", to: "< 1 分钟" },
    { label: "试点团队纪要改用导出的比例", from: "0%", to: "≥ 60% / 4 周" },
    { label: "导出格式错乱投诉", from: "—", to: "0 次" },
  ];
  return (
    <LocalizedVisualContent>
      <div className="prd-metrics">
        <div className="prd-metric-head">
          <span>衡量信号</span>
          <b>现状</b>
          <i></i>
          <strong>目标</strong>
        </div>
        {rows.map((row) => (
          <div className="prd-metric" key={row.label}>
            <span>{row.label}</span>
            <b>{row.from}</b>
            <i>→</i>
            <strong>{row.to}</strong>
          </div>
        ))}
      </div>
    </LocalizedVisualContent>
  );
}

function PrdConcept() {
  return (
    <LocalizedVisualContent>
      <div className="prd-concept">
        <p>在纪要页增加一个「导出」动作，把已有内容变成可分享的文件。</p>
        <div className="prd-concept-flow">
          <div className="prd-cnode">
            <small>已有</small>
            <b>纪要内容</b>
          </div>
          <i>→</i>
          <div className="prd-cnode key">
            <small>新增动作</small>
            <b>导出</b>
          </div>
          <i>→</i>
          <div className="prd-cnode">
            <small>产物</small>
            <b>Markdown / 剪贴板</b>
          </div>
          <i>→</i>
          <div className="prd-cnode">
            <small>结果</small>
            <b>直接转发相关人</b>
          </div>
        </div>
      </div>
    </LocalizedVisualContent>
  );
}

function PrdPrototype() {
  return (
    <LocalizedVisualContent>
      <div className="prd-wires">
        <div className="prd-wire">
          <div className="prd-wire-bar">
            <i></i>
            <span>纪要页</span>
            <b className="prd-wire-cta">导出</b>
          </div>
          <div className="prd-wire-body">
            <strong>Q3 产品评审纪要</strong>
            <i></i>
            <i></i>
            <i></i>
            <em>正文内容…</em>
          </div>
          <small className="prd-wire-note">右上角常驻「导出」入口</small>
        </div>
        <div className="prd-wire">
          <div className="prd-wire-modal">
            <strong>导出纪要</strong>
            <span className="on">◉ Markdown 文件</span>
            <span>○ 复制到剪贴板</span>
            <div>
              <u>取消</u>
              <b>导出</b>
            </div>
          </div>
          <small className="prd-wire-note">只提供两种最常用格式</small>
        </div>
      </div>
    </LocalizedVisualContent>
  );
}

function PrdScope() {
  return (
    <LocalizedVisualContent>
      <div className="prd-scope">
        <div className="prd-scope-col do">
          <small>本次做</small>
          <ul>
            <li>纪要页一键导出 Markdown</li>
            <li>复制到剪贴板</li>
            <li>5 秒内生成文件</li>
          </ul>
        </div>
        <div className="prd-scope-col dont">
          <small>本次不做</small>
          <ul>
            <li>自动翻译</li>
            <li>第三方日历同步</li>
            <li>移动端 App</li>
          </ul>
        </div>
      </div>
    </LocalizedVisualContent>
  );
}

function PrdAcceptance() {
  return (
    <LocalizedVisualContent>
      <div className="prd-accept">
        <div className="prd-check">
          <b>✓</b>
          <span>点击导出后 ≤ 5 秒生成文件</span>
        </div>
        <div className="prd-check">
          <b>✓</b>
          <span>导出内容与页面显示逐字一致</span>
        </div>
        <div className="prd-check">
          <b>✓</b>
          <span>无查看权限的用户看不到导出按钮</span>
        </div>
        <div className="prd-pending">
          <span>待确认</span>法务对导出内容是否有脱敏要求
        </div>
      </div>
    </LocalizedVisualContent>
  );
}

const PRD_ARTIFACTS = {
  background: PrdBackground,
  goal: PrdGoal,
  concept: PrdConcept,
  prototype: PrdPrototype,
  scope: PrdScope,
  acceptance: PrdAcceptance,
};

export function PrdVisual() {
  const locale = useContext(VisualLocaleContext);
  const { index: step, select: setStep } = useManualSteps(PRD_SECTIONS.length);
  const section = PRD_SECTIONS[step]!;
  const Artifact = PRD_ARTIFACTS[section.id as keyof typeof PRD_ARTIFACTS]!;
  return (
    <VisualStage
      label="一份 PRD 从背景到验收的写法图解"
      className="prd-scene"
      onPrevious={() => setStep(step - 1)}
      onNext={() => setStep(step + 1)}
    >
      <div className="prd-layout">
        <div className="prd-toc" role="group" aria-label="PRD 章节">
          {PRD_SECTIONS.map((item, index) => (
            <button
              type="button"
              className={`visual-selectable${index === step ? " on" : index < step ? " done" : ""}`}
              aria-pressed={index === step}
              onClick={() => setStep(index)}
              key={item.id}
            >
              <i>{index < step ? "✓" : index + 1}</i>
              <span>{item.title}</span>
            </button>
          ))}
        </div>
        <div className="prd-doc">
          <div className="prd-doc-head">
            <strong>PRD · 会议纪要一键导出</strong>
            <span>v0.3 · 评审中</span>
          </div>
          <div className="prd-doc-sec" aria-live="polite">
            <small>
              {locale === "en" ? (
                `Section ${step + 1} of ${PRD_SECTIONS.length}`
              ) : (
                <>
                  第 {step + 1} 节 / 共 {PRD_SECTIONS.length} 节
                </>
              )}
            </small>
            <strong>{section.title}</strong>
          </div>
          <Artifact />
        </div>
      </div>
      <p className="scene-caption" aria-live="polite">
        {section.caption}
      </p>
      <p className="stage-conclusion">
        PRD 按“背景 → 目标 → 概念 → 原型 → 范围 →
        验收”把判断逐层对齐，技术方案可以链接进来，但不替它做决定。
      </p>
    </VisualStage>
  );
}

/* ---- User Flow：一次预约的主路径与两类失败分支 ---- */
