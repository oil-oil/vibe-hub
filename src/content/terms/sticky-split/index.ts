import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "sticky-split",
  name: "Sticky Split",
  cn: "吸顶分栏滚动",
  cat: "页面布局",
  quote:
    "想让左边的产品摘要和目录在滚动时稳稳钉在屏幕上，右边长长的几个功能章节可以一路往下滑着看。",
  tagline: "一侧内容在滚动过程中保持吸顶停留，另一侧连续纵向滚动展开多段详情的双栏布局。",
  desc: "例如 SaaS 功能介绍页、商品参数详情页或案例复盘页，左侧用 `position: sticky` 固定章节标题、价格摘要或购买按钮，右侧逐屏展开 3–5 个图文模块，读者往下翻时始终知道当前在看哪一块。吸顶栏本身高度不能超过一屏，且它的祖先容器不能设置 `overflow: hidden`，否则吸顶会直接失效。",
  aliases: [
    "粘性分栏",
    "固定侧栏滚动",
    "Sticky Two-Column",
    "左侧固定右侧滚动",
    "Sticky Split Layout",
  ],
  prerequisites: ["sticky", "split-screen-layout"],
  references: [
    {
      title: "CSS position: sticky 工作原理",
      title_en: "position: sticky (MDN)",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/position#sticky",
    },
    {
      title: "Intersection Observer 章节联动监听",
      title_en: "Intersection Observer API",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API",
    },
  ],
  distinctions: [
    {
      targetId: "sticky",
      label: "吸顶",
      text: "{c:sticky} 是让任意单个元素（如顶部导航栏、表格表头）在滚到阈值后停住的定位机制；{c:sticky-split} 特指“一栏固定参考、一栏长内容滚动”的整块双栏页面结构。",
    },
    {
      targetId: "split-screen-layout",
      label: "分屏布局",
      text: "普通 {c:split-screen-layout} 两侧通常一起随页面滚走，或锁死在单屏内；{c:sticky-split} 专门让一侧随父区块高度持续吸顶，另一侧承载多段可滚动内容。",
    },
  ],
  learning: {
    assumes: "见过左边说明不动、右边长图文可以继续往下滚的网页。",
    outcome:
      "能向 AI 说清哪一侧吸顶、距顶偏移量、右侧章节联动高亮和移动端降级，并排查 `overflow: hidden` 导致吸顶失效的常见坑。",
  },
  lessonPractice: {
    title:
      "已经给左侧信息栏写了 `position: sticky; top: 24px`，但页面往下滚时左栏还是跟着滑走了，完全没有钉住。最可能是什么原因？",
    options: [
      {
        id: "ancestor-overflow",
        label:
          "外层某个祖先容器设置了 overflow: hidden，或左栏与右栏同高（未设 align-self: start）",
        feedback:
          "对。祖先元素的 `overflow: hidden`（改用 `overflow: clip` 可解）以及 Grid 子项默认 `stretch` 拉满父高度，是 sticky 失效最常见的两大原因。",
        correct: true,
      },
      {
        id: "need-fixed",
        label: "CSS 的 sticky 只能用在顶部导航栏，侧栏必须改用 position: fixed",
        feedback:
          "`position: sticky` 同样适用于侧栏，而且滚动出所属区块时会自动松开；`fixed` 反而容易一直盖住下方页脚。",
        correct: false,
      },
      {
        id: "z-index-low",
        label: "没有把左侧栏的 z-index 设成 9999",
        feedback: "`z-index` 只控制叠放先后，不会决定元素能否在滚动时吸顶。",
        correct: false,
      },
    ],
    en: {
      title:
        "You added `position: sticky; top: 24px` to the left summary column, yet it still scrolls away with the page. What is the most likely cause?",
      options: [
        {
          id: "ancestor-overflow",
          label:
            "An ancestor uses overflow: hidden, or the sticky column stretches to full row height without align-self: start",
          feedback:
            "Correct. Ancestor `overflow: hidden` (switch to `overflow: clip`) and default Grid `align-items: stretch` are the two most common causes of broken sticky columns.",
          correct: true,
        },
        {
          id: "need-fixed",
          label: "CSS sticky only works on top navbars; side columns must use position: fixed",
          feedback:
            "`position: sticky` works great for side columns and releases naturally at the end of its section, whereas `fixed` easily overlaps the footer.",
          correct: false,
        },
        {
          id: "z-index-low",
          label: "The left column is missing `z-index: 9999`",
          feedback:
            "`z-index` controls stacking order, not whether an element sticks during scroll.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请用吸顶分栏滚动（Sticky Split）实现这个功能介绍区：桌面端用 CSS Grid 做左 4 右 8 双栏，左侧信息卡设置 `position: sticky; top: 32px; align-self: start`，高度控制在单屏以内，并显示当前激活章节；右侧放 3 个纵向排列的功能章节卡片，滚动或点击时同步高亮左侧对应条目。确保外层祖先不使用 `overflow: hidden`（如需防溢出改用 `overflow: clip`），并在宽度小于 900px 时取消吸顶、切回单栏顺序排列。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Build this feature section as a Sticky Split layout: use a 4:8 CSS Grid on desktop where the left rail uses `position: sticky; top: 32px; align-self: start` (shorter than one viewport) and highlights the active chapter, while the right column stacks 3 scrollable detail cards. Make sure no ancestor uses `overflow: hidden` (use `overflow: clip` if needed), and below 900px disable sticky positioning and stack vertically.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="lex-card lex-sticky-split"><div class="lex-ss-grid"><div class="lex-ss-rail"><span class="lex-ss-pin">STICKY</span><strong>核心工作流</strong><div class="lex-ss-dots"><i></i><i class="is-on"></i><i></i></div></div><div class="lex-ss-feed"><div class="lex-ss-card"><span>01</span><em>快速接入</em></div><div class="lex-ss-card is-on"><span>02</span><em>实时同步</em></div><div class="lex-ss-card"><span>03</span><em>一键发布</em></div></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "滚动右侧章节或点击条目，体验左侧稳稳吸顶与右侧联动",
      visualKind: "sticky-split",
      example: {
        label: "吸顶分栏滚动联动演示",
        steps: [
          {
            id: "sticky-split__ch1",
            label: "01 接入",
            demo: '<header class="record-header"><strong>左侧固定摘要 · 激活 01</strong><span class="record-status is-success">top: 12px 吸顶</span></header><div class="record-content"><div class="record-row"><span>联动状态</span><strong class="is-success">右侧进入第 1 节，左侧目录保持可见并高亮 01</strong></div></div>',
            caption: "页面刚进入区块时，左侧导航卡处于初始位置，右侧展示第 1 个功能章节。",
            action: {
              label: "滚到第 2 节",
              target: "sticky-split__ch2",
            },
          },
          {
            id: "sticky-split__ch2",
            label: "02 同步",
            demo: '<header class="record-header"><strong>左侧固定摘要 · 激活 02</strong><span class="record-status is-success">吸顶跟随中</span></header><div class="record-content"><div class="record-row"><span>联动状态</span><strong class="is-success">右侧继续上滚，左侧稳稳停在视口顶部不滑走</strong></div></div>',
            caption:
              "继续向下滚动右侧内容时，左侧栏触发 `position: sticky` 钉在视口顶部，并自动高亮当前阅读章节。",
            action: {
              label: "滚到第 3 节",
              target: "sticky-split__ch3",
            },
          },
          {
            id: "sticky-split__ch3",
            label: "03 发布",
            demo: '<header class="record-header"><strong>左侧固定摘要 · 激活 03</strong><span class="record-status">触底自然松开</span></header><div class="record-content"><div class="record-row"><span>联动状态</span><strong>到达父区块底部后，左侧随区块一起平滑离开，不挡页脚</strong></div></div>',
            caption:
              "滚到最后一个章节并离开父容器时，左侧栏会自动随整个区块往上移出，不会像 `fixed` 那样盖住后面的内容。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "实现吸顶分栏必查的 2 个关键点",
      items: [
        {
          title: "给吸顶栏加 align-self: start，并且别比视口高",
          text: "在 CSS Grid 里，左右两列默认等高拉伸（`stretch`）；如果不给吸顶栏设 `align-self: start`，它和父容器一样高就没有可滑动空间。同时吸顶栏自身内容要精简，避免底部在矮屏上被裁掉。",
        },
        {
          title: "排查祖先容器的 overflow 属性",
          text: "只要吸顶元素到滚动容器之间的任何一层祖先写了 `overflow: hidden` 或 `overflow: auto`，吸顶就会失效。需要防止横溢时改用 `overflow: clip`。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "窄屏与高度受限时的处理",
      text: "在手机或窄平板上，左右双栏无法并排；应主动把左侧栏取消 `position: sticky`（改为常规流）排在上方，或收敛成轻量的顶部单行锚点条，避免占据半个屏幕高度。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["sticky", "editorial-split", "scrollytelling"],
    },
  ],
  en: {
    quote:
      "Keep the summary and chapter list pinned on the left while users scroll down through the long feature sections on the right.",
    tagline:
      "A two-column layout where one column stays pinned with position: sticky while the adjacent column scrolls through multiple sections.",
    desc: "Product feature tours, e-commerce spec pages, and case studies often pin a concise overview or CTA on the left with `position: sticky` while 3–5 detailed cards scroll by on the right. Keep the sticky rail shorter than the viewport, set `align-self: start`, and ensure no ancestor uses `overflow: hidden` or stickiness will silently fail.",
    demo: '<div class="lex-card lex-sticky-split"><div class="lex-ss-grid"><div class="lex-ss-rail"><span class="lex-ss-pin">STICKY</span><strong>Core Flow</strong><div class="lex-ss-dots"><i></i><i class="is-on"></i><i></i></div></div><div class="lex-ss-feed"><div class="lex-ss-card"><span>01</span><em>Connect</em></div><div class="lex-ss-card is-on"><span>02</span><em>Sync live</em></div><div class="lex-ss-card"><span>03</span><em>Ship fast</em></div></div></div></div>',
    learning: {
      assumes:
        "You have seen pages where a side summary stays pinned while a long content column scrolls past.",
      outcome:
        "Specify the sticky rail, top offset, active-chapter sync, and mobile fallback, and catch `overflow: hidden` or grid-stretch bugs early.",
    },
    distinctions: [
      {
        targetId: "sticky",
        label: "Sticky",
        text: "{c:sticky} is the CSS positioning behavior for any single element such as a header or table row. {c:sticky-split} is the full two-column page pattern pairing a pinned rail with a long scrolling feed.",
      },
      {
        targetId: "split-screen-layout",
        label: "Split Screen Layout",
        text: "A standard {c:split-screen-layout} scrolls both halves together or locks both to one viewport. {c:sticky-split} deliberately lets one side travel through multiple sections while the other stays pinned within the parent bounds.",
      },
    ],
    lessonPractice: {
      title:
        "You added `position: sticky; top: 24px` to the left summary column, yet it still scrolls away with the page. What is the most likely cause?",
      options: [
        {
          id: "ancestor-overflow",
          label:
            "An ancestor uses overflow: hidden, or the sticky column stretches to full row height without align-self: start",
          feedback:
            "Correct. Ancestor `overflow: hidden` (switch to `overflow: clip`) and default Grid `align-items: stretch` are the two most common causes of broken sticky columns.",
          correct: true,
        },
        {
          id: "need-fixed",
          label: "CSS sticky only works on top navbars; side columns must use position: fixed",
          feedback:
            "`position: sticky` works great for side columns and releases naturally at the end of its section, whereas `fixed` easily overlaps the footer.",
          correct: false,
        },
        {
          id: "z-index-low",
          label: "The left column is missing `z-index: 9999`",
          feedback:
            "`z-index` controls stacking order, not whether an element sticks during scroll.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Build this feature section as a Sticky Split layout: use a 4:8 CSS Grid on desktop where the left rail uses `position: sticky; top: 32px; align-self: start` (shorter than one viewport) and highlights the active chapter, while the right column stacks 3 scrollable detail cards. Make sure no ancestor uses `overflow: hidden` (use `overflow: clip` if needed), and below 900px disable sticky positioning and stack vertically.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Scroll the right column or jump chapters to see the left rail stay pinned",
        visualKind: "sticky-split",
        example: {
          label: "Sticky split scroll demo",
          steps: [
            {
              id: "sticky-split__ch1",
              label: "01 Connect",
              demo: '<header class="record-header"><strong>Pinned rail · Active 01</strong><span class="record-status is-success">top: 12px sticky</span></header><div class="record-content"><div class="record-row"><span>Sync state</span><strong class="is-success">Right column shows chapter 01 while left rail anchors context</strong></div></div>',
              caption:
                "At the top of the section, the left summary sits naturally beside the first scrolling chapter.",
              action: {
                label: "Scroll to chapter 02",
                target: "sticky-split__ch2",
              },
            },
            {
              id: "sticky-split__ch2",
              label: "02 Sync",
              demo: '<header class="record-header"><strong>Pinned rail · Active 02</strong><span class="record-status is-success">Pinned in place</span></header><div class="record-content"><div class="record-row"><span>Sync state</span><strong class="is-success">Right cards scroll upward while the left rail stays fixed at top</strong></div></div>',
              caption:
                "As you scroll deeper, `position: sticky` holds the left rail steady and updates the active chapter indicator.",
              action: {
                label: "Scroll to chapter 03",
                target: "sticky-split__ch3",
              },
            },
            {
              id: "sticky-split__ch3",
              label: "03 Ship",
              demo: '<header class="record-header"><strong>Pinned rail · Active 03</strong><span class="record-status">Releases cleanly</span></header><div class="record-content"><div class="record-row"><span>Sync state</span><strong>At the bottom of the parent section, the rail scrolls away without covering the footer</strong></div></div>',
              caption:
                "Once the last chapter finishes, the pinned rail releases cleanly with its parent container instead of overlapping lower sections.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Two essentials that make sticky split work reliably",
        items: [
          {
            title: "Set align-self: start and keep the rail shorter than the viewport",
            text: "CSS Grid stretches columns to equal height by default, leaving no travel room for `sticky`. Add `align-self: start` and keep the pinned rail concise so its bottom is never clipped on shorter screens.",
          },
          {
            title: "Check ancestors for overflow: hidden",
            text: "Any ancestor with `overflow: hidden` or `overflow: auto` breaks `position: sticky`. Use `overflow: clip` when you only need to prevent horizontal bleed.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Handle narrow viewports gracefully",
        text: "On mobile and narrow tablets, disable `position: sticky` on the summary block so it flows cleanly above the cards instead of consuming half the screen height.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["sticky", "editorial-split", "scrollytelling"],
      },
    ],
  },
});
