import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "split-complementary",
  name: "Split-Complementary",
  cn: "分裂互补色",
  cat: "色彩与构图",
  aliases: ["分散互补配色", "柔和撞色", "三色和谐对比"],
  prerequisites: ["color-rule-60-30-10", "contrast"],
  quote:
    "不要用刺眼的直接红配绿，改用分裂互补色：选沉稳的深蓝绿做主色，搭配它对面两侧的暖珊瑚橙和芥末黄，鲜活又舒服。",
  tagline:
    "不直接配正对面的强硬对比色，而是挑主色对面左右相邻的两个颜色来搭，既有鲜活反差又不会刺眼打架。",
  desc: "色环正对面的“互补色”（比如大红配大绿）虽然反差极强，但稍不留神就容易刺眼俗气。“分裂互补色”是最聪明的高级折中：先定一个主色，找到它正对面的互补色，然后不用那个正对面，而是往左右各挪一步选两个相邻色——比如深蓝配暖橙和明黄、或是青绿配珊瑚红与琥珀金。这样既保住了明快撞色的活力，整体看着却从容高级得多。",
  distinctions: [
    {
      targetId: "teal-and-orange",
      label: "青橙色调",
      text: "{c:teal-and-orange} 是经典的双色直接冷暖互补搭配；{c:split-complementary} 把对面色一分为二，多了一层柔和缓冲与色彩层次。",
    },
    {
      targetId: "monochromatic-accent",
      label: "单色点缀",
      text: "{c:monochromatic-accent} 克制到全盘中性色加一抹亮色；{c:split-complementary} 则适合海报、插画和创意品牌这类需要丰富活泼色彩张力的场景。",
    },
  ],
  learning: {
    assumes: "想做有活力、有视觉撞击力的配色，但每次直接配红绿或蓝橙都觉得太生硬刺眼。",
    outcome: "学会用分裂互补色在“丰富活力”与“舒服耐看”之间拿到平衡，并控制好主次面积。",
  },
  en: {
    quote:
      "Skip harsh direct opposites and use a split-complementary palette: deep teal as the calm anchor with soft coral and warm amber accents.",
    tagline:
      "Pairing one anchor hue with the two neighbors of its direct opposite for lively color tension without harsh clashing.",
    desc: "Direct complementary pairs can vibrate uncomfortably at full strength. Splitting the opposite into its two softer neighbors keeps high visual energy while giving posters, editorial sites, and illustrations effortless harmony.",
    learning: {
      assumes:
        "Skip harsh direct opposites and use a split-complementary palette: deep teal as the calm anchor with soft coral and warm amber accents.",
      outcome:
        "Pairing one anchor hue with the two neighbors of its direct opposite for lively color tension without harsh clashing.",
    },
    distinctions: [
      {
        label: "Teal & Orange",
        targetId: "teal-and-orange",
        text: "Teal and orange uses a specific pair.",
      },
      {
        label: "Monochromatic + Accent",
        targetId: "monochromatic-accent",
        text: "A single accent sits apart from neutral tones.",
      },
    ],
    demo: '<svg width="100%" height="162" viewBox="0 0 200 120" aria-hidden="true"><circle cx="100" cy="60" r="48" fill="none" stroke="#aaa" stroke-width="5"/><path d="M66 94 112 14 146 48Z" stroke="currentColor" fill="none" stroke-width="2"/><circle cx="66" cy="94" r="11" fill="#274ac7"/><circle cx="112" cy="14" r="11" fill="#ff6126"/><circle cx="146" cy="48" r="11" fill="#c1e329"/></svg>',
    modules: [
      { type: "concept-visual", visualKind: "split-complementary", title: "Split-Complementary" },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Look across the wheel",
            text: "Replace the opposite hue with its two neighbors to soften the clash.",
          },
          {
            title: "Choose a lead color",
            text: "Give the other two colors smaller roles in the poster.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "A restrained monochrome page may only need one accent.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["teal-and-orange", "monochromatic-accent"],
      },
    ],
    lessonPractice: {
      title:
        "Your summer market poster clashes harsh bright red right against bright green, straining the eyes. How does a split-complementary scheme solve it?",
      options: [
        {
          id: "use-split-comp",
          label:
            "Anchor the poster in calm pine green and accent it selectively with the two hues flanking red—warm coral-orange and soft berry",
          feedback:
            "Correct. Splitting the opposite color keeps lively contrast while removing the harsh red-green clash.",
          correct: true,
        },
        {
          id: "boost-red-green",
          label:
            "Push both pure red and pure green to maximum saturation in a dense checkerboard pattern across the whole poster",
          feedback:
            "Maxed-out red-green checkerboards cause severe optical vibration and eye strain.",
          correct: false,
        },
        {
          id: "all-black-white",
          label:
            "Strip every trace of color from the summer festival poster and render it in stark monochrome gray",
          feedback:
            "Removing all color kills the festive energy instead of harmonizing the palette.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Build a split-complementary palette anchored by calm deep teal-blue, accented with the two hues flanking its opposite—soft coral and warm amber-gold—for vibrant energy without harsh visual vibration.",
    },
  },
  references: [
    {
      title: "Color Harmony & Split-Complementary Schemes",
      title_en: "Color Harmony & Split-Complementary Schemes",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Color_scheme",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="162" viewBox="0 0 200 120" aria-hidden="true"><circle cx="100" cy="60" r="48" fill="none" stroke="#aaa" stroke-width="5"/><path d="M66 94 112 14 146 48Z" stroke="currentColor" fill="none" stroke-width="2"/><circle cx="66" cy="94" r="11" fill="#274ac7"/><circle cx="112" cy="14" r="11" fill="#ff6126"/><circle cx="146" cy="48" r="11" fill="#c1e329"/></svg>',
  modules: [
    { type: "concept-visual", visualKind: "split-complementary", title: "分裂互补色" },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "保留撞色活力，砍掉刺眼冲撞",
          text: "它像给直接互补色装了减震器，特别适合插画、品牌活动页、文创包装和创意封面。",
        },
        {
          title: "依然要分清「一主两辅」",
          text: "让其中一个色稳住大面积主调，另外两个邻近对立色只做中小型点缀，层次立刻清楚。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "严肃极简的文档工具或主打黑白禁欲感的奢侈品页面，不需要分裂互补色的活泼三色张力。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["teal-and-orange", "monochromatic-accent"],
    },
  ],
  lessonPractice: {
    title:
      "你用大红和大绿做了一张夏日市集海报，但两种高饱和互补色直接撞在一起，眼睛看着发晕显土气。怎么改最显高级活力？",
    options: [
      {
        id: "use-split-comp",
        label:
          "改用分裂互补配色：以温和的松柏绿为主调，搭配它对面两侧的暖珊瑚橙和梅子粉做局部点缀并控制面积",
        feedback: "对。用对面两侧的邻近色替代硬邦邦的直接红绿对撞，瞬间既有夏日活力又耐看高级。",
        correct: true,
      },
      {
        id: "boost-red-green",
        label: "把大红和大绿的饱和度同时拉到最高极限，再把两个颜色切成密密麻麻的棋盘格铺满整张海报",
        feedback: "最高饱和度红绿棋盘格会产生强烈的视觉眩光震颤，看几秒就眼睛发花。",
        correct: false,
      },
      {
        id: "all-black-white",
        label: "把整张夏日市集海报彻底改成没有任何色彩的纯黑灰讣告风排版",
        feedback: "完全抽离色彩会丢掉夏日市集的鲜活氛围，没有解决彩色搭配的问题。",
        correct: false,
      },
    ],
    en: {
      title:
        "Your summer market poster clashes harsh bright red right against bright green, straining the eyes. How does a split-complementary scheme solve it?",
      options: [
        {
          id: "use-split-comp",
          label:
            "Anchor the poster in calm pine green and accent it selectively with the two hues flanking red—warm coral-orange and soft berry",
          feedback:
            "Correct. Splitting the opposite color keeps lively contrast while removing the harsh red-green clash.",
          correct: true,
        },
        {
          id: "boost-red-green",
          label:
            "Push both pure red and pure green to maximum saturation in a dense checkerboard pattern across the whole poster",
          feedback:
            "Maxed-out red-green checkerboards cause severe optical vibration and eye strain.",
          correct: false,
        },
        {
          id: "all-black-white",
          label:
            "Strip every trace of color from the summer festival poster and render it in stark monochrome gray",
          feedback:
            "Removing all color kills the festive energy instead of harmonizing the palette.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "采用「分裂互补色」为这张活动海报和插画配色：以沉稳的深青蓝作为画面主基调，搭配它色环对面两侧的柔和珊瑚红与温暖琥珀黄作为视觉亮点，既有明快活泼的冷暖张力又柔和不刺眼。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Build a split-complementary palette anchored by calm deep teal-blue, accented with the two hues flanking its opposite—soft coral and warm amber-gold—for vibrant energy without harsh visual vibration.",
    },
  },
});
