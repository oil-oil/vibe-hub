import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "api-key",
  name: "API Key",
  cn: "API 密钥",
  cat: "连接与配置",
  aliases: ["接口密钥", "服务密钥", "Access Key", "Secret Key", "Token"],
  tagline: "供应用程序向接口服务表明身份、验证调用权限并追踪资源用量的访问凭证。",
  desc: "例如给网页接上 AI 能力：程序从环境变量读取 API Key，并随请求交给服务验证。服务通常把权限和用量记到 Key 所属的账户、项目或应用，而不一定代表某个具体的人。Key 一旦泄露，别人可能消耗额度或访问数据；不要把它写进代码、仓库或聊天记录，发现泄露后立即吊销并更换。",
  quote: "帮我接上大模型 API，把 API Key 放在环境变量中读取，千万不要硬编码在代码里。",
  references: [
    {
      title: "API Key 安全最佳实践",
      title_en: "API Key Security Best Practices",
      source: "OpenAI",
      url: "https://platform.openai.com/docs/guides/production-best-practices/api-keys",
    },
    {
      title: "GitHub 敏感信息扫描",
      title_en: "GitHub Secret Scanning",
      source: "GitHub",
      url: "https://docs.github.com/en/code-security/secret-scanning",
    },
  ],
  learning: {
    assumes: "注册过网站账号，知道服务一般按用量收费。",
    outcome:
      "知道 API Key 放环境变量、不进代码仓库，泄露了去后台吊销重发，并看得懂 AI 说的「先配置 API Key」。",
  },
  lessonPractice: {
    title: "AI 把 API Key 直接写在了代码里，正确的处理方式是？",
    options: [
      {
        id: "env-var",
        label: "移到环境变量里，代码只引用变量名",
        correct: true,
        feedback:
          "对。环境变量存在部署平台或本地的配置里，不进代码仓库；代码里只写变量名，Key 的值不上传。",
      },
      {
        id: "keep-code",
        label: "没关系，项目是私有的，放着就行",
        correct: false,
        feedback:
          "私有仓库也可能被泄漏、被截图、被 AI 工具读到；Key 写在代码里迟早会跟着代码一起离开你的控制。",
      },
      {
        id: "share-key",
        label: "发给协作的同事，让大家填在各自代码里",
        correct: false,
        feedback: "Key 应该各自创建、按人管理；散落在聊天记录和多个代码库里更难吊销。",
      },
    ],
    en: {
      title: "The AI hardcoded your API Key in the source. What is the right fix?",
      options: [
        {
          id: "env-var",
          label: "Move it to an environment variable; reference the variable name in code",
          correct: true,
          feedback:
            "Correct. Env vars live on the deploy platform or local config, never in the repo; code carries only the name, not the value.",
        },
        {
          id: "keep-code",
          label: "It's a private repo, just leave it",
          correct: false,
          feedback:
            "Private repos leak, get screenshotted, and get read by AI tooling; a key in code eventually escapes your control.",
        },
        {
          id: "share-key",
          label: "Send it to teammates so everyone pastes it into their code",
          correct: false,
          feedback:
            "Keys should be created per person and per environment; copies in chats and repos are hard to revoke.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "API Key 通过环境变量读取，变量名用 AI_API_KEY；代码和示例里都不要出现真实 Key。如果发现 Key 被写进了代码，提醒我，我去后台吊销换新的。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Read the API key from an environment variable named AI_API_KEY; never put the real key in code or examples. If you spot a key hardcoded somewhere, tell me so I can revoke and rotate it.",
    },
  },
  detailKind: "ai-concept",
  demo: '<div class="ai-card-visual ai-card-api-key"><div><small>环境变量</small><code class="ok">AI_API_KEY=sk-•••</code></div><div><small>代码仓库</small><code class="bad">密钥值不应出现</code></div><footer>泄露后：吊销并重新生成</footer></div>',
  modules: [
    {
      type: "concept-visual",
      title: "API Key 放在环境变量里还是写在代码里",
      visualKind: "api-key",
    },
    {
      type: "plain-explanation",
      title: "它是干什么的",
      items: [
        {
          title: "程序版的门禁卡",
          text: "你的网页调用 AI 服务时，请求里带上这串字符，服务验证它所属的账户、项目或应用，再按对应权限处理请求和记录用量。",
        },
        {
          title: "在服务商后台创建",
          text: "去提供服务的网站（比如 AI 服务商）创建 Key，通常只在创建时完整显示一次，要当场保存好。",
        },
        {
          title: "泄露就吊销",
          text: "发现 Key 出现在不该出现的地方，第一件事是回后台吊销它，再创建新的——比追查谁看到过更快更稳。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "API Key 和 Auth Token 都可能用于程序鉴权，具体名称、有效期和权限范围由服务决定，不能只看名字判断它是否短期或安全。它们都不该出现在代码仓库或聊天记录中；与 AI 协作时可以说「Key 从环境变量读取，只引用变量名」。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["api", "env-var", "rate-limit"],
    },
  ],
  en: {
    quote:
      "Connect the LLM API for me; read the API Key from environment variables, and never hardcode its value in the source code.",
    tagline:
      "An authentication credential used by applications to prove identity, verify permissions, and track resource usage with an API service.",
    desc: "For example, a web app can read an API key from an environment variable and send it with an AI request. The service usually associates permissions and usage with the key's account, project, or application—not necessarily a specific person. A leaked key may spend quota or expose data, so keep it out of source code, repositories, and chat logs, then revoke and replace it immediately if exposed.",
    learning: {
      assumes: "You have signed up for a website account and know services charge by usage.",
      outcome:
        'You keep keys in env vars out of the repo, know to revoke and rotate on leak, and understand when the AI says "configure an API key first."',
    },
    lessonPractice: {
      title: "The AI hardcoded your API Key in the source. What is the right fix?",
      options: [
        {
          id: "env-var",
          label: "Move it to an environment variable; reference the variable name in code",
          correct: true,
          feedback:
            "Correct. Env vars live on the deploy platform or local config, never in the repo; code carries only the name, not the value.",
        },
        {
          id: "keep-code",
          label: "It's a private repo, just leave it",
          correct: false,
          feedback:
            "Private repos leak, get screenshotted, and get read by AI tooling; a key in code eventually escapes your control.",
        },
        {
          id: "share-key",
          label: "Send it to teammates so everyone pastes it into their code",
          correct: false,
          feedback:
            "Keys should be created per person and per environment; copies in chats and repos are hard to revoke.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Read the API key from an environment variable named AI_API_KEY; never put the real key in code or examples. If you spot a key hardcoded somewhere, tell me so I can revoke and rotate it.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Same key, right place versus wrong place",
        visualKind: "api-key",
      },
      {
        type: "plain-explanation",
        title: "What it does",
        items: [
          {
            title: "A badge for programs",
            text: "Your page sends the string with an AI request. The service verifies its account, project, or application, then applies the corresponding permissions and usage tracking.",
          },
          {
            title: "Created in the provider console",
            text: "Create the key on the service's website; it usually displays fully only once at creation, so save it right away.",
          },
          {
            title: "Revoke on leak",
            text: "If the key shows up somewhere it should not, revoke it in the console and create a new one—faster and safer than investigating who saw it.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "API keys and auth tokens can both authenticate program calls. Their names, lifetimes, and permission scopes depend on the service, so the label alone does not make one temporary or safe. Neither belongs in a git repository or chat log. Tell the AI: 'Read the key from an environment variable and only reference the variable name.'",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["api", "env-var", "rate-limit"],
      },
    ],
    demo: '<div class="ai-card-visual ai-card-api-key"><div><small>Environment variable</small><code class="ok">AI_API_KEY=sk-•••</code></div><div><small>Source repository</small><code class="bad">Never expose the key value</code></div><footer>On leak: revoke and rotate</footer></div>',
    distinctions: [
      {
        targetId: "authentication",
        label: "Authentication",
        text: "{c:authentication} verifies a human signing in; {c:api-key} authenticates a program's call to a service.",
      },
      {
        targetId: "env-var",
        label: "Env Var",
        text: "{c:env-var} is where the key value lives; {c:api-key} is the credential itself.",
      },
    ],
  },
  distinctions: [
    {
      targetId: "authentication",
      label: "身份认证",
      text: "{c:authentication} 验证的是「人登录」；{c:api-key} 验证的是「程序调用」。",
    },
    {
      targetId: "env-var",
      label: "环境变量",
      text: "{c:env-var} 是存放 Key 值的地方；{c:api-key} 是那串凭证本身。",
    },
  ],
  prerequisites: ["api", "env-var"],
});
