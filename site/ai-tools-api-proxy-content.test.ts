import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function readApiProxySource(): Promise<string> {
  return readFile(new URL("../src/content/terms/api-proxy/index.ts", import.meta.url), "utf8");
}

async function readVisualSource(): Promise<string> {
  const [apiAndProvider, barrel] = await Promise.all([
    readFile(new URL("./visuals/ai-tools/api-and-provider.tsx", import.meta.url), "utf8"),
    readFile(new URL("./visuals/ai-tools-visuals.tsx", import.meta.url), "utf8"),
  ]);
  return `${apiAndProvider}\n${barrel}`;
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

function readSourceBlock(
  source: string,
  startMarker: string,
  endMarker: string,
  message: string,
): string {
  const start = source.indexOf(startMarker);
  const end = source.indexOf(endMarker, start + startMarker.length);
  assert.ok(start >= 0 && end > start, message);
  return source.slice(start, end);
}

test("API 代理首屏定义转发链路并提示数据风险", async () => {
  const source = await readApiProxySource();

  assert.match(source, /quote: ".*中转地址.*提示词、文件和 Key.*链路/u);
  assert.match(source, /tagline: "API 代理是位于客户端和上游 API 之间/u);
  assert.match(source, /结果也沿同一路径返回/u);
  assert.match(source, /不代表模型运行在那里/u);
  assert.match(source, /运营主体、隐私政策、数据留存和 Key 的签发方/u);
  assert.match(source, /intermediate service that receives and forwards requests and responses/u);
  assert.match(source, /does not mean the model runs there/u);
  assert.match(source, /retention rules, and key issuer/u);
});

test("API 代理正文解释公开聚合平台与来源不明中转站的隐私边界", async () => {
  const source = await readApiProxySource();

  assert.match(source, /title: "API 代理如何完成一次模型调用"/u);
  assert.match(source, /title: "为什么中转站有隐私风险"/u);
  assert.match(source, /请求中的提示词、上下文、文件片段/u);
  assert.match(source, /公开信息只让服务更容易核验/u);
  assert.match(source, /不等于它天然可信/u);
  assert.match(source, /号池/u);
  assert.match(source, /反向代理/u);
  assert.match(source, /记录请求、篡改返回或注入内容/u);
  assert.match(source, /来源不明的中转站/u);
  assert.match(source, /中转站不是模型 Provider/u);
  assert.doesNotMatch(source, /更让人放心|more reassuring/u);
});

test("API 代理练习检验请求和返回经过同一中转链路", async () => {
  const source = await readApiProxySource();

  assert.match(source, /title: "一次模型调用经过 API 代理时，正确的请求和返回链路是？"/u);
  assert.match(
    source,
    /label: "个人通过 AI 工具发起请求 → 中转站 → 模型提供商 → 中转站 → 返回给个人"/u,
  );
  assert.match(source, /label: "个人通过 AI 工具发起请求 → 模型提供商 → 中转站 → 返回给个人"/u);
  assert.match(source, /label: "个人通过 AI 工具发起请求 → 中转站，中转站直接生成模型结果"/u);
  assert.match(
    source,
    /title: "What is the correct request-and-response path through an API proxy\?"/u,
  );
  assert.doesNotMatch(source, /代理地址可达但返回 Invalid API Key/u);
});

test("API 代理主图只保留三个主体及其职责说明", async () => {
  const source = await readVisualSource();
  const nodes = readSourceBlock(
    source,
    "const API_PROXY_NETWORK_NODES",
    "type OpenAiCapabilityId",
    "API proxy network node data must exist",
  );
  const visual = readSourceBlock(
    source,
    "function ApiProxyVisual()",
    "export const AI_TOOLS_VISUALS",
    "API proxy relationship renderer must exist",
  );

  assert.doesNotMatch(nodes, /evidence:/u);
  assert.doesNotMatch(visual, /ToolFlowEvidence/u);
  assert.match(nodes, /个人/u);
  assert.match(nodes, /通过 AI 工具发起调用/u);
  assert.match(nodes, /中转站/u);
  assert.match(nodes, /接收并转发请求和结果/u);
  assert.match(nodes, /模型提供商/u);
  assert.match(nodes, /运行模型并生成结果/u);
  assert.match(visual, /proxy-network-request-person/u);
  assert.match(visual, /proxy-network-response-person/u);
  assert.match(visual, /proxy-network-request-provider/u);
  assert.match(visual, /proxy-network-response-provider/u);
});

test("API 代理主图展示请求和返回的完整往返链路", async () => {
  const source = await readVisualSource();
  const visual = readSourceBlock(
    source,
    "function ApiProxyVisual()",
    "export const AI_TOOLS_VISUALS",
    "API proxy relationship renderer must exist",
  );
  const styles = await readCssWithImports(
    new URL("./styles/domains/ai/foundations.css", import.meta.url),
  );

  assert.match(source, /const API_PROXY_NETWORK_NODES/u);
  assert.match(source, /id: "person"[\s\S]*?id: "relay"[\s\S]*?id: "provider"/u);
  assert.match(visual, /proxy-network-node-\$\{node\.id\}/u);
  assert.match(visual, /proxy-network-request-person/u);
  assert.match(visual, /proxy-network-request-provider/u);
  assert.match(visual, /proxy-network-response-provider/u);
  assert.match(visual, /proxy-network-response-person/u);
  assert.match(visual, /个人/u);
  assert.match(visual, /模型提供商/u);
  assert.match(visual, /返回给个人/u);
  assert.doesNotMatch(visual, /api-proxy-loop/u);
  assert.match(styles, /\.proxy-network\s*\{/u);
  assert.match(styles, /\.proxy-network-request\s*\{/u);
  assert.match(styles, /\.proxy-network-response\s*\{/u);
  assert.match(styles, /\.proxy-network-node-person\s*\{/u);
  assert.match(styles, /\.proxy-network-node-provider\s*\{/u);
  assert.doesNotMatch(styles, /\.api-proxy-loop\s*\{/u);
});
