"use client";

import { useState } from "react";
import { CodeLine, Editor, SceneControls, VisualStage } from "../shared-runtime";
import { text, useLocale } from "./shared";

export function FaviconVisual() {
  const locale = useLocale();
  const [context, setContext] = useState(0);
  const labels = [
    text(locale, "浏览器标签", "Browser tab"),
    text(locale, "书签", "Bookmark"),
    text(locale, "历史记录", "History"),
  ];
  return (
    <VisualStage
      label={text(locale, "Favicon 在浏览器界面中的位置", "Where a favicon appears in browser UI")}
      className="wf-stage wf-favicon-stage"
    >
      <SceneControls items={labels} value={context} onChange={setContext} />
      <div className="wf-favicon-evidence">
        <div className="wf-site-source">
          <span className="wf-brand-mark">V</span>
          <div>
            <small>{text(locale, "网站提供的资源", "Resource supplied by the site")}</small>
            <code>&lt;link rel=&quot;icon&quot; href=&quot;/favicon.svg&quot;&gt;</code>
          </div>
        </div>
        <span className="wf-flow-arrow" aria-hidden="true">
          →
        </span>
        <div className={`wf-browser-chrome context-${context}`}>
          {context === 0 && (
            <div className="wf-tab-strip">
              <span className="active">
                <i>V</i>
                {text(locale, "退款流程 · VibeHub", "Refund guide · VibeHub")}
              </span>
              <span>
                <i>◇</i>
                {text(locale, "项目面板", "Project board")}
              </span>
            </div>
          )}
          {context === 1 && (
            <div className="wf-browser-list">
              <strong>{text(locale, "书签", "Bookmarks")}</strong>
              <span>
                <i>V</i>
                <b>VibeHub</b>
                <small>vibehub.dev</small>
              </span>
            </div>
          )}
          {context === 2 && (
            <div className="wf-browser-list">
              <strong>{text(locale, "最近访问", "Recent history")}</strong>
              <span>
                <i>V</i>
                <b>{text(locale, "退款流程", "Refund guide")}</b>
                <small>vibehub.dev/help/refunds</small>
              </span>
            </div>
          )}
        </div>
      </div>
      <p className="wf-stage-note">
        {text(
          locale,
          "同一枚站点图标帮助识别浏览器里的页面；它没有出现在页面正文里。",
          "The same site icon identifies pages in browser UI; it is not part of the page body.",
        )}
      </p>
    </VisualStage>
  );
}

export function TitleTagVisual() {
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const labels = [
    text(locale, "写入 title", "Set the title"),
    text(locale, "浏览器使用", "Browser uses it"),
    text(locale, "搜索可能参考", "Search may use it"),
  ];
  return (
    <VisualStage
      label={text(
        locale,
        "页面标题从 HTML 到浏览器和搜索结果",
        "The page title from HTML to browser and search result",
      )}
      className="wf-stage wf-title-stage"
    >
      <SceneControls items={labels} value={step} onChange={setStep} />
      <div className="wf-title-evidence">
        <Editor filename="product.html">
          <CodeLine n="1">&lt;head&gt;</CodeLine>
          <CodeLine n="2" active={step === 0}>
            &lt;title&gt;
            {text(locale, "降噪耳机 · 松果商店", "Noise-cancelling headphones · Pine Store")}
            &lt;/title&gt;
          </CodeLine>
          <CodeLine n="3">&lt;/head&gt;</CodeLine>
          <CodeLine n="4">
            &lt;h1&gt;{text(locale, "降噪耳机", "Noise-cancelling headphones")}&lt;/h1&gt;
          </CodeLine>
        </Editor>
        <span className="wf-flow-arrow" aria-hidden="true">
          →
        </span>
        <div className="wf-title-results">
          <div className={step === 1 ? "on" : ""}>
            <small>{text(locale, "浏览器标签", "Browser tab")}</small>
            <strong>
              {text(locale, "降噪耳机 · 松果商店", "Noise-cancelling headphones · Pine Store")}
            </strong>
          </div>
          <div className={step === 2 ? "on" : ""}>
            <small>{text(locale, "搜索标题候选", "Search title candidate")}</small>
            <a>{text(locale, "降噪耳机 · 松果商店", "Noise-cancelling headphones · Pine Store")}</a>
            <code>pine.example/products/headphones</code>
          </div>
        </div>
      </div>
      <p className="wf-stage-note">
        {text(
          locale,
          "正文 H1 和文档 title 可以相关，但它们是两个需要分别验收的对象。",
          "The H1 and document title can be related, but they are separate objects to verify.",
        )}
      </p>
    </VisualStage>
  );
}

