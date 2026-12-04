import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "load-balancer",
  name: "Load Balancer",
  cn: "负载均衡",
  cat: "网络与地址",
  detailKind: "foundation-concept",
  tagline: "站在多台后端实例前面，把请求按规则分摊给健康节点的统一入口",
  desc: "例如网站同时部署了三台应用实例，用户只访问同一个域名，由负载均衡把请求轮流转给健康实例，并在某台崩溃时经健康检查自动摘除。如果登录态只存在单机内存里，请求被分到另一台实例就会突然掉登录，因此多实例前加负载均衡时还要把会话迁到共享存储。",
  quote: "网站同时开了两台服务器，请求怎么知道该去哪一台？如果其中一台挂了怎么办？",
  aliases: ["负载均衡器", "流量分发", "LB", "Load Balancing"],
  prerequisites: ["http", "multi-instance"],
  distinctions: [
    {
      targetId: "multi-instance",
      label: "多实例部署",
      text: "{c:multi-instance} 指同时运行多份相同的后端进程；{c:load-balancer} 是挡在这些实例前面的入口，负责把流量分摊过去并在节点故障时摘除它。",
    },
    {
      targetId: "cdn",
      label: "CDN",
      text: "{c:cdn} 主要在离用户更近的边缘节点缓存静态资源副本；{c:load-balancer} 负责把实时动态请求转发给后方的健康后端实例。",
    },
  ],
  references: [
    {
      title: "HTTP 负载均衡指南",
      title_en: "HTTP Load Balancing",
      source: "NGINX Documentation",
      url: "https://docs.nginx.com/nginx/admin-guide/load-balancer/http-load-balancer/",
    },
    {
      title: "HTTP 语义规范：中间节点与转发",
      title_en: "HTTP Semantics: Intermediaries and Forwarding",
      source: "RFC Editor",
      url: "https://www.rfc-editor.org/rfc/rfc9110.html",
    },
  ],
  learning: {
    assumes: "知道一个网站可以同时运行多台后端实例，对外只暴露同一个域名。",
    outcome:
      "能说出负载均衡怎样分摊流量、经健康检查绕过故障实例，并判断为什么不能把登录态只存在单机内存里。",
  },
  lessonPractice: {
    title:
      "网站部署了两台后端实例并接入负载均衡。用户登录后刷新页面，偶尔突然变成未登录。最应该先检查什么？",
    options: [
      {
        id: "shared-session-store",
        label: "登录会话是否只存在单台实例内存里，没有放到共享存储",
        correct: true,
        feedback:
          "对。负载均衡会把连续请求分到不同实例；如果会话只留在第一次登录那台机器的内存中，落到另一台就会被判为未登录。",
      },
      {
        id: "force-single-node",
        label: "把域名直接改成只指向第一台机器的固定 IP 地址",
        correct: false,
        feedback:
          "直接绑定单台 IP 会失去多实例分摊流量和故障摘除能力，那台机器宕机时整个网站就会中断。",
      },
      {
        id: "disable-health-check",
        label: "关掉负载均衡的健康检查，减少对后端实例的探测请求",
        correct: false,
        feedback:
          "关闭健康检查无法解决会话丢失，还会在实例崩溃时继续把真实用户流量发给已经不可用的节点。",
      },
    ],
    en: {
      title:
        "A site runs two backend instances behind a load balancer. After signing in, refreshing sometimes logs the user out. What should you check first?",
      options: [
        {
          id: "shared-session-store",
          label:
            "Whether login sessions live only in one instance's memory instead of shared storage",
          correct: true,
          feedback:
            "Correct. A load balancer sends follow-up requests to different instances; if the session stays only in the first machine's memory, another instance treats the user as signed out.",
        },
        {
          id: "force-single-node",
          label: "Point the domain directly to the fixed IP address of the first machine",
          correct: false,
          feedback:
            "Binding to one IP gives up traffic distribution and automatic failover, so the whole site goes down if that machine stops.",
        },
        {
          id: "disable-health-check",
          label: "Turn off load balancer health checks to cut down probe traffic",
          correct: false,
          feedback:
            "Disabling health checks does not fix missing sessions and lets traffic keep hitting a crashed instance.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请给后端补充 `/health` 健康检查接口供负载均衡定时探测，并把用户会话和临时上传状态从单机内存迁到共享数据库或 Redis。改完后启动两台实例模拟其中一台停机，验证请求自动转到健康实例且已登录用户不会掉线。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add a `/health` endpoint for the load balancer's health checks, and move user sessions and temporary upload state out of single-instance memory into a shared database or Redis. Then start two instances, stop one, and verify that traffic shifts to the healthy instance without signing users out.",
    },
  },
  demo: '<div class="ai-card-visual bk-card bk-card-lb"><div class="bk-card-shell"><div class="bk-lb-top"><code class="bk-lb-domain">api.example.com</code><i class="bk-arrow">→</i><b class="bk-lb-hub">LB 负载均衡</b></div><svg class="bk-lb-fan" viewBox="0 0 260 22" aria-hidden="true"><path d="M130 0 V9 H44 V22" class="bk-fan-ok"/><path d="M130 0 V22" class="bk-fan-fail"/><path d="M130 9 H216 V22" class="bk-fan-ok"/><circle cx="130" cy="13" r="4.5" class="bk-fan-xbg"/><path d="M128 11 L132 15 M132 11 L128 15" class="bk-fan-x"/></svg><div class="bk-lb-nodes"><div class="bk-lb-node is-ok"><b>实例 A</b><span>● 正常</span></div><div class="bk-lb-node is-fail"><b>实例 B</b><span>× 摘除</span></div><div class="bk-lb-node is-ok"><b>实例 C</b><span>● 正常</span></div></div><div class="bk-lb-redis"><b>共享 Session</b><span>Redis · 全节点防掉登录</span></div></div><small class="bk-card-foot">自动绕过故障节点，共享会话防掉登录</small></div>',
  modules: [
    {
      type: "concept-visual",
      title: "请求怎样经过负载均衡分摊到健康实例？",
      visualKind: "load-balancer",
    },
    {
      type: "plain-explanation",
      title: "从单机过载到平滑容错经历了什么",
      items: [
        {
          title: "统一入口与分摊流量",
          text: "只有一台实例时，促销高峰或进程崩溃会让所有请求一起卡死。在前面加上负载均衡后，入口按轮询或当前负载把请求发给多台健康实例，用户始终只访问同一个域名。",
        },
        {
          title: "健康检查与自动摘除",
          text: "负载均衡会定时访问每台实例的 `/health` 接口；连续探测失败就把它从转发名单里摘除，等恢复正常再重新放回。停掉一台实例时，观察请求日志和返回码是否仍为 200，即可验证摘除生效。",
        },
        {
          title: "第二个场景：无停机发版",
          text: "升级新版本时，可先让负载均衡停止给旧实例派发新流量，等旧实例处理完手头请求再替换进程，避免正在提交订单的用户突然遇到连接中断。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "仍不保证什么",
      text: "负载均衡只负责分发流量和绕开故障实例，不会自动同步各台机器的内存数据，也不能挽救共用数据库本身宕机或慢查询。会话、验证码和本地文件必须放到共享存储，且仍要透传真实客户端 IP（如 `X-Forwarded-For`）方便限流与审计。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["multi-instance", "session", "circuit-breaker"],
    },
  ],
  en: {
    quote:
      "My site runs on two servers now—how does a request know which one to hit, and what happens if one goes down?",
    tagline:
      "A single entry point in front of multiple backend instances that routes requests to healthy nodes",
    desc: "When an app runs three backend instances behind one domain, a load balancer distributes incoming requests across healthy nodes and removes a crashed instance after failed health checks. If login sessions live only in one machine's memory, traffic landing on another instance will drop the login, so sessions must move to shared storage.",
    learning: {
      assumes: "You know a site can run multiple backend instances behind one public domain.",
      outcome:
        "You can explain how a load balancer spreads traffic, drops unhealthy instances via health checks, and why sessions cannot stay in single-instance memory.",
    },
    distinctions: [
      {
        targetId: "multi-instance",
        label: "Multi-Instance Deployment",
        text: "{c:multi-instance} means running several copies of the backend process; a {c:load-balancer} sits in front to distribute traffic and route around failed nodes.",
      },
      {
        targetId: "cdn",
        label: "CDN",
        text: "A {c:cdn} caches static file copies at edge nodes close to users; a {c:load-balancer} forwards live dynamic requests across healthy backend instances.",
      },
    ],
    demo: '<div class="ai-card-visual bk-card bk-card-lb"><div class="bk-card-shell"><div class="bk-lb-top"><code class="bk-lb-domain">api.example.com</code><i class="bk-arrow">→</i><b class="bk-lb-hub">Load Balancer</b></div><svg class="bk-lb-fan" viewBox="0 0 260 22" aria-hidden="true"><path d="M130 0 V9 H44 V22" class="bk-fan-ok"/><path d="M130 0 V22" class="bk-fan-fail"/><path d="M130 9 H216 V22" class="bk-fan-ok"/><circle cx="130" cy="13" r="4.5" class="bk-fan-xbg"/><path d="M128 11 L132 15 M132 11 L128 15" class="bk-fan-x"/></svg><div class="bk-lb-nodes"><div class="bk-lb-node is-ok"><b>Node A</b><span>● 200</span></div><div class="bk-lb-node is-fail"><b>Node B</b><span>× Out</span></div><div class="bk-lb-node is-ok"><b>Node C</b><span>● 200</span></div></div><div class="bk-lb-redis"><b>Shared Session</b><span>Redis · stays signed in</span></div></div><small class="bk-card-foot">Skips unhealthy nodes; keep sessions in shared storage</small></div>',
    modules: [
      {
        type: "concept-visual",
        title: "How does a load balancer route requests across healthy instances?",
        visualKind: "load-balancer",
      },
      {
        type: "plain-explanation",
        title: "How traffic moves from single-node outage to failover",
        items: [
          {
            title: "One entry point, balanced traffic",
            text: "With a single instance, a traffic spike or process crash stalls every user. Placing a load balancer in front spreads requests across multiple healthy instances while callers still talk to one domain.",
          },
          {
            title: "Health checks remove broken nodes",
            text: "The load balancer probes each instance's `/health` endpoint on a schedule. When an instance fails checks, it is taken out of rotation until it recovers. Stop one node and check that requests still return 200 to verify failover.",
          },
          {
            title: "Second scenario: zero-downtime rollout",
            text: "During a release, the load balancer stops sending new traffic to an old instance and waits for in-flight requests to finish before replacing it, so users submitting an order do not hit dropped connections.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What this still does not guarantee",
        text: "A load balancer distributes requests and skips unhealthy instances, but it does not sync local machine memory or protect against a shared database outage. Store sessions and uploads in shared storage, and forward client IP headers such as `X-Forwarded-For` for rate limits and logs.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["multi-instance", "session", "circuit-breaker"],
      },
    ],
  },
});
