"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { SceneControls, VisualStage } from "../shared-runtime";
import type { Locale } from "../shared-runtime";

function t(locale: Locale, zh: string, en: string): string {
  return locale === "en" ? en : zh;
}

/* ---- 1. Stagger (交错入场) ---- */

const STAGGER_ITEMS = [
  { zh: "访问量", en: "Visits", value: "12,480", delta: "+12.4%", tone: "tone-blue" },
  { zh: "新用户", en: "New users", value: "326", delta: "+8.1%", tone: "tone-green" },
  { zh: "转化率", en: "Conversion", value: "4.6%", delta: "+0.6%", tone: "tone-indigo" },
  { zh: "留存率", en: "Retention", value: "68%", delta: "+3.2%", tone: "tone-amber" },
  { zh: "工单数", en: "Tickets", value: "19", delta: "-14%", tone: "tone-blue" },
  { zh: "响应时长", en: "Latency", value: "140ms", delta: "-18ms", tone: "tone-green" },
  { zh: "活跃团队", en: "Teams", value: "84", delta: "+6", tone: "tone-indigo" },
  { zh: "付费升级", en: "Upgrades", value: "12", delta: "+25%", tone: "tone-amber" },
] as const;

const STAGGER_DURATION_MS = 320;
const STAGGER_CAP_MS = 300;

