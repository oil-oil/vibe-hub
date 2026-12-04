"use client";

import { BrowserBar, Proof, Tick, c, type VisualProps } from "./shared";

export function Build({ locale, index }: VisualProps) {
  return (
    <div className="td-workbench td-build">
      <header>
        <b>vibe-trip</b>
        <span>main@8fd21a</span>
      </header>
      <div className="td-build-layout">
        <nav>
          <b>src/</b>
          <span>app.jsx</span>
          <span>styles.css</span>
          <b>public/</b>
          <span>logo.svg</span>
          <span>package.json</span>
        </nav>
        <main>
          <pre>
            <code>
              $ npm run build{"\n"}
              {index === 0
                ? c(locale, "等待命令…", "waiting…")
                : index === 1
                  ? "vite v7.0 building for production…\ntransforming 146 modules…"
                  : "✓ 146 modules transformed\n✓ built in 1.24s"}
            </code>
          </pre>
          <div className={index === 2 ? "td-artifact-tree is-ready" : "td-artifact-tree"}>
            <b>dist/</b>
            <span>index.html</span>
            <span>assets/app-D7K2.js</span>
            <span>assets/app-P9L4.css</span>
            {index === 2 && <em>v2.14.0</em>}
          </div>
        </main>
      </div>
      <Proof>
        {index === 2
          ? c(
              locale,
              "源码没有直接上线；构建生成了一组可识别、可发布的 dist 文件。",
              "Source did not go straight online; the build produced identifiable, releasable dist files.",
            )
          : c(
              locale,
              "构建过程读取源码、依赖和配置，目标是生成运行产物。",
              "The build reads source, dependencies, and config to produce runnable output.",
            )}
      </Proof>
    </div>
  );
}

export function CI({ locale, index }: VisualProps) {
  const done = index === 2;
  const checkState = index === 0 ? "idle" : "pass";
  return (
    <div className="td-repo-page td-ci">
      <header>
        <span>{c(locale, "Pull request", "Pull request")}</span>
        <b>#184 {c(locale, "修正结账金额", "Fix checkout total")}</b>
        <em className={done ? "is-open" : ""}>
          {done ? c(locale, "可以合并", "Ready to merge") : c(locale, "检查中", "Checks pending")}
        </em>
      </header>
      <div className="td-pr-body">
        <main>
          <small>lin wants to merge 2 commits into main</small>
          <h3>{c(locale, "合并前自动检查", "Checks before merge")}</h3>
          <Tick state={checkState}>
            Lint <code>{index > 0 ? "18s" : "—"}</code>
          </Tick>
          <Tick state={checkState}>
            {c(locale, "单元测试", "Unit tests")} <code>{index > 0 ? "42s" : "—"}</code>
          </Tick>
          <Tick state={checkState}>
            {c(locale, "生产构建", "Production build")} <code>{index > 0 ? "1m 04s" : "—"}</code>
          </Tick>
        </main>
        <aside>
          <button className={done ? "is-enabled" : ""}>
            {c(locale, "合并 Pull Request", "Merge pull request")}
          </button>
          <span>
            {done
              ? c(locale, "3 项必需检查已通过", "3 required checks passed")
              : c(locale, "必需检查未完成，按钮不可用", "Required checks are incomplete")}
          </span>
        </aside>
      </div>
      <Proof>
        {done
          ? c(
              locale,
              "同一次提交触发 3 项检查，结果直接决定共享主线能不能接收它。",
              "The same commit triggers three checks whose results directly control entry into the shared mainline.",
            )
          : c(
              locale,
              "CI 的业务位置就在合并之前：自动检查先回写，合并按钮再决定是否开放。",
              "CI sits immediately before merge: checks report back before the merge action can open.",
            )}
      </Proof>
    </div>
  );
}

