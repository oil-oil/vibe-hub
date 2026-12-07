import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "spotlight-stage",
  name: "Spotlight Stage",
  cn: "暗棚聚光灯",
  cat: "外观",
  quote:
    "想给暗色官网的核心产品卡片做那种发布会展台的感觉，正上方打一束很柔和的微光，鼠标移过去光斑还能轻轻跟着走。",
  tagline:
    "在暗色展示舞台上叠加柔和的径向顶部光束或随指针微动的光斑，将视线自然聚焦到核心产品或卡片上的布光手法。",
  desc: "暗色官网首屏、特性展示卡和硬件发布页常在深炭黑底面上方投下一束低饱和径向柔光，并在鼠标移动时用 CSS 变量更新局部高光坐标，营造出影棚展台般的临场感。聚光灯必须保持大半径与低不透明度（通常 8%–18%），避免强光盖过文字对比度，同时在移动端和减少动效模式下退化为静态柔光。",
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
      text: "{c:style-dark-tech} 是整站级别的深色视觉风格；{c:spotlight-stage} 是其中专门用于核心展品区的布光构图技巧，核心在于用光束引导单一视觉焦点。",
    },
    {
      targetId: "hero",
      label: "首屏",
      text: "{c:hero} 指页面最顶部的版块位置与信息结构；{c:spotlight-stage} 是可以放在首屏或关键特性卡片上的暗棚光影表现手法。",
    },
  ],
  learning: {
    assumes: "在科技产品发布页或暗色官网见过卡片上方有柔和顶光、鼠标移过时边缘微亮的效果。",
    outcome:
      "能用低饱和径向柔光和 CSS 变量指针追踪搭建克制的暗棚展示舞台，并做好文字对比度与移动端静态降级。",
  },
  lessonPractice: {
    title:
      "暗色产品页给卡片加了鼠标跟随聚光灯，但光斑太小太刺眼，白字在光斑里几乎看不清，而且移动端手指点不到时整个卡片一片漆黑。应该怎样调整？",
    options: [
      {
        id: "soft-large-radius-fallback",
        label:
          "把光斑改为大半径、低透明度（10%–16%）的柔和冷白/微蓝径向光，并保留默认顶部静光作为触屏与减少动效兜底",
        feedback:
          "对。大半径低不透明度的柔光才能托住氛围而不冲淡白字对比度，默认静态顶光又能保证无鼠标悬停的手机端同样精致。",
        correct: true,
      },
      {
        id: "brighter-white-hotspot",
        label: "把光斑中心提亮到 70% 纯白，再把文字改成灰色以避开亮斑",
        feedback: "强白光斑配灰字只会彻底毁掉可读性，而且强对比亮斑会像手电筒一样晃眼。",
        correct: false,
      },
      {
        id: "auto-sweep-loop",
        label: "在手机端加一个快速左右扫射的探照灯循环动画，让卡片时刻保持高亮",
        feedback:
          "持续快速扫光既干扰阅读又消耗电量，还会触发减少动效用户的视觉不适；静置的柔和顶光更稳重耐看。",
        correct: false,
      },
    ],
    en: {
      title:
        "A dark product showcase adds a cursor-tracking spotlight, but the hotspot is harsh enough to wash out white text, and mobile users see a pitch-black card. How should it be refined?",
      options: [
        {
          id: "soft-large-radius-fallback",
          label:
            "Use a wide, low-opacity (10%–16%) diffused radial glow and keep a default static overhead beam for touch devices and reduced motion",
          feedback:
            "Correct. A wide, restrained glow creates atmosphere without washing out text contrast, and a static overhead beam keeps mobile layouts polished.",
          correct: true,
        },
        {
          id: "brighter-white-hotspot",
          label: "Boost the center hotspot to 70% solid white and switch the text to gray",
          feedback:
            "A glaring white hotspot paired with gray copy destroys readability and feels like a harsh flashlight.",
          correct: false,
        },
        {
          id: "auto-sweep-loop",
          label: "Add a fast looping searchlight sweep on mobile so the card stays brightly lit",
          feedback:
            "Fast looping sweeps distract readers, drain battery, and conflict with reduced-motion preferences; a calm static top glow works far better.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请给暗色产品展示区做一个克制的暗棚聚光灯（Spotlight Stage）：底色用深炭黑（`#090C12`），上方叠一层静态柔光棚 `radial-gradient(ellipse 68% 52% at 50% 0%, rgba(120,165,255,0.16), transparent 72%)`；桌面端监听容器 `pointermove`，只更新 `--mx`、`--my` 两个 CSS 变量驱动一个 `320px` 半径、中心透明度不超过 `0.14` 的柔和跟随光斑（加 `pointer-events: none`），不要触发 React 高频重渲染。移动端和 `prefers-reduced-motion: reduce` 自动关闭指针跟随、保留静态顶光，确保卡片内所有白字对比度清晰。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Build a restrained dark Spotlight Stage for the product showcase: use a deep charcoal canvas (`#090C12`) with a static overhead beam `radial-gradient(ellipse 68% 52% at 50% 0%, rgba(120,165,255,0.16), transparent 72%)`. On desktop pointers, update only `--mx` and `--my` CSS custom properties on `pointermove` to drive a `320px` diffused glow capped at `0.14` opacity (`pointer-events: none`) without React re-renders. Fall back to the static overhead glow on touch devices and under `prefers-reduced-motion: reduce`, keeping white text contrast crisp.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="mat-card mat-spotlight"><div class="mat-spot-stage"><span class="mat-spot-beam" aria-hidden="true"></span><div class="mat-spot-panel"><span class="mat-spot-kicker">STAGE 01</span><b>暗棚聚光展台</b><span class="mat-spot-meta">radial-gradient · 14%</span></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "在舞台上移动鼠标，对比无光黑底、顶部柔光棚与指针跟随聚光",
      visualKind: "spotlight-stage",
      example: {
        label: "暗棚聚光灯与鼠标跟随光斑演示",
        steps: [
          {
            id: "spotlight-stage__overhead",
            label: "顶部柔光棚",
            demo: '<header class="record-header"><strong>顶部径向柔光 · 14% 透明度</strong><span class="record-status is-success">主次立现</span></header><div class="record-content"><div class="record-row"><span>布光效果</span><strong class="is-success">柔和顶光自然把视线收束到中央产品卡，全端零开销</strong></div></div>',
            caption:
              "不依赖鼠标就能成立的经典展台布光：顶部一束大半径低饱和柔光，让黑底瞬间有了空间与焦点。",
            action: {
              label: "开启鼠标跟随聚光",
              target: "spotlight-stage__pointer",
            },
          },
          {
            id: "spotlight-stage__pointer",
            label: "鼠标跟随聚光",
            demo: '<header class="record-header"><strong>Pointer 实时坐标 · --mx / --my</strong><span class="record-status is-success">丝滑跟手</span></header><div class="record-content"><div class="record-row"><span>交互手感</span><strong class="is-success">指针划过卡片时柔光轻缓跟随，离开后平滑淡出</strong></div></div>',
            caption:
              "桌面端通过 pointermove 写入 `--mx` / `--my` CSS 变量，让局部柔光轻巧跟随指针移动，赋予展台触感反馈。",
            action: {
              label: "对照无光扁平黑底",
              target: "spotlight-stage__flat",
            },
          },
          {
            id: "spotlight-stage__flat",
            label: "无光黑底（对照）",
            demo: '<header class="record-header"><strong>纯平深黑底 · 0% 布光</strong><span class="record-status">平淡无焦点</span></header><div class="record-content"><div class="record-row"><span>对比结论</span><strong>缺少光影引导，卡片像贴在黑板上的普通色块</strong></div></div>',
            caption: "完全没有光影层次的纯黑背景显得沉闷平淡，难以在首屏第一眼托出核心展品。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "暗棚聚光灯做得高级而不土的三个要点",
      items: [
        {
          title: "大半径 + 低透明度，绝不做硬边光圈",
          text: "光斑半径宜大（260px–420px），中心透明度控制在 8%–18% 并平滑衰减到 `transparent 70%`；宁可若隐若现，也不要像手电筒直射。",
        },
        {
          title: "用 CSS 变量更新坐标，避免卡顿",
          text: "在 `pointermove` 中直接写 `el.style.setProperty('--mx', ...)` 驱动背景 `radial-gradient`，不触发布局重排，也不必每次移动都走 React 状态重渲染。",
        },
        {
          title: "触屏与减少动效自动退回静态顶光",
          text: "手机端没有悬停指针，默认保留柔和的顶部静态光束即可；遇到 `prefers-reduced-motion: reduce` 时停止光斑追随，画面依然完整好看。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "一屏只打一束主光，别满屏开花",
      text: "聚光灯的价值在于制造“唯一焦点”。如果页面上十个区块各自打着不同颜色的聚光，焦点会立刻抵消，还容易拉低正文 `{c:contrast}`；把舞台留给最核心的 1–2 个产品展区。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["specular-border", "tonal-layering", "style-dark-tech", "hero"],
    },
  ],
  en: {
    quote:
      "I want our dark hero product card to feel like a keynote stage—with a soft overhead spotlight and a subtle glow that follows the cursor.",
    tagline:
      "A dark-stage lighting technique using diffused overhead radial beams or cursor-tracked glows to guide attention toward a focal product or card.",
    desc: "Dark product heroes and feature showcases often cast a wide, low-saturation radial beam from above and update CSS variables on pointer move so a subtle sheen follows the cursor. Keep the glow wide and restrained (8%–18% opacity) to protect text contrast, and fall back to static overhead lighting on touch screens and reduced motion.",
    demo: '<div class="mat-card mat-spotlight"><div class="mat-spot-stage"><span class="mat-spot-beam" aria-hidden="true"></span><div class="mat-spot-panel"><span class="mat-spot-kicker">STAGE 01</span><b>Dark Spotlight</b><span class="mat-spot-meta">radial-gradient · 14%</span></div></div></div>',
    learning: {
      assumes:
        "You have seen dark product launches where a soft top beam or cursor sheen highlights the focal card.",
      outcome:
        "Create restrained overhead and pointer-tracked spotlight stages with CSS custom properties, preserving readability and mobile fallback.",
    },
    distinctions: [
      {
        targetId: "style-dark-tech",
        label: "Dark Tech",
        text: "{c:style-dark-tech} is a site-wide visual style. {c:spotlight-stage} is a focused lighting composition used to spotlight one key showcase area.",
      },
      {
        targetId: "hero",
        label: "Hero",
        text: "{c:hero} refers to the top opening section of a page. {c:spotlight-stage} is a dark-stage lighting technique that can illuminate a hero or any focal feature card.",
      },
    ],
    lessonPractice: {
      title:
        "A dark product showcase adds a cursor-tracking spotlight, but the hotspot is harsh enough to wash out white text, and mobile users see a pitch-black card. How should it be refined?",
      options: [
        {
          id: "soft-large-radius-fallback",
          label:
            "Use a wide, low-opacity (10%–16%) diffused radial glow and keep a default static overhead beam for touch devices and reduced motion",
          feedback:
            "Correct. A wide, restrained glow creates atmosphere without washing out text contrast, and a static overhead beam keeps mobile layouts polished.",
          correct: true,
        },
        {
          id: "brighter-white-hotspot",
          label: "Boost the center hotspot to 70% solid white and switch the text to gray",
          feedback:
            "A glaring white hotspot paired with gray copy destroys readability and feels like a harsh flashlight.",
          correct: false,
        },
        {
          id: "auto-sweep-loop",
          label: "Add a fast looping searchlight sweep on mobile so the card stays brightly lit",
          feedback:
            "Fast looping sweeps distract readers, drain battery, and conflict with reduced-motion preferences; a calm static top glow works far better.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Build a restrained dark Spotlight Stage for the product showcase: use a deep charcoal canvas (`#090C12`) with a static overhead beam `radial-gradient(ellipse 68% 52% at 50% 0%, rgba(120,165,255,0.16), transparent 72%)`. On desktop pointers, update only `--mx` and `--my` CSS custom properties on `pointermove` to drive a `320px` diffused glow capped at `0.14` opacity (`pointer-events: none`) without React re-renders. Fall back to the static overhead glow on touch devices and under `prefers-reduced-motion: reduce`, keeping white text contrast crisp.",
    },
    modules: [
      {
        type: "concept-visual",
        title:
          "Move your pointer across the stage to compare unlit black, overhead beam, and pointer spotlight",
        visualKind: "spotlight-stage",
        example: {
          label: "Dark spotlight stage and cursor glow lab",
          steps: [
            {
              id: "spotlight-stage__overhead",
              label: "Overhead beam",
              demo: '<header class="record-header"><strong>Overhead Radial Beam · 14% Opacity</strong><span class="record-status is-success">Clear focus</span></header><div class="record-content"><div class="record-row"><span>Lighting result</span><strong class="is-success">Soft top illumination draws the eye straight to the hero card</strong></div></div>',
              caption:
                "A timeless studio setup that works without a cursor: a wide, muted overhead radial beam gives dark surfaces immediate depth.",
              action: {
                label: "Enable pointer spotlight",
                target: "spotlight-stage__pointer",
              },
            },
            {
              id: "spotlight-stage__pointer",
              label: "Pointer spotlight",
              demo: '<header class="record-header"><strong>Live Pointer Vars · --mx / --my</strong><span class="record-status is-success">Fluid tracking</span></header><div class="record-content"><div class="record-row"><span>Interaction feel</span><strong class="is-success">A diffused sheen glides under the cursor and fades out cleanly</strong></div></div>',
              caption:
                "Desktop pointers update `--mx` and `--my` CSS custom properties smoothly so the stage reacts with subtle tactile feedback.",
              action: {
                label: "Compare flat unlit black",
                target: "spotlight-stage__flat",
              },
            },
            {
              id: "spotlight-stage__flat",
              label: "Unlit black (control)",
              demo: '<header class="record-header"><strong>Flat Unlit Charcoal · 0% Light</strong><span class="record-status">No focal pull</span></header><div class="record-content"><div class="record-row"><span>Takeaway</span><strong>Without light hierarchy, cards sit flat with no stage presence</strong></div></div>',
              caption:
                "Completely flat dark backgrounds feel lifeless and fail to anchor attention on the primary showcase.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Three keys to a refined spotlight stage",
        items: [
          {
            title: "Keep the glow wide and quiet",
            text: "Use a generous radius (260px–420px) and cap center opacity at 8%–18% fading to `transparent 70%` so it never looks like a harsh flashlight.",
          },
          {
            title: "Drive coordinates through CSS custom properties",
            text: "Write `--mx` and `--my` directly inside `pointermove` instead of triggering React state updates on every pixel of movement.",
          },
          {
            title: "Fall back to static top lighting on touch & reduced motion",
            text: "Touch screens lack hover pointers and reduced-motion users prefer stillness; a default overhead beam keeps the stage looking intentional everywhere.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Spotlight one hero, not every section",
        text: "A spotlight works because it creates contrast against the surrounding dark. Lighting up ten unrelated blocks cancels the focal point and threatens `{c:contrast}`.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["specular-border", "tonal-layering", "style-dark-tech", "hero"],
      },
    ],
  },
});