export function StaggerVisual({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState(1); // 0: simultaneous, 1: balanced 55ms, 2: overlong 220ms
  const [longList, setLongList] = useState(false);
  const [capped, setCapped] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [runId, setRunId] = useState(1);

  const stepMs = mode === 0 ? 0 : mode === 1 ? 55 : 220;
  const items = longList ? STAGGER_ITEMS : STAGGER_ITEMS.slice(0, 4);
  const maxAnimatedIndex = 5;

  const getDelay = (index: number) => {
    if (reduced || stepMs === 0) return 0;
    if (mode === 1 && longList && capped && index > maxAnimatedIndex) return 0;
    return index * stepMs;
  };

  const maxDelay = Math.max(0, ...items.map((_, idx) => getDelay(idx)));
  const totalMs = reduced ? 0 : maxDelay + STAGGER_DURATION_MS;
  const timelineScaleMs = Math.max(600, totalMs + 60);
  const capPercent = Math.min(96, (STAGGER_CAP_MS / timelineScaleMs) * 100);

  const replayWith = (nextMode: number) => {
    setMode(nextMode);
    setRunId((n) => n + 1);
  };

  return (
    <VisualStage
      label={t(locale, "交错入场节奏演示", "Stagger entrance pacing demo")}
      className="mex-stage"
      onPrevious={() => replayWith(Math.max(0, mode - 1))}
      onNext={() => replayWith(Math.min(2, mode + 1))}
    >
      <div className="mex-toolbar">
        <SceneControls
          items={[
            t(locale, "同时出现 (0ms)", "All at once (0ms)"),
            t(locale, "克制交错 (55ms)", "Balanced (55ms)"),
            t(locale, "延迟过长 (220ms)", "Overlong (220ms)"),
          ]}
          value={mode}
          onChange={replayWith}
        />
        <div className="mex-toolbar-actions">
          <button type="button" className="mex-action-btn" onClick={() => setRunId((n) => n + 1)}>
            {t(locale, "重播入场", "Replay")}
          </button>
          <button
            type="button"
            className={`mex-toggle-btn${longList ? " on" : ""}`}
            aria-pressed={longList}
            onClick={() => {
              setLongList((v) => !v);
              setRunId((n) => n + 1);
            }}
          >
            {longList ? t(locale, "8 张卡片", "8 cards") : t(locale, "4 张卡片", "4 cards")}
          </button>
          {longList && mode === 1 && (
            <button
              type="button"
              className={`mex-toggle-btn${capped ? " on" : ""}`}
              aria-pressed={capped}
              onClick={() => {
                setCapped((v) => !v);
                setRunId((n) => n + 1);
              }}
            >
              {capped
                ? t(locale, "首屏封顶：开", "Cap visible: on")
                : t(locale, "首屏封顶：关", "Cap visible: off")}
            </button>
          )}
          <button
            type="button"
            className={`mex-toggle-btn${reduced ? " on" : ""}`}
            aria-pressed={reduced}
            onClick={() => {
              setReduced((v) => !v);
              setRunId((n) => n + 1);
            }}
          >
            {reduced
              ? t(locale, "减少动效：开", "Reduced motion: on")
              : t(locale, "减少动效：关", "Reduced motion: off")}
          </button>
        </div>
      </div>

      <div className="mex-canvas">
        <div className="mex-canvas-head">
          <strong>{t(locale, "指标卡片网格", "Metrics card grid")}</strong>
          <span
            className={`mex-meta-pill${mode === 2 && !reduced ? " is-warn" : mode === 1 || reduced ? " is-ok" : ""}`}
          >
            {t(locale, `总完成约 ${totalMs}ms`, `Total ~${totalMs}ms`)}
          </span>
        </div>

        <div className="mex-stagger-grid" key={runId}>
          {items.map((item, index) => {
            const delay = getDelay(index);
            const isCappedItem =
              mode === 1 && longList && capped && index > maxAnimatedIndex && !reduced;
            const isOverCap = !reduced && delay > STAGGER_CAP_MS;
            return (
              <div
                key={item.zh}
                className={`mex-stagger-item ${item.tone}${reduced || isCappedItem ? " is-reduced" : ""}${isCappedItem ? " is-capped" : ""}`}
                style={reduced || isCappedItem ? undefined : { animationDelay: `${delay}ms` }}
              >
                <span className="mex-stagger-accent" aria-hidden="true" />
                <div className="mex-stagger-head">
                  <strong className="mex-stagger-name">{t(locale, item.zh, item.en)}</strong>
                  <span className="mex-stagger-trend">{`▲ ${item.delta}`}</span>
                </div>
                <div className="mex-stagger-value">{item.value}</div>
                <span
                  className={`mex-stagger-delay${isOverCap ? " is-warn" : isCappedItem ? " is-cap" : ""}`}
                >
                  {isCappedItem ? t(locale, "封顶 · 0ms", "Capped · 0ms") : `+${delay}ms`}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mex-waterfall" aria-label={t(locale, "交错延迟时间轴", "Stagger timeline")}>
          <div className="mex-waterfall-head">
            <span>{t(locale, "入场时间轴瀑布图", "Entrance delay waterfall")}</span>
            <span className="mex-waterfall-cap-legend">
              {t(
                locale,
                `红虚线：${STAGGER_CAP_MS}ms 启动封顶参考`,
                `Red line: ${STAGGER_CAP_MS}ms delay cap`,
              )}
            </span>
          </div>
          <div className="mex-waterfall-rows">
            <span
              className="mex-waterfall-cap-line"
              style={
                {
                  "--mex-cap-ratio": (capPercent / 100).toFixed(4),
                } as CSSProperties
              }
              aria-hidden="true"
            />
            {items.map((item, index) => {
              const delay = getDelay(index);
              const isCappedItem =
                mode === 1 && longList && capped && index > maxAnimatedIndex && !reduced;
              const startPct = (delay / timelineScaleMs) * 100;
              const widthPct = reduced
                ? 4
                : Math.max(8, (STAGGER_DURATION_MS / timelineScaleMs) * 100);
              const isOverCap = !reduced && delay > STAGGER_CAP_MS;
              return (
                <div key={item.zh} className="mex-waterfall-row">
                  <span className="mex-waterfall-label">{t(locale, item.zh, item.en)}</span>
                  <div className="mex-waterfall-track">
                    <span
                      className={`mex-waterfall-bar ${item.tone}${isOverCap ? " is-over" : ""}${isCappedItem ? " is-capped" : ""}`}
                      style={{
                        left: `${startPct.toFixed(1)}%`,
                        width: `${Math.min(100 - startPct, widthPct).toFixed(1)}%`,
                      }}
                    >
                      {isCappedItem ? "0ms" : `+${delay}ms`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <p className="mex-caption">
        {reduced
          ? t(
              locale,
              "减少动效开启：跳过所有交错延迟和上移动效，卡片立即完整可见。",
              "Reduced motion on: stagger delays and travel are removed so every card appears immediately.",
            )
          : mode === 0
            ? t(
                locale,
                "0ms 同步出现：整组卡片在一瞬间全部闪出，速度快但缺少先后阅读引导。",
                "0ms simultaneous: all cards pop in together—fast, with no sequential reading rhythm.",
              )
            : mode === 1
              ? t(
                  locale,
                  "55ms 克制交错：相邻卡片接力出现，所有起点都落在 300ms 封顶红线内；切到 8 张卡片可看“首屏封顶”如何避免尾部久等。",
                  "55ms balanced stagger: neighbors overlap inside the 300ms cap line; switch to 8 cards to see how capping prevents slow trailing items.",
                )
              : t(
                  locale,
                  "220ms 延迟过长：多张卡片起点越过 300ms 封顶红线，尾部要等超过 1 秒才显现，用户会误以为内容没加载出来。",
                  "220ms overlong step: starts spill far past the 300ms cap line, leaving trailing cards blank long enough to feel stuck.",
                )}
      </p>
    </VisualStage>
  );
}

/* ---- 2. Micro-interaction (微交互) ---- */

export function MicroInteractionVisual({ locale }: { locale: Locale }) {
  const [pacing, setPacing] = useState(0); // 0: crisp 180ms, 1: silent, 2: sluggish 900ms blocking
  const [reduced, setReduced] = useState(false);

  const [copied, setCopied] = useState(false);
  const [copyCount, setCopyCount] = useState(0);
  const [copyBusy, setCopyBusy] = useState(false);
  const [copyTick, setCopyTick] = useState(0);

  const [liked, setLiked] = useState(false);
  const [likePulse, setLikePulse] = useState(0);
  const [likeBusy, setLikeBusy] = useState(false);

  const [codeValue, setCodeValue] = useState("");
  const [codeState, setCodeState] = useState<"idle" | "error" | "ok">("idle");
  const [shakeTick, setShakeTick] = useState(0);
  const [submitBusy, setSubmitBusy] = useState(false);

  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const schedule = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  const handleCopy = () => {
    if (copyBusy) return;
    setCopyCount((n) => n + 1);
    if (pacing === 1) return;
    setCopied(true);
    setCopyTick((n) => n + 1);
    if (pacing === 2) {
      setCopyBusy(true);
      schedule(() => {
        setCopyBusy(false);
        setCopied(false);
      }, 950);
    } else {
      schedule(() => setCopied(false), 1500);
    }
  };

  const handleLike = () => {
    if (likeBusy) return;
    const nextLiked = !liked;
    setLiked(nextLiked);
    if (pacing === 1) return;
    if (nextLiked) setLikePulse((n) => n + 1);
    if (pacing === 2) {
      setLikeBusy(true);
      schedule(() => setLikeBusy(false), 900);
    }
  };

  const handleSubmit = () => {
    if (submitBusy) return;
    const trimmed = codeValue.trim();
    if (trimmed.length >= 4) {
      if (pacing !== 1) setCodeState("ok");
      return;
    }
    if (pacing === 1) return;
    setCodeState("error");
    setShakeTick((n) => n + 1);
    if (pacing === 2) {
      setSubmitBusy(true);
      schedule(() => setSubmitBusy(false), 900);
    }
  };

  const showBurst = likePulse > 0 && liked && !reduced && pacing === 0;

  return (
    <VisualStage
      label={t(locale, "微交互反馈实验台", "Micro-interaction feedback lab")}
      className="mex-stage"
      onPrevious={() => setPacing((v) => Math.max(0, v - 1))}
      onNext={() => setPacing((v) => Math.min(2, v + 1))}
    >
      <div className="mex-toolbar">
        <SceneControls
          items={[
            t(locale, "克制微交互 (~180ms)", "Crisp (~180ms)"),
            t(locale, "毫无反馈", "Silent"),
            t(locale, "过长阻断 (900ms)", "Sluggish blocking"),
          ]}
          value={pacing}
          onChange={(next) => {
            setPacing(next);
            setCopied(false);
            setCodeState("idle");
            setCopyBusy(false);
            setLikeBusy(false);
            setSubmitBusy(false);
          }}
        />
        <div className="mex-toolbar-actions">
          <button
            type="button"
            className={`mex-toggle-btn${reduced ? " on" : ""}`}
            aria-pressed={reduced}
            onClick={() => setReduced((v) => !v)}
          >
            {reduced
              ? t(locale, "减少动效：开", "Reduced motion: on")
              : t(locale, "减少动效：关", "Reduced motion: off")}
          </button>
        </div>
      </div>

      <div className="mex-canvas">
        <div className="mex-micro-grid">
          {/* 1. Copy Link */}
          <div className="mex-micro-cell">
            <div className="mex-micro-cell-head">
              <h4>{t(locale, "1. 复制链接", "1. Copy link")}</h4>
              <span className="mex-micro-tag">{t(locale, "图标变身", "Icon morph")}</span>
            </div>
            <div className="mex-copy-bar">
              <span className="mex-copy-url">vibe-hub.org/micro</span>
              <button
                key={copyTick}
                type="button"
                className={`mex-micro-btn mex-copy-btn${copied ? " is-copied" : ""}${
                  copied && !reduced && pacing === 0 ? " is-morph" : ""
                }${copyBusy && !reduced ? " is-sluggish" : ""}`}
                disabled={copyBusy}
                onClick={handleCopy}
              >
                <span className="mex-copy-icon" aria-hidden="true">
                  {copied ? (
                    <svg viewBox="0 0 18 18" className="mex-check-svg">
                      <path
                        d="M3.8 9.4 7.3 12.8 14.4 5.4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 18 18">
                      <rect
                        x="6"
                        y="6"
                        width="8.5"
                        height="8.5"
                        rx="2"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      />
                      <path
                        d="M4 11.5V5.2A1.7 1.7 0 0 1 5.7 3.5H12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                </span>
                <span>{copied ? t(locale, "已复制", "Copied") : t(locale, "复制", "Copy")}</span>
              </button>
            </div>
            <p className={`mex-micro-status${copied ? " is-ok" : ""}`}>
              {pacing === 1 && copyCount > 0
                ? t(
                    locale,
                    `已点 ${copyCount} 次，但界面毫无反应`,
                    `Clicked ${copyCount}x, no visible cue`,
                  )
                : copyBusy
                  ? t(locale, "动画未完，按钮被锁住 950ms…", "Locked for 950ms while animating...")
                  : copied
                    ? t(
                        locale,
                        "对勾原地绘入，1.5 秒自动复原",
                        "Checkmark draws inline; auto-resets",
                      )
                    : t(locale, "点复制感受图标切换与按压手感", "Click Copy to test icon morph")}
            </p>
          </div>

          {/* 2. Like / Bookmark */}
          <div className="mex-micro-cell">
            <div className="mex-micro-cell-head">
              <h4>{t(locale, "2. 点赞收藏", "2. Like & Save")}</h4>
              <span className="mex-micro-tag">{t(locale, "弹性粒子", "Burst pop")}</span>
            </div>
            <div className="mex-like-row">
              <div className="mex-like-subject">
                <strong>{t(locale, "动效设计清单", "Motion Checklist")}</strong>
                <span>{t(locale, "设计规范 · 收藏夹", "Design spec")}</span>
              </div>
              <div className="mex-heart-wrap">
                {showBurst && (
                  <span key={`burst-${likePulse}`} className="mex-heart-burst" aria-hidden="true">
                    <i className="p1" />
                    <i className="p2" />
                    <i className="p3" />
                    <i className="p4" />
                    <i className="p5" />
                    <i className="p6" />
                    <span className="mex-heart-ring" />
                  </span>
                )}
                <button
                  key={likePulse}
                  type="button"
                  className={`mex-micro-btn mex-heart-btn${liked && pacing !== 1 ? " is-liked" : ""}${
                    likePulse > 0 && liked && !reduced && pacing === 0 ? " is-pop" : ""
                  }${likePulse > 0 && !reduced && pacing === 2 ? " is-pop-slow" : ""}`}
                  disabled={likeBusy}
                  aria-pressed={liked}
                  onClick={handleLike}
                >
                  <svg viewBox="0 0 20 20" className="mex-heart-svg" aria-hidden="true">
                    <path
                      d="M10 17.1s-6.3-4-7.6-7.6C1.4 6.6 3.2 4 5.9 4c1.6 0 3 .8 4.1 2.2C11.1 4.8 12.5 4 14.1 4c2.7 0 4.5 2.6 3.5 5.5-1.3 3.6-7.6 7.6-7.6 7.6Z"
                      fill={liked && pacing !== 1 ? "currentColor" : "none"}
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="mex-like-num">{liked ? 25 : 24}</span>
                </button>
              </div>
            </div>
            <p className={`mex-micro-status${liked && pacing !== 1 ? " is-ok" : ""}`}>
              {pacing === 1
                ? t(locale, "数字变了但毫无高亮和弹性反馈", "Count shifts with no emphasis")
                : reduced
                  ? t(
                      locale,
                      "保留红心高亮，去掉弹跳与粒子",
                      "Keeps tinted heart, removes particles",
                    )
                  : likeBusy
                    ? t(locale, "拖延 900ms 且锁死下一次点击", "900ms drag blocking next click")
                    : liked
                      ? t(
                          locale,
                          "心形弹性放大 + 放射微粒子，可随时再点取消",
                          "Spring heart pop + radial sparks",
                        )
                      : t(locale, "点红心看弹性缩放与粒子放射", "Click heart for spring & sparks")}
            </p>
          </div>

          {/* 3. Invite Code Validation */}
          <div className="mex-micro-cell">
            <div className="mex-micro-cell-head">
              <h4>{t(locale, "3. 邀请码校验", "3. Invite code")}</h4>
              <button
                type="button"
                className="mex-micro-fill-btn"
                onClick={() => {
                  setCodeValue("VIBE26");
                  setCodeState("idle");
                }}
              >
                {t(locale, "填入示例", "Fill sample")}
              </button>
            </div>
            <div
              key={shakeTick}
              className={`mex-invite-box${codeState === "error" ? " is-error" : ""}${
                codeState === "ok" ? " is-ok" : ""
              }${shakeTick > 0 && codeState === "error" && !reduced && pacing === 0 ? " is-shake" : ""}${
                shakeTick > 0 && codeState === "error" && !reduced && pacing === 2
                  ? " is-shake-slow"
                  : ""
              }`}
            >
              <svg viewBox="0 0 18 18" className="mex-key-svg" aria-hidden="true">
                <circle
                  cx="6.2"
                  cy="9"
                  r="3.2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <path
                  d="M9.4 9h6.2m-2 0v2.3m-2-2.3v1.6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
              <input
                type="text"
                className="mex-micro-input"
                value={codeValue}
                onChange={(event) => {
                  setCodeValue(event.target.value.toUpperCase());
                  if (codeState !== "idle") setCodeState("idle");
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter") handleSubmit();
                }}
                placeholder={t(locale, "留空点校验", "Empty & verify")}
                aria-label={t(locale, "邀请码输入框", "Invite code input")}
              />
              <button
                type="button"
                className="mex-invite-go"
                disabled={submitBusy}
                onClick={handleSubmit}
              >
                {t(locale, "校验", "Verify")}
              </button>
            </div>
            <p
              className={`mex-micro-status${
                codeState === "error" ? " is-error" : codeState === "ok" ? " is-ok" : ""
              }`}
            >
              {codeState === "error"
                ? t(
                    locale,
                    "请输入至少 4 位邀请码（如 VIBE26）",
                    "Enter at least 4 characters (e.g. VIBE26)",
                  )
                : codeState === "ok"
                  ? t(locale, "✓ 邀请码有效，已原地确认", "✓ Code verified inline")
                  : pacing === 1
                    ? t(locale, "点校验没提示，不知道卡在哪", "No cue explaining why it failed")
                    : t(
                        locale,
                        "留空点校验看红框轻抖；填入后验证成功",
                        "Submit empty to shake, or fill sample",
                      )}
            </p>
          </div>
        </div>
      </div>

      <p className="mex-caption">
        {pacing === 0
          ? t(
              locale,
              "克制微交互：原地反馈、短于 250ms、不锁定连续点击；开启减少动效后仍保留清晰的文案与状态切换。",
              "Crisp micro-interactions confirm state inline under 250ms without blocking rapid clicks, and stay clear under reduced motion.",
            )
          : pacing === 1
            ? t(
                locale,
                "毫无反馈：按钮点下去像死了一样，用户只能反复连点确认是否生效。",
                "Silent controls leave users guessing whether the click worked, leading to repeated clicks.",
              )
            : t(
                locale,
                "过长阻断（反例）：把 180ms 反馈拖成 900ms 甚至禁用按钮，会让高频操作明显发黏。",
                "Sluggish blocking (pitfall): stretching feedback to 900ms and locking buttons makes routine actions feel slow.",
              )}
      </p>
    </VisualStage>
  );
}
