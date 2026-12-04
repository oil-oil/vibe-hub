import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "websocket",
  name: "WebSocket",
  cn: "WebSocket",
  cat: "网络与地址",
  aliases: ["WebSocket", "长连接", "双向连接"],
  tagline: "建立连接后一直保持打开，双方可以随时互相发消息",
  desc: "聊天或协同编辑需要双方频繁交换消息时，WebSocket 建立连接后会一直保持打开，双方随时可以互发。它不是一条更长的 HTTP 请求；普通 HTTP 连接也可以复用。连接仍可能中断，需要按场景设计重连和状态恢复。",
  quote: "聊天室怎么实时收到别人的新消息？",
  references: [
    {
      title: "WebSocket 协议 (RFC 6455)",
      title_en: "RFC 6455: The WebSocket Protocol",
      source: "RFC Editor",
      url: "https://www.rfc-editor.org/rfc/rfc6455.html",
    },
    {
      title: "HTTP/2 (RFC 9113)",
      title_en: "RFC 9113: HTTP/2",
      source: "RFC Editor",
      url: "https://www.rfc-editor.org/rfc/rfc9113.html",
    },
  ],
  learning: {
    assumes: "用过聊天室或实时通知，或听说过长连接。",
    outcome: "在开发者工具里能区分一次请求是长连接还是一次性请求。",
  },
  distinctions: [
    {
      label: "普通 HTTP 请求",
      text: "一次请求和响应结束后，底层 HTTP 连接仍可以复用；WebSocket 建立连接后用同一连接双向交换消息。",
    },
    {
      label: "流式响应",
      text: "流式响应是服务器单向持续推送；WebSocket 是双向的，客户端也可以随时发消息。",
    },
  ],
  lessonPractice: {
    title: "聊天室用“每秒问一次服务器有没有新消息”实现。会出现什么问题？",
    options: [
      {
        id: "poll-cost",
        label: "轮询大量空请求，消息要等下一轮",
        correct: true,
        feedback:
          "对。高频轮询会产生许多空请求，消息还要等下一轮才发现；WebSocket 可在连接可用时主动发送，但实际延迟仍受处理和网络影响。",
      },
      {
        id: "no-problem",
        label: "每秒查一次已经足够实时，没有问题",
        correct: false,
        feedback: "一条新消息可能要等接近一个轮询间隔才被发现，且绝大多数查询没有新消息。",
      },
      {
        id: "bigger-page",
        label: "页面不刷新时，普通请求也会自动收到新消息",
        correct: false,
        feedback: "普通请求要由页面发起；不主动查询就不会自动拿到新消息。问题在消息怎样到达。",
      },
    ],
    en: {
      title:
        "A chat room is implemented by asking the server every second whether there are new messages. What problem does this cause?",
      options: [
        {
          id: "poll-cost",
          label: "Polling creates many empty requests, and messages wait for the next check",
          correct: true,
          feedback:
            "Correct. High-frequency polling creates empty requests, and a new message waits for the next check; WebSocket can send proactively while connected, though processing and network delay still apply.",
        },
        {
          id: "no-problem",
          label: "Checking every second is real-time enough, no problem",
          correct: false,
          feedback:
            "A message may wait nearly one polling interval for the next check, and most checks find nothing.",
        },
        {
          id: "bigger-page",
          label: "A normal request keeps receiving new messages without refreshing the page",
          correct: false,
          feedback:
            "A normal request is initiated by the page; without asking again, it will not receive new messages. The issue is how messages arrive.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "聊天室现在每秒轮询新消息。请改用 WebSocket：连接建立后保持打开，新消息到达即推送。断线要自动重连；改完后在开发者工具的 Network 面板确认是长连接，并测试断网恢复后能继续收到消息。",
    en: {
      title: "You can say this to an AI Agent",
      text: "The chat room currently polls for new messages every second. Switch to WebSocket: keep the connection open after it is established and push messages as they arrive. Auto-reconnect on disconnection; afterward confirm it is a persistent connection in the Network panel and test that messages resume after a network recovery.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="ai-card-visual ai-card-websocket">\n    <div class="aic-ws-compare">\n      <span class="row poll"><b>每秒轮询</b><i>每秒问一次 · 大部分是空查询</i></span>\n      <span class="row ws on"><b>WebSocket</b><i>连接保持打开 · 双向随时互发</i></span>\n    </div>\n    <div class="aic-foot">频繁双向消息可考虑长连接；普通读取仍用普通请求</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "每秒轮询和 WebSocket 的连接方式对比",
      visualKind: "websocket",
    },
    {
      type: "plain-explanation",
      title: "两种方式的消息延迟从哪来",
      items: [
        {
          title: "轮询会等下一轮检查",
          text: "新消息可能要等下一轮才被发现；间隔越短，请求越多。",
        },
        {
          title: "WebSocket 可主动发送消息",
          text: "连接可让服务器主动发送消息；实际延迟仍受服务端处理、队列、网络和客户端渲染影响。",
        },
        {
          title: "双向都能发",
          text: "不只是服务器推：客户端也可以随时通过同一条连接发消息。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "WebSocket 不保证连接不断：网络切换、服务重启都会断开，需要自动重连。它适合“双方频繁互发”的实时场景；普通页面读取用普通请求即可，不必上长连接。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["streaming-response", "http", "timeout"],
    },
  ],
  en: {
    quote: "How does a chat room receive new messages in real time?",
    tagline:
      "A connection that stays open after setup, letting both sides send messages at any time",
    desc: "When live chat or collaborative editing needs frequent messages both ways, a WebSocket stays open after it is established and lets both sides send at any time. It is not simply a longer HTTP request; ordinary HTTP connections can also be reused. The connection can still drop, so reconnection and state recovery may be needed.",
    learning: {
      assumes: "You have used chat rooms or real-time notifications, or heard of long connections.",
      outcome: "In developer tools you can tell a persistent connection from a one-off request.",
    },
    distinctions: [
      {
        label: "Ordinary HTTP request",
        text: "An HTTP request and response form one message exchange, but the underlying connection can be reused; after its handshake, WebSocket exchanges messages in both directions.",
      },
      {
        label: "Streaming response",
        text: "Streaming is one-way server push; a WebSocket is bidirectional, so the client can send anytime too.",
      },
    ],
    lessonPractice: {
      title:
        "A chat room is implemented by asking the server every second whether there are new messages. What problem does this cause?",
      options: [
        {
          id: "poll-cost",
          label: "Polling creates many empty requests, and messages wait for the next check",
          correct: true,
          feedback:
            "Correct. High-frequency polling creates empty requests, and a new message waits for the next check; WebSocket can send proactively while connected, though processing and network delay still apply.",
        },
        {
          id: "no-problem",
          label: "Checking every second is real-time enough, no problem",
          correct: false,
          feedback:
            "A message may wait nearly one polling interval for the next check, and most checks find nothing.",
        },
        {
          id: "bigger-page",
          label: "A normal request keeps receiving new messages without refreshing the page",
          correct: false,
          feedback:
            "A normal request is initiated by the page; without asking again, it will not receive new messages. The issue is how messages arrive.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "The chat room currently polls for new messages every second. Switch to WebSocket: keep the connection open after it is established and push messages as they arrive. Auto-reconnect on disconnection; afterward confirm it is a persistent connection in the Network panel and test that messages resume after a network recovery.",
    },
    demo: '\n  <div class="ai-card-visual ai-card-websocket">\n    <div class="aic-ws-compare">\n      <span class="row poll"><b>Per-second polling</b><i>Ask every second · most replies empty</i></span>\n      <span class="row ws on"><b>WebSocket</b><i>Stays open · bidirectional anytime</i></span>\n    </div>\n    <div class="aic-foot">Use a persistent connection for frequent two-way messages; ordinary reads still use normal requests</div>\n  </div>',
    modules: [
      {
        type: "concept-visual",
        title: "Per-second polling versus WebSocket",
        visualKind: "websocket",
      },
      {
        type: "plain-explanation",
        title: "Where message delay comes from in each",
        items: [
          {
            title: "Polling waits for the next check",
            text: "A new message may wait for the next check; shorter intervals mean more requests.",
          },
          {
            title: "WebSocket can send proactively",
            text: "An open connection lets the server send proactively, but actual delay also depends on server work, queues, network, and client rendering.",
          },
          {
            title: "Both sides can send",
            text: "It is not just server push: the client can send anytime over the same connection.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "A WebSocket does not guarantee the connection never drops: network switches and server restarts disconnect it, so auto-reconnect is needed. It fits real-time scenarios with frequent two-way traffic; ordinary page reads work fine with ordinary requests.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["streaming-response", "http", "timeout"],
      },
    ],
  },
  prerequisites: ["http"],
});
