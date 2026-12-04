import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "smoke-test",
  name: "Smoke Test",
  cn: "冒烟测试",
  cat: "测试",
  quote: "新版本刚部署，先用几分钟检查首页、登录和预订入口，坏一个就先别继续。",
  tagline: "验证软件核心关键路径是否基本可用的极简冒烟测试。",
  desc: "例如先打开首页、完成一次登录并确认关键功能能回应；任一入口失败就先停止后续检查。它用很少的步骤判断新版本是否基本可用，不会逐项检查所有旧功能。",
  references: [
    {
      title: "ISTQB Glossary",
      title_en: "ISTQB Glossary",
      source: "ISTQB",
      url: "https://glossary.istqb.org/",
    },
  ],
  learning: {
    assumes: "知道新版本可能在最基本的启动或登录处就失败。",
    outcome: "能挑出少量一旦失败就应阻断后续检查的关键探针。",
  },
  lessonPractice: {
    title: "新构建部署后，首页打不开。团队下一步最合适的是？",
    options: [
      {
        id: "block-deeper-tests",
        label: "记录版本和失败现象，先阻断完整回归，修复后再从冒烟测试开始",
        correct: true,
        feedback: "对。首页是关键探针，失败说明当前版本不值得继续投入更深测试。",
      },
      {
        id: "continue-anyway",
        label: "继续运行所有支付、筛选和设置用例，最后再看首页",
        correct: false,
        feedback: "系统最基本入口已失败，后续大量结果难以解释且浪费时间。",
      },
      {
        id: "declare-regression",
        label: "判定所有回归用例均未通过",
        correct: false,
        feedback: "只凭首页失败不能判断所有旧功能；先把当前版本阻断并定位。",
      },
    ],
    en: {
      title:
        "After a new build deploys, the home page will not open. What should the team do next?",
      options: [
        {
          id: "block-deeper-tests",
          label:
            "Record the version and failure, block the full regression run, fix it, then restart from smoke tests",
          correct: true,
          feedback:
            "Correct. A failed key probe means this version is not worth deeper test investment yet.",
        },
        {
          id: "continue-anyway",
          label:
            "Run every payment, filtering, and settings case first, then revisit the home page",
          correct: false,
          feedback:
            "The basic entry is already broken, so many later results are hard to interpret and waste time.",
        },
        {
          id: "declare-regression",
          label: "Declare that every historical feature has regressed",
          correct: false,
          feedback:
            "One failed home page cannot establish that every old feature failed; block and locate the current version first.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "每次部署到测试环境后先跑冒烟测试：首页能打开、能登录、核心接口有响应。任一项失败就停止后续回归，记录版本和失败证据；三项都通过才继续。",
    en: {
      title: "You can say this to an AI Agent",
      text: "After every deployment to the test environment, run smoke tests: home opens, login works, and the core API responds. If any fails, stop later regression, record the version and evidence; continue only when all three pass.",
    },
  },
  detailKind: "testing-delivery-concept",
  demo: '<div class="testing-delivery-preview tdv-smoke-test"><div class="tdv-probes"><header><b>v2.14.0</b><em>进入深测</em></header><span>✓ GET /</span><span>✓ 登录</span><span>✓ GET /api/trips</span></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "新版本怎样先经过三道关键探针",
      visualKind: "smoke-test",
    },
    {
      type: "plain-explanation",
      title: "冒烟测试先回答什么",
      items: [
        {
          title: "快速评估当前构建的基本可用性",
          text: "首页打不开或登录完全失败时，继续跑几十条细节用例通常只会制造噪声。冒烟测试选择最基本、最关键的少量检查，尽早发现版本是否明显不可用。",
        },
        {
          title: "失败时要有明确阻断动作",
          text: "一项关键探针失败，就记录版本和现象，先修复或回退测试环境中的版本。通过冒烟不等于质量已经足够，只表示值得继续做更深入检查。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "冒烟测试不是完整回归测试，也不是只看服务有没有启动。它检查少量关键用户或系统能力，目标是快速决定继续还是阻断，而不是证明所有旧功能都没受影响。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["regression-test", "staging"],
    },
  ],
  en: {
    quote:
      "After a new version reaches testing, first check that home opens, login works, and the core API responds; if one fails, do not start full regression.",
    tagline:
      "A smoke test uses a few critical checks after a new build to decide whether the system is worth deeper testing.",
    desc: "A new version can open home, log in, and call a core API first; any failure blocks slower tests. It aims to decide “continue or stop” within minutes. Re-running every old feature and edge case is regression testing, not smoke testing.",
    demo: '<div class="testing-delivery-preview tdv-smoke-test"><div class="tdv-probes"><header><b>v2.14.0</b><em>CONTINUE</em></header><span>✓ GET /</span><span>✓ Sign in</span><span>✓ GET /api/trips</span></div></div>',
    learning: {
      assumes: "You know a new version can fail at basic startup or login.",
      outcome: "You can select a few probes whose failure should block later checks.",
    },
    lessonPractice: {
      title:
        "After a new build deploys, the home page will not open. What should the team do next?",
      options: [
        {
          id: "block-deeper-tests",
          label:
            "Record the version and failure, block the full regression run, fix it, then restart from smoke tests",
          correct: true,
          feedback:
            "Correct. A failed key probe means this version is not worth deeper test investment yet.",
        },
        {
          id: "continue-anyway",
          label:
            "Run every payment, filtering, and settings case first, then revisit the home page",
          correct: false,
          feedback:
            "The basic entry is already broken, so many later results are hard to interpret and waste time.",
        },
        {
          id: "declare-regression",
          label: "Declare that every historical feature has regressed",
          correct: false,
          feedback:
            "One failed home page cannot establish that every old feature failed; block and locate the current version first.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "After every deployment to the test environment, run smoke tests: home opens, login works, and the core API responds. If any fails, stop later regression, record the version and evidence; continue only when all three pass.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How a new version passes three key probes first",
        visualKind: "smoke-test",
      },
      {
        type: "plain-explanation",
        title: "What smoke testing asks first",
        items: [
          {
            title: "Decide whether deeper work is worthwhile",
            text: "If home cannot open or login wholly fails, dozens of detailed cases mostly create noise. Smoke tests select the few basic, critical capabilities that expose an obviously unusable version early.",
          },
          {
            title: "A failure needs a blocking action",
            text: "Record the version and symptom, then fix or replace the test-environment version. Passing smoke does not mean enough quality; it only means deeper testing is worthwhile.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "Smoke testing is neither full regression nor merely checking that a service started. It checks a few critical abilities to decide continue or block, not to prove every old feature remains intact.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["regression-test", "staging"],
      },
    ],
    distinctions: [
      {
        targetId: "regression-test",
        label: "Regression test",
        text: "A {c:smoke-test} uses a few key paths to decide quickly whether a new build is worth deeper testing. A {c:regression-test} more broadly checks that a change did not break existing behavior.",
      },
    ],
  },
  aliases: ["冒烟测试", "主流程冒烟", "基线可用性测试"],
  distinctions: [
    {
      targetId: "regression-test",
      label: "回归测试",
      text: "{c:smoke-test} 用少量关键路径快速决定新构建能否继续测试；{c:regression-test} 更系统地确认修改没有破坏原有功能。",
    },
  ],
  prerequisites: ["build", "test-case"],
});
