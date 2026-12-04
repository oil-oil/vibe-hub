import { useContext, useState, type ReactNode } from "react";
import { CodeLine, Editor, Terminal, VisualLocaleContext, VisualStage } from "../shared-runtime";
import { text, type LocalizedText, type ToolVisualNode } from "./shared";

type BaseUrlReference = {
  readonly id: string;
  readonly provider: LocalizedText;
  readonly model: LocalizedText;
  readonly docTitle: LocalizedText;
  readonly docUrl: string;
};

const BASE_URL_REFERENCES: readonly BaseUrlReference[] = [
  {
    id: "openai",
    provider: { zh: "OpenAI", en: "OpenAI" },
    model: { zh: "GPT", en: "GPT" },
    docTitle: { zh: "OpenAI API 文档", en: "OpenAI API docs" },
    docUrl: "https://platform.openai.com/docs/api-reference/introduction",
  },
  {
    id: "google",
    provider: { zh: "Google", en: "Google" },
    model: { zh: "Gemini", en: "Gemini" },
    docTitle: { zh: "Gemini API 文档", en: "Gemini API docs" },
    docUrl: "https://ai.google.dev/gemini-api/docs/openai",
  },
  {
    id: "anthropic",
    provider: { zh: "Anthropic", en: "Anthropic" },
    model: { zh: "Claude", en: "Claude" },
    docTitle: { zh: "Anthropic API 文档", en: "Anthropic API docs" },
    docUrl: "https://docs.anthropic.com/en/api/getting-started",
  },
  {
    id: "deepseek",
    provider: { zh: "DeepSeek", en: "DeepSeek" },
    model: { zh: "DeepSeek", en: "DeepSeek" },
    docTitle: { zh: "DeepSeek API 文档", en: "DeepSeek API docs" },
    docUrl: "https://api-docs.deepseek.com/",
  },
  {
    id: "qwen",
    provider: { zh: "阿里云百炼", en: "Alibaba Cloud Model Studio" },
    model: { zh: "Qwen", en: "Qwen" },
    docTitle: { zh: "通义千问兼容接口", en: "Qwen compatibility docs" },
    docUrl: "https://help.aliyun.com/zh/model-studio/compatibility-of-openai-with-dashscope",
  },
  {
    id: "glm",
    provider: { zh: "智谱 AI", en: "Zhipu AI" },
    model: { zh: "GLM", en: "GLM" },
    docTitle: { zh: "智谱开放平台 API", en: "Zhipu AI API docs" },
    docUrl: "https://open.bigmodel.cn/dev/api",
  },
  {
    id: "minimax",
    provider: { zh: "MiniMax", en: "MiniMax" },
    model: { zh: "MiniMax", en: "MiniMax" },
    docTitle: { zh: "MiniMax API 文档", en: "MiniMax API docs" },
    docUrl: "https://platform.minimaxi.com/docs/api-reference/api-overview",
  },
  {
    id: "openrouter",
    provider: { zh: "OpenRouter", en: "OpenRouter" },
    model: { zh: "多个模型", en: "Multiple models" },
    docTitle: { zh: "OpenRouter API 概览", en: "OpenRouter API overview" },
    docUrl: "https://openrouter.ai/docs/api-reference/overview",
  },
];

type ApiProxyNetworkNode = Pick<ToolVisualNode, "id" | "label" | "detail" | "tone">;

const API_PROXY_NETWORK_NODES: readonly ApiProxyNetworkNode[] = [
  {
    id: "person",
    label: { zh: "个人", en: "You" },
    detail: { zh: "通过 AI 工具发起调用", en: "Starts the call through an AI tool" },
  },
  {
    id: "relay",
    label: { zh: "中转站", en: "Proxy relay" },
    detail: { zh: "接收并转发请求和结果", en: "Forwards requests and results" },
    tone: "warning",
  },
  {
    id: "provider",
    label: { zh: "模型提供商", en: "Provider" },
    detail: { zh: "运行模型并生成结果", en: "Runs the model and generates the result" },
  },
];

type OpenAiCapabilityId = "chat" | "streaming" | "tools" | "vision" | "structured" | "embeddings";

