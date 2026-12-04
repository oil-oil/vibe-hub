import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "webhook",
  name: "Webhook",
  cn: "Webhook",
  cat: "接口与数据",
  aliases: ["Webhook", "回调通知"],
  tagline: "事情发生时，由支付平台这类服务方主动向你指定的地址发通知",
  desc: "支付成功后，支付平台会向你配置的地址投递一条事件通知。通知可能延迟、失败、重试、重复或乱序，所以接收端要核验来源、去重，再读订单确认最终状态；关键流程还要有对账兜底。",
  quote: "支付成功后自动开通权限，怎么实现？",
  references: [
    {
      title: "GitHub Webhook 使用最佳实践",
      title_en: "Best practices for using webhooks",
      source: "GitHub Docs",
      url: "https://docs.github.com/en/webhooks/using-webhooks/best-practices-for-using-webhooks",
    },
  ],
  learning: {
    assumes: "见过“A 发生后自动做 B”的需求，或定时查询有没有新数据。",
    outcome: "面对“A 发生后要做 B”，能说出该用 webhook 还是定时去查。",
  },
  distinctions: [
    {
      label: "轮询",
      text: "轮询由你定期查询状态；webhook 由对方尝试推送事件。两者都可能有延迟，通知不保证在事件发生时立即到达。",
    },
    {
      label: "普通 API",
      text: "普通 API 由你主动请求对方；webhook 是对方主动找你配置的地址，方向相反。",
    },
  ],
  lessonPractice: {
    title: "支付平台提供了事件通知接口。要让它在付款后主动通知服务端，哪种方式符合？",
    options: [
      {
        id: "webhook",
        label: "注册 webhook 接收地址，等待平台发送事件",
        correct: true,
        feedback:
          "对。平台会尝试投递事件，不用按固定间隔反复查询；到达时间可能变化，不能保证立即送达。要核验来源并防止重复处理。",
      },
      {
        id: "poll-every-minute",
        label: "每分钟查一次支付平台的订单状态",
        correct: false,
        feedback: "这是你的服务定时发起查询，不是支付平台按事件主动通知。",
      },
      {
        id: "manual-check",
        label: "让顾客付款后联系你，再由你手动开通",
        correct: false,
        feedback: "这依赖顾客和人工传递消息，不是平台自动通知你的服务端。",
      },
    ],
    en: {
      title:
        "The payment platform offers event notifications. Which approach lets it notify your server after a payment?",
      options: [
        {
          id: "webhook",
          label: "Register a webhook receiver and wait for the platform to send events",
          correct: true,
          feedback:
            "Correct. The platform attempts event delivery without repeated polling, but arrival time can vary. Verify the source and handle duplicate events safely.",
        },
        {
          id: "poll-every-minute",
          label: "Check the payment platform's order status every minute",
          correct: false,
          feedback:
            "Here your service initiates scheduled queries; the platform is not sending an event notification.",
        },
        {
          id: "manual-check",
          label: "Have users contact us after paying to unlock manually",
          correct: false,
          feedback:
            "This relies on the customer and a person passing on the message, rather than the platform notifying your server automatically.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请为支付成功接入 webhook：配置接收地址，收到通知后核对签名和订单号，再开通会员权限。同一订单的重复通知不能重复开通；按提供方要求确认接收，并读回订单记录验收最终状态。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Integrate a webhook for successful payments: configure the receiving address, verify the signature and order number on notification, then unlock membership. Duplicate notifications for the same order must not unlock twice; acknowledge receipt according to the provider's requirements and verify the final order state.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="ai-card-visual ai-card-webhook">\n    <div class="aic-hook-flow"><span>支付成功</span><i>→</i><span class="aic-hook-notify">平台主动通知你的地址</span><i>→</i><span class="ok">核验后开通会员</span></div>\n    <div class="aic-foot">平台主动通知；失败时仍要重试或对账</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "同一件事，轮询和 webhook 的区别",
      visualKind: "webhook",
      example: {
        label: "支付事件和 webhook 投递记录",
        steps: [
          {
            id: "event",
            label: "支付平台产生事件",
            caption:
              "支付成功会生成一条事件，平台随后尝试向配置地址投递通知；这个时序不保证通知立刻到达。",
            demo: "<div class='record-content'><div class='record-header'><strong>支付平台 · 事件</strong><span>evt_1042</span></div><div class='record-row'><span>事件类型</span><strong>payment.succeeded</strong></div><div class='record-row'><span>订单</span><strong>order_71 · 已支付</strong></div><div class='record-row'><span>接收地址</span><strong>https://shop.example.com/webhooks/payments</strong></div></div>",
          },
          {
            id: "first-delivery",
            label: "服务端核验并更新订单",
            caption:
              "接收端核对签名与订单，再按事件或业务对象做幂等处理。通知到达只说明收到事件，不代表会员界面或订单状态已经正确；还要读回业务记录验收。",
            demo: "<div class='record-content'><div class='record-header'><strong>投递尝试 #1</strong><span class='record-status is-success'>HTTP 200</span></div><div class='record-row'><span>签名 / 事件 ID</span><strong>已核验 · evt_1042</strong></div><div class='record-row'><span>订单记录</span><strong>order_71 · membership = active</strong></div><div class='record-row'><span>已开通次数</span><strong>1</strong></div></div>",
          },
          {
            id: "duplicate-delivery",
            label: "重复投递仍只处理一次",
            caption:
              "平台重试可能再次送达同一事件。服务端按稳定事件 ID 或订单业务状态去重后，再查订单确认只开通一次。失败的投递需要重试或对账补偿。",
            demo: "<div class='record-content'><div class='record-header'><strong>投递尝试 #2 · evt_1042</strong><span class='record-status is-error'>重复事件</span></div><div class='record-row'><span>幂等检查</span><strong>事件 ID 已处理</strong></div><div class='record-row'><span>业务动作</span><strong>跳过再次开通</strong></div><div class='record-row'><span>读回订单</span><strong class='record-status is-success'>membership = active · 开通 1 次</strong></div></div>",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "webhook 工作经过什么",
      items: [
        {
          title: "事发时主动通知",
          text: "事情发生后，对方可以向你配置的地址尝试投递通知；不必由你定时询问，具体到达时间可能变化。",
        },
        {
          title: "你的服务收到后处理",
          text: "收到通知后核验来源和内容，再按业务流程更新订单或权限；按提供方约定确认收到，并读回业务记录验收。",
        },
        {
          title: "防范重复与伪造",
          text: "投递可能重试，接收地址也可能收到伪造请求；核对签名，并按稳定事件 ID 或业务对象安全去重。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "Webhook 投递可能失败、延迟、重试、重复或乱序；提供商的重试规则也不等于保证送达。核验签名并按事件或业务对象去重，关键流程还应能对账补偿。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["api", "idempotency", "message-queue"],
    },
  ],
  en: {
    quote: "How do I unlock membership automatically after a successful payment?",
    tagline:
      "A mechanism where a service such as a payment platform proactively notifies an address you configure",
    desc: "After a successful payment, the payment platform sends an event notification to the endpoint you configured. Delivery may be delayed, fail, be retried, duplicate, or arrive out of order. Verify the source, deduplicate, and read back the order to confirm its final state; keep a reconciliation fallback for critical flows.",
    learning: {
      assumes: "You have seen a when A happens, do B requirement, or polling for new data.",
      outcome:
        "Facing when A happens, do B, you can say whether to use a webhook or poll on a schedule.",
    },
    distinctions: [
      {
        label: "Polling",
        text: "Polling means you ask periodically; a webhook is the other party attempting to push an event. Either may have delay, and a webhook is not guaranteed to arrive at the moment the event occurs.",
      },
      {
        label: "Ordinary API",
        text: "An ordinary API is you actively requesting the other party; a webhook is the other party actively hitting your configured address—the direction is reversed.",
      },
    ],
    lessonPractice: {
      title:
        "The payment platform offers event notifications. Which approach lets it notify your server after a payment?",
      options: [
        {
          id: "webhook",
          label: "Register a webhook receiver and wait for the platform to send events",
          correct: true,
          feedback:
            "Correct. The platform attempts event delivery without repeated polling, but arrival time can vary. Verify the source and handle duplicate events safely.",
        },
        {
          id: "poll-every-minute",
          label: "Check the payment platform's order status every minute",
          correct: false,
          feedback:
            "Here your service initiates scheduled queries; the platform is not sending an event notification.",
        },
        {
          id: "manual-check",
          label: "Have users contact us after paying to unlock manually",
          correct: false,
          feedback:
            "This relies on the customer and a person passing on the message, rather than the platform notifying your server automatically.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Integrate a webhook for successful payments: configure the receiving address, verify the signature and order number on notification, then unlock membership. Duplicate notifications for the same order must not unlock twice; acknowledge receipt according to the provider's requirements and verify the final order state.",
    },
    demo: '\n  <div class="ai-card-visual ai-card-webhook">\n    <div class="aic-hook-flow"><span>Payment succeeded</span><i>→</i><span class="aic-hook-notify">The platform notifies your address</span><i>→</i><span class="ok">Membership unlocked after verification</span></div>\n    <div class="aic-foot">The platform notifies you; retry or reconcile failures</div>\n  </div>',
    modules: [
      {
        type: "concept-visual",
        title: "The same event: polling versus a webhook",
        visualKind: "webhook",
        example: {
          label: "A payment event and its webhook delivery records",
          steps: [
            {
              id: "event",
              label: "The payment platform creates an event",
              caption:
                "A successful payment creates an event. The platform then attempts delivery to the configured endpoint; this timing does not guarantee immediate arrival.",
              demo: "<div class='record-content'><div class='record-header'><strong>Payment platform · event</strong><span>evt_1042</span></div><div class='record-row'><span>Event type</span><strong>payment.succeeded</strong></div><div class='record-row'><span>Order</span><strong>order_71 · paid</strong></div><div class='record-row'><span>Endpoint</span><strong>https://shop.example.com/webhooks/payments</strong></div></div>",
            },
            {
              id: "first-delivery",
              label: "The service verifies and updates the order",
              caption:
                "The receiver verifies the signature and order, then handles the event idempotently. Delivery only shows that an event arrived; read back the business record to verify the membership or order state.",
              demo: "<div class='record-content'><div class='record-header'><strong>Delivery attempt #1</strong><span class='record-status is-success'>HTTP 200</span></div><div class='record-row'><span>Signature / event ID</span><strong>Verified · evt_1042</strong></div><div class='record-row'><span>Order record</span><strong>order_71 · membership = active</strong></div><div class='record-row'><span>Unlock count</span><strong>1</strong></div></div>",
            },
            {
              id: "duplicate-delivery",
              label: "A duplicate is processed only once",
              caption:
                "A platform retry can deliver the same event again. Deduplicate by a stable event ID or business state, then read the order to confirm it was unlocked once. Retry failed deliveries or reconcile them.",
              demo: "<div class='record-content'><div class='record-header'><strong>Delivery attempt #2 · evt_1042</strong><span class='record-status is-error'>Duplicate event</span></div><div class='record-row'><span>Idempotency check</span><strong>Event ID already processed</strong></div><div class='record-row'><span>Business action</span><strong>Skip a second unlock</strong></div><div class='record-row'><span>Read order back</span><strong class='record-status is-success'>membership = active · unlocked once</strong></div></div>",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What a webhook goes through",
        items: [
          {
            title: "Notified when it happens",
            text: "The platform may attempt delivery after an event; timing can vary, and retries or duplicate events are possible.",
          },
          {
            title: "Your service processes on receipt",
            text: "On receipt, verify the source and content, then update the order or access state according to the business flow. Acknowledge receipt as the provider expects and read back the business record to verify.",
          },
          {
            title: "Guard against duplicates and forgery",
            text: "Notifications may be delayed, fail, be retried, duplicate, or arrive out of order; provider retries still do not guarantee delivery. Verify signatures, deduplicate, and reconcile critical records.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it does not guarantee",
        text: "A webhook does not guarantee delivery: network trouble or temporary downtime can make an attempt fail. Follow the provider's retry policy and reconcile critical business records; do not assume every event will arrive.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["api", "idempotency", "message-queue"],
      },
    ],
  },
  prerequisites: ["api"],
});
