import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "anticipation",
  name: "Anticipation",
  cn: "预备动作",
  cat: "动画",
  aliases: ["蓄力起势", "反向预备", "Anticipation Motion"],
  prerequisites: ["animation", "micro-interaction"],
  quote: "发送火箭或删除飞走之前，先往反方向轻轻蓄一下力再冲出去，比直接硬飞出去自然得多。",
  tagline: "物体发力前先朝反方向做一个极短的轻微回撤或下蹲，帮视线提前做好准备的自然起势动作。",
  desc: "人起跳前会先屈膝下蹲，挥拳前会先往后收臂——界面动效借用同一个生理直觉：点击发送纸飞机时先向后轻退两毫米再疾飞而出，删除条目或抽屉弹出前先轻微收缩蓄力，动作立刻有了“发力感”和预期引导。关键在于要极短、极轻（像一瞬间的起势），绝对不能让用户觉得“点下去怎么卡了半秒才动”。",
  distinctions: [
    {
      targetId: "micro-interaction",
      label: "微交互",
      text: "{c:micro-interaction} 泛指所有小控件的点击与状态反馈；{c:anticipation} 是其中“先轻微反向蓄力、再向前发力”的经典动效节拍。",
    },
  ],
  learning: {
    assumes: "觉得一些“发送、分享、弹出”的动效太突然，像凭空瞬移走了一样生硬。",
    outcome: "知道在需要仪式感或方向引导的动作前加极短的反向起势，同时不拖慢高频工具操作。",
  },
  references: [
    {
      title: "Disney's 12 Principles of Animation in UI",
      title_en: "Disney's 12 Principles of Animation in UI",
      source: "IxDF / Animation Principles",
      url: "https://www.interaction-design.org/literature/topics/animation",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><path d="M28 49L169 14 102 107 88 68 147 30 79 59Z"/></svg>',
  modules: [
    {
      type: "concept-visual",
      title: "起飞前先往哪边动？",
      visualKind: "anticipation",
      example: {
        label: "预备动作",
        steps: [
          {
            id: "anticipation__0",
            label: "蓄力是帮视线“预告方向”",
            demo: "<div>蓄力是帮视线“预告方向”</div>",
            caption: "极轻微的回撤让眼睛立刻锁定主体，接下来它朝哪边飞、从哪边展开都不会显得突兀。",
            action: {
              label: "高频操作别加长蓄力",
              target: "anticipation__1",
            },
          },
          {
            id: "anticipation__1",
            label: "高频操作别加长蓄力",
            demo: "<div>高频操作别加长蓄力</div>",
            caption:
              "发消息、点确认这种有仪式感的瞬间很适合；每分钟点几十次的菜单或勾选框如果加蓄力，只会让人觉得迟钝。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "蓄力是帮视线“预告方向”",
          text: "极轻微的回撤让眼睛立刻锁定主体，接下来它朝哪边飞、从哪边展开都不会显得突兀。",
        },
        {
          title: "高频操作别加长蓄力",
          text: "发消息、点确认这种有仪式感的瞬间很适合；每分钟点几十次的菜单或勾选框如果加蓄力，只会让人觉得迟钝。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "用户正在快速连点或需要即时反馈的输入/切换操作中，不要为了好看塞入反向延迟，响应干脆永远排第一。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["animation", "micro-interaction"],
    },
  ],
  lessonPractice: {
    title:
      "给后台表格里的每个勾选框都加了 0.4 秒的“先缩再弹”预备动作，用户批量勾选时觉得卡顿难受。问题在哪？",
    options: [
      {
        id: "skip-high-frequency",
        label:
          "高频基础控件不该加长预备动作，应即时响应；预备动作只留给发送、发射等有仪式感的低频动作且要极短",
        feedback: "对。预备动作服务的是焦点引导和生命力，绝不能拿高频操作的手感换表演。",
        correct: true,
      },
      {
        id: "extend-to-1s",
        label: "把预备动作延长到 1 秒让用户看更清楚",
        feedback: "拖慢反馈只会让界面更卡。",
        correct: false,
      },
      {
        id: "add-sound",
        label: "保留 0.4 秒蓄力，再给每次勾选配上音效，勾选和取消都播放完整动画后再更新",
        feedback: "延迟手感本身是硬伤，配音效解决不了卡顿感。",
        correct: false,
      },
    ],
    en: {
      title:
        "Adding a 0.4s wind-up anticipation to every table checkbox made bulk selection feel laggy. Why?",
      options: [
        {
          id: "skip-high-frequency",
          label:
            "High-frequency utility controls need instant response; save tiny anticipation beats for celebratory or directional moments like sending",
          feedback:
            "Correct. Never trade responsiveness on frequent controls for decorative wind-ups.",
          correct: true,
        },
        {
          id: "extend-to-1s",
          label: "Extend the wind-up to 1 second so the motion is clearer",
          feedback: "Longer delays make controls feel even more sluggish.",
          correct: false,
        },
        {
          id: "add-sound",
          label: "Keep the 0.4s delay and play a click sound on each box",
          feedback: "Sound cannot fix a noticeably delayed interaction.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "给这个「发送」图标和关键弹窗动作加一个极短的预备动作：点击瞬间先往反方向轻轻回撤蓄力，紧接着干脆利落地向前飞出或展开；整个蓄力只占极短一瞬，绝不能让用户感觉响应延迟。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add a brief anticipation beat to this send action: pull the icon slightly back on click before launching cleanly forward. Keep the wind-up super short so it feels energetic and intentional, never sluggish.",
    },
  },
  en: {
    quote:
      "Before the paper plane shoots off on send, give it a tiny pull-back wind-up so it feels launched rather than teleported.",
    tagline:
      "A brief, subtle reverse pull-back right before the main motion starts, giving the eye a cue and making the launch feel natural.",
    desc: "Just as a jumper bends their knees before leaping, a tiny wind-up before a send icon launches or a card dismisses gives motion weight and direction. Keep it fleeting and reserve it for expressive moments—never slow down high-frequency utility clicks.",
    demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><path d="M28 49L169 14 102 107 88 68 147 30 79 59Z"/></svg>',
    modules: [
      {
        type: "concept-visual",
        title: "Which way does the plane move first?",
        visualKind: "anticipation",
        example: {
          label: "Anticipation",
          steps: [
            {
              id: "anticipation__0",
              label: "Preview the direction",
              demo: "<div>Preview the direction</div>",
              caption: "A quick pull in the opposite direction tells the eye where to look.",
              action: {
                label: "Keep it short",
                target: "anticipation__1",
              },
            },
            {
              id: "anticipation__1",
              label: "Keep it short",
              demo: "<div>Keep it short</div>",
              caption: "Launch promptly so the gesture still feels responsive.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Preview the direction",
            text: "A quick pull in the opposite direction tells the eye where to look.",
          },
          {
            title: "Keep it short",
            text: "Launch promptly so the gesture still feels responsive.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Skip the wind-up for rapid taps and controls that need instant feedback.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["animation", "micro-interaction"],
      },
    ],
    lessonPractice: {
      title:
        "Adding a 0.4s wind-up anticipation to every table checkbox made bulk selection feel laggy. Why?",
      options: [
        {
          id: "skip-high-frequency",
          label:
            "High-frequency utility controls need instant response; save tiny anticipation beats for celebratory or directional moments like sending",
          feedback:
            "Correct. Never trade responsiveness on frequent controls for decorative wind-ups.",
          correct: true,
        },
        {
          id: "extend-to-1s",
          label: "Extend the wind-up to 1 second so the motion is clearer",
          feedback: "Longer delays make controls feel even more sluggish.",
          correct: false,
        },
        {
          id: "add-sound",
          label: "Keep the 0.4s delay and play a click sound on each box",
          feedback: "Sound cannot fix a noticeably delayed interaction.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add a brief anticipation beat to this send action: pull the icon slightly back on click before launching cleanly forward. Keep the wind-up super short so it feels energetic and intentional, never sluggish.",
    },
    learning: {
      assumes:
        "Before the paper plane shoots off on send, give it a tiny pull-back wind-up so it feels launched rather than teleported.",
      outcome:
        "Which way does the plane move first? A quick pull in the opposite direction tells the eye where to look.",
    },
    distinctions: [
      {
        targetId: "micro-interaction",
        label: "Micro-interaction",
        text: "{c:micro-interaction} is any small response to an action. A brief, subtle reverse pull-back right before the main motion starts, giving the eye a cue and making the launch feel natural.",
      },
    ],
  },
});
