import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "parallax",
  name: "Parallax",
  cn: "视差滚动",
  cat: "动画",
  quote: "做品牌官网首屏的时候，想让背景山景比前面的文字滚得慢一点，滑起来有点前后景层次感。",
  tagline: "页面滚动时让背景层与前景层以不同速度移动，从而营造纵深层次感的动效手法。",
  desc: "品牌官网首屏或活动专题页里，把远景插画设为 0.4 倍速、前景标题保持正常 1 倍速，向下滚动时就会产生远近景深感。视差只适合装饰性视觉层，不能用在正文阅读区或表单里；大幅速差容易引起眩晕且在移动端耗性能，必须在开启减少动效时完全关闭。",
  aliases: ["视差", "视差动效", "Parallax Scrolling", "多层视差"],
  prerequisites: ["scroll-driven-animation", "prefers-reduced-motion"],
  references: [
    {
      title: "使用 CSS 滚动驱动动画实现视差",
      title_en: "Performant Parallaxing",
      source: "Chrome for Developers",
      url: "https://developer.chrome.com/blog/performant-parallaxing",
    },
    {
      title: "视差滚动的可用性边界",
      title_en: "Parallax Scrolling: A Simple, Effective Guide",
      source: "NN/g",
      url: "https://www.nngroup.com/articles/parallax-usability/",
    },
  ],
  distinctions: [
    {
      targetId: "scroll-driven-animation",
      label: "滚动驱动动画",
      text: "{c:scroll-driven-animation} 是把进度条、旋转、缩放等任意动画绑定到滚动进度的通用机制；{c:parallax} 特指通过前后图层滚动速度差营造景深感的视觉手法。",
    },
    {
      targetId: "sticky",
      label: "吸顶",
      text: "{c:sticky} 让导航栏或目录在滚到指定位置后完全停住不动；{c:parallax} 让背景和前景都跟着滚，只是速度一快一慢形成错位层次。",
    },
  ],
  learning: {
    assumes: "在品牌官网或专题页见过背景图片比文字滚得慢的效果。",
    outcome:
      "能把视差限制在合适的视觉层并控制速度差，同时验收性能表现和减少动效降级，避免正文遮挡或晕眩。",
  },
  lessonPractice: {
    title:
      "官网首屏加了背景视差，但在手机端滚动掉帧，而且开启系统“减少动态效果”的用户反馈头晕。哪种改法最合适？",
    options: [
      {
        id: "transform-and-reduce",
        label: "只用 transform 控小幅速差，移动端简化，并在减少动效时关闭视差",
        feedback:
          "对。用 transform 避免每帧重排掉帧，克制速差并在 prefers-reduced-motion 下恢复静态，兼顾层次感与舒适度。",
        correct: true,
      },
      {
        id: "fixed-bg-everywhere",
        label: "把所有背景层都改成 `background-attachment: fixed` 并在每个正文段落都加上视差",
        feedback:
          "fixed 背景在移动浏览器兼容性差且常引发卡顿，把视差扩散到正文区只会更干扰阅读、加重头晕。",
        correct: false,
      },
      {
        id: "faster-speed-diff",
        label: "把背景和文字的相对速度差调得更大，让用户快速划过首屏减少停留时间",
        feedback: "加大前后景反向或大幅速差会直接加剧晕动症和文字遮挡，并不能解决掉帧与不适问题。",
        correct: false,
      },
    ],
    en: {
      title:
        "A homepage hero parallax stutters on mobile and makes reduced-motion users feel dizzy. What is the best fix?",
      options: [
        {
          id: "transform-and-reduce",
          label:
            "Keep subtle transform-based speed offsets, simplify on mobile, and disable under reduced motion",
          feedback:
            "Correct. Transform-based offsets avoid per-frame reflow jank, subtle ratios stay readable, and turning parallax off under prefers-reduced-motion prevents discomfort.",
          correct: true,
        },
        {
          id: "fixed-bg-everywhere",
          label:
            "Switch all backgrounds to `background-attachment: fixed` and extend parallax to body sections",
          feedback:
            "Fixed backgrounds perform poorly on mobile browsers, and putting parallax behind body text worsens readability and motion sickness.",
          correct: false,
        },
        {
          id: "faster-speed-diff",
          label:
            "Increase the speed gap between background and text so users scroll past the hero faster",
          feedback:
            "Larger opposing or high-ratio movement worsens motion sickness and text overlap instead of fixing performance or comfort.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请只给官网首屏的背景插画层加轻微视差滚动：前景文字和按钮保持 1.0x 正常滚速，背景层按约 0.45x 随滚动缓慢位移，用 `transform: translateY()` 实现，不要使用 `background-attachment: fixed`。确保任何滚动位置文字对比度都清晰不被遮挡；在移动端和 prefers-reduced-motion 开启时自动关闭视差恢复静止。改完后测试桌面滚动、手机宽度和减少动效状态。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add subtle parallax only to the hero background illustration: keep foreground headline and CTA at normal 1.0x scroll speed and move the background at roughly 0.45x using `transform: translateY()` instead of `background-attachment: fixed`. Keep text contrast clear throughout the scroll, and disable parallax automatically on mobile or when prefers-reduced-motion is enabled. Verify desktop scroll, mobile layout, and reduced-motion mode afterward.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="mex-card mex-parallax"><div class="mex-px-frame"><div class="mex-px-sky" aria-hidden="true"><span class="mex-px-sun"></span><svg class="mex-px-clouds" viewBox="0 0 280 50" preserveAspectRatio="none"><path d="M24 28h28a7 7 0 0 0-2-13.7A10 10 0 0 0 31 12a8 8 0 0 0-7 16zm168-6h26a6 6 0 0 0-1.5-11.8A9 9 0 0 0 201 9a7 7 0 0 0-9 13z" fill="rgba(255,255,255,0.68)"/></svg></div><svg class="mex-px-far-svg" viewBox="0 0 280 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 80V44L46 18L94 42L148 12L204 38L250 20L280 34V80Z" fill="#5b7fb3" opacity="0.78"/><path d="M148 12L166 26L154 24L148 12ZM46 18L59 29L49 27L46 18Z" fill="#ffffff" opacity="0.58"/></svg><svg class="mex-px-mid-svg" viewBox="0 0 280 68" preserveAspectRatio="none" aria-hidden="true"><path d="M0 68V42L32 26L68 44L114 24L162 46L216 22L280 40V68Z" fill="#235c5c"/><path d="M24 44l5-14 5 14zm14 4l4-12 4 12zm156-2l6-17 6 17zm16 2l5-15 5 15zm22-4l5-14 5 14z" fill="#174447"/></svg><span class="mex-px-tag-far">0.35× 远山</span><div class="mex-px-card"><b>山野徒步指南</b><span>1.0× 前景</span></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "拖动滚动条，对比普通滚动、克制视差和过度视差",
      visualKind: "parallax",
      example: {
        label: "多层视差滚动速度差演示",
        steps: [
          {
            id: "parallax__subtle",
            label: "克制视差",
            demo: '<header class="record-header"><strong>品牌首屏 · 远景 0.4x / 前景 1.0x</strong><span class="record-status is-success">有层次不挡字</span></header><div class="record-content"><div class="record-row"><span>视觉效果</span><strong class="is-success">远山慢滚，前景标题与按钮始终稳妥易读</strong></div></div>',
            caption:
              "背景层以 0.4x 速度缓缓移动，中景 0.7x，前景标题按正常 1.0x 滚动，产生干净的前后景深。",
            action: {
              label: "关闭视差（同速滚动）",
              target: "parallax__flat",
            },
          },
          {
            id: "parallax__flat",
            label: "无视差（同速）",
            demo: '<header class="record-header"><strong>普通滚动 · 所有图层 1.0x</strong><span class="record-status">平面同步</span></header><div class="record-content"><div class="record-row"><span>视觉效果</span><strong>背景和前景黏在一起同速滚动，适合文档与减少动效模式</strong></div></div>',
            caption:
              "所有层以 1.0x 同速移动，没有任何错位刺激；这也是开启减少动效时的标准降级形态。",
            action: {
              label: "看过度视差的反例",
              target: "parallax__excessive",
            },
          },
          {
            id: "parallax__excessive",
            label: "过度视差（反例）",
            demo: '<header class="record-header"><strong>大幅反差速 · 图层互撞</strong><span class="record-status is-error">晃眼且挡正文</span></header><div class="record-content"><div class="record-row"><span>风险后果</span><strong class="is-error">文字与亮色元素重叠失焦，容易引发眩晕不适</strong></div></div>',
            caption:
              "速差过大甚至让装饰元素反向冲进文字区时，页面会显得混乱刺眼，破坏核心信息阅读。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "视差滚动怎样做才稳妥",
      items: [
        {
          title: "只放在氛围区，远离阅读和表单",
          text: "适合官网首屏、故事型产品发布页的过渡视觉区；帮助文档、价格表、表单和后台界面应保持稳定平面，不加视差。",
        },
        {
          title: "用 transform 驱动，别依赖 background-attachment: fixed",
          text: "优先使用 `transform: translateY()` 配合 CSS 滚动时间线或轻量监听，同时给容器设 `overflow: hidden` 避免露边；`background-attachment: fixed` 在不少移动浏览器里会失效或引起严重掉帧。",
        },
        {
          title: "必须响应减少动效设置",
          text: "前后景不同步移动是触发前庭眩晕的典型诱因，在 `@media (prefers-reduced-motion: reduce)` 下应把速差归零，保留完整静态构图。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "视差不能代替清晰的视觉层级",
      text: "如果标题字号、对比度和留白本身没做好，加上视差只会让页面更花。确保静止状态下画面就已经成立，再把克制的视差当成锦上添花，并兼顾 `{c:contrast}` 与 `{c:prefers-reduced-motion}`。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["scroll-driven-animation", "sticky", "contrast", "hero"],
    },
  ],
  en: {
    quote:
      "On our landing page hero, I want the mountain background to scroll slower than the headline in front so it feels layered.",
    tagline:
      "Moving background and foreground layers at different speeds during scrolling to create a sense of depth.",
    desc: "In a brand hero or story-driven showcase, scrolling distant artwork at 0.4x while foreground copy moves at 1.0x adds spatial depth. Restrict parallax to decorative visuals—never behind dense text or forms—avoid `background-attachment: fixed` jank on mobile, and turn it off completely under reduced motion.",
    demo: '<div class="mex-card mex-parallax"><div class="mex-px-frame"><div class="mex-px-sky" aria-hidden="true"><span class="mex-px-sun"></span><svg class="mex-px-clouds" viewBox="0 0 280 50" preserveAspectRatio="none"><path d="M24 28h28a7 7 0 0 0-2-13.7A10 10 0 0 0 31 12a8 8 0 0 0-7 16zm168-6h26a6 6 0 0 0-1.5-11.8A9 9 0 0 0 201 9a7 7 0 0 0-9 13z" fill="rgba(255,255,255,0.68)"/></svg></div><svg class="mex-px-far-svg" viewBox="0 0 280 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 80V44L46 18L94 42L148 12L204 38L250 20L280 34V80Z" fill="#5b7fb3" opacity="0.78"/><path d="M148 12L166 26L154 24L148 12ZM46 18L59 29L49 27L46 18Z" fill="#ffffff" opacity="0.58"/></svg><svg class="mex-px-mid-svg" viewBox="0 0 280 68" preserveAspectRatio="none" aria-hidden="true"><path d="M0 68V42L32 26L68 44L114 24L162 46L216 22L280 40V68Z" fill="#235c5c"/><path d="M24 44l5-14 5 14zm14 4l4-12 4 12zm156-2l6-17 6 17zm16 2l5-15 5 15zm22-4l5-14 5 14z" fill="#174447"/></svg><span class="mex-px-tag-far">0.35x Far</span><div class="mex-px-card"><b>Trail Guide</b><span>1.0x Front</span></div></div></div>',
    learning: {
      assumes:
        "You have seen marketing sites where background artwork scrolls slower than foreground headlines.",
      outcome:
        "Limit parallax to decorative layers with restrained speed ratios, and verify mobile smoothness, text contrast, and reduced-motion fallback.",
    },
    distinctions: [
      {
        targetId: "scroll-driven-animation",
        label: "Scroll-driven Animation",
        text: "{c:scroll-driven-animation} is the general mechanism linking any animated property to scroll position. {c:parallax} specifically uses speed differences across depth layers to create a foreground-background illusion.",
      },
      {
        targetId: "sticky",
        label: "Sticky",
        text: "{c:sticky} pins an element in place once scrolling reaches a threshold. {c:parallax} keeps both background and foreground moving, just at different rates.",
      },
    ],
    lessonPractice: {
      title:
        "A homepage hero parallax stutters on mobile and makes reduced-motion users feel dizzy. What is the best fix?",
      options: [
        {
          id: "transform-and-reduce",
          label:
            "Keep subtle transform-based speed offsets, simplify on mobile, and disable under reduced motion",
          feedback:
            "Correct. Transform-based offsets avoid per-frame reflow jank, subtle ratios stay readable, and turning parallax off under prefers-reduced-motion prevents discomfort.",
          correct: true,
        },
        {
          id: "fixed-bg-everywhere",
          label:
            "Switch all backgrounds to `background-attachment: fixed` and extend parallax to body sections",
          feedback:
            "Fixed backgrounds perform poorly on mobile browsers, and putting parallax behind body text worsens readability and motion sickness.",
          correct: false,
        },
        {
          id: "faster-speed-diff",
          label:
            "Increase the speed gap between background and text so users scroll past the hero faster",
          feedback:
            "Larger opposing or high-ratio movement worsens motion sickness and text overlap instead of fixing performance or comfort.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add subtle parallax only to the hero background illustration: keep foreground headline and CTA at normal 1.0x scroll speed and move the background at roughly 0.45x using `transform: translateY()` instead of `background-attachment: fixed`. Keep text contrast clear throughout the scroll, and disable parallax automatically on mobile or when prefers-reduced-motion is enabled. Verify desktop scroll, mobile layout, and reduced-motion mode afterward.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Scrub the scroll position to compare flat, subtle, and excessive parallax",
        visualKind: "parallax",
        example: {
          label: "Multi-layer parallax speed comparison",
          steps: [
            {
              id: "parallax__subtle",
              label: "Subtle parallax",
              demo: '<header class="record-header"><strong>Hero · Back 0.4x / Front 1.0x</strong><span class="record-status is-success">Depth &amp; readable</span></header><div class="record-content"><div class="record-row"><span>Visual result</span><strong class="is-success">Distant scenery drifts slower while headline stays steady</strong></div></div>',
              caption:
                "Background drifts at 0.4x, midground at 0.7x, and foreground headline scrolls naturally at 1.0x.",
              action: {
                label: "Compare flat scroll (1.0x)",
                target: "parallax__flat",
              },
            },
            {
              id: "parallax__flat",
              label: "No parallax (flat)",
              demo: '<header class="record-header"><strong>Standard scroll · All layers 1.0x</strong><span class="record-status">Flat sync</span></header><div class="record-content"><div class="record-row"><span>Visual result</span><strong>All layers move together—ideal for reading and reduced motion</strong></div></div>',
              caption:
                "Every layer moves together at 1.0x, which is also the standard fallback when reduced motion is enabled.",
              action: {
                label: "See excessive parallax pitfall",
                target: "parallax__excessive",
              },
            },
            {
              id: "parallax__excessive",
              label: "Excessive (pitfall)",
              demo: '<header class="record-header"><strong>Extreme opposing speeds</strong><span class="record-status is-error">Dizzying &amp; blocks copy</span></header><div class="record-content"><div class="record-row"><span>Consequence</span><strong class="is-error">Decor collides with text and triggers motion discomfort</strong></div></div>',
              caption:
                "Aggressive opposing speeds pull bright shapes behind headlines and quickly cause visual fatigue.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "How to keep parallax comfortable and smooth",
        items: [
          {
            title: "Reserve it for showcase areas",
            text: "Use parallax in hero headers or visual story transitions; keep docs, pricing tables, dashboards, and forms completely flat.",
          },
          {
            title: "Use transform instead of background-attachment: fixed",
            text: "Animate `transform: translateY()` inside an `overflow: hidden` container so edges never gap; `background-attachment: fixed` breaks or stutters on many mobile browsers.",
          },
          {
            title: "Disable it for reduced-motion users",
            text: "Differential depth motion is a common trigger for vestibular discomfort; reset offsets to zero inside `@media (prefers-reduced-motion: reduce)`.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Parallax cannot fix weak hierarchy",
        text: "If typography, spacing, and contrast are unclear while static, adding parallax makes the page noisier. Make sure the composition works flat first, and verify `{c:contrast}` and `{c:prefers-reduced-motion}`.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["scroll-driven-animation", "sticky", "contrast", "hero"],
      },
    ],
  },
});
