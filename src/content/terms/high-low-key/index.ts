import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "high-low-key",
  name: "High-Key & Low-Key",
  cn: "高调与低调",
  cat: "色彩与构图",
  aliases: ["高调亮白影调", "低调暗黑影调", "明暗基调"],
  prerequisites: ["chiaroscuro", "contrast"],
  quote:
    "先定影调再出图：护肤品清新图用通透明亮的「高调」全白亮灰影调；黑胶咖啡和旗舰硬件用深邃克制的「低调」暗黑影调。",
  tagline:
    "决定整张画面整体明暗情绪的两大基调：高调以大面积明亮浅灰营造轻盈纯净，低调以大片深暗营造神秘高级。",
  desc: "影调几乎直接决定了用户看图第一秒的情绪反应。“高调（High-Key）”让整张画面充满通透的亮白与极浅柔灰，阴影轻如羽毛，自带清爽、纯净、轻盈乐观的气息；“低调（Low-Key）”则把大部分画面沉入深邃丝绒暗部，只留一小束克制高光勾勒主体，自带神秘、奢华、沉静专注的戏剧感。做品牌视觉定调时，先说清要高调还是低调，AI 出片方向立刻稳了一大半。",
  distinctions: [
    {
      targetId: "chiaroscuro",
      label: "明暗对照法",
      text: "{c:chiaroscuro} 偏绘画史里极具冲突感的强光束剧场明暗；{c:high-low-key} 是摄影与商业视觉里更通用的整体亮调（轻盈白）与暗调（深邃黑）两大基调。",
    },
    {
      targetId: "hard-soft-light",
      label: "柔光与硬光",
      text: "{c:hard-soft-light} 描述阴影边缘是虚化柔和还是锐利坚硬；{c:high-low-key} 描述整张画面大部分面积偏明亮还是偏深暗。",
    },
  ],
  learning: {
    assumes: "同样拍一件静物，不知道怎么精准控制画面情绪是在“清爽通透”和“深邃高级”之间切换。",
    outcome: "分清高调与低调的适用品牌气质，一句话锁定整套产品图的明暗基调。",
  },
  en: {
    quote:
      "Pick your tonal key first—airy bright high-key for pure lightweight calm, or shadowy low-key for moody restrained drama.",
    tagline:
      "Two foundational brightness moods: high-key fills the frame with airy bright tones and delicate shadows, while low-key uses deep shadow for quiet drama.",
    desc: "Tonal key sets emotional mood in half a second. High-key keeps delicate pale-gray texture without blowing out to blank white, while low-key preserves subtle rim texture inside deep shadow rather than crushing to flat black.",
    learning: {
      assumes:
        "Pick your tonal key first—airy bright high-key for pure lightweight calm, or shadowy low-key for moody restrained drama.",
      outcome:
        "Two foundational brightness moods: high-key fills the frame with airy bright tones and delicate shadows, while low-key uses deep shadow for quiet drama.",
    },
    distinctions: [
      {
        label: "Chiaroscuro",
        targetId: "chiaroscuro",
        text: "Chiaroscuro emphasizes the contrast between light and dark.",
      },
      {
        label: "Hard vs. Soft Light",
        targetId: "hard-soft-light",
        text: "Light softness describes the edge of a shadow.",
      },
    ],
    demo: '<img src="/images/terms/high-key.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      { type: "concept-visual", visualKind: "high-low-key", title: "High-Key & Low-Key" },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Look for detail in white",
            text: "Pale shadows should still describe folds and edges.",
          },
          {
            title: "Look for detail in black",
            text: "A thin highlight can separate a dark object from the background.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Use balanced midtones for documentary scenes that need detail at both ends.",
      },
      { type: "learning-path", title: "Learn next", ids: ["chiaroscuro", "hard-soft-light"] },
    ],
    lessonPractice: {
      title:
        "You are shooting a hero visual for a quiet, dark-roasted specialty espresso brand whose mood is deep, moody, and refined. Which tonal key fits best?",
      options: [
        {
          id: "choose-low-key",
          label:
            "Use a low-key tonal palette with deep velvety shadows and dark slate, catching subtle roasted texture with one controlled highlight",
          feedback: "Correct. Low-key shadows immediately convey richness, calm depth, and luxury.",
          correct: true,
        },
        {
          id: "choose-high-key-pink",
          label:
            "Use an ultra-bright high-key white studio setup with pastel pink props and full wraparound light to eliminate all shadows",
          feedback:
            "Airy pastel high-key fits skincare or patisserie rather than dark moody espresso.",
          correct: false,
        },
        {
          id: "overexpose-white",
          label:
            "Overexpose the shot until the beans and background clip completely into harsh blank white",
          feedback:
            "Blown-out overexposure destroys detail rather than creating intentional tonal mood.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "[High-key] Luminous high-key studio still life of white matte porcelain in bright sunlit tones with whisper-soft pale shadows. [Low-key] Moody low-key still life of dark ceramic emerging from deep velvety shadows with one controlled highlight.",
    },
  },
  references: [
    {
      title: "High-Key & Low-Key Lighting",
      title_en: "High-Key & Low-Key Lighting",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/High-key_lighting",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/high-key.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    { type: "concept-visual", visualKind: "high-low-key", title: "高调与低调" },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "高调 ≠ 过曝惨白",
          text: "真正高级的高调画面里，白花和白瓷器之间依然保留细腻的浅灰过渡和纹理，而不是糊成一片死白。",
        },
        {
          title: "低调 ≠ 糊成一团死黑",
          text: "高级低调照片在深暗背景里依然能看清器物边缘的柔和微光与材质质感，深邃却有层次。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "日常新闻纪实或需要同时看清明亮天空与暗处细节的风景照，通常采用均衡中间调，不必强走极端高调或低调。",
    },
    { type: "learning-path", title: "接下来学什么", ids: ["chiaroscuro", "hard-soft-light"] },
  ],
  lessonPractice: {
    title:
      "你要为一款高端深烘焙黑咖啡豆做新品主视觉，品牌关键词是「沉静、深邃、克制神秘」。应该选哪种影调基调？",
    options: [
      {
        id: "choose-low-key",
        label:
          "采用低调（Low-Key）暗黑影调：以深邃暗石板与丝绒暗部为主体空间，只用一束克制柔光勾勒咖啡豆油脂与深陶壶光泽",
        feedback: "对。低调深暗基调最契合深烘焙咖啡沉静、醇厚、高级克制的品牌氛围。",
        correct: true,
      },
      {
        id: "choose-high-key-pink",
        label: "采用超高亮度的纯白高调影调，搭配糖果粉背景和四面全亮的棚拍补光消除全部暗部",
        feedback: "明亮糖果色高调更适合轻盈甜品或少女护肤，与深焙黑咖啡的沉静气质完全相反。",
        correct: false,
      },
      {
        id: "overexpose-white",
        label: "把曝光强行拉高到整张图严重过曝发白，让咖啡豆和背景全部融成刺眼的纯白一片",
        feedback: "严重过曝会直接丢失全部产品细节和质感，既不是高调也不是好照片。",
        correct: false,
      },
    ],
    en: {
      title:
        "You are shooting a hero visual for a quiet, dark-roasted specialty espresso brand whose mood is deep, moody, and refined. Which tonal key fits best?",
      options: [
        {
          id: "choose-low-key",
          label:
            "Use a low-key tonal palette with deep velvety shadows and dark slate, catching subtle roasted texture with one controlled highlight",
          feedback: "Correct. Low-key shadows immediately convey richness, calm depth, and luxury.",
          correct: true,
        },
        {
          id: "choose-high-key-pink",
          label:
            "Use an ultra-bright high-key white studio setup with pastel pink props and full wraparound light to eliminate all shadows",
          feedback:
            "Airy pastel high-key fits skincare or patisserie rather than dark moody espresso.",
          correct: false,
        },
        {
          id: "overexpose-white",
          label:
            "Overexpose the shot until the beans and background clip completely into harsh blank white",
          feedback:
            "Blown-out overexposure destroys detail rather than creating intentional tonal mood.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "【高调版】高调明亮棚拍：白色哑光瓷瓶与浅白花束置身明亮纯白亚麻与通透日光中，阴影极轻浅柔和，氛围轻盈纯净。【低调版】低调暗黑棚拍：深炭陶瓶静立在深邃丝绒暗部与黑石台上，仅借一缕柔和微光勾出质感，克制神秘。",
    en: {
      title: "You can say this to an AI Agent",
      text: "[High-key] Luminous high-key studio still life of white matte porcelain in bright sunlit tones with whisper-soft pale shadows. [Low-key] Moody low-key still life of dark ceramic emerging from deep velvety shadows with one controlled highlight.",
    },
  },
});
