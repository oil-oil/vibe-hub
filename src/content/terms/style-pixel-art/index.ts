import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "style-pixel-art",
  name: "Pixel Art",
  cn: "像素复古风",
  cat: "设计风格",
  quote: "想做成老式红白机或掌机游戏那种一格一格的像素画面，边框、按钮和进度条都是像素块。",
  tagline:
    "像素复古风是一种刻意保留离散像素栅格、直角阶梯轮廓、硬切投影与有限复古调色板的界面视觉风格。",
  desc: "常见于独立游戏官网、RPG 习惯养成打卡工具和开发者个人作品集，用统一的像素边框、分格进度条和硬偏移阴影建立鲜明辨识度。只换像素字体却保留大圆角与高斯模糊阴影，两种渲染语言会立刻冲突；而把大段说明正文也强行用小号像素字排版，则会造成明显阅读疲劳。",
  aliases: ["像素风", "8-bit 风格", "复古像素风", "8-bit UI", "Retro Pixel"],
  prerequisites: ["typography", "border-radius", "shadow"],
  references: [
    {
      title: "MDN：CSS image-rendering 图像缩放渲染",
      title_en: "MDN: CSS image-rendering",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/image-rendering",
    },
    {
      title: "MDN：CSS steps() 逐帧步进缓动",
      title_en: "MDN: CSS steps() easing function",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function/steps",
    },
    {
      title: "W3C WCAG 2.2：文本视觉呈现",
      title_en: "W3C WCAG 2.2: Visual Presentation",
      source: "W3C",
      url: "https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html",
    },
  ],
  distinctions: [
    {
      targetId: "style-terminal",
      label: "终端极客风",
      text: "{c:style-terminal} 借用命令行提示符、纯文本日志和闪烁光标营造工程语境；{c:style-pixel-art} 的核心是离散像素栅格、阶梯像素边、分格血条与受限游戏调色板。",
    },
    {
      targetId: "style-y2k",
      label: "Y2K",
      text: "{c:style-y2k} 重现千禧年前后的液态金属、玻璃高光与彩虹渐变；{c:style-pixel-art} 刻意拒绝平滑渐变与抗锯齿柔光，用硬边像素块和离散色阶建立复古质感。",
    },
  ],
  learning: {
    assumes: "见过复古掌机或 8-bit 游戏画面，想在网页里做出风格统一又不妨碍阅读的像素界面。",
    outcome:
      "能检查像素复古风的栅格一致性（无大圆角、无模糊阴影、受限色板与清晰位图缩放），并在长段落正文里主动平衡可读性。",
  },
  lessonPractice: {
    title:
      "你让 AI 把个人作品集做成像素复古风，AI 换了像素字体，但卡片还是大圆角并带着柔化渐变阴影，整页显得很违和。问题出在哪？",
    options: [
      {
        id: "grid-consistency-broken",
        label: "圆角和模糊阴影破坏了像素栅格一致性，应改为直角阶梯边框、硬切阴影和受限色板",
        feedback:
          "对。像素复古风成立的关键在于整套界面共用离散像素栅格，圆角、柔和渐变与模糊阴影都会立刻打破这种统一感。",
        correct: true,
      },
      {
        id: "missing-cli-prompt",
        label: "首屏没有加入黑色命令行窗口、绿色提示符和滚动构建日志，缺少极客终端交互氛围",
        feedback:
          "那是终端极客风的特征。像素复古风表达的是 8-bit/16-bit 游戏化离散栅格，并不依赖命令行提示符。",
        correct: false,
      },
      {
        id: "pixel-font-for-all-copy",
        label: "应该把页面里所有长篇项目介绍和说明正文也全部换成极小号像素字体，强化复古质感",
        feedback:
          "长段落正文使用小号像素字体极易引起阅读疲劳，正确做法是让标题、边框和按钮保持像素感，正文维持清晰易读。",
        correct: false,
      },
    ],
    en: {
      title:
        "You asked the AI to style a portfolio in Pixel Art; it loaded a pixel font, yet kept large rounded cards with soft blur shadows so the page feels mismatched. What is wrong?",
      options: [
        {
          id: "grid-consistency-broken",
          label:
            "Smooth curves and blur shadows break pixel-grid consistency—switch to crisp square borders, hard offset shadows, and a tight palette",
          feedback:
            "Correct. Pixel Art holds together only when borders, shadows, controls, and colors obey the same discrete grid without soft blur or pill radii.",
          correct: true,
        },
        {
          id: "missing-cli-prompt",
          label:
            "The hero is missing a black command-line window, green shell prompt, and scrolling build logs to establish developer authenticity",
          feedback:
            "Those cues belong to Terminal Aesthetic, not Pixel Art, which relies on bitmap grids and game-like stepped graphics.",
          correct: false,
        },
        {
          id: "pixel-font-for-all-copy",
          label:
            "All multi-paragraph project write-ups and body descriptions should also be switched to tiny pixel fonts for stronger nostalgia",
          feedback:
            "Tiny pixel fonts make long paragraphs exhausting to read; frame headings and controls in pixel style while keeping body copy crisp.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "把这个每日任务打卡页做成像素复古风：所有卡片、按钮和进度条使用直角或阶梯像素边框、零模糊硬偏移投影和 4–6 种受限复古配色，图标和位图设置 image-rendering: pixelated，动效用 steps() 步进。较长的任务说明正文保留清晰常规无衬线字体确保易读。改完后检查页面里是否残留了圆角或模糊阴影。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Style this daily quest tracker in Pixel Art: use square or stepped pixel borders, zero-blur hard offset shadows, a tight 4–6 color retro palette, `image-rendering: pixelated` on bitmap icons, and `steps()` transitions. Keep multi-line quest descriptions in a crisp regular sans-serif font so they remain comfortable to read. Afterward audit the page for any leftover rounded corners or soft blur shadows.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="de-pixel-card"><div class="de-pixel-bar"><span>每日任务 · LV.04</span><span class="de-pixel-hp"><i></i><i></i><i></i><i class="empty"></i><i class="empty"></i></span></div><div class="de-pixel-quest"><h3>完成项目首页上线</h3><p>直角边框、零模糊硬投影与分格进度条共同守住像素栅格。</p><span class="de-pixel-btn">完成任务 (+1 格)</span></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "为什么只换像素字体会违和，怎么兼顾长文可读性",
      visualKind: "style-pixel-art",
      example: {
        label: "像素复古风栅格一致性示例",
        steps: [
          {
            id: "style-pixel-art:consistent",
            label: "统一像素栅格",
            demo: '<div class="de-pixel-card"><div class="de-pixel-bar"><span>每日任务 · LV.04</span><span class="de-pixel-hp"><i></i><i></i><i></i><i class="empty"></i><i class="empty"></i></span></div><div class="de-pixel-quest"><h3>完成项目首页上线</h3><p>直角边框、硬偏移投影与分格进度条守住同一像素栅格。</p><span class="de-pixel-btn">完成任务 (+1 格)</span></div></div>',
            caption:
              "直角边框、零模糊硬偏移投影、分格血条和受限调色板共同守住同一套像素栅格，风格一眼成立。",
            action: {
              label: "看反例：混搭圆角虚影",
              target: "style-pixel-art:mixed",
            },
          },
          {
            id: "style-pixel-art:mixed",
            label: "反例：混搭圆角虚影",
            demo: '<div class="de-pixel-card is-mixed"><div class="de-pixel-bar"><span>每日任务 · LV.04</span></div><div class="de-pixel-quest"><h3>完成项目首页上线</h3><p>标题走复古像素，按钮却用胶囊圆角、渐变和模糊阴影。</p><span class="de-pixel-btn">完成任务 (+1 格)</span></div></div>',
            caption:
              "标题走复古像素，按钮却用胶囊圆角、平滑渐变和模糊阴影，两种渲染语言互相打架，画面立刻违和。",
            action: {
              label: "切到长文可读性平衡",
              target: "style-pixel-art:readable",
            },
          },
          {
            id: "style-pixel-art:readable",
            label: "长文可读性平衡",
            demo: '<div class="de-pixel-card"><div class="de-pixel-bar"><span>每日任务 · LV.04</span><span class="de-pixel-hp"><i></i><i></i><i></i><i></i><i class="empty"></i></span></div><div class="de-pixel-quest is-readable-body"><h3>完成项目首页上线</h3><p>标题、边框、按钮和进度条保留像素栅格，较长说明正文切回清晰无衬线字体与舒适行距。</p></div></div>',
            caption:
              "标题、边框、按钮和进度条保留完整像素语言，较长的说明正文切回清晰常规字体，兼顾复古识别与阅读舒适。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "做好像素复古风的三条硬规矩",
      items: [
        {
          title: "所有元素共用离散栅格",
          text: "去掉光滑圆角、柔化渐变和高斯模糊阴影，改用统一像素宽度的直角/阶梯边框（如 `3px` 或 `4px`）与硬偏移阴影（`4px 4px 0`），动效优先使用 `steps()` 逐帧跳变。",
        },
        {
          title: "控制调色板与位图清晰度",
          text: "把颜色收敛在 4–6 种复古高辨识度色阶内；如果页面放了像素图标或精灵图，必须给图片加上 `image-rendering: pixelated`，避免浏览器放大时自动插值变糊。",
        },
        {
          title: "长正文不必强行使用像素字",
          text: "像素字体适合标题、徽章、按钮和短数据；遇到多行说明、中文长段落或表单输入时，回退到清晰的常规字体才能让真实用户愿意读完。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "像素复古风的适用边界",
      text: "它非常适合独立游戏、游戏化打卡、个人作品集与创意专题页，但不适合需要建立权威信任感的医疗、政务、金融或大型企业采购官网。中文在极小字号下像素笔画容易粘连，务必在真实手机屏幕上检查清晰度。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["style-terminal", "style-retro-os", "style-y2k", "style-brutalism"],
    },
  ],
  en: {
    quote:
      "Make the site look like a classic 8-bit handheld game, where every border, button, and health bar is built from crisp pixel blocks.",
    tagline:
      "A retro digital style that intentionally preserves a discrete pixel grid, square or stepped edges, hard offset shadows, and a limited color palette.",
    desc: "Popular for indie game sites, RPG habit trackers, and developer portfolios, where stepped borders, segmented bars, and hard-edge shadows create immediate charm. Loading a pixel font while keeping pill buttons and blur shadows breaks consistency, and forcing long body paragraphs into tiny pixel type causes rapid eye fatigue.",
    demo: '<div class="de-pixel-card"><div class="de-pixel-bar"><span>QUEST LOG · LV.04</span><span class="de-pixel-hp"><i></i><i></i><i></i><i class="empty"></i><i class="empty"></i></span></div><div class="de-pixel-quest"><h3>Ship the landing page</h3><p>Square borders, hard shadows, and segmented bars obey one pixel grid.</p><span class="de-pixel-btn">Complete quest (+1)</span></div></div>',
    learning: {
      assumes:
        "You recognize classic 8-bit game screens and want a cohesive retro pixel web interface that stays comfortable to read.",
      outcome:
        "Audit pixel-grid consistency (no smooth radii or blur shadows, tight palette, pixelated bitmap scaling) while balancing legibility for multi-line body copy.",
    },
    distinctions: [
      {
        targetId: "style-terminal",
        label: "Terminal Aesthetic",
        text: "{c:style-terminal} uses command prompts, text logs, and monospace CLI flows to evoke developer tools; {c:style-pixel-art} centers on discrete bitmap grids, stepped borders, segmented bars, and game-inspired retro palettes.",
      },
      {
        targetId: "style-y2k",
        label: "Y2K",
        text: "{c:style-y2k} revives early-2000s liquid chrome, glossy highlights, and iridescent gradients; {c:style-pixel-art} rejects smooth gradients and soft gloss in favor of crisp hard-edge blocks and limited color steps.",
      },
    ],
    lessonPractice: {
      title:
        "You asked the AI to style a portfolio in Pixel Art; it loaded a pixel font, yet kept large rounded cards with soft blur shadows so the page feels mismatched. What is wrong?",
      options: [
        {
          id: "grid-consistency-broken",
          label:
            "Smooth curves and blur shadows break pixel-grid consistency—switch to crisp square borders, hard offset shadows, and a tight palette",
          feedback:
            "Correct. Pixel Art holds together only when borders, shadows, controls, and colors obey the same discrete grid without soft blur or pill radii.",
          correct: true,
        },
        {
          id: "missing-cli-prompt",
          label:
            "The hero is missing a black command-line window, green shell prompt, and scrolling build logs to establish developer authenticity",
          feedback:
            "Those cues belong to Terminal Aesthetic, not Pixel Art, which relies on bitmap grids and game-like stepped graphics.",
          correct: false,
        },
        {
          id: "pixel-font-for-all-copy",
          label:
            "All multi-paragraph project write-ups and body descriptions should also be switched to tiny pixel fonts for stronger nostalgia",
          feedback:
            "Tiny pixel fonts make long paragraphs exhausting to read; frame headings and controls in pixel style while keeping body copy crisp.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Style this daily quest tracker in Pixel Art: use square or stepped pixel borders, zero-blur hard offset shadows, a tight 4–6 color retro palette, `image-rendering: pixelated` on bitmap icons, and `steps()` transitions. Keep multi-line quest descriptions in a crisp regular sans-serif font so they remain comfortable to read. Afterward audit the page for any leftover rounded corners or soft blur shadows.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Why a pixel font alone feels off—and how to keep copy readable",
        visualKind: "style-pixel-art",
        example: {
          label: "Pixel Art grid consistency sandbox",
          steps: [
            {
              id: "style-pixel-art:consistent",
              label: "Consistent pixel grid",
              demo: '<div class="de-pixel-card"><div class="de-pixel-bar"><span>QUEST LOG · LV.04</span><span class="de-pixel-hp"><i></i><i></i><i></i><i class="empty"></i><i class="empty"></i></span></div><div class="de-pixel-quest"><h3>Ship the landing page</h3><p>Square borders, hard shadows, and segmented bars obey one grid.</p><span class="de-pixel-btn">Complete quest (+1)</span></div></div>',
              caption:
                "Square stepped borders, zero-blur offset shadows, segmented bars, and a tight palette all obey the same pixel grid.",
              action: {
                label: "See mixed curves & blur",
                target: "style-pixel-art:mixed",
              },
            },
            {
              id: "style-pixel-art:mixed",
              label: "Mixed curves & blur",
              demo: '<div class="de-pixel-card is-mixed"><div class="de-pixel-bar"><span>QUEST LOG · LV.04</span></div><div class="de-pixel-quest"><h3>Ship the landing page</h3><p>Pixel headings clash with pill buttons, gradients, and soft blur shadows.</p><span class="de-pixel-btn">Complete quest (+1)</span></div></div>',
              caption:
                "Combining retro pixel headings with pill buttons, smooth gradients, and soft blur shadows breaks visual consistency right away.",
              action: {
                label: "Check readable body balance",
                target: "style-pixel-art:readable",
              },
            },
            {
              id: "style-pixel-art:readable",
              label: "Readable body balance",
              demo: '<div class="de-pixel-card"><div class="de-pixel-bar"><span>QUEST LOG · LV.04</span><span class="de-pixel-hp"><i></i><i></i><i></i><i></i><i class="empty"></i></span></div><div class="de-pixel-quest is-readable-body"><h3>Ship the landing page</h3><p>Keep pixel framing on headings, bars, and buttons while using a clean sans-serif face for longer descriptions.</p></div></div>',
              caption:
                "Keep pixel borders, buttons, and status bars for framing, while switching multi-line descriptions to a crisp regular typeface.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Three rules that make Pixel Art look intentional",
        items: [
          {
            title: "Keep every surface on the same grid",
            text: "Replace smooth border radii, soft gradients, and blur shadows with uniform square or stepped borders (`3px`–`4px`) and crisp offset shadows (`4px 4px 0`). Use `steps()` easing when animating.",
          },
          {
            title: "Restrict the palette and protect sprite sharpness",
            text: "Limit the theme to 4–6 coordinated retro tones and apply `image-rendering: pixelated` on bitmap artwork so browsers never blur sprites when scaling up.",
          },
          {
            title: "Reserve pixel type for display roles",
            text: "Use pixel display fonts for headings, badges, and short stats; fall back to clean regular text for multi-line copy and form inputs so real readers do not tire out.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Where Pixel Art reaches its limit",
        text: "It shines on indie games, gamified trackers, personal portfolios, and creative microsites, but undermines trust on banking, healthcare, government, or enterprise procurement sites. Always verify character legibility at phone widths.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["style-terminal", "style-retro-os", "style-y2k", "style-brutalism"],
      },
    ],
  },
});
