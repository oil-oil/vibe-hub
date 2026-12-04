import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "icon",
  name: "Icon",
  cn: "图标",
  cat: "内容展示",
  aliases: ["界面图标", "功能图标"],
  distinctions: [
    {
      targetId: "image",
      label: "图片",
      text: "{c:icon} 是小而可复用的功能或概念符号；{c:image} 用来展示照片、插画或内容本身。",
    },
    {
      targetId: "button",
      label: "按钮",
      text: "{c:icon} 只负责表达含义；把图标放进 {c:button} 并让它执行动作，才组成图标按钮。",
    },
  ],
  tagline: "图标是用统一的小型视觉符号表示功能、对象或状态的界面元素",
  desc: "搜索、下载和关闭可用熟悉图标帮助扫读。陌生或高风险操作不能只放图标，应补上文字或{c:tooltip}。",
  quote: "按钮上加个小图形，让人不看字也知道是干嘛的。",
  lessonPractice: {
    title:
      "紧凑工具栏里有一个不可撤销的“永久删除项目”操作，新用户不一定认识当前图标。怎样表达更稳妥？",
    options: [
      {
        id: "icon-with-clear-label",
        label: "把统一图标放进操作按钮，并同时显示“永久删除”文字",
        correct: true,
        feedback: "图标帮助扫读，文字消除陌生和高风险操作的歧义，按钮则负责真实交互。",
      },
      {
        id: "trash-icon-only",
        label: "只保留垃圾桶图标，在鼠标悬停时显示“永久删除”说明",
        correct: false,
        feedback: "悬停说明在触屏上不可用，用户也必须先猜测图标；高风险操作应在点击前持续说明。",
      },
      {
        id: "late-confirmation",
        label: "只显示垃圾桶图标，点击以后再在确认弹窗里解释不可撤销",
        correct: false,
        feedback: "确认弹窗能防止误提交，却不能解决入口本身含义不清；用户不应先触发才知道后果。",
      },
    ],
    en: {
      title:
        "A compact toolbar contains an irreversible Permanently delete project action, and new users may not know its icon. How should it be expressed?",
      options: [
        {
          id: "icon-with-clear-label",
          label:
            "Put a consistent icon in the action button and also show the text Permanently delete",
          correct: true,
          feedback:
            "The icon aids scanning, the text removes ambiguity for an unfamiliar high-risk action, and the button owns interaction.",
        },
        {
          id: "trash-icon-only",
          label: "Keep only a trash icon and reveal Permanently delete on mouse hover",
          correct: false,
          feedback:
            "Hover help is unavailable on touch and still requires users to guess the icon. High-risk actions need persistent meaning before activation.",
        },
        {
          id: "late-confirmation",
          label:
            "Show only the trash icon and explain irreversibility in a confirmation dialog after click",
          correct: false,
          feedback:
            "Confirmation can prevent final mistakes but does not make the entry understandable before users activate it.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请检查项目工具栏：常见操作可以使用统一图标，高风险的永久删除必须同时显示明确文字，并由按钮承担交互。不要只靠红色或 Tooltip；用键盘和读屏名称确认操作含义完整。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Review the project toolbar: familiar actions may use consistent icons, but permanent deletion must also show explicit text and use a real button. Do not rely only on red or a tooltip, and verify keyboard access and the accessible name.",
    },
  },
  references: [
    {
      title: "图标可用性",
      title_en: "Icon Usability",
      source: "NN/g",
      url: "https://www.nngroup.com/articles/icon-usability/",
    },
  ],
  demo: '<div class="catalog-icons"><i>⌕</i><i>↓</i><i>⚙</i><i>⋯</i></div>',
  demoDetail:
    '<div class="catalog-icons-detail"><span><i>⌕</i>搜索</span><span><i>↓</i>下载</span><span><i>⚙</i>设置</span></div>',
  use: [
    {
      t: "<b>常见工具操作</b>：搜索、关闭、下载",
      m: "icon-actions",
    },
    {
      t: "<b>紧凑工具栏</b>：在有限空间组织一组操作",
      m: "icon-toolbar",
    },
    {
      t: "<b>状态提示</b>：配合文字帮助浏览",
      m: "icon-status",
    },
  ],
  dont: [
    {
      t: "陌生操作只放图标：补充文字或 {c:tooltip}",
      m: "icon-guess",
      bad: true,
    },
    {
      t: "将不相关的危险操作混入同一个“更多”菜单",
      m: "icon-danger",
      bad: true,
    },
    {
      t: "用 Emoji 替代需要统一线条和语义的系统图标",
      m: "icon-emoji",
      bad: true,
    },
  ],
  scenes: ["工具栏", "带文字按钮", "状态提示"],
  sceneUI: [
    '<div class="catalog-toolbar"><i>⌕</i><i>↓</i><i>⋯</i></div>',
    '<div class="catalog-icons-detail"><span><i>↓</i>下载报告</span></div>',
    '<div class="catalog-icon-status"><i>✓</i> 已同步</div>',
  ],
  anatomy: {
    demo: '<span class="catalog-icon-anatomy"><span class="ap" data-ap="shape">⌕</span><span class="ap" data-ap="label">搜索</span></span>',
    parts: [
      {
        key: "shape",
        cn: "图形",
        en: "Shape",
        desc: "轮廓应在小尺寸下仍清楚",
        desc_en: "Keep the shape clear at small sizes",
      },
      {
        key: "label",
        cn: "文字说明",
        en: "Label",
        desc: "陌生或重要操作应补充文字",
        desc_en: "Add words for unfamiliar or important actions",
      },
    ],
    demo_en:
      '<span class="catalog-icon-anatomy"><span class="ap" data-ap="shape">⌕</span><span class="ap" data-ap="label">Search</span></span>',
  },
  variants: [
    {
      cn: "独立图标",
      en: "Standalone",
      demo: '<span class="catalog-icon-anatomy">⌕</span>',
      when: "仅作装饰或状态提示时",
      when_en: "For decoration or a status cue only",
      demo_en: '<span class="catalog-icon-anatomy">⌕</span>',
    },
    {
      cn: "图标按钮",
      en: "Icon button",
      demo: '<button class="catalog-icon-button">↓</button>',
      when: "执行常见操作时",
      when_en: "For a common action",
      demo_en: '<button class="catalog-icon-button">↓</button>',
    },
    {
      cn: "图标加文字",
      en: "With label",
      demo: "<span>↓ 下载</span>",
      when: "面向新用户、重要或不可逆操作时",
      when_en: "For new users or important, irreversible actions",
      demo_en: "<span>↓ Download</span>",
    },
  ],
  en: {
    quote: "Add a small icon to the button so people can tell what it does without reading.",
    tagline: "A small, consistent visual symbol for an action, object, or status",
    desc: "Familiar icons such as search, download, and close help people scan quickly. For an unfamiliar or high-risk action, add text or a {c:tooltip}.",
    demo: '<div class="catalog-icons"><i>⌕</i><i>↓</i><i>⚙</i><i>⋯</i></div>',
    demoDetail:
      '<div class="catalog-icons-detail"><span><i>⌕</i>Search</span><span><i>↓</i>Download</span><span><i>⚙</i>Settings</span></div>',
    scenes: ["Toolbar", "Labeled button", "Status cue"],
    sceneUI: [
      '<div class="catalog-toolbar"><i>⌕</i><i>↓</i><i>⋯</i></div>',
      '<div class="catalog-icons-detail"><span><i>↓</i>Download report</span></div>',
      '<div class="catalog-icon-status"><i>✓</i>Synced</div>',
    ],
    distinctions: [
      {
        targetId: "image",
        label: "Image",
        text: "{c:icon} is a small reusable symbol for a function or concept. {c:image} displays a photo, illustration, or content itself.",
      },
      {
        targetId: "button",
        label: "Button",
        text: "{c:icon} communicates meaning. It becomes an icon button only when placed in a {c:button} that runs an action.",
      },
    ],
    variants: [
      {
        when: "For decoration or a status cue only",
        demo: '<span class="catalog-icon-anatomy">⌕</span>',
      },
      {
        when: "For a common action",
        demo: '<button class="catalog-icon-button">↓</button>',
      },
      {
        when: "For new users or important, irreversible actions",
        demo: "<span>↓ Download</span>",
      },
    ],
    use: [
      {
        t: "Common tool actions",
        m: "icon-actions",
      },
      {
        t: "Compact toolbars",
        m: "icon-toolbar",
      },
      {
        t: "Status cues with text",
        m: "icon-status",
      },
    ],
    dont: [
      {
        t: "An unfamiliar action with only an icon",
        m: "icon-guess",
        bad: true,
      },
      {
        t: "Unrelated dangerous actions mixed under More",
        m: "icon-danger",
        bad: true,
      },
      {
        t: "Emoji in place of consistent system icons",
        m: "icon-emoji",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div class="catalog-toolbar"><i>⌕</i><i>↓</i><i>⋯</i></div>',
    '<div class="catalog-icons-detail"><span><i>↓</i>Download report</span></div>',
    '<div class="catalog-icon-status"><i>✓</i>Synced</div>',
  ],
});
