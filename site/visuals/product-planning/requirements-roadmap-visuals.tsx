import { useContext, useState } from "react";
import { useManualSteps, VisualChoices, VisualLocaleContext, VisualStage } from "../shared-runtime";
import { productText } from "./shared";

const UF_MAIN = [
  { id: "entry", kind: "node", who: "入口", label: "进入预约页" },
  { id: "slot", kind: "node", who: "操作", label: "选择时段" },
  { id: "judge1", kind: "judge", who: "判断", label: "有可用时段？" },
  { id: "form", kind: "node", who: "操作", label: "填写资料" },
  { id: "submit", kind: "node", who: "操作", label: "提交预约" },
  { id: "judge2", kind: "judge", who: "判断", label: "提交成功？" },
  { id: "done", kind: "ok", who: "终点", label: "预约成功" },
];

const UF_BRANCHES = [
  { from: 2, label: "提示近期无号，返回重选时段" },
  { from: 5, label: "标出错误项，保留已填内容" },
];

const UF_CAPTIONS = [
  "先说明角色、目标和进入场景：访客从服务页进入预约。",
  "只保留推动目标前进的关键动作，不必记录每一次点击。",
  "真正影响去向的条件画成分支：没有可用时段时，用户去哪？",
  "同时写清用户做什么、系统怎样回应。",
  "提交是推动目标的关键动作，结果必须明确。",
  "第二个影响去向的条件：提交可能成功，也可能失败。",
  "成功终点要可确认：用户看到预约成功的凭证。",
  "两类失败分支都要有恢复路径，不能只画理想路线。",
];

export function UserFlowVisual() {
  const { index: step, select: setStep } = useManualSteps(UF_CAPTIONS.length);
  const branchMode = step === UF_CAPTIONS.length - 1;
  return (
    <VisualStage
      label="User Flow 预约流程分支图解"
      className="uf-scene"
      onPrevious={() => setStep(step - 1)}
      onNext={() => setStep(step + 1)}
    >
      <div className="uf-flow">
        <div className="uf-main">
          {UF_MAIN.map((node, index) => (
            <div className="uf-leg" key={node.id}>
              <button
                type="button"
                className={`uf-step uf-${node.kind} visual-selectable${!branchMode && index === step ? " current" : ""}`}
                aria-pressed={!branchMode && index === step}
                onClick={() => setStep(index)}
              >
                <small>{node.who}</small>
                <strong>{node.label}</strong>
              </button>
              {index < UF_MAIN.length - 1 && (
                <i className="uf-arrow" aria-hidden="true">
                  {node.kind === "judge" ? "是 →" : "→"}
                </i>
              )}
            </div>
          ))}
        </div>
        <div className="uf-branches">
          {UF_BRANCHES.map((branch, index) => (
            <button
              type="button"
              className={`uf-branch visual-selectable${branchMode || step === branch.from ? " current" : ""}`}
              aria-pressed={branchMode}
              onClick={() => setStep(UF_CAPTIONS.length - 1)}
              key={branch.label}
            >
              <small>否 ↳</small>
              <span>{branch.label}</span>
              {index === 0 && <em>↩ 回到“选择时段”</em>}
              {index === 1 && <em>↩ 回到“填写资料”</em>}
            </button>
          ))}
        </div>
      </div>
      <p className="scene-caption" aria-live="polite">
        {UF_CAPTIONS[step]}
      </p>
      <p className="stage-conclusion">
        一张 User Flow 聚焦一个角色的一项目标：主路径之外，失败和恢复路径也要画出来。
      </p>
    </VisualStage>
  );
}

