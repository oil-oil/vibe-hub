import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "agent-memory",
  name: "Agent Memory",
  cn: "Agent 记忆",
  cat: "上下文",
  aliases: ["记忆", "跨会话记忆", "Agent Memory"],
  tagline: "Agent 在后续对话中保留并取回部分约定和信息的机制",
  desc: "写代码时，你希望 Agent 不自动修改共享组件。同一会话可能保留聊天记录；新会话只有在项目规则被读取，或相应记忆被保存并取回时，才会看到这条偏好。要在目标项目的新会话里核对实际加载了什么。",
  quote: "新开对话以后，Agent 还会记得我之前交代的约定吗？",
  learning: {
    assumes: "遇到过重新开始对话后，AI 不再提起先前说明的事情。",
    outcome: "能区分本会话记录、项目规则与跨会话记忆，并确认新会话实际加载的来源。",
  },
  distinctions: [
    {
      label: "对话历史",
      text: "对话历史保存某个会话中的消息；继续同一会话时，系统可以再次提供这些内容。是否保留、如何续接由产品的会话机制决定。",
    },
    {
      label: "项目规则",
      text: "项目规则是保存在项目里的文件或配置，不是个人记忆。它只在 Agent 打开并读取该项目规则时适用，不会自动扩展到其他项目。",
    },
  ],
  references: [
    {
      title: "Memory：短期与长期记忆",
      title_en: "Memory: short-term and long-term memory",
      source: "LangGraph",
      url: "https://docs.langchain.com/oss/python/langgraph/add-memory",
    },
    {
      title: "Sessions：保存和续接会话",
      title_en: "Sessions: persist and continue conversations",
      source: "OpenAI Agents SDK",
      url: "https://openai.github.io/openai-agents-js/guides/sessions/",
    },
  ],
  lessonPractice: {
    title:
      "仓库 A 的项目规则写着“不要自动修改共享组件”。你在仓库 B 开了新对话，先怎样确认这条要求会生效？",
    options: [
      {
        id: "check-project-b",
        label: "检查新会话加载的规则或记忆；若没有，就在仓库 B 配置或本轮说明并验证",
        correct: true,
        feedback:
          "对。仓库 A 的文件不会自动适用于仓库 B；要检查新会话实际读到的来源，并在需要时补上要求。",
      },
      {
        id: "assume-rule-shared",
        label: "因为使用同一个 AI 产品，就默认仓库 A 的项目规则也会应用到 B",
        correct: false,
        feedback: "项目规则通常随项目读取；同一产品不代表另一个仓库会自动加载仓库 A 的文件。",
      },
      {
        id: "assume-memory",
        label: "只凭 Agent 以前处理过类似任务，就假设它已记住这条约定",
        correct: false,
        feedback: "过去处理过相似任务不代表偏好已保存或在本轮被取回；应检查新会话实际提供了什么。",
      },
    ],
    en: {
      title:
        "Project rules in repository A say “do not automatically edit shared components.” You start a new conversation in repository B. How can you confirm the rule will apply?",
      options: [
        {
          id: "check-project-b",
          label:
            "Check the rules or memory loaded in this conversation; if missing, configure it for B or state it here, then verify",
          correct: true,
          feedback:
            "Correct. A file in repository A does not automatically apply in B; inspect what the new conversation actually received and add the requirement if needed.",
        },
        {
          id: "assume-rule-shared",
          label:
            "Assume repository A's project rules also apply to B because it is the same AI product",
          correct: false,
          feedback:
            "Project rules are generally loaded with their project; using the same product does not mean repository A's file is automatically read in another repository.",
        },
        {
          id: "assume-memory",
          label: "Assume the Agent remembers the rule because it handled a similar task before",
          correct: false,
          feedback:
            "A similar past task does not prove the preference was saved or retrieved in this turn; inspect what the new conversation received.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "这个新对话也要遵守“不要自动修改共享组件”。请先告诉我你本轮实际读取了哪些项目规则或记忆；如果没有这条约定，请先把它加入当前项目规则或本轮要求，再开始改代码。",
    en: {
      title: "You can say this to an AI Agent",
      text: "This new conversation must also follow “do not automatically edit shared components.” First tell me which project rules or memories you actually loaded for this turn. If the requirement is missing, add it to this project's rules or the current request before changing code.",
    },
  },
  detailKind: "ai-concept",
  demo: '\n  <div class="ai-card-visual ai-card-memory">\n    <div class="aic-mem-slots"><span class="slot chat"><b>原会话</b><i>续接时可能带入消息</i></span><span class="slot rules"><b>项目规则</b><i>目标项目读取后可用</i></span><span class="slot memory"><b>跨会话记忆</b><i>取回范围依产品与设置</i></span></div>\n    <div class="aic-mem-check"><b>新会话使用前</b><i>核对本轮实际加载了什么</i></div>\n    <div class="aic-foot">保存或存在，不等于每次自动读取</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "同一条约定在新会话里来自哪里？",
      visualKind: "agent-memory",
      example: {
        label: "聊天记录、项目规则和跨会话记忆范围的教学案例",
        steps: [
          {
            id: "same-thread",
            label: "继续原来的会话",
            demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><span>项目 A · 原会话</span></div><div class="record-header"><strong>同一会话 · 教学案例</strong><span>会话内容已续接</span></div><div class="record-content"><div class="record-row"><span>之前说明</span><strong>不要自动修改共享组件</strong></div><div class="record-row"><span>本轮可见</span><strong class="is-success">会话记录仍包含这条要求</strong></div></div></div>',
            caption:
              "教学案例：产品续接了同一个会话，因此本轮还能获得先前消息；是否保留取决于会话机制。",
            action: { label: "查看新会话读取项目规则", target: "project-rule" },
          },
          {
            id: "project-rule",
            label: "新会话读取项目规则",
            demo: '<div class="real-editor"><div class="real-editor-head"><span></span><span></span><span></span><b>项目 A · AGENTS.md · 教学案例</b></div><div class="record-content"><div class="record-row"><span>规则文件</span><strong>不要自动修改共享组件</strong></div><div class="record-row"><span>新会话实际加载</span><strong class="is-success">已读取这条项目约定</strong></div></div></div>',
            caption: "教学案例：新会话实际读取了项目 A 的规则。文件存在本身不证明当前会话已读取。",
            action: { label: "切换到另一个项目", target: "other-project" },
          },
          {
            id: "other-project",
            label: "核对另一个项目的记忆",
            demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><span>项目 B · 新会话</span></div><div class="record-content"><div class="record-row"><span>项目 A 规则文件</span><strong>不会自动成为项目 B 的规则</strong></div><div class="record-row"><span>个人记忆功能</span><strong>教学假设：偏好已保存且本轮被取回</strong></div><div class="record-row"><span>使用前检查</span><strong>确认 Agent 实际看到了这条偏好</strong></div></div></div>',
            caption:
              "教学假设：产品支持个人记忆，且本轮取回了这条偏好。保存、召回与跨项目范围依产品和设置而定。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "三类信息的保存和作用范围不同",
      items: [
        {
          title: "会话记录",
          text: "属于某段对话；继续同一会话时系统可能再次提供，是否保留由会话机制决定。",
        },
        {
          title: "项目规则",
          text: "放在项目中的文件或设置；需要目标项目里的 Agent 实际读取才会成为本轮上下文。",
        },
        {
          title: "跨会话记忆",
          text: "产品可以保存并在后续交互中取回部分信息；保存和召回范围没有统一保证。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "记忆不保证每次自动出现",
      text: "关闭窗口不代表所有产品都会删除会话记录；新会话也不代表偏好一定被保存或取回。重要要求要在目标会话中检查实际加载内容。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["conversation-history", "project-rules", "context-window"],
    },
  ],
  en: {
    quote: "Will the Agent remember what I told it after I start a new conversation?",
    tagline:
      "A mechanism for an Agent to keep and retrieve selected conventions and information in later conversations",
    desc: "While coding, you want the Agent to avoid automatically editing shared components. The same conversation may retain chat history; a new one sees the preference only if project rules are read or a supported memory is saved and retrieved. Check what the new conversation actually loaded in the target project.",
    learning: {
      assumes:
        "You have seen an AI stop referring to earlier instructions after a conversation restarts.",
      outcome:
        "You can distinguish current conversation history, project rules, and cross-session memory, then check what a new conversation actually loaded.",
    },
    distinctions: [
      {
        label: "Conversation history",
        text: "Conversation history stores messages from a conversation; the system can provide them again when continuing the same conversation. Retention and continuation depend on the product's session mechanism.",
      },
      {
        label: "Project rules",
        text: "Project rules are files or settings stored with a project, not personal memory. They apply when the Agent opens and reads that project's rules and do not automatically extend to other projects.",
      },
    ],
    lessonPractice: {
      title:
        "Project rules in repository A say “do not automatically edit shared components.” You start a new conversation in repository B. How can you confirm the rule will apply?",
      options: [
        {
          id: "check-project-b",
          label:
            "Check the rules or memory loaded in this conversation; if missing, configure it for B or state it here, then verify",
          correct: true,
          feedback:
            "Correct. A file in repository A does not automatically apply in B; inspect what the new conversation actually received and add the requirement if needed.",
        },
        {
          id: "assume-rule-shared",
          label:
            "Assume repository A's project rules also apply to B because it is the same AI product",
          correct: false,
          feedback:
            "Project rules are generally loaded with their project; using the same product does not mean repository A's file is automatically read in another repository.",
        },
        {
          id: "assume-memory",
          label: "Assume the Agent remembers the rule because it handled a similar task before",
          correct: false,
          feedback:
            "A similar past task does not prove the preference was saved or retrieved in this turn; inspect what the new conversation received.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "This new conversation must also follow “do not automatically edit shared components.” First tell me which project rules or memories you actually loaded for this turn. If the requirement is missing, add it to this project's rules or the current request before changing code.",
    },
    demo: '\n  <div class="ai-card-visual ai-card-memory">\n    <div class="aic-mem-slots"><span class="slot chat"><b>Same conversation</b><i>Messages may be resumed</i></span><span class="slot rules"><b>Project rules</b><i>Available after reading the target project</i></span><span class="slot memory"><b>Cross-session memory</b><i>Retrieval depends on product and settings</i></span></div>\n    <div class="aic-mem-check"><b>Before relying on a new chat</b><i>Check what this turn actually loaded</i></div>\n    <div class="aic-foot">Saved or present does not mean automatically loaded every time</div>\n  </div>',
    modules: [
      {
        type: "concept-visual",
        title: "Where does a shared-component rule come from in a new conversation?",
        visualKind: "agent-memory",
        example: {
          label: "Teaching example: chat history, project rules, and the scope of retrieved memory",
          steps: [
            {
              id: "same-thread",
              label: "Continue the original conversation",
              demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><span>Project A · original conversation</span></div><div class="record-header"><strong>Same conversation · teaching example</strong><span>Conversation resumed</span></div><div class="record-content"><div class="record-row"><span>Earlier instruction</span><strong>Do not automatically edit shared components</strong></div><div class="record-row"><span>Available this turn</span><strong class="is-success">The conversation still includes it</strong></div></div></div>',
              caption:
                "Teaching example: the product resumed the same conversation and provided earlier messages again; retention depends on its session mechanism.",
              action: { label: "Read project rules in a new chat", target: "project-rule" },
            },
            {
              id: "project-rule",
              label: "A new chat reads project rules",
              demo: '<div class="real-editor"><div class="real-editor-head"><span></span><span></span><span></span><b>Project A · AGENTS.md · teaching example</b></div><div class="record-content"><div class="record-row"><span>Rule file</span><strong>Do not automatically edit shared components</strong></div><div class="record-row"><span>Loaded in new conversation</span><strong class="is-success">The project rule was read</strong></div></div></div>',
              caption:
                "Teaching example: the new conversation actually read Project A's rule. A file existing on disk does not prove it was loaded.",
              action: { label: "Check another project", target: "other-project" },
            },
            {
              id: "other-project",
              label: "Check memory in another project",
              demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><span>Project B · new conversation</span></div><div class="record-content"><div class="record-row"><span>Project A rule file</span><strong>Does not automatically become a Project B rule</strong></div><div class="record-row"><span>Personal memory</span><strong>Teaching assumption: saved and retrieved this turn</strong></div><div class="record-row"><span>Before relying on it</span><strong>Confirm the Agent actually received the preference</strong></div></div></div>',
              caption:
                "Teaching assumption: the product supports personal memory and retrieved this preference now. Saving, retrieval, and cross-project scope depend on product settings.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "The three sources have different scopes",
        items: [
          {
            title: "Conversation history",
            text: "Belongs to a particular conversation. The system may provide it when that conversation resumes; retention depends on the session mechanism.",
          },
          {
            title: "Project rules",
            text: "Live in project files or settings. The Agent must actually read them in the target project for them to enter the current context.",
          },
          {
            title: "Cross-session memory",
            text: "A product may save and retrieve selected information in later interactions; there is no universal guarantee about what is saved or recalled.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Memory does not appear automatically every time",
        text: "Closing a window does not mean every product deletes conversation history; a new conversation does not guarantee a preference was saved or retrieved. Check what the target conversation actually loaded.",
      },
      {
        type: "learning-path",
        title: "What to learn next",
        ids: ["conversation-history", "project-rules", "context-window"],
      },
    ],
  },
  prerequisites: ["conversation-history"],
});
