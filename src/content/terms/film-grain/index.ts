import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "film-grain",
  name: "Film Grain",
  cn: "纸纹与胶片噪点",
  cat: "外观",
  quote: "这个浅米色背景看着太塑料了，像纯色块，能不能加一层很细的纸纹或胶片颗粒质感？",
  tagline:
    "在纯色或渐变表面叠加极低透明度的细微颗粒，消除数字界面塑料感并带来纸张或胶片触感的材质手法。",
  desc: "品牌官网、编辑风卡片或暖色背景上，用 SVG feTurbulence 叠一层 3%–5% 透明度的微噪点，能让平涂色块立刻拥有特种纸或胶片冲印般的温润触感。颗粒只用来托住大面积色底的呼吸感，不能铺在密集表单或小号正文上，透明度超过 12% 就会显得发脏、拖累文字清晰度。",
  aliases: ["纸纹", "胶片噪点", "Paper Grain", "Noise Texture", "胶片微噪点"],
  prerequisites: ["opacity", "contrast"],
  references: [
    {
      title: "SVG feTurbulence 滤镜规范",
      title_en: "feTurbulence — SVG Filter Primitive",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/SVG/Element/feTurbulence",
    },
    {
      title: "使用 CSS 与 SVG 生成细腻噪点纹理",
      title_en: "Grainy Gradients",
      source: "CSS-Tricks",
      url: "https://css-tricks.com/grainy-gradients/",
    },
  ],
  distinctions: [
    {
      targetId: "style-wabisabi",
      label: "侘寂风",
      text: "{c:style-wabisabi} 是涵盖暖灰低饱和配色、大留白与自然肌理的整体设计风格；{c:film-grain} 是其中最常用的一种具体材质技法，也可以单独用于深色科技风或杂志风页面。",
    },
    {
      targetId: "backdrop-blur",
      label: "毛玻璃",
      text: "{c:backdrop-blur} 通过模糊元素背后画面来建立前后层穿透感；{c:film-grain} 是在表面本身叠加微细颗粒纹理，不依赖背后内容，且几乎不增加滚动合成开销。",
    },
  ],
  learning: {
    assumes: "做网页时觉得大面积纯色或渐变背景显得平滑单调、略带电子塑料感。",
    outcome:
      "能用极低透明度的 SVG 微噪点给大面积背景增添纸张或胶片触感，并把控 3%–5% 的克制阈值，避免画面发脏或干扰阅读。",
  },
  lessonPractice: {
    title:
      "官网首屏想用暖米色做出特种纸的触感，但叠加噪点后背景显得发灰发脏，小字也很费眼。问题最可能出在哪里？",
    options: [
      {
        id: "opacity-too-high",
        label: "噪点透明度设得过高（如 18%–25%），且直接覆盖到了正文阅读区",
        feedback:
          "对。纸纹与胶片颗粒的合理区间通常在 3%–6%，只应轻微托住大面积底色；过高透明度会让表面显得脏乱并直接拉低文字清晰度。",
        correct: true,
      },
      {
        id: "svg-not-png",
        label: "使用了 SVG feTurbulence 而不是 4K 超大图贴图，导致分辨率不够",
        feedback:
          "SVG feTurbulence 或平铺小噪点贴图本身非常轻且清晰，画面发脏的核心原因通常是透明度过高或混合模式过重。",
        correct: false,
      },
      {
        id: "missing-animation",
        label: "噪点图层没有做每帧抖动动画，静态纹理在屏幕上一定会显脏",
        feedback:
          "静态微噪点才是最稳妥的做法；高频每帧重绘噪点不仅耗电掉帧，还会让阅读区不断闪烁晃眼。",
        correct: false,
      },
    ],
    en: {
      title:
        "A warm cream hero uses a paper grain overlay, but the surface now looks muddy and small body copy is tiring to read. What is the most likely cause?",
      options: [
        {
          id: "opacity-too-high",
          label:
            "The grain opacity is set too high (such as 18%–25%) and sits over dense body copy",
          feedback:
            "Correct. Restrained paper or film grain usually stays around 3%–6% over large surfaces; pushing opacity higher makes the surface look dirty and hurts legibility.",
          correct: true,
        },
        {
          id: "svg-not-png",
          label: "It used SVG feTurbulence instead of a 4K bitmap texture",
          feedback:
            "SVG feTurbulence or a small tiled noise bitmap is lightweight and crisp; muddiness comes from excessive opacity or harsh blend modes, not SVG resolution.",
          correct: false,
        },
        {
          id: "missing-animation",
          label: "The grain layer is static instead of animating every frame",
          feedback:
            "Static subtle grain is the standard choice; animating noise every frame wastes GPU work and creates distracting visual flicker.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: '请给首页暖纸色背景和品牌封面卡片叠加一层克制的纸纹/胶片微噪点：使用内联 SVG `feTurbulence`（`type="fractalNoise"`、`baseFrequency="0.8"`、`numOctaves="3"`）作为独立伪元素覆盖层，设 `pointer-events: none`，透明度严格控制在浅色模式 `0.035`–`0.05`、深色模式 `0.04`–`0.06`，配合 `mix-blend-mode: multiply`（浅色）或 `soft-light`（深色）。不要给表单输入框、表格和密集小字区域叠加噪点，也不要做帧动画抖动；改完后在浅色、深色与 390px 手机宽度下确认画面温润不发脏。',
    en: {
      title: "You can say this to an AI Agent",
      text: 'Add a restrained paper/film grain overlay to the warm hero surface and editorial cards using an inline SVG `feTurbulence` (`type="fractalNoise"`, `baseFrequency="0.8"`, `numOctaves="3"`) on a `pointer-events: none` pseudo-element. Keep opacity strictly within `0.035`–`0.05` in light mode (`mix-blend-mode: multiply`) and `0.04`–`0.06` in dark mode (`soft-light`). Do not place grain over dense tables, form inputs, or small body copy, and keep the grain static without frame-by-frame animation. Verify legibility in light mode, dark mode, and 390px mobile.',
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="mat-card mat-grain"><div class="mat-grain-split"><div class="mat-grain-half is-flat"><span class="mat-grain-pill">平涂 0%</span><b class="mat-grain-word">平滑色块</b><span class="mat-grain-sub">#F2ECE1</span></div><div class="mat-grain-half is-textured"><span class="mat-grain-noise" aria-hidden="true"></span><span class="mat-grain-pill is-accent">纸纹 4.5%</span><b class="mat-grain-word">特种纸感</b><span class="mat-grain-sub">feTurbulence</span></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "切换纸纹与胶片颗粒，拖动滑块感受 4% 克制与 18% 发脏的边界",
      visualKind: "film-grain",
      example: {
        label: "纸纹与胶片噪点实时调节演示",
        steps: [
          {
            id: "film-grain__paper",
            label: "暖纸微纹",
            demo: '<header class="record-header"><strong>暖纸微纹 · 4.5% 透明度</strong><span class="record-status is-success">温润不抢字</span></header><div class="record-content"><div class="record-row"><span>视觉效果</span><strong class="is-success">消除电子平涂感，保留干净文字对比度</strong></div></div>',
            caption:
              "暖纸底色上叠加约 4.5% 的细颗粒，眼睛几乎不会单独注意到噪点，但整体立刻有了纸张触感。",
            action: {
              label: "切换胶片细颗粒",
              target: "film-grain__film",
            },
          },
          {
            id: "film-grain__film",
            label: "胶片细颗粒",
            demo: '<header class="record-header"><strong>暗色胶片颗粒 · 5.5% 透明度</strong><span class="record-status is-success">渐变防断层</span></header><div class="record-content"><div class="record-row"><span>视觉效果</span><strong class="is-success">缓解深色渐变色带断层，增加暗棚质感</strong></div></div>',
            caption:
              "深色渐变里加 5% 左右的细胶片颗粒，不仅更有氛围，还能自然打散 8-bit 屏幕上的渐变色带。",
            action: {
              label: "关闭噪点对照",
              target: "film-grain__off",
            },
          },
          {
            id: "film-grain__off",
            label: "关闭噪点",
            demo: '<header class="record-header"><strong>纯色平涂 · 0% 噪点</strong><span class="record-status">纯平塑料感</span></header><div class="record-content"><div class="record-row"><span>视觉效果</span><strong>适合数据表格与表单，但在品牌展台略显单薄</strong></div></div>',
            caption:
              "完全不加纹理时界面最干净直接，但大面积暖色或深色氛围区容易显得平滑、缺少材质温度。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "纸纹与胶片噪点怎样用才高级",
      items: [
        {
          title: "宁轻勿重：3%–6% 刚好够用",
          text: "好的微噪点是“关掉后才发现画面变平了”，而不是一眼看到满屏麻点。浅色纸面建议 3.5%–5%，深色渐变建议 4%–6%，超过 12% 就会发灰显脏。",
        },
        {
          title: "优先用轻量静态 SVG 或小 tile，别做逐帧闪烁",
          text: "把 `feTurbulence` 生成的图案平铺在 `pointer-events: none` 的独立覆盖层上，零网络请求也不拦截点击；不要用定时器每帧重绘随机噪点，既耗电又刺眼。",
        },
        {
          title: "只铺在氛围面，远离高频读写区",
          text: "官网首屏、编辑风封面、音乐/海报卡片适合叠加微噪点；数据表格、代码编辑器、复杂表单应保持纯平底色，确保长时间阅读零干扰。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "噪点只是材质收尾，不能拯救失衡的配色",
      text: "如果底色本身发闷、文字 `{c:contrast}` 不够或排版拥挤，加上纸纹只会让页面更脏。先把纯色状态下的留白与字号做干净，再用微噪点做最后 5% 的质感提纯。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["specular-border", "tonal-layering", "style-wabisabi", "backdrop-blur"],
    },
  ],
  en: {
    quote:
      "This warm beige background looks a bit too flat and plastic—can we add a subtle paper grain or fine film texture?",
    tagline:
      "Overlaying ultra-low-opacity micro grain on flat colors or gradients to remove digital plastic flatness and evoke paper or film texture.",
    desc: "Adding a 3%–5% SVG feTurbulence grain layer over warm editorial canvases or dark gradients gives flat surfaces tactile warmth and helps smooth out color banding. Keep grain strictly on atmospheric surfaces rather than dense forms or small copy, because pushing opacity past 12% makes surfaces look muddy and hurts readability.",
    demo: '<div class="mat-card mat-grain"><div class="mat-grain-split"><div class="mat-grain-half is-flat"><span class="mat-grain-pill">Flat 0%</span><b class="mat-grain-word">Smooth Fill</b><span class="mat-grain-sub">#F2ECE1</span></div><div class="mat-grain-half is-textured"><span class="mat-grain-noise" aria-hidden="true"></span><span class="mat-grain-pill is-accent">Grain 4.5%</span><b class="mat-grain-word">Fine Paper</b><span class="mat-grain-sub">feTurbulence</span></div></div></div>',
    learning: {
      assumes:
        "You have noticed large flat fills or gradients looking slightly sterile or banded on screen.",
      outcome:
        "Apply subtle SVG micro grain within a 3%–6% opacity sweet spot on atmospheric surfaces without hurting text legibility.",
    },
    distinctions: [
      {
        targetId: "style-wabisabi",
        label: "Wabi-Sabi",
        text: "{c:style-wabisabi} is a full aesthetic combining muted earth tones, generous whitespace, and organic restraint. {c:film-grain} is a specific surface-texture technique that also works in dark tech or editorial layouts.",
      },
      {
        targetId: "backdrop-blur",
        label: "Backdrop Blur",
        text: "{c:backdrop-blur} blurs whatever sits behind a translucent layer to show depth. {c:film-grain} adds micro-texture directly onto a surface itself with minimal compositing cost.",
      },
    ],
    lessonPractice: {
      title:
        "A warm cream hero uses a paper grain overlay, but the surface now looks muddy and small body copy is tiring to read. What is the most likely cause?",
      options: [
        {
          id: "opacity-too-high",
          label:
            "The grain opacity is set too high (such as 18%–25%) and sits over dense body copy",
          feedback:
            "Correct. Restrained paper or film grain usually stays around 3%–6% over large surfaces; pushing opacity higher makes the surface look dirty and hurts legibility.",
          correct: true,
        },
        {
          id: "svg-not-png",
          label: "It used SVG feTurbulence instead of a 4K bitmap texture",
          feedback:
            "SVG feTurbulence or a small tiled noise bitmap is lightweight and crisp; muddiness comes from excessive opacity or harsh blend modes, not SVG resolution.",
          correct: false,
        },
        {
          id: "missing-animation",
          label: "The grain layer is static instead of animating every frame",
          feedback:
            "Static subtle grain is the standard choice; animating noise every frame wastes GPU work and creates distracting visual flicker.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: 'Add a restrained paper/film grain overlay to the warm hero surface and editorial cards using an inline SVG `feTurbulence` (`type="fractalNoise"`, `baseFrequency="0.8"`, `numOctaves="3"`) on a `pointer-events: none` pseudo-element. Keep opacity strictly within `0.035`–`0.05` in light mode (`mix-blend-mode: multiply`) and `0.04`–`0.06` in dark mode (`soft-light`). Do not place grain over dense tables, form inputs, or small body copy, and keep the grain static without frame-by-frame animation. Verify legibility in light mode, dark mode, and 390px mobile.',
    },
    modules: [
      {
        type: "concept-visual",
        title:
          "Switch paper vs. film grain and scrub opacity to see the 4% sweet spot vs. 18% muddiness",
        visualKind: "film-grain",
        example: {
          label: "Interactive paper and film grain opacity lab",
          steps: [
            {
              id: "film-grain__paper",
              label: "Warm paper",
              demo: '<header class="record-header"><strong>Warm Paper · 4.5% Opacity</strong><span class="record-status is-success">Tactile &amp; clean</span></header><div class="record-content"><div class="record-row"><span>Visual result</span><strong class="is-success">Removes flat digital sheen while keeping copy crisp</strong></div></div>',
              caption:
                "At ~4.5% opacity on warm stock, the texture feels felt rather than seen, giving copy a refined print presence.",
              action: {
                label: "Try fine film grain",
                target: "film-grain__film",
              },
            },
            {
              id: "film-grain__film",
              label: "Fine film",
              demo: '<header class="record-header"><strong>Dark Film Grain · 5.5% Opacity</strong><span class="record-status is-success">Anti-banding</span></header><div class="record-content"><div class="record-row"><span>Visual result</span><strong class="is-success">Breaks up dark gradient banding and adds studio depth</strong></div></div>',
              caption:
                "A ~5.5% fine film layer softens dark gradient transitions and adds subtle analog atmosphere.",
              action: {
                label: "Compare flat (off)",
                target: "film-grain__off",
              },
            },
            {
              id: "film-grain__off",
              label: "Grain off",
              demo: '<header class="record-header"><strong>Flat Fill · 0% Grain</strong><span class="record-status">Plain digital</span></header><div class="record-content"><div class="record-row"><span>Visual result</span><strong>Ideal for tables and forms, slightly flat on brand heroes</strong></div></div>',
              caption:
                "With grain turned off, utility UI stays crisp, while large editorial or dark surfaces can feel slightly sterile.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "How to keep film grain refined",
        items: [
          {
            title: "Stay in the 3%–6% sweet spot",
            text: "Great grain is noticed mostly when you toggle it off. Keep light paper around 3.5%–5% and dark gradients around 4%–6%; pushing past 12% introduces visible grit.",
          },
          {
            title: "Use a static lightweight SVG layer",
            text: "Render `feTurbulence` on a static `pointer-events: none` overlay so clicks pass straight through with zero network fetch. Avoid animating noise every frame.",
          },
          {
            title: "Keep it off dense utility surfaces",
            text: "Use grain on hero backdrops, editorial cards, and showcase panels; keep tables, code editors, and dense forms completely flat for effortless scanning.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Texture polishes hierarchy; it cannot replace it",
        text: "Grain will not rescue weak `{c:contrast}` or cramped layout. Make sure the flat composition already reads cleanly, then add subtle grain as the final 5% tactile finish.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["specular-border", "tonal-layering", "style-wabisabi", "backdrop-blur"],
      },
    ],
  },
});
