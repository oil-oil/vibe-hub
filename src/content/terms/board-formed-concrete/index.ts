import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "board-formed-concrete",
  name: "Architectural Concrete",
  cn: "清水混凝土",
  cat: "材质与肌理",
  aliases: ["素面混凝土", "安藤忠雄混凝土", "木纹模板混凝土"],
  prerequisites: ["ambient-occlusion", "hard-soft-light"],
  quote:
    "用极简清水混凝土墙做空间背景：表面光滑温润，留有整齐对拉螺栓孔和隐约模板肌理，斜照的午后阳光打在上面安静又有力量。",
  tagline: "拆模后不再涂漆贴砖、直接展露素雅水泥本色、细微模板肌理与整齐孔洞的建筑美学材质。",
  desc: "清水混凝土常被称为“会呼吸的灰色诗意”，安藤忠雄的建筑作品让它成为极简美学的经典符号。它绝不是粗糙毛坯房的斑驳水泥墙，而是浇筑精密、表面如丝般细腻、带有克制分缝与圆孔节奏的高级建筑素面。用它做产品背景、美术馆空间效果图或品牌主视觉底纹，自带安静、厚重、不过时的秩序感。",
  distinctions: [
    {
      targetId: "material-juxtaposition",
      label: "材质对撞",
      text: "{c:board-formed-concrete} 是单一纯粹的素面建筑混凝土肌理；{c:material-juxtaposition} 则是故意把混凝土与暖木、抛光金属等异材质拼在一起制造触觉反差。",
    },
    {
      targetId: "ambient-occlusion",
      label: "环境光遮蔽",
      text: "{c:ambient-occlusion} 是角落缝隙里的柔和自然暗影；{c:board-formed-concrete} 这种素净浅灰墙面最容易把角落遮蔽阴影衬得高级通透。",
    },
  ],
  learning: {
    assumes: "想用高级素面建筑混凝土衬托极简气质，避免 AI 生成出破旧废墟或工地毛坯感。",
    outcome: "用“细腻光滑、整齐螺栓孔、柔和斜阳”准确区分美术馆级清水混凝土与粗糙毛坯水泥。",
  },
  en: {
    quote:
      "Frame the space with museum-grade architectural concrete—silky smooth gray surface, neat geometric tie holes, and quiet grazing afternoon sun.",
    tagline:
      "Unpainted precision-cast concrete celebrated for its smooth matte surface, subtle formwork texture, and disciplined tie-hole geometry.",
    desc: "Architectural concrete looks miles apart from rough construction cement. Mentioning silky finish, clean panel seams, and soft grazing sunlight guides AI toward calm, museum-worthy minimalism rather than gritty decay.",
    learning: {
      assumes:
        "Frame the space with museum-grade architectural concrete—silky smooth gray surface, neat geometric tie holes, and quiet grazing afternoon sun.",
      outcome:
        "Silky smooth concrete, neat tie-rod geometry, and grazing daylight create serene architectural poise.",
    },
    distinctions: [
      {
        label: "Material Juxtaposition",
        targetId: "material-juxtaposition",
        text: "Juxtaposition relies on a second material.",
      },
      {
        label: "Ambient Occlusion",
        targetId: "ambient-occlusion",
        text: "Contact shadows describe light at a joint.",
      },
    ],
    demo: '<img src="/images/terms/board-formed-concrete.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      {
        type: "concept-visual",
        visualKind: "board-formed-concrete",
        title: "Architectural Concrete",
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Check the seams",
            text: "Regular joints and tie holes distinguish deliberate formwork from damage.",
          },
          {
            title: "Try side light",
            text: "Low light grazing the wall reveals the grain left by the mold.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "A large gray wall can feel cold in a playful family scene.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["material-juxtaposition", "ambient-occlusion"],
      },
    ],
    lessonPractice: {
      title:
        "Your concrete backdrop for minimalist furniture came out looking like a cracked abandoned construction site. How do you steer AI back?",
      options: [
        {
          id: "museum-concrete",
          label:
            "Specify smooth museum-grade concrete with neat tie-rod holes and clean joints in soft sunlight",
          feedback:
            "Correct. Naming smooth museum finish and disciplined formwork geometry separates architectural concrete from ruins.",
          correct: true,
        },
        {
          id: "add-moss-graffiti",
          label:
            "Add damp moss, peeling plaster, and colorful street graffiti to make the wall feel weathered",
          feedback: "Moss and graffiti push the image even deeper into grungy ruin territory.",
          correct: false,
        },
        {
          id: "glossy-marble",
          label:
            "Replace concrete with high-gloss gold-veined marble and ornate classical moldings",
          feedback:
            "Glossy marble switches to an ornate luxury style rather than architectural minimalism.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Minimalist museum interior photograph featuring a refined architectural concrete wall with silky smooth finish, subtle formwork imprint, and neat geometric tie-rod holes bathed in grazing afternoon sunlight.",
    },
  },
  references: [
    {
      title: "Béton Brut & Architectural Concrete",
      title_en: "Béton Brut & Architectural Concrete",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/B%C3%A9ton_brut",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/board-formed-concrete.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    { type: "concept-visual", visualKind: "board-formed-concrete", title: "清水混凝土" },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "和「工地毛坯墙」的天壤之别",
          text: "提示词里加上“细腻丝滑、美术馆级、整齐圆孔分缝”，AI 就会立刻从破旧废墟切换到建筑大师质感。",
        },
        {
          title: "最配斜照自然光",
          text: "柔和斜光擦过墙面能同时凸显细微肌理与克制体块，让大面积灰墙毫不沉闷。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "主打甜美、活泼快消或暖萌亲子主题的页面，大面积冷灰混凝土容易显得过于清冷疏离。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["material-juxtaposition", "ambient-occlusion"],
    },
  ],
  lessonPractice: {
    title:
      "你想用清水混凝土做极简家具背景，结果 AI 生成了一堵开裂发黑、满地碎砖的废墟工地墙。怎么改提示词？",
    options: [
      {
        id: "museum-concrete",
        label:
          "强调美术馆级光滑细腻的素面清水混凝土，带整齐几何分缝与圆孔，配柔和自然斜阳，排除破损裂纹",
        feedback:
          "对。点出“美术馆级细腻表面 + 规整工艺分缝”，能精准把水泥从工地废墟拉回极简建筑美学。",
        correct: true,
      },
      {
        id: "add-moss-graffiti",
        label: "在水泥墙上多加一些潮湿青苔、剥落墙皮和彩色街头涂鸦，增强画面的年代沧桑感",
        feedback: "青苔、剥落和涂鸦会把它进一步推向废墟街头风，完全不是清水混凝土的素净秩序。",
        correct: false,
      },
      {
        id: "glossy-marble",
        label: "放弃混凝土材质，改成金线遍布的亮面欧式抛光大理石和雕花石膏线背景",
        feedback: "抛光金线大理石是完全不同的奢华欧式风格，偏离了素面清水混凝土需求。",
        correct: false,
      },
    ],
    en: {
      title:
        "Your concrete backdrop for minimalist furniture came out looking like a cracked abandoned construction site. How do you steer AI back?",
      options: [
        {
          id: "museum-concrete",
          label:
            "Specify smooth museum-grade concrete with neat tie-rod holes and clean joints in soft sunlight",
          feedback:
            "Correct. Naming smooth museum finish and disciplined formwork geometry separates architectural concrete from ruins.",
          correct: true,
        },
        {
          id: "add-moss-graffiti",
          label:
            "Add damp moss, peeling plaster, and colorful street graffiti to make the wall feel weathered",
          feedback: "Moss and graffiti push the image even deeper into grungy ruin territory.",
          correct: false,
        },
        {
          id: "glossy-marble",
          label:
            "Replace concrete with high-gloss gold-veined marble and ornate classical moldings",
          feedback:
            "Glossy marble switches to an ornate luxury style rather than architectural minimalism.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "极简美术馆室内建筑摄影：一面工艺精湛的清水混凝土墙，表面细腻丝滑，隐约保留精致模板纹理与整齐几何圆孔，午后柔和自然斜阳轻拂墙面，呈现安藤忠雄式的宁静建筑诗意。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Minimalist museum interior photograph featuring a refined architectural concrete wall with silky smooth finish, subtle formwork imprint, and neat geometric tie-rod holes bathed in grazing afternoon sunlight.",
    },
  },
});
