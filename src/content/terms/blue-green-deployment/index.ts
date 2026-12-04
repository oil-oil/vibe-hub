import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "blue-green-deployment",
  name: "Blue-Green Deployment",
  cn: "蓝绿部署",
  cat: "上线与排错",
  quote: "先让蓝色环境继续服务，在绿色环境部署并验收新版本，通过后再切生产流量。",
  tagline: "蓝绿部署是用两套都能承载生产的环境运行新旧版本，验证候选环境后再切换流量的部署策略。",
  desc: "例如蓝色环境运行旅游站 v1，绿色环境独立部署 v2；登录和预订检查通过后，生产入口才从蓝切到绿，并暂留蓝色环境用于回退。两套应用环境不代表数据库也自动隔离或兼容。",
  references: [
    {
      title: "蓝绿部署方法",
      title_en: "Blue/Green deployment methodology",
      source: "AWS",
      url: "https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/introduction.html",
    },
    {
      title: "Azure Container Apps 中的蓝绿部署",
      title_en: "Blue-green deployment in Azure Container Apps",
      source: "Microsoft",
      url: "https://learn.microsoft.com/en-us/azure/container-apps/blue-green-deployment",
    },
  ],
  learning: {
    assumes: "知道部署会把一个版本放进环境，并通过入口把用户请求送过去。",
    outcome: "能指出蓝绿部署的两套环境、切流条件、切换证据和能否安全切回的数据边界。",
  },
  lessonPractice: {
    title: "绿色环境 v2 已通过页面检查，但它执行了旧版 v1 无法读取的数据库变更。现在应该怎样做？",
    options: [
      {
        id: "resolve-compatibility",
        label: "先解决数据向前向后兼容和回退方案，再决定是否切生产流量",
        correct: true,
        feedback: "对。应用流量能切回蓝色环境，不代表旧版还能读取已经变化的数据。",
      },
      {
        id: "switch-because-green",
        label: "直接切到绿色环境，因为蓝绿部署本身保证随时可以回退",
        correct: false,
        feedback: "蓝绿部署只提供环境和流量切换能力，不能自动保证数据结构兼容。",
      },
      {
        id: "delete-blue",
        label: "切流前先删除蓝色环境，避免两套环境占用资源",
        correct: false,
        feedback: "过早删除蓝色环境会失去快速切回路径，也违背本次蓝绿部署的止损目标。",
      },
    ],
    en: {
      title:
        "Green v2 passes page checks, but it applies a database change that old blue v1 cannot read. What should happen now?",
      options: [
        {
          id: "resolve-compatibility",
          label:
            "Resolve forward and backward data compatibility and the recovery plan before switching production traffic",
          correct: true,
          feedback:
            "Correct. Traffic can return to blue, but the old application may not understand data already changed by v2.",
        },
        {
          id: "switch-because-green",
          label: "Switch immediately because blue-green guarantees rollback",
          correct: false,
          feedback:
            "Blue-green provides environments and traffic switching; it does not make schema changes automatically compatible.",
        },
        {
          id: "delete-blue",
          label: "Delete blue before switching to avoid running two environments",
          correct: false,
          feedback:
            "Deleting blue too early removes the quick return path and defeats the mitigation goal.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请为旅游站 v2 做蓝绿部署：蓝色 v1 保持生产服务，在绿色环境部署并验证登录和预订。检查数据兼容后再切生产流量；切换后确认实际版本、错误率和预订成功率，并暂时保留蓝色环境用于回退。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Blue-green deploy travel site v2: keep blue v1 serving production while deploying and verifying login and booking on green. Check data compatibility before switching traffic; afterward confirm the live version, error rate, and booking success, and temporarily retain blue for return.",
    },
  },
  detailKind: "testing-delivery-concept",
  demo: '<div class="testing-delivery-preview tdv-blue-green"><div class="tdv-environment-switch"><header><span>生产入口</span><b>100% → GREEN</b></header><section><p><small>BLUE</small><strong>v1.8.4</strong><em>暂时保留</em></p><i>→</i><p class="is-live"><small>GREEN</small><strong>v2.0.0</strong><em>正在服务</em></p></section><footer>登录 ✓　预订 ✓　错误率 0.2%</footer></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "生产流量怎样从蓝色环境切到绿色环境",
      visualKind: "blue-green-deployment",
    },
    {
      type: "plain-explanation",
      title: "两套环境解决什么问题",
      items: [
        {
          title: "候选版本不会原地覆盖正在服务的版本",
          text: "蓝色环境继续运行 v1 时，团队在独立的绿色环境部署并检查 v2。绿色环境失败不会直接覆盖蓝色应用；只有登录、预订和健康检查通过后，生产入口才改变指向。",
        },
        {
          title: "切流以后仍要验证并保留退路",
          text: "入口切到绿色环境后，要确认实际运行版本和关键指标；蓝色环境暂时保留，异常时才能快速切回。何时删除旧环境取决于观察期、资源成本和数据是否仍允许旧版运行。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "蓝绿部署的核心是两套完整环境和一次生产流量切换；金丝雀发布则先把少量真实流量分给新版，再逐步扩大。蓝绿部署也不自动复制或回滚数据库、会话和外部服务，破坏性数据变更会让“切回蓝色”失效。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["rollback", "monitoring", "canary-release"],
    },
  ],
  en: {
    quote:
      "Keep blue serving while deploying and accepting the new release on green; switch production traffic only after it passes.",
    tagline:
      "Blue-green deployment runs old and new releases in two production-capable environments, then switches traffic after the candidate environment is verified.",
    desc: "Blue can keep travel site v1 live while green independently runs v2; after login and booking checks pass, the production entry switches to green and blue remains temporarily available for return. Two application environments do not automatically isolate or make the database compatible.",
    demo: '<div class="testing-delivery-preview tdv-blue-green"><div class="tdv-environment-switch"><header><span>Production entry</span><b>100% → GREEN</b></header><section><p><small>BLUE</small><strong>v1.8.4</strong><em>Retained</em></p><i>→</i><p class="is-live"><small>GREEN</small><strong>v2.0.0</strong><em>Serving</em></p></section><footer>Login ✓　Booking ✓　Errors 0.2%</footer></div></div>',
    learning: {
      assumes:
        "You know deployment places a version in an environment and an entry routes requests to it.",
      outcome:
        "You can identify both environments, the switch gate, post-switch evidence, and the data boundary for a safe return.",
    },
    lessonPractice: {
      title:
        "Green v2 passes page checks, but it applies a database change that old blue v1 cannot read. What should happen now?",
      options: [
        {
          id: "resolve-compatibility",
          label:
            "Resolve forward and backward data compatibility and the recovery plan before switching production traffic",
          correct: true,
          feedback:
            "Correct. Traffic can return to blue, but the old application may not understand data already changed by v2.",
        },
        {
          id: "switch-because-green",
          label: "Switch immediately because blue-green guarantees rollback",
          correct: false,
          feedback:
            "Blue-green provides environments and traffic switching; it does not make schema changes automatically compatible.",
        },
        {
          id: "delete-blue",
          label: "Delete blue before switching to avoid running two environments",
          correct: false,
          feedback:
            "Deleting blue too early removes the quick return path and defeats the mitigation goal.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Blue-green deploy travel site v2: keep blue v1 serving production while deploying and verifying login and booking on green. Check data compatibility before switching traffic; afterward confirm the live version, error rate, and booking success, and temporarily retain blue for return.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How production traffic switches from blue to green",
        visualKind: "blue-green-deployment",
      },
      {
        type: "plain-explanation",
        title: "What two environments solve",
        items: [
          {
            title: "The candidate does not overwrite the serving release in place",
            text: "While blue keeps v1 live, the team deploys and checks v2 in an independent green environment. A failed green does not overwrite blue; the production entry changes only after login, booking, and health checks pass.",
          },
          {
            title: "Verify after switching and keep a return path",
            text: "After routing to green, confirm the live version and key signals. Retain blue temporarily so traffic can return on anomaly. The observation period, resource cost, and data compatibility determine when the old environment can be removed.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "Blue-green centers on two full environments and a production traffic switch; a canary sends only a small amount of real traffic to the new release before expansion. Blue-green also does not automatically copy or restore databases, sessions, or external services. A destructive data change can make switching back to blue unsafe.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["rollback", "monitoring", "canary-release"],
      },
    ],
    distinctions: [
      {
        targetId: "canary-release",
        label: "Canary release",
        text: "{c:blue-green-deployment} validates a second production-capable environment before switching the entry. A {c:canary-release} first sends a small share of real production traffic to the new release.",
      },
    ],
  },
  aliases: ["Blue-Green Deployment", "Blue/Green Deployment", "蓝绿发布", "红黑部署"],
  distinctions: [
    {
      targetId: "canary-release",
      label: "金丝雀发布",
      text: "{c:blue-green-deployment} 先验证第二套可承载生产的环境，再切换入口；{c:canary-release} 先把少量真实生产流量交给新版本。",
    },
  ],
  prerequisites: ["deployment", "staging"],
});
