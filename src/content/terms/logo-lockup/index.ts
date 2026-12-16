import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "logo-lockup",
  name: "Logo Lockup",
  cn: "徽标锁合",
  cat: "品牌标识",
  aliases: ["标志组合规范", "横竖版锁合", "图标文字组合"],
  prerequisites: ["logo", "navbar"],
  quote: "给我的品牌做一套固定比例的图标加文字组合，顶栏用横版、弹窗封面用竖版，别每次都随便拼。",
  tagline: "把品牌图形标和品牌文字按固定比例、间距和对齐方式锁定在一起的成套组合方案。",
  desc: "同一个品牌，放在网站左上角导航栏需要细长横排，印在方形包装或登录弹窗顶部适合上下居中，缩到浏览器标签页时则只留单独图形标。提前把横版、竖版和纯图形三种锁合固定下来，以后不管贴在哪，都不会出现“今天图标大字小、明天间距宽一倍”的散装感。",
  distinctions: [
    {
      targetId: "logo",
      label: "品牌标志",
      text: "{c:logo} 常指单个图形标或字标；{c:logo-lockup} 专门规定图标和文字怎么拼在一起、在不同版面切哪一种组合。",
    },
    {
      targetId: "app-icon",
      label: "应用图标",
      text: "{c:app-icon} 是装进固定圆角正方形里的桌面/手机图标，一般不带长文字；{c:logo-lockup} 则用于网页顶栏、文档页眉和宣传海报的完整图文组合。",
    },
  ],
  learning: {
    assumes: "已经有一个图标和品牌名，但发现放进网页顶栏、页脚和海报时每次排出来都不一样。",
    outcome: "能要求 AI 按场景准备横版、竖版和纯图标三套锁定组合，并守住视觉对齐。",
  },
  references: [
    {
      title: "Logo Design Love: Brand Identity Systems",
      title_en: "Logo Design Love: Brand Identity Systems",
      source: "David Airey",
      url: "https://www.logodesignlove.com/",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><g transform="translate(-8 3) scale(.55)"><path fill-rule="evenodd" d="M100 12a48 48 0 1 0 .01 0M69 52h32V35l29 25-29 25V68H69Z"/></g><text x="100" y="104" text-anchor="middle" font-size="27" font-weight="750">Orbit</text></svg>',
  modules: [
    {
      type: "concept-visual",
      title: "同一个标志怎么适应不同位置？",
      visualKind: "logo-lockup",
      example: {
        label: "徽标锁合",
        steps: [
          {
            id: "logo-lockup__0",
            label: "三套常用组合覆盖九成场景",
            demo: "<div>三套常用组合覆盖九成场景</div>",
            caption:
              "横版（导航栏、文档页眉）、竖版（海报、居中弹窗）、纯标（头像、标签页图标），按容器长宽比对号入座。",
            action: {
              label: "锁定间距，绝不临时手调",
              target: "logo-lockup__1",
            },
          },
          {
            id: "logo-lockup__1",
            label: "锁定间距，绝不临时手调",
            demo: "<div>锁定间距，绝不临时手调</div>",
            caption:
              "把锁合做成复用组件或整张矢量文件，团队和 AI 每次直接调用，而不是手动重新拼图标和文字。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "三套常用组合覆盖九成场景",
          text: "横版（导航栏、文档页眉）、竖版（海报、居中弹窗）、纯标（头像、标签页图标），按容器长宽比对号入座。",
        },
        {
          title: "锁定间距，绝不临时手调",
          text: "把锁合做成复用组件或整张矢量文件，团队和 AI 每次直接调用，而不是手动重新拼图标和文字。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "小尺寸顶栏或移动导航里空间有限，别硬塞带副标题的超长竖版锁合，果断切到横版或纯图形标。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["logo", "navbar", "app-icon"],
    },
  ],
  lessonPractice: {
    title:
      "品牌方只给了一个上下排列的竖版 Logo，直接塞进 56px 高的网站顶栏后字小得根本看不清。最合适的处理方式是？",
    options: [
      {
        id: "switch-horizontal",
        label: "切换成横版锁合（图标在左、文字在右），让字号在矮长空间里清晰舒展",
        feedback: "对。徽标锁合的价值就是按容器形状匹配对应版本，而不是把竖版硬压扁。",
        correct: true,
      },
      {
        id: "stretch-wide",
        label: "把竖版图片横向拉宽撑满顶栏",
        feedback: "非等比拉伸会直接毁掉标志的轮廓与品牌感。",
        correct: false,
      },
      {
        id: "raise-navbar",
        label: "把网站导航栏拉高到 180px 来迁就竖版标志",
        feedback: "导航栏过高会吃掉大量首屏空间，本末倒置。",
        correct: false,
      },
    ],
    en: {
      title:
        "You only have a stacked vertical logo, and shrinking it into a 56px-tall website navbar makes the brand name unreadable. What should you do?",
      options: [
        {
          id: "switch-horizontal",
          label:
            "Switch to a horizontal lockup (mark on the left, wordmark on the right) so the text stays crisp inside a wide, short bar",
          feedback:
            "Correct. Matching lockup orientation to the container keeps the brand crisp everywhere.",
          correct: true,
        },
        {
          id: "stretch-wide",
          label: "Stretch the stacked logo horizontally to fill the bar",
          feedback: "Distorting proportions instantly breaks brand polish.",
          correct: false,
        },
        {
          id: "raise-navbar",
          label: "Make the top navbar 180px tall to fit the stacked version",
          feedback: "A giant navbar wastes precious above-the-fold space.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "为这个品牌整理三套标准徽标锁合：导航栏用的横版（图标在左、文字在右并视觉居中）、启动页用的竖版（图标在上、文字在下），以及极窄空间用的纯图形标；三套之间保持统一的图标比例与间距。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Create three standard logo lockups for this brand: a horizontal lockup for navbars, a stacked vertical lockup for covers and dialogs, and a standalone mark for tight spaces—keeping proportions and spacing consistent across all three.",
    },
  },
  en: {
    quote:
      "Lock down fixed combinations of our icon and brand name—horizontal for the navbar, stacked for covers—so we stop eyeballing the spacing every time.",
    tagline:
      "A fixed arrangement pairing a brand symbol and wordmark with locked proportions, alignment, and spacing for different layouts.",
    desc: "A wide navbar calls for a horizontal lockup, a square cover fits a stacked lockup, and a tiny tab needs just the standalone mark. Locking these variants into reusable assets prevents inconsistent spacing and squashed text across pages.",
    demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><g transform="translate(-8 3) scale(.55)"><path fill-rule="evenodd" d="M100 12a48 48 0 1 0 .01 0M69 52h32V35l29 25-29 25V68H69Z"/></g><text x="100" y="104" text-anchor="middle" font-size="27" font-weight="750">Orbit</text></svg>',
    modules: [
      {
        type: "concept-visual",
        title: "How does one mark fit three spaces?",
        visualKind: "logo-lockup",
        example: {
          label: "Logo Lockup",
          steps: [
            {
              id: "logo-lockup__0",
              label: "Prepare three versions",
              demo: "<div>Prepare three versions</div>",
              caption:
                "Use a horizontal signature in headers, a stack on covers and a symbol in a small square.",
              action: {
                label: "Keep proportions fixed",
                target: "logo-lockup__1",
              },
            },
            {
              id: "logo-lockup__1",
              label: "Keep proportions fixed",
              demo: "<div>Keep proportions fixed</div>",
              caption: "Scale the approved arrangement as a unit so the gaps stay consistent.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Prepare three versions",
            text: "Use a horizontal signature in headers, a stack on covers and a symbol in a small square.",
          },
          {
            title: "Keep proportions fixed",
            text: "Scale the approved arrangement as a unit so the gaps stay consistent.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Switch to the horizontal or symbol version when a stacked signature gets too small.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["logo", "navbar", "app-icon"],
      },
    ],
    lessonPractice: {
      title:
        "You only have a stacked vertical logo, and shrinking it into a 56px-tall website navbar makes the brand name unreadable. What should you do?",
      options: [
        {
          id: "switch-horizontal",
          label:
            "Switch to a horizontal lockup (mark on the left, wordmark on the right) so the text stays crisp inside a wide, short bar",
          feedback:
            "Correct. Matching lockup orientation to the container keeps the brand crisp everywhere.",
          correct: true,
        },
        {
          id: "stretch-wide",
          label: "Stretch the stacked logo horizontally to fill the bar",
          feedback: "Distorting proportions instantly breaks brand polish.",
          correct: false,
        },
        {
          id: "raise-navbar",
          label: "Make the top navbar 180px tall to fit the stacked version",
          feedback: "A giant navbar wastes precious above-the-fold space.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Create three standard logo lockups for this brand: a horizontal lockup for navbars, a stacked vertical lockup for covers and dialogs, and a standalone mark for tight spaces—keeping proportions and spacing consistent across all three.",
    },
    learning: {
      assumes:
        "Lock down fixed combinations of our icon and brand name—horizontal for the navbar, stacked for covers—so we stop eyeballing the spacing every time.",
      outcome:
        "How does one mark fit three spaces? Use a horizontal signature in headers, a stack on covers and a symbol in a small square.",
    },
    distinctions: [
      {
        targetId: "logo",
        label: "Logo",
        text: "{c:logo} identifies the brand. A fixed arrangement pairing a brand symbol and wordmark with locked proportions, alignment, and spacing for different layouts.",
      },
      {
        targetId: "app-icon",
        label: "App Icon",
        text: "{c:app-icon} fits the symbol into a platform-specific tile. A fixed arrangement pairing a brand symbol and wordmark with locked proportions, alignment, and spacing for different layouts.",
      },
    ],
  },
});
