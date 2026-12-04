"use client";

import { BrowserBar, Proof, Tick, c, type VisualProps } from "./shared";

export function AcceptanceCriteria({ locale, index }: VisualProps) {
  const checking = index > 0;
  const done = index === 2;
  return (
    <div className="td-app td-acceptance">
      <BrowserBar
        address="trip.local/hangzhou-weekend"
        badge={done ? c(locale, "验收 3/3", "Accepted 3/3") : c(locale, "草稿", "Draft")}
      />
      <div className="td-acceptance-body">
        <aside className="td-criteria-list">
          <small>{c(locale, "验收清单", "ACCEPTANCE CHECKLIST")}</small>
          <Tick state={checking ? "pass" : "idle"}>
            {c(locale, "保存后出现行程", "Trip appears after save")}
          </Tick>
          <Tick state={done ? "pass" : "idle"}>
            {c(locale, "刷新后内容还在", "Trip remains after refresh")}
          </Tick>
          <Tick state={done ? "pass" : "idle"}>
            {c(locale, "错误日期给出改法", "Invalid dates explain the fix")}
          </Tick>
        </aside>
        <main className="td-itinerary">
          <div className="td-itinerary-title">
            <span>{c(locale, "杭州 · 周末双人行", "Hangzhou · Weekend for two")}</span>
            <b>¥1,240</b>
          </div>
          <div className="td-trip-line">
            <time>09:30</time>
            <i></i>
            <span>
              <b>{c(locale, "西湖断桥", "West Lake")}</b>
              <small>{c(locale, "步行 40 分钟", "40 min walk")}</small>
            </span>
          </div>
          <div className="td-trip-line">
            <time>14:00</time>
            <i></i>
            <span>
              <b>{c(locale, "浙江美术馆", "Zhejiang Art Museum")}</b>
              <small>{c(locale, "雨天备选 · 室内", "Rain plan · indoors")}</small>
            </span>
          </div>
          <div className={done ? "td-date-note is-valid" : "td-date-note"}>
            <b>{done ? "✓" : "!"}</b>
            {done
              ? c(locale, "刷新后仍显示这份行程", "This itinerary remains after refresh")
              : c(locale, "结束日期不能早于开始日期", "End date cannot be before start date")}
          </div>
        </main>
      </div>
      <Proof>
        {done
          ? c(
              locale,
              "不是“看起来不错”，而是 3 个页面结果都已实际出现。",
              "Not “looks good”: all three page results actually appeared.",
            )
          : c(
              locale,
              "左边每一条，都必须能在右边真实页面找到证据。",
              "Every item on the left must have evidence in the real page on the right.",
            )}
      </Proof>
    </div>
  );
}

export function TestCase({ locale, index }: VisualProps) {
  const acted = index > 0;
  const compared = index === 2;
  return (
    <div className="td-app td-test-case">
      <BrowserBar address="accounts.local/sign-in" badge="LOGIN-04" />
      <div className="td-login-scene">
        <aside>
          <small>{c(locale, "固定起点", "FIXED START")}</small>
          <b>member@trip.test</b>
          <span>{c(locale, "账号已注册 · 未登录", "Registered · signed out")}</span>
          <dl>
            <div>
              <dt>{c(locale, "操作", "Action")}</dt>
              <dd>{c(locale, "输入错误密码后登录", "Sign in with a wrong password")}</dd>
            </div>
            <div>
              <dt>{c(locale, "预期", "Expected")}</dt>
              <dd>{c(locale, "留在本页并说明原因", "Stay here and explain why")}</dd>
            </div>
          </dl>
        </aside>
        <form>
          <h3>{c(locale, "登录旅行账户", "Sign in to your trip account")}</h3>
          <label>
            {c(locale, "邮箱", "Email")}
            <span>member@trip.test</span>
          </label>
          <label>
            {c(locale, "密码", "Password")}
            <span>{acted ? "wrong-2026" : "••••••••••"}</span>
          </label>
          <button type="button">{c(locale, "登录", "Sign in")}</button>
          {acted && (
            <p className="td-form-error">
              ! {c(locale, "密码不正确，请重新输入", "Incorrect password. Try again.")}
            </p>
          )}
        </form>
      </div>
      <Proof>
        {compared
          ? c(
              locale,
              "实际结果与预期一致：没有进入账户页，错误说明紧邻密码框。",
              "Actual matches expected: no account page, and the explanation sits by the password field.",
            )
          : c(
              locale,
              "相同账号、相同输入、相同操作，别人才可以重复这次检查。",
              "The same account, input, and action make this check repeatable.",
            )}
      </Proof>
    </div>
  );
}

