import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "pagination",
  name: "Pagination",
  cn: "分页",
  cat: "导航",
  tagline: "分页是把大量结果分成多个可定位页面浏览的导航组件",
  desc: "订单列表可每页显示 20 条并让用户跳到第 5 页。应显示当前页和总量并同步到网址；连续浏览的信息流可考虑加载更多。",
  quote: "内容太多一页放不下，底下加上 1、2、3 翻页。",
  lessonPractice: {
    title:
      "审计日志有几万条，用户需要分享“错误日志第 4 页”，回来后还要保持筛选条件。怎样浏览更合适？",
    options: [
      {
        id: "stable-pages",
        label: "使用分页，并把页码和筛选条件同步到网址",
        correct: true,
        feedback: "稳定页码适合定位和返回大量记录；写入网址后，同一筛选结果还能分享和复现。",
      },
      {
        id: "endless-feed",
        label: "持续自动加载更多，不记录用户已经滚到的位置",
        correct: false,
        feedback: "连续加载适合随意浏览，但很难准确分享第 4 页，也不利于返回原来的日志位置。",
      },
      {
        id: "category-tabs",
        label: "把每 20 条日志做成一个标签页，并按数字命名",
        correct: false,
        feedback: "标签页用于少量并列类别，不是大量结果的页码；数量增长后会迅速挤满导航。",
      },
    ],
    en: {
      title:
        "An audit log has tens of thousands of entries. People must share 'error logs, page 4' and return with filters preserved. Which browsing pattern fits?",
      options: [
        {
          id: "stable-pages",
          label: "Use pagination and keep the page number and filters in the URL",
          correct: true,
          feedback:
            "Stable pages support precise return and sharing, while URL parameters reproduce the same filtered result.",
        },
        {
          id: "endless-feed",
          label: "Load entries continuously without recording the current position",
          correct: false,
          feedback:
            "Continuous loading supports casual browsing but makes page 4 difficult to share or revisit precisely.",
        },
        {
          id: "category-tabs",
          label: "Turn each group of 20 logs into a numerically named tab",
          correct: false,
          feedback:
            "Tabs represent a small set of peer categories, not thousands of sequential result pages.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请给审计日志增加分页，把页码和筛选条件同步到网址。切页时保留筛选，刷新、返回和复制链接后都能恢复同一结果。请验证第一页、中间页、最后一页以及没有结果的情况。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add pagination to the audit log and keep page number and filters in the URL. Preserve filters across page changes and restore the same result after refresh, back navigation, or sharing. Verify the first, middle, last, and empty pages.",
    },
  },
  demo: '<div class="pg-live">\n    <input type="radio" name="pgl" id="pg-p1" checked>\n    <input type="radio" name="pgl" id="pg-p2">\n    <input type="radio" name="pgl" id="pg-p3">\n    <div class="pg-ctl">\n      <span class="pagination-item">‹</span>\n      <label class="pagination-item" for="pg-p1">1</label>\n      <label class="pagination-item" for="pg-p2">2</label>\n      <label class="pagination-item" for="pg-p3">3</label>\n      <span class="pagination-ellipsis">…</span>\n      <span class="pagination-item">10</span>\n      <span class="pagination-item">›</span>\n    </div>\n    <div class="pg-panes">\n      <div class="pg-pane pg-pane-1"><i style="width:92%"></i><i style="width:68%"></i><i style="width:84%"></i></div>\n      <div class="pg-pane pg-pane-2"><i style="width:76%"></i><i style="width:95%"></i><i style="width:60%"></i></div>\n      <div class="pg-pane pg-pane-3"><i style="width:88%"></i><i style="width:64%"></i><i style="width:79%"></i></div>\n    </div>\n  </div>',
  use: [
    {
      t: "<b>长表格 / 订单列表</b>，一页一页翻着看",
      m: "pagination-table",
    },
    {
      t: "搜索结果<b>成百上千条</b>，按页消化",
      m: "pagination-search",
    },
    {
      t: "需要<b>记住位置</b>，下次还能翻回来",
      m: "pagination-mark",
    },
    {
      t: "数据量大，<b>按页加载</b>减轻前后端压力",
      m: "pagination-load",
    },
  ],
  dont: [
    {
      t: "内容只有<b>一页</b>：无需显示分页控件",
      m: "pagination-one",
      bad: true,
    },
    {
      t: "信息流需要<b>连续浏览</b>：可使用无限加载或“加载更多”",
      m: "pagination-feed",
      bad: true,
    },
    {
      t: "几百页页码<b>全部铺开</b>不加省略号",
      m: "pagination-mess",
      bad: true,
    },
    {
      t: "只是在同页切换<b>几个分类</b>：使用 {c:tabs}",
      m: "pagination-as-tabs",
      bad: true,
    },
  ],
  scenes: ["订单列表翻页", "搜索结果浏览", "数据表格按页加载", "博客文章列表"],
  sceneUI: [
    '<div style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <b style="font-size:13px">全部订单</b>\n      <div style="display:flex;align-items:center;gap:8px;padding:7px 0;margin-top:6px;border-top:1px solid var(--border-light);font-size:12px"><span style="color:var(--text-3)">#20260718</span><span style="flex:1">无线降噪耳机</span><span class="demo-tag gray">已完成</span><b>¥899</b></div>\n      <div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px solid var(--border-light);font-size:12px"><span style="color:var(--text-3)">#20260717</span><span style="flex:1">机械键盘 87 键</span><span class="demo-tag blue">配送中</span><b>¥329</b></div>\n      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">\n        <span style="font-size:12px;color:var(--text-3)">共 128 条</span>\n        <div class="pg-sc"><span>‹</span><span class="on">1</span><span>2</span><span>3</span><span class="ell">…</span><span>13</span><span>›</span></div>\n      </div>\n    </div>',
    '<div style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <input class="demo-input" style="width:100%;margin-bottom:8px;font-size:12px" value="无线耳机">\n      <div style="font-size:12px;color:var(--text-3);margin-bottom:6px">找到约 <b style="color:var(--text)">2,431</b> 条结果（0.32 秒）</div>\n      <div style="padding:6px 0;border-top:1px solid var(--border-light)"><div style="font-size:12px;color:var(--brand)">2026 年最值得买的十款无线耳机</div><i class="mk-line" style="width:72%;margin-top:5px"></i></div>\n      <div style="padding:6px 0;border-top:1px solid var(--border-light)"><div style="font-size:12px;color:var(--brand)">降噪耳机怎么选？看懂这三个参数</div><i class="mk-line" style="width:64%;margin-top:5px"></i></div>\n      <div style="display:flex;justify-content:center;margin-top:8px"><div class="pg-sc"><span>‹</span><span>1</span><span class="on">2</span><span>3</span><span class="ell">…</span><span>122</span><span>›</span></div></div>\n    </div>',
    '<div style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <div style="display:flex;font-size:12px;color:var(--text-3);padding-bottom:6px"><span style="flex:2">成员</span><span style="flex:1">角色</span><span style="flex:1">状态</span></div>\n      <div style="display:flex;align-items:center;padding:7px 0;border-top:1px solid var(--border-light);font-size:12px"><span style="flex:2">林小狐</span><span style="flex:1;color:var(--text-2)">管理员</span><span style="flex:1"><span class="demo-tag green">在线</span></span></div>\n      <div style="display:flex;align-items:center;padding:7px 0;border-top:1px solid var(--border-light);font-size:12px"><span style="flex:2">陈一</span><span style="flex:1;color:var(--text-2)">编辑</span><span style="flex:1"><span class="demo-tag gray">离线</span></span></div>\n      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">\n        <span style="font-size:12px;color:var(--text-3)">每页 20 条 · 共 342 条</span>\n        <div class="pg-sc"><span>‹</span><span>1</span><span class="on">2</span><span>3</span><span class="ell">…</span><span>18</span><span>›</span></div>\n      </div>\n    </div>',
    '<div style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <div style="display:flex;gap:10px;align-items:center;padding-bottom:7px">\n        <img src="/assets/cover-mountain.png" style="width:56px;height:38px;border-radius:6px;object-fit:cover;flex:none" alt="">\n        <div style="flex:1;min-width:0"><b style="font-size:12px">山系生活：周末徒步装备清单</b><div style="font-size:12px;color:var(--text-3)">阅读 3.2k · 3 天前</div></div>\n      </div>\n      <div style="display:flex;gap:10px;align-items:center;padding:7px 0;border-top:1px solid var(--border-light)">\n        <img src="/assets/cover-workspace.png" style="width:56px;height:38px;border-radius:6px;object-fit:cover;flex:none" alt="">\n        <div style="flex:1;min-width:0"><b style="font-size:12px">我的极简工作台搭建记录</b><div style="font-size:12px;color:var(--text-3)">阅读 1.8k · 上周</div></div>\n      </div>\n      <div style="display:flex;justify-content:center;margin-top:8px"><div class="pg-sc"><span>‹</span><span>1</span><span class="on">2</span><span>3</span><span>›</span></div></div>\n    </div>',
  ],
  anatomy: {
    demo: '<div class="pagination-demo">\n      <span class="ap" data-ap="pager"><span class="pagination-item">‹</span></span>\n      <span class="pagination-item">1</span>\n      <span class="ap" data-ap="page"><span class="pagination-item on">2</span></span>\n      <span class="ap" data-ap="ellipsis"><span class="pagination-ellipsis">…</span></span>\n      <span class="pagination-item">10</span>\n      <span class="pagination-item">›</span>\n    </div>',
    parts: [
      {
        key: "pager",
        cn: "翻页按钮",
        en: "Prev / Next",
        desc: "‹ › 前后翻页，翻到顶会置灰",
        desc_en: "‹ › Turn the page back and forth, it will be grayed out when you turn to the top",
      },
      {
        key: "page",
        cn: "页码",
        en: "PageItem",
        desc: "当前页高亮，点击直达对应页",
        desc_en: "The current page is highlighted, click to go directly to the corresponding page",
      },
      {
        key: "ellipsis",
        cn: "省略号",
        en: "Ellipsis",
        desc: "页数太多时折叠中间的页码",
        desc_en: "Collapse the middle page number when there are too many pages",
      },
    ],
    demo_en:
      '<div class="pagination-demo">\n      <span class="ap" data-ap="pager"><span class="pagination-item">‹</span></span>\n      <span class="pagination-item">1</span>\n      <span class="ap" data-ap="page"><span class="pagination-item on">2</span></span>\n      <span class="ap" data-ap="ellipsis"><span class="pagination-ellipsis">…</span></span>\n      <span class="pagination-item">10</span>\n      <span class="pagination-item">›</span>\n    </div>',
  },
  variants: [
    {
      cn: "基础分页",
      en: "Basic",
      demo: '<div class="pagination-demo"><span class="pagination-item">‹</span><span class="pagination-item on">1</span><span class="pagination-item">2</span><span class="pagination-item">3</span><span class="pagination-ellipsis">…</span><span class="pagination-item">10</span><span class="pagination-item">›</span></div>',
      when: "页数多、需要直接跳到某一页",
      when_en: "There are many pages and you need to jump directly to a certain page",
      demo_en:
        '<div class="pagination-demo"><span class="pagination-item">‹</span><span class="pagination-item on">1</span><span class="pagination-item">2</span><span class="pagination-item">3</span><span class="pagination-ellipsis">…</span><span class="pagination-item">10</span><span class="pagination-item">›</span></div>',
    },
    {
      cn: "简洁分页",
      en: "Simple",
      demo: '<div class="pagination-demo"><span class="pagination-item">‹</span><span class="pagination-simple">3 / 12</span><span class="pagination-item">›</span></div>',
      when: "空间有限且只需前后翻页时",
      when_en: "When space is limited and you only need to turn pages forward and backward",
      demo_en:
        '<div class="pagination-demo"><span class="pagination-item">‹</span><span class="pagination-simple">3 / 12</span><span class="pagination-item">›</span></div>',
    },
    {
      cn: "迷你分页",
      en: "Mini",
      demo: '<div class="pagination-demo mini"><span class="pagination-item">‹</span><span class="pagination-item on">1</span><span class="pagination-item">2</span><span class="pagination-item">3</span><span class="pagination-item">›</span></div>',
      when: "弹窗、小卡片里地方很小的分页",
      when_en: "Pop-up windows and small pagination in small cards",
      demo_en:
        '<div class="pagination-demo mini"><span class="pagination-item">‹</span><span class="pagination-item on">1</span><span class="pagination-item">2</span><span class="pagination-item">3</span><span class="pagination-item">›</span></div>',
    },
  ],
  en: {
    quote: "There are too many items for one page. Add page numbers at the bottom.",
    tagline: "Move through a large result set in separate pages",
    desc: "Pagination breaks a long result set into stable pages and works well when people need to return to a position or compare totals. Keep filters and sorting when the page changes. For a casual content feed, loading more items may feel more natural.",
    scenes: ["Order table", "Search results", "Article archive", "Member directory"],
    sceneUI: [
      '<div style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <b style="font-size:13px">All orders</b>\n      <div style="display:flex;align-items:center;gap:8px;padding:7px 0;margin-top:6px;border-top:1px solid var(--border-light);font-size:12px"><span style="color:var(--text-3)">#20260718</span><span style="flex:1">Wireless noise-canceling headphones</span><span class="demo-tag gray">Completed</span><b>¥899</b></div>\n      <div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px solid var(--border-light);font-size:12px"><span style="color:var(--text-3)">#20260717</span><span style="flex:1">Mechanical keyboard 87 keys</span><span class="demo-tag blue">Delivery</span><b>¥329</b></div>\n      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">\n        <span style="font-size:12px;color:var(--text-3)">128 items in total</span>\n        <div class="pg-sc"><span>‹</span><span class="on">1</span><span>2</span><span>3</span><span class="ell">…</span><span>13</span><span>›</span></div>\n      </div>\n    </div>',
      '<div style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <input class="demo-input" style="width:100%;margin-bottom:8px;font-size:12px" value="Wireless headphones">\n      <div style="font-size:12px;color:var(--text-3);margin-bottom:6px">About <b style="color:var(--text)">2,431</b> results found (0.32 seconds)</div>\n      <div style="padding:6px 0;border-top:1px solid var(--border-light)"><div style="font-size:12px;color:var(--brand)">The ten most worth buying wireless headphones in 2026</div><i class="mk-line" style="width:72%;margin-top:5px"></i></div>\n      <div style="padding:6px 0;border-top:1px solid var(--border-light)"><div style="font-size:12px;color:var(--brand)">How to choose noise-canceling headphones? Understand these three parameters</div><i class="mk-line" style="width:64%;margin-top:5px"></i></div>\n      <div style="display:flex;justify-content:center;margin-top:8px"><div class="pg-sc"><span>‹</span><span>1</span><span class="on">2</span><span>3</span><span class="ell">…</span><span>122</span><span>›</span></div></div>\n    </div>',
      '<div style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <div style="display:flex;font-size:12px;color:var(--text-3);padding-bottom:6px"><span style="flex:2">Member</span><span style="flex:1">Role</span><span style="flex:1">Status</span></div>\n      <div style="display:flex;align-items:center;padding:7px 0;border-top:1px solid var(--border-light);font-size:12px"><span style="flex:2">Alex Chen</span><span style="flex:1;color:var(--text-2)">Administrator</span><span style="flex:1"><span class="demo-tag green">Online</span></span></div>\n      <div style="display:flex;align-items:center;padding:7px 0;border-top:1px solid var(--border-light);font-size:12px"><span style="flex:2">Chen Yi</span><span style="flex:1;color:var(--text-2)">Edit</span><span style="flex:1"><span class="demo-tag gray">Offline</span></span></div>\n      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">\n        <span style="font-size:12px;color:var(--text-3)">20 items per page · 342 items in total</span>\n        <div class="pg-sc"><span>‹</span><span>1</span><span class="on">2</span><span>3</span><span class="ell">…</span><span>18</span><span>›</span></div>\n      </div>\n    </div>',
      '<div style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <div style="display:flex;gap:10px;align-items:center;padding-bottom:7px">\n        <img src="/assets/cover-mountain.png" style="width:56px;height:38px;border-radius:6px;object-fit:cover;flex:none" alt="">\n        <div style="flex:1;min-width:0"><b style="font-size:12px">Mountain Life: Weekend Hiking Equipment List</b><div style="font-size:12px;color:var(--text-3)">Read 3.2k · 3 days ago</div></div>\n      </div>\n      <div style="display:flex;gap:10px;align-items:center;padding:7px 0;border-top:1px solid var(--border-light)">\n        <img src="/assets/cover-workspace.png" style="width:56px;height:38px;border-radius:6px;object-fit:cover;flex:none" alt="">\n        <div style="flex:1;min-width:0"><b style="font-size:12px">My minimalist workbench construction record</b><div style="font-size:12px;color:var(--text-3)">Read 1.8k · Last week</div></div>\n      </div>\n      <div style="display:flex;justify-content:center;margin-top:8px"><div class="pg-sc"><span>‹</span><span>1</span><span class="on">2</span><span>3</span><span>›</span></div></div>\n    </div>',
    ],
    variants: [
      {
        when: "There are many pages and you need to jump directly to a certain page",
        demo: '<div class="pagination-demo"><span class="pagination-item">‹</span><span class="pagination-item on">1</span><span class="pagination-item">2</span><span class="pagination-item">3</span><span class="pagination-ellipsis">…</span><span class="pagination-item">10</span><span class="pagination-item">›</span></div>',
      },
      {
        when: "When space is limited and you only need to turn pages forward and backward",
        demo: '<div class="pagination-demo"><span class="pagination-item">‹</span><span class="pagination-simple">3 / 12</span><span class="pagination-item">›</span></div>',
      },
      {
        when: "Pop-up windows and small pagination in small cards",
        demo: '<div class="pagination-demo mini"><span class="pagination-item">‹</span><span class="pagination-item on">1</span><span class="pagination-item">2</span><span class="pagination-item">3</span><span class="pagination-item">›</span></div>',
      },
    ],
    use: [
      {
        t: "Search results",
        m: "pagination-table",
      },
      {
        t: "Admin tables",
        m: "pagination-search",
      },
      {
        t: "A stable archive",
        m: "pagination-mark",
      },
      {
        t: "Data where total pages and position matter",
        m: "pagination-load",
      },
    ],
    dont: [
      {
        t: "Reset filters whenever the page changes",
        m: "pagination-one",
        bad: true,
      },
      {
        t: "Use tiny page links that are hard to select",
        m: "pagination-feed",
        bad: true,
      },
      {
        t: "Show page numbers when the total is unknown",
        m: "pagination-mess",
        bad: true,
      },
      {
        t: "Paginate a short list that fits comfortably",
        m: "pagination-as-tabs",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <b style="font-size:13px">All orders</b>\n      <div style="display:flex;align-items:center;gap:8px;padding:7px 0;margin-top:6px;border-top:1px solid var(--border-light);font-size:12px"><span style="color:var(--text-3)">#20260718</span><span style="flex:1">Wireless noise-canceling headphones</span><span class="demo-tag gray">Completed</span><b>¥899</b></div>\n      <div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px solid var(--border-light);font-size:12px"><span style="color:var(--text-3)">#20260717</span><span style="flex:1">Mechanical keyboard 87 keys</span><span class="demo-tag blue">Delivery</span><b>¥329</b></div>\n      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">\n        <span style="font-size:12px;color:var(--text-3)">128 items in total</span>\n        <div class="pg-sc"><span>‹</span><span class="on">1</span><span>2</span><span>3</span><span class="ell">…</span><span>13</span><span>›</span></div>\n      </div>\n    </div>',
    '<div style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <input class="demo-input" style="width:100%;margin-bottom:8px;font-size:12px" value="Wireless headphones">\n      <div style="font-size:12px;color:var(--text-3);margin-bottom:6px">About <b style="color:var(--text)">2,431</b> results found (0.32 seconds)</div>\n      <div style="padding:6px 0;border-top:1px solid var(--border-light)"><div style="font-size:12px;color:var(--brand)">The ten most worth buying wireless headphones in 2026</div><i class="mk-line" style="width:72%;margin-top:5px"></i></div>\n      <div style="padding:6px 0;border-top:1px solid var(--border-light)"><div style="font-size:12px;color:var(--brand)">How to choose noise-canceling headphones? Understand these three parameters</div><i class="mk-line" style="width:64%;margin-top:5px"></i></div>\n      <div style="display:flex;justify-content:center;margin-top:8px"><div class="pg-sc"><span>‹</span><span>1</span><span class="on">2</span><span>3</span><span class="ell">…</span><span>122</span><span>›</span></div></div>\n    </div>',
    '<div style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <div style="display:flex;font-size:12px;color:var(--text-3);padding-bottom:6px"><span style="flex:2">Member</span><span style="flex:1">Role</span><span style="flex:1">Status</span></div>\n      <div style="display:flex;align-items:center;padding:7px 0;border-top:1px solid var(--border-light);font-size:12px"><span style="flex:2">Alex Chen</span><span style="flex:1;color:var(--text-2)">Administrator</span><span style="flex:1"><span class="demo-tag green">Online</span></span></div>\n      <div style="display:flex;align-items:center;padding:7px 0;border-top:1px solid var(--border-light);font-size:12px"><span style="flex:2">Chen Yi</span><span style="flex:1;color:var(--text-2)">Edit</span><span style="flex:1"><span class="demo-tag gray">Offline</span></span></div>\n      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">\n        <span style="font-size:12px;color:var(--text-3)">20 items per page · 342 items in total</span>\n        <div class="pg-sc"><span>‹</span><span>1</span><span class="on">2</span><span>3</span><span class="ell">…</span><span>18</span><span>›</span></div>\n      </div>\n    </div>',
    '<div style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <div style="display:flex;gap:10px;align-items:center;padding-bottom:7px">\n        <img src="/assets/cover-mountain.png" style="width:56px;height:38px;border-radius:6px;object-fit:cover;flex:none" alt="">\n        <div style="flex:1;min-width:0"><b style="font-size:12px">Mountain Life: Weekend Hiking Equipment List</b><div style="font-size:12px;color:var(--text-3)">Read 3.2k · 3 days ago</div></div>\n      </div>\n      <div style="display:flex;gap:10px;align-items:center;padding:7px 0;border-top:1px solid var(--border-light)">\n        <img src="/assets/cover-workspace.png" style="width:56px;height:38px;border-radius:6px;object-fit:cover;flex:none" alt="">\n        <div style="flex:1;min-width:0"><b style="font-size:12px">My minimalist workbench construction record</b><div style="font-size:12px;color:var(--text-3)">Read 1.8k · Last week</div></div>\n      </div>\n      <div style="display:flex;justify-content:center;margin-top:8px"><div class="pg-sc"><span>‹</span><span>1</span><span class="on">2</span><span>3</span><span>›</span></div></div>\n    </div>',
  ],
});
