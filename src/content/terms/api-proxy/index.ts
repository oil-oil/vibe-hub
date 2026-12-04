import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "api-proxy",
  name: "API Proxy",
  cn: "API 代理 / 中转站",
  cat: "连接与配置",
  detailKind: "ai-concept",
  tagline: "API 代理是位于客户端和上游 API 之间，代为接收和转发请求与响应的中间服务。",
  desc: "例如 AI 工具把请求发给中转站，再由它转给模型提供方；结果也沿同一路径返回。中转站可以负责鉴权、路由或统一入口，但不代表模型运行在那里。提示词、文件片段和凭证可能经过它，因此使用前要核对运营主体、隐私政策、数据留存和 Key 的签发方。",
  quote: "我换成中转地址后请求能成功了，但提示词、文件和 Key 会经过谁？帮我把链路检查清楚。",
  aliases: ["中转站", "API 中转", "反向代理", "Relay", "Reverse Proxy"],
  distinctions: [
    {
      targetId: "provider",
      label: "模型提供方",
      text: "{c:provider} 是真正训练、托管并运行大语言模型的服务方；{c:api-proxy} 仅负责在客户端与模型服务方之间代为转发网络请求与返回数据。",
    },
  ],
  references: [
    {
      title: "反向代理文档",
      title_en: "Reverse proxy documentation",
      source: "NGINX",
      url: "https://nginx.org/en/docs/",
    },
    {
      title: "API Key 最佳实践",
      title_en: "API key best practices",
      source: "OpenAI",
      url: "https://platform.openai.com/docs/guides/production-best-practices",
    },
    {
      title: "OpenRouter API 概览",
      title_en: "OpenRouter API overview",
      source: "OpenRouter",
      url: "https://openrouter.ai/docs/api_reference/overview",
    },
    {
      title: "ZenMux 简介",
      title_en: "ZenMux introduction",
      source: "ZenMux",
      url: "https://docs.zenmux.ai/zh/about/intro.html",
    },
  ],
  learning: {
    assumes: "知道客户端需要通过网络访问模型服务。",
    outcome:
      "能顺着一次模型调用指出请求和返回内容都会经过中转站，并在选择服务时区分公开运营的聚合平台与来源不明的中转服务。",
  },
  lessonPractice: {
    title: "一次模型调用经过 API 代理时，正确的请求和返回链路是？",
    options: [
      {
        id: "proxy-round-trip",
        label: "个人通过 AI 工具发起请求 → 中转站 → 模型提供商 → 中转站 → 返回给个人",
        correct: true,
        feedback:
          "对。请求先从个人经 AI 工具发给中转站，再由中转站转给模型提供商；结果也要经过中转站返回个人，所以两段内容都经过中转站。",
      },
      {
        id: "provider-first",
        label: "个人通过 AI 工具发起请求 → 模型提供商 → 中转站 → 返回给个人",
        correct: false,
        feedback:
          "不对。这个链路跳过了中转站接收请求的环节；如果配置了 API 代理，请求应先到中转站，再由它转给模型提供商。",
      },
      {
        id: "relay-generates",
        label: "个人通过 AI 工具发起请求 → 中转站，中转站直接生成模型结果",
        correct: false,
        feedback: "不对。中转站只负责接收、转发和返回数据，真正运行模型并生成结果的是模型提供商。",
      },
    ],
    en: {
      title: "What is the correct request-and-response path through an API proxy?",
      options: [
        {
          id: "proxy-round-trip",
          label:
            "You send a request through the AI tool → proxy relay → model provider → proxy relay → back to you",
          correct: true,
          feedback:
            "Correct. The request goes from you through the AI tool to the relay and then to the model provider; the result also passes through the relay on its way back to you.",
        },
        {
          id: "provider-first",
          label:
            "You send a request through the AI tool → model provider → proxy relay → back to you",
          correct: false,
          feedback:
            "Not quite. This path skips the relay when the request is sent. With an API proxy configured, the request should reach the relay first, which forwards it to the model provider.",
        },
        {
          id: "relay-generates",
          label:
            "You send a request through the AI tool → proxy relay, and the relay generates the model result",
          correct: false,
          feedback:
            "Not quite. The relay receives, forwards, and returns data; the model provider is the part that runs the model and generates the result.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把请求发到我提供的 API 代理 Base URL，并用环境变量读取密钥。不要打印真实密钥；先检查代理地址、完整路由和代理授权，再发送无敏感内容的测试请求。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Send the request through the API proxy Base URL and read the key from an environment variable. Do not print the real key; check the proxy address, route, and authorization before a safe test request.",
    },
  },
  demo: '<div class="ai-card-visual ai-card-api-proxy"><span>个人</span><i>↔</i><span>中转站</span><i>↔</i><span>模型提供商</span><footer>请求发出，结果沿原路返回</footer></div>',
  modules: [
    {
      type: "concept-visual",
      title: "API 代理如何完成一次模型调用",
      visualKind: "api-proxy",
    },
    {
      type: "plain-explanation",
      title: "为什么中转站有隐私风险",
      items: [
        {
          title: "请求和返回都会经过中转站",
          text: "请求中的提示词、上下文、文件片段，以及可能随请求发送的凭证，会先到达中转站；Provider 返回的内容也会经过中转站后再到工具。",
        },
        {
          title: "公开信息只让服务更容易核验",
          text: "有公开运营主体、官方文档和服务条款的平台，更容易检查服务边界、计费和隐私政策，但这不等于它天然可信。只要请求经过第三方，就要继续核对数据留存、密钥处理和上游服务。",
        },
        {
          title: "来源不明的服务风险更高",
          text: "有些非正规中转站可能通过号池、反向代理等方式拼接调用资源；如果它记录请求、篡改返回或注入内容，AI 工具通常无法替你审核它的数据处理行为。因此不要把密钥、源码和敏感业务数据交给来源不明的中转站。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "中转站不是模型 Provider",
      text: "API 代理通常只负责接收、转发和返回数据，不等于它自己训练或运行模型；本地 VPN 或网络代理也不一定理解 API 协议。换了地址只能改变网络路径，不能自动保证匿名、安全、结果质量或上游可用性。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["provider", "base-url", "api-key"],
    },
  ],
  en: {
    quote:
      "Requests started working after I switched to a relay URL. Check who can see the prompts, files, and key along that path.",
    tagline:
      "An intermediate service that receives and forwards requests and responses between a client and an upstream API.",
    desc: "For example, an AI tool can send a request to a relay, which forwards it to a model provider and returns the result along the same path. The relay may handle authentication, routing, or a shared gateway, but that does not mean the model runs there. Prompts, file fragments, and credentials may pass through it, so verify the operator, privacy policy, retention rules, and key issuer before use.",
    learning: {
      assumes: "You know that a client needs a network path to reach a model service.",
      outcome:
        "You can trace both directions of one model call and distinguish a public aggregation platform from an unknown relay service.",
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Send the request through the API proxy Base URL and read the key from an environment variable. Do not print the real key; check the proxy address, route, and authorization before a safe test request.",
    },
    demo: '<div class="ai-card-visual ai-card-api-proxy"><span>You</span><i>↔</i><span>proxy relay</span><i>↔</i><span>model provider</span><footer>request out, result back along the same path</footer></div>',
    modules: [
      {
        type: "concept-visual",
        title: "How does an API proxy complete one model call?",
        visualKind: "api-proxy",
      },
      {
        type: "plain-explanation",
        title: "Why can a relay create privacy risks?",
        items: [
          {
            title: "Both the request and response pass through the relay",
            text: "The prompt, context, file fragments, and any credential sent with the request may reach the relay first. The Provider's response also passes through the relay before reaching the tool.",
          },
          {
            title: "Public information only makes a service easier to verify",
            text: "A published operator, official documentation, and service terms make boundaries, billing, and privacy policies easier to inspect, but do not make a platform inherently trustworthy. If a third party handles the request, still verify retention, key handling, and the upstream service.",
          },
          {
            title: "Unknown services carry greater risk",
            text: "Some unofficial relays may assemble access through account pools or reverse proxies. If a service records requests, changes responses, or injects content, the AI tool usually cannot audit how that relay handles your data. Do not send keys, source code, or sensitive business data to an unknown relay.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "A relay is not the model Provider",
        text: "An API proxy usually receives, forwards, and returns data; that does not mean it trains or runs the model itself. A local VPN or network proxy may not understand API protocols. Changing the address changes the network path, but it does not automatically guarantee anonymity, security, result quality, or upstream availability.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["provider", "base-url", "api-key"],
      },
    ],
    distinctions: [
      {
        targetId: "provider",
        label: "Model Provider",
        text: "A {c:provider} trains, hosts, and runs the actual language models; an {c:api-proxy} only forwards requests and responses along the network path.",
      },
    ],
  },
});
