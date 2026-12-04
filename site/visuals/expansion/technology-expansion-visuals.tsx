"use client";

import { useRef, useState, type JSX, type KeyboardEvent } from "react";
import {
  BrowserPane,
  CodeLine,
  Editor,
  SceneControls,
  Terminal,
  VisualStage,
  type Locale,
} from "../shared-runtime";
import type { TechnologyExpansionVisualId } from "./technology-expansion-visual-ids";

function LockfileVisual({ locale }: { locale: Locale }) {
  const isEn = locale === "en";
  const [step, setStep] = useState(0);
  const labels = isEn
    ? ["No lockfile (range)", "With lockfile (pinned)", "Upgrade & sync lockfile"]
    : ["无锁文件（按范围安装）", "有锁文件（精确锁定）", "升级后同步锁文件"];

  const lockVersion = step === 2 ? "1.2.6" : "1.2.4";
  const localVersion = step === 2 ? "1.2.6" : "1.2.4";
  const ciVersion = step === 0 ? "1.3.0" : lockVersion;
  const ciBroken = step === 0;

  return (
    <VisualStage
      label={isEn ? "Lockfile install consistency diagram" : "锁文件版本一致性图解"}
      className="texp-stage"
      onPrevious={() => setStep(Math.max(0, step - 1))}
      onNext={() => setStep(Math.min(2, step + 1))}
    >
      <SceneControls
        items={labels}
        value={step}
        onChange={setStep}
        label={isEn ? "Switch lockfile scenario" : "切换锁文件场景"}
      />
      <div className="workbench-grid two-region">
        <Editor filename={step === 0 ? "package.json" : "package.json + pnpm-lock.yaml"}>
          <CodeLine n="1" active={step === 0}>
            {'"dependencies": { "date-kit": "^1.2.0" }'}
          </CodeLine>
          {step === 0 ? (
            <CodeLine n="2" error>
              {isEn
                ? "// No lockfile committed: each install resolves ^1.2.0 again"
                : "// 未提交锁文件：每次安装都按 ^1.2.0 重新解析最新小版本"}
            </CodeLine>
          ) : (
            <>
              <CodeLine n="2" active>
                {`date-kit@${lockVersion}: resolution integrity sha512-9aK...`}
              </CodeLine>
              <CodeLine n="3">
                {step === 2
                  ? isEn
                    ? "// Updated via `pnpm up date-kit` and committed together"
                    : "// 通过 pnpm up date-kit 更新后随 package.json 一起提交"
                  : isEn
                    ? "// `pnpm install --frozen-lockfile` enforces this exact tree"
                    : "// CI 执行 pnpm install --frozen-lockfile 严格按此树安装"}
              </CodeLine>
            </>
          )}
        </Editor>
        <div className="same-task-compare">
          <div className="texp-panel">
            <Terminal>
              {`$ pnpm install\n+ date-kit ${localVersion}\n${isEn ? "✓ Local tests passed" : "✓ 本地测试通过"}`}
            </Terminal>
            <div className="run-result ok">
              <small>{isEn ? "Your machine (Monday)" : "你的电脑（周一安装）"}</small>
              <strong>{`date-kit@${localVersion}`}</strong>
            </div>
          </div>
          <div className="texp-panel">
            <Terminal>
              {`$ pnpm install${step === 0 ? "" : " --frozen-lockfile"}\n+ date-kit ${ciVersion}\n${
                ciBroken
                  ? isEn
                    ? "✕ Unexpected format change in 1.3.0"
                    : "✕ 1.3.0 输出格式变化导致构建失败"
                  : isEn
                    ? "✓ Same tree · CI passed"
                    : "✓ 版本一致 · CI 检查通过"
              }`}
            </Terminal>
            <div className={`run-result ${ciBroken ? "bad" : "ok"}`}>
              <small>{isEn ? "CI / teammate (Friday)" : "CI / 同事电脑（周五安装）"}</small>
              <strong>
                {ciBroken
                  ? isEn
                    ? `date-kit@${ciVersion} (drifted)`
                    : `date-kit@${ciVersion}（版本漂移）`
                  : isEn
                    ? `date-kit@${ciVersion} (exact match)`
                    : `date-kit@${ciVersion}（完全一致）`}
              </strong>
            </div>
          </div>
        </div>
      </div>
      <p className="stage-conclusion">
        {step === 0
          ? isEn
            ? "Without a lockfile, ^1.2.0 can install 1.2.4 locally and 1.3.0 on CI days later."
            : "没有锁文件时，同一个 ^1.2.0 范围在不同时间可能装出 1.2.4 和 1.3.0，造成“本地能跑、CI 报错”。"
          : step === 1
            ? isEn
              ? "With a committed lockfile, both machines install the exact same version and integrity hash."
              : "提交锁文件后，本地和 CI 都装出同一个精确版本与校验树，结果可复现。"
            : isEn
              ? "When upgrading, let the package manager update the lockfile and commit it with package.json."
              : "升级依赖时由包管理器统一刷新锁文件并随代码提交，所有人同步切到 1.2.6。"}
      </p>
    </VisualStage>
  );
}

