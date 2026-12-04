"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";
import { BrowserBar, Proof, Tick, c, type Locale } from "../testing-delivery/shared";

export const TESTING_EXPANSION_VISUAL_IDS = new Set([
  "assertion",
  "visual-regression-test",
  "tdd",
  "edge-case",
]);

function ExpansionStage({
  kind,
  locale,
  label,
  tabs,
  index,
  onSelect,
  children,
}: {
  kind: string;
  locale: Locale;
  label: string;
  tabs: readonly (readonly [string, string])[];
  index: number;
  onSelect: (next: number) => void;
  children: ReactNode;
}) {
  const move = (delta: number) => onSelect(Math.max(0, Math.min(tabs.length - 1, index + delta)));
  return (
    <section
      className={`testing-visual interactive-demo td-stage td-kind-${kind} td-state-${index}`}
      tabIndex={0}
      aria-label={`${label}${c(locale, "，可用左右方向键切换状态。", ". Use the left and right arrow keys to change state.")}`}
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
        {tabs.map((tab, itemIndex) => (
          <button
            type="button"
            className={index === itemIndex ? "is-active" : ""}
            aria-pressed={index === itemIndex}
            onClick={() => onSelect(itemIndex)}
            key={tab[1]}
          >
            <span>{itemIndex + 1}</span>
            {c(locale, tab[0], tab[1])}
          </button>
        ))}
      </div>
      <div className="td-evidence">{children}</div>
    </section>
  );
}

