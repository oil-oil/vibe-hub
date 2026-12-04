import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "chat-ui",
  name: "Chat UI",
  cn: "聊天界面",
  cat: "内容展示",
  quote: "把这个聊天窗口补全消息列表、输入区、发送中和失败重试，别把错误藏起来。",
  tagline: "聊天界面是组织消息列表、输入区和对话反馈状态的交互界面。",
  desc: "例如用户发送一条问题后，界面应把自己的消息放入列表，显示等待或流式输出，并在失败时保留可理解的错误和重试入口；客服聊天和 AI 对话都需要这些界面能力。它是用户看见和操作的壳，不等于里面连接的模型或客服系统。",
  references: [
    {
      title: "Web Content Accessibility Guidelines (WCAG) 2.2",
      title_en: "Web Content Accessibility Guidelines (WCAG) 2.2",
      source: "W3C",
      url: "https://www.w3.org/TR/WCAG22/",
    },
  ],
  learning: {
    assumes: "使用过客服聊天、团队消息或 AI 对话产品。",
    outcome:
      "能检查一个聊天任务是否让用户看见发送、等待、回复和失败，并把界面问题与模型回答质量区分开。",
  },
  lessonPractice: {
    title: "用户发送消息后断网了。聊天界面应该怎样反馈？",
    options: [
      {
        id: "keep-retry",
        label: "保留消息，显示发送失败，并提供重试或编辑",
        correct: true,
        feedback: "对。用户既知道发生了什么，也不会丢掉刚写的内容，还能完成下一步。",
      },
      {
        id: "vanish",
        label: "保留消息但不标失败，等联网后在后台静默重发",
        correct: false,
        feedback:
          "静默重发保住了内容，却让用户不知道消息是否送达、何时会发送，也无法决定修改或取消。",
      },
      {
        id: "fake-reply",
        label: "先把消息标成已发送，再在后台持续重试直到成功",
        correct: false,
        feedback: "这制造了错误状态，不能让界面文案代替真实传输结果。",
      },
    ],
    en: {
      title:
        "A user sends a message and the network disconnects. What chat-interface feedback fits best?",
      options: [
        {
          id: "keep-retry",
          label:
            "Keep the unsent message, clearly show sending failed, and offer retry or edit-and-send-again",
          correct: true,
          feedback:
            "Correct. The person knows what happened, does not lose the text, and has a usable next step.",
        },
        {
          id: "vanish",
          label: "Delete the message so the chat list looks cleaner",
          correct: false,
          feedback:
            "The person cannot know whether it was delivered and may lose text that is hard to recreate.",
        },
        {
          id: "fake-reply",
          label: "Show a successful reply first and handle it when the network returns",
          correct: false,
          feedback:
            "That fabricates state; interface wording cannot replace an actual delivery result.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请完善这个 Chat UI：消息列表要区分双方消息，输入区发送后显示等待，失败时保留原消息并提供重试。不要改模型提示词或回答内容；改完后实际测试发送成功、等待和断网失败三种状态。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Complete this Chat UI: distinguish both sides in the message list, show pending after sending from the input area, and keep the original message with retry on failure. Do not alter the model prompt or response content. Test successful send, pending, and offline failure states afterward.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="foundation-card-visual fc-chat">\n    <div class="fc-chat-head"><b>项目助手</b><small>在线</small></div>\n    <div class="fc-chat-messages"><p class="user">帮我安排两天周末旅行</p><p class="assistant">正在读取收藏地点…</p><p class="error">网络中断 · 回答未完成</p></div>\n    <div class="fc-chat-input"><span>输入内容仍然保留</span><button>重试</button></div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "发送一条消息后，聊天界面需要呈现哪些状态",
      visualKind: "chat-ui",
    },
    {
      type: "plain-explanation",
      title: "聊天界面负责用户看得见的对话过程",
      items: [
        {
          title: "消息列表保存上下文",
          text: "用户和对方的消息需要按时间和角色清楚区分，长对话还要保持可滚动、可读，并让新消息出现时不打断正在阅读的人。",
        },
        {
          title: "输入和反馈不能缺席",
          text: "发送后要让用户知道请求正在处理；网络失败、内容无法发送或回复被中断时，应显示具体状态和合适的下一步。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "Chat UI 不是大语言模型、客服人员或消息传输协议。界面做得流畅不能证明回答准确；模型回复正确也不能替代发送状态、错误反馈和键盘可用性。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["streaming-response", "state"],
    },
  ],
  en: {
    quote:
      "Complete this chat window with a message list, input area, sending state, and retry on failure—do not hide errors.",
    tagline:
      "A chat UI is the interactive interface that organizes a message list, input area, and conversation feedback states.",
    desc: "After someone sends a question, the interface should add their message to the list, show waiting or streamed output, and provide an understandable error and retry path on failure. Customer support chat and AI chat both need these interface capabilities. It is the shell people see and use, not the model or support system behind it.",
    learning: {
      assumes:
        "You have used customer-support chat, team messaging, or an AI conversation product.",
      outcome:
        "You can check whether a chat task shows send, pending, reply, and failure, and separate interface problems from model-answer quality.",
    },
    lessonPractice: {
      title:
        "A user sends a message and the network disconnects. What chat-interface feedback fits best?",
      options: [
        {
          id: "keep-retry",
          label:
            "Keep the unsent message, clearly show sending failed, and offer retry or edit-and-send-again",
          correct: true,
          feedback:
            "Correct. The person knows what happened, does not lose the text, and has a usable next step.",
        },
        {
          id: "vanish",
          label: "Delete the message so the chat list looks cleaner",
          correct: false,
          feedback:
            "The person cannot know whether it was delivered and may lose text that is hard to recreate.",
        },
        {
          id: "fake-reply",
          label: "Show a successful reply first and handle it when the network returns",
          correct: false,
          feedback:
            "That fabricates state; interface wording cannot replace an actual delivery result.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Complete this Chat UI: distinguish both sides in the message list, show pending after sending from the input area, and keep the original message with retry on failure. Do not alter the model prompt or response content. Test successful send, pending, and offline failure states afterward.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Which states a chat UI must show after one message is sent",
        visualKind: "chat-ui",
      },
      {
        type: "plain-explanation",
        title: "What the chat interface owns in a conversation",
        items: [
          {
            title: "The message list keeps context",
            text: "Messages from each role need clear order and distinction. A long conversation must remain scrollable and readable, and new messages should not interrupt someone reading earlier content.",
          },
          {
            title: "Input and feedback cannot disappear",
            text: "After send, people need to know work is in progress. Network failures, unsendable content, and interrupted replies require a specific state and a useful next action.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "A chat UI is not a language model, a support person, or a messaging protocol. A smooth interface cannot prove an answer is correct; a correct model answer cannot replace sending state, error feedback, and keyboard usability.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["streaming-response", "state"],
      },
    ],
    demo: '\n  <div class="foundation-card-visual fc-chat">\n    <div class="fc-chat-head"><b>Project assistant</b><small>Online</small></div>\n    <div class="fc-chat-messages"><p class="user">Plan a two-day weekend trip</p><p class="assistant">Reading saved places…</p><p class="error">Network failed · answer incomplete</p></div>\n    <div class="fc-chat-input"><span>Your message is still here</span><button>Retry</button></div>\n  </div>',
  },
  aliases: ["聊天 UI", "聊天窗口", "Chat Interface"],
  prerequisites: ["input", "streaming-response"],
});
