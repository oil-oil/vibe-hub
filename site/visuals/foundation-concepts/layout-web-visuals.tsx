"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ProductCard, t, type VisualProps } from "./shared";

export function ComponentVisual({ locale, index }: VisualProps) {
  const connected = index > 0;
  const changed = index === 2;
  const action = changed
    ? locale === "en"
      ? "Add to list"
      : "加入清单"
    : locale === "en"
      ? "Save"
      : "收藏";
  return (
    <div className={`component-workbench state-${index}`}>
      {connected && (
        <div
          className="component-source"
          aria-label={locale === "en" ? "Shared ProductCard component" : "共享 ProductCard 组件"}
        >
          <span>ProductCard</span>
          <code>{`action="${action}"`}</code>
        </div>
      )}
      <div className="component-pages">
        <section>
          <header>
            <strong>{locale === "en" ? "Home" : "首页"}</strong>
            <span>
              {connected ? "<ProductCard />" : locale === "en" ? "Copied markup" : "复制的结构"}
            </span>
          </header>
          <ProductCard locale={locale} changed={changed} />
        </section>
        <section>
          <header>
            <strong>{locale === "en" ? "Search results" : "搜索结果"}</strong>
            <span>
              {connected ? "<ProductCard />" : locale === "en" ? "Copied markup" : "复制的结构"}
            </span>
          </header>
          <ProductCard locale={locale} changed={changed} />
        </section>
      </div>
      <p className="visual-outcome">
        {index === 0
          ? locale === "en"
            ? "The same card is maintained twice."
            : "同一种卡片正在被维护两次。"
          : index === 1
            ? locale === "en"
              ? "Both pages now render the same component."
              : "两个页面现在都使用同一个组件。"
            : locale === "en"
              ? "One component change reached both pages."
              : "组件改一次，两个页面一起更新。"}
      </p>
    </div>
  );
}

export function StateVisual({ locale, index }: VisualProps) {
  const state = [
    { status: ["尚未提交", "Not submitted"], button: ["保存昵称", "Save nickname"], tone: "idle" },
    {
      status: ["请求发送中…", "Request in progress…"],
      button: ["保存中…", "Saving…"],
      tone: "pending",
    },
    {
      status: ["已保存到服务器", "Saved on the server"],
      button: ["已保存", "Saved"],
      tone: "success",
    },
    {
      status: ["网络中断，内容仍保留", "Network failed; input kept"],
      button: ["重新保存", "Try again"],
      tone: "error",
    },
  ][index]!;
  return (
    <div className={`state-form-crop ${state.tone}`}>
      <header>
        <strong>{locale === "en" ? "Profile" : "个人资料"}</strong>
        <span>{t(state.status, locale)}</span>
      </header>
      <label htmlFor="state-nickname">{locale === "en" ? "Nickname" : "昵称"}</label>
      <div className="state-form-row">
        <input id="state-nickname" value={locale === "en" ? "Lin" : "小林"} readOnly />
        <button type="button" disabled={index === 1}>
          {t(state.button, locale)}
        </button>
      </div>
      <div className="state-request-line">
        <i aria-hidden="true"></i>
        <span>
          {index === 0
            ? locale === "en"
              ? "Saving starts after the click"
              : "点击后开始保存"
            : t(state.status, locale)}
        </span>
      </div>
    </div>
  );
}

