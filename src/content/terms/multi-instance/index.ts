import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "multi-instance",
  name: "Multi-Instance Deployment",
  cn: "多实例部署",
  cat: "上线与排错",
  quote:
    "把这个服务跑成多个实例分担请求，但用户换到另一个实例也要保持登录，不能只把进程数量加上去。",
  tagline:
    "让同一个后端服务同时运行多个对等的运行副本，并通过负载均衡共同承载流量与提供容灾冗余的部署形态。",
  desc: "例如负载均衡把请求分给 instance-a 和 instance-b，某个实例重启时其他实例仍可接收请求。若登录会话只放在某个实例的本地内存，用户下一次被分到另一个实例就可能掉登录，因此需要共享或外置状态。多实例可以改善服务层冗余和吞吐，但不会自动让数据库高可用，也不会自动解决并发协调和数据一致性。",
  aliases: ["多实例", "多副本部署", "集群部署", "水平扩展部署"],
  references: [
    {
      title: "ReplicaSet",
      title_en: "ReplicaSet",
      source: "Kubernetes",
      url: "https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/",
    },
    {
      title: "Azure 虚拟机规模集概述",
      title_en: "Azure Virtual Machine Scale Sets overview",
      source: "Microsoft Learn",
      url: "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/overview",
    },
  ],
  learning: {
    assumes: "知道一个服务可以由入口把请求分配给不同运行实例。",
    outcome: "能判断多实例是否需要共享会话或其他外置状态，并区分服务副本冗余和数据库高可用。",
  },
  lessonPractice: {
    title: "多实例服务上线后，用户偶尔被要求重新登录。先检查哪一处？",
    options: [
      {
        id: "shared-session",
        label: "检查请求是否被分到不同实例，以及登录会话是否只保存在某个实例本地",
        correct: true,
        feedback:
          "对。跳到另一个实例时，本地会话不可见是多实例常见问题；要把会话放到共享位置或采用可验证的无状态方案。",
      },
      {
        id: "more-replicas",
        label: "继续增加实例数量，实例越多就越能自动共享用户登录状态",
        correct: false,
        feedback: "增加副本只改变请求承接数量，不会让各实例自动看到彼此的本地会话。",
      },
      {
        id: "database-ha",
        label: "只检查数据库是否有备份，就认为登录问题与实例状态无关",
        correct: false,
        feedback: "数据库备份不能证明会话在实例之间可见；登录状态的存放位置仍需单独检查。",
      },
    ],
    en: {
      title:
        "After a multi-instance release, users are occasionally asked to sign in again. What should you inspect first?",
      options: [
        {
          id: "shared-session",
          label:
            "Check whether requests reach different instances and whether the session exists only in one instance's local memory",
          correct: true,
          feedback:
            "Correct. A local session is invisible after a request moves to another instance; use shared state or a verifiable stateless approach.",
        },
        {
          id: "more-replicas",
          label: "Add more instances because more replicas automatically share login state",
          correct: false,
          feedback:
            "More replicas change request capacity, not whether instances can see each other's local sessions.",
        },
        {
          id: "database-ha",
          label:
            "Check only whether the database has backups and conclude instance state is unrelated",
          correct: false,
          feedback:
            "Backups do not prove sessions are visible across instances; the location of login state still needs inspection.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把这个无状态 Web 服务部署为多个实例，并确认请求能由入口分配到任一健康实例。检查登录会话、上传进度等需要跨请求保留的状态，不要只放在单个实例内存；改完后分别让同一用户连续命中不同实例，确认不会掉登录。另请明确这次多实例没有自动解决哪些数据库高可用和协调问题。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Deploy this stateless web service with multiple instances and confirm the entry point can send requests to any healthy instance. Inspect state that must survive across requests, such as login sessions and upload progress; do not keep it only in one instance's memory. After the change, send the same user's requests to different instances and verify the session remains valid. Also state which database high-availability and coordination problems this multi-instance setup does not solve automatically.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="testing-delivery-preview tdv-multi-instance"><div class="tdv-tree"><b>checkout-api · 多实例</b><div><span>instance-a<br><small>会话：共享</small></span><span>instance-b<br><small>会话：共享</small></span></div><small>同一用户换实例 · 仍保持登录</small></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "请求换到不同实例时，什么状态必须仍然可见",
      visualKind: "multi-instance",
    },
    {
      type: "plain-explanation",
      title: "多实例部署增加了什么、还缺什么",
      items: [
        {
          title: "多个实例分担请求并提供接管机会",
          text: "入口可以把请求分到多个相同服务实例；一个实例维护或故障时，其他健康实例仍可能接收请求。副本数和分配方式要与真实服务目标一起验证，不能只看部署页面显示了几个进程。",
        },
        {
          title: "跨请求状态不能藏在单个实例里",
          text: "用户第一次请求落到 instance-a、下一次落到 instance-b 时，若会话只在 a 的本地内存，b 就无法识别用户。把会话等状态放到共享或外置存储后，分别让同一用户命中不同实例并确认仍保持登录状态，才能证明改善有效；这仍不代表数据库自动高可用或业务协调已经正确。",
        },
        {
          title: "定时报表会暴露另一种多实例问题",
          text: "日报服务扩到多个实例后，每个实例都可能同时触发同一份报表。要用共享任务记录或唯一执行规则协调，避免同一份日报被重复生成和发送。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "多实例部署解决的是同一个服务有多个运行副本，以及请求可以在它们之间分配；它不是数据库复制或数据库高可用的同义词。多个实例也不会自动共享本地会话、协调并发写入或保证跨服务操作一致，相关状态和规则仍要单独设计与验收。",
    },
  ],
  en: {
    quote:
      "Run several instances to share requests, but keep users logged in when their next request reaches another instance.",
    tagline:
      "Multi-instance deployment runs multiple instances of the same service that receive requests together.",
    desc: "A load balancer can send requests to instance-a and instance-b, so another instance can serve traffic when one restarts. If a login session lives only in one instance's local memory, a user may be logged out after the next request reaches another instance; the state must be shared or externalized. Multiple instances can improve service redundancy and throughput, but they do not automatically make a database highly available or solve concurrency coordination and consistency.",
    demo: '<div class="testing-delivery-preview tdv-multi-instance"><div class="tdv-tree"><b>checkout-api · multi-instance</b><div><span>instance-a<br><small>Session: shared</small></span><span>instance-b<br><small>Session: shared</small></span></div><small>Same user changes instance · still signed in</small></div></div>',
    learning: {
      assumes:
        "You know an entry point can distribute requests to different running instances of one service.",
      outcome:
        "You can tell when sessions or other external state are needed and distinguish service redundancy from database high availability.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "What must remain visible when requests move between instances",
        visualKind: "multi-instance",
      },
      {
        type: "plain-explanation",
        title: "What multi-instance deployment adds and leaves open",
        items: [
          {
            title: "Multiple instances share requests and offer takeover",
            text: "An entry point can route requests to several equivalent service instances; when one is maintained or fails, other healthy instances may continue serving traffic. Verify replica count and routing against the service goal instead of trusting a deployment page that merely lists processes.",
          },
          {
            title: "Cross-request state cannot hide in one instance",
            text: "If a user's first request reaches instance-a and the next reaches instance-b, b cannot identify the user when the session exists only in a's memory. Put session state and similar data in shared or external storage, then route the same user to different instances and verify the session remains valid. This still does not prove database high availability or correct business coordination.",
          },
          {
            title: "Scheduled reports reveal another multi-instance issue",
            text: "After a daily-report service scales to multiple instances, each instance may trigger the same report at the same time. Coordinate through a shared task record or a single-execution rule so the report is not generated and sent more than once.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "Multi-instance deployment provides multiple runtime replicas of one service and a way to distribute requests; it is not a synonym for database replication or database high availability. Multiple instances do not automatically share local sessions, coordinate concurrent writes, or guarantee cross-service consistency; state and rules still need separate design and verification.",
      },
    ],
  },
  prerequisites: ["deployment", "monitoring", "single-instance"],
});
