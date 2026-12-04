import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "web-hosting",
  name: "Web Hosting",
  cn: "网站托管",
  cat: "上线与排错",
  aliases: ["网站主机", "Hosting"],
  tagline: "持续保存并向用户提供网站文件或运行环境的服务",
  desc: "本地能打开的页面还没有公网承载环境，别人就无法持续访问。网站托管负责让文件或服务在公网环境中持续提供内容；Deployment 是把某个版本发布进去的一次动作，两者不是同一个概念。",
  quote: "请确认这个项目有能持续提供网页的托管环境，再部署到公网，不要把 localhost 当成已经上线。",
  references: [
    {
      title: "什么是 Web 服务器？",
      title_en: "What is a web server?",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server",
    },
    {
      title: "Web server 词汇表",
      title_en: "Web server glossary",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Glossary/Web_server",
    },
    {
      title: "HTTP 语义：服务器",
      title_en: "HTTP Semantics: Servers",
      source: "RFC Editor",
      url: "https://www.rfc-editor.org/rfc/rfc9110.html#name-servers",
    },
  ],
  learning: {
    assumes: "能在本机打开网站，或见过把项目发布到公网的过程。",
    outcome:
      "能区分持续承载网站的 Hosting 和发布版本的 Deployment，并用公网 URL 验收托管是否真正可用。",
  },
  lessonPractice: {
    title: "平台已经分配了运行环境，但公网页面还是旧版本。这个现象更应该先查什么？",
    options: [
      {
        id: "check-deployment",
        label: "检查最近一次 Deployment 是否发布了正确版本，并查看公开 URL",
        correct: true,
        feedback:
          "对。承载环境已经存在，旧版本说明发布动作或版本选择可能有问题；先查 Deployment 的输入和结果。",
      },
      {
        id: "add-hosting",
        label: "再创建一个 Hosting 环境，让两个环境同时提供页面",
        correct: false,
        feedback:
          "已有承载环境时，新增 Hosting 不会说明为什么旧版本被提供；应先检查发布到哪个环境和哪个版本。",
      },
      {
        id: "change-domain-only",
        label: "只更换域名解析，因为域名本身会决定页面版本",
        correct: false,
        feedback:
          "域名和解析决定请求去哪里，不会自动把新版本发布进已有环境；版本问题仍要检查 Deployment。",
      },
    ],
    en: {
      title:
        "The platform has assigned a runtime environment, but the public page still shows the old version. What should you check first?",
      options: [
        {
          id: "check-deployment",
          label:
            "Check whether the latest deployment published the right version, then inspect the public URL",
          correct: true,
          feedback:
            "Correct. The hosting environment exists, so an old version points to the deployment input or result. Check which version was published where.",
        },
        {
          id: "add-hosting",
          label: "Create another hosting environment and have both serve the page",
          correct: false,
          feedback:
            "An existing environment does not explain the old version. First check the target environment and the version used by the deployment.",
        },
        {
          id: "change-domain-only",
          label: "Change DNS only because the domain determines which version is served",
          correct: false,
          feedback:
            "A domain and DNS direct requests to a destination, but they do not publish a new version into that environment. Check deployment instead.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请先确认这个项目需要静态文件托管还是持续运行的服务，再部署到对应 Hosting。部署后用公网 URL 请求页面，检查返回的是新版本而不是 localhost；如果仍是旧版，区分 Hosting 环境问题和 Deployment 版本问题。",
    en: {
      title: "You can say this to an AI Agent",
      text: "First confirm whether this project needs static file hosting or a continuously running service, then deploy it to the matching hosting environment. Request the page through its public URL and verify the new version rather than localhost; if it is still old, separate a hosting-environment issue from a deployment-version issue.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-web-hosting-card"><div class="wf-hosting-timeline"><span class="wf-project">本地项目</span><i>部署 Deployment</i><span class="wf-hosting-env">持续托管 Hosting</span><i>请求</i><strong class="wf-public-page">公网页面 200</strong></div><div class="wf-hosting-note">发布后，托管环境继续承载请求</div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "部署结束后，谁继续为用户提供网页",
      visualKind: "web-hosting",
    },
    {
      type: "plain-explanation",
      title: "Hosting 和 Deployment 分别负责什么",
      items: [
        {
          title: "Hosting 是持续存在的承载环境",
          text: "它保存静态文件，或持续运行能响应请求的服务；用户通过公网地址请求时，环境负责返回页面或服务结果。",
        },
        {
          title: "Deployment 是把版本放进去的动作",
          text: "部署会把某次构建或代码版本发布到托管环境。构建成功或拿到域名，都不能单独证明公网已经提供了正确版本。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "Hosting 是长期承载网站的环境；Deployment 是一次发布版本的动作；Domain 和 DNS 负责让地址指向某个目标。托管本身不自动提供自定义域名、数据库或正确版本，必须用公网 URL 实际请求验收。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["deployment", "domain", "dns"],
    },
  ],
  en: {
    quote:
      "Confirm that this project has hosting that can continuously serve the site, then deploy it publicly. Do not treat localhost as live.",
    tagline: "A service that continuously stores and serves website files or a running environment",
    desc: "A page that works locally still needs a public environment that can serve it continuously. Web hosting provides that environment for files or a running service; deployment is the one-time action of publishing a version into it. They are related but not the same.",
    learning: {
      assumes:
        "You can open a website locally or have seen a project published to a public address.",
      outcome:
        "You can distinguish hosting, which continuously serves a site, from deployment, which publishes a version, and verify hosting through a public URL.",
    },
    lessonPractice: {
      title:
        "The platform has assigned a runtime environment, but the public page still shows the old version. What should you check first?",
      options: [
        {
          id: "check-deployment",
          label:
            "Check whether the latest deployment published the right version, then inspect the public URL",
          correct: true,
          feedback:
            "Correct. The hosting environment exists, so an old version points to the deployment input or result. Check which version was published where.",
        },
        {
          id: "add-hosting",
          label: "Create another hosting environment and have both serve the page",
          correct: false,
          feedback:
            "An existing environment does not explain the old version. First check the target environment and the version used by the deployment.",
        },
        {
          id: "change-domain-only",
          label: "Change DNS only because the domain determines which version is served",
          correct: false,
          feedback:
            "A domain and DNS direct requests to a destination, but they do not publish a new version into that environment. Check deployment instead.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "First confirm whether this project needs static file hosting or a continuously running service, then deploy it to the matching hosting environment. Request the page through its public URL and verify the new version rather than localhost; if it is still old, separate a hosting-environment issue from a deployment-version issue.",
    },
    demo: '<div class="wf-card wf-web-hosting-card"><div class="wf-hosting-timeline"><span class="wf-project">Local project</span><i>Deployment</i><span class="wf-hosting-env">Persistent hosting</span><i>Request</i><strong class="wf-public-page">Public page 200</strong></div><div class="wf-hosting-note">After one release ends, hosting continues to serve later requests</div></div>',
    modules: [
      {
        type: "concept-visual",
        title: "Who keeps serving the site after deployment ends",
        visualKind: "web-hosting",
      },
      {
        type: "plain-explanation",
        title: "What hosting and deployment each do",
        items: [
          {
            title: "Hosting is the persistent environment",
            text: "It stores static files or keeps a request-serving service running. When people use a public address, the environment returns the page or service result.",
          },
          {
            title: "Deployment is the action that puts a version there",
            text: "A deployment publishes one build or code version into the hosting environment. A successful build or a domain alone does not prove the public site serves the right version.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "Hosting is the long-lived environment that serves a site; deployment is a version-release action; a domain and DNS direct an address to a target. Hosting does not automatically provide a custom domain, database, or correct version, so verify with a public request.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["deployment", "domain", "dns"],
      },
    ],
  },
  prerequisites: ["deployment", "domain", "dns"],
});
