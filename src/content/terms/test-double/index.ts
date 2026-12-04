import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "test-double",
  name: "Test Double",
  cn: "测试替身",
  cat: "测试",
  quote: "单测别真的扣款，用一个可控的支付替身返回成功和超时，再检查订单模块怎么处理。",
  tagline: "测试替身是在检查时，用可控制的假对象代替真实外部服务的做法。",
  desc: "例如检查订单处理时，可以让一个假的支付服务按要求返回成功、拒绝或超时，再看订单页面如何处理。它适合隔开缓慢或不稳定的外部服务；要确认真实服务能连通，仍要做连通检查。",
  references: [
    {
      title: "ISTQB Glossary",
      title_en: "ISTQB Glossary",
      source: "ISTQB",
      url: "https://glossary.istqb.org/",
    },
    {
      title: "Jest Mock Functions",
      title_en: "Jest Mock Functions",
      source: "Jest",
      url: "https://jestjs.io/docs/mock-functions",
    },
  ],
  learning: {
    assumes: "知道一个页面或模块可能依赖支付、邮件或第三方 API。",
    outcome: "能判断何时要隔离不可控依赖，何时仍需用真实服务做连接验证。",
  },
  lessonPractice: {
    title: "你要验证“支付被拒绝时页面显示重试入口”，真实支付沙箱偶尔不可用。最合适的是？",
    options: [
      {
        id: "controlled-double",
        label: "让支付测试替身稳定返回拒绝，再断言页面显示重试入口",
        correct: true,
        feedback: "对。测试重点是页面如何处理拒绝，替身让这个前提可重复。",
      },
      {
        id: "wait-real-service",
        label: "一直等真实支付服务恰好返回拒绝",
        correct: false,
        feedback: "前提不可控，测试会慢且不稳定，难以重复。",
      },
      {
        id: "claim-integration",
        label: "只用替身通过，就宣布真实支付集成已验证",
        correct: false,
        feedback: "替身不证明真实服务连接、认证或协议没有问题。",
      },
    ],
    en: {
      title:
        "You need to verify that a rejected payment shows a retry entry, but the real payment sandbox is sometimes unavailable. What is best?",
      options: [
        {
          id: "controlled-double",
          label:
            "Have a payment test double consistently return rejection, then assert the page shows retry",
          correct: true,
          feedback:
            "Correct. The test asks how the page handles rejection, and the double makes that prerequisite repeatable.",
        },
        {
          id: "wait-real-service",
          label: "Wait until the real payment service happens to reject",
          correct: false,
          feedback: "The prerequisite is uncontrolled, slow, unstable, and hard to repeat.",
        },
        {
          id: "claim-integration",
          label: "If the double passes, declare real payment integration verified",
          correct: false,
          feedback:
            "A double does not prove real service connection, authentication, or protocol works.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请为支付被拒绝补一个测试替身，让它稳定返回拒绝；验证页面会显示可点击的重试入口。另保留一条受控环境的真实支付连接检查，不要用替身结果代替它。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add a test double that consistently returns payment rejection and verify the page shows a clickable retry entry. Keep one controlled-environment real payment connection check as well; do not substitute the double result for it.",
    },
  },
  detailKind: "testing-delivery-concept",
  demo: '<div class="testing-delivery-preview tdv-test-double"><div class="tdv-request"><header>POST /payments</header><dl><dt>endpoint</dt><dd>stub://payment</dd><dt>amount</dt><dd>120</dd><dt>response</dt><dd class="is-pass">{"{ paid }"}</dd></dl></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "订单模块怎样在真实支付服务与可控替身间切换",
      visualKind: "test-double",
    },
    {
      type: "plain-explanation",
      title: "替身让什么变得可测试",
      items: [
        {
          title: "把难以安排的结果变成稳定输入",
          text: "真实支付服务未必能随时制造“被拒绝”或“超时”。测试替身可按用例返回指定结果，让失败提示、重试或记录逻辑得到可重复检查。",
        },
        {
          title: "替身要对应要验证的边界",
          text: "若目标是订单模块面对拒绝时的行为，替身很合适；若目标是确认与真实支付商的协议和认证仍可用，就必须在受控环境做真实连接验证。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "测试替身不是生产环境里的模拟服务，也不等于所有 Mock。它只在测试中替代某个依赖；它能证明被测模块如何应对预设结果，不能证明真实依赖当前一定正常。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["unit-test", "integration-test"],
    },
  ],
  en: {
    quote:
      "When testing an order failure message, use a controllable payment test double that returns “payment rejected” instead of depending on the real payment service every time.",
    tagline:
      "A test double is a controllable object that replaces a real dependency during testing.",
    desc: "When an order module requests payment, a double can reliably return success, rejection, or timeout so tests verify how the page handles each. Mock, stub, fake, and spy can be different kinds of test double; not every double is simply a Mock, and it cannot prove a real service is connected.",
    demo: '<div class="testing-delivery-preview tdv-test-double"><div class="tdv-request"><header>POST /payments</header><dl><dt>endpoint</dt><dd>stub://payment</dd><dt>amount</dt><dd>120</dd><dt>response</dt><dd class="is-pass">{"{ paid }"}</dd></dl></div></div>',
    learning: {
      assumes: "You know a page or module may depend on payment, email, or a third-party API.",
      outcome:
        "You can tell when to isolate an uncontrolled dependency and when a real-service connection still needs verification.",
    },
    lessonPractice: {
      title:
        "You need to verify that a rejected payment shows a retry entry, but the real payment sandbox is sometimes unavailable. What is best?",
      options: [
        {
          id: "controlled-double",
          label:
            "Have a payment test double consistently return rejection, then assert the page shows retry",
          correct: true,
          feedback:
            "Correct. The test asks how the page handles rejection, and the double makes that prerequisite repeatable.",
        },
        {
          id: "wait-real-service",
          label: "Wait until the real payment service happens to reject",
          correct: false,
          feedback: "The prerequisite is uncontrolled, slow, unstable, and hard to repeat.",
        },
        {
          id: "claim-integration",
          label: "If the double passes, declare real payment integration verified",
          correct: false,
          feedback:
            "A double does not prove real service connection, authentication, or protocol works.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add a test double that consistently returns payment rejection and verify the page shows a clickable retry entry. Keep one controlled-environment real payment connection check as well; do not substitute the double result for it.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How an order module switches between real payment and a controllable double",
        visualKind: "test-double",
      },
      {
        type: "plain-explanation",
        title: "What a double makes testable",
        items: [
          {
            title: "Turn hard-to-arrange outcomes into stable input",
            text: "A real payment service may not reliably produce rejection or timeout on demand. A double returns a specified result for a case, making error display, retry, and logging repeatable.",
          },
          {
            title: "Match the double to the boundary under test",
            text: "A double suits testing an order module’s response to rejection; verifying protocol and authentication with the real provider still needs a controlled real connection.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "A test double is not a simulated production service and not another word for every Mock. It replaces one dependency only during tests; it proves how the unit handles preset outcomes, not that the real dependency is currently healthy.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["unit-test", "integration-test"],
      },
    ],
    distinctions: [
      {
        targetId: "test-fixture",
        label: "Test data and Fixture",
        text: "A {c:test-double} replaces the behavior of a real dependency with something controllable. A {c:test-fixture} prepares and cleans up the data and environment a test needs.",
      },
    ],
  },
  aliases: ["Test Double", "Mock", "测试替身", "Stub", "Fake", "Spy"],
  distinctions: [
    {
      targetId: "test-fixture",
      label: "测试数据与 Fixture",
      text: "{c:test-double} 用可控行为替代真实依赖；{c:test-fixture} 准备测试需要的数据、环境与清理过程。",
    },
  ],
  prerequisites: ["unit-test", "api"],
});
