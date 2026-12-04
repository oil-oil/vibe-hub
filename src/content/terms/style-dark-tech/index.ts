import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "style-dark-tech",
  name: "Dark UI",
  cn: "深色界面",
  cat: "设计风格",
  tagline: "深色界面是一种以深色背景和浅色前景为主的界面配色方案",
  desc: "它常见于影音、创作工具和开发者产品，但不等于科技风或赛博朋克。设计时要用分层灰度区分表面，保证文字对比度，并把高亮色留给真正重要的状态和操作。",
  quote: "黑色背景那种科技感，像代码编辑器那样。",
  references: [
    {
      title: "prefers-color-scheme：深色模式完全指南",
      title_en: "prefers-color-scheme: Hello darkness, my old friend",
      source: "web.dev",
      url: "https://web.dev/articles/prefers-color-scheme",
    },
  ],
  demo: '<div class="ms-demo ms-dark-tech"><small style="display:block;padding:6px 10px;color:var(--text-3);font-size:11px">虚构示例 · 品牌、状态与合规信息仅用于展示</small><span class="tech-glow a"></span><span class="tech-glow b"></span><header><b><i class="ti ti-sparkles"></i> NOVA</b><nav><span>Agents</span><span>Models</span><span>Enterprise</span><span>Docs</span></nav><div><span>Status <i></i></span><button>Open console</button></div></header><main><section><small>RELIABLE AI OPERATIONS</small><h2>Intelligence,<br><em>operationalized.</em></h2><p>Deploy agents with visible reasoning, human approval and production-grade observability.</p><div><button>Build your first agent <i class="ti ti-arrow-right"></i></button><a>Read the docs</a></div></section><aside class="tech-console"><header><span><i></i><i></i><i></i></span><b>customer-risk-agent</b><em>production</em></header><div class="tech-code"><small>RUN / sample</small><p><span>01</span>Collect account signals <b>done</b></p><p><span>02</span>Evaluate renewal risk <b>done</b></p><p><span>03</span>Draft intervention plan <b class="running">running</b></p><div class="tech-output"><small>CONFIDENCE</small><strong>示例值</strong><i><em></em></i><span>Human approval required</span></div></div></aside></main><footer><span><i></i> All systems operational</span><span>状态来源</span><span>服务范围</span><span>合规证明</span></footer></div>',
  principles: [
    {
      t: "<b>先保证深色环境中的可读性</b>：正文、边界和状态需要保持可区分的对比层级",
      m: "style-dark-tech-core",
    },
    {
      t: "<b>高亮色承担明确职责</b>：运行、成功、风险和主要行动各自稳定",
      m: "style-dark-tech-fit",
    },
    {
      t: "<b>展示真实内容或产品状态</b>：影像、画布、步骤、日志和结果都比无意义装饰更可信",
      m: "style-dark-tech-fit",
    },
    {
      t: "<b>光效只负责聚焦</b>：局部渐变和发光强调关键区域，不覆盖所有边界",
      m: "style-dark-tech-core",
    },
  ],
  use: [
    {
      t: "<b>影音、音乐和创作工具</b>：深色环境能让内容本身成为视觉焦点",
      m: "style-dark-tech-core",
    },
    {
      t: "<b>开发者工具、AI 和数据产品</b>：代码、状态与控制台能自然进入页面",
      m: "style-dark-tech-fit",
    },
    {
      t: "<b>需要长时间聚焦的界面</b>：通过分层灰度减少无关视觉刺激",
      m: "style-dark-tech-fit",
    },
    {
      t: "<b>品牌强调精确和沉浸感</b>：深色基底能让少量颜色与内容更有力量",
      m: "style-dark-tech-core",
    },
  ],
  dont: [
    {
      t: "<b>高亮效果覆盖大部分内容</b>：会弱化层级，并增加长时间阅读负担",
      m: "style-dark-tech-risk",
      bad: true,
    },
    {
      t: "<b>用无关代码充当产品展示</b>：无法说明产品的真实能力、状态或工作流",
      m: "style-dark-tech-risk",
      bad: true,
    },
    {
      t: "<b>正文使用过细低对比灰</b>：深色并不意味着可以牺牲可读性",
      m: "style-dark-tech-risk",
      bad: true,
    },
    {
      t: "<b>为严肃工具加入过多赛博元素</b>：噪声和故障效果可能削弱可靠感",
      m: "style-dark-tech-risk",
      bad: true,
    },
  ],
  scenes: ["AI 智能体平台", "影音内容平台", "创作工具官网", "开发者 API 服务"],
  sceneUI: [
    '\n  <div class="ms-scene dark-tech">\n    <header><b>NOVA</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-sparkles"></span></button></header>\n    <main>\n      <section><small>AI OPERATIONS</small><h3>Agents you can trust.</h3><p>Visible steps, human approval and observable operations.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>置信度需注明口径</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '\n  <div class="ms-scene dark-tech">\n    <header><b>Nocturne</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-player-play-filled"></span></button></header>\n    <main>\n      <section><small>CURATED CINEMA</small><h3>Stories stay in focus.</h3><p>A quiet home for independent films and thoughtful collections.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>更新信息以实际页面为准</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '\n  <div class="ms-scene dark-tech">\n    <header><b>Canvas</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-palette"></span></button></header>\n    <main>\n      <section><small>CREATIVE WORKSPACE</small><h3>Keep every idea in focus.</h3><p>Edit, compare and publish without letting the interface compete with the work.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>图层状态示例</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '\n  <div class="ms-scene dark-tech">\n    <header><b>Vector API</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-api"></span></button></header>\n    <main>\n      <section><small>DEVELOPER FIRST</small><h3>One endpoint. Clear behavior.</h3><p>Typed responses, observable limits and examples that actually run.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>status source</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
  ],
  anatomy: {
    demo: '<div class="ms-anatomy dark-tech">\n  <span class="ap" data-ap="p1"><i></i>Dark base</span><span class="ap" data-ap="p2"><i></i>Signal</span><span class="ap" data-ap="p3"><i></i>Content</span><span class="ap" data-ap="p4"><i></i>Control</span>\n</div>',
    parts: [
      {
        key: "p1",
        cn: "深色基底",
        en: "Dark base",
        desc: "用分层灰度而不是纯黑支撑长时间阅读",
        desc_en: "Layered grays rather than pure black for sustained reading",
      },
      {
        key: "p2",
        cn: "有限信号色",
        en: "Signal",
        desc: "少量高亮色用于状态、行动和真正重要的数据",
        desc_en: "A small number of bright colors reserved for status, action, and critical data",
      },
      {
        key: "p3",
        cn: "内容与状态",
        en: "Content & State",
        desc: "真实内容、步骤、日志、指标或结果构成视觉主体",
        desc_en: "Real content, steps, logs, metrics, or outcomes as the visual subject",
      },
      {
        key: "p4",
        cn: "可控行动",
        en: "Control",
        desc: "关键控制保持清楚，技术氛围不能盖过操作",
        desc_en: "Clear controls that remain usable beneath the technical atmosphere",
      },
    ],
  },
  prompt:
    "为云端自动化工具做深色官网。用现有的真实运行步骤、服务状态和结果数据解释产品，正文和主要操作必须清楚可读；可以用少量高亮和光效区分状态，但不应让装饰取代任务信息。状态与数据只采用可核验来源，资料不足时先标为“待补充”并说明需要什么，不要虚构运行结果。",
  en: {
    quote: "Give it a high-tech look with a black background, like a code editor.",
    tagline:
      "Build clear hierarchy with a dark color scheme instead of simply turning the page black",
    desc: "Dark UI is an interface color scheme built primarily from dark backgrounds and light foregrounds; it is not synonymous with technology design or cyberpunk. It is common in media, creative tools, developer products, and interfaces that support sustained focus. Layered grays, sufficient text contrast, and limited signal colors matter most, while content, status, and controls remain the visual subject.",
    scenes: [
      "AI agent platform",
      "Film and media platform",
      "Creative tool website",
      "Developer API service",
    ],
    prompt:
      "Dark UI product website, layered charcoal background, precise hairline borders, limited cyan-green and violet signals, real product steps, runtime status and data metrics, local soft glow, high-contrast body text, professional and reliable rather than cyberpunk",
    demo: '<div class="ms-demo ms-dark-tech"><small style="display:block;padding:6px 10px;color:var(--text-3);font-size:11px">Fictional example · Brand, status and compliance information are for display only</small><span class="tech-glow a"></span><span class="tech-glow b"></span><header><b><i class="ti ti-sparkles"></i> NOVA</b><nav><span>Agents</span><span>Models</span><span>Enterprise</span><span>Docs</span></nav><div><span>Status <i></i></span><button>Open console</button></div></header><main><section><small>RELIABLE AI OPERATIONS</small><h2>Intelligence,<br><em>operationalized.</em></h2><p>Deploy agents with visible reasoning, human approval and production-grade observability.</p><div><button>Build your first agent <i class="ti ti-arrow-right"></i></button><a>Read the docs</a></div></section><aside class="tech-console"><header><span><i></i><i></i><i></i></span><b>customer-risk-agent</b><em>production</em></header><div class="tech-code"><small>RUN / sample</small><p><span>01</span>Collect account signals <b>done</b></p><p><span>02</span>Evaluate renewal risk <b>done</b></p><p><span>03</span>Draft intervention plan <b class="running">running</b></p><div class="tech-output"><small>CONFIDENCE</small><strong>Example value</strong><i><em></em></i><span>Human approval required</span></div></div></aside></main><footer><span><i></i> All systems operational</span><span>Status source</span><span>Service scope</span><span>Compliance certificate</span></footer></div>',
    sceneUI: [
      '<div class="ms-scene dark-tech">\n    <header><b>NOVA</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-sparkles"></span></button></header>\n    <main>\n      <section><small>AI OPERATIONS</small><h3>Agents you can trust.</h3><p>Visible steps, human approval and observable operations.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Define what the confidence score means.</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
      '<div class="ms-scene dark-tech">\n    <header><b>Nocturne</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-player-play-filled"></span></button></header>\n    <main>\n      <section><small>CURATED CINEMA</small><h3>Stories stay in focus.</h3><p>A quiet home for independent films and thoughtful collections.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Check the live page for the latest information</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
      '<div class="ms-scene dark-tech">\n    <header><b>Canvas</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-palette"></span></button></header>\n    <main>\n      <section><small>CREATIVE WORKSPACE</small><h3>Keep every idea in focus.</h3><p>Edit, compare and publish without letting the interface compete with the work.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Layer status example</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
      '\n  <div class="ms-scene dark-tech">\n    <header><b>Vector API</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-api"></span></button></header>\n    <main>\n      <section><small>DEVELOPER FIRST</small><h3>One endpoint. Clear behavior.</h3><p>Typed responses, observable limits and examples that actually run.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>status source</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    ],
    principles: [
      {
        t: "<b>Protect readability in the dark environment</b>: body text, boundaries, and status cannot collapse into one gray layer",
        m: "style-dark-tech-core",
      },
      {
        t: "<b>Give each signal color a job</b>: running, success, risk, and the primary action should remain consistent",
        m: "style-dark-tech-fit",
      },
      {
        t: "<b>Show real content or product state</b>: media, canvases, steps, logs, and results feel more credible than meaningless decoration",
        m: "style-dark-tech-fit",
      },
      {
        t: "<b>Use light effects to focus</b>: local glow can emphasize a key area without covering every boundary",
        m: "style-dark-tech-core",
      },
    ],
    use: [
      {
        t: "<b>Media, music, and creative tools</b> where a dark environment lets the work itself remain central",
        m: "style-dark-tech-core",
      },
      {
        t: "<b>Developer tools, AI, and data products</b> that can naturally show code, status, and console states",
        m: "style-dark-tech-fit",
      },
      {
        t: "<b>Interfaces that support sustained focus</b>, using layered grays to reduce irrelevant visual stimulation",
        m: "style-dark-tech-fit",
      },
      {
        t: "<b>Brands expressing precision or immersion</b>, where a dark base gives limited color and content more force",
        m: "style-dark-tech-core",
      },
    ],
    dont: [
      {
        t: "<b>Turn every element into neon</b>; hierarchy disappears and sustained reading becomes tiring",
        m: "style-dark-tech-risk",
        bad: true,
      },
      {
        t: "<b>Use random code as product proof</b>; technical visitors will recognize the emptiness quickly",
        m: "style-dark-tech-risk",
        bad: true,
      },
      {
        t: "<b>Set body text in thin, low-contrast gray</b>; dark design still needs comfortable reading",
        m: "style-dark-tech-risk",
        bad: true,
      },
      {
        t: "<b>Apply cyberpunk noise to a serious tool</b>; glitch and clutter can undermine reliability",
        m: "style-dark-tech-risk",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div class="ms-scene dark-tech">\n    <header><b>NOVA</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-sparkles"></span></button></header>\n    <main>\n      <section><small>AI OPERATIONS</small><h3>Agents you can trust.</h3><p>Visible steps, human approval and observable operations.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Define what the confidence score means.</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '<div class="ms-scene dark-tech">\n    <header><b>Nocturne</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-player-play-filled"></span></button></header>\n    <main>\n      <section><small>CURATED CINEMA</small><h3>Stories stay in focus.</h3><p>A quiet home for independent films and thoughtful collections.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Check the live page for the latest information</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '<div class="ms-scene dark-tech">\n    <header><b>Canvas</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-palette"></span></button></header>\n    <main>\n      <section><small>CREATIVE WORKSPACE</small><h3>Keep every idea in focus.</h3><p>Edit, compare and publish without letting the interface compete with the work.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Layer status example</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '\n  <div class="ms-scene dark-tech">\n    <header><b>Vector API</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-api"></span></button></header>\n    <main>\n      <section><small>DEVELOPER FIRST</small><h3>One endpoint. Clear behavior.</h3><p>Typed responses, observable limits and examples that actually run.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>status source</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
  ],
  prompt_en:
    "Dark UI product website, layered charcoal background, precise hairline borders, limited cyan-green and violet signals, real product steps, runtime status and data metrics, local soft glow, high-contrast body text, professional and reliable rather than cyberpunk",
});
