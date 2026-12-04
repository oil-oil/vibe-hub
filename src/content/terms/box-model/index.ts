import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "box-model",
  name: "Box Model",
  cn: "盒模型",
  cat: "CSS 布局",
  quote: "这个卡片明明设为 320px，为什么加了内边距后反而挤出容器？",
  tagline: "由内容、内边距、边框和外边距构成的网页元素几何尺寸与排版占位规则。",
  desc: "例如卡片内容宽 320px，再加左右内边距和边框，实际占用宽度可能更大，导致两列排不下；按钮的可点击区域也受这些层次影响。它解释尺寸怎样算，不负责内容超出后该显示、裁切还是滚动。",
  references: [
    {
      title: "盒模型",
      title_en: "The box model",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model",
    },
  ],
  learning: {
    assumes: "调过卡片的宽度、内边距或边框。",
    outcome: "能检查一个元素的内容、内边距、边框和外边距，并解释为何它实际占用的空间与预期不同。",
  },
  lessonPractice: {
    title: "两张卡片各占一半宽度，加上左右留白后却挤出页面。应该先检查什么？",
    options: [
      {
        id: "box-space",
        label: "检查卡片的宽度是否还要加上内边距和边框",
        correct: true,
        feedback: "对。卡片实际占用的空间可能超过内容宽度，先看每层尺寸最能解释两列为何排不下。",
      },
      {
        id: "search-query",
        label: "把每张卡片宽度改成 49%，先给左右留白腾出空间",
        correct: false,
        feedback:
          "把宽度改小可能暂时不溢出，但没有解释尺寸为什么超出。应先确认盒模型和 `box-sizing`，再决定宽度。",
      },
      {
        id: "cors",
        label: "让父容器隐藏横向溢出，把超出页面的部分裁掉",
        correct: false,
        feedback:
          "隐藏溢出只会遮住问题，卡片内容仍可能被裁切；应先找出宽度、内边距和边框怎样共同占用空间。",
      },
    ],
    en: {
      title:
        "Two cards each use `width: 50%` and each add 24px left and right padding, then overflow horizontally. What concept should you inspect first?",
      options: [
        {
          id: "box-space",
          label:
            "Inspect whether width must also account for padding and border in the box model, then choose the sizing rule",
          correct: true,
          feedback:
            "Correct. A card's actual space may exceed its content width, so inspecting its layers best explains why two columns no longer fit.",
        },
        {
          id: "search-query",
          label: "Inspect the search keyword because card text may be too long",
          correct: false,
          feedback:
            "Text length can create another issue, but the shared change here is the padding added to every card.",
        },
        {
          id: "cors",
          label: "Inspect cross-origin settings because layout failures are usually CORS",
          correct: false,
          feedback: "CORS governs cross-origin reads, not CSS size calculation.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请检查这两列卡片的盒模型，说明内容宽度、padding、border 和 margin 各占多少。桌面上保持两列，390px 时不能横向溢出；改完后用开发者工具确认实际尺寸。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Inspect the box model of these two-column cards and state the space used by content width, padding, border, and margin. Keep two columns on desktop and prevent horizontal overflow at 390px; afterward confirm the computed size in developer tools.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="foundation-card-visual fc-box-model">\n    <div class="fc-box-layers"><span class="margin">margin<span class="border">border<span class="padding">padding<b>内容 320px</b></span></span></span></div>\n    <div class="fc-box-equation"><code>320 + 24×2 + 1×2</code><strong>= 370px</strong></div>\n    <div class="fc-foot">布局计算元素实际占用空间</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "一张卡片的 320px 到底包含什么",
      visualKind: "box-model",
    },
    {
      type: "plain-explanation",
      title: "空间怎样从里到外计算",
      items: [
        {
          title: "内容不是全部宽度",
          text: "内容区装文字和图片；内边距在内容周围设置内侧留白，边框包住它们，外边距再使当前元素与相邻元素保持设定的外部距离。",
        },
        {
          title: "布局看实际占用",
          text: "当多个元素并排时，浏览器要计算它们实际占多少空间。检查开发者工具中的盒模型，才能知道挤出的是内容、padding、border 还是 margin。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "盒模型不是 Flex 或 Grid 布局。Flex 和 Grid 决定多个元素怎样排列；盒模型决定每个元素本身占多少空间。Overflow 则是在空间不够时决定内容怎样被处理。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["overflow", "responsive-design"],
    },
  ],
  en: {
    quote: "This card is set to 320px. Why does adding padding make it overflow its container?",
    tagline:
      "The box model is the browser's rule for the space used by an element's content, padding, border, and margin.",
    desc: "A card with 320px of content width can occupy more after horizontal padding and a border, leaving two columns unable to fit. A button's hit area is affected by these layers too. The box model explains size calculation, not whether excess content should show, clip, or scroll.",
    learning: {
      assumes: "You have adjusted a card's width, padding, or border.",
      outcome:
        "You can inspect an element's content, padding, border, and margin and explain why its actual footprint differs from expectation.",
    },
    lessonPractice: {
      title:
        "Two cards each use `width: 50%` and each add 24px left and right padding, then overflow horizontally. What concept should you inspect first?",
      options: [
        {
          id: "box-space",
          label:
            "Inspect whether width must also account for padding and border in the box model, then choose the sizing rule",
          correct: true,
          feedback:
            "Correct. A card's actual space may exceed its content width, so inspecting its layers best explains why two columns no longer fit.",
        },
        {
          id: "search-query",
          label: "Inspect the search keyword because card text may be too long",
          correct: false,
          feedback:
            "Text length can create another issue, but the shared change here is the padding added to every card.",
        },
        {
          id: "cors",
          label: "Inspect cross-origin settings because layout failures are usually CORS",
          correct: false,
          feedback: "CORS governs cross-origin reads, not CSS size calculation.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Inspect the box model of these two-column cards and state the space used by content width, padding, border, and margin. Keep two columns on desktop and prevent horizontal overflow at 390px; afterward confirm the computed size in developer tools.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "What a card's 320px actually includes",
        visualKind: "box-model",
      },
      {
        type: "plain-explanation",
        title: "How space is calculated from inside out",
        items: [
          {
            title: "Content is not the whole width",
            text: "The content box holds text and images; padding creates breathing room, border wraps them, and margin separates the element from its neighbors.",
          },
          {
            title: "Layout uses the actual footprint",
            text: "When elements sit side by side, the browser calculates the space they truly occupy. DevTools box-model inspection shows whether content, padding, border, or margin caused the squeeze.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "The box model is not Flex or Grid. Flex and Grid arrange multiple elements; the box model determines the footprint of each element. Overflow decides what happens when there is not enough space.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["overflow", "responsive-design"],
      },
    ],
    demo: '\n  <div class="foundation-card-visual fc-box-model">\n    <div class="fc-box-layers"><span class="margin">margin<span class="border">border<span class="padding">padding<b>Content 320px</b></span></span></span></div>\n    <div class="fc-box-equation"><code>320 + 24×2 + 1×2</code><strong>= 370px</strong></div>\n    <div class="fc-foot">Layout uses the element’s actual footprint</div>\n  </div>',
  },
  aliases: ["盒模型", "盒子模型", "box-sizing"],
  prerequisites: ["html"],
});
