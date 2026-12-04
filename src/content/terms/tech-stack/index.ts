import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "tech-stack",
  name: "Tech Stack",
  cn: "技术栈",
  cat: "技术栈",
  detailKind: "technology",
  tagline: "技术栈是一套项目实际使用的编程语言、现成框架、数据服务和运行工具。",
  desc: "例如一个网站会分别用工具处理页面、交互、数据保存和对外运行。先看现有项目已经使用什么，再决定是否替换；不要为了看起来完整，一次改掉页面、样式和启动方式。",
  quote: "别人问我“你用什么技术栈”，我到底该怎么回答？",
  lessonPractice: {
    title:
      "Agent 建议把现有项目的页面、数据服务和部署方式全部换成热门工具，但还没看当前代码。应该先做什么？",
    options: [
      {
        id: "inventory-current-stack",
        label: "先盘点现有语言、框架、数据服务和运行方式，再判断具体替换收益",
        correct: true,
        feedback: "技术栈描述的是项目实际分工，只有知道现状和约束，替换才有可比较的成本与结果。",
      },
      {
        id: "replace-for-popularity",
        label: "按热度一次替换全部工具，完成后再处理兼容和迁移问题",
        correct: false,
        feedback: "同时改变多层会扩大风险和排查范围，流行程度也不能证明适合当前项目。",
      },
      {
        id: "name-only-stack",
        label: "只记录几个产品名称，不说明它们分别负责页面、数据还是部署",
        correct: false,
        feedback: "品牌清单没有表达职责，无法判断重复能力、缺口或某项替换会影响哪里。",
      },
    ],
    en: {
      title:
        "An Agent proposes replacing a project's UI, data service, and deployment with popular tools before inspecting the code. What should happen first?",
      options: [
        {
          id: "inventory-current-stack",
          label:
            "Inventory current languages, frameworks, data services, and runtime before judging replacement value",
          correct: true,
          feedback:
            "A stack describes actual responsibilities, and only current constraints make replacement cost and outcome comparable.",
        },
        {
          id: "replace-for-popularity",
          label:
            "Replace every layer by popularity first and resolve migration and compatibility afterward",
          correct: false,
          feedback:
            "Changing many layers expands risk and diagnosis scope, while popularity does not prove fit.",
        },
        {
          id: "name-only-stack",
          label: "List product names without saying which one owns UI, data, or deployment",
          correct: false,
          feedback:
            "A brand list hides responsibilities, so overlaps, gaps, and replacement impact cannot be judged.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请先读取项目配置并列出现有技术栈，按页面、交互、数据、后端和部署说明每项职责。不要先替换工具；对每个建议写清解决的问题、迁移范围、兼容风险和可验证收益。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Inspect project configuration and map the current stack by UI, interaction, data, backend, and deployment responsibilities. Replace nothing yet; for each proposal state the problem, migration scope, compatibility risk, and verifiable benefit.",
    },
  },
  references: [
    {
      title: "State of JS Survey",
      source: "stateofjs.com",
      url: "https://stateofjs.com/",
      title_en: "State of JS Survey",
    },
    {
      title: "State of CSS Survey",
      source: "stateofcss.com",
      url: "https://stateofcss.com/",
      title_en: "State of CSS Survey",
    },
  ],
  aliases: ["技术选型", "开发栈"],
  learning: {
    assumes: "知道网页可以打开、输入和点击。",
    outcome: "能说出一个待办项目里，写页面、控制外观和让网站运行分别不是同一件事。",
  },
  demo: '\n  <div class="tech-card-visual tc-stack">\n    <div class="tc-stack-files"><span><small>交互</small><b>task.tsx</b></span><span><small>页面</small><b>page.tsx</b></span><span><small>外观</small><b>task.css</b></span><span><small>运行</small><b>package.json</b></span></div>\n    <div class="tc-stack-output"><i>→</i><span><small>同一个项目</small><b>待办页面可打开、点击、发布</b></span></div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "一个待办项目里，谁负责把页面跑出来？",
      visualKind: "tech-stack",
    },
    {
      type: "plain-explanation",
      title: "这些工具怎样接成一个可运行的项目",
      items: [
        {
          title: "同一件小事",
          text: "待办文字要先写进文件，浏览器才有内容可以显示。",
        },
        {
          title: "分工接上",
          text: "有的工具帮你安排页面，有的工具把间距和颜色变出来，还有工具负责在电脑或网站上启动它。",
        },
        {
          title: "组合不是越多越好",
          text: "能让同一个项目顺利打开、点击和发布的搭配，就已经够用。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "技术栈不是一张必装清单。适合 vibe coding 的常见新手全栈组合是：Next.js (框架) + Tailwind CSS (样式) + shadcn/ui (组件) + Supabase (数据库) + Vercel (托管)，但最合适的技术栈始终取决于具体项目需求。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["javascript", "typescript", "react", "nextjs", "tailwind-css", "shadcn-ui"],
    },
  ],
  en: {
    quote: "When someone asks what tech stack I use, what am I supposed to say?",
    tagline:
      "The set of languages, frameworks, data services, and tools used to build and run software",
    desc: "A website might combine JavaScript, React, a database, build tools, and hosting. They handle different jobs: page behavior, interface, data, and operation. Start by learning what the project already uses before replacing several layers at once.",
    demo: '\n  <div class="tech-card-visual tc-stack">\n    <div class="tc-stack-files"><span><small>Behavior</small><b>task.tsx</b></span><span><small>Page</small><b>page.tsx</b></span><span><small>Style</small><b>task.css</b></span><span><small>Run</small><b>package.json</b></span></div>\n    <div class="tc-stack-output"><i>→</i><span><small>One project</small><b>The to-do opens, responds, and ships</b></span></div>\n  </div>',
    learning: {
      assumes: "You know a web page can open, accept input, and respond to clicks.",
      outcome:
        "You can separate the jobs of building a page, styling it, and running a site in a small project.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Which tools make a to-do app run?",
        visualKind: "tech-stack",
      },
      {
        type: "plain-explanation",
        title: "How a set of tools becomes one working project",
        items: [
          {
            title: "Write the content",
            text: "The page needs source files before a browser can show anything.",
          },
          {
            title: "Connect the roles",
            text: "Some tools organize the page, some set spacing and color, and others start it on a computer or server.",
          },
          {
            title: "Use only what fits",
            text: "A combination that opens, responds, and ships the current project is enough.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "A tech stack is not a required shopping list. A common beginner-friendly full-stack for vibe coding is: Next.js (framework) + Tailwind CSS (styling) + shadcn/ui (components) + Supabase (database) + Vercel (hosting), but the right stack depends on the project needs.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["javascript", "typescript", "react", "nextjs", "tailwind-css", "shadcn-ui"],
      },
    ],
  },
  prerequisites: ["frontend", "backend"],
});
