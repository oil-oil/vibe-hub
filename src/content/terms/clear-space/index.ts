import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "clear-space",
  name: "Clear Space",
  cn: "标志最小安全净空",
  cat: "品牌标识",
  aliases: ["安全间距", "Logo 保护区", "Exclusion Zone"],
  prerequisites: ["logo", "padding"],
  quote: "Logo 四周别被导航链接、红点或边框挤到脸上了，留出一圈固定的呼吸空白。",
  tagline: "规定在品牌标志四周必须留出的最小空白保护区，任何文字、边框或图案都不得侵入。",
  desc: "哪怕一个标志本身设计得再精致，只要被旁边的搜索框、分割线或“NEW”角标紧贴着压在边缘，立刻就会显得廉价局促。最小安全净空通常借标志自身的某一段高度（比如图标宽度的一半或某个字母高度）当尺子，在四周画出一圈不可侵犯的留白，确保品牌在任何网页顶栏、合作方墙或海报角落都保持体面呼吸感。",
  distinctions: [
    {
      targetId: "padding",
      label: "内边距",
      text: "{c:padding} 是通用布局里盒子边框到内容的距离；{c:clear-space} 是品牌标志专属的“不可侵犯保护圈”，连同排相邻元素都不能靠得比它更近。",
    },
  ],
  learning: {
    assumes: "见过网站左上角 Logo 被旁边按钮或页面边缘挤得很憋闷的情况。",
    outcome: "能用标志自身比例定出四周最小净空，防止合作方墙和导航栏把标志挤变形。",
  },
  references: [
    {
      title: "Google Brand Resource Center: Clear Space",
      title_en: "Google Brand Resource Center: Clear Space",
      source: "Google Brand Guidelines",
      url: "https://about.google/brand-resource-center/",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><g transform="translate(40 24) scale(.6)"><path fill-rule="evenodd" d="M100 12a48 48 0 1 0 .01 0M69 52h32V35l29 25-29 25V68H69Z"/></g><path d="M45 5H155V115H45Z" fill="none" stroke="var(--brand)" stroke-width="2"/></svg>',
  modules: [
    {
      type: "concept-visual",
      title: "把旁边的文字移远一点",
      visualKind: "clear-space",
      example: {
        label: "标志最小安全净空",
        steps: [
          {
            id: "clear-space__0",
            label: "用标志自己当尺子，缩放时自动成立",
            demo: "<div>用标志自己当尺子，缩放时自动成立</div>",
            caption:
              "不要死写“留 20 像素”，而是按标志自身高度的 1/2 或一个字母宽度来定，标志放大印海报或缩小放页脚时比例始终舒服。",
            action: {
              label: "合作方 Logo 墙最容易翻车",
              target: "clear-space__1",
            },
          },
          {
            id: "clear-space__1",
            label: "合作方 Logo 墙最容易翻车",
            demo: "<div>合作方 Logo 墙最容易翻车</div>",
            caption:
              "一排十几个大小不一的合作方标志摆在一起，按各自净空对齐视觉体量，比死对齐外框宽度整齐得多。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "用标志自己当尺子，缩放时自动成立",
          text: "不要死写“留 20 像素”，而是按标志自身高度的 1/2 或一个字母宽度来定，标志放大印海报或缩小放页脚时比例始终舒服。",
        },
        {
          title: "合作方 Logo 墙最容易翻车",
          text: "一排十几个大小不一的合作方标志摆在一起，按各自净空对齐视觉体量，比死对齐外框宽度整齐得多。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "安全净空是底线不是上限；宽敞的封面和启动页里留出比最小净空大得多的空白，往往更从容。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["logo", "padding"],
    },
  ],
  lessonPractice: {
    title:
      "页面右上角把“Beta”红色标签直接贴在了品牌 Logo 最后一个字母的右上角，几乎碰到了笔画。应该怎么改？",
    options: [
      {
        id: "respect-clear-space",
        label: "把标签挪出 Logo 四周的最小安全净空外，留出清晰呼吸间距",
        feedback: "对。守住标志保护区，品牌主体和状态标签才能互不打架。",
        correct: true,
      },
      {
        id: "overlap-corner",
        label: "干脆让标签半透明叠盖在 Logo 字母上，显得更紧凑",
        feedback: "任何元素叠压在品牌标志上都会破坏识别完整度。",
        correct: false,
      },
      {
        id: "shrink-logo",
        label: "保持贴紧距离，只是把 Logo 缩小一半",
        feedback: "距离依然紧贴着笔画，缩小只会让拥挤感更严重。",
        correct: false,
      },
    ],
    en: {
      title:
        "A red 'Beta' badge sits almost touching the last letter of the brand logo in the header. How should you fix it?",
      options: [
        {
          id: "respect-clear-space",
          label:
            "Move the badge outside the logo's minimum clear space so both have clean breathing room",
          feedback:
            "Correct. Respecting the exclusion zone keeps the brand mark legible and composed.",
          correct: true,
        },
        {
          id: "overlap-corner",
          label: "Overlap the badge semi-transparently on top of the logo to save width",
          feedback: "Overlapping badges deface the brand mark and hurt readability.",
          correct: false,
        },
        {
          id: "shrink-logo",
          label: "Keep them touching and just shrink the logo to half size",
          feedback: "Crowding stays just as cramped at smaller sizes.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "给顶栏和合作伙伴墙上的品牌标志加上明确的最小安全净空：四周至少留出半个图标宽度的空白，不要让导航文字、角标或外框线贴近标志边缘。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Enforce clear space around the brand logo in the navbar and partner wall: keep at least half the mark's width free on all four sides so nav links, badges, or borders never crowd the logo.",
    },
  },
  en: {
    quote:
      "Give our logo breathing room—stop letting nav links, badges, or container borders crowd right up against its edges.",
    tagline:
      "A protected buffer of empty space required around all sides of a logo so nearby text, borders, or badges never crowd it.",
    desc: "Even a well-crafted mark looks cramped when buttons or dividers press right against it. Clear space is usually defined relative to the logo itself—such as half the symbol's height—so the breathing room scales naturally from a tiny navbar to a full-bleed poster.",
    demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><g transform="translate(40 24) scale(.6)"><path fill-rule="evenodd" d="M100 12a48 48 0 1 0 .01 0M69 52h32V35l29 25-29 25V68H69Z"/></g><path d="M45 5H155V115H45Z" fill="none" stroke="var(--brand)" stroke-width="2"/></svg>',
    modules: [
      {
        type: "concept-visual",
        title: "How much room does a mark need?",
        visualKind: "clear-space",
        example: {
          label: "Clear Space",
          steps: [
            {
              id: "clear-space__0",
              label: "Measure with the mark",
              demo: "<div>Measure with the mark</div>",
              caption: "Use a feature of the logo as the unit so the gap scales with it.",
              action: {
                label: "Check partner rows",
                target: "clear-space__1",
              },
            },
            {
              id: "clear-space__1",
              label: "Check partner rows",
              demo: "<div>Check partner rows</div>",
              caption: "Give every partner mark its own protected area.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Measure with the mark",
            text: "Use a feature of the logo as the unit so the gap scales with it.",
          },
          {
            title: "Check partner rows",
            text: "Give every partner mark its own protected area.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Minimum space is a floor. A cover or splash screen can leave much more room.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["logo", "padding"],
      },
    ],
    lessonPractice: {
      title:
        "A red 'Beta' badge sits almost touching the last letter of the brand logo in the header. How should you fix it?",
      options: [
        {
          id: "respect-clear-space",
          label:
            "Move the badge outside the logo's minimum clear space so both have clean breathing room",
          feedback:
            "Correct. Respecting the exclusion zone keeps the brand mark legible and composed.",
          correct: true,
        },
        {
          id: "overlap-corner",
          label: "Overlap the badge semi-transparently on top of the logo to save width",
          feedback: "Overlapping badges deface the brand mark and hurt readability.",
          correct: false,
        },
        {
          id: "shrink-logo",
          label: "Keep them touching and just shrink the logo to half size",
          feedback: "Crowding stays just as cramped at smaller sizes.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Enforce clear space around the brand logo in the navbar and partner wall: keep at least half the mark's width free on all four sides so nav links, badges, or borders never crowd the logo.",
    },
    learning: {
      assumes:
        "Give our logo breathing room—stop letting nav links, badges, or container borders crowd right up against its edges.",
      outcome:
        "How much room does a mark need? Use a feature of the logo as the unit so the gap scales with it.",
    },
    distinctions: [
      {
        targetId: "padding",
        label: "Padding",
        text: "{c:padding} adds space inside an element. A protected buffer of empty space required around all sides of a logo so nearby text, borders, or badges never crowd it.",
      },
    ],
  },
});
