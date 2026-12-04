import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "cursor",
  name: "Cursor",
  cn: "鼠标指针",
  aliases: ["光标"],
  cat: "鼠标",
  tagline: "鼠标指针会根据所在区域改变形状，提前提示这里可以点击、输入、拖动或暂不可用",
  desc: "当鼠标移到网页元素上，浏览器会根据 CSS cursor 显示对应的指针。可点击区域常见 pointer，可输入文字的区域显示 text，可拖动对象显示 grab，暂不可用的操作可显示 not-allowed。指针只是辅助提示，按钮、链接、输入框和禁用状态本身仍要让人看得懂；触屏设备通常看不到这些变化。输入框里闪烁的竖线是文本光标 Caret，不是鼠标指针。",
  quote: "鼠标移到能点的东西上，变成小手。",
  lessonPractice: {
    title: "可拖动卡片、文字输入框和禁用按钮现在都显示同一种小手指针。怎样修正？",
    options: [
      {
        id: "role-matched-cursors",
        label: "按真实角色分别使用 grab、text 和 not-allowed，并保留清楚的控件样式",
        correct: true,
        feedback: "指针与操作类型一致能提前提示行为，但控件本身仍需表达可拖、可输入或禁用。",
      },
      {
        id: "pointer-everywhere",
        label: "继续全部使用 pointer，让用户知道这些区域都值得关注",
        correct: false,
        feedback: "Pointer 通常暗示点击，无法区分拖动、文本输入和不可用状态，反而制造错误预期。",
      },
      {
        id: "cursor-only-affordance",
        label: "移除按钮和输入框的视觉差异，只依靠鼠标指针说明功能",
        correct: false,
        feedback: "触屏没有鼠标变化，指针也只是辅助线索，不能替代控件的可见角色和状态。",
      },
    ],
    en: {
      title:
        "A draggable card, text field, and disabled button all show the same hand cursor. How should this be corrected?",
      options: [
        {
          id: "role-matched-cursors",
          label:
            "Use grab, text, and not-allowed by actual role while keeping clear control styling",
          correct: true,
          feedback:
            "Role-matched cursors preview behavior, while the controls themselves still communicate drag, input, and disabled state.",
        },
        {
          id: "pointer-everywhere",
          label: "Keep pointer everywhere so users know all three regions deserve attention",
          correct: false,
          feedback:
            "Pointer usually implies clicking and cannot distinguish dragging, text input, and unavailable actions.",
        },
        {
          id: "cursor-only-affordance",
          label:
            "Remove visual differences between controls and rely only on cursor shape for meaning",
          correct: false,
          feedback:
            "Touch has no cursor change, and a cursor is only a secondary cue rather than a visible role or state.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请检查页面 cursor：可点击控件使用符合现有规范的 pointer，文本输入显示 text，拖拽手柄显示 grab/grabbing，禁用操作显示 not-allowed。指针只作辅助，触屏下仍要靠界面样式看懂功能。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Audit cursor usage: follow the product convention for clickable controls, use text for input, grab and grabbing for drag handles, and not-allowed for disabled actions. Treat cursors as secondary cues and preserve meaning on touch.",
    },
  },
  references: [
    {
      title: "cursor 属性",
      title_en: "cursor",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/cursor",
    },
  ],
  demo: '<div class="cursor-card-demo" data-native-cursor-demo>\n    <span class="cursor-card-text cursor-native-default">普通文字<code>default</code></span>\n    <span class="cursor-card-action cursor-native-pointer">打开详情<code>pointer</code></span>\n    <span class="cursor-card-input cursor-native-text">输入内容<code>text</code></span>\n  </div>',
  demoDetail:
    '<div class="cursor-lab" data-native-cursor-demo>\n    <div class="cursor-lab-heading">\n      <div>\n        <strong class="cursor-lab-mouse">移动鼠标，直接感受指针变化</strong>\n        <strong class="cursor-lab-touch">这些变化只会出现在鼠标或触控板设备上</strong>\n        <span>不同系统的具体形状可能略有差异</span>\n      </div>\n      <code>CSS cursor</code>\n    </div>\n    <div class="cursor-lab-grid">\n      <div class="cursor-lab-zone cursor-native-default">\n        <span class="cursor-lab-label">普通内容</span>\n        <p>这是一段用于阅读的说明文字。</p>\n        <code>default</code>\n      </div>\n      <div class="cursor-lab-zone">\n        <span class="cursor-lab-label">可点击</span>\n        <button type="button" class="cursor-lab-button cursor-native-pointer">查看项目</button>\n        <code>pointer</code>\n      </div>\n      <label class="cursor-lab-zone">\n        <span class="cursor-lab-label">可输入</span>\n        <input class="cursor-lab-input cursor-native-text" value="项目名称" readonly aria-label="项目名称">\n        <code>text</code>\n      </label>\n      <div class="cursor-lab-zone">\n        <span class="cursor-lab-label">可拖动</span>\n        <button type="button" class="cursor-drag-item cursor-native-grab">\n          <i class="cursor-grip" aria-hidden="true"></i>\n          调整任务顺序\n        </button>\n        <code>grab / grabbing</code>\n      </div>\n      <div class="cursor-lab-zone">\n        <span class="cursor-lab-label">暂不可用</span>\n        <button type="button" class="cursor-lab-disabled cursor-native-not-allowed" disabled>发布项目</button>\n        <code>not-allowed</code>\n      </div>\n    </div>\n    <div class="cursor-compare">\n      <div class="cursor-compare-title">鼠标指针 Cursor 和文本光标 Caret</div>\n      <div class="cursor-compare-item cursor-native-default">\n        <svg class="cursor-compare-arrow" viewBox="0 0 24 24" aria-hidden="true">\n          <path d="M5.5 3.2 18.8 11.4 12.6 12.8 9.9 19.6Z"></path>\n        </svg>\n        <span><b>鼠标指针</b><small>跟随鼠标移动，提示当前区域能做什么。</small></span>\n      </div>\n      <div class="cursor-compare-item">\n        <span class="cursor-compare-input">输入位置<i aria-hidden="true"></i></span>\n        <span><b>文本光标 Caret</b><small>点击输入框后出现，标记文字将从哪里输入。</small></span>\n      </div>\n    </div>\n  </div>',
  omitUsage: true,
  promptTitle: "可以这样让 AI 检查",
  promptTitle_en: "A practical request for an AI Agent",
  prompt:
    "帮我检查这个页面的鼠标指针是否和操作一致。按钮和链接、输入框、可拖动卡片、禁用操作分别看一下；不要做自定义图片指针。改完后用鼠标逐个悬停，告诉我调整了哪些地方。",
  prompt_en:
    "Check whether the mouse pointers on this page match the actual interactions. Review buttons and links, text fields, draggable cards, and disabled actions separately; do not add custom image cursors. Then hover each area with a mouse and tell me what you changed.",
  scenes: ["拖动前后，指针跟着操作状态变化", "不可用的操作还要说明原因"],
  sceneUI: [
    '<div class="cursor-state-demo" data-native-cursor-demo>\n      <span>悬停</span>\n      <button type="button" class="cursor-state-card cursor-native-grab"><i class="cursor-grip" aria-hidden="true"></i>整理发布清单</button>\n      <b aria-hidden="true">→</b>\n      <span>按住</span>\n      <button type="button" class="cursor-state-card cursor-native-grabbing"><i class="cursor-grip" aria-hidden="true"></i>整理发布清单</button>\n    </div>',
    '<div class="cursor-disabled-demo" data-native-cursor-demo>\n      <div><strong>发布项目</strong><span>完成域名配置后才可以发布</span></div>\n      <button type="button" class="cursor-native-not-allowed" disabled>暂不可用</button>\n    </div>',
  ],
  en: {
    tagline:
      "The mouse pointer changes shape to preview whether an area can be clicked, typed in, dragged, or is currently unavailable",
    desc: "When a mouse moves over an element, CSS cursor can show a familiar system pointer: pointer for clickable areas, text for editable text, grab for draggable objects, and not-allowed as an extra unavailable-state cue. These shapes vary by platform and cannot replace clear controls, labels, focus styles, or disabled behavior. Touchscreens usually show no mouse pointer. The blinking insertion line inside a text field is the caret, not the mouse pointer.",
    demo: '<div class="cursor-card-demo" data-native-cursor-demo>\n      <span class="cursor-card-text cursor-native-default">Plain text<code>default</code></span>\n      <span class="cursor-card-action cursor-native-pointer">Open details<code>pointer</code></span>\n      <span class="cursor-card-input cursor-native-text">Type here<code>text</code></span>\n    </div>',
    demoDetail:
      '<div class="cursor-lab" data-native-cursor-demo>\n      <div class="cursor-lab-heading">\n        <div>\n          <strong class="cursor-lab-mouse">Move your mouse to feel each pointer change</strong>\n          <strong class="cursor-lab-touch">These changes only appear on mouse or trackpad devices</strong>\n          <span>The exact system shapes may differ slightly</span>\n        </div>\n        <code>CSS cursor</code>\n      </div>\n      <div class="cursor-lab-grid">\n        <div class="cursor-lab-zone cursor-native-default"><span class="cursor-lab-label">Plain content</span><p>This is ordinary reading text.</p><code>default</code></div>\n        <div class="cursor-lab-zone"><span class="cursor-lab-label">Clickable</span><button type="button" class="cursor-lab-button cursor-native-pointer">View project</button><code>pointer</code></div>\n        <label class="cursor-lab-zone"><span class="cursor-lab-label">Editable</span><input class="cursor-lab-input cursor-native-text" value="Project name" readonly aria-label="Project name"><code>text</code></label>\n        <div class="cursor-lab-zone"><span class="cursor-lab-label">Draggable</span><button type="button" class="cursor-drag-item cursor-native-grab"><i class="cursor-grip" aria-hidden="true"></i>Reorder task</button><code>grab / grabbing</code></div>\n        <div class="cursor-lab-zone"><span class="cursor-lab-label">Unavailable</span><button type="button" class="cursor-lab-disabled cursor-native-not-allowed" disabled>Publish project</button><code>not-allowed</code></div>\n      </div>\n      <div class="cursor-compare">\n        <div class="cursor-compare-title">Mouse pointer Cursor and text caret</div>\n        <div class="cursor-compare-item cursor-native-default"><svg class="cursor-compare-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 3.2 18.8 11.4 12.6 12.8 9.9 19.6Z"></path></svg><span><b>Mouse pointer</b><small>Follows the mouse and previews the available interaction.</small></span></div>\n        <div class="cursor-compare-item"><span class="cursor-compare-input">Insert here<i aria-hidden="true"></i></span><span><b>Text caret</b><small>Appears after focusing a text field and marks the insertion point.</small></span></div>\n      </div>\n    </div>',
    prompt:
      "Check whether the mouse pointers on this page match the actual interactions. Review buttons and links, text fields, draggable cards, and disabled actions separately; do not add custom image cursors. Then hover each area with a mouse and tell me what you changed.",
    scenes: [
      "The pointer changes with the drag state",
      "An unavailable action still needs an explanation",
    ],
    sceneUI: [
      '<div class="cursor-state-demo" data-native-cursor-demo>\n        <span>Hover</span><button type="button" class="cursor-state-card cursor-native-grab"><i class="cursor-grip" aria-hidden="true"></i>Reorder launch checklist</button>\n        <b aria-hidden="true">→</b>\n        <span>Hold</span><button type="button" class="cursor-state-card cursor-native-grabbing"><i class="cursor-grip" aria-hidden="true"></i>Reorder launch checklist</button>\n      </div>',
      '<div class="cursor-disabled-demo" data-native-cursor-demo>\n        <div><strong>Publish project</strong><span>Connect a domain before publishing</span></div>\n        <button type="button" class="cursor-native-not-allowed" disabled>Unavailable</button>\n      </div>',
    ],
    quote: "Change the cursor to a pointer when it moves over something clickable.",
  },
  sceneUI_en: [
    '<div class="cursor-state-demo" data-native-cursor-demo>\n        <span>Hover</span><button type="button" class="cursor-state-card cursor-native-grab"><i class="cursor-grip" aria-hidden="true"></i>Reorder launch checklist</button>\n        <b aria-hidden="true">→</b>\n        <span>Hold</span><button type="button" class="cursor-state-card cursor-native-grabbing"><i class="cursor-grip" aria-hidden="true"></i>Reorder launch checklist</button>\n      </div>',
    '<div class="cursor-disabled-demo" data-native-cursor-demo>\n        <div><strong>Publish project</strong><span>Connect a domain before publishing</span></div>\n        <button type="button" class="cursor-native-not-allowed" disabled>Unavailable</button>\n      </div>',
  ],
});
