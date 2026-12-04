import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "context-window",
  name: "Context Window",
  cn: "上下文窗口",
  cat: "上下文",
  detailKind: "ai-concept",
  tagline: "上下文窗口是 AI 一次回答时能够同时参考的资料和回答内容的总量上限。",
  desc: "例如聊了很久后再说“按最初要求修改”，最早的要求可能没有被这次回答带上，结果就会偏离。它能参考的内容有上限，资料更多也不代表资料更相关。",
  quote: "聊着聊着 AI 把开头说的忘了，是不是它有记性上限？",
  aliases: ["上下文长度", "Context Length"],
  references: [
    {
      title: "对话状态与上下文",
      title_en: "Conversation state",
      source: "OpenAI",
      url: "https://developers.openai.com/api/docs/guides/conversation-state",
    },
  ],
  learning: {
    assumes: "曾在聊天里粘贴过长文本、上传过文件或连续追问。",
    outcome: "能判断哪些消息和文件会挤占一次回答可用的空间。",
  },
  lessonPractice: {
    title: "Agent 开始遗漏刚补充的要求，回答也常在结尾被截断。准备继续同一任务前，先怎么处理？",
    options: [
      {
        id: "remove-noise",
        label: "梳理当前任务必需的规则、资料和近期决定，摘要旧内容并预留回答空间",
        correct: true,
        feedback: "对。上下文要优先保留当前任务需要的信息；旧内容可浓缩，但仍要给回答留出空间。",
      },
      {
        id: "remove-output",
        label: "保留所有输入，把给回答预留的空间压到最小",
        correct: false,
        feedback: "输入都放进去却没有足够输出空间，模型仍可能无法完成回答。",
      },
      {
        id: "paste-more",
        label: "再发一条消息，把剩余资料继续贴进去",
        correct: false,
        feedback: "新消息也会占用上下文。没有先筛掉无关内容，只会让空间更紧张。",
      },
    ],
    en: {
      title:
        "An Agent starts missing newly added requirements and replies often cut off. Before continuing the same task, what should you do first?",
      options: [
        {
          id: "remove-noise",
          label:
            "Identify the rules, material, and recent decisions the task needs, summarize older content, and reserve answer space",
          correct: true,
          feedback:
            "Correct. Prioritize material the current task needs, compress older content, and leave room for a response.",
        },
        {
          id: "remove-output",
          label: "Keep every input and reduce the response reserve as much as possible",
          correct: false,
          feedback:
            "Without enough response space, the model may still be unable to complete the answer.",
        },
        {
          id: "paste-more",
          label: "Send another message and paste the remaining material there",
          correct: false,
          feedback:
            "The new message also consumes context. Adding more without removing noise makes the limit worse.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "继续这个任务前，请先列出当前必须保留的规则、文件和最近决定，并把较早内容压缩成一段可继续工作的摘要。先把这份摘要和建议排除的材料给我确认，再基于它继续，不要假设你能删除当前对话。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Before continuing this task, list the rules, files, and recent decisions that must remain, then compress older material into a short working brief. Show me that brief and the material you recommend excluding for confirmation before proceeding; do not assume you can delete the current conversation.",
    },
  },
  demo: '\n  <div class="ai-card-visual ai-card-window">\n    <div class="aic-window-label"><b>一次请求的上下文窗口</b><small>100%</small></div>\n    <div class="aic-window-bar"><span class="rules">规则</span><span class="history">历史</span><span class="files">文件</span><span class="answer">回答预留</span></div>\n    <div class="aic-window-out"><span>旧日志</span><span>重复文件</span><small>空间不够 → 取舍</small></div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "真实消息和文件怎样占满一次回答的空间",
      visualKind: "context-window",
    },
    {
      type: "plain-explanation",
      title: "上下文窗口的空间怎样被分配",
      items: [
        {
          title: "共享空间",
          text: "系统提示词、对话历史、文件和预留的回答空间共同共享同一个上下文窗口的总限额。",
        },
        {
          title: "输入与输出限制不同",
          text: "输入上下文和最大输出 Token 数是分开的（回答被截断通常是因为输出达到上限，不一定是窗口满了）。",
        },
        {
          title: "更大不代表更好",
          text: "窗口更大不意味着可以随意塞入资料——无关内容会稀释 AI 的注意力，导致偏离重点。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "窗口更大不代表该把所有资料都塞进去；无关内容也会分散重点。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["token", "context-engineering", "token-cost"],
    },
  ],
  en: {
    quote: "The AI forgets what I said at the start of a long chat. Does it have a memory limit?",
    tagline: "The total amount of input and output a model can process in one request",
    desc: "After a long chat, “follow the first requirement” can fail if that requirement was not included in the current request. More context capacity does not make every piece of information relevant.",
    demo: '\n  <div class="ai-card-visual ai-card-window">\n    <div class="aic-window-label"><b>One request context window</b><small>100%</small></div>\n    <div class="aic-window-bar"><span class="rules">Rules</span><span class="history">History</span><span class="files">Files</span><span class="answer">Answer reserve</span></div>\n    <div class="aic-window-out"><span>Old logs</span><span>Duplicate files</span><small>No room → choose</small></div>\n  </div>',
    learning: {
      assumes: "You have pasted long text, uploaded files, or asked several follow-up questions.",
      outcome: "You can identify which messages and files use space in a request’s context window.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "What fills the space for one answer?",
        visualKind: "context-window",
      },
      {
        type: "plain-explanation",
        title: "How context window space is allocated",
        items: [
          {
            title: "Shared space",
            text: "System prompts, conversation history, files, and response space all share the same total context window limit.",
          },
          {
            title: "Output truncation is separate",
            text: "Input context and max output tokens are separate (output truncation is usually due to reaching the output limit, not necessarily a full window).",
          },
          {
            title: "Bigger isn't always better",
            text: "A larger window doesn't mean you can cram everything in—irrelevant material dilutes the AI's attention and causes it to drift.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "A larger window does not mean you should include every file. Irrelevant material can bury the point.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["token", "context-engineering", "token-cost"],
      },
    ],
  },
  prerequisites: ["token"],
});
