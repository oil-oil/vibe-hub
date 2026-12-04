import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "definition-of-done",
  name: "Definition of Done",
  cn: "完成定义",
  cat: "测试",
  quote:
    "AI 每次改完都说“已经完成了”，结果一到手机上打开还是错位，也没跑检查，怎么定一条大家统一的交工底线？",
  tagline: "团队预先约定、所有任务在交付或上线前都必须共同满足的一组通用完成标准（常简称 DoD）。",
  desc: "例如团队约定“所有改动交付前必须通过构建与类型检查、验证桌面与手机宽度、不提交密钥”，这条底线适用于每一个功能和修复。完成定义是跨所有任务的公共门槛，不同于只针对某一个功能的验收标准，也不保证产品方向一定受用户欢迎。",
  aliases: ["DoD", "完成标准", "交付底线", "Definition of Done (DoD)"],
  prerequisites: ["acceptance-criteria", "quality-gate"],
  references: [
    {
      title: "Scrum 指南：完成定义（Definition of Done）",
      title_en: "The Scrum Guide — Commitment: Definition of Done",
      source: "Scrum Guides",
      url: "https://scrumguides.org/scrum-guide.html",
    },
  ],
  distinctions: [
    {
      targetId: "acceptance-criteria",
      label: "验收标准",
      text: "{c:acceptance-criteria} 描述某一个具体功能必须满足的结果条件（例如保存行程后刷新不丢）；{c:definition-of-done} 描述项目里所有任务交付前都必须达到的公共质量底线。",
    },
    {
      targetId: "quality-gate",
      label: "质量门禁",
      text: "{c:quality-gate} 是代码平台或流水线里自动阻断合并的技术准入规则；{c:definition-of-done} 范围更广，既可包含自动检查，也包含人工核对手机布局、同步文档等团队约定。",
    },
  ],
  learning: {
    assumes: "遇到过“代码写完了但检查没跑、页面没看就宣布完成”的情况。",
    outcome:
      "能区分单条需求的验收标准和全项目共用的完成定义（DoD），并用可核对结果验证任务是否真正交工。",
  },
  lessonPractice: {
    title:
      "团队准备开发“导出月度账单”，同时希望以后每个功能交付前都必须通过构建检查和 390px 手机检查。下面哪项拆分更合理？",
    options: [
      {
        id: "split-ac-dod",
        label: "把“导出的账单包含收支明细和总计”放进验收标准，把构建和手机检查放进 DoD",
        feedback:
          "对。账单内容只属于当前功能，适合写成验收标准；构建和手机检查适用于所有需求，属于全项目共用的完成定义。",
        correct: true,
      },
      {
        id: "all-in-dod",
        label: "把账单导出字段、构建检查和手机检查一起写进全团队的 DoD",
        feedback: "把单个功能的业务细节塞进 DoD，会让后续无关任务无法套用同一套公共标准。",
        correct: false,
      },
      {
        id: "all-in-ac",
        label: "只写账单导出字段作为验收标准，构建和手机检查交给开发者自己决定",
        feedback:
          "缺少统一的公共完成底线时，每次交付的检查口径会漂移，很容易漏测手机布局或带入构建错误。",
        correct: false,
      },
    ],
    en: {
      title:
        "A team is building “Export monthly bill” and also wants every future feature to pass the build and a 390px mobile check before shipping. How should these be split?",
      options: [
        {
          id: "split-ac-dod",
          label:
            "Put exported bill fields in Acceptance Criteria, and put build and mobile checks in the DoD",
          feedback:
            "Correct. Bill columns apply only to this feature (Acceptance Criteria), while build and mobile checks apply to every deliverable (Definition of Done).",
          correct: true,
        },
        {
          id: "all-in-dod",
          label:
            "Put the exported bill fields, build check, and mobile check all into the shared DoD",
          feedback:
            "Placing one feature's business fields in the shared DoD makes it unusable for unrelated tasks.",
          correct: false,
        },
        {
          id: "all-in-ac",
          label:
            "List only bill fields in Acceptance Criteria and leave build and mobile checks optional",
          feedback:
            "Without a shared completion bar, verification drifts from task to task and mobile or build issues slip through.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请按本项目的完成定义（DoD）检查这次“新建文章草稿”改动：确认核心功能通过验收标准、类型检查与构建命令全部通过、桌面与 390px 手机宽度没有溢出或遮挡，且未带入密钥或无关文件。请逐项列出实际检查结果；未通过的项目先修复再汇报完成。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Check this “New article draft” change against our project Definition of Done: verify the feature's acceptance criteria, typecheck and build pass, desktop and 390px mobile views have no overflow or overlap, and no secrets or unrelated files are included. Report the actual result for each item, and fix any failed item before calling the task done.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="record-preview"><header class="record-header"><strong>项目 DoD · 交付前核对</strong><span class="record-status is-error">1 项未通过</span></header><div class="record-content"><div class="record-row"><span>类型检查与构建</span><strong class="is-success">✓ 通过</strong></div><div class="record-row"><span>390px 手机布局</span><strong class="is-error">× 按钮重叠</strong></div><div class="record-log">修复手机遮挡并复测后，才能标记任务完成</div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "没有 DoD 与补上 DoD 后，交付结果怎样变化",
      visualKind: "definition-of-done",
      example: {
        label: "完成定义（DoD）案例演进",
        steps: [
          {
            id: "before",
            label: "失败前",
            demo: '<header class="record-header"><strong>需求：新建文章草稿 · 无统一 DoD</strong><span class="record-status is-error">口头报“已完成”</span></header><div class="record-content"><div class="record-row"><span>桌面端保存草稿</span><strong class="is-success">可运行</strong></div><div class="record-row"><span>构建检查 / 手机宽度</span><strong class="is-error">未检查 · 上线后手机保存按钮被遮挡</strong></div><div class="record-log">“写完代码”被当成“可以交付”，每次漏测不同环节</div></div>',
            caption:
              "失败前：只验证了电脑上能保存草稿就宣布完成，没有统一的公共交工门槛，结果手机端按钮遮挡直接进了线上。",
            action: {
              label: "补入项目共享 DoD 清单",
              target: "add-dod",
            },
          },
          {
            id: "add-dod",
            label: "补入 DoD",
            demo: '<header class="record-header"><strong>项目共享 DoD · 写入项目规则</strong><span class="record-status">所有需求共用</span></header><div class="record-content"><div class="record-row"><span>1. 本条验收标准</span><strong>主流程与错误提示全部实测通过</strong></div><div class="record-row"><span>2. 自动化检查</span><strong>类型检查、Lint 与构建退出码为 0</strong></div><div class="record-row"><span>3. 多端与安全</span><strong>桌面 + 390px 手机无溢出 · 无密钥泄漏</strong></div></div>',
            caption:
              "补了什么：把所有任务都必须满足的公共底线固定下来，放进项目规则文档和协作清单，不再靠每次临时想起。",
            action: {
              label: "按 DoD 核对，看反馈怎样回来",
              target: "feedback",
            },
          },
          {
            id: "feedback",
            label: "反馈拦回",
            demo: '<header class="record-header"><strong>提交前核对 · 新建文章草稿</strong><span class="record-status is-error">暂不能算完成</span></header><div class="record-content"><div class="record-row"><span>验收标准与构建</span><strong class="is-success">✓ 全部通过</strong></div><div class="record-row"><span>390px 手机检查</span><strong class="is-error">× 底部工具栏盖住“保存草稿”按钮</strong></div><div class="record-log">DoD 核对直接退回未通过项，定位到手机底栏遮挡后再修改</div></div>',
            caption:
              "反馈怎样回来：自动化命令输出和手机实测结果明确指出哪一项不达标，改动在交付前被拦下并回到修复环节。",
            action: {
              label: "修复并复测通过",
              target: "improved",
            },
          },
          {
            id: "improved",
            label: "达标与边界",
            demo: '<header class="record-header"><strong>复测完成 · 新建文章草稿</strong><span class="record-status is-success">满足 DoD</span></header><div class="record-content"><div class="record-row"><span>全部 DoD 条目</span><strong class="is-success">✓ 逐项有命令输出与实测依据</strong></div><div class="record-row"><span>仍不保证什么</span><strong>不保证这个草稿功能一定符合用户长期习惯</strong></div></div>',
            caption:
              "什么算改善与边界：手机端保存按钮清晰可点、构建全绿才算完成；但 DoD 只保证交付质量，不代替用户价值验证。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "和 AI 协作时怎样用好 DoD",
      items: [
        {
          title: "每条都必须是可检查的事实",
          text: "把“界面美观”“代码干净”换成可判通过或不通过的条件，例如“构建成功”“没有 console 报错”“390px 宽度没有横向溢出”，避免 AI 用一句“已优化”糊弄过去。",
        },
        {
          title: "随项目阶段调整，不照搬大厂清单",
          text: "个人小工具的 DoD 可以只有三四条核心检查；项目开始有真实用户和付费流程后，再逐步加上回归测试、权限核对和回滚确认。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "DoD 通过了，还有什么是它不保证的",
      text: "满足完成定义只代表这次交付达到了团队约定的工程与可用底线，不代表需求方向正确、转化率会提升，也不代表清单里没覆盖到的冷门环境一定没有缺陷。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["acceptance-criteria", "quality-gate", "project-rules"],
    },
  ],
  en: {
    quote:
      "AI keeps saying “done” after edits, yet mobile layout is still broken and checks were skipped—how do we set a shared finish line?",
    tagline:
      "A shared set of quality conditions (often shortened to DoD) that every deliverable must meet before counting as complete.",
    desc: "For example, a team can agree that every change must pass typecheck and build, stay usable on desktop and mobile widths, and contain no secrets. Unlike feature-specific acceptance criteria, a Definition of Done applies across all tasks, yet passing it still does not prove users will love the feature.",
    demo: '<div class="record-preview"><header class="record-header"><strong>Project DoD · Pre-delivery check</strong><span class="record-status is-error">1 item failed</span></header><div class="record-content"><div class="record-row"><span>Typecheck & build</span><strong class="is-success">✓ Passed</strong></div><div class="record-row"><span>390px mobile layout</span><strong class="is-error">× Buttons overlap</strong></div><div class="record-log">Fix the mobile overlap and re-verify before marking done</div></div></div>',
    learning: {
      assumes: "You have seen work called “done” before checks or mobile screens were verified.",
      outcome:
        "Distinguish feature-level acceptance criteria from a project-wide Definition of Done and verify completion with concrete evidence.",
    },
    distinctions: [
      {
        targetId: "acceptance-criteria",
        label: "Acceptance Criteria",
        text: "{c:acceptance-criteria} specify what one particular feature must achieve (such as keeping a saved itinerary after refresh). A {c:definition-of-done} is the shared quality bar every task must meet before delivery.",
      },
      {
        targetId: "quality-gate",
        label: "Quality Gate",
        text: "A {c:quality-gate} is an automated admission rule in CI or a code host that blocks merges. A {c:definition-of-done} is broader and can combine automated checks with manual mobile review or documentation updates.",
      },
    ],
    lessonPractice: {
      title:
        "A team is building “Export monthly bill” and also wants every future feature to pass the build and a 390px mobile check before shipping. How should these be split?",
      options: [
        {
          id: "split-ac-dod",
          label:
            "Put exported bill fields in Acceptance Criteria, and put build and mobile checks in the DoD",
          feedback:
            "Correct. Bill columns apply only to this feature (Acceptance Criteria), while build and mobile checks apply to every deliverable (Definition of Done).",
          correct: true,
        },
        {
          id: "all-in-dod",
          label:
            "Put the exported bill fields, build check, and mobile check all into the shared DoD",
          feedback:
            "Placing one feature's business fields in the shared DoD makes it unusable for unrelated tasks.",
          correct: false,
        },
        {
          id: "all-in-ac",
          label:
            "List only bill fields in Acceptance Criteria and leave build and mobile checks optional",
          feedback:
            "Without a shared completion bar, verification drifts from task to task and mobile or build issues slip through.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Check this “New article draft” change against our project Definition of Done: verify the feature's acceptance criteria, typecheck and build pass, desktop and 390px mobile views have no overflow or overlap, and no secrets or unrelated files are included. Report the actual result for each item, and fix any failed item before calling the task done.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How delivery changes before and after adding a shared DoD",
        visualKind: "definition-of-done",
        example: {
          label: "Definition of Done case progression",
          steps: [
            {
              id: "before",
              label: "Before DoD",
              demo: '<header class="record-header"><strong>Task: New article draft · No shared DoD</strong><span class="record-status is-error">Called “done” verbally</span></header><div class="record-content"><div class="record-row"><span>Desktop draft save</span><strong class="is-success">Works locally</strong></div><div class="record-row"><span>Build / mobile width</span><strong class="is-error">Skipped · Save button covered on phones</strong></div><div class="record-log">“Code written” is mistaken for “ready to ship,” missing different checks each time</div></div>',
              caption:
                "Before: the feature was called done after a quick desktop check, letting a mobile button overlap ship to users.",
              action: {
                label: "Add a shared project DoD",
                target: "add-dod",
              },
            },
            {
              id: "add-dod",
              label: "Add DoD",
              demo: '<header class="record-header"><strong>Shared Project DoD · In project rules</strong><span class="record-status">Applies to every task</span></header><div class="record-content"><div class="record-row"><span>1. Acceptance criteria</span><strong>Main path and error prompts verified</strong></div><div class="record-row"><span>2. Automated checks</span><strong>Typecheck, lint, and build exit 0</strong></div><div class="record-row"><span>3. Screens & safety</span><strong>Desktop + 390px mobile clean · No secrets</strong></div></div>',
              caption:
                "What was added: a short, checkable completion bar stored in project rules so every task follows the same baseline.",
              action: {
                label: "Run the DoD check for feedback",
                target: "feedback",
              },
            },
            {
              id: "feedback",
              label: "Feedback loop",
              demo: '<header class="record-header"><strong>Pre-ship check · New article draft</strong><span class="record-status is-error">Not done yet</span></header><div class="record-content"><div class="record-row"><span>Acceptance & build</span><strong class="is-success">✓ All green</strong></div><div class="record-row"><span>390px mobile check</span><strong class="is-error">× Bottom bar overlaps “Save draft”</strong></div><div class="record-log">The failed DoD item sends the task back for a targeted fix before shipping</div></div>',
              caption:
                "How feedback returns: build logs and mobile inspection flag the exact missing item before release instead of after.",
              action: {
                label: "Fix and re-verify",
                target: "improved",
              },
            },
            {
              id: "improved",
              label: "Met & boundary",
              demo: '<header class="record-header"><strong>Re-verified · New article draft</strong><span class="record-status is-success">Meets DoD</span></header><div class="record-content"><div class="record-row"><span>All DoD items</span><strong class="is-success">✓ Backed by command output and screen check</strong></div><div class="record-row"><span>Still not guaranteed</span><strong>Does not prove users will adopt this workflow</strong></div></div>',
              caption:
                "Observed improvement and boundary: the mobile overlap is gone and checks pass, though DoD verifies delivery quality rather than product demand.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Using a DoD effectively with AI Agents",
        items: [
          {
            title: "Make every item objectively checkable",
            text: "Replace vague goals like “looks clean” with pass/fail checks such as “build exits 0,” “no console errors,” and “no horizontal overflow at 390px” so an Agent cannot self-certify without evidence.",
          },
          {
            title: "Keep it proportional to project risk",
            text: "A small personal tool may only need three or four checks; once real users and payments arrive, expand the DoD to include regression checks, permission verification, and rollback steps.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What passing the DoD does not guarantee",
        text: "Meeting the Definition of Done confirms the deliverable cleared your agreed engineering and usability bar. It does not guarantee market demand, higher conversion, or zero bugs outside the covered checks.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["acceptance-criteria", "quality-gate", "project-rules"],
      },
    ],
  },
});
