import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "card-grid-layout",
  name: "Card Grid",
  cn: "卡片网格布局",
  cat: "页面布局",
  tagline: "卡片网格布局是一种用规则行列排列同类卡片，并随可用宽度换行的页面结构",
  desc: "作品、商品和模板列表可将每个项目做成结构相近的{c:card}，再用 Grid 自动排布。列数和最小卡片宽度要按标题、图片和操作仍能显示来决定；内容差异很大时，不必强求所有卡片完全等高。",
  quote: "内容做成一排排卡片，宽了多放几列，窄了自动换行。",
  lessonPractice: {
    title: "模板库有几十张结构一致的卡片，容器宽度会变化，卡片标题和操作不能被压得过窄。怎样排布？",
    options: [
      {
        id: "responsive-card-grid",
        label: "使用卡片网格，设定可读的最小卡宽，并让列数随容器自动变化",
        correct: true,
        feedback: "最小卡宽保护内容结构，自动列数和统一 gap 能在不同容器中保持稳定扫描。",
      },
      {
        id: "fixed-four-columns",
        label: "始终使用四等分列，屏幕变窄时继续缩小卡片里的标题和按钮",
        correct: false,
        feedback: "固定列数忽略内容所需的最小宽度，标题、图片和操作最终会拥挤或溢出。",
      },
      {
        id: "different-card-structures",
        label: "让每张卡片根据内容自由改变字段顺序和操作位置",
        correct: false,
        feedback: "网格仍然存在，但同类信息不再对齐，用户难以快速比较和连续浏览。",
      },
    ],
    en: {
      title:
        "A template library has dozens of structurally consistent cards in containers of changing width. Titles and actions cannot become too narrow. How should it lay out?",
      options: [
        {
          id: "responsive-card-grid",
          label: "Use a card grid with a readable minimum card width and automatic column count",
          correct: true,
          feedback:
            "Minimum width protects card structure, while automatic columns and one gap preserve scanning across containers.",
        },
        {
          id: "fixed-four-columns",
          label:
            "Always use four equal columns and keep shrinking card titles and actions as the screen narrows",
          correct: false,
          feedback:
            "A fixed count ignores content's minimum width, eventually crowding or overflowing titles, images, and actions.",
        },
        {
          id: "different-card-structures",
          label:
            "Let every card rearrange fields and actions independently according to its content",
          correct: false,
          feedback:
            "The grid remains, but comparable information no longer aligns, weakening scanning and comparison.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把模板列表做成响应式卡片网格，依据标题、图片和操作确定最小卡宽，用一处 gap 管理间距，容器变窄时自动减少列数。用长标题、缺图和手机宽度验证卡片结构一致。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Build the template list as a responsive card grid. Derive minimum card width from title, image, and actions, manage spacing with one gap, and reduce columns automatically. Test long titles, missing images, and mobile width.",
    },
  },
  references: [
    {
      title: "卡片：UI 组件定义",
      title_en: "Cards: UI-Component Definition",
      source: "NN/g",
      url: "https://www.nngroup.com/articles/cards-component/",
    },
    {
      title: "CSS 网格布局中的自动放置",
      title_en: "Auto-placement in CSS grid layout",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Auto-placement_in_grid_layout",
    },
  ],
  demo: '<div class="cardgrid-wire">\n    <i><b></b><em></em></i><i><b></b><em></em></i><i><b></b><em></em></i>\n    <i><b></b><em></em></i><i><b></b><em></em></i><i><b></b><em></em></i>\n  </div>',
  use: [
    {
      t: "<b>卡片结构一致</b>：相同信息放在相同位置，便于快速比较，见 {c:card}",
      m: "card-product",
    },
    {
      t: "使用 Grid 的自动列宽，让卡片随容器换行",
      m: "cardgrid-autofill",
    },
    {
      t: "<b>间距统一</b>：gap 一处管所有格距，见 {c:space}",
      m: "cardgrid-gap",
    },
    {
      t: "<b>同行高度拉齐</b>：卡片一样高，墙面才整齐",
      m: "cardgrid-align",
    },
  ],
  dont: [
    {
      t: "列数写死 repeat(4, 1fr)，<b>窄屏直接溢出</b>",
      m: "cardgrid-fixed",
      bad: true,
    },
    {
      t: "未控制卡片高度：<b>网格行高不齐</b>",
      m: "cardgrid-ragged",
      bad: true,
    },
    {
      t: "每张卡片结构不同：<b>列表扫描效率降低</b>",
      m: "cardgrid-mixed",
      bad: true,
    },
    {
      t: "格距<b>缺少统一规则</b>：使用一处 gap 管理",
      m: "space-random",
      bad: true,
    },
  ],
  scenes: ["作品集展示", "商品列表", "模板市场", "图片素材墙"],
  sceneUI: [
    '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <img src="/assets/cover-mountain.png" style="width:100%;height:48px;object-fit:cover;display:block">\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">山野露营 App</div><div style="font-size:12px;color:var(--text-3)">UI 设计 · 2025</div></div>\n      </div>\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <img src="/assets/cover-workspace.png" style="width:100%;height:48px;object-fit:cover;display:block">\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">效率工具官网</div><div style="font-size:12px;color:var(--text-3)">网页设计 · 2025</div></div>\n      </div>\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <img src="/assets/photo-cat.png" style="width:100%;height:48px;object-fit:cover;display:block">\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">宠物社区小程序</div><div style="font-size:12px;color:var(--text-3)">产品设计 · 2024</div></div>\n      </div>\n    </div>',
    '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <div style="height:46px;background:var(--bg-soft);display:flex;align-items:center;justify-content:center;font-size:22px">🎧</div>\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">降噪耳机 Pro</div><div style="display:flex;align-items:center;justify-content:space-between;margin-top:2px"><b style="font-size:12px;color:var(--red)">¥ 899</b><span style="font-size:12px;color:var(--text-3)">已售 2.3 万</span></div></div>\n      </div>\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <div style="height:46px;background:var(--bg-soft);display:flex;align-items:center;justify-content:center;font-size:22px">⌨️</div>\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">机械键盘 87 键</div><div style="display:flex;align-items:center;justify-content:space-between;margin-top:2px"><b style="font-size:12px;color:var(--red)">¥ 349</b><span style="font-size:12px;color:var(--text-3)">已售 8,600</span></div></div>\n      </div>\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <div style="height:46px;background:var(--bg-soft);display:flex;align-items:center;justify-content:center;font-size:22px">💡</div>\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">智能护眼台灯</div><div style="display:flex;align-items:center;justify-content:space-between;margin-top:2px"><b style="font-size:12px;color:var(--red)">¥ 199</b><span class="demo-tag red" style="font-size:12px;padding:0 6px">包邮</span></div></div>\n      </div>\n    </div>',
    '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <div style="height:40px;background:linear-gradient(135deg,var(--brand-light),#fff);border-bottom:1px solid var(--border-light);padding:6px 8px"><i style="display:block;width:50%;height:5px;border-radius:3px;background:var(--brand);opacity:.6"></i><i style="display:block;width:80%;height:4px;border-radius:2px;background:var(--border);margin-top:5px"></i></div>\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">SaaS 落地页</div><div style="display:flex;align-items:center;justify-content:space-between;margin-top:3px"><span style="font-size:12px;color:var(--text-3)">Landing · 免费</span><button class="btn btn-outline" style="padding:2px 8px;font-size:12px">使用</button></div></div>\n      </div>\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <div style="height:40px;background:linear-gradient(135deg,var(--red-light),#fff);border-bottom:1px solid var(--border-light);padding:6px 8px"><i style="display:block;width:50%;height:5px;border-radius:3px;background:var(--red);opacity:.5"></i><i style="display:block;width:80%;height:4px;border-radius:2px;background:var(--border);margin-top:5px"></i></div>\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">活动报名页</div><div style="display:flex;align-items:center;justify-content:space-between;margin-top:3px"><span style="font-size:12px;color:var(--text-3)">Event · 免费</span><button class="btn btn-outline" style="padding:2px 8px;font-size:12px">使用</button></div></div>\n      </div>\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <div style="height:40px;background:linear-gradient(135deg,var(--green-light),#fff);border-bottom:1px solid var(--border-light);padding:6px 8px"><i style="display:block;width:50%;height:5px;border-radius:3px;background:var(--green);opacity:.5"></i><i style="display:block;width:80%;height:4px;border-radius:2px;background:var(--border);margin-top:5px"></i></div>\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">博客主题</div><div style="display:flex;align-items:center;justify-content:space-between;margin-top:3px"><span style="font-size:12px;color:var(--text-3)">Blog · ¥ 29</span><button class="btn btn-outline" style="padding:2px 8px;font-size:12px">使用</button></div></div>\n      </div>\n    </div>',
    '<div>\n      <div style="display:flex;gap:8px;margin-bottom:8px">\n        <input class="demo-input" style="flex:1;padding:5px 10px;font-size:12px" placeholder="搜索 800 万张免费素材，试试「夏日」">\n        <button class="btn btn-outline" style="padding:4px 12px;font-size:12px">筛选</button>\n      </div>\n      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">\n        <img src="/assets/slide-summer.png" style="width:100%;height:56px;object-fit:cover;border-radius:6px;display:block">\n        <img src="/assets/slide-city.png" style="width:100%;height:56px;object-fit:cover;border-radius:6px;display:block">\n        <img src="/assets/slide-forest.png" style="width:100%;height:56px;object-fit:cover;border-radius:6px;display:block">\n        <img src="/assets/cover-mountain.png" style="width:100%;height:56px;object-fit:cover;border-radius:6px;display:block">\n      </div>\n      <div style="font-size:12px;color:var(--text-3);margin-top:6px">「夏日」相关素材 12,408 张 · 按热度排序</div>\n    </div>',
  ],
  anatomy: {
    demo: '<span class="ap" data-ap="container"><span class="cardgrid-anat-box"><span class="cardgrid-anat-cell"></span><span class="ap" data-ap="card"><span class="cardgrid-anat-cell on">卡片</span></span><span class="ap" data-ap="gap"><span class="cardgrid-anat-gap"></span></span><span class="cardgrid-anat-cell"></span><span class="cardgrid-anat-cell"></span></span></span>',
    parts: [
      {
        key: "container",
        cn: "网格容器",
        en: "Container",
        desc: "display: grid，定义列和间距",
        desc_en: "The grid container, which defines the columns and spacing",
      },
      {
        key: "card",
        cn: "卡片",
        en: "Card",
        desc: "结构一致的成员，同构才好扫读",
        desc_en: "Cards with the same structure are easier to scan consistently",
      },
      {
        key: "gap",
        cn: "网格间距",
        en: "Gap",
        desc: "格子之间的缝，一处声明全管",
        desc_en: "The gaps between cards, declared once for the whole grid",
      },
    ],
    demo_en:
      '<span class="ap" data-ap="container"><span class="cardgrid-anat-box"><span class="cardgrid-anat-cell"></span><span class="ap" data-ap="card"><span class="cardgrid-anat-cell on">Card</span></span><span class="ap" data-ap="gap"><span class="cardgrid-anat-gap"></span></span><span class="cardgrid-anat-cell"></span><span class="cardgrid-anat-cell"></span></span></span>',
  },
  variants: [
    {
      cn: "自适应列",
      en: "AutoFill",
      demo: '<span style="display:grid;grid-template-columns:repeat(auto-fill,minmax(22px,1fr));gap:4px;width:110px"><i class="cardgrid-v-cell"></i><i class="cardgrid-v-cell"></i><i class="cardgrid-v-cell"></i><i class="cardgrid-v-cell"></i></span>',
      when: "卡片有合理最小宽度、列数需要随容器变化时",
      when_en:
        "When the card has a reasonable minimum width and the number of columns needs to change with the container",
      demo_en:
        '<span style="display:grid;grid-template-columns:repeat(auto-fill,minmax(22px,1fr));gap:4px;width:110px"><i class="cardgrid-v-cell"></i><i class="cardgrid-v-cell"></i><i class="cardgrid-v-cell"></i><i class="cardgrid-v-cell"></i></span>',
    },
    {
      cn: "固定两列",
      en: "Two Cols",
      demo: '<span style="display:grid;grid-template-columns:repeat(2,1fr);gap:5px;width:110px"><i class="cardgrid-v-cell" style="height:26px"></i><i class="cardgrid-v-cell" style="height:26px"></i></span>',
      when: "卡片内容多，需要大预览",
      when_en: "The card contains a lot of content and requires a large preview",
      demo_en:
        '<span style="display:grid;grid-template-columns:repeat(2,1fr);gap:5px;width:110px"><i class="cardgrid-v-cell" style="height:26px"></i><i class="cardgrid-v-cell" style="height:26px"></i></span>',
    },
    {
      cn: "固定三列",
      en: "Three Cols",
      demo: '<span style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;width:110px"><i class="cardgrid-v-cell"></i><i class="cardgrid-v-cell"></i><i class="cardgrid-v-cell"></i></span>',
      when: "内容宽度稳定的后台列表",
      when_en: "Backend list with stable content width",
      demo_en:
        '<span style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;width:110px"><i class="cardgrid-v-cell"></i><i class="cardgrid-v-cell"></i><i class="cardgrid-v-cell"></i></span>',
    },
  ],
  en: {
    quote:
      "Show the content as cards in a grid, with more columns on wide screens and wrapping on narrow ones.",
    tagline: "Arrange similar cards in a responsive grid",
    desc: "A card grid helps people browse products, templates, articles, or projects with a shared visual structure. Define how columns change with width, keep card content comparable, and avoid forcing every card to the same height when content differs greatly.",
    scenes: ["Product catalog", "Template gallery", "Portfolio", "Project list"],
    sceneUI: [
      '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <img src="/assets/cover-mountain.png" style="width:100%;height:48px;object-fit:cover;display:block">\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">Mountain Camping App</div><div style="font-size:12px;color:var(--text-3)">UI Design · 2025</div></div>\n      </div>\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <img src="/assets/cover-workspace.png" style="width:100%;height:48px;object-fit:cover;display:block">\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">Productivity Suite Website</div><div style="font-size:12px;color:var(--text-3)">Web Design · 2025</div></div>\n      </div>\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <img src="/assets/photo-cat.png" style="width:100%;height:48px;object-fit:cover;display:block">\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">Pet Community App</div><div style="font-size:12px;color:var(--text-3)">Product Design · 2024</div></div>\n      </div>\n    </div>',
      '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <div style="height:46px;background:var(--bg-soft);display:flex;align-items:center;justify-content:center;font-size:22px">🎧</div>\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">Noise Canceling Headphones Pro</div><div style="display:flex;align-items:center;justify-content:space-between;margin-top:2px"><b style="font-size:12px;color:var(--red)">¥ 899</b><span style="font-size:12px;color:var(--text-3)">23,000 sold</span></div></div>\n      </div>\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <div style="height:46px;background:var(--bg-soft);display:flex;align-items:center;justify-content:center;font-size:22px">⌨️</div>\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">Mechanical keyboard 87 keys</div><div style="display:flex;align-items:center;justify-content:space-between;margin-top:2px"><b style="font-size:12px;color:var(--red)">¥ 349</b><span style="font-size:12px;color:var(--text-3)">8,600 sold</span></div></div>\n      </div>\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <div style="height:46px;background:var(--bg-soft);display:flex;align-items:center;justify-content:center;font-size:22px">💡</div>\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">Smart eye protection desk lamp</div><div style="display:flex;align-items:center;justify-content:space-between;margin-top:2px"><b style="font-size:12px;color:var(--red)">¥ 199</b><span class="demo-tag red" style="font-size:12px;padding:0 6px">Free shipping</span></div></div>\n      </div>\n    </div>',
      '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <div style="height:40px;background:linear-gradient(135deg,var(--brand-light),#fff);border-bottom:1px solid var(--border-light);padding:6px 8px"><i style="display:block;width:50%;height:5px;border-radius:3px;background:var(--brand);opacity:.6"></i><i style="display:block;width:80%;height:4px;border-radius:2px;background:var(--border);margin-top:5px"></i></div>\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">SaaS landing page</div><div style="display:flex;align-items:center;justify-content:space-between;margin-top:3px"><span style="font-size:12px;color:var(--text-3)">Landing · Free</span><button class="btn btn-outline" style="padding:2px 8px;font-size:12px">Use</button></div></div>\n      </div>\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <div style="height:40px;background:linear-gradient(135deg,var(--red-light),#fff);border-bottom:1px solid var(--border-light);padding:6px 8px"><i style="display:block;width:50%;height:5px;border-radius:3px;background:var(--red);opacity:.5"></i><i style="display:block;width:80%;height:4px;border-radius:2px;background:var(--border);margin-top:5px"></i></div>\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">Event registration page</div><div style="display:flex;align-items:center;justify-content:space-between;margin-top:3px"><span style="font-size:12px;color:var(--text-3)">Event · Free</span><button class="btn btn-outline" style="padding:2px 8px;font-size:12px">Use</button></div></div>\n      </div>\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <div style="height:40px;background:linear-gradient(135deg,var(--green-light),#fff);border-bottom:1px solid var(--border-light);padding:6px 8px"><i style="display:block;width:50%;height:5px;border-radius:3px;background:var(--green);opacity:.5"></i><i style="display:block;width:80%;height:4px;border-radius:2px;background:var(--border);margin-top:5px"></i></div>\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">Blog theme</div><div style="display:flex;align-items:center;justify-content:space-between;margin-top:3px"><span style="font-size:12px;color:var(--text-3)">Blog · ¥ 29</span><button class="btn btn-outline" style="padding:2px 8px;font-size:12px">Use</button></div></div>\n      </div>\n    </div>',
      '<div>\n      <div style="display:flex;gap:8px;margin-bottom:8px">\n        <input class="demo-input" style="flex:1;padding:5px 10px;font-size:12px" placeholder="Search 8 million free materials, try "Summer"">\n        <button class="btn btn-outline" style="padding:4px 12px;font-size:12px">Filter</button>\n      </div>\n      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">\n        <img src="/assets/slide-summer.png" style="width:100%;height:56px;object-fit:cover;border-radius:6px;display:block">\n        <img src="/assets/slide-city.png" style="width:100%;height:56px;object-fit:cover;border-radius:6px;display:block">\n        <img src="/assets/slide-forest.png" style="width:100%;height:56px;object-fit:cover;border-radius:6px;display:block">\n        <img src="/assets/cover-mountain.png" style="width:100%;height:56px;object-fit:cover;border-radius:6px;display:block">\n      </div>\n      <div style="font-size:12px;color:var(--text-3);margin-top:6px">"Summer" related materials 12,408 pieces · Sorted by popularity</div>\n    </div>',
    ],
    variants: [
      {
        when: "When the card has a reasonable minimum width and the number of columns needs to change with the container",
        demo: '<span style="display:grid;grid-template-columns:repeat(auto-fill,minmax(22px,1fr));gap:4px;width:110px"><i class="cardgrid-v-cell"></i><i class="cardgrid-v-cell"></i><i class="cardgrid-v-cell"></i><i class="cardgrid-v-cell"></i></span>',
      },
      {
        when: "The card contains a lot of content and requires a large preview",
        demo: '<span style="display:grid;grid-template-columns:repeat(2,1fr);gap:5px;width:110px"><i class="cardgrid-v-cell" style="height:26px"></i><i class="cardgrid-v-cell" style="height:26px"></i></span>',
      },
      {
        when: "Backend list with stable content width",
        demo: '<span style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;width:110px"><i class="cardgrid-v-cell"></i><i class="cardgrid-v-cell"></i><i class="cardgrid-v-cell"></i></span>',
      },
    ],
    use: [
      {
        t: "Product catalog",
        m: "card-product",
      },
      {
        t: "Template gallery",
        m: "cardgrid-autofill",
      },
      {
        t: "Project overview",
        m: "cardgrid-gap",
      },
      {
        t: "Visual content browser",
        m: "cardgrid-align",
      },
    ],
    dont: [
      {
        t: "Use cards for dense field-by-field comparison",
        m: "cardgrid-fixed",
        bad: true,
      },
      {
        t: "Keep too many columns on a phone",
        m: "cardgrid-ragged",
        bad: true,
      },
      {
        t: "Give each card a completely different structure",
        m: "cardgrid-mixed",
        bad: true,
      },
      {
        t: "Crop important content just to equalize every height",
        m: "space-random",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <img src="/assets/cover-mountain.png" style="width:100%;height:48px;object-fit:cover;display:block">\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">Mountain Camping App</div><div style="font-size:12px;color:var(--text-3)">UI Design · 2025</div></div>\n      </div>\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <img src="/assets/cover-workspace.png" style="width:100%;height:48px;object-fit:cover;display:block">\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">Productivity Suite Website</div><div style="font-size:12px;color:var(--text-3)">Web Design · 2025</div></div>\n      </div>\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <img src="/assets/photo-cat.png" style="width:100%;height:48px;object-fit:cover;display:block">\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">Pet Community App</div><div style="font-size:12px;color:var(--text-3)">Product Design · 2024</div></div>\n      </div>\n    </div>',
    '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <div style="height:46px;background:var(--bg-soft);display:flex;align-items:center;justify-content:center;font-size:22px">🎧</div>\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">Noise Canceling Headphones Pro</div><div style="display:flex;align-items:center;justify-content:space-between;margin-top:2px"><b style="font-size:12px;color:var(--red)">¥ 899</b><span style="font-size:12px;color:var(--text-3)">23,000 sold</span></div></div>\n      </div>\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <div style="height:46px;background:var(--bg-soft);display:flex;align-items:center;justify-content:center;font-size:22px">⌨️</div>\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">Mechanical keyboard 87 keys</div><div style="display:flex;align-items:center;justify-content:space-between;margin-top:2px"><b style="font-size:12px;color:var(--red)">¥ 349</b><span style="font-size:12px;color:var(--text-3)">8,600 sold</span></div></div>\n      </div>\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <div style="height:46px;background:var(--bg-soft);display:flex;align-items:center;justify-content:center;font-size:22px">💡</div>\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">Smart eye protection desk lamp</div><div style="display:flex;align-items:center;justify-content:space-between;margin-top:2px"><b style="font-size:12px;color:var(--red)">¥ 199</b><span class="demo-tag red" style="font-size:12px;padding:0 6px">Free shipping</span></div></div>\n      </div>\n    </div>',
    '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <div style="height:40px;background:linear-gradient(135deg,var(--brand-light),#fff);border-bottom:1px solid var(--border-light);padding:6px 8px"><i style="display:block;width:50%;height:5px;border-radius:3px;background:var(--brand);opacity:.6"></i><i style="display:block;width:80%;height:4px;border-radius:2px;background:var(--border);margin-top:5px"></i></div>\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">SaaS landing page</div><div style="display:flex;align-items:center;justify-content:space-between;margin-top:3px"><span style="font-size:12px;color:var(--text-3)">Landing · Free</span><button class="btn btn-outline" style="padding:2px 8px;font-size:12px">Use</button></div></div>\n      </div>\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <div style="height:40px;background:linear-gradient(135deg,var(--red-light),#fff);border-bottom:1px solid var(--border-light);padding:6px 8px"><i style="display:block;width:50%;height:5px;border-radius:3px;background:var(--red);opacity:.5"></i><i style="display:block;width:80%;height:4px;border-radius:2px;background:var(--border);margin-top:5px"></i></div>\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">Event registration page</div><div style="display:flex;align-items:center;justify-content:space-between;margin-top:3px"><span style="font-size:12px;color:var(--text-3)">Event · Free</span><button class="btn btn-outline" style="padding:2px 8px;font-size:12px">Use</button></div></div>\n      </div>\n      <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n        <div style="height:40px;background:linear-gradient(135deg,var(--green-light),#fff);border-bottom:1px solid var(--border-light);padding:6px 8px"><i style="display:block;width:50%;height:5px;border-radius:3px;background:var(--green);opacity:.5"></i><i style="display:block;width:80%;height:4px;border-radius:2px;background:var(--border);margin-top:5px"></i></div>\n        <div style="padding:6px 8px"><div style="font-size:12px;font-weight:600">Blog theme</div><div style="display:flex;align-items:center;justify-content:space-between;margin-top:3px"><span style="font-size:12px;color:var(--text-3)">Blog · ¥ 29</span><button class="btn btn-outline" style="padding:2px 8px;font-size:12px">Use</button></div></div>\n      </div>\n    </div>',
    '<div>\n      <div style="display:flex;gap:8px;margin-bottom:8px">\n        <input class="demo-input" style="flex:1;padding:5px 10px;font-size:12px" placeholder="Search 8 million free materials, try "Summer"">\n        <button class="btn btn-outline" style="padding:4px 12px;font-size:12px">Filter</button>\n      </div>\n      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">\n        <img src="/assets/slide-summer.png" style="width:100%;height:56px;object-fit:cover;border-radius:6px;display:block">\n        <img src="/assets/slide-city.png" style="width:100%;height:56px;object-fit:cover;border-radius:6px;display:block">\n        <img src="/assets/slide-forest.png" style="width:100%;height:56px;object-fit:cover;border-radius:6px;display:block">\n        <img src="/assets/cover-mountain.png" style="width:100%;height:56px;object-fit:cover;border-radius:6px;display:block">\n      </div>\n      <div style="font-size:12px;color:var(--text-3);margin-top:6px">"Summer" related materials 12,408 pieces · Sorted by popularity</div>\n    </div>',
  ],
  prerequisites: ["card", "grid"],
});
