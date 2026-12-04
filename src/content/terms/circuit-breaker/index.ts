import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "circuit-breaker",
  name: "Circuit Breaker",
  cn: "熔断器",
  cat: "上线与排错",
  detailKind: "foundation-concept",
  tagline:
    "当外部依赖连续失败时主动切断调用并快速返回降级结果，避免自身被拖垮，并在稍后自动探测恢复的保护机制。",
  desc: "例如结算页面调用第三方支付连续超时，继续盲目等待会耗尽自己的线程与连接。熔断器借用了电路断路器的物理机制：正常时保持通路（Closed/闭合）；连续失败达到阈值后切断通路（Open/断开开路）并快速返回降级结果；等待一段时间后进入半开路（Half-Open）放少量请求探测，成功则重新闭合通路，失败则再次断开。它不同于单次超时或重试，也不能修好依赖本身。",
  quote: "支付依赖连续超时后别让所有请求继续等，先快速失败或降级，过一会儿再探测它是否恢复。",
  aliases: ["断路器", "熔断机制", "服务熔断"],
  references: [
    {
      title: "熔断器模式",
      title_en: "Circuit Breaker Pattern",
      source: "Microsoft Azure Architecture Center",
      url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker",
    },
  ],
  learning: {
    assumes: "见过依赖超时、请求失败或服务降级的现象。",
    outcome: "能按 Closed、Open、Half-Open 判断熔断器当前动作，并把它和超时、重试区分开。",
  },
  lessonPractice: {
    title: "支付依赖已经连续失败，新的结算请求还在不断等待。熔断器下一步应该怎样做？",
    options: [
      {
        id: "open-fast-fail",
        label: "进入 Open，快速失败或返回降级结果，稍后再以 Half-Open 探测",
        correct: true,
        feedback: "对。打开状态先隔离故障，半开状态用有限探测判断依赖是否恢复。",
      },
      {
        id: "retry-forever",
        label: "继续增加重试次数，让每个请求都等到支付成功",
        correct: false,
        feedback: "无限重试会继续占用自己的资源；熔断器的作用正是停止把故障扩散到调用方。",
      },
      {
        id: "close-immediately",
        label: "立即回到 Closed，并把所有新请求照常发送给失败依赖",
        correct: false,
        feedback: "连续失败时立即关闭会重新放大故障，应该先打开并经过探测。",
      },
    ],
    en: {
      title:
        "The payment dependency keeps failing while new checkout requests wait. What should the circuit breaker do next?",
      options: [
        {
          id: "open-fast-fail",
          label: "Enter Open, fail fast or degrade, then probe later in Half-Open",
          correct: true,
          feedback:
            "Correct. Open isolates the failure; Half-Open uses limited probes to learn whether the dependency recovered.",
        },
        {
          id: "retry-forever",
          label: "Keep increasing retries so every request waits for payment success",
          correct: false,
          feedback:
            "Unlimited retries consume caller resources; the breaker exists to stop the failure spreading.",
        },
        {
          id: "close-immediately",
          label:
            "Return to Closed immediately and send every new request to the failing dependency",
          correct: false,
          feedback:
            "Closing immediately would amplify the failure again; probe recovery before returning to normal calls.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "给支付依赖加熔断：正常时 Closed，连续失败后进入 Open，快速失败或返回明确的降级结果；等待后进入 Half-Open，只放少量探测请求，成功才恢复 Closed。模拟超时和恢复，验收状态变化、用户反馈和探测请求都可观察。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add a circuit breaker around the payment dependency: stay Closed normally, enter Open after repeated failures with fast failure or a clear fallback, then move to Half-Open for a small recovery probe. Return to Closed only after success. Simulate timeouts and recovery, and verify the state, user feedback, and probe are observable.",
    },
  },
  demo: '<div style="display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap;font-size:12px"><span style="padding:8px 9px;border:1px solid var(--border);border-radius:8px;background:var(--bg)">Closed<br><small>正常调用</small></span><b style="color:var(--text-3)">→ 失败过多</b><span style="padding:8px 9px;border-radius:8px;background:color-mix(in srgb, var(--red) 10%, var(--bg));color:var(--red);font-weight:700">Open<br><small>快速失败</small></span><b style="color:var(--text-3)">→ 探测</b><span style="padding:8px 9px;border:1px solid var(--border);border-radius:8px;background:var(--bg)">Half-Open<br><small>少量请求</small></span></div>',
  modules: [
    {
      type: "concept-visual",
      title: "依赖失败时，熔断器怎样阻止故障继续扩散",
      visualKind: "circuit-breaker",
    },
    {
      type: "plain-explanation",
      title: "三种状态决定请求是否继续发送",
      items: [
        {
          title: "问题与关键机制",
          text: "依赖连续超时或失败会让调用方的等待和资源占用累积；达到条件后从 Closed 进入 Open，快速失败或降级，等待后只在 Half-Open 放少量请求探测。",
        },
        {
          title: "反馈决定恢复还是继续隔离",
          text: "探测成功才回到 Closed，探测失败则重新 Open。这样可观察的改善是调用方不再被拖满，但熔断器不会修复或保证依赖本身可用。",
        },
        {
          title: "第二个场景：天气查询",
          text: "行程页面依赖外部天气接口；连续失败时可暂时返回带更新时间的缓存预报并停止调用，稍后用少量请求探测，成功后再恢复正常查询。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "超时规定一次调用最多等多久，重试规定失败后再试几次；熔断器控制一段连续失败后是否暂时停止调用。它通常要和超时、有限重试及明确降级一起设计。",
    },
  ],
  en: {
    quote:
      "The payment dependency keeps timing out. Stop making every request wait, fail fast or degrade, and probe it again after a pause.",
    tagline:
      "A circuit breaker cuts off a repeatedly failing dependency, fails fast or degrades, and probes recovery later",
    desc: "When a checkout page calls a payment dependency that keeps timing out, continuing to wait and retry can exhaust the caller's threads and request queue. A breaker moves through Closed, Open, and Half-Open: normal calls pass while Closed; repeated failures open it for fast failure or fallback; a later limited probe tests recovery, returning to Closed on success or Open on failure. It is different from one timeout or retry and cannot repair the dependency.",
    demo: '<div style="display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap;font-size:12px"><span style="padding:8px 9px;border:1px solid var(--border);border-radius:8px;background:var(--bg)">Closed<br><small>normal calls</small></span><b style="color:var(--text-3)">→ too many failures</b><span style="padding:8px 9px;border-radius:8px;background:color-mix(in srgb, var(--red) 10%, var(--bg));color:var(--red);font-weight:700">Open<br><small>fail fast</small></span><b style="color:var(--text-3)">→ probe</b><span style="padding:8px 9px;border:1px solid var(--border);border-radius:8px;background:var(--bg)">Half-Open<br><small>limited calls</small></span></div>',
    learning: {
      assumes: "You have seen dependency timeouts, failed requests, or degraded service.",
      outcome:
        "You can use Closed, Open, and Half-Open to explain breaker behavior and distinguish it from timeout and retry.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How a breaker stops a dependency failure from spreading",
        visualKind: "circuit-breaker",
      },
      {
        type: "plain-explanation",
        title: "Three states decide whether calls continue",
        items: [
          {
            title: "Problem and key mechanism",
            text: "Repeated dependency timeouts or failures accumulate waiting and resource use at the caller; after crossing the threshold, the circuit breaker moves from Closed to Open for fast failure or fallback, then allows only a small probe in Half-Open after a pause.",
          },
          {
            title: "Feedback decides recovery",
            text: "A successful probe returns to Closed; a failed probe opens the circuit again. The caller is protected, but the breaker does not repair or guarantee the dependency.",
          },
          {
            title: "A second scenario: weather lookup",
            text: "A trip page depends on an external weather API. After repeated failures, it can temporarily return a cached forecast with its update time and stop calling the dependency, then use a few probes before restoring normal lookup.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "A timeout sets how long one call waits, and a retry sets how many more attempts happen. A breaker decides whether repeated failure should temporarily stop calls. It usually works with bounded retries and an explicit fallback.",
      },
    ],
  },
});
