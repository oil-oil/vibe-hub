import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "flaky-test",
  name: "Flaky Test",
  cn: "不稳定测试",
  cat: "测试",
  quote: "同一个 commit 的测试一会儿过一会儿不过，别只点重试，查清是时序还是共享数据。",
  tagline: "不稳定测试是在代码未改变时仍会时而通过、时而失败的测试。",
  desc: "例如 CI 中的页面测试偶发超时，或并行用例抢同一个账号导致结果交替。重试可以帮助确认现象和收集证据，但不能当作修复；稳定失败通常更像真实缺陷或固定配置错误。",
  references: [
    {
      title: "ISTQB Glossary",
      title_en: "ISTQB Glossary",
      source: "ISTQB",
      url: "https://glossary.istqb.org/",
    },
    {
      title: "Playwright 测试与 Fixture",
      title_en: "Playwright testing and fixtures",
      source: "Playwright",
      url: "https://playwright.dev/docs/intro",
    },
  ],
  learning: {
    assumes: "知道自动测试应当在同样条件下给出稳定结果。",
    outcome: "能从同一版本的交替红绿识别不稳定性，并优先检查等待、共享资源和环境差异。",
  },
  lessonPractice: {
    title:
      "同一 commit 的登录测试运行五次，结果是通过、通过、失败、通过、失败，失败原因都是超时。第一步应该做什么？",
    options: [
      {
        id: "investigate-variance",
        label: "保留运行记录，检查等待条件、共享账号和 CI 环境差异，设法稳定复现",
        correct: true,
        feedback: "对。同一代码交替结果是波动证据，应先找不可控因素。",
      },
      {
        id: "infinite-retry",
        label: "把重试次数调到无限，直到流水线变绿",
        correct: false,
        feedback: "这会隐藏信号、增加时间，不能消除不稳定根因。",
      },
      {
        id: "call-real-bug",
        label: "直接按每次都能复现的产品缺陷处理，不必比较运行条件",
        correct: false,
        feedback: "它可能也暴露真实问题，但先要区分为什么同一测试有时通过。",
      },
    ],
    en: {
      title:
        "A login test on the same commit passes, passes, fails, passes, then fails, and both failures time out. What should you do first?",
      options: [
        {
          id: "investigate-variance",
          label:
            "Keep run evidence, inspect wait conditions, shared accounts, and CI differences, then make it reproduce stably",
          correct: true,
          feedback:
            "Correct. Alternating results on unchanged code are evidence of variance, so find the uncontrolled factor.",
        },
        {
          id: "infinite-retry",
          label: "Set retries to infinite until the pipeline turns green",
          correct: false,
          feedback: "That hides signal and adds time; it does not remove the instability cause.",
        },
        {
          id: "call-real-bug",
          label:
            "Treat it directly like a defect that always reproduces, without comparing run conditions",
          correct: false,
          feedback:
            "It may reveal a real product issue too, but first distinguish why the same test sometimes passes.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "这个登录测试在同一提交上偶发超时。请连续运行并保留每次日志，检查等待条件、共享账号和测试数据；先找出可复现的波动原因，不要只增加重试次数。",
    en: {
      title: "You can say this to an AI Agent",
      text: "This login test times out intermittently on the same commit. Run it repeatedly and retain each log, inspect wait conditions, shared accounts, and test data; find a reproducible source of variance before merely increasing retries.",
    },
  },
  detailKind: "testing-delivery-concept",
  demo: '<div class="testing-delivery-preview tdv-flaky-test"><div class="tdv-runs"><header>commit 8fd21a</header><p><span>#5912 ✓</span><span class="is-fail">#5913 ×</span></p><p><span>#5914 ✓</span><span class="is-fail">#5915 ×</span></p><small>同一提交，结果红绿交替</small></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "同一提交连跑五次为何会红绿交替",
      visualKind: "flaky-test",
    },
    {
      type: "plain-explanation",
      title: "不稳定不是可以忽略的偶发失败",
      items: [
        {
          title: "先确认代码没有变化却结果变化",
          text: "同一版本、同一用例连续运行出现通过和失败，说明测试、环境或并发条件中有不可控因素。每次必然失败更像可复现缺陷，排查路径不同。",
        },
        {
          title: "找可观察的波动来源",
          text: "检查是否等待了真正完成信号、多个用例是否共享账号或端口、数据是否残留，以及 CI 与本地环境是否不同。记录失败次数和日志，再修正根因。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "不稳定测试不是普通的单次失败，也不是靠重试就修好的测试。重试可能让流水线暂时继续或提供复现信息，但若不处理根因，团队会慢慢不再相信红灯。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["test-fixture", "monitoring"],
    },
  ],
  en: {
    quote:
      "Run the same commit five times: it sometimes passes and sometimes times out. Check waiting conditions and shared accounts first; do not hide red with endless retries.",
    tagline: "A flaky test sometimes passes and sometimes fails when the code has not changed.",
    desc: "The same CI commit can time out occasionally, or parallel tests can race for one account and alternate red and green. Unlike a defect that fails every time, flakiness makes the result untrustworthy. Retries can collect clues or temporarily reduce impact, but do not replace finding timing, shared-state, or environment causes.",
    demo: '<div class="testing-delivery-preview tdv-flaky-test"><div class="tdv-runs"><header>commit 8fd21a</header><p><span>#5912 ✓</span><span class="is-fail">#5913 ×</span></p><p><span>#5914 ✓</span><span class="is-fail">#5915 ×</span></p><small>Same commit, alternating results</small></div></div>',
    learning: {
      assumes: "You know automated tests should give stable results under the same conditions.",
      outcome:
        "You can recognize flakiness from alternating red and green on one version and first inspect waiting, shared resources, and environment differences.",
    },
    lessonPractice: {
      title:
        "A login test on the same commit passes, passes, fails, passes, then fails, and both failures time out. What should you do first?",
      options: [
        {
          id: "investigate-variance",
          label:
            "Keep run evidence, inspect wait conditions, shared accounts, and CI differences, then make it reproduce stably",
          correct: true,
          feedback:
            "Correct. Alternating results on unchanged code are evidence of variance, so find the uncontrolled factor.",
        },
        {
          id: "infinite-retry",
          label: "Set retries to infinite until the pipeline turns green",
          correct: false,
          feedback: "That hides signal and adds time; it does not remove the instability cause.",
        },
        {
          id: "call-real-bug",
          label:
            "Treat it directly like a defect that always reproduces, without comparing run conditions",
          correct: false,
          feedback:
            "It may reveal a real product issue too, but first distinguish why the same test sometimes passes.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "This login test times out intermittently on the same commit. Run it repeatedly and retain each log, inspect wait conditions, shared accounts, and test data; find a reproducible source of variance before merely increasing retries.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Why five runs of one commit alternate red and green",
        visualKind: "flaky-test",
      },
      {
        type: "plain-explanation",
        title: "Flaky does not mean harmless occasional failure",
        items: [
          {
            title: "Confirm unchanged code, changing result",
            text: "Passing and failing on the same version and case points to an uncontrolled test, environment, or concurrency condition. A case that always fails is more like a reproducible defect and needs a different path.",
          },
          {
            title: "Look for observable sources of variance",
            text: "Check whether the test waits for a true completion signal, cases share an account or port, data remains, or CI differs from local. Record failure frequency and logs, then fix the cause.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "A flaky test is neither an ordinary one-off failure nor a test fixed by retries. Retries can temporarily continue a pipeline or gather reproduction information, but unaddressed flakiness makes teams stop trusting red lights.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["test-fixture", "monitoring"],
      },
    ],
    distinctions: [
      {
        targetId: "regression-test",
        label: "Regression test",
        text: "A {c:flaky-test} alternates between pass and fail even when code is unchanged. A {c:regression-test} should reliably judge whether a change broke existing behavior.",
      },
    ],
  },
  aliases: ["Flaky Test", "不稳定用例", "间歇性失败测试"],
  distinctions: [
    {
      targetId: "regression-test",
      label: "回归测试",
      text: "{c:flaky-test} 在代码不变时也会红绿交替；{c:regression-test} 应稳定地判断某次修改是否破坏了原有行为。",
    },
  ],
  prerequisites: ["test-case"],
});
