import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "label",
  name: "Label",
  cn: "表单标签",
  cat: "表单",
  aliases: ["字段标签", "输入标签"],
  distinctions: [
    {
      targetId: "tag",
      label: "标签",
      text: "{c:label} 说明控件需要填写什么；{c:tag} 用来标记内容的类别、状态或筛选条件。",
    },
    {
      targetId: "form",
      label: "表单",
      text: "{c:label} 只描述一个控件；{c:form} 负责组织并提交整组字段。",
    },
  ],
  tagline: "表单标签是说明一个输入控件需要填写或选择什么的可见文字",
  desc: "登录页的“邮箱”标签应始终显示，并且点击后能让对应输入框获得焦点。必填、格式和错误原因应在附近补充，不能只依赖占位文字。",
  quote: "每栏前面得写清楚要填什么，不然用户看不懂。",
  lessonPractice: {
    title: "注册表单只用“请输入内容”作占位文字，用户输入后就分不清邮箱和用户名。应该怎样修改？",
    options: [
      {
        id: "persistent-associated-labels",
        label: "为每个输入框保留可见标签，并让点击标签聚焦对应字段",
        correct: true,
        feedback: "可见且关联的标签会在输入前后持续说明字段用途，也扩大了聚焦控件的入口。",
      },
      {
        id: "specific-placeholders",
        label: "把占位文字改成“邮箱”和“用户名”，继续在输入后隐藏",
        correct: false,
        feedback: "文案更具体仍未解决输入后消失的问题，用户检查已填内容时依然缺少字段名称。",
      },
      {
        id: "icon-tooltips",
        label: "在输入框前放邮箱和用户图标，悬停时显示字段说明",
        correct: false,
        feedback: "图标可能有歧义，悬停说明在触屏和键盘场景也不稳定，不能替代持续可见的标签。",
      },
    ],
    en: {
      title:
        "A registration form only uses Enter a value as placeholder text, so users cannot tell email from username after typing. What should change?",
      options: [
        {
          id: "persistent-associated-labels",
          label:
            "Keep a visible label for each field and make label clicks focus the associated input",
          correct: true,
          feedback:
            "A visible, associated label explains the field before and after entry and provides another way to focus it.",
        },
        {
          id: "specific-placeholders",
          label: "Change the placeholders to Email and Username but still hide them after entry",
          correct: false,
          feedback:
            "More specific placeholders still disappear, leaving users without field names when reviewing completed values.",
        },
        {
          id: "icon-tooltips",
          label: "Add mail and user icons and reveal each field description on hover",
          correct: false,
          feedback:
            "Icons can be ambiguous and hover explanations are unreliable on touch and keyboard, so they cannot replace labels.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请给注册表单的用户名、邮箱和密码增加始终可见的标签，并把每个标签与对应输入框关联。占位文字只用于示例，错误和格式要求放在字段附近；测试点击标签是否能聚焦正确输入框。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add persistent visible labels for username, email, and password and associate each one with its input. Use placeholders only for examples, keep errors and format requirements nearby, and verify that clicking each label focuses the correct field.",
    },
  },
  references: [
    {
      title: "<label> 表单标签元素",
      title_en: "<label> HTML label element",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/label",
    },
  ],
  demo: '<div class="catalog-field"><label>邮箱 <b>*</b></label><input class="demo-input" placeholder="you@example.com"></div>',
  demoDetail:
    '<div class="catalog-field"><label>工作邮箱 <b>*</b></label><input class="demo-input" value="hello@"><small>用于接收审核通知</small><small class="catalog-error">请输入完整邮箱地址</small></div>',
  use: [
    {
      t: "<b>所有可填写字段</b>：名称、邮箱、密码先说清楚",
      m: "label-form",
    },
    {
      t: "<b>必填或格式要求</b>：在标签附近说明规则",
      m: "label-form",
    },
    {
      t: "<b>复杂控件</b>：为日期、上传和选择器补一个明确名称",
      m: "label-form",
    },
  ],
  dont: [
    {
      t: "只把 placeholder 当作标签：输入后字段用途不再可见",
      m: "label-form",
      bad: true,
    },
    {
      t: "把字段名写成模糊的“信息”或“内容”",
      m: "label-form",
      bad: true,
    },
    {
      t: "将整段帮助文本放入标签，增加扫描难度",
      m: "label-form",
      bad: true,
    },
  ],
  scenes: ["注册表单", "个人资料设置", "订单地址填写"],
  sceneUI: [
    '<div class="catalog-form-card"><div class="catalog-field"><label>邮箱</label><input class="demo-input" placeholder="you@example.com"></div><button class="btn btn-primary">注册</button></div>',
    '<div class="catalog-form-card"><div class="catalog-field"><label>昵称</label><input class="demo-input" value="林小hu"></div></div>',
    '<div class="catalog-form-card"><div class="catalog-field"><label>收货地址</label><input class="demo-input" placeholder="省 / 市 / 区"></div></div>',
  ],
  anatomy: {
    demo: '<div class="catalog-field"><span class="ap" data-ap="text"><label>邮箱</label></span><span class="ap" data-ap="required"><b>*</b></span><span class="ap" data-ap="control"><input class="demo-input" placeholder="you@example.com"></span><span class="ap" data-ap="help"><small>用于登录</small></span></div>',
    parts: [
      {
        key: "text",
        cn: "字段名称",
        en: "Text",
        desc: "一句话说明用户要提供什么",
        desc_en: "States what the person should provide",
      },
      {
        key: "required",
        cn: "必填标记",
        en: "Required",
        desc: "只在真正必填时标出来",
        desc_en: "Mark only fields that are actually required",
      },
      {
        key: "control",
        cn: "关联控件",
        en: "Control",
        desc: "标签点击后应能聚焦这里",
        desc_en: "Clicking the label should focus this control",
      },
      {
        key: "help",
        cn: "辅助说明",
        en: "Help text",
        desc: "补充格式、用途或隐私说明",
        desc_en: "Adds format, purpose, or privacy guidance",
      },
    ],
    demo_en:
      '<div class="catalog-field"><span class="ap" data-ap="text"><label>Email</label></span><span class="ap" data-ap="required"><b>*</b></span><span class="ap" data-ap="control"><input class="demo-input" placeholder="you@example.com"></span><span class="ap" data-ap="help"><small>Used to sign in</small></span></div>',
  },
  variants: [
    {
      cn: "顶部标签",
      en: "Top",
      demo: '<div class="catalog-field"><label>姓名</label><input class="demo-input"></div>',
      when: "窄屏和字段较长时",
      when_en: "On small screens or for long field names",
      demo_en: '<div class="catalog-field"><label>Name</label><input class="demo-input"></div>',
    },
    {
      cn: "左侧标签",
      en: "Left",
      demo: '<div style="display:flex;align-items:center;gap:8px"><label>姓名</label><input class="demo-input" style="width:110px"></div>',
      when: "桌面端紧凑筛选区",
      when_en: "In a compact desktop filter area",
      demo_en:
        '<div style="display:flex;align-items:center;gap:8px"><label>Name</label><input class="demo-input" style="width:110px"></div>',
    },
    {
      cn: "带辅助说明",
      en: "Help text",
      demo: '<div class="catalog-field"><label>密码</label><small>至少 8 位</small></div>',
      when: "需要提醒格式或用途时",
      when_en: "When format or purpose needs explanation",
      demo_en:
        '<div class="catalog-field"><label>Password</label><small>At least 8 characters</small></div>',
    },
  ],
  en: {
    quote: "Put a clear label in front of every field so people know what to enter.",
    tagline: "Visible text that tells people what a form control asks for",
    desc: "An Email label on a sign-in form should stay visible and focus its matching input when clicked. Put required, format, and error information nearby instead of relying on placeholder text.",
    demo: '<div class="catalog-field"><label>Email <b>*</b></label><input class="demo-input" placeholder="you@example.com"></div>',
    demoDetail:
      '<div class="catalog-field"><label>Work email <b>*</b></label><input class="demo-input" value="hello@"><small>Used for review notifications</small><small class="catalog-error">Enter a complete email address</small></div>',
    scenes: ["Sign-up form", "Profile settings", "Shipping address"],
    sceneUI: [
      '<div class="catalog-form-card"><div class="catalog-field"><label>Email</label><input class="demo-input" placeholder="you@example.com"></div><button class="btn btn-primary">Sign up</button></div>',
      '<div class="catalog-form-card"><div class="catalog-field"><label>Display name</label><input class="demo-input" value="Alex"></div></div>',
      '<div class="catalog-form-card"><div class="catalog-field"><label>Shipping address</label><input class="demo-input" placeholder="Street, city, ZIP code"></div></div>',
    ],
    distinctions: [
      {
        targetId: "tag",
        label: "Tag",
        text: "{c:label} explains what a control needs. {c:tag} marks a content category, status, or filter.",
      },
      {
        targetId: "form",
        label: "Form",
        text: "{c:label} describes one control. {c:form} organizes and submits a set of fields.",
      },
    ],
    variants: [
      {
        when: "On small screens or for long field names",
        demo: '<div class="catalog-field"><label>Name</label><input class="demo-input"></div>',
      },
      {
        when: "In a compact desktop filter area",
        demo: '<div style="display:flex;align-items:center;gap:8px"><label>Name</label><input class="demo-input" style="width:110px"></div>',
      },
      {
        when: "When format or purpose needs explanation",
        demo: '<div class="catalog-field"><label>Password</label><small>At least 8 characters</small></div>',
      },
    ],
    use: [
      {
        t: "Every input people fill in",
        m: "label-form",
      },
      {
        t: "Required or format rules",
        m: "label-form",
      },
      {
        t: "A clear name for complex controls",
        m: "label-form",
      },
    ],
    dont: [
      {
        t: "A placeholder used as the only label",
        m: "label-form",
        bad: true,
      },
      {
        t: "A vague name such as Information or Content",
        m: "label-form",
        bad: true,
      },
      {
        t: "A full help paragraph inside the label",
        m: "label-form",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div class="catalog-form-card"><div class="catalog-field"><label>Email</label><input class="demo-input" placeholder="you@example.com"></div><button class="btn btn-primary">Sign up</button></div>',
    '<div class="catalog-form-card"><div class="catalog-field"><label>Display name</label><input class="demo-input" value="Alex"></div></div>',
    '<div class="catalog-form-card"><div class="catalog-field"><label>Shipping address</label><input class="demo-input" placeholder="Street, city, ZIP code"></div></div>',
  ],
});
