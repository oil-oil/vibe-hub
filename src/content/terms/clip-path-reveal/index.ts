import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "clip-path-reveal",
  name: "Clip-Path Reveal",
  cn: "遮罩展开",
  cat: "动画",
  quote:
    "展示产品大图或海报时，能不能像拉开幕布或光圈放大一样把画面裁切展开，比普通淡入更有设计感？",
  tagline:
    "通过动态改变 CSS `clip-path` 裁切区域（如矩形幕布、圆形光圈或斜切多边形）逐步揭开画面的展开动效。",
  desc: "作品集大图、品牌海报或主题切换转场常使用遮罩展开（`inset()` 幕布擦除、`circle()` 径向光圈、`polygon()` 斜切揭幕）。由于 `clip-path` 在裁剪时不会改变元素的布局尺寸，画面本身纹丝不动、只改变可见窗口，比改 `width`/`height` 更干净且不触发布局重排。插值多边形时必须保持起止点数量一致，并在 `prefers-reduced-motion` 下退化为极短淡入或直接显示。",
  aliases: ["Mask Reveal", "裁切遮罩展开", "幕布展开动效", "Clip-Path 转场", "光圈展开"],
  prerequisites: ["transition", "fade"],
  references: [
    {
      title: "CSS clip-path 裁切路径参考",
      title_en: "CSS clip-path",
      source: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/clip-path",
    },
    {
      title: "CSS 基本形状函数 inset() / circle() / polygon()",
      title_en: "CSS <basic-shape> data type",
      source: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/basic-shape",
    },
  ],
  distinctions: [
    {
      targetId: "fade",
      label: "淡入淡出",
      text: "{c:fade} 让整块内容同步改变透明度，画面整体变亮；{c:clip-path-reveal} 保持可见部分 100% 清晰，靠几何裁切边界的推进像拉开幕布一样揭开画面。",
    },
    {
      targetId: "view-transition",
      label: "视图过渡",
      text: "{c:view-transition} 是浏览器原生的新旧页面/视图快照切换机制；{c:clip-path-reveal} 是一种几何裁切表现手法，既可单独用于卡片/图片入场，也常被用来定制 View Transition 的圆形扩散转场。",
    },
  ],
  learning: {
    assumes: "见过海报图片像拉开帘幕或圆形光圈扩散一样显现的转场。",
    outcome:
      "能在 inset 幕布、circle 光圈和 polygon 斜切之间按场景选择，保证起止形状函数与顶点数一致，并规避布局重排。",
  },
  lessonPractice: {
    title:
      "想给海报做斜切遮罩展开，起态写了 `clip-path: inset(0 100% 0 0)`，终态写了 `clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%)`，结果过渡时画面直接闪现没有动画。原因是什么？",
    options: [
      {
        id: "matching-shape-function",
        label: "起止必须使用同一种形状函数且顶点数一致，才能让浏览器平滑插值",
        feedback:
          "对。CSS 无法在 inset() 和 polygon() 之间自动插值；两边都写成 4 顶点 polygon() 或都用 inset()，展开过渡就会立刻丝滑生效。",
        correct: true,
      },
      {
        id: "need-overflow-hidden",
        label: "忘了给父容器加 overflow: hidden，所以浏览器忽略了 clip-path",
        feedback:
          "clip-path 本身就是独立裁切层，不依赖父容器 overflow: hidden；失效根因是起止形状类型不匹配。",
        correct: false,
      },
      {
        id: "clip-path-no-transition",
        label: "CSS clip-path 属于离散属性，浏览器天生不支持做平滑过渡动画",
        feedback:
          "只要起止使用相同的形状函数和相同数量的点（含同单位），clip-path 完全支持流畅的 CSS 过渡与关键帧动画。",
        correct: false,
      },
    ],
    en: {
      title:
        "A poster reveal animates from `clip-path: inset(0 100% 0 0)` to `clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%)`, but snaps abruptly instead of animating. Why?",
      options: [
        {
          id: "matching-shape-function",
          label:
            "Start and end states must use the same shape function with the same number of vertices to interpolate",
          feedback:
            "Correct. CSS cannot interpolate between inset() and polygon(); using matching 4-point polygon() values (or matching inset() values) makes the reveal animate smoothly.",
          correct: true,
        },
        {
          id: "need-overflow-hidden",
          label: "The parent is missing overflow: hidden, which disables clip-path transitions",
          feedback:
            "clip-path clips independently of parent overflow; the snap happens because the shape functions do not match.",
          correct: false,
        },
        {
          id: "clip-path-no-transition",
          label: "CSS clip-path is discrete and cannot be transitioned smoothly in browsers",
          feedback:
            "Browsers smoothly interpolate clip-path whenever both states share the same shape function and vertex count.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请给作品展示图加上 CSS `clip-path` 遮罩展开动效（clip-path reveal）：默认用 `inset(0 100% 0 0 round 12px)` 过渡到 `inset(0 0% 0 0 round 12px)` 实现横向幕布揭开（或用同顶点数 4 点 `polygon()` 做斜切展开），时长 520ms、曲线 `cubic-bezier(0.22, 1, 0.36, 1)`，绝不通过改 `width/height` 实现以防触发布局重排。开启 `prefers-reduced-motion` 时退化为极短淡入或直接完整显示。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add a CSS `clip-path` reveal to the showcase poster: transition from `inset(0 100% 0 0 round 12px)` to `inset(0 0% 0 0 round 12px)` (or matching 4-vertex `polygon()` values for a diagonal wipe) over 520ms with `cubic-bezier(0.22, 1, 0.36, 1)`. Never animate `width` or `height` to avoid layout reflow, and fall back to a brief fade or instant display under `prefers-reduced-motion`.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wm-card wm-clip"><div class="wm-clip-canvas"><div class="wm-clip-grid" aria-hidden="true"></div><div class="wm-clip-revealed"><span class="wm-clip-tag">2026 EDITION</span><b>几何幕布展开</b></div></div><div class="wm-clip-foot"><code>clip-path: polygon()</code><span>零重排</span></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "切换三种遮罩形状并重播，与普通透明度淡入直观对比",
      visualKind: "clip-path-reveal",
      example: {
        label: "遮罩展开形状与普通淡入对比",
        steps: [
          {
            id: "clip-path-reveal__inset",
            label: "幕布擦除 inset()",
            demo: '<header class="record-header"><strong>遮罩展开 · inset() 幕布</strong><span class="record-status is-success">锐利克制</span></header><div class="record-content"><div class="record-row"><span>视觉特征</span><strong class="is-success">图片本身静止不动，裁切边界如画卷水平拉开</strong></div></div>',
            caption: "inset() 横向或纵向拉开，线条干脆利落，最适合编辑风海报与产品截图出场。",
            action: {
              label: "切换圆形光圈 circle()",
              target: "clip-path-reveal__circle",
            },
          },
          {
            id: "clip-path-reveal__circle",
            label: "光圈展开 circle()",
            demo: '<header class="record-header"><strong>遮罩展开 · circle() 光圈</strong><span class="record-status is-success">聚焦扩散</span></header><div class="record-content"><div class="record-row"><span>视觉特征</span><strong class="is-success">从点击点或中心径向扩散，常用于主题切换与焦点揭幕</strong></div></div>',
            caption: "circle() 能从触发按钮或画面中心径向放大，特别适合深浅色主题切换或重点展示。",
            action: {
              label: "切换斜切 polygon()",
              target: "clip-path-reveal__polygon",
            },
          },
          {
            id: "clip-path-reveal__polygon",
            label: "斜切揭幕 polygon()",
            demo: '<header class="record-header"><strong>遮罩展开 · polygon() 斜切</strong><span class="record-status is-success">动感张力</span></header><div class="record-content"><div class="record-row"><span>视觉特征</span><strong class="is-success">4 顶点同结构插值，斜向切面更有速度感与戏剧性</strong></div></div>',
            caption: "polygon() 只要起止顶点数相同就能平滑过渡，斜向裁切自带杂志封面张力。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "用好遮罩展开的三个实用诀窍",
      items: [
        {
          title: "图片不动、只动裁切窗",
          text: "相比改变 `width` 会挤压文字和拉伸图片，`clip-path` 让元素始终占据最终布局尺寸，只改变可见几何窗口，零重排且画面稳定。",
        },
        {
          title: "起止形状与顶点数必须对齐",
          text: "`inset()` 对 `inset()`、`circle()` 对 `circle()`、4 点 `polygon()` 对 4 点 `polygon()`，且尽量保持单位一致（如全用 `%`），浏览器才能丝滑插值。",
        },
        {
          title: "搭配轻微反向缩放更有呼吸感",
          text: "在 `clip-path` 拉开的同时给内部图片加一个极轻的 `scale(1.06 -> 1)`，画面会立刻呈现出电影镜头推拉般的层次感。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "不要在几十张小卡片上同时做复杂多边形裁切",
      text: "大面积或大量节点同时动画 `clip-path` 会增加合成与光栅化负担。把遮罩展开留给首屏主图、作品海报或关键转场即可；常规列表小卡仍优先用简单的 `opacity` + `transform`，并在 `{c:prefers-reduced-motion}` 下退化为极短淡入。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["fade", "view-transition", "hero-reveal", "prefers-reduced-motion"],
    },
  ],
  en: {
    quote:
      "Instead of a plain fade-in, can this showcase image wipe open like a curtain or expand out from a circular spotlight?",
    tagline:
      "An entrance or transition animation that progressively uncovers content by animating a CSS `clip-path` geometry such as `inset()`, `circle()`, or `polygon()`.",
    desc: "Editorial hero visuals, showcase posters, and theme toggles use `clip-path` reveals (`inset()`, `circle()`, `polygon()`) to uncover crisp imagery without shifting layout or squashing content. Unlike animating `width` or `height`, `clip-path` keeps geometry fixed with zero reflow. Always match start/end shape functions and vertex counts, and fall back to a brief fade under reduced motion.",
    demo: '<div class="wm-card wm-clip"><div class="wm-clip-canvas"><div class="wm-clip-grid" aria-hidden="true"></div><div class="wm-clip-revealed"><span class="wm-clip-tag">2026 EDITION</span><b>Geometric Reveal</b></div></div><div class="wm-clip-foot"><code>clip-path: polygon()</code><span>Zero reflow</span></div></div>',
    learning: {
      assumes: "You have seen images wipe open like a curtain or expand from a circular iris.",
      outcome:
        "Choose between inset, circle, and polygon clip-path reveals while keeping matching vertex counts and avoiding layout reflow.",
    },
    distinctions: [
      {
        targetId: "fade",
        label: "Fade",
        text: "{c:fade} raises opacity uniformly across the whole surface. {c:clip-path-reveal} keeps the uncovered region at full contrast while sweeping a geometric edge across the frame.",
      },
      {
        targetId: "view-transition",
        label: "View Transition",
        text: "{c:view-transition} is the browser API for cross-state snapshot transitions. {c:clip-path-reveal} is a geometric masking technique used both on individual visuals and to style circular View Transitions.",
      },
    ],
    lessonPractice: {
      title:
        "A poster reveal animates from `clip-path: inset(0 100% 0 0)` to `clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%)`, but snaps abruptly instead of animating. Why?",
      options: [
        {
          id: "matching-shape-function",
          label:
            "Start and end states must use the same shape function with the same number of vertices to interpolate",
          feedback:
            "Correct. CSS cannot interpolate between inset() and polygon(); using matching 4-point polygon() values (or matching inset() values) makes the reveal animate smoothly.",
          correct: true,
        },
        {
          id: "need-overflow-hidden",
          label: "The parent is missing overflow: hidden, which disables clip-path transitions",
          feedback:
            "clip-path clips independently of parent overflow; the snap happens because the shape functions do not match.",
          correct: false,
        },
        {
          id: "clip-path-no-transition",
          label: "CSS clip-path is discrete and cannot be transitioned smoothly in browsers",
          feedback:
            "Browsers smoothly interpolate clip-path whenever both states share the same shape function and vertex count.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add a CSS `clip-path` reveal to the showcase poster: transition from `inset(0 100% 0 0 round 12px)` to `inset(0 0% 0 0 round 12px)` (or matching 4-vertex `polygon()` values for a diagonal wipe) over 520ms with `cubic-bezier(0.22, 1, 0.36, 1)`. Never animate `width` or `height` to avoid layout reflow, and fall back to a brief fade or instant display under `prefers-reduced-motion`.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Switch mask shapes and replay to compare clip-path reveals against a plain fade",
        visualKind: "clip-path-reveal",
        example: {
          label: "Clip-path mask shapes vs plain opacity fade",
          steps: [
            {
              id: "clip-path-reveal__inset",
              label: "Curtain inset()",
              demo: '<header class="record-header"><strong>Clip-path · inset() wipe</strong><span class="record-status is-success">Crisp editorial</span></header><div class="record-content"><div class="record-row"><span>Visual feel</span><strong class="is-success">Image stays still while the frame sweeps open cleanly</strong></div></div>',
              caption:
                "inset() sweeps horizontally or vertically with editorial clarity—great for product shots and banners.",
              action: {
                label: "Try circular iris circle()",
                target: "clip-path-reveal__circle",
              },
            },
            {
              id: "clip-path-reveal__circle",
              label: "Iris circle()",
              demo: '<header class="record-header"><strong>Clip-path · circle() iris</strong><span class="record-status is-success">Radial focus</span></header><div class="record-content"><div class="record-row"><span>Visual feel</span><strong class="is-success">Expands outward from center or click origin for spotlight reveals</strong></div></div>',
              caption:
                "circle() expands radially from a focal point, ideal for theme switches and dramatic reveals.",
              action: {
                label: "Try diagonal polygon()",
                target: "clip-path-reveal__polygon",
              },
            },
            {
              id: "clip-path-reveal__polygon",
              label: "Diagonal polygon()",
              demo: '<header class="record-header"><strong>Clip-path · polygon() slash</strong><span class="record-status is-success">Dynamic angle</span></header><div class="record-content"><div class="record-row"><span>Visual feel</span><strong class="is-success">Matching 4-point polygon sweeps an angled editorial edge</strong></div></div>',
              caption:
                "A matching 4-vertex polygon() creates a bold diagonal sweep with magazine-like tension.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Three tips for crisp clip-path reveals",
        items: [
          {
            title: "Move the window, not the layout",
            text: "Unlike animating `width`, `clip-path` keeps the element's final box intact so siblings never reflow and imagery never stretches.",
          },
          {
            title: "Match shape functions and vertex counts",
            text: "Pair `inset()` with `inset()`, `circle()` with `circle()`, and equal-vertex `polygon()` lists using consistent units so CSS interpolates smoothly.",
          },
          {
            title: "Pair with a subtle counter-scale",
            text: "Adding a gentle `scale(1.06 -> 1)` on the inner artwork while the mask opens creates a refined camera-settle depth.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Reserve clip-path reveals for hero moments",
        text: "Animating complex clip paths across dozens of small cards at once adds rasterization overhead. Save it for spotlight posters, featured cards, or state transitions, and degrade to a short fade under `{c:prefers-reduced-motion}`.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["fade", "view-transition", "hero-reveal", "prefers-reduced-motion"],
      },
    ],
  },
});
