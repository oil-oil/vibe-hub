import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "wireframe",
  name: "Wireframe",
  cn: "线框图",
  cat: "产品规划",
  aliases: ["线框", "原型草图", "页面草图", "低保真原型"],
  tagline: "线框图是用灰块和占位线画出的页面骨架——只定「哪里放什么」，不谈颜色和字体。",
  desc: "先在纸上或让 AI 画一个灰块版页面：页头多高、首屏放什么、按钮在哪，都只用方框和文字标出。位置先在灰块上定下来，之后再上颜色和字体，需要改动的范围就小得多。线框负责定位置，视觉稿负责颜色和字体。",
  quote: "先别急着上颜色，帮我画个灰色的页面骨架：页头、首屏、三张卡片、页脚，位置排好就行。",
  references: [
    {
      title: "线框图",
      title_en: "Wireframe",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Website_wireframe",
    },
  ],
  learning: {
    assumes: "见过还没装修的房子户型图，或画过页面草稿。",
    outcome: "能分清线框图和视觉稿各自负责的阶段，并让 AI 先出线框确认结构再上样式。",
  },
  lessonPractice: {
    title: "AI 问你「首页做成什么样」，你现在只想确定区块位置。下面哪个回答更合适？",
    options: [
      {
        id: "wireframe-first",
        label: "先画灰色骨架：页头、首屏、卡片、页脚排好位置，颜色之后再说",
        correct: true,
        feedback: "对。线框图阶段只定结构，位置确认了再上视觉，要改的也最少。",
      },
      {
        id: "full-design",
        label: "直接给我做一版带渐变和字体的成品，看完再说",
        correct: false,
        feedback: "直接上视觉后，改一个区块位置往往连着改颜色、间距和字体；结构没定时这样改最贵。",
      },
      {
        id: "text-only",
        label: "把所有文字内容写好就行，页面怎么排你看着办",
        correct: false,
        feedback:
          "内容固然要先定，但区块位置也需要你确认——「看着办」容易做出和你想法偏差很大的结构。",
      },
    ],
    en: {
      title:
        'The AI asks "what should the homepage look like?" and you only want to settle block positions. Which reply fits?',
      options: [
        {
          id: "wireframe-first",
          label:
            "Draw a gray skeleton first: header, hero, cards, footer in position; colors later",
          correct: true,
          feedback:
            "Correct. The wireframe stage fixes structure only; visuals come after positions are confirmed, with the least to redo.",
        },
        {
          id: "full-design",
          label: "Build a finished version with gradients and fonts, and we'll react to it",
          correct: false,
          feedback:
            "With visuals already applied, moving one block drags colors, spacing, and fonts along—costliest time to restructure.",
        },
        {
          id: "text-only",
          label: "Just write all the copy; arrange the page however you like",
          correct: false,
          feedback:
            'Content does come first, but block positions need your confirmation too—"however you like" invites big drift.',
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "先出首页的线框图：灰色占位块就行，标出页头、首屏、三张能力卡和页脚的位置和大概高度。我确认位置以后，你再上颜色和字体。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Start with a wireframe of the homepage: gray placeholder blocks marking header, hero, three cards, and footer with rough heights. Once I confirm the positions, apply colors and fonts.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-wire-card"><div class="blk head"></div><div class="blk hero"></div><div class="blk-row"><i></i><i></i><i></i></div><b>灰色骨架：页头、首屏、三张卡片、页脚</b></div>',
  modules: [
    {
      type: "concept-visual",
      title: "先用灰块排好位置，再上颜色和字体",
      visualKind: "wireframe",
    },
    {
      type: "plain-explanation",
      title: "线框图管什么",
      items: [
        {
          title: "定位置和大小",
          text: "页头多高、首屏占多大、几张卡片怎么排——这些结构问题在线框阶段确认，改起来只动方框。",
        },
        {
          title: "写占位文字",
          text: "真实文案还没定时，用「一句主标题」「一段说明」这样的占位标注，别为了线框提前编内容。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "它不是什么",
      text: "线框图不是视觉稿：不带颜色、字体和图片，讨论它时别评价「好不好看」。它也不等于需求文档——需求说清「给谁用、要什么」，线框只管「摆在哪」。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["prd", "visual-hierarchy"],
    },
  ],
  en: {
    quote:
      "Hold off on colors—sketch a gray page skeleton first: header, hero, three cards, footer, just the positions.",
    tagline:
      'A wireframe is the page skeleton drawn in gray blocks and placeholder lines—it fixes "what goes where" before any colors or fonts.',
    desc: "Sketch the page in gray blocks first: how tall the header is, what sits in the hero, where the button goes. With positions settled, colors and fonts can be adjusted without reworking the layout. The wireframe fixes positions; the visual design handles colors and fonts.",
    learning: {
      assumes: "You have seen a floor plan or sketched a rough page layout.",
      outcome:
        "You can tell the wireframe stage from visual design, and ask an AI for a structural draft before styling.",
    },
    lessonPractice: {
      title:
        'The AI asks "what should the homepage look like?" and you only want to settle block positions. Which reply fits?',
      options: [
        {
          id: "wireframe-first",
          label:
            "Draw a gray skeleton first: header, hero, cards, footer in position; colors later",
          correct: true,
          feedback:
            "Correct. The wireframe stage fixes structure only; visuals come after positions are confirmed, minimizing rework.",
        },
        {
          id: "full-design",
          label: "Build a finished version with gradients and fonts, and we'll react to it",
          correct: false,
          feedback:
            "With visuals already applied, moving one block drags colors, spacing, and fonts along—costliest time to restructure.",
        },
        {
          id: "text-only",
          label: "Just write all the copy; arrange the page however you like",
          correct: false,
          feedback:
            'Content does come first, but block positions need your confirmation too—"however you like" invites big drift.',
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Start with a wireframe of the homepage: gray placeholder blocks marking header, hero, three cards, and footer with rough heights. Once I confirm the positions, apply colors and fonts.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "One homepage: wireframe and finished",
        visualKind: "wireframe",
      },
      {
        type: "plain-explanation",
        title: "What the wireframe owns",
        items: [
          {
            title: "Positions and sizes",
            text: "Header height, hero footprint, card arrangement—structure questions get settled here, and changes only move boxes.",
          },
          {
            title: "Placeholder text",
            text: 'Until real copy exists, label blocks as "one headline" or "one paragraph" instead of inventing content for the skeleton.',
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: 'A wireframe is not a visual mockup: no colors, fonts, or images, so don\'t judge it by looks. It is also not a requirements doc—requirements say "for whom and what," the wireframe says "where." With an AI, split the rounds: confirm structure on the wireframe, then ask for visuals.',
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["prd", "visual-hierarchy"],
      },
    ],
    demo: '<div class="wf-card wf-wire-card"><div class="blk head"></div><div class="blk hero"></div><div class="blk-row"><i></i><i></i><i></i></div><b>gray skeleton: header, hero, cards, footer</b></div>',
    distinctions: [
      {
        targetId: "prd",
        label: "PRD",
        text: "{c:prd} states for whom and what; {c:wireframe} only shows where each block sits on the page.",
      },
      {
        targetId: "visual-hierarchy",
        label: "Visual hierarchy",
        text: "{c:visual-hierarchy} decides which block reads first; {c:wireframe} is the gray skeleton you arrange before styling.",
      },
    ],
  },
  distinctions: [
    {
      targetId: "prd",
      label: "PRD",
      text: "{c:prd} 说清给谁用、要什么；{c:wireframe} 只画每个区块摆在页面哪里。",
    },
    {
      targetId: "visual-hierarchy",
      label: "视觉层级",
      text: "{c:visual-hierarchy} 决定哪个区块先被看到；{c:wireframe} 是上样式前安排位置的灰色骨架。",
    },
  ],
  prerequisites: ["hero"],
});
