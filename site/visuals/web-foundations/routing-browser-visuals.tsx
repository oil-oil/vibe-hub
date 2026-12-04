"use client";

import { useState } from "react";
import { BrowserPane, CodeLine, Editor, SceneControls, VisualStage } from "../shared-runtime";
import { text, useLocale } from "./shared";

export function NotFoundVisual() {
  const locale = useLocale();
  const [hasReplacement, setHasReplacement] = useState(0);
  const labels = [
    text(locale, "资源确实不存在", "Resource is missing"),
    text(locale, "内容已有新地址", "Content moved"),
  ];
  return (
    <VisualStage
      label={text(
        locale,
        "错误地址的 404 与重定向判断",
        "Choosing 404 or redirect for an invalid address",
      )}
      className="wf-stage wf-not-found-stage"
    >
      <SceneControls items={labels} value={hasReplacement} onChange={setHasReplacement} />
      <div className="wf-not-found-evidence">
        <div className="wf-address-request">
          <small>{text(locale, "地址栏", "Address bar")}</small>
          <code>example.com/old-guide</code>
        </div>
        <span className="wf-flow-arrow" aria-hidden="true">
          →
        </span>
        <div className={`wf-http-result ${hasReplacement ? "redirected" : "missing"}`}>
          <code>{hasReplacement ? "301 Location: /guide" : "404 Not Found"}</code>
          <strong>
            {hasReplacement
              ? text(locale, "打开新的指南地址", "Open the new guide URL")
              : text(locale, "找不到这个页面", "Page not found")}
          </strong>
          <span>
            {hasReplacement
              ? "200 /guide"
              : text(locale, "返回文章列表　搜索文章", "Back to articles　Search")}
          </span>
        </div>
      </div>
      <p className="wf-stage-note">
        {text(
          locale,
          "没有对应资源才返回真正的 404；已有明确替代页时应把旧地址带过去。",
          "Return a real 404 only when no corresponding resource exists; otherwise send the old URL to its replacement.",
        )}
      </p>
    </VisualStage>
  );
}

export function CacheVisual() {
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const labels = [
    text(locale, "首次请求", "First request"),
    text(locale, "缓存命中", "Cache hit"),
    text(locale, "重新验证", "Revalidate"),
  ];
  return (
    <VisualStage
      label={text(locale, "同一个资源请求经过缓存层", "One resource request through cache layers")}
      className="wf-stage wf-cache-stage"
    >
      <SceneControls items={labels} value={step} onChange={setStep} />
      <div className={`wf-cache-route step-${step}`}>
        <div>
          <small>{text(locale, "浏览器", "Browser")}</small>
          <code>GET /app.css</code>
        </div>
        <span>→</span>
        <div className={step === 1 ? "on" : ""}>
          <small>{text(locale, "缓存副本", "Cached copy")}</small>
          <strong>
            {step === 0
              ? text(locale, "没有副本", "No copy")
              : step === 1
                ? text(locale, "直接返回旧/新副本", "Return stored copy")
                : "ETag: v2"}
          </strong>
        </div>
        <span className={step === 1 ? "muted" : ""}>→</span>
        <div className={step !== 1 ? "on" : ""}>
          <small>{text(locale, "源站", "Origin")}</small>
          <code>
            {step === 2
              ? "304 Not Modified"
              : step === 1
                ? text(locale, "未请求", "Not requested")
                : "200 app.css"}
          </code>
        </div>
      </div>
      <div className="wf-network-proof">
        <b>{text(locale, "Network 证据", "Network evidence")}</b>
        <code>
          {step === 0
            ? "200 · transferred 18 kB"
            : step === 1
              ? "200 · memory cache"
              : "304 · transferred 0.4 kB"}
        </code>
      </div>
    </VisualStage>
  );
}

