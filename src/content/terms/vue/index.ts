import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "vue",
  name: "Vue",
  cn: "Vue",
  cat: "前端框架",
  detailKind: "technology",
  tagline: "Vue 是把网页拆成可复用部分，并让画面跟随数据变化的工具。",
  desc: "例如点一次“+1”后，页面数量从 0 变成 1，Vue 会让按钮旁的文字跟着更新。它只负责页面怎样显示，数据是否长期保存仍要由服务器处理。",
  quote: "听说 Vue 对新手更友好，是真的吗？跟 React 比呢？",
  lessonPractice: {
    title:
      "设置页的主题名称在输入框和预览标题中同时出现，用户输入时预览要立即变化。Vue 应该负责什么？",
    options: [
      {
        id: "reactive-view-update",
        label: "让输入和预览绑定同一份响应式状态，变化时自动更新画面",
        correct: true,
        feedback: "Vue 根据状态重新显示相关组件，避免手工查找和同步多个文本节点。",
      },
      {
        id: "manual-text-node",
        label: "监听每次按键后直接寻找预览 DOM，并替换它的文字",
        correct: false,
        feedback: "手工操作绕开了响应式数据来源，页面增加新预览位置后容易遗漏。",
      },
      {
        id: "automatic-server-save",
        label: "只要使用 Vue，输入的主题名称就会自动保存到服务器",
        correct: false,
        feedback: "Vue 能更新当前界面，不会自动提供请求、数据库或长期保存。",
      },
    ],
    en: {
      title:
        "A theme name appears in a settings input and preview heading, and the preview should change while typing. What should Vue own?",
      options: [
        {
          id: "reactive-view-update",
          label: "Bind input and preview to one reactive state so the view updates when it changes",
          correct: true,
          feedback:
            "Vue renders related components from state, avoiding manual lookup and synchronization of text nodes.",
        },
        {
          id: "manual-text-node",
          label: "After each keypress, find the preview DOM and replace its text directly",
          correct: false,
          feedback:
            "Manual operations bypass the reactive source and easily miss new preview locations.",
        },
        {
          id: "automatic-server-save",
          label: "Assume using Vue automatically saves the theme name to the server",
          correct: false,
          feedback:
            "Vue updates the current interface; it does not automatically provide requests, databases, or persistence.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请让主题名称输入框和预览标题绑定同一份 Vue 响应式状态，输入时立即更新，不直接操作 DOM。保存按钮再调用现有接口，并测试刷新前后的未保存与已保存状态。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Bind the theme-name input and preview heading to one Vue reactive state for immediate updates without direct DOM manipulation. Let Save call the existing API, then test unsaved and saved states across refresh.",
    },
  },
  references: [
    {
      title: "Vue 入门",
      title_en: "Getting started with Vue",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries/Vue_getting_started",
    },
    {
      title: "Vue 响应式基础",
      title_en: "Reactivity Fundamentals",
      source: "Vue",
      url: "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    },
  ],
  aliases: ["Vue.js"],
  learning: {
    assumes: "知道页面里的数字可以变化。",
    outcome: "能看懂 Vue 的 ref 和模板绑定如何让一个数值变化后同步到按钮文字。",
  },
  demo: '\n  <div class="tech-card-visual tc-vue">\n    <div class="tc-vue-ref"><small>响应式数据</small><code>const count = ref(1)</code></div>\n    <div class="tc-vue-bind"><i>绑定</i><code>&#123;&#123; count &#125;&#125;</code><i>→</i></div>\n    <div class="tc-vue-preview"><small>模板</small><button>已加入 <b>1</b> 件</button></div>\n    <div class="tc-foot">ref 改变 → 模板文字同步</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "改了 count，按钮文字怎么跟着变？",
      visualKind: "vue",
    },
    {
      type: "plain-explanation",
      title: "ref 怎样让模板文字同步变化",
      items: [
        {
          title: "ref 放着当前值",
          text: "ref 可以记住 count 现在是 0 还是 1。",
        },
        {
          title: "模板正在读取它",
          text: "按钮里的 {{ count }} 表示：这里显示 count 当前的值。",
        },
        {
          title: "改值后同步",
          text: "点击把 count 改掉后，Vue 找到模板里读 count 的位置，换成新的文字。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "模板会跟随响应式数据更新；普通变量变化未必触发界面更新，需先确认数据是否由 Vue 管理。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["javascript", "typescript", "api", "json"],
    },
  ],
  en: {
    quote: "Is Vue really friendlier for beginners, and how is it different from React?",
    tagline:
      "A JavaScript framework for building interactive interfaces with templates and components",
    desc: "When a `+1` button changes a count from 0 to 1, Vue updates the bound text on the page. It controls how the interface reflects data; a server still handles durable storage.",
    demo: '\n  <div class="tech-card-visual tc-vue">\n    <div class="tc-vue-ref"><small>Reactive data</small><code>const count = ref(1)</code></div>\n    <div class="tc-vue-bind"><i>bind</i><code>&#123;&#123; count &#125;&#125;</code><i>→</i></div>\n    <div class="tc-vue-preview"><small>Template</small><button>Added <b>1</b></button></div>\n    <div class="tc-foot">The ref changes → template text follows</div>\n  </div>',
    learning: {
      assumes: "You know a number on a page can change.",
      outcome:
        "You can see how a Vue ref and template binding keep button text in sync with a value.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Why does the button text follow `count`?",
        visualKind: "vue",
      },
      {
        type: "plain-explanation",
        title: "How a ref updates template text",
        items: [
          {
            title: "A ref holds the value",
            text: "A ref can remember whether `count` is 0 or 1.",
          },
          {
            title: "The template reads it",
            text: "`{{ count }}` means show the current value of `count` here.",
          },
          {
            title: "A change updates the view",
            text: "When a click changes the ref, Vue updates the template locations that read it.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Templates follow reactive data. Changing an ordinary variable may not update the interface; first check whether Vue manages that data.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["javascript", "typescript", "api", "json"],
      },
    ],
  },
  prerequisites: ["javascript"],
});
