import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "space",
  name: "Space",
  cn: "间距",
  cat: "CSS 布局",
  tagline: "间距是用内容之间的留白表达关联和分组关系的布局规则",
  desc: "表单标签应靠近对应输入框，两个不同设置组之间则留出更大空白。项目应复用固定间距档位，不要为每个位置任意填写数值。",
  quote: "元素都堆在一起了，帮我把留白调舒服点：相关的靠近，不相关的分开。",
  lessonPractice: {
    title: "资料表单里，标签离自己的输入框很远，却和下一组标签挤在一起。怎样调整最能表达分组？",
    options: [
      {
        id: "same-gap",
        label: "所有标签、输入框和分组之间统一使用同一个间距",
        correct: false,
        feedback: "完全相同的距离无法说明谁属于一组，用户仍可能把标签看成下一项的说明。",
      },
      {
        id: "relationship-gaps",
        label: "缩小标签与输入框的距离，增大不同字段组的距离",
        correct: true,
        feedback: "较近表示关联，较远表示分组结束；复用固定档位后，同类关系也会保持一致。",
      },
      {
        id: "manual-blank-lines",
        label: "在文字里加入空格和空行，把当前画面推到合适位置",
        correct: false,
        feedback: "文字内容和字体变化后，手工空格会失效；间距应由布局规则表达，而不是写进内容。",
      },
    ],
    en: {
      title:
        "In a profile form, each label is far from its own field but crowded against the next label. Which adjustment best communicates grouping?",
      options: [
        {
          id: "same-gap",
          label: "Use exactly the same gap between every label, field, and group",
          correct: false,
          feedback:
            "Equal distances do not reveal which label belongs to which field, so the grouping remains ambiguous.",
        },
        {
          id: "relationship-gaps",
          label: "Reduce label-to-field spacing and increase spacing between field groups",
          correct: true,
          feedback:
            "A smaller gap signals association, while a larger gap marks a new group. Reusable spacing steps keep this relationship consistent.",
        },
        {
          id: "manual-blank-lines",
          label: "Insert spaces and blank lines into the text until the current view looks right",
          correct: false,
          feedback:
            "Manual whitespace breaks when copy or fonts change. Layout rules should express spacing relationships.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请调整资料表单间距：标签靠近自己的输入框，不同字段组之间留更大距离，并复用现有间距档位。不要用空格或空行推位置。请检查长标签和手机宽度下，分组关系仍然清楚。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Adjust the profile form spacing so labels stay close to their fields and separate field groups use a larger reusable gap. Do not position content with spaces or blank lines. Verify grouping with long labels and at mobile width.",
    },
  },
  references: [
    {
      title: "margin",
      title_en: "margin",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/margin",
    },
    {
      title: "邻近性法则",
      title_en: "Law of Proximity",
      source: "Laws of UX",
      url: "https://lawsofux.com/law-of-proximity/",
    },
  ],
  demo: '<div class="space-ruler">\n    <span class="space-block" style="width:8px"></span><span class="space-num">小</span>\n    <span class="space-block" style="width:16px"></span><span class="space-num">中</span>\n    <span class="space-block" style="width:24px"></span><span class="space-num">大</span>\n  </div>',
  demoDetail:
    '<div style="display:flex;flex-direction:column;align-items:center;gap:20px">\n    <div class="space-ruler">\n      <span class="space-block" style="width:8px"></span><span class="space-num">小</span>\n      <span class="space-block" style="width:16px"></span><span class="space-num">中</span>\n      <span class="space-block" style="width:24px"></span><span class="space-num">大</span>\n    </div>\n    <div class="space-formdemo">\n      <div class="space-field"><label>姓名</label><input class="demo-input" type="text" value="林小hu"></div>\n      <div class="space-field"><label>邮箱</label><input class="demo-input" type="text" placeholder="you@example.com"></div>\n    </div>\n  </div>',
  use: [
    {
      t: "<b>分组相关内容</b>：标签贴着输入框，离下一组远一点",
      m: "space-form",
    },
    {
      t: "<b>卡片内留白</b>：内容别顶着边框，留一圈呼吸感",
      m: "space-card",
    },
    {
      t: "<b>按钮之间留缝</b>：根据按钮大小和关系留出清楚间隔",
      m: "space-buttons",
    },
    {
      t: "<b>复用间距档位</b>：让相同关系保持一致",
      m: "space-scale",
    },
  ],
  dont: [
    {
      t: "<b>所有间距都一样</b>：无法区分组内与组间关系",
      m: "space-even",
      bad: true,
    },
    {
      t: "<b>间距太小</b>：元素互相紧贴，分组和层级难以辨认",
      m: "space-tight",
      bad: true,
    },
    {
      t: "<b>间距忽大忽小没规律</b>：同类关系使用了不同距离",
      m: "space-random",
      bad: true,
    },
    {
      t: "用<b>空格或空行模拟间距</b>：更换字体或内容后容易错位",
      m: "space-hack",
      bad: true,
    },
  ],
  scenes: ["表单字段分组", "卡片内边距", "按钮组间隔", "列表呼吸感"],
  sceneUI: [
    '<div style="max-width:280px;margin:0 auto">\n      <div style="font-size:12px;font-weight:500;color:var(--text)">姓名</div>\n      <div class="space-sc-gap" style="height:4px"></div>\n      <input class="demo-input" style="width:100%" value="林小hu">\n      <div class="space-sc-gap" style="height:16px"></div>\n      <div style="font-size:12px;font-weight:500;color:var(--text)">邮箱</div>\n      <div class="space-sc-gap" style="height:4px"></div>\n      <input class="demo-input" style="width:100%" placeholder="you@example.com">\n      <div style="font-size:12px;color:var(--text-3);margin-top:8px;text-align:center">标签靠近对应输入框，不同字段组之间拉开距离</div>\n    </div>',
    '<div style="max-width:300px;margin:0 auto">\n      <div style="background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:14px;box-shadow:var(--shadow-card)">\n        <div style="position:relative;border:1px dashed var(--brand);border-radius:8px;padding:8px 10px">\n          <span style="position:absolute;top:-8px;left:8px;background:var(--bg);padding:0 4px;font-size:12px;color:var(--brand)">内边距</span>\n          <div style="font-size:13px;font-weight:600;color:var(--text);margin-bottom:2px">项目动态</div>\n          <div style="font-size:12px;color:var(--text-2);line-height:1.6">林小hu 完成了「首页改版」的原型评审</div>\n        </div>\n      </div>\n      <div style="font-size:12px;color:var(--text-3);margin-top:8px;text-align:center">内容与卡片边框之间保留一致的内边距</div>\n    </div>',
    '<div style="max-width:340px;margin:0 auto">\n      <div style="border:1px solid var(--border);border-radius:12px;overflow:hidden;background:var(--bg)">\n        <div style="padding:12px 16px">\n          <div style="font-size:13px;font-weight:600;color:var(--text);margin-bottom:2px">保存对「设计规范」的修改？</div>\n          <div style="font-size:12px;color:var(--text-3)">当前有 2 处未保存的改动</div>\n        </div>\n        <div style="display:flex;align-items:center;justify-content:flex-end;padding:10px 16px;border-top:1px solid var(--border-light);background:var(--bg-soft)">\n          <button class="btn btn-outline">取消</button>\n          <span class="space-sc-gap-h" style="width:8px"></span>\n          <button class="btn btn-primary">保存</button>\n        </div>\n      </div>\n      <div style="font-size:12px;color:var(--text-3);margin-top:8px;text-align:center">按钮之间留出清楚间隔，不挤也不分家</div>\n    </div>',
    '<div style="max-width:340px;margin:0 auto">\n      <div style="border:1px solid var(--border);border-radius:12px;background:var(--bg);padding:2px 14px">\n        <div style="display:flex;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid var(--border-light)">\n          <img src="/assets/avatar-fox.png" style="width:24px;height:24px;border-radius:50%;flex:none" alt="">\n          <div style="flex:1;min-width:0"><div style="font-size:12px;font-weight:500;color:var(--text)">设计评审</div><div style="font-size:12px;color:var(--text-3)">今天 14:00 · 3 人参加</div></div>\n          <span class="demo-tag blue">待开始</span>\n        </div>\n        <div style="display:flex;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid var(--border-light)">\n          <img src="/assets/avatar-robot.png" style="width:24px;height:24px;border-radius:50%;flex:none" alt="">\n          <div style="flex:1;min-width:0"><div style="font-size:12px;font-weight:500;color:var(--text)">需求对齐会</div><div style="font-size:12px;color:var(--text-3)">明天 10:30 · 6 人参加</div></div>\n          <span class="demo-tag gray">已确认</span>\n        </div>\n        <div style="display:flex;align-items:center;gap:8px;padding:10px 0">\n          <img src="/assets/avatar-fox.png" style="width:24px;height:24px;border-radius:50%;flex:none" alt="">\n          <div style="flex:1;min-width:0"><div style="font-size:12px;font-weight:500;color:var(--text)">版本发布走查</div><div style="font-size:12px;color:var(--text-3)">周五 16:00 · 全员</div></div>\n          <span class="demo-tag green">进行中</span>\n        </div>\n      </div>\n      <div style="font-size:12px;color:var(--text-3);margin-top:8px;text-align:center">每行保持一致的纵向留白，列表更容易扫读</div>\n    </div>',
  ],
  anatomy: {
    demo: '<span class="ap" data-ap="margin"><span class="space-anat-outer">\n      <span class="ap" data-ap="padding"><span class="space-anat-card">\n        <span class="ap" data-ap="gap"><span class="space-anat-inner"><i></i><i></i></span></span>\n      </span></span>\n    </span></span>',
    parts: [
      {
        key: "margin",
        cn: "外边距",
        en: "Margin",
        desc: "这个卡片和别人之间的距离",
        desc_en: "The space between this card and other elements",
      },
      {
        key: "padding",
        cn: "内边距",
        en: "Padding",
        desc: "内容和卡片边框之间的留白",
        desc_en: "The space between content and the card border",
      },
      {
        key: "gap",
        cn: "元素间距",
        en: "Gap",
        desc: "内部元素互相之间的距离",
        desc_en: "The distance between internal elements",
      },
    ],
    demo_en:
      '<span class="ap" data-ap="margin"><span class="space-anat-outer">\n      <span class="ap" data-ap="padding"><span class="space-anat-card">\n        <span class="ap" data-ap="gap"><span class="space-anat-inner"><i></i><i></i></span></span>\n      </span></span>\n    </span></span>',
  },
  variants: [
    {
      cn: "紧凑",
      en: "Compact · 4px",
      demo: '<div class="space-row" style="gap:4px"><span class="space-box"></span><span class="space-box"></span><span class="space-box"></span></div>',
      when: "同组小元素贴紧一点，如图标和文字",
      when_en: "Place small elements in the same group closer together, such as icons and text",
      demo_en:
        '<div class="space-row" style="gap:4px"><span class="space-box"></span><span class="space-box"></span><span class="space-box"></span></div>',
    },
    {
      cn: "适中",
      en: "Medium · 8px",
      demo: '<div class="space-row" style="gap:8px"><span class="space-box"></span><span class="space-box"></span><span class="space-box"></span></div>',
      when: "同组元素之间的默认距离",
      when_en: "Default distance between elements in the same group",
      demo_en:
        '<div class="space-row" style="gap:8px"><span class="space-box"></span><span class="space-box"></span><span class="space-box"></span></div>',
    },
    {
      cn: "宽松",
      en: "Loose · 16px",
      demo: '<div class="space-row" style="gap:16px"><span class="space-box"></span><span class="space-box"></span><span class="space-box"></span></div>',
      when: "不同模块之间拉开，分组更清楚",
      when_en: "When separate modules need clearer grouping.",
      demo_en:
        '<div class="space-row" style="gap:16px"><span class="space-box"></span><span class="space-box"></span><span class="space-box"></span></div>',
    },
  ],
  en: {
    quote:
      "Everything feels piled together. Adjust the spacing so related things stay close and separate things have room.",
    tagline: "Use empty space to show which things belong together",
    desc: "Related items should sit close together, while separate groups need more room between them. That empty room is spacing. A product usually defines a small spacing scale so pages follow a visible rhythm instead of using a new value each time.",
    scenes: ["Form fields", "Card content", "Page sections", "Navigation groups"],
    demo: '<div class="space-ruler">\n    <span class="space-block" style="width:8px"></span><span class="space-num">Small</span>\n    <span class="space-block" style="width:16px"></span><span class="space-num">medium</span>\n    <span class="space-block" style="width:24px"></span><span class="space-num">Large</span>\n  </div>',
    demoDetail:
      '<div style="display:flex;flex-direction:column;align-items:center;gap:20px">\n    <div class="space-ruler">\n      <span class="space-block" style="width:8px"></span><span class="space-num">Small</span>\n      <span class="space-block" style="width:16px"></span><span class="space-num">medium</span>\n      <span class="space-block" style="width:24px"></span><span class="space-num">Large</span>\n    </div>\n    <div class="space-formdemo">\n      <div class="space-field"><label>Name</label><input class="demo-input" type="text" value="Alex Chen"></div>\n      <div class="space-field"><label>Email</label><input class="demo-input" type="text" placeholder="you@example.com"></div>\n    </div>\n  </div>',
    sceneUI: [
      '<div style="max-width:280px;margin:0 auto">\n      <div style="font-size:12px;font-weight:500;color:var(--text)">Name</div>\n      <div class="space-sc-gap" style="height:4px"></div>\n      <input class="demo-input" style="width:100%" value="Alex Chen">\n      <div class="space-sc-gap" style="height:16px"></div>\n      <div style="font-size:12px;font-weight:500;color:var(--text)">Email</div>\n      <div class="space-sc-gap" style="height:4px"></div>\n      <input class="demo-input" style="width:100%" placeholder="you@example.com">\n      <div style="font-size:12px;color:var(--text-3);margin-top:8px;text-align:center">The label is close to the corresponding input box, and the distance between different field groups is increased</div>\n    </div>',
      '<div style="max-width:300px;margin:0 auto">\n      <div style="background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:14px;box-shadow:var(--shadow-card)">\n        <div style="position:relative;border:1px dashed var(--brand);border-radius:8px;padding:8px 10px">\n          <span style="position:absolute;top:-8px;left:8px;background:var(--bg);padding:0 4px;font-size:12px;color:var(--brand)">Padding</span>\n          <div style="font-size:13px;font-weight:600;color:var(--text);margin-bottom:2px">Project activity</div>\n          <div style="font-size:12px;color:var(--text-2);line-height:1.6">Alex Chen finished reviewing the homepage prototype</div>\n        </div>\n      </div>\n      <div style="font-size:12px;color:var(--text-3);margin-top:8px;text-align:center">Keep the padding consistent on every side of the card</div>\n    </div>',
      '<div style="max-width:340px;margin:0 auto">\n      <div style="border:1px solid var(--border);border-radius:12px;overflow:hidden;background:var(--bg)">\n        <div style="padding:12px 16px">\n          <div style="font-size:13px;font-weight:600;color:var(--text);margin-bottom:2px">Save changes to "Design Specifications"?</div>\n          <div style="font-size:12px;color:var(--text-3)">You have 2 unsaved changes</div>\n        </div>\n        <div style="display:flex;align-items:center;justify-content:flex-end;padding:10px 16px;border-top:1px solid var(--border-light);background:var(--bg-soft)">\n          <button class="btn btn-outline">Cancel</button>\n          <span class="space-sc-gap-h" style="width:8px"></span>\n          <button class="btn btn-primary">Save</button>\n        </div>\n      </div>\n      <div style="font-size:12px;color:var(--text-3);margin-top:8px;text-align:center">Use consistent spacing to keep related buttons grouped and easy to scan</div>\n    </div>',
      '<div style="max-width:340px;margin:0 auto">\n      <div style="border:1px solid var(--border);border-radius:12px;background:var(--bg);padding:2px 14px">\n        <div style="display:flex;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid var(--border-light)">\n          <img src="/assets/avatar-fox.png" style="width:24px;height:24px;border-radius:50%;flex:none" alt="">\n          <div style="flex:1;min-width:0"><div style="font-size:12px;font-weight:500;color:var(--text)">Design review</div><div style="font-size:12px;color:var(--text-3)">Today, 2:00 PM · 3 attendees</div></div>\n          <span class="demo-tag blue">Not started</span>\n        </div>\n        <div style="display:flex;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid var(--border-light)">\n          <img src="/assets/avatar-robot.png" style="width:24px;height:24px;border-radius:50%;flex:none" alt="">\n          <div style="flex:1;min-width:0"><div style="font-size:12px;font-weight:500;color:var(--text)">Requirements alignment meeting</div><div style="font-size:12px;color:var(--text-3)">Tomorrow, 10:30 AM · 6 attendees</div></div>\n          <span class="demo-tag gray">Confirmed</span>\n        </div>\n        <div style="display:flex;align-items:center;gap:8px;padding:10px 0">\n          <img src="/assets/avatar-fox.png" style="width:24px;height:24px;border-radius:50%;flex:none" alt="">\n          <div style="flex:1;min-width:0"><div style="font-size:12px;font-weight:500;color:var(--text)">Release review</div><div style="font-size:12px;color:var(--text-3)">Friday 16:00 · All members</div></div>\n          <span class="demo-tag green">In progress</span>\n        </div>\n      </div>\n      <div style="font-size:12px;color:var(--text-3);margin-top:8px;text-align:center">Use consistent vertical spacing so each row is easy to scan</div>\n    </div>',
    ],
    variants: [
      {
        when: "Place small elements in the same group closer together, such as icons and text",
        demo: '<div class="space-row" style="gap:4px"><span class="space-box"></span><span class="space-box"></span><span class="space-box"></span></div>',
      },
      {
        when: "Default distance between elements in the same group",
        demo: '<div class="space-row" style="gap:8px"><span class="space-box"></span><span class="space-box"></span><span class="space-box"></span></div>',
      },
      {
        when: "When separate modules need clearer grouping.",
        demo: '<div class="space-row" style="gap:16px"><span class="space-box"></span><span class="space-box"></span><span class="space-box"></span></div>',
      },
    ],
    use: [
      {
        t: "Keep a label close to the field it describes",
        m: "space-form",
      },
      {
        t: "Separate one content group from the next",
        m: "space-card",
      },
      {
        t: "Give text and controls enough room to breathe",
        m: "space-buttons",
      },
      {
        t: "Build a reusable spacing scale for the whole product",
        m: "space-scale",
      },
    ],
    dont: [
      {
        t: "Choose a different spacing value for every element",
        m: "space-even",
        bad: true,
      },
      {
        t: "Use empty space to hide a weak information structure",
        m: "space-tight",
        bad: true,
      },
      {
        t: "Leave related items farther apart than unrelated groups",
        m: "space-random",
        bad: true,
      },
      {
        t: "Add large gaps that force unnecessary scrolling",
        m: "space-hack",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div style="max-width:280px;margin:0 auto">\n      <div style="font-size:12px;font-weight:500;color:var(--text)">Name</div>\n      <div class="space-sc-gap" style="height:4px"></div>\n      <input class="demo-input" style="width:100%" value="Alex Chen">\n      <div class="space-sc-gap" style="height:16px"></div>\n      <div style="font-size:12px;font-weight:500;color:var(--text)">Email</div>\n      <div class="space-sc-gap" style="height:4px"></div>\n      <input class="demo-input" style="width:100%" placeholder="you@example.com">\n      <div style="font-size:12px;color:var(--text-3);margin-top:8px;text-align:center">The label is close to the corresponding input box, and the distance between different field groups is increased</div>\n    </div>',
    '<div style="max-width:300px;margin:0 auto">\n      <div style="background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:14px;box-shadow:var(--shadow-card)">\n        <div style="position:relative;border:1px dashed var(--brand);border-radius:8px;padding:8px 10px">\n          <span style="position:absolute;top:-8px;left:8px;background:var(--bg);padding:0 4px;font-size:12px;color:var(--brand)">Padding</span>\n          <div style="font-size:13px;font-weight:600;color:var(--text);margin-bottom:2px">Project activity</div>\n          <div style="font-size:12px;color:var(--text-2);line-height:1.6">Alex Chen finished reviewing the homepage prototype</div>\n        </div>\n      </div>\n      <div style="font-size:12px;color:var(--text-3);margin-top:8px;text-align:center">Keep the padding consistent on every side of the card</div>\n    </div>',
    '<div style="max-width:340px;margin:0 auto">\n      <div style="border:1px solid var(--border);border-radius:12px;overflow:hidden;background:var(--bg)">\n        <div style="padding:12px 16px">\n          <div style="font-size:13px;font-weight:600;color:var(--text);margin-bottom:2px">Save changes to "Design Specifications"?</div>\n          <div style="font-size:12px;color:var(--text-3)">You have 2 unsaved changes</div>\n        </div>\n        <div style="display:flex;align-items:center;justify-content:flex-end;padding:10px 16px;border-top:1px solid var(--border-light);background:var(--bg-soft)">\n          <button class="btn btn-outline">Cancel</button>\n          <span class="space-sc-gap-h" style="width:8px"></span>\n          <button class="btn btn-primary">Save</button>\n        </div>\n      </div>\n      <div style="font-size:12px;color:var(--text-3);margin-top:8px;text-align:center">Use consistent spacing to keep related buttons grouped and easy to scan</div>\n    </div>',
    '<div style="max-width:340px;margin:0 auto">\n      <div style="border:1px solid var(--border);border-radius:12px;background:var(--bg);padding:2px 14px">\n        <div style="display:flex;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid var(--border-light)">\n          <img src="/assets/avatar-fox.png" style="width:24px;height:24px;border-radius:50%;flex:none" alt="">\n          <div style="flex:1;min-width:0"><div style="font-size:12px;font-weight:500;color:var(--text)">Design review</div><div style="font-size:12px;color:var(--text-3)">Today, 2:00 PM · 3 attendees</div></div>\n          <span class="demo-tag blue">Not started</span>\n        </div>\n        <div style="display:flex;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid var(--border-light)">\n          <img src="/assets/avatar-robot.png" style="width:24px;height:24px;border-radius:50%;flex:none" alt="">\n          <div style="flex:1;min-width:0"><div style="font-size:12px;font-weight:500;color:var(--text)">Requirements alignment meeting</div><div style="font-size:12px;color:var(--text-3)">Tomorrow, 10:30 AM · 6 attendees</div></div>\n          <span class="demo-tag gray">Confirmed</span>\n        </div>\n        <div style="display:flex;align-items:center;gap:8px;padding:10px 0">\n          <img src="/assets/avatar-fox.png" style="width:24px;height:24px;border-radius:50%;flex:none" alt="">\n          <div style="flex:1;min-width:0"><div style="font-size:12px;font-weight:500;color:var(--text)">Release review</div><div style="font-size:12px;color:var(--text-3)">Friday 16:00 · All members</div></div>\n          <span class="demo-tag green">In progress</span>\n        </div>\n      </div>\n      <div style="font-size:12px;color:var(--text-3);margin-top:8px;text-align:center">Use consistent vertical spacing so each row is easy to scan</div>\n    </div>',
  ],
});
