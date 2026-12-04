import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "overflow",
  name: "Overflow",
  cn: "内容溢出",
  cat: "CSS 布局",
  quote: "这张卡片的内容底部被遮住了，帮我检查是不是纵向溢出，别让按钮被裁掉。",
  tagline: "内容尺寸超出容器可见区域时的显示、裁剪或滚动控制规则。",
  desc: "例如卡片设置固定高度后，较长内容可能越过底边；若祖先使用 `overflow: hidden`，超出部分会被直接裁切而不可见。Overflow 可以发生在横向或纵向，它处理“放不下以后怎么办”，不是用来掩盖本应重新排版的布局问题。",
  references: [
    {
      title: "overflow",
      title_en: "overflow",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow",
    },
  ],
  learning: {
    assumes: "见过卡片底部消失、长文字越界、滚动表格或裁切图片。",
    outcome: "能找到发生溢出的容器，选择增高、换行、滚动或有意裁切，并验证关键信息和操作仍能触达。",
  },
  lessonPractice: {
    title: "卡片文字变长后，底部的“下载完整视频”按钮不见了。应该先检查哪里？",
    options: [
      {
        id: "inspect-container",
        label: "检查哪一层限制了高度或裁掉内容，再决定增高还是滚动",
        correct: true,
        feedback:
          "对。先确认哪一层发生纵向溢出，再按内容用途选择增高或滚动，才能保证底部按钮可达。",
      },
      {
        id: "raise-z",
        label: "只把按钮的层级调到最高",
        correct: false,
        feedback:
          "被父容器裁掉的内容通常不会因为提高自身层级重新出现；应先检查边界、高度和 overflow。",
      },
      {
        id: "hide-last",
        label: "按当前最长文案给卡片设置一个更高的固定高度",
        correct: false,
        feedback: "真实内容长度还会变化，删内容只绕过了这一次，不能证明卡片能承受最长内容。",
      },
    ],
    en: {
      title:
        "A content card loses its Download video button when the copy becomes longer. What is the best first step?",
      options: [
        {
          id: "inspect-container",
          label:
            "Find the exact container with a fixed height or `overflow: hidden`, then choose whether the card should grow or, only when bounded height is intentional, scroll internally",
          correct: true,
          feedback:
            "Correct. Identify the vertical overflow layer first, then choose growth or scrolling so the bottom action stays reachable.",
        },
        {
          id: "raise-z",
          label:
            "Only set the button's `z-index` to 9999 without checking whether its parent clips it",
          correct: false,
          feedback:
            "Content clipped by a parent normally does not reappear merely because its own stacking level increases. Inspect the boundary, height, and overflow first.",
        },
        {
          id: "hide-last",
          label: "Delete the last description so this one card happens to fit",
          correct: false,
          feedback:
            "Real content length changes. Removing content only avoids this instance and does not prove the card handles the longest case.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请检查这张卡片的纵向 Overflow，找出设置固定高度、`max-height` 或 `overflow: hidden` 的具体容器。标题、说明和底部按钮都必须可见可操作；普通内容卡优先允许高度随内容增长，确需限高时再提供内部滚动。改完后用最长内容检查桌面和 390px 手机。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Inspect this card's vertical overflow and identify the exact container using a fixed height, `max-height`, or `overflow: hidden`. The title, descriptions, and bottom action must remain visible and operable. Prefer letting a normal content card grow; use internal scrolling only when bounded height is intentional. Test the longest content on desktop and at 390px.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="foundation-card-visual fc-overflow">\n    <div class="fc-overflow-window"><small>height: 74px · overflow-y: hidden</small><b>视频生成结果</b><span>✓ 字幕已经生成</span><span>✓ 封面已经选好</span><button>下载完整视频</button><i>卡片底边</i></div>\n    <div class="fc-overflow-note"><span class="fail">按钮被裁掉</span><b>→</b><span class="ok">增高或提供滚动</span></div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "卡片底部内容为什么会被裁掉",
      visualKind: "overflow",
    },
    {
      type: "plain-explanation",
      title: "超出容器后怎样处理",
      items: [
        {
          title: "定位产生溢出的容器层级",
          text: "先看内容是否越过卡片边界，再检查具体容器的固定 `height`、`max-height`、`overflow` 和实际滚动区域；`hidden` 只会藏掉结果，不会解释内容为什么放不下。",
        },
        {
          title: "关键内容必须可见或可到达",
          text: "普通内容卡通常应随内容增高；确实需要限高的列表或面板才使用内部滚动，并让用户看得出还能滚。按钮、错误提示和主要内容不能无提示裁掉。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "Overflow 不等于响应式设计，也不等于所有视觉遮挡。如果内容没有越过容器边界，只是被吸底栏、绝对定位元素或其他图层盖住，应检查定位和层叠关系；若内容确实超出边界，再处理 Overflow。不要用 `z-index` 或 `hidden` 盲目掩盖问题。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["responsive-design"],
    },
  ],
  en: {
    quote:
      "The bottom of this card is hidden. Check whether it is vertical overflow and keep the action from being clipped.",
    tagline:
      "Overflow is the rule for how the browser shows, clips, or scrolls content that exceeds a container's available space.",
    desc: "When a card has a fixed height, longer content can cross its bottom edge. If an ancestor uses `overflow: hidden`, the bottom description and action disappear. Overflow can be horizontal or vertical. It answers what happens after content no longer fits and should not hide a layout that needs reworking.",
    learning: {
      assumes:
        "You have seen a missing card bottom, overflowing text, a scrollable table, or a cropped image.",
      outcome:
        "You can locate the overflowing container, choose growth, wrapping, scrolling, or intentional clipping, and verify that essential information and actions remain reachable.",
    },
    lessonPractice: {
      title:
        "A content card loses its Download video button when the copy becomes longer. What is the best first step?",
      options: [
        {
          id: "inspect-container",
          label:
            "Find the exact container with a fixed height or `overflow: hidden`, then choose whether the card should grow or, only when bounded height is intentional, scroll internally",
          correct: true,
          feedback:
            "Correct. Identify the vertical overflow layer first, then choose growth or scrolling so the bottom action stays reachable.",
        },
        {
          id: "raise-z",
          label:
            "Only set the button's `z-index` to 9999 without checking whether its parent clips it",
          correct: false,
          feedback:
            "Content clipped by a parent normally does not reappear merely because its own stacking level increases. Inspect the boundary, height, and overflow first.",
        },
        {
          id: "hide-last",
          label: "Delete the last description so this one card happens to fit",
          correct: false,
          feedback:
            "Real content length changes. Removing content only avoids this instance and does not prove the card handles the longest case.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Inspect this card's vertical overflow and identify the exact container using a fixed height, `max-height`, or `overflow: hidden`. The title, descriptions, and bottom action must remain visible and operable. Prefer letting a normal content card grow; use internal scrolling only when bounded height is intentional. Test the longest content on desktop and at 390px.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Why content at the bottom of a card gets clipped",
        visualKind: "overflow",
      },
      {
        type: "plain-explanation",
        title: "What happens after a container is too small",
        items: [
          {
            title: "Find which layer no longer fits",
            text: "First check whether content crosses the card boundary, then inspect the exact container's fixed `height`, `max-height`, `overflow`, and real scroll area. `hidden` only conceals the result; it does not explain why content no longer fits.",
          },
          {
            title: "Essential content must remain visible or reachable",
            text: "A normal content card should usually grow with its content. Use internal scrolling only for intentionally bounded lists or panels, with a visible cue. Do not silently clip an action, error, or primary content.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "Overflow is neither responsive design nor every kind of visual obstruction. If content stays inside its boundary but a fixed bar, absolutely positioned element, or another layer covers it, inspect positioning and stacking. Handle overflow when content actually crosses the container boundary; do not blindly hide it or raise `z-index`.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["responsive-design"],
      },
    ],
    demo: '\n  <div class="foundation-card-visual fc-overflow">\n    <div class="fc-overflow-window"><small>height: 74px · overflow-y: hidden</small><b>Video result</b><span>✓ Captions ready</span><span>✓ Cover selected</span><button>Download video</button><i>Card bottom</i></div>\n    <div class="fc-overflow-note"><span class="fail">Action clipped</span><b>→</b><span class="ok">Grow or make it scroll</span></div>\n  </div>',
  },
  aliases: ["内容溢出", "溢出截断", "溢出隐藏"],
  prerequisites: ["box-model"],
});