function MonorepoVisual({ locale }: { locale: Locale }) {
  const isEn = locale === "en";
  const [step, setStep] = useState(0);
  const labels = isEn
    ? ["Edit apps/web", "Edit packages/ui", "Deploy apps/web only"]
    : ["只改 apps/web", "改共享包 packages/ui", "单独部署 apps/web"];

  const webActive = step === 0 || step === 1 || step === 2;
  const adminActive = step === 1;
  const uiActive = step === 1;

  return (
    <VisualStage
      label={isEn ? "Monorepo workspace impact diagram" : "单仓多包改动影响范围图解"}
      className="texp-stage"
      onPrevious={() => setStep(Math.max(0, step - 1))}
      onNext={() => setStep(Math.min(2, step + 1))}
    >
      <SceneControls
        items={labels}
        value={step}
        onChange={setStep}
        label={isEn ? "Switch monorepo scenario" : "切换单仓多包场景"}
      />
      <div className="workbench-grid three-region">
        <div className="project-tree" aria-label={isEn ? "Monorepo files" : "单仓多包目录"}>
          <strong>my-product</strong>
          <span>⌁ pnpm-workspace.yaml</span>
          <span className={webActive ? "active" : ""}>⌄ apps/web</span>
          <span className={adminActive ? "active" : ""}>⌄ apps/admin</span>
          <span className={uiActive ? "active" : ""}>⌄ packages/ui</span>
        </div>
        <Editor
          filename={
            step === 0
              ? "apps/web/src/page.tsx"
              : step === 1
                ? "packages/ui/src/Button.tsx"
                : "pnpm-workspace.yaml"
          }
        >
          {step === 0 && (
            <>
              <CodeLine n="1" active>
                {'import { Button } from "@my-product/ui"'}
              </CodeLine>
              <CodeLine n="2" active>
                {'<Button className="hero-cta">Start</Button>'}
              </CodeLine>
              <CodeLine n="3">
                {isEn
                  ? "// Only apps/web changes; apps/admin is untouched"
                  : "// 仅修改官网页面文件，后台 apps/admin 不受影响"}
              </CodeLine>
            </>
          )}
          {step === 1 && (
            <>
              <CodeLine n="1" active>
                {"export function Button({ children }) {"}
              </CodeLine>
              <CodeLine n="2" active>
                {'  return <button className="btn-pill">{children}</button>'}
              </CodeLine>
              <CodeLine n="3">
                {isEn
                  ? "// Shared package edit reaches both web and admin"
                  : "// 共享包改动会同时进入 apps/web 与 apps/admin"}
              </CodeLine>
            </>
          )}
          {step === 2 && (
            <>
              <CodeLine n="1" active>
                {"packages:"}
              </CodeLine>
              <CodeLine n="2">{"  - 'apps/*'"}</CodeLine>
              <CodeLine n="3">{"  - 'packages/*'"}</CodeLine>
            </>
          )}
        </Editor>
        <Terminal>
          {step === 0
            ? isEn
              ? "$ pnpm --filter web build\nAffected: apps/web only\nSkipped: apps/admin\n✓ web ready"
              : "$ pnpm --filter web build\n受影响：仅 apps/web\n跳过：apps/admin\n✓ 官网构建完成"
            : step === 1
              ? isEn
                ? "$ pnpm -r test\nChanged: packages/ui\nAffected: apps/web, apps/admin\n✓ Verify both apps"
                : "$ pnpm -r test\n改动源：packages/ui\n受影响：apps/web、apps/admin\n✓ 两个应用都需要检查"
              : isEn
                ? "$ pnpm --filter web deploy\nDeploying: apps/web -> web.example.com\nUnchanged: apps/admin\n✓ Independent release"
                : "$ pnpm --filter web deploy\n仅发布：apps/web -> web.example.com\n未动：apps/admin\n✓ 同仓仍可独立部署"}
        </Terminal>
      </div>
      <p className="stage-conclusion">
        {step === 0
          ? isEn
            ? "Changes inside one app stay scoped to that app."
            : "只改某一个子应用目录时，影响范围停留在该应用内。"
          : step === 1
            ? isEn
              ? "Editing a shared package updates every consuming app at once—verify all consumers."
              : "修改共享包可以让多个应用立刻同步更新，但验收时必须同时检查所有引用它的应用。"
            : isEn
              ? "One repository does not mean one deployment: each app can still build and ship separately."
              : "放在同一个代码仓库不等于单体部署，官网和后台依然可以各自独立构建上线。"}
      </p>
    </VisualStage>
  );
}

