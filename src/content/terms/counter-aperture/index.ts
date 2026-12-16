import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "counter-aperture",
  name: "Counter & Aperture",
  cn: "字怀与字腔",
  cat: "文字",
  aliases: ["中宫与开口", "字腔开口度", "开放字腔"],
  prerequisites: ["typography", "serif-sans"],
  quote:
    "小字号数字和英文看着总粘成一团、分不清 c 和 e、6 和 8，帮我换一款字腔更开阔、更清楚的字体。",
  tagline:
    "笔画围出来的内部封闭空间叫字怀（如 o、口里面），半开放的开口叫字腔（如 c、e、s 的缺口），直接决定小字清不清楚。",
  desc: "同样是 12px 或 14px 的小号界面字，为什么 Inter、苹方、思源黑体读起来清清爽爽，而某些几何酷炫字体却会把 c/e/o 和 3/6/8 糊在一起？关键就在字怀够不够宽敞、字腔开口够不够大方。字怀大、开口敞的字体在手机小屏、低亮度和表格数字里最耐看；紧窄闭合的几何字只适合放超大标题撑气场。",
  distinctions: [
    {
      targetId: "serif-sans",
      label: "衬线与无衬线",
      text: "{c:serif-sans} 看的是笔画末端有没有小脚饰；{c:counter-aperture} 看的是字母和汉字内部的“透气洞口”够不够宽敞，哪怕同是无衬线字体，清晰度也会差一大截。",
    },
  ],
  learning: {
    assumes: "换过一款海报上很酷的字体到界面正文里，结果表格和小标签一下子糊得难认。",
    outcome: "挑界面正文和数字字体时，会专门看小字号下 c/e/o/a 和 3/6/8/9 是否清晰不粘连。",
  },
  references: [
    {
      title: "Fonts Knowledge: Counter & Aperture",
      title_en: "Fonts Knowledge: Counter & Aperture",
      source: "Google Fonts",
      url: "https://fonts.google.com/knowledge/glossary/counter",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><text x="100" y="82" text-anchor="middle" font-size="74" font-weight="750">ec6</text></svg>',
  modules: [
    {
      type: "concept-visual",
      title: "缩小后还能分清字母吗？",
      visualKind: "counter-aperture",
      example: {
        label: "字怀与字腔",
        steps: [
          {
            id: "counter-aperture__0",
            label: "看小字，先盯 c / e / s / 6 / 8",
            demo: "<div>看小字，先盯 c / e / s / 6 / 8</div>",
            caption:
              "把备选字体缩到 12px 写一串「ceos 3689 Il1」，开口大方、一眼不串行的才是合格的界面正文字体。",
            action: {
              label: "汉字看「中宫」",
              target: "counter-aperture__1",
            },
          },
          {
            id: "counter-aperture__1",
            label: "汉字看「中宫」",
            demo: "<div>汉字看「中宫」</div>",
            caption:
              "汉字里对应概念叫中宫——中宫舒展的字体（如苹方、微软雅黑）做界面小字清楚，中宫紧收的字体更适合做文艺大标题。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "看小字，先盯 c / e / s / 6 / 8",
          text: "把备选字体缩到 12px 写一串「ceos 3689 Il1」，开口大方、一眼不串行的才是合格的界面正文字体。",
        },
        {
          title: "汉字看「中宫」",
          text: "汉字里对应概念叫中宫——中宫舒展的字体（如苹方、微软雅黑）做界面小字清楚，中宫紧收的字体更适合做文艺大标题。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "字腔窄、几何感强的字体并非“不好”，放到 48px 以上的主视觉海报标题里反而有建筑雕塑感；错的是把它们降到 12px 去做正文和表格。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["typography", "serif-sans"],
    },
  ],
  lessonPractice: {
    title:
      "给财务报表选正文字体时，一款很时尚的极窄几何字体把 12px 的「6、8、9」和「c、e、o」缩得几乎一模一样。最合理的做法是？",
    options: [
      {
        id: "open-aperture-font",
        label: "正文和表格改用字怀宽敞、字腔开口清晰的界面字体，时尚展示字只留给大标题",
        feedback: "对。正文与数字必须优先保证小字辨识度，展示字留给大字号出气质。",
        correct: true,
      },
      {
        id: "bold-everything",
        label: "把全部小号表格文字都加到最粗字重，靠加粗来区分相近的字形",
        feedback: "笔画一加粗，原本就窄的字怀和开口会被进一步挤死，更糊。",
        correct: false,
      },
      {
        id: "add-shadow",
        label: "给每个小字加上立体投影",
        feedback: "投影只会让小字边缘发虚，雪上加霜。",
        correct: false,
      },
    ],
    en: {
      title:
        "For a financial table, a trendy narrow geometric font makes 12px '6, 8, 9' and 'c, e, o' look nearly identical. What is the right call?",
      options: [
        {
          id: "open-aperture-font",
          label:
            "Use a UI typeface with wide counters and open apertures for body and tables, keeping the geometric font for big headlines",
          feedback:
            "Correct. Open counters and apertures are what keep small UI text and numerals sharp.",
          correct: true,
        },
        {
          id: "bold-everything",
          label: "Make all the tiny table text extra bold",
          feedback: "Thicker strokes squeeze counters even tighter and blur small letters faster.",
          correct: false,
        },
        {
          id: "add-shadow",
          label: "Add drop shadows behind every small number",
          feedback: "Shadows create visual fuzz around small glyphs.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "当前界面正文和小号数字在手机上容易粘连发糊，请换用字怀宽敞、字腔开口清晰的无衬线正文字体；把原来偏紧窄的几何展示字体只留给超大标题用。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Body text and small table numbers look cramped and blur together on phones—switch UI body text to a clean sans-serif with generous counters and open apertures, keeping the tight geometric display font strictly for large headlines.",
    },
  },
  en: {
    quote:
      "At small sizes, 'c' and 'e' or '6' and '8' blur together—switch our UI body copy to a typeface with wider, more open letter shapes.",
    tagline:
      "The enclosed spaces inside letters (counters, as in o or d) and semi-open gaps (apertures, as in c, e, s) that govern small-text legibility.",
    desc: "Two sans-serifs at the exact same 13px size can read completely differently: open counters and generous apertures keep letters crisp in tables, badges, and phone screens, while tight, closed shapes belong strictly to big display headlines.",
    demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><text x="100" y="82" text-anchor="middle" font-size="74" font-weight="750">ec6</text></svg>',
    modules: [
      {
        type: "concept-visual",
        title: "Can you still tell the letters apart?",
        visualKind: "counter-aperture",
        example: {
          label: "Counter & Aperture",
          steps: [
            {
              id: "counter-aperture__0",
              label: "Check small letters",
              demo: "<div>Check small letters</div>",
              caption: "Look at the space inside e and the gap in c when type gets small.",
              action: {
                label: "Check dense characters",
                target: "counter-aperture__1",
              },
            },
            {
              id: "counter-aperture__1",
              label: "Check dense characters",
              demo: "<div>Check dense characters</div>",
              caption: "Inspect the open space between strokes in Chinese text too.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Check small letters",
            text: "Look at the space inside e and the gap in c when type gets small.",
          },
          {
            title: "Check dense characters",
            text: "Inspect the open space between strokes in Chinese text too.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Tight geometric forms can shine on posters even when they close up in a small table.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["typography", "serif-sans"],
      },
    ],
    lessonPractice: {
      title:
        "For a financial table, a trendy narrow geometric font makes 12px '6, 8, 9' and 'c, e, o' look nearly identical. What is the right call?",
      options: [
        {
          id: "open-aperture-font",
          label:
            "Use a UI typeface with wide counters and open apertures for body and tables, keeping the geometric font for big headlines",
          feedback:
            "Correct. Open counters and apertures are what keep small UI text and numerals sharp.",
          correct: true,
        },
        {
          id: "bold-everything",
          label: "Make all the tiny table text extra bold",
          feedback: "Thicker strokes squeeze counters even tighter and blur small letters faster.",
          correct: false,
        },
        {
          id: "add-shadow",
          label: "Add drop shadows behind every small number",
          feedback: "Shadows create visual fuzz around small glyphs.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Body text and small table numbers look cramped and blur together on phones—switch UI body text to a clean sans-serif with generous counters and open apertures, keeping the tight geometric display font strictly for large headlines.",
    },
    learning: {
      assumes:
        "At small sizes, 'c' and 'e' or '6' and '8' blur together—switch our UI body copy to a typeface with wider, more open letter shapes.",
      outcome:
        "Can you still tell the letters apart? Look at the space inside e and the gap in c when type gets small.",
    },
    distinctions: [
      {
        targetId: "serif-sans",
        label: "Serif & Sans",
        text: "{c:serif-sans} describes whether letters have finishing strokes. The enclosed spaces inside letters (counters, as in o or d) and semi-open gaps (apertures, as in c, e, s) that govern small-text legibility.",
      },
    ],
  },
});
