import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "footer",
  name: "Footer",
  cn: "页脚",
  cat: "官网区块",
  tagline: "页脚是网页底部集中放置补充链接、版权和联系方式的页面区域",
  desc: "隐私政策、服务条款、联系方式和社交账号常放在 Footer，并按用途分组。它适合补充入口；不要把顶部已经清楚展示的所有链接原样重复，也不能把用户必须在提交前看到的关键规则只放在页脚。",
  quote: "页面最底下那块也得有，放点链接和版权信息。",
  lessonPractice: {
    title: "官网页脚需要放隐私、条款、帮助和联系方式，但 7 天退款期限会直接影响购买。怎样组织？",
    options: [
      {
        id: "grouped-supplementary-footer",
        label: "按用途分组补充链接和联系入口，退款期限仍在购买区域显示",
        correct: true,
        feedback: "页脚适合集中补充信息，影响决定的规则则应在用户行动前就能看到。",
      },
      {
        id: "duplicate-header-links",
        label: "把顶部所有导航和按钮原样复制到底部，再追加法律链接",
        correct: false,
        feedback: "机械重复会形成难以扫描的链接堆，页脚应围绕结尾阶段的补充需求组织。",
      },
      {
        id: "footer-only-refund",
        label: "只在页脚条款链接中说明退款期限，购买卡片保持简洁",
        correct: false,
        feedback: "退款限制影响购买判断，藏在页面底部会让用户在行动前无法得到关键信息。",
      },
    ],
    en: {
      title:
        "A site footer needs privacy, terms, help, and contact details, while a seven-day refund window directly affects purchase. How should it be organized?",
      options: [
        {
          id: "grouped-supplementary-footer",
          label:
            "Group supplementary links and contact paths, while keeping the refund window visible near purchase",
          correct: true,
          feedback:
            "The footer consolidates supplementary information, while decision-critical terms remain visible before action.",
        },
        {
          id: "duplicate-header-links",
          label:
            "Copy every header navigation item and button into the footer and then add legal links",
          correct: false,
          feedback:
            "Mechanical repetition creates an unscannable link pile instead of serving needs at the end of the page.",
        },
        {
          id: "footer-only-refund",
          label:
            "Mention the refund window only inside a footer terms link to keep pricing cards clean",
          correct: false,
          feedback:
            "A refund limit changes the purchase decision, so hiding it at the bottom withholds key information before action.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把页脚链接按产品、资源、公司和法律分组，补充可用的联系入口，不要机械复制整个页头。退款期限等购买条件仍放在定价和 CTA 附近；检查手机端分组、外链名称和空链接。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Group footer links into Product, Resources, Company, and Legal and provide a working contact path without copying the whole header. Keep purchase terms near pricing and CTAs, then check mobile grouping, external-link names, and dead links.",
    },
  },
  references: [
    {
      title: "页脚 101：设计模式与适用场景",
      title_en: "Web Page Footers 101: Design Patterns and When to Use Each",
      source: "NN/g",
      url: "https://www.nngroup.com/articles/footers/",
    },
  ],
  demo: '<div class="footer-demo">\n    <div class="footer-d-main">\n      <span class="footer-d-brand"><b>◆ VibeUI</b><i>把想法变成网页</i></span>\n      <span class="footer-col"><b>产品</b><a>功能</a><a>定价</a><a>更新日志</a></span>\n      <span class="footer-col"><b>资源</b><a>文档</a><a>博客</a><a>模板</a></span>\n      <span class="footer-col"><b>公司</b><a>关于</a><a>加入我们</a><a>联系</a></span>\n    </div>\n    <div class="footer-base"><span>© 2026 VibeUI · 备案信息（如适用）</span><span class="footer-social"><i>✉</i><i>X</i><i>▶</i></span></div>\n  </div>',
  demoDetail:
    '<div class="footer-demo">\n    <div class="footer-d-sub">\n      <span class="footer-d-sub-t"><b>订阅产品更新</b><i>每月一封，说明重要变化</i></span>\n      <span class="footer-d-form"><em>输入邮箱</em><b>订阅</b></span>\n    </div>\n    <div class="footer-d-main">\n      <span class="footer-d-brand"><b>◆ VibeUI</b><i>把想法变成网页</i></span>\n      <span class="footer-col"><b>产品</b><a>功能</a><a>定价</a><a>更新日志</a></span>\n      <span class="footer-col"><b>资源</b><a>文档</a><a>博客</a><a>模板</a></span>\n      <span class="footer-col"><b>公司</b><a>关于</a><a>加入我们</a><a>联系</a></span>\n    </div>\n    <div class="footer-base"><span>© 2026 VibeUI · 备案信息（如适用）</span><span class="footer-social"><i>✉</i><i>X</i><i>▶</i></span></div>\n  </div>',
  use: [
    {
      t: "链接<b>按主题分组</b>：产品 / 资源 / 公司各一列",
      m: "footer-groups",
    },
    {
      t: "用户需要咨询或反馈时，提供<b>联系方式或社媒入口</b>",
      m: "footer-contact",
    },
    {
      t: "外部 {c:link} 应有可理解的名称；是否加外链图标取决于产品规范",
      m: "link-external",
    },
    {
      t: "当阅读结尾仍有明确下一步时，可在页脚上方再次提供 {c:cta}",
      m: "cta-repeat",
    },
  ],
  dont: [
    {
      t: "大量链接没有分组，会增加浏览和查找成本",
      m: "footer-maze",
      bad: true,
    },
    {
      t: "用版权年份判断维护状态并不准确；需要表达维护状态时，应单独标注<b>更新时间</b>",
      m: "footer-stale",
      bad: true,
    },
    {
      t: "页面需要用户咨询或反馈，却没有提供任何合适的联系入口",
      m: "footer-no-contact",
      bad: true,
    },
    {
      t: "在页脚堆砌 SEO 关键词会损害<b>可读性和可信度</b>",
      m: "footer-spam",
      bad: true,
    },
  ],
  scenes: ["官网多列页脚", "博客极简版权行", "带订阅的页脚", "文档站链接页脚"],
  sceneUI: [
    '<div class="footer-demo">\n      <div class="footer-d-main">\n        <span class="footer-d-brand"><b>◆ VibeUI</b><i>把想法变成网页</i></span>\n        <span class="footer-col"><b>产品</b><a>功能</a><a>定价</a><a>更新日志</a></span>\n        <span class="footer-col"><b>资源</b><a>文档</a><a>博客</a><a>模板</a></span>\n        <span class="footer-col"><b>公司</b><a>关于</a><a>加入我们</a><a>联系</a></span>\n      </div>\n      <div class="footer-base"><span>© 2026 VibeUI · 备案信息（如适用）</span><span class="footer-social"><i>✉</i><i>X</i><i>▶</i></span></div>\n    </div>',
    '<div style="display:flex;flex-direction:column;align-items:center;gap:8px;background:var(--bg);border:1px solid var(--border-light);border-radius:10px;padding:16px">\n      <span style="display:flex;gap:18px;font-size:12px;color:var(--text-2)"><span>关于</span><span>归档</span><span>RSS</span><span>GitHub ↗</span></span>\n      <span style="font-size:12px;color:var(--text-3)">© 2026 小hu的博客 · 保持写作，保持热爱</span>\n    </div>',
    '<div class="footer-demo">\n      <div class="footer-d-sub">\n        <span class="footer-d-sub-t"><b>订阅产品更新</b><i>每月一封，说明重要变化</i></span>\n        <span class="footer-d-form"><em>输入邮箱</em><b>订阅</b></span>\n      </div>\n      <div class="footer-base"><span>© 2026 VibeUI · 把想法变成网页</span><span class="footer-social"><i>✉</i><i>X</i><i>▶</i></span></div>\n    </div>',
    '<div class="footer-demo">\n      <div class="footer-d-main">\n        <span class="footer-d-brand"><b>◆ 文档中心</b><i>查找产品说明与使用方法</i></span>\n        <span class="footer-col"><b>文档</b><a>快速开始</a><a>API 参考</a><a>更新日志</a></span>\n        <span class="footer-col"><b>社区</b><a>论坛</a><a>示例库</a><a>播客</a></span>\n        <span class="footer-col"><b>法律</b><a>隐私政策</a><a>服务条款</a></span>\n      </div>\n      <div class="footer-base"><span>© 2026 VibeUI Docs · 备案信息（如适用）</span><span style="font-size:12px;color:var(--text-3)">🌐 中文 ▾</span></div>\n    </div>',
  ],
  anatomy: {
    demo: '<div class="footer-anat">\n      <span class="ap" data-ap="groups"><span class="footer-anat-groups"><span class="footer-col"><b>产品</b><a>功能</a><a>定价</a></span><span class="footer-col"><b>支持</b><a>文档</a><a>联系</a></span></span></span>\n      <div class="footer-anat-base">\n        <span class="ap" data-ap="copyright"><span class="footer-anat-copy">© 2026 VibeUI</span></span>\n        <span class="ap" data-ap="social"><span class="footer-anat-social"><i>✉</i><i>X</i><i>▶</i></span></span>\n      </div>\n    </div>',
    parts: [
      {
        key: "groups",
        cn: "链接组",
        en: "Link Groups",
        desc: "按主题分组的站内链接列",
        desc_en: "Column of site links grouped by topic",
      },
      {
        key: "copyright",
        cn: "版权信息",
        en: "Copyright",
        desc: "准确写明权利主体与适用年份或年份范围",
        desc_en: "Accurately state the rights holder and applicable year or range of years",
      },
      {
        key: "social",
        cn: "联系入口",
        en: "Contact",
        desc: "按页面目标提供邮箱、社媒或支持渠道",
        desc_en: "Provide email, social media or support channels based on page goals",
      },
    ],
    demo_en:
      '<div class="footer-anat">\n      <span class="ap" data-ap="groups"><span class="footer-anat-groups"><span class="footer-col"><b>Products</b><a>Features</a><a>Pricing</a></span><span class="footer-col"><b>Support</b><a>Documentation</a><a>Contact</a></span></span></span>\n      <div class="footer-anat-base">\n        <span class="ap" data-ap="copyright"><span class="footer-anat-copy">© 2026 VibeUI</span></span>\n        <span class="ap" data-ap="social"><span class="footer-anat-social"><i>✉</i><i>X</i><i>▶</i></span></span>\n      </div>\n    </div>',
  },
  variants: [
    {
      cn: "多列链接组",
      en: "MultiColumn",
      demo: '<span class="footer-v-cols"><i></i><i></i><i></i></span>',
      when: "链接较多，需要按主题继续导航时",
      when_en: "There are many links and you need to continue navigation by topic",
      demo_en: '<span class="footer-v-cols"><i></i><i></i><i></i></span>',
    },
    {
      cn: "极简单行",
      en: "Minimal",
      demo: '<span class="footer-v-line">© 2026 VibeUI</span>',
      when: "简单页面只需版权与必要法律信息时",
      when_en: "When a simple page only requires copyright and necessary legal information",
      demo_en: '<span class="footer-v-line">© 2026 VibeUI</span>',
    },
    {
      cn: "带订阅",
      en: "WithSubscribe",
      demo: '<span class="cta-v-inline"><em>输入邮箱</em><b>订阅</b></span>',
      when: "需要收集邮件订阅时",
      when_en: "When you need to collect email subscriptions",
      demo_en: '<span class="cta-v-inline"><em>Enter email</em><b>Subscribe</b></span>',
    },
  ],
  en: {
    quote: "We need a footer with a few links and the copyright information.",
    tagline: "End the page with useful links, identity, and required information",
    desc: "A footer gives visitors another route to important pages and carries company details, legal links, contact information, or a final action. Organize links into clear groups and keep it useful rather than turning it into a second copy of the entire site.",
    scenes: ["Company footer", "Product links", "Legal information", "Contact details"],
    demo: '<div class="footer-demo">\n    <div class="footer-d-main">\n      <span class="footer-d-brand"><b>◆ VibeUI</b><i>Turn ideas into web pages</i></span>\n      <span class="footer-col"><b>Products</b><a>Features</a><a>Pricing</a><a>Change Log</a></span>\n      <span class="footer-col"><b>Resources</b><a>Documentation</a><a>Blog</a><a>Templates</a></span>\n      <span class="footer-col"><b>Company</b><a>About</a><a>Join Us</a><a>Contact</a></span>\n    </div>\n    <div class="footer-base"><span>© 2026 VibeUI · Filing information (if applicable)</span><span class="footer-social"><i>✉</i><i>X</i><i>▶</i></span></div>\n  </div>',
    demoDetail:
      '<div class="footer-demo">\n    <div class="footer-d-sub">\n      <span class="footer-d-sub-t"><b>Subscribe to product updates</b><i>A monthly email explaining important changes</i></span>\n      <span class="footer-d-form"><em>Enter email</em><b>Subscribe</b></span>\n    </div>\n    <div class="footer-d-main">\n      <span class="footer-d-brand"><b>◆ VibeUI</b><i>Turn ideas into web pages</i></span>\n      <span class="footer-col"><b>Products</b><a>Features</a><a>Pricing</a><a>Change Log</a></span>\n      <span class="footer-col"><b>Resources</b><a>Documentation</a><a>Blog</a><a>Templates</a></span>\n      <span class="footer-col"><b>Company</b><a>About</a><a>Join Us</a><a>Contact</a></span>\n    </div>\n    <div class="footer-base"><span>© 2026 VibeUI · Filing information (if applicable)</span><span class="footer-social"><i>✉</i><i>X</i><i>▶</i></span></div>\n  </div>',
    sceneUI: [
      '<div class="footer-demo">\n      <div class="footer-d-main">\n        <span class="footer-d-brand"><b>◆ VibeUI</b><i>Turn ideas into web pages</i></span>\n        <span class="footer-col"><b>Products</b><a>Features</a><a>Pricing</a><a>Change Log</a></span>\n        <span class="footer-col"><b>Resources</b><a>Documentation</a><a>Blog</a><a>Templates</a></span>\n        <span class="footer-col"><b>Company</b><a>About</a><a>Join Us</a><a>Contact</a></span>\n      </div>\n      <div class="footer-base"><span>© 2026 VibeUI · Filing information (if applicable)</span><span class="footer-social"><i>✉</i><i>X</i><i>▶</i></span></div>\n    </div>',
      '<div style="display:flex;flex-direction:column;align-items:center;gap:8px;background:var(--bg);border:1px solid var(--border-light);border-radius:10px;padding:16px">\n      <span style="display:flex;gap:18px;font-size:12px;color:var(--text-2)"><span>About</span><span>Archiving</span><span>RSS</span><span>GitHub ↗</span></span>\n      <span style="font-size:12px;color:var(--text-3)">© 2026 Xiaohu\'s blog · Keep writing, keep loving</span>\n    </div>',
      '<div class="footer-demo">\n      <div class="footer-d-sub">\n        <span class="footer-d-sub-t"><b>Subscribe to product updates</b><i>A monthly email explaining important changes</i></span>\n        <span class="footer-d-form"><em>Enter email</em><b>Subscribe</b></span>\n      </div>\n      <div class="footer-base"><span>© 2026 VibeUI · Turn ideas into web pages</span><span class="footer-social"><i>✉</i><i>X</i><i>▶</i></span></div>\n    </div>',
      '<div class="footer-demo">\n      <div class="footer-d-main">\n        <span class="footer-d-brand"><b>◆ Documentation Center</b><i>Find product descriptions and usage</i></span>\n        <span class="footer-col"><b>Documentation</b><a>Quick Start</a><a>API Reference</a><a>Change Log</a></span>\n        <span class="footer-col"><b>Community</b><a>Forum</a><a>Sample Library</a><a>Podcast</a></span>\n        <span class="footer-col"><b>Legal</b><a>Privacy Policy</a><a>Terms of Service</a></span>\n      </div>\n      <div class="footer-base"><span>© 2026 VibeUI Docs · Filing information (if applicable)</span><span style="font-size:12px;color:var(--text-3)">🌐 Chinese ▾</span></div>\n    </div>',
    ],
    variants: [
      {
        when: "There are many links and you need to continue navigation by topic",
        demo: '<span class="footer-v-cols"><i></i><i></i><i></i></span>',
      },
      {
        when: "When a simple page only requires copyright and necessary legal information",
        demo: '<span class="footer-v-line">© 2026 VibeUI</span>',
      },
      {
        when: "When you need to collect email subscriptions",
        demo: '<span class="cta-v-inline"><em>Enter email</em><b>Subscribe</b></span>',
      },
    ],
    use: [
      {
        t: "Legal and privacy links",
        m: "footer-groups",
      },
      {
        t: "Contact and company details",
        m: "footer-contact",
      },
      {
        t: "Secondary navigation",
        m: "link-external",
      },
      {
        t: "A restrained final call to action",
        m: "cta-repeat",
      },
    ],
    dont: [
      {
        t: "Repeat every navigation item without grouping",
        m: "footer-maze",
        bad: true,
      },
      {
        t: "Hide required legal information",
        m: "footer-stale",
        bad: true,
      },
      {
        t: "Use a huge footer to compensate for unclear navigation",
        m: "footer-no-contact",
        bad: true,
      },
      {
        t: "Add a newsletter form with no explanation of what will be sent",
        m: "footer-spam",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div class="footer-demo">\n      <div class="footer-d-main">\n        <span class="footer-d-brand"><b>◆ VibeUI</b><i>Turn ideas into web pages</i></span>\n        <span class="footer-col"><b>Products</b><a>Features</a><a>Pricing</a><a>Change Log</a></span>\n        <span class="footer-col"><b>Resources</b><a>Documentation</a><a>Blog</a><a>Templates</a></span>\n        <span class="footer-col"><b>Company</b><a>About</a><a>Join Us</a><a>Contact</a></span>\n      </div>\n      <div class="footer-base"><span>© 2026 VibeUI · Filing information (if applicable)</span><span class="footer-social"><i>✉</i><i>X</i><i>▶</i></span></div>\n    </div>',
    '<div style="display:flex;flex-direction:column;align-items:center;gap:8px;background:var(--bg);border:1px solid var(--border-light);border-radius:10px;padding:16px">\n      <span style="display:flex;gap:18px;font-size:12px;color:var(--text-2)"><span>About</span><span>Archiving</span><span>RSS</span><span>GitHub ↗</span></span>\n      <span style="font-size:12px;color:var(--text-3)">© 2026 Xiaohu\'s blog · Keep writing, keep loving</span>\n    </div>',
    '<div class="footer-demo">\n      <div class="footer-d-sub">\n        <span class="footer-d-sub-t"><b>Subscribe to product updates</b><i>A monthly email explaining important changes</i></span>\n        <span class="footer-d-form"><em>Enter email</em><b>Subscribe</b></span>\n      </div>\n      <div class="footer-base"><span>© 2026 VibeUI · Turn ideas into web pages</span><span class="footer-social"><i>✉</i><i>X</i><i>▶</i></span></div>\n    </div>',
    '<div class="footer-demo">\n      <div class="footer-d-main">\n        <span class="footer-d-brand"><b>◆ Documentation Center</b><i>Find product descriptions and usage</i></span>\n        <span class="footer-col"><b>Documentation</b><a>Quick Start</a><a>API Reference</a><a>Change Log</a></span>\n        <span class="footer-col"><b>Community</b><a>Forum</a><a>Sample Library</a><a>Podcast</a></span>\n        <span class="footer-col"><b>Legal</b><a>Privacy Policy</a><a>Terms of Service</a></span>\n      </div>\n      <div class="footer-base"><span>© 2026 VibeUI Docs · Filing information (if applicable)</span><span style="font-size:12px;color:var(--text-3)">🌐 Chinese ▾</span></div>\n    </div>',
  ],
});
