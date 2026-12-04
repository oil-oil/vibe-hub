"use client";

import { useState } from "react";
import { VisualStage, type Locale } from "../shared-runtime";
import { t, type Bi } from "./ai-expansion-context-visuals";

type EmbedQueryId = "casual" | "code";

interface EmbedDoc {
  id: string;
  label: Bi;
  shortLabel: Bi;
  alignedPos: { x: number; y: number; labelPos: "right" | "above" };
  mismatchPos: { x: number; y: number; labelPos: "above" | "below" };
  scoreAligned: number;
  scoreHybrid?: number;
  scoreMismatch: number;
}

const EMBED_DOCS_CASUAL: readonly EmbedDoc[] = [
  {
    id: "return-policy",
    label: ["《7 天退换货政策》", "“7-Day Return Policy”"],
    shortLabel: ["7 天退换货政策", "7-Day Return"],
    alignedPos: { x: 248, y: 62, labelPos: "right" },
    mismatchPos: { x: 132, y: 78, labelPos: "above" },
    scoreAligned: 0.91,
    scoreMismatch: 0.12,
  },
  {
    id: "refund-time",
    label: ["《售后退款到账时效》", "“Refund Processing Time”"],
    shortLabel: ["退款到账时效", "Refund Timing"],
    alignedPos: { x: 258, y: 170, labelPos: "right" },
    mismatchPos: { x: 142, y: 176, labelPos: "below" },
    scoreAligned: 0.84,
    scoreMismatch: 0.09,
  },
  {
    id: "enterprise",
    label: ["《企业账号绑定说明》", "“Enterprise Account Setup”"],
    shortLabel: ["企业账号绑定", "Enterprise Setup"],
    alignedPos: { x: 484, y: 120, labelPos: "above" },
    mismatchPos: { x: 466, y: 172, labelPos: "below" },
    scoreAligned: 0.18,
    scoreMismatch: 0.31,
  },
];

const EMBED_DOCS_CODE: readonly EmbedDoc[] = [
  {
    id: "err-402",
    label: ["《ERR_402 额度不足排查》", "“ERR_402 Quota Guide”"],
    shortLabel: ["ERR_402 排查", "ERR_402 Guide"],
    alignedPos: { x: 248, y: 62, labelPos: "right" },
    mismatchPos: { x: 132, y: 78, labelPos: "above" },
    scoreAligned: 0.56,
    scoreHybrid: 0.95,
    scoreMismatch: 0.14,
  },
  {
    id: "api-codes",
    label: ["《常见接口错误码总表》", "“API Error Code Reference”"],
    shortLabel: ["接口错误码总表", "Error Code Ref"],
    alignedPos: { x: 258, y: 170, labelPos: "right" },
    mismatchPos: { x: 142, y: 176, labelPos: "below" },
    scoreAligned: 0.67,
    scoreHybrid: 0.67,
    scoreMismatch: 0.28,
  },
  {
    id: "return-policy-2",
    label: ["《7 天退换货政策》", "“7-Day Return Policy”"],
    shortLabel: ["7 天退换货政策", "7-Day Return"],
    alignedPos: { x: 484, y: 120, labelPos: "above" },
    mismatchPos: { x: 466, y: 172, labelPos: "below" },
    scoreAligned: 0.15,
    scoreHybrid: 0.15,
    scoreMismatch: 0.33,
  },
];

