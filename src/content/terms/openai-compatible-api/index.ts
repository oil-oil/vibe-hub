import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "openai-compatible-api",
  name: "OpenAI-Compatible API",
  cn: "OpenAI 兼容 API",
  cat: "连接与配置",
  detailKind: "ai-concept",
  tagline: "与 OpenAI 接口的请求和响应格式相近，允许兼容客户端平滑切换底层模型服务的一类兼容接口。",
  desc: "例如一个只会发送 OpenAI 格式请求的工具，换掉 Base URL、API Key 和模型名后，可能连接到另一家模型服务。兼容可能由服务直接实现，也可能经过转换层；它通常只覆盖部分端点和字段，不代表工具调用、图片、流式输出等能力全部一致。",
  quote:
    "我这个大模型工具只支持配置 OpenAI，但我想用 DeepSeek 的模型，是不是直接改一下 Base URL 和 API Key 就可以用？",
  aliases: ["兼容接口", "OpenAI 格式接口", "ChatCompletions 兼容"],
  distinctions: [
    {
      targetId: "base-url",
      label: "服务基准地址",
      text: "{c:base-url} 是网络请求指向的具体服务器根前缀；{c:openai-compatible-api} 是服务接口遵循的数据结构与消息通信规范。",
    },
  ],
  references: [
    {
      title: "DeepSeek API 接入指南",
      title_en: "DeepSeek API integration",
      source: "DeepSeek",
      url: "https://api-docs.deepseek.com/",
    },
    {
      title: "Ollama OpenAI 兼容接口",
      title_en: "Ollama OpenAI compatibility",
      source: "Ollama",
      url: "https://github.com/ollama/ollama/blob/main/docs/openai.md",
    },
  ],
  learning: {
    assumes: "知道 API 请求需要约定的数据格式。",
    outcome: "能区分通信协议兼容与底层模型能力，并知道配置后要测试工具调用等实际能力。",
  },
  lessonPractice: {
    title: "接口格式兼容，但模型提示不支持工具调用，哪项判断正确？",
    options: [
      {
        id: "protocol-boundary",
        label: "通信格式兼容不代表底层模型具备工具调用能力",
        correct: true,
        feedback: "对。兼容 API 解决请求怎样包装，工具调用还取决于底层模型的能力。",
      },
      {
        id: "same-model",
        label: "只要接口兼容，底层模型就应当拥有 GPT 的全部能力",
        correct: false,
        feedback: "接口协议和模型能力是不同层次；兼容声明不能保证工具调用、多模态或流式表现相同。",
      },
      {
        id: "force-capability",
        label: "强行打开一个配置项就能补出模型没有的工具调用能力",
        correct: false,
        feedback: "配置只能请求某项能力，不能替底层模型增加理解工具和生成结构化参数的能力。",
      },
    ],
    en: {
      title:
        "The endpoint is compatible, but the model says it does not support tool calls. Which judgment is correct?",
      options: [
        {
          id: "protocol-boundary",
          label: "Protocol compatibility does not mean the underlying model supports tool calls",
          correct: true,
          feedback:
            "Correct. A compatible API standardizes request packaging; tool calls still depend on the model.",
        },
        {
          id: "same-model",
          label: "A compatible endpoint must provide every capability of a GPT model",
          correct: false,
          feedback:
            "Protocol and model capability are different layers; compatibility does not guarantee identical tool, multimodal, or streaming behavior.",
        },
        {
          id: "force-capability",
          label:
            "A configuration flag can add tool-calling capability that the model does not have",
          correct: false,
          feedback:
            "A setting can request a capability, but it cannot give the model the ability to understand tools and emit structured arguments.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请先查当前工具和模型服务各自支持的 OpenAI 兼容端点，再用无敏感内容的请求分别测试普通对话和工具调用。记录实际请求地址、状态码和缺失能力，不要打印真实 Key。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Check which OpenAI-compatible endpoints the tool and model service both support, then use non-sensitive requests to test ordinary chat and tool calling separately. Record the actual URL, status code, and missing capabilities without printing the real key.",
    },
  },
  demo: '<div class="ai-card-visual ai-card-openai-compatible-api"><div class="ai-card-openai-compatible-row"><span>普通对话</span><b aria-hidden="true">→</b><code>messages</code></div><div class="ai-card-openai-compatible-row"><span>工具调用</span><b aria-hidden="true">→</b><code>tools</code></div><div class="ai-card-openai-compatible-row"><span>图片输入</span><b aria-hidden="true">→</b><code>image_url</code></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "OpenAI API 常见功能的请求格式",
      visualKind: "openai-compatible-api",
    },
    {
      type: "plain-explanation",
      title: "OpenAI 兼容 API 解决什么问题",
      items: [
        {
          title: "工具按相近格式发请求",
          text: "工具按照约定的地址和字段发送请求，接入不同的模型服务时，连接方式会更相似。",
        },
        {
          title: "模型服务负责生成结果",
          text: "请求送到模型服务后，由它负责处理内容并生成回答。不同服务使用的模型和处理方式可能不同。",
        },
        {
          title: "每项能力都要单独确认",
          text: "比如，一个只支持文本的模型，即使接口能接收图片字段，也可能无法识别图片。工具调用、流式返回等功能也要分别测试。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "OpenAI 兼容 API 是通信协议层的约定，不是 OpenAI GPT 模型本身。它统一的是通信格式，不等于底层模型拥有 OpenAI 模型的工具调用、多模态或流式能力。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["base-url", "provider", "tool-calling"],
    },
  ],
  en: {
    quote:
      "My AI tool only has settings for OpenAI, but I want to use DeepSeek. Can I just swap the Base URL and API Key?",
    tagline:
      "A third-party model endpoint conforming to OpenAI request and response formats, allowing compatible clients to switch providers seamlessly.",
    distinctions: [
      {
        targetId: "base-url",
        label: "Base URL",
        text: "A {c:base-url} is the network root prefix of a server; an {c:openai-compatible-api} specifies the protocol schema and message format used over that connection.",
      },
    ],
    desc: "For example, a tool that only sends OpenAI-shaped requests may connect to another model service after changing the Base URL, API key, and model name. The service may implement that shape directly or through a translation layer. Compatibility usually covers only some endpoints and fields, so tool calls, images, streaming, and other capabilities still need separate checks.",
    learning: {
      assumes: "You know that APIs agree on a shape for requests and responses.",
      outcome:
        "You can separate protocol compatibility from model capability and test the features your tool actually needs.",
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Check which OpenAI-compatible endpoints the tool and model service both support, then use non-sensitive requests to test ordinary chat and tool calling separately. Record the actual URL, status code, and missing capabilities without printing the real key.",
    },
    demo: '<div class="ai-card-visual ai-card-openai-compatible-api"><div class="ai-card-openai-compatible-row"><span>Chat</span><b aria-hidden="true">→</b><code>messages</code></div><div class="ai-card-openai-compatible-row"><span>Tool calls</span><b aria-hidden="true">→</b><code>tools</code></div><div class="ai-card-openai-compatible-row"><span>Image input</span><b aria-hidden="true">→</b><code>image_url</code></div></div>',
    modules: [
      {
        type: "concept-visual",
        title: "Common OpenAI API request formats",
        visualKind: "openai-compatible-api",
      },
      {
        type: "plain-explanation",
        title: "What problem does an OpenAI-compatible API solve?",
        items: [
          {
            title: "The tool sends a familiar request",
            text: "The tool sends a request with familiar paths and fields, so connecting to different model services looks similar.",
          },
          {
            title: "The model service generates the result",
            text: "The model service receives the request, processes it, and generates the answer. Different services may use different models and processing rules.",
          },
          {
            title: "Check each capability separately",
            text: "For example, a text-only model may accept an image field without being able to understand the image. Tool calls and streaming also need separate tests.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "An OpenAI-compatible API is a communication convention, not an OpenAI GPT model. It standardizes communication format; it does not mean the underlying model has OpenAI model capabilities such as tool calling, multimodal input, or streaming.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["base-url", "provider", "tool-calling"],
      },
    ],
  },
});