export function UnitTest({ locale, index }: VisualProps) {
  return (
    <div className="td-workbench td-unit">
      <header>
        <b>price.test.js</b>
        <span>{c(locale, "只测试价格计算", "price calculation only")}</span>
      </header>
      <div className="td-editor-layout">
        <nav>
          <span>src</span>
          <b>price.js</b>
          <span>tests</span>
          <b className="is-selected">price.test.js</b>
        </nav>
        <pre>
          <code>
            <em>1</em> import {"{"} calculateTotal {"}"} from &quot;../price&quot;;{"\n"}
            <em>2</em>
            {"\n"}
            <em>3</em> test(&quot;adds 8% tax&quot;, () =&gt; {"{"}
            {"\n"}
            <em>4</em> const result = calculateTotal(<mark>100, 0.08</mark>);{"\n"}
            <em>5</em> expect(result).toBe(<mark>108</mark>);{"\n"}
            <em>6</em> {"}"});
          </code>
        </pre>
      </div>
      <div className="td-terminal-panel">
        <span>$ npm test price.test.js</span>
        <b>
          {index === 0
            ? c(locale, "等待运行", "waiting")
            : index === 1
              ? c(locale, "RUNS  price.test.js", "RUNS  price.test.js")
              : "✓ price.test.js  (1 passed)"}
        </b>
        <small>
          {c(locale, "支付、登录、数据库：未启动", "Payment, login, database: not started")}
        </small>
      </div>
      <Proof>
        {index === 2
          ? c(
              locale,
              "输入 100 和 0.08，只运行一个函数，输出 108 即通过。",
              "Inputs 100 and 0.08 run one function; output 108 passes.",
            )
          : c(
              locale,
              "外部服务没有进入这个工作区，所以失败更容易指向价格函数本身。",
              "External services never enter this workspace, so a failure points more directly to the price function.",
            )}
      </Proof>
    </div>
  );
}

export function IntegrationTest({ locale, index }: VisualProps) {
  const sent = index > 0;
  const saved = index === 2;
  return (
    <div className="td-workbench td-integration">
      <header>
        <b>{c(locale, "旅行预订", "Trip booking")}</b>
        <code>BK-2048</code>
      </header>
      <div className="td-integration-grid">
        <section className="td-booking-form">
          <label>
            {c(locale, "姓名", "Name")}
            <span>{c(locale, "小林", "Lin")}</span>
          </label>
          <label>
            {c(locale, "出发日期", "Departure")}
            <span>2026-08-08</span>
          </label>
          <button>
            {sent ? c(locale, "已提交", "Submitted") : c(locale, "确认预订", "Book trip")}
          </button>
        </section>
        <section className="td-network-pane">
          <small>NETWORK</small>
          <b className={sent ? "is-live" : ""}>POST /bookings</b>
          <pre>
            {sent
              ? '{\n  "id": "BK-2048",\n  "date": "2026-08-08"\n}'
              : c(locale, "等待页面请求…", "Waiting for page request…")}
          </pre>
        </section>
        <section className="td-record-table">
          <small>bookings</small>
          <div className="td-table-head">
            <span>id</span>
            <span>date</span>
            <span>status</span>
          </div>
          {saved ? (
            <div className="td-table-row is-new">
              <b>BK-2048</b>
              <span>2026-08-08</span>
              <span>confirmed</span>
            </div>
          ) : (
            <div className="td-table-empty">{c(locale, "尚无新记录", "No new row yet")}</div>
          )}
        </section>
      </div>
      <Proof>
        {saved
          ? c(
              locale,
              "表单请求与数据库新行使用同一个 BK-2048，模块交接成功。",
              "The request and new database row share BK-2048, proving the handoff worked.",
            )
          : c(
              locale,
              "这里同时看页面请求和存储结果，检查的是两个模块的连接处。",
              "Looking at both the page request and stored result checks the connection between modules.",
            )}
      </Proof>
    </div>
  );
}

export function E2ETest({ locale, index }: VisualProps) {
  return (
    <div className="td-app td-e2e">
      <BrowserBar
        address={`trip.local/${index === 0 ? "hangzhou" : index === 1 ? "checkout" : "confirmation/BK-2048"}`}
      />
      <div className="td-journey">
        <ol>
          <li className={index >= 0 ? "is-done" : ""}>{c(locale, "选行程", "Choose")}</li>
          <li className={index >= 1 ? "is-done" : ""}>{c(locale, "付款", "Pay")}</li>
          <li className={index >= 2 ? "is-done" : ""}>{c(locale, "确认", "Confirm")}</li>
        </ol>
        {index === 0 && (
          <main className="td-trip-product">
            <span>{c(locale, "周末精选", "WEEKEND PICK")}</span>
            <h3>{c(locale, "杭州两日慢游", "Two slow days in Hangzhou")}</h3>
            <p>{c(locale, "西湖 · 龙井村 · 美术馆", "West Lake · Longjing · Art Museum")}</p>
            <button>{c(locale, "选择这趟行程", "Choose this trip")}</button>
          </main>
        )}
        {index === 1 && (
          <main className="td-checkout">
            <div>
              <label>
                {c(locale, "持卡人", "Cardholder")}
                <span>LIN XIAO</span>
              </label>
              <label>
                {c(locale, "卡号", "Card number")}
                <span>•••• 4242</span>
              </label>
            </div>
            <aside>
              <small>{c(locale, "应付", "TOTAL")}</small>
              <b>¥1,240</b>
              <button>{c(locale, "支付并预订", "Pay and book")}</button>
            </aside>
          </main>
        )}
        {index === 2 && (
          <main className="td-confirmation">
            <i>✓</i>
            <span>{c(locale, "预订成功", "Booking confirmed")}</span>
            <h3>BK-2048</h3>
            <p>
              {c(
                locale,
                "确认邮件已发送至 member@trip.test",
                "Confirmation sent to member@trip.test",
              )}
            </p>
          </main>
        )}
      </div>
      <Proof>
        {c(
          locale,
          "同一个浏览器从用户入口一路操作到确认号，页面、接口和数据都在真实链路中。",
          "One browser operates from the user entry to a confirmation number across the real page, API, and data path.",
        )}
      </Proof>
    </div>
  );
}

