import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "thread",
  name: "Thread",
  cn: "线程",
  cat: "后端开发",
  detailKind: "foundation-concept",
  tagline: "进程内部由操作系统调度的最小执行单元；同一进程内的多个线程通常共享内存与系统资源。",
  desc: "例如一个服务进程用多个线程同时处理请求，线程 A 和线程 B 都能访问同一份缓存；共享让数据交换方便，也可能造成覆盖和竞态。线程不是独立进程，通常没有完全隔离的内存；是否真正并行还受语言运行时和任务类型影响。",
  quote:
    "两个请求会同时改同一份缓存。先确认它们是不是同一进程里的线程，并把共享状态的访问顺序处理清楚。",
  aliases: ["执行线程", "工作线程", "子线程", "并发线程"],
  distinctions: [
    {
      targetId: "process",
      label: "进程",
      text: "{c:thread} 存在于进程内部并共享其内存空间；{c:process} 是资源分配的独立容器，拥有完全隔离的独立内存与 PID。",
    },
    {
      targetId: "coroutine",
      label: "协程",
      text: "{c:thread} 由操作系统内核抢占调度，支持真多核并行；{c:coroutine} 由用户态程序协作让出执行权，常用于以极低开销重叠 I/O 等待。",
    },
  ],
  references: [
    {
      title: "threading — 基于线程的并行",
      title_en: "threading — Thread-based parallelism",
      source: "Python Documentation",
      url: "https://docs.python.org/3/library/threading.html",
    },
  ],
  learning: {
    assumes: "知道一个进程可以持续处理多个请求。",
    outcome: "能判断多个执行路径是否属于同一进程、是否共享内存，并在并发修改时要求同步证据。",
  },
  lessonPractice: {
    title: "线程 A 和线程 B 属于同一进程，并同时更新共享缓存。最需要先确认什么？",
    options: [
      {
        id: "shared-sync",
        label: "确认共享状态的读写是否有锁、队列或其他同步规则",
        correct: true,
        feedback: "对。同一进程的线程共享内存，并发修改需要明确访问顺序和可观察结果。",
      },
      {
        id: "different-pids",
        label: "确认两个线程一定拥有不同的进程 ID 和完全隔离内存",
        correct: false,
        feedback: "同一进程中的线程通常共享同一个 PID 对应的内存空间。",
      },
      {
        id: "more-threads",
        label: "继续增加线程数量，用更多并发自动消除覆盖问题",
        correct: false,
        feedback: "更多竞争者会增加共享状态冲突，不会自动建立同步。",
      },
    ],
    en: {
      title:
        "Thread A and B belong to one process and update a shared cache concurrently. What should you verify first?",
      options: [
        {
          id: "shared-sync",
          label:
            "Verify that shared reads and writes use a lock, queue, or another synchronization rule",
          correct: true,
          feedback:
            "Correct. Threads in one process share memory, so concurrent mutation needs an explicit order and evidence.",
        },
        {
          id: "different-pids",
          label: "Verify that each thread has a different process ID and fully isolated memory",
          correct: false,
          feedback: "Threads in one process normally share its memory and process identity.",
        },
        {
          id: "more-threads",
          label: "Add more threads so extra concurrency automatically removes overwrites",
          correct: false,
          feedback: "More competitors do not create synchronization and can increase conflicts.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请检查这段并发代码里有哪些线程属于同一个进程、共享了哪些状态。为共享缓存写入补上合适的同步边界，并记录进程 ID、线程 ID 和最终值。让两个线程同时运行多次，确认不会丢失更新。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Identify which threads belong to the same process and which state they share. Add an appropriate synchronization boundary around shared-cache writes and record process ID, thread ID, and final value. Run two threads concurrently several times and verify no update is lost.",
    },
  },
  demo: '<div style="max-width:520px;margin:0 auto;font-size:14px"><div style="padding:10px;border:1px solid var(--border);border-radius:8px;background:var(--bg-soft)"><b>PID 410 · web</b><div style="display:grid;gap:7px;margin-top:9px"><span style="padding:8px;background:var(--bg);border-radius:6px">线程 A · 读取 shared-cache</span><span style="padding:8px;background:var(--bg);border-radius:6px">线程 B · 读取 shared-cache</span></div></div><div style="margin-top:10px;text-align:center;color:var(--text-2)">同一 PID，不同线程 ID，共享一份进程内存</div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "同一进程里的两个线程怎样共享缓存",
      visualKind: "thread",
    },
    {
      type: "plain-explanation",
      title: "共享内存为什么需要同步",
      items: [
        {
          title: "问题与关键机制",
          text: "同一进程里的两个线程同时读写共享缓存时，后写入者可能覆盖前一个结果；确认共享对象和线程关系后，用锁、队列或不可变结果约束写入顺序，并记录可观察状态。",
        },
        {
          title: "改善看共享结果是否稳定",
          text: "重复并发运行后最终值始终正确，说明这段共享访问得到控制；线程仍不是独立进程，崩溃和内存影响可能留在同一进程内。",
        },
        {
          title: "视频导出也会使用共享线程",
          text: "视频导出器用多个线程处理片段时，它们共享同一进度计数；更新必须同步，避免进度倒退或漏计。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "线程属于进程内部并通常共享内存；它不是轻量版的独立进程。线程是否并行、适合 CPU 还是 I/O 工作取决于语言运行时和调度环境，不能只凭线程数量下结论。",
    },
  ],
  en: {
    quote:
      "Two requests update the same cache. Confirm whether they are threads in one process and make the shared-state order explicit.",
    tagline:
      "A thread is an execution path inside a process, and threads in one process usually share memory and resources.",
    desc: "A service process can use several threads for concurrent requests. Threads A and B can both access the same cache; sharing helps communication but can cause overwrites and races. A thread is not an independent process with fully isolated memory, and actual parallelism depends on the runtime and workload.",
    demo: '<div style="max-width:520px;margin:0 auto;font-size:14px"><div style="padding:10px;border:1px solid var(--border);border-radius:8px;background:var(--bg-soft)"><b>PID 410 · web</b><div style="display:grid;gap:7px;margin-top:9px"><span style="padding:8px;background:var(--bg);border-radius:6px">Thread A · reads shared-cache</span><span style="padding:8px;background:var(--bg);border-radius:6px">Thread B · reads shared-cache</span></div></div><div style="margin-top:10px;text-align:center;color:var(--text-2)">One PID, different thread IDs, shared process memory</div></div>',
    learning: {
      assumes: "You know one process can keep handling multiple requests.",
      outcome:
        "You can identify threads in one process, determine whether they share memory, and ask for synchronization evidence during concurrent updates.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How two threads in one process share a cache",
        visualKind: "thread",
      },
      {
        type: "plain-explanation",
        title: "Why shared memory needs synchronization",
        items: [
          {
            title: "Problem and key mechanism",
            text: "When two threads in one process read and write a shared cache at the same time, a later write can overwrite an earlier result; after confirming the shared object and thread relationship, use a lock, queue, or immutable result to order writes and record observable state.",
          },
          {
            title: "Verify stable shared results",
            text: "Repeated concurrent runs should keep the correct final value. Threads still share the process failure and memory boundary.",
          },
          {
            title: "Video export also uses shared threads",
            text: "When a video exporter processes segments on multiple threads, they share one progress counter. Updates must be synchronized to prevent regressions or missed progress.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "A thread belongs inside a process and usually shares its memory; it is not an isolated process. Parallel behavior and suitability for CPU or I/O work depend on the runtime and scheduler.",
      },
    ],
    distinctions: [
      {
        targetId: "process",
        label: "Process",
        text: "A {c:thread} exists inside a process and shares its address space; a {c:process} is an isolated execution environment with separate memory and PID.",
      },
      {
        targetId: "coroutine",
        label: "Coroutine",
        text: "A {c:thread} is preemptively scheduled by the OS kernel; a {c:coroutine} is cooperatively scheduled in user space.",
      },
    ],
  },
  prerequisites: ["process"],
});