export function CD({ locale, index }: VisualProps) {
  return (
    <div className="td-deploy-console td-cd">
      <header>
        <div>
          <small>{c(locale, "发布流水线", "RELEASE PIPELINE")}</small>
          <b>v2.14.0 · commit 8fd21a</b>
        </div>
        <strong>{c(locale, "验证通过", "Validated")}</strong>
      </header>
      <div className="td-job-list">
        <div>
          <i>✓</i>
          <span>
            <b>Build & test</b>
            <small>1m 46s</small>
          </span>
        </div>
        <div className={index === 1 ? "is-current" : ""}>
          <i>{index > 0 ? "✓" : "2"}</i>
          <span>
            <b>{c(locale, "部署到预发布", "Deploy to staging")}</b>
            <small>staging.trip.local</small>
          </span>
        </div>
        <div className={index === 1 ? "is-waiting" : index === 2 ? "is-current" : ""}>
          <i>{index === 2 ? "✓" : "3"}</i>
          <span>
            <b>{c(locale, "部署到生产", "Deploy to production")}</b>
            <small>
              {index === 1
                ? c(locale, "等待负责人批准", "Waiting for owner approval")
                : index === 2
                  ? c(locale, "门禁通过后自动完成", "Completed automatically after gates")
                  : c(locale, "尚未开始", "Not started")}
            </small>
          </span>
          {index === 1 && <button>{c(locale, "批准发布", "Approve")}</button>}
        </div>
      </div>
      <div className="td-cd-key">
        <b>
          {index === 1
            ? c(locale, "持续交付", "Continuous delivery")
            : index === 2
              ? c(locale, "持续部署", "Continuous deployment")
              : "CD"}
        </b>
        <span>
          {index === 1
            ? c(
                locale,
                "版本随时可发，但生产仍有人工闸门。",
                "The version is releasable, but production still has a human gate.",
              )
            : index === 2
              ? c(
                  locale,
                  "所有门禁通过后，版本自动进入生产。",
                  "After every gate passes, the release enters production automatically.",
                )
              : c(
                  locale,
                  "先确认谁批准、发往哪个环境。",
                  "First identify who approves and which environment receives it.",
                )}
        </span>
      </div>
    </div>
  );
}

export function Staging({ locale, index }: VisualProps) {
  const envs = [
    {
      address: "localhost:3000/trips",
      tag: c(locale, "本地", "LOCAL"),
      user: "lin-dev",
      data: c(locale, "随手创建的草稿数据", "Disposable draft data"),
    },
    {
      address: "staging.trip.local/trips",
      tag: "STAGING",
      user: "qa-member-04",
      data: c(locale, "脱敏账号 · 近生产配置", "Masked account · production-like config"),
    },
    {
      address: "trip.example.com/trips",
      tag: c(locale, "生产", "PRODUCTION"),
      user: c(locale, "真实用户", "Real customer"),
      data: c(locale, "真实订单 · 正在服务用户", "Real orders · serving customers"),
    },
  ];
  const env = envs[index]!;
  return (
    <div className={`td-app td-staging td-env-${index}`}>
      <BrowserBar address={env.address} badge={env.tag} />
      <div className="td-env-banner">
        {index === 1
          ? c(
              locale,
              "预发布环境 · 禁止使用真实用户数据",
              "Staging · do not use real customer data",
            )
          : index === 0
            ? c(locale, "仅在这台电脑运行", "Runs on this computer only")
            : c(
                locale,
                "生产环境 · 所有操作影响真实用户",
                "Production · actions affect real customers",
              )}
      </div>
      <main>
        <header>
          <b>TRIP</b>
          <span>{c(locale, "我的行程", "My trips")}</span>
          <i>{env.user}</i>
        </header>
        <article>
          <small>2026 / 08 / 08</small>
          <h3>{c(locale, "杭州周末", "Hangzhou weekend")}</h3>
          <p>{env.data}</p>
          <button>
            {index === 1
              ? c(locale, "开始验收", "Start acceptance")
              : c(locale, "查看行程", "View trip")}
          </button>
        </article>
      </main>
      <Proof>
        {index === 1
          ? c(
              locale,
              "预发布尽量像生产，但地址、账号和数据边界都明确隔离。",
              "Staging resembles production while its URL, accounts, and data remain clearly isolated.",
            )
          : c(
              locale,
              "同一页面在不同环境中服务不同目的，不能只凭长得一样判断。",
              "The same page serves different purposes in each environment; appearance alone cannot identify the boundary.",
            )}
      </Proof>
    </div>
  );
}

