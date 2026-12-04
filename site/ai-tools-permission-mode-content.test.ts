import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function readPermissionModeSource(): Promise<string> {
  return readFile(
    new URL("../src/content/terms/permission-mode/index.ts", import.meta.url),
    "utf8",
  );
}

async function readVisualSource(): Promise<string> {
  return readFile(new URL("./visuals/ai-tools/permission-and-config.tsx", import.meta.url), "utf8");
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

test("权限模式首屏说明访问范围与审批组合", async () => {
  const source = await readPermissionModeSource();
  const firstScreen = readSourceBlock(
    source,
    "  tagline:",
    "  aliases:",
    "permission-mode quote/tagline/desc source block must exist",
  );

  assert.match(firstScreen, /当前项目里的常规修改可以自动继续/u);
  assert.match(firstScreen, /删除、越界访问和外部操作还是先问我/u);
  assert.match(firstScreen, /预设的一组访问范围和审批设置/u);
  assert.match(firstScreen, /沙箱范围、何时询问，以及谁负责批准/u);
  assert.doesNotMatch(firstScreen, /PLAN、ALLOW、ASK、FULL ACCESS/u);
});

test("权限模式主图复刻 Codex 官方权限选择组件", async () => {
  const source = await readVisualSource();
  const visual = readSourceBlock(
    source,
    "type PermissionModeOption",
    "type ConfigFileDoc",
    "permission-mode option data and renderer must exist",
  );

  assert.match(visual, /Codex/u);
  assert.doesNotMatch(visual, /Claude Code/u);
  assert.match(visual, /Ask for approval/u);
  assert.match(visual, /Approve for me/u);
  assert.match(visual, /Full access/u);
  assert.match(visual, /Custom \(config\.toml\)/u);
  assert.match(visual, /请求批准/u);
  assert.match(visual, /代为批准/u);
  assert.match(visual, /完全访问/u);
  assert.match(visual, /自定义（config\.toml）/u);
  assert.match(visual, /role="menuitemradio"/u);
  assert.match(visual, /aria-checked/u);
  assert.match(visual, /当前工作区的文件/u);
  assert.match(visual, /自动审查/u);
  assert.match(visual, /danger-full-access/u);
  assert.match(visual, /local configuration/u);
  assert.match(source, /useState/u);
  assert.doesNotMatch(visual, /permission-mode-table/u);
});

test("权限模式主图使用浮层菜单并支持连续切换", async () => {
  const source = await readVisualSource();
  const visual = readSourceBlock(
    source,
    "type PermissionModeOption",
    "type ConfigFileDoc",
    "permission-mode option data and renderer must exist",
  );
  const styles = await readCssWithImports(
    new URL("./styles/domains/ai/foundations.css", import.meta.url),
  );

  assert.match(visual, /permission-mode-toolbar-group/u);
  assert.match(visual, /ti-hand-stop/u);
  assert.match(visual, /ti-shield-check/u);
  assert.match(visual, /ti-alert-circle/u);
  assert.match(visual, /ti-settings-2/u);
  assert.match(visual, /ti-plus/u);
  assert.match(visual, /ti-microphone/u);
  assert.match(visual, /ti-arrow-up/u);
  assert.doesNotMatch(visual, /permission-mode-toolbar" aria-hidden/u);
  assert.match(styles, /\.permission-mode-visual\s*\{[^}]*overflow:\s*hidden/u);
  assert.match(visual, /permission-mode-codex-shell\$\{menuOpen \? " is-menu-open" : ""\}/u);
  assert.match(visual, /setSelectedId\(option\.id\);/u);
  assert.doesNotMatch(visual, /setMenuOpen\(false\)/u);
  assert.match(
    styles,
    /\.permission-mode-codex-shell\.is-menu-open\s*\{[^}]*padding-top:\s*112px[^}]*\}/u,
  );
  assert.match(styles, /\.permission-mode-selector\s*\{[\s\S]*?position:\s*relative/u);
  assert.match(styles, /\.permission-mode-selector-menu\s*\{[\s\S]*?position:\s*absolute/u);
  assert.match(
    styles,
    /\.permission-mode-model\s*\{[^}]*overflow:\s*hidden[^}]*text-overflow:\s*ellipsis[^}]*white-space:\s*nowrap[^}]*\}/u,
  );
  assert.match(styles, /\.permission-mode-details\s*\{[\s\S]*?margin-top:\s*24px/u);
  assert.match(styles, /border-radius:\s*28px/u);
});

test("权限模式不再插入具体任务例子", async () => {
  const source = await readPermissionModeSource();
  assert.match(source, /title: "Codex的权限模式"/u);
  assert.match(source, /title: "关于权限模式，哪种说法正确？"/u);
  assert.doesNotMatch(source, /登录页增加表单校验/u);
  assert.doesNotMatch(source, /用一个任务判断什么时候该怎么设置/u);
  assert.match(source, /lessonPractice/u);
});

test("Agent 对话按阶段描述权限边界，正文区分沙箱和审批", async () => {
  const source = await readPermissionModeSource();
  const agentPrompt = readSourceBlock(
    source,
    "  lessonAgentPrompt: {",
    "  demo:",
    "lessonAgentPrompt source block must exist",
  );
  assert.match(agentPrompt, /Plan 或 read-only 模式/u);
  assert.match(agentPrompt, /确认需求/u);
  assert.match(agentPrompt, /制定清晰的方案和计划/u);
  assert.match(agentPrompt, /确认方案没有问题之前/u);
  assert.doesNotMatch(agentPrompt, /登录页增加表单校验/u);
  assert.match(agentPrompt, /检查 Diff 并运行测试/u);
  assert.doesNotMatch(source, /Claude Code/u);
  assert.match(source, /先分清沙箱和审批/u);
  assert.match(source, /沙箱决定命令能访问哪些文件、网络和系统资源/u);
  assert.match(source, /审批策略决定动作何时停下来询问/u);
  assert.match(source, /批准动作不会自动扩大沙箱/u);
});
