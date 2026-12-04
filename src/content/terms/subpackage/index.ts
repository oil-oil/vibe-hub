import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "subpackage",
  name: "Subpackage Loading",
  cn: "分包加载",
  cat: "小程序",
  tagline: "把小程序代码拆成主包和按需加载的分包的机制",
  desc: "商城首页可以放在主包，退货与维修页放在售后分包，用户进入售后时再加载相关代码。这里下载的是页面代码与资源，不是向服务器读取订单数据。",
  demo: '<div class="record-preview"><header class="record-header"><strong>代码包下载记录</strong><span class="record-status">教学案例 · 首次打开</span></header><div class="record-content"><div class="mp-package-map"><section class="mp-package loaded"><h3>主包</h3><ul><li>pages/home</li><li>公共组件</li><li>pages/return</li><li>pages/repair</li></ul><span>已下载</span></section></div><pre class="record-log">打开首页 → 下载 main\nmain 包含首页、退货、维修页</pre></div></div>',
  en: {
    quote:
      "Can this mini program open its home screen before downloading the rarely used support pages?",
    tagline:
      "A mechanism that separates mini program code into a main package and subpackages loaded when needed",
    desc: "A shop’s home screen can live in the main package while its return and repair pages live in a support subpackage. Entering support can then load that package. Downloading page code is separate from fetching order data.",
    demo: '<div class="record-preview"><header class="record-header"><strong>Code package downloads</strong><span class="record-status">Teaching example · first visit</span></header><div class="record-content"><div class="mp-package-map"><section class="mp-package loaded"><h3>Main package</h3><ul><li>pages/home</li><li>Shared components</li><li>pages/return</li><li>pages/repair</li></ul><span>Downloaded</span></section></div><pre class="record-log">Open home → download main\nmain includes home, returns, and repairs</pre></div></div>',
    learning: {
      assumes: "You have waited for a mini program to open a page.",
      outcome:
        "Separate downloading a code package from loading business data, and identify what must load first.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Which code loads before the home screen?",
        visualKind: "subpackage",
        example: {
          label: "Mini program teaching example",
          steps: [
            {
              id: "all",
              label: "One package",
              demo: '<header class="record-header"><strong>Code package downloads</strong><span class="record-status">Teaching example · first visit</span></header><div class="record-content"><div class="mp-package-map"><section class="mp-package loaded"><h3>Main package</h3><ul><li>pages/home</li><li>Shared components</li><li>pages/return</li><li>pages/repair</li></ul><span>Downloaded</span></section></div><pre class="record-log">Open home → download main\nmain includes home, returns, and repairs</pre></div>',
              caption:
                "Even a home-only visit initially downloads the support code in the same package.",
            },
            {
              id: "home",
              label: "Open home after splitting",
              demo: '<header class="record-header"><strong>Code package downloads</strong><span class="record-status">Teaching example · first visit</span></header><div class="record-content"><div class="mp-package-map"><section class="mp-package loaded"><h3>Main package</h3><ul><li>pages/home</li><li>Shared components</li></ul><span>Downloaded</span></section><section class="mp-package"><h3>Support subpackage</h3><ul><li>support/return</li><li>support/repair</li></ul><span>Not downloaded</span></section></div><pre class="record-log">Open home → download main\nsupport not requested</pre></div>',
              caption:
                "After splitting, the home screen needs only the main package. This example has neither preloading nor cached packages.",
              action: {
                label: "Enter the returns page",
                target: "support",
              },
            },
            {
              id: "support",
              label: "Open support",
              demo: '<header class="record-header"><strong>Code package downloads</strong><span class="record-status">Teaching example · first visit</span></header><div class="record-content"><div class="mp-package-map"><section class="mp-package"><h3>Main package</h3><ul><li>pages/home</li><li>Shared components</li></ul><span>Downloaded · still available</span></section><section class="mp-package loaded"><h3>Support subpackage</h3><ul><li>support/return</li><li>support/repair</li></ul><span>Downloaded now</span></section></div><pre class="record-log">Open support/return → download support\nFetch order data → separate API request</pre></div>',
              caption:
                "Entering support downloads its package. Displaying order data still requires a separate request; splitting does not reduce total code.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What belongs in each package?",
        items: [
          {
            title: "Keep the entry and shared resources in the main package",
            text: "The entry screen and resources needed across ordinary subpackages remain available from the main package. A feature’s pages and private resources can move together.",
          },
          {
            title: "Load according to the feature being opened",
            text: "Opening a page in a subpackage can trigger its download. Preloading and caching can change the actual timing; inspect download records rather than assuming it.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Does subpackaging make order requests faster?",
        text: "Subpackaging does not speed up slow API requests or reduce total code by itself. Size limits and independent-subpackage rules vary by platform and should be checked in the current documentation.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["mini-program", "file", "http"],
      },
    ],
    distinctions: [
      {
        label: "Data request",
        text: "Retrieves order records or other business data. A subpackage contains the code and resources used to display and operate pages.",
      },
      {
        label: "File compression",
        text: "Reduces file size; subpackaging changes which code is needed at each stage. It does not remove the other code.",
      },
    ],
    lessonPractice: {
      title:
        "Support pages moved to a subpackage, while the home screen and shared components stayed in the main package. No preload or cache is present. What loads on the first home-only visit?",
      options: [
        {
          id: "scope",
          label: "The main package; support waits until that feature is opened",
          feedback:
            "The home screen does not need this support package under the stated conditions.",
          correct: true,
        },
        {
          id: "appearance",
          label: "Only order data; page code stays on the server",
          feedback: "The runtime needs the main package’s page code before it can run.",
          correct: false,
        },
        {
          id: "behavior",
          label: "The main and support packages together as before",
          feedback:
            "Ordinary subpackaging avoids requiring this feature code at first entry when it is not used.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "Send this to the AI Agent in your project",
      text: "Inspect this WeChat mini program’s packages. Move rarely used return and repair pages into a support subpackage, keeping the entry and shared resources in the main package. Explain which pages moved. Without cached packages, verify the first home visit loads main, support loads on entry, and pages and order data still work.",
    },
  },
  quote: "首页先打开，不常用的售后页能不能晚点再加载？",
  aliases: ["小程序分包", "代码分包", "Subpackage"],
  references: [
    {
      title: "微信小程序分包加载",
      source: "WeChat Developers",
      url: "https://developers.weixin.qq.com/miniprogram/dev/framework/subpackages/basic.html",
      title_en: "WeChat Subpackage Loading",
    },
    {
      title: "分包加载与代码组织",
      source: "Tencent Cloud",
      url: "https://intl.cloud.tencent.com/document/product/1219/61748",
      title_en: "Subpackage Loading and Code Organization",
    },
  ],
  distinctions: [
    {
      label: "数据请求",
      text: "读取订单等业务记录；分包里是显示和操作页面所需的代码与资源。",
    },
    {
      label: "文件压缩",
      text: "减少文件体积；分包改变哪些代码需要先加载，其他代码并没有因此消失。",
    },
  ],
  prerequisites: ["mini-program", "file"],
  learning: {
    assumes: "遇到过小程序打开页面需要等待。",
    outcome: "能区分下载代码包和请求业务数据，并判断首页先加载哪些内容。",
  },
  lessonPractice: {
    title: "售后页已移到分包，首页与公共组件留在主包。没有预下载和缓存，首次只打开首页会下载什么？",
    options: [
      {
        id: "scope",
        label: "先下载主包，进入售后时再取售后分包",
        feedback: "题目的条件下，首页不需要先下载售后代码。",
        correct: true,
      },
      {
        id: "appearance",
        label: "只读取订单数据，页面代码都留在服务器",
        feedback: "运行首页仍需要先取得主包中的页面代码。",
        correct: false,
      },
      {
        id: "behavior",
        label: "仍把主包与售后分包一起全部下载",
        feedback: "普通分包的作用正是让未用到的功能代码不必随入口一起加载。",
        correct: false,
      },
    ],
    en: {
      title:
        "Support pages moved to a subpackage, while the home screen and shared components stayed in the main package. No preload or cache is present. What loads on the first home-only visit?",
      options: [
        {
          id: "scope",
          label: "The main package; support waits until that feature is opened",
          feedback:
            "The home screen does not need this support package under the stated conditions.",
          correct: true,
        },
        {
          id: "appearance",
          label: "Only order data; page code stays on the server",
          feedback: "The runtime needs the main package’s page code before it can run.",
          correct: false,
        },
        {
          id: "behavior",
          label: "The main and support packages together as before",
          feedback:
            "Ordinary subpackaging avoids requiring this feature code at first entry when it is not used.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样发给项目里的 AI Agent",
    text: "请检查这个微信小程序的代码包，把低频的退货和维修页放到售后分包，入口页与公共资源留在主包。完成后清楚说明哪些页面移动了，并在无缓存首次打开时核对：首页先取主包，进入售后才取分包，两个页面和订单数据都正常。",
    en: {
      title: "Send this to the AI Agent in your project",
      text: "Inspect this WeChat mini program’s packages. Move rarely used return and repair pages into a support subpackage, keeping the entry and shared resources in the main package. Explain which pages moved. Without cached packages, verify the first home visit loads main, support loads on entry, and pages and order data still work.",
    },
  },
  detailKind: "foundation-concept",
  modules: [
    {
      type: "concept-visual",
      title: "首页与售后页，哪些代码先下载",
      visualKind: "subpackage",
      example: {
        label: "小程序教学案例",
        steps: [
          {
            id: "all",
            label: "全放一个包",
            demo: '<header class="record-header"><strong>代码包下载记录</strong><span class="record-status">教学案例 · 首次打开</span></header><div class="record-content"><div class="mp-package-map"><section class="mp-package loaded"><h3>主包</h3><ul><li>pages/home</li><li>公共组件</li><li>pages/return</li><li>pages/repair</li></ul><span>已下载</span></section></div><pre class="record-log">打开首页 → 下载 main\nmain 包含首页、退货、维修页</pre></div>',
            caption: "首次只看首页，也要先下载包里的售后代码。",
          },
          {
            id: "home",
            label: "拆包打开首页",
            demo: '<header class="record-header"><strong>代码包下载记录</strong><span class="record-status">教学案例 · 首次打开</span></header><div class="record-content"><div class="mp-package-map"><section class="mp-package loaded"><h3>主包</h3><ul><li>pages/home</li><li>公共组件</li></ul><span>已下载</span></section><section class="mp-package"><h3>售后分包</h3><ul><li>support/return</li><li>support/repair</li></ul><span>尚未下载</span></section></div><pre class="record-log">打开首页 → 下载 main\nsupport 未请求</pre></div>',
            caption: "拆分后，首页只需要主包；本例没有启用预下载，也没有已有缓存。",
            action: {
              label: "进入退货页",
              target: "support",
            },
          },
          {
            id: "support",
            label: "进入售后",
            demo: '<header class="record-header"><strong>代码包下载记录</strong><span class="record-status">教学案例 · 首次打开</span></header><div class="record-content"><div class="mp-package-map"><section class="mp-package"><h3>主包</h3><ul><li>pages/home</li><li>公共组件</li></ul><span>已下载 · 仍可用</span></section><section class="mp-package loaded"><h3>售后分包</h3><ul><li>support/return</li><li>support/repair</li></ul><span>本次下载</span></section></div><pre class="record-log">进入 support/return → 下载 support\n读取订单数据 → 另发业务请求</pre></div>',
            caption: "进入售后时下载对应分包；页面显示订单仍需要另外读取数据。拆包没有减少总代码。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "主包与分包怎样安排",
      items: [
        {
          title: "入口与公共资源放主包",
          text: "入口页及普通分包共同需要的资源放在主包里，一项功能的页面与专属资源可以放入对应分包。",
        },
        {
          title: "按进入的功能加载",
          text: "打开分包里的页面可以触发该包下载。预下载和缓存会改变实际时机，应该看下载记录确认，而不是凭感觉判断。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "分包能让订单请求更快吗",
      text: "分包不会自动解决接口慢，也不会直接减少总代码。包大小限额和独立分包的规则依平台而定，需要时查看当前官方文档。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["mini-program", "file", "http"],
    },
  ],
});
