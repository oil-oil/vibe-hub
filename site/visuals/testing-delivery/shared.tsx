"use client";

import type { Dispatch, KeyboardEvent, ReactNode, SetStateAction } from "react";

export type Locale = "zh" | "en";
export type VisualProps = { locale: Locale; index: number };
export type VisualData = { label: readonly string[]; tabs: readonly (readonly string[])[] };

export const VISUALS = {
  "acceptance-criteria": {
    label: ["旅行计划验收现场", "Itinerary acceptance scene"],
    tabs: [
      ["收到需求", "Requirement"],
      ["逐条核对", "Verify"],
      ["3 项通过", "3 passed"],
    ],
  },
  "test-case": {
    label: ["错误密码测试现场", "Wrong-password test scene"],
    tabs: [
      ["准备账号", "Set up"],
      ["执行操作", "Run"],
      ["对照结果", "Compare"],
    ],
  },
  "unit-test": {
    label: ["价格函数测试工作区", "Price-function test workspace"],
    tabs: [
      ["固定输入", "Inputs"],
      ["只跑函数", "Run unit"],
      ["断言通过", "Assertion passes"],
    ],
  },
  "integration-test": {
    label: ["预订数据跨模块现场", "Booking data across modules"],
    tabs: [
      ["提交表单", "Submit"],
      ["查看请求", "Inspect request"],
      ["核对记录", "Check record"],
    ],
  },
  "contract-testing": {
    label: ["API 契约一致性校验现场", "API contract verification scene"],
    tabs: [
      ["调用方约定", "Consumer contract"],
      ["提供方变更", "Provider change"],
      ["比对阻断", "Verification check"],
    ],
  },
  "e2e-test": {
    label: ["浏览器里的完整预订旅程", "Full booking journey in a browser"],
    tabs: [
      ["选择行程", "Choose"],
      ["填写付款", "Pay"],
      ["看到确认号", "Confirmation"],
    ],
  },
  "smoke-test": {
    label: ["新版本关键入口探测", "Key probes for a new release"],
    tabs: [
      ["版本就绪", "Ready"],
      ["探测失败", "Probe fails"],
      ["允许深测", "Continue"],
    ],
  },
  "regression-test": {
    label: ["税率改动后的旧结账流程", "Existing checkout after a tax change"],
    tabs: [
      ["旧版基线", "Baseline"],
      ["税率改动", "Change"],
      ["旧流程复查", "Rerun"],
    ],
  },
  build: {
    label: ["源码生成发布工件", "Source becoming a release artifact"],
    tabs: [
      ["查看源码", "Source"],
      ["运行构建", "Build"],
      ["产物出现", "Artifact"],
    ],
  },
  ci: {
    label: ["PR 自动检查与合并门禁", "PR checks and merge gate"],
    tabs: [
      ["打开 PR", "Open PR"],
      ["检查运行", "Checks run"],
      ["允许合并", "Merge allowed"],
    ],
  },
  cd: {
    label: ["候选版本的两种发布方式", "Two release paths for a candidate"],
    tabs: [
      ["候选版就绪", "Candidate ready"],
      ["等待批准", "Await approval"],
      ["自动到生产", "Auto production"],
    ],
  },
  staging: {
    label: ["同一旅行站在三个环境中的边界", "One travel site across three environments"],
    tabs: [
      ["本机数据", "Local"],
      ["预发布检查", "Staging"],
      ["真实生产", "Production"],
    ],
  },
  "test-coverage": {
    label: ["结账流程哪些路径被走过", "Which checkout paths were exercised"],
    tabs: [
      ["只走成功路", "Happy path"],
      ["发现缺口", "Gap found"],
      ["补上失败路", "Gap covered"],
    ],
  },
  "test-double": {
    label: ["订单测试里的可控支付响应", "Controlled payment response in an order test"],
    tabs: [
      ["真实支付", "Real payment"],
      ["换成替身", "Use double"],
      ["重复一致", "Repeatable"],
    ],
  },
  "test-fixture": {
    label: ["测试账号从创建到清理", "Test account from setup to cleanup"],
    tabs: [
      ["创建数据", "Set up"],
      ["用例使用", "Use"],
      ["清理还原", "Clean up"],
    ],
  },
  "flaky-test": {
    label: ["同一提交的重复运行记录", "Repeated runs of the same commit"],
    tabs: [
      ["建立基线", "Baseline"],
      ["红绿交替", "Alternates"],
      ["定位线索", "Trace clue"],
    ],
  },
  lint: {
    label: ["编辑器里的 Lint 问题定位", "Lint issue in an editor"],
    tabs: [
      ["扫描文件", "Scan"],
      ["定位第 13 行", "Locate line 13"],
      ["问题清零", "Zero problems"],
    ],
  },
  monitoring: {
    label: ["发布后的错误率监控", "Error-rate monitoring after release"],
    tabs: [
      ["线上健康", "Healthy"],
      ["越过阈值", "Threshold crossed"],
      ["关联版本", "Link release"],
    ],
  },
  rollback: {
    label: ["生产流量切回已知可用版本", "Production traffic returning to a known-good release"],
    tabs: [
      ["新版异常", "New release fails"],
      ["流量切回", "Switch traffic"],
      ["指标恢复", "Metrics recover"],
    ],
  },
  "feature-flag": {
    label: ["同一版本按人群控制新功能", "One release routing audiences by flag"],
    tabs: [
      ["代码已部署", "Deployed"],
      ["仅内部开放", "Internal only"],
      ["紧急关闭", "Turn off"],
    ],
  },
  "canary-release": {
    label: ["结账服务的小流量发布现场", "Small-traffic checkout release"],
    tabs: [
      ["稳定版承载", "Stable serves"],
      ["5% 验证", "5% canary"],
      ["异常停止", "Stop on error"],
    ],
  },
  "blue-green-deployment": {
    label: [
      "旅游站在两套生产环境之间切流",
      "Travel site switching between two production environments",
    ],
    tabs: [
      ["蓝色服务", "Blue serves"],
      ["绿色验收", "Verify green"],
      ["切到绿色", "Switch green"],
    ],
  },
};