const RUNTIME_APIS = [
  {
    id: "json",
    code: "JSON.parse('{\"ok\":true}')",
    browser: {
      ok: true,
      zh: "✓ 返回 { ok: true }（JavaScript 语言内置）",
      en: "✓ Returns { ok: true } (core JavaScript)",
    },
    node: {
      ok: true,
      zh: "✓ 返回 { ok: true }（JavaScript 语言内置）",
      en: "✓ Returns { ok: true } (core JavaScript)",
    },
  },
  {
    id: "document",
    code: "document.title",
    browser: {
      ok: true,
      zh: '✓ 返回 "VibeHub"（浏览器 DOM 能力）',
      en: '✓ Returns "VibeHub" (browser DOM API)',
    },
    node: {
      ok: false,
      zh: "✕ ReferenceError: document is not defined",
      en: "✕ ReferenceError: document is not defined",
    },
  },
  {
    id: "storage",
    code: 'localStorage.getItem("theme")',
    browser: {
      ok: true,
      zh: '✓ 返回 "light"（浏览器本地存储）',
      en: '✓ Returns "light" (browser storage API)',
    },
    node: {
      ok: false,
      zh: "✕ ReferenceError: localStorage is not defined",
      en: "✕ ReferenceError: localStorage is not defined",
    },
  },
  {
    id: "fs",
    code: 'fs.readFileSync("notes.md", "utf8")',
    browser: {
      ok: false,
      zh: "✕ Module not found: 浏览器不允许直接读磁盘 fs",
      en: "✕ Module not found: browsers cannot access local fs",
    },
    node: {
      ok: true,
      zh: '✓ 读取到 "# 发布清单..."（Node.js 文件能力）',
      en: '✓ Reads "# Release checklist..." (Node.js fs API)',
    },
  },
] as const;

function RuntimeVisual({ locale }: { locale: Locale }) {
  const isEn = locale === "en";
  const [env, setEnv] = useState(0);
  const [apiIndex, setApiIndex] = useState(1);
  const currentApi = RUNTIME_APIS[apiIndex] ?? RUNTIME_APIS[0];
  const outcome = env === 0 ? currentApi.browser : currentApi.node;

  return (
    <VisualStage
      label={isEn ? "JavaScript runtime capability comparison" : "不同运行时可用能力对比图解"}
      className="texp-stage"
      onPrevious={() => setEnv(0)}
      onNext={() => setEnv(1)}
    >
      <SceneControls
        items={isEn ? ["Browser runtime", "Node.js runtime"] : ["浏览器运行时", "Node.js 运行时"]}
        value={env}
        onChange={setEnv}
        label={isEn ? "Switch runtime environment" : "切换运行时环境"}
      />
      <div className="workbench-grid two-region">
        <Editor filename={env === 0 ? "client-widget.js" : "server-script.mjs"}>
          {RUNTIME_APIS.map((item, index) => (
            <CodeLine
              key={item.id}
              n={index + 1}
              active={apiIndex === index}
              error={apiIndex === index && !outcome.ok}
            >
              <button
                type="button"
                className={`texp-code-btn${apiIndex === index ? " on" : ""}`}
                aria-pressed={apiIndex === index}
                onClick={() => setApiIndex(index)}
              >
                {item.code}
              </button>
            </CodeLine>
          ))}
        </Editor>
        <div className="texp-panel">
          {env === 0 ? (
            <BrowserPane url="https://app.example.com" status={isEn ? outcome.en : outcome.zh}>
              <div className={`texp-outcome-box ${outcome.ok ? "ok" : "bad"}`}>
                <small>{isEn ? "Browser console" : "浏览器控制台"}</small>
                <strong>{isEn ? outcome.en : outcome.zh}</strong>
              </div>
            </BrowserPane>
          ) : (
            <Terminal>
              {`$ node server-script.mjs\n> ${currentApi.code}\n${isEn ? outcome.en : outcome.zh}`}
            </Terminal>
          )}
        </div>
      </div>
      <p className="stage-conclusion">
        {isEn
          ? "Click any code line above, then switch runtimes: core JavaScript works in both, while host APIs belong to one runtime."
          : "点击左侧任意一行调用再切换运行时：语言核心语法两边通用，宿主能力只存在于对应的运行时里。"}
      </p>
    </VisualStage>
  );
}

