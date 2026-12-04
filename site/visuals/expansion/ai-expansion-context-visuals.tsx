"use client";

import { useState } from "react";
import { VisualStage, type Locale } from "../shared-runtime";

export type Bi = readonly [zh: string, en: string];

export function t(pair: Bi, locale: Locale): string {
  return locale === "en" ? pair[1] : pair[0];
}

/* ---- 1. Prompt Caching ---- */

type TimestampPos = "end" | "top";
type SegmentState = "write" | "hit" | "miss" | "fresh" | "breaker";

interface CacheTurn {
  id: number;
  label: Bi;
  timestamp: string;
  question: Bi;
  askTokens: number;
}

const CACHE_TURNS: readonly CacheTurn[] = [
  {
    id: 1,
    label: ["第 1 轮 · 首次写入", "Turn 1 · Write cache"],
    timestamp: "12:04:01",
    question: ["“订单发货后一般几天送达？”", "“How long does shipping take?”"],
    askTokens: 60,
  },
  {
    id: 2,
    label: ["发送第 2 轮提问", "Send Turn 2"],
    timestamp: "12:04:19",
    question: ["“收到不满意 7 天内怎么退货？”", "“How do I return within 7 days?”"],
    askTokens: 75,
  },
  {
    id: 3,
    label: ["发送第 3 轮提问", "Send Turn 3"],
    timestamp: "12:05:08",
    question: ["“退货运费由谁来承担？”", "“Who pays return shipping?”"],
    askTokens: 80,
  },
];

const SYSTEM_TOKENS = 1200;
const MANUAL_TOKENS = 14800;
const TIMESTAMP_TOKENS = 10;
const STATIC_PREFIX_TOKENS = SYSTEM_TOKENS + MANUAL_TOKENS;

interface PromptSegment {
  key: string;
  role: Bi;
  shortLabel: Bi;
  tokens: number;
  barFlex: number;
  state: SegmentState;
  statusText: Bi;
}

function buildPromptSegments(turn: CacheTurn, timestampPos: TimestampPos): PromptSegment[] {
  const isFirstTurn = turn.id === 1;
  const prefixBroken = !isFirstTurn && timestampPos === "top";
  const prefixState: SegmentState = isFirstTurn ? "write" : prefixBroken ? "miss" : "hit";
  const prefixStatus: Bi = isFirstTurn
    ? ["首次写入缓存", "Written to cache"]
    : prefixBroken
      ? ["前缀失配 · 重算", "Miss · recomputed"]
      : ["命中缓存 · 跳过重算", "Cache hit · reused"];

  const sysSeg: PromptSegment = {
    key: "system",
    role: ["系统规则", "System rules"],
    shortLabel: ["规则 1.2k", "Rules 1.2k"],
    tokens: SYSTEM_TOKENS,
    barFlex: 11,
    state: prefixState,
    statusText: prefixStatus,
  };

  const manualSeg: PromptSegment = {
    key: "manual",
    role: ["产品手册", "Product manual"],
    shortLabel: ["产品手册 14,800 Token", "Product manual 14,800 tok"],
    tokens: MANUAL_TOKENS,
    barFlex: 82,
    state: prefixState,
    statusText: prefixStatus,
  };

  const timeSeg: PromptSegment = {
    key: "timestamp",
    role: [`时间戳 ${turn.timestamp}`, `Timestamp ${turn.timestamp}`],
    shortLabel: ["时间", "Time"],
    tokens: TIMESTAMP_TOKENS,
    barFlex: 2.5,
    state: timestampPos === "top" ? (isFirstTurn ? "fresh" : "breaker") : "fresh",
    statusText:
      timestampPos === "top"
        ? isFirstTurn
          ? ["每轮都会变（在开头）", "Changes per turn (at top)"]
          : ["首行变化 · 打断整段前缀", "Changed first · breaks prefix"]
        : ["动态字段 · 安全放末尾", "Dynamic · safe at tail"],
  };

  const askSeg: PromptSegment = {
    key: "ask",
    role: [`第 ${turn.id} 轮用户问题`, `Turn ${turn.id} user ask`],
    shortLabel: [`${turn.askTokens}`, `${turn.askTokens}`],
    tokens: turn.askTokens,
    barFlex: 4.5,
    state: "fresh",
    statusText: ["仅算本轮增量", "Tail increment only"],
  };

  return timestampPos === "top"
    ? [timeSeg, sysSeg, manualSeg, askSeg]
    : [sysSeg, manualSeg, timeSeg, askSeg];
}

