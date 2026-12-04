import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "coroutine",
  name: "Coroutine",
  cn: "协程",
  cat: "后端开发",
  detailKind: "foundation-concept",
  tagline: "在明确暂停点主动挂起并让出执行权、待条件满足后再恢复执行的轻量级并发单元。",
  desc: "例如接口同时请求三个外部服务，协程在每个 await 等待处让出执行，同一线程可以先推进其他任务，响应回来后再恢复并合并结果。协程不等于新线程，也不保证并行；CPU 密集计算不会因为改成协程就自动变快。",
  quote: "接口在等外部服务时不要把整条执行路径堵住，让协程在等待处挂起，先处理其他请求。",
  aliases: ["纤程", "轻量级线程", "用户态线程"],
  distinctions: [
    {
      targetId: "thread",
      label: "线程",
      text: "{c:coroutine} 由应用程序在用户态协作式调度，通过挂起与恢复重叠等待时间，不创建新操作系统线程；{c:thread} 由操作系统内核抢占式调度，能在多核 CPU 上真正并行计算，但切换与内存开销更高。",
    },
  ],
  references: [
    {
      title: "协程基础",
      title_en: "Coroutines basics",
      source: "Kotlin Documentation",
      url: "https://kotlinlang.org/docs/coroutines-basics.html",
    },
  ],
  learning: {
    assumes: "见过网络请求需要等待外部响应。",
    outcome: "能认出协程的挂起和恢复，并判断它是在重叠 I/O 等待还是在错误地承诺 CPU 并行。",
  },
  lessonPractice: {
    title: "一个接口要等待三个外部 API，等待期间线程几乎没有计算。哪种改法更符合协程？",
    options: [
      {
        id: "suspend-io",
        label: "在等待点挂起当前协程，让执行器先推进其他协程，响应后再恢复",
        correct: true,
        feedback: "对。协程用明确暂停点重叠 I/O 等待，不要求每个任务创建新线程。",
      },
      {
        id: "new-thread-claim",
        label: "把异步函数都叫协程，并认定每个协程一定运行在独立线程",
        correct: false,
        feedback: "协程可以在同一线程交替运行，不等于创建了新线程。",
      },
      {
        id: "cpu-faster",
        label: "把大量 CPU 计算包进协程，就认定它一定会并行变快",
        correct: false,
        feedback: "协程本身不提供 CPU 并行，CPU 密集任务仍要考虑调度器和线程或进程资源。",
      },
    ],
    en: {
      title:
        "An endpoint waits for three external APIs and does almost no computation while waiting. Which change uses coroutines appropriately?",
      options: [
        {
          id: "suspend-io",
          label:
            "Suspend at waits, let the executor advance other coroutines, then resume on response",
          correct: true,
          feedback:
            "Correct. Explicit suspension overlaps I/O waits without requiring a new thread per task.",
        },
        {
          id: "new-thread-claim",
          label: "Call every async function a coroutine and assume each runs on its own thread",
          correct: false,
          feedback: "Coroutines can alternate on one thread and do not imply new threads.",
        },
        {
          id: "cpu-faster",
          label:
            "Wrap heavy CPU computation in a coroutine and assume it becomes parallel and faster",
          correct: false,
          feedback:
            "Coroutines do not create CPU parallelism; scheduling and thread or process resources still matter.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把这三个外部 API 调用改成可并发等待的协程：在 I/O 等待处挂起并让出执行，响应回来后恢复并合并结果。记录挂起、恢复和总耗时；再加入一个慢响应，确认其他请求不会被同步等待堵住。不要声称 CPU 密集计算会因此自动变快。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Run these three external API calls as coroutines that suspend during I/O, yield execution, then resume and combine results. Record suspension, resumption, and elapsed time. Add one slow response and verify other work is not blocked by synchronous waiting. Do not claim CPU-heavy work becomes faster automatically.",
    },
  },
  demo: '<div style="max-width:520px;margin:0 auto;font-size:14px"><div style="display:grid;gap:7px"><div style="padding:9px;border:1px solid var(--border);border-radius:7px;background:var(--bg)">协程 A · await 支付结果 <span style="color:var(--text-3)">挂起</span></div><div style="padding:9px;border:1px solid var(--border);border-radius:7px;background:var(--brand-light)">协程 B · 继续请求库存 <span style="color:var(--brand)">运行</span></div><div style="padding:9px;border:1px solid var(--border);border-radius:7px;background:var(--bg)">协程 A · 响应返回后恢复</div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "等待外部响应时，协程怎样挂起并恢复",
      visualKind: "coroutine",
    },
    {
      type: "plain-explanation",
      title: "协程怎样利用 I/O 等待时间",
      items: [
        {
          title: "问题与关键机制",
          text: "请求等待外部 API 时同步占住执行路径，后续任务只能排队；协程在 await 处保存进度并挂起，以便让出执行权，响应回来后再恢复，让其他协程利用 I/O 等待时间推进。",
        },
        {
          title: "改善看等待是否被重叠",
          text: "加入一个慢响应时，其他协程仍能推进且挂起、恢复有记录，说明 I/O 等待被利用；这不证明 CPU 计算并行或一定更快。",
        },
        {
          title: "聊天附件上传也适合协程",
          text: "聊天应用同时上传多个附件时，每个上传协程可在等待网络响应时挂起；其他上传继续推进，响应回来再恢复。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "协程描述挂起与恢复，不等于线程，也不自动等于并行。它常用于重叠 I/O 等待；CPU 密集工作是否并行取决于调度器、线程和进程配置。",
    },
  ],
  en: {
    quote:
      "Do not block the execution path while an endpoint waits on external services. Suspend the coroutine and let other work proceed.",
    tagline:
      "A coroutine is a lightweight execution unit that can suspend at explicit points and resume later.",
    desc: "When an endpoint calls three external services, coroutines can yield at each await so the same thread advances other work, then resume when responses arrive and combine results. A coroutine is not a new thread and does not guarantee parallelism; CPU-heavy work is not automatically faster.",
    demo: '<div style="max-width:520px;margin:0 auto;font-size:14px"><div style="display:grid;gap:7px"><div style="padding:9px;border:1px solid var(--border);border-radius:7px;background:var(--bg)">Coroutine A · await payment <span style="color:var(--text-3)">suspended</span></div><div style="padding:9px;border:1px solid var(--border);border-radius:7px;background:var(--brand-light)">Coroutine B · request stock <span style="color:var(--brand)">running</span></div><div style="padding:9px;border:1px solid var(--border);border-radius:7px;background:var(--bg)">Coroutine A · resumes after response</div></div></div>',
    learning: {
      assumes: "You have seen a network request wait for an external response.",
      outcome:
        "You can recognize coroutine suspension and resumption and distinguish overlapping I/O waits from a claim of CPU parallelism.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How a coroutine suspends and resumes around an external wait",
        visualKind: "coroutine",
      },
      {
        type: "plain-explanation",
        title: "How coroutines use I/O wait time",
        items: [
          {
            title: "Problem and key mechanism",
            text: "When a request synchronously holds its execution path while waiting for an external API, later work queues behind it; at each await, a coroutine preserves its progress, suspends, and yields execution, then resumes when the response arrives so other coroutines can use the I/O wait time.",
          },
          {
            title: "Verify overlapping waits",
            text: "With one slow response, other coroutines still advance and suspension is traceable. This does not prove CPU work runs in parallel.",
          },
          {
            title: "Chat attachment uploads also suit coroutines",
            text: "When a chat app uploads several attachments, each upload coroutine can suspend while waiting on the network. Other uploads continue and the suspended one resumes when its response arrives.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "A coroutine describes suspension and resumption, not a thread or automatic parallelism. It often overlaps I/O waits; CPU parallelism still depends on scheduler, thread, and process configuration.",
      },
    ],
    distinctions: [
      {
        targetId: "thread",
        label: "Thread",
        text: "{c:coroutine} is cooperatively scheduled in user space to overlap I/O wait without creating OS threads; a {c:thread} is preemptively scheduled by the kernel for true multi-core parallel execution.",
      },
    ],
  },
  prerequisites: ["thread"],
});
