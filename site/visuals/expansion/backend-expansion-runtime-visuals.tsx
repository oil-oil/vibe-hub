"use client";

import { useState } from "react";
import { SceneControls, VisualStage, type Locale } from "../shared-runtime";

function t(locale: Locale, zh: string, en: string): string {
  return locale === "en" ? en : zh;
}

/* ---- 5. Middleware ---- */

export function MiddlewareVisual({ locale }: { locale: Locale }) {
  const [scenario, setScenario] = useState(0);
  const [logFirst, setLogFirst] = useState(true);

  const scenarios = [
    {
      label: t(locale, "已登录访问 /api/orders", "Signed in -> /api/orders"),
      path: "GET /api/orders",
      authState: "ok" as const,
      authNote: t(locale, "会话有效 → 调用 next() 放行", "Valid session -> next()"),
      handlerReached: true,
      status: "200 OK",
      statusTone: "is-success" as const,
      summary: t(
        locale,
        "请求依次穿过日志和鉴权中间件，顺利到达业务接口返回订单列表。",
        "The request passes logging and auth via next() and reaches the orders handler.",
      ),
    },
    {
      label: t(locale, "未登录访问 /api/orders", "Guest -> /api/orders"),
      path: "GET /api/orders",
      authState: "block" as const,
      authNote: t(locale, "无有效会话 → 提前拦截返回 401", "No session -> short-circuit 401"),
      handlerReached: false,
      status: "401 Unauthorized",
      statusTone: "is-error" as const,
      summary: t(
        locale,
        "鉴权中间件直接拦截，后面的订单查询代码根本不会执行。",
        "Auth middleware short-circuits early, so the orders handler never runs.",
      ),
    },
    {
      label: t(locale, "公开访问 /login", "Guest -> /login"),
      path: "GET /login",
      authState: "skip" as const,
      authNote: t(locale, "路径在白名单内 → 跳过鉴权直接 next()", "Excluded public path -> next()"),
      handlerReached: true,
      status: "200 OK",
      statusTone: "is-success" as const,
      summary: t(
        locale,
        "`/login` 已从鉴权匹配规则排除，未登录用户可正常打开登录页。",
        "`/login` is excluded from the auth matcher, so guests load the login page cleanly.",
      ),
    },
    {
      label: t(locale, "误把 /login 配进鉴权", "Bug: /login matched by auth"),
      path: "GET /login",
      authState: "loop" as const,
      authNote: t(locale, "未登录跳 /login → 又触发鉴权 → 死循环", "Redirects to /login -> loop"),
      handlerReached: false,
      status: "302 ERR_TOO_MANY_REDIRECTS",
      statusTone: "is-error" as const,
      summary: t(
        locale,
        "忘了把 `/login` 排除在鉴权范围之外，浏览器不断跳回 `/login` 直至报错。",
        "Forgetting to exclude `/login` traps the browser in a self-redirect loop.",
      ),
    },
  ];

  const current = scenarios[scenario] ?? scenarios[0]!;
  const blockedEarly = current.authState === "block" || current.authState === "loop";
  const logRecorded = logFirst || !blockedEarly;

  const stages = logFirst
    ? [
        {
          id: "log",
          title: t(locale, "1. 请求日志中间件", "1. Request logger"),
          note: t(locale, "记下路径与开始时间 → next()", "Records path & start -> next()"),
          state: "is-active",
        },
        {
          id: "auth",
          title: t(locale, "2. 鉴权中间件", "2. Auth middleware"),
          note: current.authNote,
          state: blockedEarly ? "is-error" : "is-active",
        },
        {
          id: "handler",
          title: t(locale, "3. 业务路由", "3. Route handler"),
          note: current.handlerReached
            ? t(locale, "执行业务逻辑并返回 200", "Runs handler and returns 200")
            : t(locale, "未到达（已被上游拦截）", "Not reached (blocked upstream)"),
          state: current.handlerReached ? "is-success" : "is-muted",
        },
      ]
    : [
        {
          id: "auth",
          title: t(locale, "1. 鉴权中间件", "1. Auth middleware"),
          note: current.authNote,
          state: blockedEarly ? "is-error" : "is-active",
        },
        {
          id: "log",
          title: t(locale, "2. 请求日志中间件", "2. Request logger"),
          note: logRecorded
            ? t(locale, "记录请求日志 → next()", "Records log -> next()")
            : t(
                locale,
                "未执行：被前面的鉴权提前返回，漏记拦截日志",
                "Skipped: blocked before logger",
              ),
          state: logRecorded ? "is-active" : "is-muted",
        },
        {
          id: "handler",
          title: t(locale, "3. 业务路由", "3. Route handler"),
          note: current.handlerReached
            ? t(locale, "执行业务逻辑并返回 200", "Runs handler and returns 200")
            : t(locale, "未到达（已被上游拦截）", "Not reached (blocked upstream)"),
          state: current.handlerReached ? "is-success" : "is-muted",
        },
      ];

  return (
    <VisualStage
      label={t(locale, "中间件请求管道与执行顺序演示", "Middleware pipeline and order simulation")}
      className="bk-exp-stage"
      onPrevious={() => setScenario((value) => Math.max(0, value - 1))}
      onNext={() => setScenario((value) => Math.min(scenarios.length - 1, value + 1))}
    >
      <SceneControls
        items={scenarios.map((item) => item.label)}
        value={scenario}
        onChange={setScenario}
      />

      <div className="bk-exp-toolbar">
        <button
          type="button"
          className={`bk-exp-btn${logFirst ? " is-active" : ""}`}
          aria-pressed={logFirst}
          onClick={() => setLogFirst((value) => !value)}
        >
          {logFirst
            ? t(locale, "当前顺序：先日志 → 后鉴权", "Order: Logger -> Auth")
            : t(locale, "当前顺序：先鉴权 → 后日志", "Order: Auth -> Logger")}
        </button>
      </div>

      <div className="bk-exp-workbench">
        <header className="bk-exp-head">
          <code>{current.path}</code>
          <strong className={current.statusTone}>{current.status}</strong>
        </header>

        <div className="bk-exp-grid-3">
          {stages.map((stage) => (
            <div key={stage.id} className={`bk-exp-node ${stage.state}`}>
              <strong>{stage.title}</strong>
              <div className="bk-exp-sub">{stage.note}</div>
            </div>
          ))}
        </div>

        <div className="bk-exp-evidence" role="status" aria-live="polite">
          <span>
            {logRecorded
              ? t(locale, "日志已记录本次请求", "Request logged")
              : t(locale, "日志缺失（顺序倒了）", "Missing from logs")}
          </span>
          <strong>{current.summary}</strong>
        </div>
      </div>
    </VisualStage>
  );
}

