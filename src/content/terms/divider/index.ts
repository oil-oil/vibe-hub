import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "divider",
  name: "Divider",
  cn: "分割线",
  cat: "外观",
  tagline: "分割线是用细线分开相邻内容分组的视觉元素",
  desc: "订单摘要与收货地址之间可用分割线提示信息组已经变化。留白足以分组时不必加线，避免把页面切成许多碎块。",
  quote: "上下两块内容太挤了，中间加一条淡淡的线隔开。",
  lessonPractice: {
    title:
      "设置页有“账号、安全、通知”三组内容，当前每一行都画了深色横线，页面像表格一样零碎。怎样调整？",
    options: [
      {
        id: "spacing-first-group-dividers",
        label: "先用留白形成分组，只在组与组关系不清时使用克制分割线",
        correct: true,
        feedback: "留白承担主要层级，少量分割线只补充分组变化，页面不会被切成许多小块。",
      },
      {
        id: "line-every-row",
        label: "保留每行分割线，再用不同颜色区分账号、安全和通知",
        correct: false,
        feedback: "更多更醒目的线条会继续强调每一行，而不是帮助用户识别三组主要关系。",
      },
      {
        id: "thick-section-rules",
        label: "把组间横线改成粗黑线，依靠强边界建立层级",
        correct: false,
        feedback: "粗线会抢过标题和内容，分组可以清楚但视觉权重明显过度。",
      },
    ],
    en: {
      title:
        "A settings page has Account, Security, and Notifications groups, but every row uses a dark rule and the page feels fragmented. How should it change?",
      options: [
        {
          id: "spacing-first-group-dividers",
          label:
            "Build groups with whitespace first and use restrained dividers only where the boundary remains unclear",
          correct: true,
          feedback:
            "Whitespace carries the hierarchy and a few dividers clarify group changes without slicing the page into fragments.",
        },
        {
          id: "line-every-row",
          label: "Keep a divider on every row and color-code Account, Security, and Notifications",
          correct: false,
          feedback:
            "More prominent lines continue emphasizing individual rows rather than the three important groups.",
        },
        {
          id: "thick-section-rules",
          label: "Replace group dividers with thick black rules to create stronger hierarchy",
          correct: false,
          feedback:
            "Heavy rules compete with headings and content, giving the boundary more visual weight than it needs.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请减少设置页的线条：账号、安全、通知主要用标题和块间距分组，只有边界仍不清楚时加一条浅色分割线。不要给每行都画线；检查分组在深色模式和手机端仍能识别。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Reduce rules on the settings page: group Account, Security, and Notifications primarily with headings and block spacing, adding one subtle divider only when needed. Do not rule every row, and verify dark mode and mobile grouping.",
    },
  },
  references: [
    {
      title: "<hr> 主题分隔（水平线）元素",
      title_en: "<hr>: The Thematic Break (Horizontal Rule) element",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/hr",
    },
  ],
  demo: '<div class="divider-demo">\n    <div class="divider-sec">基本信息</div>\n    <div class="divider-h"></div>\n    <div class="divider-sec">偏好设置</div>\n  </div>',
  demoDetail:
    '<div class="divider-login">\n    <button class="btn btn-primary divider-login-btn">微信扫码登录</button>\n    <div class="divider-text"><i></i><span>其他登录方式</span><i></i></div>\n    <div class="divider-login-icons"><span class="icon-btn">📧</span><span class="icon-btn">📱</span><span class="icon-btn">🐧</span></div>\n  </div>',
  use: [
    {
      t: "<b>区分内容区块</b>：表单分组、文章段落之间",
      m: "divider-sections",
    },
    {
      t: "<b>列表项之间</b>：细线隔开每条，扫读更顺",
      m: "divider-list",
    },
    {
      t: "<b>工具栏分组</b>：竖线隔开不同功能的图标",
      m: "divider-toolbar",
    },
    {
      t: "<b>带文字的分割线</b>：“其他登录方式”这种过渡",
      m: "divider-text",
    },
  ],
  dont: [
    {
      t: "<b>每行内容都加线</b>：满屏横线，像张 Excel",
      m: "divider-many",
      bad: true,
    },
    {
      t: "能用 {c:space} <b>拉开距离</b>就别画线，留白更干净",
      m: "divider-space-better",
    },
    {
      t: "线<b>太粗太深</b>，比内容还抢眼",
      m: "divider-heavy",
      bad: true,
    },
    {
      t: "{c:card} 里面<b>再给每个区域划线</b>，卡片本身就是边界",
      m: "divider-in-card",
      bad: true,
    },
  ],
  scenes: ["设置页分组", "评论列表分隔", "编辑器工具栏", "登录页“其他方式”"],
  sceneUI: [
    '<div style="max-width:380px;margin:0 auto">\n      <div class="divider-sec" style="margin-bottom:4px">账号设置</div>\n      <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0"><span style="font-size:12px;color:var(--text-2)">个人资料</span><span style="font-size:12px;color:var(--text-3)">林小hu ›</span></div>\n      <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0"><span style="font-size:12px;color:var(--text-2)">登录密码</span><span style="font-size:12px;color:var(--text-3)">已设置 ›</span></div>\n      <div class="divider-h" style="margin:10px 0"></div>\n      <div class="divider-sec" style="margin-bottom:4px">通知偏好</div>\n      <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0"><span style="font-size:12px;color:var(--text-2)">邮件通知</span><span class="mk-switch on"><i></i></span></div>\n      <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0"><span style="font-size:12px;color:var(--text-2)">浏览器推送</span><span class="mk-switch"><i></i></span></div>\n    </div>',
    '<div style="max-width:420px;margin:0 auto">\n      <div style="display:flex;gap:8px;padding:0 0 10px">\n        <img src="/assets/avatar-fox.png" style="width:26px;height:26px;border-radius:50%;flex:none" alt="">\n        <div style="flex:1;min-width:0">\n          <div style="font-size:12px;color:var(--text)"><b>林小hu</b> <span style="color:var(--text-3);font-weight:400">· 2 小时前</span></div>\n          <div style="font-size:12px;color:var(--text-2);line-height:1.6">这个间距方案我试了，移动端也没问题，可以合入。</div>\n        </div>\n      </div>\n      <div class="divider-h" style="background:var(--border-light)"></div>\n      <div style="display:flex;gap:8px;padding:10px 0 0">\n        <img src="/assets/avatar-robot.png" style="width:26px;height:26px;border-radius:50%;flex:none" alt="">\n        <div style="flex:1;min-width:0">\n          <div style="font-size:12px;color:var(--text)"><b>陈小机</b> <span style="color:var(--text-3);font-weight:400">· 1 小时前</span></div>\n          <div style="font-size:12px;color:var(--text-2);line-height:1.6">收到，那我下午把组件文档同步更新一下。</div>\n        </div>\n      </div>\n    </div>',
    '<div style="max-width:400px;margin:0 auto">\n      <div style="display:flex;align-items:center;gap:4px;padding:6px 8px;border:1px solid var(--border);border-radius:10px 10px 0 0;background:var(--bg-soft)">\n        <span class="icon-btn" style="width:26px;height:26px;font-size:12px;border-radius:6px"><b>B</b></span>\n        <span class="icon-btn" style="width:26px;height:26px;font-size:12px;border-radius:6px"><i>I</i></span>\n        <span class="icon-btn" style="width:26px;height:26px;font-size:12px;border-radius:6px"><u>U</u></span>\n        <span class="divider-v" style="min-height:18px;margin:0 4px"></span>\n        <span class="icon-btn" style="width:26px;height:26px;font-size:12px;border-radius:6px">🔗</span>\n        <span class="icon-btn" style="width:26px;height:26px;font-size:12px;border-radius:6px">🖼</span>\n        <span class="divider-v" style="min-height:18px;margin:0 4px"></span>\n        <span class="icon-btn" style="width:26px;height:26px;font-size:12px;border-radius:6px">↩</span>\n      </div>\n      <div style="border:1px solid var(--border);border-top:none;border-radius:0 0 10px 10px;padding:12px 14px;display:flex;flex-direction:column;gap:7px;background:var(--bg)">\n        <i class="mk-line" style="width:92%"></i>\n        <i class="mk-line" style="width:78%"></i>\n        <i class="mk-line" style="width:60%"></i>\n      </div>\n    </div>',
    '<div style="max-width:300px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:18px 20px;box-shadow:var(--shadow-card)">\n      <div style="font-size:14px;font-weight:600;color:var(--text);margin-bottom:12px;text-align:center">登录 Vibe Coding 图鉴</div>\n      <button class="btn btn-primary" style="width:100%;margin-bottom:14px">微信扫码登录</button>\n      <div class="divider-text" style="margin-bottom:12px"><i></i><span>其他登录方式</span><i></i></div>\n      <div style="display:flex;justify-content:center;gap:12px">\n        <span class="icon-btn">📧</span><span class="icon-btn">📱</span><span class="icon-btn">🐧</span>\n      </div>\n    </div>',
  ],
  anatomy: {
    demo: '<div style="display:flex;flex-direction:column;gap:14px;align-items:stretch;width:300px;max-width:100%">\n      <span class="divider-anat-block">上文内容：基本信息</span>\n      <span class="ap" data-ap="line"><span class="divider-h"></span></span>\n      <span class="divider-anat-block">下文内容：偏好设置</span>\n      <span class="divider-text"><i></i><span class="ap" data-ap="text">其他登录方式</span><i></i></span>\n    </div>',
    parts: [
      {
        key: "line",
        cn: "线体",
        en: "Line",
        desc: "使用细线和低对比颜色，避免抢过内容",
        desc_en: "Use thin lines and low-contrast colors to avoid overpowering your content",
      },
      {
        key: "text",
        cn: "文字",
        en: "Text",
        desc: "可选，如「其他登录方式」，要弱化处理",
        desc_en: 'Optional text, such as "other login methods," should be visually subdued',
      },
    ],
    demo_en:
      '<div style="display:flex;flex-direction:column;gap:14px;align-items:stretch;width:300px;max-width:100%">\n      <span class="divider-anat-block">Above content: Basic information</span>\n      <span class="ap" data-ap="line"><span class="divider-h"></span></span>\n      <span class="divider-anat-block">Content below: Preferences</span>\n      <span class="divider-text"><i></i><span class="ap" data-ap="text">Other login methods</span><i></i></span>\n    </div>',
  },
  variants: [
    {
      cn: "水平分割线",
      en: "Horizontal",
      demo: '<div class="divider-h" style="width:140px"></div>',
      when: "上下两块内容不相关时，轻轻隔开",
      when_en: "When the content above and below is unrelated, add a subtle separator.",
      demo_en: '<div class="divider-h" style="width:140px"></div>',
    },
    {
      cn: "带文字分割线",
      en: "With Text",
      demo: '<div class="divider-text" style="width:170px"><i></i><span>其他方式</span><i></i></div>',
      when: "中间要说明过渡，如其他登录方式",
      when_en: "When a label explains the transition, such as “other login methods.”",
      demo_en:
        '<div class="divider-text" style="width:170px"><i></i><span>Other ways</span><i></i></div>',
    },
    {
      cn: "垂直分割线",
      en: "Vertical",
      demo: '<span class="icon-btn divider-ic">✎</span><span class="divider-v"></span><span class="icon-btn divider-ic">⬇</span>',
      when: "工具栏里隔开不同功能的图标",
      when_en: "Separate icons for different functions in the toolbar",
      demo_en:
        '<span class="icon-btn divider-ic">✎</span><span class="divider-v"></span><span class="icon-btn divider-ic">⬇</span>',
    },
    {
      cn: "虚线分割线",
      en: "Dashed",
      demo: '<div class="divider-dashed" style="width:140px"></div>',
      when: "比实线更弱，用于次要或临时分隔",
      when_en: "Weaker than a solid line, used for secondary or temporary separations",
      demo_en: '<div class="divider-dashed" style="width:140px"></div>',
    },
  ],
  en: {
    quote: "These two sections feel cramped. Add a subtle line between them.",
    tagline: "Use a line to separate two different groups of content",
    desc: "A divider shows that one group has ended and another has begun. It works between list sections, menu groups, and information blocks. If spacing already makes the relationship clear, another line will only make the page feel fragmented.",
    scenes: ["Settings groups", "Menu sections", "Article sections", "Card footer"],
    demo: '<div class="divider-demo">\n    <div class="divider-sec">Basic information</div>\n    <div class="divider-h"></div>\n    <div class="divider-sec">Preferences</div>\n  </div>',
    demoDetail:
      '<div class="divider-login">\n    <button class="btn btn-primary divider-login-btn">Sign in with WeChat</button>\n    <div class="divider-text"><i></i><span>Other login methods</span><i></i></div>\n    <div class="divider-login-icons"><span class="icon-btn">📧</span><span class="icon-btn">📱</span><span class="icon-btn">🐧</span></div>\n  </div>',
    sceneUI: [
      '<div style="max-width:380px;margin:0 auto">\n      <div class="divider-sec" style="margin-bottom:4px">Account settings</div>\n      <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0"><span style="font-size:12px;color:var(--text-2)">Personal information</span><span style="font-size:12px;color:var(--text-3)">Alex Chen ›</span></div>\n      <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0"><span style="font-size:12px;color:var(--text-2)">Login password</span><span style="font-size:12px;color:var(--text-3)">Already set ›</span></div>\n      <div class="divider-h" style="margin:10px 0"></div>\n      <div class="divider-sec" style="margin-bottom:4px">Notification preferences</div>\n      <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0"><span style="font-size:12px;color:var(--text-2)">Email notification</span><span class="mk-switch on"><i></i></span></div>\n      <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0"><span style="font-size:12px;color:var(--text-2)">Browser push</span><span class="mk-switch"><i></i></span></div>\n    </div>',
      '<div style="max-width:420px;margin:0 auto">\n      <div style="display:flex;gap:8px;padding:0 0 10px">\n        <img src="/assets/avatar-fox.png" style="width:26px;height:26px;border-radius:50%;flex:none" alt="">\n        <div style="flex:1;min-width:0">\n          <div style="font-size:12px;color:var(--text)"><b>Alex Chen</b> <span style="color:var(--text-3);font-weight:400">· 2 hours ago</span></div>\n          <div style="font-size:12px;color:var(--text-2);line-height:1.6">I tried this spacing approach. It works well on mobile and is ready to merge. </div>\n        </div>\n      </div>\n      <div class="divider-h" style="background:var(--border-light)"></div>\n      <div style="display:flex;gap:8px;padding:10px 0 0">\n        <img src="/assets/avatar-robot.png" style="width:26px;height:26px;border-radius:50%;flex:none" alt="">\n        <div style="flex:1;min-width:0">\n          <div style="font-size:12px;color:var(--text)"><b>Maya Lee</b> <span style="color:var(--text-3);font-weight:400">· 1 hour ago</span></div>\n          <div style="font-size:12px;color:var(--text-2);line-height:1.6">Got it. I’ll update the component docs this afternoon. </div>\n        </div>\n      </div>\n    </div>',
      '<div style="max-width:400px;margin:0 auto">\n      <div style="display:flex;align-items:center;gap:4px;padding:6px 8px;border:1px solid var(--border);border-radius:10px 10px 0 0;background:var(--bg-soft)">\n        <span class="icon-btn" style="width:26px;height:26px;font-size:12px;border-radius:6px"><b>B</b></span>\n        <span class="icon-btn" style="width:26px;height:26px;font-size:12px;border-radius:6px"><i>I</i></span>\n        <span class="icon-btn" style="width:26px;height:26px;font-size:12px;border-radius:6px"><u>U</u></span>\n        <span class="divider-v" style="min-height:18px;margin:0 4px"></span>\n        <span class="icon-btn" style="width:26px;height:26px;font-size:12px;border-radius:6px">🔗</span>\n        <span class="icon-btn" style="width:26px;height:26px;font-size:12px;border-radius:6px">🖼</span>\n        <span class="divider-v" style="min-height:18px;margin:0 4px"></span>\n        <span class="icon-btn" style="width:26px;height:26px;font-size:12px;border-radius:6px">↩</span>\n      </div>\n      <div style="border:1px solid var(--border);border-top:none;border-radius:0 0 10px 10px;padding:12px 14px;display:flex;flex-direction:column;gap:7px;background:var(--bg)">\n        <i class="mk-line" style="width:92%"></i>\n        <i class="mk-line" style="width:78%"></i>\n        <i class="mk-line" style="width:60%"></i>\n      </div>\n    </div>',
      '<div style="max-width:300px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:18px 20px;box-shadow:var(--shadow-card)">\n      <div style="font-size:14px;font-weight:600;color:var(--text);margin-bottom:12px;text-align:center">Log in to Vibe Coding Guide</div>\n      <button class="btn btn-primary" style="width:100%;margin-bottom:14px">WeChat scan code to log in</button>\n      <div class="divider-text" style="margin-bottom:12px"><i></i><span>Other login methods</span><i></i></div>\n      <div style="display:flex;justify-content:center;gap:12px">\n        <span class="icon-btn">📧</span><span class="icon-btn">📱</span><span class="icon-btn">🐧</span>\n      </div>\n    </div>',
    ],
    variants: [
      {
        when: "When the content above and below is unrelated, add a subtle separator.",
        demo: '<div class="divider-h" style="width:140px"></div>',
      },
      {
        when: "When a label explains the transition, such as “other login methods.”",
        demo: '<div class="divider-text" style="width:170px"><i></i><span>Other ways</span><i></i></div>',
      },
      {
        when: "Separate icons for different functions in the toolbar",
        demo: '<span class="icon-btn divider-ic">✎</span><span class="divider-v"></span><span class="icon-btn divider-ic">⬇</span>',
      },
      {
        when: "Weaker than a solid line, used for secondary or temporary separations",
        demo: '<div class="divider-dashed" style="width:140px"></div>',
      },
    ],
    use: [
      {
        t: "Separate groups in a long list",
        m: "divider-sections",
      },
      {
        t: "Divide sections inside a menu",
        m: "divider-list",
      },
      {
        t: "Mark a clear change of topic in a compact panel",
        m: "divider-toolbar",
      },
      {
        t: "Separate a footer or action area from the content above",
        m: "divider-text",
      },
    ],
    dont: [
      {
        t: "Draw a line between every item in a spacious layout",
        m: "divider-many",
        bad: true,
      },
      {
        t: "Use a divider when {c:space} already shows the grouping",
        m: "divider-space-better",
      },
      {
        t: "Mix many line colors and weights without meaning",
        m: "divider-heavy",
        bad: true,
      },
      {
        t: "Use decoration as if it were a real content boundary",
        m: "divider-in-card",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div style="max-width:380px;margin:0 auto">\n      <div class="divider-sec" style="margin-bottom:4px">Account settings</div>\n      <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0"><span style="font-size:12px;color:var(--text-2)">Personal information</span><span style="font-size:12px;color:var(--text-3)">Alex Chen ›</span></div>\n      <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0"><span style="font-size:12px;color:var(--text-2)">Login password</span><span style="font-size:12px;color:var(--text-3)">Already set ›</span></div>\n      <div class="divider-h" style="margin:10px 0"></div>\n      <div class="divider-sec" style="margin-bottom:4px">Notification preferences</div>\n      <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0"><span style="font-size:12px;color:var(--text-2)">Email notification</span><span class="mk-switch on"><i></i></span></div>\n      <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0"><span style="font-size:12px;color:var(--text-2)">Browser push</span><span class="mk-switch"><i></i></span></div>\n    </div>',
    '<div style="max-width:420px;margin:0 auto">\n      <div style="display:flex;gap:8px;padding:0 0 10px">\n        <img src="/assets/avatar-fox.png" style="width:26px;height:26px;border-radius:50%;flex:none" alt="">\n        <div style="flex:1;min-width:0">\n          <div style="font-size:12px;color:var(--text)"><b>Alex Chen</b> <span style="color:var(--text-3);font-weight:400">· 2 hours ago</span></div>\n          <div style="font-size:12px;color:var(--text-2);line-height:1.6">I tried this spacing approach. It works well on mobile and is ready to merge. </div>\n        </div>\n      </div>\n      <div class="divider-h" style="background:var(--border-light)"></div>\n      <div style="display:flex;gap:8px;padding:10px 0 0">\n        <img src="/assets/avatar-robot.png" style="width:26px;height:26px;border-radius:50%;flex:none" alt="">\n        <div style="flex:1;min-width:0">\n          <div style="font-size:12px;color:var(--text)"><b>Maya Lee</b> <span style="color:var(--text-3);font-weight:400">· 1 hour ago</span></div>\n          <div style="font-size:12px;color:var(--text-2);line-height:1.6">Got it. I’ll update the component docs this afternoon. </div>\n        </div>\n      </div>\n    </div>',
    '<div style="max-width:400px;margin:0 auto">\n      <div style="display:flex;align-items:center;gap:4px;padding:6px 8px;border:1px solid var(--border);border-radius:10px 10px 0 0;background:var(--bg-soft)">\n        <span class="icon-btn" style="width:26px;height:26px;font-size:12px;border-radius:6px"><b>B</b></span>\n        <span class="icon-btn" style="width:26px;height:26px;font-size:12px;border-radius:6px"><i>I</i></span>\n        <span class="icon-btn" style="width:26px;height:26px;font-size:12px;border-radius:6px"><u>U</u></span>\n        <span class="divider-v" style="min-height:18px;margin:0 4px"></span>\n        <span class="icon-btn" style="width:26px;height:26px;font-size:12px;border-radius:6px">🔗</span>\n        <span class="icon-btn" style="width:26px;height:26px;font-size:12px;border-radius:6px">🖼</span>\n        <span class="divider-v" style="min-height:18px;margin:0 4px"></span>\n        <span class="icon-btn" style="width:26px;height:26px;font-size:12px;border-radius:6px">↩</span>\n      </div>\n      <div style="border:1px solid var(--border);border-top:none;border-radius:0 0 10px 10px;padding:12px 14px;display:flex;flex-direction:column;gap:7px;background:var(--bg)">\n        <i class="mk-line" style="width:92%"></i>\n        <i class="mk-line" style="width:78%"></i>\n        <i class="mk-line" style="width:60%"></i>\n      </div>\n    </div>',
    '<div style="max-width:300px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:18px 20px;box-shadow:var(--shadow-card)">\n      <div style="font-size:14px;font-weight:600;color:var(--text);margin-bottom:12px;text-align:center">Log in to Vibe Coding Guide</div>\n      <button class="btn btn-primary" style="width:100%;margin-bottom:14px">WeChat scan code to log in</button>\n      <div class="divider-text" style="margin-bottom:12px"><i></i><span>Other login methods</span><i></i></div>\n      <div style="display:flex;justify-content:center;gap:12px">\n        <span class="icon-btn">📧</span><span class="icon-btn">📱</span><span class="icon-btn">🐧</span>\n      </div>\n    </div>',
  ],
});
