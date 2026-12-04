import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "acceptance-criteria",
  name: "Acceptance Criteria",
  cn: "验收标准",
  cat: "测试",
  aliases: ["验收条件", "AC", "验收准则"],
  quote: "先把这个旅行攻略怎么算完成写清楚：每天有路线、交通时间和官方开放信息，缺一项就不能验收。",
  tagline: "验收标准是用来判断成果是否满足要求的一组明确可检查的结果条件。",
  desc: "例如旅行攻略可以要求“每天都有路线、景点开放时间来自官方来源、换乘时间能够实际执行”。这些条件应能直接判通过或不通过；代码覆盖率和开发者自评可以提供线索，但不能替代用户结果。",
  references: [
    {
      title: "ISTQB Glossary",
      title_en: "ISTQB Glossary",
      source: "ISTQB",
      url: "https://glossary.istqb.org/",
    },
  ],
  learning: {
    assumes: "做过一个需要交给别人使用的页面或功能。",
    outcome: "能把模糊需求改写成逐条可通过或不通过的用户结果。",
  },
  lessonPractice: {
    title: "团队说“行程功能做好了”，但还没有操作过页面。下面哪一条最适合作为验收标准？",
    options: [
      {
        id: "observable-result",
        label: "保存有效行程后显示行程卡；刷新后同一行程仍在；日期错误时提示怎样修改",
        correct: true,
        feedback: "对。每一项都有明确操作和可观察结果，可以直接判定通过或不通过。",
      },
      {
        id: "technology-list",
        label: "使用最新框架、覆盖率达到 80%、代码文件足够整洁",
        correct: false,
        feedback: "这些可能有价值，但没有说明用户是否完成了保存行程这件事。",
      },
      {
        id: "vague-quality",
        label: "页面看起来专业，大家感觉应该可以上线",
        correct: false,
        feedback: "感觉不能替代可重复的检查条件。",
      },
    ],
    en: {
      title:
        "The team says the itinerary feature is done but nobody has operated the page. Which is the best acceptance criterion?",
      options: [
        {
          id: "observable-result",
          label:
            "Saving a valid itinerary shows its card, it remains after refresh, and invalid dates explain how to fix them",
          correct: true,
          feedback:
            "Correct. Every item has an action and an observable result, so it can pass or fail.",
        },
        {
          id: "technology-list",
          label: "Use the latest framework, reach 80% coverage, and keep files tidy",
          correct: false,
          feedback: "These can matter, but they do not say whether a person can save an itinerary.",
        },
        {
          id: "vague-quality",
          label: "The page looks professional and everyone feels it can ship",
          correct: false,
          feedback: "A feeling cannot replace repeatable conditions.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请按这三条验收标准完成行程保存：保存后出现行程卡，刷新后内容还在，日期不合法时告诉用户怎么改。改完后逐条操作验证，并把每条的结果告诉我。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Implement itinerary saving against these three acceptance criteria: show an itinerary card after save, keep it after refresh, and tell people how to fix invalid dates. Then operate each case and report the result for every criterion.",
    },
  },
  detailKind: "testing-delivery-concept",
  demo: '<div class="testing-delivery-preview tdv-acceptance-criteria"><div class="tdv-sheet"><header><b>杭州周末行程</b><em>3/3</em></header><p>✓ 保存后出现行程</p><p>✓ 刷新后内容还在</p><p>✓ 错误日期给出改法</p></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "一张旅行计划需求单怎样变成可核对的完成结果",
      visualKind: "acceptance-criteria",
    },
    {
      type: "plain-explanation",
      title: "验收时看什么证据",
      items: [
        {
          title: "条件要说出用户能看见的结果",
          text: "“保存后显示行程卡”“刷新后仍保留”“日期错误时说明如何修改”都能在页面上检查。只写“体验好”或“功能正常”无法让两个人得到同一个结论。",
        },
        {
          title: "验收标准在开发前就能对齐范围",
          text: "先让 AI Agent 按条件实现，再在完成后逐条操作和记录结果。这样新增功能、修复问题和交付给他人时，都有同一份完成依据。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "验收标准不是技术实现清单，也不是测试覆盖率目标。它关注交付给用户的结果；单元测试、代码审查和性能检查仍可证明另外的风险是否被控制。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["test-case", "e2e-test"],
    },
  ],
  en: {
    quote:
      "Write clear acceptance criteria for the itinerary feature: saving shows the trip, refresh keeps it, and invalid dates explain how to fix them.",
    tagline:
      "Acceptance criteria are checkable conditions that determine whether a result is acceptable.",
    desc: "For an itinerary, saving can show the trip, refresh can keep it, and an end date before the start date can explain how to correct it. This turns “mostly done” into observable results. Code coverage or framework choice alone cannot prove the user need is complete.",
    demo: '<div class="testing-delivery-preview tdv-acceptance-criteria"><div class="tdv-sheet"><header><b>Hangzhou weekend</b><em>3/3</em></header><p>✓ Trip appears after save</p><p>✓ Trip remains after refresh</p><p>✓ Invalid dates explain the fix</p></div></div>',
    learning: {
      assumes: "You have made a page or feature for someone else to use.",
      outcome: "You can turn a vague request into user results that can individually pass or fail.",
    },
    lessonPractice: {
      title:
        "The team says the itinerary feature is done but nobody has operated the page. Which is the best acceptance criterion?",
      options: [
        {
          id: "observable-result",
          label:
            "Saving a valid itinerary shows its card, it remains after refresh, and invalid dates explain how to fix them",
          correct: true,
          feedback:
            "Correct. Every item has an action and an observable result, so it can pass or fail.",
        },
        {
          id: "technology-list",
          label: "Use the latest framework, reach 80% coverage, and keep files tidy",
          correct: false,
          feedback: "These can matter, but they do not say whether a person can save an itinerary.",
        },
        {
          id: "vague-quality",
          label: "The page looks professional and everyone feels it can ship",
          correct: false,
          feedback: "A feeling cannot replace repeatable conditions.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Implement itinerary saving against these three acceptance criteria: show an itinerary card after save, keep it after refresh, and tell people how to fix invalid dates. Then operate each case and report the result for every criterion.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How an itinerary request becomes checkable completion",
        visualKind: "acceptance-criteria",
      },
      {
        type: "plain-explanation",
        title: "What evidence acceptance needs",
        items: [
          {
            title: "State a result a person can see",
            text: "“Show an itinerary card after save,” “keep it after refresh,” and “explain an invalid date” can all be checked in the page. “Good experience” and “works normally” cannot.",
          },
          {
            title: "Align scope before building",
            text: "Ask an AI Agent to implement against the conditions, then operate and record each result. The same completion basis works for features, fixes, and handoff.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "Acceptance criteria are not an implementation checklist or a coverage target. They focus on the delivered user result; unit tests, review, and performance checks still address other risks.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["test-case", "e2e-test"],
      },
    ],
    distinctions: [
      {
        targetId: "test-case",
        label: "Test case",
        text: "{c:acceptance-criteria} state what a result must satisfy. A {c:test-case} states the setup, steps, input, and expected result used to check one condition.",
      },
    ],
  },
  distinctions: [
    {
      targetId: "test-case",
      label: "测试用例",
      text: "{c:acceptance-criteria} 写清成果必须满足什么条件；{c:test-case} 写清用什么前置、步骤、输入和预期结果去检查其中一个条件。",
    },
  ],
  prerequisites: ["prd"],
});
