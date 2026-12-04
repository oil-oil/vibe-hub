import { useContext, useState } from "react";
import { useManualSteps, VisualChoices, VisualLocaleContext, VisualStage } from "../shared-runtime";
import { productText } from "./shared";

export function AbTestVisual() {
  const locale = useContext(VisualLocaleContext);
  const { index, select } = useManualSteps(3);
  const visitors = Array.from({ length: 12 }, (_, itemIndex) => itemIndex);
  return (
    <VisualStage
      label="A/B 测试随机分流与判断图解"
      className="product-concept-scene abtest-scene"
      onPrevious={() => select(index - 1)}
      onNext={() => select(index + 1)}
    >
      <VisualChoices
        items={[
          productText(locale, "同期随机分流", "Random assignment"),
          productText(locale, "按同一口径收集", "Measure consistently"),
          productText(locale, "达到规则再判断", "Decide by rule"),
        ]}
        index={index}
        onSelect={select}
        label={productText(locale, "选择实验阶段", "Choose experiment stage")}
      />
      <div className="abtest-flow">
        <div className="abtest-pool">
          <small>{productText(locale, "符合条件的新访客", "Eligible new visitors")}</small>
          <div>
            {visitors.map((item) => (
              <i key={item}></i>
            ))}
          </div>
        </div>
        <b className="abtest-split">50 / 50</b>
        <div className="abtest-variants">
          <section className="variant-a">
            <header>
              <b>A</b>
              <span>{productText(locale, "原版", "Control")}</span>
            </header>
            <button type="button">{productText(locale, "创建账号", "Create account")}</button>
            {index > 0 && <strong>120 / 600 · 20%</strong>}
          </section>
          <section className="variant-b">
            <header>
              <b>B</b>
              <span>{productText(locale, "新版", "Variant")}</span>
            </header>
            <button type="button">{productText(locale, "免费开始", "Start free")}</button>
            {index > 0 && <strong>138 / 600 · 23%</strong>}
          </section>
        </div>
        <div className={`abtest-result state-${index}`}>
          <small>
            {productText(locale, "主要指标：注册完成率", "Primary metric: sign-up completion")}
          </small>
          <b>
            {index < 2
              ? productText(locale, "还不能判断", "No decision yet")
              : productText(
                  locale,
                  "示例仍未达到预设停止条件",
                  "Example has not reached the predefined stopping rule",
                )}
          </b>
          <span>
            {productText(
              locale,
              "保护指标：错误率不能上升",
              "Guardrail: error rate must not increase",
            )}
          </span>
        </div>
      </div>
    </VisualStage>
  );
}

const FUNNEL_ALL = [
  ["访问", "Visit", 1000, 100],
  ["开始注册", "Start", 620, 62],
  ["提交资料", "Submit", 310, 31],
  ["完成注册", "Complete", 280, 28],
] as const;
const FUNNEL_MOBILE = [
  ["访问", "Visit", 600, 100],
  ["开始注册", "Start", 330, 55],
  ["提交资料", "Submit", 132, 22],
  ["完成注册", "Complete", 114, 19],
] as const;

export function ConversionFunnelVisual() {
  const locale = useContext(VisualLocaleContext);
  const [mobile, setMobile] = useState(false);
  const rows = mobile ? FUNNEL_MOBILE : FUNNEL_ALL;
  return (
    <VisualStage label="注册转化漏斗图解" className="product-concept-scene funnel-scene">
      <div className="scene-controls">
        <button
          type="button"
          className={!mobile ? "on" : ""}
          aria-pressed={!mobile}
          onClick={() => setMobile(false)}
        >
          {productText(locale, "全部用户", "All users")}
        </button>
        <button
          type="button"
          className={mobile ? "on" : ""}
          aria-pressed={mobile}
          onClick={() => setMobile(true)}
        >
          {productText(locale, "手机用户", "Mobile users")}
        </button>
      </div>
      <div className="funnel-workbench">
        <div className="funnel-chart">
          <small>
            {productText(
              locale,
              "示例数据 · 同一用户口径 · 7 天",
              "Example data · one user scope · 7 days",
            )}
          </small>
          {rows.map(([zhLabel, enLabel, count, width], rowIndex) => {
            const previous = rowIndex === 0 ? count : rows[rowIndex - 1]![2];
            const stepRate = Math.round((count / previous) * 100);
            return (
              <div className={rowIndex === 2 ? "largest-loss" : ""} key={zhLabel}>
                <span style={{ width: `${width}%` }}>
                  <b>{locale === "en" ? enLabel : zhLabel}</b>
                  <strong>{count.toLocaleString()}</strong>
                </span>
                <em>{rowIndex === 0 ? "100%" : `${stepRate}%`}</em>
              </div>
            );
          })}
        </div>
        <aside>
          <small>{productText(locale, "先调查", "Investigate first")}</small>
          <strong>{productText(locale, "开始注册 → 提交资料", "Start → Submit")}</strong>
          <p>
            {productText(
              locale,
              "步骤转化最低；先核对事件采集，再调查页面和规则。",
              "Lowest step conversion. Verify tracking before investigating the page and rules.",
            )}
          </p>
        </aside>
      </div>
    </VisualStage>
  );
}

