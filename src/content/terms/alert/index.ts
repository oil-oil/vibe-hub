import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "alert",
  name: "Alert",
  cn: "警告提示",
  cat: "弹窗与提示",
  tagline: "警告提示是嵌在页面内容中、持续说明状态、风险或异常的提示组件",
  desc: "账号即将到期可在设置页相关位置显示警告提示。它不阻断当前操作，但重要程度不能只靠颜色，需同时使用标题、图标和文字。",
  quote: "页面上方要一直挂着一条黄色提示，告诉用户账号快到期了。",
  lessonPractice: {
    title: "账号将在 7 天后到期，用户仍可继续编辑设置，但需要持续看到续费提醒。怎样呈现？",
    options: [
      {
        id: "persistent-alert",
        label: "在设置内容附近保留一条说明影响和续费入口的警告",
        correct: true,
        feedback: "这条信息需要持续可见，但不必阻断编辑；就近警告能同时说明风险和下一步。",
      },
      {
        id: "brief-toast",
        label: "进入页面时弹出两秒轻提示，然后自动消失",
        correct: false,
        feedback: "到期提醒需要用户记住并可能稍后处理，短暂消失的轻提示很容易被错过。",
      },
      {
        id: "blocking-modal",
        label: "每次进入设置都弹窗，续费前不允许关闭",
        correct: false,
        feedback: "用户仍可继续使用和编辑，强制阻断超过了当前风险；持续但不阻断的提醒更合适。",
      },
    ],
    en: {
      title:
        "An account expires in seven days. People may keep editing settings, but the renewal reminder must remain visible. How should it appear?",
      options: [
        {
          id: "persistent-alert",
          label: "Keep an alert near the settings with the impact and a renewal action",
          correct: true,
          feedback:
            "The message remains visible without blocking editing and gives both the risk and a clear next step.",
        },
        {
          id: "brief-toast",
          label: "Show a two-second toast when the page opens and then dismiss it",
          correct: false,
          feedback:
            "An expiry reminder may require later action, so a brief disappearing message is too easy to miss.",
        },
        {
          id: "blocking-modal",
          label: "Open a modal on every visit and prevent closing it until renewal",
          correct: false,
          feedback:
            "The account still works, so blocking the entire settings task overstates the current restriction.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请在账号设置附近增加持续可见的到期警告，说明剩余天数、影响和续费入口，但不要阻断编辑。不要只靠黄色表达重要性。请验证警告可读、续费入口可用，关闭后按产品规则处理。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add a persistent expiry alert near account settings with remaining days, impact, and a renewal action without blocking editing. Do not rely on yellow alone. Verify readability, the renewal action, and the product's intended dismissal behavior.",
    },
  },
  references: [
    {
      title: "警告提示模式",
      title_en: "Alert Pattern",
      source: "WAI-ARIA APG",
      url: "https://www.w3.org/WAI/ARIA/apg/patterns/alert/",
    },
    {
      title: "ARIA alert 角色",
      title_en: "ARIA: alert role",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/alert_role",
    },
  ],
  demo: '<div class="alert-col"><div class="alert-box is-warning"><span class="alert-icon">⚠</span><span class="alert-text"><b>体验环境</b> · 数据每日 0 点重置</span><span class="alert-close">×</span></div><div class="alert-box is-error"><span class="alert-icon">✕</span><span class="alert-text"><b>提交失败</b> · 2 处填写有误，请检查后重试</span><span class="alert-close">×</span></div></div>',
  demoDetail:
    '<div class="alert-col"><div class="alert-box is-info"><span class="alert-icon">ⓘ</span><span class="alert-text"><b>新功能上线</b> · 编辑器已支持深色模式</span><span class="alert-close">×</span></div><div class="alert-box is-success"><span class="alert-icon">✓</span><span class="alert-text"><b>发布成功</b> · 线上版本已生效</span><span class="alert-close">×</span></div><div class="alert-box is-warning"><span class="alert-icon">⚠</span><span class="alert-text"><b>体验环境</b> · 数据每日 0 点重置</span><span class="alert-close">×</span></div><div class="alert-box is-error"><span class="alert-icon">✕</span><span class="alert-text"><b>提交失败</b> · 2 处填写有误，请检查后重试</span><span class="alert-close">×</span></div></div>',
  use: [
    {
      t: "<b>表单提交失败</b>：把错误汇总钉在表单上方",
      m: "alert-form",
    },
    {
      t: "<b>系统维护 / 升级公告</b>：全局生效，人人都得看到",
      m: "alert-notice",
    },
    {
      t: "<b>危险操作区域</b>：提前说清后果，而不是事后报错",
      m: "alert-danger",
    },
    {
      t: "<b>页面状态提醒</b>：草稿未发布、体验版、权限受限",
      m: "alert-draft",
    },
  ],
  dont: [
    {
      t: "只是“保存成功”等瞬时反馈：使用 {c:toast}",
      m: "alert-as-toast",
      bad: true,
    },
    {
      t: "需要用户做出选择：使用 {c:modal} 或 {c:popconfirm}",
      m: "alert-as-confirm",
      bad: true,
    },
    {
      t: "持续提示过多：重要程度与阅读顺序会变得模糊",
      m: "alert-overuse",
      bad: true,
    },
    {
      t: "将营销广告伪装成警告：会削弱用户对提示的信任",
      m: "alert-ad",
      bad: true,
    },
  ],
  scenes: ["表单错误汇总", "系统维护公告", "危险操作前置警告", "草稿未发布提醒"],
  sceneUI: [
    '<div class="alert-scene">\n      <div class="alert-scene-card">\n        <div class="alert-box is-error"><span class="alert-icon">✕</span><span class="alert-text"><b>提交失败</b> · 2 处填写有误，请检查后重试</span></div>\n        <input class="demo-input" style="border-color:var(--red)" value="lin@example">\n        <input class="demo-input" type="password" value="••••••••">\n      </div>\n    </div>',
    '<div class="alert-scene">\n      <div class="alert-box is-warning"><span class="alert-icon">📢</span><span class="alert-text"><b>系统维护</b> · 本周六 02:00-04:00 暂停服务，请提前保存工作</span><span class="alert-close">×</span></div>\n      <div class="alert-scene-card"><i class="mk-line" style="width:44%"></i><i class="mk-line" style="width:86%"></i><i class="mk-line" style="width:62%"></i></div>\n    </div>',
    '<div class="alert-scene">\n      <div class="alert-scene-card" style="gap:10px">\n        <b style="font-size:13px;color:var(--text)">危险区域</b>\n        <div class="alert-box is-error"><span class="alert-icon">⚠</span><span class="alert-text"><b>删除项目</b> · 删除后无法恢复，请确认已备份数据</span></div>\n        <div style="display:flex;justify-content:flex-end"><button class="btn btn-danger">删除项目</button></div>\n      </div>\n    </div>',
    '<div class="alert-scene">\n      <div class="alert-box is-info"><span class="alert-icon">ⓘ</span><span class="alert-text"><b>未发布草稿</b> · 当前内容仅自己可见，发布后对外公开</span><span class="alert-close">×</span></div>\n      <div class="alert-scene-card"><span style="font-size:13px;font-weight:600;color:var(--text)">夏季活动方案(草稿)</span><i class="mk-line" style="width:88%"></i><i class="mk-line" style="width:66%"></i></div>\n    </div>',
  ],
  anatomy: {
    demo: '<div class="ap" data-ap="root"><div class="alert-box is-warning"><span class="ap" data-ap="icon"><span class="alert-icon">⚠</span></span><span class="ap" data-ap="body"><span class="alert-text"><b>当前为体验环境</b> · 数据每日 0 点重置，请勿存放重要内容</span></span><span class="ap" data-ap="close"><span class="alert-close">×</span></span></div></div>',
    parts: [
      {
        key: "root",
        cn: "提示条本体",
        en: "Alert",
        desc: "整条横幅，类型决定底色和边框",
        desc_en: "The entire banner, the type determines the background color and border",
      },
      {
        key: "icon",
        cn: "图标",
        en: "Icon",
        desc: "辅助区分提示、警告和错误类型",
        desc_en: "Assist in distinguishing prompt, warning and error types",
      },
      {
        key: "body",
        cn: "文案内容",
        en: "Content",
        desc: "标题加说明，讲清发生了什么、怎么办",
        desc_en: "Add a title and description to explain clearly what happened and what to do",
      },
      {
        key: "close",
        cn: "关闭按钮",
        en: "Close",
        desc: "可选，只有允许关掉的提示才放",
        desc_en: "Optional, only allowed to turn off the prompt",
      },
    ],
    demo_en:
      '<div class="ap" data-ap="root"><div class="alert-box is-warning"><span class="ap" data-ap="icon"><span class="alert-icon">⚠</span></span><span class="ap" data-ap="body"><span class="alert-text"><b>Demo environment</b> · Data resets every day at midnight, do not store important content</span></span><span class="ap" data-ap="close"><span class="alert-close">×</span></span></div></div>',
  },
  variants: [
    {
      cn: "提示",
      en: "Info",
      demo: '<div class="alert-box is-info"><span class="alert-icon">ⓘ</span><span class="alert-text"><b>新功能上线</b> · 支持深色模式</span></div>',
      when: "有事要温和告知，不紧急也不是坏消息",
      when_en: "Use an informational alert for useful, non-urgent updates.",
      demo_en:
        '<div class="alert-box is-info"><span class="alert-icon">ⓘ</span><span class="alert-text"><b>New feature available</b> · Dark mode is now supported</span></div>',
    },
    {
      cn: "成功",
      en: "Success",
      demo: '<div class="alert-box is-success"><span class="alert-icon">✓</span><span class="alert-text"><b>发布成功</b> · 线上已生效</span></div>',
      when: "好结果需要一直可见，而不是弹一下就完",
      when_en: "Use a persistent success alert when the result needs to remain visible.",
      demo_en:
        '<div class="alert-box is-success"><span class="alert-icon">✓</span><span class="alert-text"><b>Published</b> · Your changes are now live</span></div>',
    },
    {
      cn: "警告",
      en: "Warning",
      demo: '<div class="alert-box is-warning"><span class="alert-icon">⚠</span><span class="alert-text"><b>体验环境</b> · 数据每日重置</span></div>',
      when: "有风险但还没出错，提前给用户提个醒",
      when_en: "There are risks but nothing wrong yet. Warn users in advance.",
      demo_en:
        '<div class="alert-box is-warning"><span class="alert-icon">⚠</span><span class="alert-text"><b>Demo environment</b> · Data resets every day at midnight</span></div>',
    },
    {
      cn: "错误",
      en: "Error",
      demo: '<div class="alert-box is-error"><span class="alert-icon">✕</span><span class="alert-text"><b>提交失败</b> · 请检查后重试</span></div>',
      when: "已经出错，需要清楚展示原因和处理方法",
      when_en: "An error has occurred and the cause and solution need to be clearly demonstrated.",
      demo_en:
        '<div class="alert-box is-error"><span class="alert-icon">✕</span><span class="alert-text"><b>Couldn’t submit</b> · Please check and try again</span></div>',
    },
  ],
  en: {
    quote:
      "Keep a yellow warning at the top of the page to let people know their account is about to expire.",
    tagline: "Keep an important message or warning visible on the page",
    desc: "An alert sits near the related content and explains a status, risk, or problem without blocking the whole page. Use a heading, icon, and clear wording together to show importance; color alone is not enough.",
    scenes: ["Payment warning", "System status", "Form error summary", "Account notice"],
    demo: '<div class="alert-col"><div class="alert-box is-warning"><span class="alert-icon">⚠</span><span class="alert-text"><b>Demo environment</b> · Data resets every day at midnight</span><span class="alert-close">×</span></div><div class="alert-box is-error"><span class="alert-icon">✕</span><span class="alert-text"><b>Couldn’t submit</b> · 2 entries are incorrect, please check and try again</span><span class="alert-close">×</span></div></div>',
    demoDetail:
      '<div class="alert-col"><div class="alert-box is-info"><span class="alert-icon">ⓘ</span><span class="alert-text"><b>New feature available</b> · The editor now supports dark mode</span><span class="alert-close">×</span></div><div class="alert-box is-success"><span class="alert-icon">✓</span><span class="alert-text"><b>Published</b> · Your changes are now live</span><span class="alert-close">×</span></div><div class="alert-box is-warning"><span class="alert-icon">⚠</span><span class="alert-text"><b>Demo environment</b> · Data resets every day at midnight</span><span class="alert-close">×</span></div><div class="alert-box is-error"><span class="alert-icon">✕</span><span class="alert-text"><b>Couldn’t submit</b> · 2 entries are incorrect, please check and try again</span><span class="alert-close">×</span></div></div>',
    sceneUI: [
      '<div class="alert-scene">\n      <div class="alert-scene-card">\n        <div class="alert-box is-error"><span class="alert-icon">✕</span><span class="alert-text"><b>Couldn’t submit</b> · 2 incorrect entries, please check and try again</span></div>\n        <input class="demo-input" style="border-color:var(--red)" value="lin@example">\n        <input class="demo-input" type="password" value="••••••••">\n      </div>\n    </div>',
      '<div class="alert-scene">\n      <div class="alert-box is-warning"><span class="alert-icon">📢</span><span class="alert-text"><b>System maintenance</b> · The service will be suspended from 02:00-04:00 this Saturday, please save your work in advance</span><span class="alert-close">×</span></div>\n      <div class="alert-scene-card"><i class="mk-line" style="width:44%"></i><i class="mk-line" style="width:86%"></i><i class="mk-line" style="width:62%"></i></div>\n    </div>',
      '<div class="alert-scene">\n      <div class="alert-scene-card" style="gap:10px">\n        <b style="font-size:13px;color:var(--text)">Danger zone</b>\n        <div class="alert-box is-error"><span class="alert-icon">⚠</span><span class="alert-text"><b>Delete item</b> · This cannot be undone. Make sure you have a backup before deleting it.</span></div>\n        <div style="display:flex;justify-content:flex-end"><button class="btn btn-danger">Delete item</button></div>\n      </div>\n    </div>',
      '<div class="alert-scene">\n      <div class="alert-box is-info"><span class="alert-icon">ⓘ</span><span class="alert-text"><b>Unpublished draft</b> · The current content is only visible to you and will be made public after publishing</span><span class="alert-close">×</span></div>\n      <div class="alert-scene-card"><span style="font-size:13px;font-weight:600;color:var(--text)">Summer activity plan (draft)</span><i class="mk-line" style="width:88%"></i><i class="mk-line" style="width:66%"></i></div>\n    </div>',
    ],
    variants: [
      {
        when: "Use an informational alert for useful, non-urgent updates.",
        demo: '<div class="alert-box is-info"><span class="alert-icon">ⓘ</span><span class="alert-text"><b>New feature available</b> · Dark mode is now supported</span></div>',
      },
      {
        when: "Use a persistent success alert when the result needs to remain visible.",
        demo: '<div class="alert-box is-success"><span class="alert-icon">✓</span><span class="alert-text"><b>Published</b> · Your changes are now live</span></div>',
      },
      {
        when: "There are risks but nothing wrong yet. Warn users in advance.",
        demo: '<div class="alert-box is-warning"><span class="alert-icon">⚠</span><span class="alert-text"><b>Demo environment</b> · Data resets every day at midnight</span></div>',
      },
      {
        when: "An error has occurred and the cause and solution need to be clearly demonstrated.",
        demo: '<div class="alert-box is-error"><span class="alert-icon">✕</span><span class="alert-text"><b>Couldn’t submit</b> · Please check and try again</span></div>',
      },
    ],
    use: [
      {
        t: "Form-wide validation summary",
        m: "alert-form",
      },
      {
        t: "Service status message",
        m: "alert-notice",
      },
      {
        t: "Important rule or warning",
        m: "alert-danger",
      },
      {
        t: "A problem that remains relevant while the user works",
        m: "alert-draft",
      },
    ],
    dont: [
      {
        t: "Interrupt a small successful action",
        m: "alert-as-toast",
        bad: true,
      },
      {
        t: "Show a vague warning with no next step",
        m: "alert-as-confirm",
        bad: true,
      },
      {
        t: "Use red for every informational message",
        m: "alert-overuse",
        bad: true,
      },
      {
        t: "Remove an important alert before the problem is resolved",
        m: "alert-ad",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div class="alert-scene">\n      <div class="alert-scene-card">\n        <div class="alert-box is-error"><span class="alert-icon">✕</span><span class="alert-text"><b>Couldn’t submit</b> · 2 incorrect entries, please check and try again</span></div>\n        <input class="demo-input" style="border-color:var(--red)" value="lin@example">\n        <input class="demo-input" type="password" value="••••••••">\n      </div>\n    </div>',
    '<div class="alert-scene">\n      <div class="alert-box is-warning"><span class="alert-icon">📢</span><span class="alert-text"><b>System maintenance</b> · The service will be suspended from 02:00-04:00 this Saturday, please save your work in advance</span><span class="alert-close">×</span></div>\n      <div class="alert-scene-card"><i class="mk-line" style="width:44%"></i><i class="mk-line" style="width:86%"></i><i class="mk-line" style="width:62%"></i></div>\n    </div>',
    '<div class="alert-scene">\n      <div class="alert-scene-card" style="gap:10px">\n        <b style="font-size:13px;color:var(--text)">Danger zone</b>\n        <div class="alert-box is-error"><span class="alert-icon">⚠</span><span class="alert-text"><b>Delete item</b> · This cannot be undone. Make sure you have a backup before deleting it.</span></div>\n        <div style="display:flex;justify-content:flex-end"><button class="btn btn-danger">Delete item</button></div>\n      </div>\n    </div>',
    '<div class="alert-scene">\n      <div class="alert-box is-info"><span class="alert-icon">ⓘ</span><span class="alert-text"><b>Unpublished draft</b> · The current content is only visible to you and will be made public after publishing</span><span class="alert-close">×</span></div>\n      <div class="alert-scene-card"><span style="font-size:13px;font-weight:600;color:var(--text)">Summer activity plan (draft)</span><i class="mk-line" style="width:88%"></i><i class="mk-line" style="width:66%"></i></div>\n    </div>',
  ],
});
