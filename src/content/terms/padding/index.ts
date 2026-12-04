import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "padding",
  name: "Padding",
  cn: "内边距",
  cat: "CSS 布局",
  aliases: ["内边距", "内留白", "内边留白"],
  tagline: "元素内容区域与边框之间的内侧留白间距。",
  desc: "按钮文字四周、输入框内容与边框之间的空间通常用 padding 设置，它会带着元素的背景色并计入元素的可见尺寸。需要把组件彼此拉开时用{c:margin}；不要用外边距假装按钮内部留白，否则点击区域不会跟着变大。",
  quote: "字都顶到盒子边上了，让内容和边框之间留点空。",
  lessonPractice: {
    title: "按钮文字紧贴边框，可点击区域也太小，但按钮与旁边元素的距离已经合适。应该怎样调整？",
    options: [
      {
        id: "increase-button-padding",
        label: "增加按钮内部的水平和垂直内边距，并重新检查控件尺寸",
        correct: true,
        feedback: "Padding 同时拉开文字与边框并扩大按钮自身的点击区域，不改变它和外部元素的关系。",
      },
      {
        id: "increase-button-margin",
        label: "增加按钮外边距，把按钮整体推离旁边的文字和图标",
        correct: false,
        feedback: "Margin 会改变按钮与外界的距离，却不会让文字离边框更远，也不会扩大点击区域。",
      },
      {
        id: "line-height-only",
        label: "只提高文字行高，让按钮高度随着文本行框一起变大",
        correct: false,
        feedback: "行高主要控制文字行框，不能独立建立稳定的左右留白，也不等于完整的按钮内边距。",
      },
    ],
    en: {
      title:
        "Button text touches the border and the hit area is too small, while spacing to nearby elements is already correct. What should change?",
      options: [
        {
          id: "increase-button-padding",
          label: "Increase horizontal and vertical button padding and recheck the control size",
          correct: true,
          feedback:
            "Padding separates text from the border and expands the button's own hit area without changing external relationships.",
        },
        {
          id: "increase-button-margin",
          label: "Increase button margin and move the whole button away from nearby text and icons",
          correct: false,
          feedback:
            "Margin changes external distance but does not move text away from the border or enlarge the clickable area.",
        },
        {
          id: "line-height-only",
          label: "Only increase text line-height and let the button grow with the line box",
          correct: false,
          feedback:
            "Line-height controls the text line box and cannot independently create reliable horizontal space or complete button padding.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请增加按钮的水平和垂直 padding，让文字不贴边并扩大可点击区域，保持现有外部 margin 不变。用短文案、长文案和仅图标按钮检查高度、左右留白及点击范围。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Increase horizontal and vertical button padding so text clears the border and the hit area grows, while preserving existing external margin. Test short text, long text, and icon-only buttons for height, side spacing, and click area.",
    },
  },
  references: [
    {
      title: "padding 属性",
      title_en: "padding",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/padding",
    },
  ],
  demo: '<div class="padding-box"><span class="padding-zone"><span class="padding-content">内容</span></span></div>',
  use: [
    {
      t: "{c:card} 内容与边框之间保留一致的<b>内部间距</b>",
      m: "space-card",
    },
    {
      t: "{c:button} 的 padding 会影响<b>可点击区域</b>与文字周围的空间",
      m: "padding-btn",
    },
    {
      t: "{c:input} 文字不贴边：左右 padding 要结合字号、控件高度和触控目标测试",
      m: "padding-input",
    },
    {
      t: "容器内<b>统一留白</b>：一处 padding 管住所有内容",
      m: "padding-even",
    },
  ],
  dont: [
    {
      t: "与外部元素之间的距离使用 {c:margin}",
      m: "margin-vs-padding",
    },
    {
      t: "padding 过小会让<b>内容紧贴边框</b>，降低可读性和点击准确性",
      m: "padding-tight",
      bad: true,
    },
    {
      t: "不要用 padding 模拟文字行距，行距应由 line-height 控制",
      m: "padding-line",
      bad: true,
    },
    {
      t: "padding 过大导致<b>内容可用空间不足</b>，比例失衡",
      m: "padding-huge",
      bad: true,
    },
  ],
  scenes: ["卡片内容留白", "按钮点击区域", "输入框文字留白", "弹窗内容留白"],
  sceneUI: [
    '<div style="max-width:300px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:16px;position:relative;box-shadow:var(--shadow-card)">\n      <span style="position:absolute;inset:6px;border:1px dashed var(--brand);border-radius:9px;pointer-events:none"></span>\n      <span class="padding-sc-chip" style="position:absolute;top:-1px;right:12px;border-radius:0 0 4px 4px">padding: 16px</span>\n      <div style="font-size:12px;color:var(--text-3)">本周访问量</div>\n      <div style="font-size:22px;font-weight:700;margin:3px 0 5px">48,210</div>\n      <div style="font-size:12px;color:var(--green)">▲ 较上周 +8.2%</div>\n    </div>',
    '<div style="display:flex;gap:28px;justify-content:center;padding-top:4px">\n      <div style="text-align:center">\n        <button class="btn btn-primary" style="padding:2px 8px;font-size:12px">保存</button>\n        <div style="font-size:12px;color:var(--red);margin-top:8px">✕ 点击响应区域狭小</div>\n      </div>\n      <div style="text-align:center">\n        <span style="position:relative;display:inline-block">\n          <button class="btn btn-primary" style="padding:10px 26px">保存</button>\n          <span style="position:absolute;inset:-3px;border:1px dashed var(--brand);border-radius:9px;pointer-events:none"></span>\n        </span>\n        <div style="font-size:12px;color:var(--brand);margin-top:8px">✓ padding: 10px 26px，易于准确点击</div>\n      </div>\n    </div>',
    '<div style="max-width:340px;margin:0 auto">\n      <input class="demo-input" style="width:100%;padding:1px 3px;font-size:12px" value="顶着边框的文字">\n      <div style="font-size:12px;color:var(--red);margin:4px 0 10px">✕ padding 太小，内容紧贴边框</div>\n      <span style="position:relative;display:block">\n        <input class="demo-input" style="width:100%;padding:10px 14px;font-size:12px" value="搜索组件、术语…">\n        <span style="position:absolute;inset:-3px;border:1px dashed var(--brand);border-radius:9px;pointer-events:none"></span>\n      </span>\n      <div style="font-size:12px;color:var(--brand);margin-top:4px">✓ 左右 14px，文字不贴边</div>\n    </div>',
    '<div style="max-width:280px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:18px 20px;box-shadow:var(--shadow-float);position:relative">\n      <span style="position:absolute;inset:6px;border:1px dashed var(--brand);border-radius:8px;pointer-events:none"></span>\n      <span class="padding-sc-chip" style="position:absolute;top:-9px;left:14px">padding: 20px</span>\n      <b style="font-size:14px">开启消息通知？</b>\n      <p style="font-size:12px;color:var(--text-2);margin:6px 0 12px">有新评论时第一时间提醒你。</p>\n      <div style="display:flex;justify-content:flex-end;gap:8px"><button class="btn btn-outline" style="padding:5px 12px;font-size:12px">稍后</button><button class="btn btn-primary" style="padding:5px 12px;font-size:12px">开启</button></div>\n    </div>',
  ],
  anatomy: {
    demo: '<span class="ap" data-ap="border"><span class="padding-anat-border"><span class="ap" data-ap="padding"><span class="padding-anat-padding"><span class="ap" data-ap="content"><span class="padding-anat-content">内容</span></span></span></span></span></span>',
    parts: [
      {
        key: "border",
        cn: "边框",
        en: "Border",
        desc: "padding 的外边界",
        desc_en: "outer boundary of padding",
      },
      {
        key: "padding",
        cn: "内边距",
        en: "Padding",
        desc: "带着元素背景色的留白区",
        desc_en: "White space with element background color",
      },
      {
        key: "content",
        cn: "内容",
        en: "Content",
        desc: "位于内边距包裹之内的核心内容",
        desc_en: "Content protected by padding",
      },
    ],
    demo_en:
      '<span class="ap" data-ap="border"><span class="padding-anat-border"><span class="ap" data-ap="padding"><span class="padding-anat-padding"><span class="ap" data-ap="content"><span class="padding-anat-content">Content</span></span></span></span></span></span>',
  },
  variants: [
    {
      cn: "均匀",
      en: "16px",
      demo: '<span class="padding-v" style="padding:10px"><i>内容</i></span>',
      when: "卡片、面板的默认留白",
      when_en: "The default blank space for cards and panels",
      demo_en: '<span class="padding-v" style="padding:10px"><i>Content</i></span>',
    },
    {
      cn: "按钮式",
      en: "8px 16px",
      demo: '<span class="padding-v" style="padding:5px 14px"><i>按钮</i></span>',
      when: "横向比纵向多，按钮、标签常用",
      when_en:
        "There are more horizontal ones than vertical ones, and buttons and labels are commonly used.",
      demo_en: '<span class="padding-v" style="padding:5px 14px"><i>Button</i></span>',
    },
    {
      cn: "非对称",
      en: "Asymmetric",
      demo: '<span class="padding-v" style="padding:14px 6px 5px"><i>卡片</i></span>',
      when: "某一侧需要更大的间距时",
      when_en: "When you want more breathing sensation on one side",
      demo_en: '<span class="padding-v" style="padding:14px 6px 5px"><i>Card</i></span>',
    },
  ],
  en: {
    quote:
      "The text is pressed right against the edge of the box. Add some breathing room inside it.",
    tagline: "Create space between a box and its content",
    desc: "Padding adds room inside an element, between its border and its content. It affects the visible size and click area of buttons, cards, and panels. Keep repeated components on the same spacing scale so they feel related.",
    scenes: ["Button", "Card", "Input", "Content panel"],
    demo: '<div class="padding-box"><span class="padding-zone"><span class="padding-content">Content</span></span></div>',
    sceneUI: [
      '<div style="max-width:300px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:16px;position:relative;box-shadow:var(--shadow-card)">\n      <span style="position:absolute;inset:6px;border:1px dashed var(--brand);border-radius:9px;pointer-events:none"></span>\n      <span class="padding-sc-chip" style="position:absolute;top:-1px;right:12px;border-radius:0 0 4px 4px">padding: 16px</span>\n      <div style="font-size:12px;color:var(--text-3)">Visits this week</div>\n      <div style="font-size:22px;font-weight:700;margin:3px 0 5px">48,210</div>\n      <div style="font-size:12px;color:var(--green)">▲ +8.2% compared to last week</div>\n    </div>',
      '<div style="display:flex;gap:28px;justify-content:center;padding-top:4px">\n      <div style="text-align:center">\n        <button class="btn btn-primary" style="padding:2px 8px;font-size:12px">Save</button>\n        <div style="font-size:12px;color:var(--red);margin-top:8px">✕ The click area is only a tiny bit</div>\n      </div>\n      <div style="text-align:center">\n        <span style="position:relative;display:inline-block">\n          <button class="btn btn-primary" style="padding:10px 26px">Save</button>\n          <span style="position:absolute;inset:-3px;border:1px dashed var(--brand);border-radius:9px;pointer-events:none"></span>\n        </span>\n        <div style="font-size:12px;color:var(--brand);margin-top:8px">✓ padding: 10px 26px, easy to click</div>\n      </div>\n    </div>',
      '<div style="max-width:340px;margin:0 auto">\n      <input class="demo-input" style="width:100%;padding:1px 3px;font-size:12px" value="Text with border">\n      <div style="font-size:12px;color:var(--red);margin:4px 0 10px">✕ padding is too small and the content is close to the border</div>\n      <span style="position:relative;display:block">\n        <input class="demo-input" style="width:100%;padding:10px 14px;font-size:12px" value="Search components, terms...">\n        <span style="position:absolute;inset:-3px;border:1px dashed var(--brand);border-radius:9px;pointer-events:none"></span>\n      </span>\n      <div style="font-size:12px;color:var(--brand);margin-top:4px">✓ Left and right 14px, text not bordered</div>\n    </div>',
      '<div style="max-width:280px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:18px 20px;box-shadow:var(--shadow-float);position:relative">\n      <span style="position:absolute;inset:6px;border:1px dashed var(--brand);border-radius:8px;pointer-events:none"></span>\n      <span class="padding-sc-chip" style="position:absolute;top:-9px;left:14px">padding: 20px</span>\n      <b style="font-size:14px">Turn on message notifications? </b>\n      <p style="font-size:12px;color:var(--text-2);margin:6px 0 12px">You will be notified immediately when there are new comments. </p>\n      <div style="display:flex;justify-content:flex-end;gap:8px"><button class="btn btn-outline" style="padding:5px 12px;font-size:12px">Later</button><button class="btn btn-primary" style="padding:5px 12px;font-size:12px">Open</button></div>\n    </div>',
    ],
    variants: [
      {
        when: "The default blank space for cards and panels",
        demo: '<span class="padding-v" style="padding:10px"><i>Content</i></span>',
      },
      {
        when: "There are more horizontal ones than vertical ones, and buttons and labels are commonly used.",
        demo: '<span class="padding-v" style="padding:5px 14px"><i>Button</i></span>',
      },
      {
        when: "When you want more breathing sensation on one side",
        demo: '<span class="padding-v" style="padding:14px 6px 5px"><i>Card</i></span>',
      },
    ],
    use: [
      {
        t: "Give a button a comfortable click area",
        m: "space-card",
      },
      {
        t: "Keep card content away from the edge",
        m: "padding-btn",
      },
      {
        t: "Create room inside a panel",
        m: "padding-input",
      },
      {
        t: "Build consistent component sizes",
        m: "padding-even",
      },
    ],
    dont: [
      {
        t: "Use padding to separate two independent components",
        m: "margin-vs-padding",
      },
      {
        t: "Shrink a control below a comfortable target size",
        m: "padding-tight",
        bad: true,
      },
      {
        t: "Use different inner spacing for identical items",
        m: "padding-line",
        bad: true,
      },
      {
        t: "Add spaces to text instead of styling the container",
        m: "padding-huge",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div style="max-width:300px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:16px;position:relative;box-shadow:var(--shadow-card)">\n      <span style="position:absolute;inset:6px;border:1px dashed var(--brand);border-radius:9px;pointer-events:none"></span>\n      <span class="padding-sc-chip" style="position:absolute;top:-1px;right:12px;border-radius:0 0 4px 4px">padding: 16px</span>\n      <div style="font-size:12px;color:var(--text-3)">Visits this week</div>\n      <div style="font-size:22px;font-weight:700;margin:3px 0 5px">48,210</div>\n      <div style="font-size:12px;color:var(--green)">▲ +8.2% compared to last week</div>\n    </div>',
    '<div style="display:flex;gap:28px;justify-content:center;padding-top:4px">\n      <div style="text-align:center">\n        <button class="btn btn-primary" style="padding:2px 8px;font-size:12px">Save</button>\n        <div style="font-size:12px;color:var(--red);margin-top:8px">✕ The click area is only a tiny bit</div>\n      </div>\n      <div style="text-align:center">\n        <span style="position:relative;display:inline-block">\n          <button class="btn btn-primary" style="padding:10px 26px">Save</button>\n          <span style="position:absolute;inset:-3px;border:1px dashed var(--brand);border-radius:9px;pointer-events:none"></span>\n        </span>\n        <div style="font-size:12px;color:var(--brand);margin-top:8px">✓ padding: 10px 26px, easy to click</div>\n      </div>\n    </div>',
    '<div style="max-width:340px;margin:0 auto">\n      <input class="demo-input" style="width:100%;padding:1px 3px;font-size:12px" value="Text with border">\n      <div style="font-size:12px;color:var(--red);margin:4px 0 10px">✕ padding is too small and the content is close to the border</div>\n      <span style="position:relative;display:block">\n        <input class="demo-input" style="width:100%;padding:10px 14px;font-size:12px" value="Search components, terms...">\n        <span style="position:absolute;inset:-3px;border:1px dashed var(--brand);border-radius:9px;pointer-events:none"></span>\n      </span>\n      <div style="font-size:12px;color:var(--brand);margin-top:4px">✓ Left and right 14px, text not bordered</div>\n    </div>',
    '<div style="max-width:280px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:18px 20px;box-shadow:var(--shadow-float);position:relative">\n      <span style="position:absolute;inset:6px;border:1px dashed var(--brand);border-radius:8px;pointer-events:none"></span>\n      <span class="padding-sc-chip" style="position:absolute;top:-9px;left:14px">padding: 20px</span>\n      <b style="font-size:14px">Turn on message notifications? </b>\n      <p style="font-size:12px;color:var(--text-2);margin:6px 0 12px">You will be notified immediately when there are new comments. </p>\n      <div style="display:flex;justify-content:flex-end;gap:8px"><button class="btn btn-outline" style="padding:5px 12px;font-size:12px">Later</button><button class="btn btn-primary" style="padding:5px 12px;font-size:12px">Open</button></div>\n    </div>',
  ],
  prerequisites: ["space"],
});
