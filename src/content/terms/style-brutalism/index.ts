import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "style-brutalism",
  name: "Neo-Brutalism",
  cn: "新粗野",
  cat: "设计风格",
  tagline: "新粗野是一种用粗描边、硬阴影和高对比色建立强烈识别的视觉风格",
  desc: "它常见于活动页、数字商品和独立产品，也会配合大号粗体与按压位移。视觉冲击不能盖过核心任务，描边、阴影和字重也要随组件尺寸调整。",
  quote: "粗黑边框、大色块、硬阴影，特别张扬有个性的那种。",
  references: [
    {
      title: "粗野主义与反设计",
      title_en: "Brutalism and Antidesign",
      source: "NN/g",
      url: "https://www.nngroup.com/articles/brutalism-antidesign/",
    },
  ],
  demo: '<div id="brutalism-dashboard-demo" class="style-brutalism-demo" role="img" aria-label="新粗野风格的创作者经营工作台，展示收入、订单、转化率和本周销冠">\n    <div class="style-brutalism-app">\n      <div class="style-brutalism-topbar">\n        <div class="style-brutalism-brand"><span>MO</span><b>MAKER OFFICE</b><i>CREATOR OS</i></div>\n        <div class="style-brutalism-live"><i></i>商店营业中</div>\n        <div class="style-brutalism-profile"><span>AH</span><b>阿禾</b><i>↘</i></div>\n      </div>\n      <div class="style-brutalism-shell">\n        <aside class="style-brutalism-sidebar">\n          <nav>\n            <span class="on"><i>01</i>经营概览</span>\n            <span><i>02</i>我的商品</span>\n            <span><i>03</i>订单管理</span>\n            <span><i>04</i>顾客名单</span>\n          </nav>\n          <div class="style-brutalism-side-goal">\n            <small>JULY GOAL</small>\n            <b>离目标还差<br>¥ 3,820</b>\n            <span><i style="width:68%"></i></span>\n            <em>68%</em>\n          </div>\n        </aside>\n        <div class="style-brutalism-main">\n          <div class="style-brutalism-hero">\n            <div><small>WED. 22 JULY</small><h2>今天，把作品<br><mark>卖出去。</mark></h2></div>\n            <span class="style-brutalism-publish">＋ 发布新商品 <b>↗</b></span>\n          </div>\n          <div class="style-brutalism-kpis">\n            <article class="income"><span>本月收入 <i>+18.6%</i></span><b>¥ 16,180</b><small>目标 ¥20,000</small></article>\n            <article><span>今日订单 <i>LIVE</i></span><b>38</b><small>7 笔待交付</small></article>\n            <article><span>商品转化率 <i>↗ 2.4%</i></span><b>8.7%</b><small>访客 1,284</small></article>\n          </div>\n          <div class="style-brutalism-lower">\n            <section class="style-brutalism-orders">\n              <header><div><small>RECENT ORDERS</small><b>刚刚卖出的作品</b></div><span>查看全部 →</span></header>\n              <div class="style-brutalism-order-head"><span>商品</span><span>顾客</span><span>金额</span><span>状态</span></div>\n              <div class="style-brutalism-order-row"><b><i class="pink">NS</i>Notion 创作系统</b><span>@lulu</span><strong>¥129</strong><em>已交付</em></div>\n              <div class="style-brutalism-order-row"><b><i class="blue">FG</i>Figma 组件模板</b><span>@mango</span><strong>¥69</strong><em>已交付</em></div>\n              <div class="style-brutalism-order-row"><b><i class="yellow">WB</i>独立开发手册</b><span>@zoe</span><strong>¥49</strong><em class="wait">待交付</em></div>\n            </section>\n            <section class="style-brutalism-product">\n              <div class="style-brutalism-product-cover"><span>TOP 01</span><i></i><b>NOTION<br>创作系统</b></div>\n              <div class="style-brutalism-product-meta"><small>本周销冠</small><b>已售 128 份</b><span>¥129 / 份</span></div>\n              <div class="style-brutalism-spark"><i style="height:32%"></i><i style="height:48%"></i><i style="height:41%"></i><i style="height:70%"></i><i style="height:58%"></i><i style="height:86%"></i><i style="height:100%"></i></div>\n            </section>\n          </div>\n        </div>\n      </div>\n    </div>\n  </div>',
  principles: [
    {
      t: "<b>粗描边建立直接轮廓</b>：按钮、卡片和输入框可以共用同一尺度，粗细按尺寸与主题调整",
      m: "style-brutalism-border",
    },
    {
      t: "<b>无模糊硬阴影</b>：用纯色位移制造拼贴感，偏移量不应盖住相邻内容",
      m: "style-brutalism-shadow",
    },
    {
      t: "<b>高对比配色有主次</b>：荧光色是常见示例，也可以用低饱和色；文字对比和状态含义仍要清楚",
      m: "style-brutalism-color",
    },
    {
      t: "<b>大号粗体承担海报感</b>：字重和紧排需要根据字体能力、中英文和换行测试",
      m: "style-brutalism-type",
    },
    {
      t: "<b>交互状态覆盖鼠标、键盘和触屏</b>：悬停可移动阴影，按下与焦点也要有明确反馈",
      m: "style-brutalism-press",
    },
  ],
  use: [
    {
      t: "独立产品官网，需要鲜明而直接的品牌态度",
      m: "style-brutalism-use-indie",
    },
    {
      t: "数字商品页面，用高对比突出内容和价格",
      m: "style-brutalism-use-gumroad",
    },
    {
      t: "活动和黑客松页面，需要较强参与感",
      m: "style-brutalism-use-event",
    },
    {
      t: "局部表达反精致方向，建立视觉辨识度",
      m: "style-brutalism-use-attitude",
    },
  ],
  dont: [
    {
      t: "金融和医疗核心流程只追求视觉冲击",
      m: "style-brutalism-dont-finance",
      bad: true,
    },
    {
      t: "企业工具把每个区域都做成高强度海报",
      m: "style-brutalism-dont-saas",
      bad: true,
    },
    {
      t: "正式办事页面让装饰压过信息和操作",
      m: "style-brutalism-dont-gov",
      bad: true,
    },
    {
      t: "全站持续使用撞色，造成长期视觉疲劳",
      m: "style-brutalism-dont-tire",
      bad: true,
    },
  ],
  scenes: ["创作者经营工作台", "独立产品发布工具", "黑客松活动管理", "创作者个人商店"],
  sceneUI: [
    '<div style="max-width:620px;margin:0 auto;padding:12px;background-color:#ffc62d;background-image:radial-gradient(#5f521d 1px,transparent 1.2px);background-size:14px 14px;color:#050505;font-family:ui-monospace,Menlo,monospace">\n      <div style="background:#fff8ee;border:3px solid #050505;box-shadow:6px 6px 0 #050505">\n        <div style="height:38px;display:flex;align-items:center;gap:8px;padding:0 11px;border-bottom:3px solid #050505">\n          <span style="width:23px;height:23px;display:grid;place-items:center;background:#050505;color:#ffc62d;font-size:11px;font-weight:900">MO</span>\n          <b style="font-size:12px">MAKER OFFICE</b><span style="padding:2px 6px;border:2px solid #050505;background:#ff8ed8;font-size:11px;font-weight:900">CREATOR OS</span>\n          <span style="margin-left:auto;font-size:11px;font-weight:800">■ 商店营业中</span>\n        </div>\n        <div style="display:grid;grid-template-columns:120px 1fr;min-height:250px">\n          <div style="display:flex;flex-direction:column;padding:11px 9px;background:#eaff74;border-right:3px solid #050505;font-size:11px;font-weight:800">\n            <span style="padding:7px;border:2px solid #050505;background:#fff8ee;box-shadow:3px 3px 0 #050505">01　经营概览</span>\n            <span style="padding:8px">02　我的商品</span><span style="padding:8px">03　订单管理</span><span style="padding:8px">04　顾客名单</span>\n            <span style="margin-top:auto;padding:8px;border:2px solid #050505;background:#ff8ed8;font-size:11px">JULY GOAL　68%<b style="display:block;margin-top:4px;font-size:13px">还差 ¥3,820</b></span>\n          </div>\n          <div style="padding:12px">\n            <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:12px">\n              <b style="font-size:24px;line-height:1">今天，把作品<br><mark style="padding:0 4px;background:#87dcf2;color:#050505">卖出去。</mark></b>\n              <span style="padding:8px 10px;border:2px solid #050505;background:#ff8ed8;box-shadow:4px 4px 0 #050505;font-size:11px;font-weight:900">＋ 发布新商品 ↗</span>\n            </div>\n            <div style="display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:8px;margin-top:12px">\n              <span style="padding:9px;border:2px solid #050505;background:#ffc62d;box-shadow:3px 3px 0 #050505;font-size:11px">本月收入<b style="display:block;font-size:20px">¥16,180</b></span>\n              <span style="padding:9px;border:2px solid #050505;background:#fff;font-size:11px">今日订单<b style="display:block;font-size:20px">38</b></span>\n              <span style="padding:9px;border:2px solid #050505;background:#fff;font-size:11px">转化率<b style="display:block;font-size:20px">8.7%</b></span>\n            </div>\n            <div style="margin-top:9px;border:2px solid #050505;background:#fff">\n              <div style="display:flex;justify-content:space-between;padding:7px 9px;border-bottom:2px solid #050505"><b style="font-size:11px">刚刚卖出的作品</b><span style="font-size:11px;font-weight:800">查看全部 →</span></div>\n              <div style="display:grid;grid-template-columns:1fr 70px 52px;gap:8px;padding:7px 9px;border-bottom:1px solid #aaa;font-size:11px"><b>Notion 创作系统</b><span>@lulu</span><strong>¥129</strong></div>\n              <div style="display:grid;grid-template-columns:1fr 70px 52px;gap:8px;padding:7px 9px;font-size:11px"><b>Figma 组件模板</b><span>@mango</span><strong>¥69</strong></div>\n            </div>\n          </div>\n        </div>\n      </div>\n    </div>',
    '<div style="max-width:620px;margin:0 auto;background:#f5f0e6;border:3px solid #000;border-radius:8px;overflow:hidden">\n      <div class="style-brutalism-sc-marquee">🚀 新上线 🚀 新上线 🚀 新上线 🚀 新上线 🚀 新上线 🚀 新上线</div>\n      <div style="padding:26px 22px;text-align:center">\n        <div style="font-size:34px;font-weight:900;line-height:1.02;letter-spacing:-1px;color:#000">别想了，<br><span style="background:#90e8ff;padding:0 8px;border:2.5px solid #000">先上线。</span></div>\n        <div style="font-size:13px;font-weight:600;color:#000;margin-top:10px">一个帮你 7 天发布 MVP 的 checklist 工具。</div>\n        <div style="display:flex;justify-content:center;gap:0;margin-top:16px">\n          <span style="background:#fff;border:3px solid #000;border-right:none;border-radius:6px 0 0 6px;padding:9px 14px;font-size:13px;color:#999;width:220px;text-align:left">你的邮箱</span>\n          <span style="background:#ff90e8;border:3px solid #000;border-radius:0 6px 6px 0;box-shadow:4px 4px 0 #000;padding:9px 16px;font-size:13px;font-weight:900;color:#000">订阅 →</span>\n        </div>\n        <div style="font-size:12px;font-weight:700;color:#000;margin-top:14px">已加入 3,402 位 maker　·　<b style="background:#ffdd00;border:2px solid #000;padding:1px 7px">每周一封</b></div>\n      </div>\n    </div>',
    '<div style="max-width:620px;margin:0 auto;background:#90e8ff;border:3px solid #000;border-radius:8px;overflow:hidden">\n      <div style="display:flex;align-items:center;gap:10px;padding:10px 16px;border-bottom:3px solid #000;background:#ffdd00">\n        <b style="font-size:15px;font-weight:900;color:#000">HACKATHON_2026</b>\n        <span style="margin-left:auto;background:#000;color:#ffdd00;font-size:12px;font-weight:800;padding:3px 10px">4.18 - 4.20</span>\n      </div>\n      <div style="padding:20px">\n        <div style="font-size:28px;font-weight:900;letter-spacing:-.5px;color:#000;line-height:1.05">48 小时，<br>把点子变成产品。</div>\n        <div style="display:flex;gap:10px;margin-top:14px;font-size:12px;font-weight:800">\n          <span style="background:#fff;border:2.5px solid #000;padding:4px 10px;color:#000">📍 深圳湾</span>\n          <span style="background:#fff;border:2.5px solid #000;padding:4px 10px;color:#000">🏆 ¥100,000 奖池</span>\n          <span style="background:#fff;border:2.5px solid #000;padding:4px 10px;color:#000">👥 限 200 人</span>\n        </div>\n        <div style="border:3px solid #000;background:#fff;margin-top:16px">\n          <div style="display:flex;border-bottom:2.5px solid #000"><span style="width:88px;flex:none;padding:7px 10px;border-right:2.5px solid #000;font-size:12px;font-weight:800;background:#ff90e8;color:#000">DAY 1</span><span style="padding:7px 10px;font-size:12px;color:#000">组队 + 开题，凌晨撸串</span></div>\n          <div style="display:flex;border-bottom:2.5px solid #000"><span style="width:88px;flex:none;padding:7px 10px;border-right:2.5px solid #000;font-size:12px;font-weight:800;background:#ff90e8;color:#000">DAY 2</span><span style="padding:7px 10px;font-size:12px;color:#000">开发冲刺，导师巡场</span></div>\n          <div style="display:flex"><span style="width:88px;flex:none;padding:7px 10px;border-right:2.5px solid #000;font-size:12px;font-weight:800;background:#ff90e8;color:#000">DAY 3</span><span style="padding:7px 10px;font-size:12px;color:#000">Demo Day + 颁奖</span></div>\n        </div>\n        <div style="margin-top:16px;text-align:center"><span style="background:#000;color:#90e8ff;border:3px solid #000;box-shadow:5px 5px 0 rgba(0,0,0,.3);font-size:14px;font-weight:900;padding:10px 26px;display:inline-block">立即报名 →</span></div>\n      </div>\n    </div>',
    '<div style="max-width:620px;margin:0 auto;background:#ff90e8;border:3px solid #000;border-radius:8px;overflow:hidden">\n      <div style="display:flex;align-items:center;gap:10px;padding:10px 16px;border-bottom:3px solid #000;background:#fff">\n        <span style="width:26px;height:26px;border:2.5px solid #000;border-radius:50%;background:#ffdd00;display:inline-flex;align-items:center;justify-content:center;font-size:13px">🦊</span>\n        <b style="font-size:14px;font-weight:900;color:#000">小狸的店</b>\n        <span style="margin-left:auto;font-size:12px;font-weight:700;color:#000">♥ 关注 1.2k</span>\n      </div>\n      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;padding:16px">\n        <div style="background:#fff;border:3px solid #000;border-radius:6px;box-shadow:4px 4px 0 #000;padding:12px"><div style="font-size:20px">📓</div><b style="display:block;font-size:12px;font-weight:900;color:#000;margin-top:4px">Notion 模板包</b><span style="display:inline-block;margin-top:6px;background:#000;color:#ffdd00;font-size:12px;font-weight:800;padding:1px 7px">¥19</span></div>\n        <div style="background:#fff;border:3px solid #000;border-radius:6px;box-shadow:4px 4px 0 #000;padding:12px"><div style="font-size:20px">🎨</div><b style="display:block;font-size:12px;font-weight:900;color:#000;margin-top:4px">Figma 组件库</b><span style="display:inline-block;margin-top:6px;background:#000;color:#ffdd00;font-size:12px;font-weight:800;padding:1px 7px">¥49</span></div>\n        <div style="background:#fff;border:3px solid #000;border-radius:6px;box-shadow:4px 4px 0 #000;padding:12px"><div style="font-size:20px">📹</div><b style="display:block;font-size:12px;font-weight:900;color:#000;margin-top:4px">剪辑预设 30 款</b><span style="display:inline-block;margin-top:6px;background:#000;color:#ffdd00;font-size:12px;font-weight:800;padding:1px 7px">¥29</span></div>\n      </div>\n      <div style="text-align:center;padding:0 16px 16px"><span style="background:#ffdd00;border:3px solid #000;box-shadow:4px 4px 0 #000;font-size:13px;font-weight:900;color:#000;padding:7px 18px;display:inline-block">进店逛逛（24 件商品）→</span></div>\n    </div>',
  ],
  anatomy: {
    demo: '<span style="display:inline-flex;gap:8px;flex-wrap:wrap">\n      <span class="ap" data-ap="border"><span class="style-brutalism-chip"><i style="background:#fff;border:3px solid #000;border-radius:3px"></i>纯黑描边 2-3px</span></span>\n      <span class="ap" data-ap="shadow"><span class="style-brutalism-chip"><i style="background:#fff;border:2.5px solid #000;box-shadow:4px 4px 0 #000"></i>硬阴影</span></span>\n      <span class="ap" data-ap="color"><span class="style-brutalism-chip"><i style="background:linear-gradient(90deg,#ff90e8 33%,#ffdd00 33%,#ffdd00 66%,#90e8ff 66%)"></i>高饱和撞色</span></span>\n      <span class="ap" data-ap="type"><span class="style-brutalism-chip"><b style="font-size:14px;font-weight:900;color:#000">Aa</b>900 粗黑标题</span></span>\n      <span class="ap" data-ap="press"><span class="style-brutalism-chip"><i style="background:#ff90e8;border:2.5px solid #000;box-shadow:2px 2px 0 #000"></i>按压位移</span></span>\n    </span>',
    parts: [
      {
        key: "border",
        cn: "粗描边",
        en: "Border",
        desc: "用统一尺度建立剪纸般轮廓，颜色和粗细按主题与组件尺寸调整",
        desc_en:
          "Create paper-cut outlines with uniform scale, and adjust color and thickness according to theme and component size",
      },
      {
        key: "shadow",
        cn: "硬阴影",
        en: "Hard Shadow",
        desc: "无模糊纯色位移形成拼贴感，偏移量按空间和控件大小设定",
        desc_en:
          "Non-blurred solid color displacement creates a collage feel, and the offset is set according to space and control size.",
      },
      {
        key: "color",
        cn: "高对比配色",
        en: "Colors",
        desc: "示例用荧光粉、明黄和亮蓝；实际色板要有主次并通过对比测试",
        desc_en:
          "Examples use fluorescent powder, bright yellow and bright blue; the actual color palette must have primary and secondary colors and pass comparison tests",
      },
      {
        key: "type",
        cn: "海报式大字",
        en: "Type",
        desc: "大号粗体建立视觉态度，中英文需要分别处理字重、字距和换行",
        desc_en:
          "Large bold fonts establish visual attitude. Chinese and English need to deal with font weight, font spacing and line breaks separately.",
      },
      {
        key: "press",
        cn: "按压位移",
        en: "Press",
        desc: "悬停、焦点和按下状态都要提供反馈，不能只照顾鼠标",
        desc_en:
          "Feedback must be provided on hover, focus and pressed states, not just the mouse.",
      },
    ],
    demo_en:
      '<span style="display:inline-flex;gap:8px;flex-wrap:wrap">\n      <span class="ap" data-ap="border"><span class="style-brutalism-chip"><i style="background:#fff;border:3px solid #000;border-radius:3px"></i>Solid black stroke 2-3px</span></span>\n      <span class="ap" data-ap="shadow"><span class="style-brutalism-chip"><i style="background:#fff;border:2.5px solid #000;box-shadow:4px 4px 0 #000"></i>hard shadow</span></span>\n      <span class="ap" data-ap="color"><span class="style-brutalism-chip"><i style="background:linear-gradient(90deg,#ff90e8 33%,#ffdd00 33%,#ffdd00 66%,#90e8ff 66%)"></i>Highly saturated contrasting colors</span></span>\n      <span class="ap" data-ap="type"><span class="style-brutalism-chip"><b style="font-size:14px;font-weight:900;color:#000">Aa</b>900 bold black title</span></span>\n      <span class="ap" data-ap="press"><span class="style-brutalism-chip"><i style="background:#ff90e8;border:2.5px solid #000;box-shadow:2px 2px 0 #000"></i>Press displacement</span></span>\n    </span>',
  },
  prompt:
    "做一个创作者经营后台，突出本周收入、订单和发布新商品。可以用直接、有冲击力的边界和色彩表达个性，但数字、状态和主要操作必须便于快速扫描。只读取项目现有数据，尚未接入的指标显示“待接入”，不要编造收入或订单。",
  en: {
    quote:
      "Go bold and expressive with thick black borders, bright color blocks, and hard shadows.",
    tagline: "Use direct structure, strong contrast, and deliberately exposed construction",
    desc: "Neo-brutalist web design uses heavy outlines, bold type, simple shapes, hard shadows, and obvious interaction. It can feel energetic and candid when the hierarchy remains disciplined. Random misalignment and aggressive color do not become a design system just because they look unconventional.",
    scenes: ["Creative agency", "Event page", "Portfolio", "Culture brand"],
    prompt:
      "Neo-brutalist creator dashboard, clear income and order hierarchy, 2–3px black borders, hard offset shadows with no blur, yellow base with limited pink and blue status accents, extreme 800/400 type-weight contrast",
    demo: '<div id="brutalism-dashboard-demo" class="style-brutalism-demo" role="img" aria-label="New brutal style creator management workbench, showing revenue, orders, conversion rate and sales tops of the week">\n    <div class="style-brutalism-app">\n      <div class="style-brutalism-topbar">\n        <div class="style-brutalism-brand"><span>MO</span><b>MAKER OFFICE</b><i>CREATOR OS</i></div>\n        <div class="style-brutalism-live"><i></i>The store is open</div>\n        <div class="style-brutalism-profile"><span>AH</span><b>Ah</b><i>↘</i></div>\n      </div>\n      <div class="style-brutalism-shell">\n        <aside class="style-brutalism-sidebar">\n          <nav>\n            <span class="on"><i>01</i>Business Overview</span>\n            <span><i>02</i>My products</span>\n            <span><i>03</i>Order Management</span>\n            <span><i>04</i>Customer List</span>\n          </nav>\n          <div class="style-brutalism-side-goal">\n            <small>JULY GOAL</small>\n            <b>Still short of target<br>¥ 3,820</b>\n            <span><i style="width:68%"></i></span>\n            <em>68%</em>\n          </div>\n        </aside>\n        <div class="style-brutalism-main">\n          <div class="style-brutalism-hero">\n            <div><small>WED. 22 JULY</small><h2>Today, sell the work<br><mark>. </mark></h2></div>\n            <span class="style-brutalism-publish">＋ Publish new products <b>↗</b></span>\n          </div>\n          <div class="style-brutalism-kpis">\n            <article class="income"><span>This month’s income <i>+18.6%</i></span><b>¥ 16,180</b><small>Target ¥20,000</small></article>\n            <article><span>Today’s order <i>LIVE</i></span><b>38</b><small>7 items to be delivered</small></article>\n            <article><span>Product conversion rate <i>↗ 2.4%</i></span><b>8.7%</b><small>Visitors 1,284</small></article>\n          </div>\n          <div class="style-brutalism-lower">\n            <section class="style-brutalism-orders">\n              <header><div><small>RECENT ORDERS</small><b>Works just sold</b></div><span>View all →</span></header>\n              <div class="style-brutalism-order-head"><span>Product</span><span>Customer</span><span>Amount</span><span>Status</span></div>\n              <div class="style-brutalism-order-row"><b><i class="pink">NS</i>Notion Authoring System</b><span>@lulu</span><strong>¥129</strong><em>Delivered</em></div>\n              <div class="style-brutalism-order-row"><b><i class="blue">FG</i>Figma component template</b><span>@mango</span><strong>¥69</strong><em>Delivered</em></div>\n              <div class="style-brutalism-order-row"><b><i class="yellow">WB</i>Independent Development Manual</b><span>@zoe</span><strong>¥49</strong><em class="wait">To be delivered</em></div>\n            </section>\n            <section class="style-brutalism-product">\n              <div class="style-brutalism-product-cover"><span>TOP 01</span><i></i><b>NOTION<br>Creation System</b></div>\n              <div class="style-brutalism-product-meta"><small>This week’s top seller</small><b>128 copies sold</b><span>¥129 / copy</span></div>\n              <div class="style-brutalism-spark"><i style="height:32%"></i><i style="height:48%"></i><i style="height:41%"></i><i style="height:70%"></i><i style="height:58%"></i><i style="height:86%"></i><i style="height:100%"></i></div>\n            </section>\n          </div>\n        </div>\n      </div>\n    </div>\n  </div>',
    sceneUI: [
      '<div style="max-width:620px;margin:0 auto;padding:12px;background-color:#ffc62d;background-image:radial-gradient(#5f521d 1px,transparent 1.2px);background-size:14px 14px;color:#050505;font-family:ui-monospace,Menlo,monospace">\n      <div style="background:#fff8ee;border:3px solid #050505;box-shadow:6px 6px 0 #050505">\n        <div style="height:38px;display:flex;align-items:center;gap:8px;padding:0 11px;border-bottom:3px solid #050505">\n          <span style="width:23px;height:23px;display:grid;place-items:center;background:#050505;color:#ffc62d;font-size:11px;font-weight:900">MO</span>\n          <b style="font-size:12px">MAKER OFFICE</b><span style="padding:2px 6px;border:2px solid #050505;background:#ff8ed8;font-size:11px;font-weight:900">CREATOR OS</span>\n          <span style="margin-left:auto;font-size:11px;font-weight:800">■ Store is open</span>\n        </div>\n        <div style="display:grid;grid-template-columns:120px 1fr;min-height:250px">\n          <div style="display:flex;flex-direction:column;padding:11px 9px;background:#eaff74;border-right:3px solid #050505;font-size:11px;font-weight:800">\n            <span style="padding:7px;border:2px solid #050505;background:#fff8ee;box-shadow:3px 3px 0 #050505">01 Business Overview</span>\n            <span style="padding:8px">02 My Products</span><span style="padding:8px">03 Order Management</span><span style="padding:8px">04 Customer List</span>\n            <span style="margin-top:auto;padding:8px;border:2px solid #050505;background:#ff8ed8;font-size:11px">JULY GOAL　68%<b style="display:block;margin-top:4px;font-size:13px">Still ¥3,820</b></span>\n          </div>\n          <div style="padding:12px">\n            <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:12px">\n              <b style="font-size:24px;line-height:1">Today, sell your work<br><mark style="padding:0 4px;background:#87dcf2;color:#050505">. </mark></b>\n              <span style="padding:8px 10px;border:2px solid #050505;background:#ff8ed8;box-shadow:4px 4px 0 #050505;font-size:11px;font-weight:900">+ Release new products ↗</span>\n            </div>\n            <div style="display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:8px;margin-top:12px">\n              <span style="padding:9px;border:2px solid #050505;background:#ffc62d;box-shadow:3px 3px 0 #050505;font-size:11px">This month’s income<b style="display:block;font-size:20px">¥16,180</b></span>\n              <span style="padding:9px;border:2px solid #050505;background:#fff;font-size:11px">Today’s order<b style="display:block;font-size:20px">38</b></span>\n              <span style="padding:9px;border:2px solid #050505;background:#fff;font-size:11px">Conversion rate<b style="display:block;font-size:20px">8.7%</b></span>\n            </div>\n            <div style="margin-top:9px;border:2px solid #050505;background:#fff">\n              <div style="display:flex;justify-content:space-between;padding:7px 9px;border-bottom:2px solid #050505"><b style="font-size:11px">Works just sold</b><span style="font-size:11px;font-weight:800">View all →</span></div>\n              <div style="display:grid;grid-template-columns:1fr 70px 52px;gap:8px;padding:7px 9px;border-bottom:1px solid #aaa;font-size:11px"><b>Notion authoring system</b><span>@lulu</span><strong>¥129</strong></div>\n              <div style="display:grid;grid-template-columns:1fr 70px 52px;gap:8px;padding:7px 9px;font-size:11px"><b>Figma component template</b><span>@mango</span><strong>¥69</strong></div>\n            </div>\n          </div>\n        </div>\n      </div>\n    </div>',
      '<div style="max-width:620px;margin:0 auto;background:#f5f0e6;border:3px solid #000;border-radius:8px;overflow:hidden">\n      <div class="style-brutalism-sc-marquee">🚀 New online 🚀 New online 🚀 New online 🚀 New online 🚀 New online 🚀 New online</div>\n      <div style="padding:26px 22px;text-align:center">\n        <div style="font-size:34px;font-weight:900;line-height:1.02;letter-spacing:-1px;color:#000">Don\'t think about it, <br><span style="background:#90e8ff;padding:0 8px;border:2.5px solid #000">Go online first. </span></div>\n        <div style="font-size:13px;font-weight:600;color:#000;margin-top:10px">A checklist tool to help you release MVP in 7 days. </div>\n        <div style="display:flex;justify-content:center;gap:0;margin-top:16px">\n          <span style="background:#fff;border:3px solid #000;border-right:none;border-radius:6px 0 0 6px;padding:9px 14px;font-size:13px;color:#999;width:220px;text-align:left">Your email</span>\n          <span style="background:#ff90e8;border:3px solid #000;border-radius:0 6px 6px 0;box-shadow:4px 4px 0 #000;padding:9px 16px;font-size:13px;font-weight:900;color:#000">Subscribe →</span>\n        </div>\n        <div style="font-size:12px;font-weight:700;color:#000;margin-top:14px">3,402 makers have joined · <b style="background:#ffdd00;border:2px solid #000;padding:1px 7px">One letter per week</b></div>\n      </div>\n    </div>',
      '<div style="max-width:620px;margin:0 auto;background:#90e8ff;border:3px solid #000;border-radius:8px;overflow:hidden">\n      <div style="display:flex;align-items:center;gap:10px;padding:10px 16px;border-bottom:3px solid #000;background:#ffdd00">\n        <b style="font-size:15px;font-weight:900;color:#000">HACKATHON_2026</b>\n        <span style="margin-left:auto;background:#000;color:#ffdd00;font-size:12px;font-weight:800;padding:3px 10px">4.18 - 4.20</span>\n      </div>\n      <div style="padding:20px">\n        <div style="font-size:28px;font-weight:900;letter-spacing:-.5px;color:#000;line-height:1.05">48 hours to turn your idea into a product. </div>\n        <div style="display:flex;gap:10px;margin-top:14px;font-size:12px;font-weight:800">\n          <span style="background:#fff;border:2.5px solid #000;padding:4px 10px;color:#000">📍 Shenzhen Bay</span>\n          <span style="background:#fff;border:2.5px solid #000;padding:4px 10px;color:#000">🏆 ¥100,000 Prize Pool</span>\n          <span style="background:#fff;border:2.5px solid #000;padding:4px 10px;color:#000">👥Limited to 200 people</span>\n        </div>\n        <div style="border:3px solid #000;background:#fff;margin-top:16px">\n          <div style="display:flex;border-bottom:2.5px solid #000"><span style="width:88px;flex:none;padding:7px 10px;border-right:2.5px solid #000;font-size:12px;font-weight:800;background:#ff90e8;color:#000">DAY 1</span><span style="padding:7px 10px;font-size:12px;color:#000">Form a team + create a topic, play string in the early morning</span></div>\n          <div style="display:flex;border-bottom:2.5px solid #000"><span style="width:88px;flex:none;padding:7px 10px;border-right:2.5px solid #000;font-size:12px;font-weight:800;background:#ff90e8;color:#000">DAY 2</span><span style="padding:7px 10px;font-size:12px;color:#000">Development sprint, mentor tour</span></div>\n          <div style="display:flex"><span style="width:88px;flex:none;padding:7px 10px;border-right:2.5px solid #000;font-size:12px;font-weight:800;background:#ff90e8;color:#000">DAY 3</span><span style="padding:7px 10px;font-size:12px;color:#000">Demo Day + Awards</span></div>\n        </div>\n        <div style="margin-top:16px;text-align:center"><span style="background:#000;color:#90e8ff;border:3px solid #000;box-shadow:5px 5px 0 rgba(0,0,0,.3);font-size:14px;font-weight:900;padding:10px 26px;display:inline-block">Register now →</span></div>\n      </div>\n    </div>',
      '<div style="max-width:620px;margin:0 auto;background:#ff90e8;border:3px solid #000;border-radius:8px;overflow:hidden">\n      <div style="display:flex;align-items:center;gap:10px;padding:10px 16px;border-bottom:3px solid #000;background:#fff">\n        <span style="width:26px;height:26px;border:2.5px solid #000;border-radius:50%;background:#ffdd00;display:inline-flex;align-items:center;justify-content:center;font-size:13px">🦊</span>\n        <b style="font-size:14px;font-weight:900;color:#000">Xiaoli’s shop</b>\n        <span style="margin-left:auto;font-size:12px;font-weight:700;color:#000">♥ Follow 1.2k</span>\n      </div>\n      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;padding:16px">\n        <div style="background:#fff;border:3px solid #000;border-radius:6px;box-shadow:4px 4px 0 #000;padding:12px"><div style="font-size:20px">📓</div><b style="display:block;font-size:12px;font-weight:900;color:#000;margin-top:4px">Notion template package</b><span style="display:inline-block;margin-top:6px;background:#000;color:#ffdd00;font-size:12px;font-weight:800;padding:1px 7px">¥19</span></div>\n        <div style="background:#fff;border:3px solid #000;border-radius:6px;box-shadow:4px 4px 0 #000;padding:12px"><div style="font-size:20px">🎨</div><b style="display:block;font-size:12px;font-weight:900;color:#000;margin-top:4px">Figma Component Library</b><span style="display:inline-block;margin-top:6px;background:#000;color:#ffdd00;font-size:12px;font-weight:800;padding:1px 7px">¥49</span></div>\n        <div style="background:#fff;border:3px solid #000;border-radius:6px;box-shadow:4px 4px 0 #000;padding:12px"><div style="font-size:20px">📹</div><b style="display:block;font-size:12px;font-weight:900;color:#000;margin-top:4px">30 editing presets</b><span style="display:inline-block;margin-top:6px;background:#000;color:#ffdd00;font-size:12px;font-weight:800;padding:1px 7px">¥29</span></div>\n      </div>\n      <div style="text-align:center;padding:0 16px 16px"><span style="background:#ffdd00;border:3px solid #000;box-shadow:4px 4px 0 #000;font-size:13px;font-weight:900;color:#000;padding:7px 18px;display:inline-block">Enter the store and browse (24 items)→</span></div>\n    </div>',
    ],
    principles: [
      {
        t: "Make the structure and interaction obvious",
        m: "style-brutalism-border",
      },
      {
        t: "Use strong type and borders with a clear hierarchy",
        m: "style-brutalism-shadow",
      },
      {
        t: "Choose a limited high-contrast palette",
        m: "style-brutalism-color",
      },
      {
        t: "Let hard shadows describe layers consistently",
        m: "style-brutalism-type",
      },
      {
        t: "Keep intentional irregularity separate from accidental disorder",
        m: "style-brutalism-press",
      },
    ],
    use: [
      {
        t: "Creative studio or portfolio",
        m: "style-brutalism-use-indie",
      },
      {
        t: "Youth, culture, and event campaigns",
        m: "style-brutalism-use-gumroad",
      },
      {
        t: "A product with a direct, playful voice",
        m: "style-brutalism-use-event",
      },
      {
        t: "Small sites that benefit from strong identity",
        m: "style-brutalism-use-attitude",
      },
    ],
    dont: [
      {
        t: "Use constant visual shouting in a dense work tool",
        m: "style-brutalism-dont-finance",
        bad: true,
      },
      {
        t: "Sacrifice reading and focus states for attitude",
        m: "style-brutalism-dont-saas",
        bad: true,
      },
      {
        t: "Mix many unrelated colors, borders, and shadows",
        m: "style-brutalism-dont-gov",
        bad: true,
      },
      {
        t: "Imitate roughness without a consistent layout",
        m: "style-brutalism-dont-tire",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div style="max-width:620px;margin:0 auto;padding:12px;background-color:#ffc62d;background-image:radial-gradient(#5f521d 1px,transparent 1.2px);background-size:14px 14px;color:#050505;font-family:ui-monospace,Menlo,monospace">\n      <div style="background:#fff8ee;border:3px solid #050505;box-shadow:6px 6px 0 #050505">\n        <div style="height:38px;display:flex;align-items:center;gap:8px;padding:0 11px;border-bottom:3px solid #050505">\n          <span style="width:23px;height:23px;display:grid;place-items:center;background:#050505;color:#ffc62d;font-size:11px;font-weight:900">MO</span>\n          <b style="font-size:12px">MAKER OFFICE</b><span style="padding:2px 6px;border:2px solid #050505;background:#ff8ed8;font-size:11px;font-weight:900">CREATOR OS</span>\n          <span style="margin-left:auto;font-size:11px;font-weight:800">■ Store is open</span>\n        </div>\n        <div style="display:grid;grid-template-columns:120px 1fr;min-height:250px">\n          <div style="display:flex;flex-direction:column;padding:11px 9px;background:#eaff74;border-right:3px solid #050505;font-size:11px;font-weight:800">\n            <span style="padding:7px;border:2px solid #050505;background:#fff8ee;box-shadow:3px 3px 0 #050505">01 Business Overview</span>\n            <span style="padding:8px">02 My Products</span><span style="padding:8px">03 Order Management</span><span style="padding:8px">04 Customer List</span>\n            <span style="margin-top:auto;padding:8px;border:2px solid #050505;background:#ff8ed8;font-size:11px">JULY GOAL　68%<b style="display:block;margin-top:4px;font-size:13px">Still ¥3,820</b></span>\n          </div>\n          <div style="padding:12px">\n            <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:12px">\n              <b style="font-size:24px;line-height:1">Today, sell your work<br><mark style="padding:0 4px;background:#87dcf2;color:#050505">. </mark></b>\n              <span style="padding:8px 10px;border:2px solid #050505;background:#ff8ed8;box-shadow:4px 4px 0 #050505;font-size:11px;font-weight:900">+ Release new products ↗</span>\n            </div>\n            <div style="display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:8px;margin-top:12px">\n              <span style="padding:9px;border:2px solid #050505;background:#ffc62d;box-shadow:3px 3px 0 #050505;font-size:11px">This month’s income<b style="display:block;font-size:20px">¥16,180</b></span>\n              <span style="padding:9px;border:2px solid #050505;background:#fff;font-size:11px">Today’s order<b style="display:block;font-size:20px">38</b></span>\n              <span style="padding:9px;border:2px solid #050505;background:#fff;font-size:11px">Conversion rate<b style="display:block;font-size:20px">8.7%</b></span>\n            </div>\n            <div style="margin-top:9px;border:2px solid #050505;background:#fff">\n              <div style="display:flex;justify-content:space-between;padding:7px 9px;border-bottom:2px solid #050505"><b style="font-size:11px">Works just sold</b><span style="font-size:11px;font-weight:800">View all →</span></div>\n              <div style="display:grid;grid-template-columns:1fr 70px 52px;gap:8px;padding:7px 9px;border-bottom:1px solid #aaa;font-size:11px"><b>Notion authoring system</b><span>@lulu</span><strong>¥129</strong></div>\n              <div style="display:grid;grid-template-columns:1fr 70px 52px;gap:8px;padding:7px 9px;font-size:11px"><b>Figma component template</b><span>@mango</span><strong>¥69</strong></div>\n            </div>\n          </div>\n        </div>\n      </div>\n    </div>',
    '<div style="max-width:620px;margin:0 auto;background:#f5f0e6;border:3px solid #000;border-radius:8px;overflow:hidden">\n      <div class="style-brutalism-sc-marquee">🚀 New online 🚀 New online 🚀 New online 🚀 New online 🚀 New online 🚀 New online</div>\n      <div style="padding:26px 22px;text-align:center">\n        <div style="font-size:34px;font-weight:900;line-height:1.02;letter-spacing:-1px;color:#000">Don\'t think about it, <br><span style="background:#90e8ff;padding:0 8px;border:2.5px solid #000">Go online first. </span></div>\n        <div style="font-size:13px;font-weight:600;color:#000;margin-top:10px">A checklist tool to help you release MVP in 7 days. </div>\n        <div style="display:flex;justify-content:center;gap:0;margin-top:16px">\n          <span style="background:#fff;border:3px solid #000;border-right:none;border-radius:6px 0 0 6px;padding:9px 14px;font-size:13px;color:#999;width:220px;text-align:left">Your email</span>\n          <span style="background:#ff90e8;border:3px solid #000;border-radius:0 6px 6px 0;box-shadow:4px 4px 0 #000;padding:9px 16px;font-size:13px;font-weight:900;color:#000">Subscribe →</span>\n        </div>\n        <div style="font-size:12px;font-weight:700;color:#000;margin-top:14px">3,402 makers have joined · <b style="background:#ffdd00;border:2px solid #000;padding:1px 7px">One letter per week</b></div>\n      </div>\n    </div>',
    '<div style="max-width:620px;margin:0 auto;background:#90e8ff;border:3px solid #000;border-radius:8px;overflow:hidden">\n      <div style="display:flex;align-items:center;gap:10px;padding:10px 16px;border-bottom:3px solid #000;background:#ffdd00">\n        <b style="font-size:15px;font-weight:900;color:#000">HACKATHON_2026</b>\n        <span style="margin-left:auto;background:#000;color:#ffdd00;font-size:12px;font-weight:800;padding:3px 10px">4.18 - 4.20</span>\n      </div>\n      <div style="padding:20px">\n        <div style="font-size:28px;font-weight:900;letter-spacing:-.5px;color:#000;line-height:1.05">48 hours to turn your idea into a product. </div>\n        <div style="display:flex;gap:10px;margin-top:14px;font-size:12px;font-weight:800">\n          <span style="background:#fff;border:2.5px solid #000;padding:4px 10px;color:#000">📍 Shenzhen Bay</span>\n          <span style="background:#fff;border:2.5px solid #000;padding:4px 10px;color:#000">🏆 ¥100,000 Prize Pool</span>\n          <span style="background:#fff;border:2.5px solid #000;padding:4px 10px;color:#000">👥Limited to 200 people</span>\n        </div>\n        <div style="border:3px solid #000;background:#fff;margin-top:16px">\n          <div style="display:flex;border-bottom:2.5px solid #000"><span style="width:88px;flex:none;padding:7px 10px;border-right:2.5px solid #000;font-size:12px;font-weight:800;background:#ff90e8;color:#000">DAY 1</span><span style="padding:7px 10px;font-size:12px;color:#000">Form a team + create a topic, play string in the early morning</span></div>\n          <div style="display:flex;border-bottom:2.5px solid #000"><span style="width:88px;flex:none;padding:7px 10px;border-right:2.5px solid #000;font-size:12px;font-weight:800;background:#ff90e8;color:#000">DAY 2</span><span style="padding:7px 10px;font-size:12px;color:#000">Development sprint, mentor tour</span></div>\n          <div style="display:flex"><span style="width:88px;flex:none;padding:7px 10px;border-right:2.5px solid #000;font-size:12px;font-weight:800;background:#ff90e8;color:#000">DAY 3</span><span style="padding:7px 10px;font-size:12px;color:#000">Demo Day + Awards</span></div>\n        </div>\n        <div style="margin-top:16px;text-align:center"><span style="background:#000;color:#90e8ff;border:3px solid #000;box-shadow:5px 5px 0 rgba(0,0,0,.3);font-size:14px;font-weight:900;padding:10px 26px;display:inline-block">Register now →</span></div>\n      </div>\n    </div>',
    '<div style="max-width:620px;margin:0 auto;background:#ff90e8;border:3px solid #000;border-radius:8px;overflow:hidden">\n      <div style="display:flex;align-items:center;gap:10px;padding:10px 16px;border-bottom:3px solid #000;background:#fff">\n        <span style="width:26px;height:26px;border:2.5px solid #000;border-radius:50%;background:#ffdd00;display:inline-flex;align-items:center;justify-content:center;font-size:13px">🦊</span>\n        <b style="font-size:14px;font-weight:900;color:#000">Xiaoli’s shop</b>\n        <span style="margin-left:auto;font-size:12px;font-weight:700;color:#000">♥ Follow 1.2k</span>\n      </div>\n      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;padding:16px">\n        <div style="background:#fff;border:3px solid #000;border-radius:6px;box-shadow:4px 4px 0 #000;padding:12px"><div style="font-size:20px">📓</div><b style="display:block;font-size:12px;font-weight:900;color:#000;margin-top:4px">Notion template package</b><span style="display:inline-block;margin-top:6px;background:#000;color:#ffdd00;font-size:12px;font-weight:800;padding:1px 7px">¥19</span></div>\n        <div style="background:#fff;border:3px solid #000;border-radius:6px;box-shadow:4px 4px 0 #000;padding:12px"><div style="font-size:20px">🎨</div><b style="display:block;font-size:12px;font-weight:900;color:#000;margin-top:4px">Figma Component Library</b><span style="display:inline-block;margin-top:6px;background:#000;color:#ffdd00;font-size:12px;font-weight:800;padding:1px 7px">¥49</span></div>\n        <div style="background:#fff;border:3px solid #000;border-radius:6px;box-shadow:4px 4px 0 #000;padding:12px"><div style="font-size:20px">📹</div><b style="display:block;font-size:12px;font-weight:900;color:#000;margin-top:4px">30 editing presets</b><span style="display:inline-block;margin-top:6px;background:#000;color:#ffdd00;font-size:12px;font-weight:800;padding:1px 7px">¥29</span></div>\n      </div>\n      <div style="text-align:center;padding:0 16px 16px"><span style="background:#ffdd00;border:3px solid #000;box-shadow:4px 4px 0 #000;font-size:13px;font-weight:900;color:#000;padding:7px 18px;display:inline-block">Enter the store and browse (24 items)→</span></div>\n    </div>',
  ],
  prompt_en:
    "Neo-brutalist creator dashboard, clear income and order hierarchy, 2–3px black borders, hard offset shadows with no blur, yellow base with limited pink and blue status accents, extreme 800/400 type-weight contrast",
});