export function UserStoryVisual() {
  const locale = useContext(VisualLocaleContext);
  const { index, select } = useManualSteps(3);
  const steps = [
    productText(locale, "只有功能名", "Feature label"),
    productText(locale, "补齐用户目标", "Add user goal"),
    productText(locale, "连接验收", "Connect acceptance"),
  ];
  return (
    <VisualStage
      label="用户故事从功能名到可验收需求图解"
      className="product-concept-scene story-scene"
      onPrevious={() => select(index - 1)}
      onNext={() => select(index + 1)}
    >
      <VisualChoices
        items={steps}
        index={index}
        onSelect={select}
        label={productText(locale, "选择用户故事状态", "Choose user-story state")}
      />
      <div className={`story-workbench state-${index}`}>
        <div className="story-ticket">
          <header>
            <span>TRIP-17</span>
            <b>{productText(locale, "行程保存", "Trip saving")}</b>
            <em>{productText(locale, "需求草稿", "Draft")}</em>
          </header>
          {index === 0 ? (
            <div className="story-empty">
              <strong>{productText(locale, "增加保存按钮", "Add a save button")}</strong>
              <p>
                {productText(
                  locale,
                  "还不知道谁需要、为什么需要，也无法判断是否完成。",
                  "The user, reason, and completion conditions are still unknown.",
                )}
              </p>
            </div>
          ) : (
            <div className="story-sentence">
              <span>
                {productText(locale, "作为", "As a")}{" "}
                <b>
                  {productText(locale, "规划多日旅行的人", "traveler planning a multi-day trip")}
                </b>
              </span>
              <span>
                {productText(locale, "我希望", "I want to")}{" "}
                <b>{productText(locale, "保存未完成的行程", "save an unfinished itinerary")}</b>
              </span>
              <span>
                {productText(locale, "以便", "so I can")}{" "}
                <b>{productText(locale, "稍后继续编辑", "continue editing later")}</b>
              </span>
            </div>
          )}
          <div className={`story-acceptance${index === 2 ? " visible" : ""}`}>
            <small>{productText(locale, "验收条件", "Acceptance")}</small>
            <p>
              ✓ {productText(locale, "保存后刷新，内容仍然存在", "Content remains after refresh")}
            </p>
            <p>
              ✓{" "}
              {productText(
                locale,
                "换一台设备后可以继续编辑",
                "Editing can continue on another device",
              )}
            </p>
          </div>
        </div>
        <aside className="story-evidence">
          <small>{productText(locale, "当前能判断什么", "What can be judged")}</small>
          <strong>
            {index === 0
              ? productText(locale, "只有一个方案名称", "Only a solution label")
              : index === 1
                ? productText(
                    locale,
                    "用户、目标和原因已经明确",
                    "User, goal, and reason are clear",
                  )
                : productText(
                    locale,
                    "需求已经连接到可检查结果",
                    "The need connects to observable results",
                  )}
          </strong>
        </aside>
      </div>
    </VisualStage>
  );
}

