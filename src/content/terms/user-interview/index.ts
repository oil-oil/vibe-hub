import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "user-interview",
  name: "User Interview",
  cn: "用户访谈",
  cat: "用户与需求",
  detailKind: "technology",
  quote: "朋友都说我这个网站点子挺好的，上线后却没人用，提前问用户该怎么问才靠谱？",
  tagline:
    "通过一对一开放式对话，向目标用户了解真实发生过的行为、困难和现有做法，用来验证需求是否真实存在。",
  desc: "做作品集工具前，与其问“如果我做个一键建站你会用吗”，不如请对方回忆“上次给客户发作品你是怎么做的、卡在哪一步”。访谈能挖出真实痛点和现有替代方案，但样本通常只有几个人，适合发现问题与动机，不能直接推算全站比例。",
  aliases: ["访谈", "深度访谈", "用户调研访谈", "User Interviews", "Customer Interview"],
  prerequisites: ["product-discovery"],
  references: [
    {
      title: "用户访谈入门指南",
      title_en: "User Interviews 101",
      source: "Nielsen Norman Group",
      url: "https://www.nngroup.com/articles/user-interviews/",
    },
    {
      title: "何时使用哪种用户体验研究方法",
      title_en: "When to Use Which User-Experience Research Methods",
      source: "Nielsen Norman Group",
      url: "https://www.nngroup.com/articles/which-ux-research-methods/",
    },
  ],
  distinctions: [
    {
      targetId: "persona",
      label: "用户画像",
      text: "{c:user-interview} 是直接向真实用户收集一手经历和动机的研究方法；{c:persona} 是把多次访谈与行为记录归纳成的代表性用户模型。先访谈拿证据，再整理画像，不能跳过访谈凭空编画像。",
    },
    {
      label: "问卷调查",
      text: "问卷调查用固定选项向大量用户统计比例和分布；{c:user-interview} 样本虽小，但能顺着回答追问“为什么”和具体过程，适合在还不知道选项怎么设时探索原因。",
    },
  ],
  learning: {
    assumes: "有了一个网站或小工具的点子，想在投入开发前向目标用户确认需求是否真实存在。",
    outcome:
      "能把诱导式的未来假设提问改成追问过往真实经历的访谈问题，并区分礼貌赞美与可信的行为证据。",
  },
  lessonPractice: {
    title:
      "你打算做一个帮自由职业者自动整理报销单的小工具，准备先访谈 5 位潜在用户。下面哪句开场提问最容易拿到靠谱的需求证据？",
    options: [
      {
        id: "ask-past-behavior",
        label: "“能说说你上个月整理报销票据时，从收发票到提交具体怎么做的吗？”",
        correct: true,
        feedback:
          "对。追问最近一次真实经历能还原对方实际步骤、现有工具和耗时卡点，比口头意愿可靠得多。",
      },
      {
        id: "pitch-idea-future",
        label: "“如果我做一个拍照自动生成报销表的网站，上线后你愿意每周都用并推荐给同行吗？”",
        correct: false,
        feedback:
          "问未来假设和推销点子容易触发礼貌附和，对方顺口说愿意并不能证明他真有痛点或会切换工具。",
      },
      {
        id: "ask-feature-wishlist",
        label: "“你觉得报销工具里，票据识别、多币种换算和导出表格这三个功能哪项更值得做？”",
        correct: false,
        feedback:
          "还没确认对方真实工作流和卡点就让挑功能清单，容易把讨论带偏到脱离实际场景的功能许愿。",
      },
    ],
    en: {
      title:
        "You plan to build an expense-sorting tool for freelancers and interview 5 potential users first. Which opening question gives the most reliable demand evidence?",
      options: [
        {
          id: "ask-past-behavior",
          label:
            '"Can you walk me through how you gathered receipts and filed expenses the last time you did it?"',
          correct: true,
          feedback:
            "Correct. Asking about a recent concrete instance surfaces real steps, current workarounds, and genuine friction instead of polite speculation.",
        },
        {
          id: "pitch-idea-future",
          label:
            '"If I build a site that turns receipt photos into expense sheets, would you use it weekly and recommend it?"',
          correct: false,
          feedback:
            "Pitching a hypothetical idea invites polite agreement that rarely predicts whether people will actually switch or use it.",
        },
        {
          id: "ask-feature-wishlist",
          label:
            '"Between receipt scanning, multi-currency conversion, and spreadsheet export, which feature should I build first?"',
          correct: false,
          feedback:
            "Asking users to rank features before learning their real workflow turns the conversation into an ungrounded wish list.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "我要为“自由职业者作品集托管工具”准备一份 15 分钟的用户访谈提纲。请帮我写 5 个围绕“最近一次给客户发作品的真实经历”的开放式问题，删掉所有推销点子和问未来愿不愿意用的诱导题，并在每题后面标出要记录的关键事实（现有做法、卡点、已花成本）。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Draft a 15-minute user interview guide for a freelance portfolio hosting tool. Write 5 open-ended questions grounded in the last time they sent work to a client, remove any idea pitches or hypothetical future-intent questions, and note which facts to capture under each question (current workaround, blocker, and past cost).",
    },
  },
  demo: `<div class="product-card product-card-user-interview" style="display:grid;gap:8px;padding:10px">
  <div style="display:grid;gap:4px;padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--bg-soft)">
    <small style="color:var(--red);font-weight:700">诱导提问</small>
    <span style="color:var(--text-2)">“做出来你会用吗？” → “挺好的，会！”</span>
  </div>
  <div style="display:grid;gap:4px;padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--bg)">
    <small style="color:var(--green);font-weight:700">事实追问</small>
    <strong style="color:var(--text)">“上次怎么发作品？” → “拼 PDF 超限压了半小时”</strong>
  </div>
</div>`,
  modules: [
    {
      type: "concept-visual",
      title: "同样聊 15 分钟，为什么换个问法拿到的证据完全不同",
      visualKind: "user-interview",
    },
    {
      type: "plain-explanation",
      title: "做一次靠谱的用户访谈要注意什么",
      items: [
        {
          title: "问过去发生的事，不问未来愿不愿意",
          text: "人很擅长礼貌夸奖一个新点子，却很难编造上个月真实踩过的坑。多问“上次你怎么处理的”“当时用了什么工具”，才能看到真实需求。",
        },
        {
          title: "顺着回答追问原因和替代方案",
          text: "听到“挺麻烦的”别急着点头，继续问具体哪一步最耗时、现在怎么绕过去的，以及有没有为此花过时间或钱。",
        },
        {
          title: "记录原话，区分事实与推测",
          text: "整理访谈笔记时先保留用户的具体行为和原话，不要在复盘里直接替换成“用户需要某功能”的结论。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "用户访谈用来弄清“发生了什么、为什么卡住”，样本通常只有 5 到 10 人，不能拿“5 个人里有 4 个点头”当成全站比例。想验证页面按钮好不好点，需要做实际操作观察；想看大样本占比，需要配合问卷或 {c:event-tracking} 数据。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["persona", "user-story", "mvp"],
    },
  ],
  en: {
    quote:
      "My friends all said my website idea sounded great, yet nobody used it after launch. How should I ask users before building?",
    tagline:
      "A one-on-one open-ended conversation that uncovers real past behavior, obstacles, and current workarounds to verify whether a need exists.",
    desc: 'Before building a portfolio tool, asking "How did you send work to a client last month and where did it stall?" reveals far more than "Would you use a one-click builder?" Interviews uncover concrete pain points and workarounds, but with only a handful of participants they reveal motives rather than market percentages.',
    demo: `<div class="product-card product-card-user-interview" style="display:grid;gap:8px;padding:10px">
  <div style="display:grid;gap:4px;padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--bg-soft)">
    <small style="color:var(--red);font-weight:700">Leading</small>
    <span style="color:var(--text-2)">“Would you use this?” → “Sure, sounds nice!”</span>
  </div>
  <div style="display:grid;gap:4px;padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--bg)">
    <small style="color:var(--green);font-weight:700">Factual</small>
    <strong style="color:var(--text)">“How did you send it?” → “Compressed a huge PDF for 30 min”</strong>
  </div>
</div>`,
    learning: {
      assumes:
        "You have an idea for a site or small tool and want to check with real users before spending time building it.",
      outcome:
        "Rewrite leading future-intent questions into past-behavior prompts and separate polite praise from actionable behavioral evidence.",
    },
    distinctions: [
      {
        targetId: "persona",
        label: "Persona",
        text: "A {c:user-interview} is the research method for gathering firsthand stories and motives from real people; a {c:persona} is the representative model synthesized across interviews and usage data. Collect interview evidence before drafting a persona.",
      },
      {
        label: "Survey",
        text: "A survey measures percentages across a large sample with fixed choices; a {c:user-interview} talks with fewer people in depth so you can follow up on 'why' and uncover unknowns before you know what choices to list.",
      },
    ],
    modules: [
      {
        type: "concept-visual",
        title: "Why changing how you ask turns polite praise into real evidence",
        visualKind: "user-interview",
      },
      {
        type: "plain-explanation",
        title: "How to run a useful user interview",
        items: [
          {
            title: "Ask about past events, not future promises",
            text: "People happily compliment a hypothetical idea, yet rarely invent specific friction from last month. Anchor questions in the last real time they handled the task.",
          },
          {
            title: "Follow up on workarounds and real cost",
            text: "When someone says a step is annoying, ask what took the most time, how they work around it today, and whether they have spent time or money to fix it.",
          },
          {
            title: "Keep quotes separate from conclusions",
            text: "Write down exact behavior and quotes first instead of immediately translating them into 'the user wants feature X.'",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "User interviews explain what happened and why it was hard, usually with 5 to 10 participants—they cannot prove overall market percentages. To check whether people can operate a screen, observe real task execution; to quantify scale, pair insights with surveys or {c:event-tracking}.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["persona", "user-story", "mvp"],
      },
    ],
  },
});