export function PortVisual({ locale, index }: VisualProps) {
  const services = [
    {
      port: "3000",
      name: ["网页开发服务", "Web dev server"],
      detail: ["返回页面", "Returns the page"],
    },
    {
      port: "8080",
      name: ["本地 API", "Local API"],
      detail: ["处理 /api 请求", "Handles /api requests"],
    },
    {
      port: "5432",
      name: ["PostgreSQL", "PostgreSQL"],
      detail: ["只接收应用连接", "Accepts app connections"],
    },
  ];
  const selected = services[index]!;
  return (
    <div className="port-machine">
      <div className="port-address">
        <span aria-hidden="true">● ● ●</span>
        <code>
          localhost:{selected.port}
          {index === 1 ? "/api/projects" : ""}
        </code>
      </div>
      <div className="port-host">
        <aside>
          <strong>{locale === "en" ? "This computer" : "当前电脑"}</strong>
          <code>localhost</code>
        </aside>
        <div className="port-socket-rail" aria-hidden="true">
          <i></i>
        </div>
        <div className="port-processes">
          {services.map((service, serviceIndex) => (
            <div className={serviceIndex === index ? "active" : ""} key={service.port}>
              <code>:{service.port}</code>
              <strong>{t(service.name, locale)}</strong>
              <span>{t(service.detail, locale)}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="visual-outcome">
        {locale === "en"
          ? `Port ${selected.port} selects ${t(selected.name, locale)}.`
          : `端口 ${selected.port} 把请求送到「${t(selected.name, locale)}」。`}
      </p>
    </div>
  );
}

export function BoxModelVisual({ locale, index }: VisualProps) {
  const borderBox = index === 1;
  return (
    <div className={`box-measure-workbench ${borderBox ? "border-box-mode" : "content-box-mode"}`}>
      <div className="box-css-line">
        <code>box-sizing: {borderBox ? "border-box" : "content-box"};</code>
        <code>width: 320px;</code>
      </div>
      <div className="box-ruler">
        <span>0</span>
        <i></i>
        <strong>{borderBox ? "320px" : "370px"}</strong>
      </div>
      <div className="box-measured-card">
        <div className="measure-margin">
          <div className="measure-border">
            <div className="measure-padding">
              <div className="measure-content">
                {borderBox
                  ? locale === "en"
                    ? "Content 270"
                    : "内容 270"
                  : locale === "en"
                    ? "Content 320"
                    : "内容 320"}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="box-equation">
        {borderBox ? (
          <>
            <strong>320px</strong>
            <span>
              {locale === "en"
                ? "already includes padding and border"
                : "已经包含 padding 和 border"}
            </span>
          </>
        ) : (
          <>
            <span>320 + 24×2 + 1×2</span>
            <strong>= 370px</strong>
          </>
        )}
      </div>
    </div>
  );
}

export function OverflowVisual({ locale, index }: VisualProps) {
  const mode = ["visible", "hidden", "auto"][index] ?? "visible";
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scrollAreaRef.current) return;
    scrollAreaRef.current.scrollTop = mode === "auto" ? scrollAreaRef.current.scrollHeight : 0;
  }, [mode]);

  return (
    <div className={`overflow-card-demo mode-${mode}`}>
      <div className="overflow-card-window">
        <header>
          <strong>{locale === "en" ? "Video result" : "视频生成结果"}</strong>
          <code>height: 250px · overflow-y: {mode}</code>
        </header>
        <div className="overflow-card-scroll-area" ref={scrollAreaRef}>
          <div className="overflow-card-content">
            <small>{locale === "en" ? "READY TO EXPORT" : "可以导出"}</small>
            <h3>{locale === "en" ? "Weekend travel video" : "周末旅行短片"}</h3>
            <div>
              <span>✓</span>
              <p>
                <strong>{locale === "en" ? "Captions generated" : "字幕已经生成"}</strong>
                <small>
                  {locale === "en" ? "32 lines matched to speech" : "32 句字幕已匹配语音"}
                </small>
              </p>
            </div>
            <div>
              <span>✓</span>
              <p>
                <strong>{locale === "en" ? "Cover selected" : "封面已经选好"}</strong>
                <small>{locale === "en" ? "Title remains readable" : "标题在封面上清楚可读"}</small>
              </p>
            </div>
            <div>
              <span>✓</span>
              <p>
                <strong>{locale === "en" ? "Export quality" : "导出画质"}</strong>
                <small>1080p · MP4</small>
              </p>
            </div>
            <button type="button">{locale === "en" ? "Download video" : "下载完整视频"}</button>
          </div>
        </div>
        <span className="overflow-card-boundary">
          {locale === "en" ? "Card bottom" : "卡片底边"}
        </span>
      </div>
      <p className="visual-outcome">
        {mode === "visible"
          ? locale === "en"
            ? "The download button spills past the card bottom."
            : "下载按钮越过了卡片底边。"
          : mode === "hidden"
            ? locale === "en"
              ? "The card clips the bottom content, so the action disappears."
              : "卡片裁掉了底部内容，操作按钮也消失了。"
            : locale === "en"
              ? "The same bounded card can scroll to the full action."
              : "同一张限高卡片可以滚动到底部操作。"}
      </p>
    </div>
  );
}

