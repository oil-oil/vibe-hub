"use client";

import { t, type CssVariables, type VisualProps } from "./shared";

export function HallucinationVisual({ locale, index }: VisualProps) {
  return (
    <div className={`verification-workbench state-${index}`}>
      <div className="claim-bar">
        <small>
          {locale === "en" ? "Sample AI travel guide · unverified" : "示例 AI 旅行攻略 · 尚未核验"}
        </small>
        <p>
          {locale === "en"
            ? "“The city museum is open until 10 PM on Mondays. Go at night to avoid crowds.”"
            : "“城市博物馆周一开放到 22:00，晚上去人少。”"}
        </p>
        <span>{locale === "en" ? "opening time needs checking" : "开放时间需要核实"}</span>
      </div>
      {index === 0 && (
        <div className="claim-focus">
          <span>{locale === "en" ? "MON · 8:00 PM" : "周一 · 20:00"}</span>
          <strong>
            {locale === "en"
              ? "It is already in the itinerary, but no official hours were checked."
              : "行程已经排上了，但还没查官方开放时间。"}
          </strong>
        </div>
      )}
      {index === 1 && (
        <div className="evidence-list">
          <div>
            <span>{locale === "en" ? "Official website" : "官方网站"}</span>
            <code>
              {locale === "en" ? "Open Tue–Sun · 9:00 AM–5:00 PM" : "周二至周日开放 · 09:00–17:00"}
            </code>
            <b>×</b>
          </div>
          <div>
            <span>{locale === "en" ? "Reservation page" : "预约页面"}</span>
            <code>{locale === "en" ? "Monday · unavailable" : "周一 · 不可预约"}</code>
            <b>×</b>
          </div>
          <div>
            <span>{locale === "en" ? "Daily sessions" : "当天场次"}</span>
            <code>{locale === "en" ? "Monday · no sessions" : "周一 · 没有场次"}</code>
            <b>×</b>
          </div>
        </div>
      )}
      {index === 2 && (
        <div className="verification-verdict">
          <span>{locale === "en" ? "CHECKED ITINERARY" : "核验后的行程"}</span>
          <del>{locale === "en" ? "Mon · 8:00 PM · Museum" : "周一 20:00 · 博物馆"}</del>
          <strong>
            {locale === "en"
              ? "Closed on Monday. Remove the evening visit."
              : "周一闭馆，删掉晚间安排。"}
          </strong>
          <small>
            {locale === "en"
              ? "Official website, reservations, and sessions agree"
              : "官网、预约页和当天场次一致"}
          </small>
        </div>
      )}
    </div>
  );
}

export function ChatUiVisual({ locale, index }: VisualProps) {
  const generating = index === 1;
  const complete = index === 2;
  const failed = index === 3;
  const assistantReply = generating
    ? locale === "en"
      ? "Reading your saved places and building the itinerary…"
      : "正在读取你收藏的地点并安排行程…"
    : complete
      ? locale === "en"
        ? "Day 1: old town and night market. Day 2: beach and lighthouse."
        : "第一天逛古城和夜市，第二天去海边和灯塔。"
      : locale === "en"
        ? "The network failed before the answer finished."
        : "网络中断，回答没有发送完成。";
  return (
    <div className={`chat-ui-window state-${index}`}>
      <header>
        <span aria-hidden="true">●</span>
        <strong>{locale === "en" ? "Project assistant" : "项目助手"}</strong>
        <small>
          {generating
            ? locale === "en"
              ? "Generating"
              : "正在生成"
            : locale === "en"
              ? "Online"
              : "在线"}
        </small>
      </header>
      <main>
        <p className="chat-user">
          {locale === "en"
            ? "Plan a two-day weekend trip, with no more than two places per day."
            : "帮我安排两天周末旅行，每天不要超过两个地方。"}
        </p>
        {index > 0 && <p className={`chat-assistant${failed ? " error" : ""}`}>{assistantReply}</p>}
      </main>
      <div className="chat-ui-composer">
        <span>
          {failed
            ? locale === "en"
              ? "Your message is still here"
              : "输入内容仍然保留"
            : locale === "en"
              ? "Write a message…"
              : "输入消息…"}
        </span>
        <button type="button">{failed ? (locale === "en" ? "Retry" : "重试") : "↑"}</button>
      </div>
      <footer>
        {index === 0
          ? locale === "en"
            ? "Ready to send"
            : "可以发送"
          : generating
            ? locale === "en"
              ? "Stop generating"
              : "可以停止生成"
            : complete
              ? locale === "en"
                ? "Answer complete"
                : "回答完成"
              : locale === "en"
                ? "Failed · retry available"
                : "发送失败 · 可以重试"}
      </footer>
    </div>
  );
}