type OpenAiCapability = {
  readonly id: OpenAiCapabilityId;
  readonly label: LocalizedText;
  readonly format: LocalizedText;
  readonly detail: LocalizedText;
  readonly note: LocalizedText;
};

const OPENAI_COMPATIBLE_CAPABILITIES: readonly OpenAiCapability[] = [
  {
    id: "chat",
    label: { zh: "普通对话", en: "Chat" },
    format: { zh: "messages / input", en: "messages / input" },
    detail: {
      zh: "把问题和上下文发给模型，再返回文字回答。",
      en: "Send the question and context, then receive a text answer.",
    },
    note: { zh: "基础格式", en: "basic format" },
  },
  {
    id: "streaming",
    label: { zh: "流式返回", en: "Streaming" },
    format: { zh: "stream: true", en: "stream: true" },
    detail: {
      zh: "让回答边生成边返回，工具可以逐段显示。",
      en: "Return the answer as it is generated so the tool can show it in parts.",
    },
    note: { zh: "需要接口和服务支持", en: "endpoint and service support required" },
  },
  {
    id: "tools",
    label: { zh: "工具调用", en: "Tool calls" },
    format: { zh: "tools", en: "tools" },
    detail: {
      zh: "把工具名称、参数和说明一起发给模型。",
      en: "Send the tool name, parameters, and description to the model.",
    },
    note: { zh: "模型与服务都要支持", en: "model and service support required" },
  },
  {
    id: "vision",
    label: { zh: "图片输入", en: "Image input" },
    format: { zh: "image_url / input_image", en: "image_url / input_image" },
    detail: {
      zh: "把图片和文字一起发给支持图片的模型。",
      en: "Send an image with text to a model that supports images.",
    },
    note: { zh: "需要视觉模型", en: "vision model required" },
  },
  {
    id: "structured",
    label: { zh: "结构化输出", en: "Structured output" },
    format: { zh: "response_format / text.format", en: "response_format / text.format" },
    detail: {
      zh: "要求结果遵守指定的 JSON 结构，方便工具继续处理。",
      en: "Ask the result to follow a JSON structure so the tool can process it.",
    },
    note: { zh: "不同接口写法不同", en: "syntax varies by API" },
  },
  {
    id: "embeddings",
    label: { zh: "向量生成", en: "Embeddings" },
    format: { zh: "POST /v1/embeddings", en: "POST /v1/embeddings" },
    detail: {
      zh: "把文字转换成向量，供检索或相似度比较使用。",
      en: "Turn text into vectors for retrieval or similarity comparison.",
    },
    note: { zh: "独立接口，通常使用专用模型", en: "separate endpoint, usually a dedicated model" },
  },
];

