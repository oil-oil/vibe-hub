import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "radio",
  name: "Radio",
  cn: "单选框",
  cat: "表单",
  tagline: "单选框是一组只能选中其中一个选项的表单控件",
  desc: "选择支付方式或可见范围时，可将少量互斥选项直接列出。每组要有清楚的问题说明；选项较多或需要搜索时应改用 {c:select}。",
  quote: "这几个选项只能选一个，选了新的要把旧的取消掉。",
  references: [
    {
      title: "单选类型输入框",
      title_en: '<input type="radio">',
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/radio",
    },
    {
      title: "单选组模式",
      title_en: "Radio Group Pattern",
      source: "WAI-ARIA APG",
      url: "https://www.w3.org/WAI/ARIA/apg/patterns/radio/",
    },
  ],
  demo: '<div class="rg-col">\n        <label class="demo-radio"><input type="radio" name="b2-rd" checked><i></i>公开</label>\n        <label class="demo-radio"><input type="radio" name="b2-rd"><i></i>仅成员可见</label>\n        <label class="demo-radio"><input type="radio" name="b2-rd"><i></i>私密</label>\n      </div>',
  use: [
    {
      t: "<b>少量互斥选项</b>，直接平铺便于比较",
      m: "sel-radio",
    },
    {
      t: "<b>隐私、可见范围</b>这类关键设置",
      m: "sw-three",
    },
    {
      t: "选项<b>需要附带说明</b>：费用、时效写旁边",
      m: "radio-rich",
    },
    {
      t: "<b>支付方式</b>：经典的单选场景",
      m: "radio-pay",
    },
  ],
  dont: [
    {
      t: "选项较多且难以直接比较：使用 {c:select}",
      m: "radio-many",
      bad: true,
    },
    {
      t: "只有一个“<b>同意协议</b>”确认项：使用 {c:checkbox}",
      m: "radio-agree",
      bad: true,
    },
    {
      t: "允许<b>多选</b>：使用 {c:checkbox}",
      m: "radio-multi",
      bad: true,
    },
    {
      t: "需要取消选择时，增加“无”选项或改用{c:checkbox}",
      m: "radio-nocancel",
      bad: true,
    },
  ],
  scenes: ["支付方式选择", "性别选择", "可见范围设置", "配送方式"],
  sceneUI: [
    '<div style="max-width:360px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:12px 14px;box-shadow:var(--shadow-card)">\n          <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px"><b>选择支付方式</b><span style="color:var(--red);font-weight:600">¥ 658.00</span></div>\n          <label class="demo-radio radio-sc-opt" style="border-top:0"><input type="radio" name="r-pay" checked><i></i><span style="flex:1">🟦 支付宝</span><span class="demo-tag blue">推荐</span></label>\n          <label class="demo-radio radio-sc-opt"><input type="radio" name="r-pay"><i></i><span style="flex:1">🟩 微信支付</span><span style="font-size:12px;color:var(--text-3)">零钱 ¥1,204.50</span></label>\n          <label class="demo-radio radio-sc-opt"><input type="radio" name="r-pay"><i></i><span style="flex:1">💳 招商银行储蓄卡 (6688)</span></label>\n        </div>',
    '<div style="max-width:340px;margin:0 auto">\n          <div style="font-size:13px;font-weight:600;margin-bottom:4px">完善个人资料</div>\n          <div class="radio-sc-field" style="border-top:0"><span>姓名</span><input class="demo-input" style="flex:1" value="林小hu"></div>\n          <div class="radio-sc-field"><span>性别</span><label class="demo-radio"><input type="radio" name="r-sex"><i></i>男</label><label class="demo-radio"><input type="radio" name="r-sex" checked><i></i>女</label><label class="demo-radio"><input type="radio" name="r-sex"><i></i>保密</label></div>\n          <div class="radio-sc-field"><span>生日</span><input class="demo-input" style="flex:1" value="1998-06-15"></div>\n        </div>',
    '<div style="max-width:360px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:12px 14px;box-shadow:var(--shadow-card)">\n          <div style="font-size:13px;font-weight:600;margin-bottom:4px">谁可以看这条动态？</div>\n          <label class="demo-radio radio-sc-opt" style="border-top:0"><input type="radio" name="r-vis" checked><i></i><span class="rd">公开<small>所有人可见，可被推荐</small></span></label>\n          <label class="demo-radio radio-sc-opt"><input type="radio" name="r-vis"><i></i><span class="rd">仅好友<small>互相关注的人可见</small></span></label>\n          <label class="demo-radio radio-sc-opt"><input type="radio" name="r-vis"><i></i><span class="rd">私密<small>仅自己可见</small></span></label>\n        </div>',
    '<div style="max-width:360px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:12px 14px;box-shadow:var(--shadow-card)">\n          <div style="font-size:13px;font-weight:600;margin-bottom:4px">配送方式</div>\n          <label class="demo-radio radio-sc-opt" style="border-top:0"><input type="radio" name="r-ship" checked><i></i><span class="rd" style="flex:1">标准配送<small>免费 · 预计 3 天送达</small></span><span style="font-size:12px;color:var(--text-2)">免运费</span></label>\n          <label class="demo-radio radio-sc-opt"><input type="radio" name="r-ship"><i></i><span class="rd" style="flex:1">加急配送<small>明天 18:00 前送达</small></span><span style="font-size:12px;color:var(--red)">+ ¥8</span></label>\n          <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-light);display:flex;justify-content:space-between;font-size:12px;color:var(--text-2)"><span>送至：杭州市西湖区文三路 100 号</span><a style="color:var(--brand)">修改</a></div>\n        </div>',
  ],
  anatomy: {
    demo: '<span class="ap" data-ap="root"><span class="demo-radio"><span class="ap" data-ap="dot"><i class="r-dot on"></i></span><span class="ap" data-ap="label">仅自己可见</span></span></span>',
    parts: [
      {
        key: "root",
        cn: "单选项",
        en: "Radio",
        desc: "整行都能点，不只是圆点",
        desc_en: "Make the whole row clickable, not just the control",
      },
      {
        key: "dot",
        cn: "圆点",
        en: "Dot",
        desc: "选中后实心，同组互斥",
        desc_en:
          "A filled dot marks the selected option; choices in the same group are mutually exclusive",
      },
      {
        key: "label",
        cn: "选项文案",
        en: "Label",
        desc: "说清楚选了意味着什么",
        desc_en: "Make the outcome of each choice clear",
      },
    ],
    demo_en:
      '<span class="ap" data-ap="root"><span class="demo-radio"><span class="ap" data-ap="dot"><i class="r-dot on"></i></span><span class="ap" data-ap="label">Visible only</span></span></span>',
  },
  variants: [
    {
      cn: "默认",
      en: "Default",
      demo: '<label class="demo-radio"><input type="radio" name="b2-vr1" checked><i></i>支付宝</label><label class="demo-radio"><input type="radio" name="b2-vr1"><i></i>微信</label>',
      when: "互斥选项不多时的标准形态",
      when_en: "Use for a small set of mutually exclusive options",
      demo_en:
        '<label class="demo-radio"><input type="radio" name="b2-vr1" checked><i></i>Alipay</label><label class="demo-radio"><input type="radio" name="b2-vr1"><i></i>WeChat</label>',
    },
    {
      cn: "按钮样式",
      en: "Button",
      demo: '<span class="radio-btns"><span class="rb on">按月付</span><span class="rb">按年付</span></span>',
      when: "选项少而短，想要更醒目好点",
      when_en: "For a short list that benefits from a more prominent control",
      demo_en:
        '<span class="radio-btns"><span class="rb on">Pay monthly</span><span class="rb">Pay annually</span></span>',
    },
    {
      cn: "带说明",
      en: "With Desc",
      demo: '<div class="rg-col"><label class="demo-radio"><input type="radio" name="b2-vr2" checked><i></i><span class="rd">标准配送<small>免费 · 约 3 天</small></span></label><label class="demo-radio"><input type="radio" name="b2-vr2"><i></i><span class="rd">加急配送<small>¥8 · 明天到</small></span></label></div>',
      when: "选项要附带费用、时效等解释",
      when_en: "When each option needs supporting details, such as fees or delivery times",
      demo_en:
        '<div class="rg-col"><label class="demo-radio"><input type="radio" name="b2-vr2" checked><i></i><span class="rd">Standard Shipping<small>Free · About 3 days</small></span></label><label class="demo-radio"><input type="radio" name="b2-vr2"><i></i><span class="rd">Expedited shipping<small>¥8 · Arriving tomorrow</small></span></label></div>',
    },
    {
      cn: "禁用",
      en: "Disabled",
      demo: '<label class="demo-radio"><input type="radio" name="b2-vr3" disabled><i></i>不可选</label><label class="demo-radio"><input type="radio" name="b2-vr3" checked disabled><i></i>已选禁用</label>',
      when: "某选项当前不可选但仍需展示",
      when_en: "When an unavailable option still needs to be shown",
      demo_en:
        '<label class="demo-radio"><input type="radio" name="b2-vr3" disabled><i></i>Unavailable</label><label class="demo-radio"><input type="radio" name="b2-vr3" checked disabled><i></i>Checked disabled</label>',
    },
  ],
  lessonPractice: {
    title:
      "预约取货时有 4 个时间段，只能选一个，并希望用户一眼看全后比较。怎样展示这些选项最合适？",
    options: [
      {
        id: "radio-group",
        label: "并排展示一组单选项，选新项会取消旧项",
        correct: true,
        feedback: "少量互斥选项适合直接展示为单选组，用户能同时比较所有时间段。",
      },
      {
        id: "checkbox-group",
        label: "展示一组复选项，提交时再检查是否只选一个",
        correct: false,
        feedback: "复选项表达可以多选，等提交时才纠错会让控件语义和真实规则冲突。",
      },
      {
        id: "compact-select",
        label: "收进下拉选择器，每次展开后查看一个列表",
        correct: false,
        feedback: "下拉可以节省空间，但题目强调少量选项要一眼看全并直接比较。",
      },
    ],
    en: {
      title:
        "Pickup offers four time slots. People must choose one and should compare every option at a glance. What fits best?",
      options: [
        {
          id: "radio-group",
          label: "Show a radio group where a new choice clears the previous one",
          correct: true,
          feedback:
            "A small mutually exclusive set fits a visible radio group, letting people compare every slot.",
        },
        {
          id: "checkbox-group",
          label: "Show checkboxes and reject multiple choices only on submit",
          correct: false,
          feedback:
            "Checkboxes communicate multiple selection, so their meaning would conflict with the actual rule.",
        },
        {
          id: "compact-select",
          label: "Put the slots in a dropdown that opens into a list",
          correct: false,
          feedback:
            "A dropdown saves space, but it works against the stated need to see and compare all four options.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "把 4 个取货时间段做成一组始终可见的单选项，只允许选一个。请验证点击文字也能选择、键盘可以切换，并且选择新时段会取消旧时段。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Show the four pickup slots as one visible radio group with exactly one choice. Verify clicking labels, keyboard changes, and selecting a new slot clearing the previous one.",
    },
  },
  en: {
    quote: "These options should be mutually exclusive—choosing one should clear the last one.",
    tagline: "Choose exactly one option from a small set",
    desc: "Radio buttons show mutually exclusive choices such as payment method or visibility. Give the group a clear question and keep all options visible. If there are many options or users need to search, a {c:select} may work better.",
    scenes: ["Checkout", "Privacy setting", "Shipping choice", "Plan selection"],
    demo: '<div class="rg-col">\n        <label class="demo-radio"><input type="radio" name="b2-rd" checked><i></i>Public</label>\n        <label class="demo-radio"><input type="radio" name="b2-rd"><i></i>Visible to members only</label>\n        <label class="demo-radio"><input type="radio" name="b2-rd"><i></i>Private</label>\n      </div>',
    sceneUI: [
      '<div style="max-width:360px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:12px 14px;box-shadow:var(--shadow-card)">\n          <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px"><b>Select payment method</b><span style="color:var(--red);font-weight:600">¥ 658.00</span></div>\n          <label class="demo-radio radio-sc-opt" style="border-top:0"><input type="radio" name="r-pay" checked><i></i><span style="flex:1">🟦 Alipay</span><span class="demo-tag blue">Recommended</span></label>\n          <label class="demo-radio radio-sc-opt"><input type="radio" name="r-pay"><i></i><span style="flex:1">🟩 WeChat Pay</span><span style="font-size:12px;color:var(--text-3)">Change ¥1,204.50</span></label>\n          <label class="demo-radio radio-sc-opt"><input type="radio" name="r-pay"><i></i><span style="flex:1">💳 China Merchants Bank Deposit Card (6688)</span></label>\n        </div>',
      '<div style="max-width:340px;margin:0 auto">\n          <div style="font-size:13px;font-weight:600;margin-bottom:4px">Complete personal information</div>\n          <div class="radio-sc-field" style="border-top:0"><span>Name</span><input class="demo-input" style="flex:1" value="Alex Chen"></div>\n          <div class="radio-sc-field"><span>Gender</span><label class="demo-radio"><input type="radio" name="r-sex"><i></i>Male</label><label class="demo-radio"><input type="radio" name="r-sex" checked><i></i>Female</label><label class="demo-radio"><input type="radio" name="r-sex"><i></i>Confidential</label></div>\n          <div class="radio-sc-field"><span>Birthday</span><input class="demo-input" style="flex:1" value="1998-06-15"></div>\n        </div>',
      '<div style="max-width:360px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:12px 14px;box-shadow:var(--shadow-card)">\n          <div style="font-size:13px;font-weight:600;margin-bottom:4px">Who can see this update? </div>\n          <label class="demo-radio radio-sc-opt" style="border-top:0"><input type="radio" name="r-vis" checked><i></i><span class="rd">Public<small>Visible to everyone, can be recommended</small></span></label>\n          <label class="demo-radio radio-sc-opt"><input type="radio" name="r-vis"><i></i><span class="rd">Only visible to friends<small>following each other</small></span></label>\n          <label class="demo-radio radio-sc-opt"><input type="radio" name="r-vis"><i></i><span class="rd">Private<small>Visible only</small></span></label>\n        </div>',
      '<div style="max-width:360px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:12px 14px;box-shadow:var(--shadow-card)">\n          <div style="font-size:13px;font-weight:600;margin-bottom:4px">Shipping method</div>\n          <label class="demo-radio radio-sc-opt" style="border-top:0"><input type="radio" name="r-ship" checked><i></i><span class="rd" style="flex:1">Standard shipping<small>Free · Estimated delivery in 3 days</small></span><span style="font-size:12px;color:var(--text-2)">Free shipping</span></label>\n          <label class="demo-radio radio-sc-opt"><input type="radio" name="r-ship"><i></i><span class="rd" style="flex:1">Expedited delivery<small>Delivery before 18:00 tomorrow</small></span><span style="font-size:12px;color:var(--red)">+ ¥8</span></label>\n          <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-light);display:flex;justify-content:space-between;font-size:12px;color:var(--text-2)"><span>Send to: No. 100 Wensan Road, Xihu District, Hangzhou</span><a style="color:var(--brand)">Modify</a></div>\n        </div>',
    ],
    variants: [
      {
        when: "Use for a small set of mutually exclusive options",
        demo: '<label class="demo-radio"><input type="radio" name="b2-vr1" checked><i></i>Alipay</label><label class="demo-radio"><input type="radio" name="b2-vr1"><i></i>WeChat</label>',
      },
      {
        when: "For a short list that benefits from a more prominent control",
        demo: '<span class="radio-btns"><span class="rb on">Pay monthly</span><span class="rb">Pay annually</span></span>',
      },
      {
        when: "When each option needs supporting details, such as fees or delivery times",
        demo: '<div class="rg-col"><label class="demo-radio"><input type="radio" name="b2-vr2" checked><i></i><span class="rd">Standard Shipping<small>Free · About 3 days</small></span></label><label class="demo-radio"><input type="radio" name="b2-vr2"><i></i><span class="rd">Expedited shipping<small>¥8 · Arriving tomorrow</small></span></label></div>',
      },
      {
        when: "When an unavailable option still needs to be shown",
        demo: '<label class="demo-radio"><input type="radio" name="b2-vr3" disabled><i></i>Unavailable</label><label class="demo-radio"><input type="radio" name="b2-vr3" checked disabled><i></i>Checked disabled</label>',
      },
    ],
    use: [
      {
        t: "Payment method",
        m: "sel-radio",
      },
      {
        t: "Visibility level",
        m: "sw-three",
      },
      {
        t: "Delivery speed",
        m: "radio-rich",
      },
      {
        t: "Any short list with one valid answer",
        m: "radio-pay",
      },
    ],
    dont: [
      {
        t: "Use it when several options may be selected",
        m: "radio-many",
        bad: true,
      },
      {
        t: "Hide a long list of choices in a crowded group",
        m: "radio-agree",
        bad: true,
      },
      {
        t: "Use labels that do not explain the difference",
        m: "radio-multi",
        bad: true,
      },
      {
        t: "Offer no way to clear the choice when “none” is valid",
        m: "radio-nocancel",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div style="max-width:360px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:12px 14px;box-shadow:var(--shadow-card)">\n          <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px"><b>Select payment method</b><span style="color:var(--red);font-weight:600">¥ 658.00</span></div>\n          <label class="demo-radio radio-sc-opt" style="border-top:0"><input type="radio" name="r-pay" checked><i></i><span style="flex:1">🟦 Alipay</span><span class="demo-tag blue">Recommended</span></label>\n          <label class="demo-radio radio-sc-opt"><input type="radio" name="r-pay"><i></i><span style="flex:1">🟩 WeChat Pay</span><span style="font-size:12px;color:var(--text-3)">Change ¥1,204.50</span></label>\n          <label class="demo-radio radio-sc-opt"><input type="radio" name="r-pay"><i></i><span style="flex:1">💳 China Merchants Bank Deposit Card (6688)</span></label>\n        </div>',
    '<div style="max-width:340px;margin:0 auto">\n          <div style="font-size:13px;font-weight:600;margin-bottom:4px">Complete personal information</div>\n          <div class="radio-sc-field" style="border-top:0"><span>Name</span><input class="demo-input" style="flex:1" value="Alex Chen"></div>\n          <div class="radio-sc-field"><span>Gender</span><label class="demo-radio"><input type="radio" name="r-sex"><i></i>Male</label><label class="demo-radio"><input type="radio" name="r-sex" checked><i></i>Female</label><label class="demo-radio"><input type="radio" name="r-sex"><i></i>Confidential</label></div>\n          <div class="radio-sc-field"><span>Birthday</span><input class="demo-input" style="flex:1" value="1998-06-15"></div>\n        </div>',
    '<div style="max-width:360px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:12px 14px;box-shadow:var(--shadow-card)">\n          <div style="font-size:13px;font-weight:600;margin-bottom:4px">Who can see this update? </div>\n          <label class="demo-radio radio-sc-opt" style="border-top:0"><input type="radio" name="r-vis" checked><i></i><span class="rd">Public<small>Visible to everyone, can be recommended</small></span></label>\n          <label class="demo-radio radio-sc-opt"><input type="radio" name="r-vis"><i></i><span class="rd">Only visible to friends<small>following each other</small></span></label>\n          <label class="demo-radio radio-sc-opt"><input type="radio" name="r-vis"><i></i><span class="rd">Private<small>Visible only</small></span></label>\n        </div>',
    '<div style="max-width:360px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:12px 14px;box-shadow:var(--shadow-card)">\n          <div style="font-size:13px;font-weight:600;margin-bottom:4px">Shipping method</div>\n          <label class="demo-radio radio-sc-opt" style="border-top:0"><input type="radio" name="r-ship" checked><i></i><span class="rd" style="flex:1">Standard shipping<small>Free · Estimated delivery in 3 days</small></span><span style="font-size:12px;color:var(--text-2)">Free shipping</span></label>\n          <label class="demo-radio radio-sc-opt"><input type="radio" name="r-ship"><i></i><span class="rd" style="flex:1">Expedited delivery<small>Delivery before 18:00 tomorrow</small></span><span style="font-size:12px;color:var(--red)">+ ¥8</span></label>\n          <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-light);display:flex;justify-content:space-between;font-size:12px;color:var(--text-2)"><span>Send to: No. 100 Wensan Road, Xihu District, Hangzhou</span><a style="color:var(--brand)">Modify</a></div>\n        </div>',
  ],
});
