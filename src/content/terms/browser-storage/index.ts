import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "browser-storage",
  name: "Browser Storage",
  cn: "浏览器存储",
  cat: "数据库",
  quote: "刷新页面后保留这个草稿，但不要把它当成所有用户共享的数据库。",
  tagline: "浏览器存储是网页把数据保存在用户当前浏览器中的本地机制。",
  desc: "例如记住深色模式、未提交的表单草稿或最近查看过的项目；刷新或下次打开时仍可能读取到。它通常只属于这一浏览器和设备，用户清除浏览数据、换浏览器或换设备后不保证还在。",
  references: [
    {
      title: "Web Storage API",
      title_en: "Web Storage API",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API",
    },
  ],
  learning: {
    assumes: "见过网站记住主题、草稿或上一次的筛选条件。",
    outcome: "能判断某项数据只需留在当前浏览器，还是必须由后端和数据库为多设备、多用户保存。",
  },
  lessonPractice: {
    title: "团队要让用户在手机和电脑都看到同一份已提交订单。数据应主要放在哪里？",
    options: [
      {
        id: "server-database",
        label: "放到受服务端控制的数据库，通过登录后的接口读取；浏览器存储只可辅助本地体验",
        correct: true,
        feedback: "对。订单需要跨设备、可能也需要客服或其他系统读取，不能只依赖当前浏览器。",
      },
      {
        id: "local-only",
        label: "只放 localStorage，因为刷新后还在",
        correct: false,
        feedback: "刷新仍在不表示能跨设备同步，也不能提供服务端的权限与可靠保存。",
      },
      {
        id: "page-state",
        label: "只放页面状态，用户不离开当前页就够了",
        correct: false,
        feedback: "页面状态通常在刷新或关闭后消失，不能代表已提交订单。",
      },
    ],
    en: {
      title:
        "A team needs users to see the same submitted orders on both phone and computer. Where should the data primarily live?",
      options: [
        {
          id: "server-database",
          label:
            "In a server-controlled database, read through authenticated APIs; browser storage can only assist the local experience",
          correct: true,
          feedback:
            "Correct. Orders must work across devices and may need support staff or other systems, so the current browser cannot be the sole source.",
        },
        {
          id: "local-only",
          label: "Only in localStorage because it survives a refresh",
          correct: false,
          feedback:
            "Surviving a refresh does not synchronize devices or provide server-side authorization and reliable persistence.",
        },
        {
          id: "page-state",
          label: "Only in page state because the user does not need to leave this page",
          correct: false,
          feedback:
            "Page state commonly disappears after refresh or close and cannot represent a submitted order.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把未提交的编辑草稿保存在浏览器存储中，并在刷新后恢复；正式提交的内容仍通过接口保存到数据库。不要在浏览器存储里放密钥或权限判断。改完后验证刷新恢复草稿和另一台设备读取已提交内容。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Save the unsubmitted editing draft in browser storage and restore it after refresh; keep submitted content in the database through the API. Do not put secrets or authorization decisions in browser storage. Verify draft recovery after refresh and submitted content from another device.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="foundation-card-visual fc-storage">\n    <div class="fc-storage-devices"><section><small>电脑 A</small><b>草稿：周末行程</b><code>localStorage</code></section><i>× 不同步</i><section class="empty"><small>手机 B</small><b>这里没有草稿</b><code>localStorage = empty</code></section></div>\n    <div class="fc-storage-server"><span>正式提交 ↑</span><b>后端数据库</b><span>跨设备读取</span></div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "一个草稿保存在哪里，换设备后会怎样",
      visualKind: "browser-storage",
    },
    {
      type: "plain-explanation",
      title: "浏览器存储适合保存什么",
      items: [
        {
          title: "本地偏好和短期内容",
          text: "主题选择、未提交草稿和非敏感的界面偏好适合在浏览器留存，页面可以快速恢复用户刚才的工作。",
        },
        {
          title: "范围通常只到一个浏览器",
          text: "它不会自动同步给另一台设备，也不能让其他用户读取同一份数据；重要内容还要考虑清除数据、隐私模式和容量限制。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "浏览器存储不是服务端数据库，也不是存放密钥的保险箱。数据库支持服务端控制、多人共享和更可靠的持久化；发到浏览器的数据可能被该设备上的用户查看或清除。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["database"],
    },
  ],
  en: {
    quote: "Keep this draft after refresh, but do not treat it as a database shared by every user.",
    tagline:
      "Browser storage is a local web mechanism for keeping data in a person's current browser.",
    desc: "It can remember dark mode, an unsubmitted form draft, or recently viewed projects so a later page load may restore them. It normally belongs only to that browser and device; clearing data, changing browser, or switching device may remove it.",
    learning: {
      assumes: "You have seen a site remember a theme, draft, or previous filter.",
      outcome:
        "You can tell whether information only needs the current browser or must be stored by a backend and database for multiple devices or users.",
    },
    lessonPractice: {
      title:
        "A team needs users to see the same submitted orders on both phone and computer. Where should the data primarily live?",
      options: [
        {
          id: "server-database",
          label:
            "In a server-controlled database, read through authenticated APIs; browser storage can only assist the local experience",
          correct: true,
          feedback:
            "Correct. Orders must work across devices and may need support staff or other systems, so the current browser cannot be the sole source.",
        },
        {
          id: "local-only",
          label: "Only in localStorage because it survives a refresh",
          correct: false,
          feedback:
            "Surviving a refresh does not synchronize devices or provide server-side authorization and reliable persistence.",
        },
        {
          id: "page-state",
          label: "Only in page state because the user does not need to leave this page",
          correct: false,
          feedback:
            "Page state commonly disappears after refresh or close and cannot represent a submitted order.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Save the unsubmitted editing draft in browser storage and restore it after refresh; keep submitted content in the database through the API. Do not put secrets or authorization decisions in browser storage. Verify draft recovery after refresh and submitted content from another device.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Where a draft lives and what happens on another device",
        visualKind: "browser-storage",
      },
      {
        type: "plain-explanation",
        title: "What browser storage is suitable for",
        items: [
          {
            title: "Local preferences and short-lived work",
            text: "Theme selection, an unfinished draft, and non-sensitive interface preferences can remain in the browser so a page quickly restores recent work.",
          },
          {
            title: "Its scope is usually one browser",
            text: "It does not automatically sync to another device or make the data available to another user. Important information must also account for data clearing, private mode, and capacity limits.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "Browser storage is neither a server database nor a vault for secrets. A database supports server control, shared access, and more dependable persistence; information sent to a browser may be viewed or cleared by the person using that device.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["database"],
      },
    ],
    demo: '\n  <div class="foundation-card-visual fc-storage">\n    <div class="fc-storage-devices"><section><small>Laptop A</small><b>Draft: weekend trip</b><code>localStorage</code></section><i>× no sync</i><section class="empty"><small>Phone B</small><b>No draft here</b><code>localStorage = empty</code></section></div>\n    <div class="fc-storage-server"><span>Submit ↑</span><b>Backend database</b><span>Cross-device read</span></div>\n  </div>',
    distinctions: [
      {
        targetId: "database",
        label: "Database",
        text: "{c:browser-storage} usually stays in one person's current browser. A {c:database} is managed by the backend and suits signed-in, shared, queryable, long-lived data.",
      },
    ],
  },
  aliases: ["客户端存储", "本地存储", "Web Storage", "localStorage", "sessionStorage"],
  distinctions: [
    {
      targetId: "database",
      label: "数据库",
      text: "{c:browser-storage} 通常只保存在当前用户的当前浏览器；{c:database} 由后端管理，适合需要登录、共享、查询和长期保存的数据。",
    },
  ],
  prerequisites: ["frontend"],
});
