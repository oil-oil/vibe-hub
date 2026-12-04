import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function readVisualSource(): Promise<string> {
  const [permissionAndConfig, barrel] = await Promise.all([
    readFile(new URL("./visuals/ai-tools/permission-and-config.tsx", import.meta.url), "utf8"),
    readFile(new URL("./visuals/ai-tools-visuals.tsx", import.meta.url), "utf8"),
  ]);
  return `${permissionAndConfig}\n${barrel}`;
}

async function readTermSource(): Promise<string> {
  return readFile(new URL("../src/content/terms/config-file/index.ts", import.meta.url), "utf8");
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

test("配置文件主图用四列表格对照六个 AI 工具", async () => {
  const source = await readVisualSource();
  const visual = readSourceBlock(
    source,
    "type ConfigFileTool",
    "const makeVisual",
    "config-file table data and renderer must exist",
  );

  assert.match(visual, /function ConfigFileVisual\(\)/u);
  assert.match(visual, /<table/u);
  assert.match(visual, /AI 工具名称/u);
  assert.match(visual, /是否支持修改配置文件/u);
  assert.match(visual, /配置文件位置/u);
  assert.match(visual, /官方文档/u);
  assert.match(visual, /<tbody>/u);
  assert.match(visual, /target="_blank"/u);
  assert.match(visual, /rel="noreferrer"/u);
  assert.match(visual, /config-file-doc-cell/u);
  assert.match(visual, /config-file-doc-logo/u);
  assert.match(visual, /alt=\{text\(tool\.doc\.logo\.alt, locale\)\}/u);

  for (const tool of ["Codex", "Claude Code", "Gemini CLI", "Qoder", "Trae", "WorkBuddy"]) {
    assert.match(visual, new RegExp(tool.replace(" ", "\\s+"), "u"));
  }

  assert.match(visual, /config-file-status.*is-supported/u);
  assert.match(visual, /config-file-status.*is-unsupported/u);
  assert.match(source, /"config-file": ConfigFileVisual/u);
  assert.doesNotMatch(visual, /用户设置/u);
  assert.doesNotMatch(visual, /工具启动/u);
});

test("官方文档入口独立于配置文件位置，并显示本地 Logo", async () => {
  const source = await readVisualSource();
  const visual = readSourceBlock(
    source,
    "type ConfigFileTool",
    "const makeVisual",
    "config-file table data and renderer must exist",
  );

  assert.match(source, /type ConfigFileLogo/u);
  assert.match(source, /readonly logo: ConfigFileLogo/u);
  assert.match(visual, /src: "\/assets\/ai-tools\/codex\.png"/u);
  assert.match(visual, /src: "\/assets\/ai-tools\/claude-code\.ico"/u);
  assert.match(visual, /src: "\/assets\/ai-tools\/gemini-cli\.ico"/u);
  assert.match(visual, /src: "\/assets\/ai-tools\/qoder\.svg"/u);
  assert.match(visual, /src: "\/assets\/ai-tools\/trae\.png"/u);
  assert.match(visual, /src: "\/assets\/ai-tools\/workbuddy\.svg"/u);
  assert.match(visual, /<td className="config-file-doc-cell">/u);
  assert.match(visual, /<img[\s\S]{0,80}className="config-file-doc-logo"/u);
  assert.match(visual, /className="config-file-doc"/u);
  assert.doesNotMatch(visual, /config-file-location[\s\S]{0,160}config-file-doc-cell/u);
});

test("不支持修改配置文件的工具只显示产品内模型配置入口", async () => {
  const source = await readVisualSource();
  const visual = readSourceBlock(
    source,
    "type ConfigFileTool",
    "const makeVisual",
    "config-file table data and renderer must exist",
  );

  const unsupportedRows = readSourceBlock(
    visual,
    'id: "qoder"',
    'id: "trae"',
    "unsupported configuration rows must exist",
  );
  assert.match(unsupportedRows, /supportsEditing: false/u);
  assert.match(unsupportedRows, /产品内.*模型配置|模型配置入口/u);
  assert.doesNotMatch(unsupportedRows, /settings\.json|models\.json/u);
  assert.match(visual, /产品内.*设置.*模型/u);
  assert.match(visual, /工具内.*\/model/u);
});

test("配置文件图解标题聚焦于 AI 工具配置文件对照", async () => {
  const source = await readTermSource();
  assert.match(source, /title: "AI 工具配置文件对照"/u);
});

test("配置文件定义运行设置并与项目规则分工", async () => {
  const source = await readTermSource();

  assert.match(source, /tagline: "配置文件是用文件保存的软件设置/u);
  assert.match(source, /模型、连接地址、超时和权限设置/u);
  assert.match(source, /项目规则文件负责说明当前项目的技术栈和协作要求/u);
  assert.match(source, /环境变量或密钥管理服务/u);
  assert.match(source, /不会被 Git 跟踪/u);
  const explanation = readSourceBlock(
    source,
    'type: "plain-explanation"',
    'type: "learning-path"',
    "plain explanation and learning path must exist",
  );
  assert.match(explanation, /title: "配置文件保存运行设置（JSON \/ YAML \/ TOML）"/u);
  assert.match(explanation, /title: "项目规则规范协作要求"/u);
  assert.match(
    explanation,
    /用于保存 Provider、模型、地址、端口或权限等运行参数。常见格式有 JSON（严格键值对）、YAML（可写注释）和 TOML（分块清晰）。/u,
  );
  assert.match(
    explanation,
    /项目规则用于说明模型在当前项目中需要遵守的要求，例如技术栈、代码风格和协作规范。/u,
  );
  assert.match(
    explanation,
    /title: "修改配置后通常需要重启"[\s\S]*多数工具只在启动时读取配置文件。/u,
  );
  assert.doesNotMatch(explanation, /招聘要求|规章制度/u);
  assert.doesNotMatch(source, /type: "boundary-note"/u);
  assert.doesNotMatch(source, /配置文件和项目规则的分工/u);
  assert.doesNotMatch(source, /找谁来干活|招聘回来|先选人/u);
  assert.doesNotMatch(source, /工具启动时自动读取/u);
  assert.doesNotMatch(source, /启动时读取文件/u);
});

test("配置文件文章要求确认实际生效路径且不泄露密钥", async () => {
  const source = await readTermSource();
  const prompt = readSourceBlock(
    source,
    "lessonAgentPrompt:",
    "demo: ",
    "lesson agent prompt must exist",
  );

  assert.match(prompt, /实际读取哪一个配置文件/u);
  assert.match(prompt, /不要读取或打印真实密钥/u);
  assert.match(prompt, /生效的文件路径和配置层级/u);
  assert.match(prompt, /which config file this tool actually loads/u);
  assert.match(prompt, /Do not read or print real secrets/u);
  assert.match(prompt, /effective path and configuration layer/u);
});

test("配置文件练习题询问模型调用失败时应查看的文件", async () => {
  const source = await readTermSource();
  const practice = readSourceBlock(
    source,
    "lessonPractice:",
    "en: {",
    "lesson practice must exist",
  );

  assert.match(practice, /title: "模型调用失败时，应该先查看什么类型的文件？"/u);
  assert.match(practice, /label: "配置文件"[\s\S]*?correct: true/u);
  assert.match(practice, /label: "项目规则文件"[\s\S]*?correct: false/u);
  assert.match(practice, /label: "页面样式文件"[\s\S]*?correct: false/u);
});
