import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "anodized-aluminum",
  name: "Anodized Aluminum",
  cn: "阳极氧化铝",
  cat: "材质与肌理",
  aliases: ["喷砂阳极氧化", "磨砂铝合金", "Apple 铝机身质感"],
  prerequisites: ["shadow", "contrast"],
  quote:
    "把机身外壳做成细腻的银灰阳极氧化铝质感：表面是柔和哑光细砂，光打上去缓缓晕开，绝不要亮到反镜子。",
  tagline:
    "经过细微喷砂与氧化处理的金属表面，摸上去微哑细腻，光影过渡柔和克制，是现代高端硬件最经典的质感语言。",
  desc: "阳极氧化铝是笔记本、音频设备和桌面硬件上最常见的高级金属表面。它和光面镀铬最大的不同在于表面带有极细微的哑光颗粒，光线照上去不会刺眼反光，而是散开成一层温柔丝滑的雾面光泽。在 AI 生成产品渲染图或工业风配图时，只要点出“喷砂阳极氧化铝”和“柔和漫反射”，成品立刻能甩掉廉价塑料感。",
  distinctions: [
    {
      targetId: "brushed-metal",
      label: "拉丝金属",
      text: "{c:brushed-metal} 表面有肉眼可见的细密方向性丝纹，反光会顺着纹路拉成扇形或条状；{c:anodized-aluminum} 表面是均匀细密的哑光微砂，没有明显线条方向。",
    },
    {
      targetId: "pvd-coating",
      label: "PVD 镀膜",
      text: "{c:pvd-coating} 通常追求更深邃、带镜面或丝绸金属色泽的真空镀层（如香槟金、深空钛）；{c:anodized-aluminum} 则是轻盈克制的哑光喷砂铝合金质感。",
    },
  ],
  learning: {
    assumes: "想让 AI 渲染的硬件产品图呈现高级克制的哑光金属质感，而不是油腻反光的塑料或廉价银漆。",
    outcome: "准确描述阳极氧化铝的细微哑光砂感与柔和漫反射，让工业产品图更有真实触感。",
  },
  en: {
    quote:
      "Finish the unibody shell in bead-blasted silver anodized aluminum—silky matte metallic grain with gentle diffused highlights, never mirror-shiny.",
    tagline:
      "A finely bead-blasted matte metal finish whose soft, restrained light roll-off defines modern precision hardware.",
    desc: "Unlike mirror-polished chrome that catches messy reflections, anodized aluminum scatters light into a calm, tactile satin sheen. Naming its fine matte grain and soft specular roll-off helps AI renders feel genuinely machined rather than plastic.",
    learning: {
      assumes:
        "Finish the unibody shell in bead-blasted silver anodized aluminum—silky matte metallic grain with gentle diffused highlights, never mirror-shiny.",
      outcome: "Fine bead-blasted grain softens highlights into a calm, tactile satin sheen.",
    },
    distinctions: [
      {
        label: "Anisotropic Brushed Metal",
        targetId: "brushed-metal",
        text: "Brushing leaves directional lines.",
      },
      {
        label: "PVD Coating",
        targetId: "pvd-coating",
        text: "PVD deposits a thin coating that can tint the metal.",
      },
    ],
    demo: '<img src="/images/terms/anodized-aluminum.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      { type: "concept-visual", visualKind: "anodized-aluminum", title: "Anodized Aluminum" },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Soft highlights",
            text: "Look for a broad glow across the shell without sharp reflections.",
          },
          {
            title: "Fine grain",
            text: "A faint texture in close-up keeps silver from looking like flat gray plastic.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Choose polished metal for jewelry-like reflections.",
      },
      { type: "learning-path", title: "Learn next", ids: ["brushed-metal", "pvd-coating"] },
    ],
    lessonPractice: {
      title:
        "You asked AI for an anodized aluminum speaker, but it came out looking like a shiny chrome mirror full of messy reflections. What fixes it best?",
      options: [
        {
          id: "add-matte-grain",
          label:
            "Specify fine bead-blasted matte aluminum grain with soft diffused highlights, and exclude mirror chrome reflections",
          feedback:
            "Correct. Anodized aluminum is defined by subtle matte micro-grain and gentle specular roll-off.",
          correct: true,
        },
        {
          id: "add-neon-rim",
          label:
            "Add bright purple and cyan neon rim strips around the speaker on a glossy black glass table",
          feedback:
            "Extra neon and reflective surfaces add even more distracting reflections instead of calming the metal.",
          correct: false,
        },
        {
          id: "switch-plastic",
          label:
            "Change the shell to glossy white lacquered resin with a wet porcelain-like surface shine",
          feedback: "Glossy resin abandons the metallic look entirely.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Render the enclosure in fine bead-blasted silver anodized aluminum with a velvety matte metallic grain and soft diffused highlight roll-off, avoiding mirror glare or glossy plastic sheen.",
    },
  },
  references: [
    {
      title: "Anodizing Overview",
      title_en: "Anodizing Overview",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Anodizing",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/anodized-aluminum.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    { type: "concept-visual", visualKind: "anodized-aluminum", title: "阳极氧化铝" },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "高级感来自「克制的漫反射」",
          text: "亮面金属容易显得浮夸且反射杂乱环境；阳极氧化铝把高光揉散，任何环境下都显得安静耐看。",
        },
        {
          title: "微细颗粒决定真实感",
          text: "近景特写时保留极细微的磨砂微粒感，能让画面一眼区别于粗糙的纯灰 CG 贴图。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "如果你的产品主打珠宝般的耀眼镜面光泽或复古漆器风味，阳极氧化铝会显得过于冷静克制。",
    },
    { type: "learning-path", title: "接下来学什么", ids: ["brushed-metal", "pvd-coating"] },
  ],
  lessonPractice: {
    title:
      "你想让 AI 生成一台银色阳极氧化铝质感的便携音箱，结果生成出来像反光极强的镀铬镜子，满屏都是杂乱倒影。怎么改提示词最有效？",
    options: [
      {
        id: "add-matte-grain",
        label: "明确要求细腻喷砂哑光表面与柔和散开的高光，同时排除镜面反射和抛光镀铬",
        feedback: "对。阳极氧化铝的核心特征就是细微磨砂颗粒与柔和漫反射，去掉镜面反光立刻就对了。",
        correct: true,
      },
      {
        id: "add-neon-rim",
        label: "给音箱四周加上紫色和青色的霓虹轮廓灯带，同时把背景调成纯黑反光桌面",
        feedback: "霓虹灯带和反光桌面会让表面反光更杂乱，无法解决材质像镜子的问题。",
        correct: false,
      },
      {
        id: "switch-plastic",
        label: "直接把材质改成纯白色亮面烤漆树脂外壳，并要求表面呈现水润陶瓷般光泽",
        feedback: "烤漆树脂和水润光泽都不是金属质感，会完全偏离阳极氧化铝的设计目标。",
        correct: false,
      },
    ],
    en: {
      title:
        "You asked AI for an anodized aluminum speaker, but it came out looking like a shiny chrome mirror full of messy reflections. What fixes it best?",
      options: [
        {
          id: "add-matte-grain",
          label:
            "Specify fine bead-blasted matte aluminum grain with soft diffused highlights, and exclude mirror chrome reflections",
          feedback:
            "Correct. Anodized aluminum is defined by subtle matte micro-grain and gentle specular roll-off.",
          correct: true,
        },
        {
          id: "add-neon-rim",
          label:
            "Add bright purple and cyan neon rim strips around the speaker on a glossy black glass table",
          feedback:
            "Extra neon and reflective surfaces add even more distracting reflections instead of calming the metal.",
          correct: false,
        },
        {
          id: "switch-plastic",
          label:
            "Change the shell to glossy white lacquered resin with a wet porcelain-like surface shine",
          feedback: "Glossy resin abandons the metallic look entirely.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "为这款桌面硬件外壳渲染银灰色喷砂阳极氧化铝材质：表面呈均匀细腻的哑光微砂质感，柔和天光打在曲面边缘缓缓晕开丝滑高光，干净克制，绝不出现镜面眩光和塑料油光。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Render the enclosure in fine bead-blasted silver anodized aluminum with a velvety matte metallic grain and soft diffused highlight roll-off, avoiding mirror glare or glossy plastic sheen.",
    },
  },
});
