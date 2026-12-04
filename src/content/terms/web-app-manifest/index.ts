import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "web-app-manifest",
  name: "Web App Manifest",
  cn: "Web 应用清单",
  cat: "网页基础",
  aliases: ["Manifest", "manifest.json", "Web 应用清单文件"],
  tagline: "描述 Web 应用名称、图标和启动方式的 JSON 文件",
  desc: "网页通过 manifest link 关联这个 JSON 文件，浏览器可以用其中的 name、icons、start_url 和 display 等信息生成安装入口和启动窗口。有 Manifest 不等于已经具备完整的离线 PWA 能力。",
  quote: "检查 Web App Manifest 的名称、图标、start_url 和 display，重新安装后验证启动结果。",
  references: [
    {
      title: "Web Application Manifest",
      title_en: "Web Application Manifest",
      source: "W3C",
      url: "https://www.w3.org/TR/appmanifest/",
    },
    {
      title: "Web app manifests",
      title_en: "Web app manifests",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/Manifest",
    },
    {
      title: "Web app manifest",
      title_en: "Web app manifest",
      source: "Chrome for Developers",
      url: "https://developer.chrome.com/docs/web-platform/manifest",
    },
  ],
  learning: {
    assumes: "见过浏览器提供的安装网站入口，或打开过 manifest.json 文件。",
    outcome:
      "能从安装后的名称、图标、启动地址和窗口形态反查 Manifest 字段，并区分可安装配置与离线能力。",
  },
  lessonPractice: {
    title: "网站安装后总是从错误路径打开，应该先检查什么？",
    options: [
      {
        id: "check-start-url",
        label: "检查 Manifest 的 start_url，并重新安装后验证启动地址",
        correct: true,
        feedback: "对。安装后的默认启动地址由 Manifest 等安装配置决定，不能靠更换 Favicon 修复。",
      },
      {
        id: "change-favicon",
        label: "更换 Favicon，因为浏览器会从它推断启动路径",
        correct: false,
        feedback: "Favicon 负责浏览器站点识别，不负责安装后的默认启动 URL。",
      },
      {
        id: "add-service-worker-only",
        label: "只添加 Service Worker，并假设启动地址会自动变正确",
        correct: false,
        feedback: "Service Worker 与缓存或离线行为有关，不能替代检查 Manifest 的 start_url。",
      },
    ],
    en: {
      title: "An installed site always opens at the wrong path. What should you check first?",
      options: [
        {
          id: "check-start-url",
          label: "Check the Manifest start_url and verify the launch address after reinstalling",
          correct: true,
          feedback:
            "Correct. The default installed launch address comes from install configuration such as the Manifest, not from changing the Favicon.",
        },
        {
          id: "change-favicon",
          label: "Change the Favicon because the browser infers the launch path from it",
          correct: false,
          feedback:
            "A Favicon identifies a site in browser surfaces; it does not define the installed default URL.",
        },
        {
          id: "add-service-worker-only",
          label: "Only add a Service Worker and assume the launch address will become correct",
          correct: false,
          feedback:
            "A Service Worker relates to caching or offline behavior and cannot replace checking the Manifest start_url.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请检查 manifest link 指向的 Web App Manifest，核对 name、icons、start_url 和 display。修正后删除并重新安装，再验证主屏幕名称、图标、启动地址和窗口形态；不要把可安装等同于离线可用。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Inspect the Web App Manifest referenced by manifest link and check name, icons, start_url, and display. After fixing it, remove and reinstall the app, then verify the Home Screen name, icon, launch URL, and window mode. Do not equate installability with offline support.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-web-app-manifest-card"><div class="wf-manifest-file"><code>manifest.json</code><span>name · icons · start_url · display</span></div><div class="wf-install-window"><b>VibeHub</b><i>打开 /workspace</i></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "manifest.json 怎样变成安装入口",
      visualKind: "web-app-manifest",
    },
    {
      type: "plain-explanation",
      title: "Manifest 负责安装后的哪些信息",
      items: [
        {
          title: "它集中描述应用身份和启动方式",
          text: "name 影响安装后的名称，icons 提供系统图标，start_url 指定启动地址，display 影响打开时更像独立应用还是普通标签页。页面要通过 link 关联正确文件。",
        },
        {
          title: "安装后结果才是验收证据",
          text: "修改文件后要重新安装，检查名称、图标、启动路径和窗口形态。浏览器能打开网页，只能证明页面可访问，不代表这些安装信息正确。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "它不等于完整 PWA 或 Favicon",
      text: "{c:web-app-manifest} 描述 Web 应用的安装和启动信息；{c:favicon} 主要服务浏览器标签页和书签；离线缓存还需要其他运行机制。拥有 Manifest 不会自动保证离线可用。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["app-icon", "deployment"],
    },
  ],
  distinctions: [
    {
      targetId: "favicon",
      label: "Favicon",
      text: "{c:web-app-manifest} 为安装入口提供应用名称、图标和启动信息；{c:favicon} 为浏览器标签页、书签和历史记录提供站点图标。",
    },
    {
      targetId: "app-icon",
      label: "应用图标",
      text: "{c:web-app-manifest} 的 icons 字段告诉浏览器可用于安装的图标资源；{c:app-icon} 是图标本身在操作系统位置中的视觉对象。",
    },
  ],
  prerequisites: ["json", "html", "deployment"],
  en: {
    quote:
      "Check the Web App Manifest name, icons, start_url, and display, then reinstall and verify the launch result.",
    tagline: "A JSON file that describes a Web app's name, icons, and launch behavior",
    desc: "A page links to this JSON file with a manifest link, and a browser can use its name, icons, start_url, and display to create an install entry and launch window. Having a Manifest does not by itself provide complete offline PWA behavior.",
    learning: {
      assumes:
        "You have seen a browser offer an install entry for a site or opened a manifest.json file.",
      outcome:
        "You can trace the installed name, icon, launch URL, and window mode back to Manifest fields and distinguish install configuration from offline capability.",
    },
    lessonPractice: {
      title: "An installed site always opens at the wrong path. What should you check first?",
      options: [
        {
          id: "check-start-url",
          label: "Check the Manifest start_url and verify the launch address after reinstalling",
          correct: true,
          feedback:
            "Correct. The default installed launch address comes from install configuration such as the Manifest, not from changing the Favicon.",
        },
        {
          id: "change-favicon",
          label: "Change the Favicon because the browser infers the launch path from it",
          correct: false,
          feedback:
            "A Favicon identifies a site in browser surfaces; it does not define the installed default URL.",
        },
        {
          id: "add-service-worker-only",
          label: "Only add a Service Worker and assume the launch address will become correct",
          correct: false,
          feedback:
            "A Service Worker relates to caching or offline behavior and cannot replace checking the Manifest start_url.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Inspect the Web App Manifest referenced by manifest link and check name, icons, start_url, and display. After fixing it, remove and reinstall the app, then verify the Home Screen name, icon, launch URL, and window mode. Do not equate installability with offline support.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How manifest.json becomes an install entry",
        visualKind: "web-app-manifest",
      },
      {
        type: "plain-explanation",
        title: "What the Manifest controls after installation",
        items: [
          {
            title: "It describes identity and launch behavior",
            text: "name affects the installed name, icons provide system artwork, start_url sets the launch address, and display influences whether it opens like an app or a normal tab. The page must link the intended file.",
          },
          {
            title: "The installed result is the evidence",
            text: "After editing the file, reinstall and check the name, icon, launch path, and window mode. A page opening in a browser proves only that it is reachable, not that install metadata is correct.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "It is not a complete PWA or a Favicon",
        text: "{c:web-app-manifest} describes Web app installation and launch information; a {c:favicon} mainly serves browser tabs and bookmarks; offline caching needs other runtime mechanisms. A Manifest alone does not guarantee offline support.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["app-icon", "deployment"],
      },
    ],
    distinctions: [
      {
        targetId: "favicon",
        label: "Favicon",
        text: "{c:web-app-manifest} supplies app name, icon, and launch information for an install entry; a {c:favicon} supplies the site icon for browser tabs, bookmarks, and history.",
      },
      {
        targetId: "app-icon",
        label: "App Icon",
        text: "The {c:web-app-manifest} icons field points to artwork usable by installation; {c:app-icon} is the visual object as it appears in operating-system surfaces.",
      },
    ],
    demo: '<div class="wf-card wf-web-app-manifest-card"><div class="wf-manifest-file"><code>manifest.json</code><span>name · icons · start_url · display</span></div><div class="wf-install-window"><b>VibeHub</b><i>opens /workspace</i></div></div>',
  },
});
