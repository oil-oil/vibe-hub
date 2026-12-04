import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "statistic",
  name: "Statistic",
  cn: "统计数值",
  cat: "内容展示",
  tagline: "在首页或数据看板上突出显示人数、金额、比例等关键数字",
  desc: "例如“本周订单 486，较上周增加 12%”同时告诉用户数值和比较对象。只写“↑12%”却不说明和谁相比，会让结果失去意义。",
  quote: "首页要几个特别大的数字，比如用户数、成交额。",
  lessonPractice: {
    title:
      "运营看板要说明本周订单表现，数据是 486 笔，比上周增加 12%。怎样展示才能让人看懂这个变化？",
    options: [
      {
        id: "value-with-benchmark",
        label: "突出“本周订单 486 笔”，并注明“较上周增加 12%”",
        correct: true,
        feedback: "指标名称、当前值、单位和比较基准都明确，用户才能理解数字代表什么变化。",
      },
      {
        id: "trend-only",
        label: "只放醒目的“↑12%”，把订单数量和比较对象省略",
        correct: false,
        feedback: "涨幅没有说明是什么指标、相对哪个时期，无法支持业务判断。",
      },
      {
        id: "progress-for-count",
        label: "改用 12% 进度条表示本周订单，让用户从长度判断表现",
        correct: false,
        feedback: "进度条需要明确目标总量；当前数据描述的是订单数量和环比，不是完成进度。",
      },
    ],
    en: {
      title:
        "An operations dashboard reports 486 orders this week, up 12% from last week. How should it show the number and comparison clearly?",
      options: [
        {
          id: "value-with-benchmark",
          label: "Emphasize 486 orders this week and add Up 12% from last week",
          correct: true,
          feedback:
            "Metric name, current value, unit, and benchmark are all explicit, so the change can be understood.",
        },
        {
          id: "trend-only",
          label: "Show only a large ↑12% and omit the order count and comparison period",
          correct: false,
          feedback:
            "A percentage without the metric or comparison period cannot support a business judgment.",
        },
        {
          id: "progress-for-count",
          label:
            "Use a 12% progress bar for weekly orders and let its length communicate performance",
          correct: false,
          feedback:
            "Progress needs a defined target. This data describes a count and period-over-period change, not completion.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把本周订单做成统计数值：主值显示 486 笔，辅助信息明确“较上周增加 12%”。不要只显示箭头或百分比；同时处理无上周数据、下降和数据更新时间三种情况。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Present weekly orders as a statistic: show 486 orders as the main value and Up 12% from last week as context. Do not show an arrow or percentage alone. Handle no prior data, decline, and last-updated time.",
    },
  },
  demo: '<span class="stat-d"><span class="s-label">本月销售额</span><span class="s-value">¥ 864,000</span><span class="s-trend up">↑ 12.5%</span></span>\n  <span class="stat-d"><span class="s-label">活跃用户</span><span class="s-value">12,846</span><span class="s-trend down">↓ 2.1%</span></span>',
  demoDetail:
    '<span class="stat-d"><span class="s-label">本月销售额</span><span class="s-value">¥ 864,000</span><span class="s-trend up">↑ 12.5%</span></span>\n  <span class="stat-d"><span class="s-label">活跃用户</span><span class="s-value">12,846</span><span class="s-trend up">↑ 8.3%</span></span>\n  <span class="stat-d"><span class="s-label">当前在线</span><span class="s-value">3,872<small>人</small></span><span class="s-trend down">↓ 2.1%</span></span>',
  use: [
    {
      t: "<b>仪表盘核心指标</b>：销售额、活跃用户",
      m: "stat-dashboard",
    },
    {
      t: "带<b>涨跌趋势</b>，对比当前值与基准期",
      m: "stat-trend",
    },
    {
      t: "<b>实时数据</b>：在线人数、秒杀倒计时",
      m: "stat-count",
    },
    {
      t: "<b>卡片里</b>的辅助小指标",
      m: "stat-card",
    },
  ],
  dont: [
    {
      t: "展示<b>任务不需要的精度</b>，会增加理解负担",
      m: "stat-decimal",
      bad: true,
    },
    {
      t: "<b>同一区域展示过多大数字</b>，会削弱重点",
      m: "stat-mess",
      bad: true,
    },
    {
      t: "表达<b>完成进度</b>：使用 {c:progress}",
      m: "pg-storage",
    },
    {
      t: "用户需要<b>状态结论</b>而非数字：使用 {c:tag}",
      m: "stat-as-tag",
      bad: true,
    },
  ],
  scenes: ["数据仪表盘", "运营周报", "活动实时大屏", "账户余额"],
  sceneUI: [
    '<div style="display:flex;gap:10px;align-items:stretch">\n      <div style="flex:1;min-width:0;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:12px 14px">\n        <div style="font-size:12px;color:var(--text-3)">本月销售额</div>\n        <div style="font-size:20px;font-weight:700;color:var(--text);line-height:1.3;margin-top:2px">¥ 864,000</div>\n        <div style="font-size:12px;color:var(--green);font-weight:600;margin-top:2px">↑ 12.5% 较上月</div>\n      </div>\n      <div style="flex:1;min-width:0;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:12px 14px">\n        <div style="font-size:12px;color:var(--text-3)">活跃用户</div>\n        <div style="font-size:20px;font-weight:700;color:var(--text);line-height:1.3;margin-top:2px">12,846</div>\n        <div style="font-size:12px;color:var(--green);font-weight:600;margin-top:2px">↑ 8.3% 较上月</div>\n      </div>\n      <div style="flex:1;min-width:0;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:12px 14px">\n        <div style="font-size:12px;color:var(--text-3)">退款率</div>\n        <div style="font-size:20px;font-weight:700;color:var(--text);line-height:1.3;margin-top:2px">2.1%</div>\n        <div style="font-size:12px;color:var(--red);font-weight:600;margin-top:2px">↓ 0.4% 较上月</div>\n      </div>\n    </div>',
    '<div style="background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:12px 14px">\n      <div style="display:flex;align-items:center;margin-bottom:8px">\n        <b style="font-size:13px;flex:1">运营周报 · 第 29 周</b>\n        <span style="font-size:12px;color:var(--text-3)">07.13 – 07.19</span>\n      </div>\n      <div style="display:flex;gap:10px">\n        <div style="flex:1"><div style="font-size:12px;color:var(--text-3)">新增用户</div>\n          <div style="font-size:17px;font-weight:700;color:var(--text)">1,024 <span style="font-size:12px;color:var(--green);font-weight:600">↑ 12.5%</span></div></div>\n        <div style="flex:1"><div style="font-size:12px;color:var(--text-3)">内容发布</div>\n          <div style="font-size:17px;font-weight:700;color:var(--text)">386 <span style="font-size:12px;color:var(--green);font-weight:600">↑ 4.2%</span></div></div>\n        <div style="flex:1"><div style="font-size:12px;color:var(--text-3)">流失率</div>\n          <div style="font-size:17px;font-weight:700;color:var(--text)">2.1% <span style="font-size:12px;color:var(--red);font-weight:600">↑ 0.3%</span></div></div>\n      </div>\n    </div>',
    '<div style="background:#1d2129;border-radius:10px;padding:14px 16px;display:flex;gap:18px;align-items:center">\n      <div style="flex:1.4">\n        <div style="font-size:12px;color:rgba(255,255,255,.55)">实时成交额</div>\n        <div style="font-size:24px;font-weight:700;color:#fff;line-height:1.3;font-variant-numeric:tabular-nums">¥ 1,286,400</div>\n        <div style="font-size:12px;color:#e3a1a5;font-weight:600;margin-top:2px">距秒杀结束 00:12:46</div>\n      </div>\n      <div style="flex:1;border-left:1px solid rgba(255,255,255,.12);padding-left:16px">\n        <div style="font-size:12px;color:rgba(255,255,255,.55)">当前在线</div>\n        <div style="font-size:18px;font-weight:700;color:#fff;font-variant-numeric:tabular-nums">3,872 人</div>\n        <div style="font-size:12px;color:rgba(255,255,255,.55);margin-top:4px">下单 12,846 笔</div>\n      </div>\n    </div>',
    '<div style="max-width:300px;background:linear-gradient(135deg,var(--brand),#722ed1);border-radius:12px;padding:16px 18px;color:#fff">\n      <div style="font-size:12px;opacity:.75">账户余额（元）</div>\n      <div style="font-size:26px;font-weight:700;line-height:1.3;font-variant-numeric:tabular-nums">¥ 8,642.50</div>\n      <div style="display:flex;align-items:center;margin-top:10px">\n        <span style="font-size:12px;opacity:.75;flex:1">昨日收益 +12.36</span>\n        <span style="font-size:12px;background:rgba(255,255,255,.2);border-radius:6px;padding:4px 12px">充值</span>\n        <span style="font-size:12px;background:var(--bg);color:var(--brand);border-radius:6px;padding:4px 12px;margin-left:8px;font-weight:600">提现</span>\n      </div>\n    </div>',
  ],
  anatomy: {
    demo: '<span class="ap" data-ap="root"><span class="stat-d">\n      <span class="ap" data-ap="label"><span class="s-label">本月活跃用户</span></span>\n      <span class="ap" data-ap="value"><span class="s-value">12,846</span></span>\n      <span class="ap" data-ap="trend"><span class="s-trend up">↑ 12.5% 较上月</span></span>\n    </span></span>',
    parts: [
      {
        key: "root",
        cn: "统计数值",
        en: "Statistic",
        desc: "标题 + 大数字 + 趋势的组合",
        desc_en: "A label, large number, and trend",
      },
      {
        key: "label",
        cn: "指标名",
        en: "Label",
        desc: "说明这是什么指标",
        desc_en: "Explains what the metric measures",
      },
      {
        key: "value",
        cn: "数值",
        en: "Value",
        desc: "视觉焦点，放大加粗",
        desc_en: "The visual focus: larger and bold",
      },
      {
        key: "trend",
        cn: "趋势",
        en: "Trend",
        desc: "用数值、方向符号和文字说明相对上期的变化，颜色只作辅助；金融场景还要遵循当地颜色约定",
        desc_en:
          "Use numbers, directional symbols, and text to describe change from the previous period. Use color only as a supporting cue, and follow local financial color conventions where relevant.",
      },
    ],
    demo_en:
      '<span class="ap" data-ap="root"><span class="stat-d">\n      <span class="ap" data-ap="label"><span class="s-label">Active users this month</span></span>\n      <span class="ap" data-ap="value"><span class="s-value">12,846</span></span>\n      <span class="ap" data-ap="trend"><span class="s-trend up">↑ 12.5% compared with last month</span></span>\n    </span></span>',
  },
  variants: [
    {
      cn: "基础数值",
      en: "Basic",
      demo: '<span class="stat-d"><span class="s-label">文章总数</span><span class="s-value">1,024</span></span>',
      when: "只需展示当前值，不需要比较趋势时",
      when_en: "When you only need to display the current value and do not need to compare trends",
      demo_en:
        '<span class="stat-d"><span class="s-label">Total number of articles</span><span class="s-value">1,024</span></span>',
    },
    {
      cn: "带趋势",
      en: "Trend",
      demo: '<span class="stat-d"><span class="s-label">本周新增</span><span class="s-value">1,024</span><span class="s-trend up">↑ 12.5%</span></span>',
      when: "需要与上期或目标值对比时",
      when_en: "When it is necessary to compare with the previous period or target value",
      demo_en:
        '<span class="stat-d"><span class="s-label">New this week</span><span class="s-value">1,024</span><span class="s-trend up">↑ 12.5%</span></span>',
    },
    {
      cn: "带单位",
      en: "Unit",
      demo: '<span class="stat-d"><span class="s-label">当前在线</span><span class="s-value">3,872<small>人</small></span></span><span class="stat-d"><span class="s-label">存储空间</span><span class="s-value">6.6<small>GB</small></span></span>',
      when: "数值需要说明量纲时补充单位",
      when_en: "When a number needs a unit to be understood",
      demo_en:
        '<span class="stat-d"><span class="s-label">Online now</span><span class="s-value">3,872<small>people</small></span></span><span class="stat-d"><span class="s-label">Storage</span><span class="s-value">6.6<small>GB</small></span></span>',
    },
  ],
  en: {
    quote: "Put a few big numbers on the homepage, like total users and sales.",
    tagline: "Highlight a small number of important values",
    desc: "A statistic combines a label, value, unit, and sometimes a trend. If a number went up or down, say what time period or baseline it is compared with. Keep formats and definitions consistent for money, percentages, counts, and other units.",
    scenes: ["Analytics dashboard", "Sales summary", "Account overview", "Campaign report"],
    demo: '<span class="stat-d"><span class="s-label">Sales this month</span><span class="s-value">¥ 864,000</span><span class="s-trend up">↑ 12.5%</span></span>\n  <span class="stat-d"><span class="s-label">Active users</span><span class="s-value">12,846</span><span class="s-trend down">↓ 2.1%</span></span>',
    demoDetail:
      '<span class="stat-d"><span class="s-label">Sales this month</span><span class="s-value">¥ 864,000</span><span class="s-trend up">↑ 12.5%</span></span>\n  <span class="stat-d"><span class="s-label">Active users</span><span class="s-value">12,846</span><span class="s-trend up">↑ 8.3%</span></span>\n  <span class="stat-d"><span class="s-label">Currently online</span><span class="s-value">3,872<small>people</small></span><span class="s-trend down">↓ 2.1%</span></span>',
    sceneUI: [
      '<div style="display:flex;gap:10px;align-items:stretch">\n      <div style="flex:1;min-width:0;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:12px 14px">\n        <div style="font-size:12px;color:var(--text-3)">This month’s sales</div>\n        <div style="font-size:20px;font-weight:700;color:var(--text);line-height:1.3;margin-top:2px">¥ 864,000</div>\n        <div style="font-size:12px;color:var(--green);font-weight:600;margin-top:2px">↑ 12.5% compared to last month</div>\n      </div>\n      <div style="flex:1;min-width:0;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:12px 14px">\n        <div style="font-size:12px;color:var(--text-3)">Active users</div>\n        <div style="font-size:20px;font-weight:700;color:var(--text);line-height:1.3;margin-top:2px">12,846</div>\n        <div style="font-size:12px;color:var(--green);font-weight:600;margin-top:2px">↑ 8.3% compared to last month</div>\n      </div>\n      <div style="flex:1;min-width:0;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:12px 14px">\n        <div style="font-size:12px;color:var(--text-3)">Refund rate</div>\n        <div style="font-size:20px;font-weight:700;color:var(--text);line-height:1.3;margin-top:2px">2.1%</div>\n        <div style="font-size:12px;color:var(--red);font-weight:600;margin-top:2px">↓ 0.4% compared to last month</div>\n      </div>\n    </div>',
      '<div style="background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:12px 14px">\n      <div style="display:flex;align-items:center;margin-bottom:8px">\n        <b style="font-size:13px;flex:1">Operation Weekly Report · Week 29</b>\n        <span style="font-size:12px;color:var(--text-3)">07.13 – 07.19</span>\n      </div>\n      <div style="display:flex;gap:10px">\n        <div style="flex:1"><div style="font-size:12px;color:var(--text-3)">Add new user</div>\n          <div style="font-size:17px;font-weight:700;color:var(--text)">1,024 <span style="font-size:12px;color:var(--green);font-weight:600">↑ 12.5%</span></div></div>\n        <div style="flex:1"><div style="font-size:12px;color:var(--text-3)">Content publishing</div>\n          <div style="font-size:17px;font-weight:700;color:var(--text)">386 <span style="font-size:12px;color:var(--green);font-weight:600">↑ 4.2%</span></div></div>\n        <div style="flex:1"><div style="font-size:12px;color:var(--text-3)">churn rate</div>\n          <div style="font-size:17px;font-weight:700;color:var(--text)">2.1% <span style="font-size:12px;color:var(--red);font-weight:600">↑ 0.3%</span></div></div>\n      </div>\n    </div>',
      '<div style="background:#1d2129;border-radius:10px;padding:14px 16px;display:flex;gap:18px;align-items:center">\n      <div style="flex:1.4">\n        <div style="font-size:12px;color:rgba(255,255,255,.55)">Real-time trading volume</div>\n        <div style="font-size:24px;font-weight:700;color:#fff;line-height:1.3;font-variant-numeric:tabular-nums">¥ 1,286,400</div>\n        <div style="font-size:12px;color:#e3a1a5;font-weight:600;margin-top:2px">00:12:46 until the flash sale ends</div>\n      </div>\n      <div style="flex:1;border-left:1px solid rgba(255,255,255,.12);padding-left:16px">\n        <div style="font-size:12px;color:rgba(255,255,255,.55)">Currently online</div>\n        <div style="font-size:18px;font-weight:700;color:#fff;font-variant-numeric:tabular-nums">3,872 people</div>\n        <div style="font-size:12px;color:rgba(255,255,255,.55);margin-top:4px">12,846 orders placed</div>\n      </div>\n    </div>',
      '<div style="max-width:300px;background:linear-gradient(135deg,var(--brand),#722ed1);border-radius:12px;padding:16px 18px;color:#fff">\n      <div style="font-size:12px;opacity:.75">Account balance (yuan)</div>\n      <div style="font-size:26px;font-weight:700;line-height:1.3;font-variant-numeric:tabular-nums">¥ 8,642.50</div>\n      <div style="display:flex;align-items:center;margin-top:10px">\n        <span style="font-size:12px;opacity:.75;flex:1">Yesterday’s earnings +12.36</span>\n        <span style="font-size:12px;background:rgba(255,255,255,.2);border-radius:6px;padding:4px 12px">Recharge</span>\n        <span style="font-size:12px;background:var(--bg);color:var(--brand);border-radius:6px;padding:4px 12px;margin-left:8px;font-weight:600">Withdraw</span>\n      </div>\n    </div>',
    ],
    variants: [
      {
        when: "When you only need to display the current value and do not need to compare trends",
        demo: '<span class="stat-d"><span class="s-label">Total number of articles</span><span class="s-value">1,024</span></span>',
      },
      {
        when: "When it is necessary to compare with the previous period or target value",
        demo: '<span class="stat-d"><span class="s-label">New this week</span><span class="s-value">1,024</span><span class="s-trend up">↑ 12.5%</span></span>',
      },
      {
        when: "When a number needs a unit to be understood",
        demo: '<span class="stat-d"><span class="s-label">Online now</span><span class="s-value">3,872<small>people</small></span></span><span class="stat-d"><span class="s-label">Storage</span><span class="s-value">6.6<small>GB</small></span></span>',
      },
    ],
    use: [
      {
        t: "Key performance indicator",
        m: "stat-dashboard",
      },
      {
        t: "Account balance",
        m: "stat-trend",
      },
      {
        t: "Progress total",
        m: "stat-count",
      },
      {
        t: "A small dashboard summary",
        m: "stat-card",
      },
    ],
    dont: [
      {
        t: "Show a number without its label or unit",
        m: "stat-decimal",
        bad: true,
      },
      {
        t: "Use color alone to explain whether a change is good",
        m: "stat-mess",
        bad: true,
      },
      {
        t: "Compare different time periods without saying so",
        m: "pg-storage",
      },
      {
        t: "Place so many statistics together that none stands out",
        m: "stat-as-tag",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div style="display:flex;gap:10px;align-items:stretch">\n      <div style="flex:1;min-width:0;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:12px 14px">\n        <div style="font-size:12px;color:var(--text-3)">This month’s sales</div>\n        <div style="font-size:20px;font-weight:700;color:var(--text);line-height:1.3;margin-top:2px">¥ 864,000</div>\n        <div style="font-size:12px;color:var(--green);font-weight:600;margin-top:2px">↑ 12.5% compared to last month</div>\n      </div>\n      <div style="flex:1;min-width:0;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:12px 14px">\n        <div style="font-size:12px;color:var(--text-3)">Active users</div>\n        <div style="font-size:20px;font-weight:700;color:var(--text);line-height:1.3;margin-top:2px">12,846</div>\n        <div style="font-size:12px;color:var(--green);font-weight:600;margin-top:2px">↑ 8.3% compared to last month</div>\n      </div>\n      <div style="flex:1;min-width:0;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:12px 14px">\n        <div style="font-size:12px;color:var(--text-3)">Refund rate</div>\n        <div style="font-size:20px;font-weight:700;color:var(--text);line-height:1.3;margin-top:2px">2.1%</div>\n        <div style="font-size:12px;color:var(--red);font-weight:600;margin-top:2px">↓ 0.4% compared to last month</div>\n      </div>\n    </div>',
    '<div style="background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:12px 14px">\n      <div style="display:flex;align-items:center;margin-bottom:8px">\n        <b style="font-size:13px;flex:1">Operation Weekly Report · Week 29</b>\n        <span style="font-size:12px;color:var(--text-3)">07.13 – 07.19</span>\n      </div>\n      <div style="display:flex;gap:10px">\n        <div style="flex:1"><div style="font-size:12px;color:var(--text-3)">Add new user</div>\n          <div style="font-size:17px;font-weight:700;color:var(--text)">1,024 <span style="font-size:12px;color:var(--green);font-weight:600">↑ 12.5%</span></div></div>\n        <div style="flex:1"><div style="font-size:12px;color:var(--text-3)">Content publishing</div>\n          <div style="font-size:17px;font-weight:700;color:var(--text)">386 <span style="font-size:12px;color:var(--green);font-weight:600">↑ 4.2%</span></div></div>\n        <div style="flex:1"><div style="font-size:12px;color:var(--text-3)">churn rate</div>\n          <div style="font-size:17px;font-weight:700;color:var(--text)">2.1% <span style="font-size:12px;color:var(--red);font-weight:600">↑ 0.3%</span></div></div>\n      </div>\n    </div>',
    '<div style="background:#1d2129;border-radius:10px;padding:14px 16px;display:flex;gap:18px;align-items:center">\n      <div style="flex:1.4">\n        <div style="font-size:12px;color:rgba(255,255,255,.55)">Real-time trading volume</div>\n        <div style="font-size:24px;font-weight:700;color:#fff;line-height:1.3;font-variant-numeric:tabular-nums">¥ 1,286,400</div>\n        <div style="font-size:12px;color:#e3a1a5;font-weight:600;margin-top:2px">00:12:46 until the flash sale ends</div>\n      </div>\n      <div style="flex:1;border-left:1px solid rgba(255,255,255,.12);padding-left:16px">\n        <div style="font-size:12px;color:rgba(255,255,255,.55)">Currently online</div>\n        <div style="font-size:18px;font-weight:700;color:#fff;font-variant-numeric:tabular-nums">3,872 people</div>\n        <div style="font-size:12px;color:rgba(255,255,255,.55);margin-top:4px">12,846 orders placed</div>\n      </div>\n    </div>',
    '<div style="max-width:300px;background:linear-gradient(135deg,var(--brand),#722ed1);border-radius:12px;padding:16px 18px;color:#fff">\n      <div style="font-size:12px;opacity:.75">Account balance (yuan)</div>\n      <div style="font-size:26px;font-weight:700;line-height:1.3;font-variant-numeric:tabular-nums">¥ 8,642.50</div>\n      <div style="display:flex;align-items:center;margin-top:10px">\n        <span style="font-size:12px;opacity:.75;flex:1">Yesterday’s earnings +12.36</span>\n        <span style="font-size:12px;background:rgba(255,255,255,.2);border-radius:6px;padding:4px 12px">Recharge</span>\n        <span style="font-size:12px;background:var(--bg);color:var(--brand);border-radius:6px;padding:4px 12px;margin-left:8px;font-weight:600">Withdraw</span>\n      </div>\n    </div>',
  ],
});