export function XmlSitemapVisual() {
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const labels = [
    text(locale, "读取文件", "Read file"),
    text(locale, "发现地址", "Discover URLs"),
    text(locale, "请求页面", "Request pages"),
  ];
  return (
    <VisualStage
      label={text(
        locale,
        "XML Sitemap 帮助爬虫发现页面",
        "An XML Sitemap helping a crawler discover pages",
      )}
      className="wf-stage wf-sitemap-stage"
    >
      <SceneControls items={labels} value={step} onChange={setStep} />
      <div className="wf-sitemap-evidence">
        <Editor filename="sitemap.xml">
          <CodeLine n="1" active={step === 0}>
            &lt;url&gt;https://example.com/guides&lt;/url&gt;
          </CodeLine>
          <CodeLine n="2" active={step === 1}>
            &lt;url&gt;https://example.com/guides/cache&lt;/url&gt;
          </CodeLine>
          <CodeLine n="3" error={step === 2}>
            &lt;url&gt;https://example.com/deleted&lt;/url&gt;
          </CodeLine>
        </Editor>
        <span className="wf-flow-arrow" aria-hidden="true">
          →
        </span>
        <div className="wf-crawler-proof">
          <span className="wf-crawler">⌕</span>
          <strong>
            {step === 0
              ? text(locale, "读取 URL 清单", "Read the URL list")
              : step === 1
                ? text(locale, "加入待抓取队列", "Add URLs to crawl queue")
                : text(locale, "逐个请求并看结果", "Request each URL and inspect result")}
          </strong>
          <code>{step < 2 ? "discovered: 3" : "200　200　404"}</code>
        </div>
      </div>
      <p className="wf-stage-note">
        {text(
          locale,
          "文件能帮助发现 URL，但不能把 404 变成可用页面，也不保证收录。",
          "The file can expose URLs, but it cannot turn a 404 into a page or guarantee indexing.",
        )}
      </p>
    </VisualStage>
  );
}

export function RobotsTxtVisual() {
  const locale = useLocale();
  const [pathIndex, setPathIndex] = useState(0);
  const labels = ["/products", "/cart", "/admin"];
  const allowed = pathIndex === 0;
  return (
    <VisualStage
      label={text(locale, "robots.txt 只控制爬虫抓取", "robots.txt controlling crawling only")}
      className="wf-stage wf-robots-stage"
    >
      <SceneControls items={labels} value={pathIndex} onChange={setPathIndex} />
      <div className="wf-robots-evidence">
        <Editor filename="robots.txt">
          <CodeLine n="1">User-agent: *</CodeLine>
          <CodeLine n="2" active={pathIndex === 1}>
            Disallow: /cart
          </CodeLine>
          <CodeLine n="3" active={pathIndex === 2}>
            Disallow: /admin
          </CodeLine>
        </Editor>
        <div className="wf-robots-results">
          <div className={allowed ? "ok" : "blocked"}>
            <small>{text(locale, "搜索爬虫", "Crawler")}</small>
            <strong>
              {allowed
                ? text(locale, "允许抓取", "Allowed to crawl")
                : text(locale, "不抓取", "Do not crawl")}
            </strong>
            <code>{labels[pathIndex]}</code>
          </div>
          <div className="browser">
            <small>{text(locale, "普通浏览器", "User browser")}</small>
            <strong>{text(locale, "仍然可以请求", "Can still request it")}</strong>
            <code>{pathIndex === 2 ? "401 Sign in required" : "200 OK"}</code>
          </div>
        </div>
      </div>
      <p className="wf-stage-note">
        {text(
          locale,
          "Disallow 不是权限控制；私密页面仍要由认证和授权保护。",
          "Disallow is not access control; private pages still need authentication and authorization.",
        )}
      </p>
    </VisualStage>
  );
}

export function CanonicalUrlVisual() {
  const locale = useLocale();
  const [variant, setVariant] = useState(0);
  const urls = [
    "/product/headphones",
    "/product/headphones?ref=ad",
    "/product/headphones?color=black",
  ];
  return (
    <VisualStage
      label={text(
        locale,
        "多个近似 URL 指向一个规范网址",
        "Several similar URLs pointing to one canonical URL",
      )}
      className="wf-stage wf-canonical-stage"
    >
      <SceneControls items={urls} value={variant} onChange={setVariant} />
      <div className="wf-canonical-evidence">
        <div className="wf-current-url">
          <small>{text(locale, "当前地址栏不会跳转", "Current address does not redirect")}</small>
          <code>example.com{urls[variant]}</code>
        </div>
        <span className="wf-flow-arrow" aria-hidden="true">
          →
        </span>
        <Editor filename="&lt;head&gt;">
          <CodeLine n="1" active>
            &lt;link rel=&quot;canonical&quot;
            href=&quot;https://example.com/product/headphones&quot;&gt;
          </CodeLine>
        </Editor>
        <span className="wf-flow-arrow" aria-hidden="true">
          →
        </span>
        <div className="wf-canonical-result">
          <small>{text(locale, "代表版本", "Representative URL")}</small>
          <strong>/product/headphones</strong>
          <span>{text(locale, "搜索规范化提示", "Canonicalization signal")}</span>
        </div>
      </div>
    </VisualStage>
  );
}

