import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "slider",
  name: "Slider",
  cn: "滑块",
  cat: "表单",
  tagline: "滑块是沿着一段连续或分级范围调整数值的表单控件",
  desc: "音量、亮度和价格区间可用滑块调整。应显示范围、当前值并支持键盘操作；需要精确输入 50 等具体数值时，还要提供 {c:input-number}。",
  quote: "价格范围想用一根可以拖着走的滑杆来调。",
  lessonPractice: {
    title: "播放器音量需要从 0 到 100 连续调整，拖动时立即听到变化，键盘用户也要能操作。怎样设计？",
    options: [
      {
        id: "accessible-live-slider",
        label: "使用显示当前值的滑块，拖动时预览，并支持方向键调整",
        correct: true,
        feedback: "音量是连续范围；当前值、实时反馈和键盘操作共同覆盖了判断与操作需要。",
      },
      {
        id: "number-field-only",
        label: "只放一个数字输入框，输入完成并失去焦点后才更新音量",
        correct: false,
        feedback:
          "数字输入能精确填写，却削弱了连续调节和即时试听，不能满足当前任务的主要操作方式。",
      },
      {
        id: "hundred-option-select",
        label: "把 0 到 100 的每个整数放进下拉选择，选中后更新音量",
        correct: false,
        feedback: "大量固定选项会增加查找成本，也无法提供拖动过程中的连续反馈。",
      },
    ],
    en: {
      title:
        "Player volume runs continuously from 0 to 100, must update while dragging, and must work from a keyboard. How should it be designed?",
      options: [
        {
          id: "accessible-live-slider",
          label:
            "Use a slider that shows its value, previews changes live, and responds to arrow keys",
          correct: true,
          feedback:
            "Volume is a continuous range. A visible value, live feedback, and keyboard controls cover both understanding and operation.",
        },
        {
          id: "number-field-only",
          label: "Provide only a number field and update volume after entry loses focus",
          correct: false,
          feedback:
            "A number field supports precision but removes the continuous adjustment and immediate listening required here.",
        },
        {
          id: "hundred-option-select",
          label: "Put every integer from 0 to 100 in a dropdown and update after selection",
          correct: false,
          feedback:
            "A long fixed list increases search effort and cannot provide feedback throughout a continuous drag.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把音量做成 0–100 的滑块，旁边持续显示当前值，拖动时实时更新声音，并支持方向键。测试鼠标、触屏和键盘三种输入，不能只在拖动结束后才生效。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Build volume as a 0–100 slider with a continuously visible value, live audio updates while dragging, and arrow-key support. Test mouse, touch, and keyboard input, and do not wait until drag end to apply the value.",
    },
  },
  references: [
    {
      title: "滑块模式",
      title_en: "Slider Pattern",
      source: "WAI-ARIA APG",
      url: "https://www.w3.org/WAI/ARIA/apg/patterns/slider/",
    },
  ],
  demo: '<div class="sld-col">\n        <span class="sld-line">音量<input type="range" class="demo-range" value="60"></span>\n        <span class="sld-line">亮度<input type="range" class="demo-range" value="30"></span>\n      </div>',
  use: [
    {
      t: "<b>音量、亮度</b>这类连续调节",
      m: "sld-volume",
    },
    {
      t: "<b>价格区间</b>筛选：双滑块框定范围",
      m: "sld-price",
    },
    {
      t: "调节<b>程度、强度</b>：允许近似选择",
      m: "sld-level",
    },
    {
      t: "拖动时<b>实时预览</b>效果",
      m: "sld-brightness",
    },
  ],
  dont: [
    {
      t: "需要<b>精确到个位</b>：使用 {c:input-number}",
      m: "sld-exact",
      bad: true,
    },
    {
      t: "只有<b>少量固定档位</b>：使用 {c:radio}",
      m: "sld-few",
      bad: true,
    },
    {
      t: "<b>范围跨度很大</b>且难以拖到目标值：配合 {c:input-number}",
      m: "sld-huge",
      bad: true,
    },
    {
      t: "需要<b>选择日期</b>：使用 {c:date-picker}",
      m: "sld-date",
      bad: true,
    },
  ],
  scenes: ["音量亮度调节", "价格区间筛选", "图片缩放", "AI 创作强度"],
  sceneUI: [
    '<div style="max-width:360px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:12px 14px;box-shadow:var(--shadow-card)">\n          <div class="slider-sc-row"><span style="width:46px">🔊 音量</span><span class="sld-plain" style="flex:1;width:auto"><i class="sld-trk"></i><i class="sld-fl" style="left:0;width:60%"></i><i class="sld-th" style="left:60%"></i></span><b style="width:24px;text-align:right">60</b></div>\n          <div class="slider-sc-row"><span style="width:46px">☀️ 亮度</span><span class="sld-plain" style="flex:1;width:auto"><i class="sld-trk"></i><i class="sld-fl" style="left:0;width:80%"></i><i class="sld-th" style="left:80%"></i></span><b style="width:24px;text-align:right">80</b></div>\n          <div class="slider-sc-row" style="border-bottom:0"><span style="width:46px">🎧 低音</span><span class="sld-plain" style="flex:1;width:auto"><i class="sld-trk"></i><i class="sld-fl" style="left:0;width:35%"></i><i class="sld-th" style="left:35%"></i></span><b style="width:24px;text-align:right">35</b></div>\n        </div>',
    '<div style="max-width:360px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:12px 14px;box-shadow:var(--shadow-card)">\n          <div style="display:flex;justify-content:space-between;margin-bottom:10px"><b style="font-size:13px">价格区间</b><span style="font-size:12px;color:var(--text-2)">¥100 — ¥300</span></div>\n          <span class="sld-plain" style="width:100%"><i class="sld-trk"></i><i class="sld-fl" style="left:20%;width:40%"></i><i class="sld-th" style="left:20%"></i><i class="sld-th" style="left:60%"></i></span>\n          <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-3);margin-top:2px"><span>¥0</span><span>¥500</span></div>\n          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px"><span style="font-size:12px;color:var(--text-3)">已筛选出 86 件商品</span><button class="btn btn-primary">查看结果</button></div>\n        </div>',
    '<div style="max-width:420px;margin:0 auto;display:flex;gap:14px;align-items:center">\n          <div style="flex:1;background:var(--bg-soft);border:1px solid var(--border-light);border-radius:10px;height:116px;display:flex;align-items:center;justify-content:center;overflow:hidden">\n            <img src="/assets/photo-cat.png" style="width:80%;height:80%;object-fit:cover;border-radius:6px;box-shadow:var(--shadow-card)" alt="">\n          </div>\n          <div style="width:150px;flex-shrink:0">\n            <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-2);margin-bottom:6px"><span>缩放</span><b>80%</b></div>\n            <span class="sld-plain" style="width:100%"><i class="sld-trk"></i><i class="sld-fl" style="left:0;width:80%"></i><i class="sld-th" style="left:80%"></i></span>\n            <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-3);margin-top:2px"><span>10%</span><span>200%</span></div>\n          </div>\n        </div>',
    '<div style="max-width:360px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:12px 14px;box-shadow:var(--shadow-card)">\n          <div style="font-size:13px;font-weight:600;margin-bottom:4px">🤖 AI 写作设置</div>\n          <div class="slider-sc-row"><span style="width:52px">创作强度</span><span class="sld-plain" style="flex:1;width:auto"><i class="sld-trk"></i><i class="sld-fl" style="left:0;width:70%"></i><i class="sld-th" style="left:70%"></i></span><span class="demo-tag blue">较强</span></div>\n          <div class="slider-sc-row" style="border-bottom:0"><span style="width:52px">回复长度</span><span class="sld-plain" style="flex:1;width:auto"><i class="sld-trk"></i><i class="sld-fl" style="left:0;width:40%"></i><i class="sld-th" style="left:40%"></i></span><span style="font-size:12px;color:var(--text-2)">适中</span></div>\n        </div>',
  ],
  anatomy: {
    demo: '<span class="sld"><span class="ap" data-ap="track"><i class="sld-trk"></i></span><span class="ap" data-ap="fill"><i class="sld-fl" style="width:60%"></i></span><span class="ap" data-ap="thumb"><i class="sld-th" style="left:calc(60% - 8px)"></i></span></span>\n          <span class="ap" data-ap="value"><b class="sld-val">60</b></span>',
    parts: [
      {
        key: "track",
        cn: "轨道",
        en: "Track",
        desc: "整段可选范围",
        desc_en: "The full selectable range",
      },
      {
        key: "fill",
        cn: "已选部分",
        en: "Fill",
        desc: "显示当前已选范围",
        desc_en: "Shows the selected portion of the range",
      },
      {
        key: "thumb",
        cn: "手柄",
        en: "Handle",
        desc: "可拖动，悬停时放大",
        desc_en: "Drag the thumb; enlarge it on hover",
      },
      {
        key: "value",
        cn: "当前值",
        en: "Value",
        desc: "拖动时实时跟着变",
        desc_en: "Updates in real time while dragging",
      },
    ],
    demo_en:
      '<span class="sld"><span class="ap" data-ap="track"><i class="sld-trk"></i></span><span class="ap" data-ap="fill"><i class="sld-fl" style="width:60%"></i></span><span class="ap" data-ap="thumb"><i class="sld-th" style="left:calc(60% - 8px)"></i></span></span>\n          <span class="ap" data-ap="value"><b class="sld-val">60</b></span>',
  },
  variants: [
    {
      cn: "默认",
      en: "Default",
      demo: '<input type="range" class="demo-range" value="40">',
      when: "音量、亮度等连续量的调节",
      when_en: "Continuous adjustment of volume, brightness, etc.",
      demo_en: '<input type="range" class="demo-range" value="40">',
    },
    {
      cn: "双滑块区间",
      en: "Range",
      demo: '<span class="sld-plain"><i class="sld-trk"></i><i class="sld-fl" style="left:25%;width:45%"></i><i class="sld-th" style="left:25%"></i><i class="sld-th" style="left:70%"></i></span>',
      when: "要框定起止范围，比如价格带",
      when_en: "When users need to select a range, such as a minimum and maximum price.",
      demo_en:
        '<span class="sld-plain"><i class="sld-trk"></i><i class="sld-fl" style="left:25%;width:45%"></i><i class="sld-th" style="left:25%"></i><i class="sld-th" style="left:70%"></i></span>',
    },
    {
      cn: "带刻度",
      en: "With Marks",
      demo: '<span class="sld-marks-wrap"><input type="range" class="demo-range" value="50"><span class="sld-marks"><span>0</span><span>50</span><span>100</span></span></span>',
      when: "帮用户对齐几个关键档位",
      when_en: "Snap the slider to a few meaningful values.",
      demo_en:
        '<span class="sld-marks-wrap"><input type="range" class="demo-range" value="50"><span class="sld-marks"><span>0</span><span>50</span><span>100</span></span></span>',
    },
    {
      cn: "禁用",
      en: "Disabled",
      demo: '<input type="range" class="demo-range" value="70" disabled>',
      when: "该调节项当前不可用",
      when_en: "This adjustment is currently unavailable",
      demo_en: '<input type="range" class="demo-range" value="70" disabled>',
    },
  ],
  en: {
    quote: "I want a draggable slider for setting the price range.",
    tagline: "Drag to adjust a value within a range",
    desc: "A slider is useful for quickly changing volume, brightness, or a price range. Show the limits and current value, and make the control work from the keyboard. If an exact number matters, pair it with an {c:input-number}.",
    scenes: ["Media volume", "Product filter", "Photo editor", "Preference setting"],
    demo: '<div class="sld-col">\n        <span class="sld-line">Volume<input type="range" class="demo-range" value="60"></span>\n        <span class="sld-line">Brightness<input type="range" class="demo-range" value="30"></span>\n      </div>',
    sceneUI: [
      '<div style="max-width:360px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:12px 14px;box-shadow:var(--shadow-card)">\n          <div class="slider-sc-row"><span style="width:46px">🔊 Volume</span><span class="sld-plain" style="flex:1;width:auto"><i class="sld-trk"></i><i class="sld-fl" style="left:0;width:60%"></i><i class="sld-th" style="left:60%"></i></span><b style="width:24px;text-align:right">60</b></div>\n          <div class="slider-sc-row"><span style="width:46px">☀️ Brightness</span><span class="sld-plain" style="flex:1;width:auto"><i class="sld-trk"></i><i class="sld-fl" style="left:0;width:80%"></i><i class="sld-th" style="left:80%"></i></span><b style="width:24px;text-align:right">80</b></div>\n          <div class="slider-sc-row" style="border-bottom:0"><span style="width:46px">🎧 Bass</span><span class="sld-plain" style="flex:1;width:auto"><i class="sld-trk"></i><i class="sld-fl" style="left:0;width:35%"></i><i class="sld-th" style="left:35%"></i></span><b style="width:24px;text-align:right">35</b></div>\n        </div>',
      '<div style="max-width:360px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:12px 14px;box-shadow:var(--shadow-card)">\n          <div style="display:flex;justify-content:space-between;margin-bottom:10px"><b style="font-size:13px">Price range</b><span style="font-size:12px;color:var(--text-2)">¥100 — ¥300</span></div>\n          <span class="sld-plain" style="width:100%"><i class="sld-trk"></i><i class="sld-fl" style="left:20%;width:40%"></i><i class="sld-th" style="left:20%"></i><i class="sld-th" style="left:60%"></i></span>\n          <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-3);margin-top:2px"><span>¥0</span><span>¥500</span></div>\n          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px"><span style="font-size:12px;color:var(--text-3)">86 products have been filtered</span><button class="btn btn-primary">View results</button></div>\n        </div>',
      '<div style="max-width:420px;margin:0 auto;display:flex;gap:14px;align-items:center">\n          <div style="flex:1;background:var(--bg-soft);border:1px solid var(--border-light);border-radius:10px;height:116px;display:flex;align-items:center;justify-content:center;overflow:hidden">\n            <img src="/assets/photo-cat.png" style="width:80%;height:80%;object-fit:cover;border-radius:6px;box-shadow:var(--shadow-card)" alt="">\n          </div>\n          <div style="width:150px;flex-shrink:0">\n            <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-2);margin-bottom:6px"><span>Scale</span><b>80%</b></div>\n            <span class="sld-plain" style="width:100%"><i class="sld-trk"></i><i class="sld-fl" style="left:0;width:80%"></i><i class="sld-th" style="left:80%"></i></span>\n            <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-3);margin-top:2px"><span>10%</span><span>200%</span></div>\n          </div>\n        </div>',
      '<div style="max-width:360px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:12px 14px;box-shadow:var(--shadow-card)">\n          <div style="font-size:13px;font-weight:600;margin-bottom:4px">🤖 AI writing settings</div>\n          <div class="slider-sc-row"><span style="width:52px">Creative intensity</span><span class="sld-plain" style="flex:1;width:auto"><i class="sld-trk"></i><i class="sld-fl" style="left:0;width:70%"></i><i class="sld-th" style="left:70%"></i></span><span class="demo-tag blue">Stronger</span></div>\n          <div class="slider-sc-row" style="border-bottom:0"><span style="width:52px">Reply length</span><span class="sld-plain" style="flex:1;width:auto"><i class="sld-trk"></i><i class="sld-fl" style="left:0;width:40%"></i><i class="sld-th" style="left:40%"></i></span><span style="font-size:12px;color:var(--text-2)">Moderate</span></div>\n        </div>',
    ],
    variants: [
      {
        when: "Continuous adjustment of volume, brightness, etc.",
        demo: '<input type="range" class="demo-range" value="40">',
      },
      {
        when: "When users need to select a range, such as a minimum and maximum price.",
        demo: '<span class="sld-plain"><i class="sld-trk"></i><i class="sld-fl" style="left:25%;width:45%"></i><i class="sld-th" style="left:25%"></i><i class="sld-th" style="left:70%"></i></span>',
      },
      {
        when: "Snap the slider to a few meaningful values.",
        demo: '<span class="sld-marks-wrap"><input type="range" class="demo-range" value="50"><span class="sld-marks"><span>0</span><span>50</span><span>100</span></span></span>',
      },
      {
        when: "This adjustment is currently unavailable",
        demo: '<input type="range" class="demo-range" value="70" disabled>',
      },
    ],
    use: [
      {
        t: "Volume or brightness",
        m: "sld-volume",
      },
      {
        t: "Price range",
        m: "sld-price",
      },
      {
        t: "Image adjustment",
        m: "sld-level",
      },
      {
        t: "A value where relative position is useful",
        m: "sld-brightness",
      },
    ],
    dont: [
      {
        t: "Ask for an exact value without displaying it",
        m: "sld-exact",
        bad: true,
      },
      {
        t: "Use a narrow track for a very large range",
        m: "sld-few",
        bad: true,
      },
      {
        t: "Hide the minimum and maximum when they matter",
        m: "sld-huge",
        bad: true,
      },
      {
        t: "Require dragging as the only accessible input method",
        m: "sld-date",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div style="max-width:360px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:12px 14px;box-shadow:var(--shadow-card)">\n          <div class="slider-sc-row"><span style="width:46px">🔊 Volume</span><span class="sld-plain" style="flex:1;width:auto"><i class="sld-trk"></i><i class="sld-fl" style="left:0;width:60%"></i><i class="sld-th" style="left:60%"></i></span><b style="width:24px;text-align:right">60</b></div>\n          <div class="slider-sc-row"><span style="width:46px">☀️ Brightness</span><span class="sld-plain" style="flex:1;width:auto"><i class="sld-trk"></i><i class="sld-fl" style="left:0;width:80%"></i><i class="sld-th" style="left:80%"></i></span><b style="width:24px;text-align:right">80</b></div>\n          <div class="slider-sc-row" style="border-bottom:0"><span style="width:46px">🎧 Bass</span><span class="sld-plain" style="flex:1;width:auto"><i class="sld-trk"></i><i class="sld-fl" style="left:0;width:35%"></i><i class="sld-th" style="left:35%"></i></span><b style="width:24px;text-align:right">35</b></div>\n        </div>',
    '<div style="max-width:360px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:12px 14px;box-shadow:var(--shadow-card)">\n          <div style="display:flex;justify-content:space-between;margin-bottom:10px"><b style="font-size:13px">Price range</b><span style="font-size:12px;color:var(--text-2)">¥100 — ¥300</span></div>\n          <span class="sld-plain" style="width:100%"><i class="sld-trk"></i><i class="sld-fl" style="left:20%;width:40%"></i><i class="sld-th" style="left:20%"></i><i class="sld-th" style="left:60%"></i></span>\n          <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-3);margin-top:2px"><span>¥0</span><span>¥500</span></div>\n          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px"><span style="font-size:12px;color:var(--text-3)">86 products have been filtered</span><button class="btn btn-primary">View results</button></div>\n        </div>',
    '<div style="max-width:420px;margin:0 auto;display:flex;gap:14px;align-items:center">\n          <div style="flex:1;background:var(--bg-soft);border:1px solid var(--border-light);border-radius:10px;height:116px;display:flex;align-items:center;justify-content:center;overflow:hidden">\n            <img src="/assets/photo-cat.png" style="width:80%;height:80%;object-fit:cover;border-radius:6px;box-shadow:var(--shadow-card)" alt="">\n          </div>\n          <div style="width:150px;flex-shrink:0">\n            <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-2);margin-bottom:6px"><span>Scale</span><b>80%</b></div>\n            <span class="sld-plain" style="width:100%"><i class="sld-trk"></i><i class="sld-fl" style="left:0;width:80%"></i><i class="sld-th" style="left:80%"></i></span>\n            <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-3);margin-top:2px"><span>10%</span><span>200%</span></div>\n          </div>\n        </div>',
    '<div style="max-width:360px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:12px 14px;box-shadow:var(--shadow-card)">\n          <div style="font-size:13px;font-weight:600;margin-bottom:4px">🤖 AI writing settings</div>\n          <div class="slider-sc-row"><span style="width:52px">Creative intensity</span><span class="sld-plain" style="flex:1;width:auto"><i class="sld-trk"></i><i class="sld-fl" style="left:0;width:70%"></i><i class="sld-th" style="left:70%"></i></span><span class="demo-tag blue">Stronger</span></div>\n          <div class="slider-sc-row" style="border-bottom:0"><span style="width:52px">Reply length</span><span class="sld-plain" style="flex:1;width:auto"><i class="sld-trk"></i><i class="sld-fl" style="left:0;width:40%"></i><i class="sld-th" style="left:40%"></i></span><span style="font-size:12px;color:var(--text-2)">Moderate</span></div>\n        </div>',
  ],
});
