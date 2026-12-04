import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "mvp",
  name: "MVP",
  cn: "MVP",
  cat: "产品规划",
  detailKind: "technology",
  tagline: "以最低成本构建核心可用闭环、用于验证核心业务假设的产品最小原型版本。",
  desc: "例如，想验证用户是否愿意付费时，可以先向目标用户收取真实费用，再用人工方式完成提醒服务。MVP 要取得能支持决定的真实证据，不是把完整产品随便删减后上线。",
  quote: "先做最小的一版试试水，核心功能跑通就行，别一上来全做。",
  aliases: ["最小可行产品", "Minimum Viable Product", "最小可行版本", "最小化可行产品"],
  references: [
    {
      title: "什么是 MVP？",
      title_en: "What Is an MVP?",
      source: "Lean Startup Co.",
      url: "https://leanstartup.co/resources/articles/what-is-an-mvp/",
    },
    {
      title: "什么是最小可行产品（MVP）？",
      title_en: "What is a Minimum Viable Product (MVP)?",
      source: "Atlassian",
      url: "https://www.atlassian.com/agile/product-management/minimum-viable-product",
    },
  ],
  learning: {
    assumes: "见过团队为了“先上线”而砍功能，也见过想法未经验证就进入完整开发。",
    outcome:
      "能为一个高风险假设选择产生有效证据的最小实验，并识别把低质量残缺产品误称为 MVP 的做法。",
  },
  lessonPractice: {
    title: "团队最担心“自由职业者是否愿意付费使用自动催款”。哪种 MVP 最能先验证这个风险？",
    options: [
      {
        id: "priced-pilot",
        label: "向目标用户售卖小规模试点，先人工完成催款，并记录购买、使用和续费",
        correct: true,
        feedback:
          "对。真实付款直接检验付费意愿，人工交付则让团队不用先建设完整自动化系统；购买、使用和续费行为还能帮助判断价值是否持续。",
      },
      {
        id: "broken-suite",
        label: "快速上线一套功能残缺、数据保护也未完成的财务系统，再看用户会不会抱怨",
        correct: false,
        feedback:
          "低质量和安全缺口会污染反馈并伤害用户，无法说明核心价值是否成立；“最小”不能省掉可信实验必需的条件。",
      },
      {
        id: "free-likes",
        label: "发布一张免费功能概念图，只统计点赞数，并据此判断用户愿意付费",
        correct: false,
        feedback: "点赞表达的兴趣与真实付费行为不同。这种证据没有直接检验当前最关键的付费假设。",
      },
    ],
    en: {
      title:
        "The team’s biggest risk is whether freelancers will pay for automatic payment reminders. Which MVP tests that risk first?",
      options: [
        {
          id: "priced-pilot",
          label:
            "Sell a small paid pilot, deliver reminders manually, and track purchase, usage, and renewal",
          correct: true,
          feedback:
            "Correct. An actual payment directly tests willingness to pay, while manual delivery avoids building the full automation system first. Purchase, usage, and renewal behavior also show whether the value lasts.",
        },
        {
          id: "broken-suite",
          label:
            "Quickly launch an incomplete finance suite without finished data protection, then watch whether users complain",
          correct: false,
          feedback:
            "Poor quality and safety gaps distort feedback and harm users. Being minimal does not remove conditions required for a trustworthy experiment.",
        },
        {
          id: "free-likes",
          label:
            "Post a free feature concept image, count likes, and treat that as proof that users will pay",
          correct: false,
          feedback:
            "Likes show a different kind of interest from actual payment behavior, so this evidence does not directly test the key willingness-to-pay assumption.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "我们最担心的是自由职业者愿不愿意为自动催款付费。请设计一个只验证这件事的付费小规模试点，写清价格、退款规则、找哪些人、人工怎样交付、记录哪些购买和续费证据，以及什么结果意味着继续或停止。联系用户或收款前先让我确认；免费试用、问卷表态或点赞只能说明兴趣，不能当作付费证据。保留隐私和基本可信度，不要扩成完整财务产品。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Our biggest risk is whether freelancers will pay for automatic payment reminders. Design a small paid pilot that tests only that question: specify the price, refund policy, target participants, manual delivery, purchase and renewal evidence, and the result that means continue or stop. Ask for my confirmation before contacting anyone or collecting payment. Free trials, survey claims, or likes can show interest but do not count as payment evidence. Keep privacy and basic trust intact, and do not expand this into a full finance product.",
    },
  },
  demo: '\n  <div class="mvp-mini">\n    <div class="mvp-mini-col">\n      <small>完整产品</small>\n      <b>6 个月</b>\n      <span>12+ 功能 · 上线后才知道</span>\n    </div>\n    <div class="mvp-mini-col lean">\n      <small>MVP</small>\n      <b>2 周</b>\n      <span>1 个核心 · 即见真实付费</span>\n    </div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "“自由职业者愿意付费使用催款提醒”怎样被最小成本验证",
      visualKind: "mvp",
    },
    {
      type: "plain-explanation",
      title: "MVP 如何低成本验证核心假设并驱动决策",
      items: [
        {
          title: "只选一个高风险假设",
          text: "先找出一旦错误就会让方案失去价值的判断，例如目标用户是否愿意为自动催款付费，而不是同时验证所有功能。",
        },
        {
          title: "设计最小但可信的体验",
          text: "实验只保留验证该假设所需的价值、参与方式和反馈渠道；落地页、人工服务或小型可用版本都可能合适，取决于要学什么。",
        },
        {
          title: "事先约定证据和下一步",
          text: "明确观察谁的什么行为、达到什么信号后继续，以及证据不足或假设不成立时怎样调整或停止。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "MVP 不是低质量的残缺产品。“可行”表示目标用户能真实体验要验证的核心价值，并产生足以支持下一步决策的证据；安全、隐私、基本可信度和实验所需的关键体验不能因为追求“最小”而被省掉。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["api", "database", "authentication"],
    },
  ],
  en: {
    quote:
      "Let's start with the smallest version that proves the core feature works instead of building everything at once.",
    tagline: "The smallest real product or experiment that tests a key product assumption",
    desc: "To test whether freelancers will pay for payment reminders, a team can charge real customers and deliver the reminders manually first. An MVP gathers decision-worthy evidence; it is not a carelessly stripped-down full product.",
    demo: '<div class="mvp-mini"><div class="mvp-mini-col"><small>Full product</small><b>6 months</b><span>12+ features · learn after launch</span></div><div class="mvp-mini-col lean"><small>MVP</small><b>2 weeks</b><span>One core value · real payment evidence</span></div></div>',
    learning: {
      assumes: "You have seen teams cut features to ship sooner or build before testing an idea.",
      outcome:
        "You can choose a small experiment that produces valid evidence for a risky assumption and spot an unreliable product mislabeled as an MVP.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Test willingness to pay before building the automation",
        visualKind: "mvp",
      },
      {
        type: "plain-explanation",
        title: "How an MVP turns effort into useful learning",
        items: [
          {
            title: "Choose one risky assumption",
            text: "Start with the claim that would make the idea fail if it is wrong, such as whether the target user will pay.",
          },
          {
            title: "Build a minimal credible experience",
            text: "Keep only the value, participation, and feedback needed to test that claim. A landing page, manual service, or small working version can fit.",
          },
          {
            title: "Set the evidence and next move",
            text: "Decide what behavior to observe and what result means continue, change direction, or stop.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "An MVP is not a low-quality product. It must still provide the core value credibly enough to produce evidence, including the safety, privacy, and trust the experiment requires.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["api", "database", "authentication"],
      },
    ],
  },
  prerequisites: ["prd"],
});
