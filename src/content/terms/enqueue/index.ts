import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "enqueue",
  name: "Enqueue",
  cn: "入队",
  cat: "接口与数据",
  detailKind: "foundation-concept",
  tagline:
    "将待处理任务写入队列暂存，使当前请求能先获得任务凭证并快速返回，再由后台异步执行的操作。",
  desc: "例如用户上传视频后，接口把转码任务入队并立即返回任务 ID，页面随后按状态显示排队、处理中或完成；批量发送通知时，也可以先把每封通知任务放进队列。入队成功只说明任务被队列接受，不等于转码或通知已经完成；队列也不一定按先进先出排列，不能据此承诺恰好一次处理。",
  quote: "上传以后先别让页面一直等，把转码任务放进队列并返回任务 ID，之后能查到处理状态。",
  aliases: ["入列", "进队", "推入队列", "投递任务"],
  references: [
    {
      title: "Queue 接口",
      title_en: "Queue Interface",
      source: "Oracle Java SE Documentation",
      url: "https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Queue.html",
    },
  ],
  learning: {
    assumes: "见过上传后显示排队或稍后完成的页面。",
    outcome: "能区分任务被队列接受和任务真正完成，并知道不能默认队列顺序或恰好一次处理。",
  },
  lessonPractice: {
    title: "上传接口已经返回任务 ID，但转码还没结束。页面应该把这次结果显示成什么？",
    options: [
      {
        id: "queued-not-done",
        label: "显示已入队或处理中，并用任务 ID 查询后续状态",
        correct: true,
        feedback: "对。任务 ID 说明可以追踪这项工作，但入队成功不代表转码结果已经产生。",
      },
      {
        id: "completed-on-enqueue",
        label: "直接显示转码完成，因为任务已经成功写入队列",
        correct: false,
        feedback: "写入队列只表示任务已经被接收；消费者何时开始处理、最终是否成功，都要另行确认。",
      },
      {
        id: "wait-in-request",
        label: "让上传请求一直等到转码结束，再返回任务 ID",
        correct: false,
        feedback: "这会把耗时处理重新塞回上传请求，失去入队后立即返回的好处，也更容易超时。",
      },
    ],
    en: {
      title:
        "The upload API returned a task ID, but transcoding is not finished. What should the page show?",
      options: [
        {
          id: "queued-not-done",
          label: "Show queued or processing, and use the task ID to check later status",
          correct: true,
          feedback:
            "Correct. The task ID makes the work trackable, but enqueueing does not mean transcoding has finished.",
        },
        {
          id: "completed-on-enqueue",
          label: "Show completed because the task was successfully written to the queue",
          correct: false,
          feedback:
            "Writing to the queue only means the task was accepted. You still need to check when processing starts and whether it succeeds.",
        },
        {
          id: "wait-in-request",
          label: "Keep the upload request open until transcoding finishes, then return the task ID",
          correct: false,
          feedback:
            "That puts the long operation back inside the upload request, making timeouts more likely.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "把上传后的转码任务入队，接口先返回可追踪的任务 ID；页面显示已入队、处理中、完成和失败状态。请验证任务确实进入队列、失败能反馈到状态查询，并确认入队成功不会被误显示成转码完成。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Enqueue the transcoding task after upload and return a trackable task ID immediately. Show queued, processing, completed, and failed states. Verify that the task enters the queue, failures reach status lookup, and enqueue success is not shown as transcoding completion.",
    },
  },
  demo: '<div class="queue-enqueue-demo" style="display:flex;align-items:center;justify-content:center;gap:7px;flex-wrap:wrap;font-size:12px"><span style="padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--bg)">上传视频</span><b style="color:var(--text-3)">→</b><span style="padding:8px 10px;border-radius:8px;background:var(--brand-light);color:var(--brand);font-weight:700">队列：转码任务</span><b style="color:var(--text-3)">→</b><span style="padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--bg)">任务 ID · queued</span></div>',
  modules: [
    {
      type: "concept-visual",
      title: "上传后，任务为什么先排队再完成",
      visualKind: "enqueue",
    },
    {
      type: "plain-explanation",
      title: "入队成功和任务完成不是同一件事",
      items: [
        {
          title: "先解决请求卡住的问题",
          text: "如果上传请求直接做转码，用户只能一直等待，转码失败还会表现成整次上传失败；入队让接口先接收任务并返回任务 ID。",
        },
        {
          title: "让状态反馈回来",
          text: "后续处理者取出任务并更新排队、处理中、完成或失败状态，页面用任务 ID 查询这些结果；失败时可以按系统规则重试或提示用户。",
        },
        {
          title: "改善是可观察的",
          text: "上传请求能较快结束，用户能看到任务状态变化，失败也能定位到任务；但入队本身不保证 FIFO 顺序，也不保证恰好一次处理。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "入队不是完成通知，也不是永久保存和严格顺序的承诺。具体队列必须看自己的排序规则、容量和失败处理方式；只看到任务 ID，不能把状态直接判为完成。",
    },
  ],
  en: {
    quote:
      "After upload, do not keep the page waiting. Enqueue the transcoding task, return a task ID, and let me check its status later.",
    tagline:
      "Enqueue puts work into a queue so a request can receive a task ID before a later processor runs it",
    desc: "After someone uploads a video, the API can enqueue a transcoding task and return a task ID while the page shows queued, processing, or completed. Batch notifications can use the same pattern. A successful enqueue means the queue accepted the task, not that transcoding or delivery has finished; queues also do not automatically promise FIFO ordering or exactly-once processing.",
    demo: '<div class="queue-enqueue-demo" style="display:flex;align-items:center;justify-content:center;gap:7px;flex-wrap:wrap;font-size:12px"><span style="padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--bg)">Upload video</span><b style="color:var(--text-3)">→</b><span style="padding:8px 10px;border-radius:8px;background:var(--brand-light);color:var(--brand);font-weight:700">Queue: transcode task</span><b style="color:var(--text-3)">→</b><span style="padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--bg)">Task ID · queued</span></div>',
    learning: {
      assumes: "You have seen a page show queued work or completion later.",
      outcome:
        "You can distinguish queue acceptance from task completion and avoid assuming an order or exactly-once processing.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Why work is queued before it finishes after an upload",
        visualKind: "enqueue",
      },
      {
        type: "plain-explanation",
        title: "Queue acceptance is not task completion",
        items: [
          {
            title: "Avoid blocking the request",
            text: "If the upload request performs transcoding directly, the user waits and a processing failure can look like an upload failure. Enqueueing accepts the task and returns its ID first.",
          },
          {
            title: "Bring status back",
            text: "A later processor updates queued, processing, completed, or failed state. The page looks up those results with the task ID; failures can be retried or reported under the system rules.",
          },
          {
            title: "Improvement is observable",
            text: "The upload request finishes sooner, status changes are visible, and failures are tied to a task. Enqueueing still does not promise FIFO order or exactly-once processing.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Enqueueing is not a completion notification, permanent storage, or a strict ordering promise. Check the queue's ordering, capacity, and failure rules before making those assumptions.",
      },
    ],
  },
});
