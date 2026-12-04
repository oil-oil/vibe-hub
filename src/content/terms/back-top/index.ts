import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "back-top",
  name: "Back to Top Button",
  cn: "回到顶部",
  cat: "导航",
  aliases: ["BackTop"],
  tagline: "回到顶部是让用户从长页面当前位置快速返回页首的导航按钮",
  desc: "读完很长的帮助文章后可点击它回到目录。按钮不能遮挡聊天或提交入口；短页面和已有便捷目录的页面通常不需要。",
  quote: "滚到很下面之后，右下角出个按钮一键回顶部。",
  lessonPractice: {
    title:
      "手机端商品列表很长，用户滚动多屏后常要回顶部换筛选条件，右下角还有客服入口。怎样安排返回顶部？",
    options: [
      {
        id: "conditional-safe-backtop",
        label: "滚动一段距离后显示明确按钮，并避开客服入口和底部操作区",
        correct: true,
        feedback: "按钮只在长距离返回有价值时出现，避让现有操作还能保证两个入口都可点击。",
      },
      {
        id: "always-visible-short-pages",
        label: "在所有页面始终显示按钮，即使页面还没有产生滚动",
        correct: false,
        feedback: "短页面没有返回需求，常驻按钮会增加噪声并占用有限的手机操作区域。",
      },
      {
        id: "overlapping-corner-button",
        label: "固定在右下角客服按钮上方，用更高层级保证它优先可点",
        correct: false,
        feedback: "提高层级只决定谁盖住谁，不能让被遮挡的入口继续可见和可用。",
      },
    ],
    en: {
      title:
        "A long mobile product list often requires returning to filters at the top, and a support entry already occupies the bottom-right. How should Back to top work?",
      options: [
        {
          id: "conditional-safe-backtop",
          label:
            "Reveal a clearly named button after meaningful scrolling and keep it clear of support and bottom actions",
          correct: true,
          feedback:
            "It appears only when long-distance return is useful, and collision avoidance keeps both controls usable.",
        },
        {
          id: "always-visible-short-pages",
          label:
            "Show the button on every page at all times, including before any scrolling is possible",
          correct: false,
          feedback:
            "Short pages have no return need, so a persistent button adds noise and consumes limited mobile action space.",
        },
        {
          id: "overlapping-corner-button",
          label:
            "Place it over the bottom-right support control and raise its layer so it receives clicks first",
          correct: false,
          feedback:
            "Layer order only chooses which control covers the other; it does not keep both entries visible and usable.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请在商品列表滚动超过一屏后显示“回到顶部”按钮，返回后将页面定位到筛选区域。避开客服和底部购买操作，短页面不显示；测试手机安全区、键盘聚焦和减少动态效果设置。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Show a Back to top button after the product list scrolls beyond one screen and return users to the filter area. Avoid support and bottom purchase actions, hide it on short pages, and test mobile safe areas, keyboard focus, and reduced motion.",
    },
  },
  demo: '<div class="back-top-scene">\n    <i class="back-top-line" style="width:82%"></i>\n    <i class="back-top-line" style="width:64%"></i>\n    <i class="back-top-line" style="width:76%"></i>\n    <button class="back-top-btn">↑</button>\n  </div>',
  use: [
    {
      t: "<b>超长页面</b>提供一次点击返回顶部",
      m: "back-top-page",
    },
    {
      t: "列表逛完回顶部<b>换筛选条件</b>",
      m: "back-top-list",
    },
    {
      t: "手机端长页，<b>单手也能够到</b>",
      m: "back-top-mobile",
    },
    {
      t: "滚动一段距离后<b>才浮现</b>，平时不碍事",
      m: "back-top-appear",
    },
  ],
  dont: [
    {
      t: "页面较短或不需要频繁返回顶部时，通常不必加入此按钮",
      m: "back-top-short",
      bad: true,
    },
    {
      t: "按钮<b>挡住右下角</b>的操作区",
      m: "back-top-cover",
      bad: true,
    },
    {
      t: "按钮<b>尺寸过小且对比度不足</b>，难以识别和点击",
      m: "back-top-tiny",
      bad: true,
    },
    {
      t: "混入<b>其他无关功能</b>，会削弱返回顶部的明确含义",
      m: "back-top-multi",
      bad: true,
    },
  ],
  scenes: ["电商商品列表", "长文阅读页", "移动端信息流", "文档站点"],
  sceneUI: [
    '<div class="backtop-sc" style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:10px;box-shadow:var(--shadow-card)">\n      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">\n        <div style="border:1px solid var(--border-light);border-radius:8px;padding:8px">\n          <div style="height:42px;border-radius:6px;background:var(--bg-soft);display:flex;align-items:center;justify-content:center;font-size:20px">🎧</div>\n          <div style="font-size:12px;margin-top:5px">降噪耳机 Pro</div>\n          <div style="font-size:12px;color:var(--red);font-weight:700">¥ 899</div>\n        </div>\n        <div style="border:1px solid var(--border-light);border-radius:8px;padding:8px">\n          <div style="height:42px;border-radius:6px;background:var(--bg-soft);display:flex;align-items:center;justify-content:center;font-size:20px">🎒</div>\n          <div style="font-size:12px;margin-top:5px">户外双肩包</div>\n          <div style="font-size:12px;color:var(--red);font-weight:700">¥ 239</div>\n        </div>\n      </div>\n      <span class="backtop-sc-btn">↑</span>\n    </div>',
    '<div class="backtop-sc" style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <b style="font-size:13px">山系生活：周末徒步装备清单</b>\n      <div style="font-size:12px;color:var(--text-3);margin:3px 0 9px">阅读 3.2k · 约 8 分钟</div>\n      <i class="mk-line" style="width:96%"></i>\n      <i class="mk-line" style="width:88%;margin-top:6px"></i>\n      <i class="mk-line" style="width:70%;margin-top:6px"></i>\n      <span class="backtop-sc-btn">↑</span>\n    </div>',
    '<div style="display:flex;justify-content:center">\n      <div class="backtop-sc" style="width:170px;border:1px solid var(--border);border-radius:16px;background:var(--bg);padding:10px;box-shadow:var(--shadow-card)">\n        <img src="/assets/slide-summer.png" style="width:100%;height:52px;border-radius:8px;object-fit:cover;display:block" alt="">\n        <i class="mk-line" style="width:88%;margin-top:8px"></i>\n        <i class="mk-line" style="width:62%;margin-top:6px"></i>\n        <span class="backtop-sc-btn" style="width:26px;height:26px;font-size:13px;right:8px;bottom:8px">↑</span>\n      </div>\n    </div>',
    '<div class="backtop-sc" style="display:flex;border:1px solid var(--border);border-radius:10px;background:var(--bg);box-shadow:var(--shadow-card);overflow:hidden">\n      <div style="width:100px;flex:none;background:var(--bg-soft);border-right:1px solid var(--border-light);padding:10px 8px;display:flex;flex-direction:column;gap:2px">\n        <span class="menu-sc-item on" style="padding:4px 8px;font-size:12px">快速开始</span>\n        <span class="menu-sc-item" style="padding:4px 8px;font-size:12px">安装</span>\n        <span class="menu-sc-item" style="padding:4px 8px;font-size:12px">组件</span>\n        <span class="menu-sc-item" style="padding:4px 8px;font-size:12px">更新日志</span>\n      </div>\n      <div style="flex:1;min-width:0;padding:12px 14px;display:flex;flex-direction:column;gap:7px">\n        <b style="font-size:12px">快速开始</b>\n        <i class="mk-line" style="width:90%"></i>\n        <i class="mk-line" style="width:72%"></i>\n        <i class="mk-line" style="width:82%"></i>\n      </div>\n      <span class="backtop-sc-btn">↑</span>\n    </div>',
  ],
  anatomy: {
    demo: '<div class="ap" data-ap="area"><div class="back-top-scene">\n      <i class="back-top-line" style="width:82%"></i>\n      <i class="back-top-line" style="width:64%"></i>\n      <div class="ap" data-ap="btn" style="position:absolute;right:14px;bottom:14px"><button class="back-top-btn"><span class="ap" data-ap="icon">↑</span></button></div>\n    </div></div>',
    parts: [
      {
        key: "area",
        cn: "页面区域",
        en: "Viewport",
        desc: "滚动到页面较深处后，按钮再浮现",
        desc_en: "The button appears after the reader scrolls down the page",
      },
      {
        key: "btn",
        cn: "悬浮按钮",
        en: "FloatButton",
        desc: "固定右下角，点击平滑滚回顶部",
        desc_en: "Fix it in the lower-right corner; clicking scrolls smoothly to the top",
      },
      {
        key: "icon",
        cn: "图标",
        en: "Icon",
        desc: "使用清楚的向上箭头；含义不明确时补充文字说明",
        desc_en: "Use a clear upward arrow; add text when the meaning is unclear",
      },
    ],
    demo_en:
      '<div class="ap" data-ap="area"><div class="back-top-scene">\n      <i class="back-top-line" style="width:82%"></i>\n      <i class="back-top-line" style="width:64%"></i>\n      <div class="ap" data-ap="btn" style="position:absolute;right:14px;bottom:14px"><button class="back-top-btn"><span class="ap" data-ap="icon">↑</span></button></div>\n    </div></div>',
  },
  variants: [
    {
      cn: "圆形按钮",
      en: "Circle",
      demo: '<button class="back-top-btn">↑</button>',
      when: "适合常规页面的紧凑默认形态",
      when_en: "A compact default for standard pages",
      demo_en: '<button class="back-top-btn">↑</button>',
    },
    {
      cn: "方形按钮",
      en: "Square",
      demo: '<button class="back-top-btn square">↑</button>',
      when: "界面偏方正时，与其他按钮风格保持一致",
      when_en: "When the interface has a strong visual style, match its other buttons",
      demo_en: '<button class="back-top-btn square">↑</button>',
    },
    {
      cn: "带文案",
      en: "With Text",
      demo: '<button class="back-top-btn pill">↑ 顶部</button>',
      when: "需要明确说明按钮作用时",
      when_en: "When you need to clearly explain what a button does",
      demo_en: '<button class="back-top-btn pill">↑ top</button>',
    },
  ],
  en: {
    quote:
      "After someone scrolls way down, show a button in the bottom right that takes them back to the top.",
    tagline: "Return quickly to the top of a long page",
    desc: "A back-to-top control is useful after substantial scrolling, especially when important navigation sits at the top. Keep it out of the way and reveal it only after the user has moved far enough. It does not solve a poorly structured page.",
    scenes: ["Long article", "Product catalog", "Documentation", "Activity feed"],
    sceneUI: [
      '<div class="backtop-sc" style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:10px;box-shadow:var(--shadow-card)">\n      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">\n        <div style="border:1px solid var(--border-light);border-radius:8px;padding:8px">\n          <div style="height:42px;border-radius:6px;background:var(--bg-soft);display:flex;align-items:center;justify-content:center;font-size:20px">🎧</div>\n          <div style="font-size:12px;margin-top:5px">Noise Canceling Headphones Pro</div>\n          <div style="font-size:12px;color:var(--red);font-weight:700">¥ 899</div>\n        </div>\n        <div style="border:1px solid var(--border-light);border-radius:8px;padding:8px">\n          <div style="height:42px;border-radius:6px;background:var(--bg-soft);display:flex;align-items:center;justify-content:center;font-size:20px">🎒</div>\n          <div style="font-size:12px;margin-top:5px">Outdoor backpack</div>\n          <div style="font-size:12px;color:var(--red);font-weight:700">¥ 239</div>\n        </div>\n      </div>\n      <span class="backtop-sc-btn">↑</span>\n    </div>',
      '<div class="backtop-sc" style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <b style="font-size:13px">Mountain Life: Weekend Hiking Equipment Checklist</b>\n      <div style="font-size:12px;color:var(--text-3);margin:3px 0 9px">Read 3.2k · About 8 minutes</div>\n      <i class="mk-line" style="width:96%"></i>\n      <i class="mk-line" style="width:88%;margin-top:6px"></i>\n      <i class="mk-line" style="width:70%;margin-top:6px"></i>\n      <span class="backtop-sc-btn">↑</span>\n    </div>',
      '<div style="display:flex;justify-content:center">\n      <div class="backtop-sc" style="width:170px;border:1px solid var(--border);border-radius:16px;background:var(--bg);padding:10px;box-shadow:var(--shadow-card)">\n        <img src="/assets/slide-summer.png" style="width:100%;height:52px;border-radius:8px;object-fit:cover;display:block" alt="">\n        <i class="mk-line" style="width:88%;margin-top:8px"></i>\n        <i class="mk-line" style="width:62%;margin-top:6px"></i>\n        <span class="backtop-sc-btn" style="width:26px;height:26px;font-size:13px;right:8px;bottom:8px">↑</span>\n      </div>\n    </div>',
      '<div class="backtop-sc" style="display:flex;border:1px solid var(--border);border-radius:10px;background:var(--bg);box-shadow:var(--shadow-card);overflow:hidden">\n      <div style="width:100px;flex:none;background:var(--bg-soft);border-right:1px solid var(--border-light);padding:10px 8px;display:flex;flex-direction:column;gap:2px">\n        <span class="menu-sc-item on" style="padding:4px 8px;font-size:12px">Quick start</span>\n        <span class="menu-sc-item" style="padding:4px 8px;font-size:12px">Installation</span>\n        <span class="menu-sc-item" style="padding:4px 8px;font-size:12px">Component</span>\n        <span class="menu-sc-item" style="padding:4px 8px;font-size:12px">Update log</span>\n      </div>\n      <div style="flex:1;min-width:0;padding:12px 14px;display:flex;flex-direction:column;gap:7px">\n        <b style="font-size:12px">Quick Start</b>\n        <i class="mk-line" style="width:90%"></i>\n        <i class="mk-line" style="width:72%"></i>\n        <i class="mk-line" style="width:82%"></i>\n      </div>\n      <span class="backtop-sc-btn">↑</span>\n    </div>',
    ],
    variants: [
      {
        when: "A compact default for standard pages",
        demo: '<button class="back-top-btn">↑</button>',
      },
      {
        when: "When the interface has a strong visual style, match its other buttons",
        demo: '<button class="back-top-btn square">↑</button>',
      },
      {
        when: "When you need to clearly explain what a button does",
        demo: '<button class="back-top-btn pill">↑ top</button>',
      },
    ],
    use: [
      {
        t: "Long article",
        m: "back-top-page",
      },
      {
        t: "Long catalog or feed",
        m: "back-top-list",
      },
      {
        t: "Documentation page",
        m: "back-top-mobile",
      },
      {
        t: "A page whose main controls are at the top",
        m: "back-top-appear",
      },
    ],
    dont: [
      {
        t: "Show it before the user scrolls",
        m: "back-top-short",
        bad: true,
      },
      {
        t: "Use it on a short page",
        m: "back-top-cover",
        bad: true,
      },
      {
        t: "Cover mobile content or another floating action",
        m: "back-top-tiny",
        bad: true,
      },
      {
        t: "Treat it as a replacement for clear navigation and sections",
        m: "back-top-multi",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div class="backtop-sc" style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:10px;box-shadow:var(--shadow-card)">\n      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">\n        <div style="border:1px solid var(--border-light);border-radius:8px;padding:8px">\n          <div style="height:42px;border-radius:6px;background:var(--bg-soft);display:flex;align-items:center;justify-content:center;font-size:20px">🎧</div>\n          <div style="font-size:12px;margin-top:5px">Noise Canceling Headphones Pro</div>\n          <div style="font-size:12px;color:var(--red);font-weight:700">¥ 899</div>\n        </div>\n        <div style="border:1px solid var(--border-light);border-radius:8px;padding:8px">\n          <div style="height:42px;border-radius:6px;background:var(--bg-soft);display:flex;align-items:center;justify-content:center;font-size:20px">🎒</div>\n          <div style="font-size:12px;margin-top:5px">Outdoor backpack</div>\n          <div style="font-size:12px;color:var(--red);font-weight:700">¥ 239</div>\n        </div>\n      </div>\n      <span class="backtop-sc-btn">↑</span>\n    </div>',
    '<div class="backtop-sc" style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <b style="font-size:13px">Mountain Life: Weekend Hiking Equipment Checklist</b>\n      <div style="font-size:12px;color:var(--text-3);margin:3px 0 9px">Read 3.2k · About 8 minutes</div>\n      <i class="mk-line" style="width:96%"></i>\n      <i class="mk-line" style="width:88%;margin-top:6px"></i>\n      <i class="mk-line" style="width:70%;margin-top:6px"></i>\n      <span class="backtop-sc-btn">↑</span>\n    </div>',
    '<div style="display:flex;justify-content:center">\n      <div class="backtop-sc" style="width:170px;border:1px solid var(--border);border-radius:16px;background:var(--bg);padding:10px;box-shadow:var(--shadow-card)">\n        <img src="/assets/slide-summer.png" style="width:100%;height:52px;border-radius:8px;object-fit:cover;display:block" alt="">\n        <i class="mk-line" style="width:88%;margin-top:8px"></i>\n        <i class="mk-line" style="width:62%;margin-top:6px"></i>\n        <span class="backtop-sc-btn" style="width:26px;height:26px;font-size:13px;right:8px;bottom:8px">↑</span>\n      </div>\n    </div>',
    '<div class="backtop-sc" style="display:flex;border:1px solid var(--border);border-radius:10px;background:var(--bg);box-shadow:var(--shadow-card);overflow:hidden">\n      <div style="width:100px;flex:none;background:var(--bg-soft);border-right:1px solid var(--border-light);padding:10px 8px;display:flex;flex-direction:column;gap:2px">\n        <span class="menu-sc-item on" style="padding:4px 8px;font-size:12px">Quick start</span>\n        <span class="menu-sc-item" style="padding:4px 8px;font-size:12px">Installation</span>\n        <span class="menu-sc-item" style="padding:4px 8px;font-size:12px">Component</span>\n        <span class="menu-sc-item" style="padding:4px 8px;font-size:12px">Update log</span>\n      </div>\n      <div style="flex:1;min-width:0;padding:12px 14px;display:flex;flex-direction:column;gap:7px">\n        <b style="font-size:12px">Quick Start</b>\n        <i class="mk-line" style="width:90%"></i>\n        <i class="mk-line" style="width:72%"></i>\n        <i class="mk-line" style="width:82%"></i>\n      </div>\n      <span class="backtop-sc-btn">↑</span>\n    </div>',
  ],
});