export function PageMetadataVisual() {
  const locale = useLocale();
  const [consumer, setConsumer] = useState(0);
  const labels = [
    text(locale, "浏览器", "Browser"),
    text(locale, "搜索", "Search"),
    text(locale, "分享平台", "Sharing"),
    text(locale, "安装系统", "Install"),
  ];
  const lines = [
    "&lt;title&gt;Refund guide&lt;/title&gt;",
    '&lt;meta name="description" content="…"&gt;',
    '&lt;meta property="og:image" content="…"&gt;',
    '&lt;link rel="manifest" href="/manifest.json"&gt;',
  ];
  return (
    <VisualStage
      label={text(locale, "页面元数据分别被谁读取", "Who reads each piece of page metadata")}
      className="wf-stage wf-metadata-stage"
    >
      <SceneControls items={labels} value={consumer} onChange={setConsumer} />
      <div className="wf-metadata-map">
        <Editor filename="&lt;head&gt;">
          {lines.map((line, index) => (
            <CodeLine n={index + 1} active={consumer === index} key={line}>
              {line}
            </CodeLine>
          ))}
        </Editor>
        <span className="wf-flow-arrow" aria-hidden="true">
          →
        </span>
        <div className={`wf-metadata-consumer consumer-${consumer}`}>
          <small>{labels[consumer]}</small>
          {consumer === 0 && (
            <strong>{text(locale, "标签：Refund guide", "Tab: Refund guide")}</strong>
          )}
          {consumer === 1 && (
            <>
              <a>{text(locale, "退款流程怎么走", "How refunds work")}</a>
              <p>{text(locale, "条件、提交和进度说明", "Conditions, submission, and status")}</p>
            </>
          )}
          {consumer === 2 && (
            <>
              <div className="wf-share-image">V</div>
              <strong>{text(locale, "退款流程怎么走", "How refunds work")}</strong>
            </>
          )}
          {consumer === 3 && (
            <>
              <span className="wf-app-tile">V</span>
              <strong>{text(locale, "安装 VibeHub", "Install VibeHub")}</strong>
            </>
          )}
        </div>
      </div>
      <p className="wf-stage-note">
        {text(
          locale,
          "“元数据已完成”不是一个验收结果；要按消费方检查对应字段。",
          "“Metadata is done” is not a test result; verify the fields used by each consumer.",
        )}
      </p>
    </VisualStage>
  );
}

export function OpenGraphVisual() {
  const locale = useLocale();
  const [complete, setComplete] = useState(0);
  const labels = [
    text(locale, "只有普通标题", "Only a page title"),
    text(locale, "补齐 Open Graph", "Add Open Graph"),
  ];
  return (
    <VisualStage
      label={text(
        locale,
        "Open Graph 信息生成链接分享卡",
        "Open Graph metadata producing a link preview",
      )}
      className="wf-stage wf-og-stage"
    >
      <SceneControls items={labels} value={complete} onChange={setComplete} />
      <div className="wf-og-evidence">
        <Editor filename="article.html">
          <CodeLine n="1">
            &lt;title&gt;{text(locale, "怎样做项目验收", "How to verify a project")}&lt;/title&gt;
          </CodeLine>
          <CodeLine n="2" active={complete === 1}>
            {complete
              ? `&lt;meta property="og:title" content="${text(
                  locale,
                  "怎样做项目验收",
                  "How to verify a project",
                )}"&gt;`
              : "&lt;!-- no og:title --&gt;"}
          </CodeLine>
          <CodeLine n="3" active={complete === 1}>
            {complete
              ? '&lt;meta property="og:image" content="https://…/cover.png"&gt;'
              : "&lt;!-- no og:image --&gt;"}
          </CodeLine>
          <CodeLine n="4" active={complete === 1}>
            {complete
              ? '&lt;meta property="og:url" content="https://…/verify"&gt;'
              : "&lt;!-- no og:url --&gt;"}
          </CodeLine>
        </Editor>
        <div className={`wf-share-card ${complete ? "complete" : "missing"}`}>
          <div className="wf-share-card-image">
            {complete ? "VERIFY" : text(locale, "无预览图", "No preview image")}
          </div>
          <small>vibehub.dev</small>
          <strong>
            {complete
              ? text(locale, "怎样做项目验收", "How to verify a project")
              : "vibehub.dev/verify"}
          </strong>
          <p>
            {complete
              ? text(
                  locale,
                  "从可观察结果确认改动是否完成。",
                  "Confirm changes through observable results.",
                )
              : text(locale, "平台只能显示裸链接", "The platform can only show a bare link")}
          </p>
        </div>
      </div>
    </VisualStage>
  );
}

