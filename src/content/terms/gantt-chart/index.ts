import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "gantt-chart",
  name: "Gantt Chart",
  cn: "甘特图",
  cat: "产品规划",
  detailKind: "technology",
  tagline: "用时间轴横条展示任务起止时间、持续周期、里程碑和依赖关系的排期图",
  desc: "例如，版本发布可以先完成交互设计，再开发并测试；开发延期会推动依赖它的测试和发布日期。甘特图适合检查排期影响，但未知工期不能被伪装成精确日期。",
  quote: "把设计、开发、测试和上线排到时间轴上，标出谁依赖谁，延期以后也要看得出后面会受什么影响。",
  aliases: ["Gantt", "甘特排期", "甘特图表", "Gantt Diagram"],
  references: [
    {
      title: "使用甘特图视图",
      title_en: "Work with the Gantt Chart View",
      source: "Microsoft Support",
      url: "https://support.microsoft.com/en-us/project/work-with-the-gantt-chart-view",
    },
    {
      title: "什么是甘特图？",
      title_en: "What Is a Gantt Chart?",
      source: "Atlassian",
      url: "https://www.atlassian.com/agile/project-management/gantt-chart",
    },
  ],
  learning: {
    assumes: "需要协调多项任务的时间和先后关系，但容易把目标规划、待办顺序与具体排期混在一起。",
    outcome: "能从甘特图读出任务起止、持续时间、依赖和里程碑，并判断一项延期会影响哪些后续任务。",
  },
  lessonPractice: {
    title: "下面哪组信息最适合进入“行程协作功能”的甘特图？",
    options: [
      {
        id: "tasks-duration-dependencies",
        label: "交互设计 3 天；完成后才能开发 5 天；开发结束后测试 2 天；测试通过是发布里程碑",
        correct: true,
        feedback: "对。这组信息包含具体任务、持续时间、依赖和里程碑，可以放到时间轴上检查排期。",
      },
      {
        id: "product-direction",
        label: "今年希望让更多旅行者能够顺利与同行者协作",
        correct: false,
        feedback: "这是产品目标和方向，适合路线图；它还没有形成可以安排起止时间的具体任务。",
      },
      {
        id: "unknown-dates",
        label: "所有未知任务都先填明天下午完成，让图表看起来完整",
        correct: false,
        feedback: "虚构日期会让依赖和风险失真。缺少估算时应明确标注待确认。",
      },
    ],
    en: {
      title: "Which information belongs in the Gantt chart for a trip-collaboration feature?",
      options: [
        {
          id: "tasks-duration-dependencies",
          label:
            "Interaction design takes 3 days; development takes 5 days after design; testing takes 2 days after development; passing tests is the release milestone",
          correct: true,
          feedback:
            "Correct. It contains tasks, durations, dependencies, and a milestone that can be placed on a timeline.",
        },
        {
          id: "product-direction",
          label: "This year we want more travelers to collaborate successfully with companions",
          correct: false,
          feedback:
            "That is a product goal suited to a roadmap, not yet a set of schedulable tasks.",
        },
        {
          id: "unknown-dates",
          label: "Set every unknown task to finish tomorrow afternoon so the chart looks complete",
          correct: false,
          feedback:
            "Invented dates distort dependencies and risk. Unknown estimates should remain visibly unresolved.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请根据这些已经确认的任务、负责人、工期和依赖，为“行程协作功能”整理甘特图初稿。标出任务起止、依赖线和发布里程碑，并模拟开发延期 2 天后的影响。缺少工期或依赖的项目标成待估算，不要补假日期。最后列出会改变发布日期的依赖和仍需确认的风险。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Using these confirmed tasks, owners, durations, and dependencies, draft a Gantt chart for the trip-collaboration feature. Show task dates, dependency links, and the release milestone, then simulate a two-day development delay. Mark missing durations or dependencies as estimates needed instead of inventing dates. Finish with the dependencies that can move the release and the risks still open.",
    },
  },
  demo: '<div class="product-mini gantt-mini"><small>8 月</small><span style="--start:1;--span:3">设计</span><span style="--start:4;--span:5">开发</span><span style="--start:9;--span:2">测试</span></div>',
  modules: [
    {
      type: "concept-visual",
      title: "开发延期以后，依赖它的测试和发布日期怎样变化",
      visualKind: "gantt-chart",
    },
    {
      type: "plain-explanation",
      title: "甘特图需要呈现哪些排期信息",
      items: [
        {
          title: "横条编码起止和持续时间",
          text: "横条在时间轴上的位置表示开始和结束，长度表示持续时间，不能只依靠颜色区分任务。",
        },
        {
          title: "依赖说明任务怎样相互影响",
          text: "当前置任务推迟时，连接的后续任务和里程碑可能一起移动，依赖关系应当可以追溯。",
        },
        {
          title: "估算必须保留不确定性",
          text: "未知工期、外部审批和高风险依赖需要明确标记，图表的整齐不能代替真实依据。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "{c:gantt-chart} 关心已经选定任务何时开始、持续多久以及依赖谁；{c:product-roadmap} 关心产品为什么向某个方向发展；{c:product-backlog} 关心候选工作当前怎样排序。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["staging", "deployment"],
    },
  ],
  en: {
    quote:
      "Put design, development, testing, and launch on a timeline with dependencies, and show what a delay changes.",
    tagline:
      "A schedule chart that uses timeline bars to show task dates, duration, milestones, and dependencies",
    desc: "A release can require interaction design before development and testing. If development moves, dependent testing and the launch milestone move too. A Gantt chart exposes schedule impact, but unknown durations should not become invented dates.",
    demo: '<div class="product-mini gantt-mini"><small>August</small><span style="--start:1;--span:3">Design</span><span style="--start:4;--span:5">Build</span><span style="--start:9;--span:2">Test</span></div>',
    learning: {
      assumes:
        "You need to coordinate task timing and sequence but may confuse direction, ordering, and scheduling.",
      outcome:
        "You can read task dates, duration, dependencies, and milestones from a Gantt chart and identify what a delay affects.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "See how a development delay moves testing and release",
        visualKind: "gantt-chart",
      },
      {
        type: "plain-explanation",
        title: "What a Gantt chart needs to show",
        items: [
          {
            title: "Bars encode dates and duration",
            text: "Position shows start and finish, while length shows duration.",
          },
          {
            title: "Dependencies expose schedule impact",
            text: "When a predecessor moves, connected tasks and milestones may move with it.",
          },
          {
            title: "Estimates preserve uncertainty",
            text: "Unknown duration, external approval, and risky dependencies need visible labels rather than invented dates.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "A {c:gantt-chart} schedules selected tasks, a {c:product-roadmap} explains product direction, and a {c:product-backlog} orders candidate work.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["staging", "deployment"],
      },
    ],
  },
  prerequisites: ["product-roadmap"],
});
