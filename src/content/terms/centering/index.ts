import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "centering",
  name: "Centering",
  cn: "居中",
  cat: "CSS 布局",
  tagline: "居中是把文字、元素或一组内容在容器的水平、垂直或两条轴上对齐到中间的布局方式",
  desc: "按钮组可用{c:flex}居中，网格单元可用{c:grid}的 place-items。文字和定宽块有各自做法；absolute 加 transform 适合浮层，不应作为普通内容的默认方案。",
  quote: "这个框帮我水平垂直都居中——怎么就那么难？",
  lessonPractice: {
    title:
      "空状态的图标和文案高度会随语言变化，但它们要始终在内容区域水平、垂直居中。怎样实现更合适？",
    options: [
      {
        id: "parent-axis-centering",
        label: "让父容器使用 Flex 或 Grid，在水平和垂直两条轴上居中",
        correct: true,
        feedback: "父级对齐不依赖空状态自身尺寸，内容变高、容器变宽时仍能保持双轴居中。",
      },
      {
        id: "fixed-margins",
        label: "根据当前截图给空状态写固定上外边距和左外边距",
        correct: false,
        feedback: "固定偏移只匹配当前尺寸，语言、视口或内容高度变化后中心位置会失准。",
      },
      {
        id: "absolute-fixed-offsets",
        label: "把内容绝对定位到一组固定 top 和 left 数值，不考虑自身大小",
        correct: false,
        feedback: "固定坐标没有补偿元素自身宽高，也不能跟随容器尺寸变化保持真正居中。",
      },
    ],
    en: {
      title:
        "An empty state's icon and copy change height by language, but must stay horizontally and vertically centered in the content area. What is the better approach?",
      options: [
        {
          id: "parent-axis-centering",
          label:
            "Use Flex or Grid on the parent and center along both horizontal and vertical axes",
          correct: true,
          feedback:
            "Parent alignment does not depend on the empty state's own size, so it remains centered as content and container change.",
        },
        {
          id: "fixed-margins",
          label: "Set fixed top and left margins based on the current screenshot",
          correct: false,
          feedback:
            "Fixed offsets only fit the current dimensions and drift when language, viewport, or content height changes.",
        },
        {
          id: "absolute-fixed-offsets",
          label:
            "Absolutely position the content at fixed top and left values without considering its size",
          correct: false,
          feedback:
            "Fixed coordinates do not compensate for the element's own dimensions or adapt to its container.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请在空状态的父容器上使用 Flex 或 Grid 做水平、垂直居中，不要用截图对应的固定 margin 或坐标。确保容器有明确可用高度，并用中英文、手机宽度和长文案验证中心位置不变。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Center the empty state through Flex or Grid on its parent, not screenshot-specific margins or coordinates. Ensure the container has a defined available height, then test Chinese, English, mobile width, and long copy.",
    },
  },
  references: [
    {
      title: "CSS 居中完全指南",
      title_en: "Centering in CSS: A Complete Guide",
      source: "CSS-Tricks",
      url: "https://css-tricks.com/centering-css-complete-guide/",
    },
  ],
  demo: '<div class="ctr-demo">\n    <div class="ctr-demo-col">\n      <div class="ctr-demo-box flex"><span class="ctr-demo-item"></span></div>\n      <span class="ctr-demo-label">flex</span>\n    </div>\n    <div class="ctr-demo-col">\n      <div class="ctr-demo-box grid"><span class="ctr-demo-item"></span></div>\n      <span class="ctr-demo-label">grid</span>\n    </div>\n    <div class="ctr-demo-col">\n      <div class="ctr-demo-box abs"><span class="ctr-demo-item"></span></div>\n      <span class="ctr-demo-label">absolute</span>\n    </div>\n  </div>',
  use: [
    {
      t: "父容器使用 Flex 时，在两条轴上设置居中",
      m: "flex-center",
    },
    {
      t: "父容器使用 Grid 时，可以用 place-items 居中",
      m: "ctr-grid",
    },
    {
      t: "<b>文字水平居中</b>：text-align: center，只管水平方向",
      m: "ctr-text",
    },
    {
      t: "<b>定宽块级元素水平居中</b>：margin: 0 auto，见 {c:margin}",
      m: "margin-auto",
    },
  ],
  dont: [
    {
      t: "为普通布局优先用 <b>flex 或 grid</b>：table/table-cell 仍可用于兼容旧实现或表格语义，不必一概否定",
      m: "ctr-table",
      bad: true,
    },
    {
      t: "不要用多处 <b>margin 固定偏移</b>定位：容器宽度变化时会失准",
      m: "ctr-margin-hack",
      bad: true,
    },
    {
      t: "绝对定位居中还要用 transform 修正元素自身尺寸",
      m: "ctr-abs-half",
      bad: true,
    },
    {
      t: "块级元素撑满宽度时，自动外边距看不出居中效果",
      m: "ctr-auto-nowidth",
      bad: true,
    },
  ],
  scenes: ["登录卡片放页面正中", "空状态插图居中", "标题文字居中", "定宽容器水平居中"],
  sceneUI: [
    '<div style="display:flex;align-items:center;justify-content:center;height:152px;background:var(--bg-soft);border:1px solid var(--border-light);border-radius:8px">\n      <div style="width:220px;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:14px 16px;box-shadow:var(--shadow-card)">\n        <div style="font-size:13px;font-weight:600;text-align:center;margin-bottom:10px">登录 Vibe</div>\n        <input class="demo-input" style="width:100%;margin-bottom:8px" value="you@example.com">\n        <button class="btn btn-primary" style="width:100%">登 录</button>\n      </div>\n    </div>',
    '<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:140px;text-align:center;background:var(--bg);border:1px solid var(--border-light);border-radius:8px">\n      <img src="/assets/empty-box.png" style="width:66px;height:52px;object-fit:contain" alt="">\n      <div style="font-size:12px;font-weight:600;margin-top:6px">暂无收藏</div>\n      <div style="font-size:12px;color:var(--text-3);margin-top:2px">去逛逛，把喜欢的组件收藏起来</div>\n    </div>',
    '<div style="text-align:center;padding:12px 0 14px">\n      <span class="demo-tag blue">新功能上线</span>\n      <div style="font-size:17px;font-weight:700;margin:10px 0 5px">像聊天一样写前端</div>\n      <div style="font-size:12px;color:var(--text-2);margin-bottom:12px">描述你想要的效果，剩下的交给 AI</div>\n      <button class="btn btn-primary">立即体验</button>\n      <button class="btn btn-text">查看演示 →</button>\n    </div>',
    '<div style="display:flex;height:150px;background:var(--bg-soft);border:1px solid var(--border-light);border-radius:8px;overflow:hidden">\n      <div style="flex:1"></div>\n      <div style="width:58%;background:var(--bg);border-left:1px solid var(--border-light);border-right:1px solid var(--border-light);padding:12px 16px">\n        <div style="font-size:13px;font-weight:600;margin-bottom:8px">为什么居中这么难？</div>\n        <div style="display:flex;flex-direction:column;gap:6px">\n          <i class="mk-line" style="width:100%"></i>\n          <i class="mk-line" style="width:92%"></i>\n          <i class="mk-line" style="width:96%"></i>\n          <i class="mk-line" style="width:60%"></i>\n        </div>\n      </div>\n      <div style="flex:1"></div>\n    </div>',
  ],
  anatomy: {
    demo: '<span class="ctr-anat"><span class="ap" data-ap="container"><span class="ctr-anat-box"><span class="ap" data-ap="item"><span class="ctr-anat-item">元素</span></span></span></span><span class="ctr-anat-axes"><span class="ap" data-ap="main"><span class="ctr-anat-axis">主轴：justify-content: center</span></span><span class="ap" data-ap="cross"><span class="ctr-anat-axis">交叉轴：align-items: center</span></span></span></span>',
    parts: [
      {
        key: "container",
        cn: "容器",
        en: "Container",
        desc: "写上 display: flex 的父元素，居中都是它说了算",
        desc_en: "Set display: flex on the parent so it controls how its children are aligned.",
      },
      {
        key: "item",
        cn: "居中元素",
        en: "Centered Item",
        desc: "被放到正中间的那个子元素",
        desc_en: "The child element being centered",
      },
      {
        key: "main",
        cn: "主轴对齐",
        en: "Justify Content",
        desc: "justify-content: center，管主轴方向的居中",
        desc_en: "justify-content: center aligns the child along the main axis.",
      },
      {
        key: "cross",
        cn: "交叉轴对齐",
        en: "Align Items",
        desc: "align-items: center，管交叉轴方向的居中",
        desc_en: "align-items: center aligns the child along the cross axis.",
      },
    ],
    demo_en:
      '<span class="ctr-anat"><span class="ap" data-ap="container"><span class="ctr-anat-box"><span class="ap" data-ap="item"><span class="ctr-anat-item">Element</span></span></span></span><span class="ctr-anat-axes"><span class="ap" data-ap="main"><span class="ctr-anat-axis">Main axis: justify-content: center</span></span><span class="ap" data-ap="cross"><span class="ctr-anat-axis">Cross axis: align-items: center</span></span></span></span>',
  },
  variants: [
    {
      cn: "Flex 居中",
      en: "Flex",
      demo: '<span style="display:flex;align-items:center;justify-content:center;width:76px;height:46px;background:var(--bg);border:1px solid var(--border);border-radius:7px"><span class="ctr-v-item"></span></span>',
      when: "普通容器中最常用的居中方法",
      when_en: "The most commonly used centering method in ordinary containers",
      demo_en:
        '<span style="display:flex;align-items:center;justify-content:center;width:76px;height:46px;background:var(--bg);border:1px solid var(--border);border-radius:7px"><span class="ctr-v-item"></span></span>',
    },
    {
      cn: "Grid 居中",
      en: "Grid",
      demo: '<span style="display:grid;place-items:center;width:76px;height:46px;background:var(--bg);border:1px solid var(--border);border-radius:7px"><span class="ctr-v-item"></span></span>',
      when: "父元素已经是 grid 时最省字",
      when_en: "It is most economical when the parent element is already grid",
      demo_en:
        '<span style="display:grid;place-items:center;width:76px;height:46px;background:var(--bg);border:1px solid var(--border);border-radius:7px"><span class="ctr-v-item"></span></span>',
    },
    {
      cn: "绝对定位居中",
      en: "Absolute",
      demo: '<span style="position:relative;display:inline-block;width:76px;height:46px;background:var(--bg);border:1px solid var(--border);border-radius:7px"><span class="ctr-v-item" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)"></span></span>',
      when: "老代码里常见，能认出来就行",
      when_en: "It’s common in old codes, just recognize it",
      demo_en:
        '<span style="position:relative;display:inline-block;width:76px;height:46px;background:var(--bg);border:1px solid var(--border);border-radius:7px"><span class="ctr-v-item" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)"></span></span>',
    },
  ],
  en: {
    quote: "Can you center this box both horizontally and vertically? Why is that always so hard?",
    tagline: "Align an element to the middle of the available space",
    desc: "Centering may mean horizontal alignment, vertical alignment, or both. Text can use text alignment, a fixed-width block can use automatic margins, and flexible layouts can use {c:flex} or {c:grid}. Start by identifying what should be centered inside which container.",
    scenes: ["Empty state", "Dialog content", "Login panel", "Loading indicator"],
    sceneUI: [
      '<div style="display:flex;align-items:center;justify-content:center;height:152px;background:var(--bg-soft);border:1px solid var(--border-light);border-radius:8px">\n      <div style="width:220px;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:14px 16px;box-shadow:var(--shadow-card)">\n        <div style="font-size:13px;font-weight:600;text-align:center;margin-bottom:10px">Login Vibe</div>\n        <input class="demo-input" style="width:100%;margin-bottom:8px" value="you@example.com">\n        <button class="btn btn-primary" style="width:100%">Log in</button>\n      </div>\n    </div>',
      '<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:140px;text-align:center;background:var(--bg);border:1px solid var(--border-light);border-radius:8px">\n      <img src="/assets/empty-box.png" style="width:66px;height:52px;object-fit:contain" alt="">\n      <div style="font-size:12px;font-weight:600;margin-top:6px">No favorites yet</div>\n      <div style="font-size:12px;color:var(--text-3);margin-top:2px">Go shopping and collect your favorite components</div>\n    </div>',
      '<div style="text-align:center;padding:12px 0 14px">\n      <span class="demo-tag blue">New feature available</span>\n      <div style="font-size:17px;font-weight:700;margin:10px 0 5px">Write the front end like chat</div>\n      <div style="font-size:12px;color:var(--text-2);margin-bottom:12px">Describe the effect you want and leave the rest to AI</div>\n      <button class="btn btn-primary">Try it now</button>\n      <button class="btn btn-text">View demo →</button>\n    </div>',
      '<div style="display:flex;height:150px;background:var(--bg-soft);border:1px solid var(--border-light);border-radius:8px;overflow:hidden">\n      <div style="flex:1"></div>\n      <div style="width:58%;background:var(--bg);border-left:1px solid var(--border-light);border-right:1px solid var(--border-light);padding:12px 16px">\n        <div style="font-size:13px;font-weight:600;margin-bottom:8px">Why is centering so difficult? </div>\n        <div style="display:flex;flex-direction:column;gap:6px">\n          <i class="mk-line" style="width:100%"></i>\n          <i class="mk-line" style="width:92%"></i>\n          <i class="mk-line" style="width:96%"></i>\n          <i class="mk-line" style="width:60%"></i>\n        </div>\n      </div>\n      <div style="flex:1"></div>\n    </div>',
    ],
    variants: [
      {
        when: "The most commonly used centering method in ordinary containers",
        demo: '<span style="display:flex;align-items:center;justify-content:center;width:76px;height:46px;background:var(--bg);border:1px solid var(--border);border-radius:7px"><span class="ctr-v-item"></span></span>',
      },
      {
        when: "It is most economical when the parent element is already grid",
        demo: '<span style="display:grid;place-items:center;width:76px;height:46px;background:var(--bg);border:1px solid var(--border);border-radius:7px"><span class="ctr-v-item"></span></span>',
      },
      {
        when: "It’s common in old codes, just recognize it",
        demo: '<span style="position:relative;display:inline-block;width:76px;height:46px;background:var(--bg);border:1px solid var(--border);border-radius:7px"><span class="ctr-v-item" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)"></span></span>',
      },
    ],
    use: [
      {
        t: "Center text inside a heading or button",
        m: "flex-center",
      },
      {
        t: "Center a fixed-width content column",
        m: "ctr-grid",
      },
      {
        t: "Center an empty state in a panel",
        m: "ctr-text",
      },
      {
        t: "Align an item on both axes in a known container",
        m: "margin-auto",
      },
    ],
    dont: [
      {
        t: "Use absolute offsets without knowing the container size",
        m: "ctr-table",
        bad: true,
      },
      {
        t: "Center long body text when left alignment is easier to read",
        m: "ctr-margin-hack",
        bad: true,
      },
      {
        t: "Add spaces or line breaks until something looks centered",
        m: "ctr-abs-half",
        bad: true,
      },
      {
        t: "Apply centering to the whole page when only one child needs it",
        m: "ctr-auto-nowidth",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div style="display:flex;align-items:center;justify-content:center;height:152px;background:var(--bg-soft);border:1px solid var(--border-light);border-radius:8px">\n      <div style="width:220px;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:14px 16px;box-shadow:var(--shadow-card)">\n        <div style="font-size:13px;font-weight:600;text-align:center;margin-bottom:10px">Login Vibe</div>\n        <input class="demo-input" style="width:100%;margin-bottom:8px" value="you@example.com">\n        <button class="btn btn-primary" style="width:100%">Log in</button>\n      </div>\n    </div>',
    '<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:140px;text-align:center;background:var(--bg);border:1px solid var(--border-light);border-radius:8px">\n      <img src="/assets/empty-box.png" style="width:66px;height:52px;object-fit:contain" alt="">\n      <div style="font-size:12px;font-weight:600;margin-top:6px">No favorites yet</div>\n      <div style="font-size:12px;color:var(--text-3);margin-top:2px">Go shopping and collect your favorite components</div>\n    </div>',
    '<div style="text-align:center;padding:12px 0 14px">\n      <span class="demo-tag blue">New feature available</span>\n      <div style="font-size:17px;font-weight:700;margin:10px 0 5px">Write the front end like chat</div>\n      <div style="font-size:12px;color:var(--text-2);margin-bottom:12px">Describe the effect you want and leave the rest to AI</div>\n      <button class="btn btn-primary">Try it now</button>\n      <button class="btn btn-text">View demo →</button>\n    </div>',
    '<div style="display:flex;height:150px;background:var(--bg-soft);border:1px solid var(--border-light);border-radius:8px;overflow:hidden">\n      <div style="flex:1"></div>\n      <div style="width:58%;background:var(--bg);border-left:1px solid var(--border-light);border-right:1px solid var(--border-light);padding:12px 16px">\n        <div style="font-size:13px;font-weight:600;margin-bottom:8px">Why is centering so difficult? </div>\n        <div style="display:flex;flex-direction:column;gap:6px">\n          <i class="mk-line" style="width:100%"></i>\n          <i class="mk-line" style="width:92%"></i>\n          <i class="mk-line" style="width:96%"></i>\n          <i class="mk-line" style="width:60%"></i>\n        </div>\n      </div>\n      <div style="flex:1"></div>\n    </div>',
  ],
  prerequisites: ["flex", "grid"],
});