export function OpenAiCompatibleApiVisual(): ReactNode {
  const locale = useContext(VisualLocaleContext);
  const isEn = locale === "en";
  const [selectedId, setSelectedId] = useState<OpenAiCapabilityId>("chat");
  const selectedCapability =
    OPENAI_COMPATIBLE_CAPABILITIES.find((capability) => capability.id === selectedId) ??
    OPENAI_COMPATIBLE_CAPABILITIES[0]!;
  const stageLabel = isEn ? "Common OpenAI API request formats" : "OpenAI API 常见功能的请求格式";

  return (
    <VisualStage label={stageLabel} className="openai-compatible-visual">
      <section className="openai-compatible-capabilities">
        <div
          className="openai-compatible-capability-tabs"
          role="tablist"
          aria-label={isEn ? "OpenAI-compatible capability formats" : "OpenAI 兼容 API 能力格式"}
        >
          {OPENAI_COMPATIBLE_CAPABILITIES.map((capability) => {
            const isSelected = capability.id === selectedId;
            return (
              <button
                className={`openai-compatible-capability-tab ${isSelected ? "is-active" : ""}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="openai-capability-panel"
                key={capability.id}
                onClick={() => setSelectedId(capability.id)}
              >
                <span>{text(capability.label, locale)}</span>
                <code>{text(capability.format, locale)}</code>
              </button>
            );
          })}
        </div>

        <div
          className="openai-compatible-capability-panel"
          id="openai-capability-panel"
          role="tabpanel"
          aria-live="polite"
        >
          <div className="openai-compatible-capability-panel-title">
            <strong>{text(selectedCapability.label, locale)}</strong>
            <code>{text(selectedCapability.format, locale)}</code>
          </div>
          <p>{text(selectedCapability.detail, locale)}</p>
          <span>{text(selectedCapability.note, locale)}</span>
        </div>
      </section>

      <p className="openai-compatible-conclusion">
        {isEn
          ? "These formats come from different OpenAI API endpoints; compatibility only means a similar request shape, not that every service supports every capability."
          : "这些格式来自不同的 OpenAI API 接口；兼容只说明请求外形相近，不代表每个服务都会支持这些能力。"}
      </p>
    </VisualStage>
  );
}

export function ProviderCallVisual(): ReactNode {
  const locale = useContext(VisualLocaleContext);
  const isEn = locale === "en";
  const stageLabel = isEn
    ? "A config file sends a request to OpenRouter and receives a model result"
    : "配置文件把请求发给 OpenRouter 并收到模型结果";

  return (
    <VisualStage label={stageLabel} className="provider-call-visual">
      <div className="provider-call-flow" role="list" aria-label={stageLabel}>
        <div className="provider-call-step provider-call-config" role="listitem">
          <div className="provider-call-step-heading">
            <span>{isEn ? "1 · Local config" : "1 · 本地配置"}</span>
            <strong>config.toml</strong>
          </div>
          <Editor filename="config.toml">
            <CodeLine n={1}>provider = &quot;openrouter&quot;</CodeLine>
            <CodeLine n={2} active>
              model = &quot;deepseek-v4-flash&quot;
            </CodeLine>
            <CodeLine n={3}>base_url = &quot;https://openrouter.ai/api/v1&quot;</CodeLine>
          </Editor>
          <p>
            {isEn
              ? "The tool reads who to call and which model to use."
              : "工具先读取要通过谁调用，以及要使用哪个模型。"}
          </p>
        </div>

        <div className="provider-call-connector" aria-hidden="true">
          <span>→</span>
          <small>{isEn ? "send" : "按配置发送"}</small>
        </div>

        <div className="provider-call-step provider-call-request" role="listitem">
          <div className="provider-call-step-heading">
            <span>{isEn ? "2 · Actual request" : "2 · 实际请求"}</span>
            <strong>OpenRouter API</strong>
          </div>
          <div className="provider-call-request-record">
            <div className="provider-call-request-line">
              <b>POST</b>
              <code>/chat/completions</code>
            </div>
            <code>https://openrouter.ai/api/v1</code>
            <code>model: deepseek-v4-flash</code>
            <p>
              {isEn
                ? "The request reaches OpenRouter, not the model name."
                : "请求实际到达 OpenRouter；模型名只是这次调用的目标。"}
            </p>
          </div>
        </div>

        <div className="provider-call-connector" aria-hidden="true">
          <span>→</span>
          <small>{isEn ? "return" : "返回结果"}</small>
        </div>

        <div className="provider-call-step provider-call-result" role="listitem">
          <div className="provider-call-step-heading">
            <span>{isEn ? "3 · Observable result" : "3 · 可观察结果"}</span>
            <strong>200 OK</strong>
          </div>
          <Terminal>
            {isEn
              ? "$ OpenRouter\n  model: deepseek-v4-flash\n  answer: button code returned"
              : "$ OpenRouter\n  model: deepseek-v4-flash\n  answer: 返回按钮代码"}
          </Terminal>
          <p>
            {isEn
              ? "The Provider returns the model result to the tool."
              : "Provider 把模型生成的结果返回给工具。"}
          </p>
        </div>
      </div>
      <p className="provider-call-conclusion">
        {isEn
          ? "Provider is the service platform in the request path; Model is the specific capability selected in that request."
          : "Provider 是请求链路中的服务平台；Model 是这次请求选中的具体模型。"}
      </p>
    </VisualStage>
  );
}

export function BaseUrlReferenceVisual(): ReactNode {
  const locale = useContext(VisualLocaleContext);
  const isEn = locale === "en";
  const stageLabel = isEn ? "Configuration docs for common providers" : "常见服务方配置文档";

  return (
    <VisualStage label={stageLabel} className="base-url-reference-visual">
      <ul
        className="base-url-reference-list"
        aria-label={isEn ? "Base URL reference list" : "Base URL 参考地址列表"}
      >
        {BASE_URL_REFERENCES.map((reference) => (
          <li className="base-url-reference-row" key={reference.id}>
            <a
              className="base-url-reference-card"
              href={reference.docUrl}
              target="_blank"
              rel="noreferrer"
            >
              <div className="base-url-reference-provider">
                <strong>{text(reference.provider, locale)}</strong>
                <span>{text(reference.model, locale)}</span>
              </div>
              <span className="base-url-reference-doc">
                <span>{text(reference.docTitle, locale)}</span>
                <i className="ti ti-arrow-up-right" aria-hidden="true" />
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="base-url-reference-note">
        {isEn
          ? "The same provider may offer more than one interface. Confirm which interface your tool supports before copying an address."
          : "同一个服务方可能提供不止一种接口；请先确认工具支持哪种接口，再从官方文档复制地址。"}
      </p>
    </VisualStage>
  );
}

export function ApiProxyVisual(): ReactNode {
  const locale = useContext(VisualLocaleContext);
  const isEn = locale === "en";
  const stageLabel = isEn
    ? "How you, a proxy relay, and a model provider exchange a request and result"
    : "个人、中转站和模型提供商如何交换请求与结果";
  const nodes = API_PROXY_NETWORK_NODES;

  return (
    <VisualStage label={stageLabel} className="api-proxy-visual">
      <div className="proxy-network" role="list" aria-label={stageLabel}>
        {nodes.map((node) => (
          <article
            className={`proxy-network-node proxy-network-node-${node.id} ${node.tone ?? "neutral"}`}
            data-node-id={node.id}
            role="listitem"
            key={node.id}
          >
            <strong>{text(node.label, locale)}</strong>
            <p>{text(node.detail, locale)}</p>
          </article>
        ))}

        <div
          className="proxy-network-channel proxy-network-channel-person-relay"
          aria-label={
            isEn ? "exchange between you and the proxy relay" : "个人和中转站之间的双向交换"
          }
        >
          <div
            className="proxy-network-transfer proxy-network-request proxy-network-request-person"
            aria-label={isEn ? "you send the request to the proxy relay" : "个人把请求发给中转站"}
          >
            <span aria-hidden="true">→</span>
            <small>{isEn ? "send request" : "发送请求"}</small>
          </div>
          <div
            className="proxy-network-transfer proxy-network-response proxy-network-response-person"
            aria-label={
              isEn ? "the proxy relay returns the result to you" : "中转站把结果返回给个人"
            }
          >
            <span aria-hidden="true">←</span>
            <small>{isEn ? "return to you" : "返回给个人"}</small>
          </div>
        </div>

        <div
          className="proxy-network-channel proxy-network-channel-relay-provider"
          aria-label={
            isEn
              ? "exchange between the proxy relay and the model provider"
              : "中转站和模型提供商之间的双向交换"
          }
        >
          <div
            className="proxy-network-transfer proxy-network-request proxy-network-request-provider"
            aria-label={
              isEn
                ? "the proxy relay forwards the request to the model provider"
                : "中转站把请求转给模型提供商"
            }
          >
            <span aria-hidden="true">→</span>
            <small>{isEn ? "forward request" : "转发请求"}</small>
          </div>
          <div
            className="proxy-network-transfer proxy-network-response proxy-network-response-provider"
            aria-label={
              isEn
                ? "the model provider returns the result to the proxy relay"
                : "模型提供商把结果返回给中转站"
            }
          >
            <span aria-hidden="true">←</span>
            <small>{isEn ? "return result" : "返回结果"}</small>
          </div>
        </div>
      </div>
      <p className="proxy-network-conclusion">
        {isEn
          ? "The request travels to the model provider through the relay, and the result comes back through the same relay."
          : "请求经过中转站到达模型提供商，结果再沿着同一条中转链路返回个人。"}
      </p>
    </VisualStage>
  );
}
