import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "domain",
  name: "Domain",
  cn: "域名",
  cat: "网络与地址",
  tagline: "域名是给网站、邮箱等网络服务使用的好记名称。",
  desc: "例如 example.com 是一个域名。它本身不存放网页，而是把访问者带到网站或邮箱所在的服务；通常需要按年注册。选择时要易读、易拼，保护好注册账号并留意续费。",
  quote: "我想让别人输入一个好记的名字，就能打开我的网站。",
  lessonPractice: {
    title: "已经买下 example.com，但打开后仍看不到刚做好的网站。下一步应该确认什么？",
    options: [
      {
        id: "host-only",
        label: "只在托管平台添加 example.com，不检查域名当前 DNS",
        correct: false,
        feedback: "托管平台知道域名还不够；DNS 仍可能指向注册商停放页，访问者不会到达新网站。",
      },
      {
        id: "deploy-and-connect",
        label: "确认网站已部署，再按托管说明配置 DNS 指向",
        correct: true,
        feedback: "域名只是名称；还需要可访问的网站服务，并通过 DNS 把名称连接到该服务。",
      },
      {
        id: "redirect-temporary",
        label: "把域名转发到临时地址，让浏览器跳走后再显示网站",
        correct: false,
        feedback: "转发可能打开网站，却不会让正式域名直接承载页面；地址会变化，也绕过了正常绑定。",
      },
    ],
    en: {
      title:
        "You bought example.com, but opening it still does not show the website you built. What should be confirmed next?",
      options: [
        {
          id: "host-only",
          label: "Add example.com at the hosting platform but do not inspect its current DNS",
          correct: false,
          feedback:
            "The host may know the domain while DNS still points visitors to the registrar's parking page.",
        },
        {
          id: "deploy-and-connect",
          label:
            "Confirm the site is deployed, then point DNS according to the host's instructions",
          correct: true,
          feedback:
            "A domain is only a name. A reachable host must serve the site, and DNS must connect the name to that service.",
        },
        {
          id: "redirect-temporary",
          label: "Forward the domain to a temporary address and let the browser navigate away",
          correct: false,
          feedback:
            "A redirect may open the site but changes the visible address and does not properly bind the custom domain.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请检查 example.com 为什么还没打开正式网站：先确认站点已部署，再核对托管平台的域名绑定和要求的 DNS 记录。不要改动无关记录或只做网址转发。完成后验证 example.com 和 HTTPS 都正常。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Find why example.com does not open the production site: confirm deployment, then check the host's domain binding and required DNS records. Do not change unrelated records or rely on URL forwarding. Verify example.com and HTTPS afterward.",
    },
  },
  references: [
    {
      title: "什么是域名？",
      title_en: "What is a Domain Name?",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name",
    },
  ],
  demo: '<div class="dom-demo">\n    <div class="dom-demo-search">🔍&nbsp;vibeui<span style="margin-left:auto;color:var(--brand);font-weight:600">搜索</span></div>\n    <div class="dom-demo-row"><span class="dom-name">vibeui.dev</span><span class="dom-state ok">✓ 可注册</span><span class="dom-price">示例报价</span><span class="dom-demo-buy">加入清单</span></div>\n    <div class="dom-demo-row"><span class="dom-name" style="color:var(--text-3)">vibeui.com</span><span class="dom-state taken">已被注册</span><span class="dom-price" style="color:var(--text-3)">——</span></div>\n  </div>',
  use: [
    {
      t: "先在注册商<b>查询可注册状态</b>，并检查商标与名称混淆风险后再购买",
      m: "dom-search",
    },
    {
      t: "优先选择<b>简短、好读、好拼</b>的名称，减少口头传达和手动输入错误",
      m: "dom-good",
    },
    {
      t: "用<b>子域名</b>分业务：app. 放应用、blog. 放博客，不用再买新域名",
      m: "dom-sub",
    },
    {
      t: "先<b>部署网页</b>，再按托管平台说明配置 {c:dns}，让域名连接到对应服务",
      m: "dom-point",
    },
  ],
  dont: [
    {
      t: "以为<b>买了域名就会出现网站</b>：还需部署网页并用 DNS 连接托管服务；否则可能看到 DNS 错误或注册商停放页，而不是自己的页面",
      m: "dom-name-only",
      bad: true,
    },
    {
      t: "名称包含过多<b>缩写、数字和连字符</b>，会增加记忆、输入与口头传达错误",
      m: "dom-ugly",
      bad: true,
    },
    {
      t: "<b>忘记续费</b>：过期后的宽限、赎回和删除流程由注册局与注册商决定，可能产生额外费用或被他人注册",
      m: "dom-expire",
      bad: true,
    },
    {
      t: "只看<b>首年低价</b>选择后缀，却忽略续费价格、受众熟悉度、平台限制与后缀声誉",
      m: "dom-tld",
      bad: true,
    },
  ],
  scenes: ["注册商搜索下单", "域名管理与续费", "托管平台绑定域名", "子域名规划"],
  sceneUI: [
    '<div style="max-width:380px;margin:0 auto">\n      <div style="display:flex;gap:8px;margin-bottom:12px">\n        <input class="demo-input" style="flex:1" value="vibeui">\n        <button class="btn btn-primary">搜索域名</button>\n      </div>\n      <div style="background:var(--bg);border:1px solid var(--border);border-radius:10px;overflow:hidden">\n        <div style="display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid var(--border-light)">\n          <b style="font-size:13px;flex:1">vibeui.dev</b>\n          <span class="demo-tag green">可注册</span>\n          <span style="font-size:12px;color:var(--text-2)">示例报价</span>\n          <button class="btn btn-primary" style="padding:4px 12px;font-size:12px">加入清单</button>\n        </div>\n        <div style="display:flex;align-items:center;gap:8px;padding:10px 14px">\n          <span style="font-size:13px;flex:1;color:var(--text-3)">vibeui.com</span>\n          <span class="demo-tag gray">已被注册</span>\n          <span style="font-size:12px;color:var(--text-3)">——</span>\n        </div>\n      </div>\n    </div>',
    '<div>\n      <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">\n        <b style="font-size:14px;flex:1">我的域名</b>\n        <button class="btn btn-outline">注册新域名</button>\n      </div>\n      <div style="display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid var(--border-light)">\n        <span style="font-size:13px;flex:1">vibeui.dev</span>\n        <span class="demo-tag green">正常</span>\n        <span style="font-size:12px;color:var(--text-3)">2027-07-20 到期</span>\n        <button class="btn btn-outline" style="padding:3px 10px;font-size:12px">续费</button>\n        <button class="btn btn-text" style="padding:3px 6px;font-size:12px">解析</button>\n      </div>\n      <div style="display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid var(--border-light)">\n        <span style="font-size:13px;flex:1">vibe-ui.com</span>\n        <span class="demo-tag red">7 天后到期</span>\n        <span style="font-size:12px;color:var(--text-3)">未开自动续费</span>\n        <button class="btn btn-primary" style="padding:3px 10px;font-size:12px">立即续费</button>\n      </div>\n    </div>',
    '<div style="max-width:380px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:18px 20px;box-shadow:var(--shadow-card)">\n      <div style="font-size:14px;font-weight:600;margin-bottom:4px">绑定自定义域名</div>\n      <div style="font-size:12px;color:var(--text-3);margin-bottom:12px">把 vibeui.dev 指向你的项目</div>\n      <div style="display:flex;gap:8px;margin-bottom:12px">\n        <input class="demo-input" style="flex:1" value="vibeui.dev">\n        <button class="btn btn-primary">添加</button>\n      </div>\n      <div style="background:var(--bg-soft);border-radius:8px;padding:10px 12px;font-size:12px;color:var(--text-2);line-height:1.7">\n        下一步：到你的 DNS 控制台加一条记录<br>\n        <span class="demo-tag blue">A</span>&nbsp;@&nbsp;→&nbsp;<span style="font-family:monospace">76.223.54.1</span>\n      </div>\n    </div>',
    '<div>\n      <b style="font-size:14px;display:block;margin-bottom:10px">子域名规划</b>\n      <div style="display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid var(--border-light)">\n        <span style="font-size:13px;flex:1;font-family:monospace">vibeui.dev</span>\n        <span style="font-size:12px;color:var(--text-2)">官网落地页</span>\n        <span class="demo-tag green">已上线</span>\n      </div>\n      <div style="display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid var(--border-light)">\n        <span style="font-size:13px;flex:1;font-family:monospace">app.vibeui.dev</span>\n        <span style="font-size:12px;color:var(--text-2)">在线编辑器</span>\n        <span class="demo-tag green">已上线</span>\n      </div>\n      <div style="display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid var(--border-light)">\n        <span style="font-size:13px;flex:1;font-family:monospace">blog.vibeui.dev</span>\n        <span style="font-size:12px;color:var(--text-2)">更新日志与教程</span>\n        <span class="demo-tag gray">规划中</span>\n      </div>\n    </div>',
  ],
  anatomy: {
    demo: '<span class="dom-anat"><span class="ap" data-ap="sub"><span class="dom-seg sub">app</span></span><span class="dom-dot">.</span><span class="ap" data-ap="root"><span class="dom-seg root">vibeui</span></span><span class="dom-dot">.</span><span class="ap" data-ap="tld"><span class="dom-seg tld">dev</span></span></span>',
    parts: [
      {
        key: "sub",
        cn: "子域名",
        en: "Subdomain",
        desc: "在已注册域名下配置的前缀，例如 app、blog、docs，用于区分不同服务",
        desc_en:
          "The prefix configured under the registered domain name, such as app, blog, docs, is used to distinguish different services",
      },
      {
        key: "root",
        cn: "可注册域名",
        en: "Registrable Domain",
        desc: "注册规则决定可注册的名称层级；例如 vibeui.dev 常可注册，具体层级随后缀而变",
        desc_en:
          "Registry rules determine which level can be registered. For example, vibeui.dev may be registrable at that level, depending on the suffix.",
      },
      {
        key: "tld",
        cn: "顶级后缀",
        en: "Top-level Domain",
        desc: ".com、.dev、.cn 等域名末尾部分；注册政策、价格和受众熟悉度会随后缀变化",
        desc_en:
          "The final part of domain names such as .com, .dev, .cn, etc.; registration policies, prices and audience familiarity will change after the suffix.",
      },
    ],
    demo_en:
      '<span class="dom-anat"><span class="ap" data-ap="sub"><span class="dom-seg sub">app</span></span><span class="dom-dot">.</span><span class="ap" data-ap="root"><span class="dom-seg root">vibeui</span></span><span class="dom-dot">.</span><span class="ap" data-ap="tld"><span class="dom-seg tld">dev</span></span></span>',
  },
  variants: [
    {
      cn: ".com",
      en: "Commercial",
      demo: '<span style="font-family:monospace;font-size:13px;font-weight:600">vibeui<span style="color:var(--brand)">.com</span></span>',
      when: "受众熟悉度高，但仍要结合名称可用性和品牌选择",
      when_en:
        "Audience familiarity is high, but still combined with name availability and brand choice",
      demo_en:
        '<span style="font-family:monospace;font-size:13px;font-weight:600">vibeui<span style="color:var(--brand)">.com</span></span>',
    },
    {
      cn: ".dev / .app",
      en: "Dev & App",
      demo: '<span style="font-family:monospace;font-size:13px;font-weight:600">vibeui<span style="color:var(--brand)">.dev</span></span>',
      when: "常用于技术与应用产品；浏览器按 HSTS 使用 HTTPS，部署前需配置证书",
      when_en:
        "Commonly used in technology and application products; use HTTPS. Configure a valid certificate before deployment, and enable HSTS only after HTTPS is working correctly.",
      demo_en:
        '<span style="font-family:monospace;font-size:13px;font-weight:600">vibeui<span style="color:var(--brand)">.dev</span></span>',
    },
    {
      cn: ".cn",
      en: "China",
      demo: '<span style="font-family:monospace;font-size:13px;font-weight:600">vibeui<span style="color:var(--brand)">.cn</span></span>',
      when: "面向中文用户时可评估；注册与上线要求需按注册商和托管地区核对",
      when_en:
        "It can be evaluated when targeting Chinese users; registration and online requirements need to be checked according to the registrar and hosting region.",
      demo_en:
        '<span style="font-family:monospace;font-size:13px;font-weight:600">vibeui<span style="color:var(--brand)">.cn</span></span>',
    },
    {
      cn: ".ai / .io",
      en: "AI & IO",
      demo: '<span style="font-family:monospace;font-size:13px;font-weight:600">vibeui<span style="color:var(--brand)">.ai</span></span>',
      when: "常见于 AI 与工具产品；购买前比较首年价、续费价和转入转出规则",
      when_en:
        "Commonly found in AI and tool products; compare first-year price, renewal price and transfer-in and transfer-out rules before purchasing",
      demo_en:
        '<span style="font-family:monospace;font-size:13px;font-weight:600">vibeui<span style="color:var(--brand)">.ai</span></span>',
    },
  ],
  en: {
    quote: "I want people to be able to type an easy-to-remember name to open my website.",
    tagline: "Give a website a human-readable address",
    desc: "A domain name is the address people type, such as example.com. It is registered separately from the server that hosts the site and points to that service through {c:dns}. Renew it on time, protect the account, and decide which subdomains each service uses.",
    scenes: ["Company website", "Product app", "Documentation subdomain", "Custom email"],
    demo: '<div class="dom-demo">\n    <div class="dom-demo-search">🔍 vibeui<span style="margin-left:auto;color:var(--brand);font-weight:600">Search</span></div>\n    <div class="dom-demo-row"><span class="dom-name">vibeui.dev</span><span class="dom-state ok">✓ Available</span><span class="dom-price">Sample quote</span><span class="dom-demo-buy">Add to list</span></div>\n    <div class="dom-demo-row"><span class="dom-name" style="color:var(--text-3)">vibeui.com</span><span class="dom-state taken">Taken</span><span class="dom-price" style="color:var(--text-3)">——</span></div>\n  </div>',
    sceneUI: [
      '<div class="domain-demo">\n      <div class="domain-demo-query">\n        <input class="demo-input" value="vibeui">\n        <button class="btn btn-primary">Search domain name</button>\n      </div>\n      <div class="domain-demo-results">\n        <div class="domain-demo-result">\n          <b class="domain-demo-name">vibeui.dev</b>\n          <span class="demo-tag green">Registerable</span>\n          <span class="domain-demo-note">Example quote</span>\n          <button class="btn btn-primary">Add to list</button>\n        </div>\n        <div class="domain-demo-result is-unavailable">\n          <span class="domain-demo-name">vibeui.com</span>\n          <span class="demo-tag gray">Already registered</span>\n          <span class="domain-demo-note">——</span>\n        </div>\n      </div>\n    </div>',
      '<div>\n      <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">\n        <b style="font-size:14px;flex:1">My domain name</b>\n        <button class="btn btn-outline">Register a domain</button>\n      </div>\n      <div style="display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid var(--border-light)">\n        <span style="font-size:13px;flex:1">vibeui.dev</span>\n        <span class="demo-tag green">Active</span>\n        <span style="font-size:12px;color:var(--text-3)">Expires on 2027-07-20</span>\n        <button class="btn btn-outline" style="padding:3px 10px;font-size:12px">Renew</button>\n        <button class="btn btn-text" style="padding:3px 6px;font-size:12px">DNS settings</button>\n      </div>\n      <div style="display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid var(--border-light)">\n        <span style="font-size:13px;flex:1">vibe-ui.com</span>\n        <span class="demo-tag red">Expires in 7 days</span>\n        <span style="font-size:12px;color:var(--text-3)">Auto-renewal is off</span>\n        <button class="btn btn-primary" style="padding:3px 10px;font-size:12px">Renew now</button>\n      </div>\n    </div>',
      '<div style="max-width:380px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:18px 20px;box-shadow:var(--shadow-card)">\n      <div style="font-size:14px;font-weight:600;margin-bottom:4px">Bind a custom domain name</div>\n      <div style="font-size:12px;color:var(--text-3);margin-bottom:12px">Point vibeui.dev to your project</div>\n      <div style="display:flex;gap:8px;margin-bottom:12px">\n        <input class="demo-input" style="flex:1" value="vibeui.dev">\n        <button class="btn btn-primary">Add</button>\n      </div>\n      <div style="background:var(--bg-soft);border-radius:8px;padding:10px 12px;font-size:12px;color:var(--text-2);line-height:1.7">\n        Next step: Go to your DNS console and add a record<br>\n        <span class="demo-tag blue">A</span> @ → <span style="font-family:monospace">76.223.54.1</span>\n      </div>\n    </div>',
      '<div>\n      <b style="font-size:14px;display:block;margin-bottom:10px">Subdomain name planning</b>\n      <div style="display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid var(--border-light)">\n        <span style="font-size:13px;flex:1;font-family:monospace">vibeui.dev</span>\n        <span style="font-size:12px;color:var(--text-2)">Official website landing page</span>\n        <span class="demo-tag green">Online</span>\n      </div>\n      <div style="display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid var(--border-light)">\n        <span style="font-size:13px;flex:1;font-family:monospace">app.vibeui.dev</span>\n        <span style="font-size:12px;color:var(--text-2)">Online editor</span>\n        <span class="demo-tag green">Online</span>\n      </div>\n      <div style="display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid var(--border-light)">\n        <span style="font-size:13px;flex:1;font-family:monospace">blog.vibeui.dev</span>\n        <span style="font-size:12px;color:var(--text-2)">Update log and tutorial</span>\n        <span class="demo-tag gray">Under planning</span>\n      </div>\n    </div>',
    ],
    variants: [
      {
        when: "Audience familiarity is high, but still combined with name availability and brand choice",
        demo: '<span style="font-family:monospace;font-size:13px;font-weight:600">vibeui<span style="color:var(--brand)">.com</span></span>',
      },
      {
        when: "Commonly used in technology and application products; use HTTPS. Configure a valid certificate before deployment, and enable HSTS only after HTTPS is working correctly.",
        demo: '<span style="font-family:monospace;font-size:13px;font-weight:600">vibeui<span style="color:var(--brand)">.dev</span></span>',
      },
      {
        when: "It can be evaluated when targeting Chinese users; registration and online requirements need to be checked according to the registrar and hosting region.",
        demo: '<span style="font-family:monospace;font-size:13px;font-weight:600">vibeui<span style="color:var(--brand)">.cn</span></span>',
      },
      {
        when: "Commonly found in AI and tool products; compare first-year price, renewal price and transfer-in and transfer-out rules before purchasing",
        demo: '<span style="font-family:monospace;font-size:13px;font-weight:600">vibeui<span style="color:var(--brand)">.ai</span></span>',
      },
    ],
    use: [
      {
        t: "Publish a memorable website address",
        m: "dom-search",
      },
      {
        t: "Create subdomains for different services",
        m: "dom-good",
      },
      {
        t: "Use a branded email domain",
        m: "dom-sub",
      },
      {
        t: "Point visitors to a deployed website",
        m: "dom-point",
      },
    ],
    dont: [
      {
        t: "Assume buying a domain also creates the website",
        m: "dom-name-only",
        bad: true,
      },
      {
        t: "Forget renewal and account security",
        m: "dom-ugly",
        bad: true,
      },
      {
        t: "Change DNS records without knowing which service uses them",
        m: "dom-expire",
        bad: true,
      },
      {
        t: "Put secret information in a domain or subdomain name",
        m: "dom-tld",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div class="domain-demo">\n      <div class="domain-demo-query">\n        <input class="demo-input" value="vibeui">\n        <button class="btn btn-primary">Search domain name</button>\n      </div>\n      <div class="domain-demo-results">\n        <div class="domain-demo-result">\n          <b class="domain-demo-name">vibeui.dev</b>\n          <span class="demo-tag green">Registerable</span>\n          <span class="domain-demo-note">Example quote</span>\n          <button class="btn btn-primary">Add to list</button>\n        </div>\n        <div class="domain-demo-result is-unavailable">\n          <span class="domain-demo-name">vibeui.com</span>\n          <span class="demo-tag gray">Already registered</span>\n          <span class="domain-demo-note">——</span>\n        </div>\n      </div>\n    </div>',
    '<div>\n      <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">\n        <b style="font-size:14px;flex:1">My domain name</b>\n        <button class="btn btn-outline">Register a domain</button>\n      </div>\n      <div style="display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid var(--border-light)">\n        <span style="font-size:13px;flex:1">vibeui.dev</span>\n        <span class="demo-tag green">Active</span>\n        <span style="font-size:12px;color:var(--text-3)">Expires on 2027-07-20</span>\n        <button class="btn btn-outline" style="padding:3px 10px;font-size:12px">Renew</button>\n        <button class="btn btn-text" style="padding:3px 6px;font-size:12px">DNS settings</button>\n      </div>\n      <div style="display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid var(--border-light)">\n        <span style="font-size:13px;flex:1">vibe-ui.com</span>\n        <span class="demo-tag red">Expires in 7 days</span>\n        <span style="font-size:12px;color:var(--text-3)">Auto-renewal is off</span>\n        <button class="btn btn-primary" style="padding:3px 10px;font-size:12px">Renew now</button>\n      </div>\n    </div>',
    '<div style="max-width:380px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:18px 20px;box-shadow:var(--shadow-card)">\n      <div style="font-size:14px;font-weight:600;margin-bottom:4px">Bind a custom domain name</div>\n      <div style="font-size:12px;color:var(--text-3);margin-bottom:12px">Point vibeui.dev to your project</div>\n      <div style="display:flex;gap:8px;margin-bottom:12px">\n        <input class="demo-input" style="flex:1" value="vibeui.dev">\n        <button class="btn btn-primary">Add</button>\n      </div>\n      <div style="background:var(--bg-soft);border-radius:8px;padding:10px 12px;font-size:12px;color:var(--text-2);line-height:1.7">\n        Next step: Go to your DNS console and add a record<br>\n        <span class="demo-tag blue">A</span> @ → <span style="font-family:monospace">76.223.54.1</span>\n      </div>\n    </div>',
    '<div>\n      <b style="font-size:14px;display:block;margin-bottom:10px">Subdomain name planning</b>\n      <div style="display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid var(--border-light)">\n        <span style="font-size:13px;flex:1;font-family:monospace">vibeui.dev</span>\n        <span style="font-size:12px;color:var(--text-2)">Official website landing page</span>\n        <span class="demo-tag green">Online</span>\n      </div>\n      <div style="display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid var(--border-light)">\n        <span style="font-size:13px;flex:1;font-family:monospace">app.vibeui.dev</span>\n        <span style="font-size:12px;color:var(--text-2)">Online editor</span>\n        <span class="demo-tag green">Online</span>\n      </div>\n      <div style="display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid var(--border-light)">\n        <span style="font-size:13px;flex:1;font-family:monospace">blog.vibeui.dev</span>\n        <span style="font-size:12px;color:var(--text-2)">Update log and tutorial</span>\n        <span class="demo-tag gray">Under planning</span>\n      </div>\n    </div>',
  ],
});