export function TestCoverage({ locale, index }: VisualProps) {
  const fixed = index === 2;
  return (
    <div className="td-flow-map td-coverage">
      <header>
        <b>{c(locale, "结账决策路径", "Checkout decision paths")}</b>
        <span>{c(locale, "绿色 = 已有测试走过", "Green = exercised by a test")}</span>
      </header>
      <div className="td-tree">
        <div className="td-tree-node is-covered">{c(locale, "提交订单", "Submit order")}</div>
        <div className="td-tree-split">
          <span></span>
        </div>
        <div className="td-tree-branches">
          <section>
            <b className="is-covered">{c(locale, "支付成功", "Payment succeeds")}</b>
            <i></i>
            <strong className="is-covered">{c(locale, "确认页", "Confirmation")}</strong>
          </section>
          <section>
            <b className={fixed ? "is-covered" : "is-missed"}>
              {c(locale, "支付失败", "Payment fails")}
            </b>
            <i></i>
            <strong className={fixed ? "is-covered" : "is-missed"}>
              {c(locale, "恢复购物车", "Restore cart")}
            </strong>
            {index === 1 && <em>{c(locale, "这里没有用例", "No test reaches this")}</em>}
          </section>
        </div>
      </div>
      <Proof>
        {fixed
          ? c(
              locale,
              "新增用例走过失败分支后，最危险的“钱没付成、商品却丢了”已有保护。",
              "A new case exercises the failure branch, protecting against a failed payment that loses the cart.",
            )
          : c(
              locale,
              "覆盖率的价值是暴露没被走过的风险路径，不是只追一个百分比。",
              "Coverage is useful when it reveals unexercised risky paths, not when it is only a percentage.",
            )}
      </Proof>
    </div>
  );
}

export function TestDouble({ locale, index }: VisualProps) {
  const usingDouble = index > 0;
  return (
    <div className="td-workbench td-double">
      <header>
        <b>order.test.js</b>
        <span>{c(locale, "支付请求检查器", "Payment request inspector")}</span>
      </header>
      <div className="td-double-layout">
        <pre>
          <code>
            createOrder({"{"} amount: 120 {"}"}){"\n"}
            {usingDouble ? 'payment.reply({ status: "paid" })' : "payment.charge(120)"}
          </code>
        </pre>
        <div className="td-request-inspector">
          <small>POST /payments</small>
          <dl>
            <div>
              <dt>endpoint</dt>
              <dd>{usingDouble ? "stub://payment" : "https://pay.example"}</dd>
            </div>
            <div>
              <dt>amount</dt>
              <dd>120</dd>
            </div>
            <div>
              <dt>response</dt>
              <dd className={usingDouble ? "is-fixed" : ""}>
                {usingDouble
                  ? '{ "status": "paid" }'
                  : c(locale, "受网络和账号影响", "depends on network/account")}
              </dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="td-repeat-row">
        <span>
          {c(locale, "运行 1", "Run 1")} {index === 2 ? "✓ paid" : "—"}
        </span>
        <span>
          {c(locale, "运行 2", "Run 2")} {index === 2 ? "✓ paid" : "—"}
        </span>
        <span>
          {c(locale, "运行 3", "Run 3")} {index === 2 ? "✓ paid" : "—"}
        </span>
      </div>
      <Proof>
        {usingDouble
          ? c(
              locale,
              "订单代码仍发出真实形状的请求，但测试替身把响应固定成 paid。",
              "Order code still sends the real request shape, while the double fixes the response to paid.",
            )
          : c(
              locale,
              "直接调用真实支付会把网络、账号和费用都带进这条订单测试。",
              "Calling real payment brings network, account, and cost into this order test.",
            )}
      </Proof>
    </div>
  );
}

