import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "runtime",
  name: "Runtime",
  cn: "运行时",
  cat: "编程语言",
  detailKind: "technology",
  aliases: ["运行环境", "Runtime Environment", "JS 运行时", "执行环境"],
  quote: "同样都是 JavaScript 代码，为什么一跑就报 window is not defined？",
  tagline: "负责执行代码并向程序提供文件、网络、页面窗口等宿主能力的运行环境。",
  desc: "同一段 JavaScript 在浏览器运行时里能访问 window、document 和 localStorage，放到 Node.js 服务端运行时里执行就会报 window is not defined；反过来，读写本机磁盘文件的 fs 能力只在 Node.js 等服务端运行时存在。运行时提供执行环境与宿主接口，不是编程语言语法本身，也不是写代码的编辑器。",
  learning: {
    assumes: "知道 JavaScript 可以写在网页里，也可以在终端或服务器上运行。",
    outcome:
      "看到 window is not defined 或浏览器找不到 fs 模块等报错时，能马上判断代码跑在了错误的运行时，并明确区分语言本身与宿主环境能力。",
  },
  distinctions: [
    {
      targetId: "javascript",
      label: "编程语言（JavaScript）",
      text: "{c:javascript}规定变量、函数、数组和 JSON 等语言语法；{c:runtime}负责执行这段代码，并决定它能否调用页面 DOM 或本机文件系统。",
    },
    {
      targetId: "node-js",
      label: "Node.js",
      text: "{c:node-js}是常见的服务端 JavaScript {c:runtime}之一；浏览器同样是 JavaScript {c:runtime}，两者提供的宿主能力集合并不相同。",
    },
  ],
  references: [
    {
      title: "Node.js 简介",
      title_en: "Introduction to Node.js",
      source: "Node.js",
      url: "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs",
    },
    {
      title: "Web APIs 参考",
      title_en: "Web APIs",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/API",
    },
  ],
  lessonPractice: {
    title:
      "你在 Next.js 页面组件里直接写了 localStorage.getItem('theme')，运行后终端报 ReferenceError: localStorage is not defined。最可能的原因是什么？",
    options: [
      {
        id: "wrong-runtime",
        label: "这段代码先在服务端运行时执行，而 localStorage 只存在于浏览器运行时",
        correct: true,
        feedback:
          "对。Next.js 组件可能先在 Node.js 服务端渲染，服务端没有浏览器存储对象；应把读取 localStorage 的逻辑放到仅在浏览器执行的客户端钩子里。",
      },
      {
        id: "missing-npm-package",
        label: "项目忘了用 npm 安装 localStorage 依赖包，需要先执行安装命令",
        correct: false,
        feedback:
          "localStorage 是浏览器运行时内置的宿主能力，不是需要通过 npm 额外安装的第三方包。",
      },
      {
        id: "js-syntax-error",
        label: "这是 JavaScript 语法拼写错误，需要把文件后缀改成 TypeScript 才能识别",
        correct: false,
        feedback:
          "语法本身没有错，换用 TypeScript 只会提前做类型检查，不会让服务端运行时凭空多出浏览器对象。",
      },
    ],
    en: {
      title:
        "You call localStorage.getItem('theme') directly inside a Next.js page component and the terminal reports ReferenceError: localStorage is not defined. What is the most likely cause?",
      options: [
        {
          id: "wrong-runtime",
          label:
            "That code ran in the server runtime first, whereas localStorage only exists in a browser runtime",
          correct: true,
          feedback:
            "Correct. Next.js renders on the server runtime where browser storage does not exist; move localStorage reads into client-only browser execution.",
        },
        {
          id: "missing-npm-package",
          label:
            "The project forgot to install a localStorage package from npm and needs an install command",
          correct: false,
          feedback:
            "localStorage is a built-in browser runtime API, not an npm package you install separately.",
        },
        {
          id: "js-syntax-error",
          label:
            "It is a JavaScript syntax error that disappears once the file is renamed to TypeScript",
          correct: false,
          feedback:
            "The syntax is valid, and TypeScript checks types ahead of time—it does not add browser APIs to a server runtime.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "运行页面时终端报 ReferenceError: window is not defined。请先确认出错文件现在是在 Node.js 服务端运行时还是浏览器运行时执行，把依赖 window 或 localStorage 的逻辑挪到只在浏览器执行的客户端边界里，再重新启动并验证服务端无报错、浏览器功能正常。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Running the page throws ReferenceError: window is not defined in the terminal. Check whether that file is executing in the Node.js server runtime or the browser runtime, move any window or localStorage access behind a client-only browser boundary, and verify both clean server rendering and working browser behavior.",
    },
  },
  demo: '<div class="tech-card-visual tc-runtime"><div class="tc-rt-cols"><section><small>浏览器运行时</small><code class="ok">window ✓</code><code class="bad">fs ✕</code></section><section><small>Node.js 运行时</small><code class="bad">window ✕</code><code class="ok">fs ✓</code></section></div><div class="tc-foot">同一门语言 · 不同运行时能调用的能力不同</div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "切换运行时，看同一份 JavaScript 哪些能力能跑、哪些会报错",
      visualKind: "runtime",
    },
    {
      type: "plain-explanation",
      title: "为什么同一门语言换个地方就会报错",
      items: [
        {
          title: "语言核心能力到处都能跑",
          text: "像变量、循环、数组方法和 JSON.parse 属于 JavaScript 语言标准本身，在浏览器和 Node.js 里都能正常工作。",
        },
        {
          title: "宿主接口取决于当前运行时",
          text: "浏览器运行时提供页面窗口、DOM 和 localStorage；Node.js 运行时提供读写本地文件（fs）和读取环境变量（process.env）。把一边专属的能力放到另一边执行就会报未定义或找不到模块。",
        },
        {
          title: "运行时版本也会影响能不能跑起来",
          text: "同一个项目在本地 Node 22 能跑，推到只装了旧版运行时的环境可能因为缺少新接口而失败；排错时要同时核对运行时类型和版本号。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "代码编辑器不是运行时：在编辑器里没有红线不代表目标运行时一定支持这段代码。另外，Edge / Serverless 等轻量运行时虽然也能跑 JavaScript，但往往不支持完整的 Node.js 本地文件接口，部署前要看清目标平台支持的运行时类型。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["javascript", "node-js", "nextjs"],
    },
  ],
  en: {
    quote: "It is all JavaScript code—why does running it suddenly say window is not defined?",
    tagline:
      "The execution environment that runs your code and supplies host capabilities such as browser windows, files, or timers.",
    desc: "The same JavaScript language can read window, document, and localStorage inside a browser runtime, yet throws window is not defined when executed in a Node.js server runtime; conversely, filesystem APIs like fs exist on Node.js, not in the browser. A runtime is the host environment, not the language syntax or your code editor.",
    demo: '<div class="tech-card-visual tc-runtime"><div class="tc-rt-cols"><section><small>Browser runtime</small><code class="ok">window ✓</code><code class="bad">fs ✕</code></section><section><small>Node.js runtime</small><code class="bad">window ✕</code><code class="ok">fs ✓</code></section></div><div class="tc-foot">Same language · different runtimes expose different host APIs</div></div>',
    learning: {
      assumes: "You know JavaScript can run inside web pages as well as on a server or terminal.",
      outcome:
        "When you see errors like window is not defined or missing fs in the browser, you can recognize a runtime mismatch rather than a language syntax mistake.",
    },
    distinctions: [
      {
        targetId: "javascript",
        label: "Programming language (JavaScript)",
        text: "{c:javascript} defines core syntax such as variables, functions, and JSON, while a {c:runtime} executes the code and decides whether DOM or filesystem APIs are available.",
      },
      {
        targetId: "node-js",
        label: "Node.js",
        text: "{c:node-js} is one server-side JavaScript {c:runtime}, while web browsers provide a browser {c:runtime} with a different set of host APIs.",
      },
    ],
    modules: [
      {
        type: "concept-visual",
        title: "Switch runtimes to see which JavaScript calls succeed or fail",
        visualKind: "runtime",
      },
      {
        type: "plain-explanation",
        title: "Why the same language behaves differently across environments",
        items: [
          {
            title: "Core language features work everywhere",
            text: "Variables, loops, array methods, and JSON.parse belong to JavaScript itself, so they run identically in both browsers and Node.js.",
          },
          {
            title: "Host APIs come from the runtime",
            text: "A browser runtime exposes window, document, and localStorage, whereas Node.js exposes filesystem access (fs) and process.env. Calling one host's API inside the other causes runtime errors.",
          },
          {
            title: "Runtime versions matter too",
            text: "Code working on Node 22 locally can still fail on an older server runtime that lacks newer built-in APIs. Always check both the runtime type and its version.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Your code editor is not a runtime—having no red squiggles in the editor does not guarantee the target runtime supports every API you called. Lightweight Edge or Serverless runtimes also run JavaScript, yet often omit full Node.js filesystem APIs.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["javascript", "node-js", "nextjs"],
      },
    ],
  },
  prerequisites: ["javascript", "node-js"],
});
