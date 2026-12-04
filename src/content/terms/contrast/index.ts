import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "contrast",
  name: "Contrast",
  cn: "对比度",
  cat: "外观",
  aliases: ["颜色对比", "明暗对比", "前景背景对比"],
  tagline: "对比度是指文字与背景之间的明暗反差，直接决定内容是否清晰可辨。",
  desc: "灰底页面上放一段浅灰说明文字，眯起眼看几乎消失——这就是对比度不足。想让「看不清」变成可检查的要求，就跟 AI 说「正文和背景的对比度至少 4.5:1」，这是行业通用门槛，辅助性文字也建议 3:1 以上。深色模式翻车多因为它：黑底直接配灰字，看起来有层次，实际已经低于门槛。",
  quote: "页面上那段灰色说明文字太费眼了，帮我调清楚一点。",
  references: [
    {
      title: "对比度（无障碍）",
      title_en: "Contrast (accessibility)",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Color_contrast",
    },
  ],
  learning: {
    assumes: "遇到过手机阳光下看不清屏幕文字的情况。",
    outcome: "能把「看不清」翻译成对比度要求（正文 4.5:1），并知道深色模式要单独检查一遍。",
  },
  lessonPractice: {
    title: "深色模式上线后有人反馈「正文看着费眼」。下面哪个描述最可能定位到问题？",
    options: [
      {
        id: "contrast-ratio",
        label: "检查正文文字的对比度到没到 4.5:1",
        correct: true,
        feedback:
          "对。深色模式最常见的翻车就是背景变黑了、文字还是原来那档灰，对比度掉到门槛以下。用比值说话，AI 才知道改到什么程度。",
      },
      {
        id: "font-size",
        label: "把正文字号整体调大两个型号，让字更容易辨认",
        correct: false,
        feedback: "字号变大只是让字更大，颜色差别没变的话还是费眼；先查对比度。",
      },
      {
        id: "more-color",
        label: "给文字换成更亮的品牌色，让它在页面上更显眼",
        correct: false,
        feedback: "换色不等于达标：亮色在黑底上可能够，在灰底上可能不够，还是要按比值检查。",
      },
    ],
    en: {
      title:
        "After dark mode ships, someone says the body text strains their eyes. Which description most likely pinpoints the problem?",
      options: [
        {
          id: "contrast-ratio",
          label: "Check whether body text contrast reaches 4.5:1",
          correct: true,
          feedback:
            "Correct. The background turned black while the text kept its gray, dropping below the threshold. The ratio gives the AI a concrete target.",
        },
        {
          id: "font-size",
          label: "Bump the body font two sizes larger so words are easier to make out",
          correct: false,
          feedback:
            "Larger type stays hard to read if the color difference is unchanged; check contrast first.",
        },
        {
          id: "more-color",
          label: "Switch the text to a brighter brand color so it stands out more",
          correct: false,
          feedback:
            "A different color is not automatically compliant—bright may pass on black and fail on gray; verify by ratio.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "把页面上对比度不足的文字修一遍：要读的文字和背景至少 4.5:1，大标题和图标至少 3:1，深色模式下重新检查一遍。改完列一下哪些地方改了颜色。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Fix the low-contrast text on the page: readable text versus background at least 4.5:1, large headlines and icons at least 3:1, and re-check in dark mode. List which colors you changed.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-contrast-card"><span class="bad">浅灰底上的浅灰字</span><span class="ok">同底深字</span><b>差别够大才看得清</b></div>',
  modules: [
    {
      type: "concept-visual",
      title: "文字和背景的明暗差别，够不够看得清",
      visualKind: "contrast",
    },
    {
      type: "plain-explanation",
      title: "两个够用的门槛",
      items: [
        {
          title: "正文 4.5:1",
          text: "要认真阅读的文字（标题、正文、按钮文字）和背景的比值至少 4.5 比 1，这是行业通用的 readability 门槛。",
        },
        {
          title: "辅助文字 3:1",
          text: "占位提示、图标、装饰性标签这类不承担阅读任务的，3:1 起步——再低就等同看不见。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "它不是什么",
      text: "对比度不是「颜色好不好看」——配色审美是另一回事，对比度只回答看得清看不清。它也不只看文字：图标、按钮边框、表单描线同样有门槛。深色模式要单独查一遍，别沿用浅色模式那档文字色。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["typography", "accessibility"],
    },
  ],
  en: {
    quote: "That gray helper text on the page strains my eyes—make it readable.",
    tagline:
      "Contrast is the brightness difference between text and background—big enough to read; light gray on light gray is not.",
    desc: 'Light gray body text on a gray background almost vanishes when you squint—that is insufficient contrast. To turn "hard to read" into a checkable requirement, tell the AI "keep body text at 4.5:1 contrast against the background," the common industry threshold. Dark mode fails here most often: black backgrounds paired with the old gray look layered but sit below the line.',
    learning: {
      assumes: "You have struggled to read a phone screen in sunlight.",
      outcome:
        'You can turn "hard to read" into a contrast requirement (4.5:1 for body) and know to re-check dark mode.',
    },
    lessonPractice: {
      title:
        "After dark mode ships, someone says the body text strains their eyes. Which description most likely pinpoints the problem?",
      options: [
        {
          id: "contrast-ratio",
          label: "Check whether body text contrast reaches 4.5:1",
          correct: true,
          feedback:
            "Correct. The background turned black while the text kept its gray, dropping below the threshold. The ratio gives the AI a concrete target.",
        },
        {
          id: "font-size",
          label: "Bump the body font two sizes larger so words are easier to make out",
          correct: false,
          feedback:
            "Larger type stays hard to read if the color difference is unchanged; check contrast first.",
        },
        {
          id: "more-color",
          label: "Switch the text to a brighter brand color so it stands out more",
          correct: false,
          feedback:
            "A different color is not automatically compliant—bright may pass on black and fail on gray; verify by ratio.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Fix the low-contrast text on the page: readable text versus background at least 4.5:1, large headlines and icons at least 3:1, and re-check in dark mode. List which colors you changed.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "One sentence, two contrast levels",
        visualKind: "contrast",
      },
      {
        type: "plain-explanation",
        title: "Two thresholds that suffice",
        items: [
          {
            title: "Readable text 4.5:1",
            text: "Headings, body, captions, button labels—everything meant for real reading needs at least 4.5:1 against its background.",
          },
          {
            title: "Large text and icons 3:1",
            text: "Big headlines, icons, and button borders that carry no paragraph-level reading duty start at 3:1—anything lower becomes invisible.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: 'Contrast is not "do the colors look good"—aesthetics is a separate question; contrast only answers legibility. It covers more than text: icons, button borders, and form outlines have thresholds too. Re-check dark mode separately instead of reusing the light-mode text colors.',
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["typography", "accessibility"],
      },
    ],
    demo: '<div class="wf-card wf-contrast-card"><span class="bad">light gray on light gray</span><span class="ok">dark text, same bg</span><b>big enough difference to read</b></div>',
    distinctions: [
      {
        targetId: "dark-mode",
        label: "Dark mode",
        text: "{c:dark-mode} flips the palette; {c:contrast} is what you re-check afterwards so text stays readable on the new background.",
      },
      {
        targetId: "typography",
        label: "Typography",
        text: "{c:typography} sizes and weights text for scanning; {c:contrast} decides whether that text is readable against its background at all.",
      },
    ],
  },
  distinctions: [
    {
      targetId: "dark-mode",
      label: "深色模式",
      text: "{c:dark-mode} 把配色反过来；{c:contrast} 是翻完后要重新检查的东西，保证文字在新背景上仍然看得清。",
    },
    {
      targetId: "typography",
      label: "排版",
      text: "{c:typography} 用大小和粗细排文字的阅读顺序；{c:contrast} 决定这些文字在背景上能不能看清。",
    },
  ],
  prerequisites: ["dark-mode"],
});