export function CorsVisual({ locale, index }: VisualProps) {
  const blocked = index === 1;
  const allowed = index === 2;
  return (
    <div className={`cors-browser ${blocked ? "blocked" : ""}${allowed ? " allowed" : ""}`}>
      <header>
        <span aria-hidden="true">● ● ●</span>
        <code>http://localhost:3000</code>
      </header>
      <div className="cors-network-row">
        <div>
          <small>Origin</small>
          <strong>localhost:3000</strong>
        </div>
        <span aria-hidden="true">→</span>
        <div>
          <small>GET</small>
          <strong>localhost:8080/api</strong>
        </div>
        <b>{locale === "en" ? "200 API reached" : "200 · API 已收到"}</b>
      </div>
      <div className="cors-response">
        <section>
          <strong>{locale === "en" ? "Response headers" : "响应头"}</strong>
          <code>Content-Type: application/json</code>
          {allowed ? (
            <code className="cors-highlight">
              Access-Control-Allow-Origin: http://localhost:3000
            </code>
          ) : (
            <code className={blocked ? "cors-missing" : ""}>
              {blocked ? "Access-Control-Allow-Origin: —" : "Waiting for response headers…"}
            </code>
          )}
        </section>
        <aside>
          <small>{locale === "en" ? "Browser script" : "浏览器脚本"}</small>
          <strong>
            {allowed
              ? locale === "en"
                ? "Response readable"
                : "可以读取响应"
              : blocked
                ? locale === "en"
                  ? "Blocked by CORS"
                  : "被 CORS 拦截"
                : locale === "en"
                  ? "Waiting for check"
                  : "等待浏览器检查"}
          </strong>
        </aside>
      </div>
    </div>
  );
}

function Device({
  type,
  title,
  children,
  active = false,
}: {
  type: string;
  title: string;
  children: ReactNode;
  active?: boolean;
}) {
  return (
    <div className={`storage-device-frame ${type}${active ? " active" : ""}`}>
      <header>
        <span>{type === "phone" ? "●" : "● ● ●"}</span>
        <strong>{title}</strong>
      </header>
      <div>{children}</div>
    </div>
  );
}

export function BrowserStorageVisual({ locale, index }: VisualProps) {
  const shared = index === 2;
  return (
    <div className={`storage-scope-board state-${index}`}>
      <Device type="laptop" title={locale === "en" ? "Laptop A" : "电脑 A"} active={index === 0}>
        <p>{locale === "en" ? "Editing draft…" : "正在编辑草稿…"}</p>
        <code>
          localStorage
          <br />
          draft = &quot;{locale === "en" ? "weekend trip" : "周末行程"}&quot;
        </code>
      </Device>
      <div className="storage-server">
        <span>{shared ? "↑" : "×"}</span>
        <strong>{locale === "en" ? "Backend database" : "后端数据库"}</strong>
        <small>
          {shared
            ? locale === "en"
              ? "Submitted content saved"
              : "已保存提交内容"
            : locale === "en"
              ? "No uploaded copy"
              : "没有上传副本"}
        </small>
      </div>
      <Device
        type="phone"
        title={locale === "en" ? "Phone B" : "手机 B"}
        active={index === 1 || shared}
      >
        <p>
          {shared
            ? locale === "en"
              ? "Submitted content"
              : "已提交内容"
            : locale === "en"
              ? "No draft here"
              : "这里没有草稿"}
        </p>
        <code>{shared ? "GET /api/projects/42" : "localStorage = empty"}</code>
      </Device>
      <p className="visual-outcome">
        {index === 0
          ? locale === "en"
            ? "The draft exists inside Laptop A's browser."
            : "草稿只在电脑 A 的浏览器里。"
          : index === 1
            ? locale === "en"
              ? "Another device has different browser storage."
              : "换一台设备，浏览器存储也换了一份。"
            : locale === "en"
              ? "The app uploaded submitted content; the phone reads it from the server."
              : "应用上传已提交内容后，手机才能从服务器读取。"}
      </p>
    </div>
  );
}

