import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "specular-border",
  name: "Specular Border",
  cn: "镜面高光描边",
  cat: "外观",
  quote:
    "深色模式下的卡片用普通 1px 灰色边框显得很生硬，怎么做出那种顶边泛着一点冷白微光、两侧慢慢隐下去的高级边缘？",
  tagline:
    "用方向性渐变模拟顶部自然受光，让 1px 边框在受光边明亮、两侧渐隐、底边沉入暗部的精细描边技法。",
  desc: "深色工作台、产品特性卡和悬浮面板里，均匀的纯色边框容易把画面切得生硬；改用 1px 渐变描边或顶部内高光（inset 0 1px 0），就能像阳极氧化铝或玻璃倒角一样自然接住光线。高光应保持 1px 纤细克制且全站光源方向一致，避免做成刺眼的霓虹发光框或五彩跑马灯。",
  aliases: ["高光描边", "1px Specular Border", "1px 高光描边", "渐变描边", "受光边缘"],
  prerequisites: ["shadow", "dark-mode"],
  references: [
    {
      title: "CSS linear-gradient 渐变规范",
      title_en: "linear-gradient() — CSS",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/linear-gradient",
    },
    {
      title: "CSS mask-composite 遮罩合成",
      title_en: "mask-composite — CSS",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/mask-composite",
    },
  ],
  distinctions: [
    {
      targetId: "style-glass",
      label: "毛玻璃风",
      text: "{c:style-glass} 强调整块半透明背景模糊加边缘反光的完整风格；{c:specular-border} 只处理 1px 轮廓受光细节，即使在不透明的纯暗色实心卡片上也能单独成立。",
    },
    {
      targetId: "shadow",
      label: "阴影",
      text: "{c:shadow} 在元素外部投下暗部来表达悬浮高度，在深色背景上往往很难看清；{c:specular-border} 用极细的亮边勾勒受光轮廓，是深色界面替代重阴影的关键层次手段。",
    },
  ],
  learning: {
    assumes: "在深色模式界面里见过顶边有一丝干净微光、底边隐入暗部的精致卡片。",
    outcome:
      "能用方向性 1px 渐变描边与顶部内高光做出自然受光的暗色卡片轮廓，并区分克制镜面高光与刺眼霓虹边框。",
  },
  lessonPractice: {
    title:
      "深色模式下的仪表盘卡片用了均匀的 1px 浅灰边框，整页看起来像生硬的铁丝网。哪种改法最符合镜面高光描边思路？",
    options: [
      {
        id: "directional-1px-specular",
        label: "保持 1px 细度，用顶部亮（约 22%–30% 白）、两侧渐隐、底边沉暗的渐变描边模拟顶光",
        feedback:
          "对。真实物体受顶光时只有上沿反光最明显、两侧与底部自然衰减；用方向性 1px 渐变描边既能分清卡片轮廓，又不会产生铁丝网般的割裂感。",
        correct: true,
      },
      {
        id: "thick-neon-glow",
        label: "把边框加粗到 3px 并配高饱和青紫色外发光，让每张卡片像霓虹灯一样醒目",
        feedback:
          "粗霓虹外发光属于赛博装饰风，会严重抢走正文注意力，违背镜面高光描边“纤细、自然受光”的克制原则。",
        correct: false,
      },
      {
        id: "heavy-black-shadow",
        label: "去掉所有边框，给每张卡片加更浓重的纯黑外部阴影来区分边界",
        feedback: "在深炭黑背景上纯黑外阴影几乎不可见，无法为相邻卡片建立清晰的轮廓边界。",
        correct: false,
      },
    ],
    en: {
      title:
        "Dark-mode dashboard cards use a uniform 1px light-gray border that makes the page look like a rigid wireframe. Which update follows specular border principles?",
      options: [
        {
          id: "directional-1px-specular",
          label:
            "Keep a crisp 1px width with a top-lit gradient (brighter top edge around 22%–30% white fading down to a near-invisible bottom)",
          feedback:
            "Correct. Real top-lit surfaces catch light along the upper edge and fall into shadow below; a directional 1px gradient separates cards cleanly without wireframe harshness.",
          correct: true,
        },
        {
          id: "thick-neon-glow",
          label: "Increase border width to 3px with saturated cyan-purple outer glow on every card",
          feedback:
            "Thick neon glow turns the UI into loud decoration and competes with content, breaking the restrained physical lighting of a specular border.",
          correct: false,
        },
        {
          id: "heavy-black-shadow",
          label: "Remove borders completely and rely on heavy pure-black drop shadows",
          feedback:
            "Dark drop shadows barely register against dark charcoal backgrounds and fail to define crisp card edges.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把深色模式下的卡片边框升级为 1px 镜面高光描边（Specular Border）：用伪元素 `padding: 1px` 配合 `linear-gradient(180deg, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.08) 38%, rgba(255,255,255,0.02) 100%)` 与 `mask-composite: exclude`（或叠加 `box-shadow: inset 0 1px 0 rgba(255,255,255,0.18)`），让顶边自然接住冷白微光、两侧渐隐、底边沉入暗部。保持全站光源方向一致、不要使用彩色霓虹外发光；浅色模式下回退到克制的细灰边 + 极轻顶部高光。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Upgrade dark-mode card outlines to a 1px specular border: use a `1px` gradient ring via `linear-gradient(180deg, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.08) 38%, rgba(255,255,255,0.02) 100%)` with `mask-composite: exclude` (plus an optional `inset 0 1px 0 rgba(255,255,255,0.18)` catchlight) so the top edge catches soft light while sides fade and the bottom recedes. Keep one consistent light direction site-wide, avoid loud neon glows, and pair light mode with a subtle neutral hairline.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="mat-card mat-specular"><div class="mat-spec-stage"><div class="mat-spec-mini is-plain"><span class="mat-spec-dot"></span><b>普通 1px</b><span>均匀灰线</span></div><div class="mat-spec-mini is-lit"><span class="mat-spec-glint" aria-hidden="true"></span><span class="mat-spec-dot is-lit"></span><b>镜面高光</b><span>顶亮底沉</span></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "切换光源角度并打开 4× 放大镜，对比均匀边框与 1px 镜面高光",
      visualKind: "specular-border",
      example: {
        label: "1px 镜面高光描边受光方向演示",
        steps: [
          {
            id: "specular-border__top",
            label: "顶部自然光",
            demo: '<header class="record-header"><strong>顶光受光 · 顶边 28% → 底边 3%</strong><span class="record-status is-success">自然立体</span></header><div class="record-content"><div class="record-row"><span>光影效果</span><strong class="is-success">顶边像金属倒角一样泛起细微亮线，底部自然沉入背景</strong></div></div>',
            caption:
              "最通用的布光方式：光线从正上方落下，卡片顶边最亮、左右腰部渐隐、底边几乎隐入暗背景。",
            action: {
              label: "切换左上 45° 受光",
              target: "specular-border__angle",
            },
          },
          {
            id: "specular-border__angle",
            label: "左上 45° 受光",
            demo: '<header class="record-header"><strong>左上斜光 · 135deg 渐变高光</strong><span class="record-status is-success">聚焦主卡</span></header><div class="record-content"><div class="record-row"><span>光影效果</span><strong class="is-success">左上圆角捕捉一点高光，适合重点展示卡片或徽章</strong></div></div>',
            caption:
              "把渐变角度调至 135° 时，高光集中在左上圆角倒角处，能给单张主视觉卡片更强的材质雕刻感。",
            action: {
              label: "对照普通 1px 灰线",
              target: "specular-border__plain",
            },
          },
          {
            id: "specular-border__plain",
            label: "普通 1px 对照",
            demo: '<header class="record-header"><strong>均匀纯色 1px 边框</strong><span class="record-status">生硬铁丝框</span></header><div class="record-content"><div class="record-row"><span>对比结论</span><strong>四条边亮度完全一致，缺乏自然光影与前后呼吸感</strong></div></div>',
            caption:
              "四边亮度完全相同的灰线在暗色背景上容易显得机械生硬，多张卡片并排时会形成密集网格感。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "镜面高光描边的三个关键细节",
      items: [
        {
          title: "保持 1px 纤细，亮在“那一条细缝”里",
          text: "高级感来自物理倒角般的精细反光：描边宽度固定 1px，顶边白光透明度通常在 18%–30%，到卡片中段迅速衰减到 6%–8%，底边降到 2%–4%。",
        },
        {
          title: "两种常用 CSS 实现路径",
          text: "最轻量的是 `border: 1px solid rgba(255,255,255,0.08)` 加 `box-shadow: inset 0 1px 0 rgba(255,255,255,0.22)`；需要完美沿圆角衰减时，用 `::before` 伪元素铺 1px `linear-gradient` 并配合 `mask-composite: exclude` 镂空中间。",
        },
        {
          title: "全站统一一个受光方向",
          text: "同一页面里要么统一顶光，要么统一左上光，不要一张卡片顶亮、隔壁卡片底亮，否则空间逻辑会立刻穿帮。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "别把镜面高光做成霓虹发光框",
      text: "镜面高光模拟的是自然环境光的微弱反射，颜色应以中性冷白或极低饱和底色为主；一旦换成大半径彩色 `box-shadow` 发光，就会破坏信息层级并干扰正文阅读。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["tonal-layering", "spotlight-stage", "shadow", "style-glass"],
    },
  ],
  en: {
    quote:
      "Plain 1px gray borders look harsh on dark cards—how do we make that subtle bright top catchlight that fades out down the sides?",
    tagline:
      "A directional 1px gradient border that mimics natural overhead lighting—bright on the lit edge, fading along the sides, and receding at the bottom.",
    desc: "In dark workspaces and showcase cards, uniform solid borders can feel like a rigid wireframe. Switching to a directional 1px gradient ring or top inner catchlight (`inset 0 1px 0`) gives edges the subtle precision of machined metal or chamfered glass. Keep the stroke at 1px with one consistent light direction rather than loud neon glows.",
    demo: '<div class="mat-card mat-specular"><div class="mat-spec-stage"><div class="mat-spec-mini is-plain"><span class="mat-spec-dot"></span><b>Plain 1px</b><span>Uniform line</span></div><div class="mat-spec-mini is-lit"><span class="mat-spec-glint" aria-hidden="true"></span><span class="mat-spec-dot is-lit"></span><b>Specular</b><span>Top-lit fade</span></div></div></div>',
    learning: {
      assumes:
        "You have seen dark UI cards whose upper edge catches a crisp glint while the lower edge melts into the background.",
      outcome:
        "Build directional 1px specular borders with CSS gradients or inner catchlights while keeping lighting consistent and restrained.",
    },
    distinctions: [
      {
        targetId: "style-glass",
        label: "Glassmorphism",
        text: "{c:style-glass} combines translucent frosted blur with edge highlights across the whole surface. {c:specular-border} focuses purely on the 1px lit rim and works even on solid opaque dark cards.",
      },
      {
        targetId: "shadow",
        label: "Shadow",
        text: "{c:shadow} casts darkness outside a container to show elevation, which is hard to see on dark surfaces. {c:specular-border} defines edges with a whisper-thin highlight instead.",
      },
    ],
    lessonPractice: {
      title:
        "Dark-mode dashboard cards use a uniform 1px light-gray border that makes the page look like a rigid wireframe. Which update follows specular border principles?",
      options: [
        {
          id: "directional-1px-specular",
          label:
            "Keep a crisp 1px width with a top-lit gradient (brighter top edge around 22%–30% white fading down to a near-invisible bottom)",
          feedback:
            "Correct. Real top-lit surfaces catch light along the upper edge and fall into shadow below; a directional 1px gradient separates cards cleanly without wireframe harshness.",
          correct: true,
        },
        {
          id: "thick-neon-glow",
          label: "Increase border width to 3px with saturated cyan-purple outer glow on every card",
          feedback:
            "Thick neon glow turns the UI into loud decoration and competes with content, breaking the restrained physical lighting of a specular border.",
          correct: false,
        },
        {
          id: "heavy-black-shadow",
          label: "Remove borders completely and rely on heavy pure-black drop shadows",
          feedback:
            "Dark drop shadows barely register against dark charcoal backgrounds and fail to define crisp card edges.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Upgrade dark-mode card outlines to a 1px specular border: use a `1px` gradient ring via `linear-gradient(180deg, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.08) 38%, rgba(255,255,255,0.02) 100%)` with `mask-composite: exclude` (plus an optional `inset 0 1px 0 rgba(255,255,255,0.18)` catchlight) so the top edge catches soft light while sides fade and the bottom recedes. Keep one consistent light direction site-wide, avoid loud neon glows, and pair light mode with a subtle neutral hairline.",
    },
    modules: [
      {
        type: "concept-visual",
        title:
          "Switch light angles and toggle the 4× edge loupe to compare plain vs. specular 1px borders",
        visualKind: "specular-border",
        example: {
          label: "1px specular border light-angle comparison",
          steps: [
            {
              id: "specular-border__top",
              label: "Top light",
              demo: '<header class="record-header"><strong>Overhead Light · 28% Top → 3% Bottom</strong><span class="record-status is-success">Natural edge</span></header><div class="record-content"><div class="record-row"><span>Visual result</span><strong class="is-success">Top rim catches a fine chamfer glint while the base recedes</strong></div></div>',
              caption:
                "The most versatile setup: overhead light illuminates the upper rim, fades through the sides, and melts into shadow at the bottom.",
              action: {
                label: "Try top-left 45° light",
                target: "specular-border__angle",
              },
            },
            {
              id: "specular-border__angle",
              label: "Top-left 45°",
              demo: '<header class="record-header"><strong>Angled 135° Catchlight</strong><span class="record-status is-success">Sculpted hero</span></header><div class="record-content"><div class="record-row"><span>Visual result</span><strong class="is-success">Corner glint highlights a primary showcase card</strong></div></div>',
              caption:
                "Angling the gradient to 135° concentrates specular light on the top-left corner curve for featured product cards.",
              action: {
                label: "Compare plain 1px border",
                target: "specular-border__plain",
              },
            },
            {
              id: "specular-border__plain",
              label: "Plain 1px (control)",
              demo: '<header class="record-header"><strong>Uniform Solid 1px Gray</strong><span class="record-status">Wireframe feel</span></header><div class="record-content"><div class="record-row"><span>Takeaway</span><strong>Equal brightness on all four sides feels rigid and flat</strong></div></div>',
              caption:
                "Uniform 1px borders treat every edge identically, creating a busy grid feel when multiple dark cards sit side by side.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Three details that make specular borders work",
        items: [
          {
            title: "Stay razor-thin at 1px",
            text: "Keep the highlight subtle: 18%–30% white on the lit edge, dropping quickly to 6%–8% along the sides and 2%–4% at the bottom.",
          },
          {
            title: "Two clean CSS techniques",
            text: "For quick elevation, pair a low-opacity border with `inset 0 1px 0 rgba(255,255,255,0.22)`. For smooth corner falloff around `border-radius`, use a `1px` gradient `::before` pseudo-element with `mask-composite: exclude`.",
          },
          {
            title: "Keep one light direction across the screen",
            text: "Every card on a page should share the same overhead or top-left light source so the interface feels physically coherent.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Specular glint is not neon glow",
        text: "A specular border reflects soft ambient light in neutral white or tinted low-saturation tones; large colored outer glows turn into visual noise and distract from content.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["tonal-layering", "spotlight-stage", "shadow", "style-glass"],
      },
    ],
  },
});
