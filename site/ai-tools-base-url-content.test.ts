import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function readBaseUrlSource() {
  return readFile(new URL("../src/content/terms/base-url/index.ts", import.meta.url), "utf8");
}

async function readCssWithImports(entryUrl: URL): Promise<string> {
  const css = await readFile(entryUrl, "utf8");
  const lines = css.split(/\r?\n/u);
  const resolved = await Promise.all(
    lines.map(async (line) => {
      const match = line.match(/^\s*@import\s+(?:url\()?["']([^"']+)["']\)?\s*;\s*$/u);
      if (!match?.[1] || match[1].startsWith("http")) return line;
      return readCssWithImports(new URL(match[1], entryUrl));
    }),
  );
  return resolved.join("\n");
}

test("Base URL 首屏定义地址前缀并说明拼接边界", async () => {
  const source = await readBaseUrlSource();
  const zhTagline = source.match(/tagline: "([^"]+)"/u)?.[1] || "";
  const zhDesc = source.match(/\n  desc: "([^"]+)"/u)?.[1] || "";
  const enSource = source.slice(source.indexOf("\n  en: {"), source.lastIndexOf("\n});"));
  const enTagline = enSource.match(/tagline:\s*"([^"]+)"/u)?.[1] || "";
  const enDesc = enSource.match(/desc:\s*"([^"]+)"/u)?.[1] || "";

  assert.equal(zhTagline, "Base URL（基准地址）是一组 API 请求共同使用的地址前缀。");
  assert.doesNotMatch(zhTagline, /餐厅/u);
  assert.match(zhDesc, /https:\/\/openrouter\.ai\/api\/v1/u);
  assert.match(zhDesc, /\/chat\/completions/u);
  assert.match(zhDesc, /服务接口和客户端的拼接规则/u);
  assert.match(zhDesc, /同时核对两边的官方文档/u);
  assert.doesNotMatch(zhDesc, /固定写法是/u);
  assert.match(enTagline, /address prefix shared by a group of API requests/u);
  assert.doesNotMatch(enTagline, /restaurant/iu);
  assert.match(enDesc, /https:\/\/openrouter\.ai\/api\/v1/u);
  assert.match(enDesc, /\/chat\/completions/u);
  assert.match(enDesc, /depend on both the service and the client/u);
  assert.match(enDesc, /both sets of official documentation/u);
  assert.match(source, /title: "用餐厅地址理解 Base URL"/u);
  assert.match(source, /Base URL 就像餐厅地址/u);
  assert.match(source, /title: "去哪里找 Base URL 配置"/u);
  assert.match(source, /title: "常见服务方配置文档"/u);
  assert.doesNotMatch(source, /title: "常见服务方的官方配置文档"/u);
  assert.match(enSource, /title: "Configuration docs for common providers"/u);
  assert.match(
    source,
    /把 AI 工具想成帮你点餐的人。Base URL 就像餐厅地址，告诉工具请求应该送到哪里；它不决定使用哪个模型。/u,
  );
  assert.match(
    source,
    /本地模型可能使用 `http:\/\/localhost:11434\/v1`，表示请求送到当前电脑；它和 OpenRouter 的地址并不相同。/u,
  );
  assert.match(
    source,
    /排查 Base URL 时，依次确认三件事：请求地址正确、服务支持所填模型、API Key 来自该服务。/u,
  );
  assert.doesNotMatch(source, /看到 API、Endpoint、Gateway 或 Compatibility/iu);
  assert.match(enSource, /title: "Use a restaurant address to understand Base URL"/u);
  assert.match(enSource, /The Base URL is like the restaurant's address/iu);
  assert.match(enSource, /title: "Where can you find the Base URL setting\?"/u);
  assert.match(
    enSource,
    /Imagine the AI tool as someone placing an order for you\. The Base URL is like the restaurant's address: it tells the tool where to send the request; it does not choose the model\./u,
  );
  assert.match(
    enSource,
    /A local model may use `http:\/\/localhost:11434\/v1`, which sends the request to your computer; it is not the same address as OpenRouter\./u,
  );
  assert.match(
    enSource,
    /When troubleshooting a Base URL, check three things: the request address is correct, the service supports the model, and the API key came from that service\./u,
  );
  assert.doesNotMatch(enSource, /When you see API, Endpoint, Gateway, or Compatibility/iu);
  assert.doesNotMatch(source, /aliases:/u);
});

