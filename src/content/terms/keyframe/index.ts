import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "keyframe",
  name: "Keyframe",
  cn: "关键帧",
  cat: "动画",
  aliases: ["关键帧", "Keyframe", "@keyframes"],
  tagline: "在动画的 0%、50%、100% 等时间点指定样式，由浏览器补出中间变化",
  desc: "加载图标一直转，代码里在 0%、50%、100% 三个时间点写了角度；浏览器补出中间帧。关键帧本身不会循环，循环要另设播放次数；也不是所有属性都能平滑变化。",
  quote: "让 logo 一直转，AI 说要用 keyframes？",
  references: [
    {
      title: "CSS @keyframes 规则",
      title_en: "CSS @keyframes rule",
      source: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40keyframes",
    },
  ],
  learning: {
    assumes: "见过页面上的循环动画，或 AI 用 @keyframes 实现动画。",
    outcome: "拿到一段动画代码，能指出它指定了哪几个状态点。",
  },
  distinctions: [
    {
      label: "过渡",
      text: "过渡通常在状态改变时播放起止变化；@keyframes 可写多个时间点，播放次数由 animation-iteration-count 等动画属性决定。",
    },
    {
      label: "缓动",
      text: "缓动决定中间过程的节奏曲线；关键帧决定有哪些状态点，两者配合但不相同。",
    },
  ],
  lessonPractice: {
    title: "要让一个加载图标无限循环旋转。用哪种写法更合适？",
    options: [
      {
        id: "keyframes-loop",
        label: "用关键帧：指定 0% 和 100% 两个状态，设置无限循环",
        correct: true,
        feedback: "对。循环播放需要关键帧；过渡只在状态切换时播放一次，不会自己循环。",
      },
      {
        id: "transition-only",
        label: "用过渡，刷新页面时就会一直转",
        correct: false,
        feedback: "过渡由状态变化触发，只播一次；不会自动循环。",
      },
      {
        id: "many-images",
        label: "放多张图片快速切换，模拟旋转",
        correct: false,
        feedback: "帧动画成本高且不流畅；一个旋转用关键帧即可表达。",
      },
    ],
    en: {
      title: "A loading icon should rotate in an infinite loop. Which approach fits better?",
      options: [
        {
          id: "keyframes-loop",
          label: "Use keyframes: specify 0% and 100% states and set infinite looping",
          correct: true,
          feedback:
            "Correct. Looping playback needs keyframes; a transition plays once on a state change and does not loop by itself.",
        },
        {
          id: "transition-only",
          label: "Use a transition; it will keep rotating when the page refreshes",
          correct: false,
          feedback:
            "A transition is triggered by state changes and plays once; it does not loop automatically.",
        },
        {
          id: "many-images",
          label: "Swap many images rapidly to simulate rotation",
          correct: false,
          feedback:
            "Frame-by-frame images are costly and choppy; a rotation is expressed with keyframes.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请让加载图标循环旋转：用 @keyframes 指定旋转状态，再单独设置 animation-iteration-count: infinite。改完确认它循环播放，并响应系统“减少动效”设置。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Make the loading icon rotate in a loop: use @keyframes for its states and set animation-iteration-count: infinite. Also respect the system's reduced-motion preference; confirm the icon's movement changes when that setting is on.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="ai-card-visual ai-card-keyframe">\n    <div class="aic-kf-demo"><i class="aic-kf-spin"></i></div>\n    <div class="aic-kf-states"><span>0%</span><i>→</i><span>50%</span><i>→</i><span>100%</span></div>\n    <div class="aic-foot">你指定状态点，系统补齐中间过程</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "关键帧指定了哪些状态点",
      visualKind: "keyframe",
    },
    {
      type: "plain-explanation",
      title: "关键帧和过渡的区别",
      items: [
        {
          title: "过渡只有两态",
          text: "从初始状态到目标状态，由悬停、点击等切换触发，播放一次就停。",
        },
        {
          title: "关键帧可以多态并循环",
          text: "在 @keyframes 写 0%、50%、100% 等状态点；要循环，还需另设 animation-iteration-count。",
        },
        {
          title: "读代码找状态点",
          text: "百分比是作者指定的时间点；浏览器只会对可动画插值的属性计算中间值，不支持插值的属性可能离散切换。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "关键帧负责“有哪些状态”，缓动负责“中间怎么走”。同一段旋转，配不同的缓动曲线，转速手感完全不同。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["animation", "transition", "easing", "prefers-reduced-motion"],
    },
  ],
  en: {
    quote: "Make the logo rotate continuously. AI says to use keyframes?",
    tagline:
      "Styles you specify at points such as 0%, 50%, and 100%; the browser fills in the changes between them",
    desc: "A loading icon keeps spinning because the code sets angles at 0%, 50%, and 100%, and the browser fills in the frames between them. Keyframes do not loop by themselves; looping needs a separate play-count setting. Not every property changes smoothly.",
    learning: {
      assumes:
        "You have seen looping animations on pages, or AI implementing animation with @keyframes.",
      outcome:
        "Given a piece of animation code, you can point out which state points it specifies.",
    },
    distinctions: [
      {
        label: "Transition",
        text: "A transition commonly animates a start and end state after a state change; @keyframes can specify multiple points, while repeat count is set by animation properties such as animation-iteration-count.",
      },
      {
        label: "Easing",
        text: "Easing decides the rhythm curve of the middle; keyframes decide which state points exist. They work together but are not the same.",
      },
    ],
    lessonPractice: {
      title: "A loading icon should rotate in an infinite loop. Which approach fits better?",
      options: [
        {
          id: "keyframes-loop",
          label: "Use keyframes: specify 0% and 100% states and set infinite looping",
          correct: true,
          feedback:
            "Correct. Looping playback needs keyframes; a transition plays once on a state change and does not loop by itself.",
        },
        {
          id: "transition-only",
          label: "Use a transition; it will keep rotating when the page refreshes",
          correct: false,
          feedback:
            "A transition is triggered by state changes and plays once; it does not loop automatically.",
        },
        {
          id: "many-images",
          label: "Swap many images rapidly to simulate rotation",
          correct: false,
          feedback:
            "Frame-by-frame images are costly and choppy; a rotation is expressed with keyframes.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Make the loading icon rotate in a loop: use @keyframes for its states and set animation-iteration-count: infinite. Also respect the system's reduced-motion preference; confirm the icon's movement changes when that setting is on.",
    },
    demo: '\n  <div class="ai-card-visual ai-card-keyframe">\n    <div class="aic-kf-demo"><i class="aic-kf-spin"></i></div>\n    <div class="aic-kf-states"><span>0%</span><i>→</i><span>50%</span><i>→</i><span>100%</span></div>\n    <div class="aic-foot">You specify the state points; the system fills in between</div>\n  </div>',
    modules: [
      {
        type: "concept-visual",
        title: "Which state points the keyframes specify",
        visualKind: "keyframe",
      },
      {
        type: "plain-explanation",
        title: "Keyframes versus transitions",
        items: [
          {
            title: "A transition has only two states",
            text: "From initial to target state, triggered by hover or click; it plays once and stops.",
          },
          {
            title: "Keyframes can specify many states",
            text: "Specify points at 0%, 50%, and 100%; set animation-iteration-count separately if it should loop.",
          },
          {
            title: "Read the code for state points",
            text: "Percentages inside @keyframes are the specified points; the browser interpolates between them for animatable properties, while other properties may switch discretely.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Keyframes decide which states exist; easing decides how the middle plays out. The same rotation with different easing curves feels completely different in speed.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["animation", "transition", "easing", "prefers-reduced-motion"],
      },
    ],
  },
  prerequisites: ["transition"],
});
