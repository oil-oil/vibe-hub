import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "input",
  name: "Input",
  cn: "输入框",
  cat: "表单",
  tagline: "输入框是让用户填写账号、搜索词等短文本的表单控件",
  desc: "账号、昵称和搜索词通常放在输入框中。字段名称要始终可见，格式错误要在附近说明；需要输入多行说明时应使用多行文本框。",
  quote: "页面上要有个填邮箱的地方。",
  references: [
    {
      title: "<input> 输入元素",
      title_en: "<input> HTML input element",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input",
    },
    {
      title: "帮助用户在表单中输入数据",
      title_en: "Help users enter data in forms",
      source: "web.dev",
      url: "https://web.dev/learn/forms/form-fields",
    },
  ],
  demo: '<span class="input-icon"><i>🔍</i><input class="demo-input" placeholder="搜索你感兴趣的内容…"></span>',
  demoDetail:
    '<div class="input-field"><label class="input-label">邮箱</label><input class="demo-input" placeholder="you@example.com"><span class="input-hint">用于接收登录通知，不会公开</span></div>\n        <div class="input-field"><label class="input-label">邀请码</label><input class="demo-input input-error" value="ABCD-1234"><span class="input-hint err">邀请码不存在，请检查后重试</span></div>',
  use: [
    {
      t: "<b>登录、注册</b>：账号密码这类短文本",
      m: "in-login",
    },
    {
      t: "<b>搜索</b>：输入简短关键词查找内容",
      m: "in-search",
    },
    {
      t: "<b>表单收集信息</b>：姓名、邮箱逐行填",
      m: "in-form",
    },
    {
      t: "<b>起名字、改标题</b>：精确的短文本编辑",
      m: "in-exact",
    },
  ],
  dont: [
    {
      t: "需要填写<b>多行连续内容</b>：使用 {c:textarea}",
      m: "in-textarea",
    },
    {
      t: "必须从<b>固定选项</b>中选择：使用 {c:select}",
      m: "in-select",
    },
    {
      t: "将 <b>placeholder 当作标签</b>：输入后字段用途不再可见",
      m: "in-placeholder",
      bad: true,
    },
    {
      t: "用输入框展示只读内容，让用户误以为可以修改",
      m: "in-readonly",
      bad: true,
    },
  ],
  scenes: ["登录注册表单", "顶部搜索框", "个人信息设置", "重命名弹窗"],
  sceneUI: [
    '<div style="max-width:320px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:16px 18px;box-shadow:var(--shadow-card)">\n          <div style="font-size:14px;font-weight:600;margin-bottom:10px">注册账号</div>\n          <input class="demo-input" style="width:100%;margin-bottom:8px" placeholder="邮箱" value="lin@example.com">\n          <input class="demo-input" style="width:100%;margin-bottom:12px" type="password" placeholder="设置密码（8 位以上）" value="••••••••">\n          <button class="btn btn-primary" style="width:100%">注 册</button>\n          <div style="text-align:center;font-size:12px;color:var(--text-3);margin-top:8px">已有账号？<a style="color:var(--brand)">直接登录</a></div>\n        </div>',
    '<div>\n          <div style="background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:10px 16px;display:flex;align-items:center;gap:16px;box-shadow:var(--shadow-card)">\n            <b style="font-size:14px;color:var(--brand)">图鉴</b>\n            <span style="display:flex;gap:14px;font-size:12px;color:var(--text-3)"><span>首页</span><span style="color:var(--text);font-weight:600">组件</span><span>课程</span></span>\n            <span class="input-icon" style="flex:1;max-width:260px;margin-left:auto"><i>🔍</i><input class="demo-input" style="width:100%" placeholder="搜索组件、术语…"></span>\n            <img src="/assets/avatar-fox.png" style="width:26px;height:26px;border-radius:50%" alt="">\n          </div>\n          <div style="margin-top:12px;display:flex;flex-direction:column;gap:8px"><i class="mk-line" style="width:70%"></i><i class="mk-line" style="width:45%"></i></div>\n        </div>',
    '<div style="max-width:360px;margin:0 auto">\n          <div style="font-size:14px;font-weight:600;margin-bottom:8px">个人信息</div>\n          <div class="input-sc-field" style="border-top:0"><span>头像</span><img src="/assets/avatar-fox.png" style="width:28px;height:28px;border-radius:50%" alt=""><a style="color:var(--brand);font-size:12px">更换</a></div>\n          <div class="input-sc-field"><span>昵称</span><input class="demo-input" style="flex:1" value="林小hu"></div>\n          <div class="input-sc-field"><span>邮箱</span><input class="demo-input" style="flex:1" value="lin@example.com"></div>\n          <div style="display:flex;justify-content:flex-end;margin-top:10px"><button class="btn btn-primary">保存修改</button></div>\n        </div>',
    '<div style="position:relative;height:140px;border-radius:8px;overflow:hidden;background:var(--bg-soft)">\n          <div style="padding:14px;display:flex;flex-direction:column;gap:10px">\n            <div style="display:flex;gap:8px;align-items:center"><span style="font-size:12px">📄</span><i class="mk-line" style="width:40%"></i></div>\n            <div style="display:flex;gap:8px;align-items:center"><span style="font-size:12px">📄</span><i class="mk-line" style="width:55%"></i></div>\n          </div>\n          <div style="position:absolute;inset:0;background:rgba(29,33,41,.32)"></div>\n          <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:270px;max-width:calc(100% - 40px);background:var(--bg);border-radius:12px;padding:14px 16px;box-shadow:var(--shadow-float)">\n            <div style="font-size:13px;font-weight:600;margin-bottom:10px">重命名文件</div>\n            <input class="demo-input" style="width:100%;margin-bottom:12px;border-color:var(--brand);box-shadow:0 0 0 2px color-mix(in srgb, var(--brand) 12%, transparent)" value="首页改版-v2.fig">\n            <div style="display:flex;justify-content:flex-end;gap:8px"><button class="btn btn-outline">取消</button><button class="btn btn-primary">确定</button></div>\n          </div>\n        </div>',
  ],
  anatomy: {
    demo: '<span class="ap" data-ap="label"><span class="input-label">邮箱</span></span>\n          <span class="ap" data-ap="box"><input class="demo-input" placeholder="you@example.com"></span>\n          <span class="ap" data-ap="hint"><span class="input-hint">用于接收登录通知</span></span>',
    parts: [
      {
        key: "label",
        cn: "标签",
        en: "Label",
        desc: "说明这里需要填写什么",
        desc_en: "Tells users what to enter — never skip it",
      },
      {
        key: "box",
        cn: "输入框本体",
        en: "Input",
        desc: "聚焦时高亮描边，错误时变红",
        desc_en: "Highlights its border on focus, turns red on error",
      },
      {
        key: "hint",
        cn: "辅助说明",
        en: "Help Text",
        desc: "补充格式要求或错误原因",
        desc_en: "Adds format requirements or explains what went wrong",
      },
    ],
    demo_en:
      '<span class="ap" data-ap="label"><span class="input-label">Email</span></span>\n          <span class="ap" data-ap="box"><input class="demo-input" placeholder="you@example.com"></span>\n          <span class="ap" data-ap="hint"><span class="input-hint">Used to receive login notifications</span></span>',
  },
  variants: [
    {
      cn: "默认",
      en: "Default",
      demo: '<input class="demo-input" placeholder="请输入内容">',
      demo_en: '<input class="demo-input" placeholder="Type something">',
      when: "绝大多数一行文本输入的通用形态",
      when_en: "The go-to shape for most single-line text input",
    },
    {
      cn: "密码",
      en: "Password",
      demo: '<input class="demo-input" type="password" value="12345678">',
      when: "密码、密钥等需要遮挡的内容",
      when_en: "Passwords, keys, and anything that should be masked",
    },
    {
      cn: "带前缀图标",
      en: "With Icon",
      demo: '<span class="input-icon"><i>🔍</i><input class="demo-input" placeholder="搜索"></span>',
      demo_en:
        '<span class="input-icon"><i>🔍</i><input class="demo-input" placeholder="Search"></span>',
      when: "搜索等场景，用图标暗示要填什么",
      when_en: "Search and friends — the icon hints at what to enter",
    },
    {
      cn: "错误状态",
      en: "Error",
      demo: '<input class="demo-input input-error" value="hello@">',
      when: "校验不通过时，红框配上出错原因",
      when_en: "When validation fails — red border plus the reason why",
    },
    {
      cn: "禁用",
      en: "Disabled",
      demo: '<input class="demo-input" disabled value="不可编辑">',
      demo_en: '<input class="demo-input" disabled value="Not editable">',
      when: "这一项暂时不允许用户修改",
      when_en: "This field can't be edited right now",
    },
  ],
  lessonPractice: {
    title: "结算页要填写收件人姓名，内容通常很短，也不是从固定名单里选。哪种输入方式最合适？",
    options: [
      {
        id: "single-line-input",
        label: "带常驻“收件人姓名”标签的单行输入框",
        correct: true,
        feedback: "姓名是自由填写的短文本，单行输入框既直接，也能清楚关联字段标签。",
      },
      {
        id: "textarea-field",
        label: "可拉高的多行文本框，方便输入完整信息",
        correct: false,
        feedback: "多行文本框适合评论或描述；用来填姓名会放大控件却没有增加有效能力。",
      },
      {
        id: "preset-select",
        label: "只提供预设姓名的下拉选择器",
        correct: false,
        feedback: "用户需要自由填写姓名，固定选项会阻止名单之外的有效输入。",
      },
    ],
    en: {
      title:
        "Checkout needs a recipient name. It is usually short and is not chosen from a fixed list. What should the form use?",
      options: [
        {
          id: "single-line-input",
          label: "A single-line input with a persistent Recipient name label",
          correct: true,
          feedback:
            "A name is short free-form text, so a labeled single-line input matches both the value and the task.",
        },
        {
          id: "textarea-field",
          label: "A resizable textarea with room for complete information",
          correct: false,
          feedback:
            "A textarea suits comments or descriptions; its extra height adds no useful capability for a name.",
        },
        {
          id: "preset-select",
          label: "A dropdown containing only a list of preset names",
          correct: false,
          feedback:
            "The value must be freely entered, so fixed options would block valid names outside the list.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "在结算表单增加单行的“收件人姓名”输入框，标签在输入后仍要可见。请测试空值、正常姓名和较长姓名，并让错误提示出现在字段附近。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add a single-line Recipient name input to checkout and keep its label visible after typing. Test an empty value, a normal name, and a long name, with any error shown beside the field.",
    },
  },
  en: {
    tagline: "Let the user enter one line of text",
    desc: "Use a text input for an account name, nickname, search query, or anything else that fits on one line. Give it a label that stays visible after typing. If the value is invalid, explain what is wrong and how to fix it near the field.",
    use: [
      {
        t: "Account and contact details",
        m: "in-login",
      },
      {
        t: "Search queries",
        m: "in-search",
      },
      {
        t: "Short names and titles",
        m: "in-form",
      },
      {
        t: "Single-line codes or values",
        m: "in-exact",
      },
    ],
    dont: [
      {
        t: "Collect a long answer that needs several lines",
        m: "in-textarea",
      },
      {
        t: "Use placeholder text as the only label",
        m: "in-select",
      },
      {
        t: "Wait until final submission to reveal every obvious error",
        m: "in-placeholder",
        bad: true,
      },
      {
        t: "Show read-only content in a field that looks editable",
        m: "in-readonly",
        bad: true,
      },
    ],
    scenes: ["Sign-in form", "Search bar", "Profile settings", "Project name"],
    demo: '<span class="input-icon"><i>🔍</i><input class="demo-input" placeholder="Search anything you like…"></span>',
    demoDetail:
      '<div class="input-field"><label class="input-label">Email</label><input class="demo-input" placeholder="you@example.com"><span class="input-hint">Used for login notifications — never shown publicly</span></div>\n          <div class="input-field"><label class="input-label">Invite code</label><input class="demo-input input-error" value="ABCD-1234"><span class="input-hint err">Invite code not found. Check it and try again</span></div>',
    sceneUI: [
      '<div style="max-width:320px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:16px 18px;box-shadow:var(--shadow-card)">\n            <div style="font-size:14px;font-weight:600;margin-bottom:10px">Create account</div>\n            <input class="demo-input" style="width:100%;margin-bottom:8px" placeholder="Email" value="alex@example.com">\n            <input class="demo-input" style="width:100%;margin-bottom:12px" type="password" placeholder="Set a password (8+ characters)" value="••••••••">\n            <button class="btn btn-primary" style="width:100%">Sign Up</button>\n            <div style="text-align:center;font-size:12px;color:var(--text-3);margin-top:8px">Already have an account? <a style="color:var(--brand)">Log in</a></div>\n          </div>',
      '<div>\n            <div style="background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:10px 16px;display:flex;align-items:center;gap:16px;box-shadow:var(--shadow-card)">\n              <b style="font-size:14px;color:var(--brand)">Guide</b>\n              <span style="display:flex;gap:14px;font-size:12px;color:var(--text-3)"><span>Home</span><span style="color:var(--text);font-weight:600">Components</span><span>Courses</span></span>\n              <span class="input-icon" style="flex:1;max-width:260px;margin-left:auto"><i>🔍</i><input class="demo-input" style="width:100%" placeholder="Search components, terms…"></span>\n              <img src="/assets/avatar-fox.png" style="width:26px;height:26px;border-radius:50%" alt="">\n            </div>\n            <div style="margin-top:12px;display:flex;flex-direction:column;gap:8px"><i class="mk-line" style="width:70%"></i><i class="mk-line" style="width:45%"></i></div>\n          </div>',
      '<div style="max-width:360px;margin:0 auto">\n            <div style="font-size:14px;font-weight:600;margin-bottom:8px">Profile</div>\n            <div class="input-sc-field" style="border-top:0"><span>Avatar</span><img src="/assets/avatar-fox.png" style="width:28px;height:28px;border-radius:50%" alt=""><a style="color:var(--brand);font-size:12px">Change</a></div>\n            <div class="input-sc-field"><span>Nickname</span><input class="demo-input" style="flex:1" value="Alex"></div>\n            <div class="input-sc-field"><span>Email</span><input class="demo-input" style="flex:1" value="alex@example.com"></div>\n            <div style="display:flex;justify-content:flex-end;margin-top:10px"><button class="btn btn-primary">Save Changes</button></div>\n          </div>',
      '<div style="position:relative;height:140px;border-radius:8px;overflow:hidden;background:var(--bg-soft)">\n            <div style="padding:14px;display:flex;flex-direction:column;gap:10px">\n              <div style="display:flex;gap:8px;align-items:center"><span style="font-size:12px">📄</span><i class="mk-line" style="width:40%"></i></div>\n              <div style="display:flex;gap:8px;align-items:center"><span style="font-size:12px">📄</span><i class="mk-line" style="width:55%"></i></div>\n            </div>\n            <div style="position:absolute;inset:0;background:rgba(29,33,41,.32)"></div>\n            <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:270px;max-width:calc(100% - 40px);background:var(--bg);border-radius:12px;padding:14px 16px;box-shadow:var(--shadow-float)">\n              <div style="font-size:13px;font-weight:600;margin-bottom:10px">Rename File</div>\n              <input class="demo-input" style="width:100%;margin-bottom:12px;border-color:var(--brand);box-shadow:0 0 0 2px color-mix(in srgb, var(--brand) 12%, transparent)" value="homepage-redesign-v2.fig">\n              <div style="display:flex;justify-content:flex-end;gap:8px"><button class="btn btn-outline">Cancel</button><button class="btn btn-primary">OK</button></div>\n            </div>\n          </div>',
    ],
    quote: "Add a field where people can enter their email address.",
    distinctions: [
      {
        label: "Search input",
        text: "A search input is an {c:input} with a specific purpose and may include submit, clear, or suggestion behavior. A normal input can collect any short value, such as a name or email.",
      },
      {
        targetId: "auto-complete",
        label: "Autocomplete",
        text: "{c:input} accepts text. {c:auto-complete} offers possible matches as someone types.",
      },
    ],
  },
  aliases: ["文本输入框", "单行输入框"],
  distinctions: [
    {
      label: "搜索输入框",
      text: "搜索输入框是用途明确的输入框（Input），通常还带提交、清除或搜索建议；普通输入框可以填写姓名、邮箱等各种单行内容。",
    },
    {
      targetId: "auto-complete",
      label: "自动完成",
      text: "{c:input} 只负责接收文字；{c:auto-complete} 会根据已经输入的内容给出可选建议。",
    },
  ],
  sceneUI_en: [
    '<div style="max-width:320px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:16px 18px;box-shadow:var(--shadow-card)">\n            <div style="font-size:14px;font-weight:600;margin-bottom:10px">Create account</div>\n            <input class="demo-input" style="width:100%;margin-bottom:8px" placeholder="Email" value="alex@example.com">\n            <input class="demo-input" style="width:100%;margin-bottom:12px" type="password" placeholder="Set a password (8+ characters)" value="••••••••">\n            <button class="btn btn-primary" style="width:100%">Sign Up</button>\n            <div style="text-align:center;font-size:12px;color:var(--text-3);margin-top:8px">Already have an account? <a style="color:var(--brand)">Log in</a></div>\n          </div>',
    '<div>\n            <div style="background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:10px 16px;display:flex;align-items:center;gap:16px;box-shadow:var(--shadow-card)">\n              <b style="font-size:14px;color:var(--brand)">Guide</b>\n              <span style="display:flex;gap:14px;font-size:12px;color:var(--text-3)"><span>Home</span><span style="color:var(--text);font-weight:600">Components</span><span>Courses</span></span>\n              <span class="input-icon" style="flex:1;max-width:260px;margin-left:auto"><i>🔍</i><input class="demo-input" style="width:100%" placeholder="Search components, terms…"></span>\n              <img src="/assets/avatar-fox.png" style="width:26px;height:26px;border-radius:50%" alt="">\n            </div>\n            <div style="margin-top:12px;display:flex;flex-direction:column;gap:8px"><i class="mk-line" style="width:70%"></i><i class="mk-line" style="width:45%"></i></div>\n          </div>',
    '<div style="max-width:360px;margin:0 auto">\n            <div style="font-size:14px;font-weight:600;margin-bottom:8px">Profile</div>\n            <div class="input-sc-field" style="border-top:0"><span>Avatar</span><img src="/assets/avatar-fox.png" style="width:28px;height:28px;border-radius:50%" alt=""><a style="color:var(--brand);font-size:12px">Change</a></div>\n            <div class="input-sc-field"><span>Nickname</span><input class="demo-input" style="flex:1" value="Alex"></div>\n            <div class="input-sc-field"><span>Email</span><input class="demo-input" style="flex:1" value="alex@example.com"></div>\n            <div style="display:flex;justify-content:flex-end;margin-top:10px"><button class="btn btn-primary">Save Changes</button></div>\n          </div>',
    '<div style="position:relative;height:140px;border-radius:8px;overflow:hidden;background:var(--bg-soft)">\n            <div style="padding:14px;display:flex;flex-direction:column;gap:10px">\n              <div style="display:flex;gap:8px;align-items:center"><span style="font-size:12px">📄</span><i class="mk-line" style="width:40%"></i></div>\n              <div style="display:flex;gap:8px;align-items:center"><span style="font-size:12px">📄</span><i class="mk-line" style="width:55%"></i></div>\n            </div>\n            <div style="position:absolute;inset:0;background:rgba(29,33,41,.32)"></div>\n            <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:270px;max-width:calc(100% - 40px);background:var(--bg);border-radius:12px;padding:14px 16px;box-shadow:var(--shadow-float)">\n              <div style="font-size:13px;font-weight:600;margin-bottom:10px">Rename File</div>\n              <input class="demo-input" style="width:100%;margin-bottom:12px;border-color:var(--brand);box-shadow:0 0 0 2px color-mix(in srgb, var(--brand) 12%, transparent)" value="homepage-redesign-v2.fig">\n              <div style="display:flex;justify-content:flex-end;gap:8px"><button class="btn btn-outline">Cancel</button><button class="btn btn-primary">OK</button></div>\n            </div>\n          </div>',
  ],
});