test("Base URL 同时说明 OpenRouter 主例和 localhost 补充例", async () => {
  const source = await readBaseUrlSource();

  assert.match(source, /https:\/\/openrouter\.ai\/api\/v1\/chat\/completions/u);
  assert.match(source, /http:\/\/localhost:11434\/v1/u);
  assert.doesNotMatch(
    source,
    /https:\/\/service\.example\/v1|https:\/\/api\.example\.com\/v1|https:\/\/example\.com/u,
  );
});

test("Base URL 图解提供主流服务方的官方配置文档入口", async () => {
  const source = await readFile(
    new URL("./visuals/ai-tools/api-and-provider.tsx", import.meta.url),
    "utf8",
  );
  const baseUrlVisual = source.slice(
    source.indexOf("const BASE_URL_REFERENCES"),
    source.indexOf("type ApiProxyNetworkNode"),
  );
  const baseUrlComponent = source.slice(
    source.indexOf("function BaseUrlReferenceVisual"),
    source.indexOf("export function ApiProxyVisual"),
  );

  for (const docUrl of [
    "https://platform.openai.com/docs/api-reference/introduction",
    "https://ai.google.dev/gemini-api/docs/openai",
    "https://docs.anthropic.com/en/api/getting-started",
    "https://api-docs.deepseek.com/",
    "https://help.aliyun.com/zh/model-studio/compatibility-of-openai-with-dashscope",
    "https://open.bigmodel.cn/dev/api",
    "https://platform.minimaxi.com/docs/api-reference/api-overview",
    "https://openrouter.ai/docs/api-reference/overview",
  ]) {
    assert.match(baseUrlVisual, new RegExp(docUrl.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&"), "u"));
  }
  assert.match(baseUrlComponent, /常见服务方配置文档|Configuration docs for common providers/iu);
  assert.doesNotMatch(baseUrlComponent, /服务方 \/ 示例模型|具体 Base URL 和请求路径/iu);
  assert.match(baseUrlComponent, /className="base-url-reference-card"/u);
  assert.doesNotMatch(baseUrlComponent, /className="base-url-reference-link"/u);
  assert.match(baseUrlComponent, /target="_blank"/u);
  assert.match(baseUrlComponent, /rel="noreferrer"/u);
  assert.doesNotMatch(
    baseUrlVisual,
    /https:\/\/api\.openai\.com\/v1|https:\/\/openrouter\.ai\/api\/v1/u,
  );
  assert.doesNotMatch(baseUrlVisual, /request-path|地址拼接完成|localhost:11434\/v1/u);
});

test("Base URL 官方文档入口在桌面端使用三列布局", async () => {
  const styles = await readCssWithImports(
    new URL("./styles/domains/ai/foundations.css", import.meta.url),
  );
  const listStyles = styles.match(/\.base-url-reference-list\s*\{([^}]*)\}/u)?.[1] || "";

  assert.match(listStyles, /grid-template-columns:\s*repeat\(3, minmax\(0, 1fr\)\)/u);
});

test("Base URL 长文本使用完整内容宽度", async () => {
  const styles = await readCssWithImports(
    new URL("./styles/domains/ai/foundations.css", import.meta.url),
  );

  assert.match(
    styles,
    /\.detail-entry-base-url \.plain-explanation-section\s*\{[\s\S]*?max-width:\s*100%/u,
  );
  assert.match(styles, /\.detail-entry-base-url \.boundary-note p\s*\{[\s\S]*?max-width:\s*none/u);
});

test("AI 工具详情首屏沿用共享摘要结构", async () => {
  const source = await readFile(
    new URL("./features/detail/detail-page.tsx", import.meta.url),
    "utf8",
  );

  assert.doesNotMatch(source, /CAT_MACRO.*AI 工具/u);
  assert.match(source, /<span className="dh-summary-separator" aria-hidden="true">/u);
});
