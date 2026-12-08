import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "editorial-split",
  name: "Editorial Split",
  cn: "编辑部不对称分栏",
  cat: "页面布局",
  quote: "首屏别做成呆板的左右五五开，左边留窄一点放标题和简短介绍，右边给大图多留些空间。",
  tagline: "把左右两栏做成一窄一宽，让文字和主图自然分出主次的版式。",
  desc: "产品发布页或品牌首页常用这种排法：左边占一小块，放标题、一两行简介和按钮；右边占更大面积，完整展示产品图。两边体量拉开后，页面会比五五平分更有层次。它适合字少图大的展示区；如果左右都要放复杂表单或大段文字，还是均分或单栏更好读，手机上也要自动改成上下排列。",
  aliases: ["Editorial Split Layout", "编辑部双栏", "不对称分栏", "杂志感分栏", "非对称双栏"],
  prerequisites: ["split-screen-layout", "grid"],
  references: [
    {
      title: "CSS Grid 布局基础指南",
      title_en: "CSS Grid Layout Guide",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout",
    },
    {
      title: "Web 网格与不对称版式编排",
      title_en: "Grid Systems in Graphic Design & Web Layout",
      source: "web.dev",
      url: "https://web.dev/learn/design/macro-layouts",
    },
  ],
  distinctions: [
    {
      targetId: "split-screen-layout",
      label: "分屏布局",
      text: "{c:split-screen-layout} 泛指把页面分成左右两块，常见的是左右五五平分；{c:editorial-split} 刻意做成一窄一宽（比如 4:8），让文字和主图拉开主次。",
    },
    {
      targetId: "style-editorial",
      label: "杂志编辑风",
      text: "{c:style-editorial} 是包含字体、配色和整体气质的整套视觉风格；{c:editorial-split} 只指「窄文宽图」这一种分栏骨架，配极简、深色或现代风都行。",
    },
  ],
  learning: {
    assumes: "见过左右分栏的网页，想让首屏看起来更有主次，而不是机械对半切。",
    outcome: "能清楚告诉 AI 哪边窄、哪边宽、窄栏少写字，以及手机端怎么改成上下排。",
  },
  lessonPractice: {
    title:
      "产品发布页改成左窄右宽的分栏后，左边塞了三段长介绍和六个按钮，文字被挤成细长一条，比右边大图还高。怎么改最合适？",
    options: [
      {
        id: "trim-copy",
        label: "把左栏精简成标题、一两行简介和一个主按钮，其余说明放到下面章节",
        feedback: "对。窄栏只放最关键的话，左右高度才能平衡，主图也才撑得住场。",
        correct: true,
      },
      {
        id: "shrink-font",
        label: "把左栏字号全部缩到 10px 并压紧行距，硬把所有文案塞进去",
        feedback: "字小到看不清只会让读者直接关掉页面，不如删减文字来得实在。",
        correct: false,
      },
      {
        id: "force-mobile-split",
        label: "在手机上也强行保持左右分栏，免得页面变长",
        feedback: "手机屏幕本来就窄，再左右切开每行只能放两三个字，应该直接改成上下排列。",
        correct: false,
      },
    ],
    en: {
      title:
        "After switching a launch hero to a narrow-left, wide-right split, the left column is packed with three long paragraphs and six buttons, stretching far taller than the visual. How should you fix it?",
      options: [
        {
          id: "trim-copy",
          label:
            "Trim the left column to a headline, a short intro, and one main button, moving extra details below",
          feedback:
            "Correct. An asymmetric split only works when the narrow side stays concise so both sides stay balanced.",
          correct: true,
        },
        {
          id: "shrink-font",
          label: "Shrink the left text to 10px with tight line spacing so everything fits",
          feedback:
            "Tiny, cramped text is painful to read; editing the copy is much better than shrinking the font.",
          correct: false,
        },
        {
          id: "force-mobile-split",
          label: "Keep the side-by-side split on mobile phones so the hero stays short",
          feedback:
            "On narrow phone screens, a side-by-side split leaves only a few words per line; stack the columns vertically instead.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "把首屏改成编辑部不对称分栏：电脑端左窄右宽（大约 4:8），左边只放标题、两行简介和一个按钮，右边完整展示主图并多留白；手机端自动改成上下排，先文字后图片。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Turn the hero into an asymmetric editorial split: keep the left column narrow for a headline, a two-line intro, and one button, and give the right side roughly two-thirds of the width for the main visual with generous whitespace. Stack it vertically on mobile with the text above the image.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="lex-card lex-editorial"><div class="lex-ed-grid"><div class="lex-ed-copy"><span class="lex-ed-eyebrow">09</span><strong>光影与秩序</strong><span class="lex-ed-line"></span><span class="lex-ed-line is-short"></span><span class="lex-ed-cta">查看案例 →</span></div><div class="lex-ed-visual"><div class="lex-ed-art" aria-hidden="true"><i class="lex-ed-arch"></i><i class="lex-ed-dot"></i></div></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "切换对比：五五均分 vs 编辑部不对称分栏",
      visualKind: "editorial-split",
      example: {
        label: "编辑部不对称分栏比例对比",
        steps: [
          {
            id: "editorial-split__asymmetric",
            label: "编辑部不对称分栏",
            demo: '<header class="record-header"><strong>一窄一宽 · 主次清晰</strong><span class="record-status is-success">推荐</span></header><div class="record-content"><div class="record-row"><span>观感</span><strong class="is-success">文字收在左侧，主图舒展开，第一眼就能抓住重点</strong></div></div>',
            caption: "左边收住文字，右边给大图留出空间，页面立刻比五五均分更有主次。",
            action: {
              label: "对比普通 5:5 均分",
              target: "editorial-split__even",
            },
          },
          {
            id: "editorial-split__even",
            label: "普通 5:5 均分",
            demo: '<header class="record-header"><strong>左右对半 · 容易平淡</strong><span class="record-status">对照</span></header><div class="record-content"><div class="record-row"><span>观感</span><strong>两边一样宽，文字区空荡、主图又被挤小</strong></div></div>',
            caption: "左右各占一半时，两边重量一样，看久了容易像千篇一律的模板页。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "做好这种分栏的两个关键",
      items: [
        {
          title: "窄栏少写字，别抢主图的风头",
          text: "左边的文字区只放标题、一两行简介和一个按钮。详细参数和补充说明放到下面，别让文字拉得比右边图片还长。",
        },
        {
          title: "少套边框，靠留白和对齐分清层次",
          text: "文字和图片对齐同一条上沿或下沿，中间留出干净的空隙就行，不要在每一栏外面再套一层层圆角卡片。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候不适合用",
      text: "如果左右两块内容同样重要（比如数据对比表、双列设置表单），或者在手机窄屏上浏览，就别硬套一窄一宽。移动端直接切成单栏上下排，读起来才舒服。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["split-screen-layout", "sticky-split", "style-editorial"],
    },
  ],
  en: {
    quote:
      "Do not split the hero 50/50 like a default template—keep the left side narrow for crisp copy and give the main visual room to shine.",
    tagline:
      "A two-column layout that pairs a narrow text column with a wider visual column to create clear hierarchy.",
    desc: "Product launches and studio homepages often give roughly a third of the width to a headline, a short intro, and a button, leaving the rest for the main visual. Pulling the proportions apart immediately feels more intentional than an even 50/50 split. Skip it for dense forms or equal comparisons, and stack vertically on small screens.",
    demo: '<div class="lex-card lex-editorial"><div class="lex-ed-grid"><div class="lex-ed-copy"><span class="lex-ed-eyebrow">09</span><strong>Calm Scale</strong><span class="lex-ed-line"></span><span class="lex-ed-line is-short"></span><span class="lex-ed-cta">Read story →</span></div><div class="lex-ed-visual"><div class="lex-ed-art" aria-hidden="true"><i class="lex-ed-arch"></i><i class="lex-ed-dot"></i></div></div></div></div>',
    learning: {
      assumes:
        "You have seen standard two-column pages and want stronger hierarchy instead of an even split.",
      outcome:
        "Ask an AI Agent clearly for asymmetric proportions, concise narrow-column copy, and clean mobile stacking.",
    },
    distinctions: [
      {
        targetId: "split-screen-layout",
        label: "Split Screen Layout",
        text: "{c:split-screen-layout} covers any two-column split, most commonly an even 50/50 layout. {c:editorial-split} deliberately makes one side narrower and the other wider so the visual takes the lead.",
      },
      {
        targetId: "style-editorial",
        label: "Editorial Style",
        text: "{c:style-editorial} is a full visual direction covering fonts, tones, and imagery. {c:editorial-split} is just the narrow-text, wide-visual column structure and works with any visual style.",
      },
    ],
    lessonPractice: {
      title:
        "After switching a launch hero to a narrow-left, wide-right split, the left column is packed with three long paragraphs and six buttons, stretching far taller than the visual. How should you fix it?",
      options: [
        {
          id: "trim-copy",
          label:
            "Trim the left column to a headline, a short intro, and one main button, moving extra details below",
          feedback:
            "Correct. An asymmetric split only works when the narrow side stays concise so both sides stay balanced.",
          correct: true,
        },
        {
          id: "shrink-font",
          label: "Shrink the left text to 10px with tight line spacing so everything fits",
          feedback:
            "Tiny, cramped text is painful to read; editing the copy is much better than shrinking the font.",
          correct: false,
        },
        {
          id: "force-mobile-split",
          label: "Keep the side-by-side split on mobile phones so the hero stays short",
          feedback:
            "On narrow phone screens, a side-by-side split leaves only a few words per line; stack the columns vertically instead.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Turn the hero into an asymmetric editorial split: keep the left column narrow for a headline, a two-line intro, and one button, and give the right side roughly two-thirds of the width for the main visual with generous whitespace. Stack it vertically on mobile with the text above the image.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Compare an even 50/50 split with an editorial split",
        visualKind: "editorial-split",
        example: {
          label: "Editorial split comparison",
          steps: [
            {
              id: "editorial-split__asymmetric",
              label: "Editorial split",
              demo: '<header class="record-header"><strong>Narrow copy, wide visual</strong><span class="record-status is-success">Clear focus</span></header><div class="record-content"><div class="record-row"><span>Result</span><strong class="is-success">Copy stays tight while the focal image commands attention</strong></div></div>',
              caption:
                "Giving the visual most of the horizontal space makes the hierarchy obvious at a glance.",
              action: {
                label: "Compare 50/50 split",
                target: "editorial-split__even",
              },
            },
            {
              id: "editorial-split__even",
              label: "Standard 5:5 split",
              demo: '<header class="record-header"><strong>Equal halves</strong><span class="record-status">Flat weight</span></header><div class="record-content"><div class="record-row"><span>Result</span><strong>Both sides carry equal weight and feel like a generic template</strong></div></div>',
              caption:
                "Splitting the page down the middle gives neither side priority and cramps the main image.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Two habits that make it look polished",
        items: [
          {
            title: "Keep the narrow column short",
            text: "Stick to a headline, a short intro, and one action. Move detailed specs lower on the page so text never towers over the visual.",
          },
          {
            title: "Use whitespace instead of extra boxes",
            text: "Align the text and image cleanly and separate them with open space rather than wrapping every column in nested bordered cards.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to skip it",
        text: "Avoid forcing asymmetric columns when two sides deserve equal weight—like comparison tables or multi-column forms—and always collapse into a single vertical stack on mobile.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["split-screen-layout", "sticky-split", "style-editorial"],
      },
    ],
  },
});