export function Fixture({ locale, index }: VisualProps) {
  const present = index < 2;
  return (
    <div className="td-data-console td-fixture">
      <header>
        <div>
          <b>test_db</b>
          <code>users</code>
        </div>
        <span>{index === 0 ? "setup()" : index === 1 ? "test()" : "teardown()"}</span>
      </header>
      <div className="td-db-table">
        <div className="td-db-head">
          <span>id</span>
          <span>email</span>
          <span>cart_items</span>
          <span>source</span>
        </div>
        {present ? (
          <div className={`td-db-row ${index === 0 ? "is-created" : "is-used"}`}>
            <b>U-TEST-04</b>
            <span>member@trip.test</span>
            <span>{index === 1 ? "2 → checkout" : "2"}</span>
            <em>fixture</em>
          </div>
        ) : (
          <div className="td-db-empty">
            {c(locale, "U-TEST-04 已删除 · 表格恢复到运行前", "U-TEST-04 removed · table restored")}
          </div>
        )}
      </div>
      <ol>
        <li className={index === 0 ? "is-current" : "is-done"}>
          {c(locale, "创建固定账号", "Create fixed account")}
        </li>
        <li className={index === 1 ? "is-current" : index > 1 ? "is-done" : ""}>
          {c(locale, "用例使用这行数据", "Case uses this row")}
        </li>
        <li className={index === 2 ? "is-current" : ""}>
          {c(locale, "清理测试账号", "Remove test account")}
        </li>
      </ol>
      <Proof>
        {index === 2
          ? c(
              locale,
              "第二次运行又会从没有 U-TEST-04 的干净表格开始。",
              "The next run starts again from a clean table without U-TEST-04.",
            )
          : c(
              locale,
              "测试数据是这行值；Fixture 负责让它按时出现并在结束后消失。",
              "Test data is the row value; the fixture makes it appear on time and disappear afterward.",
            )}
      </Proof>
    </div>
  );
}

export function FlakyTest({ locale, index }: VisualProps) {
  const mixed = index > 0;
  const rows = mixed
    ? [
        ["#5912", "8fd21a", "✓", "41s"],
        ["#5913", "8fd21a", "×", "43s"],
        ["#5914", "8fd21a", "✓", "40s"],
        ["#5915", "8fd21a", "×", "42s"],
      ]
    : [
        ["#5912", "8fd21a", "✓", "41s"],
        ["#5913", "8fd21a", "✓", "40s"],
        ["#5914", "8fd21a", "✓", "42s"],
        ["#5915", "8fd21a", "✓", "41s"],
      ];
  return (
    <div className="td-repo-page td-flaky">
      <header>
        <span>{c(locale, "测试历史", "TEST HISTORY")}</span>
        <b>login.e2e.ts</b>
        <em>commit 8fd21a</em>
      </header>
      <div className="td-run-table">
        <div>
          <span>run</span>
          <span>commit</span>
          <span>result</span>
          <span>time</span>
        </div>
        {rows.map((row) => (
          <div key={row[0]} className={row[2] === "×" ? "is-failed" : ""}>
            {row.map((cell) => (
              <span key={cell}>{cell}</span>
            ))}
          </div>
        ))}
      </div>
      {index === 2 && (
        <div className="td-trace-clue">
          <b>{c(locale, "共同线索", "Shared clue")}</b>
          <span>
            {c(
              locale,
              "4 次运行并行使用同一个 member@trip.test，登录状态相互覆盖。",
              "Four parallel runs use member@trip.test and overwrite one another's session.",
            )}
          </span>
        </div>
      )}
      <Proof>
        {mixed
          ? c(
              locale,
              "代码和提交都没变，结果却红绿交替；重试能隐藏问题，不能修复共享状态。",
              "Code and commit are unchanged but results alternate; retries hide the shared-state problem rather than fix it.",
            )
          : c(
              locale,
              "先固定同一提交连续运行，才能排除“代码本来就变了”。",
              "Repeatedly run the same commit first to rule out changing code.",
            )}
      </Proof>
    </div>
  );
}
