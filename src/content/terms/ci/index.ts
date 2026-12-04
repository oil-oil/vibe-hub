import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "ci",
  name: "CI",
  cn: "持续集成",
  cat: "开发工具",
  quote:
    "每次有人准备把改动合进项目时，都自动检查页面能不能正常生成、有没有明显错误、关键功能有没有出错；没通过就先别合并。",
  tagline: "持续集成是在每次准备合并改动时，自动检查这些改动能否和现有项目一起正常工作的做法。",
  desc: "例如有人提交一份改动后，系统会自己准备项目、检查常见代码错误、运行关键功能检查，并在合并页面标出通过或失败。它让问题在改动正式进入项目之前暴露；检查通过不代表新版本已经向用户发布。",
  references: [
    {
      title: "持续集成",
      title_en: "Continuous integration",
      source: "GitHub Actions",
      url: "https://docs.github.com/en/actions/get-started/continuous-integration",
    },
  ],
  learning: {
    assumes: "见过多人给同一个项目提交修改。",
    outcome: "能判断一份改动是否自动得到可查看的检查结果，并把它用于合并决定。",
  },
  lessonPractice: {
    title: "有人说“我们有 CI”，但团队每周五才手动把所有分支合起来跑一次测试。这个判断对吗？",
    options: [
      {
        id: "not-continuous",
        label: "不算完整的 CI；测试没有跟着每次改动自动运行",
        correct: true,
        feedback: "对。CI 的价值在于每次变更靠近共享主线时自动验证，而不是攒到最后。",
      },
      {
        id: "yes-because-tests",
        label: "算 CI；只要合并前完整跑过一次测试就可以",
        correct: false,
        feedback: "是否自动、持续地围绕变更运行，决定了它是否发挥持续集成作用。",
      },
      {
        id: "only-deploy",
        label: "不算 CI；因为检查通过后还没有自动发布到生产",
        correct: false,
        feedback: "自动发布属于 CD 的范围，CI 本身重点是构建和验证。",
      },
    ],
    en: {
      title:
        "A team says it has CI, but only manually combines all branches and tests on Fridays. Is that right?",
      options: [
        {
          id: "not-continuous",
          label: "Not complete CI; tests do not run automatically with each change",
          correct: true,
          feedback:
            "Correct. CI gains value by automatic verification as each change approaches the shared line, not at the end.",
        },
        {
          id: "yes-because-tests",
          label: "It is CI; one full test run before merging is enough",
          correct: false,
          feedback:
            "Whether it runs automatically and continuously around changes determines whether it serves continuous integration.",
        },
        {
          id: "only-deploy",
          label: "It is not CI because passing checks do not automatically deploy to production",
          correct: false,
          feedback: "Automatic release belongs to CD; CI itself focuses on build and verification.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请让每次 PR 自动运行 Lint、构建和关键测试，并把结果关联到具体 PR。任何检查失败都不要允许合并；通过后给出对应提交、检查名称和结果。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Make every PR automatically run lint, build, and critical tests, with results attached to that PR. Do not allow merge when any check fails; after passing, provide the commit, check names, and results.",
    },
  },
  detailKind: "testing-delivery-concept",
  demo: '<div class="testing-delivery-preview tdv-ci"><div class="tdv-pr"><header>PR #184 <em>可以合并</em></header><p>✓ Lint</p><p>✓ 单元测试</p><p>✓ Build</p><button>合并 PR</button></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "一份准备合并的改动怎样自动得到检查",
      visualKind: "ci",
    },
    {
      type: "plain-explanation",
      title: "CI 在合并改动前做什么",
      items: [
        {
          title: "每次改动都尽早检查",
          text: "单独看似正常的改动，放进项目现有代码和设置后也可能出错。每当有人提交或申请合并时，CI 就自动检查页面能否生成、关键功能有没有出错，让问题离这次改动更近。",
        },
        {
          title: "结果要能帮助决定下一步",
          text: "检查结果要对应这份改动，并清楚显示是否通过和失败原因。这样一旦失败，团队知道先修再合；通过后再决定要不要发布到测试地址。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "CI 不等于某个工具，也不等于自动上线。它的重点是每次改动都要自动和现有项目一起检查；检查通过后，是否发到可访问的地址是另一个步骤。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["lint", "cd"],
    },
  ],
  en: {
    quote:
      "For every PR or merge, automatically run lint, build, and key tests, with results shown on the pull request.",
    tagline:
      "CI is the practice of automatically building and testing changes as they enter shared code, so integration problems appear early.",
    desc: "A PR can automatically run lint, unit tests, and build, then write pass or fail back to the PR. This exposes issues before or just after merging. Manually testing once before release is not continuous integration.",
    demo: '<div class="testing-delivery-preview tdv-ci"><div class="tdv-pr"><header>PR #184 <em>Ready to merge</em></header><p>✓ Lint</p><p>✓ Unit tests</p><p>✓ Build</p><button>Merge PR</button></div></div>',
    learning: {
      assumes: "You know several people’s changes eventually meet in shared code.",
      outcome:
        "You can tell whether a submission receives automatic, visible checks and use them for a merge decision.",
    },
    lessonPractice: {
      title:
        "A team says it has CI, but only manually combines all branches and tests on Fridays. Is that right?",
      options: [
        {
          id: "not-continuous",
          label: "Not complete CI; tests do not run automatically with each change",
          correct: true,
          feedback:
            "Correct. CI gains value by automatic verification as each change approaches the shared line, not at the end.",
        },
        {
          id: "yes-because-tests",
          label: "It is CI; one full test run before merging is enough",
          correct: false,
          feedback:
            "Whether it runs automatically and continuously around changes determines whether it serves continuous integration.",
        },
        {
          id: "only-deploy",
          label: "It is not CI because passing checks do not automatically deploy to production",
          correct: false,
          feedback: "Automatic release belongs to CD; CI itself focuses on build and verification.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Make every PR automatically run lint, build, and critical tests, with results attached to that PR. Do not allow merge when any check fails; after passing, provide the commit, check names, and results.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How a PR receives automatic pre-merge checks",
        visualKind: "ci",
      },
      {
        type: "plain-explanation",
        title: "What CI does before shared code",
        items: [
          {
            title: "Find combination problems with each change",
            text: "A change that seems fine alone can fail with mainline code, dependencies, or configuration. CI repeats build and tests on a push or PR, keeping failures close to their originating commit.",
          },
          {
            title: "Make results actionable",
            text: "Checks should attach to a commit or PR and clearly show success, failure, and logs. The team can then block an unpassed merge or continue a passing version to testing.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "CI is not one particular GitHub Actions file and not automatic production release. Its core is continuously integrating and automatically verifying changes; CD then handles how passing versions remain releasable or reach production.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["lint", "cd"],
      },
    ],
    distinctions: [
      {
        targetId: "cd",
        label: "CD",
        text: "{c:ci} automatically builds and tests changes as they enter a shared mainline. {c:cd} continues moving validated versions toward a releasable or released state.",
      },
    ],
  },
  aliases: ["CI", "Continuous Integration", "持续集成"],
  distinctions: [
    {
      targetId: "cd",
      label: "CD",
      text: "{c:ci} 在变更合入共享主线时自动构建和测试；{c:cd} 把已经通过验证的版本继续推进到可发布或已发布状态。",
    },
  ],
  prerequisites: ["git", "build", "unit-test"],
});
