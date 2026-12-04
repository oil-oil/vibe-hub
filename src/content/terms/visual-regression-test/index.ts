import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "visual-regression-test",
  name: "Visual Regression Test",
  cn: "视觉回归测试",
  cat: "测试",
  quote:
    "刚才只改了一点全局字体和按钮间距，功能测试全绿，结果手机上定价卡片的按钮直接被挤出屏幕了，怎么自动把这类样式跑偏抓出来？",
  tagline:
    "视觉回归测试是把改动前后的页面渲染截图逐像素比对，用来发现排版错位、遮挡或样式异常的自动化测试。",
  desc: "例如调整公共按钮样式或深色模式配色后，把首页和 390px 手机端的新截图与已审核的基线截图比对，标出差异像素区域。它能抓住功能测试查不出的画面走样，但遇到动态时间、随机推荐或有意改版时会产生差异，需要固定测试数据并人工确认后再更新基线。",
  aliases: [
    "Visual Regression",
    "Visual Regression Testing",
    "视觉回归",
    "截图对比测试",
    "像素对比测试",
  ],
  prerequisites: ["regression-test", "e2e-test"],
  references: [
    {
      title: "Playwright 视觉截图比对",
      title_en: "Playwright Visual Comparisons",
      source: "Playwright",
      url: "https://playwright.dev/docs/test-snapshots",
    },
    {
      title: "Storybook 视觉测试指南",
      title_en: "Storybook Visual Testing",
      source: "Storybook",
      url: "https://storybook.js.org/docs/writing-tests/visual-testing",
    },
  ],
  distinctions: [
    {
      targetId: "regression-test",
      label: "回归测试",
      text: "{c:regression-test} 关注原有业务流程和计算结果是否被改坏；{c:visual-regression-test} 专门比对真实渲染出的页面画面，抓出功能仍能跑通但样式错位、遮挡或溢出屏幕的问题。",
    },
    {
      targetId: "e2e-test",
      label: "端到端测试",
      text: "{c:e2e-test} 检验用户能否从头到尾点完操作并得到结果；{c:visual-regression-test} 检验这些页面在桌面和手机上看起来是否偏离基线，两者常配合运行。",
    },
  ],
  learning: {
    assumes: "遇到过“按钮还能点，但页面样式已经错位或被遮挡”的问题。",
    outcome:
      "知道何时要补视觉截图比对，并在差异报错时区分“意外样式破坏需修代码”还是“有意改版需审核后更新基线”。",
  },
  lessonPractice: {
    title:
      "你只改了顶部导航高度，但 CI 里的视觉回归测试在 390px 手机端定价卡片标出了 14% 像素差异，差异图显示主按钮被挤出了卡片边界。下一步最合适的是？",
    options: [
      {
        id: "fix-layout-first",
        label: "先排查导航或公共样式为何影响了定价卡片，修好错位后重跑截图比对",
        correct: true,
        feedback:
          "对。这次差异不是预期改版，而是意外的样式回归；必须先修布局问题，直到截图重新与基线一致。",
      },
      {
        id: "update-baseline-directly",
        label: "立刻运行更新基线命令，把当前新截图保存成正确参考让流水线变绿",
        correct: false,
        feedback:
          "盲目更新基线等于把已经错位的画面当成新标准存下来，缺陷会直接流入线上且以后再也抓不到。",
      },
      {
        id: "trust-e2e-only",
        label: "只要 E2E 测试还能点中定价按钮，就跳过这次视觉回归报错直接合并",
        correct: false,
        feedback:
          "按钮元素仍可点击不代表手机用户看得清或排布正常；跳过视觉告警会让排版破坏带到线上。",
      },
    ],
    en: {
      title:
        "You only adjusted the top navbar height, yet CI visual regression flags a 14% pixel diff on the 390px mobile pricing card where the button overflows the card. What should you do next?",
      options: [
        {
          id: "fix-layout-first",
          label: "Trace why the style edit affected the pricing card, fix the overflow, and rerun",
          correct: true,
          feedback:
            "Correct. This diff is an unintended layout regression, not an approved redesign, so fix the CSS until it matches the baseline again.",
        },
        {
          id: "update-baseline-directly",
          label: "Run the baseline update command right away so the new screenshot becomes green",
          correct: false,
          feedback:
            "Blindly updating baselines saves the broken layout as the new reference and ships the visual defect.",
        },
        {
          id: "trust-e2e-only",
          label: "Ignore the visual diff and merge as long as E2E tests can still click the button",
          correct: false,
          feedback:
            "A clickable element does not mean the mobile layout is readable or intact; skipping the alert ships broken UI.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请为首页定价区和结账页补上桌面与 390px 手机宽度的视觉回归测试：先把时间、价格和列表数据固定住再生成基线截图；以后比对发现像素差异时，先把差异图给我确认，不要自动覆盖基线。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add visual regression tests for the pricing section and checkout page at desktop and 390px mobile widths. Freeze dynamic dates and sample data before capturing baselines, and when diffs appear, show me the diff image instead of overwriting baselines automatically.",
    },
  },
  detailKind: "testing-delivery-concept",
  demo: '<div class="testing-delivery-preview tdv-visual-regression"><header><span>pricing-390px.png</span><b class="is-fail">14.2% diff</b></header><section><div><small>Baseline</small><i></i><em></em></div><div class="is-diff"><small>Diff</small><i></i><span class="tdv-vr-mask"><em class="is-shift"></em></span></div></section><footer>E2E ✓ · 像素比对 × 按钮溢出</footer></div>',
  modules: [
    {
      type: "concept-visual",
      title: "为什么功能测试全绿，视觉回归测试却能抓出排版跑偏",
      visualKind: "visual-regression-test",
    },
    {
      type: "plain-explanation",
      title: "用好视觉回归测试的关键动作",
      items: [
        {
          title: "看差异图决定“修代码”还是“更新基线”",
          text: "视觉回归报错只说明“画面变了”，不自动代表一定是 Bug。如果是意外挤压、折行或遮挡，就修样式代码；如果是主动换主题色或改版，人工核对差异图无误后再更新基线截图。",
        },
        {
          title: "先把会自己动的内容固定住",
          text: "当前时间、动画帧、随机头像或不同系统的字体渲染，都会在代码没改时制造假差异。截图前应固定测试数据、关闭动画，并在一致的运行环境（如同一 CI 镜像）里生成基线。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "视觉回归测试不是“截张图就算测试完了”，也不能替代功能测试。如果没人审核差异图就一键覆盖基线，它会失去拦错作用；如果页面文案或交互逻辑出错但外观恰好相似，仍需要功能断言来把关。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["regression-test", "e2e-test", "flaky-test"],
    },
  ],
  en: {
    quote:
      "I only tweaked global font sizes and button spacing—all functional tests stayed green, yet the mobile pricing button overflowed off-screen. How do we catch layout drift automatically?",
    tagline:
      "Visual regression testing compares rendered page screenshots pixel by pixel before and after a change to catch layout shifts, overlap, and styling breakage.",
    desc: "After editing shared buttons or dark-mode tokens, new desktop and 390px mobile screenshots are diffed against approved baselines to highlight changed regions. It catches broken UI that functional tests miss, but dynamic timestamps, animations, or intentional redesigns also create diffs, so test data must be frozen and diffs reviewed before updating baselines.",
    demo: '<div class="testing-delivery-preview tdv-visual-regression"><header><span>pricing-390px.png</span><b class="is-fail">14.2% diff</b></header><section><div><small>Baseline</small><i></i><em></em></div><div class="is-diff"><small>Diff</small><i></i><span class="tdv-vr-mask"><em class="is-shift"></em></span></div></section><footer>E2E ✓ · Pixel diff × Button overflow</footer></div>',
    learning: {
      assumes:
        "You have seen pages where buttons still click fine even though the layout broke or overlapped.",
      outcome:
        "Know when to add visual screenshot comparisons and distinguish unintended style regressions (fix CSS) from approved redesigns (update baseline).",
    },
    distinctions: [
      {
        targetId: "regression-test",
        label: "Regression Test",
        text: "A {c:regression-test} checks that existing business workflows and calculations still behave correctly. A {c:visual-regression-test} compares the rendered pixels to catch layout shifts, overlap, or overflow that functional runs miss.",
      },
      {
        targetId: "e2e-test",
        label: "End-to-End Test",
        text: "An {c:e2e-test} verifies a user can complete actions from start to finish in a browser. A {c:visual-regression-test} verifies those screens still look right against their visual baseline; teams often run both together.",
      },
    ],
    lessonPractice: {
      title:
        "You only adjusted the top navbar height, yet CI visual regression flags a 14% pixel diff on the 390px mobile pricing card where the button overflows the card. What should you do next?",
      options: [
        {
          id: "fix-layout-first",
          label: "Trace why the style edit affected the pricing card, fix the overflow, and rerun",
          correct: true,
          feedback:
            "Correct. This diff is an unintended layout regression, not an approved redesign, so fix the CSS until it matches the baseline again.",
        },
        {
          id: "update-baseline-directly",
          label: "Run the baseline update command right away so the new screenshot becomes green",
          correct: false,
          feedback:
            "Blindly updating baselines saves the broken layout as the new reference and ships the visual defect.",
        },
        {
          id: "trust-e2e-only",
          label: "Ignore the visual diff and merge as long as E2E tests can still click the button",
          correct: false,
          feedback:
            "A clickable element does not mean the mobile layout is readable or intact; skipping the alert ships broken UI.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add visual regression tests for the pricing section and checkout page at desktop and 390px mobile widths. Freeze dynamic dates and sample data before capturing baselines, and when diffs appear, show me the diff image instead of overwriting baselines automatically.",
    },
    modules: [
      {
        type: "concept-visual",
        title:
          "Why visual regression catches layout breakage even when functional tests stay green",
        visualKind: "visual-regression-test",
      },
      {
        type: "plain-explanation",
        title: "How to review and stabilize visual diffs",
        items: [
          {
            title: "Use the diff image to choose between fixing CSS or updating baselines",
            text: "A visual failure only says the rendered pixels changed. If you see unexpected wrapping, clipping, or overlap, fix the stylesheet; if you intentionally changed colors or typography, inspect the diff and update the baseline explicitly.",
          },
          {
            title: "Freeze moving content before taking screenshots",
            text: "Live clocks, animations, random avatars, and cross-OS font rendering can cause noisy diffs without code changes. Seed fixed data, pause animations, and capture baselines in a consistent environment such as CI.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "Visual regression testing is not a substitute for functional tests, and blindly running an update command defeats its purpose. It detects visual drift, while functional assertions still verify data accuracy and interactive behavior.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["regression-test", "e2e-test", "flaky-test"],
      },
    ],
  },
});