export function UseCaseVisual() {
  const locale = useContext(VisualLocaleContext);
  const [exception, setException] = useState(false);
  const rows = exception
    ? [
        [
          productText(locale, "顾客", "Customer"),
          productText(locale, "提交已超期订单", "Submits an expired order"),
        ],
        [
          productText(locale, "系统", "System"),
          productText(locale, "检查退款期限", "Checks the refund window"),
        ],
        [
          productText(locale, "系统", "System"),
          productText(locale, "说明不能退款的原因", "Explains why the refund is unavailable"),
        ],
        [
          productText(locale, "顾客", "Customer"),
          productText(locale, "查看申诉或客服入口", "Opens appeal or support options"),
        ],
      ]
    : [
        [
          productText(locale, "顾客", "Customer"),
          productText(locale, "选择可退款订单", "Selects an eligible order"),
        ],
        [
          productText(locale, "系统", "System"),
          productText(locale, "显示金额和退款规则", "Shows amount and refund rules"),
        ],
        [
          productText(locale, "顾客", "Customer"),
          productText(locale, "确认退款原因", "Confirms the refund reason"),
        ],
        [
          productText(locale, "系统", "System"),
          productText(locale, "受理并显示预计到账时间", "Accepts and shows expected arrival"),
        ],
      ];
  return (
    <VisualStage
      label="退款用户用例的参与者与系统回应图解"
      className="product-concept-scene usecase-scene"
    >
      <div className="scene-controls">
        <button
          type="button"
          className={!exception ? "on" : ""}
          aria-pressed={!exception}
          onClick={() => setException(false)}
        >
          {productText(locale, "主要路径", "Main path")}
        </button>
        <button
          type="button"
          className={exception ? "on" : ""}
          aria-pressed={exception}
          onClick={() => setException(true)}
        >
          {productText(locale, "超期例外", "Expired exception")}
        </button>
      </div>
      <div className="usecase-sheet">
        <header>
          <div>
            <small>{productText(locale, "参与者", "Actor")}</small>
            <strong>{productText(locale, "顾客", "Customer")}</strong>
          </div>
          <div>
            <small>{productText(locale, "目标", "Goal")}</small>
            <strong>
              {productText(locale, "取回符合条件的订单费用", "Recover an eligible order payment")}
            </strong>
          </div>
          <div>
            <small>{productText(locale, "触发", "Trigger")}</small>
            <strong>{productText(locale, "点击“申请退款”", "Select “Request refund”")}</strong>
          </div>
        </header>
        <div className="usecase-lanes">
          <span>{productText(locale, "参与者动作", "Actor action")}</span>
          <span>{productText(locale, "系统回应", "System response")}</span>
        </div>
        <ol>
          {rows.map(([owner, action], rowIndex) => (
            <li
              className={owner === productText(locale, "系统", "System") ? "system" : "actor"}
              key={`${owner}-${action}`}
            >
              <i>{rowIndex + 1}</i>
              <small>{owner}</small>
              <strong>{action}</strong>
            </li>
          ))}
        </ol>
        <footer className={exception ? "warn" : "ok"}>
          <small>{productText(locale, "可观察结果", "Observable result")}</small>
          <b>
            {exception
              ? productText(
                  locale,
                  "没有退款，但顾客知道原因和下一步",
                  "No refund, but the customer knows why and what to do",
                )
              : productText(
                  locale,
                  "申请已受理，并显示预计到账时间",
                  "The request is accepted with an expected arrival time",
                )}
          </b>
        </footer>
      </div>
    </VisualStage>
  );
}

const BACKLOG_BEFORE = [
  ["1", "行程自动保存", "目标匹配"],
  ["2", "地图配色建议", "1 条反馈"],
  ["3", "支付失败修复", "影响待确认"],
  ["4", "导出 PDF", "候选"],
] as const;
const BACKLOG_AFTER = [
  ["1", "支付失败修复", "所有订单受影响"],
  ["2", "行程自动保存", "目标匹配"],
  ["3", "地图配色建议", "等待更多证据"],
  ["4", "导出 PDF", "候选"],
] as const;

