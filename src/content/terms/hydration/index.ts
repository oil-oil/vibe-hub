import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "hydration",
  name: "Hydration",
  cn: "水合",
  cat: "前端框架",
  detailKind: "technology",
  aliases: ["注水", "React Hydration", "Hydration Mismatch", "水合不一致"],
  quote: "页面上的文字和按钮都已经出来了，为什么点半天没反应，控制台还报 Hydration failed？",
  tagline: "浏览器显示服务器发来的初始 HTML 后，由前端框架接管这些元素并绑定点击事件与状态的过程。",
  desc: "用 Next.js 等框架打开页面时，服务器先送来一份可直接阅读的静态 HTML，浏览器加载脚本后通过水合把按钮点击和状态挂上去。如果首次渲染直接写入当前时间、随机数或浏览器本地存储，服务端与浏览器画出的初始内容对不上，就会触发 Hydration mismatch 报错。",
  learning: {
    assumes: "知道 Next.js 等框架可以先在服务端生成页面 HTML，再交给浏览器显示。",
    outcome:
      "能解释为什么页面刚显示时按钮可能短暂点不动，并在看到 Hydration mismatch 报错时定位到服务端与浏览器首次渲染不一致的代码。",
  },
  distinctions: [
    {
      targetId: "nextjs",
      label: "Next.js 服务端渲染",
      text: "{c:nextjs}可以在服务端先生成首屏 HTML 发给浏览器；{c:hydration}是浏览器收到这份 HTML 后，由前端脚本接管页面并让交互生效的那一步。",
    },
    {
      targetId: "dom",
      label: "DOM",
      text: "{c:dom}是浏览器根据 HTML 建好的页面元素树；{c:hydration}复用这棵已经画好的元素树并挂上事件监听和状态，而不是把整页删掉重新生成。",
    },
  ],
  references: [
    {
      title: "hydrateRoot 参考文档",
      title_en: "hydrateRoot",
      source: "React",
      url: "https://react.dev/reference/react-dom/client/hydrateRoot",
    },
    {
      title: "React 水合错误排查指南",
      title_en: "Text content does not match server-rendered HTML",
      source: "Next.js",
      url: "https://nextjs.org/docs/messages/react-hydration-error",
    },
  ],
  lessonPractice: {
    title:
      "页面顶部直接显示 new Date().toLocaleTimeString()，在 Next.js 里刷新后控制台报 Hydration mismatch，指出服务端和浏览器文本不一致。哪种改法能从根源解决？",
    options: [
      {
        id: "move-to-effect",
        label: "首屏先显示固定占位或服务端传入的时间，再在浏览器挂载后的 effect 里更新时间",
        correct: true,
        feedback:
          "对。保证服务端和浏览器首次渲染输出完全一致，水合就能顺利对齐；动态实时时间在挂载后再更新，不会触发水合冲突。",
      },
      {
        id: "suppress-everywhere",
        label: "给整棵页面根节点直接加上忽略水合警告的属性，并把控制台报错折叠隐藏起来",
        correct: false,
        feedback:
          "盲目屏蔽警告只会掩盖树结构不匹配，复杂节点失配时仍可能导致按钮事件绑错位或状态异常。",
      },
      {
        id: "reload-page-loop",
        label: "检测到时间不同时让脚本自动刷新一次整个页面，直到两次时间刚好落在同一秒",
        correct: false,
        feedback:
          "服务端生成和浏览器执行天然存在时间差，自动刷新不仅无法稳定消除差异，还会造成页面反复闪烁。",
      },
    ],
    en: {
      title:
        "A Next.js header renders new Date().toLocaleTimeString() directly and logs a Hydration mismatch saying server and client text differ. Which fix addresses the root cause?",
      options: [
        {
          id: "move-to-effect",
          label:
            "Render a consistent placeholder or server-passed timestamp first, then update the clock in a client effect after mount",
          correct: true,
          feedback:
            "Correct. Keeping initial server and client output identical lets hydration attach cleanly, while live ticking begins safely after mount.",
        },
        {
          id: "suppress-everywhere",
          label:
            "Silence hydration warnings on the root layout container and hide all mismatch logs in the browser console",
          correct: false,
          feedback:
            "Suppressing warnings globally hides structural mismatches and can still leave event handlers attached to the wrong elements.",
        },
        {
          id: "reload-page-loop",
          label:
            "Trigger an automatic full-page reload whenever the timestamps differ until both sides land on the same second",
          correct: false,
          feedback:
            "Network and parsing latency always separate server and client execution, so reloading creates flicker instead of fixing the mismatch.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "这个页面刷新时出现了 Hydration mismatch 报错。请帮我找出服务端和浏览器首次渲染不一致的地方（例如当前时间、随机数、浏览器窗口尺寸或 localStorage 读取），让首次渲染结果保持一致，把依赖浏览器的值放到组件挂载后再更新。改完后刷新页面确认控制台不再出现水合报错，且交互正常。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Refreshing this page triggers a Hydration mismatch error. Find what differs between the initial server render and the first browser render (such as current time, random values, viewport size, or localStorage reads), make the initial render deterministic, and move browser-only reads to run after mount. Reload afterward to verify zero hydration warnings and working interactions.",
    },
  },
  demo: '<div class="tech-card-visual tc-hydration"><div class="tc-hyd-flow"><section class="tc-hyd-html"><small>1. 服务端 HTML</small><span>按钮已显示</span><em>暂不可点</em></section><i>+ JS →</i><section class="tc-hyd-live"><small>2. 水合完成</small><span>接管事件与状态</span><em>点击生效 ✓</em></section></div><div class="tc-foot">复用已有 HTML · 两端初始画面必须一致</div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "从服务端 HTML 到水合生效：点按钮体验三个阶段",
      visualKind: "hydration",
    },
    {
      type: "plain-explanation",
      title: "水合在页面打开过程中做了什么",
      items: [
        {
          title: "先让用户看到内容，再补上交互",
          text: "服务器先把带文字和结构的 HTML 发到浏览器，用户不用等大块脚本跑完就能先读页面；脚本就绪后再对这批元素执行水合，把 onClick 和状态接上去。",
        },
        {
          title: "为什么会报 Hydration mismatch",
          text: "水合的前提是浏览器首次算出的界面和服务端发来的 HTML 一致。如果在渲染时直接调用当前时间、Math.random()、浏览器宽度或 localStorage，两边结果就会错位并报错。",
        },
        {
          title: "常见修法：首次渲染保持一致",
          text: "让服务端和浏览器首次渲染输出相同的初始画面，把只在浏览器里才知道的值放到组件挂载之后（例如 useEffect）再读取和更新。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "水合不是“把整页删掉重新画一遍”，也不是“接口数据全部加载完成”。即使水合报错被浏览器强行兜底恢复，也可能带来页面闪烁、状态丢失或按钮绑错对象，看到 Hydration failed 应尽快定位不一致来源。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["react", "nextjs", "dom"],
    },
  ],
  en: {
    quote:
      "The text and buttons are already on screen—why do clicks do nothing at first, and why does the console say Hydration failed?",
    tagline:
      "The step where a frontend framework attaches event listeners and state to server-rendered HTML already displayed in the browser.",
    desc: "In frameworks such as Next.js, the server sends readable HTML first and the browser hydrates it once JavaScript loads so clicks and state work. If initial rendering reads live clocks, random values, or browser storage, the server HTML and client output diverge and raise a Hydration mismatch error.",
    demo: '<div class="tech-card-visual tc-hydration"><div class="tc-hyd-flow"><section class="tc-hyd-html"><small>1. Server HTML</small><span>Button visible</span><em>Not interactive yet</em></section><i>+ JS →</i><section class="tc-hyd-live"><small>2. Hydrated</small><span>Events &amp; state bound</span><em>Clicks work ✓</em></section></div><div class="tc-foot">Reuses server HTML · initial trees must match</div></div>',
    learning: {
      assumes:
        "You know frameworks like Next.js can generate initial HTML on the server before the browser displays it.",
      outcome:
        "You can explain why visible buttons may briefly ignore clicks before hydration finishes and trace Hydration mismatch errors to server-vs-client initial render differences.",
    },
    distinctions: [
      {
        targetId: "nextjs",
        label: "Next.js server rendering",
        text: "{c:nextjs} can generate initial HTML on the server and stream it to the browser; {c:hydration} is the browser-side step that attaches interactivity to that HTML.",
      },
      {
        targetId: "dom",
        label: "DOM",
        text: "The {c:dom} is the browser's tree of page elements built from HTML; {c:hydration} reuses that existing tree and binds listeners and state instead of recreating the page from scratch.",
      },
    ],
    modules: [
      {
        type: "concept-visual",
        title: "From server HTML to live clicks: test all three hydration stages",
        visualKind: "hydration",
      },
      {
        type: "plain-explanation",
        title: "What hydration does when a page loads",
        items: [
          {
            title: "Show readable HTML first, attach interactivity next",
            text: "The server delivers ready-to-read HTML immediately so visitors do not stare at a blank screen; once scripts load, hydration wires up onClick handlers and state.",
          },
          {
            title: "Why Hydration mismatch happens",
            text: "Hydration expects the client's first render to match the server's HTML. Reading the current clock, Math.random(), viewport width, or localStorage during render makes the two outputs disagree.",
          },
          {
            title: "How to fix it cleanly",
            text: "Keep the initial render deterministic on both server and client, then read browser-only values after mount (such as inside useEffect) to update the view.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Hydration does not mean wiping and redrawing the entire page, nor does it mean all async API data has finished loading. Even when a framework recovers from a hydration mismatch, users can still see flicker or broken state, so fix mismatches rather than ignoring them.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["react", "nextjs", "dom"],
      },
    ],
  },
  prerequisites: ["html", "dom", "react", "nextjs"],
});
