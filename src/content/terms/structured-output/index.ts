import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "structured-output",
  name: "Structured Output",
  cn: "结构化输出",
  cat: "请求与输出",
  detailKind: "ai-concept",
  tagline: "结构化输出是要求 AI 按事先约定的栏目和格式返回结果的方式。",
  desc: "例如可把邮件整理成包含日期、地点和标题的一组固定信息，供表单或日历直接读取。格式正确不代表内容真实可用，日期、金额等信息仍要检查。",
  quote: "AI 回的一大段话没法直接用，能不能按固定的格式给我？",
  aliases: ["响应格式"],
  references: [
    {
      title: "结构化输出指南",
      title_en: "Structured model outputs",
      source: "OpenAI",
      url: "https://developers.openai.com/api/docs/guides/structured-outputs",
    },
  ],
  learning: {
    assumes: "看过表单、日历或能自动填充信息的产品。",
    outcome: "能区分结构化输出、JSON 格式和业务校验各自解决的问题。",
  },
  lessonPractice: {
    title: "页面要把模型结果显示成任务卡片。哪种返回方式最容易稳定处理？",
    options: [
      {
        id: "schema",
        label: "要求符合任务字段 schema 的结构化结果，并校验必填字段",
        correct: true,
        feedback: "对。字段固定后，程序才能可靠地渲染、校验和处理缺失值。",
      },
      {
        id: "prose",
        label: "让模型写一段自然语言，再用字符串规则猜标题和截止日",
        correct: false,
        feedback: "自然语言格式容易变化，解析规则会脆弱且难以发现遗漏。",
      },
      {
        id: "html",
        label: "让模型直接返回整张任务卡片的 HTML",
        correct: false,
        feedback: "模型生成的展示 HTML 难以安全校验；应返回数据，再由界面负责渲染。",
      },
    ],
    en: {
      title:
        "A page must render model results as task cards. Which return format is most reliable?",
      options: [
        {
          id: "schema",
          label:
            "Request structured output matching a task-field schema and validate required fields",
          correct: true,
          feedback:
            "Correct. Stable fields let software render, validate, and handle omissions reliably.",
        },
        {
          id: "prose",
          label: "Ask for prose and guess title and due date with string rules",
          correct: false,
          feedback:
            "Natural-language formats change, making parsing brittle and omissions hard to detect.",
        },
        {
          id: "html",
          label: "Ask the model to return full task-card HTML",
          correct: false,
          feedback:
            "Model-generated display HTML is hard to validate safely; return data and let the UI render it.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请让任务提取功能返回固定结构：title 是必填文字，dueDate 是 YYYY-MM-DD 或 null，owner 是文字或 null，status 只能是 todo、doing、done。使用前拒绝缺少 title、非法日期和未知 status；缺截止日时保留 null，不要猜。分别用完整、缺截止日和非法状态三条输入测试。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Make task extraction return a fixed shape: title is required text; dueDate is YYYY-MM-DD or null; owner is text or null; status is one of todo, doing, done. Reject a missing title, invalid date, or unknown status before use; keep an absent due date as null rather than guessing. Test complete, no-date, and invalid-status inputs.",
    },
  },
  demo: '\n  <div class="ai-card-visual ai-card-structured">\n    <div class="aic-structured-mail"><small>活动邮件</small><b>周五 19:00 · 城市剧场</b></div>\n    <div class="aic-structured-fields"><span><small>title</small><b>设计之夜</b></span><span><small>date</small><b>2026-07-31</b></span><span><small>place</small><b>城市剧场</b></span></div>\n    <div class="aic-foot"><i class="ok">✓ schema</i> · 日期与地点仍需业务校验</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "一封活动邮件怎样变成可用的日历字段",
      visualKind: "structured-output",
    },
    {
      type: "plain-explanation",
      title: "邮件内容怎样变成可校验字段",
      items: [
        {
          title: "先定结构",
          text: "产品指定标题、日期、地点等字段；schema 写清字段名、类型和必填项。",
        },
        {
          title: "按约定返回数据",
          text: "模型按这个结构返回数据；这里用 JSON 表示，但也可以有其他受约束的数据形式。",
        },
        {
          title: "再做业务检查",
          text: "产品还要确认日期可解析、地点有效，才写入日历或继续下一步。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "JSON 只是数据的编码形式；即使格式和 schema 都通过，也不说明邮件里的日期和地点一定真实可用。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["tool-calling", "token", "data-validation"],
    },
  ],
  en: {
    quote:
      "AI gives me a big block of text I can't use directly. Can it return the answer in a fixed format?",
    tagline: "Model output returned in an agreed, machine-checkable shape",
    desc: "To fill a calendar form from an email, a product can require fields such as title, date, and location with defined types. JSON is a common encoding, not the same thing as structured output, and business rules still need validation.",
    demo: '\n  <div class="ai-card-visual ai-card-structured">\n    <div class="aic-structured-mail"><small>Event email</small><b>Friday 7 PM · City Theatre</b></div>\n    <div class="aic-structured-fields"><span><small>title</small><b>Design Night</b></span><span><small>date</small><b>2026-07-31</b></span><span><small>place</small><b>City Theatre</b></span></div>\n    <div class="aic-foot"><i class="ok">✓ schema</i> · date and place still need validation</div>\n  </div>',
    learning: {
      assumes:
        "You have used a form, calendar, or feature that fills in information automatically.",
      outcome: "You can distinguish structured output, JSON, and business validation.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Turn an event email into usable calendar fields",
        visualKind: "structured-output",
      },
      {
        type: "plain-explanation",
        title: "How text becomes data a program can check",
        items: [
          {
            title: "Define the shape",
            text: "Specify fields such as title, date, and location before asking the model to extract them.",
          },
          {
            title: "Return the agreed fields",
            text: "The model returns data in the required structure rather than a free-form summary.",
          },
          {
            title: "Validate before use",
            text: "The product checks the schema and real business rules before filling a form or creating an event.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Valid JSON and a matching schema do not prove that a date or location is real or usable.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["tool-calling", "token", "data-validation"],
      },
    ],
  },
  prerequisites: ["json", "api"],
});
