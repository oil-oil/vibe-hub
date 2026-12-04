import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "prompt",
  name: "Prompt",
  cn: "提示词",
  cat: "上下文",
  aliases: [
    "提示词工程",
    "Prompt Engineering",
    "AI提示词",
    "Prompt Template",
    "提示词模板",
    "Few-shot Prompting",
  ],
  tagline: "输入给大语言模型以引导其生成特定格式与内容结果的指令与上下文文本。",
  desc: "例如「做一个客户报价列表，字段是客户名、金额、日期和状态，数据先存浏览器本地」——这一段就是提示词。AI 每次动手前读的就是它：说得具体，结果就贴得近；只说「做个好看的工具」，AI 只能猜。结果不理想时，第一反应不是换工具，而是把提示词改得更具体——补上对象、要求和怎样算完成。",
  quote:
    "帮我做一个客户报价列表：字段是客户名、金额、日期、跟进状态，先存在浏览器本地，列表按时间倒序。",
  references: [
    {
      title: "提示工程指南",
      title_en: "Prompt engineering guide",
      source: "Anthropic",
      url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview",
    },
  ],
  learning: {
    assumes: "跟 AI 聊过天，让它做过东西。",
    outcome:
      "知道结果不好时优先改提示词（补对象、要求、完成标准），并分清提示词和系统提示词的分工。",
  },
  lessonPractice: {
    title: "AI 做出来的东西和想的不一样，第一步应该做什么？",
    options: [
      {
        id: "refine-prompt",
        label: "把要求说得更具体：对象、字段、怎样算完成",
        correct: true,
        feedback:
          "对。AI 是按提示词工作的，结果偏了多半是提示词里缺信息。补上「要什么、不要什么、怎么验收」，下一轮就准了。",
      },
      {
        id: "change-tool",
        label: "立刻换一个 AI 工具试试",
        correct: false,
        feedback:
          "换工具解决不了信息缺失：同样的模糊要求，换一个 AI 还是只能猜。先把话说清通常更快。",
      },
      {
        id: "repeat-vague",
        label: "反复说「不对，重做」，等它自己领会",
        correct: false,
        feedback:
          "「不对」没有告诉 AI 哪里不对。每轮重做都在烧时间和额度，不如一句话说清要改哪里。",
      },
    ],
    en: {
      title: "The AI's result is not what you wanted. What should you do first?",
      options: [
        {
          id: "refine-prompt",
          label: "Make the request specific: object, fields, and what counts as done",
          correct: true,
          feedback:
            'Correct. The AI works from your prompt; off-target results usually mean missing information. Add "what, what not, and how to verify."',
        },
        {
          id: "change-tool",
          label: "Switch to a different AI tool right away",
          correct: false,
          feedback:
            "A different tool still has to guess from the same vague request. Clarifying is almost always faster.",
        },
        {
          id: "repeat-vague",
          label: 'Keep saying "wrong, redo it" until it gets you',
          correct: false,
          feedback:
            '"Wrong" does not say what is wrong. Each redo burns time and quota; one specific sentence beats ten vague ones.',
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "写提示词的一个顺手模板",
    text: "做什么（客户报价列表）＋ 有哪些字段（客户名、金额、日期、状态）＋ 不要什么（先不做统计图）＋ 怎么算完成（能新增能改能删，手机上也能用）。不用每次全填，但结果越重要，说得越全。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Build a client quote list with client name, amount, date, and status, stored in the browser for now. Skip charts and export this round. Done means: add, edit, and delete all work, and it works on mobile too.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="ai-card-visual ai-card-prompt">\n    <div class="aic-prompt-layer is-user"><small>你写的</small><b>做报价列表：客户名、金额、日期、状态</b></div>\n    <div class="aic-prompt-layer is-system"><small>预设的</small><b>你是前端助手，只改指定文件…</b></div>\n    <div class="aic-foot">结果顺着提示词长 · 说得具体，贴得近</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "一次请求里，你的提示词在哪一层",
      visualKind: "prompt",
    },
    {
      type: "plain-explanation",
      title: "把提示词写具体的三件事",
      items: [
        {
          title: "明确包含范围与排除约束",
          text: "「先不做统计图」「不要加登录」这类排除项，能防止 AI 自作主张把工具做大。",
        },
        {
          title: "给出能检查的完成标准",
          text: "「手机上也能用」「能新增能改能删」——AI 和你验收时都有同一把尺子。",
        },
        {
          title: "单轮聚焦单一改动目标",
          text: "一轮改太多处，出错就不知道是哪句引起的。一轮改一处，验证完再下一轮。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "提示词是你每次发给 AI 的话；系统提示词是做这个工具的人预设的「AI 岗位说明书」，你通常看不见、也改不了，两者是请求里的两层。提示词也不等于上下文工程：前者是你写的这一段话，后者是把资料、记忆和规则整套管理起来的方法。改提示词是最快的第一步；改了还不行，再去检查上下文里缺了什么资料。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["system-prompt", "context-engineering", "ai-agent"],
    },
  ],
  en: {
    quote:
      "Build a client quote list: client name, amount, date, and status, stored in the browser, newest first.",
    tagline:
      "A prompt is the message you send the AI—the problem, requirements, and context all live in it, and it steers what the AI builds.",
    desc: '"Build a client quote list with client, amount, date, and status, stored locally, newest first"—that whole sentence is the prompt. The AI reads it before every move: specific wording lands specific results, while "make a nice tool" forces guessing. When results disappoint, refine the prompt before switching tools—add the object, the requirements, and what counts as done.',
    learning: {
      assumes: "You have chatted with an AI and asked it to build something.",
      outcome:
        "You reach for the prompt first when results are off (add object, requirements, done-criteria), and you separate prompts from system prompts.",
    },
    lessonPractice: {
      title: "The AI's result is not what you wanted. What should you do first?",
      options: [
        {
          id: "refine-prompt",
          label: "Make the request specific: object, fields, and what counts as done",
          correct: true,
          feedback:
            'Correct. The AI works from your prompt; off-target results usually mean missing information. Add "what, what not, and how to verify."',
        },
        {
          id: "change-tool",
          label: "Switch to a different AI tool right away",
          correct: false,
          feedback:
            "A different tool still has to guess from the same vague request. Clarifying is almost always faster.",
        },
        {
          id: "repeat-vague",
          label: 'Keep saying "wrong, redo it" until it gets you',
          correct: false,
          feedback:
            '"Wrong" does not say what is wrong. Each redo burns time and quota; one specific sentence beats ten vague ones.',
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Build a client quote list with client name, amount, date, and status, stored in the browser for now. Skip charts and export this round. Done means: add, edit, and delete all work, and it works on mobile too.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Where your prompt sits inside a request",
        visualKind: "prompt",
      },
      {
        type: "plain-explanation",
        title: "Three things that make a prompt concrete",
        items: [
          {
            title: "Say what you want—and what you don't",
            text: 'Exclusions like "no charts yet" or "no login" stop the AI from growing the tool on its own.',
          },
          {
            title: "Give checkable done-criteria",
            text: '"Works on mobile" and "add, edit, delete all work" give you and the AI the same ruler.',
          },
          {
            title: "One round, one change",
            text: "Changing many things at once hides which sentence caused the error. Change one, verify, then continue.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: 'Your prompt is the message you send each time; the system prompt is the developer-preset "job description" you cannot see or edit—two layers of one request. Prompting is also not context engineering: the former is this one message, the latter manages sources, memory, and rules as a whole. Refining the prompt is the first lever—cheap and immediate; its ceiling is set by what the context holds.',
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["system-prompt", "context-engineering", "ai-agent"],
      },
    ],
    demo: '\n  <div class="ai-card-visual ai-card-prompt">\n    <div class="aic-prompt-layer is-user"><small>Yours</small><b>Build a quote list: client, amount, date, status</b></div>\n    <div class="aic-prompt-layer is-system"><small>Preset</small><b>You are a frontend assistant; touch only named files…</b></div>\n    <div class="aic-foot">output follows the prompt · specific in, close out</div>\n  </div>',
    distinctions: [
      {
        targetId: "system-prompt",
        label: "System Prompt",
        text: "{c:system-prompt} is the developer-preset role the user cannot see; {c:prompt} is what you write in each turn.",
      },
      {
        targetId: "context-engineering",
        label: "Context Engineering",
        text: "{c:prompt} is one message you write; {c:context-engineering} manages the whole set of sources, memory, and rules.",
      },
    ],
  },
  distinctions: [
    {
      targetId: "system-prompt",
      label: "系统提示词",
      text: "{c:system-prompt} 是开发者预设、你看不到的岗位说明；{c:prompt} 是你每一轮写下的话。",
    },
    {
      targetId: "context-engineering",
      label: "上下文工程",
      text: "{c:prompt} 是你写的这一段话；{c:context-engineering} 是管理整套资料、记忆和规则的方法。",
    },
  ],
  prerequisites: ["ai-agent"],
});
