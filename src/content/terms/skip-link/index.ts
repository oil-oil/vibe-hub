import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "skip-link",
  name: "Skip Link",
  cn: "跳过导航链接",
  cat: "导航",
  aliases: ["SkipLink", "跳到主内容", "Skip to content"],
  distinctions: [
    {
      targetId: "anchor",
      label: "锚点",
      text: "{c:skip-link} 是键盘用户进入页面后的快捷通道；{c:anchor} 是所有用户都能使用的页内章节目录。",
    },
  ],
  tagline: "键盘用户按 Tab 后出现的快捷入口，点击可直接跳过顶部导航到正文",
  desc: "例如进入文档站时，用户可以先按一次 Tab，再选择“跳到主要内容”，不用逐个经过 Logo、搜索和菜单。它获得焦点时必须看得见，但不能代替正常的页面导航。",
  quote: "有人说用键盘得按好多下 Tab 才能到正文，能不能让他一步到位？",
  references: [
    {
      title: "理解成功标准 2.4.1：绕过区块",
      title_en: "Understanding Success Criterion 2.4.1: Bypass Blocks",
      source: "WCAG",
      url: "https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html",
    },
  ],
  demo: '<a class="catalog-skip-link" href="#main-demo">跳到主要内容</a>',
  demoDetail:
    '<div class="catalog-skip-demo"><a class="catalog-skip-link" href="#main-demo">跳到主要内容</a><div class="catalog-fake-nav">品牌　文档　组件　设置</div><main id="main-demo">主要内容从这里开始</main></div>',
  use: [
    {
      t: "<b>有重复顶栏或侧栏的页面</b>：减少键盘用户重复按 Tab 的次数",
      m: "skip-page",
    },
    {
      t: "<b>文档和后台</b>：长导航会增加键盘操作成本",
      m: "skip-page",
    },
    {
      t: "<b>存在重复导航的独立页面</b>：跳转目标应是唯一的主内容区域",
      m: "skip-page",
    },
  ],
  dont: [
    {
      t: "只靠鼠标悬停显示：键盘用户无法发现入口",
      m: "skip-page",
      bad: true,
    },
    {
      t: "跳转后未将焦点移到主内容",
      m: "skip-page",
      bad: true,
    },
    {
      t: "用跳过链接代替页内目录或章节导航",
      m: "skip-page",
      bad: true,
    },
  ],
  scenes: ["带顶栏的官网", "文档站", "后台工作台"],
  sceneUI: [
    '<div class="catalog-skip-demo"><a class="catalog-skip-link" href="#a">跳到主要内容</a><div class="catalog-fake-nav">品牌　产品　价格　登录</div><main id="a">首页主要内容</main></div>',
    '<div class="catalog-skip-demo"><a class="catalog-skip-link" href="#b">跳到正文</a><div class="catalog-fake-nav">目录　指南　API　示例</div><main id="b">文档正文</main></div>',
    '<div class="catalog-skip-demo"><a class="catalog-skip-link" href="#c">跳到工作区</a><div class="catalog-fake-nav">项目　成员　设置　通知</div><main id="c">项目工作区</main></div>',
  ],
  anatomy: {
    demo: '<div class="catalog-skip-demo"><span class="ap" data-ap="link"><a class="catalog-skip-link">跳到主要内容</a></span><div class="catalog-fake-nav">重复导航</div><span class="ap" data-ap="target"><main>主要内容</main></span></div>',
    parts: [
      {
        key: "link",
        cn: "跳过链接",
        en: "Skip link",
        desc: "放在重复导航之前，通常作为最先可聚焦的链接",
        desc_en: "Placed before repeated navigation, usually as the first focusable link",
      },
      {
        key: "target",
        cn: "主内容目标",
        en: "Main target",
        desc: "跳转后焦点应落在这里",
        desc_en: "The focus should fall here after the jump",
      },
    ],
    demo_en:
      '<div class="catalog-skip-demo"><span class="ap" data-ap="link"><a class="catalog-skip-link">Skip to main content</a></span><div class="catalog-fake-nav">Repeat navigation</div><span class="ap" data-ap="target"><main>Main content</main></span></div>',
  },
  variants: [
    {
      cn: "默认隐藏，聚焦出现",
      en: "Focus reveal",
      demo: '<a class="catalog-skip-link">跳到内容</a>',
      when: "页面需要跳过重复导航时的常见做法",
      when_en: "Common practices when pages need to skip repeated navigation",
      demo_en: '<a class="catalog-skip-link">Skip to content</a>',
    },
    {
      cn: "固定在页面顶部",
      en: "Visible top",
      demo: '<a class="catalog-skip-link" style="position:static">跳到内容</a>',
      when: "无障碍入口需要持续可见时",
      when_en: "When a skip link should remain visible instead of appearing only on focus",
      demo_en: '<a class="catalog-skip-link" style="position:static">Skip to content</a>',
    },
  ],
  en: {
    quote:
      "Keyboard users have to press Tab too many times to reach the main content. Can they jump there directly?",
    tagline:
      "A link that lets keyboard users skip repeated navigation and move to the main content",
    desc: "A skip link appears when someone starts tabbing through a page and moves focus past repeated header links to the main content. It is not ordinary navigation, and it needs a visible focus state and a working target.",
    scenes: ["Documentation page", "Product site", "Long article"],
    demo: '<a class="catalog-skip-link" href="#main-demo">Skip to main content</a>',
    demoDetail:
      '<div class="catalog-skip-demo"><a class="catalog-skip-link" href="#main-demo">Skip to main content</a><div class="catalog-fake-nav">Brand Documentation Component Settings</div><main id="main-demo">Main content starts here</main></div>',
    sceneUI: [
      '<div class="catalog-skip-demo"><a class="catalog-skip-link" href="#a">Skip to main content</a><div class="catalog-fake-nav">Brand Product Price Login</div><main id="a">Home page main content</main></div>',
      '<div class="catalog-skip-demo"><a class="catalog-skip-link" href="#b">Skip to text</a><div class="catalog-fake-nav">Catalog Guide API Example</div><main id="b">Document text</main></div>',
      '<div class="catalog-skip-demo"><a class="catalog-skip-link" href="#c">Skip to workspace</a><div class="catalog-fake-nav">Project Members Settings Notifications</div><main id="c">Project workspace</main></div>',
    ],
    distinctions: [
      {
        targetId: "anchor",
        label: "Anchor navigation",
        text: "{c:skip-link} is a keyboard shortcut available when entering a page. {c:anchor} is an in-page table of contents that anyone can use.",
      },
    ],
    variants: [
      {
        when: "Common practices when pages need to skip repeated navigation",
        demo: '<a class="catalog-skip-link">Skip to content</a>',
      },
      {
        when: "When a skip link should remain visible instead of appearing only on focus",
        demo: '<a class="catalog-skip-link" style="position:static">Skip to content</a>',
      },
    ],
    use: [
      {
        t: "Long site header",
        m: "skip-page",
      },
      {
        t: "Keyboard navigation",
        m: "skip-page",
      },
      {
        t: "Pages with repeated controls",
        m: "skip-page",
      },
    ],
    dont: [
      {
        t: "Hiding it from keyboard focus",
        m: "skip-page",
        bad: true,
      },
      {
        t: "Linking to a missing or unclear target",
        m: "skip-page",
        bad: true,
      },
      {
        t: "Using it to hide essential navigation",
        m: "skip-page",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div class="catalog-skip-demo"><a class="catalog-skip-link" href="#a">Skip to main content</a><div class="catalog-fake-nav">Brand Product Price Login</div><main id="a">Home page main content</main></div>',
    '<div class="catalog-skip-demo"><a class="catalog-skip-link" href="#b">Skip to text</a><div class="catalog-fake-nav">Catalog Guide API Example</div><main id="b">Document text</main></div>',
    '<div class="catalog-skip-demo"><a class="catalog-skip-link" href="#c">Skip to workspace</a><div class="catalog-fake-nav">Project Members Settings Notifications</div><main id="c">Project workspace</main></div>',
  ],
  lessonPractice: {
    title: "键盘用户每次都要按很多次 Tab 才能越过导航、进入正文。怎样减少重复操作？",
    options: [
      {
        id: "skip-link",
        label: "在页面开头提供“跳到正文”的链接",
        correct: true,
        feedback: "对。跳过导航链接让重复使用键盘的人直接越过每页都一样的内容。",
      },
      {
        id: "hidden-main",
        label: "把导航链接移出 Tab 顺序，让键盘焦点直接进入正文",
        correct: false,
        feedback:
          "移出 Tab 顺序会让键盘用户无法使用导航。正确做法是保留导航，同时提供可主动跳过重复内容的入口。",
      },
      {
        id: "auto-jump",
        label: "记录上次滚动位置，每次打开页面都自动滚到正文",
        correct: false,
        feedback: "自动跳转会打断正常导航；应由键盘用户在需要时主动选择。",
      },
    ],
    en: {
      title:
        "Keyboard users Tab through a long navigation on every page before reaching content. What should be provided?",
      options: [
        {
          id: "skip-link",
          label: "Provide a focusable Skip to main content link at page start that targets main",
          correct: true,
          feedback:
            "Correct. A skip link lets repeated keyboard users bypass content that is the same on every page.",
        },
        {
          id: "hidden-main",
          label: "Permanently hide main so people do not pass navigation",
          correct: false,
          feedback: "Hiding main removes the page’s core information for everyone.",
        },
        {
          id: "auto-jump",
          label: "Automatically move everyone to main on page load",
          correct: false,
          feedback:
            "Automatic movement interrupts normal navigation; people should choose it when needed.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: '请在页面最前面加入键盘聚焦时可见的“跳到主内容”链接，让它指向唯一的 main，并确保目标可接收焦点，例如按需设置 tabindex="-1"。用 Tab 进入后按 Enter，确认 document.activeElement 已进入主内容；鼠标浏览时链接不应占据版面。',
    en: {
      title: "You can say this to an AI Agent",
      text: 'Add a Skip to main content link first in page order, visible on keyboard focus, targeting the single main region. Ensure the target can receive focus, for example with tabindex="-1" when needed. Press Enter from the link and confirm document.activeElement moves into main; it should not occupy layout during normal pointer browsing.',
    },
  },
});
