import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "editorial-split",
  name: "Editorial Split",
  cn: "编辑部不对称分栏",
  cat: "页面布局",
  quote: "别把首屏做成呆板的左右五五开，左边留窄栏放精简文字和留白，右边给大图留出呼吸感。",
  tagline: "用非对称栏宽比例搭配克制留白，把核心叙事文字与主视觉区拉开主次层级的双栏布局。",
  desc: "例如设计工作室首页或产品发布页，左侧用 4 栏宽度放期号、短标题与一段导语，右侧用 8 栏宽度承接主视觉或产品画框，视线会自然先落到主图再回到左栏文字。它适合信息精简的展示型区块；若左右都需要承载复杂表单或长表格，均分或单栏会更易用，且窄屏下必须退回上下堆叠。",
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
      text: "{c:split-screen-layout} 泛指把视口分成左右两块（常见 50/50 均分，如左图右登录表）；{c:editorial-split} 刻意采用 4:8、5:7 等不对称栏宽并强调留白与阅读节奏，突出主次层级。",
    },
    {
      targetId: "style-editorial",
      label: "杂志编辑风",
      text: "{c:style-editorial} 是覆盖字体、配色、纸感与排版气质的整套视觉风格；{c:editorial-split} 仅指其中“窄文宽图、不对称分栏”这一具体页面骨架，可搭配极简、深色或瑞士等多种视觉风格。",
    },
  ],
  learning: {
    assumes: "见过左右分栏网页，希望页面更有主次和呼吸感，而不是机械对半切。",
    outcome:
      "能向 AI 说清不对称栏宽比例、窄栏内容字数约束与窄屏堆叠断点，避免做出拥挤或比例失衡的分栏。",
  },
  lessonPractice: {
    title:
      "产品发布页改成 4:8 编辑部不对称分栏后，左侧窄栏塞了三段长介绍和六个按钮，文字被挤成细长竖条且高度远超右侧主图。应该怎么调整？",
    options: [
      {
        id: "trim-copy",
        label: "精简左栏为标题、简短导语和主操作，保持克制留白并让窄栏高度与主视觉平衡",
        feedback:
          "对。不对称分栏成立的前提是窄栏内容高度精炼；把补充说明移到下方章节，才能保住呼吸感与主次节奏。",
        correct: true,
      },
      {
        id: "shrink-font",
        label: "把左栏字号全部缩到 10px 并取消行距，硬把所有文案塞进同一高度",
        feedback: "过度压缩字号和行距会直接破坏可读性，违背编辑部排版“易读且从容”的初衷。",
        correct: false,
      },
      {
        id: "force-mobile-split",
        label: "在手机端也强行保持左右 4:8 分栏，避免页面变长",
        feedback:
          "手机宽度有限，强行左右分栏只会让左栏每行只能塞两三个字；移动端应切换为上下堆叠。",
        correct: false,
      },
    ],
    en: {
      title:
        "After switching a launch hero to a 4:8 editorial split, the narrow left column is packed with three long paragraphs and six buttons, stretching far taller than the visual. How should you fix it?",
      options: [
        {
          id: "trim-copy",
          label:
            "Edit the narrow column down to headline, brief lead, and primary action so copy and visual stay balanced",
          feedback:
            "Correct. An asymmetric split relies on concise copy in the narrow column; moving secondary details below preserves hierarchy and breathing room.",
          correct: true,
        },
        {
          id: "shrink-font",
          label: "Shrink the left-column text to 10px with tight line-height so everything fits",
          feedback:
            "Crushing font size and line-height ruins legibility and defeats the calm readability of editorial layouts.",
          correct: false,
        },
        {
          id: "force-mobile-split",
          label: "Keep the 4:8 side-by-side split on mobile phones so the hero stays short",
          feedback:
            "Keeping an asymmetric side-by-side split on narrow mobile screens leaves only a few words per line; stack the columns vertically on mobile.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把首屏改成编辑部不对称分栏（Editorial Split）：桌面端使用 CSS Grid 12 栏，左侧占 4 栏放期号标签、主标题、2 行以内简短导语和 1 个主按钮，右侧占 8 栏展示大尺寸产品画框并保留留白边距；标题与导语保持清晰对比度，不要堆砌多余装饰卡片。屏幕宽度小于 900px 时自动切换为上下堆叠（先标题后主图）。改完后检查 1440px、900px 与 390px 宽度下的比例与换行。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Rebuild the hero as an Editorial Split using a 12-column CSS Grid on desktop: allocate 4 columns on the left for an issue eyebrow, display headline, a two-line lead, and one primary CTA, and 8 columns on the right for the main visual frame with generous whitespace. Keep contrast sharp without nested decorative cards, and stack vertically below 900px (headline first, visual below). Verify proportions and line wrapping at 1440px, 900px, and 390px.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="lex-card lex-editorial"><div class="lex-ed-grid"><div class="lex-ed-copy"><span class="lex-ed-eyebrow">ISSUE 09</span><strong>克制留白</strong><span class="lex-ed-line"></span><span class="lex-ed-line is-short"></span><span class="lex-ed-cta">阅读专题 →</span></div><div class="lex-ed-visual"><span class="lex-ed-ratio">4 : 8</span><div class="lex-ed-art" aria-hidden="true"><i class="lex-ed-arch"></i><i class="lex-ed-dot"></i></div><span class="lex-ed-cap">主视觉叙事区</span></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "切换栏宽比例，对比均分与编辑部不对称分栏的节奏差异",
      visualKind: "editorial-split",
      example: {
        label: "编辑部不对称分栏比例对比",
        steps: [
          {
            id: "editorial-split__asymmetric",
            label: "4:8 编辑部不对称",
            demo: '<header class="record-header"><strong>4 : 8 不对称分栏</strong><span class="record-status is-success">主次清晰</span></header><div class="record-content"><div class="record-row"><span>视觉节奏</span><strong class="is-success">窄栏稳住导语，宽栏释放主视觉张力</strong></div></div>',
            caption: "4:8 比例把阅读区与展示区明确拉开主次，克制的留白让文字与画面互不抢戏。",
            action: {
              label: "对比 50/50 均分",
              target: "editorial-split__even",
            },
          },
          {
            id: "editorial-split__even",
            label: "50/50 均分（平庸）",
            demo: '<header class="record-header"><strong>50 / 50 平均对半</strong><span class="record-status">主次趋同</span></header><div class="record-content"><div class="record-row"><span>视觉节奏</span><strong>左右体量相等，容易显得像常规模板页</strong></div></div>',
            caption: "左右各占一半时，文字区留出大片无意义空白，主视觉又不够舒展，缺乏编辑部节奏。",
            action: {
              label: "切换到 5:7 反转焦点",
              target: "editorial-split__inverted",
            },
          },
          {
            id: "editorial-split__inverted",
            label: "5:7 反转焦点",
            demo: '<header class="record-header"><strong>7 : 5 左图右文反转</strong><span class="record-status is-success">交替节奏</span></header><div class="record-content"><div class="record-row"><span>视觉节奏</span><strong class="is-success">长页面相邻章节交替方向，避免视觉疲劳</strong></div></div>',
            caption:
              "在多章节展示页中，相邻区块可改为左图右文的 7:5 比例，既维持不对称感又让视线有节奏地流动。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "编辑部不对称分栏怎么搭才好看",
      items: [
        {
          title: "窄栏严格控字数，宽栏给足呼吸感",
          text: "4 栏或 5 栏的文字区只放期号、主标题、简短导语和一个行动入口；把详细参数和补充说明放到后续区块，避免文字拖得比右侧主图还长。",
        },
        {
          title: "用基线对齐和细线代替厚重边框",
          text: "文字与主视觉尽量共享同一条顶部或底部对齐线，区隔信息时用留白或 1px 细线，不要在每一栏外面再套多层圆角卡片。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候不该用不对称分栏",
      text: "需要用户同时对比两份同等重要的数据、填写复杂双列配置表单，或者在手机窄屏下浏览时，不应硬套不对称分栏。平板与移动端应及时切回单栏上下堆叠，确保行宽易读。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["split-screen-layout", "sticky-split", "style-editorial"],
    },
  ],
  en: {
    quote:
      "Do not split the hero 50/50 like a default template—keep a narrow column for crisp copy on the left and give the visual generous room on the right.",
    tagline:
      "A two-column layout that pairs asymmetric column widths with restrained whitespace to establish clear visual hierarchy between copy and focal media.",
    desc: "On a studio homepage or product launch section, giving 4 grid columns to an issue tag, headline, and short lead while dedicating 8 columns to the hero frame creates calm hierarchy and breathing room. It works best for concise editorial blocks; dense forms or side-by-side comparisons belong in balanced or stacked layouts, and narrow screens should collapse into a single column.",
    demo: '<div class="lex-card lex-editorial"><div class="lex-ed-grid"><div class="lex-ed-copy"><span class="lex-ed-eyebrow">ISSUE 09</span><strong>Calm Scale</strong><span class="lex-ed-line"></span><span class="lex-ed-line is-short"></span><span class="lex-ed-cta">Read story →</span></div><div class="lex-ed-visual"><span class="lex-ed-ratio">4 : 8</span><div class="lex-ed-art" aria-hidden="true"><i class="lex-ed-arch"></i><i class="lex-ed-dot"></i></div><span class="lex-ed-cap">Primary visual</span></div></div></div>',
    learning: {
      assumes:
        "You have seen standard two-column pages and want stronger hierarchy instead of an even split.",
      outcome:
        "Specify asymmetric column ratios, narrow-column copy limits, and vertical stacking breakpoints when asking an AI Agent to build editorial sections.",
    },
    distinctions: [
      {
        targetId: "split-screen-layout",
        label: "Split Screen Layout",
        text: "{c:split-screen-layout} covers any two-pane division, often an equal 50/50 split such as artwork beside a login form. {c:editorial-split} intentionally uses asymmetric ratios like 4:8 or 5:7 with deliberate whitespace to prioritize one side.",
      },
      {
        targetId: "style-editorial",
        label: "Editorial Style",
        text: "{c:style-editorial} defines a complete visual direction including typography, paper tones, and photography mood. {c:editorial-split} is purely the asymmetric column skeleton and works with minimal, dark, or Swiss visual styles.",
      },
    ],
    lessonPractice: {
      title:
        "After switching a launch hero to a 4:8 editorial split, the narrow left column is packed with three long paragraphs and six buttons, stretching far taller than the visual. How should you fix it?",
      options: [
        {
          id: "trim-copy",
          label:
            "Edit the narrow column down to headline, brief lead, and primary action so copy and visual stay balanced",
          feedback:
            "Correct. An asymmetric split relies on concise copy in the narrow column; moving secondary details below preserves hierarchy and breathing room.",
          correct: true,
        },
        {
          id: "shrink-font",
          label: "Shrink the left-column text to 10px with tight line-height so everything fits",
          feedback:
            "Crushing font size and line-height ruins legibility and defeats the calm readability of editorial layouts.",
          correct: false,
        },
        {
          id: "force-mobile-split",
          label: "Keep the 4:8 side-by-side split on mobile phones so the hero stays short",
          feedback:
            "Keeping an asymmetric side-by-side split on narrow mobile screens leaves only a few words per line; stack the columns vertically on mobile.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Rebuild the hero as an Editorial Split using a 12-column CSS Grid on desktop: allocate 4 columns on the left for an issue eyebrow, display headline, a two-line lead, and one primary CTA, and 8 columns on the right for the main visual frame with generous whitespace. Keep contrast sharp without nested decorative cards, and stack vertically below 900px (headline first, visual below). Verify proportions and line wrapping at 1440px, 900px, and 390px.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Switch column ratios to compare an even split against an editorial split",
        visualKind: "editorial-split",
        example: {
          label: "Editorial split ratio comparison",
          steps: [
            {
              id: "editorial-split__asymmetric",
              label: "4:8 Editorial",
              demo: '<header class="record-header"><strong>4 : 8 Asymmetric Split</strong><span class="record-status is-success">Clear hierarchy</span></header><div class="record-content"><div class="record-row"><span>Visual rhythm</span><strong class="is-success">Narrow column anchors copy while wide column showcases media</strong></div></div>',
              caption:
                "A 4:8 split separates reading copy from the focal frame so neither competes for dominance.",
              action: {
                label: "Compare 50/50 even split",
                target: "editorial-split__even",
              },
            },
            {
              id: "editorial-split__even",
              label: "50/50 Even",
              demo: '<header class="record-header"><strong>50 / 50 Equal Halves</strong><span class="record-status">Flat weight</span></header><div class="record-content"><div class="record-row"><span>Visual rhythm</span><strong>Equal halves feel generic and leave awkward empty space</strong></div></div>',
              caption:
                "Splitting the canvas evenly gives both sides identical visual weight, making the section feel like a stock template.",
              action: {
                label: "Try 7:5 inverted rhythm",
                target: "editorial-split__inverted",
              },
            },
            {
              id: "editorial-split__inverted",
              label: "7:5 Inverted",
              demo: '<header class="record-header"><strong>7 : 5 Visual-First Flip</strong><span class="record-status is-success">Alternating flow</span></header><div class="record-content"><div class="record-row"><span>Visual rhythm</span><strong class="is-success">Alternating sides across sections keeps long pages engaging</strong></div></div>',
              caption:
                "Flipping the wide visual to the left in the next section maintains asymmetry while refreshing eye movement.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What makes an editorial split feel intentional",
        items: [
          {
            title: "Keep the narrow column disciplined",
            text: "Limit the 4- or 5-column rail to an eyebrow, headline, brief lead, and one primary action. Move detailed specs below so text never towers over the media.",
          },
          {
            title: "Align edges with whitespace instead of heavy boxes",
            text: "Share a clean top or baseline edge between text and media, using spacing or 1px hairlines rather than wrapping every column in nested bordered cards.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to skip an asymmetric split",
        text: "Avoid forcing asymmetric columns when users need to compare two equal datasets, fill out multi-column forms, or browse on mobile screens. Always collapse cleanly into a stacked single column on narrow viewports.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["split-screen-layout", "sticky-split", "style-editorial"],
      },
    ],
  },
});
