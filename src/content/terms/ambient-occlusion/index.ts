import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "ambient-occlusion",
  name: "Ambient Occlusion",
  cn: "环境光遮蔽",
  cat: "布光与镜头",
  aliases: ["AO 阴影", "接触阴影", "缝隙压暗"],
  prerequisites: ["shadow", "tonal-layering"],
  quote:
    "物体挨着地面和墙角缝隙的地方别飘在半空，加一点柔和自然的缝隙压暗，立刻就有落地的真实重量感。",
  tagline: "两个物体紧贴、凹槽或墙角缝隙处因为环境散射光进不去而自然产生的柔和局部压暗。",
  desc: "就算在完全阴天、没有太阳直射影子的室外，你把一个白杯子放到白桌子上，杯底和桌面紧贴的那一圈缝隙也依然会自然发暗——因为四周环境光钻不进死角。这就是环境光遮蔽（AO）。在 3D 场景、极简建筑模型和 UI 卡片底层加上细腻的接触压暗，物体立刻从“悬浮贴图感”变成稳稳落地的实体。",
  distinctions: [
    {
      targetId: "shadow",
      label: "投影阴影",
      text: "普通 {c:shadow} 是单盏灯把物体轮廓往远处拖出的有方向长影；{c:ambient-occlusion} 没有方向，只老老实实待在物体贴合处、凹槽和转角缝隙里，让物体显得真正挨实了地面。",
    },
  ],
  learning: {
    assumes: "觉得 3D 产品渲染或叠放物体看起来像悬空 P 上去的，缺少踏实的落地接触感。",
    outcome: "知道靠紧贴接触处的柔和缝隙压暗稳住实体感，而不必强加夸张的深黑大投影。",
  },
  en: {
    quote:
      "The blocks look like they're floating—add subtle ambient occlusion darkening right where shapes meet the floor and tuck into corners.",
    tagline:
      "Soft, directionless darkening naturally formed in tight corners, crevices, and contact seams where surrounding ambient light cannot easily reach.",
    desc: "Even on a cloudy day with no harsh shadows, creases and contact edges darken softly. Ambient occlusion grounds 3D objects, architectural models, and layered UI cards so they sit firmly in space instead of looking pasted on.",
    demo: '<img src="/images/terms/ambient-occlusion.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      {
        type: "concept-visual",
        title: "Ambient Occlusion",
        visualKind: "ambient-occlusion",
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Ground the object",
            text: "A soft dark patch at the contact point keeps an object from floating.",
          },
          {
            title: "Keep it subtle",
            text: "Dark outlines around every seam look dirty.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Skip heavy contact shading on flat illustrations and wireframes.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["shadow"],
      },
    ],
    lessonPractice: {
      title:
        "In an overcast white architectural model render, stacked cubes blend together and look like they are floating. What fixes it most naturally?",
      options: [
        {
          id: "add-ao",
          label:
            "Add soft, localized ambient occlusion darkening along the contact seams, corners, and recessed niches",
          feedback:
            "Correct. Ambient occlusion grounds every joint naturally while keeping the calm overcast mood.",
          correct: true,
        },
        {
          id: "draw-thick-lines",
          label: "Outline every white block with thick black cartoon strokes",
          feedback: "Cartoon outlines break the realistic plaster aesthetic.",
          correct: false,
        },
        {
          id: "blast-flash",
          label: "Blast a harsh front flash to turn every seam pure white",
          feedback: "Erasing crease shading makes the blocks merge even more.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Render these minimalist plaster architectural blocks under soft even skylight: skip harsh directional cast shadows and rely on gentle, realistic ambient occlusion darkening inside the recessed niches, corners, and floor contact seams so every block feels grounded.",
    },
    learning: {
      assumes:
        "The blocks look like they're floating—add subtle ambient occlusion darkening right where shapes meet the floor and tuck into corners.",
      outcome:
        "Under even overcast light, soft darkening inside corners and floor seams grounds every geometric form.",
    },
    distinctions: [
      {
        targetId: "shadow",
        label: "Shadow",
        text: "A cast shadow follows a light source. Occlusion collects where surrounding light has trouble reaching.",
      },
    ],
  },
  references: [
    {
      title: "Ambient Occlusion",
      title_en: "Ambient Occlusion",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Ambient_occlusion",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/ambient-occlusion.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    {
      type: "concept-visual",
      title: "环境光遮蔽",
      visualKind: "ambient-occlusion",
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "治“悬浮感”的特效药",
          text: "界面卡片、3D 展台商品只要紧贴底面补一层极贴身的柔和接触压暗，悬浮 P 图味马上消失。",
        },
        {
          title: "发黑脏掉就过头了",
          text: "真实环境光遮蔽是贴着缝隙极快柔和淡出的灰影，涂得太宽太黑反而像墙角积了一圈灰垢。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "扁平矢量插画和线框图不需要强加环境光遮蔽；它属于追求实体体积感和真实空间关系的 3D、建筑及高保真 UI 场景。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["shadow"],
    },
  ],
  lessonPractice: {
    title:
      "一张阴天漫射光下的极简白色建筑模型图，各个方块交界处白成一片分不清谁压在谁上面，看起来像漂在半空。最合理的补强是？",
    options: [
      {
        id: "add-ao",
        label: "在方块紧贴底面、墙角和凹槽交界处补上细腻柔和的环境光遮蔽压暗",
        feedback: "对。环境光遮蔽不用改变柔和漫射光氛围，就能把接触关系与立体层次拉得一清二楚。",
        correct: true,
      },
      {
        id: "draw-thick-lines",
        label: "给每个白色方块边缘都画一圈粗黑漫画描边",
        feedback: "漫画描边会直接改变写实建筑模型的材质气质。",
        correct: false,
      },
      {
        id: "blast-flash",
        label: "正面开强闪光灯把所有缝隙照成死白",
        feedback: "照成死白只会让体块更加混作一团。",
        correct: false,
      },
    ],
    en: {
      title:
        "In an overcast white architectural model render, stacked cubes blend together and look like they are floating. What fixes it most naturally?",
      options: [
        {
          id: "add-ao",
          label:
            "Add soft, localized ambient occlusion darkening along the contact seams, corners, and recessed niches",
          feedback:
            "Correct. Ambient occlusion grounds every joint naturally while keeping the calm overcast mood.",
          correct: true,
        },
        {
          id: "draw-thick-lines",
          label: "Outline every white block with thick black cartoon strokes",
          feedback: "Cartoon outlines break the realistic plaster aesthetic.",
          correct: false,
        },
        {
          id: "blast-flash",
          label: "Blast a harsh front flash to turn every seam pure white",
          feedback: "Erasing crease shading makes the blocks merge even more.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "在柔和均匀的漫射天光下呈现这组极简几何建筑体块：不加生硬的定向长黑影，只在体块紧贴地面、台阶转角和凹槽缝隙处保留自然细腻的环境光遮蔽压暗，让每个体块看起来稳稳落地。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Render these minimalist plaster architectural blocks under soft even skylight: skip harsh directional cast shadows and rely on gentle, realistic ambient occlusion darkening inside the recessed niches, corners, and floor contact seams so every block feels grounded.",
    },
  },
});
