import { useContext, useState } from "react";
import {
  BrowserPane,
  SceneControls,
  useManualSteps,
  VisualChoices,
  VisualLocaleContext,
  VisualStage,
} from "../shared-runtime";
import { productText } from "../product-planning/shared";
import styles from "./product-expansion-visuals.module.css";

interface InterviewCase {
  readonly topicZh: string;
  readonly topicEn: string;
  readonly leadingQuestionZh: string;
  readonly leadingQuestionEn: string;
  readonly leadingReplyZh: string;
  readonly leadingReplyEn: string;
  readonly leadingSignalsZh: readonly string[];
  readonly leadingSignalsEn: readonly string[];
  readonly leadingLearnedZh: string;
  readonly leadingLearnedEn: string;
  readonly leadingRiskZh: string;
  readonly leadingRiskEn: string;
  readonly factualQuestionZh: string;
  readonly factualQuestionEn: string;
  readonly factualReplyZh: string;
  readonly factualReplyEn: string;
  readonly factualSignalsZh: readonly string[];
  readonly factualSignalsEn: readonly string[];
  readonly factualLearnedZh: string;
  readonly factualLearnedEn: string;
  readonly factualActionZh: string;
  readonly factualActionEn: string;
}

const INTERVIEW_CASES: readonly InterviewCase[] = [
  {
    topicZh: "验证新点子",
    topicEn: "Validate an idea",
    leadingQuestionZh: "如果我做一个一键生成作品集的网站，上线后你会用吗？",
    leadingQuestionEn:
      "If I build a one-click portfolio website builder, would you use it after launch?",
    leadingReplyZh: "听起来挺方便的！做出来发我看看，我肯定会试一下。",
    leadingReplyEn: "Sounds super handy! Send me the link when it is live, I would definitely try.",
    leadingSignalsZh: ["上线后你会用吗", "挺方便的", "肯定会试一下"],
    leadingSignalsEn: ["would you use it after launch", "super handy", "definitely try"],
    leadingLearnedZh: "只拿到了对方出于礼貌的鼓励，不知道他现在是不是真的有困扰。",
    leadingLearnedEn:
      "Only a polite compliment—no proof that the problem actually slows them down today.",
    leadingRiskZh: "按这类回答开工，很容易做出上线后没人打开的功能。",
    leadingRiskEn: "Building on polite promises often leads to a feature nobody opens.",
    factualQuestionZh: "上个月你最后一次给客户发作品时，是从哪里整理、卡在哪一步？",
    factualQuestionEn:
      "The last time you sent work to a client last month, how did you put it together and where did it stall?",
    factualReplyZh: "我把 12 张图拼成 PDF，结果文件太大发不出，又重新压缩了半小时。",
    factualReplyEn:
      "I merged 12 images into a PDF, hit the attachment size limit, and spent 30 minutes re-compressing it.",
    factualSignalsZh: ["上个月你最后一次", "12 张图拼成 PDF", "重新压缩了半小时"],
    factualSignalsEn: [
      "The last time you sent work",
      "merged 12 images into a PDF",
      "30 minutes re-compressing",
    ],
    factualLearnedZh: "明确看到了现有替代做法（拼 PDF）和真实耗时卡点（体积超限）。",
    factualLearnedEn:
      "Reveals the real current workaround (PDF) and the concrete blocker (file size limit).",
    factualActionZh: "先做“上传图片生成可分享链接”，跳过复杂的自定义排版器。",
    factualActionEn: "Build image-to-shareable-link first and skip a heavy layout editor for now.",
  },
  {
    topicZh: "排查用户流失",
    topicEn: "Investigate churn",
    leadingQuestionZh: "你觉得我们网站是不是界面不够好看，或者功能还不够多？",
    leadingQuestionEn:
      "Did you stop using our site because the interface felt plain or missed features?",
    leadingReplyZh: "界面还行呀，就是最近比较忙，之后有空再回来用。",
    leadingReplyEn: "The UI looked fine—I have just been busy lately, I will come back later.",
    leadingSignalsZh: ["是不是界面不够好看", "最近比较忙", "有空再回来用"],
    leadingSignalsEn: ["felt plain or missed features", "just been busy lately", "come back later"],
    leadingLearnedZh: "封闭式猜测让对方顺口找个借口敷衍，真正阻碍没有浮出水面。",
    leadingLearnedEn:
      "Closed guesses invite a polite excuse ('too busy') while hiding the real blocker.",
    leadingRiskZh: "团队误以为要改视觉皮肤或堆功能，继续偏离真实卡点。",
    leadingRiskEn: "The team wastes time polishing visuals or adding features nobody needed.",
    factualQuestionZh: "你注册当天本来想完成哪件事？最后是怎么处理完的？",
    factualQuestionEn:
      "What task were you trying to finish the day you signed up, and how did you finish it in the end?",
    factualReplyZh: "想导入微信里的发票截图，但只支持 PDF，我最后又改回 Excel 手敲了。",
    factualReplyEn:
      "I wanted to import invoice screenshots, but it only took PDFs, so I went back to Excel.",
    factualSignalsZh: ["注册当天本来想完成哪件事", "只支持 PDF", "改回 Excel 手敲"],
    factualSignalsEn: ["the day you signed up", "only took PDFs", "went back to Excel"],
    factualLearnedZh: "定位了精准断点：用户手头是图片格式，却被上传格式限制挡在门外。",
    factualLearnedEn: "Pinpoints the exact drop-off: users have image screenshots, not PDF files.",
    factualActionZh: "先补图片上传支持，再观察同类新用户能否走通首日任务。",
    factualActionEn:
      "Add image upload support first and verify whether new users finish day-1 tasks.",
  },
  {
    topicZh: "评估付费意愿",
    topicEn: "Check willingness to pay",
    leadingQuestionZh: "如果这个工具每月收 29 元，你愿意买单吗？",
    leadingQuestionEn: "If this tool costs $5 a month, would you pay for it?",
    leadingReplyZh: "不贵呀，如果能省时间我应该愿意付。",
    leadingReplyEn: "That is reasonable—if it saves time I would probably pay.",
    leadingSignalsZh: ["你愿意买单吗", "应该愿意付"],
    leadingSignalsEn: ["would you pay for it", "probably pay"],
    leadingLearnedZh: "口头假设没有真实支出成本，“应该愿意”几乎不能预测实际付费。",
    leadingLearnedEn:
      "Hypothetical pricing has zero cost; 'probably' rarely predicts real spending.",
    leadingRiskZh: "据此定高预期或投入重开发，上付费墙后转化落差极大。",
    leadingRiskEn: "Forecasts and scope get built on optimism that collapses at checkout.",
    factualQuestionZh: "为了解决这类问题，你过去一年花过钱买过什么工具或服务吗？",
    factualQuestionEn:
      "Have you paid for any tool or service in the past year to solve this kind of task?",
    factualReplyZh: "买过一年 168 元的网盘会员传大图，其他都是凑合用免费工具。",
    factualReplyEn:
      "I paid $25/year for cloud storage to send large files; everything else I keep free.",
    factualSignalsZh: ["过去一年花过钱买过什么", "一年 168 元的网盘会员"],
    factualSignalsEn: [
      "paid for any tool or service in the past year",
      "paid $25/year for cloud storage",
    ],
    factualLearnedZh: "看到了真实预算参照系和用户愿意掏钱的具体痛点边界。",
    factualLearnedEn:
      "Shows an actual past budget anchor and the exact pain point they pay to remove.",
    factualActionZh: "把付费点锚定在大文件托管与分享，而不是普通排版模板。",
    factualActionEn: "Anchor paid value around large-file hosting and sharing rather than themes.",
  },
];

