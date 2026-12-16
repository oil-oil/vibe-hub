import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "monochrome-reversibility",
  name: "Monochrome & Reversed",
  cn: "单色与反白测试",
  cat: "品牌标识",
  aliases: ["纯黑白测试", "单色反白", "深浅底适配"],
  prerequisites: ["logo", "dark-mode", "contrast"],
  quote: "把彩色和渐变全去掉，看看这个 Logo 放在白底纯黑、黑底纯白里还能不能一眼认出来。",
  tagline: "剥掉渐变和彩色、只用纯黑和纯白在浅深底色上检验标志轮廓是否依然清晰成立的底线测试。",
  desc: "很多 AI 生成的标志在彩色大图上看起来流光溢彩，可一旦放到深色模式顶栏、单色合作方 Logo 墙、黑白发票或压印在礼盒包装上，靠颜色区分的色块就会粘成一坨黑影。单色反白测试专门提前拦住这个坑：一个好标志必须先在白底纯黑、黑底纯白下都清楚耐看，再往上叠品牌色。",
  distinctions: [
    {
      targetId: "dark-mode",
      label: "深色模式",
      text: "{c:dark-mode} 是整套网页的浅深主题切换；{c:monochrome-reversibility} 专门检验品牌标志脱离彩色特效、切换到纯黑与纯白反色后轮廓还成不成立。",
    },
  ],
  learning: {
    assumes: "让 AI 画过漂亮渐变标志，但切到深色背景或放进灰色合作方墙时突然糊成一团。",
    outcome: "养成交付标志前先过纯黑/纯白两关的习惯，并能指出需要拆开粘连色块的地方。",
  },
  references: [
    {
      title: "Logo Design Process: Starting in Black and White",
      title_en: "Logo Design Process: Starting in Black and White",
      source: "Smashing Magazine",
      url: "https://www.smashingmagazine.com/2009/08/vital-tips-for-effective-logo-design/",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><rect x="100" y="0" width="100" height="120" rx="3" fill="currentColor"/><g transform="translate(-20 18) scale(.7)" fill="currentColor"><path fill-rule="evenodd" d="M100 12a48 48 0 1 0 .01 0M69 52h32V35l29 25-29 25V68H69Z"/></g><g transform="translate(80 18) scale(.7)" fill="var(--bg)"><path fill-rule="evenodd" d="M100 12a48 48 0 1 0 .01 0M69 52h32V35l29 25-29 25V68H69Z"/></g></svg>',
  modules: [
    {
      type: "concept-visual",
      title: "去掉颜色还能认出来吗？",
      visualKind: "monochrome-reversibility",
      example: {
        label: "单色与反白测试",
        steps: [
          {
            id: "monochrome-reversibility__0",
            label: "过不了纯黑白，就撑不起多场景",
            demo: "<div>过不了纯黑白，就撑不起多场景</div>",
            caption:
              "深色模式、官网合作品牌墙、单色印章和透明水印全都只认单色轮廓，渐变撑不住这些地方。",
            action: {
              label: "反白不是简单整图反相",
              target: "monochrome-reversibility__1",
            },
          },
          {
            id: "monochrome-reversibility__1",
            label: "反白不是简单整图反相",
            demo: "<div>反白不是简单整图反相</div>",
            caption:
              "浅色线稿放深底往往看起来比白底黑线更“发光发粗”，反白版有时需要略微调细或拉开缝隙才舒服。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "过不了纯黑白，就撑不起多场景",
          text: "深色模式、官网合作品牌墙、单色印章和透明水印全都只认单色轮廓，渐变撑不住这些地方。",
        },
        {
          title: "反白不是简单整图反相",
          text: "浅色线稿放深底往往看起来比白底黑线更“发光发粗”，反白版有时需要略微调细或拉开缝隙才舒服。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "面向纯屏幕展示的彩绘插画头像可以保留丰富层次，但只要需要充当导航栏、角标或印刷标识的品牌主标，单色反白就是硬底线。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["logo", "dark-mode", "contrast"],
    },
  ],
  lessonPractice: {
    title:
      "一个由蓝紫两块紧挨着组成的渐变图标，切成纯黑单色放进合作方 Logo 墙后变成了一个实心方块。怎么从根上改？",
    options: [
      {
        id: "carve-gap",
        label: "在两个色块之间留出干脆的空白切口，让单色状态下轮廓依然清晰分开",
        feedback: "对。用几何缝隙替代“仅靠色差区分”，单色和彩色版本才能同时成立。",
        correct: true,
      },
      {
        id: "add-white-box",
        label: "直接给图标套一个白底圆角方框贴在深色页脚上",
        feedback: "硬糊一块白底贴纸像没抠干净的图，破坏页面整体质感。",
        correct: false,
      },
      {
        id: "keep-color-only",
        label: "规定这个 Logo 永远不许用在深色或单色场景",
        feedback: "现代产品标配深浅模式与单色合作墙，逃避适配只会处处受限。",
        correct: false,
      },
    ],
    en: {
      title:
        "A logo made of touching blue and purple gradient shapes turns into a solid blob when rendered in monochrome black on a partner strip. How do you fix it properly?",
      options: [
        {
          id: "carve-gap",
          label:
            "Carve a crisp negative-space gap between the shapes so the silhouette stays legible in a single ink",
          feedback:
            "Correct. Clean contour separation works in monochrome, reversed white, and full color.",
          correct: true,
        },
        {
          id: "add-white-box",
          label: "Slap a white square sticker behind the color logo on dark backgrounds",
          feedback: "Pasting a white box onto a dark footer looks unpolished.",
          correct: false,
        },
        {
          id: "keep-color-only",
          label: "Forbid using the logo on dark or monochrome surfaces forever",
          feedback:
            "Dark modes, watermarks, and partner walls are standard; a real brand mark has to survive them.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "给这个标志加上纯黑（浅底用）和纯白反色（深底用）两套单色版本：去掉依赖颜色或渐变才能分清的叠压区域，靠清晰轮廓和留白缝隙确保白底黑标、黑底白标都能一眼认出。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Create true monochrome black (for light surfaces) and reversed white (for dark surfaces) variants of this logo: remove reliance on gradients or color contrast alone by adding clean gaps so the silhouette reads sharply on both backgrounds.",
    },
  },
  en: {
    quote:
      "Strip away all the gradients and colors—let's test whether this logo still reads cleanly in pure black on white and pure white on black.",
    tagline:
      "Testing a logo in pure single-ink black and reversed white to verify its silhouette works without relying on color or gradients.",
    desc: "A gradient mark can look slick on a landing page yet collapse into an unreadable blob in dark mode, monochrome partner strips, or print. Passing the monochrome and reversed test forces the geometry itself—through crisp contours and negative gaps—to carry recognition.",
    demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><rect x="100" y="0" width="100" height="120" rx="3" fill="currentColor"/><g transform="translate(-20 18) scale(.7)" fill="currentColor"><path fill-rule="evenodd" d="M100 12a48 48 0 1 0 .01 0M69 52h32V35l29 25-29 25V68H69Z"/></g><g transform="translate(80 18) scale(.7)" fill="var(--bg)"><path fill-rule="evenodd" d="M100 12a48 48 0 1 0 .01 0M69 52h32V35l29 25-29 25V68H69Z"/></g></svg>',
    modules: [
      {
        type: "concept-visual",
        title: "Does the mark survive without color?",
        visualKind: "monochrome-reversibility",
        example: {
          label: "Monochrome & Reversed",
          steps: [
            {
              id: "monochrome-reversibility__0",
              label: "Test a single ink",
              demo: "<div>Test a single ink</div>",
              caption: "Flatten colors to find parts that merge on stamps or in print.",
              action: {
                label: "Cut the right gaps",
                target: "monochrome-reversibility__1",
              },
            },
            {
              id: "monochrome-reversibility__1",
              label: "Cut the right gaps",
              demo: "<div>Cut the right gaps</div>",
              caption: "Check edges again on a dark surface before approving a light version.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Test a single ink",
            text: "Flatten colors to find parts that merge on stamps or in print.",
          },
          {
            title: "Cut the right gaps",
            text: "Check edges again on a dark surface before approving a light version.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "A detailed avatar can rely on color. A primary mark also needs to work in a header and on paper.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["logo", "dark-mode", "contrast"],
      },
    ],
    lessonPractice: {
      title:
        "A logo made of touching blue and purple gradient shapes turns into a solid blob when rendered in monochrome black on a partner strip. How do you fix it properly?",
      options: [
        {
          id: "carve-gap",
          label:
            "Carve a crisp negative-space gap between the shapes so the silhouette stays legible in a single ink",
          feedback:
            "Correct. Clean contour separation works in monochrome, reversed white, and full color.",
          correct: true,
        },
        {
          id: "add-white-box",
          label: "Slap a white square sticker behind the color logo on dark backgrounds",
          feedback: "Pasting a white box onto a dark footer looks unpolished.",
          correct: false,
        },
        {
          id: "keep-color-only",
          label: "Forbid using the logo on dark or monochrome surfaces forever",
          feedback:
            "Dark modes, watermarks, and partner walls are standard; a real brand mark has to survive them.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Create true monochrome black (for light surfaces) and reversed white (for dark surfaces) variants of this logo: remove reliance on gradients or color contrast alone by adding clean gaps so the silhouette reads sharply on both backgrounds.",
    },
    learning: {
      assumes:
        "Strip away all the gradients and colors—let's test whether this logo still reads cleanly in pure black on white and pure white on black.",
      outcome:
        "Does the mark survive without color? Flatten colors to find parts that merge on stamps or in print.",
    },
    distinctions: [
      {
        targetId: "dark-mode",
        label: "Dark Mode",
        text: "{c:dark-mode} changes a whole interface palette. Testing a logo in pure single-ink black and reversed white to verify its silhouette works without relying on color or gradients.",
      },
    ],
  },
});