const GANTT_TASKS = [
  { zh: "交互设计", en: "Interaction design", start: 1, duration: 3, tone: "design" },
  { zh: "功能开发", en: "Development", start: 4, duration: 5, tone: "build" },
  { zh: "功能测试", en: "Testing", start: 9, duration: 2, tone: "test" },
] as const;

export function GanttChartVisual() {
  const locale = useContext(VisualLocaleContext);
  const [delayed, setDelayed] = useState(false);
  return (
    <VisualStage label="甘特图延期影响图解" className="product-concept-scene gantt-scene">
      <div className="gantt-toolbar">
        <div>
          <small>{productText(locale, "版本", "Release")}</small>
          <strong>{productText(locale, "行程协作", "Trip collaboration")}</strong>
        </div>
        <button
          type="button"
          className={delayed ? "active" : ""}
          onClick={() => setDelayed((value) => !value)}
        >
          {delayed
            ? productText(locale, "恢复原计划", "Restore plan")
            : productText(locale, "模拟开发延期 2 天", "Delay development by 2 days")}
        </button>
      </div>
      <p className="gantt-scroll-hint">
        {productText(locale, "左右滑动查看完整排期", "Scroll sideways to see the full schedule")}
      </p>
      <div
        className="gantt-board"
        role="region"
        aria-label={productText(
          locale,
          "任务排期，可横向滚动",
          "Task schedule, scroll horizontally",
        )}
        tabIndex={0}
      >
        <div className="gantt-head">
          <b>{productText(locale, "任务", "Task")}</b>
          {Array.from({ length: 14 }, (_, day) => (
            <span key={day}>{day + 1}</span>
          ))}
        </div>
        {GANTT_TASKS.map((task, taskIndex) => {
          const offset = delayed && taskIndex > 0 ? 2 : 0;
          return (
            <div className="gantt-row" key={task.zh}>
              <strong>
                {locale === "en" ? task.en : task.zh}
                <small>{task.duration}d</small>
              </strong>
              <span
                className={`gantt-bar ${task.tone}${delayed && taskIndex > 0 ? " shifted" : ""}`}
                style={
                  {
                    "--gantt-start": String(task.start + offset),
                    "--gantt-span": String(task.duration),
                  } as React.CSSProperties
                }
              >
                {taskIndex === 1 && delayed ? productText(locale, "延期", "Delayed") : ""}
              </span>
            </div>
          );
        })}
        <div className="gantt-row milestone-row">
          <strong>{productText(locale, "发布", "Release")}</strong>
          <span
            className={`gantt-milestone${delayed ? " shifted" : ""}`}
            style={{ "--gantt-start": delayed ? "13" : "11" } as React.CSSProperties}
          >
            ◆
          </span>
        </div>
      </div>
      <p className={`gantt-impact${delayed ? " visible" : ""}`}>
        {delayed
          ? productText(
              locale,
              "开发推迟 2 天，依赖它的测试和发布里程碑一起后移。",
              "A two-day development delay moves dependent testing and the release milestone.",
            )
          : productText(
              locale,
              "依赖：交互设计 → 功能开发 → 功能测试 → 发布",
              "Dependency: design → development → testing → release",
            )}
      </p>
    </VisualStage>
  );
}

