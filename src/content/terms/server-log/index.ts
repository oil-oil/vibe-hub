import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "server-log",
  name: "Server Logs",
  cn: "服务端日志",
  cat: "上线与排错",
  tagline: "记录后端运行时发生了什么，主要用来查找失败原因",
  desc: "例如用户提交订单时出现服务器错误；如果记录了关键步骤，日志可以帮助判断是保存数据还是检查权限出了问题。日志要保留时间和必要线索，但不能记录密码、登录凭证或完整个人资料。",
  quote: "线上报错了，我想知道服务器那边到底发生了什么，去哪看？",
  lessonPractice: {
    title:
      "线上订单接口偶发 500，现有日志只有“出错了”，客服给出发生时间和订单号。下一步怎样改进排查？",
    options: [
      {
        id: "searchable-safe-context",
        label: "记录时间、请求 ID、动作、耗时和错误堆栈，并按线索搜索复现",
        correct: true,
        feedback: "可搜索上下文能串起一次请求的关键步骤，错误堆栈则帮助定位真正失败位置。",
      },
      {
        id: "log-full-secrets",
        label: "把密码、Token、Cookie 和完整订单都打印出来方便比对",
        correct: false,
        feedback: "敏感信息会进入长期日志和更多访问范围，排错不能以泄露用户凭证为代价。",
      },
      {
        id: "generic-message-only",
        label: "继续只写“出错了”，但把同一句日志提高到 error 级别",
        correct: false,
        feedback: "提高级别不会增加动作、对象或原因，仍无法与客服提供的事件对应。",
      },
    ],
    en: {
      title:
        "A production order API intermittently returns 500, and logs only say Error. Support provides time and order number. How should investigation improve?",
      options: [
        {
          id: "searchable-safe-context",
          label:
            "Record time, request ID, action, duration, and stack, then search and reproduce from those clues",
          correct: true,
          feedback:
            "Searchable context connects the steps of one request, and the stack helps locate the actual failure.",
        },
        {
          id: "log-full-secrets",
          label:
            "Print passwords, tokens, cookies, and the complete order to make comparison easier",
          correct: false,
          feedback:
            "Sensitive data would enter durable logs and broader access, making diagnosis itself a credential leak.",
        },
        {
          id: "generic-message-only",
          label: "Keep only Error but raise the same message to error severity",
          correct: false,
          feedback:
            "A higher level adds no action, object, or cause and still cannot connect to the reported incident.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请为订单接口补充结构化服务端日志：时间、级别、request ID、订单引用、动作、耗时和错误堆栈。密码、Token、Cookie 和完整个人资料必须脱敏；复现后用 request ID 串起整条请求。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add structured server logs for the order API with time, level, request ID, safe order reference, action, duration, and stack. Redact passwords, tokens, cookies, and full personal data, then trace a reproduced request by ID.",
    },
  },
  demo: '<div class="server-log-mini"><div class="server-log-mini-head"><b>服务端日志</b><code>req_8fa2</code></div><div class="server-log-mini-lines"><span><i>12:08:31</i><b>收到请求</b><code>POST /api/orders</code></span><span><i>12:08:31</i><b>订单已写入</b><code>order=o_91</code></span><span class="ok"><i>184ms</i><b>返回成功</b><code>201</code></span></div><small>同一个 request id 串起一次请求</small></div>',
  use: [
    {
      t: "记录时间、级别、请求 id、动作、结果和耗时",
      m: "log-use-fields",
    },
    {
      t: "错误日志保留堆栈和必要上下文，用户响应保持简洁",
      m: "log-use-split",
    },
    {
      t: "部署后先复现一次，再按时间或 request id 搜索日志",
      m: "log-use-search",
    },
    {
      t: "对错误率、延迟和关键失败设置监控与告警",
      m: "log-use-alert",
    },
  ],
  dont: [
    {
      t: "打印密码、Token、Cookie 或整份用户资料",
      m: "log-dont-secret",
      bad: true,
    },
    {
      t: "只写“出错了”：没有动作、对象和错误原因",
      m: "log-dont-vague",
      bad: true,
    },
    {
      t: "用日志代替错误处理：打印后仍假装请求成功",
      m: "log-dont-handle",
      bad: true,
    },
    {
      t: "线上开启海量调试日志又从不清理，成本和噪音一起涨",
      m: "log-dont-noise",
      bad: true,
    },
  ],
  scenes: [
    "Vercel Function Logs",
    "按 request id 追踪请求",
    "查看 500 错误堆栈",
    "监控错误率与响应耗时",
  ],
  sceneUI: [
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>函数日志</span><b>查看一次请求发生了什么</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-code"><span>12:08:31 INFO  req_8fa2</span><span>POST /api/orders</span><span>order created · 201 · 184ms</span></div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>请求追踪</span><b>用同一个 request id 串起多步</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-code"><span>req_8fa2 · request received</span><span>req_8fa2 · payment checked</span><span>req_8fa2 · order saved</span><span>req_8fa2 · response 201</span></div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>500 错误</span><b>用户看到简短提示，日志保留细节</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box "><small>页面</small><b>暂时无法保存，请重试</b></span><span class="foundation-box red"><small>日志</small><b>DB timeout · stack line 42</b></span></div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>运行监控</span><b>从日志汇总错误率和耗时</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box "><small>请求量</small><b>12.4k</b></span><span class="foundation-box orange"><small>P95 延迟</small><b>820ms</b></span><span class="foundation-box red"><small>错误率</small><b>8.2%</b></span><span class="foundation-box green"><small>告警</small><b>已通知</b></span></div></div>\n  \n</div>',
  ],
  anatomy: {
    demo: '<div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;font-size:12px"><span class="ap mk-tag gray" data-ap="meta">12:08:31 · INFO</span><span class="ap mk-tag blue" data-ap="request">req_8fa2</span><span class="ap mk-tag green" data-ap="event">order created · 184ms</span></div>',
    parts: [
      {
        key: "meta",
        cn: "时间与级别",
        en: "Time & Level",
        desc: "说明何时发生、是普通信息、警告还是错误",
        desc_en: "Indicates when it occurred, whether it was a general message, warning, or error",
      },
      {
        key: "request",
        cn: "请求编号",
        en: "Request ID",
        desc: "把同一次请求产生的多行日志串在一起，方便跨步骤追踪",
        desc_en:
          "String together multiple lines of logs generated by the same request to facilitate cross-step tracking",
      },
      {
        key: "event",
        cn: "事件与上下文",
        en: "Event",
        desc: "记录动作、结果、耗时和必要标识，但不写密码、Token 或完整个人资料",
        desc_en:
          "Record actions, results, time taken and necessary identification, but do not write passwords, tokens or complete personal information",
      },
    ],
    demo_en:
      '<div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;font-size:12px"><span class="ap mk-tag gray" data-ap="meta">12:08:31 · INFO</span><span class="ap mk-tag blue" data-ap="request">req_8fa2</span><span class="ap mk-tag green" data-ap="event">order created · 184ms</span></div>',
  },
  variants: [
    {
      cn: "INFO",
      en: "INFO",
      demo: '<span class="mk-tag green">请求完成 · 201</span>',
      when: "记录正常的关键业务动作",
      when_en: "Record important successful business actions.",
      demo_en: '<span class="mk-tag green">Request completed · 201</span>',
    },
    {
      cn: "WARN",
      en: "WARN",
      demo: '<span class="mk-tag orange">重试第 2 次</span>',
      when: "暂未失败，但需要关注",
      when_en: "Something recovered but deserves attention.",
      demo_en: '<span class="mk-tag orange">Retry 2nd time</span>',
    },
    {
      cn: "ERROR",
      en: "ERROR",
      demo: '<span class="mk-tag red">数据库连接失败</span>',
      when: "请求失败，需要定位和告警",
      when_en: "A failed request requiring diagnosis or alerting.",
      demo_en: '<span class="mk-tag red">Database connection failed</span>',
    },
  ],
  en: {
    demo: '<div class="server-log-mini"><div class="server-log-mini-head"><b>Server log</b><code>req_8fa2</code></div><div class="server-log-mini-lines"><span><i>12:08:31</i><b>Request received</b><code>POST /api/orders</code></span><span><i>12:08:31</i><b>Order written</b><code>order=o_91</code></span><span class="ok"><i>184ms</i><b>Response sent</b><code>201</code></span></div><small>One request id connects the whole request</small></div>',
    tagline: "Record what the server did so problems can be traced",
    desc: "Server logs capture requests, errors, background jobs, and important state changes. Useful logs include time, severity, and a request or job identifier. Avoid recording passwords, tokens, and unnecessary personal data, and connect related events so one failure can be followed across services.",
    use: [
      {
        t: "Investigate failed requests",
        m: "log-use-fields",
      },
      {
        t: "Monitor background jobs",
        m: "log-use-split",
      },
      {
        t: "Trace one request across several steps",
        m: "log-use-search",
      },
      {
        t: "Record important operational events",
        m: "log-use-alert",
      },
    ],
    dont: [
      {
        t: "Log passwords, tokens, or full private payloads",
        m: "log-dont-secret",
        bad: true,
      },
      {
        t: "Write only a generic message with no context",
        m: "log-dont-vague",
        bad: true,
      },
      {
        t: "Use console output as the only monitoring plan",
        m: "log-dont-handle",
        bad: true,
      },
      {
        t: "Keep unlimited logs without retention and access rules",
        m: "log-dont-noise",
        bad: true,
      },
    ],
    scenes: ["API error", "Deployment issue", "Background job", "Security event"],
    quote: "There's an error in production. Where can I see what happened on the server?",
    sceneUI: [
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Function log</span><b>See what happened in a request</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-code"><span>12:08:31 INFO req_8fa2</span><span>POST /api/orders</span><span>order created · 201 · 184ms</span></div></div>\n  \n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Request tracking</span><b>Use the same request id to string together multiple steps</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-code"><span>req_8fa2 · request received</span><span>req_8fa2 · payment checked</span><span>req_8fa2 · order saved</span><span>req_8fa2 · response 201</span></div></div>\n  \n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>500 error</span><b>Users see a brief prompt and the log retains details</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box "><small>Page</small><b> cannot be saved temporarily, please try again</b></span><span class="foundation-box red"><small>Log</small><b>DB timeout · stack line 42</b></span></div></div>\n  \n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Run monitoring</span><b>Collect error rate and time consumption from logs</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box "><small>Request volume</small><b>12.4k</b></span><span class="foundation-box orange"><small>P95 latency</small><b>820ms</b></span><span class="foundation-box red"><small>Error rate</small><b>8.2%</b></span><span class="foundation-box green"><small>Alarm</small><b>Notified</b></span></div></div>\n  \n</div>',
    ],
    variants: [
      {
        when: "Record important successful business actions.",
        demo: '<span class="mk-tag green">Request completed · 201</span>',
      },
      {
        when: "Something recovered but deserves attention.",
        demo: '<span class="mk-tag orange">Retry 2nd time</span>',
      },
      {
        when: "A failed request requiring diagnosis or alerting.",
        demo: '<span class="mk-tag red">Database connection failed</span>',
      },
    ],
  },
  sceneUI_en: [
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Function log</span><b>See what happened in a request</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-code"><span>12:08:31 INFO req_8fa2</span><span>POST /api/orders</span><span>order created · 201 · 184ms</span></div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Request tracking</span><b>Use the same request id to string together multiple steps</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-code"><span>req_8fa2 · request received</span><span>req_8fa2 · payment checked</span><span>req_8fa2 · order saved</span><span>req_8fa2 · response 201</span></div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>500 error</span><b>Users see a brief prompt and the log retains details</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box "><small>Page</small><b> cannot be saved temporarily, please try again</b></span><span class="foundation-box red"><small>Log</small><b>DB timeout · stack line 42</b></span></div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Run monitoring</span><b>Collect error rate and time consumption from logs</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box "><small>Request volume</small><b>12.4k</b></span><span class="foundation-box orange"><small>P95 latency</small><b>820ms</b></span><span class="foundation-box red"><small>Error rate</small><b>8.2%</b></span><span class="foundation-box green"><small>Alarm</small><b>Notified</b></span></div></div>\n  \n</div>',
  ],
  prerequisites: ["backend", "terminal"],
});