export function SeoVisual({ locale, index }: VisualProps) {
  return (
    <div className={`seo-workbench state-${index}`}>
      <article className="seo-article">
        <header>
          <span>VibeHub Help</span>
          <code>/help/refunds</code>
        </header>
        <h3>{locale === "en" ? "How refunds work" : "退款流程怎么走"}</h3>
        <p>
          {locale === "en"
            ? "Check eligibility, submit the request, and follow its status."
            : "先确认是否符合条件，再提交申请并查看处理进度。"}
        </p>
        <a>{locale === "en" ? "Linked from Help Center" : "帮助中心可以点进来"}</a>
      </article>
      <div className="seo-search-surface">
        {index === 0 && (
          <>
            <strong>
              {locale === "en" ? "Crawler can reach this URL" : "抓取程序可以到达这个 URL"}
            </strong>
            <code>200 · indexable page</code>
            <span>{locale === "en" ? "Discoverable ≠ indexed" : "可发现不等于已收录"}</span>
          </>
        )}
        {index === 1 && (
          <>
            <strong>{locale === "en" ? "Indexing: possible" : "收录状态：可能"}</strong>
            <div className="seo-index-meter">
              <i></i>
            </div>
            <span>
              {locale === "en"
                ? "Search systems still decide whether to index it."
                : "是否进入索引，仍由搜索系统判断。"}
            </span>
          </>
        )}
        {index === 2 && (
          <div className="seo-result">
            <small>{locale === "en" ? "Search: refund status" : "搜索：退款进度"}</small>
            <a>
              {locale === "en"
                ? "How refunds work · VibeHub Help"
                : "退款流程怎么走 · VibeHub 帮助中心"}
            </a>
            <code>vibehub.example/help/refunds</code>
            <p>
              {locale === "en"
                ? "Check eligibility, submit a refund request…"
                : "确认条件、提交退款申请并查看处理进度……"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function RedirectVisual({ locale, index }: VisualProps) {
  const final = index === 2;
  return (
    <div className={`redirect-browser state-${index}`}>
      <header>
        <span aria-hidden="true">● ● ●</span>
        <code>example.com/{final ? "pricing" : "old-pricing"}</code>
      </header>
      <main>
        <div className="redirect-page">
          {final ? (
            <>
              <small>{locale === "en" ? "NEW PAGE" : "新页面"}</small>
              <h3>{locale === "en" ? "Plans and pricing" : "套餐与价格"}</h3>
            </>
          ) : (
            <>
              <small>{locale === "en" ? "REQUESTING" : "正在请求"}</small>
              <h3>/old-pricing</h3>
            </>
          )}
        </div>
        <div className="redirect-network">
          <div className={index >= 0 ? "active" : ""}>
            <span>GET</span>
            <code>/old-pricing</code>
            <strong>{index === 0 ? "pending" : "301"}</strong>
          </div>
          {index >= 1 && (
            <div className="location-row">
              <span>Location</span>
              <code>/pricing</code>
              <strong>→</strong>
            </div>
          )}
          {index >= 2 && (
            <div className="active success">
              <span>GET</span>
              <code>/pricing</code>
              <strong>200</strong>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
