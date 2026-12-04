"use client";

import { useState } from "react";
import { SceneControls, VisualStage } from "../shared-runtime";
import { text, useLocale, type Locale } from "./shared";

type StatusScenario = {
  url: string;
  method: string;
  path: string;
  code: number;
  tone: "ok" | "miss" | "err" | "auth";
  meaning: string;
  meaning_en: string;
  side: string;
  side_en: string;
  action: string;
  action_en: string;
};

function statusScenarios(locale: Locale): StatusScenario[] {
  return [
    {
      url: "example.com/old-page",
      method: "GET",
      path: "/old-page",
      code: 404,
      tone: "miss",
      meaning: text(locale, "服务器没有这个资源", "The server has no such resource"),
      meaning_en: "The server has no such resource",
      side: text(locale, "前端或部署", "Frontend or deployment"),
      side_en: "Frontend or deployment",
      action: text(
        locale,
        "先检查地址是否写错，以及这个页面是否真的部署上去了",
        "First check whether the address is wrong and whether the page was actually deployed",
      ),
      action_en:
        "First check whether the address is wrong and whether the page was actually deployed",
    },
    {
      url: "example.com/save",
      method: "POST",
      path: "/save",
      code: 500,
      tone: "err",
      meaning: text(locale, "服务器处理请求时自己出错", "The server failed while handling it"),
      meaning_en: "The server failed while handling it",
      side: text(locale, "服务器", "Server"),
      side_en: "Server",
      action: text(
        locale,
        "去服务端日志查这次请求，前端提示文字不能替代状态码",
        "Check server logs for this request; the page message cannot replace the status code",
      ),
      action_en:
        "Check server logs for this request; the page message cannot replace the status code",
    },
    {
      url: "example.com/dashboard",
      method: "GET",
      path: "/dashboard",
      code: 401,
      tone: "auth",
      meaning: text(locale, "身份没有被接受", "The identity was not accepted"),
      meaning_en: "The identity was not accepted",
      side: text(locale, "身份或密钥", "Identity or key"),
      side_en: "Identity or key",
      action: text(
        locale,
        "检查是否已登录、密钥是否失效，而不是先改页面代码",
        "Check the sign-in state and whether the key expired, before touching page code",
      ),
      action_en: "Check the sign-in state and whether the key expired, before touching page code",
    },
    {
      url: "example.com/home",
      method: "GET",
      path: "/home",
      code: 200,
      tone: "ok",
      meaning: text(locale, "这次请求成功了", "This request succeeded"),
      meaning_en: "This request succeeded",
      side: text(locale, "请求本身", "The request itself"),
      side_en: "The request itself",
      action: text(
        locale,
        "200 只说明请求被正常处理，业务结果仍要按页面实际变化验收",
        "200 only means the request was handled; business results still need on-page verification",
      ),
      action_en:
        "200 only means the request was handled; business results still need on-page verification",
    },
  ];
}

export function HttpStatusCodeVisual() {
  const locale = useLocale();
  const scenarios = statusScenarios(locale);
  const [step, setStep] = useState(1);
  const current = scenarios[step]!;
  return (
    <VisualStage
      label={text(
        locale,
        "四种常见状态码指出该检查哪一侧",
        "Four common status codes point to which side to check",
      )}
      className="wf-stage wf-http-status-stage"
    >
      <SceneControls
        items={scenarios.map((item) => `${item.code}`)}
        value={step}
        onChange={setStep}
        label={text(locale, "切换状态码场景", "Switch status-code scenario")}
      />
      <div className="wf-http-status-window">
        <div className="wf-http-status-browser">
          <div className="wf-http-status-url">
            <i></i>
            <span>{current.url}</span>
          </div>
          <div className="wf-http-status-rows">
            {scenarios.map((item, index) => (
              <div
                className={`wf-http-status-row tone-${item.tone}${index === step ? " on" : ""}`}
                key={item.code}
              >
                <span className="wf-http-status-method">{item.method}</span>
                <code>{item.path}</code>
                <b>{item.code}</b>
                <small>{item.meaning}</small>
              </div>
            ))}
          </div>
        </div>
        <div className={`wf-http-status-verdict tone-${current.tone}`}>
          <div className="wf-http-status-verdict-head">
            <strong>
              {current.code} · {current.meaning}
            </strong>
            <span>{current.side}</span>
          </div>
          <p>{current.action}</p>
        </div>
      </div>
      <p className="wf-stage-note">
        {text(
          locale,
          "用上方按钮切换状态码场景；首位数字先分大类（2xx 成功、3xx 重定向、4xx 客户端问题、5xx 服务端错误），具体数字再缩小原因范围。",
          "Use the buttons above to switch status-code scenarios. The first digit groups the outcome (2xx success, 3xx redirect, 4xx client error, 5xx server error); the exact number narrows the cause.",
        )}
      </p>
    </VisualStage>
  );
}

