import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "nextjs",
  name: "Next.js",
  cn: "Next.js",
  cat: "前端框架",
  detailKind: "technology",
  tagline: "Next.js 是基于 React 搭建完整网站的工具，常用于官网、内容站和带登录的网站。",
  desc: "例如用户打开某个商品网址时，它会找到对应详情页，并可先读取商品资料再显示。它不会自动提供商品保存、账号权限等后端能力。",
  quote: "我想用 React 做个完整网站，带路由和 SEO，有没有一站式的框架？",
  lessonPractice: {
    title:
      "内容站用 React，需要每篇文章有独立网址、可被搜索引擎读取，并统一处理页面结构。Next.js 适合负责什么？",
    options: [
      {
        id: "routing-rendering-framework",
        label: "负责路由、页面渲染和数据加载组织，业务存储与权限仍单独实现",
        correct: true,
        feedback: "Next.js 扩展 React 的网站结构和渲染能力，不会自动生成符合业务的数据与授权。",
      },
      {
        id: "automatic-business-backend",
        label: "安装 Next.js 后，文章数据库、登录权限和后台管理会自动完成",
        correct: false,
        feedback: "框架提供构建能力，不知道项目的数据模型、账号规则或管理流程。",
      },
      {
        id: "required-for-component",
        label: "只要页面里有一个 React 按钮，就必须迁移整个项目到 Next.js",
        correct: false,
        feedback: "单个组件不需要完整网站框架，是否采用取决于路由、渲染和部署任务。",
      },
    ],
    en: {
      title:
        "A React content site needs a URL per article, search-readable pages, and consistent page structure. What should Next.js own?",
      options: [
        {
          id: "routing-rendering-framework",
          label:
            "Organize routing, page rendering, and data loading while storage and permissions remain explicit",
          correct: true,
          feedback:
            "Next.js extends React with site structure and rendering, but cannot invent the project's business data or authorization.",
        },
        {
          id: "automatic-business-backend",
          label:
            "Install Next.js and receive an article database, login permissions, and admin workflow automatically",
          correct: false,
          feedback:
            "The framework provides building capabilities, not the project's data model, account rules, or operations.",
        },
        {
          id: "required-for-component",
          label: "Migrate the entire project to Next.js whenever one React button appears",
          correct: false,
          feedback:
            "One component does not require a full-site framework; the choice depends on routing, rendering, and deployment.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请用 Next.js 组织文章动态路由、页面元信息和数据加载，保持现有 React 组件可复用。不要假设框架自动提供数据库或权限；列出文章存储、登录和部署仍需实现的部分并逐项验收。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Use Next.js for article routes, page metadata, and data loading while reusing current React components. Do not assume automatic storage or permissions; list and verify the remaining article storage, login, and deployment work.",
    },
  },
  references: [
    {
      title: "Next.js 页面与布局",
      title_en: "Layouts and Pages",
      source: "Next.js",
      url: "https://nextjs.org/docs/app/getting-started/layouts-and-pages",
    },
  ],
  aliases: ["Next"],
  learning: {
    assumes: "知道网址 /posts 可以打开一个页面。",
    outcome:
      "能说出 App Router 项目中 /posts 会对应 app/posts/page.tsx，并判断取数据发生在浏览器前还是后。",
  },
  demo: '\n  <div class="tech-card-visual tc-next">\n    <div class="tc-next-url"><small>网址</small><code>/posts</code></div>\n    <div class="tc-next-route"><section><small>项目文件</small><span>app/</span><span class="active">posts/page.tsx</span></section><i>→</i><section class="server"><small>服务器</small><b>读取 3 篇文章</b><code>200</code></section><i>→</i><section class="page"><small>浏览器</small><b>最新文章</b><span>页面已显示</span></section></div>\n    <div class="tc-foot">URL 找文件 · 服务器可先准备内容</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "打开 /posts，Next.js 先找哪个文件？",
      visualKind: "nextjs",
    },
    {
      type: "plain-explanation",
      title: "网址怎样找到页面并准备内容",
      items: [
        {
          title: "网址对应文件位置",
          text: "在 App Router 写法里，/posts 对应 app/posts/page.tsx。",
        },
        {
          title: "服务端准备内容，浏览器负责呈现",
          text: "页面可以在服务器端先从数据库取数据并拼好 HTML，再交给浏览器显示，减少前端白屏时间。",
        },
        {
          title: "用 'use client' 区分交互组件",
          text: "组件默认在服务端运行；需要用户交互（如 onClick、useState）的组件，必须在文件顶部加上 'use client'。如果 AI 写的代码报 “useState only works in Client Components”，通常就是少写了这一行。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "同一个 Next.js 项目同时可能有服务器代码和浏览器代码，必须通过 'use client' 明确划分；密钥只能留在不会发送到浏览器的服务器一侧。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["react", "typescript", "tailwind-css", "shadcn-ui"],
    },
  ],
  en: {
    quote: "Is there a framework for building a full React site with routing and SEO?",
    tagline: "A React framework for building full websites and web applications",
    desc: "When someone opens `/products/42`, Next.js can find that product page and fetch product data on the server before showing it. It does not automatically provide a product database or permission system.",
    demo: '\n  <div class="tech-card-visual tc-next">\n    <div class="tc-next-url"><small>URL</small><code>/posts</code></div>\n    <div class="tc-next-route"><section><small>Route file</small><span>app/</span><span class="active">posts/page.tsx</span></section><i>→</i><section class="server"><small>Server</small><b>Fetch 3 posts</b><code>200</code></section><i>→</i><section class="page"><small>Browser</small><b>Latest posts</b><span>Page displayed</span></section></div>\n    <div class="tc-foot">The URL maps to a route file · the server can fetch data before rendering</div>\n  </div>',
    learning: {
      assumes: "You know a URL such as /posts can open a page.",
      outcome:
        "You can connect `/posts` to `app/posts/page.tsx` in an App Router project and tell whether data is prepared before or after the browser receives the page.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "What does Next.js find for `/posts`?",
        visualKind: "nextjs",
      },
      {
        type: "plain-explanation",
        title: "How a URL becomes a prepared page",
        items: [
          {
            title: "The URL maps to a file",
            text: "In the App Router, `/posts` maps to `app/posts/page.tsx`.",
          },
          {
            title: "The server prepares content for the browser",
            text: "The page can fetch an article list and prepare HTML on the server before sending it to the browser, reducing white-screen wait times.",
          },
          {
            title: "Mark interactive components with 'use client'",
            text: "Components run on the server by default. Those requiring user interaction (onClick, useState) must have 'use client' at the top. The common 'useState only works in Client Components' error means this directive is missing.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "One Next.js project can contain server and browser code, and you must explicitly mark browser code with 'use client'. Secrets must stay on the server side and never be sent to the browser.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["react", "typescript", "tailwind-css", "shadcn-ui"],
      },
    ],
  },
  prerequisites: ["react", "npm"],
});
