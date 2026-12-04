"use client";

import { useState } from "react";
import { SceneControls, VisualChoices, VisualStage } from "../shared-runtime";
import { text, useLocale } from "./shared";

const DEP_FILE_TREE: readonly { name: string; kind: "file" | "folder" | "dep" }[] = [
  { name: "package.json", kind: "file" },
  { name: "src/", kind: "folder" },
  { name: "node_modules/", kind: "dep" },
];

export function DependencyVisual() {
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const labels = [
    text(locale, "刚克隆完", "Just cloned"),
    text(locale, "安装依赖", "Install dependencies"),
    text(locale, "启动项目", "Start the project"),
  ];
  return (
    <VisualStage
      label={text(
        locale,
        "依赖在安装这一步才进入项目",
        "Dependencies enter the project at the install step",
      )}
      className="wf-stage wf-dep-stage"
    >
      <SceneControls items={labels} value={step} onChange={setStep} />
      <div className="wf-dep-window">
        <div className={`wf-dep-tree step-${step}`}>
          <div className="wf-dep-tree-head">
            <b>my-first-page/</b>
            <span>
              {step === 0
                ? text(locale, "还没有 node_modules", "No node_modules yet")
                : step === 1
                  ? text(locale, "正在下载依赖", "Downloading dependencies")
                  : text(locale, "依赖已就绪", "Dependencies ready")}
            </span>
          </div>
          <div className="wf-dep-tree-body">
            {DEP_FILE_TREE.map((entry) => (
              <div
                className={`wf-dep-tree-row ${entry.kind}${
                  entry.kind === "dep" && step >= 1 ? " on" : ""
                }`}
                key={entry.name}
              >
                <i aria-hidden="true"></i>
                <code>{entry.name}</code>
                {entry.kind === "dep" ? (
                  <small>
                    {step >= 1
                      ? text(locale, "清单中声明的依赖已安装", "Declared dependencies installed")
                      : text(locale, "不存在", "Does not exist")}
                  </small>
                ) : entry.kind === "file" ? (
                  <small>
                    {text(locale, "记录需要哪些依赖", "Records which packages are needed")}
                  </small>
                ) : null}
              </div>
            ))}
          </div>
        </div>
        <div className="wf-dep-terminal">
          <div className="wf-dep-terminal-head">
            <i></i>
            <i></i>
            <i></i>
            <b>Terminal</b>
          </div>
          <pre>
            {step === 0
              ? text(
                  locale,
                  "$ npm start\nError: Cannot find module 'react'\n依赖还没安装",
                  "$ npm start\nError: Cannot find module 'react'\nDependencies are not installed yet",
                )
              : step === 1
                ? text(
                    locale,
                    "$ npm install\n✓ 安装命令完成（示例输出）",
                    "$ npm install\n✓ Install command completed (example output)",
                  )
                : text(
                    locale,
                    "$ npm start\n> my-first-page dev\nready on http://localhost:3000",
                    "$ npm start\n> my-first-page dev\nready on http://localhost:3000",
                  )}
          </pre>
          <small>
            {step === 0
              ? text(
                  locale,
                  "清单在，依赖本体不在：先安装再启动",
                  "The list is there but not the packages: install before starting",
                )
              : step === 1
                ? text(
                    locale,
                    "安装把清单里的包下载进 node_modules",
                    "Install downloads the listed packages into node_modules",
                  )
                : text(
                    locale,
                    "依赖就绪后，启动命令才能找到这些模块",
                    "With dependencies ready, the start command can find the modules",
                  )}
          </small>
        </div>
      </div>
      <p className="wf-stage-note">
        {text(
          locale,
          "模块找不到时先分清：没装依赖、版本不匹配、还是代码引用写错——三步的报错信息各不相同。",
          "For a missing module, separate three causes: never installed, version mismatch, or a wrong import path—each reports differently.",
        )}
      </p>
    </VisualStage>
  );
}

