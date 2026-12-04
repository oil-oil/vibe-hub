import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "style-playful",
  name: "Playful Illustration",
  cn: "趣味插画",
  cat: "设计风格",
  tagline: "趣味插画是一种用角色、场景和夸张图形建立品牌个性的视觉方向",
  desc: "它常与鲜明配色、圆润形状和轻量动效搭配，适合教育、创作和年轻消费产品。插画负责表达语气，不能遮挡正文、表单和主要操作。",
  quote: "活泼一点，配上有趣的插画和角色，别太严肃。",
  demo: '<div class="ms-demo ms-playful"><small style="display:block;padding:6px 10px;color:var(--text-3);font-size:11px">虚构示例 · 品牌、任务与客户名称仅用于展示</small><span class="play-shape s1">✦</span><span class="play-shape s2"></span><header><b><span>m</span> mochi</b><nav><span>How it works</span><span>Templates</span><span>Stories</span></nav><div><span>Log in</span><button>Make something <i class="ti ti-arrow-up-right"></i></button></div></header><main><section><small>YOUR IDEAS, IN MOTION</small><h2>Plan less.<br><em>Make more.</em></h2><p>A friendly creative board for turning tiny sparks into finished things.</p><div><button>Start a free board</button><a><i class="ti ti-player-play-filled"></i> See it in action</a></div></section><aside class="play-board"><div class="play-note yellow"><small>THIS WEEK</small><b>Launch the tiny zine ✦</b><span>3 of 5 done</span></div><div class="play-note purple"><span class="play-face">◡</span><b>Nice work!</b><small>You kept the streak alive</small></div><div class="play-note white"><small>IDEA PILE</small><p><i></i>Cover sketch</p><p><i></i>Ask Mei for photos</p><p><i></i>Print ten copies</p></div><span class="play-sticker">MAKE<br>IT REAL</span></aside></main><footer><span>客户标识需授权后展示</span></footer></div>',
  principles: [
    {
      t: "<b>先设计一个可识别的角色语气</b>：颜色、字体、插画和文案表达同一种性格",
      m: "style-playful-core",
    },
    {
      t: "<b>把夸张留给重点</b>：大标题、成功反馈或关键插画可以跳出来，其余区域安静配合",
      m: "style-playful-fit",
    },
    {
      t: "<b>圆润不等于含糊</b>：按钮、输入和状态仍要有清楚边界与文字",
      m: "style-playful-fit",
    },
    {
      t: "<b>动效表达因果</b>：完成、拖动和升级可以有弹性，但不能拖慢任务",
      m: "style-playful-core",
    },
  ],
  use: [
    {
      t: "<b>教育、创作者和轻量效率产品</b>：需要降低第一次使用的心理门槛",
      m: "style-playful-core",
    },
    {
      t: "<b>年轻消费和社区品牌</b>：个性与亲近感是重要差异",
      m: "style-playful-fit",
    },
    {
      t: "<b>产品拥有吉祥物或插画体系</b>：角色可以贯穿空状态、反馈和引导",
      m: "style-playful-fit",
    },
    {
      t: "<b>任务容易让人焦虑</b>：温和语言和积极反馈能减轻压力",
      m: "style-playful-core",
    },
  ],
  dont: [
    {
      t: "<b>过多元素同时跳动、旋转或变色</b>：会持续打断注意力，弱化重要内容",
      m: "style-playful-risk",
      bad: true,
    },
    {
      t: "<b>将儿童化等同于友好</b>：面向成年人的产品也应保持内容与语气的尊重",
      m: "style-playful-risk",
      bad: true,
    },
    {
      t: "<b>亮色文字缺少对比</b>：鲜艳背景上仍需要稳定可读的文字层",
      m: "style-playful-risk",
      bad: true,
    },
    {
      t: "<b>严肃结果只用表情回应</b>：支付、权限和错误仍要准确说明",
      m: "style-playful-risk",
      bad: true,
    },
  ],
  scenes: ["创作者协作工具", "在线学习产品", "年轻社区首页", "轻量习惯应用"],
  sceneUI: [
    '\n  <div class="ms-scene playful">\n    <header><b>mochi</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-sparkles"></span></button></header>\n    <main>\n      <section><small>CREATIVE BOARD</small><h3>Make the tiny thing.</h3><p>A friendly place to move ideas into finished work.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>进度信息示例</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '\n  <div class="ms-scene playful">\n    <header><b>pico</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-school"></span></button></header>\n    <main>\n      <section><small>LEARN BY DOING</small><h3>One curious step at a time.</h3><p>Short lessons, useful practice and feedback that feels human.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>学习记录示例</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '\n  <div class="ms-scene playful">\n    <header><b>patch</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-users-group"></span></button></header>\n    <main>\n      <section><small>COMMUNITY</small><h3>Find your kind of people.</h3><p>Small groups built around making, sharing and helping each other.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>社区状态示例</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '\n  <div class="ms-scene playful">\n    <header><b>tiny wins</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-confetti"></span></button></header>\n    <main>\n      <section><small>DAILY HABITS</small><h3>Progress can feel light.</h3><p>Choose one useful habit and celebrate the work, not perfection.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>习惯记录示例</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
  ],
  anatomy: {
    demo: '<div class="ms-anatomy playful">\n  <span class="ap" data-ap="p1"><i></i>Character</span><span class="ap" data-ap="p2"><i></i>Color</span><span class="ap" data-ap="p3"><i></i>Shape</span><span class="ap" data-ap="p4"><i></i>Feedback</span>\n</div>',
    parts: [
      {
        key: "p1",
        cn: "角色语气",
        en: "Character",
        desc: "插画、图标和文案共同塑造可识别的品牌人格",
        desc_en: "Illustration, icon, and copy working together as a recognizable personality",
      },
      {
        key: "p2",
        cn: "鲜明配色",
        en: "Color",
        desc: "少量高饱和颜色各自承担明确角色",
        desc_en: "A few saturated colors with stable, assigned roles",
      },
      {
        key: "p3",
        cn: "圆润形状",
        en: "Shape",
        desc: "友好轮廓与稳定网格配合，避免失去秩序",
        desc_en: "Friendly silhouettes supported by a consistent grid and clear controls",
      },
      {
        key: "p4",
        cn: "积极反馈",
        en: "Feedback",
        desc: "用有分寸的动效和语言回应完成、进步与错误",
        desc_en: "Measured motion and language for completion, progress, and mistakes",
      },
    ],
  },
  prompt:
    "做一个面向成年用户的习惯养成产品首页。用原创插画和轻松的反馈解释每天能完成什么，注册按钮和任务入口要清楚；整体友好有活力，但不要像儿童游戏。",
  en: {
    quote: "Make it more playful with fun illustrations and characters. Don't make it too serious.",
    tagline:
      "Use distinctive character, shape, and feedback to make a product feel friendly and alive",
    desc: "Playful illustration is a visual direction that builds brand character through illustrated people, scenes, and exaggerated forms; it is more specific than using bright color or large rounded corners. It often pairs with expressive but clear typography and light motion, working well for learning, creative, and young consumer products. Illustration cannot excuse weak information or unclear interaction states.",
    scenes: [
      "Creator collaboration tool",
      "Online learning product",
      "Young community homepage",
      "Lightweight habit app",
    ],
    prompt:
      "Playful illustration product website, controlled yellow, violet, and green palette, rounded expressive headline, original geometric characters, scenes, and sticker elements, clear buttons and task cards, elastic but restrained feedback, friendly without becoming childish",
    demo: '<div class="ms-demo ms-playful"><small style="display:block;padding:6px 10px;color:var(--text-3);font-size:11px">Fictional example · Brand, mission and client names are for display only</small><span class="play-shape s1">✦</span><span class="play-shape s2"></span><header><b><span>m</span> mochi</b><nav><span>How it works</span><span>Templates</span><span>Stories</span></nav><div><span>Log in</span><button>Make something <i class="ti ti-arrow-up-right"></i></button></div></header><main><section><small>YOUR IDEAS, IN MOTION</small><h2>Plan less.<br><em>Make more.</em></h2><p>A friendly creative board for turning tiny sparks into finished things.</p><div><button>Start a free board</button><a><i class="ti ti-player-play-filled"></i> See it in action</a></div></section><aside class="play-board"><div class="play-note yellow"><small>THIS WEEK</small><b>Launch the tiny zine ✦</b><span>3 of 5 done</span></div><div class="play-note purple"><span class="play-face">◡</span><b>Nice work!</b><small>You kept the streak alive</small></div><div class="play-note white"><small>IDEA PILE</small><p><i></i>Cover sketch</p><p><i></i>Ask Mei for photos</p><p><i></i>Print ten copies</p></div><span class="play-sticker">MAKE<br>IT REAL</span></aside></main><footer><span>Customer logo needs to be displayed after authorization</span></footer></div>',
    sceneUI: [
      '<div class="ms-scene playful">\n    <header><b>mochi</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-sparkles"></span></button></header>\n    <main>\n      <section><small>CREATIVE BOARD</small><h3>Make the tiny thing.</h3><p>A friendly place to move ideas into finished work.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Example of progress information</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
      '<div class="ms-scene playful">\n    <header><b>pico</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-school"></span></button></header>\n    <main>\n      <section><small>LEARN BY DOING</small><h3>One curious step at a time.</h3><p>Short lessons, useful practice and feedback that feels human.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Learning record example</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
      '<div class="ms-scene playful">\n    <header><b>patch</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-users-group"></span></button></header>\n    <main>\n      <section><small>COMMUNITY</small><h3>Find your kind of people.</h3><p>Small groups built around making, sharing and helping each other.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Community Status Example</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
      '<div class="ms-scene playful">\n    <header><b>tiny wins</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-confetti"></span></button></header>\n    <main>\n      <section><small>DAILY HABITS</small><h3>Progress can feel light.</h3><p>Choose one useful habit and celebrate the work, not perfection.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Habit record example</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    ],
    principles: [
      {
        t: "<b>Design one recognizable character voice</b>: color, type, illustration, and copy should express the same personality",
        m: "style-playful-core",
      },
      {
        t: "<b>Reserve exaggeration for emphasis</b>: a headline, success response, or hero illustration can lead while other areas stay calm",
        m: "style-playful-fit",
      },
      {
        t: "<b>Rounded does not mean vague</b>: buttons, inputs, and states still need clear boundaries and labels",
        m: "style-playful-fit",
      },
      {
        t: "<b>Let motion explain cause and effect</b>: completion, dragging, and progress can feel elastic without slowing the task",
        m: "style-playful-core",
      },
    ],
    use: [
      {
        t: "<b>Learning, creator, and lightweight productivity products</b> that want a welcoming first experience",
        m: "style-playful-core",
      },
      {
        t: "<b>Younger consumer and community brands</b> where personality and warmth are meaningful differences",
        m: "style-playful-fit",
      },
      {
        t: "<b>Products with a mascot or illustration system</b> that can support onboarding, empty states, and feedback",
        m: "style-playful-fit",
      },
      {
        t: "<b>Tasks that commonly create anxiety</b>, where gentle language and positive response can reduce pressure",
        m: "style-playful-core",
      },
    ],
    dont: [
      {
        t: "<b>Make every element bounce, rotate, and change color</b>; constant interruption erases priority",
        m: "style-playful-risk",
        bad: true,
      },
      {
        t: "<b>Confuse childish treatment with friendliness</b>; adults enjoy lightness without being spoken down to",
        m: "style-playful-risk",
        bad: true,
      },
      {
        t: "<b>Use bright text with weak contrast</b>; vivid surfaces still need a stable reading layer",
        m: "style-playful-risk",
        bad: true,
      },
      {
        t: "<b>Answer serious outcomes only with emoji</b>; payment, access, and errors still require precise explanation",
        m: "style-playful-risk",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div class="ms-scene playful">\n    <header><b>mochi</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-sparkles"></span></button></header>\n    <main>\n      <section><small>CREATIVE BOARD</small><h3>Make the tiny thing.</h3><p>A friendly place to move ideas into finished work.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Example of progress information</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '<div class="ms-scene playful">\n    <header><b>pico</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-school"></span></button></header>\n    <main>\n      <section><small>LEARN BY DOING</small><h3>One curious step at a time.</h3><p>Short lessons, useful practice and feedback that feels human.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Learning record example</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '<div class="ms-scene playful">\n    <header><b>patch</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-users-group"></span></button></header>\n    <main>\n      <section><small>COMMUNITY</small><h3>Find your kind of people.</h3><p>Small groups built around making, sharing and helping each other.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Community Status Example</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '<div class="ms-scene playful">\n    <header><b>tiny wins</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-confetti"></span></button></header>\n    <main>\n      <section><small>DAILY HABITS</small><h3>Progress can feel light.</h3><p>Choose one useful habit and celebrate the work, not perfection.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Habit record example</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
  ],
  prompt_en:
    "Playful illustration product website, controlled yellow, violet, and green palette, rounded expressive headline, original geometric characters, scenes, and sticker elements, clear buttons and task cards, elastic but restrained feedback, friendly without becoming childish",
});
