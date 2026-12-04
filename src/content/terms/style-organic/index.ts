import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "style-organic",
  name: "Organic Design",
  cn: "有机设计",
  cat: "设计风格",
  tagline: "有机设计是一种借用自然形状、材料纹理和大地色的视觉风格",
  desc: "它常见于食品、健康、家居和可持续品牌，并用流动曲线与不规则轮廓弱化机械感。“有机”只描述形式语言，不自动代表环保，产品来源和服务承诺仍要具体说明。",
  quote: "自然一点的感觉：大地色、圆润的形状、像手作的。",
  demo: '<div class="ms-demo ms-organic"><small style="display:block;padding:6px 10px;color:var(--text-3);font-size:11px">虚构示例 · 品牌、产地、商品和成分承诺仅用于展示</small><header><b>MORROW</b><nav><span>Shop</span><span>Our farm</span><span>Field notes</span><span>Stockists</span></nav><div><i class="ti ti-search"></i><span>Bag (1)</span></div></header><main><section class="organic-copy"><small>BOTANICAL DAILY CARE · 04</small><h2>Small rituals,<br><em>better days.</em></h2><p>Plant oils and mineral-rich clays, blended slowly in the hills outside Dali.</p><div><button>Meet the collection</button><a>How we make it <i class="ti ti-arrow-right"></i></a></div><footer><span><i class="ti ti-leaf"></i> Traceable plants</span><span><i class="ti ti-recycle"></i> Refill ready</span></footer></section><aside class="organic-photo"><img src="/assets/style-imagery/editorial-travel-forest.webp" alt="Quiet forest in soft daylight"><div><small>FIELD BLEND · NO. 04</small><b>Forest Body Oil</b><span>Camellia · Pine · Oat</span><em>示例价格</em></div><i>示例<br><small>产量</small></i></aside></main><div class="organic-note"><span>来源、产地和成分按实际信息填写</span><b>— 内容说明</b></div></div>',
  principles: [
    {
      t: "<b>从真实材料和场景取色</b>：颜色应与产品、土地、空间或人物建立关系",
      m: "style-organic-core",
    },
    {
      t: "<b>摄影比纹理更重要</b>：真实过程、手和环境能建立可感知的温度",
      m: "style-organic-fit",
    },
    {
      t: "<b>柔和节奏仍要有层级</b>：衬线标题、正文和行动不能一起变得轻飘",
      m: "style-organic-core",
    },
    {
      t: "<b>来源与承诺写具体</b>：产地、材料、数量和做法比“天然”两个字更可信",
      m: "style-organic-fit",
    },
  ],
  use: [
    {
      t: "<b>食品、健康、香氛和家居品牌</b>：材料与生活场景是价值的一部分",
      m: "style-organic-core",
    },
    {
      t: "<b>小批量手作与可持续产品</b>：来源和过程可以成为内容主线",
      m: "style-organic-fit",
    },
    {
      t: "<b>民宿、餐厅和慢旅行</b>：真实空间与人物能自然建立期待",
      m: "style-organic-fit",
    },
    {
      t: "<b>个人服务和工作室</b>：需要表达专业之外的亲近与照顾",
      m: "style-organic-core",
    },
  ],
  dont: [
    {
      t: "<b>只使用米色而缺少材料与内容关系</b>：难以形成清楚的品牌表达",
      m: "style-organic-risk",
      bad: true,
    },
    {
      t: "<b>用“天然、纯净”代替事实</b>：应写清材料、来源和实际做法",
      m: "style-organic-risk",
      bad: true,
    },
    {
      t: "<b>纹理覆盖正文</b>：纸张和颗粒感应待在阅读层后面",
      m: "style-organic-risk",
      bad: true,
    },
    {
      t: "<b>视觉过于安静而弱化行动</b>：购买、预约和联系入口仍需清楚可见",
      m: "style-organic-risk",
      bad: true,
    },
  ],
  scenes: ["植物护肤品牌", "可持续食品官网", "自然民宿预订页", "手作家居工作室"],
  sceneUI: [
    '\n  <div class="ms-scene organic">\n    <header><b>Morrow</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-leaf"></span></button></header>\n    <main>\n      <section><small>BOTANICAL CARE</small><h3>Small rituals, better days.</h3><p>Source information should be stated with supporting details.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>批次信息示例</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '\n  <div class="ms-scene organic">\n    <header><b>Common Ground</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-carrot"></span></button></header>\n    <main>\n      <section><small>GROWER TO TABLE</small><h3>Food with a known address.</h3><p>Seasonal staples can show growers and sourcing information.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>来源信息示例</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '\n  <div class="ms-scene organic">\n    <header><b>Stone & Pine</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-building-cottage"></span></button></header>\n    <main>\n      <section><small>MOUNTAIN STAY</small><h3>Room for quieter mornings.</h3><p>Present rooms, facilities and nearby activities with accurate details.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>房态以实际页面为准</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '\n  <div class="ms-scene organic">\n    <header><b>Field Objects</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-vase"></span></button></header>\n    <main>\n      <section><small>SMALL-BATCH HOME</small><h3>Made to gather a life.</h3><p>Hand-thrown clay and local wood designed to age honestly.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>批次信息示例</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
  ],
  anatomy: {
    demo: '<div class="ms-anatomy organic">\n  <span class="ap" data-ap="p1"><i></i>Material</span><span class="ap" data-ap="p2"><i></i>People</span><span class="ap" data-ap="p3"><i></i>Rhythm</span><span class="ap" data-ap="p4"><i></i>Origin</span>\n</div>',
    parts: [
      {
        key: "p1",
        cn: "自然材料",
        en: "Material",
        desc: "颜色、质地和形状来自真实产品与环境",
        desc_en: "Color, texture, and shape drawn from the real product and environment",
      },
      {
        key: "p2",
        cn: "真实人物",
        en: "People",
        desc: "手、过程和使用场景比抽象环保符号更有说服力",
        desc_en: "Hands, process, and use context instead of generic sustainability symbols",
      },
      {
        key: "p3",
        cn: "柔和节奏",
        en: "Rhythm",
        desc: "留白与排版放慢阅读，同时保持清楚的行动路径",
        desc_en: "Whitespace and typography that slow reading without hiding the next step",
      },
      {
        key: "p4",
        cn: "具体来源",
        en: "Origin",
        desc: "用产地、材料和做法说明价值来自哪里",
        desc_en: "Place, material, and method translated into concrete value",
      },
    ],
  },
  prompt:
    "为小批量香氛品牌做官网。用可核验的原料、产地和制作过程讲清产品来源，搭配自然但不过度装饰的画面；购买或预约入口要明显，文字始终易读。只使用我提供的资料，缺少的产地、材料或工艺信息先标为“待补充”，并列出需要确认的内容，不要自行补造。",
  en: {
    quote: "Give it a more natural feel with earth tones, rounded shapes, and a handmade touch.",
    tagline: "Create warmth through natural material, real people, and a gentler pace",
    desc: "Organic design uses flowing curves, irregular shapes, material texture, and earth colors drawn from nature, contrasting with strictly geometric form. It often appears in food, wellness, home, and sustainability-oriented brands, but organic describes a formal visual language and does not automatically mean environmentally responsible. Product origin, service promises, and the next action still need specific expression.",
    scenes: [
      "Botanical skincare brand",
      "Sustainable food website",
      "Nature lodging booking",
      "Craft home studio",
    ],
    prompt:
      "Organic design brand website, earth tones and forest green, flowing natural curves and irregular shapes, authentic nature and craft-process photography, serif display type with readable sans-serif body, subtle paper grain, specific origin and material information, clear purchase or booking action",
    demo: '<div class="ms-demo ms-organic"><small style="display:block;padding:6px 10px;color:var(--text-3);font-size:11px">Fictional example · Brand, origin, product and ingredient promises are for display only</small><header><b>MORROW</b><nav><span>Shop</span><span>Our farm</span><span>Field notes</span><span>Stockists</span></nav><div><i class="ti ti-search"></i><span>Bag (1)</span></div></header><main><section class="organic-copy"><small>BOTANICAL DAILY CARE · 04</small><h2>Small rituals,<br><em>better days.</em></h2><p>Plant oils and mineral-rich clays, blended slowly in the hills outside Dali.</p><div><button>Meet the collection</button><a>How we make it <i class="ti ti-arrow-right"></i></a></div><footer><span><i class="ti ti-leaf"></i> Traceable plants</span><span><i class="ti ti-recycle"></i> Refill ready</span></footer></section><aside class="organic-photo"><img src="/assets/style-imagery/editorial-travel-forest.webp" alt="Quiet forest in soft daylight"><div><small>FIELD BLEND · NO. 04</small><b>Forest Body Oil</b><span>Camellia · Pine · Oat</span><em>Example price</em></div><i>Example<br><small>Yield</small></i></aside></main><div class="organic-note"><span>Use verified source, origin, and ingredient details</span><b>— Content description</b></div></div>',
    sceneUI: [
      '<div class="ms-scene organic">\n    <header><b>Morrow</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-leaf"></span></button></header>\n    <main>\n      <section><small>BOTANICAL CARE</small><h3>Small rituals, better days.</h3><p>Source information should be stated with supporting details.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Batch information example</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
      '<div class="ms-scene organic">\n    <header><b>Common Ground</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-carrot"></span></button></header>\n    <main>\n      <section><small>GROWER TO TABLE</small><h3>Food with a known address.</h3><p>Seasonal staples can show growers and sourcing information.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Source information example</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
      '<div class="ms-scene organic">\n    <header><b>Stone & Pine</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-building-cottage"></span></button></header>\n    <main>\n      <section><small>MOUNTAIN STAY</small><h3>Room for quieter mornings.</h3><p>Present rooms, facilities and nearby activities with accurate details.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Check the live page for current room availability</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
      '<div class="ms-scene organic">\n    <header><b>Field Objects</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-vase"></span></button></header>\n    <main>\n      <section><small>SMALL-BATCH HOME</small><h3>Made to gather a life.</h3><p>Hand-thrown clay and local wood designed to age honestly.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Batch information example</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    ],
    principles: [
      {
        t: "<b>Take color from real material and place</b>: connect the palette to the product, land, room, or people",
        m: "style-organic-core",
      },
      {
        t: "<b>Prioritize photography over texture</b>: real processes, hands, and environments create believable warmth",
        m: "style-organic-fit",
      },
      {
        t: "<b>Keep hierarchy inside the gentle pace</b>: serif headlines, body text, and actions cannot all fade into softness",
        m: "style-organic-core",
      },
      {
        t: "<b>Make origin and promises specific</b>: place, material, quantity, and method are more credible than natural alone",
        m: "style-organic-fit",
      },
    ],
    use: [
      {
        t: "<b>Food, wellness, fragrance, and home brands</b> where material and use context are part of the value",
        m: "style-organic-core",
      },
      {
        t: "<b>Small-batch craft and sustainable products</b> whose origin and process can lead the story",
        m: "style-organic-fit",
      },
      {
        t: "<b>Hospitality, restaurants, and slow travel</b> where real space and people create expectation",
        m: "style-organic-fit",
      },
      {
        t: "<b>Personal services and studios</b> that need warmth and care alongside expertise",
        m: "style-organic-core",
      },
    ],
    dont: [
      {
        t: "<b>Turn every surface beige</b>; without material, content, and typographic relationships, the result is only flat",
        m: "style-organic-risk",
        bad: true,
      },
      {
        t: "<b>Use natural and pure instead of facts</b>; explain material, source, and actual practice",
        m: "style-organic-risk",
        bad: true,
      },
      {
        t: "<b>Place texture over body text</b>; paper and grain belong behind the reading layer",
        m: "style-organic-risk",
        bad: true,
      },
      {
        t: "<b>Make the action disappear in the quiet mood</b>; purchase, booking, and contact still need clear affordance",
        m: "style-organic-risk",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div class="ms-scene organic">\n    <header><b>Morrow</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-leaf"></span></button></header>\n    <main>\n      <section><small>BOTANICAL CARE</small><h3>Small rituals, better days.</h3><p>Source information should be stated with supporting details.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Batch information example</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '<div class="ms-scene organic">\n    <header><b>Common Ground</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-carrot"></span></button></header>\n    <main>\n      <section><small>GROWER TO TABLE</small><h3>Food with a known address.</h3><p>Seasonal staples can show growers and sourcing information.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Source information example</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '<div class="ms-scene organic">\n    <header><b>Stone & Pine</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-building-cottage"></span></button></header>\n    <main>\n      <section><small>MOUNTAIN STAY</small><h3>Room for quieter mornings.</h3><p>Present rooms, facilities and nearby activities with accurate details.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Check the live page for current room availability</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '<div class="ms-scene organic">\n    <header><b>Field Objects</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-vase"></span></button></header>\n    <main>\n      <section><small>SMALL-BATCH HOME</small><h3>Made to gather a life.</h3><p>Hand-thrown clay and local wood designed to age honestly.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Batch information example</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
  ],
  prompt_en:
    "Organic design brand website, earth tones and forest green, flowing natural curves and irregular shapes, authentic nature and craft-process photography, serif display type with readable sans-serif body, subtle paper grain, specific origin and material information, clear purchase or booking action",
});
