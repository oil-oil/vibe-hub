import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "sub-agent",
  name: "Sub-agent",
  cn: "Sub-agent",
  cat: "Agent 与工具",
  detailKind: "ai-concept",
  tagline: "由主 Agent 调度、专注处理特定独立子任务的专项执行单元。",
  desc: "例如上线前，主 AI 可以让一个帮手检查页面文字，另一个检查手机布局，再汇总两边结果。它不会自动知道全部背景，任务范围、可用权限和需要交回什么，都要提前说明。",
  quote: "大任务能不能拆给几个帮手同时干，最后汇总给我？",
  aliases: ["子 Agent", "子智能体", "Worker Agent"],
  references: [
    {
      title: "构建有效的 AI Agent",
      title_en: "Building effective agents",
      source: "Anthropic",
      url: "https://www.anthropic.com/engineering/building-effective-agents?subjects=alignment",
    },
    {
      title: "Codex Subagents",
      title_en: "Codex Subagents",
      source: "OpenAI Codex",
      url: "https://learn.chatgpt.com/docs/agent-configuration/subagents",
    },
  ],
  learning: {
    assumes: "见过一个复杂任务被拆成研究、实现、测试或审查等部分。",
    outcome: "能判断哪些子任务适合交给 Sub-agent，并为它写清范围、产出和汇总方式。",
  },
  lessonPractice: {
    title:
      "上线前要检查无障碍、接口错误处理和测试缺口，三项都只读代码并能独立给出证据。怎样安排更合适？",
    options: [
      {
        id: "parallel-readers",
        label: "分别交给三个只读 Sub-agent，写清检查范围；主 Agent 等全部结果后去重并汇总",
        correct: true,
        feedback: "对。三项互不依赖且不改文件，适合并行；主 Agent 仍负责合并冲突结论和最终判断。",
      },
      {
        id: "parallel-same-file",
        label: "让三个 Sub-agent 同时重写同一个配置文件，不划分所有权",
        correct: false,
        feedback: "并行写同一文件容易覆盖和冲突。应先明确所有权，或由主 Agent 汇总结论后串行修改。",
      },
      {
        id: "delegate-whole-task",
        label: "把“检查一切”原样交给多个 Sub-agent，不说明范围、证据或返回格式",
        correct: false,
        feedback: "边界不清会造成重复、遗漏和难以汇总；委派时仍要写清任务与产出。",
      },
    ],
    en: {
      title:
        "Before release, accessibility, API error handling, and test gaps must be reviewed. All three checks are read-only and can produce independent evidence. What is the better arrangement?",
      options: [
        {
          id: "parallel-readers",
          label:
            "Assign one read-only subagent to each scoped check, then have the main agent wait, deduplicate, and summarize",
          correct: true,
          feedback:
            "Correct. Independent read-only checks parallelize well, while the main agent still resolves overlapping or conflicting findings.",
        },
        {
          id: "parallel-same-file",
          label:
            "Have three subagents rewrite the same configuration file at once without ownership boundaries",
          correct: false,
          feedback:
            "Concurrent writes to the same file can conflict or overwrite work. Define ownership or make changes serially after synthesis.",
        },
        {
          id: "delegate-whole-task",
          label:
            "Give several subagents the same instruction to check everything, without scope, evidence requirements, or a return format",
          correct: false,
          feedback:
            "Unbounded delegation creates duplication, gaps, and results that are difficult to combine.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把这次上线前审查拆给三个只读 Sub-agent：一个看无障碍，一个看接口错误处理，一个找测试缺口。每个都要给出文件位置和证据，不要改代码。等三个结果都回来后，合并重复项，按风险列出最终清单；需要修改时先让我确认。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Split this pre-release review across three read-only subagents: one for accessibility, one for API error handling, and one for test gaps. Each must return file locations and evidence without editing code. Wait for all three, merge duplicates, and produce one risk-ranked list. Ask me before making changes.",
    },
  },
  demo: '\n  <div class="ai-card-visual ai-card-sub">\n    <div class="aic-sub-main"><small>主 Agent</small><b>拆成 3 个边界清楚的任务</b></div>\n    <div class="aic-sub-lanes"><span><small>Sub Agent</small><b>查官方资料</b></span><span><small>Sub Agent</small><b>检查代码风险</b></span><span><small>Sub Agent</small><b>实现导航修改</b></span></div>\n    <div class="aic-foot">汇总证据 · 解决 nav.jsx 冲突</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "一次发布审查怎样被拆成三个独立检查",
      visualKind: "sub-agent",
    },
    {
      type: "plain-explanation",
      title: "主 Agent 怎样委派、隔离和汇总",
      items: [
        {
          title: "先拆出有边界的任务",
          text: "主 Agent 把安全、测试或文档检查分别交给 Sub-agent，并写清可读写范围、完成标准和返回内容。",
        },
        {
          title: "各自在独立上下文工作",
          text: "每个 Sub-agent 可以专注读取资料和使用工具，详细日志留在自己的线程，只返回与主任务有关的证据和结论。",
        },
        {
          title: "最后由主 Agent 协调结果",
          text: "主 Agent 等待所需结果，处理重复或冲突，再结合原始目标形成统一结论；写同一文件的任务通常需要串行或明确分工。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "Sub-agent 不是跨平台统一标准：不同产品对上下文继承、权限、并发、线程和生命周期有不同定义。它也不等于 Skill；Skill 是可加载的任务知识，Sub-agent 是实际执行被委派任务的 Agent。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["agent-loop", "rate-limit", "token-cost"],
    },
  ],
  en: {
    quote:
      "Can I split a big task among a few helpers at the same time, then get one combined result?",
    tagline: "A separate agent the main agent assigns to a bounded part of a larger task",
    desc: "Before release, a main agent can ask one sub-agent to review copy and another to check mobile layout, then combine their evidence. Each sub-agent needs a clear scope, permissions, and expected return.",
    demo: '\n  <div class="ai-card-visual ai-card-sub">\n    <div class="aic-sub-main"><small>Main Agent</small><b>Splits 3 bounded tasks</b></div>\n    <div class="aic-sub-lanes"><span><small>Sub-agent</small><b>Research docs</b></span><span><small>Sub-agent</small><b>Review code risk</b></span><span><small>Sub-agent</small><b>Patch navigation</b></span></div>\n    <div class="aic-foot">Merge evidence · resolve the nav.jsx conflict</div>\n  </div>',
    learning: {
      assumes:
        "You have seen a complex task split into research, implementation, testing, or review.",
      outcome:
        "You can identify work suited to a sub-agent and specify its scope, deliverable, and synthesis path.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Split a release review into three independent checks",
        visualKind: "sub-agent",
      },
      {
        type: "plain-explanation",
        title: "How a main agent delegates and combines work",
        items: [
          {
            title: "Split bounded work first",
            text: "Assign separate accessibility, test, or documentation checks with clear read/write boundaries and completion criteria.",
          },
          {
            title: "Work in separate context",
            text: "Each sub-agent can focus on its own evidence and tools, returning only the relevant conclusions.",
          },
          {
            title: "The main agent synthesizes",
            text: "It waits for required evidence, resolves overlap or conflict, and forms one final result. Shared-file edits need clear ownership or sequencing.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Sub-agent behavior varies by product, including inherited context, permissions, and concurrency. A Skill is reusable task knowledge; a sub-agent is an agent performing delegated work.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["agent-loop", "rate-limit", "token-cost"],
      },
    ],
  },
  prerequisites: ["ai-agent", "context-engineering"],
});