export function PromptCachingVisual({ locale }: { locale: Locale }) {
  const [turnIndex, setTurnIndex] = useState(1);
  const [timestampPos, setTimestampPos] = useState<TimestampPos>("end");

  const turn = CACHE_TURNS[turnIndex] ?? CACHE_TURNS[1]!;
  const segments = buildPromptSegments(turn, timestampPos);
  const totalTokens = STATIC_PREFIX_TOKENS + TIMESTAMP_TOKENS + turn.askTokens;
  const isHit = turn.id > 1 && timestampPos === "end";
  const isMiss = turn.id > 1 && timestampPos === "top";
  const cachedTokens = isHit ? STATIC_PREFIX_TOKENS : 0;
  const computedTokens = totalTokens - cachedTokens;
  const hitRate = ((cachedTokens / totalTokens) * 100).toFixed(1);
  const ttft = isHit ? "0.5s" : "1.9s";

  const nextTurnIndex = turnIndex === 0 ? 1 : turnIndex === 1 ? 2 : 1;
  const tokenUnit = locale === "en" ? "tokens" : "Token";

  return (
    <VisualStage
      label={t(
        [
          "提示词前缀占比与时间戳位置对缓存命中的实时影响",
          "Interactive prompt prefix proportion and timestamp placement workbench",
        ],
        locale,
      )}
      className="aie-stage"
      onPrevious={() => setTurnIndex(Math.max(0, turnIndex - 1))}
      onNext={() => setTurnIndex(Math.min(CACHE_TURNS.length - 1, turnIndex + 1))}
    >
      <div className="aie-toolbar">
        <div
          className="aie-control-group"
          role="group"
          aria-label={t(["切换时间戳位置", "Switch timestamp placement"], locale)}
        >
          <span className="aie-control-label">
            {t(["时间戳位置", "Timestamp placement"], locale)}
          </span>
          <div className="aie-seg-switch">
            <button
              type="button"
              className={timestampPos === "end" ? "is-active is-ok" : ""}
              aria-pressed={timestampPos === "end"}
              onClick={() => setTimestampPos("end")}
            >
              {t(["放到末尾（稳定前缀）", "At end (stable prefix)"], locale)}
            </button>
            <button
              type="button"
              className={timestampPos === "top" ? "is-active is-fail" : ""}
              aria-pressed={timestampPos === "top"}
              onClick={() => setTimestampPos("top")}
            >
              {t(["放到开头（打断前缀）", "At top (breaks prefix)"], locale)}
            </button>
          </div>
        </div>

        <div
          className="aie-control-group"
          role="group"
          aria-label={t(["发送多轮请求", "Send multi-turn requests"], locale)}
        >
          <span className="aie-control-label">{t(["请求轮次", "Request turn"], locale)}</span>
          <div className="aie-action-row">
            <button
              type="button"
              className={`aie-btn ${turnIndex === 0 ? "is-active" : ""}`}
              aria-pressed={turnIndex === 0}
              onClick={() => setTurnIndex(0)}
            >
              {t(["第 1 轮（写入）", "Turn 1 (write)"], locale)}
            </button>
            <button
              type="button"
              className={`aie-btn is-primary ${turnIndex === 1 ? "is-active" : ""}`}
              aria-pressed={turnIndex === 1}
              onClick={() => setTurnIndex(1)}
            >
              {t(["发送第 2 轮提问", "Send Turn 2"], locale)}
            </button>
            <button
              type="button"
              className={`aie-btn ${turnIndex === 2 ? "is-active" : ""}`}
              aria-pressed={turnIndex === 2}
              onClick={() => setTurnIndex(2)}
            >
              {t(["发送第 3 轮提问", "Send Turn 3"], locale)}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`aie-panel aie-pc-panel ${isMiss ? "is-fail" : isHit ? "is-ok" : ""}`}
        aria-live="polite"
      >
        <div className="aie-pc-bar-head">
          <div>
            <span className="aie-kicker">
              {t(
                ["按真实 Token 占比渲染 · 总输入", "Proportional by real tokens · total input"],
                locale,
              )}{" "}
              {totalTokens.toLocaleString()} {tokenUnit}
            </span>
            <strong className="aie-pc-turn-ask">
              {t([`第 ${turn.id} 轮`, `Turn ${turn.id}`], locale)} · {turn.timestamp} ·{" "}
              {t(turn.question, locale)}
            </strong>
          </div>
          <span className={`aie-badge ${isHit ? "is-ok" : isMiss ? "is-fail" : ""}`}>
            {isHit
              ? t([`前缀命中 ${hitRate}%`, `${hitRate}% prefix hit`], locale)
              : isMiss
                ? t(["首行变化 · 命中归 0%", "Top changed · 0% hit"], locale)
                : t(["首次请求 · 写入缓存", "First call · writing cache"], locale)}
          </span>
        </div>

        <div
          className="aie-prop-bar"
          role="img"
          aria-label={t(
            ["按 Token 占比显示的提示词分段条", "Proportional prompt token bar"],
            locale,
          )}
        >
          {segments.map((seg) => (
            <div
              key={seg.key}
              className={`aie-prop-seg is-${seg.state} is-kind-${seg.key}`}
              style={{ flex: `${seg.barFlex} 0 0` }}
              title={`${t(seg.role, locale)} (${seg.tokens.toLocaleString()} Token)`}
            >
              {seg.key === "manual" && (
                <>
                  <span className="aie-prop-full">
                    {t(seg.shortLabel, locale)} · {((seg.tokens / totalTokens) * 100).toFixed(1)}%
                  </span>
                  <span className="aie-prop-compact">
                    {t(["手册 14.8k · 92%", "Manual 14.8k · 92%"], locale)}
                  </span>
                </>
              )}
              {seg.key === "system" && (
                <>
                  <span className="aie-prop-full">{t(seg.shortLabel, locale)}</span>
                  <span className="aie-prop-compact">1.2k</span>
                </>
              )}
              {seg.key === "timestamp" && <i aria-hidden="true">T</i>}
              {seg.key === "ask" && <i aria-hidden="true">Q</i>}
            </div>
          ))}
        </div>

        <div className="aie-prop-legend">
          {segments.map((seg, idx) => (
            <div key={seg.key} className={`aie-prop-item is-${seg.state}`}>
              <div className="aie-prop-item-top">
                <span className={`aie-dot is-${seg.state}`} aria-hidden="true" />
                <strong>
                  {idx + 1}. {t(seg.role, locale)}
                </strong>
                <code>
                  {seg.tokens.toLocaleString()} ({((seg.tokens / totalTokens) * 100).toFixed(1)}%)
                </code>
              </div>
              <span className="aie-prop-status">{t(seg.statusText, locale)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="aie-metrics-row">
        <div className={`aie-metric ${isHit ? "is-ok" : isMiss ? "is-fail" : ""}`}>
          <span>{t(["缓存命中", "Cached tokens"], locale)}</span>
          <strong>
            {cachedTokens.toLocaleString()} {tokenUnit} ({hitRate}%)
          </strong>
        </div>
        <div className={`aie-metric ${isHit ? "is-ok" : isMiss ? "is-fail" : ""}`}>
          <span>{t(["本次重算输入", "Uncached compute"], locale)}</span>
          <strong>
            {computedTokens.toLocaleString()} {tokenUnit}
          </strong>
        </div>
        <div className={`aie-metric ${isHit ? "is-ok" : isMiss ? "is-fail" : ""}`}>
          <span>{t(["首字等待（示意）", "TTFT (example)"], locale)}</span>
          <strong>{ttft}</strong>
        </div>
      </div>

      <div className="aie-foot-bar">
        <p className="aie-caption">
          {isMiss
            ? t(
                [
                  "教学示意：仅 10 Token 的时间戳放在第 1 位且每轮变动，后面的 16,000 Token 规则与手册整段翻红失效，必须全量重算。",
                  "Illustrative example: a 10-token changing timestamp at the start breaks the entire 16,000-token prefix, dropping cache hits to 0%.",
                ],
                locale,
              )
            : isHit
              ? t(
                  [
                    "教学示意：规则（1.2k）与手册（14.8k）占总输入 99.5% 且逐字未变，缓存直接复用，只重算末尾 85 Token；试着把时间戳切到开头看看会发生什么。",
                    "Illustrative example: rules (1.2k) and manual (14.8k) make up 99.5% of the prompt and stay identical, so only the 85-token tail is computed.",
                  ],
                  locale,
                )
              : t(
                  [
                    "教学示意：第 1 轮先完整计算并把前缀写入缓存。点击「发送第 2 轮提问」观察后续请求如何复用这 16,000 Token。",
                    "Illustrative example: Turn 1 computes and caches the prefix. Click “Send Turn 2” to see follow-up calls reuse all 16,000 tokens.",
                  ],
                  locale,
                )}
        </p>
        {turnIndex === 0 && (
          <button
            type="button"
            className="aie-btn is-primary"
            onClick={() => setTurnIndex(nextTurnIndex)}
          >
            {t(["立即发送第 2 轮 →", "Send Turn 2 now →"], locale)}
          </button>
        )}
      </div>
    </VisualStage>
  );
}

/* ---- 2. Context Compaction ---- */

interface ContextBlock {
  id: string;
  title: Bi;
  tokens: number;
  kind: "keep" | "bulk" | "folded";
  detail: Bi;
}

export function ContextCompactionVisual({ locale }: { locale: Locale }) {
  const [extraLogs, setExtraLogs] = useState(0);
  const [compacted, setCompacted] = useState(false);
  const [postCompactLogs, setPostCompactLogs] = useState(0);
  const [constraintRestated, setConstraintRestated] = useState(false);

  const capacity = 100;
  const rawLogTokens = 54 + extraLogs * 10;
  const preCompactTotal = 4 + 18 + rawLogTokens + 12;
  const currentTotal = compacted ? 4 + 18 + 12 + postCompactLogs * 12 : preCompactTotal;
  const percent = Math.min(100, Math.round((currentTotal / capacity) * 100));
  const freedTokens = preCompactTotal - 34;
  const isDanger = percent >= 85;

  const blocks: ContextBlock[] = compacted
    ? [
        {
          id: "rules",
          title: ["系统规则与任务目标", "System rules & task goal"],
          tokens: 4,
          kind: "keep",
          detail: ["原样保留", "Kept intact"],
        },
        {
          id: "summary",
          title: [
            `历史决定 + ${3 + extraLogs} 次构建日志 → 1 段精简摘要`,
            `Decisions + ${3 + extraLogs} build logs → 1 concise summary`,
          ],
          tokens: 18,
          kind: "folded",
          detail: [
            `原 ${18 + rawLogTokens}k 已折叠为 18k（释放 ${freedTokens}k）`,
            `${18 + rawLogTokens}k folded to 18k (${freedTokens}k freed)`,
          ],
        },
        {
          id: "active",
          title: ["当前报错与待改 checkout.tsx", "Active error & target checkout.tsx"],
          tokens: 12,
          kind: "keep",
          detail: ["留在工作区", "Kept active"],
        },
        ...(postCompactLogs > 0
          ? [
              {
                id: "new-log",
                title: [
                  `压缩后新增测试日志（×${postCompactLogs}）`,
                  `New test log after compaction (×${postCompactLogs})`,
                ] as Bi,
                tokens: postCompactLogs * 12,
                kind: "bulk" as const,
                detail: ["新腾出的空间可读新日志", "Fits cleanly in freed room"] as Bi,
              },
            ]
          : []),
      ]
    : [
        {
          id: "rules",
          title: ["系统规则与任务目标", "System rules & task goal"],
          tokens: 4,
          kind: "keep",
          detail: ["必须保留", "Must keep"],
        },
        {
          id: "turns",
          title: ["第 1–14 轮讨论与接口决定", "Turns 1–14 & API decisions"],
          tokens: 18,
          kind: "keep",
          detail: ["散落在多轮对话中", "Spread across turns"],
        },
        {
          id: "logs",
          title: [
            `${3 + extraLogs} 次构建与测试原始日志`,
            `${3 + extraLogs} raw build & test logs`,
          ],
          tokens: rawLogTokens,
          kind: "bulk",
          detail: [
            extraLogs > 0 ? "即将触发窗口截断红线" : "占满窗口大部分空间",
            extraLogs > 0 ? "Approaching truncation limit" : "Fills most of the window",
          ],
        },
        {
          id: "active",
          title: ["当前报错与待改 checkout.tsx", "Active error & target checkout.tsx"],
          tokens: 12,
          kind: "keep",
          detail: ["正在处理", "In progress"],
        },
      ];

  const handleAppendLog = () => {
    if (!compacted) {
      setExtraLogs((prev) => Math.min(1, prev + 1));
    } else {
      setPostCompactLogs((prev) => Math.min(2, prev + 1));
    }
  };

  const handleCompact = () => {
    setCompacted(true);
    setPostCompactLogs(0);
    setConstraintRestated(false);
  };

  const handleReset = () => {
    setExtraLogs(0);
    setCompacted(false);
    setPostCompactLogs(0);
    setConstraintRestated(false);
  };

  const canAppendLog = !compacted ? extraLogs < 1 : postCompactLogs < 2;

  return (
    <VisualStage
      label={t(
        [
          "上下文窗口追加日志与执行压缩交互图解",
          "Interactive context compaction and constraint verification workbench",
        ],
        locale,
      )}
      className="aie-stage"
    >
      <div className="aie-toolbar">
        <div
          className="aie-action-row"
          role="group"
          aria-label={t(["操作上下文窗口", "Context window actions"], locale)}
        >
          <button
            type="button"
            className="aie-btn"
            disabled={!canAppendLog}
            onClick={handleAppendLog}
          >
            {t(["+ 模拟追加长日志", "+ Append raw log"], locale)}
          </button>
          <button
            type="button"
            className={`aie-btn is-primary ${compacted && postCompactLogs === 0 ? "is-done" : ""}`}
            onClick={handleCompact}
            disabled={compacted && postCompactLogs === 0}
          >
            {compacted && postCompactLogs === 0
              ? t(["✓ 已完成本次压缩", "✓ Compacted"], locale)
              : t(["执行一次压缩", "Run compaction"], locale)}
          </button>
          <button type="button" className="aie-btn is-ghost" onClick={handleReset}>
            {t(["重置", "Reset"], locale)}
          </button>
        </div>
        <span className={`aie-badge ${isDanger ? "is-fail" : "is-ok"}`}>
          {compacted
            ? t([`已释放 ${freedTokens}k 空间`, `${freedTokens}k freed`], locale)
            : isDanger
              ? t(["窗口告急 · 建议压缩", "Window nearly full · compact"], locale)
              : t(["空间充足", "Healthy headroom"], locale)}
        </span>
      </div>

      <div className="aie-meter-box" aria-live="polite">
        <div className="aie-meter-head">
          <span>{t(["当前会话上下文窗口", "Current session context window"], locale)}</span>
          <strong className={isDanger ? "is-fail-text" : "is-ok-text"}>
            {currentTotal}k / {capacity}k ({percent}%)
          </strong>
        </div>
        <div className="aie-stacked-meter" role="presentation">
          {blocks.map((block) => (
            <span
              key={block.id}
              className={`aie-stacked-seg is-${block.kind}`}
              style={{ width: `${(block.tokens / capacity) * 100}%` }}
              title={`${t(block.title, locale)}: ${block.tokens}k`}
            />
          ))}
        </div>
        <div className="aie-meter-scale">
          <span>
            {t(["已占用", "Used"], locale)} {currentTotal}k
          </span>
          <span>
            {t(["剩余可用", "Free room"], locale)} {Math.max(0, capacity - currentTotal)}k
          </span>
        </div>
      </div>

      <div className="aie-list-grid">
        {blocks.map((item) => (
          <div className={`aie-row-card is-${item.kind}`} key={item.id}>
            <div className="aie-row-main">
              <strong>{t(item.title, locale)}</strong>
              <span>{t(item.detail, locale)}</span>
            </div>
            <code className={`aie-tok-pill is-${item.kind}`}>{item.tokens}k</code>
          </div>
        ))}
      </div>

      {compacted && (
        <div className="aie-checklist-box" aria-live="polite">
          <div className="aie-checklist-head">
            <strong>
              {t(["压缩后硬约束核对清单", "Post-compaction constraint checklist"], locale)}
            </strong>
            <span>
              {t(
                [
                  "压缩是有损摘要，动手改代码前先核对",
                  "Compaction is lossy; verify hard rules before editing",
                ],
                locale,
              )}
            </span>
          </div>
          <ul className="aie-checklist">
            <li className="is-ok">
              <span>✓</span>
              <p>
                {t(
                  [
                    "保留：任务目标与 checkout.tsx 报错位置",
                    "Kept: task goal and checkout.tsx error line",
                  ],
                  locale,
                )}
              </p>
            </li>
            <li className="is-ok">
              <span>✓</span>
              <p>
                {t(
                  ["保留：已确认的支付接口返回字段", "Kept: confirmed payment API response fields"],
                  locale,
                )}
              </p>
            </li>
            <li className={constraintRestated ? "is-ok" : "is-warn"}>
              <span>{constraintRestated ? "✓" : "!"}</span>
              <p>
                {constraintRestated
                  ? t(
                      [
                        "已补回并锁定：禁止修改共享 Button 组件",
                        "Restated & pinned: do not edit shared Button component",
                      ],
                      locale,
                    )
                  : t(
                      [
                        "可能丢失：早期口头提过的“禁止修改共享 Button 组件”",
                        "At risk: casual rule “do not edit shared Button component”",
                      ],
                      locale,
                    )}
              </p>
              <button
                type="button"
                className={`aie-mini-btn ${constraintRestated ? "is-ok" : ""}`}
                onClick={() => setConstraintRestated((prev) => !prev)}
              >
                {constraintRestated
                  ? t(["已确认", "Confirmed"], locale)
                  : t(["重申给 Agent", "Restate to Agent"], locale)}
              </button>
            </li>
          </ul>
        </div>
      )}

      <div className="aie-disk-pill">
        <strong>{t(["本地磁盘状态：", "Local disk: "], locale)}</strong>
        {t(
          [
            "checkout.tsx 已保存，压缩只整理发给模型的会话内容，不会删除或回滚本地代码。",
            "checkout.tsx is saved on disk; compaction only condenses model context and never deletes local code.",
          ],
          locale,
        )}
      </div>
    </VisualStage>
  );
}