export function ProductDiscoveryVisual() {
  const locale = useContext(VisualLocaleContext);
  const [tab, setTab] = useState<"assumptions" | "evidence" | "decision">("assumptions");

  return (
    <VisualStage label="产品发现验证闭环图解" className="product-concept-scene discovery-scene">
      <div className="scene-controls">
        <button
          type="button"
          className={tab === "assumptions" ? "on" : ""}
          aria-pressed={tab === "assumptions"}
          onClick={() => setTab("assumptions")}
        >
          {productText(locale, "1. 写下假设", "1. Write assumptions")}
        </button>
        <button
          type="button"
          className={tab === "evidence" ? "on" : ""}
          aria-pressed={tab === "evidence"}
          onClick={() => setTab("evidence")}
        >
          {productText(locale, "2. 观察证据", "2. Observe evidence")}
        </button>
        <button
          type="button"
          className={tab === "decision" ? "on" : ""}
          aria-pressed={tab === "decision"}
          onClick={() => setTab("decision")}
        >
          {productText(locale, "3. 改变决定", "3. Change the decision")}
        </button>
      </div>

      <div className="discovery-workbench">
        <header>
          <span>{productText(locale, "示例研究记录", "Example research record")}</span>
          <b>{productText(locale, "提示词结果对比工具", "Prompt-result comparison tool")}</b>
        </header>

        {tab === "assumptions" && (
          <div className="discovery-hypothesis-sheet">
            <h4>
              {productText(
                locale,
                "现在只有想法，还没有用户证据",
                "There is an idea, but no user evidence yet",
              )}
            </h4>
            <dl>
              <div>
                <dt>{productText(locale, "价值", "Value")}</dt>
                <dd>
                  {productText(
                    locale,
                    "创作者经常需要并愿意使用结果对比",
                    "Creators frequently need and will use result comparison",
                  )}
                </dd>
              </div>
              <div>
                <dt>{productText(locale, "可用性", "Usability")}</dt>
                <dd>
                  {productText(
                    locale,
                    "新手能看懂双栏差异并完成选择",
                    "Beginners can understand two-column differences and choose",
                  )}
                </dd>
              </div>
              <div>
                <dt>{productText(locale, "可行性", "Feasibility")}</dt>
                <dd>
                  {productText(
                    locale,
                    "同一输入能稳定生成可比较的结果",
                    "The same input can produce comparable results reliably",
                  )}
                </dd>
              </div>
            </dl>
            <p>
              {productText(
                locale,
                "“我觉得用户会喜欢”不能放进证据栏。",
                "“I think users will like it” does not belong in the evidence column.",
              )}
            </p>
          </div>
        )}

        {tab === "evidence" && (
          <div className="discovery-evidence-layout">
            <article className="discovery-transcript">
              <small>
                {productText(
                  locale,
                  "访谈：追问最近一次真实操作",
                  "Interview: reconstruct the last real event",
                )}
              </small>
              <blockquote>
                {productText(
                  locale,
                  "“我把两个结果复制进表格，只想快速看出哪里不一样；导出格式不是现在的问题。”",
                  "“I paste two results into a sheet just to spot differences. Export formats are not the current problem.”",
                )}
              </blockquote>
              <p>
                {productText(
                  locale,
                  "记录的是已经发生的行为，不是对产品想法的礼貌评价。",
                  "This records past behavior, not polite feedback on the idea.",
                )}
              </p>
            </article>
            <article className="discovery-prototype">
              <small>
                {productText(
                  locale,
                  "低保真任务：找出两版差异",
                  "Low-fidelity task: find the difference",
                )}
              </small>
              <div>
                <span>{productText(locale, "结果 A", "Result A")}</span>
                <span>{productText(locale, "结果 B", "Result B")}</span>
              </div>
              <p>
                {productText(
                  locale,
                  "观察：用户先找差异，再问能否保存；没有打开“团队协作”。",
                  "Observed: the user looks for differences, then asks to save; team collaboration is ignored.",
                )}
              </p>
            </article>
          </div>
        )}

        {tab === "decision" && (
          <div className="discovery-decision-log">
            <header>
              <span>{productText(locale, "决策记录", "Decision log")}</span>
              <b>
                {productText(locale, "缩小范围后继续验证", "Narrow the scope and keep testing")}
              </b>
            </header>
            <div className="discovery-decision-options">
              <span>{productText(locale, "继续完整方案", "Build the full idea")}</span>
              <strong>{productText(locale, "先测双栏差异", "Test two-column diff")}</strong>
              <span>{productText(locale, "证据仍弱就暂停", "Pause if evidence stays weak")}</span>
            </div>
            <p>
              {productText(
                locale,
                "保留双栏比较和保存结果；暂不做团队协作与多种导出。下一轮继续观察是否有人重复使用。",
                "Keep two-column comparison and saving; defer collaboration and export formats. Next, observe repeated use.",
              )}
            </p>
          </div>
        )}
      </div>

      <p className="discovery-caption">
        {productText(
          locale,
          "产品发现的产出是有证据的下一步，不是自动批准立项。",
          "Discovery produces an evidence-backed next step, not automatic approval.",
        )}
      </p>
    </VisualStage>
  );
}

