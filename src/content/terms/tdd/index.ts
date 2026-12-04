import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "tdd",
  name: "TDD",
  cn: "测试驱动开发",
  cat: "测试",
  quote:
    "每次让 AI 直接改 Bug，它改完再补的测试总是跟着错误写法一路绿灯；我想让它先写出能复现失败的测试，再动手改代码。",
  tagline:
    "测试驱动开发（TDD）是“先写一条会失败的测试锁定预期，再写刚好让它通过的代码，最后整理代码结构”的红 → 绿 → 重构开发节奏。",
  desc: "例如修复“满 200 减 30 在刚好 200 元时失效”的缺陷时，先写一条输入 200 预期 170 的测试并亲眼看到红灯，再把条件改成 `>= 200` 让它变绿，最后把规则抽成清晰常量并保持全绿。它适合修 Bug 和明确业务规则，但不适合还在探索页面视觉方向或需求尚未成形的阶段。",
  aliases: ["Test-Driven Development", "红绿重构", "Red-Green-Refactor", "先测后写"],
  prerequisites: ["unit-test", "assertion"],
  references: [
    {
      title: "Test-Driven Development",
      title_en: "Test-Driven Development",
      source: "Martin Fowler",
      url: "https://martinfowler.com/bliki/TestDrivenDevelopment.html",
    },
    {
      title: "ISTQB Glossary",
      title_en: "ISTQB Glossary",
      source: "ISTQB",
      url: "https://glossary.istqb.org/",
    },
  ],
  distinctions: [
    {
      targetId: "unit-test",
      label: "单元测试",
      text: "{c:unit-test} 是一种只检查单个函数或模块的测试类型；{c:tdd} 是一种先写失败测试、再实现、再重构的工作顺序，只是经常借助单元测试来获得快速反馈。",
    },
    {
      targetId: "regression-test",
      label: "回归测试",
      text: "{c:regression-test} 是在改动后重跑旧用例确认没带坏原功能；{c:tdd} 是在动手改代码前就先用一条失败测试定义目标，让预期行为驱动实现。",
    },
  ],
  learning: {
    assumes: "知道单元测试可以用断言验证某个函数的预期结果。",
    outcome:
      "能在修缺陷或实现明确规则时要求 AI 严格按“先红后绿再重构”推进，并识别不适合硬套 TDD 的探索期任务。",
  },
  lessonPractice: {
    title:
      "用户反馈“满 200 减 30 在刚好 200 元时没打折”。准备用 TDD 让 AI 修复这个问题，第一步应该确认什么？",
    options: [
      {
        id: "watch-it-fail-first",
        label: "先新增输入 200 预期 170 的测试并运行，亲眼确认它因实际返回 200 而失败",
        correct: true,
        feedback: "对。先看到红灯才能证明这条测试真的能复现缺陷，接下来改完变绿才具备说服力。",
      },
      {
        id: "fix-then-test",
        label: "先让 AI 改好折扣条件，再根据修改后的代码一次补齐多条通过的测试",
        correct: false,
        feedback:
          "这是写完再补测，跳过了红灯验证，无法确认测试本身是不是永远通过或顺着错误逻辑写的。",
      },
      {
        id: "write-all-cases-upfront",
        label: "先暂停改代码，把整个电商系统下个月的所有促销测试用例一口气全写完",
        correct: false,
        feedback: "TDD 强调每次只围绕一个小行为做红绿交替，而不是开工前把未来全部测试一次堆完。",
      },
    ],
    en: {
      title:
        "Users report that “30 off 200+” fails when an order is exactly 200. When asking an AI to fix it with TDD, what should you verify first?",
      options: [
        {
          id: "watch-it-fail-first",
          label: "Add a test expecting 170 for input 200 and run it to confirm it fails with 200",
          correct: true,
          feedback:
            "Correct. Seeing the test fail for the exact bug proves it reproduces the issue before you trust the later green run.",
        },
        {
          id: "fix-then-test",
          label:
            "Have the AI fix the discount check first, then add passing tests based on the edit",
          correct: false,
          feedback:
            "That is test-after development; skipping the red step leaves you unsure whether the test could ever catch the bug.",
        },
        {
          id: "write-all-cases-upfront",
          label:
            "Pause fixes and write every test for next month's entire promotion engine upfront",
          correct: false,
          feedback:
            "TDD works in small red-green-refactor steps for one behavior at a time rather than authoring an entire test suite beforehand.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请用 TDD 修复“满 200 减 30 在刚好 200 元时没减”的问题：先写一条会失败的测试并把红灯输出发给我看，确认复现后再做最小修改让测试变绿，最后整理代码结构并重跑全部相关测试。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Fix the “30 off 200+ fails at exactly 200” bug using TDD: first write a failing test and show me the red output, then make the minimal code change to turn it green, and finally refactor while keeping all related tests green.",
    },
  },
  detailKind: "testing-delivery-concept",
  demo: '<div class="testing-delivery-preview tdv-tdd"><ol><li class="is-red">1 Red · 复现失败</li><li class="is-green">2 Green · 最小修复</li><li class="is-ref">3 Refactor · 整理</li></ol><small>calcTotal(200): × 200 → ✓ 170</small></div>',
  modules: [
    {
      type: "concept-visual",
      title: "红 → 绿 → 重构三步怎样锁住修复效果，以及跳过红灯的风险",
      visualKind: "tdd",
    },
    {
      type: "plain-explanation",
      title: "和 AI 协作时什么时候最值得用 TDD",
      items: [
        {
          title: "修 Bug 和写清晰规则时收益最高",
          text: "金额计算、权限判断、表单校验、解析脚本这类输入和输出明确的任务，先让 AI 跑出一条红灯测试再改代码，能直接避免它“嘴上说修好了、其实没命中根因”的情况。",
        },
        {
          title: "重构阶段只改结构，不改行为",
          text: "刚变绿的代码往往还比较粗糙。趁着测试已经亮绿灯，把重复逻辑和魔数整理清楚再重跑一遍，只要测试保持全绿，就能放心确认整理没有破坏原功能。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "TDD 不是“必须给所有任务都先写测试”。当你还在探索页面视觉风格、交互草图或不确定需求方向时，预期本身随时会变，强行先写测试只会反复推倒重写；等行为定型后再补回归或 TDD 更划算。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["assertion", "edge-case", "regression-test"],
    },
  ],
  en: {
    quote:
      "Whenever I ask AI to fix a bug first and add tests afterward, the new tests just mirror the buggy code and stay green—I want it to write a failing test first before touching the implementation.",
    tagline:
      "Test-Driven Development (TDD) is a Red → Green → Refactor rhythm: write a failing test to lock in expected behavior, write the minimal code to pass it, then clean up the code while tests stay green.",
    desc: "When fixing a “30 off 200+” bug that misses exactly 200, you first write a test expecting 170 for 200 and watch it fail, then change `>` to `>=` until it turns green, and finally extract clean constants without changing behavior. It shines on bug fixes and clear business rules, but fits poorly while exploring visual layouts or unsettled product ideas.",
    demo: '<div class="testing-delivery-preview tdv-tdd"><ol><li class="is-red">1 Red · Fail first</li><li class="is-green">2 Green · Minimal fix</li><li class="is-ref">3 Refactor · Clean</li></ol><small>calcTotal(200): × 200 → ✓ 170</small></div>',
    learning: {
      assumes: "You know unit tests use assertions to verify a function's expected output.",
      outcome:
        "Guide an AI Agent through Red → Green → Refactor for bug fixes and clear rules, and recognize exploratory tasks where TDD is not the right fit.",
    },
    distinctions: [
      {
        targetId: "unit-test",
        label: "Unit Test",
        text: "A {c:unit-test} is a type of test that checks a single function or module in isolation. {c:tdd} is a development sequence (red, green, refactor) that often relies on unit tests for fast feedback.",
      },
      {
        targetId: "regression-test",
        label: "Regression Test",
        text: "A {c:regression-test} reruns existing checks after a change to confirm nothing broke. {c:tdd} writes a failing test before the change so expected behavior drives the implementation.",
      },
    ],
    lessonPractice: {
      title:
        "Users report that “30 off 200+” fails when an order is exactly 200. When asking an AI to fix it with TDD, what should you verify first?",
      options: [
        {
          id: "watch-it-fail-first",
          label: "Add a test expecting 170 for input 200 and run it to confirm it fails with 200",
          correct: true,
          feedback:
            "Correct. Seeing the test fail for the exact bug proves it reproduces the issue before you trust the later green run.",
        },
        {
          id: "fix-then-test",
          label:
            "Have the AI fix the discount check first, then add passing tests based on the edit",
          correct: false,
          feedback:
            "That is test-after development; skipping the red step leaves you unsure whether the test could ever catch the bug.",
        },
        {
          id: "write-all-cases-upfront",
          label:
            "Pause fixes and write every test for next month's entire promotion engine upfront",
          correct: false,
          feedback:
            "TDD works in small red-green-refactor steps for one behavior at a time rather than authoring an entire test suite beforehand.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Fix the “30 off 200+ fails at exactly 200” bug using TDD: first write a failing test and show me the red output, then make the minimal code change to turn it green, and finally refactor while keeping all related tests green.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How Red → Green → Refactor locks in a fix, and the trap of skipping Red",
        visualKind: "tdd",
      },
      {
        type: "plain-explanation",
        title: "When TDD pays off most with AI Agents",
        items: [
          {
            title: "Best for bug fixes and well-defined rules",
            text: "Pricing math, permissions, form rules, and parsers have clear inputs and outputs. Requiring a failing test first stops an Agent from claiming a fix works without reproducing the real defect.",
          },
          {
            title: "Refactor cleans structure without altering behavior",
            text: "The first green edit can be rough. With the test passing, extract clear constants or simplify branches and rerun—staying green confirms the cleanup preserved behavior.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "TDD is not mandatory for every task. When you are still sketching visual styling, exploring layouts, or figuring out what the feature should do, requirements shift too fast for test-first loops; add tests once the behavior settles.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["assertion", "edge-case", "regression-test"],
      },
    ],
  },
});
