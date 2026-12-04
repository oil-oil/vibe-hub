import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "ratchet",
  name: "Ratchet",
  cn: "棘轮",
  cat: "测试",
  quote:
    "老代码里已经有四十多个告警，不可能一天清完，但我想定一条规则：以后只许减少不许变多，每修掉几个就把上限往下卡死。",
  tagline:
    "一种“只许变好、不许倒退”的渐进式质量约束机制：锁住当前水位，并在每次改善后单向收紧门槛。",
  desc: "借用只能单向转动、不能回退的机械棘轮。例如老项目已有 48 个代码告警时，直接要求全仓归零会卡死所有需求；改用棘轮先把上限锁在 48，新增告警就拦截，清掉 6 个后立刻把上限收紧到 42，防止后续改动又退回 43。它把存量整改拆成可持续的小步，但若不及时下调基线就只会停在原地，也不能代替功能正确性检查。",
  aliases: ["Ratcheting", "质量棘轮", "棘轮机制", "棘轮效应", "Quality Ratchet"],
  prerequisites: ["quality-gate", "technical-debt"],
  references: [
    {
      title: "软件开发中的棘轮机制（Ratchets in software development）",
      title_en: "Ratchets in software development",
      source: "qntm",
      url: "https://qntm.org/ratchet",
    },
    {
      title: "SonarQube 新代码与渐进治理（Clean as You Code）",
      title_en: "About New Code & Clean as You Code",
      source: "SonarSource",
      url: "https://docs.sonarsource.com/sonarqube-server/user-guide/about-new-code",
    },
    {
      title: "技术债（Technical Debt）",
      title_en: "Technical Debt",
      source: "Martin Fowler",
      url: "https://martinfowler.com/bliki/TechnicalDebt.html",
    },
  ],
  distinctions: [
    {
      targetId: "quality-gate",
      label: "质量门禁",
      text: "{c:quality-gate} 关注改动是否达到固定准入目标（例如覆盖率 ≥ 80%）；{c:ratchet} 强调门槛随每次改善单向收紧（例如今天上限 48、修到 42 就锁死 42），专门用来逐步消化存量问题。",
    },
    {
      targetId: "regression-test",
      label: "回归测试",
      text: "{c:regression-test} 核对原本正常的具体功能有没有被改坏；{c:ratchet} 盯住的是全仓质量指标或旧用法计数，保证每次改动后整体水位只能持平或更好。",
    },
  ],
  learning: {
    assumes: "在项目里见过历史告警、测试覆盖率或包体积等需要长期改善的指标。",
    outcome:
      "能在存量问题一时清不完时设计单向收紧的棘轮基线，用自动检查拦住倒退并在改善后同步锁紧门槛。",
  },
  lessonPractice: {
    title: "项目里已有 36 个历史类型告警，本周还要正常上线新功能。哪种做法最符合棘轮机制？",
    options: [
      {
        id: "lock-and-tighten",
        label: "先把告警上限锁在 36、超标就阻断合并，每清理掉几处就把上限同步下调",
        feedback:
          "对。先兜住不新增欠债，再随着日常改动单向收紧上限，既不卡死业务交付，也能持续压低存量问题。",
        correct: true,
      },
      {
        id: "block-until-zero",
        label: "立刻把上限设成 0，在 36 个历史告警全部清完前暂停所有新功能合并",
        feedback: "一步到位的硬门禁会把正常交付全部堵死，往往导致团队迫于进度直接关闭整条检查。",
        correct: false,
      },
      {
        id: "static-baseline-forever",
        label: "把上限固定写成 36 且长期不变，就算清理到 10 个也不调整这个数字",
        feedback:
          "上限固定不变只是一次性静态基线，后续改动重新涨回 35 个也不会报错，失去了单向防回退的棘轮作用。",
        correct: false,
      },
    ],
    en: {
      title:
        "A project has 36 legacy type warnings and must still ship features this week. Which approach matches a ratchet?",
      options: [
        {
          id: "lock-and-tighten",
          label:
            "Cap warnings at 36 to block increases, and lower the cap each time legacy warnings are removed",
          feedback:
            "Correct. Locking the current level stops new debt immediately, and tightening the cap after each cleanup keeps progress one-way without halting delivery.",
          correct: true,
        },
        {
          id: "block-until-zero",
          label:
            "Set the cap to 0 right away and freeze all feature merges until all 36 warnings are gone",
          feedback:
            "Demanding zero overnight stalls feature work and often pushes teams to disable the check altogether.",
          correct: false,
        },
        {
          id: "static-baseline-forever",
          label:
            "Keep the cap permanently at 36 even after warnings drop to 10 so no config edits are needed",
          feedback:
            "A cap that never tightens is just a static ceiling; later changes could climb back to 35 without failing, losing the one-way ratchet effect.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请给这个项目的 ESLint 警告数加上一个棘轮检查：先统计当前仓库的实际警告数量写进基线文件，并在校验脚本里比对——如果超过基线就失败报错；如果低于基线，提示我把基线同步下调到最新数字，确保只降不升。改完后分别模拟“新增 1 条警告被拦住”和“清理后下调基线通过”两种情况给我看结果。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add a ratchet check for ESLint warnings in this repo: record the current warning count in a baseline file and compare against it in our check script—fail the run if warnings rise above the baseline, and prompt or update the baseline downward when warnings drop so the count only goes down. Demonstrate both a blocked increase and a passing lowered baseline afterward.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="record-preview"><header class="record-header"><strong>告警棘轮 · 只降不升</strong><span class="record-status is-success">上限已收紧</span></header><div class="record-content"><table class="record-table"><tbody><tr><td>初始水位</td><td><strong>48</strong></td></tr><tr><td>试图新增到 50</td><td><strong class="is-error">× 拦截</strong></td></tr><tr><td>清理后新上限</td><td><strong class="is-success">42（锁死）</strong></td></tr></tbody></table></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "历史告警一时清不完，棘轮怎样保证只减不增",
      visualKind: "ratchet",
      example: {
        label: "质量棘轮完整案例",
        steps: [
          {
            id: "before",
            label: "失败前",
            demo: '<header class="record-header"><strong>老项目 · 48 个旧写法告警</strong><span class="record-status is-error">越改越多</span></header><div class="record-content"><div class="record-row"><span>一步清零门禁</span><strong class="is-error">全仓报错，新功能全部合并不了</strong></div><div class="record-row"><span>干脆不设限制</span><strong class="is-error">两周后告警涨到 53 个，旧写法继续扩散</strong></div><div class="record-log">AI 每次参考旧文件顺手复制老写法，技术债悄无声息越滚越大</div></div>',
            caption:
              "失败前：全仓直接要求归零会堵死业务开发；放任不管则每次改动都会继续复制旧写法，告警数一路反弹。",
            action: {
              label: "接入棘轮基线（锁在 48）",
              target: "add-ratchet",
            },
          },
          {
            id: "add-ratchet",
            label: "补入棘轮",
            demo: '<header class="record-header"><strong>CI 校验 · 写入棘轮基线</strong><span class="record-status">允许 ≤ 48</span></header><div class="record-content"><div class="record-row"><span>基线文件</span><strong>legacy-warnings.json: max = 48</strong></div><div class="record-row"><span>单向规则</span><strong>当前计数 &gt; 基线 → 失败；计数 &lt; 基线 → 同步下调基线</strong></div></div>',
            caption:
              "补了什么：把当前真实的 48 个告警记录成基线并接入自动化检查——允许维持或变少，禁止比 48 更多。",
            action: {
              label: "模拟新 PR 多引入 2 个告警",
              target: "blocked",
            },
          },
          {
            id: "blocked",
            label: "反馈拦回",
            demo: '<header class="record-header"><strong>PR #61 · 订单筛选改造</strong><span class="record-status is-error">棘轮检查失败</span></header><div class="record-content"><div class="record-row"><span>基线上限</span><strong>48</strong></div><div class="record-row"><span>本次实测</span><strong class="is-error">50（新增 2 处旧写法）</strong></div><div class="record-log">CI 直接给出新增文件名与行号，阻断合并，要求改用新写法</div></div>',
            caption:
              "反馈怎样回来：CI 对比实测值与基线，把新增的 2 处退步直接打回，避免 AI 或开发者把旧债务扩散到新代码。",
            action: {
              label: "修复新增并顺手清掉 6 处旧写法",
              target: "tightened",
            },
          },
          {
            id: "tightened",
            label: "收紧与边界",
            demo: '<header class="record-header"><strong>PR #61 · 复测通过并收紧基线</strong><span class="record-status is-success">新上限：42</span></header><div class="record-content"><div class="record-row"><span>本次实测</span><strong class="is-success">42（比原基线减少 6 处）</strong></div><div class="record-row"><span>更新后基线</span><strong class="is-success">max = 42（以后不能再涨回 43）</strong></div><div class="record-row"><span>仍不保证什么</span><strong>不替代功能测试，也不证明所选指标一定反映用户体验</strong></div></div>',
            caption:
              "什么算改善与边界：计数降到 42 后把上限同步卡死到 42，进度永不回滑；但棘轮只保护选定的指标，仍需配合功能测试与人工复核。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "常见适合用棘轮的场景",
      items: [
        {
          title: "存量清理与逐步迁移",
          text: "例如把老组件换成新设计系统、减少 TypeScript 的 `any`、压低 Lint 警告或包体积预算。每次顺手修掉一点就把门槛卡紧一格，不必停下业务做高风险大重写。",
        },
        {
          title: "配合 AI Agent 防止返工",
          text: "AI 在多轮修改中容易参考旧文件又写出已废弃的写法。有棘轮脚本盯着总数或覆盖率，一旦出现倒退就会在本地或 CI 里立刻报出具体位置。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "棘轮容易踩的两个坑",
      text: "第一，如果计数下降后从不把基线同步改紧，棘轮就退化成了静态天花板，后面照样能反弹回去；第二，指标本身要真实反映风险，避免团队为了凑数字把测试删掉、或用忽略注释绕过检查。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["quality-gate", "test-coverage", "technical-debt", "regression-test"],
    },
  ],
  en: {
    quote:
      "Our legacy codebase already has over forty warnings—we cannot clear them all in one day, but I want a rule so the count can only go down and never climb back up.",
    tagline:
      "A one-way progressive quality guardrail that locks the current metric level so it can hold or improve, tightening the bar after every gain.",
    desc: "Named after a mechanical ratchet that turns forward but resists slipping back. When a codebase has 48 legacy warnings, demanding zero overnight blocks every PR; a ratchet caps the count at 48, blocks increases, and lowers the cap to 42 as soon as 6 are fixed so later edits cannot slide back to 43. It works only when gains are actually locked in and does not replace functional testing.",
    demo: '<div class="record-preview"><header class="record-header"><strong>Warning ratchet · Downward only</strong><span class="record-status is-success">Cap tightened</span></header><div class="record-content"><table class="record-table"><tbody><tr><td>Starting level</td><td><strong>48</strong></td></tr><tr><td>Attempted rise to 50</td><td><strong class="is-error">× Blocked</strong></td></tr><tr><td>New cap after cleanup</td><td><strong class="is-success">42 (locked)</strong></td></tr></tbody></table></div></div>',
    learning: {
      assumes:
        "You have seen legacy warnings, coverage percentages, or bundle budgets that improve over time.",
      outcome:
        "Design a one-way ratchet baseline when legacy debt cannot be zeroed at once, blocking regressions and locking in every improvement.",
    },
    distinctions: [
      {
        targetId: "quality-gate",
        label: "Quality Gate",
        text: "A {c:quality-gate} enforces a fixed admission target (such as ≥ 80% coverage). A {c:ratchet} tightens its threshold one-way after each improvement (from 48 down to 42) to pay down legacy debt gradually.",
      },
      {
        targetId: "regression-test",
        label: "Regression Test",
        text: "A {c:regression-test} verifies that previously working product behaviors still pass. A {c:ratchet} guards repository-wide quality metrics or deprecated-pattern counts so overall health never slips backward.",
      },
    ],
    lessonPractice: {
      title:
        "A project has 36 legacy type warnings and must still ship features this week. Which approach matches a ratchet?",
      options: [
        {
          id: "lock-and-tighten",
          label:
            "Cap warnings at 36 to block increases, and lower the cap each time legacy warnings are removed",
          feedback:
            "Correct. Locking the current level stops new debt immediately, and tightening the cap after each cleanup keeps progress one-way without halting delivery.",
          correct: true,
        },
        {
          id: "block-until-zero",
          label:
            "Set the cap to 0 right away and freeze all feature merges until all 36 warnings are gone",
          feedback:
            "Demanding zero overnight stalls feature work and often pushes teams to disable the check altogether.",
          correct: false,
        },
        {
          id: "static-baseline-forever",
          label:
            "Keep the cap permanently at 36 even after warnings drop to 10 so no config edits are needed",
          feedback:
            "A cap that never tightens is just a static ceiling; later changes could climb back to 35 without failing, losing the one-way ratchet effect.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add a ratchet check for ESLint warnings in this repo: record the current warning count in a baseline file and compare against it in our check script—fail the run if warnings rise above the baseline, and prompt or update the baseline downward when warnings drop so the count only goes down. Demonstrate both a blocked increase and a passing lowered baseline afterward.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How a ratchet ensures legacy warnings only decrease",
        visualKind: "ratchet",
        example: {
          label: "Quality ratchet complete case",
          steps: [
            {
              id: "before",
              label: "Before ratchet",
              demo: '<header class="record-header"><strong>Legacy repo · 48 deprecated warnings</strong><span class="record-status is-error">Growing worse</span></header><div class="record-content"><div class="record-row"><span>Instant zero gate</span><strong class="is-error">Blocks every feature PR overnight</strong></div><div class="record-row"><span>No guardrail at all</span><strong class="is-error">Warnings climb to 53 two weeks later</strong></div><div class="record-log">AI copies legacy patterns from neighboring files, silently multiplying debt</div></div>',
              caption:
                "Before: demanding zero immediately stalls shipping, while having no guardrail lets copy-pasted legacy patterns pile up.",
              action: {
                label: "Lock baseline at 48",
                target: "add-ratchet",
              },
            },
            {
              id: "add-ratchet",
              label: "Add ratchet",
              demo: '<header class="record-header"><strong>CI check · Ratchet baseline checked in</strong><span class="record-status">Allowed ≤ 48</span></header><div class="record-content"><div class="record-row"><span>Baseline file</span><strong>legacy-warnings.json: max = 48</strong></div><div class="record-row"><span>One-way rule</span><strong>Count &gt; cap → fail; count &lt; cap → tighten cap</strong></div></div>',
              caption:
                "What was added: the real count of 48 is checked into CI so any increase fails while existing work keeps shipping.",
              action: {
                label: "Simulate a PR adding 2 warnings",
                target: "blocked",
              },
            },
            {
              id: "blocked",
              label: "Feedback blocks",
              demo: '<header class="record-header"><strong>PR #61 · Order filter update</strong><span class="record-status is-error">Ratchet check failed</span></header><div class="record-content"><div class="record-row"><span>Baseline cap</span><strong>48</strong></div><div class="record-row"><span>Measured count</span><strong class="is-error">50 (+2 new legacy usages)</strong></div><div class="record-log">CI reports the exact files and lines, blocking merge until rewritten cleanly</div></div>',
              caption:
                "How feedback returns: CI flags the +2 regression with file locations before deprecated code spreads further.",
              action: {
                label: "Fix new warnings and remove 6 old ones",
                target: "tightened",
              },
            },
            {
              id: "tightened",
              label: "Tightened & boundary",
              demo: '<header class="record-header"><strong>PR #61 · Passed & cap lowered</strong><span class="record-status is-success">New cap: 42</span></header><div class="record-content"><div class="record-row"><span>Measured count</span><strong class="is-success">42 (6 legacy warnings removed)</strong></div><div class="record-row"><span>Updated baseline</span><strong class="is-success">max = 42 (cannot slip back to 43)</strong></div><div class="record-row"><span>Still not guaranteed</span><strong>Does not replace functional tests or guarantee the metric matters to users</strong></div></div>',
              caption:
                "Observed gain and boundary: lowering the cap to 42 locks in progress permanently, though a ratchet guards only the chosen metric and still needs functional verification.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Where ratchets work especially well",
        items: [
          {
            title: "Incremental migrations and debt paydown",
            text: "Use ratchets to retire legacy components, reduce TypeScript `any` usage, shrink bundle budgets, or raise coverage—locking in every small cleanup without pausing feature work for a risky rewrite.",
          },
          {
            title: "Keeping AI Agents from reintroducing old patterns",
            text: "Across multiple edits, an Agent may imitate outdated patterns still sitting in the repo. A ratchet script catches regressions immediately in local checks or CI.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Two pitfalls to avoid",
        text: "First, if nobody lowers the baseline after cleanup, the ratchet turns into a static ceiling that still allows backsliding. Second, ensure the tracked metric reflects real risk rather than encouraging people to silence warnings with ignore comments.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["quality-gate", "test-coverage", "technical-debt", "regression-test"],
      },
    ],
  },
});
