import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "style-cyberpunk",
  name: "Cyberpunk",
  cn: "赛博朋克",
  cat: "设计风格",
  quote: "想做成未来科幻游戏那种页面，深黑底色配青色和玫红霓虹发光，卡片带斜切角和状态条。",
  tagline:
    "赛博朋克是一种用深暗底色、高饱和霓虹强调色、斜切几何边角与抬头显示（HUD）元素营造未来科幻氛围的网页视觉风格。",
  desc: "适合科幻游戏官网、电竞赛事、音乐演出与创意科技活动专题页，用斜切边框、技术编号和克制的霓虹光束建立强辨识度。如果把大段正文也加上霓虹外发光或全屏铺满故障闪烁，文字会立刻刺眼发糊，在工具后台和长文阅读场景里更会明显拖慢操作。",
  aliases: ["赛博风", "霓虹科幻风", "Cyberpunk UI", "Neon HUD"],
  prerequisites: ["dark-mode", "contrast", "visual-hierarchy"],
  references: [
    {
      title: "W3C WCAG 2.2：最小文本对比度",
      title_en: "W3C WCAG 2.2: Contrast (Minimum)",
      source: "W3C",
      url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
    },
    {
      title: "MDN：CSS clip-path 裁切路径",
      title_en: "MDN: CSS clip-path",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/clip-path",
    },
    {
      title: "MDN：prefers-reduced-motion 媒体查询",
      title_en: "MDN: prefers-reduced-motion",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion",
    },
  ],
  distinctions: [
    {
      targetId: "style-dark-tech",
      label: "深色界面",
      text: "{c:style-dark-tech} 用冷静分层灰度与克制状态色支持长时间专注操作；{c:style-cyberpunk} 以斜切边角、HUD 仪表语境和高饱和霓虹光效强化科幻情绪，更偏向活动与娱乐展示。",
    },
    {
      targetId: "style-terminal",
      label: "终端极客风",
      text: "{c:style-terminal} 模仿命令行提示符、纯文本日志与等宽输入输出；{c:style-cyberpunk} 依靠高对比霓虹色块、斜切面板与发光主按钮构建未来视觉舞台，不局限于命令行语境。",
    },
  ],
  learning: {
    assumes: "见过深色背景页面，想做出有辨识度的科幻霓虹视觉而不让文字难以阅读。",
    outcome:
      "能把霓虹发光和斜切骨架收束在焦点边框、主按钮与 HUD 状态栏上，同时保住中性浅灰白正文的清晰对比度，并区分它与冷静深色界面的适用场景。",
  },
  lessonPractice: {
    title:
      "你让 AI 把科幻电竞赛事专题页改成赛博朋克风格，结果整页赛程说明和正文都带着青色外发光，看几秒就很刺眼。怎么改最合适？",
    options: [
      {
        id: "restrict-neon-to-accents",
        label: "去掉正文发光改用清晰浅灰白，把霓虹光效只留在斜切边框、状态标和主按钮",
        feedback:
          "对。赛博朋克成立靠的是深底骨架加受控霓虹聚焦；正文不发光才能保证对比度和长时间可读性。",
        correct: true,
      },
      {
        id: "switch-to-white-bg",
        label: "把页面背景改成纯白同时保留霓虹青和品红荧光文字，用来降低深色画面的压迫感",
        feedback:
          "浅底配高饱和荧光字对比度更低、更刺眼，还会直接破坏赛博朋克依赖深暗底色建立的光学反差。",
        correct: false,
      },
      {
        id: "strip-all-cyber-traits",
        label: "把斜切边角、HUD 状态条和全部霓虹色一起删掉，改成全中性灰黑圆角卡片布局",
        feedback:
          "删掉所有斜切几何、HUD 语境与霓虹强调后就变成了冷静的深色界面，虽然好读，但丢掉了赛博朋克识别度。",
        correct: false,
      },
    ],
    en: {
      title:
        "You asked the AI to style an esports tournament page in Cyberpunk, and it added cyan outer glow to all schedule copy and paragraphs, causing instant eye strain. What is the best fix?",
      options: [
        {
          id: "restrict-neon-to-accents",
          label:
            "Remove text glow with clean light-gray body copy, keeping neon on bevel frames, tags, and the main CTA",
          feedback:
            "Correct. Cyberpunk works when dark structure holds controlled neon accents while body text stays crisp and unblurred.",
          correct: true,
        },
        {
          id: "switch-to-white-bg",
          label:
            "Switch the page background to bright white while keeping neon cyan and magenta glowing text to lighten the mood",
          feedback:
            "Fluorescent neon text on white has even worse contrast and breaks the high-contrast night atmosphere Cyberpunk depends on.",
          correct: false,
        },
        {
          id: "strip-all-cyber-traits",
          label:
            "Remove chamfered corners, HUD readouts, and all neon colors, replacing everything with neutral charcoal rounded cards",
          feedback:
            "Stripping every geometric cue and neon accent turns the page into calm Dark UI, losing the Cyberpunk identity altogether.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "把电竞赛事专题页做成赛博朋克风格：深炭黑底色配斜切几何主卡和顶部 HUD 状态条，用高饱和霓虹青突出主按钮和卡片焦点边，品红只标直播或紧急状态；所有正文和赛程说明用干净浅灰白且不加文字发光。如果有扫描线或闪烁动效，遵守 prefers-reduced-motion 减少动效设置。改完后检查手机端按钮与文字对比度。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Style the esports event landing page in Cyberpunk: use a deep charcoal base, chamfered hero panel, and a top HUD status bar, reserve neon cyan for the primary CTA and focal border, and use magenta only for live status tags. Keep all body text and schedules in crisp off-white with zero text glow, and respect prefers-reduced-motion for any scanline or flicker animation. Check contrast and readability on mobile afterward.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="de-cyber-card"><div class="de-cyber-hud"><b>SECTOR-09 // HUD</b><span class="de-cyber-status">直播中 · 第 4 轮</span></div><div class="de-cyber-panel"><h3>霓虹巡回赛总决赛</h3><p>斜切边角与受控霓虹聚焦主行动，正文保持清晰浅白无发光。</p><div class="de-cyber-actions"><span class="de-cyber-cta">进入主舞台</span><span class="de-cyber-sec">查看赛程</span></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "赛博朋克怎样兼顾霓虹气场与文字可读性",
      visualKind: "style-cyberpunk",
      example: {
        label: "赛博朋克霓虹边界对照",
        steps: [
          {
            id: "style-cyberpunk:controlled",
            label: "受控霓虹 + HUD 骨架",
            demo: '<div class="de-cyber-card"><div class="de-cyber-hud"><b>SECTOR-09 // HUD</b><span class="de-cyber-status">直播中 · 第 4 轮</span></div><div class="de-cyber-panel"><h3>霓虹巡回赛总决赛</h3><p>十六支战队今晚进入主舞台，正文保持清晰浅白不发光。</p><div class="de-cyber-actions"><span class="de-cyber-cta">进入主舞台</span><span class="de-cyber-sec">查看赛程</span></div></div></div>',
            caption:
              "霓虹青只用来突出斜切边框和主按钮，品红只标记状态，正文坚持用干净浅灰白且不加发光，既有科幻气场又好读。",
            action: {
              label: "看反例：正文全加发光",
              target: "style-cyberpunk:glare",
            },
          },
          {
            id: "style-cyberpunk:glare",
            label: "反例：正文全发光",
            demo: '<div class="de-cyber-card is-glare"><div class="de-cyber-hud"><b>SECTOR-09 // HUD</b><span class="de-cyber-status">直播中 · 第 4 轮</span></div><div class="de-cyber-panel"><h3>霓虹巡回赛总决赛</h3><p>正文和标题全叠青红发光，字形发糊刺眼，主按钮反而被淹没。</p></div></div>',
            caption:
              "给标题和说明正文都叠上多层霓虹外发光，字形边缘会发糊刺眼，读者反而找不到主按钮。",
            action: {
              label: "对比：冷静深色界面",
              target: "style-cyberpunk:calm",
            },
          },
          {
            id: "style-cyberpunk:calm",
            label: "对比：冷静深色界面",
            demo: '<div class="de-cyber-card is-calm"><div class="de-cyber-hud"><b>NOVA // CONSOLE</b><span class="de-cyber-status">状态正常</span></div><div class="de-cyber-panel"><h3>深色界面（Dark UI）</h3><p>去掉斜切角、HUD 读数与霓虹发光后，回到分层灰度的冷静工具感。</p></div></div>',
            caption:
              "去掉斜切角、HUD 状态条和霓虹强调后，就回到了冷静克制的深色界面——更适合日常工具，但不再是赛博朋克。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "赛博朋克成立的三个视觉支点",
      items: [
        {
          title: "高反差深底配单主色霓虹",
          text: "底色保持深炭或蓝黑，每次只选一种高饱和主霓虹（如电光青）承担主按钮和焦点线，第二种色（如品红或酸黄）仅用于状态告警或徽章，避免五彩斑斓。",
        },
        {
          title: "斜切角与 HUD 信息骨架",
          text: "用 `clip-path` 斜切边角、细网格线、等宽编号（如 `SECTOR-09`）和状态指示条撑起未来感，即使不开强发光也能一眼认出风格。",
        },
        {
          title: "正文与动效守住可访问性底线",
          text: "正文和列表文字不用发光阴影；扫描线、故障抖动等特效保持低频或可关闭，并响应 `prefers-reduced-motion`。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "不要把赛博朋克当成所有深色网站的默认皮肤",
      text: "财务、医疗、文档、办公协作与日常 SaaS 后台需要稳定低刺激的阅读环境，应选深色界面（Dark UI）而非赛博朋克。高频闪烁或大面积强发光不仅导致视觉疲劳，也会触发部分用户的光敏不适。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["style-dark-tech", "style-terminal", "style-y2k", "prefers-reduced-motion"],
    },
  ],
  en: {
    quote:
      "Make it look like a futuristic sci-fi game site—deep black background with glowing cyan and magenta accents, angled corners, and HUD status bars.",
    tagline:
      "A futuristic visual style combining dark high-contrast surfaces, controlled neon accents, chamfered geometry, and HUD-like technical readouts.",
    desc: "Fits sci-fi game launches, esports events, music shows, and creative hackathons where angled frames, technical indices, and restrained neon beams create instant atmosphere. Adding neon text-shadow to paragraphs or constant glitch flicker ruins legibility and makes everyday productivity tools tiring to use.",
    demo: '<div class="de-cyber-card"><div class="de-cyber-hud"><b>SECTOR-09 // HUD</b><span class="de-cyber-status">LIVE · ROUND 04</span></div><div class="de-cyber-panel"><h3>Neon Circuit Finals</h3><p>Chamfered frames and controlled neon focus the CTA while body text stays crisp.</p><div class="de-cyber-actions"><span class="de-cyber-cta">Enter arena</span><span class="de-cyber-sec">View bracket</span></div></div></div>',
    learning: {
      assumes:
        "You have seen dark websites and want a distinct neon sci-fi direction without making text painful to read.",
      outcome:
        "Confine neon glow and chamfered HUD cues to focal borders, status badges, and primary actions while keeping neutral off-white body copy readable and distinct from calm Dark UI.",
    },
    distinctions: [
      {
        targetId: "style-dark-tech",
        label: "Dark UI",
        text: "{c:style-dark-tech} uses layered neutral grays and restrained signals for sustained focus in daily tools; {c:style-cyberpunk} uses chamfered frames, HUD readouts, and high-saturation neon for dramatic sci-fi atmosphere.",
      },
      {
        targetId: "style-terminal",
        label: "Terminal Aesthetic",
        text: "{c:style-terminal} borrows command prompts, plain logs, and monospace CLI flows; {c:style-cyberpunk} builds a high-contrast neon stage with angled panels and glowing focal actions beyond command-line tools.",
      },
    ],
    lessonPractice: {
      title:
        "You asked the AI to style an esports tournament page in Cyberpunk, and it added cyan outer glow to all schedule copy and paragraphs, causing instant eye strain. What is the best fix?",
      options: [
        {
          id: "restrict-neon-to-accents",
          label:
            "Remove text glow with clean light-gray body copy, keeping neon on bevel frames, tags, and the main CTA",
          feedback:
            "Correct. Cyberpunk works when dark structure holds controlled neon accents while body text stays crisp and unblurred.",
          correct: true,
        },
        {
          id: "switch-to-white-bg",
          label:
            "Switch the page background to bright white while keeping neon cyan and magenta glowing text to lighten the mood",
          feedback:
            "Fluorescent neon text on white has even worse contrast and breaks the high-contrast night atmosphere Cyberpunk depends on.",
          correct: false,
        },
        {
          id: "strip-all-cyber-traits",
          label:
            "Remove chamfered corners, HUD readouts, and all neon colors, replacing everything with neutral charcoal rounded cards",
          feedback:
            "Stripping every geometric cue and neon accent turns the page into calm Dark UI, losing the Cyberpunk identity altogether.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Style the esports event landing page in Cyberpunk: use a deep charcoal base, chamfered hero panel, and a top HUD status bar, reserve neon cyan for the primary CTA and focal border, and use magenta only for live status tags. Keep all body text and schedules in crisp off-white with zero text glow, and respect prefers-reduced-motion for any scanline or flicker animation. Check contrast and readability on mobile afterward.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How Cyberpunk keeps neon energy without sacrificing legibility",
        visualKind: "style-cyberpunk",
        example: {
          label: "Cyberpunk contrast and HUD comparison",
          steps: [
            {
              id: "style-cyberpunk:controlled",
              label: "Controlled neon + HUD",
              demo: '<div class="de-cyber-card"><div class="de-cyber-hud"><b>SECTOR-09 // HUD</b><span class="de-cyber-status">LIVE · ROUND 04</span></div><div class="de-cyber-panel"><h3>Neon Circuit Finals</h3><p>Sixteen teams enter tonight. Body text stays crisp with zero glow.</p><div class="de-cyber-actions"><span class="de-cyber-cta">Enter arena</span><span class="de-cyber-sec">View bracket</span></div></div></div>',
              caption:
                "Neon cyan highlights only the chamfered frame and primary CTA, magenta marks live status, and body text stays clean off-white with zero glow.",
              action: {
                label: "See uncontrolled text glow",
                target: "style-cyberpunk:glare",
              },
            },
            {
              id: "style-cyberpunk:glare",
              label: "Overdone text glow",
              demo: '<div class="de-cyber-card is-glare"><div class="de-cyber-hud"><b>SECTOR-09 // HUD</b><span class="de-cyber-status">LIVE · ROUND 04</span></div><div class="de-cyber-panel"><h3>Neon Circuit Finals</h3><p>Layered cyan and magenta glow blurs body text and buries the CTA.</p></div></div>',
              caption:
                "Putting layered cyan and magenta text-shadow on headlines and paragraphs blurs letter edges and causes eye strain within seconds.",
              action: {
                label: "Compare with calm Dark UI",
                target: "style-cyberpunk:calm",
              },
            },
            {
              id: "style-cyberpunk:calm",
              label: "Compare: Calm Dark UI",
              demo: '<div class="de-cyber-card is-calm"><div class="de-cyber-hud"><b>NOVA // CONSOLE</b><span class="de-cyber-status">Operational</span></div><div class="de-cyber-panel"><h3>Calm Dark UI</h3><p>Removing chamfered corners, HUD readouts, and neon returns to layered neutral grays.</p></div></div>',
              caption:
                "Removing chamfered corners, HUD readouts, and neon glow leaves a calm Dark UI—better for daily work tools, but no longer Cyberpunk.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Three visual anchors that make Cyberpunk readable",
        items: [
          {
            title: "Deep dark base with one lead neon",
            text: "Anchor the canvas in near-black or midnight navy, assign one primary neon (such as electric cyan) to focal borders and the main CTA, and reserve a secondary accent (magenta or acid yellow) for live status tags.",
          },
          {
            title: "Chamfered geometry and HUD cues",
            text: "Use `clip-path` angled corners, hairline dividers, monospace labels like `SECTOR-09`, and telemetry strips so the sci-fi identity holds even without heavy glow.",
          },
          {
            title: "Protect reading and motion comfort",
            text: "Keep paragraphs free of text-shadow, verify WCAG contrast on every label, and disable scanline or glitch flicker when `prefers-reduced-motion` is enabled.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Do not treat Cyberpunk as the default dark theme",
        text: "Finance, healthcare, documentation, and daily SaaS workbenches need low-fatigue readability and belong in calm Dark UI instead. Rapid flicker and wall-to-wall glow cause visual fatigue and can trigger photosensitive discomfort.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["style-dark-tech", "style-terminal", "style-y2k", "prefers-reduced-motion"],
      },
    ],
  },
});
