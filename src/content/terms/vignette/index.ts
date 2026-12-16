import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "vignette",
  name: "Vignette",
  cn: "暗角压边",
  cat: "布光与镜头",
  aliases: ["光学暗角", "四周压暗", "边缘渐暗"],
  prerequisites: ["spotlight-stage", "visual-hierarchy"],
  quote:
    "把画面四个角落极其轻微地压暗一点点，像老相机自然暗角一样，把观众视线温柔地收拢回中间主体。",
  tagline: "让画面四周和四个角落自然柔和地略微变暗，无声地把视线往中间主体收拢的光学构图手法。",
  desc: "真实大光圈镜头拍照时，画面边缘进光量天然比中心略少，会留下温柔渐变的暗角。摄影师和网页设计师常借这一招做隐形画框：微微压暗四周空白后，亮堂的中央主体会立刻显得更立体、更有聚焦感，而且不用画任何生硬边框。好暗角的标准是「关掉对比才发现它存在」——如果四个角黑得像从望远镜圆洞往外看，那就用力过猛了。",
  distinctions: [
    {
      targetId: "spotlight-stage",
      label: "暗棚聚光灯",
      text: "{c:spotlight-stage} 是整体深黑底棚里打亮中间一束光；{c:vignette} 可以用在任意明亮或暖调照片和页面上，只是把四角轻微柔和压暗来收拢视线。",
    },
  ],
  learning: {
    assumes: "觉得居中构图的照片或封面图四周有点散、留不住目光，想柔和地把视线收向中心。",
    outcome: "会用“极其柔和自然的光学暗角”收拢焦点，并警惕过黑的望远镜黑圈。",
  },
  en: {
    quote:
      "Add a whisper-soft optical vignette around the four corners to pull the eye gently toward the lit desk in the center.",
    tagline:
      "A gentle, gradual darkening toward the outer corners of a frame that quietly guides attention back to the center.",
    desc: "Natural to classic wide-aperture lenses, a subtle vignette acts like an invisible frame around a centered subject. Keep the intensity light and the feather wide—if you can clearly see a dark circle, you pushed it too far.",
    demo: '<img src="/images/terms/vignette.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      {
        type: "concept-visual",
        title: "Vignette",
        visualKind: "vignette",
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Guide the eye",
            text: "A slight drop in corner brightness brings attention inward.",
          },
          {
            title: "Feather the transition",
            text: "A hard black circle makes the effect obvious.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Dark corners leave a gray rectangle on product images meant to blend into a white page.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["spotlight-stage"],
      },
    ],
    lessonPractice: {
      title:
        "After adding a vignette to a hero photo, the four corners turned pitch black with a harsh bright spotlight circle in the middle. What went wrong?",
      options: [
        {
          id: "soften-feather",
          label:
            "It is too strong and too tight—lower the darkening intensity and widen the feathering until the falloff feels invisible",
          feedback:
            "Correct. A great vignette guides the eye quietly without calling attention to itself.",
          correct: true,
        },
        {
          id: "pure-black-border",
          label: "Replace it with a thick solid black frame around the photo",
          feedback: "A solid frame feels rigid rather than like natural lens light falloff.",
          correct: false,
        },
        {
          id: "brighten-corners",
          label: "Make all four corners bright white instead",
          feedback: "Bright corners pull the viewer's eye outward away from the subject.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add a subtle, natural optical vignette to this centered desk scene: gently darken the four outer corners with a wide feathered falloff so the eye glides effortlessly toward the bright lamp and sketchbook in the center—never a harsh dark ring.",
    },
    learning: {
      assumes:
        "Add a whisper-soft optical vignette around the four corners to pull the eye gently toward the lit desk in the center.",
      outcome:
        "A wide, feathered vignette softly darkens the corners so attention rests effortlessly on the central desk.",
    },
    distinctions: [
      {
        targetId: "spotlight-stage",
        label: "Spotlight Stage",
        text: "A spotlight brightens one area. A vignette darkens the perimeter.",
      },
    ],
  },
  references: [
    {
      title: "Vignetting in Photography",
      title_en: "Vignetting in Photography",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Vignetting",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/vignette.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    {
      type: "concept-visual",
      title: "暗角压边",
      visualKind: "vignette",
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "隐形画框，不动声色聚视线",
          text: "人眼天生先看更亮的地方。四角压暗 10%–15%，不用任何箭头和边框，焦点自然就稳在中间。",
        },
        {
          title: "羽化要宽，绝不要生硬圆黑框",
          text: "过渡半径拉得大而柔，看起来像真实的光学亮度衰减；半径太小太黑就会像偷窥孔一样土气。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "纯白电商主图和需要无缝融进白底网页里的抠图素材不要加暗角，否则边缘会露出一圈脏灰方框。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["spotlight-stage"],
    },
  ],
  lessonPractice: {
    title: "给官网封面照片加暗角压边后，四个角黑得发死、中间像抠出一个生硬亮圆洞。哪里调过了头？",
    options: [
      {
        id: "soften-feather",
        label: "减轻暗角，扩大羽化范围，让过渡更柔和",
        feedback: "对。高级暗角是感受得到视线聚拢、却几乎察觉不到黑边在哪。",
        correct: true,
      },
      {
        id: "pure-black-border",
        label: "直接把四周画成纯黑实心相框",
        feedback: "实心黑框是硬边框装饰，失去了光学暗角的自然过渡。",
        correct: false,
      },
      {
        id: "brighten-corners",
        label: "把四个角调成刺眼纯白反光",
        feedback: "四角过亮会把视线往外拉散，和收拢中心背道而驰。",
        correct: false,
      },
    ],
    en: {
      title:
        "After adding a vignette to a hero photo, the four corners turned pitch black with a harsh bright spotlight circle in the middle. What went wrong?",
      options: [
        {
          id: "soften-feather",
          label:
            "It is too strong and too tight—lower the darkening intensity and widen the feathering until the falloff feels invisible",
          feedback:
            "Correct. A great vignette guides the eye quietly without calling attention to itself.",
          correct: true,
        },
        {
          id: "pure-black-border",
          label: "Replace it with a thick solid black frame around the photo",
          feedback: "A solid frame feels rigid rather than like natural lens light falloff.",
          correct: false,
        },
        {
          id: "brighten-corners",
          label: "Make all four corners bright white instead",
          feedback: "Bright corners pull the viewer's eye outward away from the subject.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "给这张居中构图的书桌静物照片加上极其克制柔和的自然暗角：四个角落从外向内平缓微暗，把目光自然引向中央亮着的台灯与画本，过渡要细腻，不要出现生硬的黑圈边。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add a subtle, natural optical vignette to this centered desk scene: gently darken the four outer corners with a wide feathered falloff so the eye glides effortlessly toward the bright lamp and sketchbook in the center—never a harsh dark ring.",
    },
  },
});