const SEMVER_SEGMENTS = [
  {
    key: "patch",
    change: 1,
    label_zh: "修订号 +1",
    label_en: "Patch +1",
    compat_zh: "兼容修复",
    compat_en: "Compatible fix",
    tone: "ok",
    meaning_zh: "稳定 API 下，修订号承诺兼容修复；仍需查看发布说明并按项目流程验收。",
    meaning_en:
      "For a stable API, a patch promises a compatible fix. Check release notes and verify per the project process.",
  },
  {
    key: "minor",
    change: 10,
    label_zh: "次版本 +1",
    label_en: "Minor +1",
    compat_zh: "兼容新增",
    compat_en: "Compatible addition",
    tone: "mid",
    meaning_zh: "稳定 API 下，次版本承诺兼容新增；检查新功能是否影响当前项目。",
    meaning_en:
      "For a stable API, a minor release promises compatible additions; check whether new features affect your project.",
  },
  {
    key: "major",
    change: 100,
    label_zh: "主版本 +1",
    label_en: "Major +1",
    compat_zh: "不兼容变化",
    compat_en: "Incompatible change",
    tone: "high",
    meaning_zh: "稳定 API 下，主版本信号表示不兼容变化；先看迁移说明，再按项目场景验收。",
    meaning_en:
      "For a stable API, a major release signals incompatible changes. Read migration notes and verify your project flows.",
  },
];

export function SemanticVersioningVisual() {
  const locale = useLocale();
  const [segment, setSegment] = useState(0);
  const current = SEMVER_SEGMENTS[segment]!;
  const before = "1.2.3";
  const after = current.key === "patch" ? "1.2.4" : current.key === "minor" ? "1.3.0" : "2.0.0";
  return (
    <VisualStage
      label={text(
        locale,
        "假设项目遵守 SemVer，各段变化表达不同兼容承诺",
        "Assuming the project follows SemVer, each segment signals a compatibility promise",
      )}
      className="wf-stage wf-semver-stage"
    >
      <VisualChoices
        items={SEMVER_SEGMENTS.map((item) => text(locale, item.label_zh, item.label_en))}
        index={segment}
        onSelect={setSegment}
        label={text(locale, "选择要变化的一段", "Choose a segment to change")}
      />
      <div className="wf-semver-window">
        <div className="wf-semver-manifest">
          <div className="wf-semver-manifest-head">
            <b>{text(locale, "版本示例", "Version example")}</b>
          </div>
          <pre>{`{\n  "dependencies": {\n    "sample-lib": "${before}"\n  }\n}`}</pre>
          <small>
            {text(
              locale,
              "示例版本号只说明 SemVer 承诺；范围符号由包管理器规则另行解释。",
              "These example versions illustrate SemVer promises; range symbols are interpreted separately by the package manager.",
            )}
          </small>
        </div>
        <div className="wf-semver-change">
          <div className="wf-semver-nums">
            <span className="before">{before}</span>
            <i aria-hidden="true">→</i>
            <span className={`after tone-${current.tone}`}>{after}</span>
          </div>
          <div className={`wf-semver-risk tone-${current.tone}`}>
            <strong>{text(locale, current.compat_zh, current.compat_en)}</strong>
            <p>{text(locale, current.meaning_zh, current.meaning_en)}</p>
          </div>
        </div>
      </div>
      <p className="wf-stage-note">
        {text(
          locale,
          "这些是遵守 SemVer 的稳定公开 API 承诺；实际升级还要查具体项目的发布说明与验收结果。",
          "These are SemVer promises for stable public APIs; check the project's release notes and acceptance results before upgrading.",
        )}
      </p>
    </VisualStage>
  );
}

/* ---- IP 地址：三类地址的可达范围 ---- */

