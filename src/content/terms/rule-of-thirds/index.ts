import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "rule-of-thirds",
  name: "Rule of Thirds",
  cn: "三分法构图",
  cat: "色彩与构图",
  aliases: ["九宫格构图", "井字构图", "三分线法则"],
  prerequisites: ["negative-space", "grid"],
  quote:
    "用三分法构图稳住画面：海平线落在线条下三分之一处，白色灯塔稳稳立在右侧三分线交点，留出大片宁静晨空。",
  tagline:
    "把画面横竖各切三等分画出井字格，把地平线压在三分线上、把视觉焦点放在交点上的经典构图法。",
  desc: "如果把人物、灯塔或地平线永远死死摆在正中间，画面很容易显得僵硬呆板像证件照。三分法构图是摄影和绘画里最百搭、最不容易出错的平衡术：把海平线放到上或下三分线位置，把主体放到左或右三分线的四个交叉点之一——画面瞬间既有稳重平衡，又多出一份向周围舒展的流动性。点击下方开关，可以直接叠加三分参考线对照观察。",
  distinctions: [
    {
      targetId: "golden-ratio",
      label: "黄金比例构图",
      text: "{c:golden-ratio} 通过更紧凑自然的黄金螺旋轨迹把视线一层层卷进焦点；{c:rule-of-thirds} 是它的实用简化版，用直白好记的井字三分线快速摆正主体与地平线。",
    },
    {
      targetId: "leading-lines",
      label: "引导线构图",
      text: "{c:leading-lines} 靠画面里真实存在的道路、栈桥或栏杆线条把视线拉向焦点；{c:rule-of-thirds} 靠画框内部隐形的三分网格位置建立平衡。",
    },
  ],
  learning: {
    assumes: "构图总是习惯把主体和地平线卡在正中央，想学会最通用、一学就会的平衡构图技巧。",
    outcome: "熟练把地平线放在下/上三分线、把主体放在井字交点，快速摆脱呆板居中照。",
  },
  en: {
    quote:
      "Compose cleanly on the rule of thirds: anchor the ocean horizon along the lower third and place the lighthouse on the right third intersection.",
    tagline:
      "Dividing the frame into a 3x3 grid and aligning horizons and focal points along the lines and intersections for natural balance.",
    desc: "Instead of stiffly centering every subject, the rule of thirds shifts horizons to the upper or lower third and places key anchors on grid intersections, creating calm balance with natural breathing room. Toggle the overlay below to inspect the alignment.",
    learning: {
      assumes:
        "Compose cleanly on the rule of thirds: anchor the ocean horizon along the lower third and place the lighthouse on the right third intersection.",
      outcome:
        "The horizon hugs the lower third while the lighthouse anchors the right-third intersection.",
    },
    distinctions: [
      {
        label: "Golden Ratio",
        targetId: "golden-ratio",
        text: "A golden spiral leads the eye along a curve.",
      },
      {
        label: "Leading Lines",
        targetId: "leading-lines",
        text: "Leading lines come from the scene itself.",
      },
    ],
    demo: '<img src="/images/terms/rule-of-thirds.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      { type: "concept-visual", visualKind: "rule-of-thirds", title: "Rule of Thirds" },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Follow the horizon",
            text: "Place it along a horizontal third to give the sky more room.",
          },
          { title: "Leave space ahead", text: "Keep room in front of a moving subject or a gaze." },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "A centered portrait can better emphasize symmetry.",
      },
      { type: "learning-path", title: "Learn next", ids: ["golden-ratio", "leading-lines"] },
    ],
    lessonPractice: {
      title:
        "You want to highlight a breathtaking sunrise sky above a coastal lighthouse using the rule of thirds. Where should you place the horizon and lighthouse?",
      options: [
        {
          id: "lower-third-right-point",
          label:
            "Place the horizon along the lower one-third line so the sky fills two-thirds, and position the lighthouse on a vertical one-third intersection",
          feedback:
            "Correct. Dropping the horizon to the lower third celebrates the sky while the intersection anchors the lighthouse cleanly.",
          correct: true,
        },
        {
          id: "horizon-top-crop-sky",
          label:
            "Push the horizon nearly to the top edge leaving a sliver of sky and crop half the lighthouse off the bottom corner",
          feedback:
            "Crowding out the sky hides the sunrise and clipping the subject breaks balance.",
          correct: false,
        },
        {
          id: "cut-dead-center",
          label:
            "Split the frame rigidly 50/50 down the exact middle with the horizon and plant the lighthouse dead center",
          feedback: "Splitting the frame evenly in half weakens focus on the sky and feels stiff.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Minimalist coastal photograph strictly composed on the rule of thirds: a calm ocean horizon rests along the lower one-third horizontal line while a solitary white lighthouse stands on the right one-third vertical intersection beneath a vast pastel dawn sky.",
    },
  },
  references: [
    {
      title: "Rule of Thirds",
      title_en: "Rule of Thirds",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Rule_of_thirds",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/rule-of-thirds.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    { type: "concept-visual", visualKind: "rule-of-thirds", title: "三分法构图" },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "地平线别切正中间",
          text: "想突出壮丽天空就把地平线压到下三分线；想突出前景海面或麦田就把地平线抬到上三分线。",
        },
        {
          title: "给视线前方多留空间",
          text: "拍侧脸人物或行驶车辆时，把主体放在一侧三分线，让脸朝向的那一侧留出三分之二开阔空间，画面最舒展。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "主打庄严仪式感、强建筑轴线对称或特写正脸肖像时，大胆居中对称反而比三分法更有冲击力。",
    },
    { type: "learning-path", title: "接下来学什么", ids: ["golden-ratio", "leading-lines"] },
  ],
  lessonPractice: {
    title:
      "你想拍一张突出壮丽朝霞天空的海边灯塔照，怎样用「三分法构图」安排海平线和灯塔的位置最舒服？",
    options: [
      {
        id: "lower-third-right-point",
        label:
          "把海平线压在画面下三分之一水平线上留出三分之二天空，把灯塔摆在左侧或右侧三分线交点处",
        feedback: "对。下三分线把主角位置让给壮丽朝霞，灯塔站在三分交点上让整张画面稳重又舒展。",
        correct: true,
      },
      {
        id: "horizon-top-crop-sky",
        label: "把海平线一直抬到画面最顶端只留一条细缝给天空，把灯塔硬塞进最右下角边缘裁掉一半",
        feedback: "天空被挤没了完全突不出朝霞，灯塔贴死画框边缘也显得极不稳重。",
        correct: false,
      },
      {
        id: "cut-dead-center",
        label: "让海平线把画面从正中央 50% 处生硬一刀两断，再把灯塔正正摆在中心点挡住海平线",
        feedback: "地平线正中对半切会削弱天空主次，整体显得呆板平淡。",
        correct: false,
      },
    ],
    en: {
      title:
        "You want to highlight a breathtaking sunrise sky above a coastal lighthouse using the rule of thirds. Where should you place the horizon and lighthouse?",
      options: [
        {
          id: "lower-third-right-point",
          label:
            "Place the horizon along the lower one-third line so the sky fills two-thirds, and position the lighthouse on a vertical one-third intersection",
          feedback:
            "Correct. Dropping the horizon to the lower third celebrates the sky while the intersection anchors the lighthouse cleanly.",
          correct: true,
        },
        {
          id: "horizon-top-crop-sky",
          label:
            "Push the horizon nearly to the top edge leaving a sliver of sky and crop half the lighthouse off the bottom corner",
          feedback:
            "Crowding out the sky hides the sunrise and clipping the subject breaks balance.",
          correct: false,
        },
        {
          id: "cut-dead-center",
          label:
            "Split the frame rigidly 50/50 down the exact middle with the horizon and plant the lighthouse dead center",
          feedback: "Splitting the frame evenly in half weakens focus on the sky and feels stiff.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "极简海岸风景摄影，严格采用三分法构图：平静的海平线稳稳落在画面下三分之一水平线上，一座纤细的白色灯塔立于右侧三分线交点处，上方留出大片柔和粉蓝晨空，构图舒展平衡。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Minimalist coastal photograph strictly composed on the rule of thirds: a calm ocean horizon rests along the lower one-third horizontal line while a solitary white lighthouse stands on the right one-third vertical intersection beneath a vast pastel dawn sky.",
    },
  },
});
