import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "visual-hierarchy",
  name: "Visual Hierarchy",
  cn: "视觉层级",
  cat: "外观",
  aliases: ["信息层级", "视觉优先级"],
  tagline: "视觉层级是让访客按你想要的顺序看页面——先看主标题，再看说明，最后注意到按钮。",
  desc: "打开一个页面，视线最先落在哪里、接着看什么，不是访客随机决定的，是字号、颜色、位置共同引导的。标题最大最粗所以先被看到，说明浅一档所以第二眼才读，按钮有底色所以最后跳出来。页面「看起来乱」多半不是内容问题，是所有东西一样大、一样重，眼睛不知道从哪开始。",
  quote:
    "这个页面看起来特别乱，什么都一样大。帮我排个主次：主标题最突出，说明次要一点，按钮最显眼。",
  references: [
    {
      title: "视觉层级",
      title_en: "Visual hierarchy",
      source: "Interaction Design Foundation",
      url: "https://www.interaction-design.org/literature/topics/visual-hierarchy",
    },
  ],
  learning: {
    assumes: "扫过一眼海报或公众号文章，能说出它的标题是什么。",
    outcome: "能诊断「页面乱」是不是层级问题，并告诉 AI 按主次分配字号、颜色深浅和位置。",
  },
  lessonPractice: {
    title:
      "访客反馈首页「找不到重点」。看了页面发现标题、说明、按钮的字号几乎一样。下一步跟 AI 怎么说？",
    options: [
      {
        id: "assign-levels",
        label: "按主次分层：主标题明显大于说明，主要按钮用底色突出",
        correct: true,
        feedback:
          "对。让每层拉开差距（大小、颜色、底色），视线自然顺着「标题→说明→按钮」走，重点自己浮出来。",
      },
      {
        id: "more-content",
        label: "在页面顶部再加一条大横幅写「重点在这里」",
        correct: false,
        feedback: "再加一个同样大的元素只会多一个争抢视线的东西，乱上加乱。",
      },
      {
        id: "shrink-all",
        label: "把所有文字整体缩小，页面就显得不挤了",
        correct: false,
        feedback: "全部缩小后彼此的差距没变，依然分不出主次；挤和乱是两个问题。",
      },
    ],
    en: {
      title:
        'Visitors say the homepage "has no focus." The title, description, and buttons are nearly the same size. What do you tell the AI?',
      options: [
        {
          id: "assign-levels",
          label:
            "Layer by importance: headline clearly larger, description secondary, main button filled",
          correct: true,
          feedback:
            "Correct. Widen the gaps (size, color, fill) so the eye travels title → description → button, and the focus emerges on its own.",
        },
        {
          id: "more-content",
          label: 'Add a big banner at the top saying "the focus is here"',
          correct: false,
          feedback:
            "Another same-sized element just joins the fight for attention, adding clutter.",
        },
        {
          id: "shrink-all",
          label: "Shrink all the text so the page feels less crowded",
          correct: false,
          feedback:
            "Uniformly smaller text keeps the same ratios—still no order. Crowded and unordered are different problems.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "首页的层级重新排一下：主标题最大最粗，说明文字小一档、颜色浅一档，主要按钮保留底色，其他元素都别抢。改完我截图眯眼看一眼，第一眼落点应该是主标题。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Re-layer the homepage: headline biggest and boldest, description one step smaller and lighter, main button keeps its fill, nothing else competes. Afterward I'll squint at a screenshot—the first thing my eye lands on should be the headline.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-hierarchy-card"><b class="h1">大标题</b><span class="h2">说明浅一档</span><em class="btn">按钮有底色</em><b>大小、深浅、底色各管一层</b></div>',
  modules: [
    {
      type: "concept-visual",
      title: "一样大 vs 分了层",
      visualKind: "visual-hierarchy",
    },
    {
      type: "plain-explanation",
      title: "分层的三种手段",
      items: [
        {
          title: "大小",
          text: "越重要的越大。主标题明显大于副标题，副标题明显大于正文——差距要拉开到一眼能分。",
        },
        {
          title: "颜色深浅",
          text: "重要内容用深色，次要内容浅一档；全页一个颜色深浅就等于没有主次。",
        },
        {
          title: "位置和底色",
          text: "页面越靠上越先被看到；按钮靠底色而不是靠字号跳出，图片本身就是视觉锚点。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "它不是什么",
      text: "视觉层级不等于排版——排版只负责文字本身，层级管所有元素（按钮底色、图片、位置）被看到的先后。它也不是「内容顺序」：内容按阅读逻辑排，层级决定每块被看到的快慢。诊断口诀：眯眼看页面，第一落点是不是你想让访客先看的那个。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["hero", "wireframe"],
    },
  ],
  en: {
    quote:
      "This page feels chaotic—everything is the same size. Layer it: headline dominant, description secondary, button most visible.",
    tagline:
      "Visual hierarchy makes visitors read the page in your intended order—headline first, description next, button last.",
    desc: 'Where the eye lands first on a page is not random: size, color, and position steer it. The headline is biggest and boldest so it lands first; the description sits one shade lighter so it reads second; the button carries a fill so it pops last. A page that "looks messy" usually has everything equally large and equally heavy, leaving the eye nowhere to start.',
    learning: {
      assumes: "You have glanced at a poster and could name its headline.",
      outcome:
        'You can tell whether "messy" is a hierarchy problem, and direct the AI to assign size, shade, and position by importance.',
    },
    lessonPractice: {
      title:
        'Visitors say the homepage "has no focus." The title, description, and buttons are nearly the same size. What do you tell the AI?',
      options: [
        {
          id: "assign-levels",
          label:
            "Layer by importance: headline clearly larger, description secondary, main button filled",
          correct: true,
          feedback:
            "Correct. Widen the gaps (size, color, fill) so the eye travels title → description → button, and the focus emerges on its own.",
        },
        {
          id: "more-content",
          label: 'Add a big banner at the top saying "the focus is here"',
          correct: false,
          feedback:
            "Another same-sized element just joins the fight for attention, adding clutter.",
        },
        {
          id: "shrink-all",
          label: "Shrink all the text so the page feels less crowded",
          correct: false,
          feedback:
            "Uniformly smaller text keeps the same ratios—still no order. Crowded and unordered are different problems.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Re-layer the homepage: headline biggest and boldest, description one step smaller and lighter, main button keeps its fill, nothing else competes. Afterward I'll squint at a screenshot—the first thing my eye lands on should be the headline.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Same size versus layered",
        visualKind: "visual-hierarchy",
      },
      {
        type: "plain-explanation",
        title: "Three ways to layer",
        items: [
          {
            title: "Size",
            text: "More important means bigger. Headline clearly above subtitle, subtitle clearly above body—gaps wide enough to tell apart at a glance.",
          },
          {
            title: "Shade and fill",
            text: "Key content in dark ink, secondary one shade lighter; buttons stand out by fill rather than font size.",
          },
          {
            title: "Position",
            text: "Higher on the page gets seen sooner—things in the hero are noticed before anything at the bottom.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: 'Hierarchy is not typography—typography governs text size and weight, while hierarchy also covers color, position, and fill. It is not "content order" either: content follows reading logic, hierarchy decides how fast each block gets seen; they cooperate but differ. The diagnostic: squint at the page and check whether the first landing point is the one you wanted.',
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["hero", "wireframe"],
      },
    ],
    demo: '<div class="wf-card wf-hierarchy-card"><b class="h1">Headline</b><span class="h2">description, lighter</span><em class="btn">filled button</em><b>size, shade, and fill each own a layer</b></div>',
    distinctions: [
      {
        targetId: "typography",
        label: "Typography",
        text: "{c:typography} governs text alone; {c:visual-hierarchy} steers attention across everything—buttons, images, position included.",
      },
      {
        targetId: "wireframe",
        label: "Wireframe",
        text: "{c:wireframe} arranges which block sits where; {c:visual-hierarchy} decides which of those blocks gets seen first.",
      },
    ],
  },
  distinctions: [
    {
      targetId: "typography",
      label: "排版",
      text: "{c:typography} 只负责文字本身的大小粗细和间距；{c:visual-hierarchy} 管所有元素的先后——按钮底色、图片、位置都算。",
    },
    {
      targetId: "wireframe",
      label: "线框图",
      text: "{c:wireframe} 安排每个区块摆在哪；{c:visual-hierarchy} 决定这些区块里哪个先被看到。",
    },
  ],
  prerequisites: ["typography"],
});
