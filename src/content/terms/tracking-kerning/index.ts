import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "tracking-kerning",
  name: "Tracking & Kerning",
  cn: "整体字距与字偶距",
  cat: "文字",
  aliases: ["Letter-spacing", "字间距", "字偶微调", "字母间距"],
  prerequisites: ["typography"],
  quote:
    "大号标题的字母看着有点散，稍微收紧一点更聚气；上面那排小小的全大写英文标签太挤了，拉开一点更精致。",
  tagline:
    "整段文字统一调松紧叫整体字距（Tracking），微调某两个特定字母之间的空隙叫字偶距（Kerning）。",
  desc: "同一款字体放大到 56px 做首屏大标题时，默认字距会显得松垮发散，稍微收紧一点立刻利落有劲；反过来，11px 的小号全大写英文标签（比如 `NEW RELEASE`）默认挤在一起，微微拉宽字距就会瞬间显得透气高级。至于像 `AV`、`To` 这种形状互补的大字母对，靠字偶距单独微调空隙，才不会在词中间裂开一道碍眼的宽缝。",
  distinctions: [
    {
      targetId: "space",
      label: "元素间距",
      text: "{c:space} 管按钮、卡片、段落之间的空白；{c:tracking-kerning} 专管单个字与字之间的松紧微调。",
    },
  ],
  learning: {
    assumes: "总觉得自己做的大标题显得散、小英文眉标显得挤，却不知道差在字距。",
    outcome: "记住“大标题微收紧、小号全大写微放宽、正常正文别乱动”三条实用法则。",
  },
  references: [
    {
      title: "MDN: letter-spacing",
      title_en: "MDN: letter-spacing",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/letter-spacing",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><text x="100" y="87" text-anchor="middle" font-size="80" font-weight="750">AV</text></svg>',
  modules: [
    {
      type: "concept-visual",
      title: "看看 A 和 V 之间的空隙",
      visualKind: "tracking-kerning",
      example: {
        label: "整体字距与字偶距",
        steps: [
          {
            id: "tracking-kerning__0",
            label: "大字收紧，小全大写放宽",
            demo: "<div>大字收紧，小全大写放宽</div>",
            caption:
              "这是排版里回报率最高的一条微调：大标题收一点更有凝聚力，小号全大写英文放宽一点立刻变精致。",
            action: {
              label: "普通小写正文别瞎拉宽",
              target: "tracking-kerning__1",
            },
          },
          {
            id: "tracking-kerning__1",
            label: "普通小写正文别瞎拉宽",
            demo: "<div>普通小写正文别瞎拉宽</div>",
            caption:
              "小写字母天然靠紧凑组合拼成单词轮廓，硬把正文小写字母拉太开，眼睛反而要一个字母一个字母拼着读。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "大字收紧，小全大写放宽",
          text: "这是排版里回报率最高的一条微调：大标题收一点更有凝聚力，小号全大写英文放宽一点立刻变精致。",
        },
        {
          title: "普通小写正文别瞎拉宽",
          text: "小写字母天然靠紧凑组合拼成单词轮廓，硬把正文小写字母拉太开，眼睛反而要一个字母一个字母拼着读。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "中文正文平时极少需要拉大字距；只有大字标题、极简画廊标语或小号英文全大写标签才值得专门微调。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["typography", "space"],
    },
  ],
  lessonPractice: {
    title:
      "设计师想让网页看起来更“高级”，把全站 15px 英文正文段落的字距全拉得很宽，结果读者反馈读起来特别慢。为什么？",
    options: [
      {
        id: "keep-body-default",
        label: "大号标题微收紧、小号全大写标签微放宽才对，普通小写正文应该保持默认字距",
        feedback: "对。把小写正文拉太松会拆散词形，阅读速度明显下降。",
        correct: true,
      },
      {
        id: "wider-even-more",
        label: "拉得还不够宽，再加倍字距就舒服了，让每个单词都更松散",
        feedback: "越宽越像散落一地的单个字母，只会更难读。",
        correct: false,
      },
      {
        id: "tighten-all-caps",
        label: "把全大写小标签收紧到互相粘住",
        feedback: "全大写小字收太紧会糊成一条黑带，恰恰应该适度放宽。",
        correct: false,
      },
    ],
    en: {
      title:
        "To make a page feel 'luxury', someone added wide letter-spacing to all 15px lowercase body paragraphs, and readers complained it was slow to read. Why?",
      options: [
        {
          id: "keep-body-default",
          label:
            "Tighten big display titles and widen tiny all-caps labels, but leave lowercase body copy at default tracking",
          feedback:
            "Correct. Over-tracking lowercase body text breaks familiar word shapes and slows reading.",
          correct: true,
        },
        {
          id: "wider-even-more",
          label: "It just needs twice as much letter-spacing to look intentional",
          feedback: "More spacing makes body paragraphs fall apart into isolated letters.",
          correct: false,
        },
        {
          id: "tighten-all-caps",
          label: "Tighten tiny all-caps labels until the letters touch",
          feedback: "Small all-caps labels need extra breathing room, not tighter crowding.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "优化一下首屏排版字距：超大中文/英文主标题稍微收紧一点字距让它更紧凑有力；上方的小号全大写英文标签适度拉宽字距增加透气感；普通正文段落保持字体默认字距不要乱拉。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Refine the hero letter spacing: tighten tracking slightly on the large display headline so it feels cohesive, open up tracking gently on the small all-caps eyebrow label for airiness, and keep body paragraphs at default spacing.",
    },
  },
  en: {
    quote:
      "The big hero headline feels a bit loose—pull the letters slightly closer—and open up the tiny all-caps eyebrow label so it breathes.",
    tagline:
      "Tracking adjusts spacing evenly across a whole span of text, while kerning fine-tunes the gap between one specific pair of letters.",
    desc: "A simple rule lifts almost any interface: tighten tracking slightly on large display headlines so they feel anchored, widen tracking gently on small all-caps labels so they read cleanly, and leave regular lowercase body paragraphs untouched.",
    demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><text x="100" y="87" text-anchor="middle" font-size="80" font-weight="750">AV</text></svg>',
    modules: [
      {
        type: "concept-visual",
        title: "Look at the gap between A and V",
        visualKind: "tracking-kerning",
        example: {
          label: "Tracking & Kerning",
          steps: [
            {
              id: "tracking-kerning__0",
              label: "Space by size",
              demo: "<div>Space by size</div>",
              caption: "Tighten large headlines slightly and let small capitals breathe.",
              action: {
                label: "Protect reading rhythm",
                target: "tracking-kerning__1",
              },
            },
            {
              id: "tracking-kerning__1",
              label: "Protect reading rhythm",
              demo: "<div>Protect reading rhythm</div>",
              caption:
                "Keep normal lowercase paragraphs close to the spacing designed into the face.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Space by size",
            text: "Tighten large headlines slightly and let small capitals breathe.",
          },
          {
            title: "Protect reading rhythm",
            text: "Keep normal lowercase paragraphs close to the spacing designed into the face.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Most Chinese paragraphs need little tracking adjustment. Save wider spacing for display lines.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["typography", "space"],
      },
    ],
    lessonPractice: {
      title:
        "To make a page feel 'luxury', someone added wide letter-spacing to all 15px lowercase body paragraphs, and readers complained it was slow to read. Why?",
      options: [
        {
          id: "keep-body-default",
          label:
            "Tighten big display titles and widen tiny all-caps labels, but leave lowercase body copy at default tracking",
          feedback:
            "Correct. Over-tracking lowercase body text breaks familiar word shapes and slows reading.",
          correct: true,
        },
        {
          id: "wider-even-more",
          label: "It just needs twice as much letter-spacing to look intentional",
          feedback: "More spacing makes body paragraphs fall apart into isolated letters.",
          correct: false,
        },
        {
          id: "tighten-all-caps",
          label: "Tighten tiny all-caps labels until the letters touch",
          feedback: "Small all-caps labels need extra breathing room, not tighter crowding.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Refine the hero letter spacing: tighten tracking slightly on the large display headline so it feels cohesive, open up tracking gently on the small all-caps eyebrow label for airiness, and keep body paragraphs at default spacing.",
    },
    learning: {
      assumes:
        "The big hero headline feels a bit loose—pull the letters slightly closer—and open up the tiny all-caps eyebrow label so it breathes.",
      outcome:
        "Look at the gap between A and V Tighten large headlines slightly and let small capitals breathe.",
    },
    distinctions: [
      {
        targetId: "space",
        label: "Space",
        text: "{c:space} sets distance between layout elements. Tracking adjusts spacing evenly across a whole span of text, while kerning fine-tunes the gap between one specific pair of letters.",
      },
    ],
  },
});
