import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "token",
  name: "Token",
  cn: "Token",
  cat: "上下文",
  detailKind: "ai-concept",
  tagline: "Token 是 AI 读取和生成文字、标点或代码时使用的计数单位。",
  desc: "同一句话在不同 AI 中可能被分成不同数量的小片段。输入和输出的片段数会影响一次能放多少内容、等待时间和费用；一个汉字不一定正好算一个 Token。",
  quote: "都说按 token 收费，token 到底是个啥？跟我打几个字什么关系？",
  lessonPractice: {
    title: "团队按“一个汉字等于一个 Token”估算上下文和费用，实际账单总是对不上。应该怎样估算？",
    options: [
      {
        id: "model-specific-usage",
        label: "按所用模型的实际分词和用量统计输入、输出与相关上下文",
        correct: true,
        feedback: "Token 划分随模型和内容变化，真实用量或对应分词工具比字符数规则可靠。",
      },
      {
        id: "one-character-one-token",
        label: "继续按每个汉字、字母和标点各算一个 Token",
        correct: false,
        feedback: "字符与 Token 不是固定一一对应，代码、中文和英文都可能被不同方式切分。",
      },
      {
        id: "count-output-only",
        label: "只统计 AI 最终回答，系统规则、历史和文件都不计入",
        correct: false,
        feedback: "模型读取的输入同样占用上下文和用量，不能只看屏幕上新增的回答。",
      },
    ],
    en: {
      title:
        "A team estimates context and cost with one Chinese character equals one token, but bills never match. How should usage be estimated?",
      options: [
        {
          id: "model-specific-usage",
          label:
            "Use the selected model's tokenizer or actual usage for input, output, and included context",
          correct: true,
          feedback:
            "Tokenization varies by model and content, so actual usage or the matching tokenizer is more reliable than character rules.",
        },
        {
          id: "one-character-one-token",
          label: "Keep counting each character, letter, and punctuation mark as one token",
          correct: false,
          feedback:
            "Characters and tokens are not one-to-one; code, Chinese, and English may all split differently.",
        },
        {
          id: "count-output-only",
          label: "Count only the final AI answer and ignore system rules, history, and files",
          correct: false,
          feedback:
            "Input read by the model also consumes context and usage, not only newly displayed output.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请按当前模型统计这次请求的输入、输出和缓存 Token，输入要包含系统规则、对话历史、文件与工具结果。不要用字符数直接换算；同时告诉我上下文占用和费用估算依据。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Report input, output, and cached tokens for the current model, including system rules, history, files, and tool results in input. Do not convert directly from character count; explain context usage and the cost basis.",
    },
  },
  aliases: ["词元", "文本令牌"],
  references: [
    {
      title: "计算 Token",
      title_en: "Counting tokens",
      source: "OpenAI",
      url: "https://developers.openai.com/api/docs/guides/token-counting",
    },
  ],
  learning: {
    assumes: "看过聊天产品里的输入框和长回答。",
    outcome: "能看懂 Token 是文本片段，而不是固定等于一个字或一个词。",
  },
  demo: '\n  <div class="ai-card-visual ai-card-token">\n    <div class="aic-token-text">“帮我改 login 按钮”</div>\n    <div class="aic-token-pieces"><span>帮</span><span>我</span><span>改</span><span> login</span><span> 按钮</span></div>\n    <div class="aic-token-count"><span><small>输入</small><b>5 tokens</b></span><i>＋</i><span><small>输出</small><b>逐片生成</b></span></div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "一句中英混合的短句怎样被切成 Token",
      visualKind: "token",
    },
    {
      type: "plain-explanation",
      title: "文字怎样变成模型处理的片段",
      items: [
        {
          title: "文字按规则切成片段",
          text: "“帮我改 login 按钮”会按模型规则切成若干文字、符号或代码片段。英文通常一词一 Token，中文一字约 1.5 到 2 个 Token。",
        },
        {
          title: "逐片生成，输入输出都计费",
          text: "模型读取输入片段，并一个片段接一个片段地生成回答。送进去的提示词和模型吐出的回答都会计入用量。",
        },
        {
          title: "精简文件保护预算与回答质量",
          text: "一个网页源码约 2000-5000 Token；若让 AI 一次读完整目录可能消耗数万 Token。只发送相关文件能节省成本并避免信息稀释。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "一个汉字不保证就是一个 Token；准确数量要按具体模型的切分规则计算。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["context-window", "token-cost", "response-speed"],
    },
  ],
  en: {
    quote:
      "Everyone says AI pricing is based on tokens. What is a token, and how does it relate to what I type?",
    tagline: "A small piece of text or code that a model reads and writes",
    desc: "Models split text, punctuation, and code into tokens using their own rules. Input and output token counts affect available context, wait time, and cost; a token is not always one word or one character.",
    demo: '\n  <div class="ai-card-visual ai-card-token">\n    <div class="aic-token-text">“Fix the login button”</div>\n    <div class="aic-token-pieces"><span>Fix</span><span> the</span><span> login</span><span> button</span></div>\n    <div class="aic-token-count"><span><small>Input</small><b>4 tokens</b></span><i>＋</i><span><small>Output</small><b>Generated piecewise</b></span></div>\n  </div>',
    learning: {
      assumes: "You have seen a chat input and a long answer.",
      outcome:
        "You can recognize a token as a model-specific text piece rather than a fixed word or character.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How a mixed-language sentence becomes tokens",
        visualKind: "token",
      },
      {
        type: "plain-explanation",
        title: "How text becomes pieces a model processes",
        items: [
          {
            title: "Split into rule-based pieces",
            text: "The model breaks sentences into tokens using its tokenizer. English is roughly 1 token per word; Chinese is around 1.5–2 tokens per character.",
          },
          {
            title: "Generated piecewise, counted both ways",
            text: "It reads input pieces and generates output pieces one at a time. Both your prompt and the generated response count toward token usage.",
          },
          {
            title: "Keep files relevant to protect quality and budget",
            text: "A webpage's source is roughly 2,000–5,000 tokens. Sending only relevant files instead of entire projects saves cost and avoids diluting model focus.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "One Chinese character is not guaranteed to be one token. Use the target model’s tokenizer for an exact count.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["context-window", "token-cost", "response-speed"],
      },
    ],
  },
  prerequisites: ["ai-basics"],
});
