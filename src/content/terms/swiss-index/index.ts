import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "swiss-index",
  name: "Swiss Index",
  cn: "瑞士编目索引",
  cat: "页面布局",
  quote:
    "想把作品集或更新目录做成那种极简的表格清单：前面是等宽编号，中间标题和分类，最右对齐年份，用 1px 细横线隔开。",
  tagline: "以等宽序号、严格对齐的多列元数据和 1px 细横线构成、主打高扫读效率的瑞士网格目录列表。",
  desc: "设计工作室作品归档、研究论文目录或版本发布记录常采用瑞士编目索引：每一行由 `01` 等宽编号、标题、分类标签与右对齐年份按固定列宽排成直线，用极细横线区隔，点击或悬停时再展开详情预览。它特别适合十条以上的结构化归档；若每条内容都需要直接展示大图或长摘要，卡片网格会比细行列表更直观。",
  aliases: ["瑞士网格目录", "编目索引列表", "Swiss Directory", "瑞士风格索引", "Tabular Index"],
  prerequisites: ["grid", "typography"],
  references: [
    {
      title: "CSS Grid 表格列对齐指南",
      title_en: "Basic concepts of grid layout",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Basic_concepts_of_grid_layout",
    },
    {
      title: "等宽数字 tabular-nums 排版",
      title_en: "font-variant-numeric (MDN)",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric",
    },
  ],
  distinctions: [
    {
      targetId: "style-swiss",
      label: "瑞士国际主义风",
      text: "{c:style-swiss} 是涵盖无衬线排版、高对比色块与网格美学的整体设计流派；{c:swiss-index} 是其中专用于目录、档案和清单页的“编号 + 多列字段 + 1px 细线”具体列表模式。",
    },
    {
      targetId: "grid",
      label: "网格布局",
      text: "{c:grid} 是通用的二维行列排版工具；{c:swiss-index} 把固定列轨、等宽数字（`tabular-nums`）与细横线结合，形成可快速纵向扫读的目录索引结构。",
    },
  ],
  learning: {
    assumes: "浏览过作品集列表、文档目录或更新记录，希望信息密集却依然干净利落。",
    outcome:
      "能向 AI 指定编目列轨比例、等宽数字对齐、1px 细线节奏、点击展开预览以及手机端隐藏次要列的策略。",
  },
  lessonPractice: {
    title:
      "作品集目录改成瑞士编目索引后，桌面端 5 列排得很齐，但到了 390px 手机端所有字段挤在一行里，标题被压成每个字换一行。哪种改法最合适？",
    options: [
      {
        id: "responsive-columns",
        label: "窄屏隐藏次要元信息或把分类/年份折到标题下方次行，只保留编号、标题与清晰点击热区",
        feedback:
          "对。移动端优先保住编号、标题和可点击行高，把次要标签下移成紧凑副行，就能既保住瑞士编目的利落感又不挤爆版面。",
        correct: true,
      },
      {
        id: "shrink-to-8px",
        label: "把所有列字号缩小到 8px 并禁止换行，硬塞进 390px 一行里",
        feedback: "8px 文字在手机上几乎无法阅读和点按，牺牲可读性换来的一行对齐没有实际价值。",
        correct: false,
      },
      {
        id: "add-heavy-cards",
        label: "给每一行外面都加上粗描边、渐变阴影和大圆角卡片",
        feedback: "厚重卡片装饰会破坏瑞士编目索引最核心的“细线网格 + 高效扫读”气质。",
        correct: false,
      },
    ],
    en: {
      title:
        "A portfolio archive uses a 5-column Swiss Index that looks razor-sharp on desktop, but on a 390px phone every column crams onto one line and squeezes titles into vertical stacks. What is the best fix?",
      options: [
        {
          id: "responsive-columns",
          label:
            "Hide low-priority columns or wrap category and year onto a compact secondary line while keeping index and title readable",
          feedback:
            "Correct. Preserving index, title, and tap height on mobile while tucking metadata onto a subtle sub-row keeps the crisp tabular rhythm legible.",
          correct: true,
        },
        {
          id: "shrink-to-8px",
          label: "Shrink every column to 8px with nowrap so all five columns stay on one row",
          feedback: "8px text is unreadable and impossible to tap accurately on phones.",
          correct: false,
        },
        {
          id: "add-heavy-cards",
          label: "Wrap every row in thick borders, heavy shadows, and large rounded cards",
          feedback:
            "Heavy decorative boxes undermine the hairline-grid clarity and fast vertical scanning that define a Swiss Index.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把作品/文章归档页做成「瑞士编目索引（Swiss Index）」：桌面端用统一 CSS Grid 列宽（如 `48px minmax(0, 2fr) 120px 72px`）依次排列等宽编号（`01`–`05`）、标题、分类标签和右对齐年份；编号和年份开启 `font-variant-numeric: tabular-nums`，行间仅用 `1px` 细横线分隔，不用厚重圆角卡片。支持顶部按分类筛选，点击整行时在下方平滑展开简要摘要预览；手机窄屏下把分类和年份折到标题下方次行，确保零横向溢出。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Build the archive page as a Swiss Index: use a shared CSS Grid template on desktop (such as `48px minmax(0, 2fr) 120px 72px`) for monospaced index numbers (`01`–`05`), title, category tag, and right-aligned year, with `font-variant-numeric: tabular-nums` and crisp `1px` hairline dividers instead of heavy cards. Add category filters at the top and smooth inline row expansion on click; on mobile widths, wrap category and year to a compact second line with zero horizontal overflow.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="lex-card lex-swiss"><div class="lex-sw-head"><span>NO.</span><span>项目索引</span><span>年份</span></div><div class="lex-sw-row"><code>01</code><strong>网格视觉系统</strong><em>2026</em></div><div class="lex-sw-row is-active"><code>02</code><strong>字形实验档案</strong><em>2026</em></div><div class="lex-sw-row"><code>03</code><strong>交互动效手册</strong><em>2025</em></div><div class="lex-sw-row"><code>04</code><strong>品牌官网改版</strong><em>2025</em></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "按分类筛选或点击任意编目行，感受严格网格与快速扫读效率",
      visualKind: "swiss-index",
      example: {
        label: "瑞士编目索引交互演示",
        steps: [
          {
            id: "swiss-index__all",
            label: "全量编目",
            demo: '<header class="record-header"><strong>瑞士编目 · 5 条记录</strong><span class="record-status is-success">等宽列轨对齐</span></header><div class="record-content"><div class="record-row"><span>视觉特征</span><strong class="is-success">编号、标题、分类与年份纵向成线，一扫即定位</strong></div></div>',
            caption:
              "等宽数字（`tabular-nums`）与共享 Grid 列轨让所有编号、分类和年份纵向笔直对齐，视线可以一路向下高速扫读。",
            action: {
              label: "按分类筛选",
              target: "swiss-index__filter",
            },
          },
          {
            id: "swiss-index__filter",
            label: "分类筛选",
            demo: '<header class="record-header"><strong>筛选：排版 / 系统</strong><span class="record-status">列宽保持稳定</span></header><div class="record-content"><div class="record-row"><span>体验细节</span><strong>切换筛选后列轨位置纹丝不动，视线无需重新适应</strong></div></div>',
            caption: "因为每一行共享固定列宽比例，筛选或排序时所有字段位置保持稳定，不会左右跳动。",
            action: {
              label: "点击展开行内详情",
              target: "swiss-index__inspect",
            },
          },
          {
            id: "swiss-index__inspect",
            label: "点击展开详情",
            demo: '<header class="record-header"><strong>02 · 字形实验档案（已展开）</strong><span class="record-status is-success">渐进披露</span></header><div class="record-content"><div class="record-row"><span>信息密度</span><strong class="is-success">列表保持轻薄，需要时再原位展开简介与缩略图</strong></div></div>',
            caption:
              "默认只保留最精炼的索引字段，用户点击某一行后再原位展开摘要或预览，兼顾高密度与克制感。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "做出高级感瑞士编目的 2 个细节",
      items: [
        {
          title: "数字必须开 tabular-nums，列宽由父级统一约束",
          text: "开启 `font-variant-numeric: tabular-nums` 能保证 `01` 和 `04`、`2025` 和 `2026` 占完全相同的像素宽度；所有行共用同一套 Grid 列宽，才能形成刀切般的纵向对齐线。",
        },
        {
          title: "少用重底色，用细线、字重和单一强调色区隔状态",
          text: "瑞士编目靠对齐和留白立住气场：1px 细横线做分隔，标题用中性深色加粗，元信息降低对比度，只在悬停或选中行加入极克制的底色变化或强调色编号。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "不适合瑞士编目索引的场景",
      text: "如果用户需要靠直观的大图、配色或商品外观做决策（例如电商橱窗、摄影瀑布流），纯文字细行编目会隐藏最关键的视觉信息，应优先采用画廊网格或图文卡片。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["style-swiss", "grid", "editorial-split"],
    },
  ],
  en: {
    quote:
      "Turn the portfolio archive into a razor-clean tabular list: monospaced numbers on the left, title and tag in the middle, year aligned right, separated by 1px hairlines.",
    tagline:
      "A high-scannability directory list built from monospaced index numbers, strict shared column tracks, and 1px hairline dividers.",
    desc: "Design studios, research archives, and changelog indexes often use a Swiss Index where every row aligns an index number (`01`), title, category, and right-aligned year along shared Grid tracks separated by hairlines, revealing details on click. It excels for scanning ten or more structured records; switch to visual cards when imagery must drive browsing immediately.",
    demo: '<div class="lex-card lex-swiss"><div class="lex-sw-head"><span>NO.</span><span>INDEX</span><span>YEAR</span></div><div class="lex-sw-row"><code>01</code><strong>Grid Visual System</strong><em>2026</em></div><div class="lex-sw-row is-active"><code>02</code><strong>Typeface Archive</strong><em>2026</em></div><div class="lex-sw-row"><code>03</code><strong>Motion Field Guide</strong><em>2025</em></div><div class="lex-sw-row"><code>04</code><strong>Brand Site Refresh</strong><em>2025</em></div></div>',
    learning: {
      assumes:
        "You have browsed archive lists or changelogs and want dense metadata to feel calm and scannable.",
      outcome:
        "Specify shared Grid tracks, `tabular-nums` alignment, 1px hairline rules, inline row expansion, and mobile wrapping rules when requesting a Swiss Index.",
    },
    distinctions: [
      {
        targetId: "style-swiss",
        label: "Swiss International Style",
        text: "{c:style-swiss} is a full graphic design movement spanning typography, color blocks, and asymmetric poster grids. {c:swiss-index} is specifically the hairline-divided directory list pattern used for archives and catalogs.",
      },
      {
        targetId: "grid",
        label: "Grid Layout",
        text: "{c:grid} is the general two-dimensional layout engine. {c:swiss-index} combines shared grid tracks, `tabular-nums`, and hairline dividers to optimize fast vertical scanning.",
      },
    ],
    lessonPractice: {
      title:
        "A portfolio archive uses a 5-column Swiss Index that looks razor-sharp on desktop, but on a 390px phone every column crams onto one line and squeezes titles into vertical stacks. What is the best fix?",
      options: [
        {
          id: "responsive-columns",
          label:
            "Hide low-priority columns or wrap category and year onto a compact secondary line while keeping index and title readable",
          feedback:
            "Correct. Preserving index, title, and tap height on mobile while tucking metadata onto a subtle sub-row keeps the crisp tabular rhythm legible.",
          correct: true,
        },
        {
          id: "shrink-to-8px",
          label: "Shrink every column to 8px with nowrap so all five columns stay on one row",
          feedback: "8px text is unreadable and impossible to tap accurately on phones.",
          correct: false,
        },
        {
          id: "add-heavy-cards",
          label: "Wrap every row in thick borders, heavy shadows, and large rounded cards",
          feedback:
            "Heavy decorative boxes undermine the hairline-grid clarity and fast vertical scanning that define a Swiss Index.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Build the archive page as a Swiss Index: use a shared CSS Grid template on desktop (such as `48px minmax(0, 2fr) 120px 72px`) for monospaced index numbers (`01`–`05`), title, category tag, and right-aligned year, with `font-variant-numeric: tabular-nums` and crisp `1px` hairline dividers instead of heavy cards. Add category filters at the top and smooth inline row expansion on click; on mobile widths, wrap category and year to a compact second line with zero horizontal overflow.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Filter categories or click any row to inspect how the hairline grid stays steady",
        visualKind: "swiss-index",
        example: {
          label: "Swiss index interactive demo",
          steps: [
            {
              id: "swiss-index__all",
              label: "Full index",
              demo: '<header class="record-header"><strong>Swiss Index · 5 entries</strong><span class="record-status is-success">Aligned tracks</span></header><div class="record-content"><div class="record-row"><span>Scannability</span><strong class="is-success">Numbers, titles, tags, and years align vertically down the page</strong></div></div>',
              caption:
                "Monospaced `tabular-nums` and shared Grid tracks align every column cleanly so eyes scan straight down.",
              action: {
                label: "Filter by category",
                target: "swiss-index__filter",
              },
            },
            {
              id: "swiss-index__filter",
              label: "Category filter",
              demo: '<header class="record-header"><strong>Filtered · Systems &amp; Type</strong><span class="record-status">Stable column rails</span></header><div class="record-content"><div class="record-row"><span>Visual stability</span><strong>Columns stay locked in place across filters without horizontal jitter</strong></div></div>',
              caption:
                "Shared column definitions prevent labels and years from jumping left or right when rows are filtered.",
              action: {
                label: "Expand row preview",
                target: "swiss-index__inspect",
              },
            },
            {
              id: "swiss-index__inspect",
              label: "Inline preview",
              demo: '<header class="record-header"><strong>02 · Typeface Archive (expanded)</strong><span class="record-status is-success">Progressive detail</span></header><div class="record-content"><div class="record-row"><span>Density</span><strong class="is-success">Rows stay compact until clicked, revealing summary notes in place</strong></div></div>',
              caption:
                "Progressive disclosure keeps the directory compact at rest while letting readers inspect a single entry without losing their place.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Two details that give a Swiss Index its crisp precision",
        items: [
          {
            title: "Use tabular-nums and shared Grid column tracks",
            text: "`font-variant-numeric: tabular-nums` keeps digits identical in width so `01` and `04` or `2025` and `2026` line up pixel-for-pixel along shared Grid rails.",
          },
          {
            title: "Rely on hairlines, weight, and one accent instead of heavy boxes",
            text: "Use `1px` dividers, strong titles, muted metadata, and a restrained hover tint or accent index number rather than wrapping rows in bulky bordered cards.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When a Swiss Index is the wrong choice",
        text: "If browsing depends on immediate visual comparison—such as photography galleries or fashion storefronts—a text-first hairline index hides the key signal; use an image-led card grid instead.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["style-swiss", "grid", "editorial-split"],
      },
    ],
  },
});
