import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "scroll-reveal",
  name: "Scroll Reveal",
  cn: "滚动渐显",
  cat: "动画",
  quote:
    "长网页往下滑的时候，下面的功能区块能不能等进到屏幕里再轻轻浮出来，而且看过了就别再反复闪？",
  tagline: "当页面区块首次滚入可见视口阈值时，触发一次克制的淡入与小幅上移的出场动效。",
  desc: "品牌官网的功能介绍、案例网格或评价区常用滚动渐显（通常由 `IntersectionObserver` 监听触发）。与随滚动条逐帧同步的滚动驱动不同，它只需在首次进入视口时播完一次并立即解除观察（`once: true`），避免上下回滚时反复消失闪烁；位移动画应克制在 12–20px 内，且首屏内容绝不能藏在未触发状态里影响首屏可见性。",
  aliases: ["Intersection Reveal", "滚屏渐显", "滚动触发显现", "视口渐显", "On-Scroll Reveal"],
  prerequisites: ["fade", "transition"],
  references: [
    {
      title: "Intersection Observer API 视口相交检测",
      title_en: "Intersection Observer API",
      source: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API",
    },
    {
      title: "Web.dev — 避免影响渲染性能的动画属性",
      title_en: "How to create high-performance CSS animations",
      source: "web.dev",
      url: "https://web.dev/articles/animations-guide",
    },
  ],
  distinctions: [
    {
      targetId: "scroll-driven-animation",
      label: "滚动驱动动画",
      text: "{c:scroll-driven-animation} 把动画进度和滚动条 1:1 绑定，停滚就停在半路、回滚会倒放；{c:scroll-reveal} 只是在滚进视口阈值时按一下播放键，按固定时长播完一次就保持显示。",
    },
    {
      targetId: "fade",
      label: "淡入淡出",
      text: "{c:fade} 是透明度从 0 到 1 的基础视觉变化；{c:scroll-reveal} 强调以“滚入视口”为触发时机，把淡入与轻柔上移组合起来，并管理一次锁定与首屏豁免。",
    },
  ],
  learning: {
    assumes: "浏览过向下滚动时内容块依次轻轻浮现的产品官网。",
    outcome: "能区分一次性视口渐显与反复闪烁的错误实现，并明确位移克制、首屏不隐藏和减少动效降级。",
  },
  lessonPractice: {
    title:
      "官网给每个产品介绍块都加了滚动渐显，但用户稍微往上回看两行，上面的文字块又突然隐藏再重新淡入，读起来非常头晕。应该怎么改？",
    options: [
      {
        id: "lock-once-revealed",
        label: "首次进入视口播完渐显后锁定可见状态并停止监听（once），回滚不再隐藏",
        feedback:
          "对。滚动渐显的目的是首次浏览的节奏引导，已经看过的区块必须稳稳留在页面上，不能随回滚反复消失。",
        correct: true,
      },
      {
        id: "increase-offset",
        label: "把上移距离从 16px 放大到 80px，让重新出现时看起来更明显",
        feedback: "更大的位移只会加剧视觉跳动和晕眩感，而且依然没有解决回滚反复隐藏的问题。",
        correct: false,
      },
      {
        id: "delay-before-show",
        label: "给每个区块增加 800ms 延迟，等用户停下滚轮后再开始显示",
        feedback: "人为延迟会让快速浏览的用户长期面对大片空白，严重损害阅读效率。",
        correct: false,
      },
    ],
    en: {
      title:
        "Every section on a marketing page uses scroll reveal, but scrolling slightly back up hides sections again and replays the fade, making reading disorienting. How should you fix it?",
      options: [
        {
          id: "lock-once-revealed",
          label:
            "Trigger each reveal once on first entry and unobserve so scrolling back keeps it visible",
          feedback:
            "Correct. Scroll reveal guides first-time discovery; once content has appeared, it should stay permanently visible when users scroll back.",
          correct: true,
        },
        {
          id: "increase-offset",
          label: "Increase the upward travel from 16px to 80px so each replay feels more dramatic",
          feedback:
            "Larger travel intensifies visual jumping and still causes content to vanish on scroll-up.",
          correct: false,
        },
        {
          id: "delay-before-show",
          label: "Add an 800ms delay before fading in so it only runs after scrolling stops",
          feedback:
            "Artificial delays leave fast scrollers staring at empty gaps instead of readable content.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请用 `IntersectionObserver` 给首页折叠以下的功能区块加上滚动渐显（scroll reveal）：元素进入视口约 15% 时触发一次 `translateY(16px) -> 0` 加 `opacity: 0 -> 1`（时长 420ms、ease-out），触发后立即 `unobserve` 锁定可见，绝不在上下回滚时重复闪烁。首屏内容保持默认可见不参与隐藏；开启 `prefers-reduced-motion` 时所有区块直接可见。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add scroll reveal to below-the-fold sections using `IntersectionObserver`: when an element crosses ~15% visibility, animate `translateY(16px) -> 0` and `opacity: 0 -> 1` over 420ms with ease-out, then immediately `unobserve` so scrolling back up never re-hides it. Keep above-the-fold hero content immediately visible, and show all sections statically under `prefers-reduced-motion`.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wm-card wm-reveal"><div class="wm-reveal-frame"><div class="wm-reveal-item is-shown"><span class="wm-reveal-dot"></span><b>功能亮点</b><em>✓ once</em></div><div class="wm-reveal-line" aria-hidden="true"><span>视口阈值 15%</span></div><div class="wm-reveal-item is-pending"><span class="wm-reveal-dot"></span><b>客户案例</b><em>↑ 16px</em></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "滚动模拟页面或一键重播，对比“一次锁定”和“反复闪烁”的区别",
      visualKind: "scroll-reveal",
      example: {
        label: "滚动渐显触发与锁定对比",
        steps: [
          {
            id: "scroll-reveal__once",
            label: "仅触发一次（推荐）",
            demo: '<header class="record-header"><strong>视口渐显 · once: true</strong><span class="record-status is-success">回滚不闪烁</span></header><div class="record-content"><div class="record-row"><span>状态行为</span><strong class="is-success">首次越过视口线后浮现并锁定，来回滚动稳固可读</strong></div></div>',
            caption:
              "卡片首次越过视口阈值线时顺滑浮现，随后立刻解除监听，上下回看时内容稳定不跳动。",
            action: {
              label: "对比未锁定的反复闪烁",
              target: "scroll-reveal__repeat",
            },
          },
          {
            id: "scroll-reveal__repeat",
            label: "反复重置（反例）",
            demo: '<header class="record-header"><strong>视口渐显 · 反复重置</strong><span class="record-status is-error">来回跳动</span></header><div class="record-content"><div class="record-row"><span>状态行为</span><strong class="is-error">每次滚出再滚回都清零透明度重播，阅读体验割裂</strong></div></div>',
            caption: "离开视口就重置为透明，会导致用户回看上方段落时整屏反复闪烁，非常干扰阅读。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "克制的滚动渐显看哪三条",
      items: [
        {
          title: "小位移、短时长",
          text: "上移距离控制在 12px 到 20px、时长 350ms 到 500ms 即可；位移太大（如 60px+）会让用户觉得整个页面在上下乱窜。",
        },
        {
          title: "一次锁定（unobserve）",
          text: "元素首次触发渐显后立刻调用 `observer.unobserve(el)`，既消除来回滚动的重复闪烁，也减少浏览器持续计算的监听开销。",
        },
        {
          title: "只用合成层属性",
          text: "始终只改变 `transform` 和 `opacity`，不要用 `margin-top` 或 `top` 做上移，避免滚动过程中触发整页重排掉帧。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "首屏内容绝不要等滚动触发才显示",
      text: "如果给首屏大标题或主图也套上默认 `opacity: 0` 的滚动渐显，脚本未执行前页面会一片空白，直接拖垮 LCP 首屏渲染成绩。另外在 `{c:prefers-reduced-motion}` 下或脚本不可用时，所有区块都必须默认可读。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["scroll-driven-animation", "hero-reveal", "fade", "prefers-reduced-motion"],
    },
  ],
  en: {
    quote:
      "As people scroll down this long landing page, can each feature block gently rise into view once it enters the screen—without blinking again if they scroll back up?",
    tagline:
      "A one-time entrance animation that fades and subtly lifts a section the first time it crosses into the viewport.",
    desc: "Marketing sections, case grids, and testimonials commonly use scroll reveal powered by `IntersectionObserver`. Unlike scroll-driven animations that scrub continuously with scroll position, scroll reveal fires once on entry and immediately unobserves (`once: true`) so scrolling back up never hides content again. Keep travel subtle (12–20px), never hide above-the-fold hero content, and show everything statically under reduced motion.",
    demo: '<div class="wm-card wm-reveal"><div class="wm-reveal-frame"><div class="wm-reveal-item is-shown"><span class="wm-reveal-dot"></span><b>Highlights</b><em>✓ once</em></div><div class="wm-reveal-line" aria-hidden="true"><span>Viewport 15%</span></div><div class="wm-reveal-item is-pending"><span class="wm-reveal-dot"></span><b>Case Studies</b><em>↑ 16px</em></div></div></div>',
    learning: {
      assumes:
        "You have scrolled product landing pages where sections gently appear as they enter view.",
      outcome:
        "Implement one-time viewport reveals with subtle transform/opacity motion while protecting above-the-fold visibility and reduced motion.",
    },
    distinctions: [
      {
        targetId: "scroll-driven-animation",
        label: "Scroll-driven Animation",
        text: "{c:scroll-driven-animation} scrubs progress 1:1 with scroll position, pausing mid-way and reversing upward. {c:scroll-reveal} simply presses play once when an element enters the viewport and stays visible.",
      },
      {
        targetId: "fade",
        label: "Fade",
        text: "{c:fade} is the basic opacity change from 0 to 1. {c:scroll-reveal} specifically coordinates viewport-entry triggering, subtle upward lift, one-time locking, and above-the-fold exemption.",
      },
    ],
    lessonPractice: {
      title:
        "Every section on a marketing page uses scroll reveal, but scrolling slightly back up hides sections again and replays the fade, making reading disorienting. How should you fix it?",
      options: [
        {
          id: "lock-once-revealed",
          label:
            "Trigger each reveal once on first entry and unobserve so scrolling back keeps it visible",
          feedback:
            "Correct. Scroll reveal guides first-time discovery; once content has appeared, it should stay permanently visible when users scroll back.",
          correct: true,
        },
        {
          id: "increase-offset",
          label: "Increase the upward travel from 16px to 80px so each replay feels more dramatic",
          feedback:
            "Larger travel intensifies visual jumping and still causes content to vanish on scroll-up.",
          correct: false,
        },
        {
          id: "delay-before-show",
          label: "Add an 800ms delay before fading in so it only runs after scrolling stops",
          feedback:
            "Artificial delays leave fast scrollers staring at empty gaps instead of readable content.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add scroll reveal to below-the-fold sections using `IntersectionObserver`: when an element crosses ~15% visibility, animate `translateY(16px) -> 0` and `opacity: 0 -> 1` over 420ms with ease-out, then immediately `unobserve` so scrolling back up never re-hides it. Keep above-the-fold hero content immediately visible, and show all sections statically under `prefers-reduced-motion`.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Scroll the mini page or replay to compare one-time lock vs repetitive re-hiding",
        visualKind: "scroll-reveal",
        example: {
          label: "Scroll reveal once-lock vs repeat comparison",
          steps: [
            {
              id: "scroll-reveal__once",
              label: "Reveal once (recommended)",
              demo: '<header class="record-header"><strong>Viewport reveal · once: true</strong><span class="record-status is-success">No re-blinking</span></header><div class="record-content"><div class="record-row"><span>Behavior</span><strong class="is-success">Reveals on first entry and stays locked when scrolling back</strong></div></div>',
              caption:
                "Cards gently enter the first time they cross the viewport line, then stay permanently visible.",
              action: {
                label: "Compare repetitive reset",
                target: "scroll-reveal__repeat",
              },
            },
            {
              id: "scroll-reveal__repeat",
              label: "Reset on exit (anti-pattern)",
              demo: '<header class="record-header"><strong>Viewport reveal · reset</strong><span class="record-status is-error">Blinks repeatedly</span></header><div class="record-content"><div class="record-row"><span>Behavior</span><strong class="is-error">Hides again on scroll-up and replays every time you look back</strong></div></div>',
              caption:
                "Resetting opacity to 0 whenever an item leaves view makes back-and-forth reading feel jumpy.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Three rules for restrained scroll reveal",
        items: [
          {
            title: "Small travel, crisp duration",
            text: "Keep vertical lift around 12–20px and duration around 350–500ms; huge 60px jumps make the page feel unstable.",
          },
          {
            title: "Lock after first reveal",
            text: "Call `observer.unobserve(el)` right after triggering so scrolled-past content stays steady and the browser stops watching already-visible nodes.",
          },
          {
            title: "Stick to compositor properties",
            text: "Animate only `transform` and `opacity` instead of `margin` or `top` so scrolling never triggers layout recalculation.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Never gate above-the-fold content behind scroll reveal",
        text: "Setting initial `opacity: 0` on the hero headline or primary visual delays LCP and flashes a blank screen before JavaScript runs. Always keep initial viewport content visible and bypass motion under `{c:prefers-reduced-motion}`.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["scroll-driven-animation", "hero-reveal", "fade", "prefers-reduced-motion"],
      },
    ],
  },
});
