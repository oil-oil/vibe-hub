import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "time-picker",
  name: "Time Picker",
  cn: "时间选择器",
  cat: "表单",
  aliases: ["TimePicker"],
  tagline: "时间选择器是让用户从允许范围中选择具体时刻的表单控件",
  desc: "预约会议可选择 09:30 这类时间。应明确 12 小时制或 24 小时制、时间步长和不可选时段；跨地区协作还要显示时区。",
  quote: "让用户选几点几分，别让他自己打字。",
  lessonPractice: {
    title: "用户要预约纽约团队的会议，时段按 30 分钟开放，部分时间已满。怎样让时间选择不产生歧义？",
    options: [
      {
        id: "structured-zoned-slots",
        label: "提供半小时步长的时间选择器，禁用已满时段，并明确显示纽约时区",
        correct: true,
        feedback: "结构化时段控制格式和可用范围，时区说明让不同地区用户理解选择对应的真实时刻。",
      },
      {
        id: "free-language-time",
        label: "提供文本框，让用户输入“明早”或“下午三点左右”",
        correct: false,
        feedback: "自然语言无法稳定对应半小时预约位，不同地区对“明早”的理解也可能不同。",
      },
      {
        id: "local-time-without-zone",
        label: "只显示 09:00、09:30 等时间，不说明它属于哪个地区",
        correct: false,
        feedback: "选项看似精确，但跨地区用户可能按自己的本地时间理解，最终预约到错误时刻。",
      },
    ],
    en: {
      title:
        "A user books a meeting with a New York team. Slots are every 30 minutes and some are full. How can time selection avoid ambiguity?",
      options: [
        {
          id: "structured-zoned-slots",
          label:
            "Use a 30-minute time picker, disable full slots, and explicitly show the New York time zone",
          correct: true,
          feedback:
            "Structured slots control format and availability, while the zone tells users in other regions what instant they selected.",
        },
        {
          id: "free-language-time",
          label: "Use a text field and accept phrases such as tomorrow morning or around three",
          correct: false,
          feedback:
            "Natural language cannot map reliably to 30-minute inventory, and tomorrow morning differs across regions.",
        },
        {
          id: "local-time-without-zone",
          label: "Show 09:00 and 09:30 options without saying which region they belong to",
          correct: false,
          feedback:
            "The values look precise, but remote users may interpret them in their own local time and book the wrong instant.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把会议时间做成 30 分钟步长的选择器，已满和营业时间外不可选，并持续显示 America/New_York 及用户本地换算。测试夏令时切换、无可用时段和修改日期后的状态更新。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Use a 30-minute meeting time picker, disable full and out-of-hours slots, and continuously show America/New_York plus the user's local conversion. Test daylight-saving changes, no availability, and state updates after changing the date.",
    },
  },
  references: [
    {
      title: '<input type="time">：时间输入控件',
      title_en: '<input type="time">',
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/time",
    },
  ],
  demo: '<div class="tp-wrap">\n    <div class="tp-box">14:30<i class="select-arrow"></i></div>\n    <div class="tp-panel">\n      <div class="tp-col"><span class="tp-item">13</span><span class="tp-item on">14</span><span class="tp-item">15</span></div>\n      <span class="tp-sep">:</span>\n      <div class="tp-col"><span class="tp-item">00</span><span class="tp-item on">30</span><span class="tp-item">45</span></div>\n    </div>\n  </div>',
  use: [
    {
      t: "<b>会议 / 日程的开始时间</b>",
      m: "tp-meeting",
    },
    {
      t: "<b>营业时间等时间段</b>：开始 + 结束一对",
      m: "tp-range",
    },
    {
      t: "<b>定时任务</b>：每天几点自动执行",
      m: "tp-cron",
    },
    {
      t: "<b>按业务步长选择</b>：例如预约服务按半小时提供时段",
      m: "tp-step",
    },
  ],
  dont: [
    {
      t: "还需要<b>选择日期</b>：使用 {c:date-picker} 的日期时间模式",
      m: "tp-datetime",
      bad: true,
    },
    {
      t: "只需<b>上午 / 下午等粗粒度时段</b>：使用 {c:select}",
      m: "tp-coarse",
      bad: true,
    },
    {
      t: "<b>允许自由输入自然语言时间</b>：系统难以稳定解析，应提供结构化选项",
      m: "tp-text",
      bad: true,
    },
    {
      t: "<b>跨时区场景不标时区</b>：相同时间在不同地区会对应不同时刻",
      m: "tp-timezone",
      bad: true,
    },
  ],
  scenes: ["会议时间设置", "门店营业时间", "定时推送", "闹钟提醒"],
  sceneUI: [
    '<div style="display:flex;gap:10px;max-width:420px;margin:0 auto;align-items:flex-start">\n      <div style="flex:1;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:10px 12px;box-shadow:var(--shadow-card)">\n        <b style="font-size:13px">新建会议</b>\n        <input class="demo-input" style="width:100%;margin:8px 0;padding:6px 10px;font-size:12px" value="产品周会 · Q3 规划对齐">\n        <div style="display:flex;align-items:center;gap:6px">\n          <span style="font-size:12px;color:var(--text-2)">时间</span>\n          <span class="tp-box" style="font-size:12px;padding:5px 9px">14:30<i class="select-arrow"></i></span>\n          <span style="font-size:12px;color:var(--text-3)">今天 · 约 1 小时</span>\n        </div>\n      </div>\n      <div class="tp-panel">\n        <div class="tp-col"><span class="tp-item">13</span><span class="tp-item on">14</span><span class="tp-item">15</span></div>\n        <span class="tp-sep">:</span>\n        <div class="tp-col"><span class="tp-item">00</span><span class="tp-item on">30</span><span class="tp-item">45</span></div>\n      </div>\n    </div>',
    '<div style="max-width:400px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;box-shadow:var(--shadow-card)">\n      <div class="select-sc-set"><span><b style="display:block;font-size:13px;color:var(--text)">营业时间</b><span style="font-size:12px;color:var(--text-3)">超出时间门店自动显示「休息中」</span></span><span class="tp-range"><span class="tp-box" style="font-size:12px;padding:5px 9px">09:00</span><em>→</em><span class="tp-box" style="font-size:12px;padding:5px 9px">21:30</span></span></div>\n      <div class="select-sc-set"><span><b style="display:block;font-size:13px;color:var(--text)">午休时间</b><span style="font-size:12px;color:var(--text-3)">该时段暂停接单</span></span><span class="tp-range"><span class="tp-box" style="font-size:12px;padding:5px 9px">12:00</span><em>→</em><span class="tp-box" style="font-size:12px;padding:5px 9px">13:30</span></span></div>\n    </div>',
    '<div style="max-width:360px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:12px 14px;box-shadow:var(--shadow-card)">\n      <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">\n        <b style="font-size:13px;flex:1">日报推送</b>\n        <span class="demo-switch"><input type="checkbox" checked><span class="track"></span></span>\n      </div>\n      <div style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--text-2);flex-wrap:wrap">\n        每天 <span class="tp-box" style="font-size:12px;padding:5px 9px">08:30<i class="select-arrow"></i></span> 推送给 <span class="demo-tag blue">全体成员</span>\n      </div>\n      <div style="font-size:12px;color:var(--text-3);margin-top:8px">下次推送：明天 08:30</div>\n    </div>',
    '<div style="max-width:320px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;box-shadow:var(--shadow-card)">\n      <div class="select-sc-set"><span style="display:flex;align-items:baseline;gap:8px"><b style="font-size:18px;color:var(--text)">07:30</b><span style="font-size:12px;color:var(--text-3)">工作日 · 起床</span></span><span class="demo-switch"><input type="checkbox" checked><span class="track"></span></span></div>\n      <div class="select-sc-set"><span style="display:flex;align-items:baseline;gap:8px"><b style="font-size:18px;color:var(--text-3)">09:00</b><span style="font-size:12px;color:var(--text-3)">周末 · 晨跑</span></span><span class="demo-switch"><input type="checkbox"><span class="track"></span></span></div>\n      <div class="select-sc-set" style="justify-content:center;padding:7px 14px"><span class="btn btn-text" style="padding:4px 8px;font-size:12px">＋ 添加闹钟</span></div>\n    </div>',
  ],
  anatomy: {
    demo: '<span class="ap" data-ap="box"><span class="tp-box">14:30<i class="select-arrow"></i></span></span><span class="ap" data-ap="col"><span class="tp-panel"><span class="tp-col"><span class="ap" data-ap="item"><span class="tp-item">13</span></span><span class="ap" data-ap="sel"><span class="tp-item on">14</span></span><span class="tp-item">15</span></span></span></span>',
    parts: [
      {
        key: "box",
        cn: "触发框",
        en: "Trigger",
        desc: "显示已选时间",
        desc_en: "Shows the selected time",
      },
      {
        key: "col",
        cn: "时间列",
        en: "Time Column",
        desc: "小时、分钟各一列，可滚动",
        desc_en: "Scrollable columns for hours and minutes",
      },
      {
        key: "item",
        cn: "时间项",
        en: "Time Option",
        desc: "一个可选的时刻",
        desc_en: "An available time",
      },
      {
        key: "sel",
        cn: "选中项",
        en: "Selected",
        desc: "当前时间，居中高亮",
        desc_en: "The selected time, highlighted in the center",
      },
    ],
    demo_en:
      '<span class="ap" data-ap="box"><span class="tp-box">14:30<i class="select-arrow"></i></span></span><span class="ap" data-ap="col"><span class="tp-panel"><span class="tp-col"><span class="ap" data-ap="item"><span class="tp-item">13</span></span><span class="ap" data-ap="sel"><span class="tp-item on">14</span></span><span class="tp-item">15</span></span></span></span>',
  },
  variants: [
    {
      cn: "24 小时制",
      en: "24-hour",
      demo: '<div class="tp-panel"><div class="tp-col"><span class="tp-item">13</span><span class="tp-item on">14</span><span class="tp-item">15</span></div><span class="tp-sep">:</span><div class="tp-col"><span class="tp-item">00</span><span class="tp-item on">30</span><span class="tp-item">45</span></div></div>',
      when: "会议和定时任务需要避免上午、下午歧义时",
      when_en: "When meetings and scheduled tasks need an unambiguous time format",
      demo_en:
        '<div class="tp-panel"><div class="tp-col"><span class="tp-item">13</span><span class="tp-item on">14</span><span class="tp-item">15</span></div><span class="tp-sep">:</span><div class="tp-col"><span class="tp-item">00</span><span class="tp-item on">30</span><span class="tp-item">45</span></div></div>',
    },
    {
      cn: "时间范围",
      en: "Range",
      demo: '<div class="tp-range"><div class="tp-box">09:00</div><em>→</em><div class="tp-box">18:00</div></div>',
      when: "要选开始和结束的一对时间",
      when_en: "Choose a start and end time",
      demo_en:
        '<div class="tp-range"><div class="tp-box">09:00</div><em>→</em><div class="tp-box">18:00</div></div>',
    },
    {
      cn: "12 小时制",
      en: "12-hour",
      demo: '<div class="tp-panel"><div class="tp-col"><span class="tp-item">01</span><span class="tp-item on">02</span><span class="tp-item">03</span></div><span class="tp-sep">:</span><div class="tp-col"><span class="tp-item on">30</span><span class="tp-item">45</span></div><div class="tp-col"><span class="tp-item">AM</span><span class="tp-item on">PM</span></div></div>',
      when: "面向习惯上午下午说法的用户",
      when_en: "When users prefer AM/PM time",
      demo_en:
        '<div class="tp-panel"><div class="tp-col"><span class="tp-item">01</span><span class="tp-item on">02</span><span class="tp-item">03</span></div><span class="tp-sep">:</span><div class="tp-col"><span class="tp-item on">30</span><span class="tp-item">45</span></div><div class="tp-col"><span class="tp-item">AM</span><span class="tp-item on">PM</span></div></div>',
    },
    {
      cn: "固定步长",
      en: "Step",
      demo: '<div class="tp-panel"><div class="tp-col"><span class="tp-item">09:00</span><span class="tp-item on">09:30</span><span class="tp-item">10:00</span><span class="tp-item">10:30</span></div></div>',
      when: "按业务允许的时间间隔提供选项",
      when_en: "When availability is limited to approved time slots",
      demo_en:
        '<div class="tp-panel"><div class="tp-col"><span class="tp-item">09:00</span><span class="tp-item on">09:30</span><span class="tp-item">10:00</span><span class="tp-item">10:30</span></div></div>',
    },
  ],
  en: {
    quote: "Let people choose the time instead of typing it themselves.",
    tagline: "Choose a specific time within allowed hours",
    desc: "A time picker lets people choose hours and minutes, and sometimes seconds. Make the 12-hour or 24-hour format clear, define the minute step, and show which times are unavailable.",
    scenes: ["Meeting booking", "Reminder", "Store hours", "Scheduled task"],
    sceneUI: [
      '<div style="display:flex;gap:10px;max-width:420px;margin:0 auto;align-items:flex-start">\n      <div style="flex:1;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:10px 12px;box-shadow:var(--shadow-card)">\n        <b style="font-size:13px">New meeting</b>\n        <input class="demo-input" style="width:100%;margin:8px 0;padding:6px 10px;font-size:12px" value="Product Weekly Meeting · Q3 Planning Alignment">\n        <div style="display:flex;align-items:center;gap:6px">\n          <span style="font-size:12px;color:var(--text-2)">Time</span>\n          <span class="tp-box" style="font-size:12px;padding:5px 9px">14:30<i class="select-arrow"></i></span>\n          <span style="font-size:12px;color:var(--text-3)">Today · About 1 hour</span>\n        </div>\n      </div>\n      <div class="tp-panel">\n        <div class="tp-col"><span class="tp-item">13</span><span class="tp-item on">14</span><span class="tp-item">15</span></div>\n        <span class="tp-sep">:</span>\n        <div class="tp-col"><span class="tp-item">00</span><span class="tp-item on">30</span><span class="tp-item">45</span></div>\n      </div>\n    </div>',
      '<div style="max-width:400px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;box-shadow:var(--shadow-card)">\n      <div class="select-sc-set"><span><b style="display:block;font-size:13px;color:var(--text)">Business hours</b><span style="font-size:12px;color:var(--text-3)">Outside of the time, the store automatically displays "Closed"</span></span><span class="tp-range"><span class="tp-box" style="font-size:12px;padding:5px 9px">09:00</span><em>→</em><span class="tp-box" style="font-size:12px;padding:5px 9px">21:30</span></span></div>\n      <div class="select-sc-set"><span><b style="display:block;font-size:13px;color:var(--text)">Lunch break</b><span style="font-size:12px;color:var(--text-3)">No order taking during this period</span></span><span class="tp-range"><span class="tp-box" style="font-size:12px;padding:5px 9px">12:00</span><em>→</em><span class="tp-box" style="font-size:12px;padding:5px 9px">13:30</span></span></div>\n    </div>',
      '<div style="max-width:360px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:12px 14px;box-shadow:var(--shadow-card)">\n      <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">\n        <b style="font-size:13px;flex:1">Daily push</b>\n        <span class="demo-switch"><input type="checkbox" checked><span class="track"></span></span>\n      </div>\n      <div style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--text-2);flex-wrap:wrap">\n        Every day <span class="tp-box" style="font-size:12px;padding:5px 9px">08:30<i class="select-arrow"></i></span> Push to <span class="demo-tag blue">all members</span>\n      </div>\n      <div style="font-size:12px;color:var(--text-3);margin-top:8px">Next push: tomorrow 08:30</div>\n    </div>',
      '<div style="max-width:320px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;box-shadow:var(--shadow-card)">\n      <div class="select-sc-set"><span style="display:flex;align-items:baseline;gap:8px"><b style="font-size:18px;color:var(--text)">07:30</b><span style="font-size:12px;color:var(--text-3)">Workday · Get up</span></span><span class="demo-switch"><input type="checkbox" checked><span class="track"></span></span></div>\n      <div class="select-sc-set"><span style="display:flex;align-items:baseline;gap:8px"><b style="font-size:18px;color:var(--text-3)">09:00</b><span style="font-size:12px;color:var(--text-3)">Weekend · Morning Run</span></span><span class="demo-switch"><input type="checkbox"><span class="track"></span></span></div>\n      <div class="select-sc-set" style="justify-content:center;padding:7px 14px"><span class="btn btn-text" style="padding:4px 8px;font-size:12px">+ Add alarm</span></div>\n    </div>',
    ],
    variants: [
      {
        when: "When meetings and scheduled tasks need an unambiguous time format",
        demo: '<div class="tp-panel"><div class="tp-col"><span class="tp-item">13</span><span class="tp-item on">14</span><span class="tp-item">15</span></div><span class="tp-sep">:</span><div class="tp-col"><span class="tp-item">00</span><span class="tp-item on">30</span><span class="tp-item">45</span></div></div>',
      },
      {
        when: "Choose a start and end time",
        demo: '<div class="tp-range"><div class="tp-box">09:00</div><em>→</em><div class="tp-box">18:00</div></div>',
      },
      {
        when: "When users prefer AM/PM time",
        demo: '<div class="tp-panel"><div class="tp-col"><span class="tp-item">01</span><span class="tp-item on">02</span><span class="tp-item">03</span></div><span class="tp-sep">:</span><div class="tp-col"><span class="tp-item on">30</span><span class="tp-item">45</span></div><div class="tp-col"><span class="tp-item">AM</span><span class="tp-item on">PM</span></div></div>',
      },
      {
        when: "When availability is limited to approved time slots",
        demo: '<div class="tp-panel"><div class="tp-col"><span class="tp-item">09:00</span><span class="tp-item on">09:30</span><span class="tp-item">10:00</span><span class="tp-item">10:30</span></div></div>',
      },
    ],
    use: [
      {
        t: "Appointment time",
        m: "tp-meeting",
      },
      {
        t: "Reminder time",
        m: "tp-range",
      },
      {
        t: "Business hours",
        m: "tp-cron",
      },
      {
        t: "Schedule with fixed time steps",
        m: "tp-step",
      },
    ],
    dont: [
      {
        t: "Ask for seconds when that precision is not useful",
        m: "tp-datetime",
        bad: true,
      },
      {
        t: "Mix 12-hour and 24-hour formats",
        m: "tp-coarse",
        bad: true,
      },
      {
        t: "Offer unavailable times and reject them later",
        m: "tp-text",
        bad: true,
      },
      {
        t: "Hide the relevant time zone",
        m: "tp-timezone",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div style="display:flex;gap:10px;max-width:420px;margin:0 auto;align-items:flex-start">\n      <div style="flex:1;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:10px 12px;box-shadow:var(--shadow-card)">\n        <b style="font-size:13px">New meeting</b>\n        <input class="demo-input" style="width:100%;margin:8px 0;padding:6px 10px;font-size:12px" value="Product Weekly Meeting · Q3 Planning Alignment">\n        <div style="display:flex;align-items:center;gap:6px">\n          <span style="font-size:12px;color:var(--text-2)">Time</span>\n          <span class="tp-box" style="font-size:12px;padding:5px 9px">14:30<i class="select-arrow"></i></span>\n          <span style="font-size:12px;color:var(--text-3)">Today · About 1 hour</span>\n        </div>\n      </div>\n      <div class="tp-panel">\n        <div class="tp-col"><span class="tp-item">13</span><span class="tp-item on">14</span><span class="tp-item">15</span></div>\n        <span class="tp-sep">:</span>\n        <div class="tp-col"><span class="tp-item">00</span><span class="tp-item on">30</span><span class="tp-item">45</span></div>\n      </div>\n    </div>',
    '<div style="max-width:400px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;box-shadow:var(--shadow-card)">\n      <div class="select-sc-set"><span><b style="display:block;font-size:13px;color:var(--text)">Business hours</b><span style="font-size:12px;color:var(--text-3)">Outside of the time, the store automatically displays "Closed"</span></span><span class="tp-range"><span class="tp-box" style="font-size:12px;padding:5px 9px">09:00</span><em>→</em><span class="tp-box" style="font-size:12px;padding:5px 9px">21:30</span></span></div>\n      <div class="select-sc-set"><span><b style="display:block;font-size:13px;color:var(--text)">Lunch break</b><span style="font-size:12px;color:var(--text-3)">No order taking during this period</span></span><span class="tp-range"><span class="tp-box" style="font-size:12px;padding:5px 9px">12:00</span><em>→</em><span class="tp-box" style="font-size:12px;padding:5px 9px">13:30</span></span></div>\n    </div>',
    '<div style="max-width:360px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:12px 14px;box-shadow:var(--shadow-card)">\n      <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">\n        <b style="font-size:13px;flex:1">Daily push</b>\n        <span class="demo-switch"><input type="checkbox" checked><span class="track"></span></span>\n      </div>\n      <div style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--text-2);flex-wrap:wrap">\n        Every day <span class="tp-box" style="font-size:12px;padding:5px 9px">08:30<i class="select-arrow"></i></span> Push to <span class="demo-tag blue">all members</span>\n      </div>\n      <div style="font-size:12px;color:var(--text-3);margin-top:8px">Next push: tomorrow 08:30</div>\n    </div>',
    '<div style="max-width:320px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;box-shadow:var(--shadow-card)">\n      <div class="select-sc-set"><span style="display:flex;align-items:baseline;gap:8px"><b style="font-size:18px;color:var(--text)">07:30</b><span style="font-size:12px;color:var(--text-3)">Workday · Get up</span></span><span class="demo-switch"><input type="checkbox" checked><span class="track"></span></span></div>\n      <div class="select-sc-set"><span style="display:flex;align-items:baseline;gap:8px"><b style="font-size:18px;color:var(--text-3)">09:00</b><span style="font-size:12px;color:var(--text-3)">Weekend · Morning Run</span></span><span class="demo-switch"><input type="checkbox"><span class="track"></span></span></div>\n      <div class="select-sc-set" style="justify-content:center;padding:7px 14px"><span class="btn btn-text" style="padding:4px 8px;font-size:12px">+ Add alarm</span></div>\n    </div>',
  ],
  prerequisites: ["input"],
});
