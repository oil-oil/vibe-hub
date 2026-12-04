import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "lint",
  name: "Lint",
  cn: "代码规范检查",
  cat: "开发工具",
  quote: "提交前跑一下 Lint，把未使用变量和明显可疑写法定位到具体行。",
  tagline: "Lint 是不启动整个项目、只检查代码写法是否有常见问题的工具。",
  desc: "例如它能标出没有使用的变量、可能漏掉的错误处理或不符合项目约定的写法，并给出文件和行号。它能提前发现一部分问题，但不能证明按钮点击、保存等实际操作正确。",
  references: [
    {
      title: "ESLint 核心概念",
      title_en: "ESLint core concepts",
      source: "ESLint",
      url: "https://eslint.org/docs/latest/use/core-concepts/",
    },
  ],
  learning: {
    assumes: "见过编辑器在代码行旁显示警告或错误。",
    outcome: "能把 Lint 当作源码规则检查，并知道它无法替代运行时和用户流程验证。",
  },
  lessonPractice: {
    title: "PR 的 Lint 已通过，但点击保存后页面没有任何提示。什么判断最准确？",
    options: [
      {
        id: "need-runtime-test",
        label: "源码规则没有发现问题；还要实际操作或跑测试检查保存流程和反馈",
        correct: true,
        feedback: "对。Lint 通过不能证明按钮事件、网络请求或页面状态正确。",
      },
      {
        id: "feature-proven",
        label: "Lint 通过就说明保存功能已经验收完成",
        correct: false,
        feedback: "静态检查没有执行用户操作，不能提供这种证据。",
      },
      {
        id: "delete-lint",
        label: "既然还会出错，就不必运行 Lint",
        correct: false,
        feedback: "Lint 仍能及早发现另一类问题，只是不应被误当作全部验证。",
      },
    ],
    en: {
      title:
        "A PR’s lint passes, but clicking save shows no feedback. What is the most accurate judgment?",
      options: [
        {
          id: "need-runtime-test",
          label: "Source rules found no issue; operate or test the save flow and feedback next",
          correct: true,
          feedback:
            "Correct. Passing lint does not prove button events, network requests, or page state are right.",
        },
        {
          id: "feature-proven",
          label: "Passing lint means saving is fully accepted",
          correct: false,
          feedback:
            "Static checking did not execute a user action, so it cannot supply that evidence.",
        },
        {
          id: "delete-lint",
          label: "Since errors can still happen, do not run lint",
          correct: false,
          feedback:
            "Lint still catches another class of issues early; it simply should not be mistaken for all verification.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请为项目开启并修复 Lint 报告的未使用变量和未处理 Promise。把 Lint 放进 PR 检查，但完成后仍实际测试保存按钮：点击、等待、成功和失败提示都要确认。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Enable and fix lint reports for unused variables and unhandled promises. Put lint in PR checks, but still test the save button afterward: click, wait, success feedback, and failure feedback all need confirmation.",
    },
  },
  detailKind: "testing-delivery-concept",
  demo: '<div class="testing-delivery-preview tdv-lint"><div class="tdv-editor"><code><i>12</i> const total = price + tax;</code><code class="is-error"><i>13</i> await saveOrder(order)</code><b>checkout.js:13 · semi</b></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "一段源码怎样被规则扫描并定位问题",
      visualKind: "lint",
    },
    {
      type: "plain-explanation",
      title: "Lint 能提早发现什么",
      items: [
        {
          title: "检查的是源码形状和约定",
          text: "规则可以发现未使用变量、危险模式或团队约定不一致的写法，通常不需要启动完整应用。结果会定位到文件和行，适合在提交前迅速修正。",
        },
        {
          title: "静态通过不等于运行正确",
          text: "Lint 不会替你点击按钮、等待网络或确认数据库写入。它应当放进 CI 作为一道早期检查，再由测试和验收证明实际行为。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "Lint 不是单元测试、构建或用户验收。它分析源码规则而不执行完整程序；通过说明没有触发当前规则，并不证明功能、性能或真实环境配置正确。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["ci", "unit-test"],
    },
  ],
  en: {
    quote:
      "Use lint to flag unused variables and unhandled promises first, but do not say a passing lint means the button really works.",
    tagline:
      "Lint is static checking that uses source rules to find suspicious patterns and consistency problems without running the full program.",
    desc: "Lint can locate unused variables, clear mistakes, or unhandled promises and make the warning disappear after a correction. It finds source-level risks early. Clicking a button and confirming save results or API responses still need build, tests, or manual verification.",
    demo: '<div class="testing-delivery-preview tdv-lint"><div class="tdv-editor"><code><i>12</i> const total = price + tax;</code><code class="is-error"><i>13</i> await saveOrder(order)</code><b>checkout.js:13 · semi</b></div></div>',
    learning: {
      assumes: "You have seen an editor show a warning or error beside a code line.",
      outcome:
        "You can use lint as source-rule checking and know it cannot replace runtime and user-journey verification.",
    },
    lessonPractice: {
      title:
        "A PR’s lint passes, but clicking save shows no feedback. What is the most accurate judgment?",
      options: [
        {
          id: "need-runtime-test",
          label: "Source rules found no issue; operate or test the save flow and feedback next",
          correct: true,
          feedback:
            "Correct. Passing lint does not prove button events, network requests, or page state are right.",
        },
        {
          id: "feature-proven",
          label: "Passing lint means saving is fully accepted",
          correct: false,
          feedback:
            "Static checking did not execute a user action, so it cannot supply that evidence.",
        },
        {
          id: "delete-lint",
          label: "Since errors can still happen, do not run lint",
          correct: false,
          feedback:
            "Lint still catches another class of issues early; it simply should not be mistaken for all verification.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Enable and fix lint reports for unused variables and unhandled promises. Put lint in PR checks, but still test the save button afterward: click, wait, success feedback, and failure feedback all need confirmation.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How source code is scanned by rules and gets a located issue",
        visualKind: "lint",
      },
      {
        type: "plain-explanation",
        title: "What lint can find early",
        items: [
          {
            title: "It checks source shapes and conventions",
            text: "Rules find unused variables, risky patterns, or team-inconsistent code without starting the full application. Results point to a file and line for quick pre-commit correction.",
          },
          {
            title: "Static passing is not correct running",
            text: "Lint does not click buttons, wait for networks, or confirm database writes. Put it in CI as an early check, then use tests and acceptance for actual behavior.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "Lint is not a unit test, build, or user acceptance. It analyzes source rules without executing the full program; passing only says current rules did not trigger, not that behavior, performance, or real configuration is correct.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["ci", "unit-test"],
      },
    ],
    distinctions: [
      {
        targetId: "unit-test",
        label: "Unit test",
        text: "{c:lint} finds suspicious source patterns without running the complete program. A {c:unit-test} executes one code unit and checks its actual result.",
      },
    ],
  },
  aliases: ["Lint", "Linter", "代码检查", "静态检查"],
  distinctions: [
    {
      targetId: "unit-test",
      label: "单元测试",
      text: "{c:lint} 不运行完整程序就从源码规则发现可疑写法；{c:unit-test} 会执行一个代码单元并检查实际结果。",
    },
  ],
  prerequisites: ["javascript"],
});
