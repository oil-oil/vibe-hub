import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "test-coverage",
  name: "Test Coverage",
  cn: "测试覆盖率",
  cat: "测试",
  quote: "别只报一个覆盖率数字，直接指出支付流程还有哪些高风险分支没有测到。",
  tagline: "测试覆盖率是衡量需求、代码结构或风险项有多少被测试触达的指标。",
  desc: "例如报告可以标出退款失败这条情况从未被测到，也能发现某条支付规则没有对应检查。它只说明测试触及了多少情况，不说明检查结果一定可靠；即使达到 100% 也可能有缺陷。",
  references: [
    {
      title: "Vitest 覆盖率",
      title_en: "Vitest coverage",
      source: "Vitest",
      url: "https://vitest.dev/guide/coverage",
    },
  ],
  learning: {
    assumes: "知道同一功能会有成功、失败和边界等不同路径。",
    outcome: "能把一个覆盖率数字追问为哪些高风险路径已测、哪些仍未测。",
  },
  lessonPractice: {
    title: "报告显示代码覆盖率 100%，但支付失败时页面仍显示“下单成功”。最合适的结论是？",
    options: [
      {
        id: "coverage-not-enough",
        label: "检查失败分支有没有断言页面状态，并补一条支付失败后的可观察结果",
        correct: true,
        feedback: "对。测试可能走到了失败分支，却没有检查页面是否给出正确反馈。",
      },
      {
        id: "no-bugs",
        label: "确认失败分支已经被执行，再增加它的运行次数来巩固 100% 覆盖率",
        correct: false,
        feedback: "重复执行仍只证明代码被走到；没有有效断言时，错误的成功提示不会被发现。",
      },
      {
        id: "ignore-failure",
        label: "保留当前覆盖率，把这次错误作为单独的人工验收记录，不修改自动测试",
        correct: false,
        feedback: "人工记录能保留现象，但这个稳定失败路径仍缺少会持续检查用户结果的自动用例。",
      },
    ],
    en: {
      title:
        "A report says 100% code coverage, but the page still says “order succeeded” when payment fails. What is the best conclusion?",
      options: [
        {
          id: "coverage-not-enough",
          label:
            "Check whether the failure branch asserts page state, then add an observable result for failed payment",
          correct: true,
          feedback:
            "Correct. A test may execute the failure branch without checking that the page gives the right feedback.",
        },
        {
          id: "no-bugs",
          label:
            "Confirm the failure branch runs, then run it more often to reinforce the 100% coverage number",
          correct: false,
          feedback:
            "Repeated execution still only proves the code was reached. Without a useful assertion, the wrong success message remains invisible.",
        },
        {
          id: "ignore-failure",
          label:
            "Keep the current coverage and record this error as a separate manual check without changing automated tests",
          correct: false,
          feedback:
            "A manual record preserves the symptom, but this stable failure path still lacks an automated check of the user result.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请报告支付流程的覆盖情况，不只给百分比：列出成功、支付失败、优惠券叠加和权限不足哪些已测、哪些未测。优先补未覆盖的高风险分支，并验证每条的用户可见结果。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Report payment-flow coverage, not only a percentage: list whether success, payment failure, coupon combination, and insufficient permission are tested. Prioritize untested high-risk branches and verify each user-visible result.",
    },
  },
  detailKind: "testing-delivery-concept",
  demo: '<div class="testing-delivery-preview tdv-test-coverage"><div class="tdv-tree"><b>提交订单</b><div><span>✓ 支付成功</span><span class="is-gap">○ 支付失败</span></div><small>恢复购物车：尚未走到</small></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "支付路线图怎样显示已测和未测的高风险分支",
      visualKind: "test-coverage",
    },
    {
      type: "plain-explanation",
      title: "覆盖率数字之外要看什么",
      items: [
        {
          title: "覆盖说明触达范围，不说明结果可靠",
          text: "一条代码行或一个分支被执行过，只说明测试经过那里。若没有检查正确结果，或用例没有模拟真正风险，数字再高也不能证明支付行为正确。",
        },
        {
          title: "优先补未覆盖的高风险路径",
          text: "查看优惠券叠加、支付失败、权限不足等真实风险，而不只追全局百分比。用需求和流程画出已测、未测区域，比单独展示一个数字更能指导下一步。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "测试覆盖率不是测试通过率，也不是没有 Bug 的证明。它只表示测试触达的范围；质量还取决于断言、测试数据、环境和是否覆盖了真正重要的用户风险。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["regression-test", "test-case"],
    },
  ],
  en: {
    quote:
      "Do not only report “90% coverage”; also show whether the high-risk path combining payment failure and a coupon was actually tested.",
    tagline:
      "Test coverage measures how much of requirements, code structure, or risk paths have been reached by tests.",
    desc: "Branch coverage can show whether the coupon-plus-payment-failure combination was reached; a requirements matrix can show a missing payment case. Coverage finds untouched paths. It does not mean no defect or meaningful assertions, even at 100%.",
    demo: '<div class="testing-delivery-preview tdv-test-coverage"><div class="tdv-tree"><b>Submit order</b><div><span>✓ Payment succeeds</span><span class="is-gap">○ Payment fails</span></div><small>Restore cart: not reached</small></div></div>',
    learning: {
      assumes: "You know one feature can have success, failure, and boundary paths.",
      outcome:
        "You can turn one coverage number into a question about which high-risk paths are tested and which are not.",
    },
    lessonPractice: {
      title:
        "A report says 100% code coverage, but the page still says “order succeeded” when payment fails. What is the best conclusion?",
      options: [
        {
          id: "coverage-not-enough",
          label:
            "Check whether the failure branch asserts page state, then add an observable result for failed payment",
          correct: true,
          feedback:
            "Correct. A test may execute the failure branch without checking that the page gives the right feedback.",
        },
        {
          id: "no-bugs",
          label:
            "Confirm the failure branch runs, then run it more often to reinforce the 100% coverage number",
          correct: false,
          feedback:
            "Repeated execution still only proves the code was reached. Without a useful assertion, the wrong success message remains invisible.",
        },
        {
          id: "ignore-failure",
          label:
            "Keep the current coverage and record this error as a separate manual check without changing automated tests",
          correct: false,
          feedback:
            "A manual record preserves the symptom, but this stable failure path still lacks an automated check of the user result.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Report payment-flow coverage, not only a percentage: list whether success, payment failure, coupon combination, and insufficient permission are tested. Prioritize untested high-risk branches and verify each user-visible result.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How a payment map shows tested and untested risky branches",
        visualKind: "test-coverage",
      },
      {
        type: "plain-explanation",
        title: "What to inspect beyond the coverage number",
        items: [
          {
            title: "Coverage shows reach, not reliable outcome",
            text: "A code line or branch executed only means a test passed through it. Without checking the right result or modeling a real risk, a high number cannot prove payment behavior is right.",
          },
          {
            title: "Fill untested high-risk paths first",
            text: "Inspect real risks such as coupon combinations, payment failure, and insufficient permission rather than pursuing one global percentage. A map of tested and untested requirements guides action better than a number alone.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "Test coverage is neither test pass rate nor proof of no bugs. It only states reach; quality also depends on assertions, test data, environment, and whether important user risks are covered.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["regression-test", "test-case"],
      },
    ],
    distinctions: [
      {
        targetId: "unit-test",
        label: "Unit test",
        text: "{c:test-coverage} measures the scope that tests reach. A {c:unit-test} is an actual kind of test, and high coverage cannot prove that its assertions are correct.",
      },
    ],
  },
  aliases: ["Test Coverage", "Code Coverage", "代码覆盖率", "Coverage"],
  distinctions: [
    {
      targetId: "unit-test",
      label: "单元测试",
      text: "{c:test-coverage} 是测试触达范围的度量；{c:unit-test} 是实际执行的一类测试，覆盖率高也不能证明这些测试判断正确。",
    },
  ],
  prerequisites: ["unit-test"],
});
