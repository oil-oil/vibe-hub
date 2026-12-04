import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "rate-limit",
  name: "Rate Limit",
  cn: "速率限制",
  cat: "性能与成本",
  detailKind: "ai-concept",
  tagline: "速率限制是服务规定一段时间内最多能发多少次请求、处理多少内容或同时运行多少任务的上限。",
  desc: "达到限制后，请求可能排队、延迟或收到 429。具体上限会随服务、模型和账号而变化，处理时要分别看请求数、Token 数与并发任务数。",
  quote: "调用太频繁就报错，说什么超过限制，是怎么回事？",
  aliases: ["限流", "请求频率限制"],
  references: [
    {
      title: "速率限制指南",
      title_en: "Rate limits",
      source: "OpenAI",
      url: "https://developers.openai.com/api/docs/guides/rate-limits",
    },
    {
      title: "HTTP 429 与 Retry-After",
      title_en: "HTTP 429 and Retry-After",
      source: "RFC 9110",
      url: "https://www.rfc-editor.org/rfc/rfc9110.html#name-429-too-many-requests",
    },
  ],
  learning: {
    assumes: "见过加载排队、稍后重试或请求失败的提示。",
    outcome: "能判断遇到 429 时应排队、降低同时任务数并按提示等待。",
  },
  lessonPractice: {
    title: "短时间内连续点击“重新生成”触发了限流。界面下一步该怎么做？",
    options: [
      {
        id: "wait-guidance",
        label: "停止立即重试，说明等待时间或可重试时机，并防止重复提交",
        correct: true,
        feedback: "对。限流是暂时拒绝；明确等待和禁用重复动作能避免继续加重请求。",
      },
      {
        id: "retry-loop",
        label: "在后台每 100 毫秒自动重试，直到成功",
        correct: false,
        feedback: "高频重试会继续触发限制，也可能影响其他请求。",
      },
      {
        id: "hide-error",
        label: "不显示错误提示，让用户多点几次试试",
        correct: false,
        feedback: "用户需要知道当前动作没有完成以及何时可以重试。",
      },
    ],
    en: {
      title: "Rapid clicks on Regenerate hit a rate limit. What should the UI do next?",
      options: [
        {
          id: "wait-guidance",
          label: "Stop immediate retries, explain when to retry, and prevent duplicate submission",
          correct: true,
          feedback:
            "Correct. A limit is temporary refusal; clear waiting guidance and duplicate prevention avoid making it worse.",
        },
        {
          id: "retry-loop",
          label: "Retry automatically every 100ms until it succeeds",
          correct: false,
          feedback: "Fast retries keep triggering the limit and can affect other requests.",
        },
        {
          id: "hide-error",
          label: "Hide the error and let people click more",
          correct: false,
          feedback: "People need to know the action did not complete and when it can be retried.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "重新生成功能遇到限流时，请读取可用的等待信息，禁用重复点击并显示下一次可尝试的时间；到时间后恢复操作。模拟一次 429，确认只发出一次请求、用户看到等待说明，并能在等待结束后重试。",
    en: {
      title: "You can say this to an AI Agent",
      text: "When Regenerate is rate-limited, read any available wait information, disable duplicate clicks, and show when the next attempt is allowed; re-enable it then. Simulate one 429 and confirm only one request is sent, the wait is visible, and retry works after it ends.",
    },
  },
  demo: '\n  <div class="ai-card-visual ai-card-rate">\n    <div class="aic-rate-main"><div class="aic-rate-queue"><small>请求队列</small><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span></div><i>→</i><div class="aic-rate-gate"><small>并发上限</small><b>2</b></div></div>\n    <div class="aic-rate-branches"><span class="ok">✓ 2 个执行中</span><span class="fail">429 · Retry-After: 3s</span></div>\n    <div class="aic-foot">排队并等待 · 不立即无限重试</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "一批任务怎样经过队列、并发上限和 429 重试",
      visualKind: "rate-limit",
    },
    {
      type: "plain-explanation",
      title: "请求怎样排队并按限制重试",
      items: [
        {
          title: "先进入队列",
          text: "产品把很多任务排队，只放一部分同时执行；这叫控制并发数。",
        },
        {
          title: "达到限制会 429",
          text: "429 是服务常用的“请求太多”状态，表示现在不应继续立即重试。",
        },
        {
          title: "按服务提示等待",
          text: "响应有 Retry-After 时按提示延后；没有时按服务文档逐步增加等待时间，并继续控制队列。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "收到 429 后立刻无限重试只会持续撞上限制，还可能让队列和故障更严重。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["token-cost", "agent-loop", "context-window"],
    },
  ],
  en: {
    quote: "I'm getting an error because I called the API too often. What does that limit mean?",
    tagline: "A service limit on requests, tokens, or concurrent tasks within a period of time",
    desc: "After a limit is reached, a request may wait, slow down, or return 429. The exact limits vary by service, model, and account, so distinguish request, token, and concurrency limits.",
    demo: '\n  <div class="ai-card-visual ai-card-rate">\n    <div class="aic-rate-main"><div class="aic-rate-queue"><small>Request queue</small><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span></div><i>→</i><div class="aic-rate-gate"><small>Concurrency</small><b>2</b></div></div>\n    <div class="aic-rate-branches"><span class="ok">✓ 2 running</span><span class="fail">429 · Retry-After: 3s</span></div>\n    <div class="aic-foot">Queue and wait · do not retry without limit</div>\n  </div>',
    learning: {
      assumes: "You have seen a queue, a retry-later message, or a request failure.",
      outcome:
        "You can respond to a 429 by queuing work, lowering concurrency, and waiting as instructed.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How work reaches a queue, a concurrency limit, and a 429",
        visualKind: "rate-limit",
      },
      {
        type: "plain-explanation",
        title: "How requests wait and retry within limits",
        items: [
          {
            title: "Enter a queue",
            text: "The product queues work and runs only some tasks at once; that controls concurrency.",
          },
          {
            title: "A limit returns 429",
            text: "429 commonly means there are too many requests and an immediate retry is not appropriate.",
          },
          {
            title: "Wait as instructed",
            text: "Follow `Retry-After` when supplied, or use documented backoff while keeping the queue controlled.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Unlimited immediate retries after 429 keep hitting the limit and can make queues and failures worse.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["token-cost", "agent-loop", "context-window"],
      },
    ],
  },
  prerequisites: ["api"],
});