export const isZh = (locale: Locale) => locale !== "en";
export const c = (locale: Locale, zh: string, en: string) => (isZh(locale) ? zh : en);
export const pair = (value: readonly string[], locale: Locale) => value[isZh(locale) ? 0 : 1] ?? "";

export function Stage({
  kind,
  locale,
  index,
  setIndex,
  children,
}: {
  kind: string;
  locale: Locale;
  index: number;
  setIndex: Dispatch<SetStateAction<number>>;
  children: ReactNode;
}) {
  const data: VisualData = VISUALS[kind as keyof typeof VISUALS];
  const move = (delta: number) => setIndex(Math.max(0, Math.min(2, index + delta)));
  return (
    <section
      className={`testing-visual interactive-demo td-stage td-kind-${kind} td-state-${index}`}
      tabIndex={0}
      aria-label={`${pair(data.label, locale)}${isZh(locale) ? "，可用左右方向键切换状态。" : ". Use the left and right arrow keys to change state."}`}
      onKeyDown={(event: KeyboardEvent<HTMLElement>) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        event.stopPropagation();
        move(event.key === "ArrowLeft" ? -1 : 1);
      }}
    >
      <div
        className="td-controls"
        role="group"
        aria-label={c(locale, "切换图解状态", "Change visual state")}
      >
        {data.tabs.map((tab, itemIndex) => (
          <button
            type="button"
            className={index === itemIndex ? "is-active" : ""}
            aria-pressed={index === itemIndex}
            onClick={() => setIndex(itemIndex)}
            key={tab[1]}
          >
            <span>{itemIndex + 1}</span>
            {pair(tab, locale)}
          </button>
        ))}
      </div>
      <div className="td-evidence">{children}</div>
    </section>
  );
}

export function BrowserBar({ address, badge }: { address: string; badge?: ReactNode }) {
  return (
    <header className="td-browser-bar">
      <i></i>
      <i></i>
      <i></i>
      <code>{address}</code>
      {badge && <b>{badge}</b>}
    </header>
  );
}

export function Proof({ children }: { children: ReactNode }) {
  return (
    <p className="td-proof">
      <i aria-hidden="true">↳</i>
      {children}
    </p>
  );
}

export function Tick({ state = "idle", children }: { state?: string; children: ReactNode }) {
  return (
    <span className={`td-tick is-${state}`}>
      <i>{state === "pass" ? "✓" : state === "fail" ? "×" : "○"}</i>
      {children}
    </span>
  );
}
