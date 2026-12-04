import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "audit-log",
  name: "Audit Log",
  cn: "审计日志",
  cat: "账号与权限",
  quote: "管理员改了谁的权限？我想知道谁在什么时候改了什么，结果是成功还是被拒绝。",
  tagline: "按时间顺序记录谁在何时对什么对象执行了什么操作，以及最终成功或被拒绝的结果。",
  desc: "例如管理员修改 billing-editor 权限后，审计日志会留下操作者、时间、目标对象、动作和成功或拒绝结果，方便追查权限变化。它不同于只说明程序出错的报错日志，也不同于观察健康指标的监控；请求内容可能含敏感信息，记录范围和访问权限需要控制。",
  aliases: ["操作日志", "安全审计日志", "审计记录"],
  references: [
    {
      title: "审计",
      title_en: "Auditing",
      source: "Kubernetes",
      url: "https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/",
    },
  ],
  learning: {
    assumes: "知道管理员操作会改变账号、权限或资源状态。",
    outcome: "能判断一条记录是否足以追查一次权限变化，并区分审计日志、报错日志和监控。",
  },
  lessonPractice: {
    title: "有人把财务组成员移出了结算权限。哪条证据最适合先用来追查？",
    options: [
      {
        id: "audit-record",
        label: "查找包含操作者、时间、目标权限、动作和结果的审计记录",
        correct: true,
        feedback: "对。审计记录把一次安全相关操作的关键事实放在同一条可追查证据里。",
      },
      {
        id: "error-log",
        label: "只搜索服务端报错日志，看到没有报错就认定没有权限变更",
        correct: false,
        feedback:
          "权限修改可能完全成功，不一定产生报错；报错日志也通常不会回答是谁主动执行了变更。",
      },
      {
        id: "metric-chart",
        label: "查看当天请求量曲线，按曲线峰值推断是哪位管理员操作的",
        correct: false,
        feedback: "请求量只能显示数量变化，不能关联具体操作者、目标权限和动作结果。",
      },
    ],
    en: {
      title:
        "Someone removed a finance-team member's checkout permission. Which evidence should you use first?",
      options: [
        {
          id: "audit-record",
          label: "Find an audit record with the actor, time, target permission, action, and result",
          correct: true,
          feedback:
            "Correct. An audit record puts the key facts of a security-relevant action into one traceable piece of evidence.",
        },
        {
          id: "error-log",
          label: "Search only server error logs; no error means no permission changed",
          correct: false,
          feedback:
            "A permission change can succeed without an error, and an error log usually does not identify who intentionally made the change.",
        },
        {
          id: "metric-chart",
          label:
            "Use the day's request-volume chart to infer which administrator acted from the peak",
          correct: false,
          feedback:
            "Request volume shows counts, not the actor, target permission, action, or result.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请为管理员权限变更补上审计日志，至少记录操作者、时间、目标账号或角色、变更动作和成功/拒绝结果。不要把密码或不必要的敏感内容写入日志。改完后用一次成功和一次被拒绝的变更验证记录能被查到，并说明谁可以访问这些记录。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add audit logging for administrator permission changes. Record at least the actor, time, target account or role, action, and success or denial result. Do not write passwords or unnecessary sensitive content to the log. Verify one successful and one denied change, show that both records are searchable, and state who can access them.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="testing-delivery-preview tdv-audit-log"><div class="tdv-table"><header><span>时间</span><span>操作者 / 动作</span><span>结果</span></header><p><span>10:42</span><span>admin-lee · 修改 billing 权限</span><em>拒绝</em></p><small>目标：role/billing-editor · 来源：管理后台</small></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "一次权限变更怎样留下可追查的证据",
      visualKind: "audit-log",
    },
    {
      type: "plain-explanation",
      title: "审计日志要回答哪些问题",
      items: [
        {
          title: "先看到发生了什么",
          text: "当管理员改动权限后，只有“当前权限变了”还不够。记录要把操作者、时间、目标对象、动作和成功或拒绝结果关联起来，团队才能还原这次安全相关操作。",
        },
        {
          title: "让追查结果回到权限流程",
          text: "如果成员突然失去结算权限，先按账号、角色和时间筛选记录，再核对请求是否成功以及当时的身份来源。确认原因后修正权限，并用一条新的可查记录证明修正发生了；没有记录或记录不可访问，就无法可靠还原过程。",
        },
        {
          title: "第二个场景：病历更正",
          text: "病历内容被更正时，审计日志应关联操作者、时间、目标病历、修改动作和结果，便于还原谁做了哪次变更；无关的敏感正文不应整段写入日志。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "审计日志记录谁对什么做了什么，重点是责任追踪；报错日志解释程序哪里失败；监控持续观察错误率、延迟等健康信号。审计日志也不是“什么都记”：请求正文可能包含密码、令牌或个人信息，应按用途控制记录字段、保留时间和访问权限。",
    },
  ],
  en: {
    quote:
      "An administrator changed a permission. Show who changed what, when, and whether the action succeeded or was denied.",
    tagline: "An audit log records who did what to which object, when, and with what result.",
    desc: "After an administrator changes the billing-editor role, an audit log can record the actor, time, target, action, and success or denial so the permission change can be investigated. It is different from an error log that explains a program failure and from monitoring that observes health signals; request data may contain sensitive information, so its scope and access need control.",
    demo: '<div class="testing-delivery-preview tdv-audit-log"><div class="tdv-table"><header><span>Time</span><span>Actor / action</span><span>Result</span></header><p><span>10:42</span><span>admin-lee · edit billing role</span><em>Denied</em></p><small>Target: role/billing-editor · Source: admin console</small></div></div>',
    learning: {
      assumes:
        "You know an administrator's action can change an account, permission, or resource state.",
      outcome:
        "You can tell whether a record is sufficient to investigate a permission change and distinguish audit logs from errors and monitoring.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How one permission change leaves traceable evidence",
        visualKind: "audit-log",
      },
      {
        type: "plain-explanation",
        title: "Which questions an audit log should answer",
        items: [
          {
            title: "Make the action visible",
            text: "Knowing only that the current permission changed is not enough. Connect the actor, time, target, action, and success or denial result so the team can reconstruct the security-relevant operation.",
          },
          {
            title: "Return investigation to the permission flow",
            text: "If a member suddenly loses checkout access, filter records by account, role, and time, then check whether the request succeeded and which identity source was involved. Fix the cause and verify a new searchable record; without accessible records, the sequence cannot be reconstructed reliably.",
          },
          {
            title: "A second scenario: correcting a medical record",
            text: "When a medical record is corrected, the audit log should connect the actor, time, target record, change, and result so the team can reconstruct who changed what. Unrelated sensitive content should not be copied into the log in full.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "An audit log tracks who did what to which object for accountability; an error log explains where a program failed; monitoring observes health signals such as error rate and latency. Auditing is not logging everything: request bodies may contain passwords, tokens, or personal data, so fields, retention, and access must be controlled.",
      },
    ],
  },
  prerequisites: ["authorization", "server-log"],
});
