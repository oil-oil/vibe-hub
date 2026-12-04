import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("Provider 首屏定义服务平台并覆盖不同实现", async () => {
  const source = await readFile(
    new URL("../src/content/terms/provider/index.ts", import.meta.url),
    "utf8",
  );

  assert.match(source, /tagline: "Provider 是你通过它访问 AI 模型的服务平台/u);
  assert.match(source, /模型厂商、云平台、聚合网关，甚至本地模型服务/u);
  assert.match(source, /不一定训练或直接运行底层模型/u);
  assert.match(source, /Base URL、Key 签发方和账单方/u);
  assert.match(source, /配置里的 Provider 和 Model 分别指什么/u);
  assert.doesNotMatch(source, /desc: "生活中/u);
  const heroDemo = source.match(/demo: '([^']+)'/u)?.[1] || "";
  assert.doesNotMatch(heroDemo, /餐厅|restaurant/iu);
  assert.match(source, /title: "Provider 和 Model 的区别"/u);
  assert.match(source, /title: "用厨师来理解 Provider"/u);
  assert.match(source, /Model 是真正做菜的厨师/u);
  assert.match(source, /Provider 是提供厨师和服务的餐厅或平台/u);

  const chefExplanation = source.indexOf("Model 是真正做菜的厨师");
  const providerModelExplanation = source.indexOf("provider: openai");
  const compatibleBoundary = source.indexOf("openai-compatible");
  assert.ok(chefExplanation >= 0);
  assert.ok(providerModelExplanation > chefExplanation);
  assert.ok(compatibleBoundary > providerModelExplanation);

  assert.match(source, /title: "Use a chef to understand a Provider"/u);
  assert.match(source, /Model is the chef who actually cooks/u);
  assert.match(
    source,
    /Provider is the restaurant or platform that provides the chef and service/u,
  );
  assert.match(source, /local model service may appear as a Provider/u);
  assert.match(source, /does not necessarily train or directly run the underlying model/u);
  const chefExplanationEn = source.indexOf("Model is the chef who actually cooks");
  const providerModelExplanationEn = source.indexOf("provider: openai` with `model: gpt-5");
  const compatibleBoundaryEn = source.indexOf("If the configured Provider is `openai-compatible`");
  assert.ok(chefExplanationEn >= 0);
  assert.ok(providerModelExplanationEn > chefExplanationEn);
  assert.ok(compatibleBoundaryEn > providerModelExplanationEn);
});

test("Provider 练习用 OpenRouter 和模型名区分服务方", async () => {
  const source = await readFile(
    new URL("../src/content/terms/provider/index.ts", import.meta.url),
    "utf8",
  );

  assert.match(source, /provider: OpenRouter/u);
  assert.match(source, /model: deepseek-v4-flash/u);
  assert.match(source, /连接的模型提供商是谁/u);
});

test("Provider 图解展示配置、请求和服务结果的真实关系", async () => {
  const source = await readFile(
    new URL("./visuals/ai-tools/api-and-provider.tsx", import.meta.url),
    "utf8",
  );

  assert.match(source, /provider-call-visual/u);
  assert.match(source, /config\.toml/u);
  assert.match(source, /openrouter/u);
  assert.match(source, /deepseek-v4-flash/u);
  assert.match(source, /provider-call-config/u);
  assert.match(source, /provider-call-request/u);
  assert.match(source, /provider-call-result/u);
  assert.match(source, /<code>\/chat\/completions<\/code>/u);
  assert.doesNotMatch(source, /<code>\/(?:api\/)?v1\/chat\/completions<\/code>/u);
});