export function IpAddressVisual() {
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const cases = [
    {
      url: "localhost:3000",
      label: text(locale, "本机回环地址", "Loopback address"),
      reach: text(locale, "指向发起请求的设备自己", "Points to the device making the request"),
      tone: "local",
      relationshipTitle: text(locale, "电脑上的开发服务", "Dev service on the computer"),
      service: text(locale, "服务电脑 · 192.168.1.20:3000", "Service computer · 192.168.1.20:3000"),
      paths: [
        {
          id: "computer",
          from: text(locale, "电脑浏览器", "Computer browser"),
          to: text(
            locale,
            "localhost:3000 → 电脑自己的回环接口",
            "localhost:3000 → the computer's own loopback interface",
          ),
          result: text(
            locale,
            "可打开：本例开发服务运行在这台电脑",
            "Can open: this example service runs on this computer",
          ),
          status: "is-success",
        },
        {
          id: "phone",
          from: text(locale, "手机浏览器", "Phone browser"),
          to: text(
            locale,
            "localhost:3000 → 手机自己的回环接口",
            "localhost:3000 → the phone's own loopback interface",
          ),
          result: text(
            locale,
            "失败：本例手机没有运行这个开发服务",
            "Fails: this example phone is not running the dev service",
          ),
          status: "is-error",
        },
      ],
      note: text(
        locale,
        "localhost 总是指向发起请求的设备。本例开发服务运行在电脑并监听本机端口；手机没有运行该服务，因此手机的 localhost 连不到电脑。",
        "localhost always points to the device making the request. In this example the dev service runs on the computer and listens on its local port; the phone is not running it, so the phone's localhost cannot reach the computer.",
      ),
    },
    {
      url: "192.168.1.20:3000",
      label: text(locale, "局域网地址", "LAN address"),
      reach: text(
        locale,
        "同一网络中的手机可尝试访问电脑",
        "A phone on the same network can try the computer",
      ),
      tone: "lan",
      relationshipTitle: text(locale, "同一局域网内的访问路径", "Access path within the same LAN"),
      service: text(locale, "服务电脑 · 192.168.1.20:3000", "Service computer · 192.168.1.20:3000"),
      paths: [
        {
          id: "lan-phone",
          from: text(locale, "同一局域网的手机", "Phone on the same LAN"),
          to: text(
            locale,
            "电脑 192.168.1.20:3000 上的开发服务",
            "dev service on computer 192.168.1.20:3000",
          ),
          result: text(
            locale,
            "需确认：服务监听局域网接口，路由可达且防火墙允许",
            "Check that the service listens on a LAN interface, routing works, and the firewall allows access",
          ),
          status: "",
        },
      ],
      note: text(
        locale,
        "本例电脑与手机在同一网络；地址本身不保证连通，还要满足服务监听、路由和防火墙条件。",
        "The computer and phone are on the same network in this example. The address alone does not guarantee access; service listening, routing, and firewall rules also matter.",
      ),
    },
    {
      url: "203.0.113.7",
      label: text(locale, "文档示例地址", "Documentation example address"),
      reach: text(locale, "保留示例，不表示有真实主机", "Reserved example; no real host implied"),
      tone: "public",
      relationshipTitle: text(locale, "公网地址示例", "Public-address example"),
      service: "203.0.113.7",
      paths: [
        {
          id: "documentation-only",
          from: text(locale, "访问方", "Requester"),
          to: text(locale, "文档保留地址 203.0.113.7", "documentation-only address 203.0.113.7"),
          result: text(
            locale,
            "仅作示例：没有真实主机，本例未测试可达性",
            "Example only: no real host is modeled; reachability was not tested",
          ),
          status: "",
        },
      ],
      note: text(
        locale,
        "203.0.113.7 是 RFC 5737 保留的文档示例地址；真实公网服务还需配置路由、监听和访问规则。",
        "203.0.113.7 is reserved for documentation by RFC 5737. A real public service also needs routing, a listening service, and access rules.",
      ),
    },
  ];
  const current = cases[step]!;
  return (
    <VisualStage
      label={text(
        locale,
        "查看访问方如何到达目标设备",
        "See how a requester reaches a target device",
      )}
      className="wf-stage wf-ip-stage"
    >
      <SceneControls items={cases.map((item) => item.url)} value={step} onChange={setStep} />
      <div className="wf-ip-window">
        <div className="wf-ip-browser">
          <div className="wf-ip-url">
            <i></i>
            <span>{current.url}</span>
          </div>
          <div className={`wf-ip-scope tone-${current.tone}`}>
            <strong>{current.label}</strong>
            <span>{current.reach}</span>
          </div>
        </div>
        <div className="wf-ip-verdict">
          <div className="record-content">
            <div className="record-header">
              <strong>{current.relationshipTitle}</strong>
              <span>{current.service}</span>
            </div>
            {current.paths.map((path) => (
              <div key={path.id}>
                <div className="record-row">
                  <span>{path.from} →</span>
                  <strong>{path.to}</strong>
                </div>
                <div className={`record-status ${path.status}`}>{path.result}</div>
              </div>
            ))}
            <p>{current.note}</p>
          </div>
        </div>
      </div>
      <p className="wf-stage-note">
        {text(
          locale,
          "开发服务运行在电脑，局域网地址为 192.168.1.20:3000；更换访问方时，localhost 指向各自发起请求的设备。",
          "The dev service runs on the computer at 192.168.1.20:3000 on the LAN; localhost points to whichever device makes the request.",
        )}
      </p>
    </VisualStage>
  );
}

