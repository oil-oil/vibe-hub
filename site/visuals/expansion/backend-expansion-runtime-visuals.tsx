"use client";

import { useState } from "react";
import { SceneControls, VisualStage, type Locale } from "../shared-runtime";

function t(locale: Locale, zh: string, en: string): string {
  return locale === "en" ? en : zh;
}

/* ---- 5. Middleware ---- */

export function MiddlewareVisual({ locale }: { locale: Locale }) {
  const [scenario, setScenario] = useState(1);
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
        "鉴权中间件直接拦截并短路折返 401，后面的业务路由代码根本不会执行。",
        "Auth middleware short-circuits early with 401, so the orders handler never runs.",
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
  const authIndex = logFirst ? 1 : 0;

  const stages = logFirst
    ? [
        {
          id: "log",
          badge: t(locale, "已执行", "Ran"),
          title: t(locale, "1. 请求日志中间件", "1. Request logger"),
          note: t(locale, "记下路径与开始时间 → next()", "Records path & start -> next()"),
          state: "is-active",
          skipped: false,
        },
        {
          id: "auth",
          badge: blockedEarly ? t(locale, "拦截短路", "Blocked") : t(locale, "放行", "Passed"),
          title: t(locale, "2. 鉴权中间件", "2. Auth middleware"),
          note: current.authNote,
          state: blockedEarly ? "is-error" : "is-active",
          skipped: false,
        },
        {
          id: "handler",
          badge: current.handlerReached ? t(locale, "已执行", "Ran") : t(locale, "跳过", "Skipped"),
          title: t(locale, "3. 业务路由", "3. Route handler"),
          note: current.handlerReached
            ? t(locale, "执行业务逻辑并返回 200", "Runs handler and returns 200")
            : t(locale, "未到达（已被上游拦截）", "Not reached (blocked upstream)"),
          state: current.handlerReached ? "is-success" : "is-muted",
          skipped: !current.handlerReached,
        },
      ]
    : [
        {
          id: "auth",
          badge: blockedEarly ? t(locale, "拦截短路", "Blocked") : t(locale, "放行", "Passed"),
          title: t(locale, "1. 鉴权中间件", "1. Auth middleware"),
          note: current.authNote,
          state: blockedEarly ? "is-error" : "is-active",
          skipped: false,
        },
        {
          id: "log",
          badge: logRecorded ? t(locale, "已执行", "Ran") : t(locale, "跳过", "Skipped"),
          title: t(locale, "2. 请求日志中间件", "2. Request logger"),
          note: logRecorded
            ? t(locale, "记录请求日志 → next()", "Records log -> next()")
            : t(locale, "未执行：被前面鉴权提前折返，漏记日志", "Skipped: blocked before logger"),
          state: logRecorded ? "is-active" : "is-muted",
          skipped: !logRecorded,
        },
        {
          id: "handler",
          badge: current.handlerReached ? t(locale, "已执行", "Ran") : t(locale, "跳过", "Skipped"),
          title: t(locale, "3. 业务路由", "3. Route handler"),
          note: current.handlerReached
            ? t(locale, "执行业务逻辑并返回 200", "Runs handler and returns 200")
            : t(locale, "未到达（已被上游拦截）", "Not reached (blocked upstream)"),
          state: current.handlerReached ? "is-success" : "is-muted",
          skipped: !current.handlerReached,
        },
      ];

  const shortCircuitX = authIndex === 0 ? 96 : 296;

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

        <div className="bk-mw-stage">
          <div className="bk-mw-pipeline">
            {stages.map((stage, idx) => {
              const nextBlocked = blockedEarly && idx >= authIndex;
              return (
                <div key={stage.id} className="bk-mw-cell">
                  <div
                    className={`bk-exp-node ${stage.state}${stage.skipped ? " is-skipped" : ""}`}
                  >
                    <div className="bk-exp-node-top">
                      <strong>{stage.title}</strong>
                      <span
                        className={`bk-exp-pill ${
                          stage.skipped
                            ? ""
                            : stage.state === "is-error"
                              ? "is-error"
                              : stage.state === "is-success"
                                ? "is-success"
                                : "is-brand"
                        }`}
                      >
                        {stage.badge}
                      </span>
                    </div>
                    <div className="bk-exp-sub">{stage.note}</div>
                  </div>
                  {idx < stages.length - 1 ? (
                    <div
                      className={`bk-mw-connector${nextBlocked ? " is-cut" : " is-pass"}`}
                      aria-hidden="true"
                    >
                      <span>{nextBlocked ? "×" : "next()"}</span>
                      <i>{nextBlocked ? "╌" : "→"}</i>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className={`bk-mw-return${blockedEarly ? " is-error" : " is-success"}`}>
            <svg className="bk-mw-return-svg" viewBox="0 0 600 40" aria-hidden="true">
              {blockedEarly ? (
                <>
                  <path d={`M${shortCircuitX} 0 V24 H20`} className="bk-mw-ret-line is-error" />
                  <polygon points="14,24 24,18 24,30" className="bk-mw-ret-tip is-error" />
                </>
              ) : (
                <>
                  <path d="M506 0 V24 H20" className="bk-mw-ret-line is-success" />
                  <polygon points="14,24 24,18 24,30" className="bk-mw-ret-tip is-success" />
                </>
              )}
            </svg>
            <span className={`bk-exp-pill ${blockedEarly ? "is-error" : "is-success"}`}>
              {blockedEarly
                ? current.authState === "loop"
                  ? t(
                      locale,
                      "↩ 鉴权直接折返 302 → /login（无限循环）",
                      "↩ Auth loops 302 -> /login",
                    )
                  : t(
                      locale,
                      "↩ 鉴权短路折返 401，下游节点全部跳过",
                      "↩ Short-circuits 401, skips downstream",
                    )
                : t(locale, "← 业务路由完成并返回 200 OK", "← Route handler returns 200 OK")}
            </span>
          </div>
        </div>

        <div className="bk-exp-evidence" role="status" aria-live="polite">
          <span>
            {logRecorded
              ? t(locale, "日志已记录本次请求", "Request logged")
              : t(locale, "日志缺失（顺序倒了）", "Missing from logs")}
          </span>
          <strong className={blockedEarly && !logRecorded ? "is-error" : ""}>
            {current.summary}
          </strong>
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

  const members: readonly { role: RoleKey; name: string; label: string }[] = [
    { role: "viewer", name: t(locale, "陈雨 · viewer", "Chen · viewer"), label: "viewer" },
    { role: "editor", name: t(locale, "小林 · editor", "Lin · editor"), label: "editor" },
    { role: "admin", name: t(locale, "王敏 · admin", "Wang · admin"), label: "admin" },
  ];

  const actions = [
    {
      label: t(locale, "查看文章", "Read post"),
      short: t(locale, "查看", "Read"),
      perm: "post:read",
      othersPrivateDraft: false,
    },
    {
      label: t(locale, "发布文章", "Publish post"),
      short: t(locale, "发布", "Publish"),
      perm: "post:publish",
      othersPrivateDraft: false,
    },
    {
      label: t(locale, "删除他人私人草稿", "Delete teammate's draft"),
      short: t(locale, "删草稿", "Delete draft"),
      perm: "draft:delete",
      othersPrivateDraft: true,
    },
    {
      label: t(locale, "管理团队成员", "Manage team members"),
      short: t(locale, "管成员", "Team"),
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
        "RBAC 角色权限矩阵与资源归属判定",
        "RBAC role permission matrix and ownership evaluator",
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
              `当前判定：${currentMember.name} → ${currentAction.perm}`,
              `Evaluating: ${currentMember.name} -> ${currentAction.perm}`,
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

        <div className="bk-rbac-stage">
          <div
            className="bk-rbac-matrix-wrap"
            role="region"
            tabIndex={0}
            aria-label={t(locale, "角色与权限点对照表", "Role and permission matrix")}
          >
            <table className="bk-rbac-matrix">
              <thead>
                <tr>
                  <th>{t(locale, "角色 / 权限点", "Role / Perm")}</th>
                  {actions.map((item, idx) => (
                    <th key={item.perm} className={actionIndex === idx ? "is-col-hit" : ""}>
                      <span>{item.short}</span>
                      <code>{item.perm}</code>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {members.map((member) => {
                  const rowHit = member.role === role;
                  return (
                    <tr key={member.role} className={rowHit ? "is-row-hit" : ""}>
                      <th>
                        <strong>{member.label}</strong>
                        <span>{member.name.split(" · ")[0]}</span>
                      </th>
                      {actions.map((item, idx) => {
                        const granted = (
                          ROLE_PERMISSIONS[member.role] as readonly string[]
                        ).includes(item.perm);
                        const cellHit = rowHit && actionIndex === idx;
                        return (
                          <td
                            key={item.perm}
                            className={`${cellHit ? "is-cell-hit" : actionIndex === idx ? "is-col-hit" : ""}`}
                          >
                            <button
                              type="button"
                              className={`bk-rbac-cell-btn ${granted ? "is-ok" : "is-no"}${
                                cellHit ? " is-selected" : ""
                              }`}
                              aria-label={`${member.label} ${item.perm}`}
                              onClick={() => {
                                setRole(member.role);
                                setActionIndex(idx);
                              }}
                            >
                              {granted ? "✓" : "×"}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="bk-rbac-path">
            <div className="bk-exp-node is-active">
              <strong>{t(locale, "1. 用户 → 角色", "1. User -> Role")}</strong>
              <div className="bk-exp-meta">{currentMember.name}</div>
            </div>
            <span className="bk-rbac-arrow" aria-hidden="true">
              →
            </span>
            <div className={`bk-exp-node ${hasRolePerm ? "is-success" : "is-error"}`}>
              <strong>{t(locale, "2. 矩阵权限点", "2. Matrix Perm")}</strong>
              <div className="bk-exp-meta">
                {hasRolePerm
                  ? t(locale, `命中 ${currentAction.perm} ✓`, `Has ${currentAction.perm} ✓`)
                  : t(locale, `缺少 ${currentAction.perm} ×`, `Lacks ${currentAction.perm} ×`)}
              </div>
            </div>
            <span className="bk-rbac-arrow" aria-hidden="true">
              →
            </span>
            <div
              className={`bk-exp-node ${
                ownershipFailed || ownershipRisk
                  ? "is-error"
                  : hasRolePerm
                    ? "is-success"
                    : "is-muted"
              }`}
            >
              <strong>{t(locale, "3. 资源归属检查", "3. Ownership")}</strong>
              <div className="bk-exp-meta">
                {!hasRolePerm
                  ? t(locale, "上一步已拒绝", "Denied at RBAC")
                  : !currentAction.othersPrivateDraft || role === "admin"
                    ? t(locale, "不涉他人私密草稿", "No conflict")
                    : checkOwnership
                      ? t(locale, "author_id 不符 → 403", "author_id mismatch -> 403")
                      : t(locale, "未校验：误删他人草稿", "Unchecked: over-privileged")}
              </div>
            </div>
          </div>
        </div>

        <div className="bk-exp-evidence" role="status" aria-live="polite">
          <span>{t(locale, "判定结论", "Decision")}</span>
          <strong className={ownershipRisk || !allowed ? "is-error" : "is-success"}>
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

type ColdHit = {
  id: number;
  kind: "cold" | "warm";
  totalMs: number;
};

const AXIS_MAX_MS = 3200;
const TIMEOUT_PCT = (3000 / AXIS_MAX_MS) * 100;

export function ColdStartVisual({ locale }: { locale: Locale }) {
  const [optimized, setOptimized] = useState(false);
  const [history, setHistory] = useState<readonly ColdHit[]>([
    { id: 1, kind: "cold", totalMs: 2650 },
  ]);

  const coldPhases = optimized
    ? [
        {
          label: t(locale, "Boot runtime", "Boot runtime"),
          sub: t(locale, "拉起环境", "Runtime"),
          start: 0,
          ms: 280,
          tone: "is-brand",
        },
        {
          label: t(locale, "Load imports", "Load imports"),
          sub: t(locale, "精简按需包", "Lean bundle"),
          start: 280,
          ms: 140,
          tone: "is-brand",
        },
        {
          label: t(locale, "Open DB", "Open DB"),
          sub: t(locale, "托管连接池", "Via pooler"),
          start: 420,
          ms: 65,
          tone: "is-brand",
        },
        {
          label: t(locale, "Handler", "Handler"),
          sub: t(locale, "业务代码", "App logic"),
          start: 485,
          ms: 85,
          tone: "is-success",
        },
      ]
    : [
        {
          label: t(locale, "Boot runtime", "Boot runtime"),
          sub: t(locale, "拉起环境", "Runtime"),
          start: 0,
          ms: 920,
          tone: "is-warn",
        },
        {
          label: t(locale, "Load imports", "Load imports"),
          sub: t(locale, "加载重依赖", "Heavy deps"),
          start: 920,
          ms: 1180,
          tone: "is-error",
        },
        {
          label: t(locale, "Open DB", "Open DB"),
          sub: t(locale, "新建直连", "Fresh DB"),
          start: 2100,
          ms: 465,
          tone: "is-warn",
        },
        {
          label: t(locale, "Handler", "Handler"),
          sub: t(locale, "业务代码", "App logic"),
          start: 2565,
          ms: 85,
          tone: "is-success",
        },
      ];

  const warmPhases = [
    {
      label: t(locale, "Boot runtime", "Boot runtime"),
      sub: t(locale, "复用热环境", "Warm reuse"),
      start: 0,
      ms: 0,
      tone: "is-skip",
    },
    {
      label: t(locale, "Load imports", "Load imports"),
      sub: t(locale, "已在内存", "In memory"),
      start: 0,
      ms: 0,
      tone: "is-skip",
    },
    {
      label: t(locale, "Open DB", "Open DB"),
      sub: t(locale, "复用连接池", "Reused pool"),
      start: 0,
      ms: 0,
      tone: "is-skip",
    },
    {
      label: t(locale, "Handler", "Handler"),
      sub: t(locale, "业务代码", "App logic"),
      start: 0,
      ms: 85,
      tone: "is-success",
    },
  ];

  const latest = history[history.length - 1] ?? { id: 1, kind: "cold" as const, totalMs: 2650 };
  const showingWarm = latest.kind === "warm";
  const phases = showingWarm ? warmPhases : coldPhases;
  const initMs = showingWarm ? 0 : optimized ? 485 : 2565;
  const totalMs = showingWarm ? 85 : optimized ? 570 : 2650;
  const tone = !showingWarm && !optimized ? "is-error" : "is-success";

  const sendWarmRequest = () => {
    const nextId = (history[history.length - 1]?.id ?? 0) + 1;
    setHistory((prev) => [...prev.slice(-4), { id: nextId, kind: "warm", totalMs: 85 }]);
  };

  const reclaimInstance = () => {
    const nextId = (history[history.length - 1]?.id ?? 0) + 1;
    const coldTotal = optimized ? 570 : 2650;
    setHistory((prev) => [...prev.slice(-4), { id: nextId, kind: "cold", totalMs: coldTotal }]);
  };

  const switchProfile = (nextIdx: number) => {
    const nextOpt = nextIdx === 1;
    setOptimized(nextOpt);
    setHistory([{ id: 1, kind: "cold", totalMs: nextOpt ? 570 : 2650 }]);
  };

  return (
    <VisualStage
      label={t(
        locale,
        "冷启动与热实例实时瀑布时间轴演示",
        "Cold start vs warm request interactive waterfall",
      )}
      className="bk-exp-stage"
      onPrevious={() => switchProfile(0)}
      onNext={() => switchProfile(1)}
    >
      <SceneControls
        items={[
          t(locale, "未优化（重依赖 + 直连）", "Default (heavy deps + direct DB)"),
          t(locale, "优化后（精简包 + 连接池）", "Optimized (lean bundle + pooler)"),
        ]}
        value={optimized ? 1 : 0}
        onChange={switchProfile}
      />

      <div className="bk-exp-toolbar">
        <button type="button" className="bk-exp-btn is-primary" onClick={sendWarmRequest}>
          {t(
            locale,
            `发送请求（#${latest.id + 1} · 命中热实例 85ms）`,
            `Send request (#${latest.id + 1} · warm 85ms)`,
          )}
        </button>
        <button type="button" className="bk-exp-btn" onClick={reclaimInstance}>
          {t(locale, "模拟闲置回收（再次冷启动）", "Simulate idle reclaim (cold start)")}
        </button>
      </div>

      <div className="bk-exp-workbench">
        <header className="bk-exp-head">
          <span>
            {t(
              locale,
              `请求 #${latest.id} · Init ${initMs} ms + Handler 85 ms`,
              `Req #${latest.id} · Init ${initMs} ms + Handler 85 ms`,
            )}
          </span>
          <strong className={tone}>
            {showingWarm
              ? t(locale, `热实例 · ${totalMs} ms`, `Warm · ${totalMs} ms`)
              : t(locale, `冷启动 · ${totalMs} ms`, `Cold · ${totalMs} ms`)}
          </strong>
        </header>

        <div className="bk-wf-stage">
          <div className="bk-wf-axis-row">
            <span className="bk-wf-axis-col-label">{t(locale, "阶段", "Phase")}</span>
            <div className="bk-wf-axis-scale">
              <span style={{ left: "0%" }}>0ms</span>
              <span style={{ left: `${(1000 / AXIS_MAX_MS) * 100}%` }}>1s</span>
              <span style={{ left: `${(2000 / AXIS_MAX_MS) * 100}%` }}>2s</span>
              <span className="is-limit" style={{ left: `${TIMEOUT_PCT}%` }}>
                {t(locale, "3s 超时线", "3s limit")}
              </span>
            </div>
            <span className="bk-wf-axis-col-ms">{t(locale, "耗时", "Time")}</span>
          </div>

          <div className="bk-wf-rows">
            {phases.map((phase) => {
              const leftPct = (phase.start / AXIS_MAX_MS) * 100;
              const widthPct = phase.ms > 0 ? Math.max(2.6, (phase.ms / AXIS_MAX_MS) * 100) : 0;
              return (
                <div key={phase.label} className="bk-wf-row">
                  <div className="bk-wf-label">
                    <strong>{phase.label}</strong>
                    <span>{phase.sub}</span>
                  </div>
                  <div className="bk-wf-track">
                    <span
                      className="bk-wf-limit-mark"
                      style={{ left: `${TIMEOUT_PCT}%` }}
                      aria-hidden="true"
                    />
                    {phase.ms > 0 ? (
                      <i
                        className={`bk-wf-bar ${phase.tone}`}
                        style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                      />
                    ) : (
                      <span className="bk-wf-skipped">
                        {t(locale, "跳过（热实例复用）", "Skipped (warm)")}
                      </span>
                    )}
                  </div>
                  <strong
                    className={phase.ms >= 900 ? "is-error" : phase.ms === 85 ? "is-success" : ""}
                  >
                    {phase.ms} ms
                  </strong>
                </div>
              );
            })}
          </div>

          <div className="bk-wf-history">
            <span>{t(locale, "最近请求记录", "Recent hits")}</span>
            <div className="bk-wf-chips">
              {history.map((item) => (
                <em
                  key={item.id}
                  className={`bk-exp-pill ${item.kind === "warm" ? "is-success" : item.totalMs > 1500 ? "is-error" : "is-brand"}`}
                >
                  #{item.id}{" "}
                  {item.kind === "warm" ? t(locale, "热", "Warm") : t(locale, "冷", "Cold")}{" "}
                  {item.totalMs}ms
                </em>
              ))}
            </div>
          </div>
        </div>

        <div className="bk-exp-evidence" role="status" aria-live="polite">
          <span>{t(locale, "瀑布流诊断结论", "Waterfall diagnosis")}</span>
          <strong className={tone}>
            {showingWarm
              ? t(
                  locale,
                  "紧接着的请求直接命中内存里的热实例，跳过前 3 步初始化，85 ms 返回——证明业务代码并不慢。",
                  "The follow-up hits the warm instance in memory, skipping all 3 init steps to return in 85 ms—proving the handler itself is fast.",
                )
              : optimized
                ? t(
                    locale,
                    "拆掉重依赖并改用托管连接池后，冷启动总耗时从 2,650 ms 压到 570 ms，远离 3,000 ms 超时红线。",
                    "Trimming heavy imports and using a pooler cuts cold start from 2,650 ms down to 570 ms, well under the 3,000 ms limit.",
                  )
                : t(
                    locale,
                    "2,650 ms 中有 2,565 ms 耗在串行初始化，紧贴 3,000 ms 超时红线；点一次「发送请求」立刻感受 85 ms 热请求。",
                    "2,565 ms of the 2,650 ms went to sequential init, hugging the 3,000 ms timeout; click 'Send request' to see an instant 85 ms warm hit.",
                  )}
          </strong>
        </div>
      </div>
    </VisualStage>
  );
}
