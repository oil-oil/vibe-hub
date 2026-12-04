import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "html",
  name: "HTML",
  cn: "HTML",
  cat: "网页基础",
  aliases: ["HTML 页面结构", "超文本标记语言"],
  tagline: "HTML 是用标签描述网页内容结构、供浏览器渲染页面的标记语言",
  desc: "它用标签标出标题、段落、图片、链接和按钮。例如，产品页面的内容层级由 HTML 组织；视觉样式通常交给 CSS，复杂交互需要 JavaScript。",
  quote: "AI 写出来的代码里一堆 < > 和英文单词，这些东西是干嘛的？",
  lessonPractice: {
    title: "文章页的大标题只是放大的普通文字，“查看原文”也是可点击的普通容器。应该怎样修改？",
    options: [
      {
        id: "semantic-elements",
        label: "用合适的 HTML 标题和链接元素表达结构与跳转",
        correct: true,
        feedback: "HTML 元素会把标题层级和链接角色交给浏览器识别，页面外观仍可继续由 CSS 控制。",
      },
      {
        id: "visual-styling-only",
        label: "保留现有容器，只继续加大字号并换成更醒目的颜色",
        correct: false,
        feedback: "视觉样式能改变外观，却不会让浏览器、键盘和辅助技术识别标题结构或链接角色。",
      },
      {
        id: "flatten-to-image",
        label: "把标题和原文入口做进一张图片，再给整张图绑定点击",
        correct: false,
        feedback: "图片会丢失可选择文字和清楚的内容结构，入口范围与含义也难以被正确识别。",
      },
    ],
    en: {
      title:
        "An article's main heading is only enlarged generic text, and View source is a clickable generic container. How should this be fixed?",
      options: [
        {
          id: "semantic-elements",
          label: "Use appropriate HTML heading and link elements for the structure and navigation",
          correct: true,
          feedback:
            "HTML elements expose heading hierarchy and link behavior to the browser while CSS can still control appearance.",
        },
        {
          id: "visual-styling-only",
          label: "Keep the generic containers and only increase the size and color contrast",
          correct: false,
          feedback:
            "Visual styling changes appearance but does not give browsers, keyboards, or assistive tools the missing roles.",
        },
        {
          id: "flatten-to-image",
          label:
            "Put the heading and source action into one image and make the whole image clickable",
          correct: false,
          feedback:
            "An image removes selectable text and clear document structure, and its single click target obscures the action's meaning.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请先检查这篇文章的 HTML 结构：页面主标题使用正确的标题元素，“查看原文”使用真实链接，普通操作使用按钮。保留现有视觉样式，并用键盘确认链接和按钮都能正常访问。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Review this article's HTML structure: use the correct heading element for the page title, a real link for View source, and buttons for actions. Preserve the visual styling and verify every link and button with a keyboard.",
    },
  },
  references: [
    {
      title: "用 HTML 组织内容",
      title_en: "Structuring content with HTML",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content",
    },
    {
      title: "HTML：超文本标记语言",
      title_en: "HTML: HyperText Markup Language",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
    },
  ],
  demo: '<div class="html-demo">\n    <div class="html-tree">\n      <span class="html-node">&lt;html&gt;</span>\n      <span class="html-node html-d1">&lt;head&gt; <em>元信息</em></span>\n      <span class="html-node html-d1">&lt;body&gt;</span>\n      <span class="html-node html-d2">&lt;h1&gt; <em>标题</em></span>\n      <span class="html-node html-d2">&lt;p&gt; <em>段落</em></span>\n      <span class="html-node html-d2">&lt;a&gt; <em>链接</em></span>\n    </div>\n    <span class="html-arrow">→</span>\n    <div class="html-page">\n      <b style="font-size:14px;color:var(--text)">小狸的主页</b>\n      <span style="font-size:12px;color:var(--text-2)">我喜欢爬山和拍照。</span>\n      <span style="font-size:12px;color:var(--brand);text-decoration:underline">看我的相册 →</span>\n    </div>\n  </div>',
  use: [
    {
      t: "把标题、图片和章节组织成清楚的网页结构",
      m: "html-reading",
    },
    {
      t: "<b>制作可直接分享的页面</b>：官网、落地页、图文文章和报告，发一个网址就能在浏览器打开",
      m: "html-share",
    },
    {
      t: "<b>加入图片、链接和交互</b>：页面可以跳转、填写表单、播放媒体或触发操作",
      m: "html-interactive",
    },
    {
      t: "把 Markdown 内容转成需要正式呈现的网页",
      m: "html-from-markdown",
    },
  ],
  dont: [
    {
      t: "标签打开后没有正确关闭，容易破坏后续结构",
      m: "html-unclosed-bad",
      bad: true,
    },
    {
      t: "标签交叉嵌套，浏览器难以得到预期结构",
      m: "html-cross-bad",
      bad: true,
    },
    {
      t: "不要把页面正文放进文档元数据区域（head）；正常可见内容应组织在 body 中",
      m: "html-head-bad",
      bad: true,
    },
    {
      t: "不要用文字处理软件另存 HTML，以免破坏标签结构",
      m: "html-word-bad",
      bad: true,
    },
  ],
  scenes: ["AI 给你的 index.html", "浏览器「查看源代码」", "DevTools 检查元素", "常见标签速认小抄"],
  sceneUI: [
    '<div style="display:flex;flex-direction:column;gap:8px;max-width:400px;margin:0 auto">\n      <div style="align-self:flex-end;max-width:70%;background:var(--brand);color:var(--on-brand);border-radius:12px 12px 4px 12px;padding:8px 12px;font-size:12px">帮我做一个个人主页</div>\n      <div style="background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:10px 12px">\n        <div style="font-size:12px;color:var(--text-2);margin-bottom:6px">好的，这是你的 index.html：</div>\n        <div class="terminal-win"><div class="terminal-body">\n          <span><span class="terminal-d">&lt;</span><span style="color:#c792ea">h1</span><span class="terminal-d">&gt;</span>小狸的主页<span class="terminal-d">&lt;/</span><span style="color:#c792ea">h1</span><span class="terminal-d">&gt;</span></span>\n          <span><span class="terminal-d">&lt;</span><span style="color:#c792ea">p</span><span class="terminal-d">&gt;</span>我喜欢爬山和拍照。<span class="terminal-d">&lt;/</span><span style="color:#c792ea">p</span><span class="terminal-d">&gt;</span></span>\n          <span><span class="terminal-d">&lt;</span><span style="color:#c792ea">a</span> <span class="terminal-a">href</span>=<span class="terminal-g">"/photos"</span><span class="terminal-d">&gt;</span>看我的相册<span class="terminal-d">&lt;/</span><span style="color:#c792ea">a</span><span class="terminal-d">&gt;</span></span>\n        </div></div>\n      </div>\n    </div>',
    '<div style="max-width:420px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;overflow:hidden">\n      <div style="padding:6px 12px;border-bottom:1px solid var(--border-light);font-size:12px;color:var(--text-3);font-family:ui-monospace,Menlo,monospace">view-source:https://my-first-page.vercel.app</div>\n      <div style="padding:10px 12px;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2);line-height:1.8">\n        <span style="color:var(--text-3)">1</span>&nbsp;&nbsp;<span style="color:var(--code-keyword)">&lt;h1&gt;</span>小狸的主页<span style="color:var(--code-keyword)">&lt;/h1&gt;</span><br>\n        <span style="color:var(--text-3)">2</span>&nbsp;&nbsp;<span style="color:var(--code-keyword)">&lt;p&gt;</span>我喜欢爬山和拍照。<span style="color:var(--code-keyword)">&lt;/p&gt;</span><br>\n        <span style="color:var(--text-3)">3</span>&nbsp;&nbsp;<span style="color:var(--code-keyword)">&lt;a</span> <span style="color:var(--warning)">href="/photos"</span><span style="color:var(--code-keyword)">&gt;</span>看我的相册<span style="color:var(--code-keyword)">&lt;/a&gt;</span>\n      </div>\n    </div>',
    '<div style="max-width:420px;margin:0 auto;display:flex;border:1px solid var(--border);border-radius:10px;overflow:hidden;background:var(--bg)">\n      <div style="flex:1;padding:12px 14px;border-right:1px solid var(--border-light)">\n        <b style="font-size:14px">小狸的主页</b>\n        <div style="font-size:12px;color:var(--text-2);margin-top:4px;outline:2px solid var(--brand);border-radius:3px;padding:1px 3px">我喜欢爬山和拍照。</div>\n        <div style="font-size:12px;color:var(--brand);text-decoration:underline;margin-top:4px">看我的相册 →</div>\n      </div>\n      <div style="flex:1;padding:10px 12px;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2);line-height:1.8;background:var(--bg-soft)">\n        <span style="color:var(--code-keyword)">&lt;h1&gt;</span>…<span style="color:var(--code-keyword)">&lt;/h1&gt;</span><br>\n        <span style="background:var(--brand-light);border-radius:3px;padding:0 3px"><span style="color:var(--code-keyword)">&lt;p&gt;</span>…<span style="color:var(--code-keyword)">&lt;/p&gt;</span></span><br>\n        <span style="color:var(--code-keyword)">&lt;a&gt;</span>…<span style="color:var(--code-keyword)">&lt;/a&gt;</span>\n      </div>\n    </div>',
    '<div style="max-width:400px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;overflow:hidden">\n      <div style="padding:8px 14px;border-bottom:1px solid var(--border-light);font-size:12px;font-weight:600">常见标签速认</div>\n      <div style="display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--border-light)">\n        <div style="background:var(--bg);padding:7px 12px;font-size:12px"><b style="font-family:ui-monospace,Menlo,monospace;color:var(--code-keyword)">&lt;div&gt;</b> <span style="color:var(--text-3)">通用容器</span></div>\n        <div style="background:var(--bg);padding:7px 12px;font-size:12px"><b style="font-family:ui-monospace,Menlo,monospace;color:var(--code-keyword)">&lt;p&gt;</b> <span style="color:var(--text-3)">段落</span></div>\n        <div style="background:var(--bg);padding:7px 12px;font-size:12px"><b style="font-family:ui-monospace,Menlo,monospace;color:var(--code-keyword)">&lt;a&gt;</b> <span style="color:var(--text-3)">链接</span></div>\n        <div style="background:var(--bg);padding:7px 12px;font-size:12px"><b style="font-family:ui-monospace,Menlo,monospace;color:var(--code-keyword)">&lt;img&gt;</b> <span style="color:var(--text-3)">图片</span></div>\n        <div style="background:var(--bg);padding:7px 12px;font-size:12px"><b style="font-family:ui-monospace,Menlo,monospace;color:var(--code-keyword)">&lt;button&gt;</b> <span style="color:var(--text-3)">按钮</span></div>\n        <div style="background:var(--bg);padding:7px 12px;font-size:12px"><b style="font-family:ui-monospace,Menlo,monospace;color:var(--code-keyword)">&lt;input&gt;</b> <span style="color:var(--text-3)">输入框</span></div>\n      </div>\n    </div>',
  ],
  anatomy: {
    demo: '<div class="html-anat"><span class="html-punc">&lt;</span><span class="ap html-tagname" data-ap="open">a</span><span class="ap html-attr" data-ap="attr"> href="https://vibe.guide"</span><span class="html-punc">&gt;</span><span class="ap html-content" data-ap="content">点我看看</span><span class="html-punc">&lt;/</span><span class="ap html-tagname" data-ap="close">a</span><span class="html-punc">&gt;</span></div>',
    parts: [
      {
        key: "open",
        cn: "开始标签",
        en: "Opening Tag",
        desc: "尖括号加标签名，告诉浏览器「这里开始」",
        desc_en: 'Add angle brackets to the tag name to tell the browser "Start here"',
      },
      {
        key: "attr",
        cn: "属性",
        en: "Attribute",
        desc: "写在开始标签里的附加信息，如链接地址、图片路径",
        desc_en:
          "Additional information written in the start tag, such as link address and image path",
      },
      {
        key: "content",
        cn: "内容",
        en: "Content",
        desc: "两对尖括号之间的部分，改文案只动这里",
        desc_en:
          "The part between the two pairs of angle brackets, only change this part when modifying the copy.",
      },
      {
        key: "close",
        cn: "结束标签",
        en: "Closing Tag",
        desc: "多一个斜杠，告诉浏览器「到这里结束」",
        desc_en: 'An extra slash tells the browser "end here"',
      },
    ],
    demo_en:
      '<div class="html-anat"><span class="html-punc">&lt;</span><span class="ap html-tagname" data-ap="open">a</span><span class="ap html-attr" data-ap="attr"> href="https://vibe.guide"</span><span class="html-punc">&gt;</span><span class="ap html-content" data-ap="content">Click to see</span><span class="html-punc">&lt;/</span><span class="ap html-tagname" data-ap="close">a</span><span class="html-punc">&gt;</span></div>',
  },
  variants: [
    {
      cn: "div 通用容器",
      en: "div",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--code-keyword)">&lt;div&gt; … &lt;/div&gt;</span>',
      when: "没有更合适的语义标签时，用它组织内容和布局",
      when_en:
        "Use it to organize content and layout when there are no more appropriate semantic tags",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--code-keyword)">&lt;div&gt; … &lt;/div&gt;</span>',
    },
    {
      cn: "h1~h3 与 p",
      en: "Headings & p",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--code-keyword)">&lt;h1&gt; &lt;p&gt;</span>',
      when: "标题和段落，文章的骨架",
      when_en: "Titles and paragraphs, the skeleton of the article",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--code-keyword)">&lt;h1&gt; &lt;p&gt;</span>',
    },
    {
      cn: "a 与 img",
      en: "Link & Image",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--code-keyword)">&lt;a&gt; &lt;img&gt;</span>',
      when: "a 跳网址，img 贴图片",
      when_en: "a jumps to the URL, img posts the picture",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--code-keyword)">&lt;a&gt; &lt;img&gt;</span>',
    },
    {
      cn: "button 与 input",
      en: "Button & Input",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--code-keyword)">&lt;button&gt; &lt;input&gt;</span>',
      when: "页面上能点能填的交互件",
      when_en: "Interactive parts that can be clicked and filled on the page",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--code-keyword)">&lt;button&gt; &lt;input&gt;</span>',
    },
  ],
  en: {
    quote: "The code AI wrote has a bunch of angle brackets and English words. What are those for?",
    tagline: "Describe the structure and meaning of a web page",
    desc: "HTML organizes a page into headings, paragraphs, links, forms, images, and other meaningful elements. CSS controls appearance and JavaScript adds behavior. Choosing the right element improves accessibility, keyboard behavior, search, and maintenance.",
    scenes: ["Page document", "Article", "Form", "Navigation"],
    demo: '<div class="html-demo">\n    <div class="html-tree">\n      <span class="html-node">&lt;html&gt;</span>\n      <span class="html-node html-d1">&lt;head&gt; <em>Meta information</em></span>\n      <span class="html-node html-d1">&lt;body&gt;</span>\n      <span class="html-node html-d2">&lt;h1&gt; <em>Title</em></span>\n      <span class="html-node html-d2">&lt;p&gt; <em>Paragraph</em></span>\n      <span class="html-node html-d2">&lt;a&gt; <em>Link</em></span>\n    </div>\n    <span class="html-arrow">→</span>\n    <div class="html-page">\n      <b style="font-size:14px;color:var(--text)">Xiaoli\'s homepage</b>\n      <span style="font-size:12px;color:var(--text-2)">I like hiking and taking pictures. </span>\n      <span style="font-size:12px;color:var(--brand);text-decoration:underline">View my photo album →</span>\n    </div>\n  </div>',
    sceneUI: [
      '<div style="display:flex;flex-direction:column;gap:8px;max-width:400px;margin:0 auto">\n      <div style="align-self:flex-end;max-width:70%;background:var(--brand);color:var(--on-brand);border-radius:12px 12px 4px 12px;padding:8px 12px;font-size:12px">Help me make a personal homepage</div>\n      <div style="background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:10px 12px">\n        <div style="font-size:12px;color:var(--text-2);margin-bottom:6px">Okay, here is your index.html:</div>\n        <div class="terminal-win"><div class="terminal-body">\n          <span><span class="terminal-d">&lt;</span><span style="color:#c792ea">h1</span><span class="terminal-d">&gt;</span>Xiaoli\'s homepage<span class="terminal-d">&lt;/</span><span style="color:#c792ea">h1</span><span class="terminal-d">&gt;</span></span>\n          <span><span class="terminal-d">&lt;</span><span style="color:#c792ea">p</span><span class="terminal-d">&gt;</span>I like climbing mountains and taking pictures. <span class="terminal-d">&lt;/</span><span style="color:#c792ea">p</span><span class="terminal-d">&gt;</span></span>\n          <span><span class="terminal-d">&lt;</span><span style="color:#c792ea">a</span> <span class="terminal-a">href</span>=<span class="terminal-g">"/photos"</span><span class="terminal-d">&gt;</span>View my photo album<span class="terminal-d">&lt;/</span><span style="color:#c792ea">a</span><span class="terminal-d">&gt;</span></span>\n        </div></div>\n      </div>\n    </div>',
      '<div style="max-width:420px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;overflow:hidden">\n      <div style="padding:6px 12px;border-bottom:1px solid var(--border-light);font-size:12px;color:var(--text-3);font-family:ui-monospace,Menlo,monospace">view-source:https://my-first-page.vercel.app</div>\n      <div style="padding:10px 12px;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2);line-height:1.8">\n        <span style="color:var(--text-3)">1</span> <span style="color:var(--code-keyword)">&lt;h1&gt;</span>Xiaoli’s homepage<span style="color:var(--code-keyword)">&lt;/h1&gt;</span><br>\n        <span style="color:var(--text-3)">2</span> <span style="color:var(--code-keyword)">&lt;p&gt;</span>I like hiking and taking pictures. <span style="color:var(--code-keyword)">&lt;/p&gt;</span><br>\n        <span style="color:var(--text-3)">3</span> <span style="color:var(--code-keyword)">&lt;a</span> <span style="color:var(--warning)">href="/photos"</span><span style="color:var(--code-keyword)">&gt;</span>View my photo album<span style="color:var(--code-keyword)">&lt;/a&gt;</span>\n      </div>\n    </div>',
      '<div style="max-width:420px;margin:0 auto;display:flex;border:1px solid var(--border);border-radius:10px;overflow:hidden;background:var(--bg)">\n      <div style="flex:1;padding:12px 14px;border-right:1px solid var(--border-light)">\n        <b style="font-size:14px">Xiaoli\'s homepage</b>\n        <div style="font-size:12px;color:var(--text-2);margin-top:4px;outline:2px solid var(--brand);border-radius:3px;padding:1px 3px">I like hiking and taking pictures. </div>\n        <div style="font-size:12px;color:var(--brand);text-decoration:underline;margin-top:4px">View my photo album →</div>\n      </div>\n      <div style="flex:1;padding:10px 12px;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2);line-height:1.8;background:var(--bg-soft)">\n        <span style="color:var(--code-keyword)">&lt;h1&gt;</span>…<span style="color:var(--code-keyword)">&lt;/h1&gt;</span><br>\n        <span style="background:var(--brand-light);border-radius:3px;padding:0 3px"><span style="color:var(--code-keyword)">&lt;p&gt;</span>…<span style="color:var(--code-keyword)">&lt;/p&gt;</span></span><br>\n        <span style="color:var(--code-keyword)">&lt;a&gt;</span>…<span style="color:var(--code-keyword)">&lt;/a&gt;</span>\n      </div>\n    </div>',
      '<div style="max-width:400px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;overflow:hidden">\n      <div style="padding:8px 14px;border-bottom:1px solid var(--border-light);font-size:12px;font-weight:600">Common tag recognition</div>\n      <div style="display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--border-light)">\n        <div style="background:var(--bg);padding:7px 12px;font-size:12px"><b style="font-family:ui-monospace,Menlo,monospace;color:var(--code-keyword)">&lt;div&gt;</b> <span style="color:var(--text-3)">Universal container</span></div>\n        <div style="background:var(--bg);padding:7px 12px;font-size:12px"><b style="font-family:ui-monospace,Menlo,monospace;color:var(--code-keyword)">&lt;p&gt;</b> <span style="color:var(--text-3)">Paragraph</span></div>\n        <div style="background:var(--bg);padding:7px 12px;font-size:12px"><b style="font-family:ui-monospace,Menlo,monospace;color:var(--code-keyword)">&lt;a&gt;</b> <span style="color:var(--text-3)">Link</span></div>\n        <div style="background:var(--bg);padding:7px 12px;font-size:12px"><b style="font-family:ui-monospace,Menlo,monospace;color:var(--code-keyword)">&lt;img&gt;</b> <span style="color:var(--text-3)">Picture</span></div>\n        <div style="background:var(--bg);padding:7px 12px;font-size:12px"><b style="font-family:ui-monospace,Menlo,monospace;color:var(--code-keyword)">&lt;button&gt;</b> <span style="color:var(--text-3)">Button</span></div>\n        <div style="background:var(--bg);padding:7px 12px;font-size:12px"><b style="font-family:ui-monospace,Menlo,monospace;color:var(--code-keyword)">&lt;input&gt;</b> <span style="color:var(--text-3)">Input box</span></div>\n      </div>\n    </div>',
    ],
    variants: [
      {
        when: "Use it to organize content and layout when there are no more appropriate semantic tags",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--code-keyword)">&lt;div&gt; … &lt;/div&gt;</span>',
      },
      {
        when: "Titles and paragraphs, the skeleton of the article",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--code-keyword)">&lt;h1&gt; &lt;p&gt;</span>',
      },
      {
        when: "a jumps to the URL, img posts the picture",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--code-keyword)">&lt;a&gt; &lt;img&gt;</span>',
      },
      {
        when: "Interactive parts that can be clicked and filled on the page",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--code-keyword)">&lt;button&gt; &lt;input&gt;</span>',
      },
    ],
    use: [
      {
        t: "Build page structure",
        m: "html-reading",
      },
      {
        t: "Mark headings and sections",
        m: "html-share",
      },
      {
        t: "Create forms and links with native behavior",
        m: "html-interactive",
      },
      {
        t: "Give content machine-readable meaning",
        m: "html-from-markdown",
      },
    ],
    dont: [
      {
        t: "Use generic div elements for every role",
        m: "html-unclosed-bad",
        bad: true,
      },
      {
        t: "Choose tags only for their default appearance",
        m: "html-cross-bad",
        bad: true,
      },
      {
        t: "Skip heading levels to get a larger font",
        m: "html-head-bad",
        bad: true,
      },
      {
        t: "Put unsafe user content directly into HTML",
        m: "html-word-bad",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div style="display:flex;flex-direction:column;gap:8px;max-width:400px;margin:0 auto">\n      <div style="align-self:flex-end;max-width:70%;background:var(--brand);color:var(--on-brand);border-radius:12px 12px 4px 12px;padding:8px 12px;font-size:12px">Help me make a personal homepage</div>\n      <div style="background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:10px 12px">\n        <div style="font-size:12px;color:var(--text-2);margin-bottom:6px">Okay, here is your index.html:</div>\n        <div class="terminal-win"><div class="terminal-body">\n          <span><span class="terminal-d">&lt;</span><span style="color:#c792ea">h1</span><span class="terminal-d">&gt;</span>Xiaoli\'s homepage<span class="terminal-d">&lt;/</span><span style="color:#c792ea">h1</span><span class="terminal-d">&gt;</span></span>\n          <span><span class="terminal-d">&lt;</span><span style="color:#c792ea">p</span><span class="terminal-d">&gt;</span>I like climbing mountains and taking pictures. <span class="terminal-d">&lt;/</span><span style="color:#c792ea">p</span><span class="terminal-d">&gt;</span></span>\n          <span><span class="terminal-d">&lt;</span><span style="color:#c792ea">a</span> <span class="terminal-a">href</span>=<span class="terminal-g">"/photos"</span><span class="terminal-d">&gt;</span>View my photo album<span class="terminal-d">&lt;/</span><span style="color:#c792ea">a</span><span class="terminal-d">&gt;</span></span>\n        </div></div>\n      </div>\n    </div>',
    '<div style="max-width:420px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;overflow:hidden">\n      <div style="padding:6px 12px;border-bottom:1px solid var(--border-light);font-size:12px;color:var(--text-3);font-family:ui-monospace,Menlo,monospace">view-source:https://my-first-page.vercel.app</div>\n      <div style="padding:10px 12px;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2);line-height:1.8">\n        <span style="color:var(--text-3)">1</span> <span style="color:var(--code-keyword)">&lt;h1&gt;</span>Xiaoli’s homepage<span style="color:var(--code-keyword)">&lt;/h1&gt;</span><br>\n        <span style="color:var(--text-3)">2</span> <span style="color:var(--code-keyword)">&lt;p&gt;</span>I like hiking and taking pictures. <span style="color:var(--code-keyword)">&lt;/p&gt;</span><br>\n        <span style="color:var(--text-3)">3</span> <span style="color:var(--code-keyword)">&lt;a</span> <span style="color:var(--warning)">href="/photos"</span><span style="color:var(--code-keyword)">&gt;</span>View my photo album<span style="color:var(--code-keyword)">&lt;/a&gt;</span>\n      </div>\n    </div>',
    '<div style="max-width:420px;margin:0 auto;display:flex;border:1px solid var(--border);border-radius:10px;overflow:hidden;background:var(--bg)">\n      <div style="flex:1;padding:12px 14px;border-right:1px solid var(--border-light)">\n        <b style="font-size:14px">Xiaoli\'s homepage</b>\n        <div style="font-size:12px;color:var(--text-2);margin-top:4px;outline:2px solid var(--brand);border-radius:3px;padding:1px 3px">I like hiking and taking pictures. </div>\n        <div style="font-size:12px;color:var(--brand);text-decoration:underline;margin-top:4px">View my photo album →</div>\n      </div>\n      <div style="flex:1;padding:10px 12px;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2);line-height:1.8;background:var(--bg-soft)">\n        <span style="color:var(--code-keyword)">&lt;h1&gt;</span>…<span style="color:var(--code-keyword)">&lt;/h1&gt;</span><br>\n        <span style="background:var(--brand-light);border-radius:3px;padding:0 3px"><span style="color:var(--code-keyword)">&lt;p&gt;</span>…<span style="color:var(--code-keyword)">&lt;/p&gt;</span></span><br>\n        <span style="color:var(--code-keyword)">&lt;a&gt;</span>…<span style="color:var(--code-keyword)">&lt;/a&gt;</span>\n      </div>\n    </div>',
    '<div style="max-width:400px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;overflow:hidden">\n      <div style="padding:8px 14px;border-bottom:1px solid var(--border-light);font-size:12px;font-weight:600">Common tag recognition</div>\n      <div style="display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--border-light)">\n        <div style="background:var(--bg);padding:7px 12px;font-size:12px"><b style="font-family:ui-monospace,Menlo,monospace;color:var(--code-keyword)">&lt;div&gt;</b> <span style="color:var(--text-3)">Universal container</span></div>\n        <div style="background:var(--bg);padding:7px 12px;font-size:12px"><b style="font-family:ui-monospace,Menlo,monospace;color:var(--code-keyword)">&lt;p&gt;</b> <span style="color:var(--text-3)">Paragraph</span></div>\n        <div style="background:var(--bg);padding:7px 12px;font-size:12px"><b style="font-family:ui-monospace,Menlo,monospace;color:var(--code-keyword)">&lt;a&gt;</b> <span style="color:var(--text-3)">Link</span></div>\n        <div style="background:var(--bg);padding:7px 12px;font-size:12px"><b style="font-family:ui-monospace,Menlo,monospace;color:var(--code-keyword)">&lt;img&gt;</b> <span style="color:var(--text-3)">Picture</span></div>\n        <div style="background:var(--bg);padding:7px 12px;font-size:12px"><b style="font-family:ui-monospace,Menlo,monospace;color:var(--code-keyword)">&lt;button&gt;</b> <span style="color:var(--text-3)">Button</span></div>\n        <div style="background:var(--bg);padding:7px 12px;font-size:12px"><b style="font-family:ui-monospace,Menlo,monospace;color:var(--code-keyword)">&lt;input&gt;</b> <span style="color:var(--text-3)">Input box</span></div>\n      </div>\n    </div>',
  ],
});