export function ProductBacklogVisual() {
  const locale = useContext(VisualLocaleContext);
  const [updated, setUpdated] = useState(false);
  const rows = updated ? BACKLOG_AFTER : BACKLOG_BEFORE;
  return (
    <VisualStage label="产品待办列表重新排序图解" className="product-concept-scene backlog-scene">
      <div className="backlog-signal">
        <span className={updated ? "active" : ""}>!</span>
        <div>
          <small>{productText(locale, "新证据", "New evidence")}</small>
          <strong>
            {productText(locale, "支付失败影响所有订单", "Payment failures affect every order")}
          </strong>
        </div>
        <button type="button" onClick={() => setUpdated((value) => !value)}>
          {updated
            ? productText(locale, "查看原顺序", "Show old order")
            : productText(locale, "根据证据重排", "Reorder with evidence")}
        </button>
      </div>
      <div className="backlog-board">
        <header>
          <b>{productText(locale, "产品待办列表", "Product backlog")}</b>
          <span>
            {productText(
              locale,
              "顺序表示当前取舍，不是承诺日期",
              "Order is a current choice, not a date promise",
            )}
          </span>
        </header>
        {rows.map(([rank, zhTitle, zhReason]) => {
          const titleMap: Record<string, string> = {
            行程自动保存: "Trip autosave",
            地图配色建议: "Map color idea",
            支付失败修复: "Fix payment failure",
            "导出 PDF": "Export PDF",
          };
          const reasonMap: Record<string, string> = {
            目标匹配: "Matches goal",
            "1 条反馈": "One request",
            影响待确认: "Impact unknown",
            候选: "Candidate",
            所有订单受影响: "All orders affected",
            等待更多证据: "Needs more evidence",
          };
          return (
            <div
              className={`backlog-row${updated && zhTitle === "支付失败修复" ? " moved" : ""}`}
              key={zhTitle}
            >
              <i>{rank}</i>
              <strong>{locale === "en" ? titleMap[zhTitle] : zhTitle}</strong>
              <small>{locale === "en" ? reasonMap[zhReason] : zhReason}</small>
              <span>
                {Number(rank) < 3
                  ? productText(locale, "已细化", "Refined")
                  : productText(locale, "待细化", "To refine")}
              </span>
            </div>
          );
        })}
      </div>
    </VisualStage>
  );
}

export function ProductRoadmapVisual() {
  const locale = useContext(VisualLocaleContext);
  const [organized, setOrganized] = useState(false);
  return (
    <VisualStage label="功能清单变成产品路线图图解" className="product-concept-scene roadmap-scene">
      <div className="scene-controls">
        <button
          type="button"
          className={!organized ? "on" : ""}
          aria-pressed={!organized}
          onClick={() => setOrganized(false)}
        >
          {productText(locale, "功能清单", "Feature list")}
        </button>
        <button
          type="button"
          className={organized ? "on" : ""}
          aria-pressed={organized}
          onClick={() => setOrganized(true)}
        >
          {productText(locale, "目标路线图", "Goal-led roadmap")}
        </button>
      </div>
      {!organized ? (
        <div className="roadmap-wishlist">
          {[
            productText(locale, "自动保存", "Autosave"),
            productText(locale, "共同编辑", "Co-editing"),
            productText(locale, "AI 规划", "AI planning"),
            productText(locale, "评论", "Comments"),
            productText(locale, "离线模式", "Offline mode"),
          ].map((item) => (
            <span key={item}>{item}</span>
          ))}
          <p>
            {productText(
              locale,
              "没有目标、取舍和时间范围，无法说明为什么先做某项工作。",
              "Without goals, tradeoffs, or horizons, the list cannot explain what comes first.",
            )}
          </p>
        </div>
      ) : (
        <div className="roadmap-horizons">
          <section>
            <small>NOW</small>
            <strong>{productText(locale, "减少行程丢失", "Reduce lost itineraries")}</strong>
            <p>
              {productText(
                locale,
                "结果：保存后可以继续编辑",
                "Outcome: editing can continue after saving",
              )}
            </p>
            <span>{productText(locale, "自动保存", "Autosave")}</span>
          </section>
          <section>
            <small>NEXT</small>
            <strong>
              {productText(locale, "让同行者一起完成计划", "Help companions plan together")}
            </strong>
            <p>
              {productText(
                locale,
                "结果：修改与讨论留在同一处",
                "Outcome: edits and discussion stay together",
              )}
            </p>
            <span>{productText(locale, "共同编辑 · 评论", "Co-editing · Comments")}</span>
          </section>
          <section>
            <small>LATER</small>
            <strong>
              {productText(locale, "验证自动规划需求", "Validate automatic planning")}
            </strong>
            <p>
              {productText(
                locale,
                "结果：先取得真实使用证据",
                "Outcome: gather real usage evidence first",
              )}
            </p>
            <span>{productText(locale, "候选，不承诺日期", "Candidate, no date commitment")}</span>
          </section>
        </div>
      )}
    </VisualStage>
  );
}