export function EmbeddingVisual({ locale }: { locale: Locale }) {
  const [queryId, setQueryId] = useState<EmbedQueryId>("casual");
  const [mismatch, setMismatch] = useState(false);
  const [hybridOn, setHybridOn] = useState(true);
  const [focusedDocId, setFocusedDocId] = useState<string | null>(null);

  const docs = queryId === "casual" ? EMBED_DOCS_CASUAL : EMBED_DOCS_CODE;
  const queryText: Bi =
    queryId === "casual" ? ["“买了能退吗”", "“Can I return this?”"] : ["“ERR_402”", "“ERR_402”"];
  const queryVector = mismatch
    ? "[-0.61, 0.33, 0.08, -0.77, …]"
    : queryId === "casual"
      ? "[0.82, -0.14, 0.51, 0.29, …]"
      : "[-0.09, 0.44, -0.37, 0.12, …]";

  const queryPoint = mismatch
    ? { x: 464, y: 74 }
    : queryId === "casual"
      ? { x: 92, y: 118 }
      : hybridOn
        ? { x: 96, y: 98 }
        : { x: 102, y: 130 };

  const queryShortTag: Bi =
    queryId === "casual" ? ["“买了能退吗”", "“Return?”"] : ["“ERR_402”", "“ERR_402”"];

  const ranked = docs
    .map((doc) => {
      const score = mismatch
        ? doc.scoreMismatch
        : queryId === "code" && hybridOn && doc.scoreHybrid !== undefined
          ? doc.scoreHybrid
          : doc.scoreAligned;
      const tone: "ok" | "fail" | "neutral" = mismatch ? "fail" : score >= 0.8 ? "ok" : "neutral";
      const pos = mismatch ? doc.mismatchPos : doc.alignedPos;
      return { ...doc, x: pos.x, y: pos.y, labelPos: pos.labelPos, score, tone };
    })
    .sort((a, b) => b.score - a.score);

  return (
    <VisualStage
      label={t(
        [
          "2D 语义向量空间散点图与相似度检索图解",
          "Interactive 2D semantic vector space and similarity ranking workbench",
        ],
        locale,
      )}
      className="aie-stage"
    >
      <div className="aie-toolbar">
        <div
          className="aie-control-group"
          role="group"
          aria-label={t(["切换用户搜索词", "Switch search query"], locale)}
        >
          <span className="aie-control-label">{t(["搜索词", "Query"], locale)}</span>
          <div className="aie-action-row">
            <button
              type="button"
              className={`aie-btn ${queryId === "casual" ? "is-active" : ""}`}
              aria-pressed={queryId === "casual"}
              onClick={() => setQueryId("casual")}
            >
              {t(["口语：“买了能退吗”", "Casual: “Can I return?”"], locale)}
            </button>
            <button
              type="button"
              className={`aie-btn ${queryId === "code" ? "is-active" : ""}`}
              aria-pressed={queryId === "code"}
              onClick={() => setQueryId("code")}
            >
              {t(["精确码：“ERR_402”", "Exact code: “ERR_402”"], locale)}
            </button>
          </div>
        </div>

        <div
          className="aie-control-group"
          role="group"
          aria-label={t(["切换模型一致性", "Switch model alignment"], locale)}
        >
          <span className="aie-control-label">{t(["向量坐标系", "Embedding space"], locale)}</span>
          <div className="aie-seg-switch">
            <button
              type="button"
              className={!mismatch ? "is-active is-ok" : ""}
              aria-pressed={!mismatch}
              onClick={() => setMismatch(false)}
            >
              {t(["同模型对齐（Embed-A）", "Aligned (Embed-A)"], locale)}
            </button>
            <button
              type="button"
              className={mismatch ? "is-active is-fail" : ""}
              aria-pressed={mismatch}
              onClick={() => setMismatch(true)}
            >
              {t(["换模型失配（Embed-B）", "Mismatch (Embed-B)"], locale)}
            </button>
          </div>
        </div>
      </div>

      <div className={`aie-embed-space ${mismatch ? "is-mismatch" : ""}`} aria-live="polite">
        <div className="aie-embed-space-head">
          <div>
            <span className="aie-kicker">
              {mismatch
                ? t(
                    [
                      "查询 Embed-B ≠ 索引 Embed-A（坐标系错乱）",
                      "Query Embed-B ≠ Index Embed-A (misaligned spaces)",
                    ],
                    locale,
                  )
                : t(
                    [
                      "2D 语义向量空间示意（Embed-A 同坐标系）",
                      "2D semantic vector space (shared Embed-A coordinates)",
                    ],
                    locale,
                  )}
            </span>
            <code className="aie-embed-vec-inline">
              {t(queryText, locale)} → {queryVector}
            </code>
          </div>
          {queryId === "code" && !mismatch && (
            <button
              type="button"
              role="switch"
              aria-checked={hybridOn}
              className={`aie-switch ${hybridOn ? "is-on" : "is-off"}`}
              onClick={() => setHybridOn((v) => !v)}
            >
              <i aria-hidden="true" />
              <span>{t(["关键词混合加成", "Keyword boost"], locale)}</span>
            </button>
          )}
        </div>

        <svg
          className="aie-embed-svg"
          viewBox="0 0 560 236"
          role="img"
          aria-label={t(
            [
              "展示查询点与 3 篇文档几何距离的 2D 向量散点图",
              "2D scatter plot showing geometric distance from query to 3 documents",
            ],
            locale,
          )}
        >
          <g className="aie-svg-grid">
            <line x1="36" y1="28" x2="36" y2="210" />
            <line x1="36" y1="210" x2="536" y2="210" />
            <line x1="36" y1="118" x2="536" y2="118" strokeDasharray="4 4" />
            <line x1="286" y1="28" x2="286" y2="210" strokeDasharray="4 4" />
          </g>

          {mismatch && (
            <g className="aie-svg-mismatch-grid">
              <line x1="340" y1="28" x2="528" y2="160" strokeDasharray="5 4" />
              <line x1="360" y1="186" x2="528" y2="36" strokeDasharray="5 4" />
              <text x="530" y="22" textAnchor="end" className="aie-svg-warn-note">
                {t(["Embed-B 独立坐标系（不可比较）", "Embed-B space (incompatible)"], locale)}
              </text>
            </g>
          )}

          <text x="534" y="226" textAnchor="end" className="aie-svg-axis">
            {t(["语义维度 X（示意）", "Semantic dim X (example)"], locale)}
          </text>
          <text x="42" y="22" className="aie-svg-axis">
            {t(["语义维度 Y", "Semantic dim Y"], locale)}
          </text>

          {ranked.map((doc) => {
            const mx = (queryPoint.x + doc.x) / 2;
            const my = (queryPoint.y + doc.y) / 2;
            const isFocused = focusedDocId === doc.id;
            const isNear = !mismatch && doc.score >= 0.8;
            return (
              <g
                key={`line-${doc.id}`}
                className={`aie-svg-link is-${doc.tone} ${isFocused ? "is-focused" : ""}`}
              >
                <line
                  x1={queryPoint.x}
                  y1={queryPoint.y}
                  x2={doc.x}
                  y2={doc.y}
                  strokeDasharray={isNear ? undefined : "5 4"}
                />
                <rect
                  x={mx - 20}
                  y={my - 10}
                  width="40"
                  height="20"
                  rx="10"
                  className="aie-svg-pill-bg"
                />
                <text x={mx} y={my + 4} textAnchor="middle" className="aie-svg-score">
                  {doc.score.toFixed(2)}
                </text>
              </g>
            );
          })}

          {ranked.map((doc) => {
            const isFocused = focusedDocId === doc.id;
            const labelX = doc.labelPos === "right" ? doc.x + 12 : doc.x;
            const labelY =
              doc.labelPos === "above"
                ? doc.y - 16
                : doc.labelPos === "below"
                  ? doc.y + 22
                  : doc.y + 4;
            const labelAnchor = doc.labelPos === "right" ? "start" : "middle";
            return (
              <g
                key={`dot-${doc.id}`}
                className={`aie-svg-doc is-${doc.tone} ${isFocused ? "is-focused" : ""}`}
                onMouseEnter={() => setFocusedDocId(doc.id)}
                onMouseLeave={() => setFocusedDocId(null)}
                onClick={() => setFocusedDocId(focusedDocId === doc.id ? null : doc.id)}
              >
                <circle cx={doc.x} cy={doc.y} r={isFocused ? 9 : 7} />
                <text x={labelX} y={labelY} textAnchor={labelAnchor} className="aie-svg-doc-label">
                  {t(doc.shortLabel, locale)}
                </text>
              </g>
            );
          })}

          <g className={`aie-svg-query ${mismatch ? "is-fail" : ""}`}>
            <circle cx={queryPoint.x} cy={queryPoint.y} r="15" className="aie-svg-query-halo" />
            <circle cx={queryPoint.x} cy={queryPoint.y} r="8" className="aie-svg-query-core" />
            <text
              x={mismatch ? 530 : 46}
              y={mismatch ? 52 : 66}
              textAnchor={mismatch ? "end" : "start"}
              className="aie-svg-query-label"
            >
              {t(["查询点", "Query"], locale)} {t(queryShortTag, locale)}
            </text>
          </g>
        </svg>
      </div>

      <div className="aie-embed-list">
        {ranked.map((match, rankIdx) => (
          <div
            className={`aie-embed-row ${focusedDocId === match.id ? "is-focused" : ""}`}
            key={match.id}
            onMouseEnter={() => setFocusedDocId(match.id)}
            onMouseLeave={() => setFocusedDocId(null)}
          >
            <div className="aie-embed-doc">
              <strong>
                #{rankIdx + 1} {t(match.label, locale)}
              </strong>
              <span className={`aie-badge is-${match.tone}`}>
                {t(["相似度", "Score"], locale)} {match.score.toFixed(2)}
              </span>
            </div>
            <div className="aie-meter-bar" role="presentation">
              <span
                className={`aie-meter-fill is-${match.tone}`}
                style={{ width: `${Math.round(match.score * 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <p className="aie-caption">
        {mismatch
          ? t(
              [
                "教学示意：查询改用 Embed-B 但旧文档仍是 Embed-A 向量，两个模型的坐标系完全错位，查询点落到无关区域，原本相关的退换货政策跌到后排。",
                "Illustrative example: querying with Embed-B against an Embed-A index puts the query in an unrelated coordinate space, burying relevant docs.",
              ],
              locale,
            )
          : queryId === "code"
            ? hybridOn
              ? t(
                  [
                    "教学示意：报错码 ERR_402 靠混合关键词检索把精确文档置顶到 0.95；关闭上方「关键词混合加成」可对比纯向量检索为何容易排在后面。",
                    "Illustrative example: hybrid keyword matching boosts exact code ERR_402 to 0.95; toggle Keyword boost off to compare pure vector search.",
                  ],
                  locale,
                )
              : t(
                  [
                    "教学示意：关闭关键词匹配后，仅靠向量语义猜 ERR_402 容易被更泛的《错误码总表》压过，精确编号场景应配混合检索。",
                    "Illustrative example: without keyword boost, pure embeddings favor the generic error-code list over exact ERR_402.",
                  ],
                  locale,
                )
            : t(
                [
                  "教学示意：虽然字面完全不同，但在同一 Embed-A 向量空间里“买了能退吗”与两篇退换货文档距离很近；切换「换模型失配」查看坐标系错乱效果。",
                  "Illustrative example: despite different wording, the query lands close to return policies in Embed-A space. Switch to Mismatch to see broken coordinates.",
                ],
                locale,
              )}
      </p>
    </VisualStage>
  );
}
