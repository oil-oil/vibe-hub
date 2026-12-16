import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "teal-and-orange",
  name: "Teal & Orange",
  cn: "青橙色调",
  cat: "色彩与构图",
  aliases: ["好莱坞电影调色", "青橙电影感", "冷暗暖亮配色"],
  prerequisites: ["contrast", "split-complementary"],
  quote:
    "给这张雨夜街景套上经典的青橙电影调色：暗部和湿润夜空压成深邃冷青蓝，暖橙色店铺灯笼和光影倒影在画面里温暖发光。",
  tagline:
    "将画面阴影压向冷峻深青蓝、把主体高光与肤色推向温暖琥珀橙的经典电影调色法，一秒拉满大片戏剧张力。",
  desc: "如果你仔细看几乎所有好莱坞大片、赛博雨夜剧照或高级短视频封面，十张里有七张都藏着“青橙色调”。原因很简单：人类的肤色与室内暖灯天然落在橙黄色区间，而夜空、阴影与反光环境正好落在色环对面的冷青蓝色区间——把这两极轻轻拉开，人物和灯火立刻从幽深冷调背景里“跳”出来，电影层次感瞬间成立。",
  distinctions: [
    {
      targetId: "split-complementary",
      label: "分裂互补色",
      text: "{c:split-complementary} 偏平面插画和品牌三色协调；{c:teal-and-orange} 则是摄影、电影与 AI 写实生图里最标志性的冷青暗部 + 暖橙高光双色对比。",
    },
    {
      targetId: "muted-palette",
      label: "低饱和莫兰迪色",
      text: "{c:muted-palette} 追求平和温润的生活日常感；{c:teal-and-orange} 追求强烈冷暖冲撞带来的戏剧张力与电影氛围。",
    },
  ],
  learning: {
    assumes:
      "想让 AI 生成的夜景、人物剧照或视频封面一眼有院线电影的高级调色感，而不是平淡发灰的手机直出。",
    outcome: "用“冷青蓝阴影 + 温暖琥珀橙灯光/肤色”的经典冷暖分离写法，一秒唤醒电影调色语言。",
  },
  en: {
    quote:
      "Grade the rain-wet twilight street in classic teal and orange—deep cool teal shadows contrasting with glowing warm amber storefront lanterns.",
    tagline:
      "A signature cinema color grade pairing cool teal-blue shadows with warm amber-orange highlights and skin tones.",
    desc: "Teal and orange works because human skin and indoor lamps naturally sit opposite cool twilight shadows on the color wheel. Keep the saturation cinematic rather than oversaturated so warm highlights glow naturally against cool depth.",
    learning: {
      assumes:
        "Grade the rain-wet twilight street in classic teal and orange—deep cool teal shadows contrasting with glowing warm amber storefront lanterns.",
      outcome:
        "Cool teal rain shadows set warm amber lanterns glowing with effortless cinema depth.",
    },
    distinctions: [
      {
        label: "Split-Complementary",
        targetId: "split-complementary",
        text: "Split complements use three hues.",
      },
      {
        label: "Muted Palette",
        targetId: "muted-palette",
        text: "Hue shifting can happen within one color ramp.",
      },
    ],
    demo: '<img src="/images/terms/teal-and-orange.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      { type: "concept-visual", visualKind: "teal-and-orange", title: "Teal & Orange" },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Check the shadows",
            text: "Cool the surroundings while keeping the light on the subject warm.",
          },
          { title: "Watch skin tones", text: "Stop before faces turn a uniform orange." },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Avoid a strong grade when shoppers need accurate fabric colors.",
      },
      { type: "learning-path", title: "Learn next", ids: ["split-complementary", "muted-palette"] },
    ],
    lessonPractice: {
      title:
        "Your nighttime cafe window portrait looks flat and lifeless like security footage. How does teal-and-orange grading bring instant cinema drama?",
      options: [
        {
          id: "cool-night-warm-lamp",
          label:
            "Tint the night street outside and deep shadows cool teal-blue while illuminating the subject inside with warm amber-orange lamp light",
          feedback:
            "Correct. Motivated cool-night shadows against warm indoor light create natural cinematic depth.",
          correct: true,
        },
        {
          id: "flat-green-tint",
          label:
            "Wash the entire image uniformly in a glaring monochrome lime-green tint with zero warm-cool separation",
          feedback: "A single uniform neon tint ruins skin tones and removes warm-cool contrast.",
          correct: false,
        },
        {
          id: "noon-flat-flash",
          label:
            "Blast the subject from straight ahead with a harsh cold white camera flash that flattens all shadows",
          feedback: "Direct flat flash erases both the moody night atmosphere and color contrast.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Cinematic 35mm twilight rain-wet street photograph graded in classic teal-and-orange harmony: deep cool teal-blue shadows across damp pavement contrasting with warm amber-orange shopfront lanterns and reflections.",
    },
  },
  references: [
    {
      title: "Color Grading in Film",
      title_en: "Color Grading in Film",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Color_grading",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/teal-and-orange.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    { type: "concept-visual", visualKind: "teal-and-orange", title: "青橙色调" },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "「阴影走冷青，高光走暖橙」最自然",
          text: "不要硬生生给物体乱涂蓝漆橙漆，而是借助傍晚冷天光 + 温暖街灯/肤色自然形成冷暖分离。",
        },
        {
          title: "克制一点，别把人脸调成胡萝卜",
          text: "调色过头会让肤色发橘、暗部发绿像廉价滤镜；强调“克制胶片感”能让青橙高级耐看。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "主打清新日系小清新、纯净雪景白棚或需要严格还原衣服真实颜色的电商白底图，不要套强青橙滤镜。",
    },
    { type: "learning-path", title: "接下来学什么", ids: ["split-complementary", "muted-palette"] },
  ],
  lessonPractice: {
    title:
      "你让 AI 生成一张夜晚咖啡馆窗边人物剧照，成品灰暗平淡像普通监控抓拍。怎样用「青橙色调」一秒注入电影感？",
    options: [
      {
        id: "cool-night-warm-lamp",
        label:
          "让窗外夜色与暗部阴影偏向深邃的冷青蓝，同时用室内温暖琥珀橙台灯光照亮人物轮廓与咖啡杯",
        feedback: "对。借自然环境光实现“外冷青、内暖橙”的冷暖分离，电影戏剧感立刻立住。",
        correct: true,
      },
      {
        id: "flat-green-tint",
        label: "给整张照片从亮部到暗部均匀蒙上一层刺眼的单一荧光黄绿滤镜，消除所有冷暖色彩差异",
        feedback: "通屏单一荧光偏色会毁掉肤色与冷暖层次，像生硬监控或恐怖片滤镜。",
        correct: false,
      },
      {
        id: "noon-flat-flash",
        label: "取消室内暖灯与窗外夜色，改用正面强白光闪光灯把人物和墙面全部打得惨白均匀",
        feedback: "正面惨白闪光灯会彻底摧毁夜景电影氛围和冷暖对比。",
        correct: false,
      },
    ],
    en: {
      title:
        "Your nighttime cafe window portrait looks flat and lifeless like security footage. How does teal-and-orange grading bring instant cinema drama?",
      options: [
        {
          id: "cool-night-warm-lamp",
          label:
            "Tint the night street outside and deep shadows cool teal-blue while illuminating the subject inside with warm amber-orange lamp light",
          feedback:
            "Correct. Motivated cool-night shadows against warm indoor light create natural cinematic depth.",
          correct: true,
        },
        {
          id: "flat-green-tint",
          label:
            "Wash the entire image uniformly in a glaring monochrome lime-green tint with zero warm-cool separation",
          feedback: "A single uniform neon tint ruins skin tones and removes warm-cool contrast.",
          correct: false,
        },
        {
          id: "noon-flat-flash",
          label:
            "Blast the subject from straight ahead with a harsh cold white camera flash that flattens all shadows",
          feedback: "Direct flat flash erases both the moody night atmosphere and color contrast.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "35mm 电影胶片感雨夜街景摄影，采用经典青橙色调调色：湿润石板路与暮色夜空浸润在深邃克制的冷青蓝色阴影中，沿街暖琥珀橙色灯光在湿漉漉的地面洒出温暖反光，冷暖对比富有故事感。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Cinematic 35mm twilight rain-wet street photograph graded in classic teal-and-orange harmony: deep cool teal-blue shadows across damp pavement contrasting with warm amber-orange shopfront lanterns and reflections.",
    },
  },
});
