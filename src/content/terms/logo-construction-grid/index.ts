import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "logo-construction-grid",
  name: "Logo Construction Grid",
  cn: "标志几何制图网格",
  cat: "品牌标识",
  aliases: ["Logo 制图网格", "标志规范网格", "构造网格"],
  prerequisites: ["logo", "grid"],
  quote: "把这个标志的弧度和比例对齐到规整的几何网格里，别让线条看起来歪歪扭扭、粗细不一。",
  tagline: "用同心圆、等距线和固定比例格校准标志的弧度、粗细与对齐关系的底层参考网格。",
  desc: "随手画出的图形常常左边弧度大、右边笔画细，放大看总觉得有点“歪”。品牌规范里用几何制图网格把圆角半径、线条粗细和斜线角度对齐成固定倍数，成品立刻变得精密耐看。但网格是辅助工具不是教条——人的眼睛看圆和三角形天生有视错觉，校准完数学网格后，通常还要做一点“视觉微调”才显得真正居中对齐。",
  distinctions: [
    {
      targetId: "grid",
      label: "页面网格",
      text: "网页 {c:grid} 用来排布整页的卡片和栏目；{c:logo-construction-grid} 专门用来规范单个标志自身的线条粗细、圆弧和比例。",
    },
  ],
  learning: {
    assumes: "觉得手绘或 AI 初稿标志轮廓发虚、不够工整，想理解专业标志为什么显得精密。",
    outcome: "理解几何制图网格用来统一弧度与笔画，且知道必要时要尊重人眼视觉平衡。",
  },
  references: [
    {
      title: "Optical Effects in User Interfaces",
      title_en: "Optical Effects in User Interfaces",
      source: "Slava Shestopalov",
      url: "https://medium.com/design-bridges/optical-effects-9fca82b4cd9a",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M100 12a48 48 0 1 0 .01 0M69 52h32V35l29 25-29 25V68H69Z"/><path d="M12 12H188M12 108H188M52 0V120M148 0V120M0 60H200" fill="none" stroke="var(--brand)" stroke-width="1"/></svg>',
  modules: [
    {
      type: "concept-visual",
      title: "打开辅助线看圆弧如何对齐",
      visualKind: "logo-construction-grid",
      example: {
        label: "标志几何制图网格",
        steps: [
          {
            id: "logo-construction-grid__0",
            label: "统一笔画粗细与圆角倍数",
            demo: "<div>统一笔画粗细与圆角倍数</div>",
            caption: "线条宽度和圆弧半径按同一模数走，标志就算极其简单也会透出工业级的克制精密感。",
            action: {
              label: "数学对齐之后，靠人眼收尾",
              target: "logo-construction-grid__1",
            },
          },
          {
            id: "logo-construction-grid__1",
            label: "数学对齐之后，靠人眼收尾",
            demo: "<div>数学对齐之后，靠人眼收尾</div>",
            caption:
              "比如一个向右的播放三角形，数学居中放到圆里会显得偏左；稍微往右挪一点，人眼看着才真正正中。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "统一笔画粗细与圆角倍数",
          text: "线条宽度和圆弧半径按同一模数走，标志就算极其简单也会透出工业级的克制精密感。",
        },
        {
          title: "数学对齐之后，靠人眼收尾",
          text: "比如一个向右的播放三角形，数学居中放到圆里会显得偏左；稍微往右挪一点，人眼看着才真正正中。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "别为了炫耀“黄金比例”把一堆根本没贴合轮廓的同心圆硬叠在标志上——真正好的制图网格是用来修正瑕疵的，不是做完后再强行画上去装专业的。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["logo", "grid"],
    },
  ],
  lessonPractice: {
    title:
      "把一个向右指的三角形播放图标按数学坐标精确放进正圆正中心后，肉眼看着总觉得图标偏左。该怎么处理？",
    options: [
      {
        id: "optical-balance",
        label: "稍微向右做一点视觉微调，让人眼感觉重心落在圆心",
        feedback: "对。三角形重心偏左，数学居中不等于视觉居中，网格之后要以人眼观感收尾。",
        correct: true,
      },
      {
        id: "keep-math-only",
        label: "坚持数学坐标一像素都不能动，人眼看偏了是错觉",
        feedback: "设计最终是给人眼看的，忽略视觉平衡会让图标一直显得别扭。",
        correct: false,
      },
      {
        id: "add-more-circles",
        label: "在图标上再叠十几个参考圆证明它符合比例",
        feedback: "参考线不会改变成品看起来偏左的事实。",
        correct: false,
      },
    ],
    en: {
      title:
        "A right-pointing play triangle is mathematically centered inside a circle, yet it visibly feels shifted to the left. What should you do?",
      options: [
        {
          id: "optical-balance",
          label:
            "Nudge it slightly to the right for optical balance so it looks truly centered to the human eye",
          feedback:
            "Correct. Because a triangle carries more visual weight on its flat left side, optical adjustment finishes what the grid starts.",
          correct: true,
        },
        {
          id: "keep-math-only",
          label: "Leave it locked to exact math coordinates because visual feel is an illusion",
          feedback: "Interfaces are judged by human eyes, not bounding boxes.",
          correct: false,
        },
        {
          id: "add-more-circles",
          label: "Overlay more guide circles to prove it matches the math",
          feedback: "Extra guide lines never fix a visibly off-balance mark.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "帮我把这套极简矢量标志按规整的几何网格重绘：统一所有线条粗细和转角圆弧半径，去掉杂乱的锚点和歪斜边角，同时微调视觉重心让它在圆形和方形容器里都显得端正居中。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Redraw this minimal vector mark on a clean geometric construction grid: unify stroke widths and corner radii, clean up uneven curves, and apply optical balancing so it looks genuinely centered inside both square and circular frames.",
    },
  },
  en: {
    quote:
      "Clean up the curves and proportions of this mark on a proper geometric grid so the strokes stop looking uneven.",
    tagline:
      "An underlying system of circles, angles, and unit squares used to unify a logo's stroke weights, radii, and proportions.",
    desc: "A construction grid turns a rough sketch into a crisp, repeatable mark by locking curve radii and stroke thickness to shared ratios. Treat it as a calibration tool rather than dogma: after snapping to math, apply slight optical adjustments so asymmetric shapes like triangles genuinely look centered.",
    demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M100 12a48 48 0 1 0 .01 0M69 52h32V35l29 25-29 25V68H69Z"/><path d="M12 12H188M12 108H188M52 0V120M148 0V120M0 60H200" fill="none" stroke="var(--brand)" stroke-width="1"/></svg>',
    modules: [
      {
        type: "concept-visual",
        title: "How do the curves meet the guides?",
        visualKind: "logo-construction-grid",
        example: {
          label: "Logo Construction Grid",
          steps: [
            {
              id: "logo-construction-grid__0",
              label: "Repeat a unit",
              demo: "<div>Repeat a unit</div>",
              caption: "Build stroke widths and corner radii from a common measure.",
              action: {
                label: "Check by eye",
                target: "logo-construction-grid__1",
              },
            },
            {
              id: "logo-construction-grid__1",
              label: "Check by eye",
              demo: "<div>Check by eye</div>",
              caption: "Adjust the result if a mathematically centered shape looks off balance.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Repeat a unit",
            text: "Build stroke widths and corner radii from a common measure.",
          },
          {
            title: "Check by eye",
            text: "Adjust the result if a mathematically centered shape looks off balance.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Keep only guides that actually explain an edge or curve.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["logo", "grid"],
      },
    ],
    lessonPractice: {
      title:
        "A right-pointing play triangle is mathematically centered inside a circle, yet it visibly feels shifted to the left. What should you do?",
      options: [
        {
          id: "optical-balance",
          label:
            "Nudge it slightly to the right for optical balance so it looks truly centered to the human eye",
          feedback:
            "Correct. Because a triangle carries more visual weight on its flat left side, optical adjustment finishes what the grid starts.",
          correct: true,
        },
        {
          id: "keep-math-only",
          label: "Leave it locked to exact math coordinates because visual feel is an illusion",
          feedback: "Interfaces are judged by human eyes, not bounding boxes.",
          correct: false,
        },
        {
          id: "add-more-circles",
          label: "Overlay more guide circles to prove it matches the math",
          feedback: "Extra guide lines never fix a visibly off-balance mark.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Redraw this minimal vector mark on a clean geometric construction grid: unify stroke widths and corner radii, clean up uneven curves, and apply optical balancing so it looks genuinely centered inside both square and circular frames.",
    },
    learning: {
      assumes:
        "Clean up the curves and proportions of this mark on a proper geometric grid so the strokes stop looking uneven.",
      outcome:
        "How do the curves meet the guides? Build stroke widths and corner radii from a common measure.",
    },
    distinctions: [
      {
        targetId: "grid",
        label: "Grid",
        text: "{c:grid} organizes elements across a layout. An underlying system of circles, angles, and unit squares used to unify a logo's stroke weights, radii, and proportions.",
      },
    ],
  },
});
