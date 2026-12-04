import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "context-engineering",
  name: "Context Engineering",
  cn: "上下文工程",
  cat: "上下文",
  detailKind: "ai-concept",
  tagline: "系统化筛选、编排并向大模型提供最高相关度上下文信息的工程方法。",
  desc: "例如修复登录故障时，下一轮要继续带上当前报错、相关文件和“不能修改公共组件”的限制；重复日志可以改成摘要，原文只保留文件位置供需要时读取。",
  quote: "任务做久以后，AI 开始漏掉刚确认的要求。下一轮应该带上哪些资料？",
  aliases: ["Context Management", "上下文管理"],
  references: [
    {
      title: "面向 AI Agent 的有效上下文工程",
      title_en: "Effective context engineering for AI agents",
      source: "Anthropic",
      url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
    },
    {
      title: "Agent 的上下文",
      title_en: "Context management",
      source: "OpenAI Agents SDK",
      url: "https://openai.github.io/openai-agents-js/guides/context/",
    },
    {
      title: "构建 Manus 的上下文工程经验",
      title_en: "Context Engineering for AI Agents: Lessons from Building Manus",
      source: "Manus",
      url: "https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus",
    },
  ],
  learning: {
    assumes: "知道模型会参考提示词、聊天记录、文件和工具结果。",
    outcome: "能为长任务保留当前目标和限制，用摘要替代重复记录，并留下原文件位置。",
  },
  lessonPractice: {
    title:
      "一个长任务里已经有需求、确认过的架构决定、几十页旧日志和大量重复工具输出。Agent 开始忽略最新限制，下一轮该怎样整理？",
    options: [
      {
        id: "curate-context",
        label: "保留目标、限制、架构决定和未解决问题；压缩旧日志，只在定位需要时按路径取回原文",
        correct: true,
        feedback:
          "对。当前目标和限制要持续可见；重复记录可以改成摘要，需要细节时再按文件位置读取原文。",
      },
      {
        id: "include-everything",
        label: "把全部历史和工具原始输出再次放入上下文，避免遗漏任何一个字",
        correct: false,
        feedback: "信息越全不等于重点越清楚；重复输出会占空间并掩盖当前限制。",
      },
      {
        id: "prompt-only",
        label: "只把最后一句提示词改得更强硬，历史和工具结果保持原样",
        correct: false,
        feedback: "问题不只在措辞。旧信息如何筛选、压缩和取回也是上下文工程的一部分。",
      },
    ],
    en: {
      title:
        "A long task contains requirements, approved architecture decisions, dozens of pages of old logs, and repeated tool output. The agent starts missing the newest constraint. How should the next turn be prepared?",
      options: [
        {
          id: "curate-context",
          label:
            "Keep the goal, constraints, architecture decisions, and open issues; compress old logs and retrieve originals by path only when needed",
          correct: true,
          feedback:
            "Correct. Critical decisions stay visible, low-signal material is compressed, and locators preserve access to details on demand.",
        },
        {
          id: "include-everything",
          label:
            "Insert the entire history and every raw tool result again so no word can be omitted",
          correct: false,
          feedback:
            "More material does not mean clearer priorities. Repeated output consumes context and can bury the current constraint.",
        },
        {
          id: "prompt-only",
          label:
            "Make only the final instruction more forceful and leave all history and tool results unchanged",
          correct: false,
          feedback:
            "Wording is only one part. Selecting, compressing, and retrieving the rest of the context also matters.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "这个任务已经很长了，你开始漏掉刚确认的限制。继续前请整理下一轮需要的资料：保留当前目标、不能修改的范围、已确认决定、相关文件和未解决问题；重复日志改成摘要，并留下原文件位置。先把整理结果给我确认，再继续。",
    en: {
      title: "You can say this to an AI Agent",
      text: "This task is long, and you have started missing a newly confirmed constraint. Before continuing, prepare a working context with the current goal, protected scope, approved decisions, relevant files, and open issues. List repeated logs and obsolete attempts as material to exclude, while keeping paths for on-demand retrieval. Show me the result for confirmation before proceeding.",
    },
  },
  demo: '\n  <div class="ai-card-visual ai-card-context-engineering">\n    <div class="aic-context-pool"><span class="keep">当前目标</span><span class="keep">确认的决定</span><span class="keep">最新报错</span><span class="drop">旧日志 × 40</span></div>\n    <div class="aic-context-select"><b>筛选</b><i>→</i><span><small>本轮上下文</small><strong>目标 · 决定 · 报错</strong></span></div>\n    <div class="aic-foot">大段细节移出窗口 · 保留路径按需取回</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "长任务进入下一轮前，应该保留哪些资料",
      visualKind: "context-engineering",
    },
    {
      type: "plain-explanation",
      title: "怎样保留要求，又不重复发送全部记录",
      items: [
        {
          title: "保留当前必须遵守的内容与规则载体",
          text: "当前目标、不能修改的范围和已确认决定要继续带入下一轮；还可以通过规则文件（如 AGENTS.md、.cursorrules）将规范沉淀在项目里，让任何新开的对话都能读取。",
        },
        {
          title: "用摘要代替重复记录",
          text: "任务推进后保留新的决定和未解决问题；重复对话与旧日志只保留仍然有效的结论。",
        },
        {
          title: "需要细节时再读取原文件",
          text: "大段原文不必每轮重复发送，但要保留文件位置和来源，定位问题时再读取相关部分。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "提示词工程主要关心指令怎样写；上下文工程还关心提示词之外的历史、工具、资料和中间结果在每一轮如何取舍。上下文窗口只是容量边界，窗口变大也不会自动挑出最相关的信息。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["mcp", "skill"],
    },
  ],
  en: {
    quote:
      "As the task gets longer, the AI starts missing a newly confirmed requirement. What should the next turn include?",
    tagline:
      "Organizing the goals, rules, source material, and latest results an AI receives for each turn",
    desc: "For a long login fix, keep the current error, relevant files, and the rule that shared components cannot change. Repeated logs can become a summary with a path to the original.",
    demo: '\n  <div class="ai-card-visual ai-card-context-engineering">\n    <div class="aic-context-pool"><span class="keep">Current goal</span><span class="keep">Decisions</span><span class="keep">Latest error</span><span class="drop">Old logs × 40</span></div>\n    <div class="aic-context-select"><b>Select</b><i>→</i><span><small>This turn</small><strong>Goal · decisions · error</strong></span></div>\n    <div class="aic-foot">Move bulk out · keep paths for on-demand retrieval</div>\n  </div>',
    learning: {
      assumes: "You know a model can receive prompts, chat history, files, and tool results.",
      outcome:
        "You can keep the current goal and constraints visible, replace repeated records with a summary, and preserve paths to the originals.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "What should a long task keep for its next turn?",
        visualKind: "context-engineering",
      },
      {
        type: "plain-explanation",
        title: "How to preserve requirements without resending every record",
        items: [
          {
            title: "Keep current requirements and rule carriers visible",
            text: "Carry the goal, protected scope, and confirmed decisions into the next turn; project rules files (like AGENTS.md, .cursorrules) preserve conventions across separate chats.",
          },
          {
            title: "Replace repetition with a summary",
            text: "Keep new decisions and open questions, but reduce repeated chat and old logs to conclusions that still matter.",
          },
          {
            title: "Read the original only when needed",
            text: "Large originals do not need to be resent every turn, but their paths and sources must remain available.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Prompt engineering focuses on writing instructions. Context engineering also manages history, tools, sources, and intermediate results. A larger context window does not choose relevance for you.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["mcp", "skill"],
      },
    ],
  },
  prerequisites: ["context-window", "system-prompt", "conversation-history"],
});
