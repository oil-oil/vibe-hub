import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "e2e-test",
  name: "End-to-End Test",
  cn: "端到端测试",
  cat: "测试",
  quote: "像游客本人一样，从选择日期、预订行程一直点到确认页，把整条流程跑一遍。",
  tagline: "模拟真实用户跨页面跨系统完整操作流的端到端集成测试。",
  desc: "例如在浏览器里选择旅行日期、填写乘客、完成测试付款，再确认订单页出现正确行程。它检查用户从开始操作到看到结果的整条路径，但不表示每一种内部情况都已检查。",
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
    assumes: "能按页面步骤完成一次注册、下单或保存。",
    outcome: "能用一个完整用户任务判断关键路径是否真的从操作入口到最终可见结果都走通。",
  },
  lessonPractice: {
    title: "下面哪项最能证明“用户可以完成预订”这条端到端路径？",
    options: [
      {
        id: "browser-journey",
        label: "在浏览器填写行程、提交、重新打开确认页，并核对显示的是刚才保存的行程",
        correct: true,
        feedback: "对。它从用户操作入口走到最终可见结果，跨过必要系统。",
      },
      {
        id: "api-alone",
        label: "通过 API 创建行程，再检查数据库里是否写入了对应记录",
        correct: false,
        feedback: "这能验证服务和数据的连接，但没有从用户操作入口经过页面和确认结果。",
      },
      {
        id: "function-alone",
        label: "在浏览器填写并提交行程，只检查页面有没有跳到确认页",
        correct: false,
        feedback: "跳转本身不证明行程已经保存，也不证明确认页显示的是刚才提交的数据。",
      },
    ],
    en: {
      title: "Which best proves the end-to-end path “a user can complete a booking”?",
      options: [
        {
          id: "browser-journey",
          label:
            "In a browser, enter an itinerary, submit it, reopen the confirmation page, and verify it shows the saved itinerary",
          correct: true,
          feedback:
            "Correct. It goes from the user's entry action to the final visible result across needed systems.",
        },
        {
          id: "api-alone",
          label:
            "Create the itinerary through the API, then check whether the matching record exists in the database",
          correct: false,
          feedback:
            "That verifies the service and data connection, but it does not start from the user's page actions or check the visible confirmation.",
        },
        {
          id: "function-alone",
          label:
            "Fill and submit the itinerary in a browser, but only check whether the page navigates to confirmation",
          correct: false,
          feedback:
            "Navigation alone does not prove the itinerary was saved or that confirmation shows the submitted data.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请补一条旅行预订 E2E 测试：从浏览器填写行程并保存，重新打开确认页后核对刚才的行程仍在。测试通过后告诉我实际走过的页面和最终看到的结果。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add an E2E test for a trip booking: fill and save an itinerary in a browser, then reopen the confirmation page and verify that itinerary remains. After it passes, tell me which pages it visited and the final result it saw.",
    },
  },
  detailKind: "testing-delivery-concept",
  demo: '<div class="testing-delivery-preview tdv-e2e-test"><div class="tdv-browser"><header>trip.local/confirmation</header><ol><li>✓ 选行程</li><li>✓ 付款</li><li>✓ 确认</li></ol><strong>BK-2048</strong></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "一次旅行预订怎样从浏览器走到确认页",
      visualKind: "e2e-test",
    },
    {
      type: "plain-explanation",
      title: "端到端测试提供的核心质量凭证",
      items: [
        {
          title: "从用户入口开始，而不是从内部函数开始",
          text: "测试点击、输入、跳转和最终页面，使真实用户会经过的关键路径有一份可重复证据。它适合注册、支付前确认或创建内容等跨多层任务。",
        },
        {
          title: "关键路径要少而有代表性",
          text: "完整流程通常较慢、受环境影响更多，因此先覆盖最重要的成功和高风险失败路径。更细的规则仍应交给单元和集成测试更快地定位。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "端到端测试不等于“所有测试都在浏览器里点一遍”。它验证少量关键用户旅程；只有 API 或单个组件的检查能更快定位问题，但不能替代完整流程证据。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["smoke-test", "regression-test"],
    },
  ],
  en: {
    quote:
      "Like a real user, create an itinerary from the travel home page, save it, reopen it, and confirm the confirmation page shows that same trip.",
    tagline:
      "An end-to-end test follows a complete system flow from a user's entry point to the final result.",
    desc: "A browser can register, sign in, create a trip, and reach confirmation across pages, services, and data storage. This is evidence that the user journey works. Calling one API or checking one function is important but not end-to-end.",
    demo: '<div class="testing-delivery-preview tdv-e2e-test"><div class="tdv-browser"><header>trip.local/confirmation</header><ol><li>✓ Choose</li><li>✓ Pay</li><li>✓ Confirm</li></ol><strong>BK-2048</strong></div></div>',
    learning: {
      assumes: "You can complete a registration, purchase, or save by following page steps.",
      outcome:
        "You can use one complete user task to judge whether a critical path really works from entry action to final visible result.",
    },
    lessonPractice: {
      title: "Which best proves the end-to-end path “a user can complete a booking”?",
      options: [
        {
          id: "browser-journey",
          label:
            "In a browser, enter an itinerary, submit it, reopen the confirmation page, and verify it shows the saved itinerary",
          correct: true,
          feedback:
            "Correct. It goes from the user's entry action to the final visible result across needed systems.",
        },
        {
          id: "api-alone",
          label:
            "Create the itinerary through the API, then check whether the matching record exists in the database",
          correct: false,
          feedback:
            "That verifies the service and data connection, but it does not start from the user's page actions or check the visible confirmation.",
        },
        {
          id: "function-alone",
          label:
            "Fill and submit the itinerary in a browser, but only check whether the page navigates to confirmation",
          correct: false,
          feedback:
            "Navigation alone does not prove the itinerary was saved or that confirmation shows the submitted data.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add an E2E test for a trip booking: fill and save an itinerary in a browser, then reopen the confirmation page and verify that itinerary remains. After it passes, tell me which pages it visited and the final result it saw.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How one trip booking goes from browser to confirmation",
        visualKind: "e2e-test",
      },
      {
        type: "plain-explanation",
        title: "What end-to-end evidence proves",
        items: [
          {
            title: "Start at the user entry point",
            text: "The test clicks, types, navigates, and reaches a final page, giving repeatable evidence for the real critical path. It fits registration, pre-payment confirmation, and content creation.",
          },
          {
            title: "Keep journeys few and representative",
            text: "Full journeys are slower and depend more on environments, so cover essential success and high-risk failure paths first. Unit and integration tests still locate detailed rules faster.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "End-to-end testing is not clicking every test in a browser. It verifies a few critical user journeys; API and component checks can locate failures faster but cannot replace complete-flow evidence.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["smoke-test", "regression-test"],
      },
    ],
    distinctions: [
      {
        targetId: "integration-test",
        label: "Integration test",
        text: "An {c:e2e-test} follows a complete user journey. An {c:integration-test} can check only one connection, such as page to API or API to database.",
      },
    ],
  },
  aliases: ["E2E", "链路测试", "跨端测试"],
  distinctions: [
    {
      targetId: "integration-test",
      label: "集成测试",
      text: "{c:e2e-test} 走完整用户流程；{c:integration-test} 可以只检查前端与 API、API 与数据库等一段连接。",
    },
  ],
  prerequisites: ["integration-test"],
});
