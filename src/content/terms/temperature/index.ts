import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "temperature",
  name: "Temperature",
  cn: "温度",
  cat: "请求与输出",
  aliases: ["Temperature", "随机性参数"],
  tagline: "在支持该设置的生成接口中，调节采样输出随机程度的参数",
  desc: "让 AI 为待办应用想宣传语时，温度较高通常会带来更多样的措辞；写固定格式的回复时，较低设置可能减少变化。它不能锁定逐字相同的结果，支持范围也会因模型和接口不同。",
  quote: "同一个问题问几次，AI 给的句子为什么会变？",
  learning: {
    assumes: "见过同一条请求多次运行却得到不同表达。",
    outcome: "能按任务选择较低或较高的随机程度，并知道它不能保证固定格式。",
  },
  distinctions: [
    {
      label: "最大输出长度",
      text: "最大输出长度限制最多生成多长；温度调节采样结果的随机程度。增加长度不会让句子更稳定。",
    },
    {
      label: "结构化输出",
      text: "温度只是影响采样变化的设置；JSON 字段和类型需要由格式约束定义，并在实际结果中检查。",
    },
  ],
  references: [
    {
      title: "Chat Completions API：temperature",
      title_en: "Chat Completions API: temperature",
      source: "OpenAI",
      url: "https://platform.openai.com/docs/api-reference/chat/create",
    },
  ],
  lessonPractice: {
    title: "团队让 AI 给待办应用起名，结果总是很像。若接口支持温度设置，先试哪种方向？",
    options: [
      {
        id: "raise-temperature",
        label: "适当调高温度，再比较新一轮候选名称",
        correct: true,
        feedback: "对。较高温度通常增加措辞变化，适合探索更多候选；它不保证每个结果都新颖或可用。",
      },
      {
        id: "lower-temperature",
        label: "调低温度，让候选名称之间差异更大",
        correct: false,
        feedback: "较低温度通常让采样更集中，和扩大候选表达差异的目标相反。",
      },
      {
        id: "increase-length",
        label: "增加最大输出长度，让模型有更多字可写",
        correct: false,
        feedback: "输出长度控制回答能写多长，不直接控制候选措辞的随机变化。",
      },
    ],
    en: {
      title:
        "The team asks AI to name a to-do app, but the suggestions sound alike. If the API supports temperature, what should you try first?",
      options: [
        {
          id: "raise-temperature",
          label: "Raise the temperature somewhat, then compare another set of names",
          correct: true,
          feedback:
            "Correct. Higher temperature usually increases wording variation for exploring candidates; it does not guarantee that every result is novel or useful.",
        },
        {
          id: "lower-temperature",
          label: "Lower the temperature so the candidate names differ more",
          correct: false,
          feedback:
            "Lower temperature usually concentrates sampling, which works against the goal of exploring more varied wording.",
        },
        {
          id: "increase-length",
          label: "Increase the maximum output length to give the model more words",
          correct: false,
          feedback:
            "Output length limits how much the answer can contain; it does not directly control sampling variation.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请先确认当前模型和接口支持温度设置，再为同一条起名请求比较不同设置下的候选。把结果当作随机程度的趋势观察，不要承诺低温会逐字重复；如果输出格式必须固定，请另外定义格式并检查结果。",
    en: {
      title: "You can say this to an AI Agent",
      text: "First check whether this model and API support temperature. Compare candidates for the same naming request at different settings, treating them as a trend in randomness rather than a guarantee that low temperature repeats every word. If the format must be fixed, define it separately and validate the result.",
    },
  },
  detailKind: "ai-concept",
  demo: '\n  <div class="ai-card-visual ai-card-temperature">\n    <div class="aic-temp-question"><small>同一请求 · 教学示例</small><b>为待办应用写一句宣传语</b></div>\n    <div class="aic-temp-answers"><span class="low">较低：把今天的待办安排得更清楚。</span><span class="mid">中间：让重要任务一目了然。</span><span class="high">较高：让灵感准时敲门。</span></div>\n    <div class="aic-foot">候选措辞变化是趋势示例，不代表准确率或质量</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "温度会改变同一请求的哪些回答？",
      visualKind: "temperature",
      example: {
        label: "同一宣传语请求在不同温度趋势下的教学示例",
        steps: [
          {
            id: "lower",
            label: "较低设置：措辞趋于集中",
            demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><span>生成设置 · 教学示例</span></div><div class="record-header"><strong>为待办应用写一句宣传语</strong><span>较低温度趋势</span></div><div class="record-content"><div class="record-row"><span>候选 A</span><strong>把今天的待办安排得更清楚。</strong></div><div class="record-row"><span>候选 B</span><strong>让今天的任务安排更清楚。</strong></div><div class="record-row"><span>观察</span><strong>意思相近；措辞仍有变化</strong></div></div></div>',
            caption: "教学示例，不是实测：较低温度通常让候选更集中，但不会保证每个字都相同。",
            action: { label: "比较较高设置", target: "higher" },
          },
          {
            id: "higher",
            label: "较高设置：变化通常更多",
            demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><span>生成设置 · 教学示例</span></div><div class="record-header"><strong>同一条宣传语请求</strong><span>较高温度趋势</span></div><div class="record-content"><div class="record-row"><span>候选 A</span><strong>少一点遗忘，多一点从容。</strong></div><div class="record-row"><span>候选 B</span><strong>把忙乱的一天，折进一张清单。</strong></div><div class="record-row"><span>观察</span><strong>表达更分散；好坏仍要判断</strong></div></div></div>',
            caption:
              "教学示例，不是实测：较高温度通常放大候选变化，不能保证新颖、有用或符合固定格式。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "温度影响采样变化，不负责格式检查",
      items: [
        {
          title: "先确认接口支持",
          text: "在支持温度设置的模型和接口中，较低值通常更集中，较高值通常更多样；可用范围要查对应文档。",
        },
        {
          title: "固定格式需要另行约束",
          text: "即使温度较低，字段也可能缺失或出错。需要固定结构时，应定义格式并检查实际输出。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "低温不等于逐字复现",
      text: "温度调整的是采样变化的倾向，不是对相同句子、正确答案或固定格式的保证。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["structured-output", "prompt"],
    },
  ],
  en: {
    quote: "Why does AI phrase the answer differently when I ask the same question again?",
    tagline:
      "A parameter that adjusts sampling randomness in generation APIs and models that support it",
    desc: "When asking AI to name a to-do app, a higher temperature usually allows more varied wording; for a response with a fixed format, a lower setting may reduce variation. It cannot lock outputs to identical wording, and support and ranges differ by model and API.",
    learning: {
      assumes: "You have seen repeated runs of the same request return different wording.",
      outcome:
        "You can choose a lower or higher randomness direction for a task and know it cannot guarantee a fixed format.",
    },
    distinctions: [
      {
        label: "Maximum output length",
        text: "Maximum output length limits how much can be generated; temperature adjusts sampling randomness. More room does not make wording steadier.",
      },
      {
        label: "Structured output",
        text: "Temperature only affects sampling variation; JSON fields and types need a format constraint and checks on the actual result.",
      },
    ],
    lessonPractice: {
      title:
        "The team asks AI to name a to-do app, but the suggestions sound alike. If the API supports temperature, what should you try first?",
      options: [
        {
          id: "raise-temperature",
          label: "Raise the temperature somewhat, then compare another set of names",
          correct: true,
          feedback:
            "Correct. Higher temperature usually increases wording variation for exploring candidates; it does not guarantee that every result is novel or useful.",
        },
        {
          id: "lower-temperature",
          label: "Lower the temperature so the candidate names differ more",
          correct: false,
          feedback:
            "Lower temperature usually concentrates sampling, which works against the goal of exploring more varied wording.",
        },
        {
          id: "increase-length",
          label: "Increase the maximum output length to give the model more words",
          correct: false,
          feedback:
            "Output length limits how much the answer can contain; it does not directly control sampling variation.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "First check whether this model and API support temperature. Compare candidates for the same naming request at different settings, treating them as a trend in randomness rather than a guarantee that low temperature repeats every word. If the format must be fixed, define it separately and validate the result.",
    },
    demo: '\n  <div class="ai-card-visual ai-card-temperature">\n    <div class="aic-temp-question"><small>Same request · teaching example</small><b>Write a slogan for a to-do app</b></div>\n    <div class="aic-temp-answers"><span class="low">Lower: Organize today’s tasks more clearly.</span><span class="mid">Mid: Make important tasks easy to see.</span><span class="high">Higher: Give good ideas a timely nudge.</span></div>\n    <div class="aic-foot">Wording differences illustrate a trend, not accuracy or quality</div>\n  </div>',
    modules: [
      {
        type: "concept-visual",
        title: "How can temperature change answers to the same request?",
        visualKind: "temperature",
        example: {
          label: "Teaching example: one slogan request at different temperature settings",
          steps: [
            {
              id: "lower",
              label: "Lower setting: wording tends to cluster",
              demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><span>Generation settings · example</span></div><div class="record-header"><strong>Write a slogan for a to-do app</strong><span>Lower-temperature trend</span></div><div class="record-content"><div class="record-row"><span>Option A</span><strong>Make today’s tasks easier to organize.</strong></div><div class="record-row"><span>Option B</span><strong>Organize today’s to-dos more clearly.</strong></div><div class="record-row"><span>Observation</span><strong>Similar idea; wording still varies</strong></div></div></div>',
              caption:
                "Teaching example, not a measurement: lower temperature often concentrates candidates, but does not make every word identical.",
              action: { label: "Compare a higher setting", target: "higher" },
            },
            {
              id: "higher",
              label: "Higher setting: variation often increases",
              demo: '<div class="real-browser"><div class="real-browser-bar"><i></i><span>Generation settings · example</span></div><div class="record-header"><strong>Same slogan request</strong><span>Higher-temperature trend</span></div><div class="record-content"><div class="record-row"><span>Option A</span><strong>Forget less. Find more calm.</strong></div><div class="record-row"><span>Option B</span><strong>Give good ideas a timely nudge.</strong></div><div class="record-row"><span>Observation</span><strong>More varied; quality still needs judgment</strong></div></div></div>',
              caption:
                "Teaching example, not a measurement: higher temperature often widens wording variation; it does not guarantee novelty, usefulness, or a fixed format.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Temperature affects sampling, not format checks",
        items: [
          {
            title: "First check API support",
            text: "For models and APIs that support it, lower values usually concentrate sampling and higher values usually add variation. Check the relevant documentation for supported ranges.",
          },
          {
            title: "Constrain a required format separately",
            text: "A low setting can still produce missing or incorrect fields. Define the structure and validate the actual output.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Low temperature does not mean identical wording",
        text: "Temperature shifts the tendency of sampling variation; it does not guarantee identical sentences, correct answers, or a fixed format.",
      },
      { type: "learning-path", title: "What to learn next", ids: ["structured-output", "prompt"] },
    ],
  },
  prerequisites: ["prompt"],
});
