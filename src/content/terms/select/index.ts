import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "select",
  name: "Select",
  cn: "选择器",
  cat: "表单",
  tagline: "选择器是从固定选项列表中选择一个或多个值的表单控件",
  desc: "城市、部门等选项较多且不适合平铺时可收进选择器。只有少量选项时 {c:radio} 更直观；允许用户自定义内容时应使用输入框或 {c:auto-complete}。",
  quote: "选项有几十个，全摆出来太占地方，收起来点一下再挑。",
  references: [
    {
      title: "<select>：HTML 选择元素",
      title_en: "<select>: The HTML Select element",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/select",
    },
    {
      title: "Listbox 列表框模式",
      title_en: "Listbox Pattern",
      source: "WAI-ARIA APG",
      url: "https://www.w3.org/WAI/ARIA/apg/patterns/listbox/",
    },
  ],
  demo: '<span class="custom-select" data-custom-select>\n    <button type="button" class="custom-select-trigger" data-custom-select-trigger\n      aria-haspopup="listbox" aria-expanded="false">\n      <span class="custom-select-value" data-custom-select-value>全部状态</span>\n      <i class="select-arrow" aria-hidden="true"></i>\n    </button>\n    <span class="custom-select-menu" role="listbox">\n      <button type="button" class="custom-select-option on"\n        role="option" aria-selected="true"\n        data-custom-select-option data-value="全部状态">\n        <span>全部状态</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="进行中">\n        <span>进行中</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="已完成">\n        <span>已完成</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="已过期">\n        <span>已过期</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button>\n    </span>\n  </span>',
  demoDetail:
    '<span class="custom-select open" data-custom-select>\n    <button type="button" class="custom-select-trigger" data-custom-select-trigger\n      aria-haspopup="listbox" aria-expanded="true">\n      <span class="custom-select-value" data-custom-select-value>全部状态</span>\n      <i class="select-arrow" aria-hidden="true"></i>\n    </button>\n    <span class="custom-select-menu" role="listbox">\n      <button type="button" class="custom-select-option on"\n        role="option" aria-selected="true"\n        data-custom-select-option data-value="全部状态">\n        <span>全部状态</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="进行中">\n        <span>进行中</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="已完成">\n        <span>已完成</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="已过期">\n        <span>已过期</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button>\n    </span>\n  </span>',
  use: [
    {
      t: "<b>值来自一组固定选项</b>：状态、分类、优先级",
      m: "sel-list",
    },
    {
      t: "<b>选项较多、平铺不便</b>：收进下拉列表",
      m: "sel-many",
    },
    {
      t: "<b>列表页的筛选条件</b>：几个选择器排一排，即选即筛",
      m: "sel-compact",
    },
    {
      t: "<b>选项文案比较长</b>：模板、文件这类带描述的选项",
      m: "sel-long",
    },
  ],
  dont: [
    {
      t: "<b>选项较少且需要直接比较</b>：使用 {c:radio} 平铺展示",
      m: "sel-radio",
    },
    {
      t: "需要<b>选择多个选项</b>：使用 {c:checkbox} 或多选选择器",
      m: "sel-checkbox",
    },
    {
      t: "<b>选项有上下级</b>，如省市区、类目：使用 {c:cascader}",
      m: "sel-cascader",
    },
    {
      t: "允许用户<b>输入新值</b>：使用 {c:auto-complete} 或支持创建的选择器",
      m: "sel-combobox",
    },
  ],
  scenes: ["任务状态筛选", "注册时选城市", "切换语言 / 时区", "报表维度切换"],
  sceneUI: [
    '<div style="max-width:380px;margin:0 auto">\n      <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">\n        <b style="font-size:14px;flex:1">任务列表</b>\n        <input class="demo-input" style="width:110px;padding:6px 10px;font-size:12px" placeholder="搜索任务">\n        <span class="select-box" style="font-size:12px;padding:6px 10px">进行中<i class="select-arrow"></i></span>\n      </div>\n      <div class="select-sc-row" style="border-top:none"><span style="flex:1;font-size:13px;color:var(--text)">官网首页改版</span><span class="demo-tag blue">进行中</span></div>\n      <div class="select-sc-row"><span style="flex:1;font-size:13px;color:var(--text)">支付流程走查</span><span class="demo-tag blue">进行中</span></div>\n      <div class="select-sc-row"><span style="flex:1;font-size:13px;color:var(--text-3)">埋点方案评审</span><span class="demo-tag gray">待开始</span></div>\n    </div>',
    '<div style="max-width:280px;margin:0 auto">\n      <div style="font-size:12px;color:var(--text-2);margin-bottom:5px">所在城市</div>\n      <div class="select-open">\n        <span class="select-box" style="width:100%;justify-content:space-between;font-size:13px;padding:7px 10px">广东 · 深圳<i class="select-arrow"></i></span>\n        <div class="select-panel" style="width:100%;min-width:0">\n          <span class="select-opt on">广东 · 深圳<i class="select-check">✓</i></span>\n          <span class="select-opt">广东 · 广州</span>\n          <span class="select-opt">浙江 · 杭州</span>\n        </div>\n      </div>\n    </div>',
    '<div style="max-width:360px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;box-shadow:var(--shadow-card)">\n      <div class="select-sc-set"><span><b style="display:block;font-size:13px;color:var(--text)">界面语言</b><span style="font-size:12px;color:var(--text-3)">选择界面显示的语言</span></span><span class="select-box" style="font-size:12px;padding:6px 10px">简体中文<i class="select-arrow"></i></span></div>\n      <div class="select-sc-set"><span><b style="display:block;font-size:13px;color:var(--text)">时区</b><span style="font-size:12px;color:var(--text-3)">影响日程和提醒的显示时间</span></span><span class="select-box" style="font-size:12px;padding:6px 10px">UTC+8 北京<i class="select-arrow"></i></span></div>\n    </div>',
    '<div style="max-width:380px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:12px 14px;box-shadow:var(--shadow-card)">\n      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">\n        <b style="font-size:13px">访问量趋势</b>\n        <span class="select-box" style="font-size:12px;padding:5px 9px">按周<i class="select-arrow"></i></span>\n      </div>\n      <div class="select-sc-chart"><i style="height:45%"></i><i style="height:70%"></i><i style="height:38%"></i><i class="on" style="height:88%"></i><i style="height:60%"></i><i style="height:74%"></i></div>\n      <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-3);margin-top:4px"><span>W26</span><span>W27</span><span>W28</span><span>W29</span><span>W30</span><span>W31</span></div>\n    </div>',
  ],
  anatomy: {
    demo: '<span class="ap" data-ap="trigger"><span class="select-box"><span class="ap" data-ap="label">全部状态</span><span class="ap" data-ap="caret"><i class="select-arrow"></i></span></span></span><span class="ap" data-ap="panel"><span class="select-panel"><span class="select-opt">进行中</span><span class="ap" data-ap="option"><span class="select-opt on">全部状态<i class="select-check">✓</i></span></span></span></span>',
    parts: [
      {
        key: "trigger",
        cn: "触发框",
        en: "Trigger",
        desc: "平时收起来的样子，显示当前选中值",
        desc_en: "Its resting state — shows the currently selected value",
      },
      {
        key: "label",
        cn: "选中文案",
        en: "Selected Label",
        desc: "告诉用户现在选的是什么",
        desc_en: "Tells the user what's selected right now",
      },
      {
        key: "caret",
        cn: "下拉箭头",
        en: "Caret",
        desc: "表示内容可以展开，图标可随展开状态变化",
        desc_en: "Signals that the control can expand and its appearance changes when open",
      },
      {
        key: "panel",
        cn: "下拉面板",
        en: "Dropdown",
        desc: "显示所有选项的浮层，可以搜索和分组",
        desc_en: "The overlay that holds all options — it can be searchable and grouped",
      },
      {
        key: "option",
        cn: "选项",
        en: "Option",
        desc: "悬停高亮，选中项带对勾",
        desc_en: "Highlights on hover; the selected one gets a checkmark",
      },
    ],
    demo_en:
      '<span class="ap" data-ap="trigger"><span class="select-box"><span class="ap" data-ap="label">All status</span><span class="ap" data-ap="caret"><i class="select-arrow"></i></span></span></span><span class="ap" data-ap="panel"><span class="select-panel"><span class="select-opt">In progress</span><span class="ap" data-ap="option"><span class="select-opt on">All status<i class="select-check">✓</i></span></span></span></span>',
  },
  variants: [
    {
      cn: "基础单选",
      en: "Default",
      demo: '<span class="custom-select" data-custom-select>\n    <button type="button" class="custom-select-trigger" data-custom-select-trigger\n      aria-haspopup="listbox" aria-expanded="false">\n      <span class="custom-select-value" data-custom-select-value>全部状态</span>\n      <i class="select-arrow" aria-hidden="true"></i>\n    </button>\n    <span class="custom-select-menu" role="listbox">\n      <button type="button" class="custom-select-option on"\n        role="option" aria-selected="true"\n        data-custom-select-option data-value="全部状态">\n        <span>全部状态</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="进行中">\n        <span>进行中</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button>\n    </span>\n  </span>',
      when: "选项固定、只选一个时的默认形态",
      when_en: "The default shape when options are fixed and only one gets picked",
      demo_en:
        '<span class="custom-select" data-custom-select>\n    <button type="button" class="custom-select-trigger" data-custom-select-trigger\n      aria-haspopup="listbox" aria-expanded="false">\n      <span class="custom-select-value" data-custom-select-value>All Status</span>\n      <i class="select-arrow" aria-hidden="true"></i>\n    </button>\n    <span class="custom-select-menu" role="listbox">\n      <button type="button" class="custom-select-option on"\n        role="option" aria-selected="true"\n        data-custom-select-option data-value="All Status">\n        <span>All Status</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="In Progress">\n        <span>In Progress</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button>\n    </span>\n  </span>',
    },
    {
      cn: "多选",
      en: "Multiple",
      demo: '<div class="select-box"><span class="demo-tag blue">前端</span><span class="demo-tag blue">后端</span><i class="select-arrow"></i></div>',
      when: "选项偏多又要同时选好几个时用",
      when_en: "For picking several at once from a longer list",
      demo_en:
        '<div class="select-box"><span class="demo-tag blue">Frontend</span><span class="demo-tag blue">Backend</span><i class="select-arrow"></i></div>',
    },
    {
      cn: "可搜索",
      en: "Searchable",
      demo: '<div class="select-open"><div class="select-box"><span style="color:var(--text-3)">🔍</span>深圳<i class="select-arrow"></i></div><div class="select-panel" style="min-width:140px"><span class="select-opt on">深圳</span><span class="select-opt">上海</span></div></div>',
      when: "选项较多时，可通过输入定位目标选项",
      when_en: "With dozens of options, typing finds the target fast",
      demo_en:
        '<div class="select-open"><div class="select-box"><span style="color:var(--text-3)">🔍</span>Shenzhen<i class="select-arrow"></i></div><div class="select-panel" style="min-width:140px"><span class="select-opt on">Shenzhen</span><span class="select-opt">Shanghai</span></div></div>',
    },
    {
      cn: "可清空",
      en: "Clearable",
      demo: '<div class="select-box">进行中<i class="select-clear">✕</i><i class="select-arrow"></i></div>',
      when: "筛选条件可选时，允许用户恢复为未选择状态",
      when_en: "When the filter is optional — one click back to nothing selected",
      demo_en:
        '<div class="select-box">In Progress<i class="select-clear">✕</i><i class="select-arrow"></i></div>',
    },
    {
      cn: "禁用",
      en: "Disabled",
      demo: '<div class="select-box dis">全部状态<i class="select-arrow"></i></div>',
      when: "条件不满足时暂时禁用，防止误选",
      when_en: "Temporarily locked until conditions are met, preventing misclicks",
      demo_en: '<div class="select-box dis">All Status<i class="select-arrow"></i></div>',
    },
  ],
  en: {
    tagline: "Choose one value from a collapsed list",
    desc: "Use a select when answers come from a fixed list but do not need to stay visible all the time. A few options are clearer as {c:radio} buttons. If users may type their own answer, use an input or {c:auto-complete}.",
    use: [
      {
        t: "Country or region",
        m: "sel-list",
      },
      {
        t: "Role or status",
        m: "sel-many",
      },
      {
        t: "A medium-sized fixed list",
        m: "sel-compact",
      },
      {
        t: "A compact choice inside a form",
        m: "sel-long",
      },
    ],
    dont: [
      {
        t: "Hide two or three simple choices in a dropdown",
        m: "sel-radio",
      },
      {
        t: "Use it when users need to compare long descriptions",
        m: "sel-checkbox",
      },
      {
        t: "Allow a value outside the list without making that clear",
        m: "sel-cascader",
      },
      {
        t: "Leave the selected value ambiguous after the menu closes",
        m: "sel-combobox",
      },
    ],
    scenes: ["Country picker", "Role setting", "Status filter", "Form option"],
    demo: '<span class="custom-select" data-custom-select>\n    <button type="button" class="custom-select-trigger" data-custom-select-trigger\n      aria-haspopup="listbox" aria-expanded="false">\n      <span class="custom-select-value" data-custom-select-value>All Status</span>\n      <i class="select-arrow" aria-hidden="true"></i>\n    </button>\n    <span class="custom-select-menu" role="listbox">\n      <button type="button" class="custom-select-option on"\n        role="option" aria-selected="true"\n        data-custom-select-option data-value="All Status">\n        <span>All Status</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="In Progress">\n        <span>In Progress</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="Completed">\n        <span>Completed</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="Expired">\n        <span>Expired</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button>\n    </span>\n  </span>',
    demoDetail:
      '<span class="custom-select open" data-custom-select>\n    <button type="button" class="custom-select-trigger" data-custom-select-trigger\n      aria-haspopup="listbox" aria-expanded="true">\n      <span class="custom-select-value" data-custom-select-value>All Status</span>\n      <i class="select-arrow" aria-hidden="true"></i>\n    </button>\n    <span class="custom-select-menu" role="listbox">\n      <button type="button" class="custom-select-option on"\n        role="option" aria-selected="true"\n        data-custom-select-option data-value="All Status">\n        <span>All Status</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="In Progress">\n        <span>In Progress</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="Completed">\n        <span>Completed</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button><button type="button" class="custom-select-option"\n        role="option" aria-selected="false"\n        data-custom-select-option data-value="Expired">\n        <span>Expired</span><i class="custom-select-check" aria-hidden="true">✓</i>\n      </button>\n    </span>\n  </span>',
    sceneUI: [
      '<div style="max-width:380px;margin:0 auto">\n        <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">\n          <b style="font-size:14px;flex:1">Task List</b>\n          <input class="demo-input" style="width:110px;padding:6px 10px;font-size:12px" placeholder="Search tasks">\n          <span class="select-box" style="font-size:12px;padding:6px 10px">In Progress<i class="select-arrow"></i></span>\n        </div>\n        <div class="select-sc-row" style="border-top:none"><span style="flex:1;font-size:13px;color:var(--text)">Homepage Redesign</span><span class="demo-tag blue">In Progress</span></div>\n        <div class="select-sc-row"><span style="flex:1;font-size:13px;color:var(--text)">Payment Flow Review</span><span class="demo-tag blue">In Progress</span></div>\n        <div class="select-sc-row"><span style="flex:1;font-size:13px;color:var(--text-3)">Tracking Plan Review</span><span class="demo-tag gray">Not Started</span></div>\n      </div>',
      '<div style="max-width:280px;margin:0 auto">\n        <div style="font-size:12px;color:var(--text-2);margin-bottom:5px">City</div>\n        <div class="select-open">\n          <span class="select-box" style="width:100%;justify-content:space-between;font-size:13px;padding:7px 10px">Guangdong · Shenzhen<i class="select-arrow"></i></span>\n          <div class="select-panel" style="width:100%;min-width:0">\n            <span class="select-opt on">Guangdong · Shenzhen<i class="select-check">✓</i></span>\n            <span class="select-opt">Guangdong · Guangzhou</span>\n            <span class="select-opt">Zhejiang · Hangzhou</span>\n          </div>\n        </div>\n      </div>',
      '<div style="max-width:360px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;box-shadow:var(--shadow-card)">\n        <div class="select-sc-set"><span><b style="display:block;font-size:13px;color:var(--text)">Interface Language</b><span style="font-size:12px;color:var(--text-3)">The language shown across the interface</span></span><span class="select-box" style="font-size:12px;padding:6px 10px">English<i class="select-arrow"></i></span></div>\n        <div class="select-sc-set"><span><b style="display:block;font-size:13px;color:var(--text)">Time Zone</b><span style="font-size:12px;color:var(--text-3)">Affects how events and reminders show time</span></span><span class="select-box" style="font-size:12px;padding:6px 10px">UTC+8 Beijing<i class="select-arrow"></i></span></div>\n      </div>',
      '<div style="max-width:380px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:12px 14px;box-shadow:var(--shadow-card)">\n        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">\n          <b style="font-size:13px">Traffic Trend</b>\n          <span class="select-box" style="font-size:12px;padding:5px 9px">Weekly<i class="select-arrow"></i></span>\n        </div>\n        <div class="select-sc-chart"><i style="height:45%"></i><i style="height:70%"></i><i style="height:38%"></i><i class="on" style="height:88%"></i><i style="height:60%"></i><i style="height:74%"></i></div>\n        <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-3);margin-top:4px"><span>W26</span><span>W27</span><span>W28</span><span>W29</span><span>W30</span><span>W31</span></div>\n      </div>',
    ],
    quote:
      "There are too many choices to show all at once. Put them in a dropdown people can open and pick from.",
    distinctions: [
      {
        targetId: "dropdown",
        label: "Dropdown menu",
        text: "{c:select} chooses a form value. {c:dropdown} opens actions or navigation, such as Rename, Export, or Delete.",
      },
      {
        targetId: "auto-complete",
        label: "Autocomplete",
        text: "{c:select} chooses only from a fixed list. {c:auto-complete} offers suggestions while someone types and may or may not permit a custom value.",
      },
    ],
  },
  aliases: ["下拉选择框", "Select Box"],
  distinctions: [
    {
      targetId: "dropdown",
      label: "下拉菜单",
      text: "{c:select} 用来选择一个表单值；{c:dropdown} 展开的是操作或导航，例如重命名、导出和删除。",
    },
    {
      targetId: "auto-complete",
      label: "自动完成",
      text: "{c:select} 只能从固定选项中选择；{c:auto-complete} 会随着输入给出建议，是否允许填写自定义内容要另外说明。",
    },
  ],
  sceneUI_en: [
    '<div style="max-width:380px;margin:0 auto">\n        <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">\n          <b style="font-size:14px;flex:1">Task List</b>\n          <input class="demo-input" style="width:110px;padding:6px 10px;font-size:12px" placeholder="Search tasks">\n          <span class="select-box" style="font-size:12px;padding:6px 10px">In Progress<i class="select-arrow"></i></span>\n        </div>\n        <div class="select-sc-row" style="border-top:none"><span style="flex:1;font-size:13px;color:var(--text)">Homepage Redesign</span><span class="demo-tag blue">In Progress</span></div>\n        <div class="select-sc-row"><span style="flex:1;font-size:13px;color:var(--text)">Payment Flow Review</span><span class="demo-tag blue">In Progress</span></div>\n        <div class="select-sc-row"><span style="flex:1;font-size:13px;color:var(--text-3)">Tracking Plan Review</span><span class="demo-tag gray">Not Started</span></div>\n      </div>',
    '<div style="max-width:280px;margin:0 auto">\n        <div style="font-size:12px;color:var(--text-2);margin-bottom:5px">City</div>\n        <div class="select-open">\n          <span class="select-box" style="width:100%;justify-content:space-between;font-size:13px;padding:7px 10px">Guangdong · Shenzhen<i class="select-arrow"></i></span>\n          <div class="select-panel" style="width:100%;min-width:0">\n            <span class="select-opt on">Guangdong · Shenzhen<i class="select-check">✓</i></span>\n            <span class="select-opt">Guangdong · Guangzhou</span>\n            <span class="select-opt">Zhejiang · Hangzhou</span>\n          </div>\n        </div>\n      </div>',
    '<div style="max-width:360px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;box-shadow:var(--shadow-card)">\n        <div class="select-sc-set"><span><b style="display:block;font-size:13px;color:var(--text)">Interface Language</b><span style="font-size:12px;color:var(--text-3)">The language shown across the interface</span></span><span class="select-box" style="font-size:12px;padding:6px 10px">English<i class="select-arrow"></i></span></div>\n        <div class="select-sc-set"><span><b style="display:block;font-size:13px;color:var(--text)">Time Zone</b><span style="font-size:12px;color:var(--text-3)">Affects how events and reminders show time</span></span><span class="select-box" style="font-size:12px;padding:6px 10px">UTC+8 Beijing<i class="select-arrow"></i></span></div>\n      </div>',
    '<div style="max-width:380px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:12px 14px;box-shadow:var(--shadow-card)">\n        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">\n          <b style="font-size:13px">Traffic Trend</b>\n          <span class="select-box" style="font-size:12px;padding:5px 9px">Weekly<i class="select-arrow"></i></span>\n        </div>\n        <div class="select-sc-chart"><i style="height:45%"></i><i style="height:70%"></i><i style="height:38%"></i><i class="on" style="height:88%"></i><i style="height:60%"></i><i style="height:74%"></i></div>\n        <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-3);margin-top:4px"><span>W26</span><span>W27</span><span>W28</span><span>W29</span><span>W30</span><span>W31</span></div>\n      </div>',
  ],
  lessonPractice: {
    title: "用户需要从 4 个固定时区中选择一个。哪种选择方式最合适？",
    options: [
      {
        id: "select",
        label: "放进下拉选择框，并显示当前选中的时区",
        correct: true,
        feedback: "对。固定选项里只选一个时，选择器能节省空间并清楚表达当前值。",
      },
      {
        id: "free-text",
        label: "使用带格式提示的输入框，让用户填写 UTC+8 之类的值",
        correct: false,
        feedback: "自由文本容易产生无效或不一致的值。",
      },
      {
        id: "four-buttons",
        label: "使用可搜索的下拉框，并允许创建列表外的新时区",
        correct: false,
        feedback:
          "只有四个固定值时，不需要搜索和创建新值；额外能力会让用户误以为可以保存系统不支持的时区。",
      },
    ],
    en: {
      title:
        "A form lets people choose one of four fixed, exclusive time zones. Which control fits?",
      options: [
        {
          id: "select",
          label: "Use a Select and show the current time zone",
          correct: true,
          feedback:
            "Correct. A selector saves space and clearly represents the current value for one option from a fixed set.",
        },
        {
          id: "free-text",
          label: "Use unrestricted text so people type a time zone",
          correct: false,
          feedback: "Free text easily creates invalid or inconsistent values.",
        },
        {
          id: "four-buttons",
          label: "Make the four peer values submit buttons",
          correct: false,
          feedback:
            "These are mutually exclusive values for one field, not four immediate actions.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把时区字段改成固定选项的 Select，保留当前值并为每个选项提供清楚名称。键盘选择一个新时区后保存，再刷新确认显示和已保存值一致。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Change the time-zone field to a Select with fixed options, retaining the current value and clear names. Choose a new value by keyboard, save, then refresh and confirm display and stored value match.",
    },
  },
});
