import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "dogfooding",
  name: "Dogfooding",
  cn: "内部试用",
  cat: "数据与验证",
  quote: "这个工具我们打算先让团队自己每天真用两周，把卡手的地方踩出来再对外公开，这叫什么？",
  tagline: "在正式面向外部用户发布前，先由团队自己在真实日常工作里持续使用自家产品的做法。",
  desc: "例如开发团队在公开发布会议纪要工具前，先连续两周用它记录公司真实例会，从而提前撞见长录音中断和粘贴格式错乱等问题。它把真实工作负载带到发布之前，但团队成员熟悉背景和入口，仍不能替代面向外部新手的可用性验证。",
  aliases: ["吃自己的狗粮", "Eating your own dog food", "内测自用", "内部狗粮"],
  prerequisites: ["mvp", "smoke-test"],
  references: [
    {
      title: "Microsoft Engineering Playbook：通过内部试用收集早期反馈",
      title_en: "Dogfooding in engineering practices",
      source: "Microsoft Learn",
      url: "https://learn.microsoft.com/en-us/devops/deliver/shift-left-make-testing-fast-and-reliable",
    },
    {
      title: "可用性测试基础（为何需要真实外部用户）",
      title_en: "Usability Testing 101",
      source: "Nielsen Norman Group",
      url: "https://www.nngroup.com/articles/usability-testing-101/",
    },
  ],
  distinctions: [
    {
      targetId: "smoke-test",
      label: "冒烟测试",
      text: "{c:smoke-test} 是在发布前按清单快速走一遍主流程，确认核心功能没挂；{c:dogfooding} 是团队把产品当成真实日常工具连续使用，暴露长期和边缘场景里的摩擦。",
    },
    {
      label: "Beta 测试",
      text: "Beta 测试面向外部受邀或公开用户提前试用；{c:dogfooding} 的使用者是开发或公司内部成员，重点是先自己踩掉明显缺陷和顺手度问题。",
    },
  ],
  learning: {
    assumes: "做过一个自己或身边人会用到的网页或小工具。",
    outcome:
      "能设计一次聚焦真实任务的内部试用，把使用中暴露的卡点转成可复现修复项，并识别它相对外部用户测试的盲区。",
  },
  lessonPractice: {
    title:
      "你和两位同伴连续两周用自研记账工具记录每日开支，修掉了 6 个卡点，大家用起来都很顺手。准备直接面向零基础用户公开发布时，下面哪个判断更准确？",
    options: [
      {
        id: "still-check-new-users",
        label: "内部试用已排除日常高频障碍，但仍应找几位外部新手观察首次上手是否困惑",
        feedback:
          "对。团队自己熟悉按钮含义和操作捷径，容易忽略陌生用户第一次打开时的引导和术语门槛。",
        correct: true,
      },
      {
        id: "skip-external",
        label: "团队自己用两周没再遇到问题，说明新手体验和引导已经完全不需要再测",
        feedback:
          "内部成员自带背景知识，对默认入口和专有说法习以为常，不能代表零基础用户的首次体验。",
        correct: false,
      },
      {
        id: "dogfood-useless",
        label: "内部试用只能算开发者主观感受，发现的 6 个卡点不能作为修改依据",
        feedback:
          "真实日常使用暴露的崩溃、丢数据和流程断点属于可靠一手证据，价值很大，只是不能代替外部视角。",
        correct: false,
      },
    ],
    en: {
      title:
        "You and two teammates used your own expense tracker daily for two weeks, fixed 6 friction points, and now find it smooth. Before launching to first-time external users, which judgment is most accurate?",
      options: [
        {
          id: "still-check-new-users",
          label:
            "Dogfooding cleared daily friction, but you should still observe a few external beginners trying it for the first time",
          feedback:
            "Correct. Teammates already know the labels and shortcuts, so first-time onboarding gaps often stay invisible until external beginners try it.",
          correct: true,
        },
        {
          id: "skip-external",
          label:
            "Two smooth weeks of internal use prove onboarding and first-time clarity need no further testing",
          feedback:
            "Internal context masks confusing terms and hidden entry points that trip up brand-new users.",
          correct: false,
        },
        {
          id: "dogfood-useless",
          label:
            "Internal use is only subjective opinion, so those 6 issues are not valid grounds for fixes",
          feedback:
            "Bugs, data loss, and workflow friction hit during real daily tasks are concrete evidence—they just do not replace external testing.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "我们准备先内部试用这个会议纪要工具一周。请帮我在页面角落加一个轻量的内部反馈入口，点击时自动带上当前页面路径和最近一条报错信息，方便团队把真实使用中遇到的卡点按复现步骤记下来；同时不要影响正式页面的布局和性能。",
    en: {
      title: "You can say this to an AI Agent",
      text: "We are dogfooding this meeting-notes tool internally for a week. Add a lightweight internal feedback button that captures the current route and the latest error message so teammates can log real friction with reproduction steps, without disrupting the main layout or performance.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="record-preview"><header class="record-header"><strong>会议纪要工具 · 内部试用第 2 天</strong><span class="record-status is-error">真实场景暴露 2 处卡点</span></header><div class="record-content"><div class="record-row"><span>45 分钟真实例会录音</span><strong class="is-error">弱网上传中断，无法续传</strong></div><div class="record-row"><span>粘贴结果到文档</span><strong class="is-error">待办列表缩进错乱</strong></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "一次内部试用怎样把真实使用问题提前暴露出来",
      visualKind: "dogfooding",
      example: {
        label: "内部试用（Dogfooding）完整案例",
        steps: [
          {
            id: "demo-only",
            label: "失败前",
            demo: '<header class="record-header"><strong>会议纪要工具 · 仅用演示数据测试</strong><span class="record-status">看起来都能用</span></header><div class="record-content"><div class="record-row"><span>测试样本</span><strong>30 秒安静录音 · 短标题</strong></div><div class="record-row"><span>隐藏风险</span><strong class="is-error">没人每天真用，长会议与弱网场景未验证</strong></div></div>',
            caption:
              "失败前：只用 30 秒演示录音跑通了页面，功能看似完整，但还没在真实工作压力下用过。",
            action: {
              label: "团队真实开会连续试用一周",
              target: "daily-use",
            },
          },
          {
            id: "daily-use",
            label: "真实试用",
            demo: '<header class="record-header"><strong>内部试用 · 第 2 天真实周会</strong><span class="record-status is-error">当场遇到阻塞</span></header><div class="record-content"><div class="record-row"><span>真实输入</span><strong>45 分钟多人例会 · 办公室切 Wi-Fi</strong></div><div class="record-row"><span>暴露问题 1</span><strong class="is-error">上传到 80% 断网，只能重头再传</strong></div><div class="record-row"><span>暴露问题 2</span><strong class="is-error">复制纪要贴进飞书后待办层级全乱</strong></div></div>',
            caption:
              "补了什么：团队把正在做的产品替换成真实例会工具，第二天就暴露出演示数据测不出来的断点和格式问题。",
            action: {
              label: "记录复现步骤并修复",
              target: "feedback-fix",
            },
          },
          {
            id: "feedback-fix",
            label: "回流修复",
            demo: '<header class="record-header"><strong>问题回流待办 · 按复现步骤修复</strong><span class="record-status is-success">已补齐两项</span></header><div class="record-content"><div class="record-row"><span>分片上传与断网重试</span><strong class="is-success">✓ 断网恢复后继续上传</strong></div><div class="record-row"><span>复制格式修正</span><strong class="is-success">✓ 粘贴进飞书与 Notion 保持缩进</strong></div></div>',
            caption:
              "反馈怎样回来：每个真实卡点带上录音时长、网络变化和粘贴目标，直接变成可验证的修复项并重新投入次日例会。",
            action: {
              label: "查看一周后结果与边界",
              target: "boundary",
            },
          },
          {
            id: "boundary",
            label: "改善与边界",
            demo: '<header class="record-header"><strong>内部试用第 7 天 · 复盘</strong><span class="record-status is-success">连续 5 场例会零阻塞</span></header><div class="record-content"><div class="record-row"><span>可观察改善</span><strong class="is-success">长录音上传成功率与粘贴格式均达标</strong></div><div class="record-row"><span>仍不保证什么</span><strong>外部新手首次打开是否看得懂入口与术语</strong></div></div>',
            caption:
              "什么算改善与边界：内部连续多场真实例会无阻塞完成记录；但团队熟悉背景，公开前仍需找外部新手做首次上手测试。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "做内部试用时怎样才不流于形式",
      items: [
        {
          title: "用真实任务替换演示数据",
          text: "不要在空账号里随便点两下就结束。用真实的文档长度、真实图片体积、真实网络波动去完成一件今天本来就要干的活，才能踩出真正的摩擦点。",
        },
        {
          title: "边用边记复现条件，不只写“不好用”",
          text: "遇到卡顿时立刻记下做了哪一步、输入了什么、界面出现什么结果，让问题可以直接交给 AI 或开发者定位和验收。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "内部试用不能替代什么",
      text: "开发团队熟悉产品的术语、快捷键和理想路径，很容易对含糊的文案和隐藏入口视而不见。如果目标用户是不同行业或零基础人群，内部用顺之后仍要安排外部用户观察或小范围 Beta 试用。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["mvp", "smoke-test", "heuristic-evaluation"],
    },
  ],
  en: {
    quote:
      "Before opening this tool to the public, we want our own team to use it in daily work for two weeks to catch rough edges—what is that practice called?",
    tagline:
      "Using your own product in real daily work internally before releasing it to external users.",
    desc: "Before launching a meeting-notes tool publicly, a team uses it for every real internal meeting for two weeks, exposing long-recording upload drops and broken paste formatting early. Dogfooding brings realistic workload before launch, though internal familiarity cannot replace usability checks with first-time external users.",
    demo: '<div class="record-preview"><header class="record-header"><strong>Meeting notes · Dogfooding day 2</strong><span class="record-status is-error">2 real issues hit</span></header><div class="record-content"><div class="record-row"><span>45-min real meeting audio</span><strong class="is-error">Upload drops on Wi-Fi switch, no resume</strong></div><div class="record-row"><span>Paste into team doc</span><strong class="is-error">Action-item indentation breaks</strong></div></div></div>',
    learning: {
      assumes: "You have built a page or small tool that you or teammates could actually use.",
      outcome:
        "Plan a realistic dogfooding cycle, turn daily friction into reproducible fixes, and recognize what still requires external user testing.",
    },
    distinctions: [
      {
        targetId: "smoke-test",
        label: "Smoke Test",
        text: "A {c:smoke-test} runs a quick checklist of main paths before release to ensure the build is alive. {c:dogfooding} means relying on the product for real everyday work to uncover friction and edge cases over time.",
      },
      {
        label: "Beta Testing",
        text: "Beta testing invites external users to try an upcoming release early. {c:dogfooding} happens inside the team or company first to catch obvious defects and workflow pain before external exposure.",
      },
    ],
    lessonPractice: {
      title:
        "You and two teammates used your own expense tracker daily for two weeks, fixed 6 friction points, and now find it smooth. Before launching to first-time external users, which judgment is most accurate?",
      options: [
        {
          id: "still-check-new-users",
          label:
            "Dogfooding cleared daily friction, but you should still observe a few external beginners trying it for the first time",
          feedback:
            "Correct. Teammates already know the labels and shortcuts, so first-time onboarding gaps often stay invisible until external beginners try it.",
          correct: true,
        },
        {
          id: "skip-external",
          label:
            "Two smooth weeks of internal use prove onboarding and first-time clarity need no further testing",
          feedback:
            "Internal context masks confusing terms and hidden entry points that trip up brand-new users.",
          correct: false,
        },
        {
          id: "dogfood-useless",
          label:
            "Internal use is only subjective opinion, so those 6 issues are not valid grounds for fixes",
          feedback:
            "Bugs, data loss, and workflow friction hit during real daily tasks are concrete evidence—they just do not replace external testing.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "We are dogfooding this meeting-notes tool internally for a week. Add a lightweight internal feedback button that captures the current route and the latest error message so teammates can log real friction with reproduction steps, without disrupting the main layout or performance.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How dogfooding surfaces real workflow problems before launch",
        visualKind: "dogfooding",
        example: {
          label: "Dogfooding complete case",
          steps: [
            {
              id: "demo-only",
              label: "Before dogfooding",
              demo: '<header class="record-header"><strong>Meeting notes · Demo data only</strong><span class="record-status">Looks ready</span></header><div class="record-content"><div class="record-row"><span>Test input</span><strong>30-second quiet clip · Short title</strong></div><div class="record-row"><span>Hidden risk</span><strong class="is-error">Nobody uses it daily; long meetings and network drops untested</strong></div></div>',
              caption:
                "Before: the app passed with a 30-second sample clip, hiding issues that only appear under real meeting workloads.",
              action: {
                label: "Use it in real team meetings for a week",
                target: "daily-use",
              },
            },
            {
              id: "daily-use",
              label: "Real daily use",
              demo: '<header class="record-header"><strong>Dogfooding · Day 2 weekly sync</strong><span class="record-status is-error">Blocked in real work</span></header><div class="record-content"><div class="record-row"><span>Real input</span><strong>45-min multi-speaker call · Wi-Fi handoff</strong></div><div class="record-row"><span>Issue 1</span><strong class="is-error">Upload drops at 80% with no resume</strong></div><div class="record-row"><span>Issue 2</span><strong class="is-error">Pasted action items lose indentation in team docs</strong></div></div>',
              caption:
                "What changed: switching real team syncs onto the product surfaced upload and formatting failures by day two.",
              action: {
                label: "Log repro steps and fix both",
                target: "feedback-fix",
              },
            },
            {
              id: "feedback-fix",
              label: "Feedback & fixes",
              demo: '<header class="record-header"><strong>Logged issues · Verified fixes</strong><span class="record-status is-success">2 blockers resolved</span></header><div class="record-content"><div class="record-row"><span>Chunked upload & retry</span><strong class="is-success">✓ Resumes after brief disconnect</strong></div><div class="record-row"><span>Clipboard formatting</span><strong class="is-success">✓ Indentation preserved in docs</strong></div></div>',
              caption:
                "How feedback returns: each friction point includes clip length, network drop, and paste target so fixes are verified in the next real meeting.",
              action: {
                label: "Review day-7 outcome and boundary",
                target: "boundary",
              },
            },
            {
              id: "boundary",
              label: "Outcome & boundary",
              demo: '<header class="record-header"><strong>Dogfooding day 7 · Review</strong><span class="record-status is-success">5 meetings completed cleanly</span></header><div class="record-content"><div class="record-row"><span>Observed improvement</span><strong class="is-success">Long uploads and doc pasting pass reliably</strong></div><div class="record-row"><span>Still not guaranteed</span><strong>Whether external first-time users understand the entry points</strong></div></div>',
              caption:
                "Observed outcome and boundary: five real meetings ran smoothly, yet first-time external users still need separate onboarding observation.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Making dogfooding genuinely useful",
        items: [
          {
            title: "Use real tasks instead of toy data",
            text: "Do not just click around an empty account. Run real document sizes, real files, and imperfect networks on work you actually need to finish today.",
          },
          {
            title: "Record reproduction context immediately",
            text: "When friction hits, capture the step, input, and visible output rather than writing “feels clunky,” so an Agent or developer can reproduce and verify the fix.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What dogfooding cannot replace",
        text: "Builders already know the domain vocabulary, shortcuts, and intended flow, which blinds them to confusing labels or hidden controls. When your audience has a different background, follow dogfooding with external usability observation or a beta release.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["mvp", "smoke-test", "heuristic-evaluation"],
      },
    ],
  },
});
