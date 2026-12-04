import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "style-commerce",
  name: "DTC E-commerce",
  cn: "DTC 品牌电商",
  cat: "设计风格",
  tagline: "DTC 品牌电商是一种由品牌直接面向消费者销售商品的网站类型",
  desc: "页面通常把商品作为视觉中心，同时说明价格、规格、评价、配送和退换信息，并提供稳定的购买路径。生活方式摄影可以建立品牌感受，但不能让网站只像画册而无法完成购买。",
  quote: "品牌自己卖货的网站，要有调性、有故事、能让人下单。",
  references: [
    {
      title: "电商 UX 趋势：用户研究更新",
      title_en: "Ecommerce UX Trends: User Research Update",
      source: "NN/g",
      url: "https://www.nngroup.com/articles/e-commerce-usability/",
    },
  ],
  demo: '<div class="ms-demo ms-commerce"><small style="display:block;padding:6px 10px;color:var(--text-3);font-size:11px">虚构示例 · 商品、价格、评价和经营承诺仅用于展示</small><header><b>LUNE / LAB</b><nav><span>Skin</span><span>Body</span><span>Sets</span><span>Journal</span></nav><div><i class="ti ti-search"></i><i class="ti ti-user"></i><span>Bag · 2</span></div></header><main><section class="commerce-photo"><img src="/assets/style-imagery/editorial-glass-stilllife.webp" alt="Glass skincare bottle in morning light"><span>NEW · BARRIER SERIES</span></section><section class="commerce-copy"><small>DAILY BARRIER CARE</small><h2>Cloud<br>Serum No. 03</h2><p>A cushion of ceramides and oat lipids for skin that wants less noise.</p><div class="commerce-rating"><b>评分示例</b><span>来源、样本量与时间</span></div><div class="commerce-buy"><span><small>30 ML</small><b>示例价格</b></span><button>Add to bag <i class="ti ti-arrow-right"></i></button></div><footer>配送与退换规则需按实际政策填写</footer></section></main><div class="commerce-strip"><span>成分声明需核验</span><span>测试结论需来源</span><span>补充装规则</span><span>产地说明</span></div></div>',
  principles: [
    {
      t: "<b>让商品信息先被看见</b>：摄影、排版和装饰都要帮助用户理解产品与使用感受",
      m: "style-commerce-core",
    },
    {
      t: "<b>购买信息靠近行动</b>：价格、规格、库存、配送和退换不要藏在远处",
      m: "style-commerce-fit",
    },
    {
      t: "<b>品牌故事服务选择</b>：成分、工艺和理念要回答为什么值得买",
      m: "style-commerce-core",
    },
    {
      t: "<b>评价要具体可信</b>：展示数量、来源和真实使用语境，不只放五颗星",
      m: "style-commerce-fit",
    },
  ],
  use: [
    {
      t: "<b>美妆、服饰、食品和生活方式品牌</b>：商品本身有较强视觉与故事",
      m: "style-commerce-core",
    },
    {
      t: "<b>品牌直接面对消费者</b>：官网同时承担表达和销售",
      m: "style-commerce-fit",
    },
    {
      t: "<b>需要解释材质、工艺或使用方法</b>：内容能降低选择成本",
      m: "style-commerce-core",
    },
    {
      t: "<b>复购和组合购买重要</b>：推荐、套装和会员信息能自然融入路径",
      m: "style-commerce-fit",
    },
  ],
  dont: [
    {
      t: "<b>先弹优惠再让人看商品</b>：连续弹窗会打断判断，也削弱品牌感",
      m: "style-commerce-risk",
      bad: true,
    },
    {
      t: "<b>图片突出但缺少关键信息</b>：价格、规格和配送说明不易获取",
      m: "style-commerce-risk",
      bad: true,
    },
    {
      t: "<b>商品只使用泛化促销词</b>：缺少差异信息，难以帮助用户选择",
      m: "style-commerce-risk",
      bad: true,
    },
    {
      t: "<b>移动端购买入口距离决策信息过远</b>：长内容中仍应让关键行动容易返回",
      m: "style-commerce-risk",
      bad: true,
    },
  ],
  scenes: ["护肤品牌商品页", "独立服装品牌首页", "精品食品商店", "家居生活方式商城"],
  sceneUI: [
    '\n  <div class="ms-scene commerce">\n    <header><b>Lune / Lab</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-shopping-bag"></span></button></header>\n    <main>\n      <section><small>BARRIER CARE</small><h3>Cloud Serum No. 03</h3><p>Ceramides and oat lipids for calmer, stronger skin.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>rating source</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '\n  <div class="ms-scene commerce">\n    <header><b>Atelier Nao</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-hanger-2"></span></button></header>\n    <main>\n      <section><small>SUMMER 26</small><h3>Cut for moving days.</h3><p>Quiet tailoring in washed cotton, made in small seasonal runs.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>库存以实际页面为准</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '\n  <div class="ms-scene commerce">\n    <header><b>Common Table</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-bottle"></span></button></header>\n    <main>\n      <section><small>SINGLE ORIGIN</small><h3>Good olive oil, daily.</h3><p>Harvested in November and bottled close to the grove.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>2026 early harvest</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '\n  <div class="ms-scene commerce">\n    <header><b>Morrow Home</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-armchair-2"></span></button></header>\n    <main>\n      <section><small>REST COLLECTION</small><h3>Softer rooms, slower evenings.</h3><p>Natural linen and solid oak objects made to age with the home.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Free material samples</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
  ],
  anatomy: {
    demo: '<div class="ms-anatomy commerce">\n  <span class="ap" data-ap="p1"><i></i>Product</span><span class="ap" data-ap="p2"><i></i>Desire</span><span class="ap" data-ap="p3"><i></i>Facts</span><span class="ap" data-ap="p4"><i></i>Buy</span>\n</div>',
    parts: [
      {
        key: "p1",
        cn: "商品主体",
        en: "Product",
        desc: "清楚展示外观、质地、比例和关键细节",
        desc_en: "Clear views of form, texture, scale, and important details",
      },
      {
        key: "p2",
        cn: "品牌感受",
        en: "Desire",
        desc: "摄影与排版建立使用场景和情绪期待",
        desc_en: "Photography and typography that create a believable use context",
      },
      {
        key: "p3",
        cn: "购买事实",
        en: "Facts",
        desc: "价格、规格、评价、配送和退换信息完整可见",
        desc_en: "Complete price, option, review, delivery, and return information",
      },
      {
        key: "p4",
        cn: "购买行动",
        en: "Buy",
        desc: "选择规格和加入购物袋的路径直接、稳定、可返回",
        desc_en: "A direct, stable path from choosing an option to adding the item",
      },
    ],
  },
  prompt:
    "做一个护肤品牌的商品详情页。先让用户看清产品、适用场景和成分，再把规格、价格、已授权评价、配送说明和加入购物车放在决策位置附近；画面有品牌感，但购买信息不要被装饰淹没。只使用我提供的商品与评价资料，缺少的价格、功效依据、评分或政策先标为“待补充”，不要编造。",
  en: {
    quote:
      "This is a brand's store, so it should have personality, tell a story, and make people want to buy.",
    tagline: "Let product, brand feeling, and buying information work together toward a decision",
    desc: "DTC, or direct-to-consumer, describes a business model rather than a visual style. This example shows a common branded e-commerce pattern: the product leads visually while price, options, reviews, delivery, and the purchase action remain easy to understand. Lifestyle imagery and editorial typography can create desire, but the page cannot behave like a lookbook alone.",
    scenes: [
      "Skincare product page",
      "Independent fashion homepage",
      "Specialty food shop",
      "Home and lifestyle store",
    ],
    prompt:
      "DTC e-commerce product page, high-quality product and lifestyle photography, editorial typography, warm off-white canvas with a restrained brand color, price, options, reviews, delivery and add-to-bag action placed together, balancing brand expression with shopping efficiency",
    demo: '<div class="ms-demo ms-commerce"><small style="display:block;padding:6px 10px;color:var(--text-3);font-size:11px">Fictional example · Product details, pricing, reviews, and policies are placeholders</small><header><b>LUNE / LAB</b><nav><span>Skin</span><span>Body</span><span>Sets</span><span>Journal</span></nav><div><i class="ti ti-search"></i><i class="ti ti-user"></i><span>Bag · 2</span></div></header><main><section class="commerce-photo"><img src="/assets/style-imagery/editorial-glass-stilllife.webp" alt="Glass skincare bottle in morning light"><span>NEW · BARRIER SERIES</span></section><section class="commerce-copy"><small>DAILY BARRIER CARE</small><h2>Cloud<br>Serum No. 03</h2><p>Ceramides and oat lipids for skin that needs a little less fuss.</p><div class="commerce-rating"><b>Example rating</b><span>Source, sample size, and date</span></div><div class="commerce-buy"><span><small>30 ML</small><b>Example price</b></span><button>Add to bag <i class="ti ti-arrow-right"></i></button></div><footer>List delivery and return terms from the current policy.</footer></section></main><div class="commerce-strip"><span>Verify the ingredient list</span><span>Cite evidence for test results</span><span>Refill policy</span><span>Country of origin</span></div></div>',
    sceneUI: [
      '\n  <div class="ms-scene commerce">\n    <header><b>Lune / Lab</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-shopping-bag"></span></button></header>\n    <main>\n      <section><small>BARRIER CARE</small><h3>Cloud Serum No. 03</h3><p>Ceramides and oat lipids for calmer, stronger skin.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>rating source</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
      '<div class="ms-scene commerce">\n    <header><b>Atelier Nao</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-hanger-2"></span></button></header>\n    <main>\n      <section><small>SUMMER 26</small><h3>Cut for moving days.</h3><p>Quiet tailoring in washed cotton, made in small seasonal runs.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>See the live page for current availability</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
      '\n  <div class="ms-scene commerce">\n    <header><b>Common Table</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-bottle"></span></button></header>\n    <main>\n      <section><small>SINGLE ORIGIN</small><h3>Good olive oil, daily.</h3><p>Harvested in November and bottled close to the grove.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>2026 early harvest</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
      '\n  <div class="ms-scene commerce">\n    <header><b>Morrow Home</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-armchair-2"></span></button></header>\n    <main>\n      <section><small>REST COLLECTION</small><h3>Softer rooms, slower evenings.</h3><p>Natural linen and solid oak objects made to age with the home.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Free material samples</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    ],
    principles: [
      {
        t: "<b>Keep the product in the lead</b>: photography, type, and decoration should help people understand the item and experience",
        m: "style-commerce-core",
      },
      {
        t: "<b>Keep buying facts close to the action</b>: price, option, availability, delivery, and returns should not be hidden",
        m: "style-commerce-fit",
      },
      {
        t: "<b>Use the brand story to support choice</b>: material, process, and point of view should explain why the product is worth buying",
        m: "style-commerce-core",
      },
      {
        t: "<b>Make reviews specific and credible</b>: show volume, source, and real use context rather than five stars alone",
        m: "style-commerce-fit",
      },
    ],
    use: [
      {
        t: "<b>Beauty, fashion, food, and lifestyle brands</b> with visually distinctive products and stories",
        m: "style-commerce-core",
      },
      {
        t: "<b>Brands selling directly to customers</b>, where the website must express identity and convert",
        m: "style-commerce-fit",
      },
      {
        t: "<b>Products that benefit from material, process, or usage guidance</b> to reduce uncertainty",
        m: "style-commerce-core",
      },
      {
        t: "<b>Businesses driven by repeat and bundle purchases</b>, where recommendations and sets belong naturally in the journey",
        m: "style-commerce-fit",
      },
    ],
    dont: [
      {
        t: "<b>Interrupt with offers before showing the product</b>; repeated popups damage judgment and brand confidence",
        m: "style-commerce-risk",
        bad: true,
      },
      {
        t: "<b>Use beautiful images without buying facts</b>, leaving price, options, and delivery hard to find",
        m: "style-commerce-risk",
        bad: true,
      },
      {
        t: "<b>Label every item a must-have bestseller</b>; without difference, the language cannot help anyone choose",
        m: "style-commerce-risk",
        bad: true,
      },
      {
        t: "<b>Place the mobile purchase action far away</b>; it should remain easy to reach through longer content",
        m: "style-commerce-risk",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '\n  <div class="ms-scene commerce">\n    <header><b>Lune / Lab</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-shopping-bag"></span></button></header>\n    <main>\n      <section><small>BARRIER CARE</small><h3>Cloud Serum No. 03</h3><p>Ceramides and oat lipids for calmer, stronger skin.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>rating source</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '<div class="ms-scene commerce">\n    <header><b>Atelier Nao</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-hanger-2"></span></button></header>\n    <main>\n      <section><small>SUMMER 26</small><h3>Cut for moving days.</h3><p>Quiet tailoring in washed cotton, made in small seasonal runs.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>See the live page for current availability</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '\n  <div class="ms-scene commerce">\n    <header><b>Common Table</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-bottle"></span></button></header>\n    <main>\n      <section><small>SINGLE ORIGIN</small><h3>Good olive oil, daily.</h3><p>Harvested in November and bottled close to the grove.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>2026 early harvest</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '\n  <div class="ms-scene commerce">\n    <header><b>Morrow Home</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-armchair-2"></span></button></header>\n    <main>\n      <section><small>REST COLLECTION</small><h3>Softer rooms, slower evenings.</h3><p>Natural linen and solid oak objects made to age with the home.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Free material samples</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
  ],
  prompt_en:
    "DTC e-commerce product page, high-quality product and lifestyle photography, editorial typography, warm off-white canvas with a restrained brand color, price, options, reviews, delivery and add-to-bag action placed together, balancing brand expression with shopping efficiency",
});
