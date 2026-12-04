import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "ab-test",
  name: "A/B Test",
  cn: "A/B 测试",
  cat: "数据与验证",
  detailKind: "technology",
  tagline: "把符合条件的用户随机分到不同版本，并用预先确定的指标比较结果的实验方法",
  desc: "例如，同一时期的新访客可以随机看到两个注册页版本，再比较注册完成率。只比较改版前后数据，或测试中途不断更换指标，都不能提供同等可靠的因果证据。",
  quote: "两个注册页别凭感觉选，把用户随机分组，用同一个指标比较哪个版本更有效。",
  aliases: ["AB 测试", "A/B Testing", "Split Test", "分流实验", "对照实验"],
  references: [
    {
      title: "A/B 测试概览",
      title_en: "Experiment Types in Web Experimentation",
      source: "Optimizely",
      url: "https://support.optimizely.com/hc/en-us/articles/39072970755853-Experiment-types-in-Web-Experimentation",
    },
    {
      title: "运行 A/B 测试",
      title_en: "Run A/B Tests",
      source: "Optimizely",
      url: "https://docs.developers.optimizely.com/full-stack-experimentation/docs/run-a-b-tests",
    },
  ],
  learning: {
    assumes: "需要比较两个产品方案，但容易用改版前后数据、少量点击或个人偏好直接宣布结果。",
    outcome:
      "能检查 A/B 测试是否包含明确假设、同期随机分组、预设主要指标、保护指标和停止规则，并识别无法支持结论的做法。",
  },
  lessonPractice: {
    title: "团队想比较两种注册引导。下面哪种做法最接近有效的 A/B 测试？",
    options: [
      {
        id: "random-concurrent-metric",
        label:
          "同一时期把符合条件的新访客随机分到 A、B 两版，预先确定注册完成率和错误率，再按约定样本与时间分析",
        correct: true,
        feedback:
          "对。同期随机分组减少了流量和时间差异，预设主要指标、保护指标和停止条件也避免根据中途波动挑结果。",
      },
      {
        id: "before-after",
        label: "本月给所有人上线 B 版，再与上月 A 版比较",
        correct: false,
        feedback: "流量来源、活动和季节都可能变化，前后差异不能只归因于页面版本。",
      },
      {
        id: "stop-on-spike",
        label: "实验开始后每小时查看，哪一版暂时领先就立刻停止并宣布胜出",
        correct: false,
        feedback: "短期随机波动可能制造领先。应在开始前约定分析窗口和停止规则。",
      },
    ],
    en: {
      title: "Which approach is closest to a valid A/B test for two sign-up guides?",
      options: [
        {
          id: "random-concurrent-metric",
          label:
            "During the same period, randomly assign eligible new visitors to A or B, predefine completion and error rates, and analyze after the agreed sample and duration",
          correct: true,
          feedback:
            "Correct. Concurrent random assignment reduces traffic and time differences, while predefined metrics and stopping rules limit result picking.",
        },
        {
          id: "before-after",
          label: "Show B to everyone this month and compare it with A from last month",
          correct: false,
          feedback:
            "Traffic sources, campaigns, and seasonality may change, so the difference cannot be attributed only to the page.",
        },
        {
          id: "stop-on-spike",
          label: "Check hourly and stop as soon as one version briefly leads",
          correct: false,
          feedback:
            "Short-term random variation can create a temporary lead. Set the analysis window and stopping rule before launch.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请为这两版注册引导整理 A/B 测试方案，先写清单一假设、参与条件、随机分流方式、主要指标、保护指标、分析时间和停止规则。检查埋点能否对两组使用同一口径。只生成方案和验证清单，不要自动启动实验、修改流量或把暂时领先写成胜出；统计判断需要数据人员确认。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Draft an A/B test plan for these two sign-up guides. State one hypothesis, eligibility, random assignment, the primary metric, guardrail metrics, analysis window, and stopping rule. Check that both groups use the same tracking definitions. Produce the plan and verification checklist only: do not start the experiment, change traffic, or call a temporary lead a winner. A data specialist should confirm the statistical decision.",
    },
  },
  demo: '<div class="product-mini ab-mini"><span>A<small>原版</small></span><i>50 / 50</i><span>B<small>新版</small></span><b>比较注册完成率</b></div>',
  modules: [
    {
      type: "concept-visual",
      title: "同一批访客怎样随机进入 A、B 两版并产生可比较结果",
      visualKind: "ab-test",
    },
    {
      type: "plain-explanation",
      title: "A/B 测试需要哪些基本条件",
      items: [
        {
          title: "一次实验只回答一个主要问题",
          text: "先写清改变什么、预期影响哪个主要指标，避免同时修改多处后无法解释结果来自哪里。",
        },
        {
          title: "同期随机分组并保持口径一致",
          text: "符合条件的用户随机进入各版本，两组的目标人群、事件定义和时间范围需要一致。",
        },
        {
          title: "提前约定怎样判断和停止",
          text: "主要指标、保护指标、样本需求和停止规则在开始前确定；统计显著也不自动代表业务影响足够大。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "{c:ab-test} 用随机对照比较版本带来的差异；普通前后对比只能看到变化，不能排除同时发生的其他因素。{c:feature-flag} 可以控制谁看到某个版本，但功能开关本身不等于实验设计。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["conversion-funnel", "feature-flag"],
    },
  ],
  en: {
    quote:
      "Do not choose between these sign-up pages by taste. Randomly split users and compare the same metric.",
    tagline:
      "An experiment that randomly assigns eligible users to variants and compares them using predefined metrics",
    desc: "Eligible new visitors can be randomly shown one of two sign-up pages during the same period, then compared on completion rate. A before-and-after comparison or changing metrics mid-test does not provide the same causal evidence.",
    demo: '<div class="product-mini ab-mini"><span>A<small>Control</small></span><i>50 / 50</i><span>B<small>Variant</small></span><b>Compare completion</b></div>',
    learning: {
      assumes:
        "You need to compare two options but may rely on before-and-after data, a few clicks, or personal preference.",
      outcome:
        "You can check whether an A/B test has a hypothesis, concurrent random assignment, predefined primary and guardrail metrics, and a stopping rule.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Randomly assign one visitor pool to A and B for a comparable result",
        visualKind: "ab-test",
      },
      {
        type: "plain-explanation",
        title: "What an A/B test needs",
        items: [
          {
            title: "Answer one main question",
            text: "Define the change and primary metric before running the experiment.",
          },
          {
            title: "Randomize concurrently with matching definitions",
            text: "Use the same eligible population, event definitions, and time window for both groups.",
          },
          {
            title: "Predefine the decision and stopping rule",
            text: "Set primary and guardrail metrics, sample needs, and stopping conditions before launch.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "An {c:ab-test} uses randomized comparison. A before-and-after report cannot remove other changes over time. A {c:feature-flag} can control exposure, but exposure control alone is not an experiment.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["conversion-funnel", "feature-flag"],
      },
    ],
  },
  prerequisites: ["mvp"],
});
