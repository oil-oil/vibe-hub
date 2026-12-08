import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "spotlight-stage",
  name: "Spotlight Stage",
  cn: "暗棚聚光灯",
  cat: "外观",
  quote:
    "暗色官网放核心产品的地方，能不能像发布会展台那样，上方打一束很柔和的光，鼠标滑过去光晕还能轻轻跟着走？",
  tagline: "在深色背景上打一束柔和的顶光或鼠标跟随光晕，把视线自然带到主角身上的布光做法。",
  desc: "很多科技产品的深色首页都会在炭黑底色上方洒一束淡淡的柔光，鼠标移过卡片时，光晕也会轻轻跟着移动，看起来就像把产品摆在摄影棚的展台上。关键是要克制：光圈大一点、亮度低一点，别刺眼，也别盖过白字；手机端没有鼠标，保留淡淡的静态顶光就很好看。",
  aliases: ["暗棚聚光", "Dark Spotlight", "暗棚聚光灯舞台", "顶部聚光灯", "鼠标聚光"],
  prerequisites: ["dark-mode", "pointer-events"],
  references: [
    {
      title: "CSS radial-gradient 径向渐变",
      title_en: "radial-gradient() — CSS",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/radial-gradient",
    },
    {
      title: "Pointer Events 指针事件规范",
      title_en: "Pointer events — Web APIs",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events",
    },
  ],
  distinctions: [
    {
      targetId: "style-dark-tech",
      label: "暗黑科技风",
      text: "{c:style-dark-tech} 是整套深色视觉风格；{c:spotlight-stage} 是其中专门用来打亮核心产品展区的布光手法。",
    },
    {
      targetId: "hero",
      label: "首屏",
      text: "{c:hero} 指页面最顶部的开场区域；{c:spotlight-stage} 是一种暗棚打光方式，可以用在首屏，也可以用在重点产品卡片上。",
    },
  ],
  learning: {
    assumes: "在科技产品深色官网见过卡片上方有柔和顶光、鼠标移过去微微发亮的效果。",
    outcome: "能向 AI 说清克制的暗棚打光效果，既突出主角，又不影响白字清晰度和手机端观感。",
  },
  lessonPractice: {
    title:
      "暗色产品页给卡片加了鼠标跟随聚光灯，但光斑又小又刺眼，白字在光斑里几乎看不清，而且手机上没鼠标时卡片一片漆黑。怎么改更好？",
    options: [
      {
        id: "soft-large-radius-fallback",
        label: "把光圈放宽、亮度调低到若隐若现，并保留一束默认静态顶光给手机端兜底",
        feedback: "对。大而轻的柔光才能衬托氛围又不影响看字，静态顶光也能让手机端同样有质感。",
        correct: true,
      },
      {
        id: "brighter-white-hotspot",
        label: "把光斑中心调成刺眼的纯白，再把文字改成灰色避开亮斑",
        feedback: "强白光配灰字只会更难看清，看起来也会像手电筒直射一样刺眼。",
        correct: false,
      },
      {
        id: "auto-sweep-loop",
        label: "在手机端加一个快速左右来回扫射的探照灯动画，让卡片一直亮着",
        feedback: "不停乱扫的光线既晃眼又费电，远不如一束安静的柔和顶光耐看。",
        correct: false,
      },
    ],
    en: {
      title:
        "A dark product showcase adds a cursor-tracking spotlight, but the glow is harsh enough to wash out white text, and mobile users see a pitch-black card. How should it be fixed?",
      options: [
        {
          id: "soft-large-radius-fallback",
          label:
            "Make the glow wider and much softer, and keep a default static top light for mobile and reduced motion",
          feedback:
            "Correct. A wide, subtle glow creates atmosphere without hurting readability, and a static top beam keeps mobile polished.",
          correct: true,
        },
        {
          id: "brighter-white-hotspot",
          label: "Boost the center hotspot to bright white and turn the text gray",
          feedback:
            "A harsh white hotspot with gray copy ruins legibility and feels like a flashlight glare.",
          correct: false,
        },
        {
          id: "auto-sweep-loop",
          label: "Add a fast looping searchlight sweep on mobile so the card stays lit",
          feedback:
            "Constant sweeping motion is distracting and drains battery; a calm static top glow works much better.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "给深色产品展示区加上暗棚聚光灯效果：深炭黑背景上方打一束很柔和的淡光，电脑端鼠标移过时让柔光轻轻跟着走，别太亮以免影响白字阅读；手机端和减少动效模式下保留静态顶光即可。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add a subtle dark spotlight stage to the product showcase: place a soft, diffused overhead glow on a deep charcoal background, and let a gentle light follow the cursor on desktop without washing out white text. Keep a calm static top glow on mobile and when reduced motion is enabled.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="mat-card mat-spotlight"><div class="mat-spot-stage"><span class="mat-spot-beam" aria-hidden="true"></span><div class="mat-spot-panel"><b>暗棚聚光展台</b><span class="mat-spot-meta">柔和顶光突出主角</span></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "切一下灯光，感受有无聚光的质感差别",
      visualKind: "spotlight-stage",
      example: {
        label: "暗棚聚光灯效果对比",
        steps: [
          {
            id: "spotlight-stage__overhead",
            label: "顶部聚光灯",
            demo: '<header class="record-header"><strong>顶部柔光</strong><span class="record-status is-success">推荐默认</span></header><div class="record-content"><div class="record-row"><span>效果</span><strong class="is-success">柔和顶光自然把视线带到产品卡，手机电脑都好看</strong></div></div>',
            caption: "不用鼠标也能成立的经典布光：一束淡淡的顶光就能让黑底立刻有空间感。",
            action: {
              label: "试试随鼠标移动",
              target: "spotlight-stage__pointer",
            },
          },
          {
            id: "spotlight-stage__pointer",
            label: "随鼠标移动",
            demo: '<header class="record-header"><strong>鼠标跟随柔光</strong><span class="record-status is-success">轻巧交互</span></header><div class="record-content"><div class="record-row"><span>手感</span><strong class="is-success">鼠标滑过展台时，柔光轻缓跟手，不晃眼</strong></div></div>',
            caption: "电脑端鼠标滑过时柔光轻轻跟着走，给静态展示区多添一点细腻的互动感。",
            action: {
              label: "对比关闭聚光",
              target: "spotlight-stage__flat",
            },
          },
          {
            id: "spotlight-stage__flat",
            label: "关闭聚光",
            demo: '<header class="record-header"><strong>无光纯黑底</strong><span class="record-status">对照</span></header><div class="record-content"><div class="record-row"><span>效果</span><strong>少了光影层次，卡片容易显得沉闷平淡</strong></div></div>',
            caption: "完全没有光影变化的纯黑背景，第一眼很难把视线聚到主角身上。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么打光才显得高级而不土",
      items: [
        {
          title: "光圈要大，亮度要轻",
          text: "聚光灯不是手电筒。把光晕铺宽、透明度压低到若隐若现，既能烘托氛围，又不会把卡片上的白字照得发虚。",
        },
        {
          title: "手机端保留安静的顶光就够了",
          text: "手机上没有鼠标悬停，不需要硬做自动乱扫的动画；默认留一束柔和的顶部静态光，遇到减少动效设置时也保持静止。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "一屏只照一个主角，别到处打光",
      text: "聚光灯好看是因为周围够暗。如果页面上五六个区块各自打着不同颜色的光，焦点就全散了，还容易影响正文 `{c:contrast}`；把舞台留给最核心的产品区就好。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["specular-border", "tonal-layering", "style-dark-tech", "hero"],
    },
  ],
  en: {
    quote:
      "I want our dark product showcase to feel like a keynote stage—with a soft light from above and a gentle glow that follows the cursor.",
    tagline:
      "A dark-stage lighting effect using a soft overhead glow or subtle cursor light to guide attention to the main product.",
    desc: "Dark product heroes often cast a wide, gentle glow from above on a charcoal background and let a soft sheen follow the cursor on desktop. Restraint is everything: keep the light wide and low-contrast so white text stays crisp, and fall back to a calm static top glow on mobile.",
    demo: '<div class="mat-card mat-spotlight"><div class="mat-spot-stage"><span class="mat-spot-beam" aria-hidden="true"></span><div class="mat-spot-panel"><b>Dark Spotlight</b><span class="mat-spot-meta">Soft overhead focus</span></div></div></div>',
    learning: {
      assumes:
        "You have seen dark product pages where a soft top light or cursor glow highlights the main card.",
      outcome:
        "Describe restrained dark-stage lighting to an AI Agent while keeping text readable and mobile layouts clean.",
    },
    distinctions: [
      {
        targetId: "style-dark-tech",
        label: "Dark Tech",
        text: "{c:style-dark-tech} is a site-wide visual style. {c:spotlight-stage} is a focused lighting technique for one key showcase area.",
      },
      {
        targetId: "hero",
        label: "Hero",
        text: "{c:hero} is the opening section at the top of a page. {c:spotlight-stage} is a lighting treatment you can apply to a hero or a featured product card.",
      },
    ],
    lessonPractice: {
      title:
        "A dark product showcase adds a cursor-tracking spotlight, but the glow is harsh enough to wash out white text, and mobile users see a pitch-black card. How should it be fixed?",
      options: [
        {
          id: "soft-large-radius-fallback",
          label:
            "Make the glow wider and much softer, and keep a default static top light for mobile and reduced motion",
          feedback:
            "Correct. A wide, subtle glow creates atmosphere without hurting readability, and a static top beam keeps mobile polished.",
          correct: true,
        },
        {
          id: "brighter-white-hotspot",
          label: "Boost the center hotspot to bright white and turn the text gray",
          feedback:
            "A harsh white hotspot with gray copy ruins legibility and feels like a flashlight glare.",
          correct: false,
        },
        {
          id: "auto-sweep-loop",
          label: "Add a fast looping searchlight sweep on mobile so the card stays lit",
          feedback:
            "Constant sweeping motion is distracting and drains battery; a calm static top glow works much better.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add a subtle dark spotlight stage to the product showcase: place a soft, diffused overhead glow on a deep charcoal background, and let a gentle light follow the cursor on desktop without washing out white text. Keep a calm static top glow on mobile and when reduced motion is enabled.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Toggle the light to compare unlit dark, top glow, and cursor tracking",
        visualKind: "spotlight-stage",
        example: {
          label: "Dark spotlight stage comparison",
          steps: [
            {
              id: "spotlight-stage__overhead",
              label: "Overhead light",
              demo: '<header class="record-header"><strong>Overhead glow</strong><span class="record-status is-success">Best default</span></header><div class="record-content"><div class="record-row"><span>Result</span><strong class="is-success">Soft top light draws focus naturally on desktop and mobile</strong></div></div>',
              caption:
                "A soft overhead beam gives a dark surface instant depth without needing a cursor.",
              action: {
                label: "Try cursor follow",
                target: "spotlight-stage__pointer",
              },
            },
            {
              id: "spotlight-stage__pointer",
              label: "Follow cursor",
              demo: '<header class="record-header"><strong>Cursor glow</strong><span class="record-status is-success">Subtle feel</span></header><div class="record-content"><div class="record-row"><span>Result</span><strong class="is-success">A diffused sheen glides softly under the pointer</strong></div></div>',
              caption:
                "Move your pointer across the dark stage to feel the restrained light follow along.",
              action: {
                label: "Compare unlit dark",
                target: "spotlight-stage__flat",
              },
            },
            {
              id: "spotlight-stage__flat",
              label: "Light off",
              demo: '<header class="record-header"><strong>Unlit charcoal</strong><span class="record-status">Control</span></header><div class="record-content"><div class="record-row"><span>Result</span><strong>Without light hierarchy, the card sits flat</strong></div></div>',
              caption: "A flat dark background lacks depth and fails to pull the eye to the card.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Two keys to keeping it refined",
        items: [
          {
            title: "Keep the light wide and quiet",
            text: "A spotlight should feel like soft studio light, not a flashlight. Spread it wide and keep opacity low so white copy stays crisp.",
          },
          {
            title: "Use a calm top glow on mobile",
            text: "Touch screens have no hover pointer, and reduced-motion users prefer stillness; a gentle static top beam looks finished everywhere.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Light one hero, not every section",
        text: "A spotlight works because the rest of the page stays dark. Lighting up several sections at once cancels the focal point and hurts `{c:contrast}`.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["specular-border", "tonal-layering", "style-dark-tech", "hero"],
      },
    ],
  },
});