function HydrationVisual({ locale }: { locale: Locale }) {
  const isEn = locale === "en";
  const [stage, setStage] = useState(0);
  const [saved, setSaved] = useState(false);
  const [deadClicks, setDeadClicks] = useState(0);

  const labels = isEn
    ? ["1. Server HTML arrives", "2. Hydrated", "3. Hydration mismatch"]
    : ["1. 收到服务端 HTML", "2. 水合完成", "3. 触发水合不一致"];

  const handleBookmark = () => {
    if (stage === 0) {
      setDeadClicks((count) => count + 1);
      return;
    }
    if (stage === 1) {
      setSaved((value) => !value);
    }
  };

  const browserStatus =
    stage === 0
      ? deadClicks > 0
        ? isEn
          ? `Clicked ${deadClicks}x: HTML is painted, but JS has not hydrated onClick yet.`
          : `已点击 ${deadClicks} 次：按钮已画出来，但脚本尚未水合，事件还没接管。`
        : isEn
          ? "HTML is visible · try clicking Bookmark before JS finishes loading"
          : "页面 HTML 已显示 · 试着点击“收藏”，此时脚本尚未接管"
      : stage === 1
        ? saved
          ? isEn
            ? "Hydrated: onClick attached, state updated to Bookmarked (13)"
            : "水合完成：已接管 onClick，状态切换为已收藏（13）"
          : isEn
            ? "Hydrated: click Bookmark to see state update immediately"
            : "水合完成：点击“收藏”按钮，状态会立刻响应"
        : isEn
          ? "Hydration failed: server rendered 10:00:01, client first rendered 10:00:02"
          : "Hydration failed：服务端生成 10:00:01，浏览器首次渲染算出 10:00:02";

  return (
    <VisualStage
      label={isEn ? "Hydration lifecycle interactive demo" : "水合阶段与不一致报错演示"}
      className="texp-stage"
      onPrevious={() => setStage(Math.max(0, stage - 1))}
      onNext={() => setStage(Math.min(2, stage + 1))}
    >
      <SceneControls
        items={labels}
        value={stage}
        onChange={(next) => {
          setStage(next);
          setDeadClicks(0);
        }}
        label={isEn ? "Switch hydration stage" : "切换水合阶段"}
      />
      <div className="workbench-grid two-region">
        <Editor filename="ArticleCard.tsx">
          <CodeLine n="1" active={stage === 1}>
            {"const [saved, setSaved] = useState(false)"}
          </CodeLine>
          <CodeLine n="2" error={stage === 2}>
            {stage === 2
              ? "const time = new Date().toLocaleTimeString()"
              : 'const date = "2026-12-04"'}
          </CodeLine>
          <CodeLine n="3" active={stage === 0}>
            {"<button onClick={() => setSaved(!saved)}>"}
          </CodeLine>
          <CodeLine n="4" active={stage === 1}>
            {isEn
              ? '  {saved ? "Bookmarked (13)" : "Bookmark (12)"}'
              : '  {saved ? "已收藏 (13)" : "收藏 (12)"}'}
          </CodeLine>
        </Editor>
        <BrowserPane url="blog.example.com/hydration" status={browserStatus}>
          <div className="texp-article-card">
            <div className="texp-article-head">
              <b>{isEn ? "Release Notes" : "本周更新说明"}</b>
              <span className={stage === 2 ? "bad" : ""}>
                {stage === 2
                  ? isEn
                    ? "Server 10:00:01 ≠ Client 10:00:02"
                    : "服务端 10:00:01 ≠ 浏览器 10:00:02"
                  : "2026-12-04"}
              </span>
            </div>
            <button
              type="button"
              className={`texp-bookmark-btn${stage === 1 && saved ? " saved" : ""}${stage === 0 ? " inert" : ""}`}
              onClick={handleBookmark}
            >
              {stage === 1 && saved
                ? isEn
                  ? "★ Bookmarked (13)"
                  : "★ 已收藏 (13)"
                : isEn
                  ? "☆ Bookmark (12)"
                  : "☆ 收藏 (12)"}
            </button>
          </div>
        </BrowserPane>
      </div>
      <p className="stage-conclusion">
        {stage === 0
          ? isEn
            ? "Stage 1 gives fast visible content, but clicks wait until hydration wires up JS."
            : "第一阶段用户能先读到文字，但按钮要等水合接管后才会响应点击。"
          : stage === 1
            ? isEn
              ? "Hydration reuses the existing HTML elements and attaches live state and events."
              : "水合复用已有 HTML 元素并接上事件与状态，不需要删掉整页重画。"
            : isEn
              ? "Fix mismatches by keeping initial render deterministic and reading live clocks in useEffect."
              : "把当前时间、随机数或浏览器存储放到挂载后的 effect 更新，就能避免水合不一致。"}
      </p>
    </VisualStage>
  );
}

