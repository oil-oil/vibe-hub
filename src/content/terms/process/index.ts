import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "process",
  name: "Process",
  cn: "进程",
  cat: "后端开发",
  detailKind: "foundation-concept",
  tagline: "操作系统中正在运行的程序实例，拥有独立的内存空间、系统资源和进程编号（PID）。",
  desc: "例如 Web 服务和图片处理任务分别运行在两个进程中，各自有进程 ID 和独立内存；图片进程崩溃后可以单独重启，Web 进程仍能响应。进程不是程序文件，也不等于一台机器；同一台机器可以同时运行多个进程。",
  quote: "图片处理一崩，整个网站也跟着停了。把这类任务放到独立进程，并验证主服务还能响应。",
  aliases: ["操作系统进程", "系统进程", "后台进程", "PID"],
  distinctions: [
    {
      targetId: "thread",
      label: "线程",
      text: "{c:process} 是操作系统资源分配的独立基本单位，崩溃相互隔离；{c:thread} 是进程内部由系统调度的执行单元，共享该进程的内存，一个线程崩溃可能拖垮整个进程。",
    },
  ],
  references: [
    {
      title: "multiprocessing — 基于进程的并行",
      title_en: "multiprocessing — Process-based parallelism",
      source: "Python Documentation",
      url: "https://docs.python.org/3/library/multiprocessing.html",
    },
  ],
  learning: {
    assumes: "知道服务启动后会在操作系统里持续运行。",
    outcome:
      "能用进程 ID 和内存隔离判断两个任务是否属于不同进程，并验证一个进程退出时另一个是否仍可工作。",
  },
  lessonPractice: {
    title:
      "图片任务占用大量内存并偶尔崩溃，目前与 Web 请求运行在同一进程中。哪种改法最符合进程隔离？",
    options: [
      {
        id: "separate-process",
        label: "把图片任务交给独立进程，并分别记录两个 PID 和退出状态",
        correct: true,
        feedback:
          "对。独立进程有自己的运行环境，图片进程退出后可以单独重启并检查 Web 进程是否仍在响应。",
      },
      {
        id: "separate-function",
        label: "把图片代码拆成另一个函数，但继续在同一进程里调用",
        correct: false,
        feedback: "函数边界不会带来进程级资源隔离，未处理崩溃仍可能让同一进程退出。",
      },
      {
        id: "rename-service",
        label: "把同一个进程改名为 image-service，再继续同时处理 Web 请求",
        correct: false,
        feedback: "名称不会改变运行边界；要查看实际进程 ID、内存和生命周期。",
      },
    ],
    en: {
      title:
        "Image work uses lots of memory and sometimes crashes inside the web process. Which change creates process isolation?",
      options: [
        {
          id: "separate-process",
          label: "Run image work in a separate process and record both PIDs and exit states",
          correct: true,
          feedback:
            "Correct. The image process can exit and restart independently while the web process is checked for continued service.",
        },
        {
          id: "separate-function",
          label: "Move image code to another function but call it in the same process",
          correct: false,
          feedback: "A function boundary does not isolate process resources or lifecycle.",
        },
        {
          id: "rename-service",
          label: "Rename the same process image-service while it still handles web requests",
          correct: false,
          feedback:
            "A name does not create a runtime boundary; inspect PIDs, memory, and lifecycle.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把图片处理任务放到独立进程，通过队列或管道接收任务。记录 Web 进程和图片进程各自的 PID、内存和退出状态；模拟图片进程崩溃，确认 Web 请求仍能响应，图片任务能被明确标为失败或重试。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Move image processing into a separate process that receives work through a queue or pipe. Record the web and image PIDs, memory, and exit states. Crash the image process and verify web requests still work while the image job becomes visibly failed or retryable.",
    },
  },
  demo: '<div style="max-width:520px;margin:0 auto;font-size:14px"><div style="display:grid;gap:8px"><div style="display:flex;justify-content:space-between;padding:10px;border:1px solid var(--border);border-radius:8px;background:var(--bg)"><b>PID 410 · web</b><span style="color:var(--green)">运行中</span></div><div style="display:flex;justify-content:space-between;padding:10px;border:1px solid var(--border);border-radius:8px;background:var(--bg)"><b>PID 522 · image-worker</b><span style="color:var(--red)">已退出</span></div></div><div style="margin-top:10px;text-align:center;color:var(--text-2)">图片进程退出，Web 进程仍可响应</div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "两个独立进程怎样隔离图片任务故障",
      visualKind: "process",
    },
    {
      type: "plain-explanation",
      title: "进程边界怎样改变故障范围",
      items: [
        {
          title: "问题与关键机制",
          text: "Web 请求和图片处理共用一个进程时，图片任务崩溃会拖停网站；把图片任务交给独立进程，通过队列或管道传递任务，让操作系统分别管理资源和退出状态，失败结果回到任务状态。",
        },
        {
          title: "验证故障边界",
          text: "模拟图片进程退出，Web 进程仍响应且任务能失败或重试，说明隔离有效；这不代表两个进程不需要通信和共享持久数据。",
        },
        {
          title: "代码编辑器也会划分进程",
          text: "代码编辑器把语言分析器放在独立进程；分析器崩溃时编辑器仍能保存文件，并可单独重启分析器。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "进程是正在运行的执行环境，不是磁盘上的程序文件，也不是整台机器。进程隔离能限制部分故障和内存影响，但跨进程通信、持久化和恢复仍要单独设计。",
    },
  ],
  en: {
    quote:
      "The image worker crashes and takes down the whole site. Put that work in a separate process and verify the web service stays available.",
    tagline:
      "A process is a running program together with the separate resource environment assigned by the operating system.",
    desc: "A web server and image worker can run as separate processes with different process IDs and isolated memory. If the image worker crashes, it can restart independently while the web process keeps serving. A process is neither a program file nor a whole machine; one machine can run many processes.",
    demo: '<div style="max-width:520px;margin:0 auto;font-size:14px"><div style="display:grid;gap:8px"><div style="display:flex;justify-content:space-between;padding:10px;border:1px solid var(--border);border-radius:8px;background:var(--bg)"><b>PID 410 · web</b><span style="color:var(--green)">running</span></div><div style="display:flex;justify-content:space-between;padding:10px;border:1px solid var(--border);border-radius:8px;background:var(--bg)"><b>PID 522 · image-worker</b><span style="color:var(--red)">exited</span></div></div><div style="margin-top:10px;text-align:center;color:var(--text-2)">The image process exits; the web process still responds</div></div>',
    learning: {
      assumes: "You know a service keeps running in the operating system after it starts.",
      outcome:
        "You can use process IDs and memory isolation to identify separate processes and verify whether one keeps working after another exits.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How separate processes isolate an image-worker failure",
        visualKind: "process",
      },
      {
        type: "plain-explanation",
        title: "How a process boundary changes failure scope",
        items: [
          {
            title: "Problem and key mechanism",
            text: "When web requests and image work share one process, an image-worker crash can stop the site; send image jobs to a separate process through a queue or pipe so the OS manages resources and exit states separately and the failure returns to job status.",
          },
          {
            title: "Verify the failure boundary",
            text: "Crash the image process and confirm the web process still responds while the job fails or retries. Communication and durable state still need design.",
          },
          {
            title: "Code editors also separate processes",
            text: "A code editor can run its language analyzer in a separate process. If the analyzer crashes, the editor can still save files and restart only the analyzer.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "A process is a running execution environment, not a program file or an entire machine. Isolation can limit crashes and memory impact, but inter-process communication, persistence, and recovery remain separate concerns.",
      },
    ],
    distinctions: [
      {
        targetId: "thread",
        label: "Thread",
        text: "A {c:process} is the isolated OS resource allocation unit; a {c:thread} is an execution unit inside a process sharing its memory space.",
      },
    ],
  },
  prerequisites: ["backend"],
});
