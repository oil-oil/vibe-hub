import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "assertion",
  name: "Assertion",
  cn: "断言",
  cat: "测试",
  quote:
    "刚才跑完测试全是绿灯，但页面里满减明明算错了，是不是测试代码只跑了一遍流程，根本没检查最终金额对不对？",
  tagline: "断言是测试中用来判定实际结果是否符合预期的检查语句，不满足就会立刻让测试失败。",
  desc: "例如测试“满 200 减 30”时，调用算价函数后必须明确断言最终金额等于 170；如果只跑一遍函数不写断言，或只判断“金额大于 0”，哪怕漏掉折扣算出 200，测试依然会亮绿灯。断言负责对单次结果下结论，但断言本身写错预期时也会放走缺陷。",
  aliases: ["Assert", "expect", "AssertionError", "结果断言", "预期断言"],
  prerequisites: ["test-case", "unit-test"],
  references: [
    {
      title: "Vitest 断言（Expect）",
      title_en: "Vitest Expect & Assertions",
      source: "Vitest",
      url: "https://vitest.dev/api/expect.html",
    },
    {
      title: "Playwright 断言指南",
      title_en: "Playwright Test Assertions",
      source: "Playwright",
      url: "https://playwright.dev/docs/test-assertions",
    },
  ],
  distinctions: [
    {
      targetId: "test-coverage",
      label: "测试覆盖率",
      text: "{c:test-coverage} 只记录代码行或分支有没有被测试执行到；{c:assertion} 负责检查执行后的结果是否正确，没有有效断言时覆盖率 100% 仍会漏掉明显错误。",
    },
    {
      targetId: "test-case",
      label: "测试用例",
      text: "{c:test-case} 包含准备条件、执行动作和预期结果的完整方案；{c:assertion} 是其中用代码自动比对“实际值与预期值”的那一条判定语句。",
    },
  ],
  learning: {
    assumes: "知道自动化测试可以运行代码并输出通过或失败。",
    outcome:
      "能在“测试全绿但功能出错”时检查测试是否漏写断言或断言过松，并读懂报错里的预期值与实际值差异。",
  },
  lessonPractice: {
    title:
      "商品满 200 减 30 的代码有缺陷，输入 200 时错误返回了 200。下面哪条断言最能可靠拦住这个问题？",
    options: [
      {
        id: "exact-total",
        label: "断言返回值严格等于 170，并核对折扣明细显示已减 30",
        correct: true,
        feedback:
          "对。只有把预期金额精确锁在 170，程序返回 200 时才会立刻报 Expected 170 / Received 200。",
      },
      {
        id: "positive-number",
        label: "断言返回值是大于 0 的数字，确保算价函数没有返回空值或报错",
        correct: false,
        feedback:
          "条件过于宽泛：错误结果 200 同样满足大于 0，测试会亮绿灯并让多收费的缺陷进入上线。",
      },
      {
        id: "run-without-error",
        label: "运行算价函数并打印返回值到控制台，只要不抛异常就算测试通过",
        correct: false,
        feedback: "没有崩溃只说明代码能跑通，自动化测试不会替你核对控制台打印的金额是否正确。",
      },
    ],
    en: {
      title:
        "A checkout function should take 30 off orders of 200 or more, but a bug returns 200 for a 200 order. Which assertion reliably catches it?",
      options: [
        {
          id: "exact-total",
          label: "Assert the total strictly equals 170 and the discount line shows 30 off",
          correct: true,
          feedback:
            "Correct. Pinning the expected total to 170 makes the test fail immediately with Expected 170 / Received 200.",
        },
        {
          id: "positive-number",
          label: "Assert the return value is a number greater than 0 and not empty",
          correct: false,
          feedback:
            "Too loose: the buggy total 200 is still greater than 0, so the test passes and ships the overcharge.",
        },
        {
          id: "run-without-error",
          label: "Call the pricing function and log the output, passing if no error is thrown",
          correct: false,
          feedback:
            "Not crashing only proves the code ran; the test runner does not verify logged numbers for you.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请检查结账折扣这组测试里的断言：不要只判断函数没报错或返回值非空，请为每个场景补上精确的最终金额和页面提示断言，再先故意改错一次折扣规则确认断言真的会报红。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Review the assertions in the checkout discount tests: replace loose non-empty checks with exact assertions on the final total and visible notice, then introduce a quick bug once to verify the assertion actually fails.",
    },
  },
  detailKind: "testing-delivery-concept",
  demo: '<div class="testing-delivery-preview tdv-assertion"><header><span>discount.test.ts</span><b>AssertionError</b></header><dl><dt>Expected</dt><dd class="is-pass">170</dd><dt>Received</dt><dd class="is-fail">200</dd></dl><small>精确断言拦住了漏算折扣</small></div>',
  modules: [
    {
      type: "concept-visual",
      title: "同一个算价缺陷，无断言、宽泛断言和精确断言会看到什么结果",
      visualKind: "assertion",
    },
    {
      type: "plain-explanation",
      title: "写好和看懂断言要盯住哪两件事",
      items: [
        {
          title: "区分“跑完了”和“验对了”",
          text: "自动化测试里如果没有断言，或者只写了 `toBeTruthy()`、`total > 0` 这类宽松条件，代码只要没崩溃就会亮绿灯。要断言用户真正关心结果，例如精确金额、列表新增记录或明确错误提示。",
        },
        {
          title: "看懂 Expected 与 Received",
          text: "断言失败时，终端会并排打印 `Expected`（测试期待的值）和 `Received`（程序实际算出的值）。先核对哪一边不符合需求：实际不对就修业务代码，预期写旧了才更新断言。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "断言不是“打印日志自己看”，也不是测试越多越好。如果断言直接照抄错误代码的当前输出，或者只盯着内部临时变量而忽略用户看到的结果，测试照样会通过却失去保护意义。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["edge-case", "tdd", "test-coverage"],
    },
  ],
  en: {
    quote:
      "All the tests passed with green checks, yet the checkout discount is clearly wrong—did the test just run the code without checking the final amount?",
    tagline:
      "An assertion is a check inside a test that verifies whether the actual result matches the expected result, failing immediately when it does not.",
    desc: "When testing a “30 off 200+” rule, the test must assert the final total equals 170; running the function with no assertion, or only asserting the total is above 0, still passes when a bug returns 200. Assertions judge each outcome automatically, though an assertion with the wrong expectation can still let bugs through.",
    demo: '<div class="testing-delivery-preview tdv-assertion"><header><span>discount.test.ts</span><b>AssertionError</b></header><dl><dt>Expected</dt><dd class="is-pass">170</dd><dt>Received</dt><dd class="is-fail">200</dd></dl><small>Exact assertion caught the missed discount</small></div>',
    learning: {
      assumes: "You know automated tests run code and report pass or fail.",
      outcome:
        "Inspect missing or overly loose assertions when green tests miss bugs, and read Expected vs. Received output accurately.",
    },
    distinctions: [
      {
        targetId: "test-coverage",
        label: "Test Coverage",
        text: "{c:test-coverage} only tracks which lines or branches ran during tests. An {c:assertion} checks whether the produced outcome is actually right; even 100% coverage misses bugs without meaningful assertions.",
      },
      {
        targetId: "test-case",
        label: "Test Case",
        text: "A {c:test-case} is the full check combining setup, steps, and expected result. An {c:assertion} is the executable statement inside it that compares actual output against the expectation.",
      },
    ],
    lessonPractice: {
      title:
        "A checkout function should take 30 off orders of 200 or more, but a bug returns 200 for a 200 order. Which assertion reliably catches it?",
      options: [
        {
          id: "exact-total",
          label: "Assert the total strictly equals 170 and the discount line shows 30 off",
          correct: true,
          feedback:
            "Correct. Pinning the expected total to 170 makes the test fail immediately with Expected 170 / Received 200.",
        },
        {
          id: "positive-number",
          label: "Assert the return value is a number greater than 0 and not empty",
          correct: false,
          feedback:
            "Too loose: the buggy total 200 is still greater than 0, so the test passes and ships the overcharge.",
        },
        {
          id: "run-without-error",
          label: "Call the pricing function and log the output, passing if no error is thrown",
          correct: false,
          feedback:
            "Not crashing only proves the code ran; the test runner does not verify logged numbers for you.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Review the assertions in the checkout discount tests: replace loose non-empty checks with exact assertions on the final total and visible notice, then introduce a quick bug once to verify the assertion actually fails.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "What no assertion, a weak assertion, and an exact assertion report on the same bug",
        visualKind: "assertion",
      },
      {
        type: "plain-explanation",
        title: "Two habits that make assertions trustworthy",
        items: [
          {
            title: "Separate “it ran” from “it verified the outcome”",
            text: "A test with no assertion—or only loose checks like `toBeTruthy()` or `total > 0`—turns green as long as nothing crashes. Assert the concrete result users rely on, such as the exact total, saved record, or error banner.",
          },
          {
            title: "Read Expected vs. Received before editing",
            text: "When an assertion fails, the runner prints `Expected` beside `Received`. Check which side disagrees with the requirement: fix the app code when actual output is wrong, and update the assertion only when the requirement changed.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "An assertion is not console logging for manual inspection, nor does adding redundant assertions guarantee bug-free software. Copying buggy output straight into the expected value makes the test pass while hiding the defect.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["edge-case", "tdd", "test-coverage"],
      },
    ],
  },
});
