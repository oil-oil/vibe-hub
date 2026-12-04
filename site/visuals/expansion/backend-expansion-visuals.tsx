"use client";

import { useState, type JSX } from "react";
import type { BackendExpansionVisualId } from "./backend-expansion-visual-ids";
import { SceneControls, VisualStage, type Locale } from "../shared-runtime";
import { DatabaseIndexVisual } from "./backend-expansion-index-visual";
import { ColdStartVisual, MiddlewareVisual, RbacVisual } from "./backend-expansion-runtime-visuals";

function t(locale: Locale, zh: string, en: string): string {
  return locale === "en" ? en : zh;
}

/* ---- 1. Load Balancer ---- */

function LoadBalancerVisual({ locale }: { locale: Locale }) {
  const [nodeBDown, setNodeBDown] = useState(false);
  const [sharedSession, setSharedSession] = useState(false);
  const [requests, setRequests] = useState<readonly number[]>([0, 2]);

  const healthyNodes = nodeBDown ? [0, 2] : [0, 1, 2];
  const lastNode = requests[requests.length - 1] ?? 0;
  const counts = [0, 1, 2].map((node) => requests.filter((item) => item === node).length);
  const sessionLost = !sharedSession && lastNode !== 0;

  const sendNext = () => {
    const cursor = requests.length % healthyNodes.length;
    const nextNode = healthyNodes[cursor] ?? 0;
    setRequests((prev) => [...prev.slice(-11), nextNode]);
  };

  const nodeNames = [
    t(locale, "实例 A", "Node A"),
    t(locale, "实例 B", "Node B"),
    t(locale, "实例 C", "Node C"),
  ];

  const branchState = (idx: number) => {
    if (idx === 1 && nodeBDown) return "is-down";
    if (lastNode === idx) return sessionLost ? "is-warn" : "is-active";
    return "is-idle";
  };

  return (
    <VisualStage
      label={t(locale, "负载均衡流量分发演示", "Load balancer routing simulation")}
      className="bk-exp-stage"
    >
      <div className="bk-exp-toolbar">
        <button type="button" className="bk-exp-btn is-primary" onClick={sendNext}>
          {t(locale, "发送 1 个请求", "Send 1 request")}
        </button>
        <button
          type="button"
          className={`bk-exp-btn${nodeBDown ? " is-danger" : ""}`}
          aria-pressed={nodeBDown}
          onClick={() => setNodeBDown((value) => !value)}
        >
          {nodeBDown
            ? t(locale, "恢复实例 B", "Restore Node B")
            : t(locale, "模拟实例 B 故障", "Crash Node B")}
        </button>
        <button
          type="button"
          className={`bk-exp-btn${sharedSession ? " is-active" : ""}`}
          aria-pressed={sharedSession}
          onClick={() => setSharedSession((value) => !value)}
        >
          {sharedSession
            ? t(locale, "会话：共享 Redis", "Session: Shared Redis")
            : t(locale, "会话：仅存实例 A 内存", "Session: Node A memory only")}
        </button>
      </div>

      <div className="bk-exp-workbench">
        <header className="bk-exp-head">
          <span>api.example.com</span>
          <strong>
            {t(
              locale,
              `健康节点 ${healthyNodes.length} / 3 · 最近落点：${nodeNames[lastNode]}`,
              `Healthy ${healthyNodes.length} / 3 · Last hit: ${nodeNames[lastNode]}`,
            )}
          </strong>
        </header>

        <div className="bk-lb-topo">
          <div className="bk-lb-entry-bar">
            <div className="bk-lb-client">
              <strong>{t(locale, "Client 客户端", "Client")}</strong>
              <span>Cookie: sid=u_42</span>
            </div>
            <span className="bk-lb-entry-arrow" aria-hidden="true">
              →
            </span>
            <div className="bk-lb-router">
              <strong>Load Balancer</strong>
              <span>{t(locale, "轮询分发 + /health 探测", "Round-robin + /health")}</span>
            </div>
          </div>

          <svg className="bk-lb-svg" viewBox="0 0 600 54" aria-hidden="true">
            <path d="M300 0 V18 H100 V50" className={`bk-lb-wire ${branchState(0)}`} />
            <path d="M300 0 V50" className={`bk-lb-wire ${branchState(1)}`} />
            <path d="M300 18 H500 V50" className={`bk-lb-wire ${branchState(2)}`} />
            <polygon points="95,45 105,45 100,53" className={`bk-lb-tip ${branchState(0)}`} />
            <polygon points="295,45 305,45 300,53" className={`bk-lb-tip ${branchState(1)}`} />
            <polygon points="495,45 505,45 500,53" className={`bk-lb-tip ${branchState(2)}`} />
            {nodeBDown ? (
              <g className="bk-lb-cut">
                <circle cx="300" cy="28" r="10" />
                <path d="M296 24 L304 32 M304 24 L296 32" />
              </g>
            ) : null}
          </svg>

          <div className="bk-exp-grid-3 is-compact">
            {nodeNames.map((name, idx) => {
              const down = idx === 1 && nodeBDown;
              const active = lastNode === idx && !down;
              return (
                <div
                  key={name}
                  className={`bk-exp-node${
                    down ? " is-error" : active ? (sessionLost ? " is-error" : " is-active") : ""
                  }`}
                >
                  <div className="bk-exp-node-top">
                    <strong>{name}</strong>
                    <span className={`bk-exp-pill ${down ? "is-error" : "is-success"}`}>
                      {down ? t(locale, "已摘除", "Removed") : t(locale, "健康 200", "200 OK")}
                    </span>
                  </div>
                  <div className="bk-exp-meta">
                    {t(locale, `已承接 ${counts[idx]} 次请求`, `Handled ${counts[idx]} reqs`)}
                  </div>
                  <div className="bk-exp-sub">
                    {down
                      ? t(locale, "健康检查失败 · 已暂停转发", "Health check failed · skipped")
                      : sharedSession
                        ? t(locale, "读取共享 Redis · 识别登录", "Reads Redis · signed in")
                        : idx === 0
                          ? t(locale, "本机内存含登录态", "Has local login session")
                          : t(locale, "本机内存无此登录态", "No local session copy")}
                  </div>
                </div>
              );
            })}
          </div>

          <div className={`bk-lb-redis-bar${sharedSession ? " is-connected" : ""}`}>
            <div className="bk-lb-redis-title">
              <strong>Shared Redis</strong>
              <span className={`bk-exp-pill ${sharedSession ? "is-success" : "is-error"}`}>
                {sharedSession
                  ? t(locale, "已接入 · 全节点同步", "Connected · all nodes share")
                  : t(locale, "未接入 · 仅实例 A 内存保存", "Disconnected · Node A memory only")}
              </span>
            </div>
            <div className="bk-exp-sub">
              {sharedSession
                ? t(
                    locale,
                    "session:u_42 存在公共 Redis 中，无论请求落到实例 A、B 还是 C 都能校验通过并返回 200。",
                    "session:u_42 lives in shared Redis, so Node A, B, or C can verify the user and return 200 OK.",
                  )
                : t(
                    locale,
                    "登录态留在实例 A 的单机内存里，一旦负载均衡把下次请求分到其他实例，就会返回 401 掉登录。",
                    "Login state stays in Node A's local RAM; as soon as the load balancer routes to another node, the user gets 401.",
                  )}
            </div>
          </div>
        </div>

        <div className="bk-exp-evidence" role="status" aria-live="polite">
          <span>{t(locale, "最新响应", "Latest result")}</span>
          <strong className={sessionLost ? "is-error" : "is-success"}>
            {sessionLost
              ? t(
                  locale,
                  `401 未登录：请求分到 ${nodeNames[lastNode]}，读不到实例 A 内存里的会话`,
                  `401 Unauthorized: routed to ${nodeNames[lastNode]}, which lacks Node A's local session`,
                )
              : t(
                  locale,
                  `200 正常：${nodeNames[lastNode]} 承接请求并验证登录成功`,
                  `200 OK: ${nodeNames[lastNode]} handled the request with valid session`,
                )}
          </strong>
        </div>
      </div>
    </VisualStage>
  );
}

