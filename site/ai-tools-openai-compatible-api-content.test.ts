import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function readContentSource(): Promise<string> {
  return readFile(
    new URL("../src/content/terms/openai-compatible-api/index.ts", import.meta.url),
    "utf8",
  );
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

async function readVisualStyles(): Promise<string> {
  return readCssWithImports(new URL("./styles/domains/ai/foundations.css", import.meta.url));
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

test("OpenAI 兼容 API 首屏和边界文案保持通俗且准确", async () => {
  const source = await readContentSource();

  assert.match(source, /title: "OpenAI API 常见功能的请求格式"/u);
  assert.doesNotMatch(source, /title: "AI 工具、接口地址和模型服务的关系"/u);
  assert.match(source, /quote:[\s\S]*只支持配置 OpenAI[\s\S]*DeepSeek[\s\S]*Base URL 和 API Key/u);
  assert.match(source, /请求和响应格式相近/u);
  assert.match(source, /可能由服务直接实现，也可能经过转换层/u);
  assert.match(source, /只覆盖部分端点和字段/u);
  assert.match(source, /工具调用、图片、流式输出等能力全部一致/u);
  assert.match(
    source,
    /text: "OpenAI 兼容 API 是通信协议层的约定，不是 OpenAI GPT 模型本身。它统一的是通信格式，不等于底层模型拥有 OpenAI 模型的工具调用、多模态或流式能力。"/u,
  );
  assert.match(source, /分别测试普通对话和工具调用/u);
  assert.match(source, /记录实际请求地址、状态码和缺失能力/u);
  assert.match(source, /不要打印真实 Key/u);
  assert.match(source, /比如，一个只支持文本的模型，即使接口能接收图片字段，也可能无法识别图片/u);
  assert.doesNotMatch(source, /必须.*翻译层|不需要额外的协议翻译层/u);
});

test("OpenAI 兼容 API 图解展示常见能力请求格式", async () => {
  const source = await readVisualSource();
  const styles = await readVisualStyles();
  const visual = readSourceBlock(
    source,
    "function OpenAiCompatibleApiVisual()",
    "function ApiProxyVisual()",
    "OpenAI compatibility visual must exist before the API proxy visual",
  );

  assert.match(visual, /OpenAI API 常见功能的请求格式/u);
  assert.match(visual, /useState/u);
  assert.match(visual, /role="tablist"/u);
  assert.doesNotMatch(visual, /常见能力的格式示意|具体字段会因接口类型不同而变化/u);
  assert.doesNotMatch(visual, /AI 工具、接口地址和模型服务的关系/u);
  assert.doesNotMatch(visual, /openai-compatible-route/u);
  assert.doesNotMatch(styles, /\.openai-compatible-route/u);
  assert.match(source, /普通对话/u);
  assert.match(source, /流式返回/u);
  assert.match(source, /工具调用/u);
  assert.match(source, /图片输入/u);
  assert.match(source, /结构化输出/u);
  assert.match(source, /向量生成/u);
  assert.match(source, /messages \/ input/u);
  assert.match(source, /stream: true/u);
  assert.match(source, /tools/u);
  assert.match(source, /image_url \/ input_image/u);
  assert.match(source, /response_format \/ text\.format/u);
  assert.match(source, /POST \/v1\/embeddings/u);
  assert.match(
    visual,
    /这些格式来自不同的 OpenAI API 接口；兼容只说明请求外形相近，不代表每个服务都会支持这些能力。/u,
  );
  assert.doesNotMatch(visual, /兼容层.*实际服务/u);
  assert.match(source, /"openai-compatible-api": OpenAiCompatibleApiVisual/u);
  assert.match(styles, /\.openai-compatible-visual\s*\{/u);
  assert.doesNotMatch(styles, /\.openai-compatible-route\s*\{/u);
  assert.match(styles, /\.openai-compatible-capability-tabs\s*\{/u);
});

test("OpenAI 兼容 API 外部卡片只展示能力与请求格式", async () => {
  const source = await readContentSource();
  const demos = [...source.matchAll(/demo:\s*'([^']*)'/gu)].map((match) => match[1] ?? "");

  assert.equal(demos.length, 2, "the term must provide one demo for each locale");
  const [zhDemo, enDemo] = demos;
  assert.ok(zhDemo);
  assert.ok(enDemo);

  assert.match(
    zhDemo,
    /普通对话[\s\S]*messages[\s\S]*工具调用[\s\S]*tools[\s\S]*图片输入[\s\S]*image_url/u,
  );
  assert.match(
    enDemo,
    /Chat[\s\S]*messages[\s\S]*Tool calls[\s\S]*tools[\s\S]*Image input[\s\S]*image_url/u,
  );
  for (const demo of [zhDemo, enDemo]) {
    assert.equal(
      (demo.match(/ai-card-openai-compatible-row/g) ?? []).length,
      3,
      "each locale must show exactly three capability rows",
    );
    assert.doesNotMatch(
      demo,
      /OpenAI API|messages \/ tools \/ image|常见能力|按接口支持|兼容格式|Common capabilities|Endpoint-dependent|compatible shape|<footer>/u,
    );
  }
});
