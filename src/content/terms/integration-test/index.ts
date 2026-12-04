import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "integration-test",
  name: "Integration Test",
  cn: "集成测试",
  cat: "测试",
  quote: "别只测函数，确认下单接口真的能把订单写进测试数据库，再把结果读回来。",
  tagline: "集成测试是验证多个模块、服务或依赖之间能否按约定正确协作的测试。",
  desc: "例如提交订单后，页面把正确内容交给保存服务，保存服务再把结果返回页面。它能发现两边对字段名称、数据格式或连接方式理解不一致的问题；从用户打开页面到看到最终结果的完整检查，属于端到端测试。",
  references: [
    {
      title: "ISTQB Glossary",
      title_en: "ISTQB Glossary",
      source: "ISTQB",
      url: "https://glossary.istqb.org/",
    },
  ],
  learning: {
    assumes: "知道页面、API 和数据库可以分工完成一次保存。",
    outcome: "能从一次跨模块失败中判断应检查连接、字段和数据传递，而不只盯住单个函数。",
  },
  lessonPractice: {
    title: "价格计算单元测试都通过，但提交表单后总价显示为空。下一步最符合集成测试思路的是？",
    options: [
      {
        id: "check-contract",
        label: "提交表单，核对发出的总价字段、API 返回字段和页面读取字段是否一致",
        correct: true,
        feedback: "对。每个小单元可能各自正确，问题常出在它们交接的数据约定。",
      },
      {
        id: "rewrite-function",
        label: "继续给价格计算函数增加输入组合，确认它单独运行时仍能返回总价",
        correct: false,
        feedback: "这会继续加强单元测试，却没有检查总价在表单、API 和页面之间是否正确传递。",
      },
      {
        id: "only-screenshot",
        label: "从浏览器完成一次真实支付，只检查最终订单确认页有没有金额",
        correct: false,
        feedback:
          "完整用户流程能证明结果，但范围更大；当前已有单元证据，先检查相邻模块的字段交接更容易定位。",
      },
    ],
    en: {
      title:
        "Price unit tests pass, but the total is blank after form submission. What best follows integration-test thinking?",
      options: [
        {
          id: "check-contract",
          label:
            "Submit the form and check that its total field, the API response field, and the page field agree",
          correct: true,
          feedback:
            "Correct. Each small unit may be right on its own; the data contract at their handoff is often wrong.",
        },
        {
          id: "rewrite-function",
          label:
            "Add more input combinations to the price function and confirm it still returns a total on its own",
          correct: false,
          feedback:
            "That strengthens the unit test but does not check whether the total moves correctly through the form, API, and page.",
        },
        {
          id: "only-screenshot",
          label:
            "Complete a real payment in the browser and only check whether the final confirmation page has an amount",
          correct: false,
          feedback:
            "A full user flow can prove the result, but its scope is wider. With unit evidence already available, checking the adjacent handoffs will locate the issue faster.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请做一次报名保存的集成测试：检查表单请求字段、API 接收和返回字段、数据库写入，以及服务端错误能否显示在表单上。改完后给我成功和无效输入各一次的结果。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Run an integration test for registration saving: check form request fields, API input and response fields, database write, and whether server errors appear on the form. Report one valid and one invalid-input result afterward.",
    },
  },
  detailKind: "testing-delivery-concept",
  demo: '<div class="testing-delivery-preview tdv-integration-test"><div class="tdv-integration"><span>预订表单</span><code>POST /bookings</code><b>BK-2048</b><small>bookings · 1 条新记录</small></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "报名表、API 和数据库怎样共同完成一次保存",
      visualKind: "integration-test",
    },
    {
      type: "plain-explanation",
      title: "集成测试主要看连接处",
      items: [
        {
          title: "连接处会产生独有问题",
          text: "前端写 `startDate`、服务端却等 `start_date`，两个单元各自可能都正常，但接起来就失败。集成测试用真实或受控的相邻模块，检查请求、响应和数据格式是否一致。",
        },
        {
          title: "错误也要走完整条连接",
          text: "服务端拒绝无效报名时，页面应显示可理解的原因。只确认成功写入不够，还要确认失败信息能从服务端回到正确界面位置。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "集成测试不等于让整个产品都跑一遍。它选定需要协作的模块和依赖；从浏览器入口走到最终用户可见结果的完整流程，则是端到端测试。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["unit-test", "e2e-test"],
    },
  ],
  en: {
    quote:
      "Test that submitting a registration form sends correct fields, the API saves them, and the page shows server errors.",
    tagline:
      "An integration test verifies that multiple modules or dependencies cooperate correctly.",
    desc: "A registration form sends a name to an API, the API writes a database, then returns success or error to the page. This finds mismatched field names, formats, and error handoff. A pure calculation function with fixed input remains a unit test.",
    demo: '<div class="testing-delivery-preview tdv-integration-test"><div class="tdv-integration"><span>Booking form</span><code>POST /bookings</code><b>BK-2048</b><small>bookings · 1 new row</small></div></div>',
    learning: {
      assumes: "You know a page, API, and database can divide one save operation.",
      outcome:
        "You can see a cross-module failure as a reason to inspect connections, fields, and data transfer rather than only one function.",
    },
    lessonPractice: {
      title:
        "Price unit tests pass, but the total is blank after form submission. What best follows integration-test thinking?",
      options: [
        {
          id: "check-contract",
          label:
            "Submit the form and check that its total field, the API response field, and the page field agree",
          correct: true,
          feedback:
            "Correct. Each small unit may be right on its own; the data contract at their handoff is often wrong.",
        },
        {
          id: "rewrite-function",
          label:
            "Add more input combinations to the price function and confirm it still returns a total on its own",
          correct: false,
          feedback:
            "That strengthens the unit test but does not check whether the total moves correctly through the form, API, and page.",
        },
        {
          id: "only-screenshot",
          label:
            "Complete a real payment in the browser and only check whether the final confirmation page has an amount",
          correct: false,
          feedback:
            "A full user flow can prove the result, but its scope is wider. With unit evidence already available, checking the adjacent handoffs will locate the issue faster.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Run an integration test for registration saving: check form request fields, API input and response fields, database write, and whether server errors appear on the form. Report one valid and one invalid-input result afterward.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How a form, API, and database save together",
        visualKind: "integration-test",
      },
      {
        type: "plain-explanation",
        title: "Integration tests look at handoffs",
        items: [
          {
            title: "Handoffs create unique failures",
            text: "A page can send `startDate` while a server expects `start_date`; each unit may work alone but fail together. Integration tests check requests, responses, and formats across neighboring modules.",
          },
          {
            title: "Errors travel through the connection too",
            text: "When the server rejects a registration, the page should show a useful reason. Checking only a successful write misses whether failure information reaches the right interface.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "An integration test is not running the whole product. It selects cooperating modules and dependencies; a full journey from browser entry to a visible result is an end-to-end test.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["unit-test", "e2e-test"],
      },
    ],
    distinctions: [
      {
        targetId: "e2e-test",
        label: "End-to-end test",
        text: "An {c:integration-test} focuses on the connection between selected modules. An {c:e2e-test} drives the whole system from a user entry point to a visible result.",
      },
    ],
  },
  aliases: ["Integration Test", "集成测"],
  distinctions: [
    {
      targetId: "e2e-test",
      label: "端到端测试",
      text: "{c:integration-test} 聚焦几个模块之间的连接；{c:e2e-test} 从用户入口驱动完整系统并检查最终可见结果。",
    },
  ],
  prerequisites: ["unit-test", "api"],
});
