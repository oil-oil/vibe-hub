import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "backpressure",
  name: "Backpressure",
  cn: "背压",
  cat: "后端开发",
  detailKind: "foundation-concept",
  tagline: "下游处理能力不足时，将减速或暂停信号反向传递给上游以限制任务流入的反馈机制。",
  desc: "例如图片处理服务每秒只能完成少量任务，上传高峰却不断产生新任务；没有背压时，队列和内存会持续增长，延迟最终变成故障。系统可以让上游放慢、暂停发送，或限制还没确认的任务数量；日志显示队列深度和处理能力回到可控范围后再恢复。背压不是增加容量，也不是脱离上下游关系的固定限流。",
  quote: "下游处理不过来时不要让队列和内存一直涨，帮我让上游自动放慢并能在恢复后继续。",
  aliases: ["反压"],
  distinctions: [
    {
      targetId: "rate-limit",
      label: "限流",
      text: "{c:rate-limit} 通常按预设的固定规则（如每秒 100 次）直接拦截超量请求；{c:backpressure} 则是下游根据自身实时处理负荷动态反向调节上游的流入速率。",
    },
  ],
  references: [
    {
      title: "流量控制",
      title_en: "Flow Control",
      source: "RabbitMQ",
      url: "https://www.rabbitmq.com/docs/flow-control",
    },
  ],
  learning: {
    assumes: "见过任务堆积、处理变慢或服务内存上涨的现象。",
    outcome: "能判断什么时候需要把下游的慢反馈传回上游，并把背压和扩容、固定限流区分开。",
  },
  lessonPractice: {
    title: "图片处理速度低于上传速度，队列长度和内存都在上涨。哪种改法是在使用背压？",
    options: [
      {
        id: "slow-upstream",
        label: "根据下游处理能力暂停或放慢上游发送，并限制未完成任务数量",
        correct: true,
        feedback: "对。背压把下游过慢的反馈传回上游，让未完成工作量保持在可控范围。",
      },
      {
        id: "add-capacity-only",
        label: "只把队列容量调大，让更多任务先堆在内存里",
        correct: false,
        feedback: "容量变大只能延后暴露问题，不能让上游感知下游已经处理不过来。",
      },
      {
        id: "fixed-rate-limit",
        label: "无论下游状态如何，永久把所有用户限制为同一个固定速率",
        correct: false,
        feedback: "这是固定限流的思路，不是根据下游反馈动态调整工作流。",
      },
    ],
    en: {
      title:
        "Image processing is slower than uploads, and queue length and memory are rising. Which change uses backpressure?",
      options: [
        {
          id: "slow-upstream",
          label: "Pause or slow publishing based on downstream capacity, and cap unfinished work",
          correct: true,
          feedback:
            "Correct. Backpressure sends the downstream slowdown back upstream and keeps unfinished work bounded.",
        },
        {
          id: "add-capacity-only",
          label: "Only make the queue larger so more work can accumulate in memory",
          correct: false,
          feedback:
            "More capacity delays the symptom but does not tell the upstream that downstream is overloaded.",
        },
        {
          id: "fixed-rate-limit",
          label: "Permanently give every user the same fixed rate regardless of downstream state",
          correct: false,
          feedback: "That is fixed rate limiting, not adapting the flow from downstream feedback.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "为图片处理链路补上背压：当下游处理变慢或未完成任务达到上限时，让上游暂停或限速；恢复后再继续。模拟上传速度超过处理速度的情况，验收队列和内存不会无限增长，并记录触发和恢复的反馈。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add backpressure to the image-processing path: when downstream processing slows or unfinished work reaches its limit, pause or slow the upstream; resume after recovery. Simulate uploads faster than processing and verify that queue and memory do not grow without bound, with trigger and recovery feedback recorded.",
    },
  },
  demo: '<div class="queue-backpressure-demo" style="display:flex;align-items:center;justify-content:center;gap:7px;flex-wrap:wrap;font-size:12px"><span style="padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--bg)">上游：持续上传</span><b style="color:var(--text-3)">→</b><span style="padding:8px 10px;border-radius:8px;background:var(--brand-light);color:var(--brand);font-weight:700">背压：放慢 / 暂停</span><b style="color:var(--text-3)">←</b><span style="padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--bg)">下游：处理变慢</span></div>',
  modules: [
    {
      type: "concept-visual",
      title: "下游变慢时，为什么要把信号传回上游",
      visualKind: "backpressure",
    },
    {
      type: "plain-explanation",
      title: "背压让工作量跟着处理能力变化",
      items: [
        {
          title: "问题与关键机制",
          text: "上传持续快于图片处理会让队列、未完成任务和内存上涨；下游变慢或达到上限时，把反馈传回上游，让它放慢、暂停或暂时不接新工作。",
        },
        {
          title: "用恢复证据判断改善",
          text: "模拟高峰后，队列和内存应保持有界，处理能力恢复时上游能继续；背压不是凭空增加容量，也不是固定限流规则。",
        },
        {
          title: "财务报表导出也会出现背压",
          text: "批量导出报表时，数据读取如果快于文件写入，写入端接近容量上限就通知读取端暂停，腾出空间后再继续，避免导出进程因缓冲持续增长而耗尽内存。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "扩容是在增加处理能力，固定限流是在规定统一速率；背压强调下游状态怎样反馈给上游。它不能消除处理失败，仍需保留失败状态和恢复路径。",
    },
  ],
  en: {
    quote:
      "When downstream processing cannot keep up, do not let the queue and memory grow forever. Slow or pause the upstream and resume after recovery.",
    tagline:
      "Backpressure sends a downstream slowdown or pause signal upstream to limit new or unfinished work",
    desc: "If an image-processing service can finish only a small number of tasks per second while uploads keep arriving, queue length and memory grow without backpressure. The system can slow or pause publishing, or cap unacknowledged work, then resume when capacity recovers. Backpressure is not extra capacity and is not a fixed rate limit independent of downstream state.",
    demo: '<div class="queue-backpressure-demo" style="display:flex;align-items:center;justify-content:center;gap:7px;flex-wrap:wrap;font-size:12px"><span style="padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--bg)">Upstream: uploads</span><b style="color:var(--text-3)">→</b><span style="padding:8px 10px;border-radius:8px;background:var(--brand-light);color:var(--brand);font-weight:700">Backpressure: slow / pause</span><b style="color:var(--text-3)">←</b><span style="padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--bg)">Downstream: slower</span></div>',
    learning: {
      assumes: "You have seen work pile up, processing slow down, or service memory rise.",
      outcome:
        "You can tell when downstream slowness should feed back upstream and distinguish backpressure from scaling and fixed rate limiting.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Why send a downstream slowdown back to the upstream?",
        visualKind: "backpressure",
      },
      {
        type: "plain-explanation",
        title: "Backpressure makes work follow processing capacity",
        items: [
          {
            title: "Problem and key mechanism",
            text: "When uploads outpace image processing, queue length, unfinished work, and memory rise; when downstream slows or reaches its limit, the system sends that feedback upstream so the producer slows down, pauses, or temporarily stops accepting work.",
          },
          {
            title: "Judge improvement by recovery evidence",
            text: "After a simulated peak, queue and memory should stay bounded and publishing should resume when capacity returns. Backpressure does not add capacity or become a fixed rate rule.",
          },
          {
            title: "Financial report exports also need backpressure",
            text: "During a bulk report export, data reading may outpace file writing. As the writer nears its capacity limit, it tells the reader to pause and resume after space is available, preventing the export process from exhausting memory as its buffer grows.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Scaling adds processing capacity; fixed rate limiting sets one rate. Backpressure is about downstream state feeding upstream. It does not remove processing failures, so failure and recovery paths still matter.",
      },
    ],
    distinctions: [
      {
        targetId: "rate-limit",
        label: "Rate Limiting",
        text: "{c:rate-limit} blocks requests exceeding fixed thresholds; {c:backpressure} lets downstream dynamically signal upstream to slow down based on current load.",
      },
    ],
  },
});
