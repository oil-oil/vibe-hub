import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "variable-font",
  name: "Variable Font",
  cn: "可变字体",
  cat: "文字",
  aliases: ["可变字体轴", "Variable Font Axes", "动态字重字体"],
  prerequisites: ["typography"],
  quote:
    "不要为了几个粗细加载六七个字体文件，换一套可变字体，一个文件就能连续平滑调出任意粗细，交互时还能顺滑过渡。",
  tagline:
    "把细体、常规、粗体甚至宽窄和斜度打包进同一个字体文件里，支持连续无级调节的现代字体格式。",
  desc: "传统网页想同时用细体、常规、中粗、特粗，就得加载四五个独立字体文件，拖慢首屏还只能在固定档位间生硬跳变。可变字体用一个文件内置了连续变化轴（常见如字重、字宽、斜度），既省下载体积，又能按屏幕深浅模式微调精确字重（比如深色模式下把字稍微调细一点防发虚），甚至做出悬停平滑变粗的细腻排版动效。",
  distinctions: [
    {
      targetId: "typography",
      label: "常规静态字体",
      text: "在{c:typography}中，静态字体每种粗细都是单独一个文件，只能在 400、500、700 几个台阶间硬跳；{c:variable-font} 一个文件就能在区间里丝滑调出任意中间值（比如 460）。",
    },
  ],
  learning: {
    assumes: "见过加载很多字体文件导致网页闪一下，或见过鼠标滑过标题字重平滑变粗的效果。",
    outcome: "知道用一个可变字体替代多份静态字体包，既提速又能精细控制字重与微动效。",
  },
  references: [
    {
      title: "MDN: Variable fonts guide",
      title_en: "MDN: Variable fonts guide",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_fonts/Variable_fonts_guide",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><text x="100" y="44" text-anchor="middle" font-size="25" font-weight="750">Thin</text><text x="100" y="98" text-anchor="middle" font-size="58" font-weight="750">Bold</text></svg>',
  modules: [
    {
      type: "concept-visual",
      title: "拖动滑块，看看笔画怎么变化",
      visualKind: "variable-font",
      example: {
        label: "可变字体",
        steps: [
          {
            id: "variable-font__0",
            label: "一个文件顶多份字重，首屏更快",
            demo: "<div>一个文件顶多份字重，首屏更快</div>",
            caption:
              "需要 3 种以上粗细或宽度时，可变字体通常比拼一堆静态文件总体积更小、网络请求更少。",
            action: {
              label: "能调出“450”这种微妙中间态",
              target: "variable-font__1",
            },
          },
          {
            id: "variable-font__1",
            label: "能调出“450”这种微妙中间态",
            demo: "<div>能调出“450”这种微妙中间态</div>",
            caption:
              "有时 400 太单薄、500 又偏重，尤其在深色背景下；可变字体让你精准落在最舒服的中间值上。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "一个文件顶多份字重，首屏更快",
          text: "需要 3 种以上粗细或宽度时，可变字体通常比拼一堆静态文件总体积更小、网络请求更少。",
        },
        {
          title: "能调出“450”这种微妙中间态",
          text: "有时 400 太单薄、500 又偏重，尤其在深色背景下；可变字体让你精准落在最舒服的中间值上。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "如果全站只用常规体一个字重，单个静态小字集反而比完整可变字体更轻；此外不要把大段正文放进持续变化的字重动画里，会引起每行不断换行抖动。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["typography"],
    },
  ],
  lessonPractice: {
    title:
      "一个内容网站为了设计细腻，加载了 6 个不同粗细的静态字体文件，首屏文字加载变慢。换可变字体最直接的好处是？",
    options: [
      {
        id: "single-file-continuous",
        label: "合并成一个可变字体文件减少请求和体积，还能按需微调任意中间字重",
        feedback: "对。用单文件替代多份静态字重包，性能与排版精细度一举两得。",
        correct: true,
      },
      {
        id: "auto-translate",
        label: "可变字体会自动把英文文案翻译成中文",
        feedback: "可变字体控制的是字形轴（粗细、宽窄、斜度等），与语言翻译无关。",
        correct: false,
      },
      {
        id: "infinite-styles",
        label: "在同一句话里把每个字设成不同粗细和倾斜度",
        feedback: "能力强不代表要滥用，保持克制统一的字重层级依然是首要原则。",
        correct: false,
      },
    ],
    en: {
      title:
        "A content site loads 6 separate static weight files for one typeface, slowing initial text paint. What is the main win of switching to a variable font?",
      options: [
        {
          id: "single-file-continuous",
          label:
            "Consolidate into one font file with fewer requests while unlocking smooth intermediate weights",
          feedback:
            "Correct. One variable font replaces multiple static weights and lets you dial exact optical weights.",
          correct: true,
        },
        {
          id: "auto-translate",
          label: "It automatically translates English headings into other languages",
          feedback: "Variable fonts control glyph axes like weight and width, not translation.",
          correct: false,
        },
        {
          id: "infinite-styles",
          label: "Give every single letter in a paragraph a different weight and slant",
          feedback: "Restraint still rules—continuous axes are for precision, not visual chaos.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "把当前引入的多份静态字重文件换成对应的可变字体版本：只加载一个主字体文件，标题与正文按需要微调精确字重，深色模式下把正文稍微调轻一点防止发亮发糊。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Replace the multiple static weight font files with their single variable font counterpart: load one file, fine-tune exact weights for headings and body, and dial body weight slightly lighter in dark mode so text stays crisp.",
    },
  },
  en: {
    quote:
      "Stop loading six separate font files just for different weights—use one variable font so we can dial any weight smoothly.",
    tagline:
      "A single font file that contains continuous axes—such as weight, width, or slant—instead of separate static files for each style.",
    desc: "Instead of shipping five static font files and jumping rigidly between 400 and 700, a variable font loads once and lets you fine-tune exact weights (like slightly lighter body copy in dark mode) or animate weight smoothly on hover.",
    demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><text x="100" y="44" text-anchor="middle" font-size="25" font-weight="750">Thin</text><text x="100" y="98" text-anchor="middle" font-size="58" font-weight="750">Bold</text></svg>',
    modules: [
      {
        type: "concept-visual",
        title: "Drag to change the stroke weight",
        visualKind: "variable-font",
        example: {
          label: "Variable Font",
          steps: [
            {
              id: "variable-font__0",
              label: "Share one file",
              demo: "<div>Share one file</div>",
              caption: "A variable face can replace several separate weights and reduce downloads.",
              action: {
                label: "Try an in-between weight",
                target: "variable-font__1",
              },
            },
            {
              id: "variable-font__1",
              label: "Try an in-between weight",
              demo: "<div>Try an in-between weight</div>",
              caption: "Slide between regular and bold to find the right contrast.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Share one file",
            text: "A variable face can replace several separate weights and reduce downloads.",
          },
          {
            title: "Try an in-between weight",
            text: "Slide between regular and bold to find the right contrast.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "One static cut can be lighter if you use only one weight. Animating whole paragraphs can cause reflow.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["typography"],
      },
    ],
    lessonPractice: {
      title:
        "A content site loads 6 separate static weight files for one typeface, slowing initial text paint. What is the main win of switching to a variable font?",
      options: [
        {
          id: "single-file-continuous",
          label:
            "Consolidate into one font file with fewer requests while unlocking smooth intermediate weights",
          feedback:
            "Correct. One variable font replaces multiple static weights and lets you dial exact optical weights.",
          correct: true,
        },
        {
          id: "auto-translate",
          label: "It automatically translates English headings into other languages",
          feedback: "Variable fonts control glyph axes like weight and width, not translation.",
          correct: false,
        },
        {
          id: "infinite-styles",
          label: "Give every single letter in a paragraph a different weight and slant",
          feedback: "Restraint still rules—continuous axes are for precision, not visual chaos.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Replace the multiple static weight font files with their single variable font counterpart: load one file, fine-tune exact weights for headings and body, and dial body weight slightly lighter in dark mode so text stays crisp.",
    },
    learning: {
      assumes:
        "Stop loading six separate font files just for different weights—use one variable font so we can dial any weight smoothly.",
      outcome:
        "Drag to change the stroke weight A variable face can replace several separate weights and reduce downloads.",
    },
    distinctions: [
      {
        targetId: "typography",
        label: "Typography",
        text: "{c:typography} covers the whole type system. A single font file that contains continuous axes—such as weight, width, or slant—instead of separate static files for each style.",
      },
    ],
  },
});
