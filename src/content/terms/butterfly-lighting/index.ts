import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "butterfly-lighting",
  name: "Butterfly Lighting",
  cn: "蝴蝶光",
  cat: "布光与镜头",
  aliases: ["派拉蒙光", "Paramount Lighting", "正顶肖像光"],
  prerequisites: ["rembrandt-lighting", "shadow"],
  quote:
    "拍正面人物肖像，把主光放到正前方略高于头顶的位置，鼻子下方落出一小片对称的蝶形阴影，显得五官立体又精致。",
  tagline: "光源架在主体正前方偏高位置，在鼻尖正下方投出一小片对称蝶形阴影的经典正面人像布光。",
  desc: "因好莱坞派拉蒙黄金时代明星大片风靡而得名，也叫派拉蒙光。它对称地照亮额头、鼻梁和颧骨，在鼻下和下巴下方拉出克制阴影，让正面脸型更显修长紧致。最适合美妆海报、时尚封面、正面人物或雕像特写；灯位不要架得过高，否则眼窝会黑成“熊猫眼”。",
  distinctions: [
    {
      targetId: "rembrandt-lighting",
      label: "伦勃朗光",
      text: "{c:rembrandt-lighting} 从侧面打光，半明半暗偏厚重戏剧感；{c:butterfly-lighting} 从正前上方对称打光，更明朗精致、突出颧骨与五官对称。",
    },
  ],
  learning: {
    assumes: "想拍出时尚杂志封面那样精致、五官立体又不显得半边脸太黑的正面肖像。",
    outcome: "记住正前高灯位 + 鼻下对称小阴影的特征，避免把灯抬太高导致眼窝发黑。",
  },
  en: {
    quote:
      "Light this front portrait from directly above and ahead so the cheekbones sculpt cleanly with a tiny symmetrical shadow right under the nose.",
    tagline:
      "Symmetrical front-overhead portrait lighting that sculpts cheekbones and casts a compact butterfly-shaped shadow directly beneath the nose.",
    desc: "Popularized by classic Hollywood studio portraits, butterfly (Paramount) lighting keeps the face bright and flattering while carving subtle definition under the nose and cheekbones. Keep the lamp low enough that the eyes stay bright and the shadow never touches the upper lip.",
    demo: '<img src="/images/terms/butterfly-lighting.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      {
        type: "concept-visual",
        title: "Butterfly Lighting",
        visualKind: "butterfly-lighting",
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Keep the light centered",
            text: "A high frontal light shapes both cheeks evenly.",
          },
          {
            title: "Soften the shadows",
            text: "A reflector below the chin returns a little light to the face.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Lower the light if the brow casts dark eye sockets. For a rugged character try side lighting.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["rembrandt-lighting"],
      },
    ],
    lessonPractice: {
      title:
        "Your butterfly-lit beauty portrait has dark hollow eye sockets and a nose shadow stretching over the upper lip. What went wrong?",
      options: [
        {
          id: "lower-key-add-fill",
          label:
            "The overhead key light is too high—lower its angle slightly and add gentle fill from below",
          feedback:
            "Correct. Classic butterfly lighting keeps the nose shadow compact and the eyes bright.",
          correct: true,
        },
        {
          id: "move-behind",
          label: "Move the light completely behind the subject's head",
          feedback: "That creates a dark silhouette instead of front-lit sculpting.",
          correct: false,
        },
        {
          id: "hard-side",
          label: "Switch to a harsh 90-degree side light splitting the face in half",
          feedback: "Split lighting loses the clean front symmetry beauty portraits rely on.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Shoot this front-facing portrait with classic Butterfly (Paramount) lighting: place a soft key light directly in front and slightly above the subject, sculpting the cheekbones cleanly with a small symmetrical shadow right beneath the nose and gentle fill underneath so the eye sockets stay bright.",
    },
    learning: {
      assumes:
        "Light this front portrait from directly above and ahead so the cheekbones sculpt cleanly with a tiny symmetrical shadow right under the nose.",
      outcome:
        "High front-center light sculpts symmetrical cheekbones and leaves a compact butterfly shadow under the nose.",
    },
    distinctions: [
      {
        targetId: "rembrandt-lighting",
        label: "Rembrandt Lighting",
        text: "Rembrandt lighting makes one cheek darker. Butterfly lighting keeps the two sides balanced.",
      },
    ],
  },
  references: [
    {
      title: "Butterfly Lighting (Paramount Lighting)",
      title_en: "Butterfly Lighting (Paramount Lighting)",
      source: "MasterClass Photography",
      url: "https://www.masterclass.com/articles/butterfly-lighting-guide",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/butterfly-lighting.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    {
      type: "concept-visual",
      title: "蝴蝶光",
      visualKind: "butterfly-lighting",
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "正面立体又显精神",
          text: "不像侧光那样把半张脸压进黑影里，蝴蝶光让整张脸保持明朗，同时靠颧骨下和鼻下阴影拉出精致轮廓。",
        },
        {
          title: "下方配一点微弱反光板更柔和",
          text: "在胸前位置加一点温和补光（俗称贝壳光），能抚平眼下阴影，看起来清透柔和。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "灯架过高会让眉骨挡住光线、在眼窝投出难看黑圈；如果想表达硬朗沧桑的电影角色，改用伦勃朗光更有张力。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["rembrandt-lighting"],
    },
  ],
  lessonPractice: {
    title:
      "用蝴蝶光生成正面美妆海报时，人物眼窝黑了一大块，鼻子阴影拉得盖住了上嘴唇。问题出在哪里？",
    options: [
      {
        id: "lower-key-add-fill",
        label: "稍微降低主光，在下方补点柔和反光",
        feedback: "对。蝴蝶光的鼻下阴影要小巧贴近鼻底，不能压到嘴唇或让眼窝发黑。",
        correct: true,
      },
      {
        id: "move-behind",
        label: "把主光直接移到人物正后脑勺后面",
        feedback: "移到背后就变成了逆光剪影，整张正脸都会变黑。",
        correct: false,
      },
      {
        id: "hard-side",
        label: "改成 90 度纯侧光把半张脸切黑",
        feedback: "纯侧光破坏了美妆封面需要的正面明朗对称感。",
        correct: false,
      },
    ],
    en: {
      title:
        "Your butterfly-lit beauty portrait has dark hollow eye sockets and a nose shadow stretching over the upper lip. What went wrong?",
      options: [
        {
          id: "lower-key-add-fill",
          label:
            "The overhead key light is too high—lower its angle slightly and add gentle fill from below",
          feedback:
            "Correct. Classic butterfly lighting keeps the nose shadow compact and the eyes bright.",
          correct: true,
        },
        {
          id: "move-behind",
          label: "Move the light completely behind the subject's head",
          feedback: "That creates a dark silhouette instead of front-lit sculpting.",
          correct: false,
        },
        {
          id: "hard-side",
          label: "Switch to a harsh 90-degree side light splitting the face in half",
          feedback: "Split lighting loses the clean front symmetry beauty portraits rely on.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "使用经典的蝴蝶光（派拉蒙光）拍摄正面人像：主光放在正前方偏高位置，均匀提亮额头与颧骨，在鼻子正下方投出一小片柔和对称的蝶形阴影，下方微微补一点柔光避免眼窝过暗。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Shoot this front-facing portrait with classic Butterfly (Paramount) lighting: place a soft key light directly in front and slightly above the subject, sculpting the cheekbones cleanly with a small symmetrical shadow right beneath the nose and gentle fill underneath so the eye sockets stay bright.",
    },
  },
});
