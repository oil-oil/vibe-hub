import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "smear-frame",
  name: "Smear Frame",
  cn: "速度拉伸",
  cat: "动画",
  aliases: ["运动涂抹帧", "动态拉伸", "Velocity Stretch"],
  prerequisites: ["animation", "squash-and-stretch"],
  quote:
    "选项卡滑块高速跨过好几格时，在移动最快的那一瞬间稍微拉长一点，像连成一道顺滑残影，比生硬瞬移丝滑得多。",
  tagline: "物体高速掠过画面时，顺着运动方向短暂拉长形态模拟动态模糊，让快动作既顺滑又不丢视线。",
  desc: "传统动画里角色飞快挥手时，中间一两帧会画成一道顺着轨迹拉长的涂抹残影，人眼既不会觉得跳帧，又能真切感受到极快的速度。网页和 App 里最经典的落地就是分段滑块（Segmented Control）跨格切换、数字轮盘飞速滚动或指示条高速滑移：在速度峰值那一刻轻微拉长，一抵达终点立刻收拢复原，丝滑又有速度感。",
  distinctions: [
    {
      targetId: "squash-and-stretch",
      label: "挤压与拉伸",
      text: "{c:squash-and-stretch} 强调碰撞受力后的压扁与弹性回弹；{c:smear-frame} 专注在极高速位移中段，靠顺着运动轴的短暂拉长来衔接大跨度移动。",
    },
  ],
  learning: {
    assumes: "见过高质量移动端 Tab 指示条跨格滑动时像液体一样先拉长再收紧的丝滑效果。",
    outcome: "知道在大跨度快速位移中段加入短暂速度拉伸，并确保停稳瞬间立刻恢复原形。",
  },
  references: [
    {
      title: "Animation Smear Frames Explained",
      title_en: "Animation Smear Frames Explained",
      source: "Motion Design Reference",
      url: "https://en.wikipedia.org/wiki/Limited_animation#Smear_frames",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><ellipse cx="98" cy="60" rx="82" ry="17" fill="var(--brand)"/><circle cx="151" cy="60" r="26" fill="var(--brand)"/></svg>',
  modules: [
    {
      type: "concept-visual",
      title: "滑块移到一半时是什么形状？",
      visualKind: "smear-frame",
      example: {
        label: "速度拉伸",
        steps: [
          {
            id: "smear-frame__0",
            label: "拉伸只在速度峰值一闪而过",
            demo: "<div>拉伸只在速度峰值一闪而过</div>",
            caption:
              "起跑和落停时形状完全端正，只有飞快掠过中段的那一瞬间轻轻拉长，肉眼感受到的是“丝滑”而不是“变歪”。",
            action: {
              label: "跨越越远，拉伸越自然",
              target: "smear-frame__1",
            },
          },
          {
            id: "smear-frame__1",
            label: "跨越越远，拉伸越自然",
            demo: "<div>跨越越远，拉伸越自然</div>",
            caption:
              "相邻两格轻轻滑过去几乎不用拉，一口气跨过四五个选项时加一点速度拉伸，眼睛刚好能顺着轨迹跟过去。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "拉伸只在速度峰值一闪而过",
          text: "起跑和落停时形状完全端正，只有飞快掠过中段的那一瞬间轻轻拉长，肉眼感受到的是“丝滑”而不是“变歪”。",
        },
        {
          title: "跨越越远，拉伸越自然",
          text: "相邻两格轻轻滑过去几乎不用拉，一口气跨过四五个选项时加一点速度拉伸，眼睛刚好能顺着轨迹跟过去。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "不要给包含清晰照片或整段文字的大卡片做高速拉伸，只用在指示条、药丸底块、光标和纯几何滑块上。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["animation", "squash-and-stretch"],
    },
  ],
  lessonPractice: {
    title: "给顶部导航下划线加上速度拉伸，下面哪种做法观感最丝滑？",
    options: [
      {
        id: "peak-velocity-stretch",
        label: "跨格快速滑动的中段轻微拉长，一到目标选项立刻干净收回到文字宽度",
        feedback: "对。顺着速度峰值短暂拉长再干脆收拢，既连贯又精准。",
        correct: true,
      },
      {
        id: "always-stretched",
        label: "让下划线静止时也一直拉成整条长横线，无论当前选中哪一项",
        feedback: "静止时一直拉长就失去了指示当前选中项的作用。",
        correct: false,
      },
      {
        id: "stretch-whole-nav",
        label: "连同导航栏里的文字一起横向拉宽变形",
        feedback: "只拉伸纯几何指示条，文字本身必须保持清晰端正。",
        correct: false,
      },
    ],
    en: {
      title:
        "You are adding velocity stretch to a navbar active underline. Which execution feels smoothest?",
      options: [
        {
          id: "peak-velocity-stretch",
          label:
            "Stretch the underline briefly during peak mid-flight speed when jumping across tabs, snapping cleanly to exact label width on arrival",
          feedback:
            "Correct. Stretching only at peak velocity bridges wide jumps smoothly while landing sharp.",
          correct: true,
        },
        {
          id: "always-stretched",
          label: "Leave the underline permanently stretched across the whole bar",
          feedback: "Then it no longer shows which tab is active.",
          correct: false,
        },
        {
          id: "stretch-whole-nav",
          label: "Stretch the navigation text labels horizontally alongside the bar",
          feedback: "Only pure geometric indicators should stretch; text should never distort.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "给这个底部 Tab 指示条和分段切换滑块加上轻盈的速度拉伸：跨越多格快速移动时，指示条在中段高速瞬间顺着滑动方向轻微拉长，抵达目标位置时立刻利落收紧对齐，不要在静止时留下任何模糊。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add subtle velocity stretch to this segmented-control indicator: when jumping across multiple tabs, stretch the pill slightly along the travel axis at peak speed and snap it cleanly back to exact tab width on arrival.",
    },
  },
  en: {
    quote:
      "When the active pill jumps across several tabs, let it stretch slightly mid-flight along the motion path so the fast jump feels silky instead of telegraphed.",
    tagline:
      "Briefly stretching an element along its travel axis at peak velocity to bridge fast jumps smoothly without visual flicker.",
    desc: "Borrowed from classic animation smear frames, velocity stretch turns long indicator jumps in segmented controls, tab bars, and cursors into liquid, readable motion. Stretch only pure geometric shapes at peak speed and snap cleanly back to exact size on arrival.",
    demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><ellipse cx="98" cy="60" rx="82" ry="17" fill="var(--brand)"/><circle cx="151" cy="60" r="26" fill="var(--brand)"/></svg>',
    modules: [
      {
        type: "concept-visual",
        title: "How does the slider look halfway across?",
        visualKind: "smear-frame",
        example: {
          label: "Smear Frame",
          steps: [
            {
              id: "smear-frame__0",
              label: "Stretch at peak speed",
              demo: "<div>Stretch at peak speed</div>",
              caption: "Extend the moving shape briefly and restore it before it stops.",
              action: {
                label: "Match the distance",
                target: "smear-frame__1",
              },
            },
            {
              id: "smear-frame__1",
              label: "Match the distance",
              demo: "<div>Match the distance</div>",
              caption: "Long jumps can carry a longer streak than tiny steps.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Stretch at peak speed",
            text: "Extend the moving shape briefly and restore it before it stops.",
          },
          {
            title: "Match the distance",
            text: "Long jumps can carry a longer streak than tiny steps.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Stretch a cursor or simple indicator. Keep photos and text intact.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["animation", "squash-and-stretch"],
      },
    ],
    lessonPractice: {
      title:
        "You are adding velocity stretch to a navbar active underline. Which execution feels smoothest?",
      options: [
        {
          id: "peak-velocity-stretch",
          label:
            "Stretch the underline briefly during peak mid-flight speed when jumping across tabs, snapping cleanly to exact label width on arrival",
          feedback:
            "Correct. Stretching only at peak velocity bridges wide jumps smoothly while landing sharp.",
          correct: true,
        },
        {
          id: "always-stretched",
          label: "Leave the underline permanently stretched across the whole bar",
          feedback: "Then it no longer shows which tab is active.",
          correct: false,
        },
        {
          id: "stretch-whole-nav",
          label: "Stretch the navigation text labels horizontally alongside the bar",
          feedback: "Only pure geometric indicators should stretch; text should never distort.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add subtle velocity stretch to this segmented-control indicator: when jumping across multiple tabs, stretch the pill slightly along the travel axis at peak speed and snap it cleanly back to exact tab width on arrival.",
    },
    learning: {
      assumes:
        "When the active pill jumps across several tabs, let it stretch slightly mid-flight along the motion path so the fast jump feels silky instead of telegraphed.",
      outcome:
        "How does the slider look halfway across? Extend the moving shape briefly and restore it before it stops.",
    },
    distinctions: [
      {
        targetId: "squash-and-stretch",
        label: "Squash and Stretch",
        text: "{c:squash-and-stretch} changes the shape to suggest weight and flexibility. Briefly stretching an element along its travel axis at peak velocity to bridge fast jumps smoothly without visual flicker.",
      },
    ],
  },
});
