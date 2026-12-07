import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "bleed-type",
  name: "Bleed Type",
  cn: "出血大字排版",
  cat: "文字",
  quote:
    "想把首屏或页脚的品牌大字做得像海报一样顶满左右边缘，甚至稍微裁掉一点边，但不能撑出横向滚动条。",
  tagline: "让超大展示字体紧贴甚至微微越过容器边缘裁切，借海报级尺度和负空间制造冲击力的排版手法。",
  desc: "品牌官网首屏、作品集封面或超大页脚常把品牌名用 `clamp()` 放大到撑满整行，并用负字距和微负边距贴齐画框边缘，形成强烈视觉记忆点。它只适用于极短的品牌名或 1–3 个词的展示标题，绝不能用于正文或按钮，且外层容器必须用 `overflow: clip` 防止把整页撑出横向滚动条。",
  aliases: [
    "出血字",
    "满幅出血大字",
    "Edge-to-Edge Display Type",
    "裁边大字",
    "Full-Bleed Typography",
  ],
  prerequisites: ["typography", "overflow"],
  references: [
    {
      title: "CSS overflow: clip 说明",
      title_en: "overflow (CSS property, including clip)",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/overflow",
    },
    {
      title: "使用 clamp() 实现流式展示字号",
      title_en: "clamp() CSS function",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/clamp",
    },
  ],
  distinctions: [
    {
      targetId: "typography",
      label: "排版",
      text: "{c:typography} 涵盖标题、正文、说明文字的整套字号与行距层级规范；{c:bleed-type} 是专用于首屏或页脚短展示词的夸张贴边裁切手法。",
    },
    {
      targetId: "overflow",
      label: "溢出",
      text: "{c:overflow} 是内容超出容器边界时的通用处理机制（隐藏、裁切或滚动）；{c:bleed-type} 主动利用超大字号配合 `overflow: clip` 制造贴边裁切感，而不是意外溢出 bug。",
    },
  ],
  learning: {
    assumes: "见过海报或品牌官网里撑满屏幕边缘的超大标题字。",
    outcome:
      "能向 AI 指定出血大字的字数上限、字距行高、`clamp()` 缩放区间和 `overflow: clip` 裁切保护，避免裁断关键信息或撑出横向滚动条。",
  },
  lessonPractice: {
    title:
      "设计师把官网首屏的品牌大字做成出血排版后，桌面端看着很有张力，但在 390px 手机端整个页面出现横向滚动条，且最后一个字母被裁掉一半看不清。该怎么改？",
    options: [
      {
        id: "clamp-and-clip",
        label:
          "用 clamp() 配合视口宽度自适应字号，外层加 overflow: clip，并控制裁切只落在安全装饰边",
        feedback:
          "对。`clamp()` 让大字在手机端等比缩小不挤爆关键字母，`overflow: clip` 则把微出血干净裁在区块内，不会触发整页横向滚动条。",
        correct: true,
      },
      {
        id: "body-hidden",
        label: "直接给整个 body 加 overflow-x: hidden，字号保持 220px 不变",
        feedback:
          "死写 220px 字号会让手机端一半品牌名都被切掉看不懂，而且全局 overflow-x: hidden 还会破坏页面里的 sticky 吸顶。",
        correct: false,
      },
      {
        id: "convert-image",
        label: "把所有标题和正文都做成固定宽度的图片贴上去",
        feedback:
          "把文字变成死图会丢失清晰度、响应式缩放、可选中复制和搜索引擎索引，不能替代规范的 CSS 展示排版。",
        correct: false,
      },
    ],
    en: {
      title:
        "A brand hero uses oversized bleed typography that looks bold on desktop, but on a 390px phone it causes horizontal page scrolling and slices off half the last letter. What is the right fix?",
      options: [
        {
          id: "clamp-and-clip",
          label:
            "Scale font size fluidly with clamp(), wrap the section in overflow: clip, and keep edge cropping subtle",
          feedback:
            "Correct. Fluid sizing keeps every letter legible on mobile while overflow: clip cleanly trims intentional bleed without triggering horizontal scrollbars.",
          correct: true,
        },
        {
          id: "body-hidden",
          label: "Keep the fixed 220px font size and put overflow-x: hidden on the whole body",
          feedback:
            "A fixed 220px size slices off core letters on mobile, and body-level overflow-x: hidden breaks position: sticky elsewhere on the page.",
          correct: false,
        },
        {
          id: "convert-image",
          label: "Export all headings and body text as fixed-width bitmap images",
          feedback:
            "Flattening typography into static images hurts sharpness, accessibility, text selection, and search indexing.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请给首屏或页脚的品牌展示词做「出血大字排版（Bleed Type）」：字号用 `clamp(3.2rem, 13vw, 11rem)` 随视口流式放大，字距收紧到 `-0.05em`、行高 `0.86`，通过微负左右边距让字形紧贴容器左右边缘；只用于 1–2 个短展示词，外层容器必须加 `overflow: clip` 防止产生横向滚动条，且不要在 `body` 上乱加 `overflow-x: hidden`。改完后在 1440px 与 390px 宽度下核验无横向滚动且字母可辨识。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Style the hero or footer display wordmark with Bleed Type: use fluid sizing via `clamp(3.2rem, 13vw, 11rem)`, tight tracking (`-0.05em`), and compact line-height (`0.86`), with slight negative horizontal margin so glyph edges kiss the frame. Restrict it to 1–2 short display words, apply `overflow: clip` on the immediate section container (not `overflow-x: hidden` on `body`), and verify zero horizontal overflow and clear legibility at 1440px and 390px.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="lex-card lex-bleed"><div class="lex-bl-frame"><span class="lex-bl-guide is-l" aria-hidden="true"></span><span class="lex-bl-guide is-r" aria-hidden="true"></span><div class="lex-bl-word" aria-hidden="true">STUDIO</div><div class="lex-bl-meta"><span>overflow: clip</span><em>-0.05em</em></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "对比容器内常规对齐、贴边出血裁切与漏加裁切保护的区别",
      visualKind: "bleed-type",
      example: {
        label: "出血大字排版对比演示",
        steps: [
          {
            id: "bleed-type__bleed",
            label: "贴边出血裁切",
            demo: '<header class="record-header"><strong>满幅出血 · overflow: clip</strong><span class="record-status is-success">海报级张力</span></header><div class="record-content"><div class="record-row"><span>边界控制</span><strong class="is-success">字形贴边微裁，画框外零溢出、无横向滚动条</strong></div></div>',
            caption:
              "收紧字距与行高后让字形紧贴甚至微微越过画框边缘，再由容器 `overflow: clip` 干净裁齐。",
            action: {
              label: "对比容器内常规对齐",
              target: "bleed-type__contained",
            },
          },
          {
            id: "bleed-type__contained",
            label: "容器内常规对齐",
            demo: '<header class="record-header"><strong>安全边距内对齐</strong><span class="record-status">稳妥克制</span></header><div class="record-content"><div class="record-row"><span>视觉特征</span><strong>四边留出均匀内边距，适合常规标题与长词组</strong></div></div>',
            caption:
              "留在内边距里稳妥易读，适合普通章节标题；但作为品牌海报视觉锚点时张力明显偏弱。",
            action: {
              label: "看漏加 clip 的横向溢出反例",
              target: "bleed-type__scroll-bug",
            },
          },
          {
            id: "bleed-type__scroll-bug",
            label: "漏加裁切（反例）",
            demo: '<header class="record-header"><strong>未设 overflow: clip</strong><span class="record-status is-error">撑出横向滚动条</span></header><div class="record-content"><div class="record-row"><span>风险后果</span><strong class="is-error">超出画框的字符把整页宽度撑破，手机端左右晃动</strong></div></div>',
            caption:
              "忘记在外层容器加 `overflow: clip` 时，负边距和超大字形会直接把整页撑出难看的横向滚动条。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "出血大字排版怎样做才不翻车",
      items: [
        {
          title: "优先用 overflow: clip，而不是全局 overflow-x: hidden",
          text: "`overflow: clip` 只把超出容器边缘的像素干脆裁掉，既不产生滚动容器，也不会像 `overflow: hidden` 那样意外让内部或下方的 `position: sticky` 失效。",
        },
        {
          title: "收紧字距与行高，只给极短词用",
          text: "超大字号下默认字距会显得松散，通常需要 `-0.04em` 到 `-0.06em` 的负字距与约 `0.85–0.92` 的紧凑行高；词太长会导致换行失控，应限定在 1–3 个短词。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "出血裁切不能影响信息辨识",
      text: "价格数字、关键警告、按钮标签或需要完整拼读的新品牌名，绝不能靠裁切掉半个字母来追求“设计感”。宁可只让字母贴齐边缘（0px 出血），也不要把关键语义切残。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["typography", "overflow", "editorial-split"],
    },
  ],
  en: {
    quote:
      "Make the hero or footer brand wordmark huge like a poster—hugging or slightly cropping at the edges without causing horizontal scrolling.",
    tagline:
      "Oversized display typography that pushes right against or slightly past its container edge to create poster-like scale and tension.",
    desc: "Landing heroes, portfolios, and bold footers often scale a short wordmark with `clamp()`, tighten letter-spacing, and let edges kiss or slightly bleed beyond the frame. Reserve it for 1–3 short display words—never body copy or buttons—and always wrap the section in `overflow: clip` so the page never grows a horizontal scrollbar.",
    demo: '<div class="lex-card lex-bleed"><div class="lex-bl-frame"><span class="lex-bl-guide is-l" aria-hidden="true"></span><span class="lex-bl-guide is-r" aria-hidden="true"></span><div class="lex-bl-word" aria-hidden="true">STUDIO</div><div class="lex-bl-meta"><span>overflow: clip</span><em>-0.05em</em></div></div></div>',
    learning: {
      assumes: "You have seen poster-like websites where huge display letters run edge to edge.",
      outcome:
        "Specify word limits, tight tracking, fluid `clamp()` sizing, and `overflow: clip` containment so bleed typography stays sharp without breaking layout width.",
    },
    distinctions: [
      {
        targetId: "typography",
        label: "Typography",
        text: "{c:typography} covers the full hierarchy of headings, body copy, and captions. {c:bleed-type} is a specialized edge-to-edge display treatment reserved for short focal wordmarks.",
      },
      {
        targetId: "overflow",
        label: "Overflow",
        text: "{c:overflow} is the general mechanism for content exceeding its box. {c:bleed-type} intentionally pairs oversized glyphs with `overflow: clip` for controlled poster cropping rather than accidental overflow.",
      },
    ],
    lessonPractice: {
      title:
        "A brand hero uses oversized bleed typography that looks bold on desktop, but on a 390px phone it causes horizontal page scrolling and slices off half the last letter. What is the right fix?",
      options: [
        {
          id: "clamp-and-clip",
          label:
            "Scale font size fluidly with clamp(), wrap the section in overflow: clip, and keep edge cropping subtle",
          feedback:
            "Correct. Fluid sizing keeps every letter legible on mobile while overflow: clip cleanly trims intentional bleed without triggering horizontal scrollbars.",
          correct: true,
        },
        {
          id: "body-hidden",
          label: "Keep the fixed 220px font size and put overflow-x: hidden on the whole body",
          feedback:
            "A fixed 220px size slices off core letters on mobile, and body-level overflow-x: hidden breaks position: sticky elsewhere on the page.",
          correct: false,
        },
        {
          id: "convert-image",
          label: "Export all headings and body text as fixed-width bitmap images",
          feedback:
            "Flattening typography into static images hurts sharpness, accessibility, text selection, and search indexing.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Style the hero or footer display wordmark with Bleed Type: use fluid sizing via `clamp(3.2rem, 13vw, 11rem)`, tight tracking (`-0.05em`), and compact line-height (`0.86`), with slight negative horizontal margin so glyph edges kiss the frame. Restrict it to 1–2 short display words, apply `overflow: clip` on the immediate section container (not `overflow-x: hidden` on `body`), and verify zero horizontal overflow and clear legibility at 1440px and 390px.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Compare contained headings, controlled edge bleed, and unclipped overflow",
        visualKind: "bleed-type",
        example: {
          label: "Bleed type comparison",
          steps: [
            {
              id: "bleed-type__bleed",
              label: "Edge bleed",
              demo: '<header class="record-header"><strong>Full-bleed · overflow: clip</strong><span class="record-status is-success">Poster tension</span></header><div class="record-content"><div class="record-row"><span>Containment</span><strong class="is-success">Glyphs kiss the edges with zero horizontal scrollbar</strong></div></div>',
              caption:
                "Tight tracking and fluid scale push the wordmark to the frame edges while `overflow: clip` trims cleanly.",
              action: {
                label: "Compare contained alignment",
                target: "bleed-type__contained",
              },
            },
            {
              id: "bleed-type__contained",
              label: "Contained",
              demo: '<header class="record-header"><strong>Standard padded container</strong><span class="record-status">Safe &amp; calm</span></header><div class="record-content"><div class="record-row"><span>Visual feel</span><strong>Even inner padding suits standard headings and longer phrases</strong></div></div>',
              caption:
                "Keeping standard container padding is safe for normal headlines, but lacks poster-level visual punch.",
              action: {
                label: "See missing overflow: clip bug",
                target: "bleed-type__scroll-bug",
              },
            },
            {
              id: "bleed-type__scroll-bug",
              label: "Unclipped (pitfall)",
              demo: '<header class="record-header"><strong>Missing overflow: clip</strong><span class="record-status is-error">Horizontal scrollbar</span></header><div class="record-content"><div class="record-row"><span>Consequence</span><strong class="is-error">Oversized glyphs widen the viewport and make mobile wobble</strong></div></div>',
              caption:
                "Without `overflow: clip` on the section container, negative margins push past the viewport and create unwanted horizontal scrolling.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "How to keep bleed type crisp and safe",
        items: [
          {
            title: "Use overflow: clip instead of body-level overflow-x: hidden",
            text: "`overflow: clip` trims overflowing glyph edges without creating a scroll container, so `position: sticky` elements elsewhere keep working.",
          },
          {
            title: "Tighten tracking and limit word count",
            text: "Display type looks loose at large sizes; pull letter-spacing to roughly `-0.04em` to `-0.06em` with tight `0.85–0.92` line-height, and stick to 1–3 short words.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Never crop away essential meaning",
        text: "Prices, warnings, button labels, or unfamiliar names must remain fully readable. When in doubt, align glyphs flush to the edge (0px bleed) instead of slicing critical characters.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["typography", "overflow", "editorial-split"],
      },
    ],
  },
});
