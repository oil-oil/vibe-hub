import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "product-discovery",
  name: "Product Discovery",
  cn: "产品发现",
  cat: "产品规划",
  detailKind: "technology",
  tagline:
    "在投入完整开发之前，通过收集用户与业务证据，验证问题是否真实存在、方案是否具备价值和可行性的探索过程。",
  desc: "例如团队想做一个“提示词结果对比工具”。产品发现不会先把完整功能写出来，而是把“创作者经常需要对比结果”写成假设，通过最近一次真实操作的访谈记录和低保真原型观察来收集证据。结果可能支持继续，也可能要求缩小范围、改换问题或暂时停止；它降低早期押错方向的风险，不保证产品上线后一定成功。",
  quote:
    "先别让 AI 把整套功能写出来，我们先确认用户真的遇到这个问题，再用最小的测试决定继续、缩小还是停止。",
  aliases: ["产品探索", "需求探索", "Product Discovery Phase", "需求发现", "机会评估"],
  references: [
    {
      title: "产品发现入门指南",
      title_en: "What is Product Discovery?",
      source: "Atlassian",
      url: "https://www.atlassian.com/agile/product-management/discovery",
    },
    {
      title: "持续产品发现习惯",
      title_en: "Continuous Discovery Habits",
      source: "Product Talk",
      url: "https://www.producttalk.org/",
    },
  ],
  distinctions: [
    {
      targetId: "prd",
      label: "PRD 需求文档",
      text: "{c:product-discovery} 用证据降低“问题是否存在、方案是否值得继续”的不确定性；{c:prd} 把当前决定要推进的范围、规则和验收要求写成可执行说明。发现阶段的证据仍可能让 PRD 改写或停止。",
    },
    {
      targetId: "mvp",
      label: "MVP 最小可行产品",
      text: "{c:product-discovery} 是持续收集证据并调整决定的过程；{c:mvp} 是为验证关键假设而做的最小可用方案，可能是可运行产品，也可能只面向一小组测试用户。MVP 可以成为发现过程中的一种实验。",
    },
  ],
  learning: {
    assumes: "产生过产品功能构想，但容易把自己的猜测直接当成所有用户的刚需。",
    outcome:
      "能把产品想法拆成可验证假设，选择能观察真实行为的低成本测试，并根据证据决定继续、缩小、改向或停止。",
  },
  lessonPractice: {
    title:
      "访谈和低保真测试发现：用户确实会手工并排比较结果，但目前只在意快速看差异，没人使用团队协作或多种导出。下一步怎样做更符合产品发现？",
    options: [
      {
        id: "narrow-and-test",
        label: "把范围收窄到双栏差异和保存结果，继续观察目标用户是否能完成任务并重复使用",
        correct: true,
        feedback:
          "对。现有证据支持的是更小的问题范围；下一步应据此缩小方案并继续验证，而不是自动批准全部功能。",
      },
      {
        id: "build-full-suite",
        label: "既然有人需要比较，就把团队协作、多种导出、支付和管理后台一起完成",
        correct: false,
        feedback:
          "不对。证据只支持快速比较，不能顺带证明其他功能有价值；扩大范围会重新引入未经验证的假设。",
      },
      {
        id: "ignore-evidence",
        label: "因为用户没有认可完整方案，立刻认定比较需求不存在，并停止记录这次发现",
        correct: false,
        feedback:
          "不对。用户已经展示了真实的手工比较行为。合理决定是收窄问题并继续验证，而不是忽略已有证据。",
      },
    ],
    en: {
      title:
        "Research shows users manually compare results side by side, but they currently care only about spotting differences; nobody uses collaboration or multiple exports. What should happen next?",
      options: [
        {
          id: "narrow-and-test",
          label:
            "Narrow the scope to two-column differences and saved results, then keep observing task completion and repeat use",
          correct: true,
          feedback:
            "Correct. The evidence supports a smaller problem scope, so the next test should narrow the solution rather than approve every proposed feature.",
        },
        {
          id: "build-full-suite",
          label:
            "Because comparison matters, finish collaboration, multiple exports, payments, and an admin dashboard together",
          correct: false,
          feedback:
            "Incorrect. Evidence for quick comparison does not validate the other features; expanding the scope adds untested assumptions.",
        },
        {
          id: "ignore-evidence",
          label:
            "Because users did not endorse the full concept, conclude that no comparison problem exists and discard the research",
          correct: false,
          feedback:
            "Incorrect. Users demonstrated real manual comparison behavior. Narrowing and testing again fits the evidence better.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "我想为独立创作者做一个提示词结果对比工具。先不要写完整代码或高保真 UI：请列出最危险的价值、可用性、可行性和业务假设，先问我已有证据，再设计一轮基于最近真实经历的访谈和低保真任务测试。每项测试都写清要观察的行为、支持或推翻假设的信号，以及证据不足时是继续、缩小范围还是暂停。",
    en: {
      title: "You can say this to an AI Agent",
      text: "I want to build a prompt-result comparison tool for independent creators. Do not build the full product or high-fidelity UI yet. List the riskiest value, usability, feasibility, and business assumptions; ask what evidence already exists; then design interviews around recent real events and one low-fidelity task. Define observable signals and whether each outcome means continue, narrow, or pause.",
    },
  },
  demo: '<div class="product-mini pd-mini"><span>写下高风险假设</span><i>→</i><span>观察真实行为</span><b>决定：继续 / 收窄 / 暂停</b></div>',
  modules: [
    {
      type: "concept-visual",
      title: "产品发现在写代码前验证假设的闭环",
      visualKind: "product-discovery",
    },
    {
      type: "plain-explanation",
      title: "一个产品想法怎样变成可验证的决定",
      items: [
        {
          title: "失败前：把团队猜测当成用户需求",
          text: "团队想到“创作者需要对比提示词结果”，就直接让 AI 开始做账号、工作台和设置页。功能按计划交付，只能证明团队完成了开发，不能证明目标用户确实遇到这个问题，也不能证明现有方案值得替换。",
        },
        {
          title: "把高风险判断写成假设，再收集行为证据",
          text: "分别写清价值、可用性、可行性和业务约束。例如“创作者会手工并排比较结果，而且经常因此返工”。访谈时追问最近一次真实操作和临时办法，再用纸面或低保真原型观察选择任务。假设必须对应可观察行为，口头称赞不能单独作为立项依据。",
        },
        {
          title: "结果是改变决定，不是凑齐一份报告",
          text: "如果证据只支持“需要快速看差异”，就把方案收窄为两列对比，而不是继续扩展完整工作台；如果没人遇到这个问题，就暂停并重新判断。继续、收窄、转向或停止，只要理由和证据能对应，都是有效产出。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "产品发现不是无休止的研讨",
      text: "产品发现不是一次会议，也没有固定访谈人数或万能方法。少量证据只能降低当前假设的不确定性，不能证明市场一定存在；新的用户反馈、技术限制和业务目标还会让团队重新判断。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["user-journey", "prd", "mvp"],
    },
  ],
  en: {
    quote:
      "Don't have AI start coding features yet. Let's do product discovery first to see whether users actually care about this problem.",
    tagline:
      "The exploration process of collecting user and business evidence to validate whether a problem is real, valuable, and feasible before committing to full development.",
    desc: "Suppose a team wants to build a prompt-result comparison tool. Discovery turns 'creators need comparisons' into a testable assumption, then gathers evidence from recent real stories and a low-fidelity task. The evidence may support continuing, narrowing, changing direction, or stopping. Discovery reduces early uncertainty; it does not guarantee product success.",
    learning: {
      assumes:
        "You have product feature ideas but tend to treat personal intuition as universal user demand.",
      outcome:
        "You can turn an idea into testable assumptions, choose low-cost behavioral evidence, and decide whether to continue, narrow, redirect, or stop.",
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "I want to build a prompt-result comparison tool for independent creators. Do not build the full product or high-fidelity UI yet. List the riskiest value, usability, feasibility, and business assumptions; ask what evidence already exists; then design interviews around recent real events and one low-fidelity task. Define observable signals and whether each outcome means continue, narrow, or pause.",
    },
    demo: '<div class="product-mini pd-mini"><span>Validate Pain Point</span><i>→</i><span>Validate Solution Value</span><b>Decision: Ready to Build</b></div>',
    modules: [
      {
        type: "concept-visual",
        title: "How product discovery validates hypotheses before writing code",
        visualKind: "product-discovery",
      },
      {
        type: "plain-explanation",
        title: "How a product idea becomes a testable decision",
        items: [
          {
            title: "Before: the team treats a guess as user demand",
            text: "The team assumes creators need prompt-result comparison and immediately asks AI to build accounts, dashboards, and settings. Shipping those features proves delivery, not that target users face the problem or would replace their current workaround.",
          },
          {
            title: "Write risky assumptions, then gather behavioral evidence",
            text: "Separate value, usability, feasibility, and business constraints. For example: creators manually compare results and this repeatedly causes rework. Reconstruct the last real event and workaround, then observe one selection task with a paper or low-fidelity prototype. Each assumption needs observable behavior; compliments alone are insufficient.",
          },
          {
            title: "The outcome is a changed decision",
            text: "If evidence supports only quick visual comparison, narrow the concept to a two-column view instead of expanding a full workspace. If the problem does not appear, pause and reassess. Continue, narrow, redirect, or stop are all valid outcomes when the evidence explains the choice.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Discovery is not endless meetings",
        text: "Product discovery is not a meeting and has no universal sample size or method. Limited evidence only reduces uncertainty around the current assumption; new user, technical, or business evidence can reopen the decision.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["user-journey", "prd", "mvp"],
      },
    ],
    distinctions: [
      {
        targetId: "prd",
        label: "PRD",
        text: "{c:product-discovery} reduces uncertainty about the problem and solution with evidence; a {c:prd} records the current scope, rules, and acceptance requirements. Discovery evidence can still change or stop that plan.",
      },
      {
        targetId: "mvp",
        label: "MVP",
        text: "{c:product-discovery} is the ongoing process of collecting evidence and changing decisions; an {c:mvp} is the smallest usable approach for testing a key assumption and may be limited to a small test group. An MVP can be one discovery experiment.",
      },
    ],
  },
  prerequisites: ["user-story", "user-flow", "prd"],
});
