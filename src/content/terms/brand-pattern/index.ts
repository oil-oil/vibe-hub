import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "brand-pattern",
  name: "Brand Pattern",
  cn: "品牌辅助图形",
  cat: "品牌标识",
  aliases: ["Supergraphic", "超级图形", "延展纹样", "品牌底纹"],
  prerequisites: ["logo", "design-token"],
  quote:
    "别在每张封面和背景上到处贴满 Logo，从 Logo 里抽一个局部线条做淡淡的背景纹样，一看就是同一家的。",
  tagline: "从品牌标志里提炼出局部几何元素，放大、裁切或重复排列后用于页面背景和物料的识别纹样。",
  desc: "把完整的 Logo 满世界平铺像印满防伪水印，既土又吵。成熟品牌往往只从 Logo 里取一个标志性圆弧、斜切角或网格节拍，做成极淡的页面底纹、文档封面或空状态背景——哪怕遮住 Logo，老用户也能一眼认出是你的产品。辅助图形永远是配角，对比度要压轻，不能压过前景文字和按钮。",
  distinctions: [
    {
      targetId: "logo",
      label: "品牌标志",
      text: "{c:logo} 是主角签名，要完整清晰出现；{c:brand-pattern} 是从标志里拆出来的配角纹样，可以局部裁切、压淡铺在背景里营造氛围。",
    },
  ],
  learning: {
    assumes: "觉得页面背景太空，又不想到处贴满重复 Logo 或随便找无关素材图。",
    outcome: "能从自家标志提炼克制的延展图形，用作封面、空状态或分区底纹而不喧宾夺主。",
  },
  references: [
    {
      title: "Designing Brand Identity: Look and Feel",
      title_en: "Designing Brand Identity: Look and Feel",
      source: "Alina Wheeler",
      url: "https://www.designingbrandidentity.info/",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><g transform="translate(16 5) scale(.46)"><path fill-rule="evenodd" d="M100 12a48 48 0 1 0 .01 0M69 52h32V35l29 25-29 25V68H69Z"/></g><g transform="translate(72 5) scale(.46)"><path fill-rule="evenodd" d="M100 12a48 48 0 1 0 .01 0M69 52h32V35l29 25-29 25V68H69Z"/></g><g transform="translate(128 5) scale(.46)"><path fill-rule="evenodd" d="M100 12a48 48 0 1 0 .01 0M69 52h32V35l29 25-29 25V68H69Z"/></g><g transform="translate(16 59) scale(.46)"><path fill-rule="evenodd" d="M100 12a48 48 0 1 0 .01 0M69 52h32V35l29 25-29 25V68H69Z"/></g><g transform="translate(72 59) scale(.46)"><path fill-rule="evenodd" d="M100 12a48 48 0 1 0 .01 0M69 52h32V35l29 25-29 25V68H69Z"/></g><g transform="translate(128 59) scale(.46)"><path fill-rule="evenodd" d="M100 12a48 48 0 1 0 .01 0M69 52h32V35l29 25-29 25V68H69Z"/></g></svg>',
  modules: [
    {
      type: "concept-visual",
      title: "从标志里取一个形状做底纹",
      visualKind: "brand-pattern",
      example: {
        label: "品牌辅助图形",
        steps: [
          {
            id: "brand-pattern__0",
            label: "源自自家基因，不靠网上乱凑背景",
            demo: "<div>源自自家基因，不靠网上乱凑背景</div>",
            caption:
              "抽取标志里的一个角度、一条弧线或比例节奏，页面、PPT、社媒封面自然就长成一家人。",
            action: {
              label: "退到背景，绝不抢正文",
              target: "brand-pattern__1",
            },
          },
          {
            id: "brand-pattern__1",
            label: "退到背景，绝不抢正文",
            demo: "<div>退到背景，绝不抢正文</div>",
            caption: "辅助图形像微弱的纸张暗纹，对比度压到若有似无，才是真正的高级感。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "源自自家基因，不靠网上乱凑背景",
          text: "抽取标志里的一个角度、一条弧线或比例节奏，页面、PPT、社媒封面自然就长成一家人。",
        },
        {
          title: "退到背景，绝不抢正文",
          text: "辅助图形像微弱的纸张暗纹，对比度压到若有似无，才是真正的高级感。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "正文阅读区和复杂表格背后不要铺花哨底纹，保持纯色底；把辅助图形留给首屏、品牌封面、卡片角落和宣传海报。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["logo", "design-token"],
    },
  ],
  lessonPractice: {
    title: "想让官网发布页和社媒封面更有统一品牌感，哪种背景处理最自然？",
    options: [
      {
        id: "derived-subtle",
        label: "从品牌标志提取局部几何轮廓，压低对比度做轻盈底纹，把清晰度留给正文",
        feedback: "对。有品牌基因又克制退后，既统一又不抢戏。",
        correct: true,
      },
      {
        id: "tile-full-logo",
        label: "把完整彩色 Logo 斜着 45 度铺满整张网页背景",
        feedback: "平铺完整彩色 Logo 像盗版水印，既刺眼又显得廉价。",
        correct: false,
      },
      {
        id: "random-stock",
        label: "每张封面都随机换一张完全不同风格的网图背景",
        feedback: "风格东拼西凑会让品牌毫无连续识别感。",
        correct: false,
      },
    ],
    en: {
      title:
        "You want your launch page and social covers to share an unmistakable brand look. Which background approach works best?",
      options: [
        {
          id: "derived-subtle",
          label:
            "Extract a signature geometric motif from the logo and apply it at low contrast behind the copy",
          feedback:
            "Correct. A subtle motif derived from the mark builds cohesion without competing with text.",
          correct: true,
        },
        {
          id: "tile-full-logo",
          label: "Tile the full-color logo diagonally across the entire page background",
          feedback: "Repeating full logos everywhere feels like a loud watermark.",
          correct: false,
        },
        {
          id: "random-stock",
          label: "Pick an unrelated stock wallpaper for every cover",
          feedback: "Unrelated backgrounds break visual continuity across touchpoints.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "从我们的品牌标志里提取出标志性的斜线或圆弧，做一套克制的品牌辅助图形铺在首屏背景和空状态卡片角落：线条压得极浅，确保前景标题和按钮依然清晰好读，不要直接平铺完整 Logo。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Derive a subtle brand pattern from the signature geometry of our logo and place it softly behind the hero and cover cards: keep contrast very low so foreground copy and buttons stay effortlessly legible, instead of tiling the full logo.",
    },
  },
  en: {
    quote:
      "Don't plaster our full logo everywhere—pull one signature curve from it into a quiet background motif so every cover feels unmistakably ours.",
    tagline:
      "A supporting visual motif derived from a logo's geometry—cropped, scaled, or repeated subtly across backgrounds and covers.",
    desc: "Repeating a full logo like a watermark feels loud and amateur. Instead, strong identities borrow a single arc, angle, or grid beat from the mark and turn it into a low-contrast pattern for heroes, decks, and packaging. Keep it quiet so foreground headlines always win.",
    demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><g transform="translate(16 5) scale(.46)"><path fill-rule="evenodd" d="M100 12a48 48 0 1 0 .01 0M69 52h32V35l29 25-29 25V68H69Z"/></g><g transform="translate(72 5) scale(.46)"><path fill-rule="evenodd" d="M100 12a48 48 0 1 0 .01 0M69 52h32V35l29 25-29 25V68H69Z"/></g><g transform="translate(128 5) scale(.46)"><path fill-rule="evenodd" d="M100 12a48 48 0 1 0 .01 0M69 52h32V35l29 25-29 25V68H69Z"/></g><g transform="translate(16 59) scale(.46)"><path fill-rule="evenodd" d="M100 12a48 48 0 1 0 .01 0M69 52h32V35l29 25-29 25V68H69Z"/></g><g transform="translate(72 59) scale(.46)"><path fill-rule="evenodd" d="M100 12a48 48 0 1 0 .01 0M69 52h32V35l29 25-29 25V68H69Z"/></g><g transform="translate(128 59) scale(.46)"><path fill-rule="evenodd" d="M100 12a48 48 0 1 0 .01 0M69 52h32V35l29 25-29 25V68H69Z"/></g></svg>',
    modules: [
      {
        type: "concept-visual",
        title: "How can a mark become a pattern?",
        visualKind: "brand-pattern",
        example: {
          label: "Brand Pattern",
          steps: [
            {
              id: "brand-pattern__0",
              label: "Borrow a shape",
              demo: "<div>Borrow a shape</div>",
              caption:
                "Repeat a curve or cut from the mark to give the background a family resemblance.",
              action: {
                label: "Turn down the contrast",
                target: "brand-pattern__1",
              },
            },
            {
              id: "brand-pattern__1",
              label: "Turn down the contrast",
              demo: "<div>Turn down the contrast</div>",
              caption: "Keep titles easy to read even where the pattern passes behind them.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Borrow a shape",
            text: "Repeat a curve or cut from the mark to give the background a family resemblance.",
          },
          {
            title: "Turn down the contrast",
            text: "Keep titles easy to read even where the pattern passes behind them.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Leave text pages and dense tables plain. Save the pattern for covers and accents.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["logo", "design-token"],
      },
    ],
    lessonPractice: {
      title:
        "You want your launch page and social covers to share an unmistakable brand look. Which background approach works best?",
      options: [
        {
          id: "derived-subtle",
          label:
            "Extract a signature geometric motif from the logo and apply it at low contrast behind the copy",
          feedback:
            "Correct. A subtle motif derived from the mark builds cohesion without competing with text.",
          correct: true,
        },
        {
          id: "tile-full-logo",
          label: "Tile the full-color logo diagonally across the entire page background",
          feedback: "Repeating full logos everywhere feels like a loud watermark.",
          correct: false,
        },
        {
          id: "random-stock",
          label: "Pick an unrelated stock wallpaper for every cover",
          feedback: "Unrelated backgrounds break visual continuity across touchpoints.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Derive a subtle brand pattern from the signature geometry of our logo and place it softly behind the hero and cover cards: keep contrast very low so foreground copy and buttons stay effortlessly legible, instead of tiling the full logo.",
    },
    learning: {
      assumes:
        "Don't plaster our full logo everywhere—pull one signature curve from it into a quiet background motif so every cover feels unmistakably ours.",
      outcome:
        "How can a mark become a pattern? Repeat a curve or cut from the mark to give the background a family resemblance.",
    },
    distinctions: [
      {
        targetId: "logo",
        label: "Logo",
        text: "{c:logo} is a standalone signature. A supporting visual motif derived from a logo's geometry—cropped, scaled, or repeated subtly across backgrounds and covers.",
      },
    ],
  },
});
