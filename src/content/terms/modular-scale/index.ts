import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "modular-scale",
  name: "Modular Scale",
  cn: "字体模数阶梯",
  cat: "文字",
  aliases: ["Type Scale", "黄金模数", "字号比例阶梯", "字号系统"],
  prerequisites: ["typography", "visual-hierarchy"],
  quote: "页内字号别今天 15、明天 19 随便瞎定，按一套固定比例拉开大标题、小标题和正文的字号阶梯。",
  tagline: "从正文字号出发，按同一个固定倍率向上向下算出整套标题与辅助字号的和谐比例阶梯。",
  desc: "如果大标题 22px、二级标题 20px、正文 16px，页面层级就会糊成一片；如果靠感觉随便拍脑门定十几种字号，站内页面就会各自为战。用字体模数阶梯（比如基准 16px，每升一级乘 1.25 或 1.333），整站只留 5–6 个和谐字号档位：大屏官网可以选大跨度倍率拉出张力，后台面板选小跨度倍率保证紧凑耐读。",
  distinctions: [
    {
      targetId: "typography",
      label: "排版",
      text: "{c:typography} 覆盖选字体、行高、字距与阅读体验的方方面面；{c:modular-scale} 专门解决“整套字号的大小跨度怎么定才和谐有主次”。",
    },
  ],
  learning: {
    assumes: "做网页时经常纠结一级、二级、三级标题分别该用多大字号才舒服。",
    outcome: "知道按产品类型选紧凑或张扬的字号比例阶梯，并把全站字号收敛到 5–6 档。",
  },
  references: [
    {
      title: "Typescale — Visual Type Scale Calculator",
      title_en: "Typescale — Visual Type Scale Calculator",
      source: "Typescale",
      url: "https://typescale.com/",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><text x="100" y="60" text-anchor="middle" font-size="58" font-weight="750">Aa</text><text x="100" y="96" text-anchor="middle" font-size="25" font-weight="750">Aa   Aa</text></svg>',
  modules: [
    {
      type: "concept-visual",
      title: "换个倍率看标题和正文的距离",
      visualKind: "modular-scale",
      example: {
        label: "字体模数阶梯",
        steps: [
          {
            id: "modular-scale__0",
            label: "后台用小跨度，官网用大跨度",
            demo: "<div>后台用小跨度，官网用大跨度</div>",
            caption:
              "效率后台和文档适合 1.125–1.2 的克制倍率，标题不占地；品牌发布页和海报适合 1.25–1.414 的大跨度，标题气场一下就撑开了。",
            action: {
              label: "全站收拢在 5–6 档就够了",
              target: "modular-scale__1",
            },
          },
          {
            id: "modular-scale__1",
            label: "全站收拢在 5–6 档就够了",
            demo: "<div>全站收拢在 5–6 档就够了</div>",
            caption:
              "档位越克制，页面越统一；相邻两档拉开足够肉眼差距，主次才不用靠加粗加颜色硬撑。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "后台用小跨度，官网用大跨度",
          text: "效率后台和文档适合 1.125–1.2 的克制倍率，标题不占地；品牌发布页和海报适合 1.25–1.414 的大跨度，标题气场一下就撑开了。",
        },
        {
          title: "全站收拢在 5–6 档就够了",
          text: "档位越克制，页面越统一；相邻两档拉开足够肉眼差距，主次才不用靠加粗加颜色硬撑。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "手机屏幕宽幅有限，不能把电脑端 1.414 倍率的超大标题原封不动搬进手机里，移动端应缩小顶端标题倍率，保持正文清晰不动。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["typography", "visual-hierarchy"],
    },
  ],
  lessonPractice: {
    title:
      "一个数据后台页面套用了 1.5 倍超大跨度的字号阶梯，结果面板标题大得像广告牌，把数据表格挤出了首屏。怎么调整？",
    options: [
      {
        id: "tighter-ratio",
        label: "后台信息密度高，把字号阶梯换成更克制的小倍率（如 1.15–1.2），同时保持清晰主次",
        feedback: "对。倍率要匹配产品气质：官网展示可以张扬，高密度后台必须克制紧凑。",
        correct: true,
      },
      {
        id: "shrink-body",
        label: "保持 1.5 倍率不变，但把正文字号压到 10px，让标题也跟着缩小",
        feedback: "正文小到看不清会直接摧毁后台日常可用性。",
        correct: false,
      },
      {
        id: "all-same-size",
        label: "取消所有字号差异，全页面统一一个字号",
        feedback: "完全没有字号差异会丢失视觉层级，让读者找不到区块标题。",
        correct: false,
      },
    ],
    en: {
      title:
        "A dense analytics dashboard uses a dramatic 1.5x type scale, making card titles look like billboards and pushing tables off-screen. How do you fix it?",
      options: [
        {
          id: "tighter-ratio",
          label:
            "Switch to a tighter, utilitarian ratio (around 1.15–1.2) so headings stay clear without eating workspace",
          feedback:
            "Correct. Marketing sites can use dramatic ratios, while dense apps need a tighter modular scale.",
          correct: true,
        },
        {
          id: "shrink-body",
          label: "Keep the 1.5x ratio and shrink body text down to 10px",
          feedback: "Tiny body copy ruins everyday dashboard legibility.",
          correct: false,
        },
        {
          id: "all-same-size",
          label: "Make every heading and label the exact same size",
          feedback: "Removing scale entirely flattens hierarchy and makes scanning harder.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "帮我按字体模数阶梯统一全站字号：以舒适的正文字号为基准，按固定比例派生出大标题、区块标题、小标题、正文和辅助说明这 5 档字号，删掉散落各处的随意字号；手机端自动把大标题收敛一档，避免折成四五行。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Unify our typography around a clean modular type scale: start from the readable body size and derive 5 clear steps (display, section heading, subheading, body, caption) using one consistent ratio, tightening display headings down a step on mobile.",
    },
  },
  en: {
    quote:
      "Stop picking random font sizes page by page—build one harmonious size ladder from body copy up to hero headlines.",
    tagline:
      "A harmonious progression of font sizes generated from a base body size using a single consistent ratio.",
    desc: "Instead of guessing 15px here and 21px there, a modular scale derives 5 to 6 clean steps from one base ratio. Use a tighter ratio for dense dashboards and a bolder ratio for editorial heroes, stepping display sizes down gently on mobile screens.",
    demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><text x="100" y="60" text-anchor="middle" font-size="58" font-weight="750">Aa</text><text x="100" y="96" text-anchor="middle" font-size="25" font-weight="750">Aa   Aa</text></svg>',
    modules: [
      {
        type: "concept-visual",
        title: "How does the ratio change the headline?",
        visualKind: "modular-scale",
        example: {
          label: "Modular Scale",
          steps: [
            {
              id: "modular-scale__0",
              label: "Choose the jump",
              demo: "<div>Choose the jump</div>",
              caption:
                "Small steps suit compact tools. Larger jumps give an editorial title more presence.",
              action: {
                label: "Keep a short scale",
                target: "modular-scale__1",
              },
            },
            {
              id: "modular-scale__1",
              label: "Keep a short scale",
              demo: "<div>Keep a short scale</div>",
              caption: "Five or six reusable sizes usually cover a whole site.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Choose the jump",
            text: "Small steps suit compact tools. Larger jumps give an editorial title more presence.",
          },
          {
            title: "Keep a short scale",
            text: "Five or six reusable sizes usually cover a whole site.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "On narrow screens, reduce the largest jumps while keeping body text comfortable.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["typography", "visual-hierarchy"],
      },
    ],
    lessonPractice: {
      title:
        "A dense analytics dashboard uses a dramatic 1.5x type scale, making card titles look like billboards and pushing tables off-screen. How do you fix it?",
      options: [
        {
          id: "tighter-ratio",
          label:
            "Switch to a tighter, utilitarian ratio (around 1.15–1.2) so headings stay clear without eating workspace",
          feedback:
            "Correct. Marketing sites can use dramatic ratios, while dense apps need a tighter modular scale.",
          correct: true,
        },
        {
          id: "shrink-body",
          label: "Keep the 1.5x ratio and shrink body text down to 10px",
          feedback: "Tiny body copy ruins everyday dashboard legibility.",
          correct: false,
        },
        {
          id: "all-same-size",
          label: "Make every heading and label the exact same size",
          feedback: "Removing scale entirely flattens hierarchy and makes scanning harder.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Unify our typography around a clean modular type scale: start from the readable body size and derive 5 clear steps (display, section heading, subheading, body, caption) using one consistent ratio, tightening display headings down a step on mobile.",
    },
    learning: {
      assumes:
        "Stop picking random font sizes page by page—build one harmonious size ladder from body copy up to hero headlines.",
      outcome:
        "How does the ratio change the headline? Small steps suit compact tools. Larger jumps give an editorial title more presence.",
    },
    distinctions: [
      {
        targetId: "typography",
        label: "Typography",
        text: "{c:typography} covers how all type is arranged. A harmonious progression of font sizes generated from a base body size using a single consistent ratio.",
      },
    ],
  },
});
