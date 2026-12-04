import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "test-fixture",
  name: "Test Data and Fixture",
  cn: "测试数据与 Fixture",
  cat: "测试",
  quote: "每次测试前都准备同一个用户和订单，跑完后清理掉，保证下一次还是同样的起点。",
  tagline:
    "测试数据是检查时使用的固定内容；Fixture（中文常称测试夹具或夹具）是每次准备和清理这些内容的步骤。",
  desc: "例如固定用户和订单用于每次检查，Fixture 会在开始前创建它们、结束后删除或重置。前者说明“用什么内容”，后者说明“怎样准备和还原”；它不负责假装成外部服务。",
  references: [
    {
      title: "ISTQB Glossary",
      title_en: "ISTQB Glossary",
      source: "ISTQB",
      url: "https://glossary.istqb.org/",
    },
    {
      title: "Playwright 测试与 Fixture",
      title_en: "Playwright testing and fixtures",
      source: "Playwright",
      url: "https://playwright.dev/docs/intro",
    },
  ],
  learning: {
    assumes: "知道同一测试第二次运行时，不应被第一次留下的数据影响。",
    outcome: "能区分一组数据值与让测试准备、复位这些数据的可复用机制。",
  },
  lessonPractice: {
    title: "“测试前创建普通用户和一张待支付订单，测试后删除它们”属于哪种测试准备方式？",
    options: [
      {
        id: "fixture",
        label: "Fixture，因为它规定了用例开始前的准备和结束后的清理",
        correct: true,
        feedback: "对。用户姓名、订单金额等具体内容是测试数据；创建和清理的可复用流程是 Fixture。",
      },
      {
        id: "only-data",
        label: "只是测试数据，因为里面有用户和订单",
        correct: false,
        feedback: "这里描述的不只是值，还包括每次运行前后如何建立和还原状态。",
      },
      {
        id: "production-seed",
        label: "生产初始化数据，不需要在测试后清理",
        correct: false,
        feedback: "测试前提应避免污染真实生产数据，且应能恢复稳定起点。",
      },
    ],
    en: {
      title:
        "Which test setup creates a regular user and a pending-payment order before each test, then removes them afterward?",
      options: [
        {
          id: "fixture",
          label: "A fixture, because it defines setup before and cleanup after a case",
          correct: true,
          feedback:
            "Correct. The user name and order amount are test data; the reusable setup and cleanup flow is the fixture.",
        },
        {
          id: "only-data",
          label: "Only test data, because it contains a user and order",
          correct: false,
          feedback:
            "It describes not only values but how state is created and restored around every run.",
        },
        {
          id: "production-seed",
          label: "Production seed data that needs no cleanup",
          correct: false,
          feedback:
            "Test prerequisites should not pollute real production data and should restore a stable starting point.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请为订单测试建立 Fixture：每次测试前创建固定用户和待支付订单，结束后清理。把具体测试数据与准备/清理步骤分开写；连续运行两次，确认第二次不受第一次影响。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Create an order-test fixture: before each test make a fixed user and pending-payment order, then clean up afterward. Keep concrete test data separate from setup/cleanup steps; run twice and confirm the second run is not affected by the first.",
    },
  },
  detailKind: "testing-delivery-concept",
  demo: '<div class="testing-delivery-preview tdv-test-fixture"><div class="tdv-table"><header><span>id</span><span>email</span><span>source</span></header><p><b>U-TEST-04</b><span>member@trip.test</span><em>fixture</em></p><small>setup → test → teardown</small></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "固定订单怎样在测试前准备、结束后清理",
      visualKind: "test-fixture",
    },
    {
      type: "plain-explanation",
      title: "数据与 Fixture 分别负责什么",
      items: [
        {
          title: "测试数据提供明确的输入和状态",
          text: "例如“已注册用户、购物车有两件商品、优惠券有效”是用例所需的起点。固定、可读的数据让失败结果可以被复查，而不是每次随机出现。",
        },
        {
          title: "Fixture 让每次运行回到同一起点",
          text: "Fixture 将创建账号、填入订单、启动依赖和结束后清理等步骤整理为可复用机制。这样多个用例能少写重复准备，也不会因上一次残留而互相污染。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "测试数据与 Fixture 相关但不相同：数据是具体值和状态样本，Fixture 是准备和清理这些前提的机制。随机生成一次输入或手动留下的数据库记录，不能替代可重复的 Fixture。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["test-case", "flaky-test"],
    },
  ],
  en: {
    quote:
      "Prepare fixed user and product data for the order test, and create it before every run and clean it after so the next run starts identically.",
    tagline:
      "Test data are input and state samples; a fixture is a reusable setup and cleanup mechanism.",
    desc: "A fixed user and order JSON are test data. Creating an account and order before a test, then deleting or restoring state afterward, is a fixture. Together they give each case the same start. One random input or yesterday’s leftover record is not stable evidence.",
    demo: '<div class="testing-delivery-preview tdv-test-fixture"><div class="tdv-table"><header><span>id</span><span>email</span><span>source</span></header><p><b>U-TEST-04</b><span>member@trip.test</span><em>fixture</em></p><small>setup → test → teardown</small></div></div>',
    learning: {
      assumes: "You know a second test run should not be changed by data left from the first.",
      outcome:
        "You can distinguish data values from a reusable mechanism that prepares and resets those values for tests.",
    },
    lessonPractice: {
      title:
        "“Create a regular user and a pending-payment order before the test, then delete both afterward” is most accurately what?",
      options: [
        {
          id: "fixture",
          label: "A fixture, because it defines setup before and cleanup after a case",
          correct: true,
          feedback:
            "Correct. The user name and order amount are test data; the reusable setup and cleanup flow is the fixture.",
        },
        {
          id: "only-data",
          label: "Only test data, because it contains a user and order",
          correct: false,
          feedback:
            "It describes not only values but how state is created and restored around every run.",
        },
        {
          id: "production-seed",
          label: "Production seed data that needs no cleanup",
          correct: false,
          feedback:
            "Test prerequisites should not pollute real production data and should restore a stable starting point.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Create an order-test fixture: before each test make a fixed user and pending-payment order, then clean up afterward. Keep concrete test data separate from setup/cleanup steps; run twice and confirm the second run is not affected by the first.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How fixed orders are prepared before and cleaned after a test",
        visualKind: "test-fixture",
      },
      {
        type: "plain-explanation",
        title: "What data and fixtures each own",
        items: [
          {
            title: "Test data supplies clear input and state",
            text: "A registered user, cart with two items, and valid coupon are starting conditions. Fixed readable data makes failures reviewable instead of randomly different every run.",
          },
          {
            title: "A fixture restores the same starting point",
            text: "Fixtures organize account creation, order setup, dependency startup, and cleanup into a reusable mechanism. Cases write less duplicated setup and do not contaminate each other with leftovers.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "Test data and fixtures are related but distinct: data are values and state samples; fixtures prepare and clean up those prerequisites. One random input or a manually left database row cannot replace a repeatable fixture.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["test-case", "flaky-test"],
      },
    ],
    distinctions: [
      {
        targetId: "test-double",
        label: "Test double",
        text: "A {c:test-fixture} gives tests a repeatable starting point and cleans up afterward. A {c:test-double} replaces the behavior of a real dependency.",
      },
    ],
  },
  aliases: ["Test Fixture", "Fixture", "测试夹具", "夹具", "测试数据"],
  distinctions: [
    {
      targetId: "test-double",
      label: "测试替身",
      text: "{c:test-fixture} 负责把测试准备到可重复的起点并在结束后清理；{c:test-double} 负责替代某个真实依赖的行为。",
    },
  ],
  prerequisites: ["test-case", "database"],
});
