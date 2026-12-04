import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "vibe-coding",
  name: "Vibe Coding",
  cn: "Vibe Coding",
  cat: "AI 基础",
  detailKind: "ai-concept",
  tagline:
    "Vibe Coding 是指用自然语言向 AI 表达需求，由 AI 编写代码，再根据运行结果持续迭代调整的开发方式。",
  desc: "例如，你说“做一个待办页面”，AI 会先生成代码；你打开页面，发现按钮太挤或保存报错，再把这些结果告诉它继续修改。它适合快速试想法，但能运行不等于可靠；正式上线前仍要检查代码、测试和权限。",
  quote: "我不会写代码，就想用说话的方式让 AI 帮我把东西做出来。",
  aliases: ["氛围编程", "凭感觉编程"],
  references: [
    {
      title: "Vibe Coding 原始帖子",
      title_en: "Original Vibe Coding post",
      source: "Andrej Karpathy",
      url: "https://x.com/karpathy/status/1886192184808149383",
    },
  ],
  learning: {
    assumes: "用自然语言让 AI 生成或修改过页面和代码。",
    outcome:
      "能判断一个任务是否适合先用 Vibe Coding 探索，以及何时必须转入代码审查、测试和安全检查。",
  },
  lessonPractice: {
    title:
      "AI 做出的活动报名页已经能在本机打开，团队准备明天收集真实姓名和手机号。下一步更合适的是？",
    options: [
      {
        id: "review-before-release",
        label: "暂停继续堆功能，先检查数据流、权限和依赖，补关键测试并由人审查改动",
        correct: true,
        feedback:
          "对。本机画面正常只证明原型能运行；接触真实个人信息前，需要把它当正式软件检查和验证。",
      },
      {
        id: "accept-and-ship",
        label: "继续接受 AI 的全部修改，只要页面没有报错就直接上线",
        correct: false,
        feedback: "没有报错不能证明数据处理、权限和异常路径安全，真实信息不适合只靠原型体验验收。",
      },
      {
        id: "polish-first",
        label: "先让 AI 把颜色和动画做精致，视觉完成后再默认功能可靠",
        correct: false,
        feedback: "视觉完成度与数据是否正确保存、是否越权没有直接关系，不能代替技术检查。",
      },
    ],
    en: {
      title:
        "An AI-built event signup page works locally, and the team plans to collect real names and phone numbers tomorrow. What is the better next step?",
      options: [
        {
          id: "review-before-release",
          label:
            "Pause feature work, inspect data flow, permissions, and dependencies, add critical tests, and have a person review the changes",
          correct: true,
          feedback:
            "Correct. A working local screen proves only that the prototype runs. Software handling real personal data needs formal review and verification.",
        },
        {
          id: "accept-and-ship",
          label: "Keep accepting every AI change and ship as soon as the page shows no error",
          correct: false,
          feedback:
            "No visible error does not establish safe data handling, authorization, or failure behavior.",
        },
        {
          id: "polish-first",
          label:
            "Polish colors and animation first, then treat visual completion as proof that the feature is reliable",
          correct: false,
          feedback:
            "Visual polish says nothing about correct storage or access control and cannot replace technical checks.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "我想先用 Vibe Coding 做一个周末原型，只放假数据，不接账号、支付或真实用户信息。请先做能运行的最小版本，每次改动后都运行项目并检查实际效果；如果需要真实数据、密钥或不可逆操作，先停下来告诉我。完成后列出上线前仍要审查和测试的部分。",
    en: {
      title: "You can say this to an AI Agent",
      text: "I want to vibe-code a weekend prototype using fake data only, with no accounts, payments, or real user information. Build the smallest runnable version first, then run the project and check the actual result after every change. Stop and tell me before using real data, secrets, or irreversible actions. When it works, list what still needs review and testing before release.",
    },
  },
  demo: '\n  <div class="ai-card-visual ai-card-vibe">\n    <div class="aic-vibe-stage"><span class="say"><small>你说</small><b>做个周末待办页</b></span><span class="screen"><i></i><i></i><i></i><b>原型运行中</b></span><span class="feedback"><small>你看到</small><b>按钮太挤</b></span></div>\n    <div class="aic-vibe-loop"><b>说</b><i>→</i><b>运行</b><i>→</i><b>看结果</b><i>↺</i></div>\n    <div class="aic-foot">接触真实数据前 → 转入审查与测试</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "一个周末原型怎样在“说、跑、看”之间成形",
      visualKind: "vibe-coding",
    },
    {
      type: "plain-explanation",
      title: "快速试做怎样变成可观察的下一轮",
      items: [
        {
          title: "先说出眼前想要的效果",
          text: "用户描述一个小功能，AI 直接生成或修改代码；重点是尽快得到能运行、能看见的版本。",
        },
        {
          title: "再用结果推动修改",
          text: "用户运行项目，把画面、报错和手感当作反馈，再说“按钮太挤”或贴回错误信息，让 AI 继续调整。",
        },
        {
          title: "用途变严肃就切换做法",
          text: "原型一旦要保存真实数据、处理账号权限或长期维护，就要读懂关键改动，补测试并检查依赖、错误处理和安全边界。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "Vibe Coding 不等于所有 AI 辅助编程。认真阅读差异、理解代码并验证结果，也是在用 AI 写代码，却不一定属于原始语境中“很少看代码、一路接受修改”的 Vibe Coding；原型跑通更不等于可以直接上线。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["ai-agent", "context-engineering"],
    },
  ],
  en: {
    quote: "I can't code. I just want to tell an AI what I need and have it build it for me.",
    tagline:
      "Building software by describing the desired result to an AI agent and reviewing the work it makes",
    desc: "You can ask an agent to build a settings page, inspect the changed files, then test the mobile layout. It can speed up implementation, but you still need to define the scope, check the result, and protect data and secrets.",
    demo: '\n  <div class="ai-card-visual ai-card-vibe">\n    <div class="aic-vibe-stage"><span class="say"><small>You say</small><b>Build a weekend to-do</b></span><span class="screen"><i></i><i></i><i></i><b>Prototype running</b></span><span class="feedback"><small>You see</small><b>Buttons feel cramped</b></span></div>\n    <div class="aic-vibe-loop"><b>Describe</b><i>→</i><b>Run</b><i>→</i><b>Observe</b><i>↺</i></div>\n    <div class="aic-foot">Before real data → switch to review and testing</div>\n  </div>',
    learning: {
      assumes: "You have asked an AI assistant to change a page or write code.",
      outcome:
        "You can describe a scoped change, ask for evidence, and verify the result instead of treating generated code as automatically correct.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Turn a visible page problem into an agent task you can check",
        visualKind: "vibe-coding",
      },
      {
        type: "plain-explanation",
        title: "How to direct and verify AI-assisted building",
        items: [
          {
            title: "Describe the observable result",
            text: "State what should change, what must stay untouched, and where the problem appears.",
          },
          {
            title: "Give the agent usable context",
            text: "Provide the relevant files, constraints, and test result instead of asking it to guess.",
          },
          {
            title: "Verify the delivered work",
            text: "Review the changed files and test the requested behavior at the needed screen sizes.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Vibe coding is a way of collaborating with an AI agent, not a substitute for product decisions, security checks, or real testing.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["ai-agent", "context-engineering", "skill"],
      },
    ],
  },
  prerequisites: ["ai-basics"],
});