export function SmokeTest({ locale, index }: VisualProps) {
  const states =
    index === 0
      ? ["idle", "idle", "idle"]
      : index === 1
        ? ["pass", "fail", "idle"]
        : ["pass", "pass", "pass"];
  return (
    <div className="td-deploy-console td-smoke">
      <header>
        <div>
          <small>{c(locale, "候选版本", "RELEASE CANDIDATE")}</small>
          <b>web v2.14.0</b>
        </div>
        <strong className={index === 1 ? "is-stop" : index === 2 ? "is-go" : ""}>
          {index === 1
            ? c(locale, "停止深测", "STOP")
            : index === 2
              ? c(locale, "进入深测", "CONTINUE")
              : c(locale, "待探测", "PENDING")}
        </strong>
      </header>
      <div className="td-live-preview">
        <BrowserBar address="rc-214.staging.trip.local" />
        <main>
          <b>TRIP</b>
          <span>{c(locale, "搜索目的地", "Search destinations")}</span>
          <button>{c(locale, "登录", "Sign in")}</button>
        </main>
      </div>
      <div className="td-probe-log">
        <Tick state={states[0]}>{c(locale, "GET / 返回 200", "GET / returns 200")}</Tick>
        <Tick state={states[1]}>{c(locale, "账号可以登录", "Account signs in")}</Tick>
        <Tick state={states[2]}>
          {c(locale, "GET /api/trips 返回 200", "GET /api/trips returns 200")}
        </Tick>
      </div>
      <Proof>
        {index === 1
          ? c(
              locale,
              "登录这个关键入口失败，后面昂贵而完整的测试先不跑。",
              "A key login probe failed, so deeper expensive tests stop here.",
            )
          : c(
              locale,
              "冒烟只快速确认新版本值得继续测试，不证明所有细节正确。",
              "Smoke checks only decide whether the build deserves deeper testing; they do not prove every detail.",
            )}
      </Proof>
    </div>
  );
}

export function RegressionTest({ locale, index }: VisualProps) {
  const compare = index === 2;
  return (
    <div className="td-app td-regression">
      <BrowserBar
        address="shop.local/checkout/order-778"
        badge={
          index === 0 ? c(locale, "基线", "Baseline") : c(locale, "税率改动后", "After tax change")
        }
      />
      <div className="td-receipt">
        <main>
          <h3>{c(locale, "订单结算", "Order checkout")}</h3>
          <div>
            <span>{c(locale, "旅行背包", "Travel backpack")}</span>
            <b>¥100</b>
          </div>
          <div>
            <span>{c(locale, "优惠券 SUMMER8", "Coupon SUMMER8")}</span>
            <b className={compare ? "is-pass" : ""}>−¥8</b>
          </div>
          <div>
            <span>{c(locale, "税费", "Tax")}</span>
            <b className={index > 0 ? "is-change" : ""}>{index === 0 ? "¥8" : "¥10"}</b>
          </div>
          <footer>
            <span>{c(locale, "实付", "Total")}</span>
            <strong>{index === 0 ? "¥100" : "¥102"}</strong>
          </footer>
          <button>{c(locale, "支付成功", "Payment succeeded")}</button>
        </main>
        <aside>
          <small>{c(locale, "旧流程复查", "EXISTING FLOW RERUN")}</small>
          <Tick state={compare ? "pass" : "idle"}>
            {c(locale, "优惠券仍生效", "Coupon still applies")}
          </Tick>
          <Tick state={compare ? "pass" : "idle"}>
            {c(locale, "支付仍成功", "Payment still succeeds")}
          </Tick>
          <Tick state={compare ? "pass" : "idle"}>
            {c(locale, "只有税费按需求变化", "Only tax changed as intended")}
          </Tick>
        </aside>
      </div>
      <Proof>
        {compare
          ? c(
              locale,
              "新税率生效，同时优惠券和支付这两条旧能力没有被改坏。",
              "The new tax works while the existing coupon and payment behavior still works.",
            )
          : c(
              locale,
              "先留住改动前基线，才知道后来哪些变化是预期、哪些是退步。",
              "Keep the pre-change baseline so later differences can be separated into intended changes and regressions.",
            )}
      </Proof>
    </div>
  );
}
