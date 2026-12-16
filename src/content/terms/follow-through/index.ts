import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "follow-through",
  name: "Follow-Through",
  cn: "跟随与重叠动作",
  cat: "动画",
  aliases: ["惯性跟随", "Follow-Through & Overlapping Action", "重叠动作"],
  prerequisites: ["animation", "stagger"],
  quote:
    "卡片滑进到位停住后，里面的图标和标题别像死死焊在铁板上一起急刹，让附属元素带一点惯性晚半拍落稳。",
  tagline:
    "主体停下之后，附着在它上面的次要元素因惯性顺着方向再多滑半拍才落定，让多部分联动更真实自然。",
  desc: "现实里车停下时，挂在后视镜上的吊坠还会往前荡一下再回稳。放到界面动效里，当一张通知卡、一个侧边栏或一个折叠面板滑入到位，里面的主图标、标题和小按钮按极微小的先后节拍依次落稳，整个组件就不再像一块僵硬的截图，而是有物理层次的活界面。幅度要极小、几拍之间只差几十毫秒，落稳后干脆停住不晃个没完。",
  distinctions: [
    {
      targetId: "stagger",
      label: "交错编排",
      text: "{c:stagger} 是让并排的多个独立卡片按顺序一个接一个进场；{c:follow-through} 是同一个物体内部的主体与附属零件因惯性产生微小滞后，主体先停、零件晚半拍落稳。",
    },
  ],
  learning: {
    assumes: "觉得整张卡片或弹窗整体平移进来像硬推一张图片，缺少层次与物理质感。",
    outcome: "懂得让容器先到位、内部主视觉与次要信息带微小惯性晚半拍落定，同时避免松散脱节。",
  },
  references: [
    {
      title: "Follow Through and Overlapping Action",
      title_en: "Follow Through and Overlapping Action",
      source: "Animation Principles",
      url: "https://en.wikipedia.org/wiki/Twelve_basic_principles_of_animation#Follow_through_and_overlapping_action",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><rect x="38" y="20" width="138" height="80" rx="3" fill="var(--border)"/><circle cx="62" cy="60" r="16" fill="var(--brand)"/><path d="M90 52h62M90 69h36" fill="none" stroke="currentColor" stroke-width="4"/><path d="M10 50h19M16 64h13" fill="none" stroke="var(--brand)" stroke-width="4"/></svg>',
  modules: [
    {
      type: "concept-visual",
      title: "卡片停下时，头像停了吗？",
      visualKind: "follow-through",
      example: {
        label: "跟随与重叠动作",
        steps: [
          {
            id: "follow-through__0",
            label: "主体先落，配件紧跟",
            demo: "<div>主体先落，配件紧跟</div>",
            caption:
              "大卡片最重先停稳，轻盈的图标、角标或指针因惯性多走几像素再回正，物理层级一秒就出来了。",
            action: {
              label: "滞后必须极克制，别散架",
              target: "follow-through__1",
            },
          },
          {
            id: "follow-through__1",
            label: "滞后必须极克制，别散架",
            demo: "<div>滞后必须极克制，别散架</div>",
            caption:
              "如果卡片停了半秒，里面的文字才慢悠悠飘进来，整体就会像松散散架的零件，违背惯性直觉。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "主体先落，配件紧跟",
          text: "大卡片最重先停稳，轻盈的图标、角标或指针因惯性多走几像素再回正，物理层级一秒就出来了。",
        },
        {
          title: "滞后必须极克制，别散架",
          text: "如果卡片停了半秒，里面的文字才慢悠悠飘进来，整体就会像松散散架的零件，违背惯性直觉。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "小号提示气泡和需要快速切换的标签页里，过多的内部层次滞后会显得拖沓，直接干脆切换更利落。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["animation", "stagger"],
    },
  ],
  lessonPractice: {
    title:
      "给通知卡片加了跟随动作后，外框早就滑到位停住了，可里面的标题和按钮过了快一秒才慢吞吞漂进来。哪里出了问题？",
    options: [
      {
        id: "tighten-lag",
        label:
          "滞后时间太长让整体显得散架，应该把内部元素的跟随延迟压缩到极短一拍，让它像紧跟着主体的惯性",
        feedback: "对。跟随动作讲究“刚停住就紧跟着落稳”，差几十毫秒刚刚好。",
        correct: true,
      },
      {
        id: "freeze-container",
        label: "把外框的滑入动画也放慢到 2 秒，迁就内部文字，让头像和标题也慢慢滑入",
        feedback: "整体变慢会让界面变得极其迟钝。",
        correct: false,
      },
      {
        id: "reverse-order",
        label: "让按钮先飞进来悬浮在空中，外框最后再追上来",
        feedback: "违背物理因果，零件先停外框再追会让人看晕。",
        correct: false,
      },
    ],
    en: {
      title:
        "After adding follow-through to a notification card, the frame stops in place while its title and button drift in nearly a second later. What went wrong?",
      options: [
        {
          id: "tighten-lag",
          label:
            "The trail delay is far too long, making the card feel detached—tighten it to a tiny fraction of a beat so inner elements settle right behind the frame",
          feedback:
            "Correct. Follow-through should feel like connected inertia, not disconnected parts arriving late.",
          correct: true,
        },
        {
          id: "freeze-container",
          label: "Slow the outer frame down to 2 seconds to match the slow text",
          feedback: "Slowing everything down makes the UI feel sluggish.",
          correct: false,
        },
        {
          id: "reverse-order",
          label: "Have the button fly into empty space first and the card frame chase it afterward",
          feedback: "That breaks physical causality and looks awkward.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "优化这张卡片切换时的内部动效：外框主体先干脆滑到位，里面的图标、标题和辅助标签带一点克制的跟随惯性，依次晚极短一拍自然落稳，不要整块像硬纸板一样死板急刹，也不要晃荡太久。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Refine this card transition with subtle follow-through: let the outer card settle crisply first while its inner icon, title, and badge trail by a tiny fraction of a beat before coming cleanly to rest—layered and tactile without feeling loose.",
    },
  },
  en: {
    quote:
      "When the card slides into place, don't freeze everything like a flat screenshot—let the inner badge and title settle a split beat later with gentle inertia.",
    tagline:
      "Inner or attached elements continuing slightly past the main object's stop before settling cleanly, adding physical depth to motion.",
    desc: "Just like a pendant swinging gently after a car stops, letting an icon, title, and badge trail a tiny beat behind their sliding card makes UI motion feel layered and real. Keep the lag tight—measured in milliseconds—so parts always feel connected.",
    demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><rect x="38" y="20" width="138" height="80" rx="3" fill="var(--border)"/><circle cx="62" cy="60" r="16" fill="var(--brand)"/><path d="M90 52h62M90 69h36" fill="none" stroke="currentColor" stroke-width="4"/><path d="M10 50h19M16 64h13" fill="none" stroke="var(--brand)" stroke-width="4"/></svg>',
    modules: [
      {
        type: "concept-visual",
        title: "Does the avatar stop with the card?",
        visualKind: "follow-through",
        example: {
          label: "Follow-Through",
          steps: [
            {
              id: "follow-through__0",
              label: "Land the frame first",
              demo: "<div>Land the frame first</div>",
              caption: "Let the contents travel a little farther after the frame stops.",
              action: {
                label: "Keep the delay small",
                target: "follow-through__1",
              },
            },
            {
              id: "follow-through__1",
              label: "Keep the delay small",
              demo: "<div>Keep the delay small</div>",
              caption: "The pieces should still feel like one object.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Land the frame first",
            text: "Let the contents travel a little farther after the frame stops.",
          },
          {
            title: "Keep the delay small",
            text: "The pieces should still feel like one object.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Move small tips and frequently switched tabs as a single unit.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["animation", "stagger"],
      },
    ],
    lessonPractice: {
      title:
        "After adding follow-through to a notification card, the frame stops in place while its title and button drift in nearly a second later. What went wrong?",
      options: [
        {
          id: "tighten-lag",
          label:
            "The trail delay is far too long, making the card feel detached—tighten it to a tiny fraction of a beat so inner elements settle right behind the frame",
          feedback:
            "Correct. Follow-through should feel like connected inertia, not disconnected parts arriving late.",
          correct: true,
        },
        {
          id: "freeze-container",
          label: "Slow the outer frame down to 2 seconds to match the slow text",
          feedback: "Slowing everything down makes the UI feel sluggish.",
          correct: false,
        },
        {
          id: "reverse-order",
          label: "Have the button fly into empty space first and the card frame chase it afterward",
          feedback: "That breaks physical causality and looks awkward.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Refine this card transition with subtle follow-through: let the outer card settle crisply first while its inner icon, title, and badge trail by a tiny fraction of a beat before coming cleanly to rest—layered and tactile without feeling loose.",
    },
    learning: {
      assumes:
        "When the card slides into place, don't freeze everything like a flat screenshot—let the inner badge and title settle a split beat later with gentle inertia.",
      outcome:
        "Does the avatar stop with the card? Let the contents travel a little farther after the frame stops.",
    },
    distinctions: [
      {
        targetId: "stagger",
        label: "Stagger",
        text: "{c:stagger} offsets the start times of separate items. Inner or attached elements continuing slightly past the main object's stop before settling cleanly, adding physical depth to motion.",
      },
    ],
  },
});
