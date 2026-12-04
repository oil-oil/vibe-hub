import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "test-case",
  name: "Test Case",
  cn: "测试用例",
  cat: "测试",
  quote: "把登录失败写成一条别人也能照着重现的测试：准备什么、点哪里、最后应该看到什么。",
  tagline: "测试用例是写明前置条件、操作步骤、输入和预期结果的一次可重复检查。",
  desc: "例如先准备一个已注册账号，再输入错误密码并点击登录，预期页面拒绝进入且在密码框附近说明原因。测试计划安排的是整体范围和资源，不是某一次具体检查。",
  references: [
    {
      title: "ISTQB Glossary",
      title_en: "ISTQB Glossary",
      source: "ISTQB",
      url: "https://glossary.istqb.org/",
    },
  ],
  learning: {
    assumes: "知道一个页面可以有成功和失败两种结果。",
    outcome: "能写出别人可照着执行，并能把实际结果与预期结果对照的测试用例。",
  },
  lessonPractice: {
    title: "下面哪段最像可执行的“错误密码”测试用例？",
    options: [
      {
        id: "repeatable-case",
        label: "准备已注册账号，输入正确邮箱和错误密码；点登录；预期留在登录页并显示“密码不正确”",
        correct: true,
        feedback: "对。起点、输入、动作和预期结果齐全，别人可以重复执行。",
      },
      {
        id: "broad-plan",
        label: "准备已注册账号，依次尝试几组密码，记录登录页出现的结果",
        correct: false,
        feedback: "它有准备和操作，但没有写明这次检查期待什么结果，执行者无法直接判断通过或失败。",
      },
      {
        id: "implementation-note",
        label: "输入任意邮箱和错误密码；点登录；预期统一显示“密码不正确”",
        correct: false,
        feedback:
          "邮箱是否属于已注册账号会改变合理结果；起点不明确时，这条预期可能把“账号不存在”也误判成密码错误。",
      },
    ],
    en: {
      title: "Which text most resembles an executable wrong-password test case?",
      options: [
        {
          id: "repeatable-case",
          label:
            "Prepare a registered account, enter its email and a wrong password, sign in, and expect to remain on the login page with “incorrect password”",
          correct: true,
          feedback:
            "Correct. It has a starting point, input, action, and expected result that someone else can repeat.",
        },
        {
          id: "broad-plan",
          label:
            "Prepare a registered account, try several passwords, and record whatever the login page shows",
          correct: false,
          feedback:
            "It has setup and actions but no expected result, so the executor cannot directly decide pass or fail.",
        },
        {
          id: "implementation-note",
          label:
            "Enter any email and a wrong password, sign in, and always expect “incorrect password”",
          correct: false,
          feedback:
            "Whether the email belongs to a registered account can change the valid result. The starting condition is too vague for that expectation.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请为错误密码登录补一条测试用例：写清准备条件、输入、操作和预期结果。实现后按这条用例实际操作一次，确认不会进入账户页且错误提示清楚。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add a wrong-password login test case with preconditions, input, action, and expected result. After implementation, actually run it once and confirm it does not enter the account page and the error is clear.",
    },
  },
  detailKind: "testing-delivery-concept",
  demo: '<div class="testing-delivery-preview tdv-test-case"><div class="tdv-login"><small>member@trip.test</small><span>•••• wrong-2026</span><button>登录</button><em>! 密码不正确</em></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "错误密码怎样经过一条完整测试用例",
      visualKind: "test-case",
    },
    {
      type: "plain-explanation",
      title: "一条用例需要留下什么",
      items: [
        {
          title: "先给出相同的起点和动作",
          text: "写明账号状态、输入值和点击步骤，别人才能复现同一情形。自动化测试也需要稳定的准备与操作，而不是依赖上一次残留的数据。",
        },
        {
          title: "预期结果要能与实际结果相比",
          text: "用例不只记录“测试过”。它应写清应该看到什么，再保留实际看到的页面、接口结果或失败信息，方便定位差异。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "测试用例不是整个测试计划。计划会安排范围、角色和时间；单个用例只描述一次具体检查。它也不保证所有风险都被覆盖，需要与验收标准和风险判断一起使用。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["acceptance-criteria", "test-fixture"],
    },
  ],
  en: {
    quote:
      "Write a failed-login test case so another person can use the same account and steps and see the same result.",
    tagline:
      "A test case is one repeatable check that states preparation, action, input, and expected result.",
    desc: "Prepare a registered account, enter its email with a wrong password, submit, and expect an explanation without entering the account page. This lets people or automation check the same thing. “Test login” is a test plan, not one executable case.",
    demo: '<div class="testing-delivery-preview tdv-test-case"><div class="tdv-login"><small>member@trip.test</small><span>•••• wrong-2026</span><button>Sign in</button><em>! Incorrect password</em></div></div>',
    learning: {
      assumes: "You know a page can have success and failure results.",
      outcome:
        "You can write a test case another person can execute and compare with its expected result.",
    },
    lessonPractice: {
      title: "Which text most resembles an executable wrong-password test case?",
      options: [
        {
          id: "repeatable-case",
          label:
            "Prepare a registered account, enter its email and a wrong password, sign in, and expect to remain on the login page with “incorrect password”",
          correct: true,
          feedback:
            "Correct. It has a starting point, input, action, and expected result that someone else can repeat.",
        },
        {
          id: "broad-plan",
          label:
            "Prepare a registered account, try several passwords, and record whatever the login page shows",
          correct: false,
          feedback:
            "It has setup and actions but no expected result, so the executor cannot directly decide pass or fail.",
        },
        {
          id: "implementation-note",
          label:
            "Enter any email and a wrong password, sign in, and always expect “incorrect password”",
          correct: false,
          feedback:
            "Whether the email belongs to a registered account can change the valid result. The starting condition is too vague for that expectation.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add a wrong-password login test case with preconditions, input, action, and expected result. After implementation, actually run it once and confirm it does not enter the account page and the error is clear.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How a wrong password travels through one full test case",
        visualKind: "test-case",
      },
      {
        type: "plain-explanation",
        title: "What one case needs to retain",
        items: [
          {
            title: "Give the same starting point and action",
            text: "State the account condition, input, and clicks so another person can reproduce the situation. Automation also needs stable preparation, not data left from a prior run.",
          },
          {
            title: "Compare expectation with reality",
            text: "A case does not merely say “tested.” It records what should appear and what actually appeared, including a page, response, or failure information when useful.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "A test case is not a complete test plan. A plan assigns scope, people, and time; one case describes one concrete check. It also cannot cover every risk by itself.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["acceptance-criteria", "test-fixture"],
      },
    ],
    distinctions: [
      {
        targetId: "acceptance-criteria",
        label: "Acceptance criteria",
        text: "A {c:test-case} is one repeatable check. {c:acceptance-criteria} are the conditions stakeholders use to decide whether the result is acceptable.",
      },
    ],
  },
  aliases: ["Test Case", "测试案例"],
  distinctions: [
    {
      targetId: "acceptance-criteria",
      label: "验收标准",
      text: "{c:test-case} 是一次可重复执行的具体检查；{c:acceptance-criteria} 是利益相关者用来判断成果是否可接受的条件。",
    },
  ],
  prerequisites: ["acceptance-criteria"],
});
