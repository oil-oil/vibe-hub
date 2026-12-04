import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "segmented",
  name: "Segmented",
  cn: "分段控件",
  cat: "内容展示",
  tagline: "把少量选项并排放在一起，点一下就切换当前查看方式",
  desc: "例如在任务页点击“列表 / 看板 / 日历”，同一批任务会换一种展示方式。它不负责前往另一个页面；选项很多时也不适合全部塞进这里。",
  quote: "就两三个选项并排，点哪个选哪个，像 iPhone 那种切换条。",
  references: [
    {
      title: "分段控件",
      title_en: "Segmented controls",
      source: "Apple HIG",
      url: "https://developer.apple.com/design/human-interface-guidelines/segmented-controls",
    },
  ],
  demo: '<div class="seg-live"><input type="radio" name="segl" id="segl1" checked><input type="radio" name="segl" id="segl2"><input type="radio" name="segl" id="segl3"><div class="seg-ctl-live"><span class="seg-thumb"></span><label for="segl1">列表</label><label for="segl2">看板</label><label for="segl3">日历</label></div><div class="seg-rows"><i style="width:100%"></i><i style="width:72%"></i></div></div>',
  demoDetail:
    '<div class="seg-live"><input type="radio" name="segl" id="segl1" checked><input type="radio" name="segl" id="segl2"><input type="radio" name="segl" id="segl3"><div class="seg-ctl-live"><span class="seg-thumb"></span><label for="segl1">列表</label><label for="segl2">看板</label><label for="segl3">日历</label></div><div class="seg-panes"><div class="seg-pane p1"><div class="seg-rows"><i style="width:100%"></i><i style="width:72%"></i><i style="width:88%"></i></div></div><div class="seg-pane p2 seg-kanban"><div class="seg-kan-col"><i></i><i></i><i></i></div><div class="seg-kan-col"><i></i><i></i></div><div class="seg-kan-col"><i></i><i></i><i></i></div></div><div class="seg-pane p3"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="today"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div></div>',
  use: [
    {
      t: "<b>少量互斥选项</b>，点选后立即生效：列表 / 看板 / 日历",
      m: "segmented-view",
    },
    {
      t: "只换<b>展示方式</b>不换内容：预览 / 源码",
      m: "segmented-mode",
    },
    {
      t: "选项文案<b>简短明确</b>：日 / 周 / 月",
      m: "segmented-few",
    },
    {
      t: "工具栏上做<b>即时筛选</b>：今天 / 本周 / 本月",
      m: "segmented-filter",
    },
  ],
  dont: [
    {
      t: "切换整组平级页面内容时，应使用 {c:tabs}",
      m: "tabs-detail",
      bad: true,
    },
    {
      t: "选项较多或文案较长时，使用 {c:select} 更容易浏览",
      m: "segmented-many",
      bad: true,
    },
    {
      t: "表单中选择一个值并在提交后生效时，通常使用 {c:radio}",
      m: "segmented-form",
      bad: true,
    },
    {
      t: "表达功能开关时使用{c:switch}；切换视图才使用分段控件",
      m: "segmented-two",
      bad: true,
    },
  ],
  scenes: ["列表 / 看板视图切换", "图表类型切换", "日 / 周 / 月粒度切换", "预览 / 源码切换"],
  sceneUI: [
    '<div style="max-width:460px;margin:0 auto">\n      <div style="display:flex;align-items:center;margin-bottom:12px"><b style="font-size:14px;flex:1">迭代任务</b><span class="seg-sc"><span>列表</span><span class="on">看板</span><span>日历</span></span></div>\n      <div style="display:flex;gap:8px">\n        <div style="flex:1;background:var(--bg-soft);border-radius:8px;padding:8px"><div style="font-size:12px;color:var(--text-3);margin-bottom:6px">待办 · 2</div><div style="background:var(--bg);border:1px solid var(--border-light);border-radius:6px;padding:6px 8px;font-size:12px;margin-bottom:6px">登录页 UI 走查</div><div style="background:var(--bg);border:1px solid var(--border-light);border-radius:6px;padding:6px 8px;font-size:12px">接口联调</div></div>\n        <div style="flex:1;background:var(--bg-soft);border-radius:8px;padding:8px"><div style="font-size:12px;color:var(--text-3);margin-bottom:6px">进行中 · 1</div><div style="background:var(--bg);border:1px solid var(--border-light);border-radius:6px;padding:6px 8px;font-size:12px">看板拖拽排序</div></div>\n        <div style="flex:1;background:var(--bg-soft);border-radius:8px;padding:8px"><div style="font-size:12px;color:var(--text-3);margin-bottom:6px">已完成 · 5</div><div style="background:var(--bg);border:1px solid var(--border-light);border-radius:6px;padding:6px 8px;font-size:12px;color:var(--text-3);text-decoration:line-through">需求评审</div></div>\n      </div>\n    </div>',
    '<div style="max-width:420px;margin:0 auto;border:1px solid var(--border-light);border-radius:10px;padding:14px 16px">\n      <div style="display:flex;align-items:center;margin-bottom:12px"><b style="font-size:13px;flex:1">访问趋势</b><span class="seg-sc"><span>折线</span><span class="on">柱状</span><span>饼图</span></span></div>\n      <div style="display:flex;align-items:flex-end;gap:8px;height:64px;padding:0 4px">\n        <i style="flex:1;height:42%;background:var(--brand);opacity:.45;border-radius:3px 3px 0 0"></i>\n        <i style="flex:1;height:68%;background:var(--brand);opacity:.6;border-radius:3px 3px 0 0"></i>\n        <i style="flex:1;height:55%;background:var(--brand);opacity:.55;border-radius:3px 3px 0 0"></i>\n        <i style="flex:1;height:84%;background:var(--brand);border-radius:3px 3px 0 0"></i>\n        <i style="flex:1;height:96%;background:var(--brand);border-radius:3px 3px 0 0"></i>\n        <i style="flex:1;height:60%;background:var(--brand);opacity:.6;border-radius:3px 3px 0 0"></i>\n        <i style="flex:1;height:74%;background:var(--brand);opacity:.8;border-radius:3px 3px 0 0"></i>\n      </div>\n      <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-3);margin-top:4px;padding:0 4px"><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span><span>日</span></div>\n    </div>',
    '<div style="max-width:440px;margin:0 auto">\n      <div style="display:flex;align-items:center;margin-bottom:12px"><b style="font-size:14px;flex:1">数据中心</b><span class="seg-sc"><span>日</span><span class="on">周</span><span>月</span></span></div>\n      <div style="display:flex;gap:10px">\n        <div style="flex:1;border:1px solid var(--border-light);border-radius:8px;padding:10px 12px"><div style="font-size:12px;color:var(--text-3)">本周活跃用户</div><div style="font-size:18px;font-weight:600;margin-top:2px">2,318</div></div>\n        <div style="flex:1;border:1px solid var(--border-light);border-radius:8px;padding:10px 12px"><div style="font-size:12px;color:var(--text-3)">本周订单</div><div style="font-size:18px;font-weight:600;margin-top:2px">486</div></div>\n        <div style="flex:1;border:1px solid var(--border-light);border-radius:8px;padding:10px 12px"><div style="font-size:12px;color:var(--text-3)">本周营收</div><div style="font-size:18px;font-weight:600;margin-top:2px">¥3.6万</div></div>\n      </div>\n    </div>',
    '<div style="max-width:440px;margin:0 auto;border:1px solid var(--border-light);border-radius:10px;overflow:hidden">\n      <div style="display:flex;align-items:center;padding:8px 12px;border-bottom:1px solid var(--border-light);background:var(--bg-soft)"><span style="font-size:12px;color:var(--text-2);flex:1">README.md</span><span class="seg-sc"><span>预览</span><span class="on">源码</span></span></div>\n      <div style="padding:10px 14px;font-family:monospace;font-size:12px;line-height:2;color:var(--text-2)">\n        <div><span style="color:var(--text-3)">1</span>&nbsp;&nbsp;<b style="color:var(--brand)"># vibe-ui-guide</b></div>\n        <div><span style="color:var(--text-3)">2</span>&nbsp;&nbsp;前端入门组件图鉴</div>\n        <div><span style="color:var(--text-3)">3</span>&nbsp;&nbsp;<span style="color:var(--green)">- 每个组件配真实界面截图</span></div>\n        <div><span style="color:var(--text-3)">4</span>&nbsp;&nbsp;<span style="color:var(--green)">- 讲清什么时候用、什么时候别用</span></div>\n      </div>\n    </div>',
  ],
  anatomy: {
    demo: '<span class="ap" data-ap="root"><span class="seg-ctl"><span class="ap" data-ap="thumb"><span class="seg-opt on">列表</span></span><span class="ap" data-ap="item"><span class="seg-opt">看板</span></span><span class="seg-opt">日历</span></span></span>',
    parts: [
      {
        key: "root",
        cn: "分段控件",
        en: "Segmented",
        desc: "整体容器，灰底圆角",
        desc_en: "The overall container, with a rounded gray background",
      },
      {
        key: "thumb",
        cn: "选中项",
        en: "Active",
        desc: "白底高亮，表示当前值",
        desc_en: "The white highlight that indicates the current value",
      },
      {
        key: "item",
        cn: "分段项",
        en: "Segment",
        desc: "其余可选值，点了就换",
        desc_en: "The remaining options; users can select them with a click.",
      },
    ],
    demo_en:
      '<span class="ap" data-ap="root"><span class="seg-ctl"><span class="ap" data-ap="thumb"><span class="seg-opt on">List</span></span><span class="ap" data-ap="item"><span class="seg-opt">Kanban</span></span><span class="seg-opt">Calendar</span></span></span>',
  },
  variants: [
    {
      cn: "默认",
      en: "Default",
      demo: '<span class="seg-ctl"><span class="seg-opt on">列表</span><span class="seg-opt">看板</span><span class="seg-opt">日历</span></span>',
      when: "少量并列视图需要在原位置快速切换时",
      when_en:
        "When a small number of side-by-side views need to be quickly switched at the original position",
      demo_en:
        '<span class="seg-ctl"><span class="seg-opt on">List</span><span class="seg-opt">Kanban</span><span class="seg-opt">Calendar</span></span>',
    },
    {
      cn: "带图标",
      en: "Icon",
      demo: '<span class="seg-ctl"><span class="seg-opt on">☰ 列表</span><span class="seg-opt">▦ 看板</span><span class="seg-opt">📅 日历</span></span>',
      when: "文案太抽象时，加图标一眼认出",
      when_en: "When labels are too abstract on their own, add icons to help users recognize them",
      demo_en:
        '<span class="seg-ctl"><span class="seg-opt on">☰ List</span><span class="seg-opt">▦ Board</span><span class="seg-opt">📅 Calendar</span></span>',
    },
    {
      cn: "小尺寸",
      en: "Small",
      demo: '<span class="seg-ctl sm"><span class="seg-opt on">日</span><span class="seg-opt">周</span><span class="seg-opt">月</span></span>',
      when: "空间紧张的工具栏里用",
      when_en: "For use in toolbars where space is tight",
      demo_en:
        '<span class="seg-ctl sm"><span class="seg-opt on">Day</span><span class="seg-opt">Week</span><span class="seg-opt">Month</span></span>',
    },
  ],
  aliases: ["分段选择器", "Segmented Control"],
  distinctions: [
    {
      targetId: "button",
      label: "按钮 / 按钮组",
      text: "{c:segmented} 是一组互斥选项，选中一个就会取消另一个；{c:button}或按钮组（Button Group）只是执行动作，多个按钮之间不代表互斥选项。",
    },
  ],
  lessonPractice: {
    title: "文件列表要在“列表视图”和“网格视图”间即时切换，控件放在工具栏里。哪种控件最合适？",
    options: [
      {
        id: "view-segmented",
        label: "使用两段式选择器，并持续高亮当前视图",
        correct: true,
        feedback: "两个选项短、互斥且切换同一份内容的显示方式，适合紧凑的分段选择器。",
      },
      {
        id: "content-tabs",
        label: "使用页签，把两种视图当成两个内容页面",
        correct: false,
        feedback: "这里没有两个独立内容区，只是在改变同一批文件的显示模式。",
      },
      {
        id: "view-switch",
        label: "使用一个开关，用开启和关闭代表两种视图",
        correct: false,
        feedback: "列表和网格是并列命名的模式，不是某个功能的开启与关闭状态。",
      },
    ],
    en: {
      title:
        "A file toolbar needs an immediate choice between List view and Grid view. What control fits best?",
      options: [
        {
          id: "view-segmented",
          label: "Use a two-part segmented control that keeps the current view highlighted",
          correct: true,
          feedback:
            "The choices are short, mutually exclusive display modes for the same content, which fits a segmented control.",
        },
        {
          id: "content-tabs",
          label: "Use tabs and treat the views as two content pages",
          correct: false,
          feedback:
            "There are no separate content sections here; only the presentation of the same files changes.",
        },
        {
          id: "view-switch",
          label: "Use one switch where on and off stand for the two views",
          correct: false,
          feedback:
            "List and Grid are named peer modes, not the enabled and disabled states of one setting.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "在文件工具栏加入“列表 / 网格”分段选择器，切换时只改变同一批文件的显示方式，并持续高亮当前模式。请验证键盘操作和刷新后的默认状态。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add a List/Grid segmented control to the file toolbar. Change only how the same files are displayed, keep the current mode highlighted, and test keyboard use and the default after refresh.",
    },
  },
  en: {
    quote:
      "Put two or three choices side by side so people can tap one to switch, like the iPhone control.",
    tagline: "Switch quickly between a few short, exclusive modes",
    desc: "A segmented control keeps several short options visible together. It often changes a view, sort order, or time range and usually does not navigate to a new page. If options are numerous or their labels are long, choose another control.",
    scenes: ["View switcher", "Time-range filter", "Sort control", "Editor mode"],
    demo: '<div class="seg-live"><input type="radio" name="segl" id="segl1" checked><input type="radio" name="segl" id="segl2"><input type="radio" name="segl" id="segl3"><div class="seg-ctl-live"><span class="seg-thumb"></span><label for="segl1">Events</label><label for="segl2">Kanban</label><label for="segl3">Calendar</label></div><div class="seg-rows"><i style="width:100%"></i><i style="width:72%"></i></div></div>',
    demoDetail:
      '<div class="seg-live"><input type="radio" name="segl" id="segl1" checked><input type="radio" name="segl" id="segl2"><input type="radio" name="segl" id="segl3"><div class="seg-ctl-live"><span class="seg-thumb"></span><label for="segl1">Events</label><label for="segl2">Kanban</label><label for="segl3">Calendar</label></div><div class="seg-panes"><div class="seg-pane p1"><div class="seg-rows"><i style="width:100%"></i><i style="width:72%"></i><i style="width:88%"></i></div></div><div class="seg-pane p2 seg-kanban"><div class="seg-kan-col"><i></i><i></i><i></i></div><div class="seg-kan-col"><i></i><i></i></div><div class="seg-kan-col"><i></i><i></i><i></i></div></div><div class="seg-pane p3"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="today"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div></div>',
    sceneUI: [
      '<div style="max-width:460px;margin:0 auto">\n      <div style="display:flex;align-items:center;margin-bottom:12px"><b style="font-size:14px;flex:1">Iterative tasks</b><span class="seg-sc"><span>Events</span><span class="on">Kanban</span><span>Calendar</span></span></div>\n      <div style="display:flex;gap:8px">\n        <div style="flex:1;background:var(--bg-soft);border-radius:8px;padding:8px"><div style="font-size:12px;color:var(--text-3);margin-bottom:6px">To-do · 2</div><div style="background:var(--bg);border:1px solid var(--border-light);border-radius:6px;padding:6px 8px;font-size:12px;margin-bottom:6px">Login page UI walkthrough</div><div style="background:var(--bg);border:1px solid var(--border-light);border-radius:6px;padding:6px 8px;font-size:12px">Integration testing</div></div>\n        <div style="flex:1;background:var(--bg-soft);border-radius:8px;padding:8px"><div style="font-size:12px;color:var(--text-3);margin-bottom:6px">In progress · 1</div><div style="background:var(--bg);border:1px solid var(--border-light);border-radius:6px;padding:6px 8px;font-size:12px">Kanban drag and drop sorting</div></div>\n        <div style="flex:1;background:var(--bg-soft);border-radius:8px;padding:8px"><div style="font-size:12px;color:var(--text-3);margin-bottom:6px">Complete · 5</div><div style="background:var(--bg);border:1px solid var(--border-light);border-radius:6px;padding:6px 8px;font-size:12px;color:var(--text-3);text-decoration:line-through">Requirements Review</div></div>\n      </div>\n    </div>',
      '<div style="max-width:420px;margin:0 auto;border:1px solid var(--border-light);border-radius:10px;padding:14px 16px">\n      <div style="display:flex;align-items:center;margin-bottom:12px"><b style="font-size:13px;flex:1">Visit trend</b><span class="seg-sc"><span>Polyline</span><span class="on">Column</span><span>Pie chart</span></span></div>\n      <div style="display:flex;align-items:flex-end;gap:8px;height:64px;padding:0 4px">\n        <i style="flex:1;height:42%;background:var(--brand);opacity:.45;border-radius:3px 3px 0 0"></i>\n        <i style="flex:1;height:68%;background:var(--brand);opacity:.6;border-radius:3px 3px 0 0"></i>\n        <i style="flex:1;height:55%;background:var(--brand);opacity:.55;border-radius:3px 3px 0 0"></i>\n        <i style="flex:1;height:84%;background:var(--brand);border-radius:3px 3px 0 0"></i>\n        <i style="flex:1;height:96%;background:var(--brand);border-radius:3px 3px 0 0"></i>\n        <i style="flex:1;height:60%;background:var(--brand);opacity:.6;border-radius:3px 3px 0 0"></i>\n        <i style="flex:1;height:74%;background:var(--brand);opacity:.8;border-radius:3px 3px 0 0"></i>\n      </div>\n      <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-3);margin-top:4px;padding:0 4px"><span>One</span><span>Two</span><span>Three</span><span>Four</span><span>Five</span><span>Sixth</span><span>Day</span></div>\n    </div>',
      '<div style="max-width:440px;margin:0 auto">\n      <div style="display:flex;align-items:center;margin-bottom:12px"><b style="font-size:14px;flex:1">Data Center</b><span class="seg-sc"><span>Day</span><span class="on">Week</span><span>Month</span></span></div>\n      <div style="display:flex;gap:10px">\n        <div style="flex:1;border:1px solid var(--border-light);border-radius:8px;padding:10px 12px"><div style="font-size:12px;color:var(--text-3)">Active users this week</div><div style="font-size:18px;font-weight:600;margin-top:2px">2,318</div></div>\n        <div style="flex:1;border:1px solid var(--border-light);border-radius:8px;padding:10px 12px"><div style="font-size:12px;color:var(--text-3)">This week’s order</div><div style="font-size:18px;font-weight:600;margin-top:2px">486</div></div>\n        <div style="flex:1;border:1px solid var(--border-light);border-radius:8px;padding:10px 12px"><div style="font-size:12px;color:var(--text-3)">This week’s revenue</div><div style="font-size:18px;font-weight:600;margin-top:2px">¥36,000</div></div>\n      </div>\n    </div>',
      '<div style="max-width:440px;margin:0 auto;border:1px solid var(--border-light);border-radius:10px;overflow:hidden">\n      <div style="display:flex;align-items:center;padding:8px 12px;border-bottom:1px solid var(--border-light);background:var(--bg-soft)"><span style="font-size:12px;color:var(--text-2);flex:1">README.md</span><span class="seg-sc"><span>Preview</span><span class="on">Source code</span></span></div>\n      <div style="padding:10px 14px;font-family:monospace;font-size:12px;line-height:2;color:var(--text-2)">\n        <div><span style="color:var(--text-3)">1</span> <b style="color:var(--brand)"># vibe-ui-guide</b></div>\n        <div><span style="color:var(--text-3)">2</span> Front-end entry component illustration</div>\n        <div><span style="color:var(--text-3)">3</span> <span style="color:var(--green)">- Each component comes with a screenshot of the real interface</span></div>\n        <div><span style="color:var(--text-3)">4</span> <span style="color:var(--green)">- Explain when to use and when not to use</span></div>\n      </div>\n    </div>',
    ],
    distinctions: [
      {
        targetId: "button",
        label: "Button / button group",
        text: "{c:segmented} contains mutually exclusive choices: selecting one clears another. A {c:button} or button group runs actions and does not imply exclusive options.",
      },
    ],
    variants: [
      {
        when: "When a small number of side-by-side views need to be quickly switched at the original position",
        demo: '<span class="seg-ctl"><span class="seg-opt on">List</span><span class="seg-opt">Kanban</span><span class="seg-opt">Calendar</span></span>',
      },
      {
        when: "When labels are too abstract on their own, add icons to help users recognize them",
        demo: '<span class="seg-ctl"><span class="seg-opt on">☰ List</span><span class="seg-opt">▦ Board</span><span class="seg-opt">📅 Calendar</span></span>',
      },
      {
        when: "For use in toolbars where space is tight",
        demo: '<span class="seg-ctl sm"><span class="seg-opt on">Day</span><span class="seg-opt">Week</span><span class="seg-opt">Month</span></span>',
      },
    ],
    use: [
      {
        t: "List or grid view",
        m: "segmented-view",
      },
      {
        t: "Short time ranges",
        m: "segmented-mode",
      },
      {
        t: "Sort mode",
        m: "segmented-few",
      },
      {
        t: "A few mutually exclusive display modes",
        m: "segmented-filter",
      },
    ],
    dont: [
      {
        t: "Use it for many long choices",
        m: "tabs-detail",
        bad: true,
      },
      {
        t: "Treat it as primary page navigation",
        m: "segmented-many",
        bad: true,
      },
      {
        t: "Use icons whose meaning is not obvious",
        m: "segmented-form",
        bad: true,
      },
      {
        t: "Use it as an on-off setting; choose a {c:switch}",
        m: "segmented-two",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div style="max-width:460px;margin:0 auto">\n      <div style="display:flex;align-items:center;margin-bottom:12px"><b style="font-size:14px;flex:1">Iterative tasks</b><span class="seg-sc"><span>Events</span><span class="on">Kanban</span><span>Calendar</span></span></div>\n      <div style="display:flex;gap:8px">\n        <div style="flex:1;background:var(--bg-soft);border-radius:8px;padding:8px"><div style="font-size:12px;color:var(--text-3);margin-bottom:6px">To-do · 2</div><div style="background:var(--bg);border:1px solid var(--border-light);border-radius:6px;padding:6px 8px;font-size:12px;margin-bottom:6px">Login page UI walkthrough</div><div style="background:var(--bg);border:1px solid var(--border-light);border-radius:6px;padding:6px 8px;font-size:12px">Integration testing</div></div>\n        <div style="flex:1;background:var(--bg-soft);border-radius:8px;padding:8px"><div style="font-size:12px;color:var(--text-3);margin-bottom:6px">In progress · 1</div><div style="background:var(--bg);border:1px solid var(--border-light);border-radius:6px;padding:6px 8px;font-size:12px">Kanban drag and drop sorting</div></div>\n        <div style="flex:1;background:var(--bg-soft);border-radius:8px;padding:8px"><div style="font-size:12px;color:var(--text-3);margin-bottom:6px">Complete · 5</div><div style="background:var(--bg);border:1px solid var(--border-light);border-radius:6px;padding:6px 8px;font-size:12px;color:var(--text-3);text-decoration:line-through">Requirements Review</div></div>\n      </div>\n    </div>',
    '<div style="max-width:420px;margin:0 auto;border:1px solid var(--border-light);border-radius:10px;padding:14px 16px">\n      <div style="display:flex;align-items:center;margin-bottom:12px"><b style="font-size:13px;flex:1">Visit trend</b><span class="seg-sc"><span>Polyline</span><span class="on">Column</span><span>Pie chart</span></span></div>\n      <div style="display:flex;align-items:flex-end;gap:8px;height:64px;padding:0 4px">\n        <i style="flex:1;height:42%;background:var(--brand);opacity:.45;border-radius:3px 3px 0 0"></i>\n        <i style="flex:1;height:68%;background:var(--brand);opacity:.6;border-radius:3px 3px 0 0"></i>\n        <i style="flex:1;height:55%;background:var(--brand);opacity:.55;border-radius:3px 3px 0 0"></i>\n        <i style="flex:1;height:84%;background:var(--brand);border-radius:3px 3px 0 0"></i>\n        <i style="flex:1;height:96%;background:var(--brand);border-radius:3px 3px 0 0"></i>\n        <i style="flex:1;height:60%;background:var(--brand);opacity:.6;border-radius:3px 3px 0 0"></i>\n        <i style="flex:1;height:74%;background:var(--brand);opacity:.8;border-radius:3px 3px 0 0"></i>\n      </div>\n      <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-3);margin-top:4px;padding:0 4px"><span>One</span><span>Two</span><span>Three</span><span>Four</span><span>Five</span><span>Sixth</span><span>Day</span></div>\n    </div>',
    '<div style="max-width:440px;margin:0 auto">\n      <div style="display:flex;align-items:center;margin-bottom:12px"><b style="font-size:14px;flex:1">Data Center</b><span class="seg-sc"><span>Day</span><span class="on">Week</span><span>Month</span></span></div>\n      <div style="display:flex;gap:10px">\n        <div style="flex:1;border:1px solid var(--border-light);border-radius:8px;padding:10px 12px"><div style="font-size:12px;color:var(--text-3)">Active users this week</div><div style="font-size:18px;font-weight:600;margin-top:2px">2,318</div></div>\n        <div style="flex:1;border:1px solid var(--border-light);border-radius:8px;padding:10px 12px"><div style="font-size:12px;color:var(--text-3)">This week’s order</div><div style="font-size:18px;font-weight:600;margin-top:2px">486</div></div>\n        <div style="flex:1;border:1px solid var(--border-light);border-radius:8px;padding:10px 12px"><div style="font-size:12px;color:var(--text-3)">This week’s revenue</div><div style="font-size:18px;font-weight:600;margin-top:2px">¥36,000</div></div>\n      </div>\n    </div>',
    '<div style="max-width:440px;margin:0 auto;border:1px solid var(--border-light);border-radius:10px;overflow:hidden">\n      <div style="display:flex;align-items:center;padding:8px 12px;border-bottom:1px solid var(--border-light);background:var(--bg-soft)"><span style="font-size:12px;color:var(--text-2);flex:1">README.md</span><span class="seg-sc"><span>Preview</span><span class="on">Source code</span></span></div>\n      <div style="padding:10px 14px;font-family:monospace;font-size:12px;line-height:2;color:var(--text-2)">\n        <div><span style="color:var(--text-3)">1</span> <b style="color:var(--brand)"># vibe-ui-guide</b></div>\n        <div><span style="color:var(--text-3)">2</span> Front-end entry component illustration</div>\n        <div><span style="color:var(--text-3)">3</span> <span style="color:var(--green)">- Each component comes with a screenshot of the real interface</span></div>\n        <div><span style="color:var(--text-3)">4</span> <span style="color:var(--green)">- Explain when to use and when not to use</span></div>\n      </div>\n    </div>',
  ],
  prerequisites: ["radio", "tabs"],
});