export function WebHostingVisual() {
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const labels = [
    text(locale, "只有本地项目", "Local project only"),
    text(locale, "执行一次部署", "Run a deployment"),
    text(locale, "托管持续响应", "Hosting keeps serving"),
  ];
  return (
    <VisualStage
      label={text(
        locale,
        "部署动作与托管环境的时间边界",
        "The time boundary between deployment and hosting",
      )}
      className="wf-stage wf-hosting-stage"
    >
      <SceneControls items={labels} value={step} onChange={setStep} />
      <div className={`wf-hosting-timeline step-${step}`}>
        <div>
          <small>{text(locale, "本地项目", "Local project")}</small>
          <strong>site/</strong>
          <code>localhost:3000</code>
        </div>
        <span>→</span>
        <div className={step === 1 ? "on" : ""}>
          <small>{text(locale, "Deployment · 一次动作", "Deployment · one action")}</small>
          <strong>{step === 0 ? text(locale, "尚未发布", "Not published") : "build-42 ✓"}</strong>
        </div>
        <span>→</span>
        <div className={step === 2 ? "on" : ""}>
          <small>{text(locale, "Hosting · 持续环境", "Hosting · ongoing environment")}</small>
          <strong>
            {step === 2 ? "GET / → 200" : text(locale, "等待版本", "Waiting for a version")}
          </strong>
          <code>example.com</code>
        </div>
      </div>
      <p className="wf-stage-note">
        {text(
          locale,
          "部署把一个版本送进去；托管环境在之后继续接收用户请求。",
          "Deployment sends a version there; the hosting environment keeps serving user requests afterward.",
        )}
      </p>
    </VisualStage>
  );
}

export function CssVisual() {
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const labels = [
    text(locale, "基础规则", "Base rule"),
    text(locale, "发生覆盖", "Overridden"),
    text(locale, "修正规则", "Fix the rule"),
  ];
  const finalColor = step === 1 ? "gray" : "brand";
  return (
    <VisualStage
      label={text(
        locale,
        "CSS 规则决定按钮的最终外观",
        "CSS rules deciding a button's final appearance",
      )}
      className="wf-stage wf-css-stage"
    >
      <SceneControls items={labels} value={step} onChange={setStep} />
      <div className="wf-css-evidence">
        <Editor filename="button.css">
          <CodeLine n="1" active={step === 0} error={step === 1}>
            .primary {"{ background: #4338ca; }"}
          </CodeLine>
          <CodeLine n="2" active={step === 1}>
            .toolbar button {"{ background: #767676; }"}
          </CodeLine>
          <CodeLine n="3" active={step === 2}>
            .toolbar .primary {"{ background: #4338ca; }"}
          </CodeLine>
        </Editor>
        <div className="wf-computed-style">
          <small>Computed</small>
          <code>background: {finalColor === "brand" ? "#4338ca" : "#767676"}</code>
          <span>
            {step === 1
              ? text(locale, "第 1 条被覆盖", "Rule 1 is overridden")
              : text(locale, "最终值来自主按钮规则", "Final value comes from the primary rule")}
          </span>
        </div>
        <BrowserPane>
          <div className="wf-button-preview">
            <button className={finalColor} type="button" aria-disabled="true" tabIndex={-1}>
              {text(locale, "保存修改", "Save changes")}
            </button>
            <small>{text(locale, "点击行为没有改变", "Click behavior is unchanged")}</small>
          </div>
        </BrowserPane>
      </div>
    </VisualStage>
  );
}

export function DomVisual() {
  const locale = useLocale();
  const [added, setAdded] = useState(0);
  const labels = [
    text(locale, "初始文档", "Initial document"),
    text(locale, "脚本插入节点", "Script inserts a node"),
  ];
  return (
    <VisualStage
      label={text(
        locale,
        "HTML 被解析并在运行时更新为 DOM 树",
        "HTML parsed and updated as a runtime DOM tree",
      )}
      className="wf-stage wf-dom-stage"
    >
      <SceneControls items={labels} value={added} onChange={setAdded} />
      <div className="wf-dom-evidence">
        <Editor filename="index.html">
          <CodeLine n="1">&lt;ul id=&quot;tasks&quot;&gt;</CodeLine>
          <CodeLine n="2">
            　&lt;li&gt;{text(locale, "写周报", "Write weekly report")}&lt;/li&gt;
          </CodeLine>
          <CodeLine n="3">&lt;/ul&gt;</CodeLine>
        </Editor>
        <div className="wf-dom-tree">
          <small>{text(locale, "运行时 DOM", "Runtime DOM")}</small>
          <span>ul#tasks</span>
          <i>└─ li “{text(locale, "写周报", "Write weekly report")}”</i>
          {added === 1 && (
            <i className="new">└─ li “{text(locale, "整理发票", "Sort receipts")}”</i>
          )}
        </div>
        <BrowserPane>
          <div className="wf-task-preview">
            <strong>{text(locale, "任务", "Tasks")}</strong>
            <span>• {text(locale, "写周报", "Write weekly report")}</span>
            {added === 1 && (
              <span className="new">• {text(locale, "整理发票", "Sort receipts")}</span>
            )}
          </div>
        </BrowserPane>
      </div>
      <p className="wf-stage-note">
        {text(
          locale,
          "DOM 里新增节点会改变当前页面，但刷新后是否保留取决于有没有真正保存数据。",
          "Adding a DOM node changes the current page, but surviving refresh depends on real persistence.",
        )}
      </p>
    </VisualStage>
  );
}

