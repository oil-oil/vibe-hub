import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "ai-hallucination",
  name: "AI Hallucination",
  cn: "AI 幻觉",
  cat: "AI 基础",
  quote:
    "这份 AI 旅行攻略写得很肯定，但景点开放时间我不敢直接信。先帮我联网查官网或官方预约页，把来源链接和更新时间一起给我。",
  tagline: "AI 幻觉是模型生成看似可信、但不准确、无依据或虚构的信息。",
  desc: "例如 AI 可能编造景点开放时间、不存在的链接、过期规则，或项目里没有的函数；流畅语气不能当作证据。涉及会变化的外部事实时，可以让 Agent 联网调研，但结论仍要回到官方或原始来源、工具结果、测试和真人判断。",
  references: [
    {
      title: "为什么语言模型会产生幻觉",
      title_en: "Why language models hallucinate",
      source: "OpenAI",
      url: "https://openai.com/index/why-language-models-hallucinate/",
    },
  ],
  learning: {
    assumes: "看过 AI 给出完整但没有出处的攻略、说明或答案。",
    outcome: "能判断何时需要联网调研，并为会影响实际安排的事实找到可核验的一手来源。",
  },
  lessonPractice: {
    title: "AI 说“城市博物馆周一开放到 22:00”，还把它排进了晚间行程。哪种做法最合适？",
    options: [
      {
        id: "check-sources",
        label: "联网查看博物馆官网、官方预约页和当天场次，核对日期后再决定是否保留这项行程",
        correct: true,
        feedback:
          "对。开放时间可以从带日期的一手来源直接核验，搜索摘要和 AI 的详细描述都不能替代官方信息。",
      },
      {
        id: "trust-detail",
        label: "攻略写得很具体，还有具体时间，所以直接照着去",
        correct: false,
        feedback: "具体时间让说法更像真的，却不能证明它准确；到现场才发现闭馆会直接打乱行程。",
      },
      {
        id: "ask-again",
        label: "继续问同一个 AI 它是否确定，不查看其他来源",
        correct: false,
        feedback: "同一模型重复确认不是独立证据，应回到官网、官方预约页或场馆公告。",
      },
    ],
    en: {
      title:
        "AI says the city museum is open until 10 PM on Monday and puts it in the evening itinerary. What is the best action?",
      options: [
        {
          id: "check-sources",
          label:
            "Research the museum's official website, official reservation page, and daily sessions online, then check the date before keeping it in the itinerary",
          correct: true,
          feedback:
            "Correct. Dated primary sources can verify opening hours directly; a search summary or detailed AI wording cannot replace official information.",
        },
        {
          id: "trust-detail",
          label: "Follow the guide because it includes a specific time",
          correct: false,
          feedback:
            "A precise time makes the claim sound real but does not prove accuracy. Arriving to find it closed would disrupt the trip.",
        },
        {
          id: "ask-again",
          label: "Keep asking the same AI if it is sure without checking another source",
          correct: false,
          feedback:
            "Repeated confirmation from the same model is not independent evidence. Return to the official site, official reservation page, or venue notice.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "这份 AI 旅行攻略要给家人使用。请联网逐项核对景点开放时间和预约要求，优先查看官网、官方公告或官方预约页，并附上来源链接、发布日期或更新时间。只有搜索摘要、二手转载或找不到原始来源的内容，先标为不确定，不要补造链接。核对后删掉闭馆或无法预约的安排。",
    en: {
      title: "You can say this to an AI Agent",
      text: "My family will use this AI-generated travel guide. Research every venue's opening hours and reservation rules online, prioritizing official websites, announcements, or reservation pages. Include the source link and publication or update date. Mark claims supported only by search summaries, secondary reposts, or no original source as uncertain, and do not invent links. Remove closed or unavailable visits after checking.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="ai-card-visual ai-card-hallucination">\n    <div class="aic-hall-claim"><small>AI 攻略</small><b>博物馆周一开放到 22:00</b><i>?</i></div>\n    <div class="aic-hall-verify"><span class="source"><small>官网 · 7 月 28 日</small><b>周一闭馆</b></span><em>核验</em><span class="fix"><small>改正行程</small><b>移出周一晚间</b></span></div>\n    <div class="aic-foot">流畅语气 ≠ 事实证据</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "AI 写进攻略的开放时间怎样被核验",
      visualKind: "ai-hallucination",
    },
    {
      type: "plain-explanation",
      title: "旅行攻略里的事实怎样核验",
      items: [
        {
          title: "模型会生成，不会天然取证",
          text: "模型擅长根据模式组织语言，却可能在缺少上下文、资料过期或问题没有唯一答案时补出貌似合理的细节。",
        },
        {
          title: "联网调研要落到一手信源",
          text: "遇到开放时间、政策或价格等会变化的外部事实，可以让 Agent 联网调研；但要打开官网、官方公告或原始文件，核对发布日期、适用对象和多个来源是否一致。只有搜索摘要或二手转载时，结论仍应标为不确定。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "AI 幻觉不等于每个错误都来自 AI，也不等于联网后必然正确。工具和检索结果仍可能过期、无关或被误读；高风险决定需要检查原始来源和适用范围。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["chat-ui", "state"],
    },
  ],
  en: {
    quote:
      "This AI travel guide sounds confident, but I do not want to trust the opening hours. Research the official website or reservation page online and include the source link and update date.",
    tagline:
      "An AI hallucination is information a model generates that looks credible but is inaccurate, unsupported, or invented.",
    desc: "An AI can invent venue hours, a nonexistent link, an outdated rule, or a function that is not in a project. Fluent wording is not evidence. An Agent can research changing external facts online, but conclusions still need official or original sources, tool results, tests, and human judgment.",
    learning: {
      assumes: "You have seen AI provide a complete guide, explanation, or answer with no source.",
      outcome:
        "You can decide when online research is needed and find verifiable primary sources for facts that affect a real plan.",
    },
    lessonPractice: {
      title:
        "AI says the city museum is open until 10 PM on Monday and puts it in the evening itinerary. What is the best action?",
      options: [
        {
          id: "check-sources",
          label:
            "Research the museum's official website, official reservation page, and daily sessions online, then check the date before keeping it in the itinerary",
          correct: true,
          feedback:
            "Correct. Dated primary sources can verify opening hours directly; a search summary or detailed AI wording cannot replace official information.",
        },
        {
          id: "trust-detail",
          label: "Follow the guide because it includes a specific time",
          correct: false,
          feedback:
            "A precise time makes the claim sound real but does not prove accuracy. Arriving to find it closed would disrupt the trip.",
        },
        {
          id: "ask-again",
          label: "Keep asking the same AI if it is sure without checking another source",
          correct: false,
          feedback:
            "Repeated confirmation from the same model is not independent evidence. Return to the official site, official reservation page, or venue notice.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "My family will use this AI-generated travel guide. Research every venue's opening hours and reservation rules online, prioritizing official websites, announcements, or reservation pages. Include the source link and publication or update date. Mark claims supported only by search summaries, secondary reposts, or no original source as uncertain, and do not invent links. Remove closed or unavailable visits after checking.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How an opening time in an AI guide gets verified",
        visualKind: "ai-hallucination",
      },
      {
        type: "plain-explanation",
        title: "How to verify facts in a travel guide",
        items: [
          {
            title: "A model generates; it does not inherently collect evidence",
            text: "A model is good at organizing language from patterns, but can fill gaps with plausible details when context is missing, material is outdated, or no single answer exists.",
          },
          {
            title: "Online research must lead to primary sources",
            text: "For changing external facts such as opening hours, policies, or prices, an Agent can research online. Open the official site, announcement, or original file, then check publication date, applicability, and whether independent sources agree. A search summary or secondary repost alone leaves the claim uncertain.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "An AI hallucination is not the source of every mistake, and connecting to the web does not guarantee correctness. Tool and search results can still be outdated, irrelevant, or misread; high-stakes decisions require original sources and applicability checks.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["chat-ui", "state"],
      },
    ],
    demo: '\n  <div class="ai-card-visual ai-card-hallucination">\n    <div class="aic-hall-claim"><small>AI guide</small><b>Museum open Monday until 10 PM</b><i>?</i></div>\n    <div class="aic-hall-verify"><span class="source"><small>Official site · Jul 28</small><b>Closed Monday</b></span><em>Verify</em><span class="fix"><small>Fixed itinerary</small><b>Remove Monday evening</b></span></div>\n    <div class="aic-foot">Confident wording ≠ factual evidence</div>\n  </div>',
  },
  aliases: ["模型幻觉", "Hallucination", "AI 编造"],
  prerequisites: ["ai-basics"],
});