/* ---- 2. Cursor Pagination ---- */

function CursorPaginationVisual({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState(0);
  const [inserted, setInserted] = useState(1);

  const baseItems = [106, 105, 104, 103, 102, 101];
  const newItems = Array.from({ length: inserted }, (_, index) => 106 + inserted - index);
  const fullStream = [...newItems, ...baseItems];
  const page1 = [106, 105, 104];
  const page2 =
    mode === 0 ? fullStream.slice(3, 6) : fullStream.filter((id) => id < 104).slice(0, 3);
  const duplicates = page2.filter((id) => page1.includes(id));

  return (
    <VisualStage
      label={t(locale, "偏移分页与游标分页对比", "Offset vs cursor pagination comparison")}
      className="bk-exp-stage"
      onPrevious={() => setMode(0)}
      onNext={() => setMode(1)}
    >
      <SceneControls
        items={[
          t(locale, "偏移分页（OFFSET 3）", "Offset (OFFSET 3)"),
          t(locale, "游标分页（after=104）", "Cursor (after=104)"),
        ]}
        value={mode}
        onChange={setMode}
      />

      <div className="bk-exp-toolbar">
        <button
          type="button"
          className="bk-exp-btn is-primary"
          disabled={inserted >= 2}
          onClick={() => setInserted((value) => Math.min(2, value + 1))}
        >
          {t(locale, "顶部插入 1 条新动态", "Insert 1 new post at top")}
        </button>
        <button
          type="button"
          className="bk-exp-btn"
          disabled={inserted === 0}
          onClick={() => setInserted(0)}
        >
          {t(locale, "重置为无新增", "Reset inserts")}
        </button>
      </div>

      <div className="bk-exp-workbench">
        <header className="bk-exp-head">
          <code>{mode === 0 ? "GET /feed?offset=3&limit=3" : "GET /feed?after=104&limit=3"}</code>
          <strong>
            {t(locale, `顶部已新插入 ${inserted} 条`, `${inserted} new post(s) inserted at top`)}
          </strong>
        </header>

        <div className="bk-exp-stream-list">
          {fullStream.map((id, position) => {
            const isNew = id > 106;
            const inPage1 = page1.includes(id);
            const inPage2 = page2.includes(id);
            const isDup = inPage1 && inPage2;
            const isCursorAnchor = id === 104;
            return (
              <div key={id} className="bk-exp-stream-item">
                <div
                  className={`bk-exp-stream-row${isDup ? " is-error" : inPage2 ? " is-active" : ""}`}
                >
                  <span className="bk-exp-pos">#{position + 1}</span>
                  <strong>
                    post_{id}
                    {isCursorAnchor ? t(locale, " · 上页末尾游标", " · page-1 cursor") : ""}
                  </strong>
                  <span
                    className={`bk-exp-pill${
                      isDup ? " is-error" : isNew ? " is-brand" : inPage2 ? " is-success" : ""
                    }`}
                  >
                    {isDup
                      ? t(locale, "第 2 页重复出现", "Repeated on page 2")
                      : isNew
                        ? t(locale, "刚插入顶部", "Newly inserted")
                        : inPage2
                          ? t(locale, "第 2 页返回", "Returned on page 2")
                          : inPage1
                            ? t(locale, "第 1 页已看", "Seen on page 1")
                            : t(locale, "尚未拉取", "Not fetched yet")}
                  </span>
                </div>
                {mode === 1 && isCursorAnchor ? (
                  <div className="bk-cur-anchor-line">
                    <span>
                      {t(
                        locale,
                        "游标锚线 after=104 · 严格从此往下续拉",
                        "Cursor anchor after=104 · resumes strictly below",
                      )}
                    </span>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        <div className="bk-exp-evidence" role="status" aria-live="polite">
          <span>{t(locale, "第 2 页结果", "Page 2 result")}</span>
          <strong className={duplicates.length > 0 ? "is-error" : "is-success"}>
            {duplicates.length > 0
              ? t(
                  locale,
                  `返回 [${page2.map((id) => `#${id}`).join(", ")}]：其中 ${duplicates.map((id) => `#${id}`).join("、")} 与第 1 页重复`,
                  `Returned [${page2.map((id) => `#${id}`).join(", ")}]: ${duplicates.map((id) => `#${id}`).join(", ")} already shown on page 1`,
                )
              : t(
                  locale,
                  `返回 [${page2.map((id) => `#${id}`).join(", ")}]：精准接续，0 条重复`,
                  `Returned [${page2.map((id) => `#${id}`).join(", ")}]: exact continuation, 0 duplicates`,
                )}
          </strong>
        </div>
      </div>
    </VisualStage>
  );
}

/* ---- 4. Connection Pool ---- */

function ConnectionPoolVisual({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState(0);
  const [incoming, setIncoming] = useState(5);

  const poolCap = 3;
  const dbMax = 5;

  const activeSlots =
    mode === 0
      ? Math.min(incoming, poolCap)
      : mode === 1
        ? Math.min(incoming, dbMax)
        : Math.min(incoming, poolCap);
  const queued = mode === 0 ? Math.max(0, incoming - poolCap) : 0;
  const rejected =
    mode === 1 ? Math.max(0, incoming - dbMax) : mode === 2 ? Math.max(0, incoming - poolCap) : 0;

  const slotTotal = mode === 1 ? dbMax : poolCap;
  const dbLoadPct = Math.min(100, Math.round((activeSlots / dbMax) * 100));

  return (
    <VisualStage
      label={t(locale, "数据库连接池复用与排队演示", "Database connection pool slot simulation")}
      className="bk-exp-stage"
      onPrevious={() => setMode((value) => Math.max(0, value - 1))}
      onNext={() => setMode((value) => Math.min(2, value + 1))}
    >
      <SceneControls
        items={[
          t(locale, "连接池复用（上限 3）", "Pooled (cap 3)"),
          t(locale, "无池直连（DB 上限 5）", "No pool (DB max 5)"),
          t(locale, "连接泄漏（借出未还）", "Leaked connections"),
        ]}
        value={mode}
        onChange={(next) => {
          setMode(next);
          setIncoming(next === 1 ? 7 : 5);
        }}
      />

      <div className="bk-exp-toolbar">
        <button
          type="button"
          className="bk-exp-btn is-primary"
          disabled={incoming >= 9}
          onClick={() => setIncoming((value) => Math.min(9, value + 2))}
        >
          {t(locale, "+ 增加 2 个并发请求", "+ Add 2 concurrent requests")}
        </button>
        <button
          type="button"
          className="bk-exp-btn"
          onClick={() =>
            setIncoming(mode === 2 ? Math.max(3, incoming - 2) : Math.max(1, incoming - 2))
          }
        >
          {mode === 2
            ? t(locale, "尝试释放（泄漏槽位不归还）", "Try release (leaked slots stay stuck)")
            : t(locale, "完成并归还 2 条连接", "Finish & release 2 requests")}
        </button>
      </div>

      <div className="bk-exp-workbench">
        <header className="bk-exp-head">
          <span>
            {t(locale, `当前并发请求：${incoming} 个`, `Concurrent requests: ${incoming}`)}
          </span>
          <strong className={rejected > 0 ? "is-error" : "is-success"}>
            {t(
              locale,
              `活跃连接 ${activeSlots} / ${slotTotal} · 排队 ${queued} · 失败 ${rejected}`,
              `Active ${activeSlots} / ${slotTotal} · Queued ${queued} · Failed ${rejected}`,
            )}
          </strong>
        </header>

        <div className="bk-pool-stage">
          <div className="bk-pool-col">
            <div className="bk-pool-col-head">
              <strong>{t(locale, "1. 请求与等待队列", "1. Incoming & Queue")}</strong>
              <span>{t(locale, `${incoming} 并发`, `${incoming} reqs`)}</span>
            </div>
            <div className="bk-pool-req-list">
              {Array.from({ length: incoming }, (_, idx) => {
                const inSlot = idx < activeSlots;
                const isQueued = mode === 0 && !inSlot;
                const isErr = !inSlot && !isQueued;
                return (
                  <span
                    key={idx}
                    className={`bk-pool-req-chip${
                      isErr ? " is-error" : isQueued ? " is-wait" : " is-active"
                    }`}
                  >
                    <b>Req #{idx + 1}</b>
                    <em>
                      {isErr
                        ? t(locale, "报错", "Error")
                        : isQueued
                          ? t(locale, "排队", "Wait")
                          : t(locale, "执行中", "Active")}
                    </em>
                  </span>
                );
              })}
            </div>
          </div>

          <div className="bk-pool-link" aria-hidden="true">
            →
          </div>

          <div className="bk-pool-col is-center">
            <div className="bk-pool-col-head">
              <strong>
                {mode === 1
                  ? t(locale, "2. 无池直连通道", "2. Direct Channels")
                  : t(locale, "2. 连接池（3 槽位）", "2. Pool (3 Slots)")}
              </strong>
              <span>
                {activeSlots}/{slotTotal}
              </span>
            </div>
            <div className="bk-pool-slot-stack">
              {Array.from({ length: slotTotal }, (_, idx) => {
                const busy = idx < activeSlots;
                const leaked = mode === 2 && busy;
                return (
                  <div
                    key={idx}
                    className={`bk-exp-slot${leaked ? " is-error" : busy ? " is-active" : ""}`}
                  >
                    <span>{t(locale, `连接 #${idx + 1}`, `Conn #${idx + 1}`)}</span>
                    <strong>
                      {leaked
                        ? t(locale, "泄漏占用（未归还）", "Leaked (stuck)")
                        : busy
                          ? t(locale, `服务 Req #${idx + 1}`, `Serving Req #${idx + 1}`)
                          : t(locale, "空闲待复用", "Idle")}
                    </strong>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bk-pool-link" aria-hidden="true">
            →
          </div>

          <div className={`bk-pool-col is-db${rejected > 0 ? " is-error" : ""}`}>
            <div className="bk-pool-col-head">
              <strong>{t(locale, "3. 数据库", "3. Database")}</strong>
              <span>max={dbMax}</span>
            </div>
            <svg viewBox="0 0 48 52" className="bk-pool-db-svg" aria-hidden="true">
              <ellipse cx="24" cy="10" rx="18" ry="6" />
              <path d="M6 10 V40 C6 44 14 47 24 47 C34 47 42 44 42 40 V10" />
              <path d="M6 21 C6 25 14 28 24 28 C34 28 42 25 42 21" />
              <path d="M6 31 C6 35 14 38 24 38 C34 38 42 35 42 31" />
            </svg>
            <div className="bk-exp-bar-track" aria-hidden="true">
              <i
                className={`bk-exp-bar-fill ${rejected > 0 ? "is-error" : "is-success"}`}
                style={{ width: `${dbLoadPct}%` }}
              />
            </div>
            <span className={`bk-exp-pill ${rejected > 0 ? "is-error" : "is-success"}`}>
              {mode === 1 && rejected > 0
                ? t(locale, "已打爆上限", "Maxed out")
                : mode === 2 && rejected > 0
                  ? t(locale, "池耗尽卡死", "Pool exhausted")
                  : t(
                      locale,
                      `连接 ${activeSlots}/${dbMax} 平稳`,
                      `${activeSlots}/${dbMax} healthy`,
                    )}
            </span>
          </div>
        </div>

        <div className="bk-exp-evidence" role="status" aria-live="polite">
          <span>{t(locale, "队列与结果", "Queue & outcome")}</span>
          <strong className={rejected > 0 ? "is-error" : "is-success"}>
            {mode === 0
              ? queued > 0
                ? t(
                    locale,
                    `${queued} 个请求短暂排队等待复用，0 个报错，数据库负载平稳`,
                    `${queued} request(s) queued for reuse, 0 errors, database stays healthy`,
                  )
                : t(
                    locale,
                    "所有请求直接复用池内连接，无需重新握手",
                    "All requests reuse open pooled channels with no new handshakes",
                  )
              : mode === 1
                ? rejected > 0
                  ? t(
                      locale,
                      `${rejected} 个请求直撞上限失败：FATAL: too many clients already`,
                      `${rejected} request(s) failed: FATAL: too many clients already`,
                    )
                  : t(
                      locale,
                      "尚未打爆上限，但每个请求都在重复建连和销毁",
                      "Under cap for now, but every request pays full connect/disconnect overhead",
                    )
                : rejected > 0
                  ? t(
                      locale,
                      `3 条连接全部泄漏未归还，${rejected} 个新请求卡到 acquire timeout 报错`,
                      `All 3 connections leaked without release; ${rejected} new request(s) hit acquire timeout`,
                    )
                  : t(
                      locale,
                      "连接借出后没有归还，再多 1 个并发就会占满连接池",
                      "Borrowed connections were never returned; one more request will stall the pool",
                    )}
          </strong>
        </div>
      </div>
    </VisualStage>
  );
}

const EXPANSION_VISUALS: Record<
  BackendExpansionVisualId,
  ({ locale }: { locale: Locale }) => JSX.Element
> = {
  "load-balancer": LoadBalancerVisual,
  "cursor-pagination": CursorPaginationVisual,
  "database-index": DatabaseIndexVisual,
  "connection-pool": ConnectionPoolVisual,
  middleware: MiddlewareVisual,
  rbac: RbacVisual,
  "cold-start": ColdStartVisual,
};

export default function BackendExpansionVisual({
  kind,
  locale = "zh",
}: {
  kind: string;
  locale?: Locale;
}) {
  const Component = EXPANSION_VISUALS[kind as BackendExpansionVisualId];
  if (!Component) return null;
  return <Component locale={locale} />;
}
