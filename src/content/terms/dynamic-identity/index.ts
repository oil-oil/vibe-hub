import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "dynamic-identity",
  name: "Dynamic Identity",
  cn: "动态标识",
  cat: "品牌标识",
  aliases: ["活标志", "响应式动态 Logo", "Generative Identity"],
  prerequisites: ["logo", "animation"],
  quote: "让这个标志不是一张死图，AI 思考、收到声音或切换状态时，它能像呼吸一样轻轻跟着变。",
  tagline: "保持核心轮廓不变，同时能随交互、声音、数据或加载状态实时变形呼吸的活标志。",
  desc: "在 AI 对话产品、音乐软件或创意工具里，标志不再只是印在纸上的静态图形——待机时安静居中，AI 正在思考时柔和起伏，完成时干净收拢。做好动态标识的关键是「变的克制、守住骨架」：不管怎么律动，一眼仍能认出是同一个标志，而不是每次换成了完全不同的图标。",
  distinctions: [
    {
      targetId: "spinner",
      label: "加载转圈",
      text: "{c:spinner} 是通用的等待符号，谁用都一样；{c:dynamic-identity} 把品牌自己的几何标志做成有状态的活元素，把等待过程也变成品牌记忆点。",
    },
  ],
  learning: {
    assumes: "见过 AI 语音球或会呼吸响应的品牌图标，想让自家标志在界面里活起来。",
    outcome: "能为标志定义 2–3 个清晰状态（待机、思考/响应、完成），并守住核心识别骨架。",
  },
  references: [
    {
      title: "Dynamic Identities: How to Create a Living Brand",
      title_en: "Dynamic Identities: How to Create a Living Brand",
      source: "Irene van Nes",
      url: "https://www.bispublishers.com/dynamic-identities.html",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><circle cx="100" cy="60" r="46" fill="currentColor"/><path d="M75 60l17 17 34-36" fill="none" stroke="var(--bg)" stroke-width="10"/></svg>',
  modules: [
    {
      type: "concept-visual",
      title: "换个状态，哪些轮廓没变？",
      visualKind: "dynamic-identity",
      example: {
        label: "动态标识",
        steps: [
          {
            id: "dynamic-identity__0",
            label: "骨架不动，局部呼吸",
            demo: "<div>骨架不动，局部呼吸</div>",
            caption:
              "外轮廓和比例保持稳定，只让局部形态、节奏或光影随状态变化，品牌识别才不会散掉。",
            action: {
              label: "给动画留停歇，别一直狂闪",
              target: "dynamic-identity__1",
            },
          },
          {
            id: "dynamic-identity__1",
            label: "给动画留停歇，别一直狂闪",
            demo: "<div>给动画留停歇，别一直狂闪</div>",
            caption:
              "一直高速旋转跳动的顶栏图标极其干扰阅读。平时安静待机，只在交互或状态切换时轻轻回应一下最耐看。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "骨架不动，局部呼吸",
          text: "外轮廓和比例保持稳定，只让局部形态、节奏或光影随状态变化，品牌识别才不会散掉。",
        },
        {
          title: "给动画留停歇，别一直狂闪",
          text: "一直高速旋转跳动的顶栏图标极其干扰阅读。平时安静待机，只在交互或状态切换时轻轻回应一下最耐看。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "静态印刷、App 桌面图标和低电量/减弱动画模式下，依然必须有一个一眼成立的静态默认姿态。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["logo", "animation", "spinner"],
    },
  ],
  lessonPractice: {
    title:
      "给网站顶栏 Logo 加上动态效果后，它在用户读文章时一直剧烈闪烁变色，让人分心。怎么改更妥当？",
    options: [
      {
        id: "trigger-on-state",
        label: "平时保持安静静态，只在鼠标悬停、点击或系统思考/加载状态时轻柔呼吸响应",
        feedback: "对。动态标识应该服务状态反馈与恰到好处的惊喜，而不是无休止地抢走阅读注意力。",
        correct: true,
      },
      {
        id: "faster-loop",
        label: "把闪烁速度加快一倍，让它显得更有活力",
        feedback: "速度越快越让人烦躁，而且会触及无障碍闪烁隐患。",
        correct: false,
      },
      {
        id: "random-shapes",
        label: "每次循环随机变成完全不同的动物或几何形状",
        feedback: "丢掉固定核心骨架就不再是品牌标识了。",
        correct: false,
      },
    ],
    en: {
      title:
        "After animating the navbar logo, it flashes and shifts colors nonstop while people try to read. How should you refine it?",
      options: [
        {
          id: "trigger-on-state",
          label:
            "Keep it calm and still at rest, animating gently only on hover, click, or active processing states",
          feedback:
            "Correct. Great dynamic identities respond to real states without distracting from reading.",
          correct: true,
        },
        {
          id: "faster-loop",
          label: "Double the speed so it looks more energetic",
          feedback:
            "Faster looping makes distraction worse and raises motion-accessibility concerns.",
          correct: false,
        },
        {
          id: "random-shapes",
          label: "Morph it into completely unrelated random shapes every cycle",
          feedback: "Without a consistent core geometry, brand recognition falls apart.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "把我们的几何品牌标做成一个轻盈的动态标识：待机时静止克制；鼠标悬停或 AI 处理中时，标志内部的几何元素按柔和节拍微微呼吸律动；结束后干净回到原位，并尊重系统减弱动态效果设置。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Turn our geometric brand mark into a restrained dynamic identity: still at rest, softly pulsing or shifting its inner geometry while hovering or thinking, and settling cleanly back to its resting shape while respecting prefers-reduced-motion.",
    },
  },
  en: {
    quote:
      "Make our brand mark feel alive—still at rest, yet gently breathing or shifting when the AI is thinking or responding.",
    tagline:
      "A living brand mark that keeps its core silhouette recognizable while adapting smoothly to interaction, sound, or system state.",
    desc: "In AI and creative apps, a dynamic identity turns idle, thinking, and complete states into memorable brand moments. Keep the core frame recognizable across every state, stay calm at rest so it never distracts readers, and honor reduced-motion preferences.",
    demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><circle cx="100" cy="60" r="46" fill="currentColor"/><path d="M75 60l17 17 34-36" fill="none" stroke="var(--bg)" stroke-width="10"/></svg>',
    modules: [
      {
        type: "concept-visual",
        title: "What stays familiar as the state changes?",
        visualKind: "dynamic-identity",
        example: {
          label: "Dynamic Identity",
          steps: [
            {
              id: "dynamic-identity__0",
              label: "Keep an anchor",
              demo: "<div>Keep an anchor</div>",
              caption: "Hold the outer shape steady while the inside moves.",
              action: {
                label: "Let it rest",
                target: "dynamic-identity__1",
              },
            },
            {
              id: "dynamic-identity__1",
              label: "Let it rest",
              demo: "<div>Let it rest</div>",
              caption:
                "Give the motion a clear stopping point so it does not demand constant attention.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Keep an anchor",
            text: "Hold the outer shape steady while the inside moves.",
          },
          {
            title: "Let it rest",
            text: "Give the motion a clear stopping point so it does not demand constant attention.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Prepare a recognizable still version for print, icons and reduced motion.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["logo", "animation", "spinner"],
      },
    ],
    lessonPractice: {
      title:
        "After animating the navbar logo, it flashes and shifts colors nonstop while people try to read. How should you refine it?",
      options: [
        {
          id: "trigger-on-state",
          label:
            "Keep it calm and still at rest, animating gently only on hover, click, or active processing states",
          feedback:
            "Correct. Great dynamic identities respond to real states without distracting from reading.",
          correct: true,
        },
        {
          id: "faster-loop",
          label: "Double the speed so it looks more energetic",
          feedback:
            "Faster looping makes distraction worse and raises motion-accessibility concerns.",
          correct: false,
        },
        {
          id: "random-shapes",
          label: "Morph it into completely unrelated random shapes every cycle",
          feedback: "Without a consistent core geometry, brand recognition falls apart.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Turn our geometric brand mark into a restrained dynamic identity: still at rest, softly pulsing or shifting its inner geometry while hovering or thinking, and settling cleanly back to its resting shape while respecting prefers-reduced-motion.",
    },
    learning: {
      assumes:
        "Make our brand mark feel alive—still at rest, yet gently breathing or shifting when the AI is thinking or responding.",
      outcome:
        "What stays familiar as the state changes? Hold the outer shape steady while the inside moves.",
    },
    distinctions: [
      {
        targetId: "spinner",
        label: "Spinner",
        text: "{c:spinner} indicates that a process is running. A living brand mark that keeps its core silhouette recognizable while adapting smoothly to interaction, sound, or system state.",
      },
    ],
  },
});
