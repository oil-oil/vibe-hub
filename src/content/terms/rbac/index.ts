import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "rbac",
  name: "RBAC",
  cn: "基于角色的权限控制",
  cat: "账号与权限",
  detailKind: "foundation-concept",
  tagline: "先把权限打包给角色（如管理员、编辑、访客），再把角色分配给用户的权限管理模型",
  desc: "例如团队协作后台有 50 名成员，不用逐个勾选谁能发文章、谁能删成员，而是定义 `admin`、`editor`、`viewer` 三种角色并挂上权限点，成员调岗时改一次角色即可批量回收权限。但 RBAC 只说明“这个角色能做哪类操作”，涉及“只能改自己或本团队的文档”时，服务端还要补一层资源归属校验。",
  quote: "团队后台要分管理员、编辑和只读访客，AI 说用 RBAC 来设计，具体该怎么拆？",
  aliases: ["Role-Based Access Control", "角色权限", "角色权限控制"],
  prerequisites: ["authentication", "authorization"],
  distinctions: [
    {
      targetId: "authorization",
      label: "权限控制",
      text: "{c:authorization} 是“确认身份后判断能不能做某件事”的总概念；{c:rbac} 是落地权限控制最常见的一种模型，通过“用户 → 角色 → 权限点”三层结构来组织规则。",
    },
    {
      targetId: "entitlement",
      label: "功能权益",
      text: "{c:entitlement} 按付费套餐决定账号买了哪些功能或额度；{c:rbac} 按组织内的岗位角色决定成员能执行哪些管理或编辑操作，两者常常同时检查。",
    },
  ],
  references: [
    {
      title: "OWASP 权限控制安全清单",
      title_en: "OWASP Authorization Cheat Sheet",
      source: "OWASP",
      url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
    },
    {
      title: "NIST 基于角色的访问控制（RBAC）标准",
      title_en: "Role Based Access Control (RBAC)",
      source: "NIST",
      url: "https://csrc.nist.gov/projects/role-based-access-control",
    },
  ],
  learning: {
    assumes: "知道系统登录之后还需要区分不同成员的操作权限。",
    outcome:
      "能把团队权限拆成“用户 → 角色 → 权限点”，避免到处硬编码角色名，并识别何时必须额外检查资源归属。",
  },
  lessonPractice: {
    title:
      "两位同事都是 `editor`（编辑）角色，都有 `draft:delete` 权限。现在系统需要防止他们删除对方的私人草稿。应该怎么做？",
    options: [
      {
        id: "combine-rbac-with-ownership",
        label: "保留 `editor` 角色校验，同时在服务端核对草稿归属是否为当前用户",
        correct: true,
        feedback:
          "对。RBAC 解决“编辑能不能删草稿”的岗位权限，单条记录“是不是你的草稿”必须靠资源归属检查补齐。",
      },
      {
        id: "create-role-per-user",
        label: "为每位编辑各建一个专属角色，把每条草稿 ID 写进角色表里",
        correct: false,
        feedback: "按个人和单条记录建角色会让角色数量爆炸，完全失去 RBAC 按岗位复用权限的意义。",
      },
      {
        id: "hide-delete-button-ui",
        label: "在前端列表里隐藏别人的删除按钮，后端继续只检查是不是 `editor`",
        correct: false,
        feedback: "只藏按钮不挡接口请求，对方直接调用删除 API 依然能删掉别人的私人草稿。",
      },
    ],
    en: {
      title:
        "Two teammates both hold the `editor` role with `draft:delete` permission, and they must not delete each other's private drafts. What should the backend do?",
      options: [
        {
          id: "combine-rbac-with-ownership",
          label: "Keep the `editor` role check and also verify draft ownership on the server",
          correct: true,
          feedback:
            "Correct. RBAC decides whether editors can delete drafts in general, while an ownership check ensures the caller owns that specific record.",
        },
        {
          id: "create-role-per-user",
          label: "Create a separate role for every editor and list each draft ID in the role table",
          correct: false,
          feedback:
            "Per-user and per-record roles cause role explosion and defeat the reuse benefits of RBAC.",
        },
        {
          id: "hide-delete-button-ui",
          label:
            "Hide the delete button on others' drafts in the UI while keeping only the `editor` check on the API",
          correct: false,
          feedback:
            "Hiding a button does not block direct API calls; an editor could still delete another user's draft.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请用 RBAC 整理后台权限：在服务端定义 `admin`、`editor`、`viewer` 三个角色及其对应权限点，接口统一按权限点（而不是散落的 `role === 'admin'`）做检查；对于私人草稿修改与删除，再补充资源归属校验。改完后用访客账号和另一位编辑账号分别直接请求删除接口，确认都返回 403 且数据未变。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Structure admin permissions with RBAC: define `admin`, `editor`, and `viewer` roles mapped to explicit permissions on the server, check permissions rather than scattered `role === 'admin'` branches, and add an ownership check for editing or deleting private drafts. Test direct API calls with a viewer account and another editor's account to confirm both return 403 and leave data untouched.",
    },
  },
  demo: '<div class="ai-card-visual bk-card bk-card-rbac"><div class="bk-card-shell"><div class="bk-rbac-head"><span>角色</span><span>查看</span><span>发布</span><span>成员</span></div><div class="bk-rbac-rows"><div class="bk-rbac-row"><b class="is-admin">admin</b><em class="ok">✓</em><em class="ok">✓</em><em class="ok">✓</em></div><div class="bk-rbac-row"><b class="is-editor">editor</b><em class="ok">✓</em><em class="ok">✓</em><em class="no">×</em></div><div class="bk-rbac-row"><b class="is-viewer">viewer</b><em class="ok">✓</em><em class="no">×</em><em class="no">×</em></div></div></div><small class="bk-card-foot">角色打包权限点；私密记录再补归属校验</small></div>',
  modules: [
    {
      type: "concept-visual",
      title: "切换成员角色和目标操作，看服务端怎样一步步放行或拒绝",
      visualKind: "rbac",
    },
    {
      type: "plain-explanation",
      title: "RBAC 怎样避免权限散落失控",
      items: [
        {
          title: "三层解耦：用户、角色、权限点",
          text: "直接给每个账号逐条记权限，人一多就改漏；RBAC 先把具体权限（如 `post:publish`、`member:invite`）打包成角色，再把角色挂到成员身上。新人入职或同事调岗，只需改角色即可立即生效。",
        },
        {
          title: "按权限点验收而不是只看界面",
          text: "接口校验应查“当前角色是否包含该权限点”，并直接用低权限账号发请求验证返回 `403 Forbidden`，而不是只看页面上按钮有没有隐藏。",
        },
        {
          title: "第二个场景：电商运营与财务分权",
          text: "客服角色能查看订单和发起退款申请，财务角色能审批打款但不能改商品价格；通过角色边界落实最小权限原则，减少误操作与内部越权风险。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "仍不保证什么",
      text: "RBAC 只判断“这类角色能不能做这类动作”，不能单独解决“某一条记录属于谁”或“该账号的付费套餐有没有到期”。多租户 SaaS 往往需要把 RBAC 角色权限、团队/作者归属检查以及功能权益（Entitlement）组合在一起。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["entitlement", "audit-log", "middleware"],
    },
  ],
  en: {
    quote:
      "My team dashboard needs admins, editors, and read-only viewers—AI suggested RBAC. How should I split it up?",
    tagline:
      "An access-control model that bundles permissions into roles (such as admin, editor, viewer) and assigns roles to users",
    desc: "With 50 team members, defining `admin`, `editor`, and `viewer` roles with explicit permission sets avoids toggling rights user by user, and changing one role revokes access cleanly. RBAC only says what a role may do in general; restricting edits to a user's own draft or workspace still needs a server-side ownership check.",
    learning: {
      assumes: "You know signed-in users need different levels of access inside an app.",
      outcome:
        "You can structure team access as User -> Role -> Permissions instead of scattered role checks, and spot when record ownership must also be verified.",
    },
    distinctions: [
      {
        targetId: "authorization",
        label: "Authorization",
        text: "{c:authorization} is the broad process of deciding whether a caller may perform an action; {c:rbac} is a widely used model that organizes those rules through User -> Role -> Permission layers.",
      },
      {
        targetId: "entitlement",
        label: "Entitlement",
        text: "{c:entitlement} governs which paid features or quotas an account's plan unlocks; {c:rbac} governs which operational actions a member's team role permits, and both are often checked together.",
      },
    ],
    demo: '<div class="ai-card-visual bk-card bk-card-rbac"><div class="bk-card-shell"><div class="bk-rbac-head"><span>Role</span><span>Read</span><span>Publish</span><span>Team</span></div><div class="bk-rbac-rows"><div class="bk-rbac-row"><b class="is-admin">admin</b><em class="ok">✓</em><em class="ok">✓</em><em class="ok">✓</em></div><div class="bk-rbac-row"><b class="is-editor">editor</b><em class="ok">✓</em><em class="ok">✓</em><em class="no">×</em></div><div class="bk-rbac-row"><b class="is-viewer">viewer</b><em class="ok">✓</em><em class="no">×</em><em class="no">×</em></div></div></div><small class="bk-card-foot">Bundles permissions into roles; add ownership checks</small></div>',
    modules: [
      {
        type: "concept-visual",
        title: "Switch roles and actions to trace how the server allows or denies access",
        visualKind: "rbac",
      },
      {
        type: "plain-explanation",
        title: "How RBAC keeps team permissions maintainable",
        items: [
          {
            title: "Three layers: users, roles, permissions",
            text: "Toggling individual flags per user quickly falls out of sync. RBAC groups permissions (such as `post:publish` or `member:invite`) into roles and assigns roles to members, so onboarding or offboarding updates access in one step.",
          },
          {
            title: "Verify permissions on the API, not just UI",
            text: "Check whether the caller's role includes the required permission string on the server, and send direct API calls from a lower-role account to verify `403 Forbidden` instead of relying on hidden buttons.",
          },
          {
            title: "Second scenario: support vs finance separation",
            text: "A support role can inspect orders and draft refund requests, while a finance role approves payouts without editing catalog prices—enforcing least privilege across departments.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What this still does not guarantee",
        text: "RBAC decides what a role can do in general, not who owns a specific record or whether a paid subscription is active. Multi-tenant apps usually combine RBAC with workspace/owner checks and plan entitlements.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["entitlement", "audit-log", "middleware"],
      },
    ],
  },
});
