import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "user-journey",
  name: "User Journey",
  cn: "用户旅程",
  cat: "用户与需求",
  detailKind: "technology",
  tagline: "按阶段记录用户跨触点完成目标时的行动、想法、感受和阻碍",
  desc: "例如，学习者可能从朋友分享发现课程，经过介绍页、付款、邮件和应用内引导才开始第一课。用户旅程应以访谈或行为数据为依据，不能把团队猜测写成真实感受。",
  quote: "别只画网站里的点击步骤，把用户从第一次听说到真正开始使用的整个过程和卡住的地方整理出来。",
  aliases: [
    "用户旅程图",
    "客户旅程图",
    "User Journey Map",
    "Customer Journey",
    "Customer Journey Map",
  ],
  references: [
    {
      title: "用户旅程图是什么？",
      title_en: "What Is a User Journey Map?",
      source: "Figma",
      url: "https://www.figma.com/resource-library/user-journey-map/",
    },
    {
      title: "客户旅程图是什么？",
      title_en: "What Is a Customer Journey Map?",
      source: "Figma",
      url: "https://www.figma.com/resource-library/what-is-a-customer-journey-map/",
    },
  ],
  learning: {
    assumes: "能画产品内部的一条操作路径，但还没有把发现、购买、使用和售后等多个触点放在一起。",
    outcome: "能按阶段整理用户行动、触点、想法、感受、阻碍和证据，并把用户旅程与 User Flow 区分。",
  },
  lessonPractice: {
    title: "下面哪份材料最接近“第一次购买并开始课程”的用户旅程？",
    options: [
      {
        id: "touchpoints-evidence",
        label:
          "按发现、了解、购买、收到邮件、进入课程分阶段，记录每个触点的行动、疑问、情绪和访谈或行为证据",
        correct: true,
        feedback: "对。它跨越多个触点和时间阶段，并且把行动、想法、感受与证据放在一起。",
      },
      {
        id: "in-product-flow",
        label: "只画登录页、课程列表和播放页之间的点击分支",
        correct: false,
        feedback: "这更接近 User Flow，只覆盖产品内完成任务的动作和分支。",
      },
      {
        id: "invented-emotions",
        label: "团队直接写“用户一定很兴奋”，不记录访谈、反馈或行为依据",
        correct: false,
        feedback: "旅程图可以记录感受，但必须区分证据、推断和待验证假设，不能替用户编造情绪。",
      },
    ],
    en: {
      title: "Which artifact is closest to the user journey for buying and starting a course?",
      options: [
        {
          id: "touchpoints-evidence",
          label:
            "Map discovery, evaluation, purchase, email, and course entry, with actions, questions, feelings, and interview or behavior evidence at each touchpoint",
          correct: true,
          feedback:
            "Correct. It spans time and touchpoints while connecting actions, thoughts, feelings, and evidence.",
        },
        {
          id: "in-product-flow",
          label: "Show only the click branches between sign-in, the course list, and the player",
          correct: false,
          feedback:
            "That is closer to a user flow, which focuses on actions and decisions inside the product.",
        },
        {
          id: "invented-emotions",
          label:
            "Write “users will definitely feel excited” without interviews, feedback, or behavior evidence",
          correct: false,
          feedback:
            "A journey can include feelings, but it must separate evidence, inference, and assumptions.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把“第一次购买并开始课程”整理成用户旅程，覆盖发现、了解、购买、收到通知和开始学习。每个阶段写清触点、用户行动、问题、感受、阻碍和已有证据；访谈原话与数据分开标注，没有依据的内容写成待验证假设。最后指出最需要继续调查的摩擦点，不要把它缩成产品内 User Flow。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Map the user journey for buying and starting a course for the first time across discovery, evaluation, purchase, notification, and first learning. For each stage, state the touchpoint, action, question, feeling, obstacle, and available evidence. Label interview quotes separately from behavioral data and mark unsupported claims as hypotheses. Identify the friction that needs more research without reducing the journey to an in-product user flow.",
    },
  },
  demo: '<div class="product-mini journey-mini"><span>发现</span><i>●</i><span>了解</span><i>●</i><span class="low">付款</span><i>●</i><span>开始学习</span></div>',
  modules: [
    {
      type: "concept-visual",
      title: "学习者从发现课程到开始第一课经历了哪些触点",
      visualKind: "user-journey",
    },
    {
      type: "plain-explanation",
      title: "用户旅程怎样呈现完整经历",
      items: [
        {
          title: "从一个用户和目标开始",
          text: "明确研究的是哪类用户、什么场景和哪段时间，避免把不同人的经历拼成一条虚假的平均路径。",
        },
        {
          title: "连接产品内外的触点",
          text: "社交分享、介绍页、支付、邮件、应用和客服都可能影响同一个目标，不能只记录页面点击。",
        },
        {
          title: "区分证据与假设",
          text: "访谈、反馈和行为数据可以支持旅程判断；团队推测需要明确标注并安排验证。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "{c:user-journey} 跨时间和触点记录行动、想法、感受与证据；{c:user-flow} 聚焦一个产品目标中的页面、动作和决策分支。两者可以描述同一任务，但回答的问题不同。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["product-roadmap", "conversion-funnel"],
    },
  ],
  en: {
    quote:
      "Map the whole experience from first hearing about the product to actually using it, including where people get stuck.",
    tagline:
      "A staged view of a user's actions, thoughts, feelings, and obstacles across touchpoints while pursuing a goal",
    desc: "A learner might discover a course through a friend, visit its page, pay, receive an email, and enter the first lesson. A user journey needs interview or behavioral evidence and must not present team assumptions as real feelings.",
    demo: '<div class="product-mini journey-mini"><span>Discover</span><i>●</i><span>Evaluate</span><i>●</i><span class="low">Pay</span><i>●</i><span>Start</span></div>',
    learning: {
      assumes:
        "You can map an in-product task but have not connected discovery, purchase, use, and support touchpoints.",
      outcome:
        "You can organize stages, actions, touchpoints, thoughts, feelings, obstacles, and evidence, then distinguish a user journey from a user flow.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Follow a learner from discovery to the first lesson",
        visualKind: "user-journey",
      },
      {
        type: "plain-explanation",
        title: "How a user journey represents the complete experience",
        items: [
          {
            title: "Start with one user and goal",
            text: "Define the user, situation, and time span instead of mixing different people's experiences.",
          },
          {
            title: "Connect touchpoints inside and outside the product",
            text: "Social sharing, pages, payment, email, the app, and support may all affect one goal.",
          },
          {
            title: "Separate evidence from assumptions",
            text: "Interviews, feedback, and behavior data support claims; team guesses remain hypotheses.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "A {c:user-journey} spans time and touchpoints with actions, thoughts, feelings, and evidence. A {c:user-flow} focuses on pages, actions, and decisions for one in-product goal.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["product-roadmap", "conversion-funnel"],
      },
    ],
  },
  prerequisites: ["user-flow"],
});
