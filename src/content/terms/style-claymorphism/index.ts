import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "style-claymorphism",
  name: "Claymorphism",
  cn: "黏土拟态",
  cat: "设计风格",
  quote: "想把首页卡片和按钮做得胖乎乎的，像软陶或橡皮泥那样鼓起来、软绵绵的立体感。",
  tagline: "黏土拟态是一种用大圆角、柔和双层内阴影与带色外阴影塑造膨润软质立体感的界面视觉风格。",
  desc: "常见于习惯养成、少儿学习与消费级 App 的引导页，用独立悬浮的柔和色块把注意力引向主卡片和核心按钮。只把圆角调大而不加顶亮底暗的内阴影，画面会退化成普通扁平卡片；把它套到密集表单或长列表上，则会让输入边界模糊、占满空间。",
  aliases: ["粘土拟态", "黏土风", "软陶风", "Clay UI"],
  prerequisites: ["border-radius", "shadow", "contrast"],
  references: [
    {
      title: "MDN：CSS box-shadow 属性",
      title_en: "MDN: CSS box-shadow",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/box-shadow",
    },
    {
      title: "NN/g：UX 中的视觉层级",
      title_en: "NN/g: Visual Hierarchy in UX",
      source: "NN/g",
      url: "https://www.nngroup.com/articles/visual-hierarchy-ux-definition/",
    },
    {
      title: "W3C WCAG 2.2：最小文本对比度",
      title_en: "W3C WCAG 2.2: Contrast (Minimum)",
      source: "W3C",
      url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
    },
  ],
  distinctions: [
    {
      targetId: "style-neumorphism",
      label: "新拟态",
      text: "{c:style-neumorphism} 与背景保持同色，靠一亮一暗两道外阴影从底面挤出浮雕，对比度偏低；{c:style-claymorphism} 是高明度柔和色块独立悬浮在浅色画布上，依靠顶部高光与底部暗色双层内阴影做出膨润体积感。",
    },
    {
      targetId: "style-glass",
      label: "玻璃拟态",
      text: "{c:style-glass} 通过半透明与背景模糊透出下层色彩来表达前后层次；{c:style-claymorphism} 使用不透明的哑光软质表面和内阴影塑形，强调厚实触感而非通透感。",
    },
  ],
  learning: {
    assumes: "见过网页卡片的圆角和投影效果，想让界面呈现柔和亲和的立体质感。",
    outcome:
      "能核对黏土拟态成立的三个关键视觉层（大圆角、双层内阴影、柔和带色外阴影），并克制地把它限制在主卡片和核心操作，不让密集表单失去可读性。",
  },
  lessonPractice: {
    title:
      "你让 AI 把习惯打卡首页改成黏土拟态，AI 调大了卡片圆角并加了普通灰阴影，画面看起来依然扁平。下一步该怎么改？",
    options: [
      {
        id: "add-inner-sculpt",
        label: "补上顶亮底暗的双层内阴影，并把外阴影改为柔和带色投影",
        feedback:
          "对。黏土拟态的膨润体积感主要来自“顶部浅色高光 + 底部偏暗色调”的双层内阴影，配合柔和带色外阴影，软质立体感才会成立。",
        correct: true,
      },
      {
        id: "same-color-extrude",
        label: "把卡片改成与页面背景完全同色，再用黑白双方向外阴影从底面挤出浮雕质感",
        feedback:
          "这是新拟态的做法。同色底面叠加明暗外阴影会降低元素与背景的对比度，不是色彩独立悬浮的黏土拟态。",
        correct: false,
      },
      {
        id: "inflate-every-input",
        label: "把页面里所有输入框、细标签和列表行都加上加厚描边与高光，让整页显得更立体",
        feedback:
          "把厚重立体效果铺满密集控件会让页面失去主次、挤压填写空间，也解决不了核心卡片缺少内阴影塑形的问题。",
        correct: false,
      },
    ],
    en: {
      title:
        "You asked the AI to restyle a habit-tracker homepage in Claymorphism, and it only increased the corner radius with a plain gray shadow so the cards still look flat. What should you ask next?",
      options: [
        {
          id: "add-inner-sculpt",
          label: "Add top-light and bottom-tinted inner shadows plus a soft colored drop shadow",
          feedback:
            "Correct. Claymorphism's plump 3D volume comes from pairing a bright top inner highlight and darker bottom inner shadow with a soft tinted outer shadow.",
          correct: true,
        },
        {
          id: "same-color-extrude",
          label:
            "Match every card color to the page background and extrude it with opposite light and dark outer shadows",
          feedback:
            "That describes Neumorphism, which lowers element-to-background contrast rather than creating floating pastel clay surfaces.",
          correct: false,
        },
        {
          id: "inflate-every-input",
          label:
            "Add thick borders and glossy highlights to every dense input field, small tag, and list row on the page",
          feedback:
            "Inflating dense controls crowds the layout and blurs form hierarchy without fixing the missing inner shadows on the hero cards.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "把习惯打卡首页的主卡片和主按钮改成黏土拟态：用大圆角，每块卡片补上“顶部柔和白色内高光 + 底部偏暗同色内阴影”和柔和带色外阴影，正文保持深色高对比度。设置表单和次要列表保持轻量简洁，不要全部膨胀。改完后检查桌面与手机端文字是否清晰、卡片间距是否拥挤。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Restyle the hero cards and primary button on our habit-tracker homepage in Claymorphism: use generous rounded corners, dual inner shadows (soft top light highlight plus darker bottom tint), and a soft colored drop shadow, while keeping body copy dark and high-contrast. Keep dense forms and secondary lists flat and clean instead of inflating every element. Afterward check text contrast and card spacing on desktop and mobile.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="de-clay-card"><div class="de-clay-top"><b>软糖打卡</b><span class="de-clay-badge">连续 7 天</span></div><div class="de-clay-grid"><div class="de-clay-tile"><small>今日喝水</small><strong>5 / 8 杯</strong><p>大圆角与双层内阴影塑造柔和体积感。</p><span class="de-clay-btn">喝完一杯 +1</span></div><div class="de-clay-tile is-peach"><small>今日奖励</small><strong>+15 XP</strong><p>柔和色块悬浮于浅色画布。</p></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "黏土拟态的立体感从哪来，过度使用会怎样",
      visualKind: "style-claymorphism",
      example: {
        label: "黏土拟态质感拆解",
        steps: [
          {
            id: "style-claymorphism:full",
            label: "完整黏土质感",
            demo: '<div class="de-clay-card"><div class="de-clay-top"><b>软糖打卡</b><span class="de-clay-badge">连续 7 天</span></div><div class="de-clay-grid"><div class="de-clay-tile"><small>今日喝水</small><strong>5 / 8 杯</strong><p>顶部高光与底部暗色内阴影一起撑出软质立体感。</p></div><div class="de-clay-tile is-peach"><small>今日奖励</small><strong>+15 XP</strong></div></div></div>',
            caption:
              "大圆角加上“顶亮、底暗”双层内阴影和柔和带色外阴影，才能做出软质膨润立体感，同时正文保持高对比度。",
            action: {
              label: "去掉双层内阴影看变化",
              target: "style-claymorphism:flat",
            },
          },
          {
            id: "style-claymorphism:flat",
            label: "去掉双层内阴影",
            demo: '<div class="de-clay-card is-flat"><div class="de-clay-top"><b>软糖打卡</b><span class="de-clay-badge">连续 7 天</span></div><div class="de-clay-grid"><div class="de-clay-tile"><small>今日喝水</small><strong>5 / 8 杯</strong><p>只剩大圆角和普通投影，立刻变平。</p></div><div class="de-clay-tile is-peach"><small>今日奖励</small><strong>+15 XP</strong></div></div></div>',
            caption:
              "去掉双层内阴影后，只剩大圆角和普通投影，膨润的黏土质感立刻消失，退化成普通现代卡片。",
            action: {
              label: "看反例：密集表单全膨胀",
              target: "style-claymorphism:overuse",
            },
          },
          {
            id: "style-claymorphism:overuse",
            label: "反例：密集表单全膨胀",
            demo: '<div class="de-clay-card"><div class="de-clay-top"><b>软糖打卡 · 注册信息</b></div><div class="de-clay-overuse"><div class="de-clay-bloated-input">姓名 *</div><div class="de-clay-bloated-input">邮箱 *</div><div class="de-clay-bloated-input">目标饮水量</div><div class="de-clay-bloated-input">提醒时段</div></div></div>',
            caption:
              "把每个密集输入框都做成厚重膨胀块，会让填写边界发糊、版面拥挤；黏土表面只应留给主卡片与核心行动。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "什么时候用黏土拟态，核心配方是什么",
      items: [
        {
          title: "最适合亲和、轻松的消费级场景",
          text: "习惯养成、少儿教育、轻理财、健康打卡和创意产品首屏，适合用柔和色彩和圆润触感降低初次使用的心理门槛。",
        },
        {
          title: "靠四层视觉规则而不是单一圆角成立",
          text: "大圆角决定轮廓，顶部浅色内阴影模拟受光面，底部偏暗同色内阴影做出厚度，柔和带色外阴影让卡片像悬浮在浅底之上。",
        },
        {
          title: "高密度区域主动退回简洁表面",
          text: "卡片内部的正文、数据数字和输入表单保持高对比度和干净边界；把立体质感集中在一两个主视觉块，整页才有呼吸感。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "哪些情况不适合用黏土拟态",
      text: "不要把它用于密集数据表格、金融专业终端、后台审批表单或长文阅读页：大圆角与厚阴影会吃掉有效信息面积，并削弱严谨可信感。同时避免浅灰字配粉彩底，务必检查正文与按钮文字对比度。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["style-neumorphism", "style-glass", "style-playful", "style-skeuomorphism"],
    },
  ],
  en: {
    quote:
      "I want the cards and buttons on the homepage to look plump and squishy, like soft clay or 3D putty.",
    tagline:
      "A tactile visual style that uses large corner radii, dual inner shadows, and soft colored drop shadows to create plump, soft 3D surfaces.",
    desc: "Common in habit trackers, kids' learning apps, and consumer onboarding pages, where floating pastel volumes draw focus to key cards and primary actions. Increasing border radius without top-light and bottom-dark inner shadows falls back to plain flat cards, while inflating dense forms or tables crowds the layout and blurs input boundaries.",
    demo: '<div class="de-clay-card"><div class="de-clay-top"><b>Mellow Daily</b><span class="de-clay-badge">7-day streak</span></div><div class="de-clay-grid"><div class="de-clay-tile"><small>HYDRATION</small><strong>5 / 8 cups</strong><p>Large radii and dual inner shadows build soft volume.</p><span class="de-clay-btn">+1 cup</span></div><div class="de-clay-tile is-peach"><small>REWARD</small><strong>+15 XP</strong><p>Pastel tiles float cleanly on a light canvas.</p></div></div></div>',
    learning: {
      assumes:
        "You have seen rounded cards and shadows and want a soft, approachable 3D interface feel.",
      outcome:
        "Verify the three visual layers that make Claymorphism work (large radius, dual inner shadows, soft tinted drop shadow) and restrain it to focal elements so dense forms stay usable.",
    },
    distinctions: [
      {
        targetId: "style-neumorphism",
        label: "Neumorphism",
        text: "{c:style-neumorphism} matches the surface color to the background and extrudes low-contrast reliefs with opposing outer shadows; {c:style-claymorphism} floats vibrant pastel volumes on a light canvas using top-light and bottom-tinted inner shadows.",
      },
      {
        targetId: "style-glass",
        label: "Glassmorphism",
        text: "{c:style-glass} uses translucency and backdrop blur to reveal background layers; {c:style-claymorphism} uses opaque matte surfaces sculpted by inner shadows to feel thick and tactile rather than transparent.",
      },
    ],
    lessonPractice: {
      title:
        "You asked the AI to restyle a habit-tracker homepage in Claymorphism, and it only increased the corner radius with a plain gray shadow so the cards still look flat. What should you ask next?",
      options: [
        {
          id: "add-inner-sculpt",
          label: "Add top-light and bottom-tinted inner shadows plus a soft colored drop shadow",
          feedback:
            "Correct. Claymorphism's plump 3D volume comes from pairing a bright top inner highlight and darker bottom inner shadow with a soft tinted outer shadow.",
          correct: true,
        },
        {
          id: "same-color-extrude",
          label:
            "Match every card color to the page background and extrude it with opposite light and dark outer shadows",
          feedback:
            "That describes Neumorphism, which lowers element-to-background contrast rather than creating floating pastel clay surfaces.",
          correct: false,
        },
        {
          id: "inflate-every-input",
          label:
            "Add thick borders and glossy highlights to every dense input field, small tag, and list row on the page",
          feedback:
            "Inflating dense controls crowds the layout and blurs form hierarchy without fixing the missing inner shadows on the hero cards.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Restyle the hero cards and primary button on our habit-tracker homepage in Claymorphism: use generous rounded corners, dual inner shadows (soft top light highlight plus darker bottom tint), and a soft colored drop shadow, while keeping body copy dark and high-contrast. Keep dense forms and secondary lists flat and clean instead of inflating every element. Afterward check text contrast and card spacing on desktop and mobile.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Where Claymorphism gets its volume—and where it breaks",
        visualKind: "style-claymorphism",
        example: {
          label: "Claymorphism surface breakdown",
          steps: [
            {
              id: "style-claymorphism:full",
              label: "Full clay volume",
              demo: '<div class="de-clay-card"><div class="de-clay-top"><b>Mellow Daily</b><span class="de-clay-badge">7-day streak</span></div><div class="de-clay-grid"><div class="de-clay-tile"><small>HYDRATION</small><strong>5 / 8 cups</strong><p>Top highlight and bottom inner shadow sculpt the soft volume.</p></div><div class="de-clay-tile is-peach"><small>REWARD</small><strong>+15 XP</strong></div></div></div>',
              caption:
                "Large corner radii, a bright top inner shadow, a tinted bottom inner shadow, and a soft colored drop shadow create a soft 3D surface while keeping text sharp.",
              action: {
                label: "Remove inner shadows",
                target: "style-claymorphism:flat",
              },
            },
            {
              id: "style-claymorphism:flat",
              label: "No inner shadows",
              demo: '<div class="de-clay-card is-flat"><div class="de-clay-top"><b>Mellow Daily</b><span class="de-clay-badge">7-day streak</span></div><div class="de-clay-grid"><div class="de-clay-tile"><small>HYDRATION</small><strong>5 / 8 cups</strong><p>Only rounded corners and a generic shadow remain.</p></div><div class="de-clay-tile is-peach"><small>REWARD</small><strong>+15 XP</strong></div></div></div>',
              caption:
                "Removing the dual inner shadows leaves only big rounded corners and a generic drop shadow—the sculpted clay volume disappears immediately.",
              action: {
                label: "See overused dense form",
                target: "style-claymorphism:overuse",
              },
            },
            {
              id: "style-claymorphism:overuse",
              label: "Overused on dense form",
              demo: '<div class="de-clay-card"><div class="de-clay-top"><b>Mellow Daily · Profile</b></div><div class="de-clay-overuse"><div class="de-clay-bloated-input">Name *</div><div class="de-clay-bloated-input">Email *</div><div class="de-clay-bloated-input">Daily target</div><div class="de-clay-bloated-input">Reminder</div></div></div>',
              caption:
                "Applying heavy clay inflation to every dense input blurs field boundaries and wastes space. Keep clay surfaces for key highlights and primary actions.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "When to use Claymorphism and what makes it hold up",
        items: [
          {
            title: "Best for friendly consumer touchpoints",
            text: "Habit trackers, children's learning apps, gamified rewards, and playful product heroes benefit from approachable pastel surfaces that soften first-time onboarding.",
          },
          {
            title: "Four coordinated layers, not just big corners",
            text: "Generous border radii set the silhouette, a light top inner shadow catches light, a darker bottom inner shadow adds thickness, and a tinted outer shadow floats the tile off the canvas.",
          },
          {
            title: "Keep dense UI flat and legible",
            text: "Use dark, high-contrast typography inside clay tiles and keep tables, settings, and multi-field forms crisp and flat so the soft focal cards stand out.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Where Claymorphism does not fit",
        text: "Avoid applying it to data-dense dashboards, financial terminals, enterprise approval forms, or long-form articles: thick radii and shadows consume layout space and undermine seriousness. Always check text contrast on pastel backgrounds.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["style-neumorphism", "style-glass", "style-playful", "style-skeuomorphism"],
      },
    ],
  },
});
