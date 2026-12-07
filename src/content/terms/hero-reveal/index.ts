import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "hero-reveal",
  name: "Hero Reveal",
  cn: "首屏开场动效",
  cat: "动画",
  quote:
    "打开官网首屏的时候，标题、副标题、按钮和展示图能不能有层次地利落出场，又不会让页面白屏卡着？",
  tagline: "在页面打开后的前几百毫秒内，按主次顺序编排首屏核心标题、按钮与主视觉出场的开场动效。",
  desc: "品牌官网或发布页进入首屏时，通过紧凑的出场顺序（通常 0ms 标题即刻可读 → 80ms 副标题 → 160ms CTA 与展示卡）把视线顺畅引向主行动按钮。最关键的工程红线是不阻塞 LCP（最大内容绘制）：主标题和首屏关键图绝不能从 `opacity: 0` 干等几百毫秒再出现，整体开场应在 450ms 左右利落收尾，并在开启减少动效时直接静态呈现。",
  aliases: [
    "Intro Reveal",
    "首屏入场编排",
    "首屏开场动画",
    "Above-the-Fold Reveal",
    "Hero Entrance",
  ],
  prerequisites: ["hero", "stagger"],
  references: [
    {
      title: "web.dev — Largest Contentful Paint (LCP) 核心性能指标",
      title_en: "Largest Contentful Paint (LCP)",
      source: "web.dev",
      url: "https://web.dev/articles/lcp",
    },
    {
      title: "CSS prefers-reduced-motion 媒体查询",
      title_en: "prefers-reduced-motion",
      source: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion",
    },
  ],
  distinctions: [
    {
      targetId: "hero",
      label: "首屏横幅",
      text: "{c:hero} 是网页顶部承载品牌核心价值与主按钮的版块布局；{c:hero-reveal} 是让这个版块内各元素在打开瞬间按优先级出场的动效编排。",
    },
    {
      targetId: "stagger",
      label: "交错入场",
      text: "{c:stagger} 面向结构相同的一组卡片或列表项，按等间距依次出现；{c:hero-reveal} 面向首屏里不同层级的异构元素（标题、说明、按钮、主图），还要额外守住 LCP 不白屏。",
    },
  ],
  learning: {
    assumes: "访问过打开瞬间标题、按钮和展示图依次顺滑落位的产品官网。",
    outcome:
      "能把首屏开场控制在半秒内收尾，保护主标题与主图的 LCP 首帧可见性，并区分优雅编排与拖沓白屏。",
  },
  lessonPractice: {
    title:
      "为了追求“大片感”，官网首屏先播 1.5 秒全屏遮罩动画，再把主标题和主图从 opacity: 0 延迟 600ms 淡入。最直接的后果是什么？",
    options: [
      {
        id: "hurts-lcp-and-bounce",
        label: "拖慢首屏 LCP 渲染并制造白屏感，用户还没看到核心信息就容易关掉页面",
        feedback:
          "对。首屏核心标题和主图应尽快可见，全屏遮罩叠加长延迟会同时伤害首屏加载体验和 LCP 指标。",
        correct: true,
      },
      {
        id: "improves-fps",
        label: "延迟出现可以减少浏览器绘制任务，显著提升页面滚动帧率",
        feedback: "隐藏主标题并不会提升后续滚动帧率，反而让用户白等近两秒才能读到第一句话。",
        correct: false,
      },
      {
        id: "helps-seo",
        label: "更长的开场动画会让搜索引擎认为页面交互更丰富，提高排名",
        feedback: "恰恰相反，LCP 变差属于核心网页指标退步，不利于搜索体验评估。",
        correct: false,
      },
    ],
    en: {
      title:
        "To feel cinematic, a landing page plays a 1.5s full-screen curtain before fading in its hero headline and image from opacity: 0 after a 600ms delay. What is the main consequence?",
      options: [
        {
          id: "hurts-lcp-and-bounce",
          label:
            "It severely delays LCP and creates a blank-screen wait, causing visitors to bounce",
          feedback:
            "Correct. Blocking the main headline and visual behind a curtain and long fade-in hurts both perceived speed and Largest Contentful Paint.",
          correct: true,
        },
        {
          id: "improves-fps",
          label: "Delaying the headline reduces paint work and boosts scroll frame rate later",
          feedback:
            "Hiding the hero does nothing for scroll performance—it only makes visitors wait nearly two seconds to read the first line.",
          correct: false,
        },
        {
          id: "helps-seo",
          label:
            "Longer intro choreography signals richer interactivity and improves search ranking",
          feedback: "The opposite is true: poor LCP degrades Core Web Vitals and user experience.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请给官网首屏加上克制的首屏开场动效（hero reveal）：主标题 0ms 即刻可见不挡 LCP（仅做轻微 8px 上移落位，不要从全透明干等），副标题 +80ms、主 CTA 按钮与展示视觉 +160ms 依次用 `transform` 和 `opacity` 出场，整套动效在 420ms 内利落收尾。禁止加全屏加载遮罩；开启 `prefers-reduced-motion` 时全部静态直接呈现。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Choreograph a restrained hero reveal for the landing page: keep the main headline immediately visible at 0ms so LCP is never blocked (use a subtle 8px settle rather than waiting at opacity 0), bring in the subtitle at +80ms and the CTA plus hero visual at +160ms using `transform` and `opacity` only, finishing within ~420ms. Avoid full-screen splash curtains and render statically under `prefers-reduced-motion`.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wm-card wm-hero"><div class="wm-hero-stage"><div class="wm-hero-h1"><b>极速构建产品界面</b><em>0ms · LCP</em></div><div class="wm-hero-sub"><span>一行文案讲清核心价值</span><em>+80ms</em></div><div class="wm-hero-cta"><span class="wm-hero-btn">立即开始</span><span class="wm-hero-chip">预览</span><em>+160ms</em></div></div><div class="wm-hero-tl" aria-hidden="true"><i class="is-t1"></i><i class="is-t2"></i><i class="is-t3"></i></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "点击重播开场并切换模式，对比 LCP 友好编排与阻塞首屏的差别",
      visualKind: "hero-reveal",
      example: {
        label: "首屏开场动效时序与 LCP 保护对照",
        steps: [
          {
            id: "hero-reveal__lcp-safe",
            label: "LCP 友好编排（推荐）",
            demo: '<header class="record-header"><strong>首屏开场 · 0→80→160ms</strong><span class="record-status is-success">首帧即刻可读</span></header><div class="record-content"><div class="record-row"><span>出场节奏</span><strong class="is-success">主标题 0ms 可见，次级信息 420ms 内利落收尾</strong></div></div>',
            caption: "主标题在 0ms 就已经清晰可见不拖累 LCP，副标题与按钮紧随其后形成顺畅视线流。",
            action: {
              label: "对比阻塞首屏的反例",
              target: "hero-reveal__blocking",
            },
          },
          {
            id: "hero-reveal__blocking",
            label: "阻塞首屏（反例）",
            demo: '<header class="record-header"><strong>全屏遮罩 + 延迟淡入</strong><span class="record-status is-error">白屏拖慢 LCP</span></header><div class="record-content"><div class="record-row"><span>出场节奏</span><strong class="is-error">整屏先黑/白屏等待 700ms 才开始显现核心标题</strong></div></div>',
            caption:
              "把首屏藏在遮罩或长时间 opacity: 0 后面，会让页面看起来加载极慢并直接拖差 LCP。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "首屏开场编排的三个铁律",
      items: [
        {
          title: "0ms 守住 LCP 主角",
          text: "首屏最醒目的 H1 标题或主视觉不要被 `opacity: 0` 长时间锁住。可以直接以可见态轻微位移落位，或只让辅助标签与次级元素做淡入，兼顾仪式感与首帧速度。",
        },
        {
          title: "三层节奏、半秒收尾",
          text: "常见节拍是 0ms（主标题）→ 80ms（副标题）→ 160ms（按钮与配图），整套开场在 400–500ms 内全部落定，刚好接上用户的第一眼扫视。",
        },
        {
          title: "只播一次、不挡点击",
          text: "开场动效期间按钮和导航应保持可点击状态（不要用透明遮罩拦截事件），页面切回或内部路由局部切换时不要反复重演整套开场。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "工具型工作台不必硬套营销页开场",
      text: "营销落地页、发布会专题适合克制的首屏开场；但用户每天高频打开的后台、编辑器或邮件客户端，追求的是“秒开即用”，直接呈现界面反而更专业。开启 `{c:prefers-reduced-motion}` 时必须直接显示最终首屏。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["hero", "stagger", "scroll-reveal", "prefers-reduced-motion"],
    },
  ],
  en: {
    quote:
      "When the homepage opens, can the headline, subtitle, CTA button, and visual arrive in a crisp sequence without leaving a blank screen?",
    tagline:
      "A tightly choreographed opening sequence that brings above-the-fold hero elements into place by priority within the first half-second.",
    desc: "Landing pages use hero reveals to guide attention smoothly from headline (0ms) to subtitle (+80ms) to primary CTA and visual (+160ms). The golden rule is protecting Largest Contentful Paint (LCP): never hide the main headline or hero image at `opacity: 0` behind a long delay or splash curtain. Finish the sequence around 420ms and render statically under reduced motion.",
    demo: '<div class="wm-card wm-hero"><div class="wm-hero-stage"><div class="wm-hero-h1"><b>Ship polished UIs fast</b><em>0ms · LCP</em></div><div class="wm-hero-sub"><span>Clear value in one crisp line</span><em>+80ms</em></div><div class="wm-hero-cta"><span class="wm-hero-btn">Get Started</span><span class="wm-hero-chip">Demo</span><em>+160ms</em></div></div><div class="wm-hero-tl" aria-hidden="true"><i class="is-t1"></i><i class="is-t2"></i><i class="is-t3"></i></div></div>',
    learning: {
      assumes:
        "You have visited product homepages where hero headlines, buttons, and visuals settle in sequence.",
      outcome:
        "Choreograph a sub-500ms hero entrance that protects LCP first-frame visibility and degrades cleanly under reduced motion.",
    },
    distinctions: [
      {
        targetId: "hero",
        label: "Hero",
        text: "{c:hero} is the top above-the-fold section containing the brand headline, CTA, and key visual. {c:hero-reveal} is the opening choreography that brings those distinct layers on screen.",
      },
      {
        targetId: "stagger",
        label: "Stagger",
        text: "{c:stagger} offsets a uniform set of sibling cards by equal intervals. {c:hero-reveal} sequences heterogeneous hero layers (headline, copy, CTA, visual) while keeping LCP unblocked.",
      },
    ],
    lessonPractice: {
      title:
        "To feel cinematic, a landing page plays a 1.5s full-screen curtain before fading in its hero headline and image from opacity: 0 after a 600ms delay. What is the main consequence?",
      options: [
        {
          id: "hurts-lcp-and-bounce",
          label:
            "It severely delays LCP and creates a blank-screen wait, causing visitors to bounce",
          feedback:
            "Correct. Blocking the main headline and visual behind a curtain and long fade-in hurts both perceived speed and Largest Contentful Paint.",
          correct: true,
        },
        {
          id: "improves-fps",
          label: "Delaying the headline reduces paint work and boosts scroll frame rate later",
          feedback:
            "Hiding the hero does nothing for scroll performance—it only makes visitors wait nearly two seconds to read the first line.",
          correct: false,
        },
        {
          id: "helps-seo",
          label:
            "Longer intro choreography signals richer interactivity and improves search ranking",
          feedback: "The opposite is true: poor LCP degrades Core Web Vitals and user experience.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Choreograph a restrained hero reveal for the landing page: keep the main headline immediately visible at 0ms so LCP is never blocked (use a subtle 8px settle rather than waiting at opacity 0), bring in the subtitle at +80ms and the CTA plus hero visual at +160ms using `transform` and `opacity` only, finishing within ~420ms. Avoid full-screen splash curtains and render statically under `prefers-reduced-motion`.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Replay the entrance and compare LCP-safe choreography against a blocking intro",
        visualKind: "hero-reveal",
        example: {
          label: "Hero reveal timing and LCP comparison",
          steps: [
            {
              id: "hero-reveal__lcp-safe",
              label: "LCP-safe (recommended)",
              demo: '<header class="record-header"><strong>Hero reveal · 0→80→160ms</strong><span class="record-status is-success">Readable at 0ms</span></header><div class="record-content"><div class="record-row"><span>Pacing</span><strong class="is-success">Headline visible immediately; full hero settles in ~420ms</strong></div></div>',
              caption:
                "The primary headline is readable at 0ms without blocking LCP, while supporting layers follow smoothly.",
              action: {
                label: "Compare blocking intro",
                target: "hero-reveal__blocking",
              },
            },
            {
              id: "hero-reveal__blocking",
              label: "Blocking intro (anti-pattern)",
              demo: '<header class="record-header"><strong>Splash curtain + delayed fade</strong><span class="record-status is-error">Stalls LCP</span></header><div class="record-content"><div class="record-row"><span>Pacing</span><strong class="is-error">Screen stays empty for 700ms before the headline appears</strong></div></div>',
              caption:
                "Hiding the hero behind a curtain or delayed opacity: 0 makes the site feel slow and hurts LCP.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Three rules for a crisp hero reveal",
        items: [
          {
            title: "Keep the LCP element visible at 0ms",
            text: "Never lock the main H1 or hero visual behind `opacity: 0` for hundreds of milliseconds. Let it paint immediately with a gentle settle while secondary items fade in.",
          },
          {
            title: "Three layers, done under half a second",
            text: "A cadence like 0ms headline → +80ms subtitle → +160ms CTA & visual completes in ~420ms, matching the eye's natural first scan.",
          },
          {
            title: "Never block interaction",
            text: "Keep links and CTA buttons clickable even while settling, and avoid replaying the opening reveal on every minor view switch.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Skip theatrical intros on utility apps",
        text: "Marketing sites benefit from a brief opening cadence, whereas daily tools like editors or dashboards feel sharper when they open instantaneously. Always render statically under `{c:prefers-reduced-motion}`.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["hero", "stagger", "scroll-reveal", "prefers-reduced-motion"],
      },
    ],
  },
});