export function ResponsiveVisual({ locale, index }: VisualProps) {
  const widths = [1440, 768, 390];
  const columns = [3, 2, 1][index];
  return (
    <div className={`responsive-canvas columns-${columns}`}>
      <div className="viewport-ruler">
        <i></i>
        <strong>{widths[index]} px</strong>
        <i></i>
      </div>
      <div className="responsive-page">
        <header>
          <b>VibeHub</b>
          <nav>
            {index === 2 ? "☰" : locale === "en" ? "Learn  Search  About" : "学习　搜索　关于"}
          </nav>
        </header>
        <div className="responsive-content">
          {[1, 2, 3].map((item) => (
            <article key={item}>
              <i></i>
              <strong>{locale === "en" ? `Course ${item}` : `课程 ${item}`}</strong>
              <span></span>
              <button type="button">{locale === "en" ? "Open" : "查看"}</button>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

const SEARCH_ITEMS = [
  {
    title: ["退款政策", "Refund policy"],
    meta: ["帮助文档 · 退款", "Help article · refund"],
    match: true,
  },
  {
    title: ["订单退款进度", "Order refund status"],
    meta: ["项目 · 售后", "Project · support"],
    match: true,
  },
  {
    title: ["新用户引导", "New user onboarding"],
    meta: ["项目 · 增长", "Project · growth"],
    match: false,
  },
  {
    title: ["发票下载", "Invoice download"],
    meta: ["帮助文档 · 账单", "Help article · billing"],
    match: false,
  },
];

export function SearchVisual({ locale, index }: VisualProps) {
  const searching = index > 0;
  const visible = index === 2 ? SEARCH_ITEMS.filter((item) => item.match) : SEARCH_ITEMS;
  return (
    <div className="search-workbench">
      <header>
        <strong>{locale === "en" ? "Projects and help" : "项目与帮助"}</strong>
        <span>
          {index === 2
            ? `2 ${locale === "en" ? "matches" : "条匹配"}`
            : `4 ${locale === "en" ? "items" : "条内容"}`}
        </span>
      </header>
      <div className="search-field">
        <span>⌕</span>
        <strong>
          {searching
            ? locale === "en"
              ? "refund"
              : "退款"
            : locale === "en"
              ? "Search by name or keyword"
              : "按名称或关键词搜索"}
        </strong>
        {searching && <button type="button">×</button>}
      </div>
      <div className="search-results">
        {visible.map((item) => (
          <article className={searching && item.match ? "match" : ""} key={item.title[0]}>
            <i></i>
            <div>
              <strong>{t(item.title, locale)}</strong>
              <span>{t(item.meta, locale)}</span>
            </div>
            {searching && item.match && <mark>{locale === "en" ? "refund" : "退款"}</mark>}
          </article>
        ))}
      </div>
    </div>
  );
}

const TASK_ROWS = [
  {
    task: ["修复登录错误", "Fix sign-in error"],
    status: ["待处理", "Pending"],
    owner: ["我", "Me"],
    due: ["本周", "This week"],
    pending: true,
    thisWeek: true,
  },
  {
    task: ["更新帮助文档", "Update help article"],
    status: ["进行中", "In progress"],
    owner: ["小周", "Mia"],
    due: ["下周", "Next week"],
    pending: false,
    thisWeek: false,
  },
  {
    task: ["检查手机布局", "Check mobile layout"],
    status: ["待处理", "Pending"],
    owner: ["我", "Me"],
    due: ["本周", "This week"],
    pending: true,
    thisWeek: true,
  },
  {
    task: ["审核新封面", "Review new cover"],
    status: ["待处理", "Pending"],
    owner: ["我", "Me"],
    due: ["下周", "Next week"],
    pending: true,
    thisWeek: false,
  },
  {
    task: ["整理旧截图", "Organize screenshots"],
    status: ["已完成", "Done"],
    owner: ["我", "Me"],
    due: ["昨天", "Yesterday"],
    pending: false,
    thisWeek: false,
  },
];

export function FilterVisual({ locale, index }: VisualProps) {
  const rows = TASK_ROWS.filter(
    (row) => index === 0 || (row.pending && (index === 1 || row.thisWeek)),
  );
  return (
    <div className="filter-table">
      <header>
        <strong>{locale === "en" ? "Tasks" : "任务"}</strong>
        <span>
          {rows.length} {locale === "en" ? "shown" : "条显示中"}
        </span>
      </header>
      <div className="filter-controls">
        <button type="button" className={index >= 1 ? "on" : ""}>
          {locale === "en" ? "Status: pending" : "状态：待处理"}
        </button>
        <button type="button" className={index >= 2 ? "on" : ""}>
          {locale === "en" ? "Due: this week" : "期限：本周"}
        </button>
      </div>
      <div className="filter-head">
        <span>{locale === "en" ? "Task" : "任务"}</span>
        <span>{locale === "en" ? "Status" : "状态"}</span>
        <span>{locale === "en" ? "Owner" : "负责人"}</span>
        <span>{locale === "en" ? "Due" : "期限"}</span>
      </div>
      {rows.map((row) => (
        <div className="filter-row" key={row.task[0]}>
          <strong>{t(row.task, locale)}</strong>
          <span>{t(row.status, locale)}</span>
          <span>{t(row.owner, locale)}</span>
          <span>{t(row.due, locale)}</span>
        </div>
      ))}
    </div>
  );
}

const CHART_DATA = [
  ["1月", "Jan", 42],
  ["2月", "Feb", 61],
  ["3月", "Mar", 54],
  ["4月", "Apr", 78],
  ["5月", "May", 69],
  ["6月", "Jun", 91],
];

export function ChartVisual({ locale, index }: VisualProps) {
  return (
    <div className={`chart-workbench state-${index}`}>
      {index === 0 ? (
        <table>
          <thead>
            <tr>
              <th>{locale === "en" ? "Month" : "月份"}</th>
              <th>{locale === "en" ? "Orders" : "订单数"}</th>
            </tr>
          </thead>
          <tbody>
            {CHART_DATA.map(([zh, en, value]) => (
              <tr key={zh}>
                <td>{locale === "en" ? en : zh}</td>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="orders-chart">
          <span className="chart-axis">100</span>
          {CHART_DATA.map(([zh, en, value]) => (
            <div
              className={index === 2 && (value === 42 || value === 91) ? "annotated" : ""}
              key={zh}
            >
              <i style={{ "--height": `${value}%` } as CssVariables}></i>
              <span>{locale === "en" ? en : zh}</span>
              {index === 2 && (value === 42 || value === 91) && (
                <b>
                  {value === 91
                    ? locale === "en"
                      ? "Highest 91"
                      : "最高 91"
                    : locale === "en"
                      ? "Lowest 42"
                      : "最低 42"}
                </b>
              )}
            </div>
          ))}
        </div>
      )}
      <p className="visual-outcome">
        {index === 0
          ? locale === "en"
            ? "Six values are accurate, but their pattern takes effort to compare."
            : "六个数都准确，但还需要逐个比较才能看出高低。"
          : locale === "en"
            ? "Same six values; bar length makes the difference visible."
            : "还是这六个数，柱子的长度让差异直接可见。"}
      </p>
    </div>
  );
}

export function DarkModeVisual({ locale, index }: VisualProps) {
  const dark = index === 0 || index === 2;
  const selected =
    index === 0
      ? locale === "en"
        ? "System · dark"
        : "跟随系统 · 当前深色"
      : index === 1
        ? locale === "en"
          ? "Light"
          : "浅色"
        : locale === "en"
          ? "Dark"
          : "深色";
  return (
    <div className={`theme-settings ${dark ? "dark" : "light"}`}>
      <aside>
        <strong>{locale === "en" ? "Travel preferences" : "旅行偏好"}</strong>
        <span>{selected}</span>
        <div>
          {["跟随系统", "浅色", "深色"].map((item, itemIndex) => (
            <i className={itemIndex === index ? "on" : ""} key={item}>
              {locale === "en" ? ["System", "Light", "Dark"][itemIndex] : item}
            </i>
          ))}
        </div>
      </aside>
      <main>
        <header>
          <b>{locale === "en" ? "Weekend trip" : "周末旅行"}</b>
          <button type="button">{locale === "en" ? "Save" : "保存"}</button>
        </header>
        <section>
          <small>{locale === "en" ? "ITINERARY" : "行程"}</small>
          <h3>{locale === "en" ? "Trip preferences" : "行程偏好"}</h3>
          <label>
            {locale === "en" ? "Destination" : "目的地"}
            <input value={locale === "en" ? "Hangzhou" : "杭州"} readOnly />
          </label>
          <p>{locale === "en" ? "Departure date is still missing" : "还没有填写出发日期"}</p>
        </section>
      </main>
    </div>
  );
}

export function DesignTokenVisual({ locale, index }: VisualProps) {
  const changed = index > 0;
  const applied = index === 2;
  const color = changed ? "#3156d3" : "#374151";
  return (
    <div
      className={`token-workbench state-${index}`}
      style={{ "--token-color": applied ? color : "#374151" } as CssVariables}
    >
      <div className="token-editor">
        <header>
          <span>tokens.css</span>
          <small>
            {index === 1
              ? locale === "en"
                ? "edited"
                : "已修改"
              : locale === "en"
                ? "shared source"
                : "共享来源"}
          </small>
        </header>
        <code>
          <i>12</i> --color-action: <mark>{color}</mark>;
        </code>
      </div>
      <div className="token-link-line" aria-hidden="true">
        <i></i>
        <i></i>
        <i></i>
      </div>
      <div className="token-component-row">
        <button type="button">{locale === "en" ? "View itinerary" : "查看行程"}</button>
        <label>
          {locale === "en" ? "Destination" : "目的地"}
          <input value={locale === "en" ? "Hangzhou" : "杭州"} readOnly />
        </label>
        <article>
          <span>{locale === "en" ? "Selected" : "已选中"}</span>
          <strong>{locale === "en" ? "Coastal route" : "海边路线"}</strong>
        </article>
      </div>
      <p className="visual-outcome">
        {index === 0
          ? locale === "en"
            ? "Three components read one named value."
            : "三个组件都引用同一个命名值。"
          : index === 1
            ? locale === "en"
              ? "Only the token source changes."
              : "现在只修改设计令牌的值。"
            : locale === "en"
              ? "Button, focus, and selected state update together."
              : "按钮、焦点和选中状态一起更新。"}
      </p>
    </div>
  );
}
