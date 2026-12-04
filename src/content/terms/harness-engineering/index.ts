import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "harness-engineering",
  name: "Harness Engineering",
  cn: "Agent 运行框架工程",
  cat: "Agent 与工具",
  detailKind: "ai-concept",
  tagline:
    "Agent 运行框架工程是把项目知识、工具、状态、权限和检查做成 AI Agent 可用工作环境的工程实践。",
  desc: "例如前端 Agent 交付了看似完整的页面，独立评审器会用浏览器实际点击主流程，再把失败步骤和截图送回下一轮。它改造的是模型周围的工作条件，不是把提示词写得更长。",
  quote: "同一个 AI 有时做得很好，有时总在同一个地方犯错，除了换模型还能改什么？",
  aliases: ["Agent Harness Engineering", "Agent Harness", "智能体脚手架工程", "Harness 夹具"],
  references: [
    {
      title: "Harness Engineering：在 Agent 优先的世界里使用 Codex",
      title_en: "Harness engineering: leveraging Codex in an agent-first world",
      source: "OpenAI",
      url: "https://openai.com/index/harness-engineering/",
    },
    {
      title: "展开 Codex Agent 循环",
      title_en: "Unrolling the Codex agent loop",
      source: "OpenAI",
      url: "https://openai.com/index/unrolling-the-codex-agent-loop/",
    },
    {
      title: "为长时间运行的 Agent 构建有效 Harness",
      title_en: "Effective harnesses for long-running agents",
      source: "Anthropic",
      url: "https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents",
    },
    {
      title: "为长时间运行的应用开发设计 Harness",
      title_en: "Harness design for long-running application development",
      source: "Anthropic",
      url: "https://www.anthropic.com/engineering/harness-design-long-running-apps",
    },
  ],
  learning: {
    assumes: "知道 AI Agent 会读取文件、调用工具并分步骤完成任务。",
    outcome:
      "看到 Agent 重复失败时，能指出缺的是可发现的项目知识、可恢复进度、可执行约束还是结果型检查。",
  },
  lessonPractice: {
    title:
      "前端 Agent 连续三次交付“看起来完成”的页面，但点击主按钮都没有反应。哪种改法最像 Harness Engineering？",
    options: [
      {
        id: "interactive-evaluator",
        label: "让独立评审器用浏览器完成主流程，把失败步骤和截图送回下一轮，通过后才结束",
        correct: true,
        feedback: "对。这里补的是会实际操作页面、产生失败证据并把证据送回下一轮的评测环境。",
      },
      {
        id: "more-screenshots",
        label: "只让 Agent 多截几张静态图，图看起来完整就算通过",
        correct: false,
        feedback: "静态图只能证明页面能显示，不能证明按钮、导航和完整任务真的可用。",
      },
      {
        id: "stronger-wording",
        label: "把提示词改成“请认真检查所有交互”，仍由 Agent 自己判断是否完成",
        correct: false,
        feedback: "自我提醒没有增加新的证据来源，同一种遗漏仍可能被带到下一轮。",
      },
    ],
    en: {
      title:
        "A frontend agent delivers a page that “looks done” three times, but the main button never works. Which change is harness engineering?",
      options: [
        {
          id: "interactive-evaluator",
          label:
            "Have an independent evaluator complete the live flow, return failed steps and screenshots, and end only after it passes",
          correct: true,
          feedback:
            "Correct. This adds an environment that operates the page, produces failure evidence, and returns it to the next turn.",
        },
        {
          id: "more-screenshots",
          label:
            "Only ask for more static screenshots and pass the page whenever they look complete",
          correct: false,
          feedback:
            "A static image proves that the page renders, not that its buttons, navigation, or end-to-end task work.",
        },
        {
          id: "stronger-wording",
          label:
            "Add “carefully check every interaction” while still letting the agent judge its own work",
          correct: false,
          feedback:
            "A reminder adds no new source of evidence, so the same omission can survive another turn.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "先不要直接重做功能。请把最近一次重复失败写成“可观察证据 → 缺少的环境支持 → 要补的文件、工具或检查 → 结果怎样回到下一轮 → 什么才算通过”。先给我一个最小 Harness 方案，再按方案修改并用真实结果验收。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Do not rebuild the feature yet. Describe the repeated failure as: observable evidence → missing environmental support → file, tool, or check to add → how the result returns to the next turn → what counts as passing. Propose the smallest harness first, then implement it and verify it with real evidence.",
    },
  },
  demo: '\n  <div class="ai-card-visual ai-card-harness">\n    <div class="aic-harness-head"><small>重复失败</small><b>页面能显示，但主按钮不能用</b></div>\n    <div class="aic-harness-frame"><aside><span>Playwright 操作</span><span>独立评审</span></aside><div><b>Agent 下一轮</b><span>失败步骤 → 修正 → 重测</span></div><aside><span>现场截图</span><span>通过证据</span></aside></div>\n    <div class="aic-foot"><i class="fail">✕ 点击无反应</i> → 反馈 → <i class="ok">✓ 主流程通过</i></div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "Agent 反复失败时，Harness 到底补什么",
      visualKind: "harness-engineering",
    },
    {
      type: "plain-explanation",
      title: "三个案例分别解决了什么问题",
      items: [
        {
          title: "页面能显示但不能操作",
          text: "独立评审器用浏览器实际点击、截图并检查完整流程。失败动作和具体批评会回到下一轮，而不是让生成页面的 Agent 自己给自己打分。",
        },
        {
          title: "换一轮就重复旧工作",
          text: "功能清单、进度文件、启动脚本和 Git 提交把状态留在项目里。下一轮先读记录并跑基础检查，再选择一个未完成项继续。",
        },
        {
          title: "代码逐渐违反原有规则",
          text: "简短项目地图帮助 Agent 找入口，结构化文档提供细节，自定义 lint 和结构测试把架构要求变成会失败的规则，并指出修正路径。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "Agent 循环负责一次运行何时继续、暂停或停止；Harness Engineering 改造的是循环所在的环境。它不能保证模型永不犯错，但能让重复错误更早暴露、被保存成证据，并在下一轮得到纠正。装上一个 SDK 或写一份很长的说明，都不等于已经有可靠的 Harness。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["agent-loop", "human-in-the-loop", "ci", "e2e-test"],
    },
  ],
  en: {
    quote:
      "The same AI works well sometimes but repeats the same mistake elsewhere. What can I change besides the model?",
    tagline:
      "The engineering practice of turning project knowledge, tools, state, permissions, and checks into a working environment an AI agent can use",
    desc: "For example, when a frontend agent delivers a plausible page, an independent evaluator can operate the live flow and return failed steps and screenshots to the next turn. Harness engineering changes the conditions around the model rather than making the prompt longer.",
    demo: '\n  <div class="ai-card-visual ai-card-harness">\n    <div class="aic-harness-head"><small>Repeated failure</small><b>The page renders, but the main button does not work</b></div>\n    <div class="aic-harness-frame"><aside><span>Playwright interaction</span><span>Independent review</span></aside><div><b>Next agent turn</b><span>Failed step → fix → retest</span></div><aside><span>Live screenshot</span><span>Passing evidence</span></aside></div>\n    <div class="aic-foot"><i class="fail">✕ No response</i> → feedback → <i class="ok">✓ Main flow passed</i></div>\n  </div>',
    learning: {
      assumes: "You know an AI agent can read files, call tools, and work through multiple steps.",
      outcome:
        "When an agent repeats a failure, you can identify missing discoverable knowledge, recoverable progress, executable constraints, or outcome-based checks.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "What a harness adds when an agent keeps failing",
        visualKind: "harness-engineering",
      },
      {
        type: "plain-explanation",
        title: "What each classic case fixes",
        items: [
          {
            title: "The frontend renders but does not work",
            text: "An independent evaluator operates the live page, captures screenshots, and checks the complete flow. Failed actions and specific critique return to the next turn instead of letting the generator grade itself.",
          },
          {
            title: "A long task forgets between sessions",
            text: "A feature list, progress file, startup script, and Git commits keep state in the project. The next session reads them, runs a basic check, and continues one unfinished item.",
          },
          {
            title: "A large repository drifts",
            text: "A short project map provides the entry point, structured docs hold the details, and custom lint and structural tests turn architecture rules into failures with a remediation path.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "An agent loop controls when one run continues, pauses, or stops; harness engineering changes the environment around that loop. It cannot guarantee that a model never fails, but it can expose recurring errors earlier, preserve evidence, and feed corrections into the next turn. Installing an SDK or writing a long instruction file does not create a reliable harness by itself.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["agent-loop", "human-in-the-loop", "ci", "e2e-test"],
      },
    ],
  },
  prerequisites: ["ai-agent", "agent-loop", "tool-calling"],
});