type StackFrame = {
  readonly label: string;
  readonly label_en: string;
  readonly own: boolean;
  readonly codeLine: number;
  readonly note: string;
  readonly note_en: string;
};

const STACK_CODE_LINES: readonly { n: number; text: string }[] = [
  { n: 4, text: "function handleSave(request) {" },
  { n: 5, text: "  const items = loadRows(request.file);" },
  { n: 6, text: "  return items.map((row) => row.total);" },
  { n: 7, text: "}" },
  { n: 22, text: "function loadRows(file) {" },
  { n: 23, text: "  const items = readFile(file);" },
  { n: 24, text: "  return items.map((row) => row);" },
  { n: 25, text: "}" },
];

export function StackTraceVisual() {
  const locale = useLocale();
  const frames: readonly StackFrame[] = [
    {
      label: "at loadRows (save.js:24:21)",
      label_en: "at loadRows (save.js:24:21)",
      own: true,
      codeLine: 24,
      note: text(
        locale,
        "这是你自己的文件：items 是 undefined，第 24 行对它调用了 .map。先在这里找原因。",
        "This is your own file: items is undefined and line 24 calls .map on it. Start here.",
      ),
      note_en:
        "This is your own file: items is undefined and line 24 calls .map on it. Start here.",
    },
    {
      label: "at handleSave (save.js:5:20)",
      label_en: "at handleSave (save.js:5:20)",
      own: true,
      codeLine: 5,
      note: text(
        locale,
        "这是抛错帧的调用者：第 5 行把 request.file 交给 loadRows。继续检查这个输入是否存在，不要只凭栈推断它一定是 undefined。",
        "This is the caller of the throwing frame: line 5 passes request.file to loadRows. Check whether that input exists; the trace alone does not prove it is undefined.",
      ),
      note_en:
        "This is the caller of the throwing frame: line 5 passes request.file to loadRows. Check whether that input exists; the trace alone does not prove it is undefined.",
    },
    {
      label: "at processTicksAndRejections (node:internal/…)",
      label_en: "at processTicksAndRejections (node:internal/…)",
      own: false,
      codeLine: 0,
      note: text(
        locale,
        "Node 自己的内部调用，不是你的文件。整段报错可以一起发给 AI，但排查的起点是自己文件里的帧。",
        "Node's own internals, not your file. You can send the whole trace to AI, but the investigation starts at your own file's frame.",
      ),
      note_en:
        "Node's own internals, not your file. You can send the whole trace to AI, but the investigation starts at your own file's frame.",
    },
  ];
  const [frame, setFrame] = useState(0);
  const current = frames[frame]!;
  return (
    <VisualStage
      label={text(
        locale,
        "点击调用栈的每一帧，看它对应哪一行代码",
        "Click each stack frame to see which code line it points to",
      )}
      className="wf-stage wf-stack-stage"
    >
      <div className="wf-stack-window">
        <div className="wf-stack-terminal">
          <div className="wf-stack-terminal-head">
            <i></i>
            <i></i>
            <i></i>
            <b>Terminal</b>
          </div>
          <pre>
            {text(locale, "$ node save.js", "$ node save.js")}
            {"\n"}
            {text(
              locale,
              "save.js:24\n  return items.map((row) => row);\n                 ^",
              "save.js:24\n  return items.map((row) => row);\n                 ^",
            )}
            {"\n"}
            {text(
              locale,
              "TypeError: Cannot read properties of undefined (reading 'map')",
              "TypeError: Cannot read properties of undefined (reading 'map')",
            )}
          </pre>
          <div
            className="wf-stack-frames"
            role="group"
            aria-label={text(locale, "调用栈", "Call stack")}
          >
            {frames.map((item, index) => (
              <button
                type="button"
                className={`wf-stack-frame${index === frame ? " on" : ""}${item.own ? "" : " external"}`}
                aria-pressed={index === frame}
                key={item.label}
                onClick={() => setFrame(index)}
              >
                <span className="wf-stack-frame-kind">
                  {item.own
                    ? text(locale, "你的文件", "Your file")
                    : text(locale, "运行环境", "Runtime")}
                </span>
                <code>{item.label}</code>
              </button>
            ))}
          </div>
        </div>
        <div className="wf-stack-editor">
          <div className="wf-stack-editor-head">
            <b>save.js</b>
            <span>
              {current.own
                ? text(locale, `第 ${current.codeLine} 行`, `Line ${current.codeLine}`)
                : text(locale, "不属于你的文件", "Not your file")}
            </span>
          </div>
          <div className="wf-stack-code">
            {STACK_CODE_LINES.map((line) => (
              <div
                className={`wf-stack-code-line${
                  current.own && line.n === current.codeLine ? " on" : ""
                }`}
                key={line.n}
              >
                <i>{line.n}</i>
                <code>{line.text}</code>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="wf-stack-verdict">{current.note}</p>
      <p className="wf-stage-note">
        {text(
          locale,
          "堆栈通常先列离抛错点最近的函数，再列调用者；先从顶部附近找自己文件的帧。帧给出位置线索，不单独证明根因。",
          "A stack trace usually lists the frame nearest the throw first, followed by its callers. Start near the top and find a frame in your own file; frames locate clues but do not prove the root cause.",
        )}
      </p>
    </VisualStage>
  );
}

export function TimeoutVisual() {
  const locale = useLocale();
  const limits = [3, 10, 30];
  const responseDelay = 12;
  const [limitIndex, setLimitIndex] = useState(0);
  const limit = limits[limitIndex]!;
  const timedOut = limit < responseDelay;
  const limitPercent = Math.min(100, (limit / 30) * 100);
  const responsePercent = Math.min(100, (responseDelay / 30) * 100);
  return (
    <VisualStage
      label={text(
        locale,
        "等待上限决定页面是否等到响应",
        "The wait limit decides whether the page gets a response",
      )}
      className="wf-stage wf-timeout-stage"
    >
      <SceneControls
        items={limits.map((value) => text(locale, `上限 ${value} 秒`, `Limit ${value}s`))}
        value={limitIndex}
        onChange={setLimitIndex}
        label={text(locale, "切换等待上限", "Switch the wait limit")}
      />
      <div className="wf-timeout-window">
        <div className="wf-timeout-page">
          <strong>{text(locale, "保存备注", "Save note")}</strong>
          <div className="wf-timeout-note">
            {text(
              locale,
              "周会时间改到周四下午。",
              "Move the weekly meeting to Thursday afternoon.",
            )}
          </div>
          <button type="button" aria-disabled="true" tabIndex={-1}>
            {timedOut
              ? text(
                  locale,
                  "页面等待超时；保存结果待核对",
                  "Page timed out; verify the save result",
                )
              : text(locale, "保存成功", "Saved")}
          </button>
          <small>
            {timedOut
              ? text(
                  locale,
                  "请求已发出；服务器可能仍在处理",
                  "The request was sent; the server may still be processing",
                )
              : text(
                  locale,
                  "12 秒收到响应，页面已读到保存结果",
                  "Response arrived at 12s; the page received the save result",
                )}
          </small>
        </div>
        <div className="wf-timeout-timeline">
          <div className="wf-timeout-timeline-head">
            <span>{text(locale, "这次请求的时间线", "Timeline for this request")}</span>
            <span>{text(locale, "响应在 12 秒到达", "The response arrives at 12s")}</span>
          </div>
          <div className="wf-timeout-track">
            <i
              className="fill"
              style={{ width: `${timedOut ? limitPercent : responsePercent}%` }}
            ></i>
            <span
              className={`limit${timedOut ? " on" : ""}${limitIndex === 0 ? " at-start" : ""}${limitIndex === limits.length - 1 ? " at-end" : ""}`}
              style={{ left: `${limitPercent}%` }}
            >
              {text(locale, `上限 ${limit}s`, `Limit ${limit}s`)}
            </span>
            <span className="response" style={{ left: `${responsePercent}%` }}>
              {text(locale, "响应 12s", "Response 12s")}
            </span>
          </div>
          <p className={`wf-timeout-verdict${timedOut ? " fail" : " ok"}`}>
            {timedOut
              ? text(
                  locale,
                  "本例请求已抵达服务端；页面先报告超时，服务端仍可能继续处理并稍后写入。",
                  "In this example the request reached the service; the page reports a timeout first, while the service may continue and write later.",
                )
              : text(
                  locale,
                  "上限晚于响应：页面等到结果，保存成功。上限足够时不会出现超时。",
                  "The limit comes after the response: the page waits for the result and the save succeeds. A sufficient limit avoids timeouts.",
                )}
          </p>
        </div>
      </div>
      <p className="wf-stage-note">
        {text(
          locale,
          "这个时间线假设请求已抵达服务端；其他超时也可能发生在连接或发送阶段。先确认超时发生在哪一步，再定上限。",
          "This timeline assumes the request reached the service; other timeouts may happen during connection or sending. Identify the timed-out stage before choosing a limit.",
        )}
      </p>
    </VisualStage>
  );
}

export function NodeJsVisual() {
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const sampleCode =
    locale === "en"
      ? 'const fs = require("fs");\nconst files = fs.readdirSync("./data");\nconsole.log(`Read ${files.length} files`);'
      : 'const fs = require("fs");\nconst files = fs.readdirSync("./data");\nconsole.log(`读取 ${files.length} 个文件`);';
  const labels = [
    text(locale, "浏览器打开 .js 文件", "Open the .js file in a browser"),
    text(locale, "终端里 node 运行", "Run with node in a terminal"),
    text(locale, "检查本机版本", "Check the local version"),
  ];
  return (
    <VisualStage
      label={text(
        locale,
        "同一个 .js 文件在浏览器和 Node.js 里的不同结果",
        "The same .js file behaving differently in a browser and Node.js",
      )}
      className="wf-stage wf-node-stage"
    >
      <SceneControls items={labels} value={step} onChange={setStep} />
      <div className="wf-node-window">
        <div className="wf-node-file">
          <div className="wf-node-file-head">
            <b>script.js</b>
          </div>
          <pre>{sampleCode}</pre>
        </div>
        <span className="wf-node-arrow" aria-hidden="true">
          →
        </span>
        {step === 0 ? (
          <div className="wf-node-browser">
            <div className="wf-node-url">
              <i></i>
              <span>file:///Users/you/project/script.js</span>
            </div>
            <pre>{sampleCode}</pre>
            <small>
              {text(
                locale,
                "浏览器只把文件当作文本显示，不会执行它",
                "The browser just shows the file as text; it does not run it",
              )}
            </small>
          </div>
        ) : (
          <div className="wf-node-terminal">
            <div className="wf-node-terminal-head">
              <i></i>
              <i></i>
              <i></i>
              <b>Terminal</b>
            </div>
            <pre>
              {step === 1
                ? text(locale, "$ node script.js\n读取 3 个文件", "$ node script.js\nRead 3 files")
                : text(
                    locale,
                    "$ node -v\nv20.11.0\n项目要求：requires Node 18+ ✓",
                    "$ node -v\nv20.11.0\nProject requires Node 18+ ✓",
                  )}
            </pre>
            <small>
              {step === 1
                ? text(
                    locale,
                    "假设 ./data 目录有 3 个文件；脚本读取目录并输出数量",
                    "Assume ./data contains 3 files; the script reads the directory and prints the count",
                  )
                : text(
                    locale,
                    "版本满足项目要求；过低时先升级 Node.js",
                    "The version meets the requirement; upgrade Node.js when it is too low",
                  )}
            </small>
          </div>
        )}
      </div>
      <p className="wf-stage-note">
        {text(
          locale,
          "JavaScript 有两个常见运行地点：浏览器里的页面，和终端里的 Node.js。npm 运行在 Node.js 上，许多项目构建命令也会用它；是否需要要看工具链。",
          "JavaScript commonly runs in browser pages or in Node.js in a terminal. npm runs on Node.js, and many project build commands use it; requirements depend on the toolchain.",
        )}
      </p>
    </VisualStage>
  );
}
