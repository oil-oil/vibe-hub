import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "streaming-response",
  name: "Streaming Response",
  cn: "流式响应",
  cat: "请求与输出",
  detailKind: "ai-concept",
  tagline: "流式响应是 AI 一边生成内容，界面一边逐段显示内容的方式。",
  desc: "例如，聊天回答会像打字一样逐段出现。首段更早可见不代表整份回答更早完成，总时长仍受后续生成和传输影响。",
  quote: "别让我干等，像打字机一样一个字一个字往外蹦。",
  lessonPractice: {
    title: "长回答要 20 秒完成，产品想让用户更早看到内容，但还要正确处理失败和结束。怎样设计？",
    options: [
      {
        id: "real-stream-with-states",
        label: "接收真实流并逐段渲染，明确生成中、完成、中断和重试状态",
        correct: true,
        feedback: "流式响应缩短首段等待，完整状态则防止把中断内容误认为最终答案。",
      },
      {
        id: "fake-typewriter-after-wait",
        label: "等完整回答返回后，再用打字机动画慢慢显示",
        correct: false,
        feedback: "用户仍等待了全部生成时间，只是把已完成内容延迟播放，并没有更早获得结果。",
      },
      {
        id: "first-token-means-finished",
        label: "出现第一个字就标记任务完成，后续内容在后台随缘追加",
        correct: false,
        feedback: "首段可见不代表回答结束，过早完成会破坏复制、保存和错误处理。",
      },
    ],
    en: {
      title:
        "A long answer takes 20 seconds, and the product wants earlier visible content while handling failure and completion correctly. How should it work?",
      options: [
        {
          id: "real-stream-with-states",
          label:
            "Render a real stream incrementally with generating, complete, interrupted, and retry states",
          correct: true,
          feedback:
            "Streaming reduces time to first content, while explicit states keep interrupted output from looking final.",
        },
        {
          id: "fake-typewriter-after-wait",
          label: "Wait for the complete answer, then reveal it slowly with a typewriter animation",
          correct: false,
          feedback:
            "Users still wait for full generation and then receive an artificial delay rather than earlier content.",
        },
        {
          id: "first-token-means-finished",
          label:
            "Mark the task complete at the first character and append later content in the background",
          correct: false,
          feedback:
            "First content is not completion, and premature state breaks copying, saving, and error handling.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请接入真实流式响应，逐段更新同一条消息，并区分连接中、生成中、完成、中断和重试。首段出现不能标记完成；中断时保留已生成内容并说明状态，支持用户停止生成。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Use the real response stream to update one message incrementally and distinguish connecting, generating, complete, interrupted, and retry states. First content is not completion; preserve partial output on interruption and allow stop.",
    },
  },
  aliases: ["Streaming", "流式输出"],
  references: [
    {
      title: "流式响应指南",
      title_en: "Streaming API responses",
      source: "OpenAI",
      url: "https://developers.openai.com/api/docs/guides/streaming-responses",
    },
  ],
  learning: {
    assumes: "见过聊天回答逐字或逐段出现。",
    outcome: "能判断首段出现得快，与完整回答总时长是两回事。",
  },
  demo: '\n  <div class="ai-card-visual ai-card-streaming">\n    <div class="aic-stream-events"><small>响应事件</small><span>“这个”</span><span>“按钮”</span><span>“可以…”</span><i>•••</i></div>\n    <div class="aic-stream-bubble"><small>界面持续追加</small><b>这个按钮可以<span class="cursor"></span></b></div>\n    <div class="aic-foot">首段已可见 · 完整回答仍在生成</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "同一段回答怎样从事件片段变成聊天气泡",
      visualKind: "streaming-response",
    },
    {
      type: "plain-explanation",
      title: "事件片段怎样组成完整回答",
      items: [
        {
          title: "片段抵达",
          text: "服务连续发来文字或状态事件，单个片段不一定是完整的一个词。",
        },
        {
          title: "界面追加",
          text: "产品按顺序把每个文字片段接在已有内容后面。",
        },
        {
          title: "等待仍在继续",
          text: "首段先出现能减轻等待感，但总时长仍取决于后续生成和传输。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "流式展示主要让内容更早可见，不会自动让模型更快完成整段回答。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["response-speed", "structured-output", "agent-loop"],
    },
  ],
  en: {
    quote:
      "Show the answer as it comes in, like someone typing, instead of making me wait for the whole thing.",
    tagline: "A response sent and displayed in consecutive pieces as it is generated",
    desc: "A chat answer can appear as if it is typing. An early first piece makes waiting feel shorter, but the full answer can still take time to generate and transmit.",
    demo: '\n  <div class="ai-card-visual ai-card-streaming">\n    <div class="aic-stream-events"><small>Response events</small><span>“This”</span><span>“button”</span><span>“can…”</span><i>•••</i></div>\n    <div class="aic-stream-bubble"><small>Interface keeps appending</small><b>This button can<span class="cursor"></span></b></div>\n    <div class="aic-foot">First piece visible · full answer still generating</div>\n  </div>',
    learning: {
      assumes: "You have watched a chat answer appear word by word or in pieces.",
      outcome: "You can distinguish a fast first piece from the total time to finish an answer.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How response pieces become one chat bubble",
        visualKind: "streaming-response",
      },
      {
        type: "plain-explanation",
        title: "How events form a complete response",
        items: [
          {
            title: "Pieces arrive",
            text: "The server sends text or status events; one piece may not be a complete word.",
          },
          {
            title: "The interface appends them",
            text: "The product adds each text piece in order to the existing content.",
          },
          {
            title: "Generation continues",
            text: "Early content reduces perceived waiting, but total time still depends on the rest.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Streaming makes content visible sooner; it does not automatically make the model finish the whole response faster.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["response-speed", "structured-output", "agent-loop"],
      },
    ],
  },
  prerequisites: ["http", "token"],
});
