import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "table",
  name: "Table",
  cn: "表格",
  cat: "内容展示",
  tagline: "表格是按行和列展示同一组字段、便于比较多条记录的数据组件",
  desc: "订单、成员和库存可放进表格逐列比较。排序、筛选和分页需明确反馈当前状态；列很多时还要处理小屏和横向滚动。",
  quote: "订单数据堆在一起太乱了，帮我排成表格，一行一条。",
  lessonPractice: {
    title: "客服要比较 50 笔订单的编号、金额、状态和下单时间。哪种展示最合适？",
    options: [
      {
        id: "order-cards",
        label: "每笔订单做成一张卡片，把四个字段上下排列",
        correct: false,
        feedback: "卡片适合浏览单条丰富内容，但字段上下分散后，很难沿同一列快速比较订单。",
      },
      {
        id: "comparison-table",
        label: "一行一笔订单，四个字段按固定列对齐",
        correct: true,
        feedback: "记录结构相同，而且任务是跨记录比较；固定列能让金额、状态和时间快速对齐。",
      },
      {
        id: "detail-description",
        label: "一次只展示一笔订单，用字段名和内容列出详情",
        correct: false,
        feedback: "描述列表适合阅读一条记录；逐笔切换会失去同时比较 50 笔订单的能力。",
      },
    ],
    en: {
      title:
        "Support staff need to compare the ID, amount, status, and date of 50 orders. Which presentation fits best?",
      options: [
        {
          id: "order-cards",
          label: "Use one card per order and stack the four fields vertically",
          correct: false,
          feedback:
            "Cards help browse rich individual items, but vertically scattered fields make cross-order comparison slow.",
        },
        {
          id: "comparison-table",
          label: "Use one order per row and align the four fields in fixed columns",
          correct: true,
          feedback:
            "Every record shares the same fields, and fixed columns make amounts, statuses, and dates easy to compare.",
        },
        {
          id: "detail-description",
          label: "Show one order at a time as a list of field names and values",
          correct: false,
          feedback:
            "A description list is useful for one record, but switching records removes the side-by-side comparison the task needs.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把订单列表整理成表格，一行一笔订单，固定展示编号、金额、状态和时间，保留现有筛选。手机端优先保留关键列，其余信息可横向查看或进入详情。请验证排序后各列仍对应同一订单。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Turn the order list into a table with one order per row and fixed ID, amount, status, and date columns while keeping current filters. Preserve essential columns on mobile and expose the rest by horizontal access or details. Verify rows remain aligned after sorting.",
    },
  },
  references: [
    {
      title: "<table>：表格元素",
      title_en: "<table>: The Table element",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/table",
    },
    {
      title: "Table 表格模式",
      title_en: "Table Pattern",
      source: "WAI-ARIA APG",
      url: "https://www.w3.org/WAI/ARIA/apg/patterns/table/",
    },
  ],
  demo: '<div class="table-demo">\n    <div class="t-row t-head"><span class="t-cell">项目</span><span class="t-cell">状态</span><span class="t-cell">更新</span></div>\n    <div class="t-row"><span class="t-cell">官网改版</span><span class="t-cell"><span class="demo-tag blue">进行中</span></span><span class="t-cell">刚刚</span></div>\n    <div class="t-row"><span class="t-cell">年报设计</span><span class="t-cell"><span class="demo-tag green">已完成</span></span><span class="t-cell">昨天</span></div>\n  </div>',
  demoDetail:
    '<div class="table-demo">\n    <div class="t-row t-head"><span class="t-check"><i class="mk-box on"></i></span><span class="t-cell">项目</span><span class="t-cell">状态</span><span class="t-cell t-sort">更新时间 ↓</span></div>\n    <div class="t-row"><span class="t-check"><i class="mk-box on"></i></span><span class="t-cell">官网改版</span><span class="t-cell"><span class="demo-tag blue">进行中</span></span><span class="t-cell">刚刚</span></div>\n    <div class="t-row"><span class="t-check"><i class="mk-box"></i></span><span class="t-cell">年报设计</span><span class="t-cell"><span class="demo-tag green">已完成</span></span><span class="t-cell">昨天</span></div>\n    <div class="t-row"><span class="t-check"><i class="mk-box"></i></span><span class="t-cell">支付重构</span><span class="t-cell"><span class="demo-tag red">已逾期</span></span><span class="t-cell">3 天前</span></div>\n  </div>',
  use: [
    {
      t: "<b>多行同构数据</b>需要逐列比较，如用户、订单、日志",
      m: "tag-table",
    },
    {
      t: "需要<b>排序、筛选</b>才能快速找到目标数据",
      m: "table-sort",
    },
    {
      t: "每行都要带<b>行内操作</b>：编辑、删除、查看",
      m: "table-actions",
    },
    {
      t: "<b>后台管理页</b>的主体视图，配合搜索和批量操作",
      m: "table-admin",
    },
  ],
  dont: [
    {
      t: "只有<b>少量行和字段</b>：使用 {c:descriptions}",
      m: "table-few",
      bad: true,
    },
    {
      t: "内容是<b>图文混排的信息流</b>：使用 {c:list} 或 {c:card}",
      m: "table-media",
      bad: true,
    },
    {
      t: "手机窄屏直接显示过多列，导致频繁横向滚动",
      m: "table-mobile",
      bad: true,
    },
    {
      t: "只展示层级时用{c:tree}；还要比较多列时再考虑树形表格",
      m: "table-tree",
      bad: true,
    },
  ],
  scenes: ["后台用户管理", "订单列表", "数据报表", "操作日志"],
  sceneUI: [
    '<div>\n      <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">\n        <input class="demo-input" style="width:170px;padding:5px 10px;font-size:12px" placeholder="搜索用户名">\n        <span style="flex:1"></span>\n        <button class="btn btn-outline">导出</button>\n        <button class="btn btn-primary">＋ 新建用户</button>\n      </div>\n      <div class="table-demo" style="max-width:none">\n        <div class="t-row t-head"><span class="t-check"><i class="mk-box"></i></span><span class="t-cell">用户</span><span class="t-cell">角色</span><span class="t-cell">状态</span></div>\n        <div class="t-row"><span class="t-check"><i class="mk-box on"></i></span><span class="t-cell">林小hu</span><span class="t-cell"><span class="demo-tag blue">管理员</span></span><span class="t-cell"><span class="demo-tag green">正常</span></span></div>\n        <div class="t-row"><span class="t-check"><i class="mk-box"></i></span><span class="t-cell">阿油</span><span class="t-cell"><span class="demo-tag gray">成员</span></span><span class="t-cell"><span class="demo-tag red">已禁用</span></span></div>\n      </div>\n    </div>',
    '<div>\n      <div class="demo-tabs" style="max-width:none">\n        <span class="tab active">全部</span><span class="tab">待付款</span><span class="tab">待发货</span><span class="tab">已完成</span>\n      </div>\n      <div class="table-demo" style="max-width:none;border-radius:0 0 8px 8px;border-top:none">\n        <div class="t-row t-head"><span class="t-cell">订单号</span><span class="t-cell">商品</span><span class="t-cell">金额</span><span class="t-cell">状态</span></div>\n        <div class="t-row"><span class="t-cell">2026071801</span><span class="t-cell">无线耳机</span><span class="t-cell">¥ 299.00</span><span class="t-cell"><span class="demo-tag red">待付款</span></span></div>\n        <div class="t-row"><span class="t-cell">2026071796</span><span class="t-cell">机械键盘</span><span class="t-cell">¥ 199.00</span><span class="t-cell"><span class="demo-tag blue">待发货</span></span></div>\n      </div>\n    </div>',
    '<div>\n      <div style="display:flex;align-items:center;margin-bottom:10px">\n        <b style="font-size:14px;flex:1">7 月销售报表</b>\n        <button class="btn btn-outline">导出 Excel</button>\n      </div>\n      <div class="table-demo" style="max-width:none">\n        <div class="t-row t-head"><span class="t-cell">周次</span><span class="t-cell t-sort">销售额 ↓</span><span class="t-cell">订单数</span><span class="t-cell">环比</span></div>\n        <div class="t-row"><span class="t-cell">第 29 周</span><span class="t-cell">¥ 286,400</span><span class="t-cell">3,146</span><span class="t-cell" style="color:var(--green);font-weight:600">↑ 12.5%</span></div>\n        <div class="t-row"><span class="t-cell">第 28 周</span><span class="t-cell">¥ 254,600</span><span class="t-cell">2,903</span><span class="t-cell" style="color:var(--red);font-weight:600">↓ 3.2%</span></div>\n      </div>\n    </div>',
    '<div>\n      <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">\n        <b style="font-size:14px;flex:1">操作日志</b>\n        <span class="custom-select" data-custom-select>\n    <button type="button" class="custom-select-trigger" data-custom-select-trigger\n      aria-haspopup="listbox" aria-expanded="false" style="padding:5px 10px;font-size:12px;min-height:30px">\n      <span class="custom-select-value" data-custom-select-value>全部操作</span>\n      <i class="select-arrow" aria-hidden="true"></i>\n    </button>\n    <span class="custom-select-menu" role="listbox">\n      <button type="button" class="custom-select-option on"\n        role="option" aria-selected="true"\n        data-custom-select-option data-value="全部操作">\n        <span>全部操作</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="新建">\n        <span>新建</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="修改">\n        <span>修改</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="删除">\n        <span>删除</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button>\n    </span>\n  </span>\n      </div>\n      <div class="table-demo compact" style="max-width:none">\n        <div class="t-row t-head"><span class="t-cell">时间</span><span class="t-cell">操作人</span><span class="t-cell">操作</span></div>\n        <div class="t-row"><span class="t-cell">14:32:05</span><span class="t-cell">林小hu</span><span class="t-cell">发布了「官网改版 v2」</span></div>\n        <div class="t-row"><span class="t-cell">14:28:41</span><span class="t-cell">阿油</span><span class="t-cell">删除了文件 旧版首页.sketch</span></div>\n        <div class="t-row"><span class="t-cell">13:56:12</span><span class="t-cell">KK</span><span class="t-cell">修改了成员权限</span></div>\n      </div>\n    </div>',
  ],
  anatomy: {
    demo: '<span class="ap" data-ap="root"><div class="table-demo" style="max-width:360px">\n      <span class="ap" data-ap="head" style="display:block"><div class="t-row t-head"><span class="t-cell">项目</span><span class="t-cell">状态</span><span class="t-cell">负责人</span></div></span>\n      <span class="ap" data-ap="row" style="display:block"><div class="t-row"><span class="ap" data-ap="cell"><span class="t-cell">官网改版</span></span><span class="t-cell"><span class="demo-tag blue">进行中</span></span><span class="t-cell">林小hu</span></div></span>\n    </div></span>',
    parts: [
      {
        key: "root",
        cn: "表格",
        en: "Table",
        desc: "整张表：一个表头 + 若干数据行",
        desc_en: "The entire table: a header + several data rows",
      },
      {
        key: "head",
        cn: "表头",
        en: "Header",
        desc: "说明每列含义，排序入口也在这",
        desc_en: "Explains each column; sort controls usually go here too",
      },
      {
        key: "row",
        cn: "数据行",
        en: "Row",
        desc: "一行就是一条记录",
        desc_en: "One row per record",
      },
      {
        key: "cell",
        cn: "单元格",
        en: "Cell",
        desc: "行列交叉的最小格子，内容要克制",
        desc_en: "The smallest unit where a row and column meet; keep its content concise",
      },
    ],
    demo_en:
      '<span class="ap" data-ap="root"><div class="table-demo" style="max-width:360px">\n      <span class="ap" data-ap="head" style="display:block"><div class="t-row t-head"><span class="t-cell">Project</span><span class="t-cell">Status</span><span class="t-cell">Owner</span></div></span>\n      <span class="ap" data-ap="row" style="display:block"><div class="t-row"><span class="ap" data-ap="cell"><span class="t-cell">Website refresh</span></span><span class="t-cell"><span class="demo-tag blue">In progress</span></span><span class="t-cell">Alex Chen</span></div></span>\n    </div></span>',
  },
  variants: [
    {
      cn: "基础表格",
      en: "Basic",
      demo: '<div class="table-demo" style="max-width:260px">\n      <div class="t-row t-head"><span class="t-cell">名称</span><span class="t-cell">库存</span></div>\n      <div class="t-row"><span class="t-cell">键盘</span><span class="t-cell">210</span></div>\n      <div class="t-row"><span class="t-cell">鼠标</span><span class="t-cell">86</span></div></div>',
      when: "数据量不大、没有特殊需求时的默认选择",
      when_en: "Use this for a modest amount of data with no special requirements",
      demo_en:
        '<div class="table-demo" style="max-width:260px">\n      <div class="t-row t-head"><span class="t-cell">Name</span><span class="t-cell">Inventory</span></div>\n      <div class="t-row"><span class="t-cell">Keyboard</span><span class="t-cell">210</span></div>\n      <div class="t-row"><span class="t-cell">Mouse</span><span class="t-cell">86</span></div></div>',
    },
    {
      cn: "斑马纹",
      en: "Striped",
      demo: '<div class="table-demo striped" style="max-width:260px">\n      <div class="t-row t-head"><span class="t-cell">名称</span><span class="t-cell">库存</span></div>\n      <div class="t-row"><span class="t-cell">键盘</span><span class="t-cell">210</span></div>\n      <div class="t-row"><span class="t-cell">鼠标</span><span class="t-cell">86</span></div></div>',
      when: "行数较多时，使用条纹帮助区分相邻行",
      when_en: "When there are many rows, use stripes to help differentiate between adjacent rows",
      demo_en:
        '<div class="table-demo striped" style="max-width:260px">\n      <div class="t-row t-head"><span class="t-cell">Name</span><span class="t-cell">Inventory</span></div>\n      <div class="t-row"><span class="t-cell">Keyboard</span><span class="t-cell">210</span></div>\n      <div class="t-row"><span class="t-cell">Mouse</span><span class="t-cell">86</span></div></div>',
    },
    {
      cn: "紧凑",
      en: "Compact",
      demo: '<div class="table-demo compact" style="max-width:260px">\n      <div class="t-row t-head"><span class="t-cell">名称</span><span class="t-cell">库存</span></div>\n      <div class="t-row"><span class="t-cell">键盘</span><span class="t-cell">210</span></div>\n      <div class="t-row"><span class="t-cell">鼠标</span><span class="t-cell">86</span></div>\n      <div class="t-row"><span class="t-cell">显示器</span><span class="t-cell">42</span></div></div>',
      when: "一屏要塞进更多行的密集后台场景",
      when_en: "For dense admin tables that fit more rows on screen",
      demo_en:
        '<div class="table-demo compact" style="max-width:260px">\n      <div class="t-row t-head"><span class="t-cell">Name</span><span class="t-cell">Inventory</span></div>\n      <div class="t-row"><span class="t-cell">Keyboard</span><span class="t-cell">210</span></div>\n      <div class="t-row"><span class="t-cell">Mouse</span><span class="t-cell">86</span></div>\n      <div class="t-row"><span class="t-cell">Display</span><span class="t-cell">42</span></div></div>',
    },
    {
      cn: "带排序",
      en: "Sortable",
      demo: '<div class="table-demo" style="max-width:260px">\n      <div class="t-row t-head"><span class="t-cell">名称</span><span class="t-cell t-sort">价格 ↑</span></div>\n      <div class="t-row"><span class="t-cell">键盘</span><span class="t-cell">¥99</span></div>\n      <div class="t-row"><span class="t-cell">鼠标</span><span class="t-cell">¥199</span></div></div>',
      when: "用户需要按某列大小快速找目标时",
      when_en: "When people need to sort by a column to find an item quickly",
      demo_en:
        '<div class="table-demo" style="max-width:260px">\n      <div class="t-row t-head"><span class="t-cell">Name</span><span class="t-cell t-sort">Price ↑</span></div>\n      <div class="t-row"><span class="t-cell">Keyboard</span><span class="t-cell">¥99</span></div>\n      <div class="t-row"><span class="t-cell">Mouse</span><span class="t-cell">¥199</span></div></div>',
    },
  ],
  en: {
    quote: "This order data is a mess. Lay it out in a table with one order per row.",
    tagline: "Compare many records across the same columns",
    desc: "Tables suit orders, members, inventory, and other records that share the same fields. Sorting, filtering, and pagination each need deliberate behavior. When there are many columns, plan for smaller screens, horizontal scrolling, and clear header relationships.",
    scenes: ["Order management", "Member list", "Inventory", "Analytics report"],
    demo: '<div class="table-demo">\n    <div class="t-row t-head"><span class="t-cell">Project</span><span class="t-cell">Status</span><span class="t-cell">Update</span></div>\n    <div class="t-row"><span class="t-cell">Website refresh</span><span class="t-cell"><span class="demo-tag blue">In progress</span></span><span class="t-cell">Just now</span></div>\n    <div class="t-row"><span class="t-cell">Annual report design</span><span class="t-cell"><span class="demo-tag green">Completed</span></span><span class="t-cell">Yesterday</span></div>\n  </div>',
    demoDetail:
      '<div class="table-demo">\n    <div class="t-row t-head"><span class="t-check"><i class="mk-box on"></i></span><span class="t-cell">Project</span><span class="t-cell">Status</span><span class="t-cell t-sort">Last updated ↓</span></div>\n    <div class="t-row"><span class="t-check"><i class="mk-box on"></i></span><span class="t-cell">Website refresh</span><span class="t-cell"><span class="demo-tag blue">In progress</span></span><span class="t-cell">Just now</span></div>\n    <div class="t-row"><span class="t-check"><i class="mk-box"></i></span><span class="t-cell">Annual report design</span><span class="t-cell"><span class="demo-tag green">Completed</span></span><span class="t-cell">Yesterday</span></div>\n    <div class="t-row"><span class="t-check"><i class="mk-box"></i></span><span class="t-cell">Payment flow rebuild</span><span class="t-cell"><span class="demo-tag red">Overdue</span></span><span class="t-cell">3 days ago</span></div>\n  </div>',
    sceneUI: [
      '<div>\n      <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">\n        <input class="demo-input" style="width:170px;padding:5px 10px;font-size:12px" placeholder="Search username">\n        <span style="flex:1"></span>\n        <button class="btn btn-outline">Export</button>\n        <button class="btn btn-primary">＋New user</button>\n      </div>\n      <div class="table-demo" style="max-width:none">\n        <div class="t-row t-head"><span class="t-check"><i class="mk-box"></i></span><span class="t-cell">User</span><span class="t-cell">Role</span><span class="t-cell">Status</span></div>\n        <div class="t-row"><span class="t-check"><i class="mk-box on"></i></span><span class="t-cell">Alex Chen</span><span class="t-cell"><span class="demo-tag blue">Administrator</span></span><span class="t-cell"><span class="demo-tag green">Active</span></span></div>\n        <div class="t-row"><span class="t-check"><i class="mk-box"></i></span><span class="t-cell">Maya Lee</span><span class="t-cell"><span class="demo-tag gray">Member</span></span><span class="t-cell"><span class="demo-tag red">Disabled</span></span></div>\n      </div>\n    </div>',
      '<div>\n      <div class="demo-tabs" style="max-width:none">\n        <span class="tab active">All</span><span class="tab">Pending payment</span><span class="tab">Pending shipment</span><span class="tab">Completed</span>\n      </div>\n      <div class="table-demo" style="max-width:none;border-radius:0 0 8px 8px;border-top:none">\n        <div class="t-row t-head"><span class="t-cell">Order number</span><span class="t-cell">Product</span><span class="t-cell">Amount</span><span class="t-cell">Status</span></div>\n        <div class="t-row"><span class="t-cell">2026071801</span><span class="t-cell">Wireless headphones</span><span class="t-cell">¥ 299.00</span><span class="t-cell"><span class="demo-tag red">Pending payment</span></span></div>\n        <div class="t-row"><span class="t-cell">2026071796</span><span class="t-cell">Mechanical keyboard</span><span class="t-cell">¥ 199.00</span><span class="t-cell"><span class="demo-tag blue">To be shipped</span></span></div>\n      </div>\n    </div>',
      '<div>\n      <div style="display:flex;align-items:center;margin-bottom:10px">\n        <b style="font-size:14px;flex:1">July Sales Report</b>\n        <button class="btn btn-outline">Export to Excel</button>\n      </div>\n      <div class="table-demo" style="max-width:none">\n        <div class="t-row t-head"><span class="t-cell">Weekly</span><span class="t-cell t-sort">Sales ↓</span><span class="t-cell">Number of orders</span><span class="t-cell">Change</span></div>\n        <div class="t-row"><span class="t-cell">Week 29</span><span class="t-cell">¥ 286,400</span><span class="t-cell">3,146</span><span class="t-cell" style="color:var(--green);font-weight:600">↑ 12.5%</span></div>\n        <div class="t-row"><span class="t-cell">Week 28</span><span class="t-cell">¥ 254,600</span><span class="t-cell">2,903</span><span class="t-cell" style="color:var(--red);font-weight:600">↓ 3.2%</span></div>\n      </div>\n    </div>',
      '<div>\n      <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">\n        <b style="font-size:14px;flex:1">Activity log</b>\n        <span class="custom-select" data-custom-select>\n    <button type="button" class="custom-select-trigger" data-custom-select-trigger\n      aria-haspopup="listbox" aria-expanded="false" style="padding:5px 10px;font-size:12px;min-height:30px">\n      <span class="custom-select-value" data-custom-select-value>All activity</span>\n      <i class="select-arrow" aria-hidden="true"></i>\n    </button>\n    <span class="custom-select-menu" role="listbox">\n      <button type="button" class="custom-select-option on"\n        role="option" aria-selected="true"\n        data-custom-select-option data-value="All activity">\n        <span>All activity</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="Created">\n        <span>Created</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="Updated">\n        <span>Updated</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="Deleted">\n        <span>Deleted</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button>\n    </span>\n  </span>\n      </div>\n      <div class="table-demo compact" style="max-width:none">\n        <div class="t-row t-head"><span class="t-cell">Time</span><span class="t-cell">Team member</span><span class="t-cell">Activity</span></div>\n        <div class="t-row"><span class="t-cell">14:32:05</span><span class="t-cell">Alex Chen</span><span class="t-cell">Published "Website Refresh v2"</span></div>\n        <div class="t-row"><span class="t-cell">14:28:41</span><span class="t-cell">Maya Lee</span><span class="t-cell">Deleted "Old Homepage.sketch"</span></div>\n        <div class="t-row"><span class="t-cell">13:56:12</span><span class="t-cell">KK</span><span class="t-cell">Updated member permissions</span></div>\n      </div>\n    </div>',
    ],
    variants: [
      {
        when: "Use this for a modest amount of data with no special requirements",
        demo: '<div class="table-demo" style="max-width:260px">\n      <div class="t-row t-head"><span class="t-cell">Name</span><span class="t-cell">Inventory</span></div>\n      <div class="t-row"><span class="t-cell">Keyboard</span><span class="t-cell">210</span></div>\n      <div class="t-row"><span class="t-cell">Mouse</span><span class="t-cell">86</span></div></div>',
      },
      {
        when: "When there are many rows, use stripes to help differentiate between adjacent rows",
        demo: '<div class="table-demo striped" style="max-width:260px">\n      <div class="t-row t-head"><span class="t-cell">Name</span><span class="t-cell">Inventory</span></div>\n      <div class="t-row"><span class="t-cell">Keyboard</span><span class="t-cell">210</span></div>\n      <div class="t-row"><span class="t-cell">Mouse</span><span class="t-cell">86</span></div></div>',
      },
      {
        when: "For dense admin tables that fit more rows on screen",
        demo: '<div class="table-demo compact" style="max-width:260px">\n      <div class="t-row t-head"><span class="t-cell">Name</span><span class="t-cell">Inventory</span></div>\n      <div class="t-row"><span class="t-cell">Keyboard</span><span class="t-cell">210</span></div>\n      <div class="t-row"><span class="t-cell">Mouse</span><span class="t-cell">86</span></div>\n      <div class="t-row"><span class="t-cell">Display</span><span class="t-cell">42</span></div></div>',
      },
      {
        when: "When people need to sort by a column to find an item quickly",
        demo: '<div class="table-demo" style="max-width:260px">\n      <div class="t-row t-head"><span class="t-cell">Name</span><span class="t-cell t-sort">Price ↑</span></div>\n      <div class="t-row"><span class="t-cell">Keyboard</span><span class="t-cell">¥99</span></div>\n      <div class="t-row"><span class="t-cell">Mouse</span><span class="t-cell">¥199</span></div></div>',
      },
    ],
    use: [
      {
        t: "Compare records field by field",
        m: "tag-table",
      },
      {
        t: "Sort and filter structured data",
        m: "table-sort",
      },
      {
        t: "Select several rows for a bulk action",
        m: "table-actions",
      },
      {
        t: "Review dense operational information",
        m: "table-admin",
      },
    ],
    dont: [
      {
        t: "Use a table for content that has no shared columns",
        m: "table-few",
        bad: true,
      },
      {
        t: "Put every possible field on screen at once",
        m: "table-media",
        bad: true,
      },
      {
        t: "Show too many columns unchanged on a narrow phone",
        m: "table-mobile",
        bad: true,
      },
      {
        t: "Use a tree when the task is really comparing several fields",
        m: "table-tree",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div>\n      <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">\n        <input class="demo-input" style="width:170px;padding:5px 10px;font-size:12px" placeholder="Search username">\n        <span style="flex:1"></span>\n        <button class="btn btn-outline">Export</button>\n        <button class="btn btn-primary">＋New user</button>\n      </div>\n      <div class="table-demo" style="max-width:none">\n        <div class="t-row t-head"><span class="t-check"><i class="mk-box"></i></span><span class="t-cell">User</span><span class="t-cell">Role</span><span class="t-cell">Status</span></div>\n        <div class="t-row"><span class="t-check"><i class="mk-box on"></i></span><span class="t-cell">Alex Chen</span><span class="t-cell"><span class="demo-tag blue">Administrator</span></span><span class="t-cell"><span class="demo-tag green">Active</span></span></div>\n        <div class="t-row"><span class="t-check"><i class="mk-box"></i></span><span class="t-cell">Maya Lee</span><span class="t-cell"><span class="demo-tag gray">Member</span></span><span class="t-cell"><span class="demo-tag red">Disabled</span></span></div>\n      </div>\n    </div>',
    '<div>\n      <div class="demo-tabs" style="max-width:none">\n        <span class="tab active">All</span><span class="tab">Pending payment</span><span class="tab">Pending shipment</span><span class="tab">Completed</span>\n      </div>\n      <div class="table-demo" style="max-width:none;border-radius:0 0 8px 8px;border-top:none">\n        <div class="t-row t-head"><span class="t-cell">Order number</span><span class="t-cell">Product</span><span class="t-cell">Amount</span><span class="t-cell">Status</span></div>\n        <div class="t-row"><span class="t-cell">2026071801</span><span class="t-cell">Wireless headphones</span><span class="t-cell">¥ 299.00</span><span class="t-cell"><span class="demo-tag red">Pending payment</span></span></div>\n        <div class="t-row"><span class="t-cell">2026071796</span><span class="t-cell">Mechanical keyboard</span><span class="t-cell">¥ 199.00</span><span class="t-cell"><span class="demo-tag blue">To be shipped</span></span></div>\n      </div>\n    </div>',
    '<div>\n      <div style="display:flex;align-items:center;margin-bottom:10px">\n        <b style="font-size:14px;flex:1">July Sales Report</b>\n        <button class="btn btn-outline">Export to Excel</button>\n      </div>\n      <div class="table-demo" style="max-width:none">\n        <div class="t-row t-head"><span class="t-cell">Weekly</span><span class="t-cell t-sort">Sales ↓</span><span class="t-cell">Number of orders</span><span class="t-cell">Change</span></div>\n        <div class="t-row"><span class="t-cell">Week 29</span><span class="t-cell">¥ 286,400</span><span class="t-cell">3,146</span><span class="t-cell" style="color:var(--green);font-weight:600">↑ 12.5%</span></div>\n        <div class="t-row"><span class="t-cell">Week 28</span><span class="t-cell">¥ 254,600</span><span class="t-cell">2,903</span><span class="t-cell" style="color:var(--red);font-weight:600">↓ 3.2%</span></div>\n      </div>\n    </div>',
    '<div>\n      <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">\n        <b style="font-size:14px;flex:1">Activity log</b>\n        <span class="custom-select" data-custom-select>\n    <button type="button" class="custom-select-trigger" data-custom-select-trigger\n      aria-haspopup="listbox" aria-expanded="false" style="padding:5px 10px;font-size:12px;min-height:30px">\n      <span class="custom-select-value" data-custom-select-value>All activity</span>\n      <i class="select-arrow" aria-hidden="true"></i>\n    </button>\n    <span class="custom-select-menu" role="listbox">\n      <button type="button" class="custom-select-option on"\n        role="option" aria-selected="true"\n        data-custom-select-option data-value="All activity">\n        <span>All activity</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="Created">\n        <span>Created</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="Updated">\n        <span>Updated</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="Deleted">\n        <span>Deleted</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button>\n    </span>\n  </span>\n      </div>\n      <div class="table-demo compact" style="max-width:none">\n        <div class="t-row t-head"><span class="t-cell">Time</span><span class="t-cell">Team member</span><span class="t-cell">Activity</span></div>\n        <div class="t-row"><span class="t-cell">14:32:05</span><span class="t-cell">Alex Chen</span><span class="t-cell">Published "Website Refresh v2"</span></div>\n        <div class="t-row"><span class="t-cell">14:28:41</span><span class="t-cell">Maya Lee</span><span class="t-cell">Deleted "Old Homepage.sketch"</span></div>\n        <div class="t-row"><span class="t-cell">13:56:12</span><span class="t-cell">KK</span><span class="t-cell">Updated member permissions</span></div>\n      </div>\n    </div>',
  ],
});
