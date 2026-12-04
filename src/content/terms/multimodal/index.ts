import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "multimodal",
  name: "Multimodal AI",
  cn: "多模态",
  cat: "AI 基础",
  detailKind: "ai-concept",
  tagline: "多模态 AI 能在同一个任务里结合文字、图片、音频或视频等不同形式的信息。",
  desc: "例如，把手机结账页的截图和“付款按钮为什么不见了”一起发给 AI，它可以把画面里的布局和文字里的问题放在一起判断。",
  quote: "能不能让 AI 不光看文字，还能看懂我发的截图？",
  aliases: ["多模态 AI", "多模态模型", "Multimodality"],
  references: [
    {
      title: "GPT-4o 系统卡",
      title_en: "GPT-4o System Card",
      source: "OpenAI",
      url: "https://openai.com/index/gpt-4o-system-card/",
    },
    {
      title: "GPT-4o 模型能力",
      title_en: "GPT-4o model capabilities",
      source: "OpenAI",
      url: "https://developers.openai.com/api/docs/models/gpt-4o",
    },
    {
      title: "Claude 视觉能力指南",
      title_en: "Claude vision guide",
      source: "Anthropic",
      url: "https://docs.anthropic.com/en/docs/build-with-claude/vision",
    },
  ],
  learning: {
    assumes: "向 AI 发过文字，也见过上传图片、文件或录音的入口。",
    outcome: "能分清输入模态和输出模态，并说明任务要交给 AI 哪些信息、结果仍需核对什么。",
  },
  lessonPractice: {
    title: "你想让 AI 判断手机结账页里的付款按钮为什么看不见，怎样做最合适？",
    options: [
      {
        id: "attach-and-scope",
        label:
          "附上当前截图，说明按钮本应出现的位置，请它区分画面能确认的线索和需要检查代码才能确认的原因",
        correct: true,
        feedback:
          "对。图片提供当前画面，文字说明问题和判断边界。模型先分析可见线索；原因还要由你，或获得项目工具权限的 Agent，在真实项目中验证。",
      },
      {
        id: "vague-text-only",
        label: "只说“页面有问题，帮我修一下”，不提供截图或具体表现",
        correct: false,
        feedback:
          "模型没有收到当前画面，也不知道哪里异常，只能猜测。多模态任务仍需要明确提供相关信息。",
      },
      {
        id: "assume-full-access",
        label: "只上传截图，并默认 AI 已经看见全部代码、隐藏状态和真实运行过程",
        correct: false,
        feedback: "截图只包含画面中的像素，不会自动带上源代码、设备状态或运行数据。",
      },
    ],
    en: {
      title:
        "You want AI to explain why the payment button is not visible on a mobile checkout page. What is the best approach?",
      options: [
        {
          id: "attach-and-scope",
          label:
            "Attach the current screenshot, say where the button should appear, and ask it to separate visible evidence from causes that require checking the code",
          correct: true,
          feedback:
            "Correct. The image supplies the current screen, while the text defines the question and its limits. The model can inspect visible clues first; you, or an agent with project-tool access, must then verify the cause in the real project.",
        },
        {
          id: "vague-text-only",
          label: "Only say “the page is broken, fix it” without a screenshot or a specific symptom",
          correct: false,
          feedback:
            "The model has neither the current screen nor a clear symptom, so it can only guess. A multimodal task still needs relevant information.",
        },
        {
          id: "assume-full-access",
          label:
            "Upload only the screenshot and assume the AI can now see all code, hidden state, and runtime behavior",
          correct: false,
          feedback:
            "A screenshot contains only visible pixels. It does not automatically include source code, device state, or runtime data.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "这张截图是手机上的结账页，付款按钮应该在底部，但现在看不见。先只根据截图告诉我你能确认的遮挡或布局线索，不能从画面确认的地方直接说不确定。然后再检查项目里的手机布局，找到原因后修改，并用同样的屏幕尺寸确认按钮能看到、能点击。",
    en: {
      title: "You can say this to an AI Agent",
      text: "This screenshot shows the checkout page on a phone. The payment button should be at the bottom, but it is not visible. First, use only the screenshot to identify any visible overlap or layout clues, and say when the image is not enough to confirm something. Then inspect the mobile layout in the project, fix the cause, and verify at the same screen size that the button is visible and clickable.",
    },
  },
  demo: '\n  <div class="ai-card-visual ai-card-multimodal">\n    <div class="aic-modal-sides"><section><small>输入</small><span>文字</span><span>截图</span><span>录音</span></section><div><i>✦</i><b>多模态模型</b><small>结合判断</small></div><section><small>输出</small><span>回答</span><span>标注图</span></section></div>\n    <div class="aic-foot">支持哪些输入与输出，要分别确认</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "输入模态和输出模态要分开看",
      visualKind: "multimodal",
    },
    {
      type: "plain-explanation",
      title: "不同模态分别负责什么",
      items: [
        {
          title: "模态就是信息形式",
          text: "文字、图片、音频和视频是常见模态，语音属于音频中的一种内容。多模态表示一个模型或系统能结合至少两种形式，不代表它一定支持全部形式。",
        },
        {
          title: "同一种模态可以出现在两边",
          text: "语音可以作为输入被转成文字，也可以作为输出把文字回答读出来。判断时要看它是交给 AI 的内容，还是 AI 返回的结果。",
        },
        {
          title: "能力要看具体模型和产品",
          text: "不同模型支持的输入、输出和文件类型不同，使用前要分别确认，不能从产品名称或一个上传按钮推断全部能力。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "界面能上传图片或音频，只能说明产品支持这种交互，不代表底层一定是原生多模态模型。无论内容由一个模型直接处理，还是由多个工具接力完成，识别和判断都可能出错，重要信息要回到原图、原音频或真实项目中核对。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["context-window", "structured-output", "tool-calling"],
    },
  ],
  en: {
    quote: "Can AI understand my screenshot too, not just the text I send it?",
    tagline: "AI that can combine information such as text, images, audio, or video in one task",
    desc: "Send a screenshot of a phone checkout page with the question “Why is the payment button missing?” and the AI can consider both the visible layout and your written question.",
    demo: '\n  <div class="ai-card-visual ai-card-multimodal">\n    <div class="aic-modal-sides"><section><small>Input</small><span>Text</span><span>Image</span><span>Audio</span></section><div><i>✦</i><b>Multimodal model</b><small>Combines signals</small></div><section><small>Output</small><span>Answer</span><span>Marked image</span></section></div>\n    <div class="aic-foot">Confirm supported inputs and outputs separately</div>\n  </div>',
    learning: {
      assumes:
        "You have sent text to AI and seen controls for uploading images, files, or recordings.",
      outcome:
        "You can separate input and output modes, decide what information to provide, and know what still needs verification.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Separate input modes from output modes",
        visualKind: "multimodal",
      },
      {
        type: "plain-explanation",
        title: "What different modes contribute",
        items: [
          {
            title: "A mode is a form of information",
            text: "Text, images, audio, and video are common modes. Support for one does not mean support for all.",
          },
          {
            title: "The same mode can be on either side",
            text: "Audio can be input for transcription or output that reads an answer aloud.",
          },
          {
            title: "Check the specific product",
            text: "Supported inputs, outputs, and file types vary by model and product.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "An upload control shows product interaction support, not necessarily a native multimodal model. Verify important results against the original source or real project.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["context-window", "structured-output", "tool-calling"],
      },
    ],
  },
  prerequisites: ["ai-basics"],
});
