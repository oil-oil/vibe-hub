import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "url",
  name: "URL",
  cn: "URL",
  cat: "网络与地址",
  aliases: ["网址", "网页地址"],
  tagline: "URL 是浏览器用来打开某个页面、文件或位置的完整地址。",
  desc: "例如 https://vibe-hub.org/api 会打开 VibeHub 的一个页面；站内的相对 URL 也可以只写 /api，让浏览器从当前网站继续寻找。地址还可能带筛选条件或私密凭证，分享前要检查其中有没有密码或个人信息。",
  quote: "地址栏里那一长串是什么？我想让每个页面都有自己固定的地址。",
  lessonPractice: {
    title: "用户想把“未付款订单第 3 页”发给同事，对方打开后要看到相同结果。网址应该怎样设计？",
    options: [
      {
        id: "state-only",
        label: "筛选和页码只放在页面内存里，分享统一的 /orders",
        correct: false,
        feedback: "内存状态不会随链接传给同事，对方打开后只能看到默认订单列表。",
      },
      {
        id: "shareable-query",
        label: "把筛选和页码写进查询参数，并确认链接可复现",
        correct: true,
        feedback: "路径标明页面，查询参数保存筛选和页码；完整网址能让另一台设备恢复同一结果。",
      },
      {
        id: "secret-in-url",
        label: "把筛选、页码和登录令牌都放进网址后一起发送",
        correct: false,
        feedback:
          "筛选条件可以分享，但登录令牌属于敏感凭证；放进网址可能进入历史、日志和聊天记录。",
      },
    ],
    en: {
      title:
        "Someone wants to send 'unpaid orders, page 3' to a teammate who should open the same result. How should the URL work?",
      options: [
        {
          id: "state-only",
          label: "Keep filters and page number only in memory and share the same /orders URL",
          correct: false,
          feedback:
            "In-memory state does not travel with the link, so the teammate opens the default order list.",
        },
        {
          id: "shareable-query",
          label:
            "Put the filter and page in query parameters and verify that the link reproduces the view",
          correct: true,
          feedback:
            "The path identifies the page and query parameters preserve filters and position for another device.",
        },
        {
          id: "secret-in-url",
          label: "Put the filters, page number, and login token in the URL and send all of it",
          correct: false,
          feedback:
            "Filters may be shareable, but a login token is sensitive and can leak through history, logs, and messages.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请让订单筛选和页码写进 URL 查询参数，复制链接、刷新和浏览器返回后都能恢复同一结果。不要把登录令牌或其他敏感信息放进网址。请用新标签页打开复制的链接完成验收。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Store order filters and page number in URL query parameters so sharing, refresh, and browser Back restore the same result. Never put login tokens or other secrets in the URL. Verify by opening the copied link in a new tab.",
    },
  },
  references: [
    {
      title: "什么是 URL？",
      title_en: "What is a URL?",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL",
    },
  ],
  demo: '<div class="url-demo">\n    <div class="url-bar"><span class="url-seg proto">https://</span><span class="url-seg host">vibeui.dev</span><span class="url-seg path">/components/button</span><span class="url-seg query">?tab=demo</span><span class="url-seg hash">#anatomy</span></div>\n    <div class="url-legend"><span><i style="background:var(--green)"></i>协议</span><span><i style="background:var(--brand)"></i>域名</span><span><i style="background:#ff7d00"></i>路径</span><span><i style="background:#7c3aed"></i>参数</span><span><i style="background:var(--text-3)"></i>锚点</span></div>\n  </div>',
  use: [
    {
      t: "分享时<b>复制完整链接</b>，别人打开就是同一页",
      m: "toast-copy",
    },
    {
      t: "用 <b>path</b> 表达页面位置：/components/button 一看就懂",
      m: "url-path",
    },
    {
      t: "搜索、筛选条件放 <b>query</b>：链接可分享、可复现",
      m: "url-query",
    },
    {
      t: "长文档用 <b>#hash 锚点</b>，打开直接滚到那一节",
      m: "url-hash",
    },
  ],
  dont: [
    {
      t: "随手转发带有<b>登录令牌或密钥的链接</b>：收到链接的人可能获得你的访问权限",
      m: "url-secret",
      bad: true,
    },
    {
      t: "拼 URL 时<b>中文和空格不编码</b>：链接断成一截一截",
      m: "url-encode",
      bad: true,
    },
    {
      t: "分享时<b>只复制域名丢了 path</b>：对方通常只会打开站点首页",
      m: "url-lost",
      bad: true,
    },
    {
      t: "把数据塞在 <b># 后面传给后端</b>：片段标识不会随 HTTP 请求发给服务器",
      m: "url-hash-server",
      bad: true,
    },
  ],
  scenes: ["地址栏里的完整网址", "搜索结果页的参数", "分享弹窗复制链接", "文档页锚点定位"],
  sceneUI: [
    '<div>\n      <div style="display:flex;align-items:center;gap:8px;background:var(--bg-soft);border:1px solid var(--border-light);border-radius:99px;padding:7px 14px;margin-bottom:14px">\n        <span style="font-size:12px">🔒</span>\n        <span style="font-size:12px;font-family:monospace;flex:1;white-space:nowrap;overflow:hidden"><span style="color:var(--green)">https://</span><b>vibeui.dev</b><span style="color:var(--warning)">/components/button</span></span>\n      </div>\n      <span class="demo-tag blue">按钮与基础样式</span>\n      <div style="font-size:16px;font-weight:700;margin:8px 0 4px">按钮 Button</div>\n      <div style="font-size:12px;color:var(--text-2);margin-bottom:12px">页面上最重要的动作，交给按钮</div>\n      <div style="display:flex;gap:8px"><button class="btn btn-primary">主要按钮</button><button class="btn btn-outline">次要按钮</button></div>\n    </div>',
    '<div>\n      <div style="display:flex;align-items:center;gap:8px;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:9px 14px;margin-bottom:8px;box-shadow:0 0 0 3px rgba(99,102,241,.08)">\n        <span style="font-size:12px">🔍</span>\n        <span style="font-size:13px;flex:1">按钮</span>\n      </div>\n      <div style="font-size:12px;font-family:monospace;color:var(--text-3);margin-bottom:12px">vibeui.dev/search<span style="color:var(--code-keyword)">?q=按钮&amp;cat=通用</span></div>\n      <div style="font-size:12px;color:var(--text-3);margin-bottom:8px">找到 3 个相关条目</div>\n      <div style="padding:9px 0;border-top:1px solid var(--border-light)"><b style="font-size:13px;color:var(--brand)">按钮 Button</b><div style="font-size:12px;color:var(--text-2);margin-top:2px">提交表单、触发动作、确认危险操作…</div></div>\n      <div style="padding:9px 0;border-top:1px solid var(--border-light)"><b style="font-size:13px;color:var(--brand)">开关 Switch</b><div style="font-size:12px;color:var(--text-2);margin-top:2px">状态立即生效的开关…</div></div>\n    </div>',
    '<div style="max-width:320px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:16px 18px;box-shadow:var(--shadow-card)">\n      <div style="font-size:14px;font-weight:600;margin-bottom:10px">分享这个条目</div>\n      <div style="display:flex;align-items:center;gap:8px;background:var(--bg-soft);border-radius:8px;padding:8px 10px;margin-bottom:12px">\n        <span style="font-size:12px;font-family:monospace;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">https://vibeui.dev/components/button#anatomy</span>\n      </div>\n      <div style="display:flex;gap:8px;justify-content:flex-end">\n        <button class="btn btn-outline">生成海报</button>\n        <button class="btn btn-primary">复制链接</button>\n      </div>\n      <div style="margin-top:10px;text-align:center"><span class="demo-tag green">✓ 已复制到剪贴板</span></div>\n    </div>',
    '<div style="display:flex;gap:16px">\n      <div style="width:110px;flex:none;border-right:1px solid var(--border-light);padding-right:12px">\n        <div style="font-size:12px;color:var(--text-3);margin-bottom:6px">本页目录</div>\n        <div style="font-size:12px;color:var(--text-2);padding:3px 0">什么时候用</div>\n        <div style="font-size:12px;color:var(--text-2);padding:3px 0">场景</div>\n        <div style="font-size:12px;color:var(--brand);padding:3px 0;border-left:2px solid var(--brand);padding-left:6px;font-weight:600">组成结构</div>\n        <div style="font-size:12px;color:var(--text-2);padding:3px 0">变体</div>\n      </div>\n      <div style="flex:1;min-width:0">\n        <div style="font-size:12px;font-family:monospace;color:var(--text-3);margin-bottom:8px">/components/button<span style="color:var(--text-2)">#anatomy</span></div>\n        <b style="font-size:14px">组成结构 · Anatomy</b>\n        <div style="display:flex;flex-direction:column;gap:6px;margin-top:10px">\n          <i class="mk-line" style="width:100%"></i>\n          <i class="mk-line" style="width:85%"></i>\n          <i class="mk-line" style="width:60%"></i>\n        </div>\n      </div>\n    </div>',
  ],
  anatomy: {
    demo: '<span class="url-anat"><span class="url-bar"><span class="ap url-seg proto" data-ap="protocol">https://</span><span class="ap url-seg host" data-ap="domain">vibeui.dev</span><span class="ap url-seg path" data-ap="path">/components/button</span><span class="ap url-seg query" data-ap="query">?tab=demo</span><span class="ap url-seg hash" data-ap="hash">#anatomy</span></span></span>',
    parts: [
      {
        key: "protocol",
        cn: "协议",
        en: "Protocol",
        desc: "https://，送信方式；现在是 {c:https} 的天下",
        desc_en: "https:// identifies the protocol used to access the resource; see {c:https}.",
      },
      {
        key: "domain",
        cn: "域名",
        en: "Domain",
        desc: "寄到哪个小区，见 {c:domain}；靠 {c:dns} 翻译成 IP",
        desc_en: "The {c:domain} identifies the host, and {c:dns} resolves it to an IP address.",
      },
      {
        key: "path",
        cn: "路径",
        en: "Path",
        desc: "小区里哪栋哪室：/components/button 就是某个页面",
        desc_en:
          "The path identifies a resource on that host; /components/button points to one page.",
      },
      {
        key: "query",
        cn: "查询参数",
        en: "Query",
        desc: "? 后面 key=value 的留言条，& 连接多条，会发给服务器",
        desc_en:
          "The query string starts with ? and sends key=value parameters; & separates multiple parameters.",
      },
      {
        key: "hash",
        cn: "锚点",
        en: "Hash",
        desc: "# 后面的页内定位，只在浏览器里生效，不发给服务器",
        desc_en:
          "The fragment starts with # and points to a location on the page. The browser handles it without sending it to the server.",
      },
    ],
    demo_en:
      '<span class="url-anat"><span class="url-bar"><span class="ap url-seg proto" data-ap="protocol">https://</span><span class="ap url-seg host" data-ap="domain">vibeui.dev</span><span class="ap url-seg path" data-ap="path">/components/button</span><span class="ap url-seg query" data-ap="query">?tab=demo</span><span class="ap url-seg hash" data-ap="hash">#anatomy</span></span></span>',
  },
  variants: [
    {
      cn: "绝对地址",
      en: "Absolute URL",
      demo: '<span style="font-family:monospace;font-size:12px">https://vibeui.dev/components/button</span>',
      when: "包含协议和域名，适合外部分享或跨站引用",
      when_en:
        "Contains protocol and domain name, suitable for external sharing or cross-site reference",
      demo_en:
        '<span style="font-family:monospace;font-size:12px">https://vibeui.dev/components/button</span>',
    },
    {
      cn: "相对路径",
      en: "Relative Path",
      demo: '<span style="font-family:monospace;font-size:12px">/components/button</span>',
      when: "站内跳转，换域名也不用改",
      when_en: "Jump within the site, no need to change domain name",
      demo_en: '<span style="font-family:monospace;font-size:12px">/components/button</span>',
    },
    {
      cn: "锚点链接",
      en: "Anchor Link",
      demo: '<span style="font-family:monospace;font-size:12px">#anatomy</span>',
      when: "只定位到当前页的某一节",
      when_en: "Only locate a section of the current page",
      demo_en: '<span style="font-family:monospace;font-size:12px">#anatomy</span>',
    },
  ],
  en: {
    quote:
      "What's that long string in the address bar? I want every page to have its own permanent address.",
    tagline: "Describe the exact location of a resource on the web",
    desc: "A URL contains pieces such as protocol, domain, path, query, and fragment. Together they identify a page or resource and may carry filters or an anchor. Keep public URLs readable and stable, and never place passwords or secrets in them.",
    scenes: ["Page address", "Search results", "Shared filter", "Section link"],
    demo: '<div class="url-demo">\n    <div class="url-bar"><span class="url-seg proto">https://</span><span class="url-seg host">vibeui.dev</span><span class="url-seg path">/components/button</span><span class="url-seg query">?tab=demo</span><span class="url-seg hash">#anatomy</span></div>\n    <div class="url-legend"><span><i style="background:var(--green)"></i>Protocol</span><span><i style="background:var(--brand)"></i>Domain name</span><span><i style="background:#ff7d00"></i>Path</span><span><i style="background:#7c3aed"></i>Parameters</span><span><i style="background:var(--text-3)"></i>Anchor</span></div>\n  </div>',
    sceneUI: [
      '<div>\n      <div style="display:flex;align-items:center;gap:8px;background:var(--bg-soft);border:1px solid var(--border-light);border-radius:99px;padding:7px 14px;margin-bottom:14px">\n        <span style="font-size:12px">🔒</span>\n        <span style="font-size:12px;font-family:monospace;flex:1;white-space:nowrap;overflow:hidden"><span style="color:var(--green)">https://</span><b>vibeui.dev</b><span style="color:var(--warning)">/components/button</span></span>\n      </div>\n      <span class="demo-tag blue">Buttons and basic styles</span>\n      <div style="font-size:16px;font-weight:700;margin:8px 0 4px">Button</div>\n      <div style="font-size:12px;color:var(--text-2);margin-bottom:12px">Leave the most important action on the page to the button</div>\n      <div style="display:flex;gap:8px"><button class="btn btn-primary">Primary button</button><button class="btn btn-outline">Secondary button</button></div>\n    </div>',
      '<div>\n      <div style="display:flex;align-items:center;gap:8px;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:9px 14px;margin-bottom:8px;box-shadow:0 0 0 3px rgba(99,102,241,.08)">\n        <span style="font-size:12px">🔍</span>\n        <span style="font-size:13px;flex:1">Button</span>\n      </div>\n      <div style="font-size:12px;font-family:monospace;color:var(--text-3);margin-bottom:12px">vibeui.dev/search<span style="color:var(--code-keyword)">?q=Button&cat=General</span></div>\n      <div style="font-size:12px;color:var(--text-3);margin-bottom:8px">3 related entries found</div>\n      <div style="padding:9px 0;border-top:1px solid var(--border-light)"><b style="font-size:13px;color:var(--brand)">Button</b><div style="font-size:12px;color:var(--text-2);margin-top:2px">Submit the form, trigger actions, confirm dangerous operations...</div></div>\n      <div style="padding:9px 0;border-top:1px solid var(--border-light)"><b style="font-size:13px;color:var(--brand)">Switch</b><div style="font-size:12px;color:var(--text-2);margin-top:2px">Switch with immediate effect...</div></div>\n    </div>',
      '<div style="max-width:320px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:16px 18px;box-shadow:var(--shadow-card)">\n      <div style="font-size:14px;font-weight:600;margin-bottom:10px">Share this entry</div>\n      <div style="display:flex;align-items:center;gap:8px;background:var(--bg-soft);border-radius:8px;padding:8px 10px;margin-bottom:12px">\n        <span style="font-size:12px;font-family:monospace;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">https://vibeui.dev/components/button#anatomy</span>\n      </div>\n      <div style="display:flex;gap:8px;justify-content:flex-end">\n        <button class="btn btn-outline">Generate poster</button>\n        <button class="btn btn-primary">Copy link</button>\n      </div>\n      <div style="margin-top:10px;text-align:center"><span class="demo-tag green">✓ Copied to clipboard</span></div>\n    </div>',
      '<div style="display:flex;gap:16px">\n      <div style="width:110px;flex:none;border-right:1px solid var(--border-light);padding-right:12px">\n        <div style="font-size:12px;color:var(--text-3);margin-bottom:6px">Directory of this page</div>\n        <div style="font-size:12px;color:var(--text-2);padding:3px 0">When to use</div>\n        <div style="font-size:12px;color:var(--text-2);padding:3px 0">Scene</div>\n        <div style="font-size:12px;color:var(--brand);padding:3px 0;border-left:2px solid var(--brand);padding-left:6px;font-weight:600">Composition structure</div>\n        <div style="font-size:12px;color:var(--text-2);padding:3px 0">Variation</div>\n      </div>\n      <div style="flex:1;min-width:0">\n        <div style="font-size:12px;font-family:monospace;color:var(--text-3);margin-bottom:8px">/components/button<span style="color:var(--text-2)">#anatomy</span></div>\n        <b style="font-size:14px">Composition structure · Anatomy</b>\n        <div style="display:flex;flex-direction:column;gap:6px;margin-top:10px">\n          <i class="mk-line" style="width:100%"></i>\n          <i class="mk-line" style="width:85%"></i>\n          <i class="mk-line" style="width:60%"></i>\n        </div>\n      </div>\n    </div>',
    ],
    variants: [
      {
        when: "Contains protocol and domain name, suitable for external sharing or cross-site reference",
        demo: '<span style="font-family:monospace;font-size:12px">https://vibeui.dev/components/button</span>',
      },
      {
        when: "Jump within the site, no need to change domain name",
        demo: '<span style="font-family:monospace;font-size:12px">/components/button</span>',
      },
      {
        when: "Only locate a section of the current page",
        demo: '<span style="font-family:monospace;font-size:12px">#anatomy</span>',
      },
    ],
    use: [
      {
        t: "Open a specific page",
        m: "toast-copy",
      },
      {
        t: "Represent a stable resource path",
        m: "url-path",
      },
      {
        t: "Carry non-secret search or filter parameters",
        m: "url-query",
      },
      {
        t: "Jump to a section with a fragment",
        m: "url-hash",
      },
    ],
    dont: [
      {
        t: "Put passwords, tokens, or personal secrets in the URL",
        m: "url-secret",
        bad: true,
      },
      {
        t: "Change public paths without redirects",
        m: "url-encode",
        bad: true,
      },
      {
        t: "Use an unreadable path when a clear one is possible",
        m: "url-lost",
        bad: true,
      },
      {
        t: "Treat query parameters as trusted data",
        m: "url-hash-server",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div>\n      <div style="display:flex;align-items:center;gap:8px;background:var(--bg-soft);border:1px solid var(--border-light);border-radius:99px;padding:7px 14px;margin-bottom:14px">\n        <span style="font-size:12px">🔒</span>\n        <span style="font-size:12px;font-family:monospace;flex:1;white-space:nowrap;overflow:hidden"><span style="color:var(--green)">https://</span><b>vibeui.dev</b><span style="color:var(--warning)">/components/button</span></span>\n      </div>\n      <span class="demo-tag blue">Buttons and basic styles</span>\n      <div style="font-size:16px;font-weight:700;margin:8px 0 4px">Button</div>\n      <div style="font-size:12px;color:var(--text-2);margin-bottom:12px">Leave the most important action on the page to the button</div>\n      <div style="display:flex;gap:8px"><button class="btn btn-primary">Primary button</button><button class="btn btn-outline">Secondary button</button></div>\n    </div>',
    '<div>\n      <div style="display:flex;align-items:center;gap:8px;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:9px 14px;margin-bottom:8px;box-shadow:0 0 0 3px rgba(99,102,241,.08)">\n        <span style="font-size:12px">🔍</span>\n        <span style="font-size:13px;flex:1">Button</span>\n      </div>\n      <div style="font-size:12px;font-family:monospace;color:var(--text-3);margin-bottom:12px">vibeui.dev/search<span style="color:var(--code-keyword)">?q=Button&cat=General</span></div>\n      <div style="font-size:12px;color:var(--text-3);margin-bottom:8px">3 related entries found</div>\n      <div style="padding:9px 0;border-top:1px solid var(--border-light)"><b style="font-size:13px;color:var(--brand)">Button</b><div style="font-size:12px;color:var(--text-2);margin-top:2px">Submit the form, trigger actions, confirm dangerous operations...</div></div>\n      <div style="padding:9px 0;border-top:1px solid var(--border-light)"><b style="font-size:13px;color:var(--brand)">Switch</b><div style="font-size:12px;color:var(--text-2);margin-top:2px">Switch with immediate effect...</div></div>\n    </div>',
    '<div style="max-width:320px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:16px 18px;box-shadow:var(--shadow-card)">\n      <div style="font-size:14px;font-weight:600;margin-bottom:10px">Share this entry</div>\n      <div style="display:flex;align-items:center;gap:8px;background:var(--bg-soft);border-radius:8px;padding:8px 10px;margin-bottom:12px">\n        <span style="font-size:12px;font-family:monospace;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">https://vibeui.dev/components/button#anatomy</span>\n      </div>\n      <div style="display:flex;gap:8px;justify-content:flex-end">\n        <button class="btn btn-outline">Generate poster</button>\n        <button class="btn btn-primary">Copy link</button>\n      </div>\n      <div style="margin-top:10px;text-align:center"><span class="demo-tag green">✓ Copied to clipboard</span></div>\n    </div>',
    '<div style="display:flex;gap:16px">\n      <div style="width:110px;flex:none;border-right:1px solid var(--border-light);padding-right:12px">\n        <div style="font-size:12px;color:var(--text-3);margin-bottom:6px">Directory of this page</div>\n        <div style="font-size:12px;color:var(--text-2);padding:3px 0">When to use</div>\n        <div style="font-size:12px;color:var(--text-2);padding:3px 0">Scene</div>\n        <div style="font-size:12px;color:var(--brand);padding:3px 0;border-left:2px solid var(--brand);padding-left:6px;font-weight:600">Composition structure</div>\n        <div style="font-size:12px;color:var(--text-2);padding:3px 0">Variation</div>\n      </div>\n      <div style="flex:1;min-width:0">\n        <div style="font-size:12px;font-family:monospace;color:var(--text-3);margin-bottom:8px">/components/button<span style="color:var(--text-2)">#anatomy</span></div>\n        <b style="font-size:14px">Composition structure · Anatomy</b>\n        <div style="display:flex;flex-direction:column;gap:6px;margin-top:10px">\n          <i class="mk-line" style="width:100%"></i>\n          <i class="mk-line" style="width:85%"></i>\n          <i class="mk-line" style="width:60%"></i>\n        </div>\n      </div>\n    </div>',
  ],
  prerequisites: ["domain"],
});
