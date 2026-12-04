import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "unit-test",
  name: "Unit Test",
  cn: "单元测试",
  cat: "测试",
  quote: "先单独测一下总价计算函数，优惠券、运费和边界值都别连真实支付。",
  tagline: "针对独立函数或单个组件执行功能逻辑隔离验证的单元测试。",
  desc: "例如给总价计算输入商品、优惠券和运费，再检查结果是否正确；也可以单独确认禁用按钮不会触发操作。它只检查一小块明确功能，不能证明整个页面、保存和数据读取已经能一起工作。",
  references: [
    {
      title: "ISTQB Glossary",
      title_en: "ISTQB Glossary",
      source: "ISTQB",
      url: "https://glossary.istqb.org/",
    },
  ],
  learning: {
    assumes: "见过一个函数根据输入返回结果。",
    outcome: "能识别适合单独验证的小责任，并判断何时不该把外部系统一起拉进测试。",
  },
  lessonPractice: {
    title: "改了优惠计算规则后，哪项最适合作为单元测试？",
    options: [
      {
        id: "price-boundary",
        label: "向优惠计算函数传入 99 元和 100 元，分别断言不减和减 20",
        correct: true,
        feedback: "对。它只检查一个明确规则，输入和预期输出都固定。",
      },
      {
        id: "full-checkout",
        label: "通过订单 API 提交 99 元和 100 元商品，再核对接口返回的优惠金额",
        correct: false,
        feedback: "这也能发现问题，但已经把 API 和订单流程接进来，属于更偏集成层的检查。",
      },
      {
        id: "manual-feeling",
        label: "在浏览器分别下单 99 元和 100 元商品，再检查确认页上的最终金额",
        correct: false,
        feedback:
          "它从用户入口检查完整结果，更接近端到端测试；不能像单元测试一样快速定位计算函数。",
      },
    ],
    en: {
      title: "After changing a discount rule, which is best as a unit test?",
      options: [
        {
          id: "price-boundary",
          label: "Pass 99 and 100 to the discount function and assert no discount versus 20 off",
          correct: true,
          feedback: "Correct. It checks one clear rule with fixed input and expected output.",
        },
        {
          id: "full-checkout",
          label:
            "Submit 99 and 100 items through the order API, then check the discount in its response",
          correct: false,
          feedback:
            "This can find a problem, but it includes the API and order flow, so it is closer to an integration test.",
        },
        {
          id: "manual-feeling",
          label:
            "Place 99 and 100 orders in the browser, then check the final amount on the confirmation page",
          correct: false,
          feedback:
            "That checks a complete result from the user entry point, which is closer to an end-to-end test and does not isolate the calculation.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请给优惠计算函数补两个单元测试：传入 99 元时不减，传入 100 元时减 20。不要调用真实支付或网络。改完后运行测试，把结果告诉我。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add unit tests for the discount calculation: 99 gets no discount and 100 gets 20 off. Do not call real payment or network services; after the change, list both inputs and actual outputs.",
    },
  },
  detailKind: "testing-delivery-concept",
  demo: '<div class="testing-delivery-preview tdv-unit-test"><div class="tdv-code"><code>calculateTotal(100, .08)</code><span>expect(result).toBe(108)</span><b>✓ 1 passed</b><small>支付 / 数据库未启动</small></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "价格规则怎样在不连接支付服务时被单独检查",
      visualKind: "unit-test",
    },
    {
      type: "plain-explanation",
      title: "单元测试为何要缩小范围",
      items: [
        {
          title: "单项用例专注单一明确的功能逻辑",
          text: "100 元减 20、99 元不减这类边界输入，能直接说明价格规则是否正确。测试失败时，团队先看这段计算，而不用猜测网络或数据库发生了什么。",
        },
        {
          title: "外部依赖要保持可控",
          text: "支付、网络或当前时间会让结果变慢或不稳定时，可以隔离或用测试替身代替。单元测试快且定位清楚，但它不能证明多个系统连起来一定正常。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "单元测试不是“代码少的测试”的统称，也不是完整用户流程。它适合验证一个相对独立的责任；接口字段、数据库写入和浏览器操作的配合，需由集成或端到端测试补证据。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["test-double", "integration-test"],
    },
  ],
  en: {
    quote:
      "Add unit tests for price calculation: 100 gets 20 off, 99 does not, and external payment must not participate.",
    tagline: "A unit test tests one independently verifiable function, component, or small module.",
    desc: "Pass a fixed price to a tax function and assert the amount, or check that a disabled button does not submit. It isolates outside services so a failure points to a small responsibility. A full login with browser, API, and real database is not a unit test.",
    demo: '<div class="testing-delivery-preview tdv-unit-test"><div class="tdv-code"><code>calculateTotal(100, .08)</code><span>expect(result).toBe(108)</span><b>✓ 1 passed</b><small>payment / database off</small></div></div>',
    learning: {
      assumes: "You have seen a function return a result from input.",
      outcome:
        "You can identify a small responsibility worth verifying alone and know when outside systems should stay out.",
    },
    lessonPractice: {
      title: "After changing a discount rule, which is best as a unit test?",
      options: [
        {
          id: "price-boundary",
          label: "Pass 99 and 100 to the discount function and assert no discount versus 20 off",
          correct: true,
          feedback: "Correct. It checks one clear rule with fixed input and expected output.",
        },
        {
          id: "full-checkout",
          label:
            "Submit 99 and 100 items through the order API, then check the discount in its response",
          correct: false,
          feedback:
            "This can find a problem, but it includes the API and order flow, so it is closer to an integration test.",
        },
        {
          id: "manual-feeling",
          label:
            "Place 99 and 100 orders in the browser, then check the final amount on the confirmation page",
          correct: false,
          feedback:
            "That checks a complete result from the user entry point, which is closer to an end-to-end test and does not isolate the calculation.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add unit tests for the discount calculation: 99 gets no discount and 100 gets 20 off. Do not call real payment or network services; after the change, list both inputs and actual outputs.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How a price rule is checked without connecting payment",
        visualKind: "unit-test",
      },
      {
        type: "plain-explanation",
        title: "Why unit tests keep scope small",
        items: [
          {
            title: "Check one small responsibility",
            text: "Boundary inputs such as 100 gets 20 off and 99 gets none directly test the price rule. On failure, look at the calculation rather than guessing about network or database.",
          },
          {
            title: "Keep outside dependencies controllable",
            text: "Payment, network, or current time can be isolated or replaced when they make results slow or unstable. Unit tests are fast and precise, but do not prove systems work together.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "A unit test is not a synonym for any small test or a full user journey. It verifies one relatively independent responsibility; integration and end-to-end tests provide evidence for connections and browser behavior.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["test-double", "integration-test"],
      },
    ],
    distinctions: [
      {
        targetId: "integration-test",
        label: "Integration test",
        text: "A {c:unit-test} isolates one function or component. An {c:integration-test} checks whether modules or real dependencies cooperate correctly.",
      },
    ],
  },
  aliases: ["单元测试", "单测", "UT"],
  distinctions: [
    {
      targetId: "integration-test",
      label: "集成测试",
      text: "{c:unit-test} 隔离检查一个函数或组件；{c:integration-test} 检查多个模块或真实依赖之间能否正确协作。",
    },
  ],
  prerequisites: ["test-case"],
});
