"use client";

import { BrowserBar, Proof, c, type VisualProps } from "./shared";

export function Lint({ locale, index }: VisualProps) {
  const fixed = index === 2;
  return (
    <div className="td-workbench td-lint">
      <header>
        <b>checkout.js</b>
        <span>
          {fixed ? "✓ 0 problems" : index === 1 ? "1 problem" : c(locale, "正在扫描", "Scanning")}
        </span>
      </header>
      <div className="td-lint-layout">
        <pre>
          <code>
            <em>11</em> async function submit(order) {"{"}
            {"\n"}
            <em>12</em> const total = price + tax;{"\n"}
            <em className={index === 1 ? "is-error" : ""}>13</em>{" "}
            {fixed ? "try { await saveOrder(order); }" : "await saveOrder(order)"}
            {"\n"}
            <em>14</em> return total;{"\n"}
            <em>15</em> {"}"}
          </code>
        </pre>
        <aside>
          <small>PROBLEMS</small>
          {index === 0 ? (
            <span>{c(locale, "等待规则扫描…", "Waiting for rule scan…")}</span>
          ) : fixed ? (
            <b className="is-clear">✓ {c(locale, "没有问题", "No problems")}</b>
          ) : (
            <div>
              <b>checkout.js:13</b>
              <span>{c(locale, "语句末尾缺少分号", "Missing semicolon")}</span>
              <code>semi</code>
            </div>
          )}
        </aside>
      </div>
      <Proof>
        {fixed
          ? c(
              locale,
              "源码规则问题已经清零，但这不等于登录、支付等运行行为都正确。",
              "Source-rule problems are now zero; this does not prove login or payment behavior.",
            )
          : c(
              locale,
              "Lint 直接把可疑写法定位到文件和行号，不需要运行完整网站。",
              "Lint locates suspicious source at a file and line without running the full site.",
            )}
      </Proof>
    </div>
  );
}

