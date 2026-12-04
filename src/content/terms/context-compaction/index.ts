import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "context-compaction",
  name: "Context Compaction",
  cn: "上下文压缩",
  cat: "上下文",
  detailKind: "ai-concept",
  aliases: ["Compaction", "会话压缩", "对话压缩", "Auto-compact"],
  quote:
    "工具提示“正在压缩上下文”，它会不会把我改好的代码删了？为什么压缩完 Agent 忘了刚才的细节？",
  tagline: "在长会话接近上下文上限时，把较早对话与冗长工具输出折叠为精简摘要以腾出空间的机制",
  desc: "用 AI Coding Agent 连续排查多个文件时，几十屏报错日志和旧尝试很快会占满上下文窗口，压缩会把它们总结成当前目标、已确认决定和下一步。它只整理对话上下文，不会删除本地项目文件，但摘要过程可能丢失精确字段名、小约束或边缘条件。",
  learning: {
    assumes: "知道模型单次对话能读取的上下文窗口有上限。",
    outcome: "能判断何时该压缩、何时该新开会话，并在压缩后核对关键约束与文件路径有没有被省略。",
  },
  distinctions: [
    {
      label: "Agent 记忆",
      targetId: "agent-memory",
      text: "{c:agent-memory} 负责把长期偏好或事实带到之后的新会话里；{c:context-compaction} 只整理当前这一段快满的长会话，让它能继续往下做。",
    },
    {
      label: "上下文工程",
      targetId: "context-engineering",
      text: "{c:context-engineering} 是在每一轮决定如何筛选、编排和按需读取信息的整体方法；{c:context-compaction} 是其中在会话变长时把旧历史折叠成摘要的具体操作。",
    },
  ],
  prerequisites: ["context-window", "conversation-history"],
  references: [
    {
      title: "上下文压缩指南",
      title_en: "Compaction",
      source: "OpenAI",
      url: "https://platform.openai.com/docs/guides/compaction",
    },
    {
      title: "上下文窗口与压缩机制",
      title_en: "Context windows",
      source: "Anthropic",
      url: "https://docs.anthropic.com/en/docs/build-with-claude/context-windows",
    },
  ],
  lessonPractice: {
    title:
      "长会话刚刚自动完成了上下文压缩，接下来要继续改支付表单，而之前你强调过“不能改动共享按钮组件”。下一步怎样做更稳妥？",
    options: [
      {
        id: "verify-constraints",
        label: "先让 Agent 复述压缩后保留的目标、文件路径与禁改限制，再继续修改",
        correct: true,
        feedback:
          "对。压缩摘要可能省略具体限制或细节，先核对留存的约束与文件范围再动手，能避免误改共享组件。",
      },
      {
        id: "assume-full-memory",
        label: "直接让它改代码，因为压缩只减少体积、不会丢失任何原始要求",
        correct: false,
        feedback:
          "压缩是有损整理过程，旧消息里的细节和次要要求可能被概括掉，不能默认每条原文都在。",
      },
      {
        id: "restore-git-files",
        label: "先用 Git 恢复本地文件，因为压缩上下文可能顺带删掉了刚才的代码改动",
        correct: false,
        feedback: "上下文压缩只整理发送给模型的会话内容，不会删除磁盘上已经保存的代码文件。",
      },
    ],
    en: {
      title:
        "A long session just ran automatic context compaction before you continue editing a payment form, where you earlier forbade editing shared buttons. What should you do next?",
      options: [
        {
          id: "verify-constraints",
          label:
            "Ask the Agent to restate the kept goal, file paths, and no-touch limits before editing",
          correct: true,
          feedback:
            "Correct. Compaction summaries can drop specific constraints, so confirming preserved limits and paths prevents unintended edits.",
        },
        {
          id: "assume-full-memory",
          label:
            "Let it edit immediately because compaction shrinks size without losing any details",
          correct: false,
          feedback:
            "Compaction is a lossy summary; exact wording and earlier edge constraints can be omitted.",
        },
        {
          id: "restore-git-files",
          label:
            "Restore local files from Git because compaction may have deleted recent code edits",
          correct: false,
          feedback:
            "Compaction only condenses the conversation sent to the model and does not delete saved project files on disk.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请先压缩当前上下文，但务必在摘要里明确保留：当前任务目标、不能修改的文件清单、已经确认的接口字段，以及还没解决的报错位置。压缩后先把留存的要点列给我核对，确认无误再继续改代码。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Compact the current context, and explicitly keep the current goal, the list of do-not-touch files, confirmed API fields, and remaining error locations in the summary. Show me the kept points to confirm before making further code edits.",
    },
  },
  demo: '\n  <div class="ai-card-visual ai-card-context-compaction">\n    <div class="aic-cc-before"><div class="aic-cc-row"><small class="fail">压缩前 · 88%</small><span>32 轮对话 + 大段日志</span></div><div class="aic-cc-bar"><i class="fill-high"></i></div></div>\n    <div class="aic-cc-arrow"><i>↓</i><b>折叠旧日志为摘要</b></div>\n    <div class="aic-cc-after"><div class="aic-cc-row"><small class="ok">压缩后 · 34%</small><span>目标 · 决定 · 文件路径</span></div><div class="aic-cc-bar"><i class="fill-ok"></i></div></div>\n    <div class="aic-foot">不删本地文件，但压缩后要核对遗漏细节</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "上下文压缩到底折叠了什么、又可能漏掉什么？",
      visualKind: "context-compaction",
    },
    {
      type: "plain-explanation",
      title: "什么时候该压缩，什么时候该新开会话",
      items: [
        {
          title: "同一任务还没做完时用压缩",
          text: "需要延续当前排查进度、已有决定和文件定位，但大段旧日志把窗口撑满时，压缩能释放空间继续推进。",
        },
        {
          title: "切换无关新任务时直接新开会话",
          text: "准备做另一个独立页面或新需求时，旧任务的压缩摘要反而会干扰判断，新开干净会话更清晰也更省费用。",
        },
        {
          title: "压缩后主动复核硬约束",
          text: "精确的字段名、禁改目录或特殊格式要求容易在概括时被弱化，重要规范应写进项目规则文件或在压缩后重申。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "压缩是有损摘要，不是无损存档",
      text: "上下文压缩不会删除你的本地代码或 Git 提交，但它会丢弃早期工具日志与部分口头细节。连续压缩多次后摘要还可能越压越模糊，必要时应重新读取原文件并核对约束。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["project-rules", "prompt-caching", "sub-agent"],
    },
  ],
  en: {
    quote:
      "My Agent says it is compacting context. Will it delete my code edits, and why did it forget an earlier detail?",
    tagline:
      "A mechanism that condenses earlier turns and bulky tool output into a concise summary to free space inside a long session",
    desc: "During a long coding session across multiple files, raw error logs and old attempts quickly fill the context window. Compaction turns them into a summary of goals, decisions, and next steps. It never deletes local project files, but summarizing can still drop exact field names, minor rules, or edge cases.",
    learning: {
      assumes: "You know a model has a limited context window per conversation.",
      outcome:
        "You can decide when to compact versus start a fresh chat, and verify that key constraints and file paths survived compaction.",
    },
    distinctions: [
      {
        label: "Agent memory",
        targetId: "agent-memory",
        text: "{c:agent-memory} carries selected preferences or facts across separate sessions; {c:context-compaction} condenses only the current long session so it can keep running.",
      },
      {
        label: "Context engineering",
        targetId: "context-engineering",
        text: "{c:context-engineering} is the broader practice of choosing and structuring context each turn; {c:context-compaction} is the specific operation that folds old history into a summary when the session grows large.",
      },
    ],
    demo: '\n  <div class="ai-card-visual ai-card-context-compaction">\n    <div class="aic-cc-before"><div class="aic-cc-row"><small class="fail">Before · 88%</small><span>32 turns + raw logs</span></div><div class="aic-cc-bar"><i class="fill-high"></i></div></div>\n    <div class="aic-cc-arrow"><i>↓</i><b>Fold logs into summary</b></div>\n    <div class="aic-cc-after"><div class="aic-cc-row"><small class="ok">After · 34%</small><span>Goal · decisions · paths</span></div><div class="aic-cc-bar"><i class="fill-ok"></i></div></div>\n    <div class="aic-foot">Local files stay intact; recheck key constraints</div>\n  </div>',
    modules: [
      {
        type: "concept-visual",
        title: "What does compaction keep, and what can get dropped?",
        visualKind: "context-compaction",
      },
      {
        type: "plain-explanation",
        title: "When to compact versus start a fresh session",
        items: [
          {
            title: "Compact to continue the same task",
            text: "Use compaction when you still need the current debugging progress and confirmed decisions, but raw logs have filled most of the window.",
          },
          {
            title: "Start a fresh chat for a new task",
            text: "When switching to an unrelated feature or page, carrying a compacted summary of old work adds noise and cost; a clean session is clearer.",
          },
          {
            title: "Recheck hard constraints after compaction",
            text: "Exact field names, protected directories, and formatting rules can fade in summaries. Put lasting rules in project rules or restate them after compaction.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Compaction is lossy, not a lossless archive",
        text: "Context compaction does not delete local files or Git commits, but it discards raw tool logs and secondary wording. Repeated compactions can gradually blur details, so re-read source files when precision matters.",
      },
      {
        type: "learning-path",
        title: "What to learn next",
        ids: ["project-rules", "prompt-caching", "sub-agent"],
      },
    ],
  },
});
