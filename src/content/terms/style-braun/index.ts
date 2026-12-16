import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "style-braun",
  name: "Braun Functionalism",
  cn: "博朗功能主义",
  cat: "设计风格",
  aliases: ["迪特·拉姆斯风格", "Dieter Rams Style", "博朗工业风", "Less but better"],
  prerequisites: ["style-minimal", "style-apple"],
  quote:
    "把界面做成德国老博朗收音机那种感觉：暖灰哑光底、精密刻度、克制排布，只在一个关键按钮上点一抹亮橙或亮绿。",
  tagline:
    "以迪特·拉姆斯“少即更好”为核心的德国功能主义设计风格，靠精密刻度、清晰分组和单点功能色表达秩序。",
  desc: "硬件控制面板、音频合成器、桌面效率工具和极客产品页非常偏爱这种风格：哑光暖白或浅灰机身、工整的无衬线标签、精细的格栅或刻度线，把颜色严格留给开关和核心操作（经典的橙、绿、红功能点缀）。它不是空荡荡的纯白极简，而是“每一根线条和刻度都真的在干活”，绝不画假旋钮和无意义的装饰灯。",
  distinctions: [
    {
      targetId: "style-minimal",
      label: "极简风格",
      text: "{c:style-minimal} 强调尽量删空、大片留白；{c:style-braun} 允许高密度的精密刻度和规整控件，但每个元素都必须有明确功能，像一台趁手的精密仪器。",
    },
    {
      targetId: "style-apple",
      label: "苹果风格",
      text: "{c:style-apple} 深受博朗影响，但更偏柔光玻璃感与顺滑留白；{c:style-braun} 更偏哑光工业质感、利落直角或微圆角、机械刻度与高纯度单点功能色。",
    },
  ],
  learning: {
    assumes: "见过 Teenage Engineering 合成器、旧款博朗收音机或克制的硬件感工具界面。",
    outcome: "能讲清博朗风格靠“哑光中性底 + 精密秩序 + 单点功能色”成立，而不是靠贴假硬件装饰。",
  },
  references: [
    {
      title: "Ten Principles for Good Design",
      title_en: "Ten Principles for Good Design",
      source: "Vitsoe / Dieter Rams",
      url: "https://www.vitsoe.com/gb/about/good-design",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><rect x="12" y="13" width="176" height="94" rx="3" fill="#d6d3c9"/><circle cx="66" cy="60" r="35" fill="#34332e"/><circle cx="157" cy="78" r="12" fill="#ed6727"/><path d="M120 36h51" fill="none" stroke="#48463f" stroke-width="4"/></svg>',
  modules: [
    {
      type: "concept-visual",
      title: "按下电源，再调一调音量",
      visualKind: "style-braun",
      example: {
        label: "博朗功能主义",
        steps: [
          {
            id: "style-braun__0",
            label: "颜色只给功能开关，不当花瓶",
            demo: "<div>颜色只给功能开关，不当花瓶</div>",
            caption:
              "全界面 95% 保持黑白与暖灰，唯独主开关、电源或关键状态点亮一抹高纯度橙色或绿色，操作焦点一秒锁定。",
            action: {
              label: "精密来自对齐和刻度，不靠炫技特效",
              target: "style-braun__1",
            },
          },
          {
            id: "style-braun__1",
            label: "精密来自对齐和刻度，不靠炫技特效",
            demo: "<div>精密来自对齐和刻度，不靠炫技特效</div>",
            caption:
              "规整的圆点扬声器阵列、克制的刻度线和清楚的物理按压反馈，比玻璃发光和厚重阴影更耐看。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "颜色只给功能开关，不当花瓶",
          text: "全界面 95% 保持黑白与暖灰，唯独主开关、电源或关键状态点亮一抹高纯度橙色或绿色，操作焦点一秒锁定。",
        },
        {
          title: "精密来自对齐和刻度，不靠炫技特效",
          text: "规整的圆点扬声器阵列、克制的刻度线和清楚的物理按压反馈，比玻璃发光和厚重阴影更耐看。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "面向欢快卡通儿童产品、情感化电商大促页时，博朗风会显得过于冷静克制；但做音频、摄影、效率工具与硬件配套软件时极具质感。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["style-minimal", "style-apple"],
    },
  ],
  lessonPractice: {
    title:
      "你想做一个博朗功能主义风格的音频工具，AI 却给每个按钮都配了彩虹渐变、发光霓虹边和装饰性假仪表盘。该怎么纠偏？",
    options: [
      {
        id: "functional-restraint",
        label: "去掉彩虹渐变、发光和无用假仪表，回到暖灰哑光底，只把颜色留给最核心的功能开关",
        feedback: "对。“少即更好”的精髓是去掉一切装饰噱头，让颜色和刻度只为真实功能服务。",
        correct: true,
      },
      {
        id: "add-more-knobs",
        label: "多加十几个装饰用的金属旋钮和模拟电压表，增强工业感",
        feedback: "堆砌没有实际作用的假硬件零件，恰恰违背了功能主义诚实克制的原则。",
        correct: false,
      },
      {
        id: "remove-all-labels",
        label: "把所有文字标签和刻度也删光，只留空白页面",
        feedback: "博朗风讲究易懂好用，清晰克制的标签与刻度是它好用的关键。",
        correct: false,
      },
    ],
    en: {
      title:
        "You asked for a Braun-functionalist audio utility, and the AI added rainbow gradients, neon glows, and fake decorative gauges. How should you redirect it?",
      options: [
        {
          id: "functional-restraint",
          label:
            "Remove gradients, glows, and fake gauges; return to matte neutrals and reserve one crisp accent color strictly for the main control",
          feedback:
            "Correct. Functionalism removes decoration so every tick, label, and spot of color serves real operation.",
          correct: true,
        },
        {
          id: "add-more-knobs",
          label: "Add a dozen decorative metal knobs and fake meters for more hardware vibes",
          feedback: "Non-functional ornament contradicts honest functionalist design.",
          correct: false,
        },
        {
          id: "remove-all-labels",
          label: "Delete all labels and scale marks so the interface is completely blank",
          feedback:
            "Clear, readable labels and precision ticks are essential to making functional tools self-explanatory.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "把这套工具界面做成博朗功能主义风格：浅暖灰哑光面板、清晰对齐的分区和精细刻度标尺、克制的无衬线标签，平时全用黑白灰，只把最核心的启动或录制按钮点亮成一抹醒目橙色；不要任何花哨渐变或无用装饰。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Design this tool interface in Braun functionalism: warm matte off-white surfaces, crisp grid alignment, subtle precision ticks, neutral grayscale everywhere, and a single saturated orange or green accent reserved strictly for the primary power or action control—zero decorative clutter.",
    },
  },
  en: {
    quote:
      "Style this interface like a classic Braun radio—matte warm gray, crisp ticks and alignment, with a single pop of orange reserved for the main action button.",
    tagline:
      "German functionalism rooted in Dieter Rams's 'less, but better'—matte neutrals, precision grids and markings, and color reserved strictly for function.",
    desc: "Ideal for audio tools, hardware companion apps, and precision utilities, Braun functionalism pairs warm matte surfaces and clean sans-serif labels with a single saturated accent (classic orange, green, or red) for primary controls. Every line and tick must do real work—never fake decorative dials.",
    demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><rect x="12" y="13" width="176" height="94" rx="3" fill="#d6d3c9"/><circle cx="66" cy="60" r="35" fill="#34332e"/><circle cx="157" cy="78" r="12" fill="#ed6727"/><path d="M120 36h51" fill="none" stroke="#48463f" stroke-width="4"/></svg>',
    modules: [
      {
        type: "concept-visual",
        title: "Switch on the radio and adjust the volume",
        visualKind: "style-braun",
        example: {
          label: "Braun Functionalism",
          steps: [
            {
              id: "style-braun__0",
              label: "Color signals action",
              demo: "<div>Color signals action</div>",
              caption: "A single orange switch tells you where to start.",
              action: {
                label: "Align the controls",
                target: "style-braun__1",
              },
            },
            {
              id: "style-braun__1",
              label: "Align the controls",
              demo: "<div>Align the controls</div>",
              caption: "Even ticks and careful spacing make a dial feel precise.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Color signals action",
            text: "A single orange switch tells you where to start.",
          },
          {
            title: "Align the controls",
            text: "Even ticks and careful spacing make a dial feel precise.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "This restraint suits audio and camera controls. A playful promotion may need more energy.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["style-minimal", "style-apple"],
      },
    ],
    lessonPractice: {
      title:
        "You asked for a Braun-functionalist audio utility, and the AI added rainbow gradients, neon glows, and fake decorative gauges. How should you redirect it?",
      options: [
        {
          id: "functional-restraint",
          label:
            "Remove gradients, glows, and fake gauges; return to matte neutrals and reserve one crisp accent color strictly for the main control",
          feedback:
            "Correct. Functionalism removes decoration so every tick, label, and spot of color serves real operation.",
          correct: true,
        },
        {
          id: "add-more-knobs",
          label: "Add a dozen decorative metal knobs and fake meters for more hardware vibes",
          feedback: "Non-functional ornament contradicts honest functionalist design.",
          correct: false,
        },
        {
          id: "remove-all-labels",
          label: "Delete all labels and scale marks so the interface is completely blank",
          feedback:
            "Clear, readable labels and precision ticks are essential to making functional tools self-explanatory.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Design this tool interface in Braun functionalism: warm matte off-white surfaces, crisp grid alignment, subtle precision ticks, neutral grayscale everywhere, and a single saturated orange or green accent reserved strictly for the primary power or action control—zero decorative clutter.",
    },
    learning: {
      assumes:
        "Style this interface like a classic Braun radio—matte warm gray, crisp ticks and alignment, with a single pop of orange reserved for the main action button.",
      outcome:
        "Switch on the radio and adjust the volume A single orange switch tells you where to start.",
    },
    distinctions: [
      {
        targetId: "style-minimal",
        label: "Minimalism",
        text: "{c:style-minimal} removes unnecessary elements. German functionalism rooted in Dieter Rams's 'less, but better'—matte neutrals, precision grids and markings, and color reserved strictly for function.",
      },
      {
        targetId: "style-apple",
        label: "Apple HIG",
        text: "{c:style-apple} often uses soft layers and spacious surfaces. German functionalism rooted in Dieter Rams's 'less, but better'—matte neutrals, precision grids and markings, and color reserved strictly for function.",
      },
    ],
  },
});