/* ---- 6. RBAC ---- */

const ROLE_PERMISSIONS = {
  viewer: ["post:read"],
  editor: ["post:read", "post:publish", "draft:delete"],
  admin: ["post:read", "post:publish", "draft:delete", "member:manage"],
} as const;

type RoleKey = keyof typeof ROLE_PERMISSIONS;

export function RbacVisual({ locale }: { locale: Locale }) {
  const [role, setRole] = useState<RoleKey>("editor");
  const [actionIndex, setActionIndex] = useState(2);
  const [checkOwnership, setCheckOwnership] = useState(true);

  const members: readonly { role: RoleKey; name: string; perms: string }[] = [
    { role: "viewer", name: t(locale, "陈雨 · viewer", "Chen · viewer"), perms: "post:read" },
    {
      role: "editor",
      name: t(locale, "小林 · editor", "Lin · editor"),
      perms: "post:read, post:publish, draft:delete",
    },
    {
      role: "admin",
      name: t(locale, "王敏 · admin", "Wang · admin"),
      perms: "post:read, post:publish, draft:delete, member:manage",
    },
  ];

  const actions = [
    {
      label: t(locale, "查看文章", "Read post"),
      perm: "post:read",
      othersPrivateDraft: false,
    },
    {
      label: t(locale, "发布文章", "Publish post"),
      perm: "post:publish",
      othersPrivateDraft: false,
    },
    {
      label: t(locale, "删除他人私人草稿", "Delete teammate's draft"),
      perm: "draft:delete",
      othersPrivateDraft: true,
    },
    {
      label: t(locale, "管理团队成员", "Manage team members"),
      perm: "member:manage",
      othersPrivateDraft: false,
    },
  ] as const;

  const currentMember = members.find((item) => item.role === role) ?? members[1]!;
  const currentAction = actions[actionIndex] ?? actions[0]!;
  const hasRolePerm = (ROLE_PERMISSIONS[role] as readonly string[]).includes(currentAction.perm);
  const ownershipFailed =
    hasRolePerm && currentAction.othersPrivateDraft && role !== "admin" && checkOwnership;
  const ownershipRisk =
    hasRolePerm && currentAction.othersPrivateDraft && role !== "admin" && !checkOwnership;
  const allowed = hasRolePerm && !ownershipFailed;

  return (
    <VisualStage
      label={t(
        locale,
        "RBAC 角色权限与资源归属判定",
        "RBAC role permission and ownership evaluator",
      )}
      className="bk-exp-stage"
    >
      <SceneControls
        items={members.map((item) => item.name)}
        value={members.findIndex((item) => item.role === role)}
        onChange={(idx) => setRole(members[idx]?.role ?? "editor")}
        label={t(locale, "选择成员角色", "Select member role")}
      />

      <div className="bk-exp-toolbar">
        {actions.map((item, idx) => (
          <button
            key={item.perm}
            type="button"
            className={`bk-exp-btn${actionIndex === idx ? " is-active" : ""}`}
            aria-pressed={actionIndex === idx}
            onClick={() => setActionIndex(idx)}
          >
            {item.label}
          </button>
        ))}
        <button
          type="button"
          className={`bk-exp-btn${checkOwnership ? " is-primary" : " is-danger"}`}
          aria-pressed={checkOwnership}
          onClick={() => setCheckOwnership((value) => !value)}
        >
          {checkOwnership
            ? t(locale, "资源归属校验：开启", "Ownership check: ON")
            : t(locale, "资源归属校验：关闭", "Ownership check: OFF")}
        </button>
      </div>

      <div className="bk-exp-workbench">
        <header className="bk-exp-head">
          <span>
            {t(
              locale,
              `所需权限点：${currentAction.perm}`,
              `Required permission: ${currentAction.perm}`,
            )}
          </span>
          <strong className={ownershipRisk || !allowed ? "is-error" : "is-success"}>
            {ownershipRisk
              ? t(locale, "200 越权风险", "200 Over-privileged")
              : allowed
                ? t(locale, "200 允许", "200 Allowed")
                : t(locale, "403 拒绝", "403 Forbidden")}
          </strong>
        </header>

        <div className="bk-exp-grid-3">
          <div className="bk-exp-node is-active">
            <strong>{t(locale, "1. 用户 → 角色", "1. User -> Role")}</strong>
            <div className="bk-exp-meta">{currentMember.name}</div>
            <div className="bk-exp-sub">{currentMember.perms}</div>
          </div>
          <div className={`bk-exp-node ${hasRolePerm ? "is-success" : "is-error"}`}>
            <strong>{t(locale, "2. RBAC 权限点", "2. RBAC check")}</strong>
            <div className="bk-exp-meta">
              {hasRolePerm
                ? t(locale, `角色包含 ${currentAction.perm}`, `Includes ${currentAction.perm}`)
                : t(locale, `角色不含 ${currentAction.perm}`, `Missing ${currentAction.perm}`)}
            </div>
          </div>
          <div
            className={`bk-exp-node ${
              ownershipFailed || ownershipRisk
                ? "is-error"
                : hasRolePerm
                  ? "is-success"
                  : "is-muted"
            }`}
          >
            <strong>{t(locale, "3. 资源归属检查", "3. Ownership check")}</strong>
            <div className="bk-exp-meta">
              {!hasRolePerm
                ? t(locale, "上一步已拒绝", "Denied at RBAC step")
                : !currentAction.othersPrivateDraft || role === "admin"
                  ? t(locale, "不涉及他人私密草稿", "No ownership conflict")
                  : checkOwnership
                    ? t(locale, "author_id 不是当前用户 → 拦截", "author_id mismatch -> blocked")
                    : t(
                        locale,
                        "未校验归属：误放行删除他人草稿",
                        "Skipped: wrongly deletes others' draft",
                      )}
            </div>
          </div>
        </div>

        <div className="bk-exp-evidence" role="status" aria-live="polite">
          <span>{t(locale, "判定结论", "Decision")}</span>
          <strong className={ownershipRisk ? "is-error" : ""}>
            {ownershipRisk
              ? t(
                  locale,
                  "仅查 RBAC 角色不够：editor 拥有 draft:delete，但不该删掉别人的私人草稿。",
                  "RBAC alone is not enough: an editor has draft:delete, yet should not delete another teammate's draft.",
                )
              : ownershipFailed
                ? t(
                    locale,
                    "RBAC 角色检查通过，但资源归属校验拦下了跨人删除，安全返回 403。",
                    "RBAC matched the role permission, and the ownership check safely blocked cross-user deletion with 403.",
                  )
                : allowed
                  ? t(
                      locale,
                      `角色 ${role} 拥有 ${currentAction.perm} 且满足边界条件，服务端放行。`,
                      `Role ${role} holds ${currentAction.perm} and satisfies ownership boundaries, so the server allows it.`,
                    )
                  : t(
                      locale,
                      `角色 ${role} 缺少 ${currentAction.perm}，服务端直接返回 403 Forbidden。`,
                      `Role ${role} lacks ${currentAction.perm}, so the server returns 403 Forbidden.`,
                    )}
          </strong>
        </div>
      </div>
    </VisualStage>
  );
}

