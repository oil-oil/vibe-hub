import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "react-pattern",
  name: "ReAct",
  cn: "ReAct",
  cat: "Agent 与工具",
  detailKind: "ai-concept",
  tagline: "ReAct 是让 AI 根据当前证据选择一个操作，读取真实结果，再据此选择下一步的任务方式。",
  desc: "例如登录按钮没有反应时，AI 先检查按钮文件；发现点击事件已经存在后，不再继续修改按钮，而是改查网络请求，并根据 401 结果检查认证信息。",
  quote: "AI 能不能每完成一步先检查结果，再决定下一步？",
  lessonPractice: {
    title:
      "Agent 认为登录按钮缺少点击事件，但读取文件后发现点击事件已经存在。下一步怎样处理更符合 ReAct？",
    options: [
      {
        id: "reason-act-observe",
        label: "根据文件结果放弃原判断，改查点击后发出的网络请求",
        correct: true,
        feedback: "对。真实观察否定了原判断，下一步应该改查仍未解释的网络请求。",
      },
      {
        id: "fixed-plan-no-observation",
        label: "继续重写按钮点击代码，因为最初已经认定问题在按钮",
        correct: false,
        feedback: "文件已经证明点击事件存在，继续按原判断修改会忽略刚得到的证据。",
      },
      {
        id: "unlimited-retries",
        label: "直接宣布按钮代码没有问题，不再检查点击后的真实结果",
        correct: false,
        feedback: "确认一个位置没有问题，不代表故障已经解释；还要根据现有证据选择下一处检查。",
      },
    ],
    en: {
      title:
        "An agent assumes a login button has no click handler, but the file shows that the handler already exists. What should happen next in a ReAct pattern?",
      options: [
        {
          id: "reason-act-observe",
          label:
            "Drop the original assumption and inspect the network request triggered by the click",
          correct: true,
          feedback:
            "Correct. The file result disproves the original assumption, so the next action investigates the unexplained network behavior.",
        },
        {
          id: "fixed-plan-no-observation",
          label: "Rewrite the click handler anyway because the original plan blamed the button",
          correct: false,
          feedback:
            "The file already shows a handler, so continuing the original edit ignores the latest evidence.",
        },
        {
          id: "unlimited-retries",
          label:
            "Declare the button correct and stop without checking what happens after the click",
          correct: false,
          feedback:
            "Clearing one location does not explain the failure; the observation should direct the next check.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请按 ReAct 方式排查这个问题：先说明当前要确认什么，再执行一次读取或检查；看到结果后更新判断，再决定下一步。新证据否定原判断时要更换检查方向，不要继续按原猜测修改。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Use a ReAct pattern to diagnose this issue. State one thing to verify, perform one read or check, update the task-level conclusion from the result, and then choose the next action. If evidence disproves the original assumption, change direction instead of continuing the same edit.",
    },
  },
  aliases: ["ReAct 机制", "Reason + Act", "推理行动模式"],
  references: [
    {
      title: "ReAct：让语言模型交替进行推理与行动",
      source: "ICLR / arXiv",
      url: "https://arxiv.org/abs/2210.03629",
    },
    {
      title: "ReAct 研究说明",
      source: "Google Research",
      url: "https://research.google/blog/react-synergizing-reasoning-and-acting-in-language-models/",
    },
  ],
  learning: {
    assumes: "见过助手读取文件、修改内容并显示检查结果。",
    outcome: "能根据一次真实检查结果调整下一步，并区分 ReAct 与 Agent 循环。",
  },
  demo: '\n  <div class="ai-card-visual ai-card-react">\n    <div class="aic-react-loop"><span class="think"><small>判断</small><b>按钮可能没有点击事件</b></span><i class="one">→</i><span class="act"><small>行动</small><b>读取 login-button.jsx</b></span><i class="two">↓</i><span class="observe"><small>观察</small><b>点击事件已存在</b></span><i class="three">↖</i></div>\n    <div class="aic-foot">停止改按钮 · 下一步查看 401 请求</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "按钮文件没有问题时，为什么下一步要改查网络请求",
      visualKind: "react-pattern",
    },
    {
      type: "plain-explanation",
      title: "真实结果怎样改变下一步",
      items: [
        {
          title: "先确认一个具体判断",
          text: "登录按钮没有反应时，先检查按钮是否绑定点击事件，而不是同时修改多个位置。",
        },
        {
          title: "读取操作产生的真实结果",
          text: "文件显示点击事件已经存在，这条证据直接否定了最初判断。",
        },
        {
          title: "根据结果更换检查方向",
          text: "按钮点击后出现 401，下一步改查认证信息；这里展示的是任务状态，不是模型的完整内部推理。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "ReAct 描述的是“任务级判断 → 行动 → 观察”的交替模式；工具调用只是其中一次行动的表达，Agent 循环则是运行时负责权限、重试、记录和停止条件的控制机制。界面不应声称展示完整内部推理。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["agent-loop", "tool-calling", "stateless-request"],
    },
  ],
  en: {
    quote: "Can the AI check the result after each step before deciding what to do next?",
    tagline:
      "A task pattern where an agent decides, acts with a tool, observes the result, and decides again",
    desc: "When a login button does nothing, an agent can inspect the button first. If the click handler already exists, that observation changes the next action to inspecting the network request and its 401 response.",
    demo: '\n  <div class="ai-card-visual ai-card-react">\n    <div class="aic-react-loop"><span class="think"><small>Decide</small><b>The button may lack a click handler</b></span><i class="one">→</i><span class="act"><small>Act</small><b>Read login-button.jsx</b></span><i class="two">↓</i><span class="observe"><small>Observe</small><b>The handler already exists</b></span><i class="three">↖</i></div>\n    <div class="aic-foot">Stop editing the button · inspect the 401 request next</div>\n  </div>',
    learning: {
      assumes: "You have seen an assistant read files, change content, and report checks.",
      outcome:
        "You can explain why real observations change the next action and distinguish ReAct from an agent loop.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Why inspect the network request when the button file is correct?",
        visualKind: "react-pattern",
      },
      {
        type: "plain-explanation",
        title: "How a real result changes the next action",
        items: [
          {
            title: "Verify one concrete assumption",
            text: "For a button that does nothing, first check whether it has a click handler.",
          },
          {
            title: "Read the actual result",
            text: "The file shows that the click handler already exists, disproving the first assumption.",
          },
          {
            title: "Change the investigation",
            text: "A 401 after the click moves the next check to authentication. This is task state, not private chain of thought.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "ReAct is the alternation of task-level judgment, action, and observation. A tool call is one action; an agent loop controls permissions, retries, records, and stopping.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["agent-loop", "tool-calling", "stateless-request"],
      },
    ],
  },
  prerequisites: ["tool-calling"],
});
