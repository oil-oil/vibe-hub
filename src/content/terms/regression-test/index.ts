import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "regression-test",
  name: "Regression Test",
  cn: "回归测试",
  cat: "测试",
  quote: "这次只改了优惠券，也要确认原来的支付、退款和订单查询没有被带坏。",
  tagline: "回归测试是确认一次修改没有破坏原本正常功能的测试。",
  desc: "例如改优惠券规则后，除了验证新规则，还要按风险重跑支付、退款和订单查询的旧用例。只重测刚修复的一个缺陷不能代表完成了所需的回归范围。",
  references: [
    {
      title: "ISTQB Glossary",
      title_en: "ISTQB Glossary",
      source: "ISTQB",
      url: "https://glossary.istqb.org/",
    },
  ],
  learning: {
    assumes: "知道一次代码修改可能影响附近看似无关的功能。",
    outcome: "能按变更风险选出原本正常、但需要重新验证的旧路径。",
  },
  lessonPractice: {
    title: "团队只改了优惠券计算，却发现总价会影响支付和订单确认。哪组最该加入回归测试？",
    options: [
      {
        id: "related-old-paths",
        label: "原有优惠券、支付金额和订单确认用例",
        correct: true,
        feedback: "对。这些旧流程都依赖总价，最可能被这次变化误伤。",
      },
      {
        id: "only-new-rule",
        label: "只检查新优惠券是否能显示",
        correct: false,
        feedback: "新规则显示不代表旧的支付和确认结果仍正确。",
      },
      {
        id: "unrelated-page",
        label: "只检查个人头像上传",
        correct: false,
        feedback: "除非有明确共享依赖，否则它不在这次改动的主要风险面。",
      },
    ],
    en: {
      title:
        "The team changed only coupon calculation, but the total also affects payment and order confirmation. Which set belongs in regression?",
      options: [
        {
          id: "related-old-paths",
          label: "Existing coupon, payment-total, and order-confirmation cases",
          correct: true,
          feedback:
            "Correct. These older paths depend on the total and are most likely to be harmed by the change.",
        },
        {
          id: "only-new-rule",
          label: "Only check that the new coupon displays",
          correct: false,
          feedback:
            "Displaying the new rule does not prove old payment and confirmation results remain correct.",
        },
        {
          id: "unrelated-page",
          label: "Only check profile-avatar upload",
          correct: false,
          feedback: "Without a known shared dependency, it is not in this change's main risk area.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "税费和优惠券规则改完后，请按影响面跑回归：原有优惠券、支付金额和订单确认都要重测。不要只报新规则通过；把每条旧路径的实际结果列出来。",
    en: {
      title: "You can say this to an AI Agent",
      text: "After changing tax and coupon rules, run regression by impact: retest existing coupons, payment totals, and order confirmation. Do not only report the new rule passing; list the actual result for each older path.",
    },
  },
  detailKind: "testing-delivery-concept",
  demo: '<div class="testing-delivery-preview tdv-regression-test"><div class="tdv-receipt"><header>订单 #778<b>¥102</b></header><p>优惠券仍生效 <em>✓</em></p><p>支付仍成功 <em>✓</em></p><small>税费 ¥8 → ¥10</small></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "税费规则变化后，哪些旧流程要重新跑",
      visualKind: "regression-test",
    },
    {
      type: "plain-explanation",
      title: "回归测试怎样选范围",
      items: [
        {
          title: "从改动的影响面找旧用例",
          text: "税费参与订单总价，就应重跑优惠券、支付金额和确认页，而不只看新税率。范围来自数据和流程的关联，不是机械地把所有测试都再跑一次。",
        },
        {
          title: "用原有期望抓住意外变化",
          text: "原来能完成的下单、原来正确的金额或原来清楚的错误提示，如果在这次修改后变了，就是需要处理的回归。记录修改前后结果能帮助定位。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "回归测试不是测试新增功能本身，也不等于冒烟测试。冒烟测试快速判断版本是否明显可用；回归测试专门检查修改是否伤到了原先正常的相关能力。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["smoke-test", "test-coverage"],
    },
  ],
  en: {
    quote:
      "After changing tax rules, rerun payment, coupons, and order confirmation as well as the new rule to ensure working checkout was not broken.",
    tagline:
      "Regression testing checks that a change has not broken functionality that previously worked.",
    desc: "After tax changes, rerun payment, coupons, and confirmation; after dependency upgrades, rerun critical pages. It selects old capabilities the change could affect, not only the new request. A new feature working does not prove no regression.",
    demo: '<div class="testing-delivery-preview tdv-regression-test"><div class="tdv-receipt"><header>Order #778<b>¥102</b></header><p>Coupon still applies <em>✓</em></p><p>Payment still succeeds <em>✓</em></p><small>Tax ¥8 → ¥10</small></div></div>',
    learning: {
      assumes: "You know one code change can affect nearby functions that seem unrelated.",
      outcome: "You can select previously working paths that need rechecking based on change risk.",
    },
    lessonPractice: {
      title:
        "The team changed only coupon calculation, but the total also affects payment and order confirmation. Which set belongs in regression?",
      options: [
        {
          id: "related-old-paths",
          label: "Existing coupon, payment-total, and order-confirmation cases",
          correct: true,
          feedback:
            "Correct. These older paths depend on the total and are most likely to be harmed by the change.",
        },
        {
          id: "only-new-rule",
          label: "Only check that the new coupon displays",
          correct: false,
          feedback:
            "Displaying the new rule does not prove old payment and confirmation results remain correct.",
        },
        {
          id: "unrelated-page",
          label: "Only check profile-avatar upload",
          correct: false,
          feedback: "Without a known shared dependency, it is not in this change's main risk area.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "After changing tax and coupon rules, run regression by impact: retest existing coupons, payment totals, and order confirmation. Do not only report the new rule passing; list the actual result for each older path.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Which old flows rerun after a tax rule changes",
        visualKind: "regression-test",
      },
      {
        type: "plain-explanation",
        title: "How regression selects scope",
        items: [
          {
            title: "Find old cases from the impact surface",
            text: "Because tax participates in order total, rerun coupons, payment amount, and confirmation—not merely the new rate. Scope comes from data and flow connections, not mechanically rerunning everything.",
          },
          {
            title: "Use prior expectations to catch surprises",
            text: "A checkout that used to complete, an amount that used to be correct, or an old clear error that changes after this edit is a regression worth addressing. Compare results before and after.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "Regression is not testing the new feature itself, nor is it smoke testing. Smoke quickly asks whether a version is plainly usable; regression asks whether a change harmed related, previously working capabilities.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["smoke-test", "test-coverage"],
      },
    ],
    distinctions: [
      {
        targetId: "smoke-test",
        label: "Smoke test",
        text: "A {c:regression-test} reruns existing behavior according to change risk. A {c:smoke-test} first checks only basic abilities such as home, login, and a core API.",
      },
    ],
  },
  aliases: ["Regression Test", "回归检查", "基线", "回归基线", "Baseline"],
  distinctions: [
    {
      targetId: "smoke-test",
      label: "冒烟测试",
      text: "{c:regression-test} 根据变更风险重跑原有行为；{c:smoke-test} 只先确认首页、登录、核心接口等基本能力还活着。",
    },
  ],
  prerequisites: ["test-case"],
});