function HeadlessUiVisual({ locale }: { locale: Locale }) {
  const isEn = locale === "en";
  const [skin, setSkin] = useState(0);
  const [open, setOpen] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selected, setSelected] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const skinLabels = isEn
    ? ["Unstyled primitive", "Minimal light", "Compact dark"]
    : ["无样式原语", "极简浅色风", "深色紧凑风"];
  const skinClasses = ["skin-raw", "skin-light", "skin-dark"] as const;
  const actions = isEn
    ? ["Copy link", "Export Markdown", "Archive project"]
    : ["复制链接", "导出 Markdown", "归档项目"];

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % actions.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + actions.length) % actions.length);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setSelected(activeIndex);
      setOpen(false);
      triggerRef.current?.focus();
    }
  };

  return (
    <VisualStage
      label={isEn ? "Headless UI behavior vs visual skin demo" : "无头组件逻辑与外观解耦演示"}
      className="texp-stage"
    >
      <SceneControls
        items={skinLabels}
        value={skin}
        onChange={setSkin}
        label={isEn ? "Switch visual skin" : "切换外观层样式"}
      />
      <div className="workbench-grid two-region">
        <Editor filename="HeadlessMenu.state">
          <CodeLine n="1" active>
            {`aria-expanded="${String(open)}"`}
          </CodeLine>
          <CodeLine n="2" active={open}>
            {`activeItem="${actions[activeIndex]}"`}
          </CodeLine>
          <CodeLine n="3">{`selected="${actions[selected]}"`}</CodeLine>
          <CodeLine n="4">
            {isEn
              ? "// Esc closes & restores focus · ↑↓ navigate"
              : "// Esc 关闭并归还焦点 · 方向键切换选项"}
          </CodeLine>
        </Editor>
        <BrowserPane
          url={isEn ? "Same primitive · swapped CSS" : "同一套无头原语 · 仅替换外层 CSS"}
          status={
            isEn
              ? `Selected: ${actions[selected]} · Press Esc when menu is focused to test focus return`
              : `当前已选：${actions[selected]} · 菜单聚焦时可按 Esc 或方向键验证无障碍交互`
          }
        >
          <div className={`texp-hl-demo ${skinClasses[skin]}`} onKeyDown={handleMenuKeyDown}>
            <button
              ref={triggerRef}
              type="button"
              className="texp-hl-trigger"
              aria-haspopup="menu"
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              {isEn ? `Action: ${actions[selected]}` : `操作：${actions[selected]}`}
              <span>{open ? "▴" : "▾"}</span>
            </button>
            {open && (
              <div className="texp-hl-menu" role="menu">
                {actions.map((item, index) => (
                  <button
                    key={item}
                    type="button"
                    role="menuitem"
                    className={activeIndex === index ? "is-focused" : ""}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => {
                      setSelected(index);
                      setActiveIndex(index);
                      setOpen(false);
                      triggerRef.current?.focus();
                    }}
                  >
                    <span>{item}</span>
                    {selected === index && <em>✓</em>}
                  </button>
                ))}
              </div>
            )}
          </div>
        </BrowserPane>
      </div>
      <p className="stage-conclusion">
        {isEn
          ? "Switch between the three skins: visual appearance changes completely while open state, Esc handling, and ARIA stay identical."
          : "切换上方三种外观：视觉样式完全改变，而展开状态、键盘操作和无障碍属性原封不动。"}
      </p>
    </VisualStage>
  );
}

export const TECHNOLOGY_EXPANSION_VISUALS: Readonly<
  Record<TechnologyExpansionVisualId, (props: { locale: Locale }) => JSX.Element>
> = {
  lockfile: LockfileVisual,
  monorepo: MonorepoVisual,
  runtime: RuntimeVisual,
  hydration: HydrationVisual,
  "headless-ui": HeadlessUiVisual,
};

export default function TechnologyExpansionVisual({
  kind,
  locale = "zh",
}: {
  kind: TechnologyExpansionVisualId;
  locale?: Locale;
}) {
  const Component = TECHNOLOGY_EXPANSION_VISUALS[kind];
  return Component ? <Component locale={locale} /> : null;
}
