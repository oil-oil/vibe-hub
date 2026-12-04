import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "app-icon",
  name: "App Icon",
  cn: "应用图标",
  cat: "内容展示",
  aliases: ["应用程序图标", "App 图标", "application icon"],
  tagline: "操作系统用来识别应用的品牌图像",
  desc: "应用图标会出现在主屏幕、系统搜索、设置或应用商店等位置，系统可能缩放或套用平台形状。横向 Logo 直接缩进方形画布后，文字常会变小或被裁切，因此要为系统位置准备可识别的图形母版。",
  quote: "用现有品牌形状做一个适合主屏幕、搜索和设置显示的方形 App Icon，别改应用里的工具栏图标。",
  references: [
    {
      title: "App icons",
      title_en: "App icons",
      source: "Apple Human Interface Guidelines",
      url: "https://developer.apple.com/design/human-interface-guidelines/app-icons",
    },
    {
      title: "Adaptive icons",
      title_en: "Adaptive icons",
      source: "Android Developers",
      url: "https://developer.android.com/develop/ui/views/launch/icon_design_adaptive",
    },
    {
      title: "Configuring your app icon using an asset catalog",
      title_en: "Configuring your app icon using an asset catalog",
      source: "Apple Developer Documentation",
      url: "https://developer.apple.com/documentation/xcode/configuring-your-app-icon",
    },
  ],
  learning: {
    assumes: "见过手机主屏幕或系统搜索中的应用图标，也看过网站里的 Logo 和功能图标。",
    outcome:
      "能判断 App Icon 是否适合系统容器的缩放与裁切，并区分它与 Logo、Favicon 和 UI Icon 的责任。",
  },
  lessonPractice: {
    title: "主屏幕图标里的品牌文字被系统裁掉了，应该怎样处理？",
    options: [
      {
        id: "simplify-safe-icon",
        label: "重做安全区域内的简化方形图标，检查主屏幕、搜索和设置中的识别结果",
        correct: true,
        feedback:
          "对。系统会缩放或套用形状，图标应保留清楚的识别中心，不能直接把横向 Logo 当成最终图标。",
      },
      {
        id: "shrink-toolbar-icon",
        label: "把应用内工具栏图标缩小后直接当作 App Icon",
        correct: false,
        feedback: "工具栏图标表达单个功能，应用图标负责识别整个应用，尺寸、语义和展示位置都不同。",
      },
      {
        id: "remove-brand-everywhere",
        label: "删除图标里的品牌形状，让系统自己生成一个默认图标",
        correct: false,
        feedback: "默认图标会失去应用识别；应调整品牌图形的简化程度和安全区域，而不是放弃身份。",
      },
    ],
    en: {
      title: "The system crops the brand text inside the Home Screen icon. What should you do?",
      options: [
        {
          id: "simplify-safe-icon",
          label:
            "Redesign a simplified square icon within a safe area and check Home Screen, search, and Settings",
          correct: true,
          feedback:
            "Correct. The system scales or masks the icon, so its recognition center must remain clear instead of using a horizontal Logo unchanged.",
        },
        {
          id: "shrink-toolbar-icon",
          label: "Shrink an in-app toolbar icon and use it directly as the App Icon",
          correct: false,
          feedback:
            "A toolbar icon communicates one function; an App Icon identifies the whole app, so their meanings and surfaces differ.",
        },
        {
          id: "remove-brand-everywhere",
          label: "Remove the brand shape and let the system generate a default icon",
          correct: false,
          feedback:
            "A default icon loses the app's identity. Adjust the brand shape and safe area instead of abandoning recognition.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请用现有品牌形状生成简化、适合系统遮罩的方形 App Icon，保留清楚的识别中心。分别检查主屏幕、系统搜索和设置里的缩放与裁切；不要修改应用内功能图标，也不要把平台尺寸清单当作验收结果。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Create a simplified square App Icon from the existing brand shape with a clear recognition center that survives system masking. Check scaling and cropping on the Home Screen, system search, and Settings. Do not change in-app action icons or treat a platform size list as the acceptance result.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-app-icon-card"><div class="wf-app-square"><b>V</b></div><div class="wf-system-spots"><i>主屏</i><i>搜索</i><i>设置</i></div><small>同一中心，不同系统位置</small></div>',
  modules: [
    {
      type: "concept-visual",
      title: "同一枚图标怎样进入系统位置",
      visualKind: "app-icon",
    },
    {
      type: "plain-explanation",
      title: "App Icon 为什么需要单独适配",
      items: [
        {
          title: "系统会改变外框和尺寸",
          text: "主屏幕、搜索和设置可能使用不同大小或平台形状。源图要在安全区域内保留主要图形，避免系统遮罩后文字和关键轮廓消失。",
        },
        {
          title: "简化比塞入更多信息更可靠",
          text: "应用图标承担整体身份识别，小尺寸下应优先保留一个清楚的核心形状。不同平台可以有适配变体，但用户应仍能认出是同一应用。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "它不等于 Logo、Favicon 或 UI Icon",
      text: "{c:app-icon} 是操作系统识别应用的图像；{c:logo} 是品牌标志；{c:favicon} 服务浏览器站点位置；{c:icon} 表达界面功能。可以共享母体，但不能只把横向 Logo 或工具栏图标缩小后直接交付。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["logo", "web-app-manifest"],
    },
  ],
  distinctions: [
    {
      targetId: "logo",
      label: "Logo",
      text: "{c:app-icon} 为系统位置做方形和安全区域适配；{c:logo} 是可在页头、宣传或不同背景中使用的品牌标志。",
    },
    {
      targetId: "icon",
      label: "界面图标",
      text: "{c:app-icon} 识别整个应用；{c:icon} 通常表达页面里的一个动作、对象或状态。",
    },
  ],
  prerequisites: ["image", "logo"],
  en: {
    quote:
      "Use the existing brand shape to make a square App Icon that works on the Home Screen, in search, and in Settings; do not change toolbar icons.",
    tagline: "A brand image the operating system uses to identify an app",
    desc: "An App Icon appears on the Home Screen, in system search, Settings, or an app store, and the system may scale or mask it to fit a platform shape. Putting a horizontal Logo into a square canvas can make text tiny or cropped, so the system surface needs its own recognizable artwork.",
    learning: {
      assumes:
        "You have seen an app icon on a Home Screen or in system search, and have also seen a website Logo or UI icon.",
      outcome:
        "You can judge whether an App Icon survives system scaling and masking and distinguish it from a Logo, Favicon, and UI Icon.",
    },
    lessonPractice: {
      title: "The system crops the brand text inside the Home Screen icon. What should you do?",
      options: [
        {
          id: "simplify-safe-icon",
          label:
            "Redesign a simplified square icon within a safe area and check Home Screen, search, and Settings",
          correct: true,
          feedback:
            "Correct. The system scales or masks the icon, so its recognition center must remain clear instead of using a horizontal Logo unchanged.",
        },
        {
          id: "shrink-toolbar-icon",
          label: "Shrink an in-app toolbar icon and use it directly as the App Icon",
          correct: false,
          feedback:
            "A toolbar icon communicates one function; an App Icon identifies the whole app, so their meanings and surfaces differ.",
        },
        {
          id: "remove-brand-everywhere",
          label: "Remove the brand shape and let the system generate a default icon",
          correct: false,
          feedback:
            "A default icon loses the app's identity. Adjust the brand shape and safe area instead of abandoning recognition.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Create a simplified square App Icon from the existing brand shape with a clear recognition center that survives system masking. Check scaling and cropping on the Home Screen, system search, and Settings. Do not change in-app action icons or treat a platform size list as the acceptance result.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How one icon enters system surfaces",
        visualKind: "app-icon",
      },
      {
        type: "plain-explanation",
        title: "Why an App Icon needs its own adaptation",
        items: [
          {
            title: "The system changes its frame and size",
            text: "The Home Screen, search, and Settings may use different sizes or platform shapes. Keep the main artwork inside a safe area so masking does not remove text or key contours.",
          },
          {
            title: "Simplification is more reliable than extra detail",
            text: "An App Icon identifies the whole app, so a small display should preserve one clear core shape. Platform variants can adapt the artwork while remaining recognizable as the same app.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "It is not a Logo, Favicon, or UI Icon",
        text: "{c:app-icon} is the image used to identify an app in system surfaces; a {c:logo} is a brand mark; a {c:favicon} serves browser-site surfaces; an {c:icon} communicates a UI function. They may share a source, but a horizontal Logo or toolbar icon cannot simply be shrunk and shipped as the App Icon.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["logo", "web-app-manifest"],
      },
    ],
    distinctions: [
      {
        targetId: "logo",
        label: "Logo",
        text: "{c:app-icon} adapts a square artwork for system surfaces and safe areas; a {c:logo} is a brand mark used in headers, campaigns, and different backgrounds.",
      },
      {
        targetId: "icon",
        label: "UI icon",
        text: "{c:app-icon} identifies the whole app; an {c:icon} usually expresses one action, object, or status in the page.",
      },
    ],
    demo: '<div class="wf-card wf-app-icon-card"><div class="wf-app-square"><b>V</b></div><div class="wf-system-spots"><i>home</i><i>search</i><i>settings</i></div><small>same center, different system surfaces</small></div>',
  },
});
