import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "message-consumer",
  name: "Message Consumer",
  cn: "消费者（消息队列）",
  cat: "接口与数据",
  detailKind: "foundation-concept",
  tagline:
    "从消息队列中获取待处理消息并执行业务逻辑，处理完成后向队列反馈确认状态的服务实例或后台进程。",
  desc: "例如上传接口只负责发送转码任务，消费者从队列取出任务并执行转码；订单系统也可以让消费者接收“订单已创建”消息，再生成发货记录。没有消费者时，消息会留在队列里堆积；处理失败时消息可能被重新投递，所以发送成功不等于业务已经完成。",
  quote: "消息已经发出去了，但队列一直增长。帮我确认有没有消费者在接收、处理并确认这些消息。",
  aliases: ["消息消费者", "队列消费者", "Worker 进程", "订阅者"],
  distinctions: [
    {
      targetId: "enqueue",
      label: "入队",
      text: "{c:enqueue} 是生产者把新任务放入队列的暂存动作；{c:message-consumer} 是从队列里取出任务并实际执行处理的后台角色。",
    },
  ],
  references: [
    {
      title: "消费者",
      title_en: "Consumers",
      source: "RabbitMQ",
      url: "https://www.rabbitmq.com/docs/consumers",
    },
  ],
  learning: {
    assumes: "知道应用可以把任务先交给消息队列。",
    outcome: "能指出消费者在发送、接收、处理和确认中的位置，并用堆积和失败重投判断消费是否正常。",
  },
  lessonPractice: {
    title: "生产者显示发送成功，但队列里的任务越来越多。先检查哪一部分？",
    options: [
      {
        id: "inspect-consumer",
        label: "检查消费者是否在线、是否收到消息、处理是否失败以及是否反馈结果",
        correct: true,
        feedback:
          "对。生产者成功发送只说明消息进入了队列，堆积还可能来自无人消费或消费处理不过来。",
      },
      {
        id: "resend-producer",
        label: "让生产者不断重发同一批消息，直到队列数量下降",
        correct: false,
        feedback: "重发会增加堆积，不能证明消费者已经收到或处理了消息。",
      },
      {
        id: "delete-queue",
        label: "直接清空队列，先让监控数字恢复正常",
        correct: false,
        feedback: "清空会丢掉尚未处理的任务，绕过了对消费者状态和失败原因的检查。",
      },
    ],
    en: {
      title:
        "The producer reports success, but the queue keeps growing. What should you inspect first?",
      options: [
        {
          id: "inspect-consumer",
          label:
            "Check whether consumers are online, receiving messages, failing, and reporting results",
          correct: true,
          feedback:
            "Correct. Producer success only means the message entered the queue; buildup can come from no consumer or slow processing.",
        },
        {
          id: "resend-producer",
          label: "Have the producer resend the same messages until the queue shrinks",
          correct: false,
          feedback:
            "Resending increases buildup and does not show that a consumer received or processed the messages.",
        },
        {
          id: "delete-queue",
          label: "Clear the queue so the monitoring number looks normal again",
          correct: false,
          feedback:
            "Clearing can discard unprocessed work and avoids checking the consumer or the failure cause.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "检查这条消息队列的消费者：确认消费者已启动并持续接收消息，处理成功会反馈完成，处理失败不会静默丢失而是按规则重投或记录失败。模拟一条消息，验收它从发送、接收、处理到结果反馈的完整链路。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Inspect the consumer for this message queue: confirm it starts and keeps receiving messages, reports successful processing, and requeues or records failures instead of silently losing them. Simulate one message and verify the full path from publish to delivery, processing, and result feedback.",
    },
  },
  demo: '<div class="queue-consumer-demo" style="display:flex;align-items:center;justify-content:center;gap:7px;flex-wrap:wrap;font-size:12px"><span style="padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--bg)">生产者发送</span><b style="color:var(--text-3)">→</b><span style="padding:8px 10px;border-radius:8px;background:var(--brand-light);color:var(--brand);font-weight:700">消息队列</span><b style="color:var(--text-3)">→</b><span style="padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--bg)">消费者处理 ✓</span></div>',
  modules: [
    {
      type: "concept-visual",
      title: "消息发出后，谁把它取出来并完成工作",
      visualKind: "message-consumer",
    },
    {
      type: "plain-explanation",
      title: "消费者负责接收、处理和反馈",
      items: [
        {
          title: "先定位堆积从哪里来",
          text: "生产者只把消息发送到队列；如果没有消费者，或消费者处理速度跟不上，消息就会持续堆积。",
        },
        {
          title: "处理后确认结果",
          text: "消费者收到消息后调用处理逻辑，成功时确认已经处理；失败时由系统按规则重新投递或记录失败，不能假装任务已经完成。",
        },
        {
          title: "改善要看链路证据",
          text: "模拟一条消息，能在日志或状态中看到发送、接收、处理和结果反馈，队列堆积也能回落；消费者不是队列本身，一个应用还可能同时是生产者。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "发送成功不等于消费完成，确认也不等于你的业务副作用天然不会重复。消费者是否在线、是否处理失败和失败后如何重投，都要结合实际状态检查。",
    },
  ],
  en: {
    quote:
      "The message was sent, but the queue keeps growing. Check whether a consumer is receiving, processing, and acknowledging the messages.",
    tagline:
      "A message consumer is an application or instance that receives messages from a queue, handles them according to its rules, and acknowledges their processing status",
    desc: "An upload API can publish a transcoding task while a consumer takes it from the queue and runs the work. An order system can use a consumer to receive an order-created message and create a shipping record. Without a consumer, messages build up; if processing fails, a message may be delivered again, so successful publishing is not business completion.",
    demo: '<div class="queue-consumer-demo" style="display:flex;align-items:center;justify-content:center;gap:7px;flex-wrap:wrap;font-size:12px"><span style="padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--bg)">Publisher sends</span><b style="color:var(--text-3)">→</b><span style="padding:8px 10px;border-radius:8px;background:var(--brand-light);color:var(--brand);font-weight:700">Message queue</span><b style="color:var(--text-3)">→</b><span style="padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--bg)">Consumer handles ✓</span></div>',
    learning: {
      assumes: "You know an application can hand work to a message queue first.",
      outcome:
        "You can locate the consumer in the send, receive, process, and acknowledge path, and use buildup and redelivery to judge it.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Who takes a message and completes the work after it is sent?",
        visualKind: "message-consumer",
      },
      {
        type: "plain-explanation",
        title: "A consumer receives, processes, and reports",
        items: [
          {
            title: "Locate the source of buildup",
            text: "The producer only sends a message to the queue. If no consumer is running, or consumers are slower than publishing, messages keep accumulating.",
          },
          {
            title: "Acknowledge after processing",
            text: "The consumer runs the handler and acknowledges success. On failure, the system can redeliver or record the failure under its rules instead of pretending the work finished.",
          },
          {
            title: "Judge improvement by evidence",
            text: "A simulated message should show publish, delivery, processing, and result feedback in logs or status, while buildup falls. A consumer is not the queue; one application can also publish.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Successful publishing is not completed consumption, and an acknowledgement does not by itself make business side effects impossible to repeat. Check consumer health, processing failures, and redelivery rules.",
      },
    ],
    distinctions: [
      {
        targetId: "enqueue",
        label: "Enqueue",
        text: "{c:enqueue} is the producer operation placing tasks into a queue; a {c:message-consumer} is the background worker picking up and processing queued tasks.",
      },
    ],
  },
});
