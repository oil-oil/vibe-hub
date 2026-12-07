import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "marquee",
  name: "Marquee",
  cn: "无限跑马灯",
  cat: "动画",
  quote:
    "官网底部的合作品牌 Logo 墙和用户好评标签，能不能做成像机场灯带一样无缝循环横向滚动，鼠标放上去还能暂停？",
  tagline: "把一组徽章、Logo 或短卡片首尾无缝衔接并沿单向持续匀速滚动的无限循环条带。",
  desc: '官网客户 Logo 墙、技术栈标签栏或双轨错向评价墙常使用无限跑马灯。工程上应使用 CSS `transform: translateX(-50%)` 配合复制一份轨道内容（副本加 `aria-hidden="true"` 防读屏重复）实现零跳变无缝循环，左右边缘加 `mask-image` 渐变羽化；同时必须支持鼠标悬停/键盘聚焦时暂停，并在 `prefers-reduced-motion` 下停止滚动转为静态换行或可手滑列表。',
  aliases: ["Infinite Marquee", "无缝跑马灯", "无限滚动条带", "Logo 跑马灯", "循环滚动墙"],
  prerequisites: ["animation", "keyframe"],
  references: [
    {
      title: "CSS animation-play-state 控制悬停暂停",
      title_en: "CSS animation-play-state",
      source: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-play-state",
    },
    {
      title: "CSS mask-image 实现边缘渐变羽化",
      title_en: "CSS mask-image",
      source: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-image",
    },
  ],
  distinctions: [
    {
      targetId: "carousel",
      label: "轮播图",
      text: "{c:carousel} 一次聚焦展示一帧或几帧主内容，强调翻页指示器和主动切换；{c:marquee} 以匀速流动的节奏同时展示一排轻量徽章或 Logo，偏重氛围与整体体量感。",
    },
    {
      targetId: "animation",
      label: "动画",
      text: "{c:animation} 是浏览器关键帧动画的基础能力；{c:marquee} 是建立在其上的特定展示模式，需要解决双份轨道无缝衔接、边缘羽化、悬停暂停与无障碍去重。",
    },
  ],
  learning: {
    assumes: "见过官网上持续横向流动的合作客户 Logo 墙。",
    outcome: "能向 AI 讲清无缝衔接原理、边缘渐变羽化、悬停暂停以及防读屏重复和减少动效降级。",
  },
  lessonPractice: {
    title:
      "做官网客户 Logo 跑马灯时，为了无缝衔接复制了一份相同的 Logo 轨道，但屏幕阅读器把每个品牌名念了两遍，且鼠标放上去根本停不下来。怎么修更规范？",
    options: [
      {
        id: "aria-hidden-and-pause",
        label: "给副本轨道加 aria-hidden，并设置悬停与聚焦时自动暂停",
        feedback:
          "对。副本只用于视觉无缝衔接，标记 aria-hidden 能避免读屏重复播报；悬停和键盘聚焦暂停则让用户能从容看清或点击条目。",
        correct: true,
      },
      {
        id: "use-html-marquee-tag",
        label: "删掉 CSS 动画，改回早期的 HTML <marquee> 标签解决所有问题",
        feedback: "<marquee> 早已从 HTML 标准废弃，既不能无缝循环，也很难控制平滑帧率与悬停体验。",
        correct: false,
      },
      {
        id: "speed-up-track",
        label: "把滚动速度加快三倍，让用户扫一眼就过不用停留阅读",
        feedback: "过快的跑马灯会造成视觉疲劳甚至眩晕，反而让品牌 Logo 根本看不清。",
        correct: false,
      },
    ],
    en: {
      title:
        "A seamless logo marquee duplicates its track for looping, causing screen readers to announce every brand twice while hovering fails to pause it. What is the clean fix?",
      options: [
        {
          id: "aria-hidden-and-pause",
          label: "Hide the duplicate track with aria-hidden and pause playback on hover or focus",
          feedback:
            "Correct. The clone is purely visual so aria-hidden prevents duplicate announcements, and pausing on hover/focus keeps items readable and clickable.",
          correct: true,
        },
        {
          id: "use-html-marquee-tag",
          label: "Replace CSS keyframes with the legacy HTML <marquee> element",
          feedback:
            "The HTML <marquee> tag is deprecated, lacks seamless looping, and offers poor frame pacing and accessibility.",
          correct: false,
        },
        {
          id: "speed-up-track",
          label:
            "Triple the scroll speed so visitors glance past instead of trying to read individual logos",
          feedback:
            "High-speed constant movement causes visual strain and makes the logos unreadable.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: '请用纯 CSS 给官网客户 Logo 墙做一个双轨错向的无限跑马灯（marquee）：复制一份轨道（副本加 `aria-hidden="true"`）并用 `transform: translateX(-50%)` 线性匀速循环，左右两端用 `mask-image` 做柔和渐变羽化；鼠标悬停或键盘聚焦时用 `animation-play-state: paused` 自动暂停。开启 `prefers-reduced-motion` 时停止滚动并改为静态居中排列。',
    en: {
      title: "You can say this to an AI Agent",
      text: 'Build a pure-CSS dual-track opposite-direction marquee for the logo wall: duplicate the track with `aria-hidden="true"` on the clone, animate seamlessly via `transform: translateX(-50%)` with linear timing, feather both edges with `mask-image`, and pause via `animation-play-state: paused` on hover and focus-within. Under `prefers-reduced-motion`, stop scrolling and display a static wrapped grid.',
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wm-card wm-marquee"><div class="wm-marquee-mask"><div class="wm-marquee-row is-left"><span><i></i>Linear</span><span><i></i>Vercel</span><span><i></i>Stripe</span><span><i></i>Figma</span></div><div class="wm-marquee-row is-right"><span><i></i>Raycast</span><span><i></i>Notion</span><span><i></i>Arc</span><span><i></i>Framer</span></div></div><div class="wm-marquee-foot"><span>← 错向双轨 →</span><em>hover: pause</em></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "将鼠标移入轨道体验悬停暂停，并切换速度与单/双轨布局",
      visualKind: "marquee",
      example: {
        label: "无限跑马灯悬停暂停与双轨对比",
        steps: [
          {
            id: "marquee__dual",
            label: "双轨错向（推荐）",
            demo: '<header class="record-header"><strong>双轨无限跑马灯 · mask-image</strong><span class="record-status is-success">悬停自动暂停</span></header><div class="record-content"><div class="record-row"><span>视觉与交互</span><strong class="is-success">上下错向流动 + 边缘羽化，移入鼠标立刻定格可读</strong></div></div>',
            caption:
              "两行轻柔错向流动配合左右边缘渐变羽化，既有活力又不抢正文焦点，悬停即可暂停细看。",
            action: {
              label: "切换单轨匀速模式",
              target: "marquee__single",
            },
          },
          {
            id: "marquee__single",
            label: "单轨精简",
            demo: '<header class="record-header"><strong>单轨无限跑马灯 · 1 条轨道</strong><span class="record-status">紧凑省空间</span></header><div class="record-content"><div class="record-row"><span>视觉与交互</span><strong>适合页脚或紧接 Hero 下方的轻量品牌背书带</strong></div></div>',
            caption: "当展示项不超过 8 个或纵向空间紧凑时，单轨跑马灯更克制清爽。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "做出高级感跑马灯的四个关键细节",
      items: [
        {
          title: "双份轨道 + translateX(-50%) 无缝衔接",
          text: '把同一组条目并排渲染两份，等间距拼成一条长轨，线性移动到 `-50%` 瞬间重置回 `0%`，肉眼完全看不出接缝；第二份务必标 `aria-hidden="true"`。',
        },
        {
          title: "左右边缘用 mask-image 羽化",
          text: "不要让徽章在容器边缘生硬地被一刀切掉。用 `linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)` 做透明遮罩，浅色深色背景都能自然融入。",
        },
        {
          title: "速度要慢、悬停必停",
          text: "跑马灯是氛围配角，一圈耗时通常在 20–35 秒左右保持从容匀速；只要鼠标移入或键盘聚焦内部链接，立刻用 `animation-play-state: paused` 停住。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "别把重要说明或价格表塞进跑马灯",
      text: "需要用户逐字对比阅读的参数、条款或定价表绝不适合持续移动。跑马灯只适合 Logo、短标签或装饰性好评墙，且在 `{c:prefers-reduced-motion}` 开启时应停止动画，避免引发前庭不适。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["carousel", "horizontal-scroll", "animation", "prefers-reduced-motion"],
    },
  ],
  en: {
    quote:
      "Can our partner logos and highlight tags glide continuously across the page in a seamless loop, and pause whenever someone hovers over them?",
    tagline:
      "A seamlessly looping horizontal strip that glides badges, logos, or short cards continuously with feathered edges and hover-to-pause.",
    desc: 'Landing pages use marquees for logo walls, tech-stack strips, and dual-track testimonial rows. Animate a duplicated track (`aria-hidden="true"` on the clone) with CSS `transform: translateX(-50%)` for glitch-free looping, feather both sides with `mask-image`, pause on hover and focus-within, and stop motion into a static layout under reduced motion.',
    demo: '<div class="wm-card wm-marquee"><div class="wm-marquee-mask"><div class="wm-marquee-row is-left"><span><i></i>Linear</span><span><i></i>Vercel</span><span><i></i>Stripe</span><span><i></i>Figma</span></div><div class="wm-marquee-row is-right"><span><i></i>Raycast</span><span><i></i>Notion</span><span><i></i>Arc</span><span><i></i>Framer</span></div></div><div class="wm-marquee-foot"><span>← Dual tracks →</span><em>hover: pause</em></div></div>',
    learning: {
      assumes: "You have seen continuously scrolling partner logo strips on SaaS landing pages.",
      outcome:
        "Specify seamless duplicate-track CSS transforms, feathered edge masks, hover/focus pause, and reduced-motion static fallbacks.",
    },
    distinctions: [
      {
        targetId: "carousel",
        label: "Carousel",
        text: "{c:carousel} highlights one or a few slides at a time with explicit previous/next navigation. {c:marquee} glides a continuous ambient stream of compact logos or tags without manual paging.",
      },
      {
        targetId: "animation",
        label: "Animation",
        text: "{c:animation} is the core CSS keyframe capability. {c:marquee} is a specific pattern built on top of it that solves seamless looping, edge masking, hover pause, and screen-reader deduplication.",
      },
    ],
    lessonPractice: {
      title:
        "A seamless logo marquee duplicates its track for looping, causing screen readers to announce every brand twice while hovering fails to pause it. What is the clean fix?",
      options: [
        {
          id: "aria-hidden-and-pause",
          label: "Hide the duplicate track with aria-hidden and pause playback on hover or focus",
          feedback:
            "Correct. The clone is purely visual so aria-hidden prevents duplicate announcements, and pausing on hover/focus keeps items readable and clickable.",
          correct: true,
        },
        {
          id: "use-html-marquee-tag",
          label: "Replace CSS keyframes with the legacy HTML <marquee> element",
          feedback:
            "The HTML <marquee> tag is deprecated, lacks seamless looping, and offers poor frame pacing and accessibility.",
          correct: false,
        },
        {
          id: "speed-up-track",
          label:
            "Triple the scroll speed so visitors glance past instead of trying to read individual logos",
          feedback:
            "High-speed constant movement causes visual strain and makes the logos unreadable.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: 'Build a pure-CSS dual-track opposite-direction marquee for the logo wall: duplicate the track with `aria-hidden="true"` on the clone, animate seamlessly via `transform: translateX(-50%)` with linear timing, feather both edges with `mask-image`, and pause via `animation-play-state: paused` on hover and focus-within. Under `prefers-reduced-motion`, stop scrolling and display a static wrapped grid.',
    },
    modules: [
      {
        type: "concept-visual",
        title: "Hover the strip to pause it, and switch speeds or single vs dual tracks",
        visualKind: "marquee",
        example: {
          label: "Interactive marquee with hover pause and track modes",
          steps: [
            {
              id: "marquee__dual",
              label: "Dual tracks (recommended)",
              demo: '<header class="record-header"><strong>Dual-track marquee · mask-image</strong><span class="record-status is-success">Pauses on hover</span></header><div class="record-content"><div class="record-row"><span>Feel</span><strong class="is-success">Opposite gentle drift with feathered edges and instant hover pause</strong></div></div>',
              caption:
                "Counter-scrolling tracks with feathered edges add quiet energy while pausing immediately on hover.",
              action: {
                label: "Switch to single track",
                target: "marquee__single",
              },
            },
            {
              id: "marquee__single",
              label: "Single track",
              demo: '<header class="record-header"><strong>Single-track marquee · 1 row</strong><span class="record-status">Compact</span></header><div class="record-content"><div class="record-row"><span>Feel</span><strong>Ideal for compact trust bars right below a hero section</strong></div></div>',
              caption:
                "A single row works best when you have fewer items or limited vertical height.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What makes a marquee look refined",
        items: [
          {
            title: "Duplicate track + translateX(-50%)",
            text: 'Render the items twice side-by-side and animate linearly from `0%` to `-50%` for an invisible seam; mark the second copy `aria-hidden="true"` so assistive tech reads each item once.',
          },
          {
            title: "Feather both sides with mask-image",
            text: "Use a transparent-to-black-to-transparent `mask-image` gradient instead of hard clipping so items melt cleanly into both light and dark surfaces.",
          },
          {
            title: "Keep it calm and pausable",
            text: "Aim for a relaxed 20–35s loop duration and always bind `animation-play-state: paused` on hover and focus-within.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Keep critical text and pricing out of marquees",
        text: "Moving targets make detailed comparison frustrating. Reserve marquees for brand logos, short tags, or ambient highlights, and halt looping under `{c:prefers-reduced-motion}`.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["carousel", "horizontal-scroll", "animation", "prefers-reduced-motion"],
      },
    ],
  },
});
