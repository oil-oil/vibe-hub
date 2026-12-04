import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "cd",
  name: "CD",
  cn: "持续交付 / 持续部署",
  cat: "上线与排错",
  quote: "检查通过的版本先送到测试地址；正式发布前保留人工确认，除非团队明确要自动发布。",
  tagline: "持续交付和持续部署，是把检查通过的版本继续送往可访问地址的两种做法。",
  desc: "持续交付会把版本准备好，仍由人决定何时正式发布；持续部署会在检查通过后自动正式发布。两者的差别是，正式发布前是否保留人工确认。",
  references: [
    {
      title: "持续部署",
      title_en: "Continuous deployment",
      source: "GitHub Actions",
      url: "https://docs.github.com/en/actions/get-started/continuous-deployment",
    },
  ],
  learning: {
    assumes: "知道 CI 能为一次提交提供构建和测试结果。",
    outcome: "能从流水线看出版本去往哪个环境，并判断生产前是人工批准还是自动发布。",
  },
  lessonPractice: {
    title:
      "流水线在 CI 通过后自动部署测试环境，产品负责人确认页面和数据后才点击“发布生产”。这属于哪种 CD？",
    options: [
      {
        id: "continuous-delivery",
        label: "持续交付，因为生产发布前仍有明确的人工批准",
        correct: true,
        feedback: "对。版本已经持续保持可发布，但“发到生产”的决定仍由人作出。",
      },
      {
        id: "continuous-deployment",
        label: "持续部署，因为测试环境部署是自动的",
        correct: false,
        feedback: "测试环境自动部署不决定名称；关键是生产是否在门禁通过后自动发布。",
      },
      {
        id: "ci-only",
        label: "只有 CI，因为流水线跑了测试",
        correct: false,
        feedback: "这里已把通过版本送到可发布状态并安排生产发布，范围超过 CI。",
      },
    ],
    en: {
      title:
        "After CI passes, a pipeline automatically deploys testing; a product owner checks the page and data, then clicks “release production.” Which kind of CD is this?",
      options: [
        {
          id: "continuous-delivery",
          label: "Continuous delivery, because production still has an explicit human approval",
          correct: true,
          feedback:
            "Correct. The version stays continuously releasable, but a person still decides to release it to production.",
        },
        {
          id: "continuous-deployment",
          label: "Continuous deployment, because testing deployment is automatic",
          correct: false,
          feedback:
            "Automatic testing deployment does not decide the name; the key is whether production releases automatically after gates pass.",
        },
        {
          id: "ci-only",
          label: "Only CI, because the pipeline ran tests",
          correct: false,
          feedback:
            "A passing version is being made releasable and released, which goes beyond CI.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把 CI 通过的版本自动部署到测试环境。生产环境保持持续交付：只有测试地址和关键检查确认后，才显示一个明确的人工批准步骤；不要默认自动发布生产。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Automatically deploy CI-passing versions to the test environment. Keep production as continuous delivery: show an explicit human approval step only after the test URL and key checks are confirmed; do not default to automatic production release.",
    },
  },
  detailKind: "testing-delivery-concept",
  demo: '<div class="testing-delivery-preview tdv-cd"><div class="tdv-jobs"><p><i>✓</i> Build & test</p><p><i>✓</i> Deploy staging</p><p><i>3</i> Deploy production <em>等待批准</em></p></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "同一通过版本怎样分成持续交付与持续部署",
      visualKind: "cd",
    },
    {
      type: "plain-explanation",
      title: "CD 的人工批准边界",
      items: [
        {
          title: "持续交付保留“现在发不发”的决定",
          text: "版本自动构建、测试并进入可发布状态，团队仍可在生产前查看测试环境、业务时机和风险，再点批准。人工批准不表示流程手工化，前面的验证仍可自动完成。",
        },
        {
          title: "持续部署让通过门禁的版本自动到生产",
          text: "当团队明确采用持续部署，版本满足预设检查后会自动发布。它需要可靠的测试、监控和止损手段；没有这些证据时，不能因为叫 CD 就默认自动上线。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "CD 不是只有一种含义：它可能指 Continuous Delivery，也可能指 Continuous Deployment。两者都接在 CI 之后，但生产前是否需要人工批准不同；只自动测试、没有可发布或发布步骤，不构成 CD。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["staging", "monitoring"],
    },
  ],
  en: {
    quote:
      "Send this CI-passing version to testing first; production needs human approval unless we explicitly choose continuous deployment.",
    tagline:
      "CD keeps verified versions continuously releasable, or releases them to production automatically under defined rules.",
    desc: "Continuous delivery keeps a version through the pipeline and ready to release, with a possible human approval before production. Continuous deployment automatically releases to production after gates pass. Both are more than “tests run automatically”; the key difference is whether production keeps a human approval.",
    demo: '<div class="testing-delivery-preview tdv-cd"><div class="tdv-jobs"><p><i>✓</i> Build & test</p><p><i>✓</i> Deploy staging</p><p><i>3</i> Deploy production <em>Awaiting approval</em></p></div></div>',
    learning: {
      assumes: "You know CI can provide build and test results for a commit.",
      outcome:
        "You can see which environment a version reaches and tell whether production is human-approved or automatically released.",
    },
    lessonPractice: {
      title:
        "After CI passes, a pipeline automatically deploys testing; a product owner checks the page and data, then clicks “release production.” Which kind of CD is this?",
      options: [
        {
          id: "continuous-delivery",
          label: "Continuous delivery, because production still has an explicit human approval",
          correct: true,
          feedback:
            "Correct. The version stays continuously releasable, but a person still decides to release it to production.",
        },
        {
          id: "continuous-deployment",
          label: "Continuous deployment, because testing deployment is automatic",
          correct: false,
          feedback:
            "Automatic testing deployment does not decide the name; the key is whether production releases automatically after gates pass.",
        },
        {
          id: "ci-only",
          label: "Only CI, because the pipeline ran tests",
          correct: false,
          feedback:
            "A passing version is being made releasable and released, which goes beyond CI.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Automatically deploy CI-passing versions to the test environment. Keep production as continuous delivery: show an explicit human approval step only after the test URL and key checks are confirmed; do not default to automatic production release.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How one passing version branches into delivery and deployment",
        visualKind: "cd",
      },
      {
        type: "plain-explanation",
        title: "The human-approval boundary in CD",
        items: [
          {
            title: "Continuous delivery retains the release decision",
            text: "Versions build, test, and become releasable automatically; the team can still review testing, timing, and risk before approving production. Human approval does not make earlier verification manual.",
          },
          {
            title: "Continuous deployment releases passing gates automatically",
            text: "When a team explicitly uses continuous deployment, a version reaches production automatically after predefined checks. It needs reliable testing, monitoring, and stopping mechanisms; the label CD alone never proves automatic release is safe.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "CD has two meanings: Continuous Delivery or Continuous Deployment. Both follow CI, but differ on whether production requires human approval. Automatically testing with no releasable or release step is not CD.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["staging", "monitoring"],
      },
    ],
    distinctions: [
      {
        targetId: "ci",
        label: "CI",
        text: "{c:cd} concerns how versions continuously reach target environments. {c:ci} concerns how changes integrate frequently and receive automated build and test feedback.",
      },
    ],
  },
  aliases: ["CD", "Continuous Delivery", "Continuous Deployment", "持续交付", "持续部署", "CI/CD"],
  distinctions: [
    {
      targetId: "ci",
      label: "CI",
      text: "{c:cd} 处理版本怎样持续到达目标环境；{c:ci} 处理变更怎样频繁合入并自动得到构建和测试反馈。",
    },
  ],
  prerequisites: ["ci", "deployment"],
});
