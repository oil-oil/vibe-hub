import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "command-palette",
  name: "Command Palette",
  cn: "命令面板",
  cat: "导航",
  quote: "按 ⌘K 弹出一个输入框，打几个字就能跳转页面、切换深色模式或者新建项目。",
  tagline: "用快捷键呼出、通过输入关键词快速执行操作或跳转页面的浮动指令框。",
  desc: "例如在文档工具或代码编辑器里按下 `⌘K`（Windows 为 `Ctrl+K`），输入“导出”或“深色”就能直接触发功能，不必一层层翻菜单。它同时承接页面跳转和立即执行动作，不能只当成普通站内搜索框，也不能在用户正在表单里打字时误抢单键快捷键。",
  aliases: ["快捷命令面板", "指令面板", "Cmd+K", "Ctrl+K", "Quick Open", "全局命令框"],
  prerequisites: ["search", "modal"],
  references: [
    {
      title: "Combobox 模式与键盘交互",
      title_en: "Combobox Pattern (WAI-ARIA APG)",
      source: "W3C WAI",
      url: "https://www.w3.org/WAI/ARIA/apg/patterns/combobox/",
    },
    {
      title: "Dialog（模态对话框）模式",
      title_en: "Dialog (Modal) Pattern (WAI-ARIA APG)",
      source: "W3C WAI",
      url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/",
    },
    {
      title: "VS Code 命令面板说明",
      title_en: "Command Palette",
      source: "VS Code Docs",
      url: "https://code.visualstudio.com/docs/getstarted/userinterface#_command-palette",
    },
  ],
  distinctions: [
    {
      targetId: "search",
      label: "搜索",
      text: "{c:search} 根据关键词查找和筛选内容结果；{c:command-palette} 除了跳转页面，还可以直接执行切换主题、新建记录、复制链接等操作。",
    },
    {
      targetId: "dropdown",
      label: "下拉菜单",
      text: "{c:dropdown} 依附于某个触发按钮，展示局部的几项操作；{c:command-palette} 可在整站任意位置由快捷键呼出，并通过输入即时过滤大量高频操作。",
    },
  ],
  learning: {
    assumes: "在网站或软件里用过搜索框和键盘快捷键。",
    outcome:
      "能区分命令面板与普通搜索框，并向 AI 说清呼出快捷键、支持的操作范围、键盘导航和防误触发边界。",
  },
  lessonPractice: {
    title: "用户在文章编辑框里输入斜杠 `/` 时，页面突然弹出了命令面板并打断输入。问题出在哪里？",
    options: [
      {
        id: "ignore-editable",
        label: "单键快捷键未排除正在聚焦的输入框，应在可编辑区域跳过触发",
        feedback:
          "对。像 `/` 这类单字符快捷键必须检查当前焦点是否在输入框、文本域或富文本编辑区，避免抢走正常打字。",
        correct: true,
      },
      {
        id: "remove-keyboard",
        label: "命令面板不应该支持键盘快捷键，改成只允许鼠标点击图标打开",
        feedback: "键盘呼出与回车执行是命令面板的核心效率来源；应修正触发条件，而不是取消快捷键。",
        correct: false,
      },
      {
        id: "merge-search",
        label: "编辑页面不能放命令面板，只能保留普通搜索框查找文章内容",
        feedback:
          "编辑页同样需要快速执行格式或发布指令；冲突来自未判断焦点状态，不是页面不能用命令面板。",
        correct: false,
      },
    ],
    en: {
      title:
        "While typing a slash `/` inside an article editor, the command palette pops open and interrupts typing. What caused this?",
      options: [
        {
          id: "ignore-editable",
          label: "The single-key shortcut did not ignore focused text inputs and editable fields",
          feedback:
            "Correct. Single-key shortcuts like `/` must skip when focus is inside an input, textarea, or editable field so typing is never hijacked.",
          correct: true,
        },
        {
          id: "remove-keyboard",
          label:
            "A command palette should remove keyboard shortcuts and open only by clicking an icon",
          feedback:
            "Keyboard invocation and execution are central to a command palette; fix the focus guard instead of removing shortcuts.",
          correct: false,
        },
        {
          id: "merge-search",
          label:
            "Editor pages cannot use a command palette and must keep only plain content search",
          feedback:
            "Editors benefit from quick commands too. The bug is the missing focus check, not the presence of the palette.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请给项目加一个命令面板：按 ⌘K / Ctrl+K 呼出，支持输入关键词同时过滤页面跳转和“新建项目 / 切换深色模式”两项操作。支持方向键切换高亮、回车执行、Esc 关闭并恢复原焦点；如果焦点在输入框或编辑区里，不要响应单键快捷键。改完后逐项测试呼出、过滤、回车执行、Esc 关闭和输入框打字不误触发。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add a command palette triggered by ⌘K / Ctrl+K that filters both page navigation and two actions (New Project and Toggle Dark Mode). Support Arrow keys to move selection, Enter to run, and Escape to close while restoring prior focus. Never let single-key shortcuts fire while typing inside inputs or editors. Verify open, filter, execute, Escape close, and safe typing afterward.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="record-preview"><header class="record-header"><strong>⌘K 命令面板</strong><span class="record-status">输入即过滤</span></header><div class="record-content"><div class="record-row"><span>输入：深色</span><strong>1 个可执行操作</strong></div><div class="record-row"><span>切换深色模式</span><strong class="is-success">↵ 回车执行</strong></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "按快捷键呼出命令面板后，一次操作怎样完成",
      visualKind: "command-palette",
      example: {
        label: "命令面板分步示例",
        steps: [
          {
            id: "invoke",
            label: "呼出面板",
            demo: '<header class="record-header"><strong>项目管理台 · 首页</strong><span class="record-status">按下 ⌘K / Ctrl+K</span></header><div class="record-content"><div class="record-row"><span>当前界面</span><strong>保持在原页面不离开</strong></div><div class="record-row"><span>面板状态</span><strong class="is-success">已打开 · 光标自动聚焦输入框</strong></div><div class="record-log">可输入关键词跳转页面，或直接触发操作（无需翻多层菜单）</div></div>',
            caption:
              "在任意页面按 ⌘K（Windows 为 Ctrl+K）打开浮动指令框，光标自动落到输入框，随时可以打字过滤。",
            action: {
              label: "模拟输入“深色”过滤",
              target: "filter",
            },
          },
          {
            id: "filter",
            label: "过滤指令",
            demo: '<header class="record-header"><strong>⌘K · 搜索页面或执行操作</strong><span class="record-status">关键词：深色</span></header><div class="record-content"><div class="record-row"><span>操作 · 切换深色模式</span><strong class="is-success">已选中 · ↵</strong></div><div class="record-row"><span>页面 · 外观与主题设置</span><strong>↑↓ 可切换</strong></div><div class="record-log">候选按「操作 / 页面」分组，既能执行动作也能跳转</div></div>',
            caption:
              "输入关键词后实时收窄候选列表。与普通站内搜索不同，结果里不仅有页面链接，还有可直接执行的命令。",
            action: {
              label: "按回车执行选中的操作",
              target: "execute",
            },
          },
          {
            id: "execute",
            label: "执行并关闭",
            demo: '<header class="record-header"><strong>项目管理台 · 首页</strong><span class="record-status is-success">已切换为深色模式</span></header><div class="record-content"><div class="record-row"><span>触发动作</span><strong>切换深色模式（立即生效）</strong></div><div class="record-row"><span>面板状态</span><strong>自动关闭，焦点回到原位置</strong></div></div>',
            caption:
              "按下回车立刻完成动作并关闭面板；如果不想执行，按 Esc 即可取消并把键盘焦点还给打开前的控件。",
            action: {
              label: "检查输入框打字保护",
              target: "guard",
            },
          },
          {
            id: "guard",
            label: "输入保护",
            demo: '<header class="record-header"><strong>新建说明 · 文本编辑框聚焦中</strong><span class="record-status">按键：/</span></header><div class="record-content"><div class="record-row"><span>当前焦点</span><strong>&lt;textarea&gt; 正在输入正文</strong></div><div class="record-row"><span>页面行为</span><strong class="is-success">正常输入字符“/”，不弹出面板</strong></div><div class="record-log">单键快捷键（如 /）需判断当前不在输入框或编辑区，避免打断正常输入</div></div>',
            caption:
              "如果还配置了 `/` 这类单键搜索快捷键，必须排除输入框、文本域和正在用输入法组合文字的状态。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "命令面板怎么才算好用",
      items: [
        {
          title: "一条入口覆盖跳转和动作",
          text: "把高频页面跳转和常用操作（如新建、切换模式、复制链接）收进同一处，用分组标题区分“页面”与“操作”，让用户看一眼就知道回车会发生什么。",
        },
        {
          title: "键盘闭环要完整",
          text: "打开时自动聚焦输入框，支持方向键移动选中项、回车执行、Esc 关闭并恢复原焦点。同时在顶部保留可点击的搜索或触发入口，让不知道快捷键的人也能发现。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "命令面板不能替代什么",
      text: "命令面板是给高频和键盘用户的加速入口，不能因为有了它就把基础导航和核心按钮藏起来。移动端或首次访问的读者通常不会先按快捷键，主要入口仍需直接可见。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["search", "modal", "focus"],
    },
  ],
  en: {
    quote:
      "Press ⌘K to open a floating box where typing a few letters jumps to a page, toggles dark mode, or creates a project.",
    tagline:
      "A keyboard-triggered floating input that filters and runs actions or page jumps by keyword.",
    desc: "In a docs app or code editor, pressing `⌘K` (`Ctrl+K` on Windows) and typing “export” or “dark” triggers the action directly without digging through nested menus. It handles both navigation and immediate commands, so it differs from plain content search and must never hijack single-key typing inside form inputs.",
    demo: '<div class="record-preview"><header class="record-header"><strong>⌘K Command Palette</strong><span class="record-status">Instant filter</span></header><div class="record-content"><div class="record-row"><span>Query: dark</span><strong>1 runnable action</strong></div><div class="record-row"><span>Toggle dark mode</span><strong class="is-success">↵ Run</strong></div></div></div>',
    learning: {
      assumes: "You have used a search box and basic keyboard shortcuts in web apps.",
      outcome:
        "Distinguish a command palette from plain search and specify its trigger shortcut, command scope, keyboard flow, and input-focus guard.",
    },
    distinctions: [
      {
        targetId: "search",
        label: "Search",
        text: "{c:search} locates and filters matching content items. A {c:command-palette} both navigates to pages and immediately executes actions such as toggling theme or creating a record.",
      },
      {
        targetId: "dropdown",
        label: "Dropdown",
        text: "A {c:dropdown} attaches to one trigger button for a small local list. A {c:command-palette} opens from anywhere via shortcut and filters many global commands as you type.",
      },
    ],
    lessonPractice: {
      title:
        "While typing a slash `/` inside an article editor, the command palette pops open and interrupts typing. What caused this?",
      options: [
        {
          id: "ignore-editable",
          label: "The single-key shortcut did not ignore focused text inputs and editable fields",
          feedback:
            "Correct. Single-key shortcuts like `/` must skip when focus is inside an input, textarea, or editable field so typing is never hijacked.",
          correct: true,
        },
        {
          id: "remove-keyboard",
          label:
            "A command palette should remove keyboard shortcuts and open only by clicking an icon",
          feedback:
            "Keyboard invocation and execution are central to a command palette; fix the focus guard instead of removing shortcuts.",
          correct: false,
        },
        {
          id: "merge-search",
          label:
            "Editor pages cannot use a command palette and must keep only plain content search",
          feedback:
            "Editors benefit from quick commands too. The bug is the missing focus check, not the presence of the palette.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add a command palette triggered by ⌘K / Ctrl+K that filters both page navigation and two actions (New Project and Toggle Dark Mode). Support Arrow keys to move selection, Enter to run, and Escape to close while restoring prior focus. Never let single-key shortcuts fire while typing inside inputs or editors. Verify open, filter, execute, Escape close, and safe typing afterward.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How one command runs from shortcut to completion",
        visualKind: "command-palette",
        example: {
          label: "Command palette step-by-step example",
          steps: [
            {
              id: "invoke",
              label: "Open palette",
              demo: '<header class="record-header"><strong>Project workspace · Home</strong><span class="record-status">Press ⌘K / Ctrl+K</span></header><div class="record-content"><div class="record-row"><span>Current page</span><strong>Stays open in place</strong></div><div class="record-row"><span>Palette state</span><strong class="is-success">Open · Input focused automatically</strong></div><div class="record-log">Type keywords to jump to a page or trigger an action without opening nested menus</div></div>',
              caption:
                "Pressing ⌘K (or Ctrl+K on Windows) opens the floating box from any screen and moves focus directly into its input.",
              action: {
                label: "Simulate typing “dark”",
                target: "filter",
              },
            },
            {
              id: "filter",
              label: "Filter results",
              demo: '<header class="record-header"><strong>⌘K · Jump to page or run action</strong><span class="record-status">Query: dark</span></header><div class="record-content"><div class="record-row"><span>Action · Toggle dark mode</span><strong class="is-success">Selected · ↵</strong></div><div class="record-row"><span>Page · Appearance settings</span><strong>↑↓ to move</strong></div><div class="record-log">Results group actions and pages separately so Enter is predictable</div></div>',
              caption:
                "Typing narrows the list in real time. Unlike plain site search, results include runnable commands alongside page links.",
              action: {
                label: "Press Enter to run",
                target: "execute",
              },
            },
            {
              id: "execute",
              label: "Run & close",
              demo: '<header class="record-header"><strong>Project workspace · Home</strong><span class="record-status is-success">Dark mode enabled</span></header><div class="record-content"><div class="record-row"><span>Action result</span><strong>Theme switched immediately</strong></div><div class="record-row"><span>Palette state</span><strong>Closed · Focus restored to prior element</strong></div></div>',
              caption:
                "Enter executes the command and closes the palette. Pressing Escape cancels cleanly and returns focus to the previous control.",
              action: {
                label: "Check typing protection",
                target: "guard",
              },
            },
            {
              id: "guard",
              label: "Typing guard",
              demo: '<header class="record-header"><strong>New note · Text editor focused</strong><span class="record-status">Key pressed: /</span></header><div class="record-content"><div class="record-row"><span>Active focus</span><strong>&lt;textarea&gt; while editing text</strong></div><div class="record-row"><span>Page behavior</span><strong class="is-success">Types “/” normally · Palette stays closed</strong></div><div class="record-log">Single-key shortcuts (such as /) must skip inputs, textareas, and active IME composition</div></div>',
              caption:
                "If a single-key search shortcut like `/` is also enabled, skip it whenever focus is inside an editable field or during IME composition.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What makes a command palette work well",
        items: [
          {
            title: "Combine navigation and actions clearly",
            text: "Place frequent jumps and actions (create, switch theme, copy link) in one list with clear group labels so users know whether pressing Enter navigates or executes.",
          },
          {
            title: "Keep the keyboard loop complete",
            text: "Auto-focus the input on open, support Arrow keys, Enter, and Escape with focus restoration, and keep a visible clickable trigger so new visitors can discover it without memorizing shortcuts.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What a command palette does not replace",
        text: "A command palette accelerates frequent and keyboard users; it does not replace visible primary navigation or core page buttons. First-time visitors and mobile users rarely start with keyboard shortcuts.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["search", "modal", "focus"],
      },
    ],
  },
});
