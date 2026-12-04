import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "spinner",
  name: "Spinner",
  cn: "旋转加载指示器",
  cat: "弹窗与提示",
  aliases: ["加载圈", "Loading Spinner"],
  distinctions: [
    {
      targetId: "progress",
      label: "进度条",
      text: "{c:spinner} 只说明系统仍在处理，不会显示完成了多少；{c:progress} 用一条轨道展示任务的整体进展，能计算时还会显示比例。",
    },
    {
      targetId: "skeleton",
      label: "骨架屏",
      text: "{c:spinner} 适合短暂、局部的等待；{c:skeleton} 会用内容轮廓提前占好整块页面的位置。",
    },
  ],
  tagline: "旋转加载指示器是用持续旋转表示系统正在处理、但完成度未知的状态组件",
  desc: "点击保存后短暂等待时，可在按钮旁显示旋转指示器并说明“正在保存”。等待过长时不能只让它旋转，应提供取消、重试或失败结果。",
  quote: "加载慢的时候给个转圈的东西，不然用户以为坏了。",
  references: [
    {
      title: "进度指示器让慢系统没那么难熬",
      title_en: "Progress Indicators Make a Slow System Less Insufferable",
      source: "NN/g",
      url: "https://www.nngroup.com/articles/progress-indicators/",
    },
  ],
  demo: '<span class="catalog-spinner"></span><span>正在保存…</span>',
  demoDetail:
    '<div class="catalog-spinner-detail"><span class="catalog-spinner"></span><b>正在生成预览</b><small>通常需要几秒钟，请不要关闭此页面</small></div>',
  use: [
    {
      t: "<b>按钮提交后的短暂等待</b>：避免重复提交",
      m: "spin-wait",
    },
    {
      t: "<b>局部内容刷新</b>：不打断用户浏览页面",
      m: "spin-wait",
    },
    {
      t: "<b>无法计算总量的处理</b>：同时说明当前任务",
      m: "spin-wait",
    },
  ],
  dont: [
    {
      t: "已知文件大小或完成度：使用 {c:progress}",
      m: "spin-wait",
      bad: true,
    },
    {
      t: "整页内容轮廓可预测：使用 {c:skeleton}",
      m: "spin-wait",
      bad: true,
    },
    {
      t: "长时间等待却没有取消、失败或重试入口",
      m: "spin-wait",
      bad: true,
    },
  ],
  scenes: ["保存按钮", "局部列表刷新", "弹窗处理中"],
  sceneUI: [
    '<button class="btn btn-primary" disabled><span class="catalog-spinner small"></span> 保存中</button>',
    '<div class="catalog-refresh"><b>最近项目</b><span class="catalog-spinner small"></span></div>',
    '<div class="catalog-spinner-detail"><span class="catalog-spinner"></span><b>正在导出报告</b><small>请不要关闭窗口</small></div>',
  ],
  anatomy: {
    demo: '<div style="display:flex;align-items:center;gap:8px"><span class="ap" data-ap="indicator"><span class="catalog-spinner"></span></span><span class="ap" data-ap="label">正在保存…</span></div>',
    parts: [
      {
        key: "indicator",
        cn: "旋转指示器",
        en: "Indicator",
        desc: "持续运动，但不暗示不存在的完成比例",
        desc_en: "Moves continuously without implying a fake percentage",
      },
      {
        key: "label",
        cn: "状态文字",
        en: "Label",
        desc: "说明系统正在处理的任务",
        desc_en: "Names the task the system is processing",
      },
    ],
    demo_en:
      '<div style="display:flex;align-items:center;gap:8px"><span class="ap" data-ap="indicator"><span class="catalog-spinner"></span></span><span class="ap" data-ap="label">Saving…</span></div>',
  },
  variants: [
    {
      cn: "按钮内",
      en: "In button",
      demo: '<button class="btn btn-primary"><span class="catalog-spinner small"></span>保存中</button>',
      when: "提交后暂时锁定当前操作",
      when_en: "When submission temporarily locks the action",
      demo_en:
        '<button class="btn btn-primary"><span class="catalog-spinner small"></span>Saving</button>',
    },
    {
      cn: "局部加载",
      en: "Inline",
      demo: '<span class="catalog-spinner small"></span> 正在刷新',
      when: "列表或区域更新时",
      when_en: "When a list or area updates",
      demo_en: '<span class="catalog-spinner small"></span> Refreshing',
    },
    {
      cn: "居中等待",
      en: "Centered",
      demo: '<div class="catalog-spinner-detail"><span class="catalog-spinner"></span>加载中</div>',
      when: "弹窗或空白面板处理中",
      when_en: "While a modal or blank panel is processing",
      demo_en:
        '<div class="catalog-spinner-detail"><span class="catalog-spinner"></span>Loading</div>',
    },
  ],
  en: {
    quote:
      "Show a loading spinner when things take a while, or people will think the page is broken.",
    tagline: "A rotating indicator that shows a short, indeterminate wait",
    desc: "Use a spinner for a brief wait with no reliable completion percentage, such as a submit button, local refresh, or modal task. Name the work in progress; for a long wait, offer cancellation, retry, or a failure result.",
    demo: '<span class="catalog-spinner"></span><span>Saving…</span>',
    demoDetail:
      '<div class="catalog-spinner-detail"><span class="catalog-spinner"></span><b>Generating preview</b><small>This usually takes a few seconds. Keep this page open.</small></div>',
    scenes: ["Save button", "List refresh", "Modal processing"],
    sceneUI: [
      '<button class="btn btn-primary" disabled><span class="catalog-spinner small"></span> Saving</button>',
      '<div class="catalog-refresh"><b>Recent projects</b><span class="catalog-spinner small"></span></div>',
      '<div class="catalog-spinner-detail"><span class="catalog-spinner"></span><b>Exporting report</b><small>Keep this window open</small></div>',
    ],
    distinctions: [
      {
        targetId: "progress",
        label: "Progress",
        text: "{c:spinner} only shows that work is still happening; it does not say how much is done. {c:progress} shows overall completion and, when measurable, a percentage.",
      },
      {
        targetId: "skeleton",
        label: "Skeleton",
        text: "{c:spinner} suits a brief local wait. {c:skeleton} reserves the shape of a larger page or content area before it arrives.",
      },
    ],
    variants: [
      {
        when: "When submission temporarily locks the action",
        demo: '<button class="btn btn-primary"><span class="catalog-spinner small"></span>Saving</button>',
      },
      {
        when: "When a list or area updates",
        demo: '<span class="catalog-spinner small"></span> Refreshing',
      },
      {
        when: "While a modal or blank panel is processing",
        demo: '<div class="catalog-spinner-detail"><span class="catalog-spinner"></span>Loading</div>',
      },
    ],
    use: [
      {
        t: "Brief wait after button submission",
        m: "spin-wait",
      },
      {
        t: "Refreshing a local section",
        m: "spin-wait",
      },
      {
        t: "Work with no measurable total",
        m: "spin-wait",
      },
    ],
    dont: [
      {
        t: "A known file size or completion ratio: use {c:progress}",
        m: "spin-wait",
        bad: true,
      },
      {
        t: "A predictable full-page layout: use {c:skeleton}",
        m: "spin-wait",
        bad: true,
      },
      {
        t: "A long wait with no cancel, error, or retry path",
        m: "spin-wait",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<button class="btn btn-primary" disabled><span class="catalog-spinner small"></span> Saving</button>',
    '<div class="catalog-refresh"><b>Recent projects</b><span class="catalog-spinner small"></span></div>',
    '<div class="catalog-spinner-detail"><span class="catalog-spinner"></span><b>Exporting report</b><small>Keep this window open</small></div>',
  ],
  lessonPractice: {
    title: "点击保存后通常要等两秒，但系统不知道还剩多久。页面应该显示什么？",
    options: [
      {
        id: "spinner",
        label: "按钮显示“保存中”和转圈图标，并防止重复提交",
        correct: true,
        feedback: "对。短暂且无法估算完成度的等待适合 Spinner，并要说明正在做什么。",
      },
      {
        id: "fake-progress",
        label: "按照两秒平均耗时，让进度条自动从 0% 走到 100%",
        correct: false,
        feedback: "没有真实完成度时，虚假进度会误导用户。",
      },
      {
        id: "nothing",
        label: "保持保存按钮可点击，只在页面角落显示统一加载提示",
        correct: false,
        feedback:
          "加载提示离触发位置太远，而且按钮仍能重复点击。短暂保存应在按钮附近明确状态并暂时阻止重复提交。",
      },
    ],
    en: {
      title:
        "Saving usually finishes in two seconds, but remaining work is unknown. What should appear?",
      options: [
        {
          id: "spinner",
          label: "Show a Spinner and Saving in the button, disabling duplicate submission",
          correct: true,
          feedback:
            "Correct. A brief wait with unknown completion suits a Spinner and should say what is happening.",
        },
        {
          id: "fake-progress",
          label: "Show Progress slowly moving from 0% to 100%",
          correct: false,
          feedback: "Without real completion, fake progress misleads people.",
        },
        {
          id: "nothing",
          label: "Show no state and update suddenly on success",
          correct: false,
          feedback: "People cannot tell whether the click worked and may submit again.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "保存操作开始后，请在当前按钮显示 Spinner 和“保存中”，禁用重复点击；成功或失败后恢复按钮并显示结果。模拟两秒等待和一次失败，确认不会重复发请求且两种结果都可见。",
    en: {
      title: "You can say this to an AI Agent",
      text: "When saving starts, show a Spinner and Saving in the current button and disable duplicate clicks; restore it with a visible success or failure result. Simulate a two-second wait and one failure, confirming no duplicate request and both outcomes are visible.",
    },
  },
});