const JOURNEY_STAGES = [
  {
    zh: "发现",
    en: "Discover",
    touchZh: "朋友分享",
    touchEn: "Friend share",
    actionZh: "打开课程介绍",
    actionEn: "Open course page",
    feelingZh: "好奇",
    feelingEn: "Curious",
    score: 1,
  },
  {
    zh: "了解",
    en: "Evaluate",
    touchZh: "介绍页",
    touchEn: "Course page",
    actionZh: "比较内容与价格",
    actionEn: "Compare content and price",
    feelingZh: "仍有疑问",
    feelingEn: "Unsure",
    score: 0,
  },
  {
    zh: "购买",
    en: "Purchase",
    touchZh: "支付页",
    touchEn: "Checkout",
    actionZh: "寻找退款说明",
    actionEn: "Look for refund terms",
    feelingZh: "担心",
    feelingEn: "Concerned",
    score: -1,
  },
  {
    zh: "开始",
    en: "Start",
    touchZh: "邮件与应用",
    touchEn: "Email and app",
    actionZh: "进入第一课",
    actionEn: "Enter first lesson",
    feelingZh: "安心",
    feelingEn: "Confident",
    score: 1,
  },
];

export function UserJourneyVisual() {
  const locale = useContext(VisualLocaleContext);
  const { index, select } = useManualSteps(JOURNEY_STAGES.length);
  const stage = JOURNEY_STAGES[index]!;
  return (
    <VisualStage
      label="跨触点用户旅程图解"
      className="product-concept-scene journey-scene"
      onPrevious={() => select(index - 1)}
      onNext={() => select(index + 1)}
    >
      <div
        className="journey-line"
        role="group"
        aria-label={productText(locale, "选择旅程阶段", "Choose journey stage")}
      >
        {JOURNEY_STAGES.map((item, itemIndex) => (
          <button
            type="button"
            className={itemIndex === index ? "on" : ""}
            aria-pressed={itemIndex === index}
            onClick={() => select(itemIndex)}
            key={item.zh}
          >
            <i></i>
            <span>{locale === "en" ? item.en : item.zh}</span>
          </button>
        ))}
      </div>
      <div className="journey-evidence">
        <section>
          <small>{productText(locale, "触点", "Touchpoint")}</small>
          <strong>{locale === "en" ? stage.touchEn : stage.touchZh}</strong>
        </section>
        <section>
          <small>{productText(locale, "用户行动", "User action")}</small>
          <strong>{locale === "en" ? stage.actionEn : stage.actionZh}</strong>
        </section>
        <section className={`feeling score-${stage.score}`}>
          <small>{productText(locale, "感受", "Feeling")}</small>
          <strong>{locale === "en" ? stage.feelingEn : stage.feelingZh}</strong>
        </section>
        <section>
          <small>{productText(locale, "依据", "Evidence")}</small>
          <strong>
            {index === 2
              ? productText(
                  locale,
                  "5 次访谈中有 3 人询问退款规则",
                  "3 of 5 interviewees asked about refunds",
                )
              : productText(locale, "访谈与行为记录", "Interview and behavior notes")}
          </strong>
        </section>
      </div>
      <div className="journey-curve" aria-hidden="true">
        {JOURNEY_STAGES.map((item, itemIndex) => (
          <span
            className={`${item.score < 0 ? "low" : ""}${itemIndex === index ? " active" : ""}`}
            key={item.zh}
            style={{ "--journey-score": String(item.score) } as React.CSSProperties}
          ></span>
        ))}
      </div>
      <p className="scene-caption">
        {index === 2
          ? productText(
              locale,
              "付款阶段出现最低点，但“为什么担心”来自访谈证据，不由团队猜测。",
              "Purchase is the low point, and interviews—not team guesses—explain the concern.",
            )
          : productText(
              locale,
              "旅程把产品内外触点放在同一段时间里，并为判断保留证据来源。",
              "The journey connects touchpoints across time and keeps evidence attached to each claim.",
            )}
      </p>
    </VisualStage>
  );
}
