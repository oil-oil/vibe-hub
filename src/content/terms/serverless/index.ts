import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "serverless",
  name: "Serverless",
  cn: "Serverless",
  cat: "上线与排错",
  aliases: ["Serverless 函数", "无服务器计算"],
  tagline: "Serverless 是让云平台按需要运行后端代码、免去自己维护服务器的一种方式。",
  desc: "例如用户提交联系表单后，云平台按这次提交运行一段代码，保存内容并发送通知。它不是没有服务器，而是服务器由平台管理；运行多久、能否保留内容和怎样收费仍受平台规则限制。",
  quote: "我就一个小功能，不想买服务器也不想运维，有没有按次跑代码的？",
  lessonPractice: {
    title: "小官网只有联系表单：收到提交后保存内容并发通知，不想维护服务器。哪种方案更合适？",
    options: [
      {
        id: "short-stateless-function",
        label: "使用短时 Serverless 函数，把数据保存到外部服务并配置超时与密钥",
        correct: true,
        feedback: "任务按请求触发且时间短，平台可托管运行环境；持久数据和密钥仍需使用合适服务。",
      },
      {
        id: "memory-as-database",
        label: "把每次表单内容保存在函数内存里，之后请求继续读取",
        correct: false,
        feedback: "不同请求可能落到不同实例，实例也会释放，函数内存不能当作持久数据库。",
      },
      {
        id: "long-running-worker",
        label: "让一次函数调用持续运行几小时，顺便处理视频转码",
        correct: false,
        feedback: "短时函数受执行时长和资源限制，长任务需要匹配的队列或计算服务。",
      },
    ],
    en: {
      title:
        "A small site only needs a contact form that saves submissions and sends notifications, without server maintenance. Which approach fits?",
      options: [
        {
          id: "short-stateless-function",
          label:
            "Use a short serverless function, persist data externally, and configure timeouts and secrets",
          correct: true,
          feedback:
            "The task is brief and request-driven, so the platform can manage runtime while persistence and secrets use appropriate services.",
        },
        {
          id: "memory-as-database",
          label: "Store form submissions in function memory and read them from later requests",
          correct: false,
          feedback:
            "Requests may reach different instances and instances disappear, so function memory is not durable storage.",
        },
        {
          id: "long-running-worker",
          label: "Keep one invocation running for hours and use it for video transcoding too",
          correct: false,
          feedback:
            "Short functions have duration and resource limits; long jobs require suitable queues or compute services.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请用短时无状态 Serverless 函数处理联系表单，校验输入后写入外部存储并发送通知。密钥放平台环境变量，处理重复提交、超时和失败重试；不要依赖函数内存保存长期状态。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Handle the contact form with a short stateless serverless function that validates input, writes to external storage, and sends a notification. Keep secrets in platform environment variables and handle duplicates, timeouts, and retries without relying on function memory.",
    },
  },
  demo: '<div class="sl-demo">\n    <div class="sl-io"><small>请求</small><b>POST /api/contact</b></div>\n    <i class="sl-arrow">→</i>\n    <div class="sl-fn"><b>⚡ 函数</b><small>平台按需启动</small></div>\n    <i class="sl-arrow">→</i>\n    <div class="sl-io"><small>响应</small><b>200 OK</b></div>\n    <span class="sl-note">没有请求时实例为 0 · 按运行次数计费</span>\n  </div>',
  use: [
    {
      t: "小型网站的 API、表单提交、支付回调和定时任务",
      m: "sl-use-small",
    },
    {
      t: "希望跟随前端一起部署，不想先维护 VPS",
      m: "sl-use-deploy",
    },
    {
      t: "把每个函数设计成短小、无状态、可重复执行",
      m: "sl-use-stateless",
    },
    {
      t: "在平台设置中配置 {c:env-var}，不要写进仓库",
      m: "sl-use-env",
    },
  ],
  dont: [
    {
      t: "不要把长时间转码或永久连接直接放进短时函数",
      m: "sl-dont-long",
      bad: true,
    },
    {
      t: "依赖函数内存保存状态：后续请求可能由不同实例处理",
      m: "sl-dont-memory",
      bad: true,
    },
    {
      t: "忽略超时、区域、并发和计费限制",
      m: "sl-dont-limits",
      bad: true,
    },
    {
      t: "把平台绑定写满业务每一层，未来难以迁移",
      m: "sl-dont-lockin",
      bad: true,
    },
  ],
  scenes: ["Next.js API Route", "联系表单发送邮件", "支付平台回调", "每天运行一次定时任务"],
  sceneUI: [
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Next.js API Route</span><b>可随前端项目一起发布</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-flow"><span class="foundation-step blue">git push</span><span class="foundation-arrow">→</span><span class="foundation-step orange">平台构建</span><span class="foundation-arrow">→</span><span class="foundation-step green">/api/contact 可用</span></div></div>\n  <div class="foundation-scene-ui-foot">以仓库分支和平台部署配置为准</div>\n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>联系表单</span><b>一次请求发送一封邮件</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field "><span>邮箱</span><b>oil@example.com</b></label><label class="foundation-ui-field "><span>留言</span><b>想了解团队方案</b></label><span class="foundation-ui-action blue">发送</span><div class="foundation-boxes"><span class="foundation-box green"><small>函数结果</small><b>邮件已发送</b></span></div></div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>支付回调</span><b>收到平台事件后更新订单</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-flow"><span class="foundation-step blue">payment.succeeded</span><span class="foundation-arrow">→</span><span class="foundation-step orange">验证签名</span><span class="foundation-arrow">→</span><span class="foundation-step green">订单改为已支付</span></div></div>\n  <div class="foundation-scene-ui-foot">应设计为幂等，避免同一回调重复记账</div>\n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>定时任务</span><b>每天自动执行一次汇总</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box "><small>计划</small><b>每天 09:00</b></span><span class="foundation-box "><small>动作</small><b>生成昨日数据</b></span><span class="foundation-box green"><small>最近运行</small><b>✓ 12.4s</b></span></div></div>\n  \n</div>',
  ],
  anatomy: {
    demo: '<div style="display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap"><span class="ap mk-tag gray" data-ap="gateway">平台入口</span><span style="color:var(--text-3);font-size:12px">→</span><span class="ap mk-tag orange" data-ap="function">函数实例</span><span style="color:var(--text-3);font-size:12px">→</span><span class="ap mk-tag green" data-ap="services">外部状态</span></div>',
    parts: [
      {
        key: "gateway",
        cn: "平台入口",
        en: "Gateway",
        desc: "平台负责网址、HTTPS、扩缩容和请求分发",
        desc_en: "The platform handles URLs, HTTPS, scaling, and request routing.",
      },
      {
        key: "function",
        cn: "函数",
        en: "Function",
        desc: "你的代码只在请求或事件到来时执行",
        desc_en: "Your code runs when a request or event arrives.",
      },
      {
        key: "services",
        cn: "外部状态",
        en: "External State",
        desc: "持久数据放数据库或存储服务，不依赖函数内存",
        desc_en: "Persistent state lives in databases or storage, not function memory.",
      },
    ],
    demo_en:
      '<div style="display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap"><span class="ap mk-tag gray" data-ap="gateway">API gateway</span><span style="color:var(--text-3);font-size:12px">→</span><span class="ap mk-tag orange" data-ap="function">Function instance</span><span style="color:var(--text-3);font-size:12px">→</span><span class="ap mk-tag green" data-ap="services">External status</span></div>',
  },
  en: {
    tagline: "Run backend code on demand without managing a long-running server",
    desc: "A serverless function is deployed to a managed platform and starts when an HTTP request, schedule, or event triggers it. It reduces server operations for small independent tasks, but runtime limits, cold starts, regions, and stateless execution still shape the design.",
    use: [
      {
        t: "Small API endpoint",
        m: "sl-use-small",
      },
      {
        t: "Webhook handler",
        m: "sl-use-deploy",
      },
      {
        t: "Scheduled task",
        m: "sl-use-stateless",
      },
      {
        t: "Event-driven processing with irregular traffic",
        m: "sl-use-env",
      },
    ],
    dont: [
      {
        t: "Keep important state only in function memory",
        m: "sl-dont-long",
        bad: true,
      },
      {
        t: "Run a long job beyond the platform limit",
        m: "sl-dont-memory",
        bad: true,
      },
      {
        t: "Assume there is no infrastructure or cost to manage",
        m: "sl-dont-limits",
        bad: true,
      },
      {
        t: "Split a simple workflow into too many tiny functions",
        m: "sl-dont-lockin",
        bad: true,
      },
    ],
    scenes: ["Contact form API", "Payment webhook", "Scheduled email", "Image processing trigger"],
    quote:
      "I only have a small feature. Is there a way to run code on demand without buying or managing a server?",
    demo: '<div class="sl-demo">\n    <div class="sl-io"><small>Request</small><b>POST /api/contact</b></div>\n    <i class="sl-arrow">→</i>\n    <div class="sl-fn"><b>⚡ Function</b><small>Platform starts on demand</small></div>\n    <i class="sl-arrow">→</i>\n    <div class="sl-io"><small>Response</small><b>200 OK</b></div>\n    <span class="sl-note">The instance is 0 when there are no requests · Billed by the number of runs</span>\n  </div>',
    sceneUI: [
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Next.js API Route</span><b>Deploys with the frontend project</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-flow"><span class="foundation-step blue">git push</span><span class="foundation-arrow">→</span><span class="foundation-step orange">Platform build</span><span class="foundation-arrow">→</span><span class="foundation-step green">/api/contact available</span></div></div>\n  <div class="foundation-scene-ui-foot">Depends on the repository branch and deployment settings</div>\n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Contact form</span><b>Request one email at a time</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field"><span>Email</span><b>oil@example.com</b></label><label class="foundation-ui-field"><span>Leave a message</span><b>Want to know about the team plan</b></label><span class="foundation-ui-action blue">Send</span><div class="foundation-boxes"><span class="foundation-box green"><small>Function result</small><b>Email sent</b></span></div></div></div>\n  \n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Payment callback</span><b>Update orders after receiving platform events</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-flow"><span class="foundation-step blue">payment.succeeded</span><span class="foundation-arrow">→</span><span class="foundation-step orange">Verify signature</span><span class="foundation-arrow">→</span><span class="foundation-step green">Order changed to paid</span></div></div>\n  <div class="foundation-scene-ui-foot">should be designed to be idempotent to avoid repeated accounting for the same callback</div>\n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Scheduled tasks</span><b>Automatically perform a summary every day</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box "><small>Schedule</small><b>Every day at 09:00</b></span><span class="foundation-box "><small>Action</small><b>Generate yesterday\'s data</b></span><span class="foundation-box green"><small>Recent run</small><b>✓ 12.4s</b></span></div></div>\n  \n</div>',
    ],
  },
  sceneUI_en: [
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Next.js API Route</span><b>Deploys with the frontend project</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-flow"><span class="foundation-step blue">git push</span><span class="foundation-arrow">→</span><span class="foundation-step orange">Platform build</span><span class="foundation-arrow">→</span><span class="foundation-step green">/api/contact available</span></div></div>\n  <div class="foundation-scene-ui-foot">Depends on the repository branch and deployment settings</div>\n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Contact form</span><b>Request one email at a time</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field"><span>Email</span><b>oil@example.com</b></label><label class="foundation-ui-field"><span>Leave a message</span><b>Want to know about the team plan</b></label><span class="foundation-ui-action blue">Send</span><div class="foundation-boxes"><span class="foundation-box green"><small>Function result</small><b>Email sent</b></span></div></div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Payment callback</span><b>Update orders after receiving platform events</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-flow"><span class="foundation-step blue">payment.succeeded</span><span class="foundation-arrow">→</span><span class="foundation-step orange">Verify signature</span><span class="foundation-arrow">→</span><span class="foundation-step green">Order changed to paid</span></div></div>\n  <div class="foundation-scene-ui-foot">should be designed to be idempotent to avoid repeated accounting for the same callback</div>\n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Scheduled tasks</span><b>Automatically perform a summary every day</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box "><small>Schedule</small><b>Every day at 09:00</b></span><span class="foundation-box "><small>Action</small><b>Generate yesterday\'s data</b></span><span class="foundation-box green"><small>Recent run</small><b>✓ 12.4s</b></span></div></div>\n  \n</div>',
  ],
  prerequisites: ["backend", "env-var", "deployment"],
});
