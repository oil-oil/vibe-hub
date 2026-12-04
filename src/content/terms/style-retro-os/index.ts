import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "style-retro-os",
  name: "Retro OS",
  cn: "复古桌面风",
  cat: "设计风格",
  quote: "想做成老式 Windows 95 或早期苹果电脑桌面那种网站，灰色立体斜角窗口、深蓝标题栏和老按钮。",
  tagline:
    "复古桌面风是一种借用早期图形操作系统窗口标题栏、凹凸斜面边框与菜单栏隐喻的网页视觉风格。",
  desc: "常见于独立创作者作品集、复古网络电台和创意互动页，靠实色标题栏、系统灰面板和“上左亮、下右暗”的双线斜面让人瞬间认出 1980–90 年代的桌面软件体验。在手机窄屏上如果强行照搬可拖拽重叠的多窗口，窗口会互相遮挡且控件难以点击，必须收敛成纵向单列窗口。",
  aliases: ["Win95 风", "复古系统风", "经典桌面风", "Classic Desktop", "Retro GUI"],
  prerequisites: ["responsive-design", "border-radius", "visual-hierarchy"],
  references: [
    {
      title: "NN/g：拟物化与界面隐喻",
      title_en: "NN/g: Skeuomorphism",
      source: "NN/g",
      url: "https://www.nngroup.com/articles/skeuomorphism/",
    },
    {
      title: "W3C WAI-ARIA：常见组件交互模式指南",
      title_en: "W3C WAI-ARIA Authoring Practices Guide",
      source: "W3C",
      url: "https://www.w3.org/WAI/ARIA/apg/",
    },
    {
      title: "MDN：响应式网页设计",
      title_en: "MDN: Responsive Design",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design",
    },
  ],
  distinctions: [
    {
      targetId: "style-skeuomorphism",
      label: "拟物化",
      text: "{c:style-skeuomorphism} 模仿现实世界里的皮革、纸张、金属旋钮等物理材质；{c:style-retro-os} 模仿的是早期电脑操作系统的软件窗口、菜单栏与凹凸斜面控件骨架。",
    },
    {
      targetId: "style-brutalism",
      label: "新粗野",
      text: "{c:style-brutalism} 用粗黑描边、硬阴影和高饱和撞色制造直接冲击；{c:style-retro-os} 用系统灰、实色标题栏和对称斜面高光重建怀旧桌面软件的秩序感。",
    },
  ],
  learning: {
    assumes: "用过电脑窗口软件，想把怀旧系统窗口骨架做成既有趣又能在手机上正常操作的网页。",
    outcome:
      "能识别复古桌面风的三件核心骨架（实色标题栏、凹凸斜面边框、按下态高光反转），并在窄屏手机端要求改为单列顺排窗口而非重叠悬浮窗。",
  },
  lessonPractice: {
    title:
      "你让 AI 把独立播客官网做成复古桌面风，桌面端有三个可拖拽重叠窗口，但在手机上互相遮挡、关闭按钮根本点不到。该怎么调整？",
    options: [
      {
        id: "stack-windows-mobile",
        label: "手机端改为单列纵向排列的窗口区块，保留标题栏和斜面边框并放大按钮触控区",
        feedback:
          "对。纵向顺排窗口既保住了复古桌面风的视觉识别，又解决了窄屏遮挡与触控目标过小的可用性问题。",
        correct: true,
      },
      {
        id: "scale-down-desktop",
        label: "把桌面端三个重叠窗口按屏幕宽度等比例缩小，完整保留手机上的自由拖拽叠放效果",
        feedback:
          "等比例缩小会让标题栏按钮和正文小到无法阅读和点击，手指拖拽重叠窗口在窄屏上也极易误触。",
        correct: false,
      },
      {
        id: "drop-retro-on-mobile",
        label: "在手机端去掉全部标题栏、系统灰面板和斜面边框，改用无边框纯白卡片加柔化大阴影",
        feedback:
          "这会让移动版彻底失去复古桌面风的品牌识别；移动端需要调整布局方式，而不是放弃整套视觉语言。",
        correct: false,
      },
    ],
    en: {
      title:
        "You asked the AI to style an indie podcast site in Retro OS with three draggable overlapping windows on desktop, and on phones they cover each other with tiny unclickable close buttons. How should you fix it?",
      options: [
        {
          id: "stack-windows-mobile",
          label:
            "Stack the windows vertically in a single column on phones while keeping title bars, bevels, and larger touch buttons",
          feedback:
            "Correct. Stacking windows keeps the Retro OS identity intact while removing overlap and making every control easy to tap on narrow screens.",
          correct: true,
        },
        {
          id: "scale-down-desktop",
          label:
            "Shrink the three overlapping desktop windows proportionally to fit the phone width so dragging still works identically",
          feedback:
            "Scaling desktop windows down makes text and close buttons unreadable and untappable, while dragging overlaps poorly on touch screens.",
          correct: false,
        },
        {
          id: "drop-retro-on-mobile",
          label:
            "Strip out all title bars, gray chrome, and beveled borders on phones in favor of borderless white cards with soft drop shadows",
          feedback:
            "Dropping every classic OS cue breaks visual continuity between desktop and mobile; adapt the layout, not the entire visual identity.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "把独立播客主页做成复古桌面风：用青绿或经典桌面底色，内容放进系统灰斜面窗口，配深色实色标题栏、菜单栏和状态栏；按钮默认“上左白、下右暗”凸起，按下时反转成“上左暗、下右白”凹陷，不使用模糊阴影。手机宽度下自动改成单列纵向窗口并保证按钮高度至少 44px，不要重叠遮挡。改完后分别在桌面和手机宽度验收。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Style the indie podcast homepage in Retro OS: place content inside system-gray beveled windows with solid dark title bars, menu strips, and status bars over a classic teal desktop backdrop. Give buttons raised light-top / dark-bottom bevels that invert to recessed when pressed, with zero blur shadows. On mobile widths, stack windows into a single vertical column with at least 44px tap targets and no overlapping panes. Verify both desktop and phone layouts afterward.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="de-retro-card"><div class="de-retro-win"><div class="de-retro-titlebar"><span>电台_95.exe — 正在播放</span><span class="de-retro-controls"><i>_</i><i>×</i></span></div><div class="de-retro-menubar"><span>文件</span><span>频道</span><span>帮助</span></div><div class="de-retro-body"><div class="de-retro-inset">系统灰面板配双线凹凸斜面，不用模糊投影就能认出经典桌面窗口。</div><div class="de-retro-actions"><span class="de-retro-btn">播放 FM-95</span><span class="de-retro-btn is-pressed">凹陷按下态</span></div></div><div class="de-retro-statusbar"><span>就绪 · 128 kbps</span><span>1 window</span></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "经典斜面窗口怎样做按压反馈，手机上如何不遮挡",
      visualKind: "style-retro-os",
      example: {
        label: "复古桌面风窗口结构与移动适配",
        steps: [
          {
            id: "style-retro-os:raised",
            label: "经典斜面窗口",
            demo: '<div class="de-retro-card"><div class="de-retro-win"><div class="de-retro-titlebar"><span>电台_95.exe — 正在播放</span><span class="de-retro-controls"><i>_</i><i>×</i></span></div><div class="de-retro-menubar"><span>文件</span><span>频道</span><span>帮助</span></div><div class="de-retro-body"><div class="de-retro-inset">上左白线、下右暗线组成凸起斜面，中间内容区则反过来做成凹陷内框。</div><div class="de-retro-actions"><span class="de-retro-btn">播放 FM-95</span></div></div></div></div>',
            caption:
              "实色标题栏、菜单栏、系统灰面板，加上“上左亮、下右暗”的凹凸斜面边框，不用任何模糊投影就能一眼认出经典桌面窗口。",
            action: {
              label: "查看按钮按下凹陷态",
              target: "style-retro-os:pressed",
            },
          },
          {
            id: "style-retro-os:pressed",
            label: "按下态凹陷反转",
            demo: '<div class="de-retro-card"><div class="de-retro-win"><div class="de-retro-titlebar"><span>电台_95.exe — 播放中</span><span class="de-retro-controls"><i>_</i><i>×</i></span></div><div class="de-retro-body"><div class="de-retro-inset">正在播放：深夜合成器 · 第 4 首（01:28 / 03:45）</div><div class="de-retro-actions"><span class="de-retro-btn is-pressed">播放中（凹陷态）</span></div></div></div></div>',
            caption:
              "按下按钮时，只需把边框反转成“上左暗、下右亮”，不用动画滤镜也能做出清晰的凹陷按压反馈。",
            action: {
              label: "看手机单列收敛方案",
              target: "style-retro-os:mobile",
            },
          },
          {
            id: "style-retro-os:mobile",
            label: "手机单列收敛",
            demo: '<div class="de-retro-card"><div class="de-retro-stack"><div class="de-retro-win"><div class="de-retro-titlebar"><span>电台_95.exe</span></div><div class="de-retro-body"><div class="de-retro-inset">主窗口在上，按钮清晰可点。</div></div></div><div class="de-retro-win"><div class="de-retro-titlebar"><span>简介.txt — 纵向顺排</span></div><div class="de-retro-body"><div class="de-retro-inset">次要窗口顺排在下方，不会遮挡控件。</div></div></div></div></div>',
            caption:
              "到了手机窄屏，不要强行模拟重叠拖拽的多窗口，而是收敛成上下排列的单列窗口，同时保留标题栏与斜面识别特征。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "复古桌面风靠哪三件骨架成立",
      items: [
        {
          title: "凹凸斜面边框替代模糊阴影",
          text: "凸起窗口和按钮使用“上左纯白、下右深灰/黑”两像素斜面；输入框和内容凹槽则反过来用“上左深灰、下右纯白”，光影方向完全一致。",
        },
        {
          title: "标题栏、菜单栏与状态栏构成窗口语境",
          text: "深蓝或高对比纯色标题栏放文件名和右上角窗口控件，下方依次排菜单栏、内容区与底部状态栏，哪怕不配复杂插画也能立刻传达怀旧软件氛围。",
        },
        {
          title: "假窗口控件必须遵守现代可用性",
          text: "如果关闭（×）或最小化（_）按钮只是装饰，不要误导用户反复去点；若是可交互窗口，则要保证键盘聚焦、足够大的触控面积以及窄屏单列排布。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "怀旧外衣下的交互红线",
      text: "复古桌面风适合个人作品集、播客电台、怀旧主题活动和创意微工具；不要为了追求还原老系统而照搬 10px 极小字号、无键盘焦点框或手机端重叠弹窗，怀旧只针对视觉骨架，交互仍须符合现代无障碍与响应式标准。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["style-skeuomorphism", "style-pixel-art", "style-brutalism", "style-terminal"],
    },
  ],
  en: {
    quote:
      "Make my site look like a classic Windows 95 or early Mac desktop—gray beveled windows, solid blue title bars, and old-school clickable buttons.",
    tagline:
      "A nostalgic visual style that borrows window title bars, 3D beveled borders, and menu strips from classic 1980s–90s desktop operating systems.",
    desc: "Popular for indie creator portfolios, retro web radio stations, and playful microsites, where solid title bars, system-gray chrome, and crisp light-top / dark-bottom bevels evoke early personal computing immediately. Copying overlapping draggable windows onto narrow phones hides content and shrinks controls, so mobile layouts must stack windows cleanly in a single column.",
    demo: '<div class="de-retro-card"><div class="de-retro-win"><div class="de-retro-titlebar"><span>Radio_95.exe — Now Playing</span><span class="de-retro-controls"><i>_</i><i>×</i></span></div><div class="de-retro-menubar"><span>File</span><span>Channels</span><span>Help</span></div><div class="de-retro-body"><div class="de-retro-inset">System-gray chrome and crisp 2px bevels signal a classic desktop window with zero blur.</div><div class="de-retro-actions"><span class="de-retro-btn">Play FM-95</span><span class="de-retro-btn is-pressed">Pressed state</span></div></div><div class="de-retro-statusbar"><span>Ready · 128 kbps</span><span>1 window</span></div></div></div>',
    learning: {
      assumes:
        "You have used desktop window interfaces and want to bring nostalgic OS chrome to the web without breaking mobile usability.",
      outcome:
        "Identify the three structural cues of Retro OS (solid title bar, raised/recessed bevel borders, pressed bevel inversion) and adapt multi-window layouts into single-column stacks on phones.",
    },
    distinctions: [
      {
        targetId: "style-skeuomorphism",
        label: "Skeuomorphism",
        text: "{c:style-skeuomorphism} imitates real-world physical materials such as leather, paper, and brushed metal knobs; {c:style-retro-os} recreates the software window chrome, menus, and beveled buttons of early desktop operating systems.",
      },
      {
        targetId: "style-brutalism",
        label: "Neo-Brutalism",
        text: "{c:style-brutalism} uses heavy black outlines, hard drop shadows, and bold color clashes for raw impact; {c:style-retro-os} uses system gray, solid title bars, and light/dark bevels to evoke structured vintage software.",
      },
    ],
    lessonPractice: {
      title:
        "You asked the AI to style an indie podcast site in Retro OS with three draggable overlapping windows on desktop, and on phones they cover each other with tiny unclickable close buttons. How should you fix it?",
      options: [
        {
          id: "stack-windows-mobile",
          label:
            "Stack the windows vertically in a single column on phones while keeping title bars, bevels, and larger touch buttons",
          feedback:
            "Correct. Stacking windows keeps the Retro OS identity intact while removing overlap and making every control easy to tap on narrow screens.",
          correct: true,
        },
        {
          id: "scale-down-desktop",
          label:
            "Shrink the three overlapping desktop windows proportionally to fit the phone width so dragging still works identically",
          feedback:
            "Scaling desktop windows down makes text and close buttons unreadable and untappable, while dragging overlaps poorly on touch screens.",
          correct: false,
        },
        {
          id: "drop-retro-on-mobile",
          label:
            "Strip out all title bars, gray chrome, and beveled borders on phones in favor of borderless white cards with soft drop shadows",
          feedback:
            "Dropping every classic OS cue breaks visual continuity between desktop and mobile; adapt the layout, not the entire visual identity.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Style the indie podcast homepage in Retro OS: place content inside system-gray beveled windows with solid dark title bars, menu strips, and status bars over a classic teal desktop backdrop. Give buttons raised light-top / dark-bottom bevels that invert to recessed when pressed, with zero blur shadows. On mobile widths, stack windows into a single vertical column with at least 44px tap targets and no overlapping panes. Verify both desktop and phone layouts afterward.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How beveled windows show press feedback—and adapt to mobile",
        visualKind: "style-retro-os",
        example: {
          label: "Retro OS window anatomy and mobile fallback",
          steps: [
            {
              id: "style-retro-os:raised",
              label: "Classic beveled window",
              demo: '<div class="de-retro-card"><div class="de-retro-win"><div class="de-retro-titlebar"><span>Radio_95.exe — Now Playing</span><span class="de-retro-controls"><i>_</i><i>×</i></span></div><div class="de-retro-menubar"><span>File</span><span>Channels</span><span>Help</span></div><div class="de-retro-body"><div class="de-retro-inset">Light top-left and dark bottom-right borders raise windows and buttons; inner panels invert to look recessed.</div><div class="de-retro-actions"><span class="de-retro-btn">Play FM-95</span></div></div></div></div>',
              caption:
                "Solid title bar, menu strip, system gray surface, and crisp light-top / dark-bottom bevels recreate classic 1990s desktop software with zero blur.",
              action: {
                label: "Inspect pressed bevel state",
                target: "style-retro-os:pressed",
              },
            },
            {
              id: "style-retro-os:pressed",
              label: "Pressed bevel invert",
              demo: '<div class="de-retro-card"><div class="de-retro-win"><div class="de-retro-titlebar"><span>Radio_95.exe — Playing</span><span class="de-retro-controls"><i>_</i><i>×</i></span></div><div class="de-retro-body"><div class="de-retro-inset">Playing: Late Night Synth · Track 04 (01:28 / 03:45)</div><div class="de-retro-actions"><span class="de-retro-btn is-pressed">Playing (Recessed)</span></div></div></div></div>',
              caption:
                "When a classic OS button is pressed, the bevel simply flips—dark on top-left and white on bottom-right—giving immediate tactile feedback.",
              action: {
                label: "See mobile single-column stack",
                target: "style-retro-os:mobile",
              },
            },
            {
              id: "style-retro-os:mobile",
              label: "Mobile single-column",
              demo: '<div class="de-retro-card"><div class="de-retro-stack"><div class="de-retro-win"><div class="de-retro-titlebar"><span>Radio_95.exe</span></div><div class="de-retro-body"><div class="de-retro-inset">Main window sits on top with comfortable tap targets.</div></div></div><div class="de-retro-win"><div class="de-retro-titlebar"><span>Notes.txt — Stacked below</span></div><div class="de-retro-body"><div class="de-retro-inset">Secondary windows flow below instead of overlapping controls.</div></div></div></div></div>',
              caption:
                "On narrow phone screens, stack desktop windows into a clean vertical column instead of overlapping draggable panes that cover each other.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Three structural cues behind Retro OS",
        items: [
          {
            title: "Beveled borders replace blur shadows",
            text: "Raised windows and buttons use white top-left edges and dark gray/black bottom-right edges; recessed inputs and content wells simply flip those border colors under one consistent light direction.",
          },
          {
            title: "Title bar, menu strip, and status bar frame the page",
            text: "A solid high-contrast title bar with window controls, paired with a menu strip and bottom status bar, establishes the vintage software metaphor without heavy artwork.",
          },
          {
            title: "Keep modern usability underneath the nostalgia",
            text: "Do not fake clickable close buttons if nothing happens when clicked; provide visible keyboard focus rings, readable font sizes, and comfortable tap targets on touch screens.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Keep nostalgia in the chrome, not the usability",
        text: "Retro OS fits creator portfolios, web radio stations, and creative campaigns, but never copy 10px bitmap body text, missing focus outlines, or overlapping phone popups just to feel older. Visual framing can be vintage while accessibility and responsiveness stay modern.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["style-skeuomorphism", "style-pixel-art", "style-brutalism", "style-terminal"],
      },
    ],
  },
});