export function BrowserDevtoolsVisual() {
  const locale = useLocale();
  const [panel, setPanel] = useState(0);
  const labels = ["Elements", "Console", "Network", "Storage"];
  return (
    <VisualStage
      label={text(
        locale,
        "根据问题选择浏览器开发者工具面板",
        "Choosing a browser developer-tools panel by evidence type",
      )}
      className="wf-stage wf-devtools-stage"
    >
      <SceneControls items={labels} value={panel} onChange={setPanel} />
      <div className="wf-devtools-window">
        <div className="wf-devtools-page">
          <strong>{text(locale, "保存个人资料", "Save profile")}</strong>
          <input
            value={text(locale, "小林", "Alex")}
            aria-label={text(locale, "姓名", "Name")}
            readOnly
          />
          <button type="button" aria-disabled="true" tabIndex={-1}>
            {text(locale, "保存", "Save")}
          </button>
          <small>
            {panel === 2
              ? text(locale, "页面提示：保存失败", "Page message: Save failed")
              : text(locale, "当前页面", "Current page")}
          </small>
        </div>
        <div className={`wf-devtools-panel panel-${panel}`}>
          <div>
            {labels.map((label, index) => (
              <span className={index === panel ? "on" : ""} key={label}>
                {label}
              </span>
            ))}
          </div>
          {panel === 0 && (
            <pre>{`<button class="primary">${text(locale, "保存", "Save")}</button>\n.primary { background: #4338ca; }`}</pre>
          )}
          {panel === 1 && (
            <pre>{"TypeError: profile is undefined\n    at saveProfile (profile.js:24)"}</pre>
          )}
          {panel === 2 && (
            <pre>{'POST /api/profile　400\nResponse: { "error": "name is required" }'}</pre>
          )}
          {panel === 3 && (
            <pre>{"Cookies\n  session　••••••　HttpOnly\nLocal Storage\n  theme　dark"}</pre>
          )}
        </div>
      </div>
      <p className="wf-stage-note">
        {text(
          locale,
          "工具只提供证据：结构和样式看 Elements，脚本错误看 Console，请求结果看 Network，浏览器数据看 Storage。",
          "The tools expose evidence: Elements for structure and styles, Console for script errors, Network for requests, and Storage for browser data.",
        )}
      </p>
    </VisualStage>
  );
}

export function CookieVisual() {
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const labels = [
    text(locale, "服务器设置", "Server sets it"),
    text(locale, "浏览器保存", "Browser stores it"),
    text(locale, "后续请求携带", "Next request sends it"),
  ];
  return (
    <VisualStage
      label={text(
        locale,
        "Cookie 在响应、浏览器和后续请求之间往返",
        "A cookie moving from response to browser to the next request",
      )}
      className="wf-stage wf-cookie-stage"
    >
      <SceneControls items={labels} value={step} onChange={setStep} />
      <div className={`wf-cookie-flow step-${step}`}>
        <div className={step === 0 ? "on" : ""}>
          <small>{text(locale, "登录响应", "Login response")}</small>
          <code>
            Set-Cookie: session=•••;
            <br />
            HttpOnly; Secure
          </code>
        </div>
        <span>→</span>
        <div className={step === 1 ? "on" : ""}>
          <small>{text(locale, "浏览器 Cookie 记录", "Browser cookie record")}</small>
          <strong>example.com</strong>
          <code>session　HttpOnly ✓</code>
        </div>
        <span>→</span>
        <div className={step === 2 ? "on" : ""}>
          <small>{text(locale, "下一次请求", "Next request")}</small>
          <code>
            GET /profile
            <br />
            Cookie: session=•••
          </code>
        </div>
      </div>
      <div className="wf-cookie-result">
        <strong>
          {step === 2
            ? text(
                locale,
                "服务器识别会话并返回当前用户",
                "The server recognizes the session and returns the current user",
              )
            : text(
                locale,
                "Cookie 还没有完成一轮往返",
                "The cookie has not completed a round trip yet",
              )}
        </strong>
        <small>
          {text(
            locale,
            "Cookie 不是数据库，也不替代后端权限判断。",
            "A cookie is not a database and does not replace server-side authorization.",
          )}
        </small>
      </div>
    </VisualStage>
  );
}
