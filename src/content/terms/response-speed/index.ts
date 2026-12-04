import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "response-speed",
  name: "TTFT / TPS",
  cn: "TTFT / TPS",
  cat: "性能与成本",
  detailKind: "ai-concept",
  tagline: "TTFT 和 TPS 分别表示 AI 出现第一段回答前的等待时间，以及之后每秒生成多少内容。",
  desc: "TTFT 是从发送问题到看到第一个字的等待时间，TPS 是开始回答后每秒出现多少文字片段。第一段出现得快，不代表整段回答一定很快，回答长度也会影响总时长。",
  quote: "为什么有的 AI 半天才出第一个字，有的秒回？",
  lessonPractice: {
    title: "模型 A 一秒出现首字但长回答生成很慢，模型 B 三秒开始却很快写完。应该怎样比较速度？",
    options: [
      {
        id: "measure-ttft-tps-total",
        label: "分别记录首段等待、生成后速度和完整回答总时长",
        correct: true,
        feedback: "TTFT、TPS 和总时长描述不同阶段，分开测才能解释两种体验差异。",
      },
      {
        id: "first-token-only",
        label: "只比较谁先出现第一个字，并据此认定整体速度更快",
        correct: false,
        feedback: "首段等待短不代表后续生成快，长回答的总完成时间可能反而更久。",
      },
      {
        id: "mix-network-and-generation",
        label: "把网络等待和生成速度合成一个 TPS 数字，不区分阶段",
        correct: false,
        feedback: "TPS 描述开始输出后的生成速率，混入前置等待会失去指标含义。",
      },
    ],
    en: {
      title:
        "Model A shows its first token in one second but generates slowly; Model B starts in three seconds and finishes quickly. How should speed be compared?",
      options: [
        {
          id: "measure-ttft-tps-total",
          label:
            "Measure time to first content, generation rate after start, and total completion separately",
          correct: true,
          feedback:
            "TTFT, TPS, and total time describe different phases and together explain the two experiences.",
        },
        {
          id: "first-token-only",
          label: "Compare only which model shows the first character and call it faster overall",
          correct: false,
          feedback:
            "Short first-content wait does not imply fast generation, and a long answer may finish later.",
        },
        {
          id: "mix-network-and-generation",
          label: "Combine network waiting and generation into one TPS number without phases",
          correct: false,
          feedback:
            "TPS describes output rate after generation starts, so including prior waiting removes its meaning.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请分别测量请求到首段的 TTFT、开始输出后的 TPS 和完整回答总时长，使用相同模型参数与回答目标。不要用“秒回”代替完整比较，并把网络、排队和生成阶段分开记录。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Measure TTFT, TPS after output begins, and total completion separately under the same model settings and answer target. Do not replace full comparison with feels instant, and record network, queue, and generation phases.",
    },
  },
  aliases: ["TTFT 与 TPS", "TTFT & TPS", "首 Token 延迟", "每秒 Token 数"],
  references: [
    {
      title: "延迟优化指南",
      title_en: "Latency optimization",
      source: "OpenAI",
      url: "https://developers.openai.com/api/docs/guides/latency-optimization",
    },
  ],
  learning: {
    assumes: "体验过聊天回答先等待、后逐段出现。",
    outcome: "能看懂一条时间线里的 TTFT、TPS 和总时长各在说明什么。",
  },
  demo: '\n  <div class="ai-card-visual ai-card-speed">\n    <div class="aic-speed-axis"><span class="send">发送</span><span class="wait"><b>1.2s</b><small>TTFT</small></span><span class="ticks"><i></i><i></i><i></i><i></i><i></i><small>32 TPS</small></span><span class="done">完成</span></div>\n    <div class="aic-speed-legend"><span>第一段前的等待</span><span>生成速度</span><span>总时长 4.8s</span></div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "同一条生成时间线，三种等待感从哪里来",
      visualKind: "response-speed",
    },
    {
      type: "plain-explanation",
      title: "首段等待、生成速度和总时长怎样区分",
      items: [
        {
          title: "先等 TTFT",
          text: "TTFT 是从点击发送到收到第一个 Token（文字片段）的时间。",
        },
        {
          title: "再看 TPS",
          text: "TPS 是第一个片段之后每秒生成多少 Token；这里不是每秒交易数。",
        },
        {
          title: "最后看总时长",
          text: "回答越长，即使开头很快，也可能需要更久才完整结束。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "TTFT 很短不代表完整回答很快；长回答还受生成速度和长度影响。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["streaming-response", "token", "token-cost"],
    },
  ],
  en: {
    quote:
      "Why do some AI tools take forever to show the first word while others answer right away?",
    tagline: "Measures of time to first output and of token generation speed after output begins",
    desc: "TTFT measures time from sending a request to receiving the first token. TPS measures tokens produced each second afterward. A quick first token does not guarantee a short total response time.",
    demo: '\n  <div class="ai-card-visual ai-card-speed">\n    <div class="aic-speed-axis"><span class="send">Send</span><span class="wait"><b>1.2s</b><small>TTFT</small></span><span class="ticks"><i></i><i></i><i></i><i></i><i></i><small>32 TPS</small></span><span class="done">Done</span></div>\n    <div class="aic-speed-legend"><span>Wait for first piece</span><span>Generation speed</span><span>Total 4.8s</span></div>\n  </div>',
    learning: {
      assumes: "You have experienced a chat answer that waits, then appears in pieces.",
      outcome: "You can read a timeline and separate TTFT, TPS, and total duration.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Where do three kinds of wait come from on one timeline?",
        visualKind: "response-speed",
      },
      {
        type: "plain-explanation",
        title: "Separate first output, speed, and total time",
        items: [
          {
            title: "Wait for TTFT",
            text: "TTFT runs from send to the first text token.",
          },
          {
            title: "Then watch TPS",
            text: "TPS is tokens per second after generation begins, not transactions per second.",
          },
          {
            title: "Then measure total time",
            text: "A longer answer can still take longer to finish even when it begins quickly.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "A short TTFT does not mean a fast full response; generation speed and output length still matter.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["streaming-response", "token", "token-cost"],
      },
    ],
  },
  prerequisites: ["streaming-response", "token"],
});
