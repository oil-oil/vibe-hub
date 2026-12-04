import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "style-enterprise",
  name: "B2B Corporate Site",
  cn: "B2B 企业官网",
  cat: "设计风格",
  tagline: "B2B 企业官网是一种面向组织采购决策的网站类型",
  desc: "企业客户往往需要多人评估产品、合规、实施和服务，因此页面要提供清楚导航、行业场景、客户案例与信任信息。视觉表达可以有力量，但每项主张都要有数据、案例或产品能力支撑。",
  quote: "给公司客户看的网站，要专业、稳重、值得信任。",
  demo: '<div class="ms-demo ms-enterprise"><small style="display:block;padding:6px 10px;color:var(--text-3);font-size:11px">虚构示例 · 经营数字、认证和客户信息均不可直接使用</small><header><b><i class="ti ti-hexagon-letter-n"></i> NORTHLINE</b><nav><span>Solutions</span><span>Industries</span><span>Resources</span><span>Company</span></nav><div><i class="ti ti-world"></i><span>EN</span><button>Talk to an expert</button></div></header><main><section><small>CRITICAL OPERATIONS · SIMPLIFIED</small><h2>Run every site<br>with confidence.</h2><p>One secure operations layer for distributed teams, assets and the decisions that cannot wait.</p><div><button>Explore the platform</button><a>Read customer stories <i class="ti ti-arrow-right"></i></a></div></section><aside><img src="/assets/style-imagery/editorial-architecture.webp" alt="Modern public architecture"><div><small>运营范围</small><b>可核验业务信息</b><span><i></i> 链接到状态来源</span></div></aside></main><footer><div><b>可用性</b><span>说明统计口径</span></div><div><b>服务范围</b><span>说明时间与地域</span></div><div><b>支持方式</b><span>说明响应规则</span></div><div><b>认证</b><span>仅展示已获认证及编号</span></div></footer></div>',
  principles: [
    {
      t: "<b>先建立信息架构，再做视觉</b>：产品、行业、资源和公司信息必须容易找到",
      m: "style-enterprise-core",
    },
    {
      t: "<b>关键主张配证据</b>：数字、认证、客户案例和服务范围要具体可核验",
      m: "style-enterprise-fit",
    },
    {
      t: "<b>用真实业务场景替代通用素材</b>：让访客看见自己的行业和工作环境",
      m: "style-enterprise-core",
    },
    {
      t: "<b>专业不等于僵硬</b>：排版、摄影和动效仍可表达品牌，只是不能妨碍理解",
      m: "style-enterprise-fit",
    },
  ],
  use: [
    {
      t: "<b>B2B 软件、工业、金融和专业服务</b>：信任成本高于冲动转化",
      m: "style-enterprise-core",
    },
    {
      t: "<b>产品涉及多个行业或角色</b>：需要用稳定导航组织复杂内容",
      m: "style-enterprise-fit",
    },
    {
      t: "<b>采购由多人共同决定</b>：案例、安全和服务信息需要同时到位",
      m: "style-enterprise-fit",
    },
    {
      t: "<b>品牌需要跨地区长期使用</b>：系统化布局更容易扩展语言和业务线",
      m: "style-enterprise-core",
    },
  ],
  dont: [
    {
      t: "<b>只写宏大口号</b>：领先、协同、重塑未来如果没有证据，几乎没有信息量",
      m: "style-enterprise-risk",
      bad: true,
    },
    {
      t: "<b>把首页做成组织架构图</b>：部门视角不等于客户解决问题的路径",
      m: "style-enterprise-risk",
      bad: true,
    },
    {
      t: "<b>所有内容都用深蓝方块</b>：专业感来自秩序，不来自一种颜色铺满页面",
      m: "style-enterprise-risk",
      bad: true,
    },
    {
      t: "<b>案例只有客户 Logo</b>：需要补充问题、过程和可理解的结果",
      m: "style-enterprise-risk",
      bad: true,
    },
  ],
  scenes: ["企业软件集团官网", "工业数字化解决方案", "金融科技服务页", "专业咨询公司官网"],
  sceneUI: [
    '\n  <div class="ms-scene enterprise">\n    <header><b>Northline</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-building"></span></button></header>\n    <main>\n      <section><small>GLOBAL OPERATIONS</small><h3>Complex work, clearly managed.</h3><p>One dependable layer for distributed teams and critical decisions.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>服务范围说明</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '\n  <div class="ms-scene enterprise">\n    <header><b>Altura</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-building-factory-2"></span></button></header>\n    <main>\n      <section><small>INDUSTRIAL INTELLIGENCE</small><h3>See the whole operation.</h3><p>Connect assets, maintenance and field teams without replacing proven systems.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>结果需注明口径</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '\n  <div class="ms-scene enterprise">\n    <header><b>Meridian</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-shield-check"></span></button></header>\n    <main>\n      <section><small>REGULATED FINANCE</small><h3>Move fast. Stay accountable.</h3><p>Transparent controls, complete audit trails and expert implementation support.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>certification evidence</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '\n  <div class="ms-scene enterprise">\n    <header><b>Civic & Co.</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-briefcase-2"></span></button></header>\n    <main>\n      <section><small>ADVISORY</small><h3>Strategy that reaches the floor.</h3><p>Evidence-led transformation for teams responsible for real-world outcomes.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>案例信息说明</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
  ],
  anatomy: {
    demo: '<div class="ms-anatomy enterprise">\n  <span class="ap" data-ap="p1"><i></i>Structure</span><span class="ap" data-ap="p2"><i></i>Context</span><span class="ap" data-ap="p3"><i></i>Evidence</span><span class="ap" data-ap="p4"><i></i>Trust</span>\n</div>',
    parts: [
      {
        key: "p1",
        cn: "稳定结构",
        en: "Structure",
        desc: "通过清楚导航和栏目分层组织复杂业务内容",
        desc_en: "Clear navigation and content levels for a complex offer",
      },
      {
        key: "p2",
        cn: "行业语境",
        en: "Context",
        desc: "用真实角色、场地和任务说明产品在哪里产生价值",
        desc_en: "Real roles, environments, and tasks that show where the product creates value",
      },
      {
        key: "p3",
        cn: "具体证据",
        en: "Evidence",
        desc: "数据、案例和能力描述共同支撑主张",
        desc_en: "Data, cases, and capability descriptions that make each claim credible",
      },
      {
        key: "p4",
        cn: "信任信息",
        en: "Trust",
        desc: "安全、合规、支持和实施方式降低采购风险",
        desc_en: "Security, compliance, support, and implementation details that lower buying risk",
      },
    ],
  },
  prompt:
    "为一家工业数据服务商做企业官网。让采购、行业方案和安全能力都容易找到，用已授权客户案例、服务范围和可核验信息建立信任；使用真实工作场景，不要用空泛的商务口号。只采用我现有的资料，缺少的案例、认证或数字先标为“待补充”，并列出需要我提供的材料，不要自行补造。",
  en: {
    quote:
      "This site is for business customers, so it needs to feel professional, steady, and trustworthy.",
    tagline:
      "Build confidence through stable structure, concrete evidence, and real business context",
    desc: "A B2B corporate site is a website type for organizational buying, not a fixed visual style. It often supports a longer decision involving several people, so clear navigation, industry context, customer stories, compliance, and service information must work together to establish trust. The visual language can feel powerful, but every ambitious claim needs evidence from data, a case, or a real product capability.",
    scenes: [
      "Enterprise software group",
      "Industrial digital operations",
      "Financial technology service",
      "Professional consultancy",
    ],
    prompt:
      "B2B corporate website, stable grid and clear multi-level navigation, deep navy and warm white palette, authentic industry photography, specific metrics, customer stories, security certification and service capability, restrained and premium without generic corporate stock imagery",
    demo: '<div class="ms-demo ms-enterprise"><small style="display:block;padding:6px 10px;color:var(--text-3);font-size:11px">Fictional example · Business numbers, certification and customer information are not directly usable</small><header><b><i class="ti ti-hexagon-letter-n"></i> NORTHLINE</b><nav><span>Solutions</span><span>Industries</span><span>Resources</span><span>Company</span></nav><div><i class="ti ti-world"></i><span>EN</span><button>Talk to an expert</button></div></header><main><section><small>CRITICAL OPERATIONS · SIMPLIFIED</small><h2>Run every site<br>with confidence.</h2><p>One secure operations layer for distributed teams, assets and the decisions that cannot wait.</p><div><button>Explore the platform</button><a>Read customer stories <i class="ti ti-arrow-right"></i></a></div></section><aside><img src="/assets/style-imagery/editorial-architecture.webp" alt="Modern public architecture"><div><small>Operating scope</small><b>Verifiable business information</b><span><i></i> Link to status source</span></div></aside></main><footer><div><b>Availability</b><span>Describe calculation method</span></div><div><b>Service scope</b><span>Describe time and region </span></div><div><b>Support methods</b><span>Explain response rules</span></div><div><b>Certification</b><span>Only display the certification and number</span></div></footer></div>',
    sceneUI: [
      '<div class="ms-scene enterprise">\n    <header><b>Northline</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-building"></span></button></header>\n    <main>\n      <section><small>GLOBAL OPERATIONS</small><h3>Complex work, clearly managed.</h3><p>One dependable layer for distributed teams and critical decisions.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Service coverage</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
      '<div class="ms-scene enterprise">\n    <header><b>Altura</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-building-factory-2"></span></button></header>\n    <main>\n      <section><small>INDUSTRIAL INTELLIGENCE</small><h3>See the whole operation.</h3><p>Connect assets, maintenance and field teams without replacing proven systems.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>State how the results were measured.</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
      '\n  <div class="ms-scene enterprise">\n    <header><b>Meridian</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-shield-check"></span></button></header>\n    <main>\n      <section><small>REGULATED FINANCE</small><h3>Move fast. Stay accountable.</h3><p>Transparent controls, complete audit trails and expert implementation support.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>certification evidence</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
      '<div class="ms-scene enterprise">\n    <header><b>Civic & Co.</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-briefcase-2"></span></button></header>\n    <main>\n      <section><small>ADVISORY</small><h3>Strategy that reaches the floor.</h3><p>Evidence-led transformation for teams responsible for real-world outcomes.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Case study details</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    ],
    principles: [
      {
        t: "<b>Design the information architecture first</b>: products, industries, resources, and company information must be easy to find",
        m: "style-enterprise-core",
      },
      {
        t: "<b>Support every claim with evidence</b>: use verifiable numbers, certifications, customer outcomes, and service scope",
        m: "style-enterprise-fit",
      },
      {
        t: "<b>Use real operating context</b> instead of generic business imagery so visitors can recognize their work",
        m: "style-enterprise-core",
      },
      {
        t: "<b>Professional does not mean rigid</b>: type, photography, and motion can express a brand without slowing understanding",
        m: "style-enterprise-fit",
      },
    ],
    use: [
      {
        t: "<b>B2B software, industry, finance, and professional services</b> where trust matters more than impulse",
        m: "style-enterprise-core",
      },
      {
        t: "<b>Products serving several industries or roles</b> that require durable navigation for complex content",
        m: "style-enterprise-fit",
      },
      {
        t: "<b>Purchases involving several stakeholders</b>, where cases, security, and support need equal visibility",
        m: "style-enterprise-fit",
      },
      {
        t: "<b>Brands operating across markets</b> that need a layout system able to scale across languages and business lines",
        m: "style-enterprise-core",
      },
    ],
    dont: [
      {
        t: "<b>Rely on grand claims</b>: leading, empowering, and transforming say little without evidence",
        m: "style-enterprise-risk",
        bad: true,
      },
      {
        t: "<b>Turn the homepage into an org chart</b>; internal departments are not the customer's problem-solving path",
        m: "style-enterprise-risk",
        bad: true,
      },
      {
        t: "<b>Put every section in a dark blue box</b>; order creates professionalism, not one color alone",
        m: "style-enterprise-risk",
        bad: true,
      },
      {
        t: "<b>Treat a logo wall as a complete case study</b>; explain the problem, work, and understandable outcome",
        m: "style-enterprise-risk",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div class="ms-scene enterprise">\n    <header><b>Northline</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-building"></span></button></header>\n    <main>\n      <section><small>GLOBAL OPERATIONS</small><h3>Complex work, clearly managed.</h3><p>One dependable layer for distributed teams and critical decisions.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Service coverage</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '<div class="ms-scene enterprise">\n    <header><b>Altura</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-building-factory-2"></span></button></header>\n    <main>\n      <section><small>INDUSTRIAL INTELLIGENCE</small><h3>See the whole operation.</h3><p>Connect assets, maintenance and field teams without replacing proven systems.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>State how the results were measured.</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '\n  <div class="ms-scene enterprise">\n    <header><b>Meridian</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-shield-check"></span></button></header>\n    <main>\n      <section><small>REGULATED FINANCE</small><h3>Move fast. Stay accountable.</h3><p>Transparent controls, complete audit trails and expert implementation support.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>certification evidence</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
    '<div class="ms-scene enterprise">\n    <header><b>Civic & Co.</b><span>Product</span><span>Stories</span><i></i><button>Explore <span class="ti ti-briefcase-2"></span></button></header>\n    <main>\n      <section><small>ADVISORY</small><h3>Strategy that reaches the floor.</h3><p>Evidence-led transformation for teams responsible for real-world outcomes.</p><a>Discover more <span class="ti ti-arrow-right"></span></a></section>\n      <aside><span class="ms-scene-orb"></span><div><small>LIVE SIGNAL</small><b>Case study details</b><em>Updated now</em></div></aside>\n    </main>\n  </div>',
  ],
  prompt_en:
    "B2B corporate website, stable grid and clear multi-level navigation, deep navy and warm white palette, authentic industry photography, specific metrics, customer stories, security certification and service capability, restrained and premium without generic corporate stock imagery",
});
