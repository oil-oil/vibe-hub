import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "hitstop",
  name: "Hitstop",
  cn: "顿帧冲击",
  cat: "动画",
  aliases: ["打击顿帧", "Impact Freeze", "卡肉感"],
  prerequisites: ["animation", "micro-interaction"],
  quote:
    "元素撞到目标或锁扣卡进到位的那一瞬间，极短暂地停顿一两帧再弹开，那种利落的“咔嗒”力道一下就出来了。",
  tagline:
    "在碰撞、锁死或关键确认的一瞬间刻意暂停极短的一两帧，用一刹那的静止反衬爆发力与份量感的动效手法。",
  desc: "格斗游戏里重拳击中对手的瞬间，画面会极短暂定住零点零几秒，玩家立刻感到沉甸甸的打击感——这就是顿帧。搬到创意网页、小游戏或需要强烈确认感的交互里（比如磁吸开关咔嗒咬合、完成盖章落印、解锁彩蛋），在接触瞬间给极轻的一两帧停顿再收尾，比匀速一路滑过去更有份量。关键是一定要极短（几十毫秒级别），长了就会被用户当成页面卡顿。",
  distinctions: [
    {
      targetId: "anticipation",
      label: "预备动作",
      text: "{c:anticipation} 发生在出发之前，是向反方向蓄力；{c:hitstop} 发生在撞击或到位的最高潮一瞬间，靠一刹那定格放大冲击与确认感。",
    },
  ],
  learning: {
    assumes: "见过游戏打击感、印章落下或磁吸开关那种干脆利落的“咔嗒”停顿手感。",
    outcome: "理解极短瞬间定格如何制造份量感，并清楚它只适用于特定强调瞬间而非普通页面跳转。",
  },
  references: [
    {
      title: "Game Feel: Hitstop & Impact Timing",
      title_en: "Game Feel: Hitstop & Impact Timing",
      source: "Sakurai / Game Feel Reference",
      url: "https://en.wikipedia.org/wiki/Hitstop",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><circle cx="100" cy="33" r="22" fill="currentColor"/><rect x="88" y="45" width="24" height="26" rx="3" fill="currentColor"/><rect x="57" y="64" width="86" height="18" rx="3" fill="currentColor"/><path d="M52 92h96M30 60l14 9M170 60l-14 9" fill="none" stroke="var(--brand)" stroke-width="4"/></svg>',
  modules: [
    {
      type: "concept-visual",
      title: "盖章的一刻发生了什么？",
      visualKind: "hitstop",
      example: {
        label: "顿帧冲击",
        steps: [
          {
            id: "hitstop__0",
            label: "用一刹那静止，换出重量感",
            demo: "<div>用一刹那静止，换出重量感</div>",
            caption:
              "全速运动突然在接触点顿住几十毫秒，大脑立刻脑补出“撞实了、扣紧了”的真实物理份量。",
            action: {
              label: "多半配合微震或状态点亮",
              target: "hitstop__1",
            },
          },
          {
            id: "hitstop__1",
            label: "多半配合微震或状态点亮",
            demo: "<div>多半配合微震或状态点亮</div>",
            caption: "顿帧结束的一刻同步亮起确认色或极轻微回弹，整个确认动作干脆得像机械快门。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "用一刹那静止，换出重量感",
          text: "全速运动突然在接触点顿住几十毫秒，大脑立刻脑补出“撞实了、扣紧了”的真实物理份量。",
        },
        {
          title: "多半配合微震或状态点亮",
          text: "顿帧结束的一刻同步亮起确认色或极轻微回弹，整个确认动作干脆得像机械快门。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "普通列表滚动、页面切换和日常表单里千万别加顿帧——没有明确“碰撞/锁扣/击中”语义的停顿，只会被用户当成掉帧卡死。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["animation", "micro-interaction", "anticipation"],
    },
  ],
  lessonPractice: {
    title: "想给完成签署时的“盖章确认”加上干脆利落的份量感，哪种顿帧处理最合适？",
    options: [
      {
        id: "micro-freeze-on-contact",
        label: "印章砸到纸面的一瞬间极短定格约 40–60 毫秒，同时压出印痕再利落回弹",
        feedback: "对。极短的接触定格刚好放大“盖实了”的冲击力，又不会让人感觉卡顿。",
        correct: true,
      },
      {
        id: "freeze-1s",
        label: "印章落下来后整页冻住 1.5 秒不响应任何操作",
        feedback: "超过百毫秒以上的卡死感会让用户以为网页崩溃了。",
        correct: false,
      },
      {
        id: "add-to-scroll",
        label: "顺便给整页鼠标滚轮滚动也每隔几厘米加一次顿帧",
        feedback: "滚动里加顿帧就是人为制造卡顿，严重破坏浏览手感。",
        correct: false,
      },
    ],
    en: {
      title:
        "You want a wax-seal stamp confirmation to feel weighty and decisive. Which hitstop timing works best?",
      options: [
        {
          id: "micro-freeze-on-contact",
          label:
            "Hold for a crisp 40–60ms right on paper contact as the mark imprints, then settle cleanly",
          feedback:
            "Correct. A tiny freeze at the exact moment of impact delivers tactile weight without lag.",
          correct: true,
        },
        {
          id: "freeze-1s",
          label: "Freeze the entire browser page for 1.5 seconds after impact",
          feedback: "Long pauses feel like a broken or frozen app.",
          correct: false,
        },
        {
          id: "add-to-scroll",
          label: "Add hitstop freezes every few pixels during normal page scrolling",
          feedback: "Pauses during scrolling only feel like dropped frames and stutter.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "给这个印章落印/磁吸锁扣动效加上极克制的顿帧手感：落到接触面的瞬间极短定格一两帧，再配合利落的轻微回弹落稳，让它有沉稳的“咔嗒”确认感；停顿时间必须极短，绝不拖慢整体节奏。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add a subtle hitstop beat to this stamp / magnetic lock animation: freeze for a crisp fraction of a moment right on contact before settling with a tight micro-recoil, giving it tactile weight without ever feeling laggy.",
    },
  },
  en: {
    quote:
      "Add a tiny split-second freeze right when the stamp hits the page so the confirmation lands with real weight instead of sliding right through.",
    tagline:
      "A brief, deliberate freeze of a few frames at the exact moment of impact or lock-in to amplify tactile weight and punch.",
    desc: "Famous from action games and tactile mechanical confirmations, a crisp hitstop—just tens of milliseconds right on contact—gives a stamp, magnetic snap, or impact real physical mass. Keep it fleeting and reserve it strictly for clear impact moments, never routine navigation.",
    demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><circle cx="100" cy="33" r="22" fill="currentColor"/><rect x="88" y="45" width="24" height="26" rx="3" fill="currentColor"/><rect x="57" y="64" width="86" height="18" rx="3" fill="currentColor"/><path d="M52 92h96M30 60l14 9M170 60l-14 9" fill="none" stroke="var(--brand)" stroke-width="4"/></svg>',
    modules: [
      {
        type: "concept-visual",
        title: "What happens at the instant of contact?",
        visualKind: "hitstop",
        example: {
          label: "Hitstop",
          steps: [
            {
              id: "hitstop__0",
              label: "Hold the contact",
              demo: "<div>Hold the contact</div>",
              caption: "A split-second pause at impact makes the stamp feel heavier.",
              action: {
                label: "Echo the impact",
                target: "hitstop__1",
              },
            },
            {
              id: "hitstop__1",
              label: "Echo the impact",
              demo: "<div>Echo the impact</div>",
              caption: "A brief ring or subtle shift helps the eye find the contact point.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Hold the contact",
            text: "A split-second pause at impact makes the stamp feel heavier.",
          },
          {
            title: "Echo the impact",
            text: "A brief ring or subtle shift helps the eye find the contact point.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Keep scrolling, navigation and forms continuous. A pause without a clear impact feels like a stall.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["animation", "micro-interaction", "anticipation"],
      },
    ],
    lessonPractice: {
      title:
        "You want a wax-seal stamp confirmation to feel weighty and decisive. Which hitstop timing works best?",
      options: [
        {
          id: "micro-freeze-on-contact",
          label:
            "Hold for a crisp 40–60ms right on paper contact as the mark imprints, then settle cleanly",
          feedback:
            "Correct. A tiny freeze at the exact moment of impact delivers tactile weight without lag.",
          correct: true,
        },
        {
          id: "freeze-1s",
          label: "Freeze the entire browser page for 1.5 seconds after impact",
          feedback: "Long pauses feel like a broken or frozen app.",
          correct: false,
        },
        {
          id: "add-to-scroll",
          label: "Add hitstop freezes every few pixels during normal page scrolling",
          feedback: "Pauses during scrolling only feel like dropped frames and stutter.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add a subtle hitstop beat to this stamp / magnetic lock animation: freeze for a crisp fraction of a moment right on contact before settling with a tight micro-recoil, giving it tactile weight without ever feeling laggy.",
    },
    learning: {
      assumes:
        "Add a tiny split-second freeze right when the stamp hits the page so the confirmation lands with real weight instead of sliding right through.",
      outcome:
        "What happens at the instant of contact? A split-second pause at impact makes the stamp feel heavier.",
    },
    distinctions: [
      {
        targetId: "anticipation",
        label: "Anticipation",
        text: "{c:anticipation} prepares the eye before motion begins. A brief, deliberate freeze of a few frames at the exact moment of impact or lock-in to amplify tactile weight and punch.",
      },
    ],
  },
});