export function HeuristicEvaluationVisual() {
  const locale = useContext(VisualLocaleContext);
  const [tab, setTab] = useState<0 | 1 | 2>(0);
  const tabs = [
    productText(locale, "1. 走一遍任务", "1. Run the task"),
    productText(locale, "2. 记录问题", "2. Record issue"),
    productText(locale, "3. 修复后复查", "3. Recheck"),
  ];

  return (
    <VisualStage label="启发式评估走查图解" className="product-concept-scene heuristic-scene">
      <div className="scene-controls">
        {tabs.map((label, index) => (
          <button
            key={label}
            type="button"
            className={tab === index ? "on" : ""}
            aria-pressed={tab === index}
            onClick={() => setTab(index as 0 | 1 | 2)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="heuristic-workbench">
        <section className="heuristic-settings-page">
          <header>
            <span>{productText(locale, "设置 / 个人资料", "Settings / Profile")}</span>
            <b>{productText(locale, "任务：修改昵称并保存", "Task: edit nickname and save")}</b>
          </header>
          <label>
            <span>{productText(locale, "昵称", "Nickname")}</span>
            <input readOnly value={productText(locale, "林小猫", "Lin Cat")} />
          </label>
          <div className={`heuristic-save-state state-${tab}`}>
            <button type="button" disabled={tab === 2}>
              {tab === 2
                ? productText(locale, "已保存", "Saved")
                : productText(locale, "保存", "Save")}
            </button>
            <span>
              {tab === 0
                ? productText(locale, "点击后没有任何变化", "Nothing changes after click")
                : tab === 1
                  ? productText(
                      locale,
                      "问题已定位：状态不可见",
                      "Issue located: status is invisible",
                    )
                  : productText(locale, "保存中… → 保存成功", "Saving… → Saved")}
            </span>
          </div>
        </section>

        <aside className={`heuristic-issue-sheet state-${tab}`}>
          <header>
            <span>{productText(locale, "问题记录 #01", "Issue record #01")}</span>
            <b>
              {tab === 0
                ? productText(locale, "待记录", "Unrecorded")
                : tab === 1
                  ? productText(locale, "待修复", "Open")
                  : productText(locale, "已复查", "Rechecked")}
            </b>
          </header>
          <dl>
            <div>
              <dt>{productText(locale, "位置", "Location")}</dt>
              <dd>{productText(locale, "设置页 · 昵称表单", "Settings · nickname form")}</dd>
            </div>
            <div>
              <dt>{productText(locale, "步骤", "Steps")}</dt>
              <dd>{productText(locale, "改昵称 → 点击保存", "Edit nickname → Save")}</dd>
            </div>
            <div>
              <dt>{productText(locale, "原则", "Heuristic")}</dt>
              <dd>{productText(locale, "系统状态可见性", "Visibility of system status")}</dd>
            </div>
            <div>
              <dt>{productText(locale, "影响", "Impact")}</dt>
              <dd>
                {productText(
                  locale,
                  "用户可能重复提交，也不知道是否成功",
                  "Users may resubmit and cannot tell whether it worked",
                )}
              </dd>
            </div>
          </dl>
        </aside>
      </div>

      <p className="heuristic-caption">
        {productText(
          locale,
          "复查通过只说明这个已知问题改善了；真实用户是否看懂仍要另测。",
          "Passing the recheck proves this known issue improved; real-user comprehension still needs testing.",
        )}
      </p>
    </VisualStage>
  );
}

/* ---- 埋点：重复触发、发送与接收分开核对 ---- */

type TrackedEvent = {
  id: number;
  status: "triggered" | "sent" | "received";
};

export function EventTrackingVisual() {
  const locale = useContext(VisualLocaleContext);
  const [events, setEvents] = useState<TrackedEvent[]>([]);
  const triggeredCount = events.length;
  const sentCount = events.filter((event) => event.status !== "triggered").length;
  const receivedCount = events.filter((event) => event.status === "received").length;
  const pendingCount = triggeredCount - sentCount;
  const sendLabel = productText(locale, "发送待发送事件", "Send pending events");
  const receiveLabel = productText(locale, "模拟平台收到事件", "Simulate platform receipt");
  const resetLabel = productText(locale, "重置测试", "Reset test");
  const latest = events.slice(-4).reverse();

  return (
    <VisualStage
      label={productText(
        locale,
        "埋点事件触发、发送和接收演示",
        "Event trigger, send, and receipt demonstration",
      )}
      className="track-scene"
    >
      <div className="track-layout">
        <div className="track-page">
          <div className="track-page-head">
            <i></i>
            <span>example.com</span>
          </div>
          <div className="track-page-body">
            <i className="mk-line" style={{ width: "60%" }}></i>
            <button
              type="button"
              className="track-cta"
              onClick={() =>
                setEvents((previous) => [
                  ...previous,
                  { id: previous.length + 1, status: "triggered" },
                ])
              }
            >
              {productText(locale, "立即试用", "Start trial")}
            </button>
            <small aria-live="polite">
              {pendingCount > 0
                ? productText(
                    locale,
                    `已触发 ${pendingCount} 条，尚未发送`,
                    `${pendingCount} triggered, not sent yet`,
                  )
                : productText(locale, `已触发 ${triggeredCount} 条`, `${triggeredCount} triggered`)}
            </small>
          </div>
        </div>
        <span className="track-arrow" aria-hidden="true">
          →
        </span>
        <div className={`track-backend${receivedCount > 0 ? " on" : ""}`}>
          <div className="track-backend-head">
            <b>{productText(locale, "统计调试视图", "Analytics debug view")}</b>
            <span aria-live="polite">
              {receivedCount > 0
                ? productText(locale, `收到 ${receivedCount} 条`, `${receivedCount} received`)
                : productText(locale, "等待事件", "Waiting for events")}
            </span>
          </div>
          <div className="track-backend-rows">
            <span className="track-backend-row">
              <i>{productText(locale, "触发", "Triggered")}</i>
              <code>{triggeredCount}</code>
            </span>
            <span className="track-backend-row">
              <i>{productText(locale, "已发送", "Sent")}</i>
              <code>{sentCount}</code>
            </span>
            <span className="track-backend-row">
              <i>{productText(locale, "已接收", "Received")}</i>
              <code>{receivedCount}</code>
            </span>
            {latest.map((event) => (
              <span className="track-backend-row" key={event.id}>
                <i>#{event.id}</i>
                <code>
                  start_trial · page_source=home ·{" "}
                  {productText(
                    locale,
                    event.status === "triggered"
                      ? "待发送"
                      : event.status === "sent"
                        ? "已发送，待接收"
                        : "平台已收到",
                    event.status === "triggered"
                      ? "triggered"
                      : event.status === "sent"
                        ? "sent · awaiting receipt"
                        : "received by platform",
                  )}
                </code>
              </span>
            ))}
          </div>
          <div className="scene-controls compact">
            <button
              type="button"
              onClick={() =>
                setEvents((previous) =>
                  previous.map((event) =>
                    event.status === "triggered" ? { ...event, status: "sent" } : event,
                  ),
                )
              }
              disabled={pendingCount === 0}
            >
              {sendLabel}
            </button>
            <button
              type="button"
              onClick={() =>
                setEvents((previous) =>
                  previous.map((event) =>
                    event.status === "sent" ? { ...event, status: "received" } : event,
                  ),
                )
              }
              disabled={sentCount === receivedCount}
            >
              {receiveLabel}
            </button>
            <button type="button" onClick={() => setEvents([])} disabled={events.length === 0}>
              {resetLabel}
            </button>
          </div>
        </div>
      </div>
      <p className="scene-caption">
        {productText(
          locale,
          "这是教学模拟：点击会先触发，手动按钮再推进发送和模拟接收。真实 SDK 通常按配置自动发送；调试视图收到事件能核对测试链路，但不等于汇总报表已更新。",
          "This is a teaching simulation: a click triggers an event, and the controls advance it to sent and simulated receipt. Real SDKs usually send according to configuration; seeing a test event in a debug view checks the path but does not mean aggregate reports have updated.",
        )}
      </p>
    </VisualStage>
  );
}
