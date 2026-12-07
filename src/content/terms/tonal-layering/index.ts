import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "tonal-layering",
  name: "Tonal Layering",
  cn: "明度分区层次",
  cat: "外观",
  quote:
    "后台界面里卡片套卡片，全加了边框和阴影看起来很吵，怎么只靠底色深浅就把侧栏、主内容和弹窗分清楚？",
  tagline:
    "通过同色相下逐级递增或递减的表面明度差来划分界面区域与层级，减少对硬边框和重阴影依赖的视觉组织方法。",
  desc: "在复杂工作台或文档应用中，把画布底座、侧边栏、主卡片和浮层分别安排在 Surface 0 到 Surface 3 四个明度台阶上，不画一条多余边框就能看出谁在前、谁在后。相邻层级的明度差建议控制在 3%–6% 之间：差太小会糊成一片，差太大又会显得割裂刺眼，且浅色与深色模式需各自校准台阶方向。",
  aliases: ["表面层级", "Surface Hierarchy", "表面明度层级", "明度阶梯", "色阶分区"],
  prerequisites: ["dark-mode", "contrast"],
  references: [
    {
      title: "Material Design 3 表面层级与色调抬升",
      title_en: "Color Roles & Surface Containers — Material Design 3",
      source: "Material Design",
      url: "https://m3.material.io/styles/color/roles",
    },
    {
      title: "Apple 人机界面指南：深色模式分层材质",
      title_en: "Dark Mode — Human Interface Guidelines",
      source: "Apple Developer",
      url: "https://developer.apple.com/design/human-interface-guidelines/dark-mode",
    },
  ],
  distinctions: [
    {
      targetId: "visual-hierarchy",
      label: "视觉层级",
      text: "{c:visual-hierarchy} 涵盖字号、字重、颜色、间距与位置等全部主次手段；{c:tonal-layering} 专注用“容器底色的明度台阶”来建立空间前后的秩序。",
    },
    {
      targetId: "shadow",
      label: "阴影",
      text: "{c:shadow} 依靠投影表现元素离地的悬浮高度；{c:tonal-layering} 直接用表面本身的亮度阶梯区分层级，在深色模式下比阴影更清晰、也更少视觉噪音。",
    },
    {
      targetId: "style-dark-tech",
      label: "暗黑科技风",
      text: "{c:style-dark-tech} 是一整套深色基底加高光点缀的风格语言；{c:tonal-layering} 同样适用于浅色与深色界面，是让两者都保持清爽克制的底层表面系统。",
    },
  ],
  learning: {
    assumes: "做后台或工作台页面时遇到过“边框套边框、越画越乱”的困扰。",
    outcome:
      "能建立 Surface 0 到 Surface 3 的明度阶梯来清晰划分画布、侧栏、卡片与浮层，并在浅色与深色模式下保持恰当的明度步长。",
  },
  lessonPractice: {
    title:
      "深色工作台里有画布底色、左侧栏、主内容卡片和弹出菜单四层，但现在全都用同一个黑底再靠粗灰边框隔开，界面显得很嘈杂。最好的改进是？",
    options: [
      {
        id: "four-step-tonal-surfaces",
        label:
          "建立 4 阶明度递增的表面变量（如 L 6% → 10% → 14% → 19%），离用户越近的层越亮，同时大幅弱化边框",
        feedback:
          "对。深色界面遵循“越靠近用户越亮”的明度阶梯，每层拉开 3%–5% 明度差后，即使几乎不用边框也能清晰区分空间层次。",
        correct: true,
      },
      {
        id: "darker-for-higher",
        label: "把越靠上的弹窗做得比背景更黑，同时给每层都加上更粗的白色实线边框",
        feedback: "深色模式下越靠上越黑会破坏直觉纵深，加粗白色边框更会让界面像表格草稿一样嘈杂。",
        correct: false,
      },
      {
        id: "different-hues-per-panel",
        label: "给侧栏、卡片和弹窗分别换完全不同的彩色底色（如蓝、绿、紫）来区分区域",
        feedback:
          "高饱和多色底会严重分散注意力并破坏文本对比度；明度分区应保持同一中性色相，只调整明度台阶。",
        correct: false,
      },
    ],
    en: {
      title:
        "A dark workspace has a canvas, sidebar, main card, and popover—all sharing the exact same black fill separated by harsh gray borders. What is the cleanest fix?",
      options: [
        {
          id: "four-step-tonal-surfaces",
          label:
            "Define a 4-step lightness scale (such as L 6% → 10% → 14% → 19%) where higher surfaces step lighter, and soften or remove heavy borders",
          feedback:
            "Correct. Dark interfaces follow a 'closer equals lighter' elevation scale; 3%–5% lightness steps separate layers clearly without noisy box borders.",
          correct: true,
        },
        {
          id: "darker-for-higher",
          label:
            "Make floating popovers darker than the canvas and add thicker white borders around every panel",
          feedback:
            "Darker elevated layers break depth intuition in dark mode, and thick white borders amplify visual clutter.",
          correct: false,
        },
        {
          id: "different-hues-per-panel",
          label: "Assign unrelated saturated background hues (blue, green, purple) to each panel",
          feedback:
            "Competing hues distract from content and hurt legibility; tonal layering keeps one neutral hue and varies lightness cleanly.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请用 4 阶明度分区（Tonal Layering）重构当前工作台的容器层级，减少硬边框和重阴影堆叠：定义 `--surface-0`（画布底座）、`--surface-1`（侧栏/次级区块）、`--surface-2`（主内容卡片）、`--surface-3`（浮层/弹窗）。浅色模式从 `#F3F5F8` 柔和递增到 `#FFFFFF`（每阶明度差约 2%–3%，最顶层配极轻阴影）；深色模式从 `#0B0E14` 逐级抬亮到 `#121722` → `#1A2130` → `#232C3F`（相邻阶明度差约 4%–5%）。去掉多余嵌套边框，只保留必要极细分隔，并在浅色与深色模式分别验收。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Refactor the workspace container hierarchy using 4-step tonal layering instead of nested heavy borders and shadows. Define `--surface-0` (canvas), `--surface-1` (sidebar/region), `--surface-2` (primary card), and `--surface-3` (popover/modal). In light mode, step softly from `#F3F5F8` up to `#FFFFFF` (~2%–3% lightness steps, light elevation on top overlays). In dark mode, step lighter with height from `#0B0E14` → `#121722` → `#1A2130` → `#232C3F` (~4%–5% lightness steps). Remove redundant box borders and verify both themes.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="mat-card mat-tonal"><div class="mat-tonal-stack"><div class="mat-tonal-s0"><span class="mat-tonal-lbl">S0 画布</span><div class="mat-tonal-s1"><span class="mat-tonal-lbl">S1 侧栏</span><div class="mat-tonal-s2"><span class="mat-tonal-lbl">S2 卡片</span><div class="mat-tonal-s3"><span>S3 浮层</span><em>+4% L</em></div></div></div></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "对比明度阶梯与硬边框堆叠，并切换浅色 / 深色模式查看明度差值",
      visualKind: "tonal-layering",
      example: {
        label: "4 阶明度分区工作台对比演示",
        steps: [
          {
            id: "tonal-layering__clean",
            label: "4 阶明度分区",
            demo: '<header class="record-header"><strong>Surface 0 → 1 → 2 → 3 明度阶梯</strong><span class="record-status is-success">清爽有纵深</span></header><div class="record-content"><div class="record-row"><span>视觉效果</span><strong class="is-success">不画多余线条，画布、侧栏、卡片与浮层自动拉开前后</strong></div></div>',
            caption:
              "同一中性色相下每层拉开 3%–5% 明度台阶，界面瞬间安静下来，内容和按钮自然成为焦点。",
            action: {
              label: "对比硬边框堆叠（反例）",
              target: "tonal-layering__noisy",
            },
          },
          {
            id: "tonal-layering__noisy",
            label: "硬边框堆叠（反例）",
            demo: '<header class="record-header"><strong>同底色 + 重边框 + 竞争阴影</strong><span class="record-status is-error">割裂嘈杂</span></header><div class="record-content"><div class="record-row"><span>问题根源</span><strong class="is-error">每个容器都用强线条圈住，视线被大量框线切碎</strong></div></div>',
            caption:
              "所有层级共用同一底色、全靠硬边框和重阴影强行隔开时，页面布满视觉噪音，反而看不清谁在前谁在后。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "建立明度台阶的三条实用准则",
      items: [
        {
          title: "保持同色相，只动明度（Lightness）",
          text: "4 个表面层级应共享同一中性微冷或微暖底色，不要把不同层混成冷灰配暖灰；这样跨层过渡才像同一套材质系统。",
        },
        {
          title: "相邻层级差 3%–6% 最稳妥",
          text: "浅色模式因为白色接近亮度天花板，通常用轻微灰底（S0）托起纯白卡片（S2）；深色模式空间更宽裕，遵循“越靠近用户越亮”，每高一层抬升约 4%–5% 明度。",
        },
        {
          title: "全站控制在 3–4 阶，别无限套娃",
          text: "超过 4 层嵌套时，再精细的明度差也会迅速耗尽可读空间；此时应该简化信息结构，而不是继续硬加 Surface 5、Surface 6。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "别在低对比显示器上丢失边界",
      text: "纯靠极微弱的 1% 明度差在普通外接屏或阳光下可能糊成一片。确保相邻层有足够明度步长，并在弹窗等高交互浮层上辅以极轻阴影或 `{c:specular-border}` 兜底。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["specular-border", "visual-hierarchy", "dark-mode", "shadow"],
    },
  ],
  en: {
    quote:
      "Our dashboard has cards inside cards, and putting borders and shadows on everything feels noisy—how can we separate sidebar, content, and popovers using surface lightness alone?",
    tagline:
      "Using stepped lightness levels within one neutral hue to separate interface regions and elevation, reducing reliance on harsh borders and heavy shadows.",
    desc: "In dense workspaces and docs apps, assigning the canvas, sidebar, main cards, and popovers to Surface 0 through Surface 3 makes depth obvious without drawing boxes around everything. Keep adjacent lightness steps around 3%–6%—too small and layers blur together, too large and the UI feels harsh—and calibrate light and dark modes separately.",
    demo: '<div class="mat-card mat-tonal"><div class="mat-tonal-stack"><div class="mat-tonal-s0"><span class="mat-tonal-lbl">S0 Canvas</span><div class="mat-tonal-s1"><span class="mat-tonal-lbl">S1 Panel</span><div class="mat-tonal-s2"><span class="mat-tonal-lbl">S2 Card</span><div class="mat-tonal-s3"><span>S3 Popover</span><em>+4% L</em></div></div></div></div></div></div>',
    learning: {
      assumes: "You have seen dashboards cluttered by nested borders and competing drop shadows.",
      outcome:
        "Structure workspaces with a 3-to-4-step tonal surface scale calibrated for both light and dark modes.",
    },
    distinctions: [
      {
        targetId: "visual-hierarchy",
        label: "Visual Hierarchy",
        text: "{c:visual-hierarchy} covers typography, scale, color, and spacing across the whole page. {c:tonal-layering} specifically uses stepped container lightness to organize spatial planes.",
      },
      {
        targetId: "shadow",
        label: "Shadow",
        text: "{c:shadow} uses cast darkness to express elevation. {c:tonal-layering} separates layers through surface brightness itself, which stays cleaner and clearer in dark mode.",
      },
      {
        targetId: "style-dark-tech",
        label: "Dark Tech",
        text: "{c:style-dark-tech} is a complete dark aesthetic language. {c:tonal-layering} is an underlying surface system that keeps both light and dark interfaces calm and legible.",
      },
    ],
    lessonPractice: {
      title:
        "A dark workspace has a canvas, sidebar, main card, and popover—all sharing the exact same black fill separated by harsh gray borders. What is the cleanest fix?",
      options: [
        {
          id: "four-step-tonal-surfaces",
          label:
            "Define a 4-step lightness scale (such as L 6% → 10% → 14% → 19%) where higher surfaces step lighter, and soften or remove heavy borders",
          feedback:
            "Correct. Dark interfaces follow a 'closer equals lighter' elevation scale; 3%–5% lightness steps separate layers clearly without noisy box borders.",
          correct: true,
        },
        {
          id: "darker-for-higher",
          label:
            "Make floating popovers darker than the canvas and add thicker white borders around every panel",
          feedback:
            "Darker elevated layers break depth intuition in dark mode, and thick white borders amplify visual clutter.",
          correct: false,
        },
        {
          id: "different-hues-per-panel",
          label: "Assign unrelated saturated background hues (blue, green, purple) to each panel",
          feedback:
            "Competing hues distract from content and hurt legibility; tonal layering keeps one neutral hue and varies lightness cleanly.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Refactor the workspace container hierarchy using 4-step tonal layering instead of nested heavy borders and shadows. Define `--surface-0` (canvas), `--surface-1` (sidebar/region), `--surface-2` (primary card), and `--surface-3` (popover/modal). In light mode, step softly from `#F3F5F8` up to `#FFFFFF` (~2%–3% lightness steps, light elevation on top overlays). In dark mode, step lighter with height from `#0B0E14` → `#121722` → `#1A2130` → `#232C3F` (~4%–5% lightness steps). Remove redundant box borders and verify both themes.",
    },
    modules: [
      {
        type: "concept-visual",
        title:
          "Compare 4-step tonal layering against heavy borders, and toggle Light / Dark scales",
        visualKind: "tonal-layering",
        example: {
          label: "4-step tonal layering workspace comparison",
          steps: [
            {
              id: "tonal-layering__clean",
              label: "4-step tonal layers",
              demo: '<header class="record-header"><strong>Surface 0 → 1 → 2 → 3 Scale</strong><span class="record-status is-success">Calm depth</span></header><div class="record-content"><div class="record-row"><span>Visual result</span><strong class="is-success">Canvas, sidebar, card, and popover separate cleanly without noisy lines</strong></div></div>',
              caption:
                "3%–5% lightness increments within one neutral hue quiet the chrome so content and actions take focus.",
              action: {
                label: "Compare heavy borders (pitfall)",
                target: "tonal-layering__noisy",
              },
            },
            {
              id: "tonal-layering__noisy",
              label: "Heavy borders (pitfall)",
              demo: '<header class="record-header"><strong>Flat Fill + Harsh Borders + Shadows</strong><span class="record-status is-error">Visual clutter</span></header><div class="record-content"><div class="record-row"><span>Problem</span><strong class="is-error">Competing box outlines fragment the layout and hide true depth</strong></div></div>',
              caption:
                "When every plane shares the same fill and relies on thick outlines and shadows, chrome competes with actual information.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Three rules for a clean tonal surface scale",
        items: [
          {
            title: "Stay in one neutral hue",
            text: "All four surfaces should share the same cool or warm neutral undertone—mixing blue-gray and warm-gray breaks cohesion.",
          },
          {
            title: "Use 3%–6% lightness steps",
            text: "Light mode uses a slightly tinted canvas (S0) so crisp white cards (S2) lift cleanly; dark mode steps lighter with height (~4%–5% per level) so closer planes catch more ambient light.",
          },
          {
            title: "Cap the scale at 3–4 levels",
            text: "If a screen needs six nested layers, flatten the information architecture instead of inventing more shades of gray.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Check separation on lower-contrast displays",
        text: "A 1% lightness gap can vanish on bright monitors or office glare. Keep steps distinct enough to read at a glance, and back top overlays with light elevation or a `{c:specular-border}`.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["specular-border", "visual-hierarchy", "dark-mode", "shadow"],
      },
    ],
  },
});
