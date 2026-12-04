import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "stacking-context",
  name: "Stacking Context",
  cn: "层叠上下文",
  cat: "CSS 布局",
  quote: "我明明给下拉菜单写了 z-index: 9999，为什么它还是被旁边一张 z-index 只有 2 的卡片盖住了？",
  tagline:
    "浏览器把一组元素打包成独立图层分组的规则：组内子元素的 z-index 再大，也无法越过父分组压过更高的同级分组。",
  desc: "例如顶部筛选区的父容器写了 `z-index: 1`、`transform` 或 `opacity: 0.99`，它就会新建一个层叠上下文；里面的下拉菜单即便设成 `z-index: 9999`，整体仍排在下方 `z-index: 2` 的卡片后面。很多视觉特效属性都会在不写 `z-index` 的情况下悄悄创建层叠上下文，排查遮挡时要先找出是谁建了分组，而不是继续堆更大的数字。",
  aliases: ["堆叠上下文", "层叠环境", "z-index 失效", "isolation: isolate", "层叠隔离"],
  prerequisites: ["z-index", "position"],
  references: [
    {
      title: "层叠上下文",
      title_en: "Stacking context",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_positioned_layout/Stacking_context",
    },
    {
      title: "Z-index 与层叠上下文",
      title_en: "Z-index and stacking contexts",
      source: "web.dev",
      url: "https://web.dev/learn/css/z-index",
    },
  ],
  distinctions: [
    {
      targetId: "z-index",
      label: "层级",
      text: "{c:z-index} 决定同一个图层分组里谁盖在上面；{c:stacking-context} 决定哪些元素被关在同一个分组内，以及子元素的层级能不能跨出父容器。",
    },
    {
      targetId: "overflow",
      label: "内容溢出",
      text: "{c:overflow} 会在容器边框处把超出的菜单直接裁切掉；{c:stacking-context} 不会裁切，而是把整组元素整体压在另一个同级分组下方。",
    },
  ],
  learning: {
    assumes: "用过 z-index 调整弹窗或下拉菜单的上下覆盖顺序。",
    outcome:
      "遇到 z-index 调大仍无效时，能排查祖先元素是否因定位、transform、opacity 或 filter 创建了层叠上下文，并给出正确修法。",
  },
  lessonPractice: {
    title:
      "顶部搜索栏里的联想菜单已经写了 `z-index: 9999`，但给搜索栏外层加上 `transform: translateY(0)` 后，联想菜单立刻被下方 `z-index: 2` 的推荐卡片盖住。原因是什么？",
    options: [
      {
        id: "transform-context",
        label: "外层的 transform 触发了新的层叠上下文，子菜单只能在搜索栏内部参与比较",
        feedback:
          "对。transform 会让父容器自立为一个层叠分组；里面的 9999 逃不出父分组，整体仍按父容器的层级排在 z-index: 2 的推荐卡后面。",
        correct: true,
      },
      {
        id: "bigger-number",
        label: "9999 的层级值还不够高，需要把联想菜单调到更大的数值才能盖过卡片",
        feedback:
          "在被父层叠上下文锁住的情况下，把子元素改成 999999 也无法越过父分组去压过同级卡片。",
        correct: false,
      },
      {
        id: "transform-clips",
        label: "transform 会顺带把父容器变成 overflow: hidden，从而裁掉超出边框的菜单",
        feedback:
          "transform 创建的是层叠上下文（以及 fixed 定位包含块），并不会自动启用 overflow 裁切；菜单是被同级卡片盖住，而不是被裁没了。",
        correct: false,
      },
    ],
    en: {
      title:
        "A search suggestions menu has `z-index: 9999`, but adding `transform: translateY(0)` to the search bar wrapper causes a sibling card with `z-index: 2` to cover the menu. Why?",
      options: [
        {
          id: "transform-context",
          label:
            "The wrapper's transform created a new stacking context, trapping the menu inside it",
          feedback:
            "Correct. A transform forms a new stacking context so the menu's 9999 only competes inside the wrapper, while the wrapper itself stacks behind the z-index: 2 card.",
          correct: true,
        },
        {
          id: "bigger-number",
          label: "9999 is still too small and needs a much higher z-index number to beat the card",
          feedback:
            "Once a child is trapped inside a lower stacking context, even z-index: 999999 cannot rise above a higher sibling context.",
          correct: false,
        },
        {
          id: "transform-clips",
          label:
            "Transform automatically applies overflow: hidden and clips menus outside the wrapper",
          feedback:
            "Transform creates a stacking context (and containing block) rather than clipping overflow; the menu is covered by the sibling card, not clipped away.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "这个下拉菜单已经设了很大的 `z-index`，但还是被下方卡片盖住了。请先沿着 DOM 祖先链排查是谁创建了层叠上下文（如带 `z-index` 的定位容器、`transform`、`opacity < 1`、`filter` 或 `backdrop-filter`），不要继续调大 `z-index`。修完后确认下拉菜单浮在卡片上方，同时不会压过全局弹窗。",
    en: {
      title: "You can say this to an AI Agent",
      text: "This dropdown is still covered by a sibling card despite a high `z-index`. Trace its ancestor chain for properties creating a stacking context (positioned parent with `z-index`, `transform`, `opacity < 1`, `filter`, or `backdrop-filter`) instead of increasing `z-index`. Verify the menu clears the card without covering global modals.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="fe-mini fe-sc-mini"><div class="fe-sc-mini-a"><div class="fe-sc-mini-head"><b>筛选区 A</b><code>z: 1</code></div><div class="fe-sc-mini-drop"><div class="fe-sc-mini-drop-h"><span>下拉菜单</span><code>z: 9999</code></div><i></i><i class="is-short"></i></div></div><div class="fe-sc-mini-b"><div class="fe-sc-mini-head"><b>内容卡 B</b><code>z: 2</code></div><span class="fe-sc-mini-badge">压住 A 的 9999 菜单</span></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "切换父容器 CSS，看 z-index: 9999 怎样被锁住",
      visualKind: "stacking-context",
    },
    {
      type: "plain-explanation",
      title: "排查 z-index 失效的两步顺序",
      items: [
        {
          title: "先查隐形触发条件，不只看 z-index",
          text: "除了 `position` 加非 `auto` 的 `z-index` 之外，`transform`、`opacity` 小于 1、`filter`、`backdrop-filter`、`isolation: isolate` 都会让元素自建新的层叠上下文。给卡片加毛玻璃或入场位移后菜单突然被盖住，十有八九是这个原因。",
        },
        {
          title: "决定是拆掉多余分组，还是把浮层移到顶层",
          text: "如果父容器只是误加了不必要的 `z-index` 或停留的 `transform`，直接移除最干净；如果浮层（如弹窗、下拉菜单）确实要压过整个页面，就把它挂到顶层容器（例如 Portal 或原生 `<dialog>`），而不是到处硬改祖先层级。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "层叠上下文也有正面用途：isolation: isolate",
      text: "层叠上下文不是 bug，而是浏览器用来做组件图层隔离的机制。当你不希望组件内部的小角标或背景渐变意外泄露到外部与其他模块混叠时，可以在组件根部主动写 `isolation: isolate`，干净地把内部层级关在组件自己里面。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["z-index", "position", "overflow"],
    },
  ],
  en: {
    quote:
      "I set z-index: 9999 on the dropdown menu, so why is it still covered by a neighboring card with z-index: 2?",
    tagline:
      "A browser layering boundary that groups elements together so a child's z-index only competes inside its parent group and cannot jump above a higher sibling group.",
    desc: "When a filter bar's wrapper uses `z-index: 1`, `transform`, or `opacity: 0.99`, it forms a new stacking context; a dropdown inside it at `z-index: 9999` still renders behind a sibling card at `z-index: 2`. Many visual CSS properties create stacking contexts silently, so fixing overlap means locating the boundary rather than escalating numbers.",
    demo: '<div class="fe-mini fe-sc-mini"><div class="fe-sc-mini-a"><div class="fe-sc-mini-head"><b>Filter A</b><code>z: 1</code></div><div class="fe-sc-mini-drop"><div class="fe-sc-mini-drop-h"><span>Dropdown</span><code>z: 9999</code></div><i></i><i class="is-short"></i></div></div><div class="fe-sc-mini-b"><div class="fe-sc-mini-head"><b>Card B</b><code>z: 2</code></div><span class="fe-sc-mini-badge">Covers A’s z:9999 menu</span></div></div>',
    learning: {
      assumes: "You have used z-index to place dropdowns or modals above other content.",
      outcome:
        "When raising z-index stops working, trace ancestor stacking-context triggers such as position, transform, opacity, or filter and choose the right fix.",
    },
    distinctions: [
      {
        targetId: "z-index",
        label: "Z-Index",
        text: "{c:z-index} sets stacking priority among siblings inside one group. {c:stacking-context} defines the boundary of that group and determines whether a child's layer can escape its parent.",
      },
      {
        targetId: "overflow",
        label: "Overflow",
        text: "{c:overflow} cuts off a menu right at its container border. {c:stacking-context} does not clip; it paints the entire group underneath a higher sibling group.",
      },
    ],
    lessonPractice: {
      title:
        "A search suggestions menu has `z-index: 9999`, but adding `transform: translateY(0)` to the search bar wrapper causes a sibling card with `z-index: 2` to cover the menu. Why?",
      options: [
        {
          id: "transform-context",
          label:
            "The wrapper's transform created a new stacking context, trapping the menu inside it",
          feedback:
            "Correct. A transform forms a new stacking context so the menu's 9999 only competes inside the wrapper, while the wrapper itself stacks behind the z-index: 2 card.",
          correct: true,
        },
        {
          id: "bigger-number",
          label: "9999 is still too small and needs a much higher z-index number to beat the card",
          feedback:
            "Once a child is trapped inside a lower stacking context, even z-index: 999999 cannot rise above a higher sibling context.",
          correct: false,
        },
        {
          id: "transform-clips",
          label:
            "Transform automatically applies overflow: hidden and clips menus outside the wrapper",
          feedback:
            "Transform creates a stacking context (and containing block) rather than clipping overflow; the menu is covered by the sibling card, not clipped away.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "This dropdown is still covered by a sibling card despite a high `z-index`. Trace its ancestor chain for properties creating a stacking context (positioned parent with `z-index`, `transform`, `opacity < 1`, `filter`, or `backdrop-filter`) instead of increasing `z-index`. Verify the menu clears the card without covering global modals.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Switch parent CSS to see how z-index: 9999 gets trapped",
        visualKind: "stacking-context",
      },
      {
        type: "plain-explanation",
        title: "Two steps to debug a broken z-index",
        items: [
          {
            title: "Check silent triggers beyond z-index",
            text: "Aside from positioned elements with non-auto `z-index`, properties like `transform`, `opacity < 1`, `filter`, `backdrop-filter`, and `isolation: isolate` also create new stacking contexts. Adding blur or a hover lift often traps child menus unexpectedly.",
          },
          {
            title: "Remove the accidental context or lift the overlay",
            text: "If an ancestor only carries an unnecessary `z-index` or leftover `transform`, removing it is cleanest. If an overlay like a dropdown or modal must appear above the entire page, render it in a top-level layer instead of fighting every parent.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When you actually want a stacking context",
        text: "Stacking contexts are also a deliberate tool for component isolation. Putting `isolation: isolate` on a card or widget root keeps its internal badges and negative-z backgrounds neatly contained without leaking into neighboring sections.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["z-index", "position", "overflow"],
      },
    ],
  },
});