function renderSignalText(
  text: string,
  signals: readonly string[],
  enabled: boolean,
  markClass: string | undefined,
) {
  if (!enabled || !signals.length) return text;
  const escaped = signals
    .filter(Boolean)
    .map((phrase) => phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!escaped.length) return text;
  const pattern = new RegExp(`(${escaped.join("|")})`, "g");
  return text.split(pattern).map((part, idx) =>
    signals.includes(part) ? (
      <mark key={`${part}-${idx}`} className={markClass}>
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

export function UserInterviewVisual() {
  const locale = useContext(VisualLocaleContext);
  const { index: topicIndex, select: selectTopic } = useManualSteps(INTERVIEW_CASES.length);
  const [highlightSignals, setHighlightSignals] = useState(true);
  const current = INTERVIEW_CASES[topicIndex] ?? INTERVIEW_CASES[0]!;
  const isEn = locale === "en";

  const leadingQ = productText(locale, current.leadingQuestionZh, current.leadingQuestionEn);
  const leadingR = productText(locale, current.leadingReplyZh, current.leadingReplyEn);
  const factualQ = productText(locale, current.factualQuestionZh, current.factualQuestionEn);
  const factualR = productText(locale, current.factualReplyZh, current.factualReplyEn);
  const leadingSignals = isEn ? current.leadingSignalsEn : current.leadingSignalsZh;
  const factualSignals = isEn ? current.factualSignalsEn : current.factualSignalsZh;

  return (
    <VisualStage
      label={productText(
        locale,
        "用户访谈提问方式与证据质量双栏对照图解",
        "Side-by-side user interview questioning style and evidence comparison",
      )}
      className={`product-concept-scene ${styles.stage}`}
      onPrevious={() => selectTopic(topicIndex - 1)}
      onNext={() => selectTopic(topicIndex + 1)}
    >
      <div className={styles.interviewTopBar}>
        <VisualChoices
          items={INTERVIEW_CASES.map((item) => productText(locale, item.topicZh, item.topicEn))}
          index={topicIndex}
          onSelect={selectTopic}
          label={productText(locale, "选择访谈场景", "Choose interview scenario")}
        />
        <button
          type="button"
          className={`${styles.subButton} ${highlightSignals ? styles.subButtonActive : ""}`}
          aria-pressed={highlightSignals}
          onClick={() => setHighlightSignals((prev) => !prev)}
        >
          {highlightSignals
            ? productText(locale, "✓ 已标出关键信号词", "✓ Signal words highlighted")
            : productText(locale, "标出关键信号词", "Highlight signal words")}
        </button>
      </div>

      <div className={styles.interviewCompareGrid}>
        <div className={`${styles.interviewCol} ${styles.interviewColBad}`}>
          <header className={styles.interviewColHead}>
            <strong>
              {productText(locale, "诱导式提问（问未来意愿）", "Leading (future intent)")}
            </strong>
            <span className={`${styles.statusBadge} ${styles.statusBad}`}>
              {productText(locale, "假好评风险", "False-positive risk")}
            </span>
          </header>

          <div className={styles.interviewTurns}>
            <div className={styles.turn}>
              <span className={styles.turnLabel}>{productText(locale, "提问", "Question")}</span>
              <p className={styles.turnText}>
                {renderSignalText(leadingQ, leadingSignals, highlightSignals, styles.signalBad)}
              </p>
            </div>
            <div className={styles.turn}>
              <span className={styles.turnLabel}>{productText(locale, "对方回答", "Reply")}</span>
              <p className={styles.turnText}>
                {renderSignalText(leadingR, leadingSignals, highlightSignals, styles.signalBad)}
              </p>
            </div>
          </div>

          <div className={styles.interviewSummary}>
            <div>
              <span className={styles.turnLabel}>
                {productText(locale, "实际拿到", "What you got")}
              </span>
              <p>{productText(locale, current.leadingLearnedZh, current.leadingLearnedEn)}</p>
            </div>
            <div>
              <span className={styles.turnLabel}>
                {productText(locale, "决策风险", "Decision risk")}
              </span>
              <p>{productText(locale, current.leadingRiskZh, current.leadingRiskEn)}</p>
            </div>
          </div>
        </div>

        <div className={`${styles.interviewCol} ${styles.interviewColGood}`}>
          <header className={styles.interviewColHead}>
            <strong>
              {productText(locale, "事实式追问（问上次经历）", "Factual (past behavior)")}
            </strong>
            <span className={`${styles.statusBadge} ${styles.statusGood}`}>
              {productText(locale, "行为证据", "Concrete evidence")}
            </span>
          </header>

          <div className={styles.interviewTurns}>
            <div className={styles.turn}>
              <span className={styles.turnLabel}>{productText(locale, "提问", "Question")}</span>
              <p className={styles.turnText}>
                {renderSignalText(factualQ, factualSignals, highlightSignals, styles.signalGood)}
              </p>
            </div>
            <div className={styles.turn}>
              <span className={styles.turnLabel}>{productText(locale, "对方回答", "Reply")}</span>
              <p className={styles.turnText}>
                {renderSignalText(factualR, factualSignals, highlightSignals, styles.signalGood)}
              </p>
            </div>
          </div>

          <div className={styles.interviewSummary}>
            <div>
              <span className={styles.turnLabel}>
                {productText(locale, "实际拿到", "What you got")}
              </span>
              <p>{productText(locale, current.factualLearnedZh, current.factualLearnedEn)}</p>
            </div>
            <div>
              <span className={styles.turnLabel}>
                {productText(locale, "下一步动作", "Next product step")}
              </span>
              <p>{productText(locale, current.factualActionZh, current.factualActionEn)}</p>
            </div>
          </div>
        </div>
      </div>
    </VisualStage>
  );
}

export function OnboardingVisual() {
  const locale = useContext(VisualLocaleContext);
  const [mode, setMode] = useState(2);
  const selectMode = (next: number) => setMode(Math.max(0, Math.min(2, next)));
  const [editedTitle, setEditedTitle] = useState(false);
  const [sharedLink, setSharedLink] = useState(false);
  const [skipped, setSkipped] = useState(false);

  const completedCount = (editedTitle ? 1 : 0) + (sharedLink ? 1 : 0);

  const statusText =
    mode === 0
      ? productText(
          locale,
          "无引导空白页：新用户首次进来面对空白画布，不知道先做什么。",
          "Blank screen: first-time users hit an empty canvas with no clear first move.",
        )
      : mode === 1
        ? productText(
            locale,
            "强制弹窗连播：工作区被 6 步介绍挡住，多数人连点跳过且记不住按钮位置。",
            "Blocking tour: 6 modal callouts cover the workspace; most people skip and forget them.",
          )
        : skipped
          ? productText(
              locale,
              "已跳过引导：起步提示收起后，示例文档与主操作区仍可随时继续使用。",
              "Guide skipped: the workspace and editable sample remain ready to use anytime.",
            )
          : completedCount === 2
            ? productText(
                locale,
                "已完成 2/2：新用户在 1 分钟内走通编辑与分享，体验到真实核心价值。",
                "2/2 complete: the new user edited and shared a real item within one minute.",
              )
            : productText(
                locale,
                `已完成 ${completedCount}/2：用可编辑示例和 2 步可跳过清单带用户完成首次任务。`,
                `${completedCount}/2 complete: an editable sample and a skippable 2-step list lead to first value.`,
              );

  return (
    <VisualStage
      label={productText(
        locale,
        "三种新手引导方式对首次上手影响的图解",
        "Comparison of three onboarding approaches for first-time users",
      )}
      className={`product-concept-scene ${styles.stage}`}
      onPrevious={() => selectMode(mode - 1)}
      onNext={() => selectMode(mode + 1)}
    >
      <SceneControls
        items={[
          productText(locale, "无引导空白页", "Blank screen"),
          productText(locale, "强制弹窗连播", "Blocking tour"),
          productText(locale, "任务式起步引导", "Task-based guide"),
        ]}
        value={mode}
        onChange={selectMode}
        label={productText(locale, "切换新手引导方案", "Switch onboarding approach")}
      />

      <BrowserPane url="notes.example/workspace" status={statusText}>
        <div className={styles.appShell}>
          <aside className={styles.appSidebar}>
            <span className={styles.appSidebarTitle}>
              {productText(locale, "我的文档", "Documents")}
            </span>
            {mode === 0 ? (
              <span className={styles.sidebarItem}>
                {productText(locale, "（空列表）", "(Empty)")}
              </span>
            ) : (
              <span className={`${styles.sidebarItem} ${styles.sidebarItemActive}`}>
                {editedTitle
                  ? productText(locale, "周五发版清单", "Friday launch list")
                  : productText(locale, "示例：上线检查清单", "Sample: Launch checklist")}
              </span>
            )}
            <span className={styles.sidebarItem}>{productText(locale, "归档", "Archive")}</span>
          </aside>

          <div className={styles.appMain}>
            {mode === 0 && (
              <div className={styles.blankState}>
                <strong>{productText(locale, "这里还没有任何内容", "Nothing here yet")}</strong>
                <p>
                  {productText(
                    locale,
                    "没有示例、没有第一步提示，新用户往往直接关掉标签页。",
                    "With no sample or first-step cue, new visitors often close the tab.",
                  )}
                </p>
              </div>
            )}

            {mode === 1 && (
              <div className={styles.tourBackdrop}>
                <div className={styles.tourCard}>
                  <span className={styles.tourStep}>
                    {productText(
                      locale,
                      "遮罩介绍 · 第 2 步 / 共 6 步",
                      "Modal tour · Step 2 of 6",
                    )}
                  </span>
                  <strong>
                    {productText(
                      locale,
                      "这是标签筛选与导出菜单",
                      "This is the tag and export menu",
                    )}
                  </strong>
                  <p>
                    {productText(
                      locale,
                      "必须依次点完 6 个浮层介绍，才能开始真正编辑第一篇文档。",
                      "Users must click through 6 overlays before editing their first note.",
                    )}
                  </p>
                  <div className={styles.tourActions}>
                    <span className={styles.mutedChip}>
                      {productText(locale, "下一步 (2/6)", "Next (2/6)")}
                    </span>
                    <span className={styles.mutedChip}>
                      {productText(locale, "界面已被遮挡", "Workspace blocked")}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {mode === 2 && (
              <>
                {!skipped ? (
                  <div className={styles.checklistBar}>
                    <div className={styles.checklistHead}>
                      <strong>
                        {productText(
                          locale,
                          `2 步快速上手（${completedCount}/2）`,
                          `2-step quick start (${completedCount}/2)`,
                        )}
                      </strong>
                      <button
                        type="button"
                        className={styles.skipButton}
                        onClick={() => setSkipped(true)}
                      >
                        {productText(locale, "跳过引导", "Skip guide")}
                      </button>
                    </div>
                    <div className={styles.checklistSteps}>
                      <button
                        type="button"
                        className={`${styles.stepToggle} ${editedTitle ? styles.stepToggleDone : ""}`}
                        aria-pressed={editedTitle}
                        onClick={() => setEditedTitle((value) => !value)}
                      >
                        {editedTitle ? "✓ " : "1. "}
                        {productText(locale, "改写示例标题", "Rename sample note")}
                      </button>
                      <button
                        type="button"
                        className={`${styles.stepToggle} ${sharedLink ? styles.stepToggleDone : ""}`}
                        aria-pressed={sharedLink}
                        onClick={() => setSharedLink((value) => !value)}
                      >
                        {sharedLink ? "✓ " : "2. "}
                        {productText(locale, "生成分享链接", "Create share link")}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className={styles.checklistHead}>
                    <span className={`${styles.statusBadge} ${styles.statusNeutral}`}>
                      {productText(locale, "已跳过新手清单", "Starter list dismissed")}
                    </span>
                    <button
                      type="button"
                      className={styles.skipButton}
                      onClick={() => setSkipped(false)}
                    >
                      {productText(locale, "重新展开引导", "Show guide again")}
                    </button>
                  </div>
                )}

                <div className={styles.sampleDoc}>
                  <div className={styles.sampleDocHead}>
                    <strong>
                      {editedTitle
                        ? productText(locale, "周五发版清单", "Friday launch list")
                        : productText(locale, "示例：上线检查清单", "Sample: Launch checklist")}
                    </strong>
                    <span className={styles.sampleDocTag}>
                      {editedTitle
                        ? productText(locale, "已自定义", "Customized")
                        : productText(locale, "可编辑示例", "Editable sample")}
                    </span>
                  </div>
                  <p>
                    {productText(
                      locale,
                      "预置真实可编辑条目，无需先学全部按钮，改完即可看到产出。",
                      "A pre-filled editable item lets users reach a real result without reading every control.",
                    )}
                  </p>
                  <div className={styles.sampleTasks}>
                    <span className={editedTitle ? styles.sampleTaskDone : styles.sampleTask}>
                      {editedTitle ? "✓ " : "○ "}
                      {productText(
                        locale,
                        "确认发版标题与时间窗口",
                        "Confirm launch title & window",
                      )}
                    </span>
                    <span className={sharedLink ? styles.sampleTaskDone : styles.sampleTask}>
                      {sharedLink ? "✓ " : "○ "}
                      {productText(
                        locale,
                        "把预览链接发给同事核对",
                        "Share preview link with team",
                      )}
                    </span>
                  </div>
                  {sharedLink && (
                    <span className={styles.previewPill}>
                      {productText(
                        locale,
                        "已生成预览：notes.example/s/launch-list",
                        "Link ready: notes.example/s/launch-list",
                      )}
                    </span>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </BrowserPane>
    </VisualStage>
  );
}

interface IaTask {
  readonly id: string;
  readonly labelZh: string;
  readonly labelEn: string;
  readonly ambiguousFlat: readonly string[];
  readonly groupKey: string;
  readonly targetItemZh: string;
  readonly targetItemEn: string;
  readonly pathZh: string;
  readonly pathEn: string;
}

const IA_FLAT_LINKS = [
  { key: "home", zh: "首页", en: "Home" },
  { key: "projects", zh: "项目", en: "Projects" },
  { key: "account", zh: "账号", en: "Account" },
  { key: "settings", zh: "设置", en: "Settings" },
  { key: "orders", zh: "订单", en: "Orders" },
  { key: "team", zh: "团队", en: "Team" },
  { key: "security", zh: "安全", en: "Security" },
  { key: "more", zh: "更多", en: "More" },
] as const;

const IA_GROUPS = [
  {
    key: "workspace",
    zh: "工作区",
    en: "Workspace",
    items: [
      { zh: "全部项目", en: "All projects" },
      { zh: "模板库", en: "Templates" },
    ],
  },
  {
    key: "team",
    zh: "团队与权限",
    en: "Team & Access",
    items: [
      { zh: "成员邀请", en: "Invite members" },
      { zh: "角色权限", en: "Roles" },
    ],
  },
  {
    key: "billing",
    zh: "账单与订阅",
    en: "Billing",
    items: [
      { zh: "当前方案", en: "Plan" },
      { zh: "发票记录", en: "Invoices" },
    ],
  },
  {
    key: "developer",
    zh: "开发者",
    en: "Developer",
    items: [
      { zh: "API 密钥", en: "API keys" },
      { zh: "Webhook", en: "Webhooks" },
    ],
  },
] as const;

const IA_TASKS: readonly IaTask[] = [
  {
    id: "invoice",
    labelZh: "任务：下载上月发票",
    labelEn: "Task: Download invoice",
    ambiguousFlat: ["account", "settings", "orders"],
    groupKey: "billing",
    targetItemZh: "发票记录",
    targetItemEn: "Invoices",
    pathZh: "账单与订阅 → 发票记录",
    pathEn: "Billing → Invoices",
  },
  {
    id: "invite",
    labelZh: "任务：邀请新同事",
    labelEn: "Task: Invite teammate",
    ambiguousFlat: ["account", "settings", "team"],
    groupKey: "team",
    targetItemZh: "成员邀请",
    targetItemEn: "Invite members",
    pathZh: "团队与权限 → 成员邀请",
    pathEn: "Team & Access → Invite members",
  },
  {
    id: "apikey",
    labelZh: "任务：创建 API 密钥",
    labelEn: "Task: Create API key",
    ambiguousFlat: ["settings", "security", "more"],
    groupKey: "developer",
    targetItemZh: "API 密钥",
    targetItemEn: "API keys",
    pathZh: "开发者 → API 密钥",
    pathEn: "Developer → API keys",
  },
];

export function InformationArchitectureVisual() {
  const locale = useContext(VisualLocaleContext);
  const [organized, setOrganized] = useState(true);
  const { index: taskIndex, select: selectTask } = useManualSteps(IA_TASKS.length);
  const task = IA_TASKS[taskIndex] ?? IA_TASKS[0]!;

  return (
    <VisualStage
      label={productText(
        locale,
        "信息架构梳理前后的导航定位对比图解",
        "Navigation lookup comparison before and after information architecture",
      )}
      className={`product-concept-scene ${styles.stage}`}
      onPrevious={() => selectTask(taskIndex - 1)}
      onNext={() => selectTask(taskIndex + 1)}
    >
      <SceneControls
        items={[
          productText(locale, "随手堆砌（8 个重叠入口）", "Ad-hoc (8 overlapping links)"),
          productText(locale, "梳理后（4 个清晰分组）", "Structured (4 clear groups)"),
        ]}
        value={organized ? 1 : 0}
        onChange={(next) => setOrganized(next === 1)}
        label={productText(locale, "切换导航结构", "Switch navigation structure")}
      />

      <div
        className={styles.subControls}
        role="group"
        aria-label={productText(locale, "选择用户寻找目标", "Choose a user lookup task")}
      >
        {IA_TASKS.map((item, position) => (
          <button
            key={item.id}
            type="button"
            className={`${styles.subButton} ${position === taskIndex ? styles.subButtonActive : ""}`}
            aria-pressed={position === taskIndex}
            onClick={() => selectTask(position)}
          >
            {productText(locale, item.labelZh, item.labelEn)}
          </button>
        ))}
      </div>

      <div className={styles.workbench}>
        <header className={styles.workbenchHeader}>
          <span className={styles.headerMeta}>
            {organized
              ? productText(
                  locale,
                  "全站信息架构 · 按用户意图归组",
                  "Site IA · grouped by user intent",
                )
              : productText(
                  locale,
                  "顶部导航 · 按开发顺序平铺",
                  "Top nav · added ad hoc over time",
                )}
          </span>
          <span
            className={`${styles.statusBadge} ${organized ? styles.statusGood : styles.statusWarn}`}
          >
            {organized
              ? productText(locale, "唯一定位 · 2 步直达", "Single clear path · 2 clicks")
              : productText(locale, "3 个相近入口需猜着点", "3 overlapping links to guess")}
          </span>
        </header>

        <div className={styles.navBody}>
          {!organized ? (
            <div className={styles.flatNavStrip}>
              {IA_FLAT_LINKS.map((link) => {
                const ambiguous = task.ambiguousFlat.includes(link.key);
                return (
                  <span
                    key={link.key}
                    className={`${styles.flatNavLink} ${ambiguous ? styles.flatNavAmbiguous : ""}`}
                  >
                    {productText(locale, link.zh, link.en)}
                    {ambiguous ? " ?" : ""}
                  </span>
                );
              })}
            </div>
          ) : (
            <div className={styles.iaGroups}>
              {IA_GROUPS.map((group) => (
                <section key={group.key} className={styles.iaGroup}>
                  <span className={styles.iaGroupTitle}>
                    {productText(locale, group.zh, group.en)}
                  </span>
                  {group.items.map((item) => {
                    const hit = group.key === task.groupKey && item.zh === task.targetItemZh;
                    return (
                      <span
                        key={item.zh}
                        className={`${styles.iaItem} ${hit ? styles.iaItemHit : ""}`}
                      >
                        {productText(locale, item.zh, item.en)}
                      </span>
                    );
                  })}
                </section>
              ))}
            </div>
          )}
        </div>

        <div className={styles.verdictBanner}>
          {organized
            ? productText(
                locale,
                `唯一归属路径：${task.pathZh}。同级分组互不重叠，新增功能也能按意图放进对应栏目。`,
                `Clear path: ${task.pathEn}. Mutually exclusive groups remove guesswork and keep new pages organized.`,
              )
            : productText(
                locale,
                "标注问号的 3 个入口看起来都可能放着目标功能，用户只能逐个点开试错。",
                "All 3 marked links look plausible for this goal, forcing visitors to click around by trial and error.",
              )}
        </div>
      </div>
    </VisualStage>
  );
}

const DAU_WEEKS = [
  { zh: "第 1 周", en: "Week 1", returning: 36, fresh: 84 },
  { zh: "第 2 周", en: "Week 2", returning: 30, fresh: 135 },
  { zh: "第 3 周", en: "Week 3", returning: 26, fresh: 184 },
  { zh: "第 4 周", en: "Week 4", returning: 22, fresh: 238 },
] as const;

const COHORT_CORE = [
  { zh: "第 1 批（改版前）", en: "Cohort 1 (before)", users: 100, d1: 31, d7: 16, d14: 11 },
  { zh: "第 2 批（新引导）", en: "Cohort 2 (new guide)", users: 120, d1: 44, d7: 26, d14: 21 },
  { zh: "第 3 批（最新周）", en: "Cohort 3 (latest)", users: 110, d1: 46, d7: 28, d14: null },
] as const;

const COHORT_VISIT = [
  { zh: "第 1 批（改版前）", en: "Cohort 1 (before)", users: 100, d1: 52, d7: 34, d14: 24 },
  { zh: "第 2 批（新引导）", en: "Cohort 2 (new guide)", users: 120, d1: 58, d7: 41, d14: 33 },
  { zh: "第 3 批（最新周）", en: "Cohort 3 (latest)", users: 110, d1: 60, d7: 43, d14: null },
] as const;

function cellToneClass(rate: number | null): string | undefined {
  if (rate == null) return styles.cellLow;
  if (rate >= 40) return styles.cellHigh;
  if (rate >= 24) return styles.cellMid;
  return styles.cellLow;
}

export function RetentionVisual() {
  const locale = useContext(VisualLocaleContext);
  const [cohortView, setCohortView] = useState(true);
  const [coreActionOnly, setCoreActionOnly] = useState(true);
  const rows = coreActionOnly ? COHORT_CORE : COHORT_VISIT;

  return (
    <VisualStage
      label={productText(
        locale,
        "总日活与按批次留存表对比图解",
        "Comparison between total active users and cohort retention table",
      )}
      className={`product-concept-scene ${styles.stage}`}
      onPrevious={() => setCohortView(false)}
      onNext={() => setCohortView(true)}
    >
      <SceneControls
        items={[
          productText(locale, "只看总日活（易误判）", "Total DAU (misleading)"),
          productText(locale, "按注册批次看留存表", "Cohort retention table"),
        ]}
        value={cohortView ? 1 : 0}
        onChange={(next) => setCohortView(next === 1)}
        label={productText(locale, "切换统计视角", "Switch analytics view")}
      />

      {cohortView && (
        <div
          className={styles.subControls}
          role="group"
          aria-label={productText(locale, "切换回访口径", "Switch return-event definition")}
        >
          <button
            type="button"
            className={`${styles.subButton} ${!coreActionOnly ? styles.subButtonActive : ""}`}
            aria-pressed={!coreActionOnly}
            onClick={() => setCoreActionOnly(false)}
          >
            {productText(locale, "口径：打开首页就算", "Event: any page visit")}
          </button>
          <button
            type="button"
            className={`${styles.subButton} ${coreActionOnly ? styles.subButtonActive : ""}`}
            aria-pressed={coreActionOnly}
            onClick={() => setCoreActionOnly(true)}
          >
            {productText(locale, "口径：完成核心记账才算", "Event: logged an entry")}
          </button>
        </div>
      )}

      <div className={styles.workbench}>
        <header className={styles.workbenchHeader}>
          <span className={styles.headerMeta}>
            {cohortView
              ? productText(
                  locale,
                  "示例数据 · 按首次注册周分批统计",
                  "Example data · grouped by signup week",
                )
              : productText(
                  locale,
                  "示例数据 · 每周日均活跃构成",
                  "Example data · weekly active user mix",
                )}
          </span>
          <span
            className={`${styles.statusBadge} ${
              !cohortView
                ? styles.statusWarn
                : coreActionOnly
                  ? styles.statusGood
                  : styles.statusBrand
            }`}
          >
            {!cohortView
              ? productText(locale, "新流量掩盖了老用户流失", "New traffic hides churn")
              : coreActionOnly
                ? productText(
                    locale,
                    "真实习惯口径 · 改版后 D7 +10%",
                    "Core action · D7 +10% after update",
                  )
                : productText(locale, "宽口径数字偏高，易高估留存", "Loose event inflates rates")}
          </span>
        </header>

        {!cohortView ? (
          <>
            <div className={styles.dauList}>
              {DAU_WEEKS.map((week) => {
                const total = week.returning + week.fresh;
                const widthPct = Math.round((total / 260) * 100);
                const returningPct = Math.round((week.returning / total) * 100);
                return (
                  <div className={styles.dauRow} key={week.zh}>
                    <span className={styles.dauWeek}>{productText(locale, week.zh, week.en)}</span>
                    <div className={styles.dauTrack} style={{ width: `${widthPct}%` }}>
                      <span className={styles.dauReturning} style={{ width: `${returningPct}%` }}>
                        {week.returning}
                      </span>
                      <span className={styles.dauNew} style={{ width: `${100 - returningPct}%` }}>
                        {week.fresh}
                      </span>
                    </div>
                    <span className={styles.dauTotal}>
                      {productText(locale, `共 ${total} 人`, `${total} total`)}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className={styles.legendRow}>
              <span className={styles.legendItem}>
                <i className={`${styles.legendSwatch} ${styles.swatchReturning}`} />
                {productText(locale, "回访老用户（持续下降）", "Returning users (falling)")}
              </span>
              <span className={styles.legendItem}>
                <i className={`${styles.legendSwatch} ${styles.swatchNew}`} />
                {productText(locale, "当周新访客（靠拉新增长）", "New visitors (acquisition)")}
              </span>
            </div>
          </>
        ) : (
          <>
            <p className={styles.scrollHint}>
              {productText(
                locale,
                "左右滑动查看完整留存表",
                "Scroll sideways to inspect all columns",
              )}
            </p>
            <div
              className={styles.tableWrap}
              role="region"
              aria-label={productText(locale, "分批留存率表格", "Cohort retention table")}
              tabIndex={0}
            >
              <table className={styles.cohortTable}>
                <thead>
                  <tr>
                    <th>{productText(locale, "用户批次", "Cohort")}</th>
                    <th>{productText(locale, "首批人数", "Size")}</th>
                    <th>{productText(locale, "次日 (D1)", "Day 1")}</th>
                    <th>{productText(locale, "第 7 天 (D7)", "Day 7")}</th>
                    <th>{productText(locale, "第 14 天 (D14)", "Day 14")}</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.zh}>
                      <td>{productText(locale, row.zh, row.en)}</td>
                      <td className={styles.cohortSize}>{row.users}</td>
                      <td className={cellToneClass(row.d1)}>{row.d1}%</td>
                      <td className={cellToneClass(row.d7)}>{row.d7}%</td>
                      <td className={cellToneClass(row.d14)}>
                        {row.d14 == null ? "—" : `${row.d14}%`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        <div className={styles.verdictBanner}>
          {!cohortView
            ? productText(
                locale,
                "总人数从 120 涨到 260，但老用户从 36 降到 22；如果不拆批次，很容易误以为产品已经留住用户。",
                "Total active users rose from 120 to 260 while returning users fell from 36 to 22. Without cohorts, growth hides churn.",
              )
            : coreActionOnly
              ? productText(
                  locale,
                  "按“完成核心记账”统计：上线新引导后，第 2 批的 D7 留存从 16% 提升到 26%，可直观比较改动效果。",
                  "Measured by logging an entry: Cohort 2 D7 retention rose from 16% to 26% after the onboarding update.",
                )
              : productText(
                  locale,
                  "改成“打开首页就算回访”后，D7 虚高到 34%–43%，把路过点开页面的人也算成了留存用户。",
                  "Counting any homepage visit inflates D7 to 34%–43%, mixing casual glances with real repeat usage.",
                )}
        </div>
      </div>
    </VisualStage>
  );
}

export const PRODUCT_EXPANSION_VISUALS = {
  "user-interview": UserInterviewVisual,
  onboarding: OnboardingVisual,
  "information-architecture": InformationArchitectureVisual,
  retention: RetentionVisual,
} as const;