function AssertionVisual({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState(2);
  const [codeFixed, setCodeFixed] = useState(false);

  const actualTotal = codeFixed ? 170 : 200;
  const passed = mode === 0 || mode === 1 ? true : actualTotal === 170;
  const falseGreen = !codeFixed && passed;

  const assertionLine =
    mode === 0
      ? c(locale, "// 没有写任何断言，只调用了函数", "// No assertion — function only runs")
      : mode === 1
        ? "expect(total).toBeGreaterThan(0)"
        : "expect(total).toBe(170)";

  return (
    <ExpansionStage
      kind="assertion"
      locale={locale}
      label={c(locale, "断言强度对比实验台", "Assertion strength lab")}
      tabs={[
        ["无断言", "No assertion"],
        ["宽泛断言", "Weak assertion"],
        ["精确断言", "Exact assertion"],
      ]}
      index={mode}
      onSelect={setMode}
    >
      <div className="td-workbench td-exp-assertion">
        <header className="td-exp-header">
          <div>
            <b>discount.test.ts</b>
            <span>{c(locale, "规则：满 ¥200 减 ¥30", "Rule: 30 off 200+")}</span>
          </div>
          <button
            type="button"
            className={`td-exp-toggle${codeFixed ? " is-pass" : " is-warn"}`}
            aria-pressed={codeFixed}
            onClick={() => setCodeFixed((prev) => !prev)}
          >
            {codeFixed
              ? c(locale, "当前代码：已修复 (total >= 200)", "Code: Fixed (total >= 200)")
              : c(locale, "当前代码：含缺陷 (total > 200)", "Code: Buggy (total > 200)")}
          </button>
        </header>

        <div className="td-exp-split">
          <pre className="td-exp-code">
            <code>
              <em>1</em>
              {"test('200 order gets 30 off', () => {\n"}
              <em>2</em>
              {"  const total = calcTotal(200)\n"}
              <em>3</em>
              {"  "}
              <mark>{assertionLine}</mark>
              {"\n"}
              <em>4</em>
              {"})"}
            </code>
          </pre>

          <aside className="td-exp-runner" aria-live="polite">
            <div
              className={`td-exp-verdict ${passed ? (falseGreen ? "is-warn" : "is-pass") : "is-fail"}`}
            >
              <strong>
                {passed
                  ? falseGreen
                    ? c(locale, "PASS ✓（假绿灯：缺陷漏过）", "PASS ✓ (False green: bug slipped)")
                    : c(locale, "PASS ✓（校验通过）", "PASS ✓ (Verified)")
                  : c(locale, "FAIL ×（AssertionError）", "FAIL × (AssertionError)")}
              </strong>
              <span>
                {c(locale, `实际返回值：¥${actualTotal}`, `Actual return: ${actualTotal}`)}
              </span>
            </div>

            <dl className="td-exp-diff-list">
              <div>
                <dt>{c(locale, "预期条件", "Expected")}</dt>
                <dd>
                  {mode === 0
                    ? c(locale, "未检查（只要不抛异常）", "None (only no crash)")
                    : mode === 1
                      ? "> 0"
                      : "170"}
                </dd>
              </div>
              <div>
                <dt>{c(locale, "实际收到", "Received")}</dt>
                <dd className={!codeFixed ? "is-fail" : "is-pass"}>{actualTotal}</dd>
              </div>
            </dl>
          </aside>
        </div>

        <Proof>
          {falseGreen
            ? c(
                locale,
                "代码明明少减了 ¥30（返回 200），但因为没有断言或条件过松，测试依然亮绿灯；切换到「精确断言」才能立刻拦住错误。",
                "The code missed the 30 discount (returning 200), yet no or weak assertions still turned green; switch to Exact assertion to catch it.",
              )
            : !passed
              ? c(
                  locale,
                  "精确断言把预期锁死在 170，终端直接指出 Expected 170 / Received 200；点右上角切换为已修复代码可验证变绿。",
                  "The exact assertion pins the expectation to 170 and reports Expected 170 / Received 200; toggle to Fixed code to verify it turns green.",
                )
              : c(
                  locale,
                  "已修复代码返回 170，精确断言真实验证了折扣结果；先确认断言能在出错时变红，绿灯才值得信任。",
                  "The fixed code returns 170 and the exact assertion verifies it; a green test is trustworthy once you know it fails on wrong values.",
                )}
        </Proof>
      </div>
    </ExpansionStage>
  );
}

function VisualRegressionVisual({ locale }: { locale: Locale }) {
  const [scenario, setScenario] = useState(1);
  const [showOverlay, setShowOverlay] = useState(true);
  const [baselineApproved, setBaselineApproved] = useState(false);

  const isRegression = scenario === 1;
  const isRedesign = scenario === 2;
  const effectiveDiff =
    scenario === 0 || (isRedesign && baselineApproved) ? "0.0%" : isRegression ? "14.2%" : "8.6%";
  const visualPassed = effectiveDiff === "0.0%";

  return (
    <ExpansionStage
      kind="visual-regression-test"
      locale={locale}
      label={c(locale, "视觉回归截图像素比对台", "Visual regression screenshot comparator")}
      tabs={[
        ["基线一致", "Baseline match"],
        ["意外样式回归", "Unintended shift"],
        ["有意改版", "Intentional redesign"],
      ]}
      index={scenario}
      onSelect={(next) => {
        setScenario(next);
        setBaselineApproved(false);
      }}
    >
      <div className="td-app td-exp-visual">
        <BrowserBar
          address="pricing-390px.png · mobile viewport"
          badge={
            visualPassed
              ? c(locale, "差异 0.0% · 通过", "0.0% diff · Passed")
              : c(locale, `差异 ${effectiveDiff} · 需核对`, `${effectiveDiff} diff · Review`)
          }
        />

        <div className="td-exp-status-strip">
          <Tick state="pass">
            {c(locale, "E2E 功能测试：按钮可点击", "Functional E2E: Button clickable")}
          </Tick>
          <Tick state={visualPassed ? "pass" : "fail"}>
            {visualPassed
              ? c(locale, "视觉回归：像素与基线一致", "Visual regression: Matches baseline")
              : isRegression
                ? c(
                    locale,
                    "视觉回归：按钮溢出卡片边界（14.2%）",
                    "Visual regression: Button overflows card (14.2%)",
                  )
                : c(
                    locale,
                    "视觉回归：主题色变更待确认（8.6%）",
                    "Visual regression: Theme change awaiting review (8.6%)",
                  )}
          </Tick>
          <div className="td-exp-actions">
            {!visualPassed && (
              <button
                type="button"
                className="td-exp-btn"
                aria-pressed={showOverlay}
                onClick={() => setShowOverlay((prev) => !prev)}
              >
                {showOverlay
                  ? c(locale, "隐藏差异框", "Hide diff box")
                  : c(locale, "显示差异框", "Show diff box")}
              </button>
            )}
            {isRedesign && (
              <button
                type="button"
                className={`td-exp-btn${baselineApproved ? " is-pass" : " is-primary"}`}
                onClick={() => setBaselineApproved((prev) => !prev)}
              >
                {baselineApproved
                  ? c(locale, "已更新基线（点此重置）", "Baseline updated (Reset)")
                  : c(locale, "确认为预期改版，更新基线", "Approve & update baseline")}
              </button>
            )}
          </div>
        </div>

        <div className="td-exp-compare">
          <section className="td-exp-frame">
            <small>{c(locale, "基线截图（Baseline）", "Baseline screenshot")}</small>
            <div className={`td-exp-card${isRedesign && baselineApproved ? " is-redesigned" : ""}`}>
              <span>PRO</span>
              <b>{c(locale, "团队协作版", "Team Plan")}</b>
              <p>{c(locale, "¥99 / 月 · 含无限项目", "$19 / mo · Unlimited projects")}</p>
              <div className="td-exp-card-cta">{c(locale, "立即开通", "Start plan")}</div>
            </div>
          </section>

          <section className="td-exp-frame">
            <small>{c(locale, "本次渲染（Current）", "Current render")}</small>
            <div
              className={`td-exp-card${isRegression ? " is-broken" : ""}${isRedesign ? " is-redesigned" : ""}`}
            >
              <span>PRO</span>
              <b>{c(locale, "团队协作版", "Team Plan")}</b>
              <p>{c(locale, "¥99 / 月 · 含无限项目", "$19 / mo · Unlimited projects")}</p>
              <div className="td-exp-card-cta">
                {isRegression
                  ? c(locale, "立即开通团队协作年度方案 →", "Start Team Annual Plan Now →")
                  : c(locale, "立即开通", "Start plan")}
              </div>
              {!visualPassed && showOverlay && (
                <div className={`td-exp-diff-mask${isRegression ? " is-cta" : " is-full"}`}>
                  <span>{effectiveDiff}</span>
                </div>
              )}
            </div>
          </section>
        </div>

        <Proof>
          {scenario === 0
            ? c(
                locale,
                "基线一致：功能可点且页面像素未漂移，桌面与手机视觉检查同步放行。",
                "Baseline matched: both functional interactions and rendered pixels match the approved screenshot.",
              )
            : isRegression
              ? c(
                  locale,
                  "关键差异：E2E 仍能点到按钮所以亮绿灯，但视觉回归标出按钮溢出卡片；此时必须修样式，绝不能直接覆盖基线。",
                  "Key difference: E2E still clicks the button and stays green, while visual diff flags the overflow; fix the CSS rather than overwriting the baseline.",
                )
              : baselineApproved
                ? c(
                    locale,
                    "人工确认深色卡片是有意改版后更新基线，后续比对就会以新版画面作为参考标准。",
                    "After human review confirms the dark card is intentional, updating the baseline sets the new reference for future runs.",
                  )
                : c(
                    locale,
                    "视觉报错只表示“画面变了”：当深色卡片属于有意改版，先核对差异区域再点击上方按钮更新基线。",
                    "A visual diff only means pixels changed: for an intentional redesign, review the highlighted area and then approve the baseline update.",
                  )}
        </Proof>
      </div>
    </ExpansionStage>
  );
}

function TddVisual({ locale }: { locale: Locale }) {
  const [step, setStep] = useState(0);
  const [skipRed, setSkipRed] = useState(false);

  const testCode = skipRed
    ? "expect(calcTotal(200)).toBe(200) // 照着错代码补的测试"
    : "expect(calcTotal(200)).toBe(170)";
  const testCodeEn = skipRed
    ? "expect(calcTotal(200)).toBe(200) // Mirrors buggy output"
    : "expect(calcTotal(200)).toBe(170)";

  const implCode = skipRed
    ? "return subtotal > 200 ? subtotal - 30 : subtotal"
    : step === 0
      ? "return subtotal > 200 ? subtotal - 30 : subtotal"
      : step === 1
        ? "return subtotal >= 200 ? subtotal - 30 : subtotal"
        : "const meetsRule = subtotal >= DISCOUNT_THRESHOLD\nreturn meetsRule ? subtotal - DISCOUNT_AMOUNT : subtotal";

  const isRedStep = !skipRed && step === 0;

  return (
    <ExpansionStage
      kind="tdd"
      locale={locale}
      label={c(locale, "TDD 红绿重构节奏工作台", "TDD Red-Green-Refactor workbench")}
      tabs={[
        ["红灯：先写失败测试", "Red: Failing test"],
        ["绿灯：最小修复", "Green: Minimal fix"],
        ["重构：整理代码", "Refactor: Clean up"],
      ]}
      index={step}
      onSelect={setStep}
    >
      <div className="td-workbench td-exp-tdd">
        <header className="td-exp-header">
          <div>
            <b>{c(locale, "满 ¥200 减 ¥30 缺陷修复", "Fix 30-off-200+ bug")}</b>
            <span>
              {skipRed
                ? c(locale, "反例：跳过红灯直接补测", "Counterexample: Test-after")
                : step === 0
                  ? "Step 1 · Red"
                  : step === 1
                    ? "Step 2 · Green"
                    : "Step 3 · Refactor"}
            </span>
          </div>
          <button
            type="button"
            className={`td-exp-toggle${skipRed ? " is-warn" : ""}`}
            aria-pressed={skipRed}
            onClick={() => setSkipRed((prev) => !prev)}
          >
            {skipRed
              ? c(locale, "切回正常 TDD（先红后绿）", "Back to TDD (Red first)")
              : c(locale, "对比：跳过红灯会怎样？", "Compare: Skip Red step")}
          </button>
        </header>

        <div className="td-exp-split">
          <div className="td-exp-pane">
            <small>discount.test.ts</small>
            <pre className="td-exp-code">
              <code>
                {"it('applies 30 off at 200', () => {\n  "}
                <mark>{c(locale, testCode, testCodeEn)}</mark>
                {"\n})"}
              </code>
            </pre>
          </div>
          <div className="td-exp-pane">
            <small>discount.ts</small>
            <pre className="td-exp-code">
              <code>{implCode}</code>
            </pre>
          </div>
        </div>

        <div
          className={`td-exp-terminal ${isRedStep ? "is-fail" : skipRed ? "is-warn" : "is-pass"}`}
          aria-live="polite"
        >
          <b>
            {isRedStep
              ? c(
                  locale,
                  "× FAIL 1/2 · Expected 170, Received 200",
                  "× FAIL 1/2 · Expected 170, Received 200",
                )
              : skipRed
                ? c(
                    locale,
                    "✓ PASS 2/2 · 假通过：测试把错误返回值 200 当成了正确预期",
                    "✓ PASS 2/2 · False green: test codified the buggy 200 output",
                  )
                : step === 1
                  ? c(
                      locale,
                      "✓ PASS 2/2 · 最小修改让失败用例立刻变绿",
                      "✓ PASS 2/2 · Minimal fix turns the red test green",
                    )
                  : c(
                      locale,
                      "✓ PASS 2/2 · 抽离常量后重跑全绿，行为未变",
                      "✓ PASS 2/2 · Still green after extracting clean constants",
                    )}
          </b>
        </div>

        <Proof>
          {skipRed
            ? c(
                locale,
                "跳过了“亲眼看到红灯”一步时，AI 很容易按现有错误代码倒推测试断言，结果全绿却根本没修掉问题。",
                "Skipping the visible Red failure lets an AI write assertions that match buggy behavior, giving green tests while the bug remains.",
              )
            : step === 0
              ? c(
                  locale,
                  "红灯阶段先证明测试确实能复现问题（200 元未减价）；没见过红灯，后面的绿灯就没有对照证据。",
                  "The Red step proves the test actually reproduces the defect (no discount at 200) before you touch implementation code.",
                )
              : step === 1
                ? c(
                    locale,
                    "绿灯阶段只做最小修改（把 > 改成 >=），马上重跑看到红转绿，锁定根因已修好。",
                    "The Green step makes the smallest change (> to >=) and reruns to confirm the failing test turns green.",
                  )
                : c(
                    locale,
                    "重构阶段整理命名与常量但不改业务规则；绿灯保护你放心收拾代码，不怕顺手改坏。",
                    "Refactor cleans up magic numbers and structure while the green test guarantees external behavior stays unchanged.",
                  )}
        </Proof>
      </div>
    </ExpansionStage>
  );
}

const EDGE_PROBES = [
  {
    id: "happy",
    labelZh: "常规 · 2 件 ¥260",
    labelEn: "Happy · 2 qty / 260",
    inputZh: "数量 2 · 小计 ¥260.00",
    inputEn: "Qty 2 · Subtotal 260.00",
    expectedZh: "满 200 减 30 → 实付 ¥230.00",
    expectedEn: "30 off 200+ → Pay 230.00",
    v1ActualZh: "实付 ¥230.00",
    v1ActualEn: "Pay 230.00",
    v1Pass: true,
    v2ActualZh: "实付 ¥230.00",
    v2ActualEn: "Pay 230.00",
  },
  {
    id: "zero",
    labelZh: "空车 · 0 件",
    labelEn: "Empty · 0 qty",
    inputZh: "数量 0 · 小计 ¥0.00",
    inputEn: "Qty 0 · Subtotal 0.00",
    expectedZh: "拦截提交，提示至少选择 1 件",
    expectedEn: "Block submit; prompt at least 1 item",
    v1ActualZh: "未拦截，提交了 ¥0 空订单",
    v1ActualEn: "Unblocked; created empty 0 order",
    v1Pass: false,
    v2ActualZh: "已拦截：提示“购物车为空”",
    v2ActualEn: "Blocked: shows “Cart is empty”",
  },
  {
    id: "exact",
    labelZh: "踩线 · ¥200.00",
    labelEn: "Exact · 200.00",
    inputZh: "数量 1 · 小计 ¥200.00",
    inputEn: "Qty 1 · Subtotal 200.00",
    expectedZh: "刚好满 200 减 30 → 实付 ¥170.00",
    expectedEn: "Hits 200 threshold → Pay 170.00",
    v1ActualZh: "条件写了 > 200，实付 ¥200.00",
    v1ActualEn: "Used > 200, charged 200.00",
    v1Pass: false,
    v2ActualZh: "触发满减 → 实付 ¥170.00",
    v2ActualEn: "Discount applied → Pay 170.00",
  },
  {
    id: "below",
    labelZh: "下沿 · ¥199.99",
    labelEn: "Below · 199.99",
    inputZh: "数量 1 · 小计 ¥199.99",
    inputEn: "Qty 1 · Subtotal 199.99",
    expectedZh: "未满 200 不减 → 实付 ¥199.99",
    expectedEn: "Under 200 → Pay 199.99",
    v1ActualZh: "未触发满减 → 实付 ¥199.99",
    v1ActualEn: "No discount → Pay 199.99",
    v1Pass: true,
    v2ActualZh: "未触发满减 → 实付 ¥199.99",
    v2ActualEn: "No discount → Pay 199.99",
  },
  {
    id: "over",
    labelZh: "超限 · 100 件",
    labelEn: "Over max · 100 qty",
    inputZh: "数量 100 · 超过单笔 99 上限",
    inputEn: "Qty 100 · Above 99-item cap",
    expectedZh: "前端拦截并提示最多 99 件",
    expectedEn: "Reject and warn max 99 items",
    v1ActualZh: "直接发请求导致服务端 500 报错",
    v1ActualEn: "Sent request; server crashed 500",
    v1Pass: false,
    v2ActualZh: "已拦截：提示“单笔限购 99 件”",
    v2ActualEn: "Blocked: shows “Max 99 per order”",
  },
] as const;

function EdgeCaseVisual({ locale }: { locale: Locale }) {
  const [version, setVersion] = useState(0);
  const [probeIndex, setProbeIndex] = useState(2);

  const probe = EDGE_PROBES[probeIndex] ?? EDGE_PROBES[0];
  const isV2 = version === 1;
  const currentPass = isV2 ? true : probe.v1Pass;

  return (
    <ExpansionStage
      kind="edge-case"
      locale={locale}
      label={c(locale, "结账边界值探测仪", "Checkout edge-case prober")}
      tabs={[
        ["初版代码（仅测常规）", "Initial v1 (happy-path only)"],
        ["修复版（补齐边界）", "Guarded v2 (boundaries covered)"],
      ]}
      index={version}
      onSelect={setVersion}
    >
      <div className="td-workbench td-exp-edge">
        <header className="td-exp-header">
          <div>
            <b>
              {c(locale, "规则：限购 1–99 件 · 满 ¥200 减 ¥30", "Rule: 1–99 items · 30 off 200+")}
            </b>
            <span>
              {isV2
                ? c(locale, "5 / 5 全部通过", "5 / 5 passed")
                : c(locale, "常规通过 · 3 项边界失败", "Happy path green · 3 edge cases fail")}
            </span>
          </div>
        </header>

        <div
          className="td-exp-probes"
          role="group"
          aria-label={c(locale, "选择测试输入", "Choose test input")}
        >
          {EDGE_PROBES.map((item, idx) => {
            const ok = isV2 || item.v1Pass;
            return (
              <button
                type="button"
                key={item.id}
                className={`td-exp-probe${probeIndex === idx ? " is-selected" : ""}${ok ? " is-pass" : " is-fail"}`}
                aria-pressed={probeIndex === idx}
                onClick={() => setProbeIndex(idx)}
              >
                <i>{ok ? "✓" : "×"}</i>
                <span>{c(locale, item.labelZh, item.labelEn)}</span>
              </button>
            );
          })}
        </div>

        <div className="td-exp-edge-result" aria-live="polite">
          <div>
            <small>{c(locale, "当前输入", "Input")}</small>
            <b>{c(locale, probe.inputZh, probe.inputEn)}</b>
          </div>
          <div>
            <small>{c(locale, "业务预期", "Expected")}</small>
            <b>{c(locale, probe.expectedZh, probe.expectedEn)}</b>
          </div>
          <div>
            <small>{c(locale, "代码实际表现", "Actual output")}</small>
            <b className={currentPass ? "is-pass" : "is-fail"}>
              {currentPass ? "✓ " : "× "}
              {isV2
                ? c(locale, probe.v2ActualZh, probe.v2ActualEn)
                : c(locale, probe.v1ActualZh, probe.v1ActualEn)}
            </b>
          </div>
        </div>

        <Proof>
          {isV2
            ? c(
                locale,
                "把 0 件、踩线 ¥200.00、下沿 ¥199.99 和超限 100 件逐个补上校验和断言后，所有边界输入都给出稳定可预期的反馈。",
                "After guarding 0 qty, exact 200.00, 199.99, and 100 qty with tests, every boundary input produces a predictable outcome.",
              )
            : probe.v1Pass
              ? c(
                  locale,
                  "这个输入在初版里能通过，但点旁边标红的「空车 0 件」「踩线 ¥200.00」「超限 100 件」就会立刻露出隐患。",
                  "This input passes in v1, yet clicking the red 0 qty, exact 200.00, or 100 qty probes exposes hidden defects immediately.",
                )
              : c(
                  locale,
                  "初版只测了常规 2 件 ¥260 就上线，结果一踩临界输入就出错；切到「修复版」查看补齐边界保护后的行为。",
                  "Version 1 only tested the 2-item / 260 happy path and broke on this boundary; switch to Guarded v2 to see the protected result.",
                )}
        </Proof>
      </div>
    </ExpansionStage>
  );
}

export function TestingExpansionVisual({ kind, locale = "zh" }: { kind: string; locale?: Locale }) {
  if (kind === "assertion") return <AssertionVisual locale={locale} />;
  if (kind === "visual-regression-test") return <VisualRegressionVisual locale={locale} />;
  if (kind === "tdd") return <TddVisual locale={locale} />;
  if (kind === "edge-case") return <EdgeCaseVisual locale={locale} />;
  return null;
}
