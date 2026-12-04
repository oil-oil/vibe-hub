import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "color-picker",
  name: "Color Picker",
  cn: "颜色选择器",
  cat: "表单",
  aliases: ["ColorPicker", "色彩选择器"],
  distinctions: [
    {
      targetId: "select",
      label: "选择器",
      text: "{c:color-picker} 会同时显示颜色预览和精确色值；{c:select} 只从固定的文字选项中选择一个值。",
    },
  ],
  tagline: "颜色选择器是让用户查看并选择颜色值的表单控件",
  desc: "主题设置、图表标记和画板工具可用它选择颜色。除色盘外应显示可复制的色值；文字或图标仍必须满足足够对比度。",
  quote: "主题色想让用户自己挑，别写死。",
  lessonPractice: {
    title:
      "主题设置允许用户自由选择品牌主色，还要能把准确颜色交给同事，并保证按钮文字可读。怎样设计？",
    options: [
      {
        id: "picker-value-contrast",
        label: "同时提供色盘、可复制色值和实时预览，并检查文字对比度",
        correct: true,
        feedback: "色盘用于探索，精确色值用于复现，对比度检查则确保选择后的界面仍能阅读。",
      },
      {
        id: "swatch-only",
        label: "只显示一块当前颜色，不展示任何色值或输入方式",
        correct: false,
        feedback: "用户能看到结果，却无法精确修改、复制或向他人复现同一个颜色。",
      },
      {
        id: "unrestricted-visual-choice",
        label: "接受色盘中的任意颜色，只要用户觉得好看就直接应用",
        correct: false,
        feedback: "视觉偏好不能保证文字与背景可读，过浅或过近的颜色可能让关键按钮失去对比。",
      },
    ],
    en: {
      title:
        "Theme settings allow a freely chosen brand color that must be shared precisely and keep button text readable. How should this work?",
      options: [
        {
          id: "picker-value-contrast",
          label:
            "Provide a color field, copyable value, live preview, and text-contrast check together",
          correct: true,
          feedback:
            "The field supports exploration, the exact value supports reproduction, and contrast validation preserves readability.",
        },
        {
          id: "swatch-only",
          label: "Show only one current-color swatch with no value or input method",
          correct: false,
          feedback:
            "Users can see the result but cannot adjust it precisely, copy it, or reproduce the same color elsewhere.",
        },
        {
          id: "unrestricted-visual-choice",
          label: "Accept any color from the field and apply it whenever it looks good to the user",
          correct: false,
          feedback:
            "Visual preference does not guarantee readable foreground contrast, so pale or similar colors may hide key actions.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请给主题主色提供颜色选择器、HEX 色值输入与复制、实时按钮预览。应用前检查文字对比度，不合格时说明原因并保留上一个有效值；验证键盘输入、粘贴色值和重置默认色。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Provide a theme color picker with editable and copyable HEX, plus a live button preview. Validate text contrast before applying, explain failures, and preserve the last valid value. Test keyboard entry, pasted values, and reset.",
    },
  },
  references: [
    {
      title: "颜色类型输入框",
      title_en: '<input type="color">',
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/color",
    },
  ],
  demo: '<div class="catalog-color-picker"><i style="background:#7257d8"></i><span>#7257D8</span><b>⌄</b></div>',
  demoDetail:
    '<div class="catalog-color-panel"><div class="catalog-hue"></div><div class="catalog-swatches"><i style="background:#7257d8"></i><i style="background:#ff7a59"></i><i style="background:#2ca37a"></i><i style="background:#1e9fff"></i></div><div class="catalog-color-value">HEX&nbsp;&nbsp; #7257D8</div></div>',
  use: [
    {
      t: "<b>主题与品牌设置</b>：让用户选主色或强调色",
      m: "cp-brand",
    },
    {
      t: "<b>画板和标注工具</b>：直接预览笔刷、填充或描边",
      m: "cp-brand",
    },
    {
      t: "<b>图表系列颜色</b>：给每组数据一个可辨认的色彩",
      m: "cp-brand",
    },
  ],
  dont: [
    {
      t: "只有两个明确选项时：使用色块按钮即可",
      m: "cp-brand",
      bad: true,
    },
    {
      t: "只用颜色表达信息：同时提供文字或图标",
      m: "cp-brand",
      bad: true,
    },
    {
      t: "未说明对比度要求，导致浅色文字难以阅读",
      m: "cp-brand",
      bad: true,
    },
  ],
  scenes: ["品牌主题设置", "白板笔刷颜色", "图表系列配色"],
  sceneUI: [
    '<div class="catalog-settings"><b>界面主题</b><div><span>强调色</span><span class="catalog-color-picker"><i style="background:#7257d8"></i><span>#7257D8</span></span></div></div>',
    '<div class="catalog-toolbar"><b>✎</b><i style="background:#ff7a59"></i><i style="background:#2ca37a"></i><i style="background:#7257d8"></i></div>',
    '<div class="catalog-chart"><i style="height:52%;background:#7257d8"></i><i style="height:80%;background:#ff7a59"></i><i style="height:35%;background:#2ca37a"></i></div>',
  ],
  anatomy: {
    demo: '<div class="catalog-color-picker"><span class="ap" data-ap="swatch"><i style="background:#7257d8"></i></span><span class="ap" data-ap="value">#7257D8</span><span class="ap" data-ap="trigger">⌄</span></div>',
    parts: [
      {
        key: "swatch",
        cn: "颜色预览",
        en: "Swatch",
        desc: "先让用户看见当前颜色",
        desc_en: "Shows the current color first",
      },
      {
        key: "value",
        cn: "颜色值",
        en: "Value",
        desc: "提供可复制、可精确编辑的色值",
        desc_en: "Provides a copyable, precisely editable value",
      },
      {
        key: "trigger",
        cn: "展开入口",
        en: "Trigger",
        desc: "打开色盘或预设色列表",
        desc_en: "Opens a palette or preset list",
      },
    ],
    demo_en:
      '<div class="catalog-color-picker"><span class="ap" data-ap="swatch"><i style="background:#7257d8"></i></span><span class="ap" data-ap="value">#7257D8</span><span class="ap" data-ap="trigger">⌄</span></div>',
  },
  variants: [
    {
      cn: "预设色",
      en: "Swatches",
      demo: '<span class="catalog-swatches"><i style="background:#7257d8"></i><i style="background:#ff7a59"></i></span>',
      when: "品牌只允许少量颜色时",
      when_en: "When the brand allows only a few colors",
      demo_en:
        '<span class="catalog-swatches"><i style="background:#7257d8"></i><i style="background:#ff7a59"></i></span>',
    },
    {
      cn: "完整色盘",
      en: "Palette",
      demo: '<div class="catalog-hue" style="width:92px;height:45px"></div>',
      when: "需要自由选择颜色时",
      when_en: "When people need to choose any color",
      demo_en: '<div class="catalog-hue" style="width:92px;height:45px"></div>',
    },
    {
      cn: "带色值",
      en: "With value",
      demo: '<span class="catalog-color-value">#7257D8</span>',
      when: "设计或开发需要精确交接时",
      when_en: "When design or development needs an exact handoff",
      demo_en: '<span class="catalog-color-value">#7257D8</span>',
    },
  ],
  en: {
    quote: "Let people choose their own theme color instead of hard-coding one.",
    tagline: "A form control for viewing and choosing a color value",
    desc: "Use a color picker for a theme, chart series, or drawing tool. Along with the palette, show a copyable value; text and icons still need enough contrast to be readable.",
    demo: '<div class="catalog-color-picker"><i style="background:#7257d8"></i><span>#7257D8</span><b>⌄</b></div>',
    demoDetail:
      '<div class="catalog-color-panel"><div class="catalog-hue"></div><div class="catalog-swatches"><i style="background:#7257d8"></i><i style="background:#ff7a59"></i><i style="background:#2ca37a"></i><i style="background:#1e9fff"></i></div><div class="catalog-color-value">HEX&nbsp;&nbsp; #7257D8</div></div>',
    scenes: ["Theme settings", "Whiteboard brush", "Chart series"],
    sceneUI: [
      '<div class="catalog-settings"><b>Interface theme</b><div><span>Accent color</span><span class="catalog-color-picker"><i style="background:#7257d8"></i><span>#7257D8</span></span></div></div>',
      '<div class="catalog-toolbar"><b>✎</b><i style="background:#ff7a59"></i><i style="background:#2ca37a"></i><i style="background:#7257d8"></i></div>',
      '<div class="catalog-chart"><i style="height:52%;background:#7257d8"></i><i style="height:80%;background:#ff7a59"></i><i style="height:35%;background:#2ca37a"></i></div>',
    ],
    distinctions: [
      {
        targetId: "select",
        label: "Select",
        text: "{c:color-picker} shows a color preview and an exact color value. {c:select} chooses from fixed text options.",
      },
    ],
    variants: [
      {
        when: "When the brand allows only a few colors",
        demo: '<span class="catalog-swatches"><i style="background:#7257d8"></i><i style="background:#ff7a59"></i></span>',
      },
      {
        when: "When people need to choose any color",
        demo: '<div class="catalog-hue" style="width:92px;height:45px"></div>',
      },
      {
        when: "When design or development needs an exact handoff",
        demo: '<span class="catalog-color-value">#7257D8</span>',
      },
    ],
    use: [
      {
        t: "Theme or brand color",
        m: "cp-brand",
      },
      {
        t: "Drawing and annotation tools",
        m: "cp-brand",
      },
      {
        t: "Chart-series colors",
        m: "cp-brand",
      },
    ],
    dont: [
      {
        t: "Two clearly defined choices: use color swatch buttons",
        m: "cp-brand",
        bad: true,
      },
      {
        t: "Color as the only meaning: add text or an icon",
        m: "cp-brand",
        bad: true,
      },
      {
        t: "Low-contrast text with no stated contrast requirement",
        m: "cp-brand",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div class="catalog-settings"><b>Interface theme</b><div><span>Accent color</span><span class="catalog-color-picker"><i style="background:#7257d8"></i><span>#7257D8</span></span></div></div>',
    '<div class="catalog-toolbar"><b>✎</b><i style="background:#ff7a59"></i><i style="background:#2ca37a"></i><i style="background:#7257d8"></i></div>',
    '<div class="catalog-chart"><i style="height:52%;background:#7257d8"></i><i style="height:80%;background:#ff7a59"></i><i style="height:35%;background:#2ca37a"></i></div>',
  ],
});
