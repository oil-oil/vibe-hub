import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "staging",
  name: "Staging",
  cn: "预发布环境",
  cat: "上线与排错",
  quote: "先把候选版本部署到和生产配置接近的预发布环境，用脱敏数据走完流程，别直接碰生产。",
  tagline: "预发布环境是在生产发布前，用接近生产的配置验证候选版本的独立环境。",
  desc: "例如同一版改动可先放到预发布地址，连接独立服务、使用不含真人信息的订单完成测试，再从这里验收。它是测试环境的一种，但不是每个本机环境或测试网址都算预发布环境。",
  references: [
    {
      title: "使用部署环境",
      title_en: "Using deployment environments",
      source: "GitHub Actions",
      url: "https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/control-deployments",
    },
  ],
  learning: {
    assumes: "知道同一项目可以在本机、测试地址和线上地址运行。",
    outcome: "能判断一个环境是否真正位于生产前，并说清它与本地和生产在配置、数据及访问上的区别。",
  },
  lessonPractice: {
    title: "团队准备测试“删除订单”功能。下面哪个环境安排更安全且更能提供有效证据？",
    options: [
      {
        id: "isolated-staging",
        label: "在独立预发布环境用测试或脱敏订单执行，确认候选版本、近生产配置和删除结果",
        correct: true,
        feedback: "对。它能验证接近生产的完整流程，又不会删除真实用户订单。",
      },
      {
        id: "production-data",
        label: "在生产找一条真实订单删除，确认功能确实能用",
        correct: false,
        feedback: "破坏性操作会影响真实用户和数据，不能用它作为普通验收手段。",
      },
      {
        id: "local-only",
        label: "只在开发者本机看一眼按钮，不需要任何数据或配置验证",
        correct: false,
        feedback: "本地外观不能证明部署后的配置和服务连接正确。",
      },
    ],
    en: {
      title:
        "The team plans to test “delete order.” Which environment arrangement is safer and gives useful evidence?",
      options: [
        {
          id: "isolated-staging",
          label:
            "Use test or de-identified orders in isolated staging, confirming the candidate version, production-like configuration, and deletion result",
          correct: true,
          feedback:
            "Correct. It tests a production-like full flow without deleting a real customer order.",
        },
        {
          id: "production-data",
          label: "Delete one real production order to prove the feature works",
          correct: false,
          feedback:
            "A destructive action can affect real users and data and is not ordinary acceptance evidence.",
        },
        {
          id: "local-only",
          label:
            "Only inspect the button on a developer machine, with no data or configuration check",
          correct: false,
          feedback:
            "Local appearance does not prove deployed configuration and service connections are right.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把候选版本部署到独立预发布环境，用测试或脱敏数据验证删除订单。告诉我 Staging 地址、运行版本、与生产接近的配置、数据类型和删除后的可观察结果；不要在生产执行破坏性测试。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Deploy the candidate version to isolated staging and verify order deletion with test or de-identified data. Report the staging URL, running version, production-like configuration, data type, and observable deletion result; do not run destructive testing in production.",
    },
  },
  detailKind: "testing-delivery-concept",
  demo: '<div class="testing-delivery-preview tdv-staging"><div class="tdv-stage-site"><header>staging.trip.local <b>STAGING</b></header><em>禁止真实用户数据</em><h4>杭州周末</h4><p>qa-member-04 · v2.14.0</p></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "同一候选版本怎样经过本地、预发布再到生产",
      visualKind: "staging",
    },
    {
      type: "plain-explanation",
      title: "预发布环境为什么单独存在",
      items: [
        {
          title: "在生产前复现关键部署条件",
          text: "预发布环境尽量使用接近生产的构建、配置和依赖，方便发现只在真实部署后出现的问题；同时用独立地址、测试账号和脱敏或专用数据，避免影响真实订单。",
        },
        {
          title: "叫 Staging 不等于已经足够安全",
          text: "上线前仍要核对实际版本、数据连接、密钥、外部服务和访问范围。一个环境只有名字像预发布，却仍连着生产数据，不能作为安全验证场所。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "Staging 是测试环境的一类，不是“测试环境”的同义词。本地环境和 CI 临时环境也能用于测试，但通常不承担生产前的近生产验证；Staging 也不是生产副本，必须隔离真实用户和敏感数据。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["smoke-test", "cd"],
    },
  ],
  en: {
    quote:
      "Deploy the candidate to staging with production-like configuration and de-identified order data; do not run destructive verification in production.",
    tagline:
      "Staging is an isolated pre-production environment used to validate a candidate release under production-like conditions.",
    desc: "A candidate version can run in staging with separate services, test payment, and de-identified orders so the team can check a full deployed flow. Staging is one kind of test environment, not a name for every local, CI-ephemeral, or test URL; its defining role is production-like validation before production.",
    demo: '<div class="testing-delivery-preview tdv-staging"><div class="tdv-stage-site"><header>staging.trip.local <b>STAGING</b></header><em>No real customer data</em><h4>Hangzhou weekend</h4><p>qa-member-04 · v2.14.0</p></div></div>',
    learning: {
      assumes: "You know one project can run locally, at a test URL, and at a live URL.",
      outcome:
        "You can tell whether an environment truly sits before production and name its configuration, data, and access differences from local work and production.",
    },
    lessonPractice: {
      title:
        "The team plans to test “delete order.” Which environment arrangement is safer and gives useful evidence?",
      options: [
        {
          id: "isolated-staging",
          label:
            "Use test or de-identified orders in isolated staging, confirming the candidate version, production-like configuration, and deletion result",
          correct: true,
          feedback:
            "Correct. It tests a production-like full flow without deleting a real customer order.",
        },
        {
          id: "production-data",
          label: "Delete one real production order to prove the feature works",
          correct: false,
          feedback:
            "A destructive action can affect real users and data and is not ordinary acceptance evidence.",
        },
        {
          id: "local-only",
          label:
            "Only inspect the button on a developer machine, with no data or configuration check",
          correct: false,
          feedback:
            "Local appearance does not prove deployed configuration and service connections are right.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Deploy the candidate version to isolated staging and verify order deletion with test or de-identified data. Report the staging URL, running version, production-like configuration, data type, and observable deletion result; do not run destructive testing in production.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How one candidate moves from local work through staging to production",
        visualKind: "staging",
      },
      {
        type: "plain-explanation",
        title: "Why staging exists separately",
        items: [
          {
            title: "Reproduce key deployment conditions before production",
            text: "Staging uses a production-like build, configuration, and dependencies to reveal deployed-flow problems, while separate URLs, accounts, and de-identified data protect real users.",
          },
          {
            title: "The label Staging is not safety proof",
            text: "Verify the actual version, data connection, keys, external services, and access. An environment named staging but connected to production data is not a safe verification boundary.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "Staging is one kind of test environment, not a synonym for every test environment. Local and CI-ephemeral environments can run tests but usually do not provide the production-like, pre-release role of staging. Staging also needs isolation from real users and sensitive data.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["smoke-test", "cd"],
      },
    ],
    distinctions: [
      {
        targetId: "deployment",
        label: "Deployment",
        text: "{c:staging} is one kind of target environment used to validate a version. {c:deployment} is the act of placing a version into testing, production, or another environment.",
      },
    ],
  },
  aliases: ["Staging", "Staging Environment", "预发布环境", "预生产环境", "准生产环境"],
  distinctions: [
    {
      targetId: "deployment",
      label: "部署上线",
      text: "{c:staging} 是生产前用于近生产验证的独立环境；{c:deployment} 是把版本放进预发布、生产或其他目标环境的动作。",
    },
  ],
  prerequisites: ["deployment", "env-var"],
});