export function AppIconVisual() {
  const locale = useLocale();
  const [place, setPlace] = useState(0);
  const labels = [
    text(locale, "主屏幕", "Home screen"),
    text(locale, "系统搜索", "System search"),
    text(locale, "系统设置", "Settings"),
  ];
  return (
    <VisualStage
      label={text(locale, "同一应用图标进入不同系统位置", "One app icon across system locations")}
      className="wf-stage wf-app-icon-stage"
    >
      <SceneControls items={labels} value={place} onChange={setPlace} />
      <div className="wf-app-icon-map">
        <div className="wf-icon-master">
          <span>V</span>
          <small>{text(locale, "方形源图", "Square source")}</small>
        </div>
        <span className="wf-flow-arrow" aria-hidden="true">
          →
        </span>
        <div className={`wf-system-surface place-${place}`}>
          {place === 0 && (
            <>
              <div className="wf-home-grid">
                <i></i>
                <span>V</span>
                <i></i>
                <i></i>
              </div>
              <strong>VibeHub</strong>
            </>
          )}
          {place === 1 && (
            <>
              <div className="wf-system-search">
                ⌕ <b>VibeHub</b>
                <span>V</span>
              </div>
              <small>{text(locale, "应用", "Application")}</small>
            </>
          )}
          {place === 2 && (
            <>
              <div className="wf-setting-row">
                <span>V</span>
                <b>VibeHub</b>
                <i>›</i>
              </div>
              <small>{text(locale, "通知与权限", "Notifications and permissions")}</small>
            </>
          )}
        </div>
      </div>
      <p className="wf-stage-note">
        {text(
          locale,
          "系统会缩放或套用形状；识别中心必须在小尺寸下仍然清楚。",
          "The system scales or masks the asset, so its identifying center must remain clear at small sizes.",
        )}
      </p>
    </VisualStage>
  );
}

export function WebAppManifestVisual() {
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const labels = [
    text(locale, "页面关联", "Page links it"),
    text(locale, "读取清单", "Read manifest"),
    text(locale, "安装后启动", "Launch installed app"),
  ];
  return (
    <VisualStage
      label={text(
        locale,
        "Web App Manifest 从文件到安装结果",
        "Web App Manifest from file to installed result",
      )}
      className="wf-stage wf-manifest-stage"
    >
      <SceneControls items={labels} value={step} onChange={setStep} />
      <div className="wf-manifest-evidence">
        <Editor filename={step === 0 ? "index.html" : "manifest.webmanifest"}>
          {step === 0 ? (
            <CodeLine n="1" active>
              &lt;link rel=&quot;manifest&quot; href=&quot;/manifest.webmanifest&quot;&gt;
            </CodeLine>
          ) : (
            <>
              <CodeLine n="1" active={step === 1}>
                {'{ "name": "VibeHub",'}
              </CodeLine>
              <CodeLine n="2">{'  "icons": [{ "src": "/app.png" }],'}</CodeLine>
              <CodeLine n="3" active={step === 2}>
                {'  "start_url": "/learn",'}
              </CodeLine>
              <CodeLine n="4" active={step === 2}>
                {'  "display": "standalone" }'}
              </CodeLine>
            </>
          )}
        </Editor>
        <span className="wf-flow-arrow" aria-hidden="true">
          →
        </span>
        <div className={`wf-install-result step-${step}`}>
          <span className="wf-app-tile">V</span>
          <strong>
            {step < 2
              ? text(locale, "安装 VibeHub", "Install VibeHub")
              : text(locale, "学习路径", "Learning path")}
          </strong>
          <small>
            {step < 2
              ? text(locale, "浏览器安装入口", "Browser install entry")
              : "/learn · standalone"}
          </small>
        </div>
      </div>
      <p className="wf-stage-note">
        {text(
          locale,
          "清单描述安装和启动；它本身不保证离线可用。",
          "The manifest describes installation and launch; it does not guarantee offline use.",
        )}
      </p>
    </VisualStage>
  );
}

export function LogoVisual() {
  const locale = useLocale();
  const [context, setContext] = useState(0);
  const labels = [
    text(locale, "桌面页头", "Desktop header"),
    text(locale, "手机页头", "Mobile header"),
    text(locale, "深色背景", "Dark background"),
  ];
  return (
    <VisualStage
      label={text(
        locale,
        "同一 Logo 母体适配真实使用场景",
        "One logo system adapted to real contexts",
      )}
      className="wf-stage wf-logo-stage"
    >
      <SceneControls items={labels} value={context} onChange={setContext} />
      <div className="wf-logo-evidence">
        <div className="wf-logo-master">
          <span>V</span>
          <b>VibeHub</b>
          <small>{text(locale, "品牌母体", "Brand master")}</small>
        </div>
        <span className="wf-flow-arrow" aria-hidden="true">
          →
        </span>
        <div className={`wf-logo-context context-${context}`}>
          <header>
            <span>V</span>
            {context !== 1 && <b>VibeHub</b>}
            <nav>{text(locale, "学习　搜索　关于", "Learn　Search　About")}</nav>
            <i>☰</i>
          </header>
          <main>
            <strong>{text(locale, "网页开发术语图鉴", "A field guide to web terms")}</strong>
            <p>
              {text(
                locale,
                "核心形状一致，版本按背景和宽度变化。",
                "The core mark stays recognizable while the lockup adapts to width and background.",
              )}
            </p>
          </main>
        </div>
      </div>
    </VisualStage>
  );
}
