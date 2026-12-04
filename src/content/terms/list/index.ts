import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "list",
  name: "List",
  cn: "列表",
  cat: "内容展示",
  tagline: "列表是按相同结构连续排列多条内容或记录的数据组件",
  desc: "消息、文章和联系人可一行一条从上向下浏览。它适合不需逐列比较的信息；需要比较固定字段时使用表格通常更清楚。",
  quote: "这些内容一条一条排下来就行，格式统一。",
  lessonPractice: {
    title:
      "通知中心要按时间展示几十条消息，每条只有标题、摘要、时间和一个查看入口，不需要逐列比较。怎样组织？",
    options: [
      {
        id: "scannable-list",
        label: "使用纵向列表，让每条消息保持相同结构并按时间排列",
        correct: true,
        feedback: "这些记录结构一致、以顺序浏览为主，列表能让用户连续扫读并进入单条详情。",
      },
      {
        id: "comparison-table",
        label: "使用四列表格，把标题、摘要、时间和操作分别对齐",
        correct: false,
        feedback: "表格更适合跨行比较固定字段；摘要长短不一时拆列会压缩内容并增加横向阅读。",
      },
      {
        id: "visual-card-grid",
        label: "使用多列卡片网格，为每条通知增加封面图和大号图标",
        correct: false,
        feedback: "通知的主体不是图片，多列卡片会打断时间顺序，还引入当前任务不需要的视觉信息。",
      },
    ],
    en: {
      title:
        "A notification center shows dozens of messages by time. Each has a title, summary, timestamp, and View action, with no need for column comparison. How should it be organized?",
      options: [
        {
          id: "scannable-list",
          label: "Use a vertical list with a consistent message structure ordered by time",
          correct: true,
          feedback:
            "The records share a structure and are read in sequence, so a list supports scanning and opening individual details.",
        },
        {
          id: "comparison-table",
          label: "Use four table columns for title, summary, time, and action",
          correct: false,
          feedback:
            "Tables suit comparison across fixed fields. Variable summaries become compressed and force horizontal reading.",
        },
        {
          id: "visual-card-grid",
          label:
            "Use a multi-column card grid and add a cover image and large icon to every message",
          correct: false,
          feedback:
            "Images are not the main content here. A grid interrupts chronological reading and adds irrelevant visual information.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把通知中心改成按时间排列的纵向列表，每条统一显示标题、两行内摘要、时间和查看入口。不要改成表格或图片卡片；用长短不同的摘要验证对齐、换行和点击区域。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Change the notification center to a time-ordered vertical list. Each item should consistently show a title, a summary capped at two lines, a timestamp, and a View action. Test alignment, wrapping, and click targets with varied summary lengths.",
    },
  },
  references: [
    {
      title: "Lists 列表",
      title_en: "Lists",
      source: "Material Design",
      url: "https://m3.material.io/components/lists/overview",
    },
  ],
  demo: '<div class="list-demo">\n    <div class="list-item"><span class="avatar-d sm" style="background:#165dff">用</span>\n      <span class="l-main"><span class="l-title">评论者提交了一条评论</span><span class="l-sub">评论摘要 · 发布时间</span></span></div>\n    <div class="list-item"><span class="avatar-d sm" style="background:#722ed1">协</span>\n      <span class="l-main"><span class="l-title">协作者发出项目邀请</span><span class="l-sub">项目名称 · 发布时间</span></span></div>\n  </div>',
  use: [
    {
      t: "<b>消息、通知、动态</b>这类按时间排的内容",
      m: "list-msg",
    },
    {
      t: "<b>文章、资讯流</b>：标题 + 摘要 + 来源时间",
      m: "list-article",
    },
    {
      t: "每条带<b>缩略图和少量相关操作</b>的内容集合",
      m: "list-thumb",
    },
    {
      t: "<b>设置页、菜单</b>这种简单的导航列表",
      m: "list-menu",
    },
  ],
  dont: [
    {
      t: "需要<b>多列精确对比</b>：使用 {c:table}",
      m: "tag-table",
    },
    {
      t: "<b>图片是主体</b>的内容，如商品、作品：使用 {c:card} 网格",
      m: "list-grid",
      bad: true,
    },
    {
      t: "只有<b>一两条数据</b>，列表反而显得空荡荡",
      m: "list-one",
      bad: true,
    },
    {
      t: "表达<b>流程步骤</b>：使用 {c:steps} 或 {c:timeline}",
      m: "tabs-steps",
    },
  ],
  scenes: ["消息通知中心", "文章资讯流", "搜索结果", "设置菜单页"],
  sceneUI: [
    '<div>\n      <div style="display:flex;align-items:center;margin-bottom:8px">\n        <b style="font-size:14px;flex:1">消息通知</b>\n        <button class="btn btn-text">全部已读</button>\n      </div>\n      <div class="list-demo" style="max-width:none">\n        <div class="list-item"><span class="avatar-d sm" style="background:url(\'/assets/avatar-fox.png\') center/cover"></span>\n          <span class="l-main"><span class="l-title">评论者提交了一条评论</span><span class="l-sub">评论摘要 · 发布时间</span></span>\n          <span style="width:8px;height:8px;border-radius:50%;background:var(--red);flex:none"></span></div>\n        <div class="list-item"><span class="avatar-d sm" style="background:url(\'/assets/avatar-robot.png\') center/cover"></span>\n          <span class="l-main"><span class="l-title">构建完成：AI 图鉴 v2.4.0</span><span class="l-sub">部署到生产环境成功 · 1 小时前</span></span></div>\n      </div>\n    </div>',
    '<div class="list-demo" style="max-width:none">\n      <div class="list-item">\n        <img src="/assets/slide-city.png" style="width:64px;height:44px;object-fit:cover;border-radius:6px;flex:none" alt="">\n        <span class="l-main"><span class="l-title">如何用 AI 规划官网内容</span><span class="l-sub">作者与阅读数据应标注来源和统计时间</span></span></div>\n      <div class="list-item">\n        <img src="/assets/slide-forest.png" style="width:64px;height:44px;object-fit:cover;border-radius:6px;flex:none" alt="">\n        <span class="l-main"><span class="l-title">设计系统从规范到代码</span><span class="l-sub">作者与阅读数据应标注来源和统计时间</span></span></div>\n    </div>',
    '<div>\n      <input class="demo-input" style="width:100%;margin-bottom:8px;font-size:12px" value="AI 组件">\n      <div style="font-size:12px;color:var(--text-3);margin-bottom:8px">找到 24 条相关结果</div>\n      <div class="list-demo" style="max-width:none">\n        <div class="list-item"><span class="l-main"><span class="l-title"><b style="color:var(--brand)">AI 组件</b>图鉴：零基础入门</span><span class="l-sub">每个组件一张卡片，3 分钟看懂一个 · 教程</span></span></div>\n        <div class="list-item"><span class="l-main"><span class="l-title">用 <b style="color:var(--brand)">AI 组件</b>库搭建后台</span><span class="l-sub">从表格到表单，按统一规范实现 · 文档</span></span></div>\n      </div>\n    </div>',
    '<div>\n      <div style="font-size:12px;color:var(--text-3);margin:0 0 4px 4px">账号</div>\n      <div class="list-demo" style="max-width:none;margin-bottom:10px">\n        <div class="list-item"><span class="l-main"><span class="l-title">账号与安全</span></span><span class="l-extra">›</span></div>\n        <div class="list-item"><span class="l-main"><span class="l-title">消息通知</span></span><span class="l-extra">›</span></div>\n      </div>\n      <div style="font-size:12px;color:var(--text-3);margin:0 0 4px 4px">通用</div>\n      <div class="list-demo" style="max-width:none">\n        <div class="list-item"><span class="l-main"><span class="l-title">隐私设置</span></span><span class="l-extra">›</span></div>\n      </div>\n    </div>',
  ],
  anatomy: {
    demo: '<span class="ap" data-ap="root"><div class="list-demo" style="max-width:360px">\n      <span class="ap" data-ap="item" style="display:block"><div class="list-item">\n        <span class="ap" data-ap="avatar"><span class="avatar-d" style="background:#165dff">林</span></span>\n        <span class="ap" data-ap="main"><span class="l-main"><span class="l-title">评论者提交了一条评论</span><span class="l-sub">评论摘要 · 发布时间</span></span></span>\n        <span class="ap" data-ap="extra"><span class="l-extra">查看 ›</span></span>\n      </div></span>\n    </div></span>',
    parts: [
      {
        key: "root",
        cn: "列表",
        en: "List",
        desc: "若干结构相同的列表项垂直排列",
        desc_en: "Several items with the same structure, arranged vertically",
      },
      {
        key: "item",
        cn: "列表项",
        en: "Item",
        desc: "一条内容一行，整行通常可点",
        desc_en: "One item per row; the whole row is usually clickable",
      },
      {
        key: "avatar",
        cn: "头像 / 图标",
        en: "Avatar",
        desc: "可选，快速识别来源或类型",
        desc_en: "Optional; quickly identifies the source or type",
      },
      {
        key: "main",
        cn: "主内容",
        en: "Content",
        desc: "标题 + 摘要，视线的落点",
        desc_en: "Title and summary, which carry the main information",
      },
      {
        key: "extra",
        cn: "附加区",
        en: "Extra",
        desc: "时间、状态或操作按钮",
        desc_en: "Time, status, or an action button",
      },
    ],
    demo_en:
      '<span class="ap" data-ap="root"><div class="list-demo" style="max-width:360px">\n      <span class="ap" data-ap="item" style="display:block"><div class="list-item">\n        <span class="ap" data-ap="avatar"><span class="avatar-d" style="background:#165dff">Lin</span></span>\n        <span class="ap" data-ap="main"><span class="l-main"><span class="l-title">The commenter submitted a comment</span><span class="l-sub">Comment Summary · Published</span></span></span>\n        <span class="ap" data-ap="extra"><span class="l-extra">View ›</span></span>\n      </div></span>\n    </div></span>',
  },
  variants: [
    {
      cn: "基础列表",
      en: "Basic",
      demo: '<div class="list-demo" style="max-width:250px">\n      <div class="list-item"><span class="l-main"><span class="l-title">账号与安全</span><span class="l-sub">密码、绑定手机</span></span><span class="l-extra">›</span></div>\n      <div class="list-item"><span class="l-main"><span class="l-title">消息通知</span><span class="l-sub">推送、邮件</span></span><span class="l-extra">›</span></div></div>',
      when: "菜单和设置页需要展示纯文字条目时",
      when_en: "When menus and settings pages need to display plain text entries",
      demo_en:
        '<div class="list-demo" style="max-width:250px">\n      <div class="list-item"><span class="l-main"><span class="l-title">Account and security</span><span class="l-sub">Password, linked phone number</span></span><span class="l-extra">›</span></div>\n      <div class="list-item"><span class="l-main"><span class="l-title">Notifications</span><span class="l-sub">Push, email</span></span><span class="l-extra">›</span></div></div>',
    },
    {
      cn: "带头像",
      en: "With Avatar",
      demo: '<div class="list-demo" style="max-width:250px">\n      <div class="list-item"><span class="avatar-d sm" style="background:#287947">K</span>\n        <span class="l-main"><span class="l-title">用户关注了你</span><span class="l-sub">发布时间</span></span></div></div>',
      when: "内容与人物强相关，需要识别来源时",
      when_en: "When the content is tied to a person and users need to identify the source",
      demo_en:
        '<div class="list-demo" style="max-width:250px">\n      <div class="list-item"><span class="avatar-d sm" style="background:#287947">K</span>\n        <span class="l-main"><span class="l-title">User followed you</span><span class="l-sub">Publish time</span></span></div></div>',
    },
    {
      cn: "带操作",
      en: "With Actions",
      demo: '<div class="list-demo" style="max-width:250px">\n      <div class="list-item"><span class="l-main"><span class="l-title">首页 Banner 终稿</span><span class="l-sub">Sketch · 2.4 MB</span></span>\n        <button class="btn btn-outline">下载</button></div></div>',
      when: "每条记录都需要独立操作时，例如下载文件",
      when_en: "When each record needs to be operated independently, such as downloading a file",
      demo_en:
        '<div class="list-demo" style="max-width:250px">\n      <div class="list-item"><span class="l-main"><span class="l-title">Home Banner Final Draft</span><span class="l-sub">Sketch · 2.4 MB</span></span>\n        <button class="btn btn-outline">Download</button></div></div>',
    },
  ],
  en: {
    quote: "Just stack these items in a consistent list, one after another.",
    tagline: "Show similar items one after another",
    desc: "A list repeats the same structure for messages, articles, contacts, or other items that people scan from top to bottom. It is more flexible than a table and more compact than a grid of cards, so it works when column-by-column comparison is not important.",
    scenes: ["Inbox", "Search results", "Contact list", "Activity feed"],
    demo: '<div class="list-demo">\n    <div class="list-item"><span class="avatar-d sm" style="background:#165dff">AC</span>\n      <span class="l-main"><span class="l-title">Alex left a review comment</span><span class="l-sub">Homepage review · Just now</span></span></div>\n    <div class="list-item"><span class="avatar-d sm" style="background:#722ed1">ML</span>\n      <span class="l-main"><span class="l-title">Maya invited you to a project</span><span class="l-sub">VibeHub website · 10 minutes ago</span></span></div>\n  </div>',
    sceneUI: [
      '<div>\n      <div style="display:flex;align-items:center;margin-bottom:8px">\n        <b style="font-size:14px;flex:1">Notifications</b>\n        <button class="btn btn-text">Mark all as read</button>\n      </div>\n      <div class="list-demo" style="max-width:none">\n        <div class="list-item"><span class="avatar-d sm" style="background:url(\'/assets/avatar-fox.png\') center/cover"></span>\n          <span class="l-main"><span class="l-title">Alex left a review comment</span><span class="l-sub">Homepage review · Just now</span></span>\n          <span style="width:8px;height:8px;border-radius:50%;background:var(--red);flex:none"></span></div>\n        <div class="list-item"><span class="avatar-d sm" style="background:url(\'/assets/avatar-robot.png\') center/cover"></span>\n          <span class="l-main"><span class="l-title">VibeHub v2.4.0 build completed</span><span class="l-sub">Deployed to production · 1 hour ago</span></span></div>\n      </div>\n    </div>',
      '<div class="list-demo" style="max-width:none">\n      <div class="list-item">\n        <img src="/assets/slide-city.png" style="width:64px;height:44px;object-fit:cover;border-radius:6px;flex:none" alt="">\n        <span class="l-main"><span class="l-title">How to plan website content with AI</span><span class="l-sub">Includes sources and dates for all examples and metrics</span></span></div>\n      <div class="list-item">\n        <img src="/assets/slide-forest.png" style="width:64px;height:44px;object-fit:cover;border-radius:6px;flex:none" alt="">\n        <span class="l-main"><span class="l-title">From design system to production code</span><span class="l-sub">A practical guide to consistent components and handoff</span></span></div>\n    </div>',
      '<div>\n      <input class="demo-input" style="width:100%;margin-bottom:8px;font-size:12px" value="AI components">\n      <div style="font-size:12px;color:var(--text-3);margin-bottom:8px">24 results</div>\n      <div class="list-demo" style="max-width:none">\n        <div class="list-item"><span class="l-main"><span class="l-title"><b style="color:var(--brand)">AI Components</b>: A Beginner’s Visual Guide</span><span class="l-sub">Learn one component at a time in about three minutes · Tutorial</span></span></div>\n        <div class="list-item"><span class="l-main"><span class="l-title">Build an admin dashboard with an <b style="color:var(--brand)">AI component</b> library</span><span class="l-sub">Create consistent forms, tables, and workflows · Guide</span></span></div>\n      </div>\n    </div>',
      '<div>\n      <div style="font-size:12px;color:var(--text-3);margin:0 0 4px 4px">Account</div>\n      <div class="list-demo" style="max-width:none;margin-bottom:10px">\n        <div class="list-item"><span class="l-main"><span class="l-title">Account & security</span></span><span class="l-extra">›</span></div>\n        <div class="list-item"><span class="l-main"><span class="l-title">Notifications</span></span><span class="l-extra">›</span></div>\n      </div>\n      <div style="font-size:12px;color:var(--text-3);margin:0 0 4px 4px">General</div>\n      <div class="list-demo" style="max-width:none">\n        <div class="list-item"><span class="l-main"><span class="l-title">Privacy</span></span><span class="l-extra">›</span></div>\n      </div>\n    </div>',
    ],
    variants: [
      {
        when: "When menus and settings pages need to display plain text entries",
        demo: '<div class="list-demo" style="max-width:250px">\n      <div class="list-item"><span class="l-main"><span class="l-title">Account and security</span><span class="l-sub">Password, linked phone number</span></span><span class="l-extra">›</span></div>\n      <div class="list-item"><span class="l-main"><span class="l-title">Notifications</span><span class="l-sub">Push, email</span></span><span class="l-extra">›</span></div></div>',
      },
      {
        when: "When the content is tied to a person and users need to identify the source",
        demo: '<div class="list-demo" style="max-width:250px">\n      <div class="list-item"><span class="avatar-d sm" style="background:#287947">K</span>\n        <span class="l-main"><span class="l-title">User followed you</span><span class="l-sub">Publish time</span></span></div></div>',
      },
      {
        when: "When each record needs to be operated independently, such as downloading a file",
        demo: '<div class="list-demo" style="max-width:250px">\n      <div class="list-item"><span class="l-main"><span class="l-title">Home Banner Final Draft</span><span class="l-sub">Sketch · 2.4 MB</span></span>\n        <button class="btn btn-outline">Download</button></div></div>',
      },
    ],
    use: [
      {
        t: "Messages and notifications",
        m: "list-msg",
      },
      {
        t: "Search results",
        m: "list-article",
      },
      {
        t: "Contacts or members",
        m: "list-thumb",
      },
      {
        t: "A compact stream of similar content",
        m: "list-menu",
      },
    ],
    dont: [
      {
        t: "Use it when several fields must line up for comparison",
        m: "tag-table",
      },
      {
        t: "Give every row a different structure",
        m: "list-grid",
        bad: true,
      },
      {
        t: "Hide the boundary between items",
        m: "list-one",
        bad: true,
      },
      {
        t: "Load an endless list without progress or a way back",
        m: "tabs-steps",
      },
    ],
  },
  sceneUI_en: [
    '<div>\n      <div style="display:flex;align-items:center;margin-bottom:8px">\n        <b style="font-size:14px;flex:1">Notifications</b>\n        <button class="btn btn-text">Mark all as read</button>\n      </div>\n      <div class="list-demo" style="max-width:none">\n        <div class="list-item"><span class="avatar-d sm" style="background:url(\'/assets/avatar-fox.png\') center/cover"></span>\n          <span class="l-main"><span class="l-title">Alex left a review comment</span><span class="l-sub">Homepage review · Just now</span></span>\n          <span style="width:8px;height:8px;border-radius:50%;background:var(--red);flex:none"></span></div>\n        <div class="list-item"><span class="avatar-d sm" style="background:url(\'/assets/avatar-robot.png\') center/cover"></span>\n          <span class="l-main"><span class="l-title">VibeHub v2.4.0 build completed</span><span class="l-sub">Deployed to production · 1 hour ago</span></span></div>\n      </div>\n    </div>',
    '<div class="list-demo" style="max-width:none">\n      <div class="list-item">\n        <img src="/assets/slide-city.png" style="width:64px;height:44px;object-fit:cover;border-radius:6px;flex:none" alt="">\n        <span class="l-main"><span class="l-title">How to plan website content with AI</span><span class="l-sub">Includes sources and dates for all examples and metrics</span></span></div>\n      <div class="list-item">\n        <img src="/assets/slide-forest.png" style="width:64px;height:44px;object-fit:cover;border-radius:6px;flex:none" alt="">\n        <span class="l-main"><span class="l-title">From design system to production code</span><span class="l-sub">A practical guide to consistent components and handoff</span></span></div>\n    </div>',
    '<div>\n      <input class="demo-input" style="width:100%;margin-bottom:8px;font-size:12px" value="AI components">\n      <div style="font-size:12px;color:var(--text-3);margin-bottom:8px">24 results</div>\n      <div class="list-demo" style="max-width:none">\n        <div class="list-item"><span class="l-main"><span class="l-title"><b style="color:var(--brand)">AI Components</b>: A Beginner’s Visual Guide</span><span class="l-sub">Learn one component at a time in about three minutes · Tutorial</span></span></div>\n        <div class="list-item"><span class="l-main"><span class="l-title">Build an admin dashboard with an <b style="color:var(--brand)">AI component</b> library</span><span class="l-sub">Create consistent forms, tables, and workflows · Guide</span></span></div>\n      </div>\n    </div>',
    '<div>\n      <div style="font-size:12px;color:var(--text-3);margin:0 0 4px 4px">Account</div>\n      <div class="list-demo" style="max-width:none;margin-bottom:10px">\n        <div class="list-item"><span class="l-main"><span class="l-title">Account & security</span></span><span class="l-extra">›</span></div>\n        <div class="list-item"><span class="l-main"><span class="l-title">Notifications</span></span><span class="l-extra">›</span></div>\n      </div>\n      <div style="font-size:12px;color:var(--text-3);margin:0 0 4px 4px">General</div>\n      <div class="list-demo" style="max-width:none">\n        <div class="list-item"><span class="l-main"><span class="l-title">Privacy</span></span><span class="l-extra">›</span></div>\n      </div>\n    </div>',
  ],
});
