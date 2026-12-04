import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "retention",
  name: "Retention Rate",
  cn: "留存率",
  cat: "数据与验证",
  detailKind: "technology",
  quote: "网站这周每天活跃人数都在涨，但我怎么确认老用户是真的留下来了，而不是全靠新流量撑着？",
  tagline: "统计同一批用户在首次使用后的特定时间（如次日、第 7 天）仍回来完成核心动作的比例。",
  desc: "例如 100 名周一首次完成记账的新用户中，周二有 42 人回来再记一笔、第 7 天仍有 24 人回来，次日留存就是 42%、7 日留存是 24%。回访动作定得过松（如打开首页就算）或观察周期与产品使用频率不匹配，都会让留存数字失去判断价值。",
  aliases: [
    "用户留存",
    "次日留存",
    "七日留存",
    "留存分析",
    "User Retention",
    "Cohort Retention",
    "Retention",
  ],
  prerequisites: ["event-tracking", "conversion-funnel"],
  references: [
    {
      title: "留存率概览报告",
      title_en: "Retention overview report",
      source: "Google Analytics Help",
      url: "https://support.google.com/analytics/answer/12183157?hl=en",
    },
    {
      title: "留存分析：追踪用户回访频率与解读口径",
      title_en: "Retention Analysis: Track how often users return",
      source: "Amplitude Docs",
      url: "https://amplitude.com/docs/analytics/charts/retention-analysis/retention-analysis-interpret",
    },
  ],
  distinctions: [
    {
      targetId: "conversion-funnel",
      label: "转化漏斗",
      text: "{c:conversion-funnel} 统计用户在一次连续流程里（例如访问 → 注册 → 首次创建）每一步的通过与流失；{c:retention} 统计同一批人在首次完成后，隔了一天、一周或一个月还会不会再回来用。",
    },
    {
      label: "日活跃用户（DAU）",
      text: "日活跃用户把当天所有新老用户混在一起计数，拉新流量上涨时容易掩盖老用户流失；{c:retention} 按首次使用日期把用户分批，单独追踪同一批人随时间的回访比例。",
    },
  ],
  learning: {
    assumes: "网站已经上线并接了基础访问或事件统计，想知道用户用完一次后有没有真的留下来。",
    outcome:
      "能按首次使用批次阅读留存表，区分总活跃增长与真实留存，并核对回访事件和观察周期是否符合产品频率。",
  },
  lessonPractice: {
    title:
      "你做了一个每周五帮团队自动汇总周报的网页工具。上线两周后，次日留存（D1）只有 6%，但连续两周每周五都有 38% 的首批用户回来生成周报。下面哪个判断更合理？",
    options: [
      {
        id: "match-cadence",
        label: "周报工具天然按周使用，应以周留存（如 W1/W2）为核心口径，不能仅凭 D1 低就判失败",
        correct: true,
        feedback:
          "对。留存周期必须匹配产品的真实使用频率；周频工具隔天很少有人打开，连续两周周五有 38% 回访说明留存信号不错。",
      },
      {
        id: "chase-daily-login",
        label: "次日留存低于 10% 说明核心需求站不住脚，应该立刻加每日签到提醒把次日活跃人数拉高",
        correct: false,
        feedback:
          "用每日签到强行拉高周频工具的次日登录会制造无效打扰，并不能反映用户是否真的依赖周报功能。",
      },
      {
        id: "count-homepage-visits",
        label: "把留存口径改成只要打开官网首页就算回访，这样次日和七日留存曲线都会显得更健康",
        correct: false,
        feedback:
          "放宽回访口径只会让数字虚高，掩盖真正有没有完成核心任务的事实，反而误导后续产品决策。",
      },
    ],
    en: {
      title:
        "You built a web tool that compiles weekly team reports every Friday. Two weeks after launch, Day-1 retention is only 6%, yet 38% of the first cohort returned on both following Fridays to generate reports. Which judgment is sound?",
      options: [
        {
          id: "match-cadence",
          label:
            "A weekly report tool has a weekly rhythm, so track Week-1/Week-2 retention instead of judging it by Day-1",
          correct: true,
          feedback:
            "Correct. Retention windows must match natural usage frequency; 38% returning each Friday is a meaningful weekly signal even when Saturday usage is low.",
        },
        {
          id: "chase-daily-login",
          label:
            "Day-1 retention under 10% proves weak demand, so add daily check-in reminders to raise next-day visits",
          correct: false,
          feedback:
            "Forcing daily check-ins on a weekly workflow creates noisy notifications without proving real report-writing value.",
        },
        {
          id: "count-homepage-visits",
          label:
            "Broaden the retention event to count any homepage visit so the Day-1 and Day-7 curves look healthier",
          correct: false,
          feedback:
            "Loosening the return event inflates the chart with casual visits and hides whether people still complete the core job.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请基于我们现有的事件表帮我写一份按注册周分批的留存率统计查询：首次事件定为“完成首次记账”，回访事件定为“再次保存记账记录”（不要把仅打开首页算作回访），按周展示每个批次的初始人数以及 D1、D7、D14 留存率，并标出样本未满 14 天的批次留空。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Write a weekly cohort retention query from our events table: define the initial event as 'first_entry_saved' and the return event as 'entry_saved' (do not count plain homepage views). Show cohort size plus D1, D7, and D14 retention rates by signup week, and leave incomplete windows blank.",
    },
  },
  demo: `<div class="product-card product-card-retention" style="display:grid;gap:6px;padding:10px">
  <div style="display:grid;grid-template-columns:1.2fr repeat(3,minmax(0,1fr));gap:4px;font-size:12px;text-align:center;color:var(--text-3)">
    <span style="text-align:left">批次</span><span>D1</span><span>D7</span><span>D14</span>
  </div>
  <div style="display:grid;grid-template-columns:1.2fr repeat(3,minmax(0,1fr));gap:4px;text-align:center">
    <span style="text-align:left;color:var(--text-2)">改版前</span>
    <strong style="padding:4px;border-radius:5px;background:var(--brand-light);color:var(--text)">31%</strong>
    <strong style="padding:4px;border-radius:5px;background:var(--bg-soft);color:var(--text-2)">16%</strong>
    <strong style="padding:4px;border-radius:5px;background:var(--bg-soft);color:var(--text-3)">11%</strong>
  </div>
  <div style="display:grid;grid-template-columns:1.2fr repeat(3,minmax(0,1fr));gap:4px;text-align:center">
    <span style="text-align:left;color:var(--text)">新引导</span>
    <strong style="padding:4px;border-radius:5px;background:var(--brand);color:var(--on-brand)">44%</strong>
    <strong style="padding:4px;border-radius:5px;background:var(--brand-light);color:var(--brand)">26%</strong>
    <strong style="padding:4px;border-radius:5px;background:var(--brand-light);color:var(--text)">21%</strong>
  </div>
</div>`,
  modules: [
    {
      type: "concept-visual",
      title: "为什么总日活在涨，按批次看留存表却能发现真实变化",
      visualKind: "retention",
    },
    {
      type: "plain-explanation",
      title: "看懂留存率必须核对哪三项口径",
      items: [
        {
          title: "按首次使用时间拆成批次（Cohort）",
          text: "把同一天或同一周首次完成起步的用户归为一批，单独看这批人后续还在不在，避免被新推广流量冲淡流失信号。",
        },
        {
          title: "用核心动作定义“回来用了”",
          text: "记账工具应按“再次保存记录”算回访，而不是按“打开首页”算；口径越贴近核心价值，数据越不容易自欺欺人。",
        },
        {
          title: "观察周期要匹配产品使用频率",
          text: "每天用的工具看次日和 7 日留存；每周用一次的周报或账单工具看周留存，按错周期会把健康产品误判成流失严重。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "留存率能告诉你用户“有没有留下来、什么时候掉得最快”，但不会自动说明“为什么离开”。看到某一步大幅下滑后，还需要结合 {c:user-interview}、错误日志或页面回放查清具体原因。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["ab-test", "dogfooding", "heuristic-evaluation"],
    },
  ],
  en: {
    quote:
      "Daily active users grew every day this week, but how can I tell if existing users are actually coming back instead of just new traffic?",
    tagline:
      "The percentage of a user cohort who return to complete a core action at a set time after their first use, such as Day 1 or Day 7.",
    desc: "If 100 users log their first expense on Monday, 42 return to log another on Tuesday, and 24 return on Day 7, Day-1 retention is 42% and Day-7 retention is 24%. Counting casual page loads as a return or using the wrong time cadence distorts the metric.",
    demo: `<div class="product-card product-card-retention" style="display:grid;gap:6px;padding:10px">
  <div style="display:grid;grid-template-columns:1.2fr repeat(3,minmax(0,1fr));gap:4px;font-size:12px;text-align:center;color:var(--text-3)">
    <span style="text-align:left">Cohort</span><span>D1</span><span>D7</span><span>D14</span>
  </div>
  <div style="display:grid;grid-template-columns:1.2fr repeat(3,minmax(0,1fr));gap:4px;text-align:center">
    <span style="text-align:left;color:var(--text-2)">Before</span>
    <strong style="padding:4px;border-radius:5px;background:var(--brand-light);color:var(--text)">31%</strong>
    <strong style="padding:4px;border-radius:5px;background:var(--bg-soft);color:var(--text-2)">16%</strong>
    <strong style="padding:4px;border-radius:5px;background:var(--bg-soft);color:var(--text-3)">11%</strong>
  </div>
  <div style="display:grid;grid-template-columns:1.2fr repeat(3,minmax(0,1fr));gap:4px;text-align:center">
    <span style="text-align:left;color:var(--text)">New guide</span>
    <strong style="padding:4px;border-radius:5px;background:var(--brand);color:var(--on-brand)">44%</strong>
    <strong style="padding:4px;border-radius:5px;background:var(--brand-light);color:var(--brand)">26%</strong>
    <strong style="padding:4px;border-radius:5px;background:var(--brand-light);color:var(--text)">21%</strong>
  </div>
</div>`,
    learning: {
      assumes:
        "Your site is live with basic visits or event tracking, and you want to know whether first-time users actually stick around.",
      outcome:
        "Read a cohort retention table, distinguish real retention from acquisition-driven active user spikes, and verify return-event and cadence definitions.",
    },
    distinctions: [
      {
        targetId: "conversion-funnel",
        label: "Conversion Funnel",
        text: "A {c:conversion-funnel} measures step-by-step drop-off inside one sequence (such as visit → sign up → first item); {c:retention} tracks whether the same group comes back days or weeks later.",
      },
      {
        label: "Daily Active Users (DAU)",
        text: "DAU mixes new visitors and returning users into one daily total, so traffic spikes can hide churn; {c:retention} splits users into cohorts by start date to track repeat usage cleanly.",
      },
    ],
    modules: [
      {
        type: "concept-visual",
        title: "Why total active users can mislead while cohort tables show real retention",
        visualKind: "retention",
      },
      {
        type: "plain-explanation",
        title: "Three definitions to verify when reading retention",
        items: [
          {
            title: "Group users into cohorts by start date",
            text: "Track people who started in the same day or week together so new acquisition spikes cannot disguise existing users dropping off.",
          },
          {
            title: "Define return by a core action",
            text: "For an expense app, count saving a new entry rather than merely opening the homepage so the metric reflects real value.",
          },
          {
            title: "Match the window to product cadence",
            text: "Daily tools focus on Day-1 and Day-7 retention; weekly tools like report generators should track weekly retention so natural gaps are not misread as churn.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Retention reveals whether people return and when drop-off happens, not why they left. Pair a drop in the table with {c:user-interview} notes, error logs, or session observations to find the root cause.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["ab-test", "dogfooding", "heuristic-evaluation"],
      },
    ],
  },
});
