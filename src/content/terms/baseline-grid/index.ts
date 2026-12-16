import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "baseline-grid",
  name: "Baseline Grid",
  cn: "基线网格",
  cat: "文字",
  aliases: ["垂直基线网格", "文字基线对齐", "Vertical Rhythm"],
  prerequisites: ["typography", "grid"],
  quote: "左右两栏的文字行高总像差了半格，让全页所有段落、标题和间距都落在同一套隐形横线上对齐。",
  tagline: "一整套等距水平隐形参考线，让整页不同字号的文字底边和段间距按统一节拍严丝合缝对齐。",
  desc: "杂志、报纸和长文博客看起来特别端正耐读，秘诀往往不是字号多大，而是左右两栏的每一行字都稳稳踩在同一套隐形横线上。网页设计里常用 4px 或 8px 当最小节拍，让正文行高、标题行高和上下留白都是它的整数倍——哪怕两栏一侧是大标题、一侧是小号正文，读下来依然有整齐稳定的垂直韵律。",
  distinctions: [
    {
      targetId: "grid",
      label: "列网格",
      text: "平时说的 12 列 {c:grid} 管的是左右横向怎么分栏；{c:baseline-grid} 管的是上下垂直方向上，每一行文字的底边和间距怎么踩在同一个拍子上。",
    },
  ],
  learning: {
    assumes: "排过多栏长文或图文卡片，总觉得相邻两栏的文字行错位参差、说不出哪里不够齐。",
    outcome: "能要求 AI 按统一垂直节拍对齐行高与段间距，消除左右栏文字参差错位。",
  },
  references: [
    {
      title: "The Elements of Typographic Style Applied to the Web",
      title_en: "The Elements of Typographic Style Applied to the Web",
      source: "Richard Rutter",
      url: "https://webtypography.net/",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><text x="100" y="76" text-anchor="middle" font-size="46" font-weight="750">Ag  Bb</text><path d="M10 35H190M10 76H190M10 91H190" fill="none" stroke="var(--brand)" stroke-width="1"/></svg>',
  modules: [
    {
      type: "concept-visual",
      title: "两栏文字能踩在同一条线上吗？",
      visualKind: "baseline-grid",
      example: {
        label: "基线网格",
        steps: [
          {
            id: "baseline-grid__0",
            label: "横看对齐，竖看有节奏",
            demo: "<div>横看对齐，竖看有节奏</div>",
            caption: "文字行高和段间距走同一倍数，长文章从头滑到尾呼吸感均匀，不会一会挤、一会散。",
            action: {
              label: "图片和卡片高度跟着凑整",
              target: "baseline-grid__1",
            },
          },
          {
            id: "baseline-grid__1",
            label: "图片和卡片高度跟着凑整",
            demo: "<div>图片和卡片高度跟着凑整</div>",
            caption:
              "如果中间插了一张随手定高度的图片，下面几段文字就会整批偏离基线；让媒体容器上下间距配合节拍就能立刻接回来。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "横看对齐，竖看有节奏",
          text: "文字行高和段间距走同一倍数，长文章从头滑到尾呼吸感均匀，不会一会挤、一会散。",
        },
        {
          title: "图片和卡片高度跟着凑整",
          text: "如果中间插了一张随手定高度的图片，下面几段文字就会整批偏离基线；让媒体容器上下间距配合节拍就能立刻接回来。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "工具型表单、复杂表格或高度自由的瀑布流卡片里不必死抠每一行字都踩绝对基线，保持统一的 4/8 倍数间距节奏就够清爽。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["typography", "grid"],
    },
  ],
  lessonPractice: {
    title:
      "双栏博客里，左栏标题和右栏正文开头是对齐的，但往下读三行后，左右两栏的文字越来越错位。最可能的原因是？",
    options: [
      {
        id: "mismatched-rhythm",
        label: "左右栏文字的行高或段间距没有按同一基线节拍设置成整数倍",
        feedback: "对。行高差哪怕一两像素，滚几行后就会累积出肉眼可见的参差错位。",
        correct: true,
      },
      {
        id: "font-color",
        label: "左栏标题颜色比右栏正文深了一点",
        feedback: "颜色深浅不影响文字的垂直行位置。",
        correct: false,
      },
      {
        id: "missing-border",
        label: "两栏之间少画了一条竖直分割线",
        feedback: "画分割线遮不住文字行错位，反而让错位看起来更刺眼。",
        correct: false,
      },
    ],
    en: {
      title:
        "In a two-column editorial layout, the first lines match at the top, yet by line four the two columns drift noticeably out of sync. What is the likeliest cause?",
      options: [
        {
          id: "mismatched-rhythm",
          label:
            "Line heights and paragraph spacing do not follow clean multiples of a shared baseline rhythm",
          feedback:
            "Correct. Even a 1–2px mismatch compounds across lines until neighboring columns visibly drift.",
          correct: true,
        },
        {
          id: "font-color",
          label: "The left heading is darker than the right body copy",
          feedback: "Text color does not shift vertical line alignment.",
          correct: false,
        },
        {
          id: "missing-border",
          label: "There is no vertical divider rule between the columns",
          feedback: "A divider actually highlights misaligned baselines instead of fixing them.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "给这套文章和双栏排版建立统一的基线网格节拍：正文行高、标题行高和段落上下留白都按同一基准单位的整数倍排齐，让左右两栏的文字行稳稳踩在同一批水平线上，看起来端正舒展。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Align this editorial layout to a consistent baseline grid: set body line-height, heading heights, and vertical margins to clean multiples of one base rhythm so neighboring columns lock neatly onto the same horizontal lines.",
    },
  },
  en: {
    quote:
      "The text lines in the left and right columns look slightly off-step—lock all headings, line heights, and spacing onto one consistent horizontal rhythm.",
    tagline:
      "An invisible stack of evenly spaced horizontal guides that aligns text baselines and vertical spacing across columns.",
    desc: "Editorial sites and magazines feel calm because neighboring columns share a steady vertical beat. By setting line-heights and vertical margins to multiples of a single base unit (like 4px or 8px), headings and body paragraphs stay visually locked together down the page.",
    demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><text x="100" y="76" text-anchor="middle" font-size="46" font-weight="750">Ag  Bb</text><path d="M10 35H190M10 76H190M10 91H190" fill="none" stroke="var(--brand)" stroke-width="1"/></svg>',
    modules: [
      {
        type: "concept-visual",
        title: "Do both columns share a baseline?",
        visualKind: "baseline-grid",
        example: {
          label: "Baseline Grid",
          steps: [
            {
              id: "baseline-grid__0",
              label: "Read across",
              demo: "<div>Read across</div>",
              caption: "Follow the bottoms of letters across columns to check alignment.",
              action: {
                label: "Count whole lines",
                target: "baseline-grid__1",
              },
            },
            {
              id: "baseline-grid__1",
              label: "Count whole lines",
              demo: "<div>Count whole lines</div>",
              caption: "Size images and blocks in line increments so text resumes on the grid.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Read across",
            text: "Follow the bottoms of letters across columns to check alignment.",
          },
          {
            title: "Count whole lines",
            text: "Size images and blocks in line increments so text resumes on the grid.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Consistent spacing is usually enough for forms, complex tables and free layouts.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["typography", "grid"],
      },
    ],
    lessonPractice: {
      title:
        "In a two-column editorial layout, the first lines match at the top, yet by line four the two columns drift noticeably out of sync. What is the likeliest cause?",
      options: [
        {
          id: "mismatched-rhythm",
          label:
            "Line heights and paragraph spacing do not follow clean multiples of a shared baseline rhythm",
          feedback:
            "Correct. Even a 1–2px mismatch compounds across lines until neighboring columns visibly drift.",
          correct: true,
        },
        {
          id: "font-color",
          label: "The left heading is darker than the right body copy",
          feedback: "Text color does not shift vertical line alignment.",
          correct: false,
        },
        {
          id: "missing-border",
          label: "There is no vertical divider rule between the columns",
          feedback: "A divider actually highlights misaligned baselines instead of fixing them.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Align this editorial layout to a consistent baseline grid: set body line-height, heading heights, and vertical margins to clean multiples of one base rhythm so neighboring columns lock neatly onto the same horizontal lines.",
    },
    learning: {
      assumes:
        "The text lines in the left and right columns look slightly off-step—lock all headings, line heights, and spacing onto one consistent horizontal rhythm.",
      outcome:
        "Do both columns share a baseline? Follow the bottoms of letters across columns to check alignment.",
    },
    distinctions: [
      {
        targetId: "grid",
        label: "Grid",
        text: "{c:grid} aligns layout blocks. An invisible stack of evenly spaced horizontal guides that aligns text baselines and vertical spacing across columns.",
      },
    ],
  },
});
