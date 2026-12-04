import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "switch",
  name: "Switch",
  cn: "开关",
  cat: "表单",
  aliases: ["Toggle", "拨动开关", "切换开关"],
  tagline: "在开启与关闭两种对立状态之间即时切换的开关控件。",
  desc: "深色模式或自动保存适合用开关，并应在切换后反馈成功或失败。若多个设置需要统一保存，应改用 {c:checkbox} 配合按钮。",
  quote: "像手机设置里那样，这个功能一拨就开、再拨就关。",
  references: [
    {
      title: "开关模式",
      title_en: "Switch Pattern",
      source: "WAI-ARIA APG",
      url: "https://www.w3.org/WAI/ARIA/apg/patterns/switch/",
    },
  ],
  demo: '<span class="sw-row"><label class="demo-switch"><input type="checkbox" checked><span class="track"></span></label><span class="switch-label">消息通知</span></span>\n        <span class="sw-row"><label class="demo-switch"><input type="checkbox"><span class="track"></span></label><span class="switch-label">深色模式</span></span>',
  use: [
    {
      t: "<b>设置页</b>里的开 / 关项",
      m: "sw-setting",
    },
    {
      t: "拨完<b>立即生效</b>，最好给个反馈",
      m: "sw-instant",
    },
    {
      t: "<b>功能列表</b>逐个启用、停用",
      m: "sw-list",
    },
    {
      t: "<b>实验功能</b>的灰度入口",
      m: "sw-flag",
    },
  ],
  dont: [
    {
      t: "<b>提交后才生效</b>的偏好：使用 {c:checkbox} 配合 {c:button}",
      m: "sw-checkbox",
    },
    {
      t: "<b>危险操作</b>（如删除全部数据）：需要确认，不宜使用开关",
      m: "sw-danger",
      bad: true,
    },
    {
      t: "<b>三个以上互斥状态</b>：使用 {c:radio}",
      m: "sw-three",
    },
    {
      t: "<b>同意协议</b>等确认：使用 {c:checkbox}",
      m: "sw-agree",
    },
  ],
  scenes: ["消息通知设置", "深色模式切换", "自动保存", "实验功能灰度"],
  sceneUI: [
    '<div style="max-width:380px;margin:0 auto">\n          <div style="font-size:13px;font-weight:600;margin-bottom:2px">消息通知</div>\n          <div class="switch-sc-row" style="border-top:0"><span>📩 新消息通知<small>收到私信或评论时提醒我</small></span><label class="demo-switch"><input type="checkbox" checked><span class="track"></span></label></div>\n          <div class="switch-sc-row"><span>🔔 声音提醒<small>新消息到达时播放提示音</small></span><label class="demo-switch"><input type="checkbox" checked><span class="track"></span></label></div>\n          <div class="switch-sc-row"><span>🌙 免打扰模式<small>23:00 – 8:00 不再提醒</small></span><label class="demo-switch"><input type="checkbox"><span class="track"></span></label></div>\n        </div>',
    '<div style="max-width:380px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:12px 14px;box-shadow:var(--shadow-card)">\n          <div style="font-size:13px;font-weight:600;margin-bottom:2px">外观</div>\n          <div class="switch-sc-row" style="border-top:0"><span>🌙 深色模式<small>切换后整个界面立即换肤</small></span><label class="demo-switch"><input type="checkbox" checked><span class="track"></span></label></div>\n          <div style="display:flex;gap:8px;margin-top:10px">\n            <div style="flex:1;border:1px solid var(--border);border-radius:8px;padding:8px;font-size:12px;color:var(--text-3)"><div style="height:6px;width:60%;background:var(--bg-hover);border-radius:3px;margin-bottom:5px"></div>浅色</div>\n            <div style="flex:1;border:1px solid var(--brand);background:#1d2129;border-radius:8px;padding:8px;font-size:12px;color:#86909c"><div style="height:6px;width:60%;background:#3a3f4a;border-radius:3px;margin-bottom:5px"></div>深色 ✓</div>\n          </div>\n        </div>',
    '<div style="max-width:420px;margin:0 auto">\n          <div style="display:flex;align-items:center;gap:10px;padding-bottom:8px;border-bottom:1px solid var(--border-light)">\n            <span style="font-size:13px;font-weight:600;flex:1">📝 七月产品规划（草稿）</span>\n            <span style="font-size:12px;color:var(--text-3)">自动保存</span>\n            <label class="demo-switch"><input type="checkbox" checked><span class="track"></span></label>\n          </div>\n          <div style="padding:10px 0;display:flex;flex-direction:column;gap:8px">\n            <i class="mk-line" style="width:92%"></i><i class="mk-line" style="width:78%"></i><i class="mk-line" style="width:85%"></i><i class="mk-line" style="width:40%"></i>\n          </div>\n          <div style="font-size:12px;color:var(--text-3)">已于 15:32 自动保存 · 开启后每 30 秒保存到云端</div>\n        </div>',
    '<div style="max-width:400px;margin:0 auto">\n          <div style="font-size:13px;font-weight:600;margin-bottom:2px">实验室 <span class="demo-tag blue">Beta</span></div>\n          <div class="switch-sc-row" style="border-top:0"><span>🤖 AI 摘要<small>对长文档自动生成摘要，逐步开放中</small></span><label class="demo-switch"><input type="checkbox" checked><span class="track"></span></label></div>\n          <div class="switch-sc-row"><span>🪄 智能排版<small>一键整理段落层级，仅 10% 用户可见</small></span><label class="demo-switch"><input type="checkbox"><span class="track"></span></label></div>\n          <div style="font-size:12px;color:var(--text-3);margin-top:6px">实验功能可能不稳定，遇到问题可随时关闭</div>\n        </div>',
  ],
  anatomy: {
    demo: '<span class="ap" data-ap="root"><span class="swx on"><span class="ap" data-ap="thumb"><i></i></span></span></span>\n          <span class="ap" data-ap="label"><span class="switch-label">自动保存</span></span>',
    parts: [
      {
        key: "root",
        cn: "滑轨",
        en: "Track",
        desc: "灰底是关，品牌色是开",
        desc_en: "A gray background means off; the brand color means on",
      },
      {
        key: "thumb",
        cn: "滑块",
        en: "Thumb",
        desc: "左右位置表达状态，切换带过渡动画",
        desc_en: "The thumb position indicates the state and moves with a transition",
      },
      {
        key: "label",
        cn: "文案",
        en: "Label",
        desc: "写清控制的是什么",
        desc_en: "Write down what is being controlled",
      },
    ],
    demo_en:
      '<span class="ap" data-ap="root"><span class="swx on"><span class="ap" data-ap="thumb"><i></i></span></span></span>\n          <span class="ap" data-ap="label"><span class="switch-label">Auto-save</span></span>',
  },
  variants: [
    {
      cn: "开启",
      en: "On",
      demo: '<label class="demo-switch"><input type="checkbox" checked><span class="track"></span></label>',
      when: "功能当前处于打开状态",
      when_en: "When the feature is on",
      demo_en:
        '<label class="demo-switch"><input type="checkbox" checked><span class="track"></span></label>',
    },
    {
      cn: "关闭",
      en: "Off",
      demo: '<label class="demo-switch"><input type="checkbox"><span class="track"></span></label>',
      when: "功能当前处于关闭状态",
      when_en: "When the feature is off",
      demo_en:
        '<label class="demo-switch"><input type="checkbox"><span class="track"></span></label>',
    },
    {
      cn: "带文案",
      en: "With Label",
      demo: '<span class="sw-row"><label class="demo-switch"><input type="checkbox" checked><span class="track"></span></label><span class="switch-label">自动保存</span></span>',
      when: "设置页里，说清这个开关管什么",
      when_en: "In the settings page, explain what this switch controls.",
      demo_en:
        '<span class="sw-row"><label class="demo-switch"><input type="checkbox" checked><span class="track"></span></label><span class="switch-label">Auto-save</span></span>',
    },
    {
      cn: "禁用",
      en: "Disabled",
      demo: '<label class="demo-switch"><input type="checkbox" checked disabled><span class="track"></span></label>',
      when: "开关当前不可操作",
      when_en: "When the switch is temporarily unavailable",
      demo_en:
        '<label class="demo-switch"><input type="checkbox" checked disabled><span class="track"></span></label>',
    },
  ],
  lessonPractice: {
    title: "设置页有“新消息声音”，用户切换后应立刻开启或关闭，不需要再点保存。应该用什么？",
    options: [
      {
        id: "instant-switch",
        label: "使用开关，并让状态在切换后立即生效",
        correct: true,
        feedback: "这是一个明确的开关状态，而且操作后立即生效，符合开关的行为预期。",
      },
      {
        id: "saved-checkbox",
        label: "使用复选框，修改后统一点击保存设置",
        correct: false,
        feedback: "复选框配合提交可以成立，但不符合题目要求的即时反馈和即时生效。",
      },
      {
        id: "toggle-button",
        label: "使用“开启声音”按钮，点击后把按钮隐藏",
        correct: false,
        feedback: "一次性按钮不能持续显示当前是开还是关，也难以让用户随时反向切换。",
      },
    ],
    en: {
      title:
        "Settings includes New message sounds. Toggling it should take effect immediately with no Save step. What should it use?",
      options: [
        {
          id: "instant-switch",
          label: "Use a switch and apply its state immediately after toggling",
          correct: true,
          feedback:
            "This is a persistent on-off setting with an immediate effect, which matches switch behavior.",
        },
        {
          id: "saved-checkbox",
          label: "Use a checkbox and apply all setting changes with Save",
          correct: false,
          feedback:
            "A submitted checkbox can work elsewhere, but it does not meet the requested immediate behavior.",
        },
        {
          id: "toggle-button",
          label: "Use an Enable sounds button and hide it after clicking",
          correct: false,
          feedback:
            "A one-time button does not keep the current state visible or make reversing the choice clear.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "把“新消息声音”做成即时生效的开关，不要再要求用户点保存。切换时显示处理中，失败则恢复原状态并提示重试；请验证开启和关闭两条路径。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Make New message sounds an immediate switch with no Save step. Show progress while updating, restore the previous state on failure, offer retry, and test both turning it on and off.",
    },
  },
  en: {
    quote: "Make this work like a phone setting: flip it on, then flip it off again.",
    tagline: "Turn a setting on or off immediately",
    desc: "A switch shows whether a feature is currently on or off, such as dark mode or autosave. The change should take effect and show feedback right away. If several settings are saved together at the end, use {c:checkbox} controls with a save button.",
    scenes: ["Appearance setting", "Notification setting", "Privacy setting", "Feature toggle"],
    demo: '<span class="sw-row"><label class="demo-switch"><input type="checkbox" checked><span class="track"></span></label><span class="switch-label">Message notification</span></span>\n        <span class="sw-row"><label class="demo-switch"><input type="checkbox"><span class="track"></span></label><span class="switch-label">Dark mode</span></span>',
    sceneUI: [
      '<div style="max-width:380px;margin:0 auto">\n          <div style="font-size:13px;font-weight:600;margin-bottom:2px">Message notification</div>\n          <div class="switch-sc-row" style="border-top:0"><span>📩 New message notification<small>Alert me when I receive a private message or comment</small></span><label class="demo-switch"><input type="checkbox" checked><span class="track"></span></label></div>\n          <div class="switch-sc-row"><span>🔔 Sound reminder<small>Play a sound when a new message arrives</small></span><label class="demo-switch"><input type="checkbox" checked><span class="track"></span></label></div>\n          <div class="switch-sc-row"><span>🌙 Do Not Disturb Mode<small>23:00 – 8:00 No more reminders</small></span><label class="demo-switch"><input type="checkbox"><span class="track"></span></label></div>\n        </div>',
      '<div style="max-width:380px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:12px 14px;box-shadow:var(--shadow-card)">\n          <div style="font-size:13px;font-weight:600;margin-bottom:2px">Appearance</div>\n          <div class="switch-sc-row" style="border-top:0"><span>🌙 Dark mode<small>The entire interface changes skin immediately after switching</small></span><label class="demo-switch"><input type="checkbox" checked><span class="track"></span></label></div>\n          <div style="display:flex;gap:8px;margin-top:10px">\n            <div style="flex:1;border:1px solid var(--border);border-radius:8px;padding:8px;font-size:12px;color:var(--text-3)"><div style="height:6px;width:60%;background:var(--bg-hover);border-radius:3px;margin-bottom:5px"></div>Light color</div>\n            <div style="flex:1;border:1px solid var(--brand);background:#1d2129;border-radius:8px;padding:8px;font-size:12px;color:#86909c"><div style="height:6px;width:60%;background:#3a3f4a;border-radius:3px;margin-bottom:5px"></div>Dark ✓</div>\n          </div>\n        </div>',
      '<div style="max-width:420px;margin:0 auto">\n          <div style="display:flex;align-items:center;gap:10px;padding-bottom:8px;border-bottom:1px solid var(--border-light)">\n            <span style="font-size:13px;font-weight:600;flex:1">📝 July Product Planning (Draft)</span>\n            <span style="font-size:12px;color:var(--text-3)">Auto-save</span>\n            <label class="demo-switch"><input type="checkbox" checked><span class="track"></span></label>\n          </div>\n          <div style="padding:10px 0;display:flex;flex-direction:column;gap:8px">\n            <i class="mk-line" style="width:92%"></i><i class="mk-line" style="width:78%"></i><i class="mk-line" style="width:85%"></i><i class="mk-line" style="width:40%"></i>\n          </div>\n          <div style="font-size:12px;color:var(--text-3)">Auto-saved at 15:32 · Save to the cloud every 30 seconds after turning on</div>\n        </div>',
      '<div style="max-width:400px;margin:0 auto">\n          <div style="font-size:13px;font-weight:600;margin-bottom:2px">Lab <span class="demo-tag blue">Beta</span></div>\n          <div class="switch-sc-row" style="border-top:0"><span>🤖 AI summary<small>Automatically generate summaries for long documents, gradually opening</small></span><label class="demo-switch"><input type="checkbox" checked><span class="track"></span></label></div>\n          <div class="switch-sc-row"><span>🪄 Smart typesetting<small>Organize the paragraph level with one click, only visible to 10% of users</small></span><label class="demo-switch"><input type="checkbox"><span class="track"></span></label></div>\n          <div style="font-size:12px;color:var(--text-3);margin-top:6px">The experimental function may be unstable and can be closed at any time if you encounter problems</div>\n        </div>',
    ],
    variants: [
      {
        when: "When the feature is on",
        demo: '<label class="demo-switch"><input type="checkbox" checked><span class="track"></span></label>',
      },
      {
        when: "When the feature is off",
        demo: '<label class="demo-switch"><input type="checkbox"><span class="track"></span></label>',
      },
      {
        when: "In the settings page, explain what this switch controls.",
        demo: '<span class="sw-row"><label class="demo-switch"><input type="checkbox" checked><span class="track"></span></label><span class="switch-label">Auto-save</span></span>',
      },
      {
        when: "When the switch is temporarily unavailable",
        demo: '<label class="demo-switch"><input type="checkbox" checked disabled><span class="track"></span></label>',
      },
    ],
    use: [
      {
        t: "Dark mode",
        m: "sw-setting",
      },
      {
        t: "Autosave",
        m: "sw-instant",
      },
      {
        t: "Notifications",
        m: "sw-list",
      },
      {
        t: "A setting with an immediate on or off state",
        m: "sw-flag",
      },
    ],
    dont: [
      {
        t: "Use it for an action that runs once",
        m: "sw-checkbox",
      },
      {
        t: "Make users press Save after an apparently immediate switch",
        m: "sw-danger",
        bad: true,
      },
      {
        t: "Label it with an action instead of the setting",
        m: "sw-three",
      },
      {
        t: "Use several switches for options that are mutually exclusive",
        m: "sw-agree",
      },
    ],
  },
  sceneUI_en: [
    '<div style="max-width:380px;margin:0 auto">\n          <div style="font-size:13px;font-weight:600;margin-bottom:2px">Message notification</div>\n          <div class="switch-sc-row" style="border-top:0"><span>📩 New message notification<small>Alert me when I receive a private message or comment</small></span><label class="demo-switch"><input type="checkbox" checked><span class="track"></span></label></div>\n          <div class="switch-sc-row"><span>🔔 Sound reminder<small>Play a sound when a new message arrives</small></span><label class="demo-switch"><input type="checkbox" checked><span class="track"></span></label></div>\n          <div class="switch-sc-row"><span>🌙 Do Not Disturb Mode<small>23:00 – 8:00 No more reminders</small></span><label class="demo-switch"><input type="checkbox"><span class="track"></span></label></div>\n        </div>',
    '<div style="max-width:380px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:12px 14px;box-shadow:var(--shadow-card)">\n          <div style="font-size:13px;font-weight:600;margin-bottom:2px">Appearance</div>\n          <div class="switch-sc-row" style="border-top:0"><span>🌙 Dark mode<small>The entire interface changes skin immediately after switching</small></span><label class="demo-switch"><input type="checkbox" checked><span class="track"></span></label></div>\n          <div style="display:flex;gap:8px;margin-top:10px">\n            <div style="flex:1;border:1px solid var(--border);border-radius:8px;padding:8px;font-size:12px;color:var(--text-3)"><div style="height:6px;width:60%;background:var(--bg-hover);border-radius:3px;margin-bottom:5px"></div>Light color</div>\n            <div style="flex:1;border:1px solid var(--brand);background:#1d2129;border-radius:8px;padding:8px;font-size:12px;color:#86909c"><div style="height:6px;width:60%;background:#3a3f4a;border-radius:3px;margin-bottom:5px"></div>Dark ✓</div>\n          </div>\n        </div>',
    '<div style="max-width:420px;margin:0 auto">\n          <div style="display:flex;align-items:center;gap:10px;padding-bottom:8px;border-bottom:1px solid var(--border-light)">\n            <span style="font-size:13px;font-weight:600;flex:1">📝 July Product Planning (Draft)</span>\n            <span style="font-size:12px;color:var(--text-3)">Auto-save</span>\n            <label class="demo-switch"><input type="checkbox" checked><span class="track"></span></label>\n          </div>\n          <div style="padding:10px 0;display:flex;flex-direction:column;gap:8px">\n            <i class="mk-line" style="width:92%"></i><i class="mk-line" style="width:78%"></i><i class="mk-line" style="width:85%"></i><i class="mk-line" style="width:40%"></i>\n          </div>\n          <div style="font-size:12px;color:var(--text-3)">Auto-saved at 15:32 · Save to the cloud every 30 seconds after turning on</div>\n        </div>',
    '<div style="max-width:400px;margin:0 auto">\n          <div style="font-size:13px;font-weight:600;margin-bottom:2px">Lab <span class="demo-tag blue">Beta</span></div>\n          <div class="switch-sc-row" style="border-top:0"><span>🤖 AI summary<small>Automatically generate summaries for long documents, gradually opening</small></span><label class="demo-switch"><input type="checkbox" checked><span class="track"></span></label></div>\n          <div class="switch-sc-row"><span>🪄 Smart typesetting<small>Organize the paragraph level with one click, only visible to 10% of users</small></span><label class="demo-switch"><input type="checkbox"><span class="track"></span></label></div>\n          <div style="font-size:12px;color:var(--text-3);margin-top:6px">The experimental function may be unstable and can be closed at any time if you encounter problems</div>\n        </div>',
  ],
});