export function Monitoring({ locale, index }: VisualProps) {
  const alert = index > 0;
  return (
    <div className="td-observability td-monitoring">
      <header>
        <div>
          <small>checkout-api</small>
          <b>{c(locale, "生产错误率", "Production error rate")}</b>
        </div>
        <span>{index === 2 ? "release v2.14.0" : "last 30 min"}</span>
      </header>
      <div className="td-metric-summary">
        <b className={alert ? "is-alert" : ""}>{alert ? "6.8%" : "0.2%"}</b>
        <span>{c(locale, "阈值 2%", "threshold 2%")}</span>
        <em>{alert ? c(locale, "需要处理", "Action needed") : c(locale, "健康", "Healthy")}</em>
      </div>
      <div className="td-metric-chart">
        <span className="td-threshold">{c(locale, "阈值 2%", "2% threshold")}</span>
        <i></i>
        <i></i>
        <i></i>
        <i className={alert ? "is-high" : ""}></i>
        <i className={alert ? "is-high" : ""}></i>
        <i className={alert ? "is-high" : ""}></i>
        {index === 2 && <b>v2.14.0</b>}
      </div>
      <div className={alert ? "td-alert-row is-active" : "td-alert-row"}>
        <i>{alert ? "!" : "✓"}</i>
        <span>
          {alert
            ? c(
                locale,
                "结账错误率持续 5 分钟高于阈值",
                "Checkout errors exceeded the threshold for 5 minutes",
              )
            : c(locale, "当前没有触发告警", "No alert is firing")}
        </span>
        {index === 2 && <code>deploy #8842</code>}
      </div>
      <Proof>
        {index === 2
          ? c(
              locale,
              "告警、时间点和发布记录对上，团队才有依据关开关或回滚。",
              "The alert, time, and release record now align, supporting a flag-off or rollback decision.",
            )
          : c(
              locale,
              "监控持续看线上信号；一次截图或用户口头反馈不能替代时间序列。",
              "Monitoring continuously watches production signals; a screenshot or anecdote cannot replace the time series.",
            )}
      </Proof>
    </div>
  );
}

export function Rollback({ locale, index }: VisualProps) {
  return (
    <div className="td-deploy-console td-rollback">
      <header>
        <div>
          <small>{c(locale, "生产部署", "PRODUCTION DEPLOYMENTS")}</small>
          <b>checkout-api</b>
        </div>
        <strong className={index === 0 ? "is-stop" : "is-go"}>
          {index === 0
            ? c(locale, "错误率 6.8%", "6.8% errors")
            : index === 1
              ? c(locale, "切换中", "Switching")
              : c(locale, "错误率 0.2%", "0.2% errors")}
        </strong>
      </header>
      <div className="td-release-history">
        <div className={index === 0 ? "is-serving is-bad" : ""}>
          <i>v2.14.0</i>
          <span>deploy #8842 · 09:42</span>
          <b>
            {index === 0
              ? c(locale, "100% 流量", "100% traffic")
              : c(locale, "0% 流量", "0% traffic")}
          </b>
        </div>
        <div className={index > 0 ? "is-serving" : ""}>
          <i>v2.13.4</i>
          <span>deploy #8819 · 07/25</span>
          <b>
            {index === 0
              ? c(locale, "保留工件", "artifact kept")
              : index === 1
                ? c(locale, "流量切换中…", "traffic switching…")
                : c(locale, "100% 流量", "100% traffic")}
          </b>
        </div>
      </div>
      <div className="td-health-strip">
        <span>{c(locale, "错误率", "Error rate")}</span>
        <div>
          <i className="is-bad"></i>
          <i className="is-bad"></i>
          <i className={index > 0 ? "is-mid" : "is-bad"}></i>
          <i className={index === 2 ? "is-good" : "is-mid"}></i>
          <i className={index === 2 ? "is-good" : "is-mid"}></i>
        </div>
        <b>{index === 2 ? "0.2%" : index === 1 ? "3.1%" : "6.8%"}</b>
      </div>
      <Proof>
        {index === 2
          ? c(
              locale,
              "流量已回到 v2.13.4，同时错误率恢复，才证明止损完成。",
              "Traffic returned to v2.13.4 and the error rate recovered, proving mitigation completed.",
            )
          : c(
              locale,
              "回滚用已有旧工件立刻切回，不必等新版问题先修好。",
              "Rollback switches immediately to an existing older artifact; it does not wait for a forward fix.",
            )}
      </Proof>
    </div>
  );
}

export function FeatureFlag({ locale, index }: VisualProps) {
  const off = index === 2;
  return (
    <div className="td-flag-console">
      <header>
        <div>
          <small>feature / smart-itinerary</small>
          <b>{c(locale, "新版行程推荐", "New itinerary recommendations")}</b>
        </div>
        <button className={off ? "is-off" : ""}>
          <i></i>
          {off ? "OFF" : "ON"}
        </button>
      </header>
      <div className="td-flag-grid">
        <aside>
          <div>
            <span>{c(locale, "已部署版本", "Deployed release")}</span>
            <b>v2.14.0</b>
          </div>
          <div>
            <span>{c(locale, "开放规则", "Target rule")}</span>
            <b>
              {off
                ? c(locale, "无人", "Nobody")
                : index === 1
                  ? c(locale, "员工邮箱", "Employee email")
                  : c(locale, "0% 用户", "0% users")}
            </b>
          </div>
          <div>
            <span>{c(locale, "无需重新部署", "Redeploy")}</span>
            <b>{c(locale, "否", "No")}</b>
          </div>
        </aside>
        <main>
          <section>
            <small>{c(locale, "员工 · lin@trip.local", "Employee · lin@trip.local")}</small>
            <div className={!off && index === 1 ? "td-new-trip" : "td-old-trip"}>
              <b>
                {!off && index === 1
                  ? c(locale, "AI 智能排程", "AI smart itinerary")
                  : c(locale, "经典行程列表", "Classic itinerary list")}
              </b>
              <span>
                {!off && index === 1
                  ? c(locale, "按天气自动调整", "Adjusts to weather")
                  : c(locale, "按日期查看", "Browse by date")}
              </span>
            </div>
          </section>
          <section>
            <small>
              {c(locale, "普通用户 · guest@example.com", "Customer · guest@example.com")}
            </small>
            <div className="td-old-trip">
              <b>{c(locale, "经典行程列表", "Classic itinerary list")}</b>
              <span>{c(locale, "按日期查看", "Browse by date")}</span>
            </div>
          </section>
        </main>
      </div>
      <Proof>
        {off
          ? c(
              locale,
              "同一版本仍在线，但两类用户都立刻回到旧路径；这不是回滚版本。",
              "The same release stays online while both audiences immediately return to the old path; no version rollback occurred.",
            )
          : c(
              locale,
              "版本部署和功能开放被拆开，规则决定谁进入新业务路径。",
              "Deployment and exposure are separate; the rule decides who enters the new business path.",
            )}
      </Proof>
    </div>
  );
}

export function CanaryRelease({ locale, index }: VisualProps) {
  const canaryShare = index === 1 ? 5 : 0;
  const stableShare = 100 - canaryShare;
  const canaryFailed = index > 0;
  return (
    <div className="td-deploy-console td-canary-release">
      <header>
        <div>
          <small>{c(locale, "生产流量", "PRODUCTION TRAFFIC")}</small>
          <b>checkout-api</b>
        </div>
        <strong className={index === 1 ? "is-stop" : "is-go"}>
          {index === 0
            ? c(locale, "v1 稳定", "v1 stable")
            : index === 1
              ? c(locale, "v2 超过阈值", "v2 over threshold")
              : c(locale, "已停止扩大", "Expansion stopped")}
        </strong>
      </header>
      <div className="td-canary-routing">
        <div className="td-traffic-source">
          <span>{c(locale, "用户请求", "User requests")}</span>
          <b>100%</b>
        </div>
        <div className="td-version-lanes">
          <section className="is-stable">
            <header>
              <span>
                <small>{c(locale, "稳定版", "STABLE")}</small>
                <b>v1.8.4</b>
              </span>
              <strong>{stableShare}%</strong>
            </header>
            <div className="td-traffic-meter">
              <i style={{ width: `${stableShare}%` }}></i>
            </div>
            <p>
              <span>{c(locale, "结账错误率", "Checkout errors")}</span>
              <b>0.2%</b>
            </p>
          </section>
          <section className={canaryFailed ? "is-canary is-failed" : "is-canary"}>
            <header>
              <span>
                <small>{c(locale, "候选版", "CANDIDATE")}</small>
                <b>v2.0.0</b>
              </span>
              <strong>{canaryShare}%</strong>
            </header>
            <div className="td-traffic-meter">
              <i style={{ width: `${canaryShare}%` }}></i>
            </div>
            <p>
              <span>{c(locale, "结账错误率", "Checkout errors")}</span>
              <b>{index === 1 ? "7.0%" : c(locale, "未接流量", "No traffic")}</b>
            </p>
          </section>
        </div>
      </div>
      <Proof>
        {index === 0
          ? c(
              locale,
              "v1 承接全部请求；v2 已准备好，但还没有真实用户进入。",
              "v1 serves every request; v2 is ready but has no real users yet.",
            )
          : index === 1
            ? c(
                locale,
                "只有 5% 请求进入 v2，真实错误率已经越过 2% 门槛。",
                "Only 5% of requests reach v2, and its real error rate has crossed the 2% gate.",
              )
            : c(
                locale,
                "v2 流量退回 0%，v1 恢复 100%；异常没有继续扩大。",
                "v2 returns to 0% and v1 to 100%, so the anomaly does not widen.",
              )}
      </Proof>
    </div>
  );
}

export function BlueGreenDeployment({ locale, index }: VisualProps) {
  const greenVerified = index > 0;
  const greenServing = index === 2;
  return (
    <div className="td-deploy-console td-blue-green-deployment">
      <header>
        <div>
          <small>{c(locale, "生产入口", "PRODUCTION ENTRY")}</small>
          <b>travel.example.com</b>
        </div>
        <strong className="is-go">
          {greenServing
            ? c(locale, "100% → GREEN", "100% → GREEN")
            : c(locale, "100% → BLUE", "100% → BLUE")}
        </strong>
      </header>
      <div className="td-environment-routing">
        <div className="td-route-shares">
          <span className={!greenServing ? "is-active" : ""}>{greenServing ? "0%" : "↓ 100%"}</span>
          <span className={greenServing ? "is-active" : ""}>{greenServing ? "↓ 100%" : "0%"}</span>
        </div>
        <div className="td-environment-pools">
          <section className={!greenServing ? "is-blue is-live" : "is-blue"}>
            <header>
              <span>BLUE</span>
              <b>v1.8.4</b>
            </header>
            <div className="td-travel-screen">
              <b>{c(locale, "杭州周末", "Hangzhou weekend")}</b>
              <span>{c(locale, "登录正常 · 预订正常", "Login healthy · Booking healthy")}</span>
            </div>
            <p>
              {!greenServing
                ? c(locale, "正在服务生产", "Serving production")
                : c(locale, "暂时保留，可切回", "Retained for return")}
            </p>
          </section>
          <section className={greenServing ? "is-green is-live" : "is-green"}>
            <header>
              <span>GREEN</span>
              <b>v2.0.0</b>
            </header>
            <div className="td-travel-screen">
              {greenVerified ? (
                <>
                  <b>{c(locale, "候选版检查", "Candidate checks")}</b>
                  <span>
                    {c(locale, "登录 ✓　预订 ✓　健康检查 ✓", "Login ✓　Booking ✓　Health ✓")}
                  </span>
                </>
              ) : (
                <>
                  <b>{c(locale, "等待部署 v2", "Waiting for v2")}</b>
                  <span>{c(locale, "没有生产流量", "No production traffic")}</span>
                </>
              )}
            </div>
            <p>
              {greenServing
                ? c(locale, "正在服务生产", "Serving production")
                : greenVerified
                  ? c(locale, "验收通过，尚未切流", "Verified, not switched")
                  : c(locale, "独立候选环境", "Independent candidate")}
            </p>
          </section>
        </div>
      </div>
      <Proof>
        {greenServing
          ? c(
              locale,
              "入口已经指向绿色 v2，蓝色 v1 仍在，异常时才有快速切回的目标。",
              "The entry now points to green v2 while blue v1 remains as a fast return target.",
            )
          : greenVerified
            ? c(
                locale,
                "绿色环境已通过登录和预订检查，但生产请求仍由蓝色环境处理。",
                "Green passed login and booking checks, while blue still handles production requests.",
              )
            : c(
                locale,
                "蓝色 v1 保持服务，部署 v2 不会原地覆盖正在运行的应用。",
                "Blue v1 stays live, so deploying v2 does not overwrite the serving application in place.",
              )}
      </Proof>
    </div>
  );
}

export function ContractTesting({ locale, index }: VisualProps) {
  return (
    <div className="td-app td-contract">
      <BrowserBar address="api.service.local/v1/users/42" />
      <div className="td-contract-board">
        {index === 0 && (
          <div className="td-contract-step">
            <span className="td-badge">
              {c(locale, "调用方记录真实依赖", "Consumer records real needs")}
            </span>
            <div className="td-contract-pair">
              <section>
                <small>{c(locale, "资料页实际读取", "Profile page reads")}</small>
                <pre>{`const avatar = user.avatar_url\nconst name = user.nickname`}</pre>
              </section>
              <i aria-hidden="true">→</i>
              <section>
                <small>{c(locale, "最小响应契约", "Minimum response contract")}</small>
                <pre>{`GET /v1/users/42 → 200\n{\n  "avatar_url": "string",\n  "nickname": "string"\n}`}</pre>
              </section>
            </div>
            <Proof>
              {c(
                locale,
                "契约只记录页面真正读取的字段；后端仍可返回其他数据。",
                "The contract records only fields the page truly reads; the backend may return more.",
              )}
            </Proof>
          </div>
        )}
        {index === 1 && (
          <div className="td-contract-step">
            <span className="td-badge is-warn">
              {c(locale, "提供方返回值发生变化", "Provider response changes")}
            </span>
            <div className="td-contract-pair is-compare">
              <section>
                <small>{c(locale, "契约期望", "Contract expects")}</small>
                <pre>{`{\n  "avatar_url": "/a/42.png",\n  "nickname": "Lin"\n}`}</pre>
              </section>
              <i aria-hidden="true">≠</i>
              <section className="is-broken">
                <small>{c(locale, "后端 PR #108 实际响应", "Backend PR #108 response")}</small>
                <pre>{`{\n  "avatar": "/a/42.png",\n  "nickname": "Lin"\n}`}</pre>
              </section>
            </div>
            <Proof>
              {c(
                locale,
                "图片地址没变，但字段名不同，资料页会读不到头像。",
                "The URL is unchanged, but the renamed field leaves the profile page without an avatar.",
              )}
            </Proof>
          </div>
        )}
        {index === 2 && (
          <div className="td-contract-step">
            <span className="td-badge is-fail">
              {c(locale, "提供方验证把结果送回 PR", "Provider verification reports to the PR")}
            </span>
            <div className="td-contract-checks">
              <header>
                <span>PR #108 · rename profile field</span>
                <b>{c(locale, "检查失败", "Checks failed")}</b>
              </header>
              <div className="td-contract-result is-failed">
                <strong>× Provider contract verification</strong>
                <code>
                  {c(
                    locale,
                    "缺少字段 avatar_url；实际只返回 avatar",
                    "Missing avatar_url; provider returned avatar",
                  )}
                </code>
              </div>
              <button type="button" disabled>
                {c(locale, "无法合并", "Merge blocked")}
              </button>
            </div>
            <Proof>
              {c(
                locale,
                "验收时先让不兼容改名触发失败，再恢复 avatar_url 并确认同一检查通过。",
                "Acceptance first observes the incompatible rename fail, then restores avatar_url and sees the same check pass.",
              )}
            </Proof>
          </div>
        )}
      </div>
    </div>
  );
}