/* ---- WebSocket：普通请求与长连接对比 ---- */

export function WebSocketVisual() {
  const locale = useLocale();
  const [mode, setMode] = useState(0);
  return (
    <VisualStage
      label={text(
        locale,
        "每秒轮询和 WebSocket 的连接方式对比",
        "Per-second polling versus WebSocket",
      )}
      className="wf-stage wf-ws-stage"
    >
      <SceneControls
        items={[
          text(locale, "每秒轮询", "Per-second polling"),
          text(locale, "WebSocket", "WebSocket"),
        ]}
        value={mode}
        onChange={setMode}
      />
      <div className={`wf-ws-window mode-${mode}`}>
        <div className="wf-ws-side wf-ws-client">
          <b>{text(locale, "你的页面", "Your page")}</b>
        </div>
        <div className="wf-ws-link">
          {mode === 0 ? (
            <>
              <span className="wf-ws-exchange">
                <i>{text(locale, "问", "Ask")}</i>
                <code>{text(locale, "有新消息吗？", "Any new messages?")}</code>
                <i>{text(locale, "答", "Reply")}</i>
                <code>{text(locale, "没有", "No")}</code>
              </span>
              <span className="wf-ws-exchange">
                <i>{text(locale, "问", "Ask")}</i>
                <code>{text(locale, "有新消息吗？", "Any new messages?")}</code>
                <i>{text(locale, "答", "Reply")}</i>
                <code>{text(locale, "有 1 条", "1 new message")}</code>
              </span>
              <span className="wf-ws-note">
                {text(
                  locale,
                  "每次都要重新问；间隔内到达的消息要等下一轮",
                  "Ask again each time; messages arriving within the interval wait for the next round",
                )}
              </span>
            </>
          ) : (
            <>
              <span className="wf-ws-open">
                <i></i>
                {text(locale, "连接保持打开", "Connection stays open")}
              </span>
              <span className="wf-ws-push">
                <code>{text(locale, "服务器推：新消息", "Server pushes: new message")}</code>
              </span>
              <span className="wf-ws-push back">
                <code>
                  {text(locale, "客户端发：我发了条消息", "Client sends: I posted a message")}
                </code>
              </span>
              <span className="wf-ws-note">
                {text(
                  locale,
                  "服务端可主动发消息；连接可用时双方都能发送",
                  "The server can send messages proactively; both sides can send while connected",
                )}
              </span>
            </>
          )}
        </div>
        <div className="wf-ws-side wf-ws-server">
          <b>{text(locale, "服务器", "Server")}</b>
        </div>
      </div>
      <p className="wf-stage-note">
        {mode === 0
          ? text(
              locale,
              "轮询间隔内到达的消息有延迟；间隔越短越费请求。",
              "Messages arriving within the polling interval are delayed; shorter intervals cost more requests.",
            )
          : text(
              locale,
              "断线不会自动恢复：需要自动重连，普通页面读取不必上长连接。",
              "Dropped connections do not recover automatically: auto-reconnect is needed, and ordinary page reads do not need it.",
            )}
      </p>
    </VisualStage>
  );
}

/* ---- 正则表达式：一段正则的通过与拒绝 ---- */