/* ---- 7. Cold Start ---- */

export function ColdStartVisual({ locale }: { locale: Locale }) {
  const [step, setStep] = useState(0);

  const cases = [
    {
      tab: t(locale, "闲置后首访（冷启动）", "First hit after idle (cold)"),
      totalMs: 2650,
      initMs: 2565,
      handlerMs: 85,
      tone: "is-error" as const,
      bars: [
        { label: t(locale, "拉起运行环境", "Boot runtime"), ms: 920 },
        { label: t(locale, "加载重依赖包", "Load heavy imports"), ms: 1180 },
        { label: t(locale, "新建数据库连接", "Open DB connection"), ms: 465 },
        { label: t(locale, "执行业务代码", "Run handler"), ms: 85 },
      ],
      note: t(
        locale,
        "2,650 ms 中有 2,565 ms 花在初始化，几乎撞上 3,000 ms Webhook 超时红线。",
        "2,565 ms of the 2,650 ms went to startup, nearly hitting a 3,000 ms webhook timeout.",
      ),
    },
    {
      tab: t(locale, "紧接着二次访问（热实例）", "Second hit (warm instance)"),
      totalMs: 85,
      initMs: 0,
      handlerMs: 85,
      tone: "is-success" as const,
      bars: [
        { label: t(locale, "拉起运行环境", "Boot runtime"), ms: 0 },
        { label: t(locale, "加载重依赖包", "Load heavy imports"), ms: 0 },
        { label: t(locale, "复用已有连接池", "Reuse pooled DB"), ms: 0 },
        { label: t(locale, "执行业务代码", "Run handler"), ms: 85 },
      ],
      note: t(
        locale,
        "实例仍在内存中，直接跳过前 3 步初始化，85 ms 返回——说明业务 SQL 本身并不慢。",
        "The warm instance stays in memory and skips all three init phases, returning in 85 ms—proving the handler itself is fast.",
      ),
    },
    {
      tab: t(locale, "精简依赖 + 连接池后首访", "Trimmed imports + pooler"),
      totalMs: 570,
      initMs: 485,
      handlerMs: 85,
      tone: "is-success" as const,
      bars: [
        { label: t(locale, "拉起运行环境", "Boot runtime"), ms: 280 },
        { label: t(locale, "按需加载精简代码", "Load lean bundle"), ms: 140 },
        { label: t(locale, "接入托管连接池", "Connect via pooler"), ms: 65 },
        { label: t(locale, "执行业务代码", "Run handler"), ms: 85 },
      ],
      note: t(
        locale,
        "拆掉路由里用不到的重库并改用托管连接池后，冷启动从 2,650 ms 降到 570 ms，远低于 3 秒超时。",
        "Removing unused heavy imports and using a pooler cuts cold start from 2,650 ms to 570 ms, safely under a 3 s timeout.",
      ),
    },
  ];

  const current = cases[step] ?? cases[0]!;

  return (
    <VisualStage
      label={t(
        locale,
        "冷启动与热实例各阶段耗时拆解",
        "Cold start vs warm request latency breakdown",
      )}
      className="bk-exp-stage"
      onPrevious={() => setStep((value) => Math.max(0, value - 1))}
      onNext={() => setStep((value) => Math.min(cases.length - 1, value + 1))}
    >
      <SceneControls items={cases.map((item) => item.tab)} value={step} onChange={setStep} />

      <div className="bk-exp-workbench">
        <header className="bk-exp-head">
          <span>
            {t(
              locale,
              `日志：Init ${current.initMs} ms · Handler ${current.handlerMs} ms`,
              `Logs: Init ${current.initMs} ms · Handler ${current.handlerMs} ms`,
            )}
          </span>
          <strong className={current.tone}>{current.totalMs} ms</strong>
        </header>

        <div className="bk-exp-metrics">
          {current.bars.map((bar) => (
            <div key={bar.label} className="bk-exp-latency-row">
              <span>{bar.label}</span>
              <div className="bk-exp-bar-track" aria-hidden="true">
                <i
                  className={`bk-exp-bar-fill ${bar.ms >= 900 ? "is-error" : bar.ms > 0 ? "is-brand" : ""}`}
                  style={{ width: `${Math.min(100, Math.round((bar.ms / 1300) * 100))}%` }}
                />
              </div>
              <strong>{bar.ms} ms</strong>
            </div>
          ))}
        </div>

        <div className="bk-exp-evidence" role="status" aria-live="polite">
          <span>{t(locale, "日志对比结论", "Log takeaway")}</span>
          <strong>{current.note}</strong>
        </div>
      </div>
    </VisualStage>
  );
}
