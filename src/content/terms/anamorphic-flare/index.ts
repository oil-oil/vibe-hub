import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "anamorphic-flare",
  name: "Anamorphic Lens Flare",
  cn: "变形宽银幕眩光",
  cat: "布光与镜头",
  aliases: ["宽银幕拉丝眩光", "电影蓝光晕", "Anamorphic Flare"],
  prerequisites: ["bokeh", "rim-lighting"],
  quote: "给夜景车灯或舞台强光源加上一道横向拉长的冷蓝电影级眩光，瞬间就有好莱坞宽银幕大片味。",
  tagline: "电影变形宽银幕镜头遇强点光源时，横向拉出一道细长冷蓝或暖金光丝的标志性光学眩光。",
  desc: "你在科幻大片和汽车夜景广告里常看到那条横穿画面的冷蓝色细长光带，并不是随便涂上去的特效，而是电影变形镜头柱面镜片折射强光源（车灯、路灯、太阳边缘）的物理特征，通常还伴随着微微竖椭圆的焦外光斑。用得好能一秒拉出电影感；记住整张图只留一两道有真实光源对应的眩光，满屏乱飞的蓝条会立刻显得像廉价页游广告。",
  distinctions: [
    {
      targetId: "volumetric-lighting",
      label: "体积光",
      text: "{c:volumetric-lighting} 是光线照亮空气微尘在空间里形成的斜向光柱；{c:anamorphic-flare} 是强点光源在电影镜头镜片内部横向拉出的水平光丝。",
    },
  ],
  learning: {
    assumes: "喜欢科幻片和汽车广告夜景里那条横贯画面的精致冷蓝电影光丝。",
    outcome: "知道它必须依附真实强点光源出现，并且整张图克制地只留一两道。",
  },
  en: {
    quote:
      "Give that bright night headlight a subtle horizontal cool-blue anamorphic streak so the frame feels straight out of a cinema widescreen lens.",
    tagline:
      "The signature horizontal streak of light—often cool blue—produced when a strong point light hits a cinema anamorphic lens.",
    desc: "Classic in sci-fi cinema and night automotive shoots, anamorphic lens flare adds instant widescreen drama. Anchor it strictly to one real bright source like a headlight or spotlight; too many streaks turn cinematic polish into visual noise.",
    demo: '<img src="/images/terms/anamorphic-flare.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      {
        type: "concept-visual",
        title: "Anamorphic Lens Flare",
        visualKind: "anamorphic-flare",
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Trace the streak",
            text: "It should begin at a bright source in the shot.",
          },
          {
            title: "Stop at one",
            text: "A single streak keeps the subject readable.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Skip blue streaks in plain business portraits or bright white product shots.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["volumetric-lighting"],
      },
    ],
    lessonPractice: {
      title:
        "The AI added blinding blue streaks to a dozen streetlights and headlights, burying the car behind glare. How do you fix it?",
      options: [
        {
          id: "single-clean-streak",
          label:
            "Keep one refined horizontal blue flare originating strictly from the main headlight, toning down distant background lamps",
          feedback: "Correct. Restraint makes anamorphic flare look cinematic instead of messy.",
          correct: true,
        },
        {
          id: "brighter-streaks",
          label: "Make every streak wider and brighter across the entire frame",
          feedback: "Excessive glare obscures the subject and feels cheap.",
          correct: false,
        },
        {
          id: "vertical-streaks",
          label: "Turn them into vertical rainbow beams",
          feedback: "True anamorphic flares stretch horizontally along the widescreen axis.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Capture a cinema widescreen night frame of a silver coupe on a rain-slicked bridge: let one bright headlight create a single clean horizontal cool-blue anamorphic lens flare stretching subtly across the frame with understated oval bokeh.",
    },
    learning: {
      assumes:
        "Give that bright night headlight a subtle horizontal cool-blue anamorphic streak so the frame feels straight out of a cinema widescreen lens.",
      outcome:
        "One bright headlight casts a clean horizontal cool-blue flare across a rain-slicked widescreen frame.",
    },
    distinctions: [
      {
        targetId: "volumetric-lighting",
        label: "Volumetric Lighting",
        text: "Volumetric beams travel through haze. A flare forms inside the lens.",
      },
    ],
  },
  references: [
    {
      title: "Anamorphic Format & Lens Flare",
      title_en: "Anamorphic Format & Lens Flare",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Anamorphic_format",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/anamorphic-flare.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    {
      type: "concept-visual",
      title: "变形宽银幕眩光",
      visualKind: "anamorphic-flare",
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "必须从真实强光源拉出来",
          text: "车头灯、舞台射灯、日落边缘是自然起点；凭空在暗墙上横画一条蓝光带会立刻穿帮。",
        },
        {
          title: "宁缺毋滥，一道足矣",
          text: "电影大师也只在关键高光点留一两条干净光丝；如果十个路灯全拉满横线，主体会被切成百叶窗根本看不清。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "明亮日间极简白底产品图和商务人像不要硬加蓝色拉丝眩光，会显得极其违和。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["volumetric-lighting"],
    },
  ],
  lessonPractice: {
    title:
      "给汽车夜景图加变形宽银幕眩光时，AI 把画面里十几盏路灯和车灯全拉出了刺眼蓝条，把车身挡得严严实实。怎么改？",
    options: [
      {
        id: "single-clean-streak",
        label: "只让主车灯拉出一道蓝色横光，压暗远处路灯",
        feedback: "对。克制地让核心光源拉出一道干净光丝，才能既出电影感又不挡主体。",
        correct: true,
      },
      {
        id: "brighter-streaks",
        label: "把所有蓝条调更粗更亮，铺满整张画面",
        feedback: "光斑盖过主角车身就成了视觉污染。",
        correct: false,
      },
      {
        id: "vertical-streaks",
        label: "把所有横线改成竖直彩虹条",
        feedback: "变形宽银幕眩光的典型物理特征就是水平横向拉丝。",
        correct: false,
      },
    ],
    en: {
      title:
        "The AI added blinding blue streaks to a dozen streetlights and headlights, burying the car behind glare. How do you fix it?",
      options: [
        {
          id: "single-clean-streak",
          label:
            "Keep one refined horizontal blue flare originating strictly from the main headlight, toning down distant background lamps",
          feedback: "Correct. Restraint makes anamorphic flare look cinematic instead of messy.",
          correct: true,
        },
        {
          id: "brighter-streaks",
          label: "Make every streak wider and brighter across the entire frame",
          feedback: "Excessive glare obscures the subject and feels cheap.",
          correct: false,
        },
        {
          id: "vertical-streaks",
          label: "Turn them into vertical rainbow beams",
          feedback: "True anamorphic flares stretch horizontally along the widescreen axis.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "以电影变形宽银幕质感拍摄雨夜大桥上的银色轿跑：让正前方一颗明亮车灯自然向两侧拉出一道细长克制的冷蓝色变形宽银幕眩光，背景灯光带轻微竖椭圆散景，整体冷静克制不乱泛光。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Capture a cinema widescreen night frame of a silver coupe on a rain-slicked bridge: let one bright headlight create a single clean horizontal cool-blue anamorphic lens flare stretching subtly across the frame with understated oval bokeh.",
    },
  },
});
