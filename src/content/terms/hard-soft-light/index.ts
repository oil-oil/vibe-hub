import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "hard-soft-light",
  name: "Hard vs. Soft Light",
  cn: "硬光与柔光",
  cat: "布光与镜头",
  aliases: ["柔光漫射", "硬光剪影", "Hard Light", "Soft Light"],
  prerequisites: ["shadow", "contrast"],
  quote: "不要把产品阴影打得像正午大太阳一样黑边锐利，换成大柔光箱那种边缘柔和化开的漫射柔光。",
  tagline:
    "光源越小越直射，影子边缘就越像刀切般锐利（硬光）；光源面积越大越漫射，影子过渡就越像丝绒般柔和（柔光）。",
  desc: "决定画面气质偏“锋利戏剧”还是“温润高级”的第一开关，就是硬光与柔光。硬光（正午晴天阳光、小灯泡）投出边界刀削般锐利的黑影，适合几何建筑、时尚潮牌、夏日烈日感；柔光（大柔光箱、纱帘窗光、阴天）把阴影边缘温柔晕开，能弱化表面瑕疵，是极简硬件、护肤品和日常人像最稳妥的质感打法。",
  distinctions: [
    {
      targetId: "chiaroscuro",
      label: "明暗对照法",
      text: "{c:chiaroscuro} 说的是暗部面积很大、亮区很小；{c:hard-soft-light} 说的是阴影边缘本身是刀切般锐利还是羽化柔和，两者可以自由组合。",
    },
  ],
  learning: {
    assumes: "拍商品或让 AI 生图时，感觉画面要么太尖锐刺眼，要么太温和没张力，不知道差在光源软硬。",
    outcome: "一眼看阴影边缘就能判断硬光还是柔光，并根据产品调性选对光源大小。",
  },
  en: {
    quote:
      "Replace those razor-sharp noon shadows with large, velvety diffused soft light so the surfaces wrap gently into shadow.",
    tagline:
      "Small direct lights cast razor-sharp shadows (hard light), while large diffused sources create smooth, feathered shadow transitions (soft light).",
    desc: "Look straight at the shadow edge to tell them apart: hard light delivers bold graphic contrast for architecture and sunny fashion shots, whereas soft light wraps gently around curves for calm hardware, ceramics, and flattering portraits.",
    demo: '<img src="/images/terms/soft-light.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      {
        type: "concept-visual",
        title: "Hard vs. Soft Light",
        visualKind: "hard-soft-light",
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Read the shadow edge",
            text: "A sharp boundary signals hard light. A gradual fade signals soft light.",
          },
          {
            title: "Match the mood",
            text: "Soft light flatters smooth surfaces. Hard light emphasizes graphic shapes.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Keep a main direction even with soft light so objects retain depth.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["chiaroscuro"],
      },
    ],
    lessonPractice: {
      title:
        "You are creating a calm minimalist hero image for a gentle matte ceramic diffuser. Which lighting matches the product best?",
      options: [
        {
          id: "choose-soft-light",
          label:
            "Large directional soft diffused light with gentle wrap-around highlights and feathered shadow edges",
          feedback:
            "Correct. Directional soft light preserves form while conveying calm, tactile warmth.",
          correct: true,
        },
        {
          id: "choose-harsh-spot",
          label: "A tiny bare point bulb casting razor-sharp pitch-black shadows",
          feedback: "Harsh hard light feels edgy and dramatic rather than calm and tactile.",
          correct: false,
        },
        {
          id: "zero-shadow",
          label: "Blast light evenly from every direction to erase all tonal gradients",
          feedback: "Zero directional shading makes 3D objects look flat and lifeless.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Illuminate these minimalist ceramic objects with large diffused soft light from the upper left: smooth wrap-around highlights and gentle feathered shadow gradients with zero razor-sharp black edges.",
    },
    learning: {
      assumes:
        "Replace those razor-sharp noon shadows with large, velvety diffused soft light so the surfaces wrap gently into shadow.",
      outcome:
        "A large diffused softbox wraps light gently around the same objects with feathered shadow edges.",
    },
    distinctions: [
      {
        targetId: "chiaroscuro",
        label: "Chiaroscuro",
        text: "Chiaroscuro describes overall contrast. Hardness describes the edge of a shadow.",
      },
    ],
  },
  references: [
    {
      title: "Hard and Soft Light in Photography",
      title_en: "Hard and Soft Light in Photography",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Hard_and_soft_light",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/soft-light.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    {
      type: "concept-visual",
      title: "硬光与柔光",
      visualKind: "hard-soft-light",
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "看影子边缘，一秒分出硬与柔",
          text: "影子边界像剪纸一样锋利清楚就是硬光；影子边缘毛茸茸渐隐散开就是柔光。",
        },
        {
          title: "柔光显温润耐看，硬光出锐利张力",
          text: "科技硬件、家居和人像大多首选大面积柔光；想拍出强烈的夏日阳光、建筑几何投影或酷感海报时，故意切到硬光最出彩。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "柔光不等于没有影子——过度四面乱打柔光会让物体像飘在白纸上失去立体感，再柔和的光也要保留清晰的主方向。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["chiaroscuro"],
    },
  ],
  lessonPractice: {
    title: "你想为一款主打温和亲肤的陶瓷香薰机生成极简首页图，哪种光线最贴合产品气质？",
    options: [
      {
        id: "choose-soft-light",
        label: "来自一侧的大面积柔光漫射，高光温润包裹、阴影边缘柔和化开",
        feedback: "对。大面积柔光既保留方向立体感，又能把陶瓷和亲肤的温润气质自然托出来。",
        correct: true,
      },
      {
        id: "choose-harsh-spot",
        label: "用极小的裸灯泡直射，打出像刀割一样锋利的纯黑长影",
        feedback: "强烈硬光偏向锋利戏剧与潮酷风，和温和亲肤的调性冲突。",
        correct: false,
      },
      {
        id: "zero-shadow",
        label: "上下左右同时开十盏灯，消灭一切明暗过渡",
        feedback: "完全没有方向和明暗过渡会让产品像平面贴纸一样扁平。",
        correct: false,
      },
    ],
    en: {
      title:
        "You are creating a calm minimalist hero image for a gentle matte ceramic diffuser. Which lighting matches the product best?",
      options: [
        {
          id: "choose-soft-light",
          label:
            "Large directional soft diffused light with gentle wrap-around highlights and feathered shadow edges",
          feedback:
            "Correct. Directional soft light preserves form while conveying calm, tactile warmth.",
          correct: true,
        },
        {
          id: "choose-harsh-spot",
          label: "A tiny bare point bulb casting razor-sharp pitch-black shadows",
          feedback: "Harsh hard light feels edgy and dramatic rather than calm and tactile.",
          correct: false,
        },
        {
          id: "zero-shadow",
          label: "Blast light evenly from every direction to erase all tonal gradients",
          feedback: "Zero directional shading makes 3D objects look flat and lifeless.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "请用大面积柔和漫射光（大柔光箱 / 纱帘自然窗光）从左上方照亮这组极简器物：高光温润包裹，阴影边缘柔和羽化、自然渐隐，避免刀切般生硬的黑影。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Illuminate these minimalist ceramic objects with large diffused soft light from the upper left: smooth wrap-around highlights and gentle feathered shadow gradients with zero razor-sharp black edges.",
    },
  },
});
