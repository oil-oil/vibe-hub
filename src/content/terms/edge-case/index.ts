import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "edge-case",
  name: "Edge Case",
  cn: "边界情况",
  cat: "测试",
  quote:
    "正常买 2 件、260 元的时候结账完全正常，结果真实用户一清空购物车、刚好凑满 200 元或者连点两次提交，页面就报错了。",
  tagline:
    "边界情况是指输入值、数量或操作落在正常范围的极端临界点（如空值、0、上限值或刚好踩在门槛上）时出现的情形。",
  desc: "例如满 200 减 30、限购 1–99 件的规则，常规测 260 元和 2 件很容易通过，但 0 件、199.99 元、刚好 200.00 元和 100 件才是把 `>` 写错成 `>=` 或漏掉空值拦截的高发区。边界情况关注单次操作的临界输入与状态，不同于大量用户并发访问的负载压测，也不可能靠穷举所有组合覆盖完毕。",
  aliases: ["Corner Case", "Boundary Value", "边界条件", "边界值", "临界值"],
  prerequisites: ["test-case", "unit-test"],
  references: [
    {
      title: "ISTQB 术语表：边界值分析",
      title_en: "ISTQB Glossary — Boundary Value Analysis",
      source: "ISTQB",
      url: "https://glossary.istqb.org/",
    },
    {
      title: "MDN：Web 测试入门与边界输入",
      title_en: "MDN: Introduction to Automated Testing",
      source: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Testing/Introduction",
    },
  ],
  distinctions: [
    {
      targetId: "flaky-test",
      label: "不稳定测试",
      text: "{c:flaky-test} 是在输入和代码完全相同的情况下结果时好时坏；{c:edge-case} 是在特定临界输入（如 0、空字符串、刚好等于门槛）下稳定触发的逻辑缺陷。",
    },
    {
      targetId: "load-testing",
      label: "负载测试",
      text: "{c:load-testing} 检查成百上千用户同时请求时系统的延迟与吞吐；{c:edge-case} 检查单次操作遇到极小、极大、空值或踩线输入时规则会不会算错或崩溃。",
    },
  ],
  learning: {
    assumes: "知道一个功能除了最常见的正常输入，还会遇到空值、极限值或特殊操作。",
    outcome: "能在常规路径通过后，主动列出空值、0、刚好踩线、超上限等边界情况并要求 AI 逐项补测。",
  },
  lessonPractice: {
    title:
      "商品限购 1–99 件，满 200 元减 30 元。AI 只测了“买 2 件共 260 元”就报告测试通过。哪组用例最能补齐关键边界？",
    options: [
      {
        id: "boundary-points",
        label: "0 件空车、199.99 元、刚好 200.00 元，以及超出上限的 100 件",
        correct: true,
        feedback:
          "对。这组输入正好踩在最小值、门槛上下沿和最大值外侧，最容易抓住漏拦截或少写等号的缺陷。",
      },
      {
        id: "more-middle-values",
        label: "再补测买 3 件 320 元、4 件 450 元和 5 件 580 元，把用例数量凑多",
        correct: false,
        feedback:
          "这些都落在同一段常规中间区间，重复执行同一条分支，抓不出 0 件、踩线 200 或超限 100 的问题。",
      },
      {
        id: "load-only",
        label: "直接上 500 个并发用户同时买 2 件 260 元，验证活动高峰会不会卡顿",
        correct: false,
        feedback:
          "并发压测关注吞吐和延迟，输入依然只有常规 260 元，无法暴露单笔订单的边界计算漏洞。",
      },
    ],
    en: {
      title:
        "Checkout allows 1–99 items and gives 30 off orders of 200 or more. AI only tested “2 items totaling 260” and reported all green. Which inputs best cover the key edge cases?",
      options: [
        {
          id: "boundary-points",
          label: "0 items, 199.99, exactly 200.00, and 100 items above the limit",
          correct: true,
          feedback:
            "Correct. These values hit the minimum, both sides of the discount threshold, and the upper limit where off-by-one and missing-guard bugs hide.",
        },
        {
          id: "more-middle-values",
          label:
            "Add 3 items for 320, 4 items for 450, and 5 items for 580 to raise the test count",
          correct: false,
          feedback:
            "Those inputs all stay inside the same happy-path range and miss zero-item, threshold, and upper-limit bugs.",
        },
        {
          id: "load-only",
          label: "Simulate 500 concurrent users each buying 2 items for 260 to check peak speed",
          correct: false,
          feedback:
            "Concurrency tests measure latency and throughput, but repeating the same normal 260 order misses single-order boundary bugs.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "别只测正常下单的常规路径，请给结账和数量输入补上边界情况测试：至少覆盖 0 件空车、199.99 元、刚好 200.00 元、超出 99 件上限、负数输入和快速连点两次提交，并把每条边界的实际表现列出来。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Do not test only the normal checkout path—add edge-case tests covering 0 items, 199.99, exactly 200.00, more than 99 items, negative numbers, and double-clicking submit, then list the actual behavior for each case.",
    },
  },
  detailKind: "testing-delivery-concept",
  demo: '<div class="testing-delivery-preview tdv-edge-case"><header><span>checkout.spec.ts</span><b>1/4 边界失败</b></header><ul><li><span>¥260 · 常规</span><em>✓</em></li><li><span>¥199.99 · 下沿</span><em>✓</em></li><li class="is-fail"><span>¥200.00 · 踩线</span><em>× 未减</em></li><li><span>100 件 · 超限</span><em class="is-fail">× 未拦</em></li></ul></div>',
  modules: [
    {
      type: "concept-visual",
      title: "为什么常规路径全绿，一碰空值、踩线和超限就会出错",
      visualKind: "edge-case",
    },
    {
      type: "plain-explanation",
      title: "验收新功能时最常漏掉的四类边界",
      items: [
        {
          title: "空值、零值与门槛踩线",
          text: "空列表、空字符串、全空格、数量 0，以及刚好等于门槛的值（如满 200 时的 `200.00` 与 `199.99`），最容易暴露漏掉空判断或把 `>=` 写成 `>` 的缺陷。",
        },
        {
          title: "超长内容与重复操作",
          text: "100 字连续无空格标题、超出上限的数量、提交按钮连续点两次或刷新中途返回，往往能让平时看着正常的页面突然溢出、生成重复订单或接口报错。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "测边界情况不是“穷举所有离谱输入”，而是挑出紧贴业务规则上下限、最容易被真实用户踩中的临界点。边界测完也不能代替端到端主流程或并发压测。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["assertion", "test-fixture", "tdd"],
    },
  ],
  en: {
    quote:
      "Checkout works fine for 2 items totaling 260, but as soon as a real user empties the cart, hits exactly 200, or clicks submit twice, the page breaks.",
    tagline:
      "An edge case is a condition at the extreme boundaries of valid input, quantity, or interaction—such as empty values, zero, maximum limits, or an exact threshold.",
    desc: "For a “30 off 200+, 1–99 items” rule, testing 2 items for 260 passes easily, while 0 items, 199.99, exactly 200.00, and 100 items expose missing guards and `>` vs `>=` mistakes. Edge cases focus on critical inputs in a single action rather than high-concurrency load, and you prioritize likely boundary points instead of trying to test every conceivable input.",
    demo: '<div class="testing-delivery-preview tdv-edge-case"><header><span>checkout.spec.ts</span><b>Boundary failures</b></header><ul><li><span>260 · Happy path</span><em>✓</em></li><li><span>199.99 · Below</span><em>✓</em></li><li class="is-fail"><span>200.00 · Exact</span><em>× Missed</em></li><li><span>100 qty · Over max</span><em class="is-fail">× Unblocked</em></li></ul></div>',
    learning: {
      assumes:
        "You know a feature receives empty, extreme, or unusual inputs in addition to common ones.",
      outcome:
        "List critical boundary inputs—empty, zero, exact threshold, over-limit, and duplicate submit—and ask AI to test them after the happy path passes.",
    },
    distinctions: [
      {
        targetId: "flaky-test",
        label: "Flaky Test",
        text: "A {c:flaky-test} alternates between pass and fail with the same input and code. An {c:edge-case} reliably exposes a logic bug when given a specific boundary input such as zero, empty text, or an exact threshold.",
      },
      {
        targetId: "load-testing",
        label: "Load Testing",
        text: "{c:load-testing} checks latency and throughput under many concurrent users. An {c:edge-case} checks whether a single action miscalculates or crashes at minimum, maximum, empty, or threshold inputs.",
      },
    ],
    lessonPractice: {
      title:
        "Checkout allows 1–99 items and gives 30 off orders of 200 or more. AI only tested “2 items totaling 260” and reported all green. Which inputs best cover the key edge cases?",
      options: [
        {
          id: "boundary-points",
          label: "0 items, 199.99, exactly 200.00, and 100 items above the limit",
          correct: true,
          feedback:
            "Correct. These values hit the minimum, both sides of the discount threshold, and the upper limit where off-by-one and missing-guard bugs hide.",
        },
        {
          id: "more-middle-values",
          label:
            "Add 3 items for 320, 4 items for 450, and 5 items for 580 to raise the test count",
          correct: false,
          feedback:
            "Those inputs all stay inside the same happy-path range and miss zero-item, threshold, and upper-limit bugs.",
        },
        {
          id: "load-only",
          label: "Simulate 500 concurrent users each buying 2 items for 260 to check peak speed",
          correct: false,
          feedback:
            "Concurrency tests measure latency and throughput, but repeating the same normal 260 order misses single-order boundary bugs.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Do not test only the normal checkout path—add edge-case tests covering 0 items, 199.99, exactly 200.00, more than 99 items, negative numbers, and double-clicking submit, then list the actual behavior for each case.",
    },
    modules: [
      {
        type: "concept-visual",
        title:
          "Why happy-path tests stay green while empty, threshold, and over-limit inputs break",
        visualKind: "edge-case",
      },
      {
        type: "plain-explanation",
        title: "Four boundary groups that slip past normal reviews",
        items: [
          {
            title: "Empty, zero, and exact thresholds",
            text: "Empty lists, whitespace-only text, zero quantity, and values right on a rule boundary (such as `199.99` and `200.00` for a 200 threshold) quickly uncover missing empty checks and `>` vs `>=` errors.",
          },
          {
            title: "Oversized inputs and rapid repeats",
            text: "Long unbroken strings, quantities above the cap, double-clicking submit, or refreshing mid-flow often trigger layout overflow, duplicate orders, or unhandled server errors.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "Testing edge cases does not mean exhaustively trying every contrived input; focus on realistic boundary points right around your business limits. Boundary checks also complement rather than replace end-to-end or load tests.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["assertion", "test-fixture", "tdd"],
      },
    ],
  },
});
