import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "horizontal-scroll",
  name: "Horizontal Scroll",
  cn: "横向滚动",
  cat: "动画",
  quote:
    "这组作品案例卡片不想占太多竖向篇幅，能不能做成横向滑动的画廊轨道，并且每滑一下都自动对齐卡片边缘？",
  tagline:
    "让一组内容沿水平方向滑动浏览，常配合 CSS 吸附对齐（scroll-snap）与进度指示提供顺手体验的交互轨道。",
  desc: "作品集画廊、商品推荐行、影集横条或移动端横向标签栏常采用横向滚动，既节省纵向空间又保留原生的惯性滑动手感。做得顺手的秘诀有三点：给容器加 `scroll-snap-type: x mandatory` 让卡片松手自动贴齐，右侧故意露出下一张卡片的一小截作为可滑动线索，并配桌面端左右切换按钮与进度条（不能只靠触控板横向滑）。",
  aliases: ["Horizontal Gallery", "横向滚动轨道", "水平滚动", "横滑画廊", "Scroll Snap Track"],
  prerequisites: ["overflow", "scrollbar"],
  references: [
    {
      title: "CSS Scroll Snap 横向吸附对齐指南",
      title_en: "CSS scroll snap",
      source: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll_snap",
    },
    {
      title: "CSS scroll-snap-type 属性参考",
      title_en: "CSS scroll-snap-type",
      source: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-snap-type",
    },
  ],
  distinctions: [
    {
      targetId: "carousel",
      label: "轮播图",
      text: "{c:carousel} 通常由脚本接管整页翻动、自动轮播与循环切换；{c:horizontal-scroll} 基于浏览器原生横向滚动与 `scroll-snap`，支持触控板、手指惯性自由滑行且性能开销更低。",
    },
    {
      targetId: "scrollbar",
      label: "滚动条",
      text: "{c:scrollbar} 是指示当前位置并可拖拽的轨道控件；{c:horizontal-scroll} 是让一组卡片沿 X 轴排列并结合露出提示、吸附对齐与左右按钮的完整横滑交互模式。",
    },
  ],
  learning: {
    assumes: "在手机或电脑上横向滑动过作品卡片行或商品推荐条。",
    outcome:
      "能给横向轨道配上 scroll-snap 吸附对齐、露出边缘提示、桌面端左右按钮与细进度条，并避免劫持整页竖向滚轮。",
  },
  lessonPractice: {
    title:
      "桌面端用户反馈网页里的横向案例画廊“根本看不出能往右滑，而且用普通鼠标滚轮滑不动”。最有效的改进组合是什么？",
    options: [
      {
        id: "peek-buttons-and-snap",
        label: "右侧露出下一张卡片边缘，提供明确的左右切换按钮和进度条，并开启 scroll-snap 对齐",
        feedback:
          "对。露出一截卡片提供视觉线索，左右按钮照顾普通鼠标用户，scroll-snap 则保证每次切换和拖动都干净对齐。",
        correct: true,
      },
      {
        id: "hijack-vertical-wheel",
        label: "把整个网页的竖向滚动全部劫持成横向移动，禁止用户向下正常浏览",
        feedback:
          "强行劫持整页竖向滚轮会让用户失去预期控制，且在触控板与不同鼠标间极易出现卡顿和误操作。",
        correct: false,
      },
      {
        id: "hide-overflow-strictly",
        label: "让三张卡片刚好撑满整行不留露边，并彻底隐藏滚动条和按钮保持极简",
        feedback: "如果右侧完全不露边也没有按钮和进度条，用户根本无从发现后面还有更多卡片。",
        correct: false,
      },
    ],
    en: {
      title:
        "Desktop visitors say a horizontal showcase row looks static and is hard to scroll with a standard vertical mouse wheel. What is the best fix?",
      options: [
        {
          id: "peek-buttons-and-snap",
          label:
            "Peek the next card on the right edge, add visible prev/next buttons and a progress bar, and enable scroll-snap",
          feedback:
            "Correct. A peeking edge signals scrollability, prev/next buttons serve mouse-wheel users, and scroll-snap keeps every stop crisp.",
          correct: true,
        },
        {
          id: "hijack-vertical-wheel",
          label:
            "Hijack the entire page's vertical scroll wheel to force horizontal movement everywhere",
          feedback:
            "Global scroll hijacking breaks user expectations and behaves inconsistently across trackpads and stepped mice.",
          correct: false,
        },
        {
          id: "hide-overflow-strictly",
          label:
            "Size three cards to fit the viewport exactly and remove buttons and scrollbars for minimalism",
          feedback:
            "Without a peeking edge, buttons, or progress cue, visitors will never realize more cards exist off-screen.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把这组作品卡片做成原生横向滚动轨道（horizontal scroll）：容器使用 `overflow-x: auto`、`scroll-snap-type: x mandatory` 和 `scroll-padding-inline`，每张卡片加 `scroll-snap-align: start` 并在右侧露出下一张卡片一截作为线索；顶部配一条实时进度条，桌面端配上一张/下一张按钮（使用平滑滚动，`prefers-reduced-motion` 下改为即时定位），不要劫持整页竖向滚动。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Build a native horizontal scroll gallery for these cards using `overflow-x: auto`, `scroll-snap-type: x mandatory`, `scroll-padding-inline`, and `scroll-snap-align: start` on each card while keeping the next card peeking on the right edge. Add a slim top progress bar and desktop prev/next buttons (smooth scroll by default, instant under `prefers-reduced-motion`) without hijacking vertical page scrolling.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wm-card wm-hscroll"><div class="wm-hscroll-bar"><i style="width:58%"></i></div><div class="wm-hscroll-track"><div class="wm-hscroll-card is-peek"></div><div class="wm-hscroll-card is-active"><b>作品 02</b><span>snap: start</span></div><div class="wm-hscroll-card is-peek"></div></div><div class="wm-hscroll-foot"><span>← 拖滑 / 按钮 →</span><em>scroll-snap</em></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "横向拖动或点击左右按钮，对比“吸附对齐”和“自由乱停”的手感差别",
      visualKind: "horizontal-scroll",
      example: {
        label: "横向滚动轨道吸附与自由滚动对照",
        steps: [
          {
            id: "horizontal-scroll__snap",
            label: "开启吸附对齐（推荐）",
            demo: '<header class="record-header"><strong>横向画廊 · scroll-snap-type: x mandatory</strong><span class="record-status is-success">松手自动贴齐</span></header><div class="record-content"><div class="record-row"><span>手感特征</span><strong class="is-success">轻滑即吸附到整张卡片边缘，顶部进度条同步更新</strong></div></div>',
            caption: "开启横向吸附后，无论手指拖拽还是点按钮，卡片总会整齐停在视线焦点位置。",
            action: {
              label: "对比关闭吸附（自由乱停）",
              target: "horizontal-scroll__free",
            },
          },
          {
            id: "horizontal-scroll__free",
            label: "关闭吸附（自由停）",
            demo: '<header class="record-header"><strong>横向画廊 · scroll-snap-type: none</strong><span class="record-status is-error">常停在半张卡</span></header><div class="record-content"><div class="record-row"><span>手感特征</span><strong class="is-error">松手后卡片容易被裁掉一半，需要反复微调对齐</strong></div></div>',
            caption: "关闭吸附时，每次滑动经常停在两张卡片的接缝处，展示画面显得凌乱。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "做好横向滚动轨道的三个要点",
      items: [
        {
          title: "右侧露边给出可滑暗示",
          text: "故意让下一张卡片在容器右缘露出 15%–25%，不用写“可左右滑动”的提示字，用户一眼就能看懂后面还有内容。",
        },
        {
          title: "用 scroll-snap 保证整齐落点",
          text: "容器设 `scroll-snap-type: x mandatory` 与 `scroll-padding-inline`，卡片设 `scroll-snap-align: start`，既有浏览器原生惯性，又能稳稳停在完整卡片上。",
        },
        {
          title: "兼顾触控板、手机与普通鼠标",
          text: "手机和触控板天然支持横滑，但外接滚轮鼠标横滑不便；配一对清晰的上一张/下一张按钮与顶部细进度条，所有设备都顺手。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "谨慎使用全页竖滚劫持成横滚",
      text: "把整页正常的纵向滚动强行劫持成大段横向移动，常常让用户找不到滚动条位置、无法快速跳过，也容易在移动端引发卡顿。局部横滑轨道配合清晰按钮与原生滚动更稳健，并在 `{c:prefers-reduced-motion}` 下把按钮滚动设为即时定位。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["carousel", "marquee", "scrollbar", "prefers-reduced-motion"],
    },
  ],
  en: {
    quote:
      "I want this row of showcase cards to scroll sideways instead of stacking down the page, snapping cleanly to each card edge when I let go.",
    tagline:
      "A horizontal track for browsing a row of cards sideways, paired with CSS scroll-snap alignment, peeking edges, and progress feedback.",
    desc: "Portfolio galleries, product shelves, and media rails use horizontal scrolling to save vertical space while preserving native momentum. Make it effortless by enabling `scroll-snap-type: x mandatory`, letting the next card peek at the right edge as an affordance, and providing prev/next buttons plus a slim progress bar for mouse-wheel users.",
    demo: '<div class="wm-card wm-hscroll"><div class="wm-hscroll-bar"><i style="width:58%"></i></div><div class="wm-hscroll-track"><div class="wm-hscroll-card is-peek"></div><div class="wm-hscroll-card is-active"><b>Shot 02</b><span>snap: start</span></div><div class="wm-hscroll-card is-peek"></div></div><div class="wm-hscroll-foot"><span>← Swipe / Buttons →</span><em>scroll-snap</em></div></div>',
    learning: {
      assumes: "You have swiped sideways through a row of cards or photos on mobile or desktop.",
      outcome:
        "Combine native horizontal scrolling with CSS scroll-snap, edge peeking, progress cues, and accessible prev/next buttons without hijacking vertical scroll.",
    },
    distinctions: [
      {
        targetId: "carousel",
        label: "Carousel",
        text: "{c:carousel} typically relies on scripted slide transitions, paging dots, or auto-advance. {c:horizontal-scroll} leverages native horizontal overflow and CSS `scroll-snap` for natural touch and trackpad momentum.",
      },
      {
        targetId: "scrollbar",
        label: "Scrollbar",
        text: "{c:scrollbar} is the track UI indicating scroll offset. {c:horizontal-scroll} is the full horizontal browsing pattern combining overflow rails, peeking cards, snap alignment, and directional controls.",
      },
    ],
    lessonPractice: {
      title:
        "Desktop visitors say a horizontal showcase row looks static and is hard to scroll with a standard vertical mouse wheel. What is the best fix?",
      options: [
        {
          id: "peek-buttons-and-snap",
          label:
            "Peek the next card on the right edge, add visible prev/next buttons and a progress bar, and enable scroll-snap",
          feedback:
            "Correct. A peeking edge signals scrollability, prev/next buttons serve mouse-wheel users, and scroll-snap keeps every stop crisp.",
          correct: true,
        },
        {
          id: "hijack-vertical-wheel",
          label:
            "Hijack the entire page's vertical scroll wheel to force horizontal movement everywhere",
          feedback:
            "Global scroll hijacking breaks user expectations and behaves inconsistently across trackpads and stepped mice.",
          correct: false,
        },
        {
          id: "hide-overflow-strictly",
          label:
            "Size three cards to fit the viewport exactly and remove buttons and scrollbars for minimalism",
          feedback:
            "Without a peeking edge, buttons, or progress cue, visitors will never realize more cards exist off-screen.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Build a native horizontal scroll gallery for these cards using `overflow-x: auto`, `scroll-snap-type: x mandatory`, `scroll-padding-inline`, and `scroll-snap-align: start` on each card while keeping the next card peeking on the right edge. Add a slim top progress bar and desktop prev/next buttons (smooth scroll by default, instant under `prefers-reduced-motion`) without hijacking vertical page scrolling.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Scroll sideways or use the arrows to compare snap alignment against free stopping",
        visualKind: "horizontal-scroll",
        example: {
          label: "Horizontal scroll snap vs free-scroll comparison",
          steps: [
            {
              id: "horizontal-scroll__snap",
              label: "Snap aligned (recommended)",
              demo: '<header class="record-header"><strong>Horizontal rail · scroll-snap-type: x mandatory</strong><span class="record-status is-success">Crisp alignment</span></header><div class="record-content"><div class="record-row"><span>Feel</span><strong class="is-success">Releases snap cleanly to full cards with synced progress</strong></div></div>',
              caption:
                "With scroll-snap enabled, every swipe or button click lands cleanly on a framed card.",
              action: {
                label: "Compare free scroll (no snap)",
                target: "horizontal-scroll__free",
              },
            },
            {
              id: "horizontal-scroll__free",
              label: "Free scroll (no snap)",
              demo: '<header class="record-header"><strong>Horizontal rail · scroll-snap-type: none</strong><span class="record-status is-error">Stops mid-card</span></header><div class="record-content"><div class="record-row"><span>Feel</span><strong class="is-error">Cards frequently rest half-clipped until manually adjusted</strong></div></div>',
              caption: "Without snap points, gestures often stop halfway across a card boundary.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Three habits for smooth horizontal scrolling",
        items: [
          {
            title: "Let the next card peek",
            text: "Showing 15–25% of the next card at the right edge communicates horizontal scrollability immediately without needing instructional labels.",
          },
          {
            title: "Use CSS scroll-snap for clean stops",
            text: "Pair `scroll-snap-type: x mandatory` and `scroll-padding-inline` on the track with `scroll-snap-align: start` on cards so momentum always settles cleanly.",
          },
          {
            title: "Support mouse wheels with buttons",
            text: "Touchscreens and trackpads swipe effortlessly, while standard mice rely on clear prev/next buttons and a progress indicator.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Avoid hijacking vertical page scrolling",
        text: "Converting vertical mouse wheels into full-page horizontal travel disorients readers and hurts accessibility. Keep horizontal scroll scoped to clear rails and use instant jumps under `{c:prefers-reduced-motion}`.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["carousel", "marquee", "scrollbar", "prefers-reduced-motion"],
      },
    ],
  },
});
