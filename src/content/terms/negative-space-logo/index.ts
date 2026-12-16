import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "negative-space-logo",
  name: "Negative Space Logo",
  cn: "负空间双关标志",
  cat: "品牌标识",
  aliases: ["负形标志", "正负形 Logo", "图底反转标识"],
  prerequisites: ["logo", "contrast"],
  quote: "别把两个图案硬拼在一起，能不能用图形中间留出来的空白，刚好藏出第二个含义？",
  tagline: "利用主体轮廓围出来的空白区域，在同一个简洁图形里同时藏进两层含义的标志手法。",
  desc: "联邦快递（FedEx）字母 E 和 x 之间藏着的向右箭头，就是最经典的负空间双关——不加任何多余笔画，靠“没画出来的空白”讲出速度与精准。它能让标志极其凝练又令人过目不忘。前提是即使第一眼没发现隐藏图形，外面的主图形本身也要足够清晰成立，不能为了强行藏彩蛋把字母或图标扭曲到认不出来。",
  distinctions: [
    {
      targetId: "logo",
      label: "品牌标志",
      text: "{c:logo} 是品牌识别符号的总称；{c:negative-space-logo} 是其中借空白区域形成一形双义的高阶构思技巧。",
    },
  ],
  learning: {
    assumes: "想让 AI 构思更有巧思的品牌标志，而不是把两个图标生硬拼贴在一起。",
    outcome: "能讲清正形与负形分别承载什么意象，并检验缩成小图标后是否依然清晰。",
  },
  references: [
    {
      title: "Gestalt Principle: Figure-Ground",
      title_en: "Gestalt Principle: Figure-Ground",
      source: "Interaction Design Foundation",
      url: "https://www.interaction-design.org/literature/topics/gestalt-principles",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M100 12a48 48 0 1 0 .01 0M69 52h32V35l29 25-29 25V68H69Z"/></svg>',
  modules: [
    {
      type: "concept-visual",
      title: "能看见藏起来的箭头吗？",
      visualKind: "negative-space-logo",
      example: {
        label: "负空间双关标志",
        steps: [
          {
            id: "negative-space-logo__0",
            label: "一笔两用，少即是多",
            demo: "<div>一笔两用，少即是多</div>",
            caption:
              "正形（实色）和负形（空白）共享同一条边缘轮廓，画面不需要增加额外元素就能传递双层信息。",
            action: {
              label: "主图形必须先成立",
              target: "negative-space-logo__1",
            },
          },
          {
            id: "negative-space-logo__1",
            label: "主图形必须先成立",
            demo: "<div>主图形必须先成立</div>",
            caption: "隐藏含义是加分惊喜，不能靠牺牲第一眼辨识度来换彩蛋。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "一笔两用，少即是多",
          text: "正形（实色）和负形（空白）共享同一条边缘轮廓，画面不需要增加额外元素就能传递双层信息。",
        },
        {
          title: "主图形必须先成立",
          text: "隐藏含义是加分惊喜，不能靠牺牲第一眼辨识度来换彩蛋。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "极细的负形缝隙在缩小成 16px 网页角标或印在布料上时容易糊成一团，如果主要用在超小尺寸，负空间缺口必须做得干脆大方。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["logo", "contrast"],
    },
  ],
  lessonPractice: {
    title:
      "设计师做了一个负空间标志，在空白处硬藏进了一只非常精细的小鸟，结果缩小到手机 App 图标尺寸时变成了一团模糊锯齿。应该怎么调？",
    options: [
      {
        id: "simplify-cutout",
        label: "大幅简化负形轮廓，只留干净利落的剪影缺口，保证主图形和空白在高缩小时依然清楚",
        feedback: "对。标志要在极小尺寸成立，负空间的剪影越几何简洁越耐看。",
        correct: true,
      },
      {
        id: "add-outline",
        label: "给那只小鸟加上 0.5px 彩色描边和内阴影让它更明显",
        feedback: "加描边和阴影会破坏正负形的纯粹关系，缩小后反而更糊。",
        correct: false,
      },
      {
        id: "make-bigger",
        label: "把整张标志塞满图标边缘，不留任何外围空白",
        feedback: "贴死边缘会让图标显得憋闷，解决不了内部细节过碎的问题。",
        correct: false,
      },
    ],
    en: {
      title:
        "A negative-space logo hides a highly detailed tiny bird in the white space, turning into a blurry smudge at app-icon size. How should you refine it?",
      options: [
        {
          id: "simplify-cutout",
          label:
            "Simplify the cutout into a bold, clean silhouette so both the outer mark and negative shape survive tiny sizes",
          feedback:
            "Correct. Strong negative-space marks rely on bold, simple geometry that holds up when scaled down.",
          correct: true,
        },
        {
          id: "add-outline",
          label: "Add a thin colored stroke and inner shadow to outline the tiny bird",
          feedback:
            "Extra strokes break the figure-ground illusion and blur even more at small sizes.",
          correct: false,
        },
        {
          id: "make-bigger",
          label: "Stretch the logo edge-to-edge with zero margin",
          feedback:
            "Removing padding makes the icon cramped without fixing overly intricate cutouts.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "帮我构思一个极简负空间标志：主体用简洁的黑白色块构成核心图形，把第二个意象自然藏进中间的留白轮廓里；只用纯黑白测试，不加渐变和阴影，确保缩到很小的头像尺寸也能一眼认清主图形。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Design a minimal negative-space logo: build the main symbol from clean solid shapes so a second visual idea emerges naturally in the white space between them. Keep it pure black-and-white with no gradients so the primary mark stays clear even at tiny avatar sizes.",
    },
  },
  en: {
    quote:
      "Instead of gluing two icons side by side, shape the empty space inside the mark so it reveals a second meaning on its own.",
    tagline:
      "A logo technique that turns the empty space carved inside a solid mark into a second recognizable image.",
    desc: "Famous from the hidden arrow between the E and x in FedEx, a negative-space logo delivers two ideas through one shared contour with zero extra clutter. The primary shape must still read effortlessly on its own, and the cutout has to stay bold enough to survive favicon and app-icon sizes.",
    demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M100 12a48 48 0 1 0 .01 0M69 52h32V35l29 25-29 25V68H69Z"/></svg>',
    modules: [
      {
        type: "concept-visual",
        title: "Can you find the hidden arrow?",
        visualKind: "negative-space-logo",
        example: {
          label: "Negative Space Logo",
          steps: [
            {
              id: "negative-space-logo__0",
              label: "Share an edge",
              demo: "<div>Share an edge</div>",
              caption: "Use one edge to draw both the main shape and the gap.",
              action: {
                label: "Read the silhouette first",
                target: "negative-space-logo__1",
              },
            },
            {
              id: "negative-space-logo__1",
              label: "Read the silhouette first",
              demo: "<div>Read the silhouette first</div>",
              caption: "The main mark should work even before you spot the second image.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Share an edge",
            text: "Use one edge to draw both the main shape and the gap.",
          },
          {
            title: "Read the silhouette first",
            text: "The main mark should work even before you spot the second image.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Keep openings generous for tiny icons or embroidery so the gap stays visible.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["logo", "contrast"],
      },
    ],
    lessonPractice: {
      title:
        "A negative-space logo hides a highly detailed tiny bird in the white space, turning into a blurry smudge at app-icon size. How should you refine it?",
      options: [
        {
          id: "simplify-cutout",
          label:
            "Simplify the cutout into a bold, clean silhouette so both the outer mark and negative shape survive tiny sizes",
          feedback:
            "Correct. Strong negative-space marks rely on bold, simple geometry that holds up when scaled down.",
          correct: true,
        },
        {
          id: "add-outline",
          label: "Add a thin colored stroke and inner shadow to outline the tiny bird",
          feedback:
            "Extra strokes break the figure-ground illusion and blur even more at small sizes.",
          correct: false,
        },
        {
          id: "make-bigger",
          label: "Stretch the logo edge-to-edge with zero margin",
          feedback:
            "Removing padding makes the icon cramped without fixing overly intricate cutouts.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Design a minimal negative-space logo: build the main symbol from clean solid shapes so a second visual idea emerges naturally in the white space between them. Keep it pure black-and-white with no gradients so the primary mark stays clear even at tiny avatar sizes.",
    },
    learning: {
      assumes:
        "Instead of gluing two icons side by side, shape the empty space inside the mark so it reveals a second meaning on its own.",
      outcome:
        "Can you find the hidden arrow? Use one edge to draw both the main shape and the gap.",
    },
    distinctions: [
      {
        targetId: "logo",
        label: "Logo",
        text: "{c:logo} is the whole identifying mark. A logo technique that turns the empty space carved inside a solid mark into a second recognizable image.",
      },
    ],
  },
});
