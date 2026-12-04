import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "browser-devtools",
  name: "Browser DevTools",
  cn: "浏览器开发者工具",
  cat: "开发工具",
  aliases: ["DevTools", "开发者工具", "浏览器开发工具"],
  tagline: "浏览器开发者工具是一组用来检查网页结构、样式、错误、请求和存储状态的内置工具。",
  desc: "例如保存按钮没有更新页面时，可以在 Elements 看节点和样式，在 Console 看脚本错误，在 Network 看请求状态与响应，在 Storage 看 Cookie 等浏览器数据。DevTools 提供证据和临时修改，不会代替服务端日志、权限检查或真正的代码修复。",
  quote: "保存按钮点了没有更新，请用浏览器开发者工具帮我找到证据，不要只凭页面现象猜。",
  references: [
    {
      title: "什么是浏览器开发者工具",
      title_en: "What are browser developer tools?",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools",
    },
    {
      title: "Chrome DevTools 文档",
      title_en: "Chrome DevTools documentation",
      source: "Chrome for Developers",
      url: "https://developer.chrome.com/docs/devtools/",
    },
  ],
  learning: {
    assumes: "在浏览器里打开过网页，也遇到过页面显示不对、操作无反应或请求失败。",
    outcome:
      "能根据现象选择 Elements、Console、Network 或 Storage 面板，记录可观察证据后再向 AI Agent 描述问题。",
  },
  lessonPractice: {
    title: "保存按钮点击后没有更新，页面提示需要看服务器返回的失败原因。先打开哪个面板？",
    options: [
      {
        id: "network",
        label: "打开 Network，查看保存请求的状态码、请求内容和响应",
        correct: true,
        feedback:
          "对。服务器返回的状态和响应内容属于网络请求证据，Network 能把失败停在哪一步显示出来。",
      },
      {
        id: "elements",
        label: "打开 Elements，反复修改按钮文字直到页面看起来像保存成功",
        correct: false,
        feedback: "Elements 适合检查节点和样式，改文字不能证明请求成功，也看不到服务器返回的原因。",
      },
      {
        id: "storage",
        label: "打开 Storage，先删除所有浏览器数据再重新点击保存",
        correct: false,
        feedback:
          "清除存储可能丢失登录态和草稿，却不能直接说明这次请求为何失败；应先保留并查看请求证据。",
      },
    ],
    en: {
      title:
        "Clicking Save does not update the page, and the server response is needed to explain the failure. Which panel should you open first?",
      options: [
        {
          id: "network",
          label: "Open Network and inspect the save request's status, payload, and response",
          correct: true,
          feedback:
            "Correct. The server status and response are network evidence, and Network shows where the save flow stopped.",
        },
        {
          id: "elements",
          label: "Open Elements and keep changing the button text until it looks saved",
          correct: false,
          feedback:
            "Elements is for nodes and styles. Changing text cannot prove the request succeeded or reveal the server's reason.",
        },
        {
          id: "storage",
          label: "Open Storage, delete all browser data, and click Save again",
          correct: false,
          feedback:
            "Clearing storage may lose a session or draft without explaining this failure. Preserve and inspect the request evidence first.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请用浏览器开发者工具排查保存失败：说明你在 Elements、Console、Network 或 Storage 中分别看到了什么，重点记录保存请求的状态码和响应内容。找到证据后再修改代码，并重新发送一次请求确认页面更新。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Use the browser developer tools to investigate the failed save. State what you found in Elements, Console, Network, or Storage, especially the save request's status and response. Modify the code only after finding evidence, then send the request again and confirm the page updates.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-browser-devtools-card"><span>页面现象</span><i>→ 选择证据面板</i><strong>Network：400 + 响应</strong></div>',
  modules: [
    {
      type: "concept-visual",
      title: "页面现象应该对应哪个证据面板",
      visualKind: "browser-devtools",
    },
    {
      type: "plain-explanation",
      title: "四个常用面板分别回答什么",
      items: [
        {
          title: "怎样打开开发者工具",
          text: "右键单击并选择“检查”或“审查元素”。快捷键：Mac 为 Cmd+Option+I，Windows 为 F12 或 Ctrl+Shift+I。默认打开 Elements 面板，点击标签页可切换至 Console、Network 或 Application 面板。",
        },
        {
          title: "Elements 和 Console",
          text: "Elements 检查当前 DOM、属性和 CSS；Console 显示脚本报错、日志以及可以复现的运行时信息。",
        },
        {
          title: "Network 和 Storage",
          text: "Network 检查请求、状态码、请求与响应；Storage 检查 Cookie、Web Storage 等浏览器保存的状态。先按现象选面板，再把证据带回修改和复测。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "DevTools 是观察和定位问题的工具，不是自动修复按钮。它不能代替服务端日志、数据库记录或后端权限判断；面板里的临时改动也不等于已经修改项目文件。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["http", "server-log"],
    },
  ],
  en: {
    quote:
      "Clicking Save does not update the page. Use browser developer tools to find the evidence instead of guessing from the screen.",
    tagline:
      "Browser DevTools are built-in tools for inspecting page structure, styles, errors, requests, and storage state.",
    desc: "For example, when Save does not update the page, use Elements for nodes and styles, Console for script errors, Network for request status and responses, and Storage for browser data such as cookies. DevTools provides evidence and temporary edits; it does not replace server logs, permission checks, or a real code fix.",
    learning: {
      assumes:
        "You have opened a web page and encountered a display problem, an unresponsive action, or a failed request.",
      outcome:
        "You can choose Elements, Console, Network, or Storage from the visible symptom, record evidence, and describe the issue to an AI Agent.",
    },
    lessonPractice: {
      title:
        "Clicking Save does not update the page, and the server response is needed to explain the failure. Which panel should you open first?",
      options: [
        {
          id: "network",
          label: "Open Network and inspect the save request's status, payload, and response",
          correct: true,
          feedback:
            "Correct. The server status and response are network evidence, and Network shows where the save flow stopped.",
        },
        {
          id: "elements",
          label: "Open Elements and keep changing the button text until it looks saved",
          correct: false,
          feedback:
            "Elements is for nodes and styles. Changing text cannot prove the request succeeded or reveal the server's reason.",
        },
        {
          id: "storage",
          label: "Open Storage, delete all browser data, and click Save again",
          correct: false,
          feedback:
            "Clearing storage may lose a session or draft without explaining this failure. Preserve and inspect the request evidence first.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Use the browser developer tools to investigate the failed save. State what you found in Elements, Console, Network, or Storage, especially the save request's status and response. Modify the code only after finding evidence, then send the request again and confirm the page updates.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Which evidence panel matches a page symptom",
        visualKind: "browser-devtools",
      },
      {
        type: "plain-explanation",
        title: "What the four common panels answer",
        items: [
          {
            title: "How to open DevTools",
            text: "Right-click and select 'Inspect' or 'Inspect Element'. Shortcuts: Mac Cmd+Option+I, Windows F12 or Ctrl+Shift+I. Opens to Elements panel by default, click tabs to switch to Console, Network, or Application.",
          },
          {
            title: "Elements and Console",
            text: "Elements inspects the current DOM, attributes, and CSS; Console shows script errors, logs, and reproducible runtime information.",
          },
          {
            title: "Network and Storage",
            text: "Network inspects requests, status codes, request data, and responses; Storage inspects browser state such as cookies and Web Storage. Choose by symptom, then carry evidence into the fix and retest.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "DevTools is for observing and locating problems, not an automatic repair button. It cannot replace server logs, database records, or backend authorization checks; a temporary edit in a panel is not a change to the project files.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["http", "server-log"],
      },
    ],
    demo: '<div class="wf-card wf-browser-devtools-card"><span>Visible problem</span><i>→ choose evidence panel</i><strong>Network: 400 + response</strong></div>',
    distinctions: [
      {
        targetId: "terminal",
        label: "Terminal",
        text: "{c:browser-devtools} inspects a page from inside the browser; {c:terminal} runs commands and tools in the development environment.",
      },
      {
        targetId: "server-log",
        label: "Server log",
        text: "{c:browser-devtools} shows what the browser can observe; {c:server-log} records events inside the server and can explain failures the browser cannot see.",
      },
    ],
  },
  distinctions: [
    {
      targetId: "terminal",
      label: "终端",
      text: "{c:browser-devtools} 在浏览器内检查页面；{c:terminal} 在开发环境中运行命令和工具。",
    },
    {
      targetId: "server-log",
      label: "服务端日志",
      text: "{c:browser-devtools} 显示浏览器能观察到的证据；{c:server-log} 记录服务器内部事件，可以解释浏览器看不到的失败。",
    },
  ],
  prerequisites: ["html", "http"],
});
