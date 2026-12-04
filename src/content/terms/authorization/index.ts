import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "authorization",
  name: "Authorization",
  cn: "权限控制",
  cat: "账号与权限",
  tagline: "确认身份后，根据规则判断用户是否有权访问特定界面或执行某项操作",
  desc: "例如，普通用户只能修改自己的资料，管理员可管理成员。敏感操作必须在服务端逐次检查；隐藏按钮只改善界面，不能代替权限判断。",
  quote: "登录之后还要分谁能看谁不能看，管理员和普通用户不一样。",
  references: [
    {
      title: "权限控制安全清单",
      title_en: "Authorization Cheat Sheet",
      source: "OWASP",
      url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
    },
  ],
  demo: '<div class="az-demo">\n    <div class="az-who"><small>当前用户</small><b>成员 · 小林</b></div>\n    <div class="az-matrix">\n      <div class="az-row"><span>查看项目</span><em class="ok">允许</em></div>\n      <div class="az-row"><span>编辑自己的任务</span><em class="ok">允许</em></div>\n      <div class="az-row"><span>删除他人任务</span><em class="no">拒绝</em></div>\n      <div class="az-row"><span>管理全部账号</span><em class="no">拒绝</em></div>\n    </div>\n  </div>',
  use: [
    {
      t: "每次读取或修改敏感资源，都在服务端检查当前用户",
      m: "az-use-every",
    },
    {
      t: "同时检查角色和资源归属：是不是本人、是不是项目成员",
      m: "az-use-owner",
    },
    {
      t: "默认拒绝，只明确开放真正需要的能力",
      m: "az-use-deny",
    },
    {
      t: "为管理操作保留审计记录：谁在什么时候改了什么",
      m: "az-use-audit",
    },
  ],
  dont: [
    {
      t: "只把删除按钮隐藏：用户仍可以直接请求删除接口",
      m: "az-dont-hidden",
      bad: true,
    },
    {
      t: "相信前端传来的 userId 或 role=admin",
      m: "az-dont-trust",
      bad: true,
    },
    {
      t: "登录后默认允许访问所有数据：认证不等于授权",
      m: "az-dont-all",
      bad: true,
    },
    {
      t: "权限规则散落在几十个文件里，改一处漏三处",
      m: "az-dont-scatter",
      bad: true,
    },
  ],
  scenes: ["只能编辑自己的资料", "项目成员可查看", "管理员可以封禁账号", "付费用户访问高级功能"],
  sceneUI: [
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>个人资料</span><b>按资源归属判断编辑权限</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box "><small>当前用户</small><b>u_23</b></span><span class="foundation-box "><small>资料所有者</small><b>u_23</b></span><span class="foundation-box green"><small>结果</small><b>允许编辑</b></span></div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>项目成员</span><b>成员关系决定查看权限</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box "><small>项目</small><b>VibeHub</b></span><span class="foundation-box "><small>用户角色</small><b>viewer</b></span><span class="foundation-box blue"><small>权限</small><b>可查看 · 不可删除</b></span></div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>管理员操作</span><b>封禁账号并留下审计记录</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><div class="foundation-boxes"><span class="foundation-box "><small>目标账号</small><b>user_42</b></span><span class="foundation-box "><small>原因</small><b>重复滥用</b></span></div><span class="foundation-ui-action red">确认封禁</span></div></div>\n  <div class="foundation-scene-ui-foot">记录 admin_u7 · 16:42 · disable user_42</div>\n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>付费功能</span><b>订阅状态由服务端确认</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-compare">\n  <span class=""><small>当前方案</small><b>Free</b></span>\n  <i>→</i>\n  <span class="orange"><small>导出高清文件</small><b>需要 Pro</b></span>\n</div></div>\n  <div class="foundation-scene-ui-foot">隐藏入口之外，接口仍要检查订阅权限</div>\n</div>',
  ],
  anatomy: {
    demo: '<div class="az-anat"><span class="ap az-piece" data-ap="subject">谁</span><span class="az-can">能否</span><span class="ap az-piece action" data-ap="action">做什么</span><span class="az-can">作用于</span><span class="ap az-piece resource" data-ap="resource">哪个资源</span></div>',
    parts: [
      {
        key: "subject",
        cn: "主体",
        en: "Subject",
        desc: "当前已通过认证的用户，以及可信来源中的角色和成员关系",
        desc_en:
          "Currently authenticated users, along with roles and memberships in trusted sources",
      },
      {
        key: "action",
        cn: "动作",
        en: "Action",
        desc: "读取、编辑、删除、审批等需要逐项判断的能力",
        desc_en:
          "The ability to read, edit, delete, approve, etc. requires judgment on an item-by-item basis",
      },
      {
        key: "resource",
        cn: "资源",
        en: "Resource",
        desc: "目标记录、项目或文件；还要检查它归谁所有、属于哪个组织",
        desc_en:
          "Target record, project or file; also check who owns it and which organization it belongs to",
      },
    ],
    demo_en:
      '<div class="az-anat"><span class="ap az-piece" data-ap="subject">who</span><span class="az-can">can</span><span class="ap az-piece action" data-ap="action">what</span><span class="az-can">acts on</span><span class="ap az-piece resource" data-ap="resource">which resource</span></div>',
  },
  variants: [
    {
      cn: "按角色",
      en: "Role-based",
      demo: '<div class="az-variant">viewer · editor · admin</div>',
      when: "规则简单、角色边界清晰",
      when_en: "Simple systems with clear roles.",
    },
    {
      cn: "按资源归属",
      en: "Ownership",
      demo: '<div class="az-variant mono">post.userId === me.id</div>',
      when: "用户只能操作自己的数据",
      when_en: "Users may only operate on their own data.",
    },
    {
      cn: "按成员关系",
      en: "Membership",
      demo: '<div class="az-variant">project_members</div>',
      when: "团队与多人协作产品",
      when_en: "Team and collaboration products.",
    },
  ],
  en: {
    tagline: "Decide what an authenticated user is allowed to see or change",
    desc: "Authorization checks permissions for each resource and action after the user's identity is known. A person may view one project but not another, or edit content without managing billing. Enforce the rule on the backend for every request, not only by hiding controls in the interface.",
    use: [
      {
        t: "Check record ownership",
        m: "az-use-every",
      },
      {
        t: "Apply roles and permissions",
        m: "az-use-owner",
      },
      {
        t: "Limit access by workspace or organization",
        m: "az-use-deny",
      },
      {
        t: "Protect administrative and billing actions",
        m: "az-use-audit",
      },
    ],
    dont: [
      {
        t: "Rely on hidden buttons as access control",
        m: "az-dont-hidden",
        bad: true,
      },
      {
        t: "Check a role but ignore which record is being accessed",
        m: "az-dont-trust",
        bad: true,
      },
      {
        t: "Grant broad administrator access for convenience",
        m: "az-dont-all",
        bad: true,
      },
      {
        t: "Cache permissions without handling changes and revocation",
        m: "az-dont-scatter",
        bad: true,
      },
    ],
    scenes: ["Project access", "Team roles", "Admin settings", "Billing permission"],
    quote:
      "After people sign in, I still need different access levels for admins and regular users.",
    demo: '<div class="az-demo">\n    <div class="az-who"><small>Current User</small><b>Member · Xiaolin</b></div>\n    <div class="az-matrix">\n      <div class="az-row"><span>View items</span><em class="ok">Allow</em></div>\n      <div class="az-row"><span>Edit own tasks</span><em class="ok">Allow</em></div>\n      <div class="az-row"><span>Delete other people\'s tasks</span><em class="no">Reject</em></div>\n      <div class="az-row"><span>Manage all accounts</span><em class="no">Reject</em></div>\n    </div>\n  </div>',
    sceneUI: [
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Personal data</span><b>Judge editing permissions based on resource ownership</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box "><small>Current user</small><b>u_23</b></span><span class="foundation-box "><small>Profile owner</small><b>u_23</b></span><span class="foundation-box green"><small>Results</small><b>Allow editing</b></span></div></div>\n  \n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Project members</span><b>Membership determines viewing permissions</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box "><small>Project</small><b>VibeHub</b></span><span class="foundation-box "><small>User role</small><b>viewer</b></span><span class="foundation-box blue"><small>Permissions</small><b>Viewable · Cannot be deleted</b></span></div></div>\n  \n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Administrator operations</span><b>Block accounts and leave audit records</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><div class="foundation-boxes"><span class="foundation-box "><small>Target account</small><b>user_42</b></span><span class="foundation-box "><small>Reason</small><b>Repeated abuse</b></span></div><span class="foundation-ui-action red">Confirm ban</span></div></div>\n  <div class="foundation-scene-ui-foot">Record admin_u7 · 16:42 · disable user_42</div>\n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Paid function</span><b>Subscription status is confirmed by the server</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-compare">\n  <span class=""><small>Current Plan</small><b>Free</b></span>\n  <i>→</i>\n  <span class="orange"><small>Export HD files</small><b>Requires Pro</b></span>\n</div></div>\n  <div class="foundation-scene-ui-foot">Hiding a control is not enough; the server must still check subscription access</div>\n</div>',
    ],
  },
  sceneUI_en: [
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Personal data</span><b>Judge editing permissions based on resource ownership</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box "><small>Current user</small><b>u_23</b></span><span class="foundation-box "><small>Profile owner</small><b>u_23</b></span><span class="foundation-box green"><small>Results</small><b>Allow editing</b></span></div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Project members</span><b>Membership determines viewing permissions</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box "><small>Project</small><b>VibeHub</b></span><span class="foundation-box "><small>User role</small><b>viewer</b></span><span class="foundation-box blue"><small>Permissions</small><b>Viewable · Cannot be deleted</b></span></div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Administrator operations</span><b>Block accounts and leave audit records</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><div class="foundation-boxes"><span class="foundation-box "><small>Target account</small><b>user_42</b></span><span class="foundation-box "><small>Reason</small><b>Repeated abuse</b></span></div><span class="foundation-ui-action red">Confirm ban</span></div></div>\n  <div class="foundation-scene-ui-foot">Record admin_u7 · 16:42 · disable user_42</div>\n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Paid function</span><b>Subscription status is confirmed by the server</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-compare">\n  <span class=""><small>Current Plan</small><b>Free</b></span>\n  <i>→</i>\n  <span class="orange"><small>Export HD files</small><b>Requires Pro</b></span>\n</div></div>\n  <div class="foundation-scene-ui-foot">Hiding a control is not enough; the server must still check subscription access</div>\n</div>',
  ],
  lessonPractice: {
    title: "已登录的普通成员请求删除另一个团队的项目。下一步该判断什么？",
    options: [
      {
        id: "permission",
        label: "该用户是否对这一个项目拥有删除权限",
        correct: true,
        feedback: "对。身份已知后，还要针对资源和动作判断是否允许。",
      },
      {
        id: "login-again",
        label: "让他重新输入一次密码，只要成功就允许删除",
        correct: false,
        feedback: "重新认证不能自动授予原本没有的项目权限。",
      },
      {
        id: "hide-button",
        label: "只要前端没有显示删除按钮，就不需要服务端判断",
        correct: false,
        feedback: "用户仍可直接构造请求，服务端必须执行权限检查。",
      },
    ],
    en: {
      title:
        "A signed-in member asks to delete a project from another team. What should be checked next?",
      options: [
        {
          id: "permission",
          label: "Whether this user may delete this specific project",
          correct: true,
          feedback:
            "Correct. Once identity is known, permission must be checked for the resource and action.",
        },
        {
          id: "login-again",
          label: "Ask for the password again and allow deletion if it succeeds",
          correct: false,
          feedback: "Re-authentication does not grant a project permission the person lacks.",
        },
        {
          id: "hide-button",
          label: "Skip a server check if the browser hides the delete button",
          correct: false,
          feedback:
            "A request can still be constructed directly, so the server must check authorization.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "删除项目接口只检查了用户是否登录。请增加项目归属或团队角色的服务端权限判断。先让同团队无删除权成员和其他团队成员分别请求同一个仍存在的测试项目，确认都被明确拒绝且项目未变化；最后再由项目所有者删除，并核对记录确实消失。",
    en: {
      title: "You can say this to an AI Agent",
      text: "The delete-project endpoint checks only whether a user is signed in. Add a server-side ownership or team-role check. First have a same-team member without delete permission and a member of another team request the same existing test project; both must receive an explicit denial and leave it unchanged. Finally delete it as the owner and confirm the record is gone.",
    },
  },
  prerequisites: ["authentication", "database"],
});
