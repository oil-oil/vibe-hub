import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "single-instance",
  name: "Single-Instance Deployment",
  cn: "单实例部署",
  cat: "上线与排错",
  quote:
    "这个服务先只跑一个实例，重启时会短暂不可用；请把内存里的任务风险和可持久化的数据分开说明。",
  tagline: "在运行环境中仅为某个服务保留单个运行副本，所有流量由该唯一实例处理的部署形态。",
  desc: "例如后台服务配置副本数为 1，所有请求暂时由同一个实例处理；发布或崩溃触发重启时，服务可能短暂不可用，未写入持久存储的内存任务也可能丢失。单实例不是单例模式，也不等于数据不能持久化：它描述运行副本数量，数据库或其他持久存储仍可独立存在。",
  aliases: ["单实例", "单机部署", "单节点部署", "单副本部署"],
  references: [
    {
      title: "ReplicaSet",
      title_en: "ReplicaSet",
      source: "Kubernetes",
      url: "https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/",
    },
  ],
  learning: {
    assumes: "知道一个服务需要被部署到某个运行环境中，并可能被重启或替换。",
    outcome: "能判断单实例部署会把哪些可用性和内存状态风险集中到一个实例，并提出可观察的验收方式。",
  },
  lessonPractice: {
    title: "单实例服务正在重启，用户暂时打不开页面。哪种判断和验收最准确？",
    options: [
      {
        id: "restart-window",
        label: "承认重启期间可能短暂不可用，确认服务恢复后持久化数据仍能读到",
        correct: true,
        feedback: "对。单实例的可用性风险集中在唯一副本，但持久化数据是否保留要单独验证。",
      },
      {
        id: "singleton-code",
        label: "把代码里的单例对象删掉，就能让部署变成多实例并避免中断",
        correct: false,
        feedback: "单例模式是代码结构，不能改变运行环境中服务副本的数量或重启行为。",
      },
      {
        id: "memory-persistence",
        label: "只要服务重新显示在线，重启前放在内存里的任务就一定还在",
        correct: false,
        feedback: "进程内存通常会随实例停止而消失；恢复在线不能证明内存任务被保存。",
      },
    ],
    en: {
      title:
        "A single-instance service is restarting and users temporarily cannot open the page. Which judgment and verification are accurate?",
      options: [
        {
          id: "restart-window",
          label:
            "Accept a brief restart outage and confirm durable data is readable after recovery",
          correct: true,
          feedback:
            "Correct. Availability risk is concentrated in the only replica, while data durability must be verified separately.",
        },
        {
          id: "singleton-code",
          label:
            "Delete the Singleton object in code to make deployment multi-instance and avoid the interruption",
          correct: false,
          feedback:
            "The Singleton pattern is a code structure; it cannot change runtime replica count or restart behavior.",
        },
        {
          id: "memory-persistence",
          label:
            "Once the service is online again, assume every task kept in memory before restart still exists",
          correct: false,
          feedback:
            "Process memory normally disappears when the instance stops; recovery does not prove in-memory work was saved.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把这个后台服务按单实例部署，并明确写出副本数为 1 时的重启不可用窗口。检查任务状态是否写入持久存储，不要把必须恢复的任务只放在进程内存。改完后重启一次，确认服务恢复、已有数据仍可读取，并告诉我单实例带来的可用性风险。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Deploy this background service as a single instance and state the restart unavailability window when the replica count is 1. Check that task state is written to durable storage instead of keeping recoverable work only in process memory. Restart it once, confirm the service recovers and existing data is readable, and report the availability risk of the single instance.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="testing-delivery-preview tdv-single-instance"><div class="tdv-request"><header>worker-api · 1 instance</header><dl><dt>请求</dt><dd>用户提交任务</dd><dt>实例</dt><dd class="is-pass">worker-1</dd><dt>重启</dt><dd>短暂不可用</dd></dl></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "只有一个实例时，请求和重启风险集中在哪里",
      visualKind: "single-instance",
    },
    {
      type: "plain-explanation",
      title: "单实例部署要先看清什么",
      items: [
        {
          title: "唯一副本决定了可用性窗口",
          text: "服务只有一个运行实例时，发布、崩溃或维护期间没有其他副本可以接管服务请求。重启期间出现短暂不可用是预期风险，不应把部署任务成功误认为用户始终可访问。",
        },
        {
          title: "把必须保留的状态移出进程内存",
          text: "实例停止后，进程内存里的未完成任务可能消失；数据库或其他持久存储中的记录则可以在服务恢复后重新读取。验收要分别检查服务是否恢复、持久化数据是否还在，以及哪些内存任务允许丢失；这样能改善恢复判断，但不能让单实例自动拥有故障接管能力。",
        },
        {
          title: "内部会议室预约也可以单实例运行",
          text: "访问量很小的内部预约服务可以只运行一个实例，部署更简单；但发布时所有预约入口会一起短暂不可用，因此应选择可接受的维护时段并明确这项风险。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "单实例部署描述的是运行中的副本数，不是代码里的单例模式；一个单实例服务仍可以使用数据库保存数据，也不代表它不能扩展。它的核心边界是同一时刻只有一个实例承接服务请求，因此重启和实例故障没有同服务副本立即接管。",
    },
  ],
  en: {
    quote:
      "Run this service as one instance and explain the short outage during restart, while separating in-memory task risk from durable data.",
    tagline:
      "Single-instance deployment keeps exactly one running replica of a service in its environment.",
    desc: "A background service with a replica count of 1 sends requests to one running instance. A release or crash restart can make it briefly unavailable, and in-memory work that was not written to durable storage may be lost. Single-instance deployment is not the Singleton pattern and does not mean data cannot be durable: it describes the number of runtime replicas, while a database or other durable store can exist separately.",
    demo: '<div class="testing-delivery-preview tdv-single-instance"><div class="tdv-request"><header>worker-api · 1 instance</header><dl><dt>Request</dt><dd>User submits a job</dd><dt>Instance</dt><dd class="is-pass">worker-1</dd><dt>Restart</dt><dd>Briefly unavailable</dd></dl></div></div>',
    learning: {
      assumes: "You know a service runs in an environment where it can be restarted or replaced.",
      outcome:
        "You can identify which availability and in-memory-state risks concentrate in one instance and state how to verify them.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Where request and restart risk concentrates with one instance",
        visualKind: "single-instance",
      },
      {
        type: "plain-explanation",
        title: "What to see clearly in single-instance deployment",
        items: [
          {
            title: "The only replica defines the availability window",
            text: "When one running instance handles the service, a release, crash, or maintenance event leaves no other replica of the same service to take over requests. Brief unavailability during restart is an expected risk; a successful deployment job does not mean users remain continuously connected.",
          },
          {
            title: "Move required state out of process memory",
            text: "Unfinished work in process memory may disappear when the instance stops, while records in durable storage can be read again after recovery. Verify service recovery, durable data, and which in-memory tasks may be lost separately. This improves recovery evidence but does not give one instance automatic failover.",
          },
          {
            title: "An internal room-booking service can run as one instance",
            text: "A low-traffic internal room-booking service can run as one instance for a simpler deployment. However, every booking entry point becomes briefly unavailable during a release, so choose an acceptable maintenance window and state this risk clearly.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "Single-instance deployment describes the number of running replicas, not a Singleton code pattern. A single-instance service can still use a database and can later scale. Its key boundary is that only one service instance is available to receive requests, so restart and instance failure have no same-service replica ready to take over immediately.",
      },
    ],
  },
  prerequisites: ["deployment", "database"],
});
