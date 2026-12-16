import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "style-risograph",
  name: "Risograph",
  cn: "孔版 / 丝网印刷风格",
  cat: "设计风格",
  aliases: ["Risograph 风格", "Riso 印刷", "丝网印刷风", "Screen Print"],
  prerequisites: ["film-grain", "style-editorial"],
  quote:
    "想要独立杂志和艺术海报那种手工印刷味：两三种高饱和专色叠印、带点纸纹颗粒子，边缘微微错位也很有味道。",
  tagline:
    "模拟孔版与丝网手工印制质感的设计风格，靠 2–3 种鲜明专色叠印、微颗粒纸纹和轻微套印错位营造温暖艺术感。",
  desc: "独立出版物、音乐节海报、播客封面和创意工作室官网常用这种风格来摆脱千篇一律的冰冷数码感。它只挑两三种高辨识度的专色油墨（比如荧光粉配钴蓝、暖黄配墨绿），两个色块重叠处自然混出第三种颜色，再垫上一层微暖的棉纸肌理。核心是克制油墨数量——颜色一多超过三种，就会失去清爽的版画味道变成杂乱拼贴。",
  distinctions: [
    {
      targetId: "film-grain",
      label: "胶片颗粒",
      text: "{c:film-grain} 只是一种通用的表面微噪点材质；{c:style-risograph} 是一整套围绕「有限专色 + 叠印混色 + 纸纹 + 轻微错版」建立的完整视觉风格。",
    },
    {
      targetId: "style-memphis",
      label: "孟菲斯风格",
      text: "{c:style-memphis} 靠波点、锯齿和跳脱几何符号堆出活泼复古感；{c:style-risograph} 的灵魂是印刷油墨叠色、半调网点与手工纸张肌理。",
    },
  ],
  learning: {
    assumes: "喜欢独立书店海报、豆瓣艺术展或创意品牌温暖的手工版画质感。",
    outcome: "能用「2–3 种专色 + 叠印混色 + 暖纸纹理 + 轻微套印错位」准确向 AI 描述这种风格。",
  },
  references: [
    {
      title: "What is Risograph Printing?",
      title_en: "What is Risograph Printing?",
      source: "RISO / Printmaking Guide",
      url: "https://www.stencil.wiki/what-is-risograph",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><rect x="46" y="3" width="108" height="114" rx="3" fill="#ebe1c9"/><circle cx="93" cy="48" r="36" fill="#ef6144"/><path fill="#2438ad" opacity=".85" d="M50 108L126 22l25 86Z"/></svg>',
  modules: [
    {
      type: "concept-visual",
      title: "切换油墨，看看重叠处的颜色",
      visualKind: "style-risograph",
      example: {
        label: "孔版 / 丝网印刷风格",
        steps: [
          {
            id: "style-risograph__0",
            label: "严控 2–3 种专色，靠叠印出层次",
            demo: "<div>严控 2–3 种专色，靠叠印出层次</div>",
            caption: "两个专色重叠相乘自然生出第三种深色，既省色又自带手工版画的高级统一感。",
            action: {
              label: "小字正文别加错位重影",
              target: "style-risograph__1",
            },
          },
          {
            id: "style-risograph__1",
            label: "小字正文别加错位重影",
            demo: "<div>小字正文别加错位重影</div>",
            caption:
              "轻微套印错位只用在大图形和展示标题上制造趣味，正文段落一旦错位重影就会看得眼花。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "严控 2–3 种专色，靠叠印出层次",
          text: "两个专色重叠相乘自然生出第三种深色，既省色又自带手工版画的高级统一感。",
        },
        {
          title: "小字正文别加错位重影",
          text: "轻微套印错位只用在大图形和展示标题上制造趣味，正文段落一旦错位重影就会看得眼花。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "金融后台、医疗文档和需要精确还原商品原色的电商详情页不适合套用，因为专色叠印会刻意改变原图色彩。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["film-grain", "style-editorial", "style-memphis"],
    },
  ],
  lessonPractice: {
    title:
      "做孔版印刷风专题页时，AI 给整段 14px 正文文字也加了红蓝双色错位重影，读两行眼睛就花了。怎么调整？",
    options: [
      {
        id: "keep-body-crisp",
        label: "只在插画色块和大标题上保留轻微叠印错位，正文保持单色清晰锐利",
        feedback: "对。趣味和质感留给主视觉图形，阅读区永远优先保证眼睛舒服。",
        correct: true,
      },
      {
        id: "add-six-inks",
        label: "再多叠加五六种荧光色，让页面更热闹",
        feedback: "油墨种类一多就失去了版画的克制感，只会更花眼。",
        correct: false,
      },
      {
        id: "remove-paper-grain",
        label: "把底色改成纯黑并加上霓虹外发光",
        feedback: "黑底霓虹发光已经滑向赛博风，不再是孔版纸张印刷风格了。",
        correct: false,
      },
    ],
    en: {
      title:
        "On a Risograph-styled landing page, the AI applied red-and-blue misregistration shadows to every 14px body paragraph, making it exhausting to read. How should you fix it?",
      options: [
        {
          id: "keep-body-crisp",
          label:
            "Reserve overprint offset for bold display graphics and headlines, keeping body text single-ink and sharp",
          feedback:
            "Correct. Keep the tactile print charm in artwork and display headers while protecting body legibility.",
          correct: true,
        },
        {
          id: "add-six-inks",
          label: "Layer five more fluorescent inks to make it feel livelier",
          feedback: "Too many colors dilute the iconic two- or three-ink print look.",
          correct: false,
        },
        {
          id: "remove-paper-grain",
          label: "Switch to a pure black background with glowing neon text",
          feedback: "Neon on pure black shifts into cyberpunk rather than tactile paper print.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "把这张活动专题页做成孔版印刷（Risograph）风格：米白暖纸底色，全页只用钴蓝和荧光珊瑚粉两种主色油墨，图形交叠处做出自然的深紫叠印混色，叠加克制的印刷颗粒与极轻微的套印错位，正文依然保持清晰易读。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Style this event page with a Risograph screen-print aesthetic: warm off-white paper ground, strictly two spot inks (cobalt blue and fluorescent coral) that multiply naturally where shapes overlap, subtle print grain, and crisp readable body copy.",
    },
  },
  en: {
    quote:
      "Give this event poster a warm handmade Risograph print look—just two vivid spot inks overprinting on warm textured paper.",
    tagline:
      "A print-inspired visual style using 2–3 vibrant spot inks, multiply overprint overlaps, soft paper grain, and subtle misregistration.",
    desc: "Loved by indie magazines, festivals, and creative studios, Risograph styling breaks away from sterile digital polish by limiting the palette to two or three inks that blend naturally where shapes overlap. Keep slight ink-shift effects on bold graphics and headlines—never on small body paragraphs.",
    demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><rect x="46" y="3" width="108" height="114" rx="3" fill="#ebe1c9"/><circle cx="93" cy="48" r="36" fill="#ef6144"/><path fill="#2438ad" opacity=".85" d="M50 108L126 22l25 86Z"/></svg>',
    modules: [
      {
        type: "concept-visual",
        title: "What color appears where the inks overlap?",
        visualKind: "style-risograph",
        example: {
          label: "Risograph",
          steps: [
            {
              id: "style-risograph__0",
              label: "Limit the inks",
              demo: "<div>Limit the inks</div>",
              caption: "Layer two or three spot colors and let their overlaps produce new tones.",
              action: {
                label: "Keep small print sharp",
                target: "style-risograph__1",
              },
            },
            {
              id: "style-risograph__1",
              label: "Keep small print sharp",
              demo: "<div>Keep small print sharp</div>",
              caption: "Offset the artwork slightly while keeping small type on one plate.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Limit the inks",
            text: "Layer two or three spot colors and let their overlaps produce new tones.",
          },
          {
            title: "Keep small print sharp",
            text: "Offset the artwork slightly while keeping small type on one plate.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Avoid simulated overprinting where exact product colors or precise documents matter.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["film-grain", "style-editorial", "style-memphis"],
      },
    ],
    lessonPractice: {
      title:
        "On a Risograph-styled landing page, the AI applied red-and-blue misregistration shadows to every 14px body paragraph, making it exhausting to read. How should you fix it?",
      options: [
        {
          id: "keep-body-crisp",
          label:
            "Reserve overprint offset for bold display graphics and headlines, keeping body text single-ink and sharp",
          feedback:
            "Correct. Keep the tactile print charm in artwork and display headers while protecting body legibility.",
          correct: true,
        },
        {
          id: "add-six-inks",
          label: "Layer five more fluorescent inks to make it feel livelier",
          feedback: "Too many colors dilute the iconic two- or three-ink print look.",
          correct: false,
        },
        {
          id: "remove-paper-grain",
          label: "Switch to a pure black background with glowing neon text",
          feedback: "Neon on pure black shifts into cyberpunk rather than tactile paper print.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Style this event page with a Risograph screen-print aesthetic: warm off-white paper ground, strictly two spot inks (cobalt blue and fluorescent coral) that multiply naturally where shapes overlap, subtle print grain, and crisp readable body copy.",
    },
    learning: {
      assumes:
        "Give this event poster a warm handmade Risograph print look—just two vivid spot inks overprinting on warm textured paper.",
      outcome:
        "What color appears where the inks overlap? Layer two or three spot colors and let their overlaps produce new tones.",
    },
    distinctions: [
      {
        targetId: "film-grain",
        label: "Film Grain",
        text: "{c:film-grain} adds texture to an image. A print-inspired visual style using 2–3 vibrant spot inks, multiply overprint overlaps, soft paper grain, and subtle misregistration.",
      },
      {
        targetId: "style-memphis",
        label: "Memphis",
        text: "{c:style-memphis} uses playful geometric decoration. A print-inspired visual style using 2–3 vibrant spot inks, multiply overprint overlaps, soft paper grain, and subtle misregistration.",
      },
    ],
  },
});
