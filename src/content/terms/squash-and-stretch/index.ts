import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "squash-and-stretch",
  name: "Squash and Stretch",
  cn: "挤压与拉伸",
  cat: "动画",
  aliases: ["挤压拉伸", "形变动效", "弹性形变"],
  prerequisites: ["animation", "spring"],
  quote:
    "小球落地和按钮按下别像块死铁板硬邦邦挪位置，让它落地瞬间轻微压扁、弹起时微微拉长，立刻就有重量和弹性。",
  tagline:
    "物体在加速、撞击或按压瞬间轻微拉长或压扁、同时保持视觉体积不变，借此赋予界面重量与弹性的经典动效原则。",
  desc: "这是迪士尼动画 12 法则里的第一条，放在现代 UI 里同样管用：点赞爱心弹出时略微拉长再回稳、切换开关滑动时轻轻拉伸、图标落地时轻微压扁回弹。做到“看起来活、不显廉价卡通”的关键只有两件事：幅度必须极其克制（通常只有几个百分点），而且压扁时宽度同步略增、拉长时宽度同步略收，视觉体积守恒才像真实材质。",
  distinctions: [
    {
      targetId: "spring",
      label: "弹簧物理",
      text: "{c:spring} 管的是移动速度怎么加速减速与回弹；{c:squash-and-stretch} 管的是物体自身的形状在运动和受力瞬间怎么微微形变。",
    },
  ],
  learning: {
    assumes: "觉得自己做的图标跳动或按钮反馈很僵硬，像一块没有生命的木头在平移。",
    outcome: "知道在点击、落地和弹出瞬间加入克制的体积守恒形变，同时避免把带文字的容器拉变形。",
  },
  references: [
    {
      title: "The Illusion of Life: Disney Animation (12 Principles)",
      title_en: "The Illusion of Life: Disney Animation (12 Principles)",
      source: "Frank Thomas & Ollie Johnston",
      url: "https://en.wikipedia.org/wiki/Twelve_basic_principles_of_animation",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><circle cx="100" cy="41" r="24" fill="var(--brand)"/><ellipse cx="100" cy="94" rx="48" ry="12"/></svg>',
  modules: [
    {
      type: "concept-visual",
      title: "落地的一刻，球怎么变形？",
      visualKind: "squash-and-stretch",
      example: {
        label: "挤压与拉伸",
        steps: [
          {
            id: "squash-and-stretch__0",
            label: "守住体积感，一头压扁另一头略胀",
            demo: "<div>守住体积感，一头压扁另一头略胀</div>",
            caption:
              "只把高度压矮而宽度不动，物体会显得凭空变小；压扁同时微微变宽，眼睛立刻相信它是软弹的实体。",
            action: {
              label: "只给图标和图形用，绝不拉歪文字",
              target: "squash-and-stretch__1",
            },
          },
          {
            id: "squash-and-stretch__1",
            label: "只给图标和图形用，绝不拉歪文字",
            demo: "<div>只给图标和图形用，绝不拉歪文字</div>",
            caption:
              "把按钮里的文字或正经商务卡片拉成橡皮泥会非常廉价；留给点赞、球体、徽章和趣味微交互最出彩。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "守住体积感，一头压扁另一头略胀",
          text: "只把高度压矮而宽度不动，物体会显得凭空变小；压扁同时微微变宽，眼睛立刻相信它是软弹的实体。",
        },
        {
          title: "只给图标和图形用，绝不拉歪文字",
          text: "把按钮里的文字或正经商务卡片拉成橡皮泥会非常廉价；留给点赞、球体、徽章和趣味微交互最出彩。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "财务、医疗和严肃企业后台里应大幅克制或不用形变动画，保持沉稳直接的位移与透明度过渡即可。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["animation", "spring"],
    },
  ],
  lessonPractice: {
    title:
      "给一个包含文字标题的长方形卡片加上了强烈的挤压拉伸动画，导致每次悬停上面的文字都被拉高拉扁。怎么改合适？",
    options: [
      {
        id: "limit-to-icon",
        label: "取消整张文字卡片的形变，只把极克制的弹性形变留给卡片里的小图标或点赞徽章",
        feedback: "对。文字容器保持端正清晰，弹性形变留给纯图形元素才能既有活力又不掉价。",
        correct: true,
      },
      {
        id: "exaggerate-more",
        label: "把形变幅度再加大一倍，让文字跳动更明显，让整张卡片一起弹起",
        feedback: "文字被拉扯变形会严重伤害可读性与专业质感。",
        correct: false,
      },
      {
        id: "slow-to-3s",
        label: "把动画拉长到 3 秒慢放",
        feedback: "慢放变形的文字只会让界面显得又卡又奇怪。",
        correct: false,
      },
    ],
    en: {
      title:
        "Applying strong squash-and-stretch to a whole text card distorts the headlines on every hover. How should you fix it?",
      options: [
        {
          id: "limit-to-icon",
          label:
            "Keep the text card crisp and unwarped, reserving subtle squash-and-stretch strictly for small graphic marks or icons",
          feedback:
            "Correct. Keep readable typography undistorted and save playful deformation for pure graphic accents.",
          correct: true,
        },
        {
          id: "exaggerate-more",
          label: "Double the deformation so the bounce feels even stronger",
          feedback: "Warped typography immediately looks amateurish and hard to read.",
          correct: false,
        },
        {
          id: "slow-to-3s",
          label: "Slow the stretch down to 3 seconds",
          feedback: "Slow-motion distorted text feels sluggish rather than responsive.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "给这个点赞图标和弹出徽章加上克制的挤压与拉伸反馈：按下瞬间轻微压扁、松开弹起时顺着运动方向微微拉长再自然回正，幅度收轻保持弹性但不夸张；只作用于图形图标，不要把旁边的文字也拉变形。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add subtle squash and stretch to this icon feedback: compress slightly on press, stretch gently along the launch axis on release, and settle back cleanly while preserving visual volume. Apply it only to the graphic mark—never distort readable text.",
    },
  },
  en: {
    quote:
      "Make the bouncing icon feel alive instead of stiff—let it flatten slightly on impact and stretch gently as it springs back up.",
    tagline:
      "Slightly compressing an object on impact and stretching it along its motion path while keeping visual volume constant to give animation weight and life.",
    desc: "The first of Disney's classic principles works wonders in UI micro-interactions like likes, toggles, and playful badges. Keep deformation subtle and volume-preserving, and apply it only to graphic marks—never warp readable text cards.",
    demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><circle cx="100" cy="41" r="24" fill="var(--brand)"/><ellipse cx="100" cy="94" rx="48" ry="12"/></svg>',
    modules: [
      {
        type: "concept-visual",
        title: "What happens when the ball lands?",
        visualKind: "squash-and-stretch",
        example: {
          label: "Squash and Stretch",
          steps: [
            {
              id: "squash-and-stretch__0",
              label: "Keep the volume",
              demo: "<div>Keep the volume</div>",
              caption: "Widen the ball as it flattens and narrow it as it stretches.",
              action: {
                label: "Choose a flexible subject",
                target: "squash-and-stretch__1",
              },
            },
            {
              id: "squash-and-stretch__1",
              label: "Choose a flexible subject",
              demo: "<div>Choose a flexible subject</div>",
              caption: "Use the effect on a badge or shape while keeping text readable.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Keep the volume",
            text: "Widen the ball as it flattens and narrow it as it stretches.",
          },
          {
            title: "Choose a flexible subject",
            text: "Use the effect on a badge or shape while keeping text readable.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Use simple movement or fades in serious financial and medical tools.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["animation", "spring"],
      },
    ],
    lessonPractice: {
      title:
        "Applying strong squash-and-stretch to a whole text card distorts the headlines on every hover. How should you fix it?",
      options: [
        {
          id: "limit-to-icon",
          label:
            "Keep the text card crisp and unwarped, reserving subtle squash-and-stretch strictly for small graphic marks or icons",
          feedback:
            "Correct. Keep readable typography undistorted and save playful deformation for pure graphic accents.",
          correct: true,
        },
        {
          id: "exaggerate-more",
          label: "Double the deformation so the bounce feels even stronger",
          feedback: "Warped typography immediately looks amateurish and hard to read.",
          correct: false,
        },
        {
          id: "slow-to-3s",
          label: "Slow the stretch down to 3 seconds",
          feedback: "Slow-motion distorted text feels sluggish rather than responsive.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add subtle squash and stretch to this icon feedback: compress slightly on press, stretch gently along the launch axis on release, and settle back cleanly while preserving visual volume. Apply it only to the graphic mark—never distort readable text.",
    },
    learning: {
      assumes:
        "Make the bouncing icon feel alive instead of stiff—let it flatten slightly on impact and stretch gently as it springs back up.",
      outcome:
        "What happens when the ball lands? Widen the ball as it flattens and narrow it as it stretches.",
    },
    distinctions: [
      {
        targetId: "spring",
        label: "Spring",
        text: "{c:spring} controls how movement settles. Slightly compressing an object on impact and stretching it along its motion path while keeping visual volume constant to give animation weight and life.",
      },
    ],
  },
});
