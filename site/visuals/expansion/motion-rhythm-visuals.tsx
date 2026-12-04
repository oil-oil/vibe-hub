"use client";

import { useEffect, useRef, useState } from "react";
import { SceneControls, VisualStage } from "../shared-runtime";
import type { Locale } from "../shared-runtime";

function t(locale: Locale, zh: string, en: string): string {
  return locale === "en" ? en : zh;
}

/* ---- 1. Stagger (交错入场) ---- */

const STAGGER_ITEMS = [
  { zh: "访问量", en: "Visits", value: "12,480" },
  { zh: "新用户", en: "New users", value: "326" },
  { zh: "转化率", en: "Conversion", value: "4.6%" },
  { zh: "留存率", en: "Retention", value: "68%" },
  { zh: "工单数", en: "Tickets", value: "19" },
  { zh: "响应时长", en: "Latency", value: "140ms" },
  { zh: "活跃团队", en: "Teams", value: "84" },
  { zh: "付费升级", en: "Upgrades", value: "12" },
] as const;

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
  const totalMs = reduced ? 0 : maxDelay + 320;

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
            return (
              <div
                key={item.zh}
                className={`mex-stagger-item${reduced || isCappedItem ? " is-reduced" : ""}${isCappedItem ? " is-capped" : ""}`}
                style={reduced || isCappedItem ? undefined : { animationDelay: `${delay}ms` }}
              >
                <strong>{t(locale, item.zh, item.en)}</strong>
                <span>
                  {isCappedItem ? t(locale, "超出封顶 · 即时", "Capped · 0ms") : `+${delay}ms`}
                </span>
              </div>
            );
          })}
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
                  "55ms 克制交错：相邻卡片接力出现，整组在半秒内收尾；切换 8 张卡片可验证“首屏封顶”怎样避免尾部久等。",
                  "55ms balanced stagger: neighbors overlap in a crisp wave; switch to 8 cards to see how capping prevents slow trailing items.",
                )
              : t(
                  locale,
                  "220ms 延迟过长：尾部卡片要等超过 1 秒才开始显现，用户会误以为内容没加载出来。",
                  "220ms overlong step: trailing cards sit blank for over a second, making the page feel stuck.",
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

  const [liked, setLiked] = useState(false);
  const [likePulse, setLikePulse] = useState(0);
  const [likeBusy, setLikeBusy] = useState(false);

  const [codeValue, setCodeValue] = useState("");
  const [inputErr, setInputErr] = useState(false);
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
    if (pacing === 2) {
      setCopyBusy(true);
      schedule(() => {
        setCopyBusy(false);
        setCopied(false);
      }, 950);
    } else {
      schedule(() => setCopied(false), 1400);
    }
  };

  const handleLike = () => {
    if (likeBusy) return;
    setLiked((v) => !v);
    if (pacing === 1) return;
    setLikePulse((n) => n + 1);
    if (pacing === 2) {
      setLikeBusy(true);
      schedule(() => setLikeBusy(false), 900);
    }
  };

  const handleSubmit = () => {
    if (submitBusy) return;
    if (codeValue.trim().length > 0) {
      setInputErr(false);
      return;
    }
    if (pacing === 1) return;
    setInputErr(true);
    setShakeTick((n) => n + 1);
    if (pacing === 2) {
      setSubmitBusy(true);
      schedule(() => setSubmitBusy(false), 900);
    }
  };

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
            setInputErr(false);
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
          <div className="mex-micro-cell">
            <h4>{t(locale, "1. 复制链接", "1. Copy link")}</h4>
            <button
              type="button"
              className={`mex-micro-btn${copied ? " is-copied" : ""}`}
              disabled={copyBusy}
              onClick={handleCopy}
            >
              {copied ? t(locale, "✓ 已复制", "✓ Copied") : t(locale, "复制链接", "Copy link")}
            </button>
            <p className={`mex-micro-status${copied ? " is-ok" : ""}`}>
              {pacing === 1 && copyCount > 0
                ? t(
                    locale,
                    `已点 ${copyCount} 次，但界面毫无反应`,
                    `Clicked ${copyCount}x, no visible cue`,
                  )
                : copyBusy
                  ? t(locale, "动画未完，按钮被锁住…", "Locked while animating...")
                  : copied
                    ? t(locale, "原地确认，1.4 秒后自动复原", "Confirmed inline; auto-resets")
                    : t(locale, "点一下看原地确认与连点响应", "Click to test inline receipt")}
            </p>
          </div>

          <div className="mex-micro-cell">
            <h4>{t(locale, "2. 收藏点赞", "2. Favorite")}</h4>
            <button
              key={likePulse}
              type="button"
              className={`mex-micro-btn${liked && pacing !== 1 ? " is-liked" : ""}${
                likePulse > 0 && !reduced && pacing === 0 ? " is-pop" : ""
              }${likePulse > 0 && !reduced && pacing === 2 ? " is-pop-slow" : ""}`}
              disabled={likeBusy}
              aria-pressed={liked}
              onClick={handleLike}
            >
              <span>{liked && pacing !== 1 ? "★" : "☆"}</span>
              <span>{liked ? 25 : 24}</span>
            </button>
            <p className="mex-micro-status">
              {pacing === 1
                ? t(locale, "计数变了但没有高亮和手感", "Number shifts with no emphasis")
                : reduced
                  ? t(locale, "保留高亮状态，去掉弹跳缩放", "Keeps state tint, removes bounce")
                  : likeBusy
                    ? t(locale, "拖延 900ms 且阻断下一次点击", "900ms drag blocking next click")
                    : t(locale, "180ms 轻弹，支持随时打断连点", "180ms pop, safely interruptible")}
            </p>
          </div>

          <div className="mex-micro-cell">
            <h4>{t(locale, "3. 空值提交校验", "3. Empty submit check")}</h4>
            <div className="mex-micro-input-row">
              <input
                key={shakeTick}
                type="text"
                className={`mex-micro-input${inputErr ? " is-error" : ""}${
                  shakeTick > 0 && inputErr && !reduced && pacing === 0 ? " is-shake" : ""
                }${shakeTick > 0 && inputErr && !reduced && pacing === 2 ? " is-shake-slow" : ""}`}
                value={codeValue}
                onChange={(event) => {
                  setCodeValue(event.target.value);
                  if (event.target.value.trim()) setInputErr(false);
                }}
                placeholder={t(locale, "留空后点提交", "Leave empty & submit")}
                aria-label={t(locale, "测试输入框", "Test input")}
              />
              <button
                type="button"
                className="mex-action-btn"
                disabled={submitBusy}
                onClick={handleSubmit}
              >
                {t(locale, "提交", "Go")}
              </button>
            </div>
            <p className={`mex-micro-status${inputErr ? " is-error" : ""}`}>
              {inputErr
                ? t(locale, "请先输入邀请码再提交", "Enter a code before submitting")
                : pacing === 1
                  ? t(locale, "点提交没提示，不知道卡在哪", "No cue explaining why it failed")
                  : t(locale, "留空点击提交，观察轻抖和报错", "Submit empty to see cue")}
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

/* ---- 3. CSS pointer-events (指针穿透) ---- */

export function PointerEventsVisual({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState(0); // 0: auto blocking, 1: none pass-through, 2: fake disabled trap
  const [overlayHits, setOverlayHits] = useState(0);
  const [buttonHits, setButtonHits] = useState(0);
  const [overlayFlash, setOverlayFlash] = useState(false);
  const [fakeSubmits, setFakeSubmits] = useState(0);
  const [realSubmits, setRealSubmits] = useState(0);
  const fakeBtnRef = useRef<HTMLButtonElement>(null);
  const flashTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (flashTimerRef.current !== null) window.clearTimeout(flashTimerRef.current);
    };
  }, []);

  const flashOverlay = () => {
    setOverlayHits((n) => n + 1);
    setOverlayFlash(true);
    if (flashTimerRef.current !== null) window.clearTimeout(flashTimerRef.current);
    flashTimerRef.current = window.setTimeout(() => setOverlayFlash(false), 260);
  };

  return (
    <VisualStage
      label={t(locale, "CSS pointer-events 命中测试实验", "CSS pointer-events hit-testing sandbox")}
      className="mex-stage"
      onPrevious={() => setMode((v) => Math.max(0, v - 1))}
      onNext={() => setMode((v) => Math.min(2, v + 1))}
    >
      <div className="mex-toolbar">
        <SceneControls
          items={[
            t(locale, "默认 auto（挡住点击）", "auto (blocks clicks)"),
            t(locale, "穿透 none（放行点击）", "none (pass-through)"),
            t(locale, "假禁用陷阱（键盘仍触发）", "Fake-disabled trap"),
          ]}
          value={mode}
          onChange={setMode}
        />
        <div className="mex-toolbar-actions">
          <button
            type="button"
            className="mex-action-btn"
            onClick={() => {
              setOverlayHits(0);
              setButtonHits(0);
              setFakeSubmits(0);
              setRealSubmits(0);
            }}
          >
            {t(locale, "清零计数", "Reset counts")}
          </button>
        </div>
      </div>

      <div className="mex-canvas">
        {mode !== 2 ? (
          <>
            <div className="mex-pe-sandbox">
              <div className="mex-pe-under">
                <button
                  type="button"
                  className="mex-pe-target"
                  onClick={() => setButtonHits((n) => n + 1)}
                >
                  {t(locale, "点我：播放预告片", "Click me: Play trailer")}
                </button>
                <span className="mex-meta-pill">
                  {t(locale, "下层按钮（真实可点控件）", "Button underneath")}
                </span>
              </div>
              <div
                className={`mex-pe-overlay${mode === 1 ? " is-passthrough" : ""}${
                  overlayFlash ? " is-hit" : ""
                }`}
                onClick={mode === 0 ? flashOverlay : undefined}
                aria-hidden={mode === 1}
              >
                <span>
                  {mode === 0
                    ? t(
                        locale,
                        "上层装饰遮罩 · pointer-events: auto",
                        "Top overlay · pointer-events: auto",
                      )
                    : t(
                        locale,
                        "上层装饰遮罩 · pointer-events: none",
                        "Top overlay · pointer-events: none",
                      )}
                </span>
                <span>
                  {mode === 0
                    ? t(locale, "拦截点击", "Blocks hits")
                    : t(locale, "放行穿透", "Lets hits pass")}
                </span>
              </div>
            </div>

            <div className="mex-pe-counters">
              <span className={`mex-meta-pill${overlayHits > 0 && mode === 0 ? " is-warn" : ""}`}>
                {t(locale, `遮罩截走：${overlayHits} 次`, `Intercepted by overlay: ${overlayHits}`)}
              </span>
              <span className={`mex-meta-pill${buttonHits > 0 ? " is-ok" : ""}`}>
                {t(locale, `按钮命中：${buttonHits} 次`, `Button clicked: ${buttonHits}`)}
              </span>
            </div>
          </>
        ) : (
          <>
            <div className="mex-pe-trap-grid">
              <div className="mex-pe-trap-card">
                <strong>
                  {t(locale, "错误：只加 pointer-events: none", "Wrong: pointer-events: none only")}
                </strong>
                <button
                  ref={fakeBtnRef}
                  type="button"
                  className="mex-pe-fake-btn"
                  onClick={() => setFakeSubmits((n) => n + 1)}
                >
                  {t(locale, "提交订单（假禁用）", "Submit order (fake disabled)")}
                </button>
                <button
                  type="button"
                  className="mex-action-btn"
                  onClick={() => {
                    fakeBtnRef.current?.focus();
                    setFakeSubmits((n) => n + 1);
                  }}
                >
                  {t(locale, "模拟键盘 Tab + 回车", "Simulate Tab + Enter")}
                </button>
                <span className={`mex-meta-pill${fakeSubmits > 0 ? " is-warn" : ""}`}>
                  {t(
                    locale,
                    `被键盘误触发：${fakeSubmits} 次`,
                    `Keyboard triggers: ${fakeSubmits}`,
                  )}
                </span>
              </div>

              <div className="mex-pe-trap-card">
                <strong>
                  {t(locale, "正确：使用原生 disabled 属性", "Right: native disabled attribute")}
                </strong>
                <button
                  type="button"
                  className="mex-pe-real-btn"
                  disabled
                  onClick={() => setRealSubmits((n) => n + 1)}
                >
                  {t(locale, "提交订单（原生禁用）", "Submit order (native disabled)")}
                </button>
                <span className="mex-meta-pill is-ok">
                  {t(
                    locale,
                    `鼠标与键盘均拦截（触发 ${realSubmits} 次）`,
                    `Blocks mouse & keyboard (${realSubmits})`,
                  )}
                </span>
              </div>
            </div>
          </>
        )}
      </div>

      <p className="mex-caption">
        {mode === 0
          ? t(
              locale,
              "点击中间按钮试试：即使遮罩是半透明的，默认 pointer-events: auto 也会把点击截走，按钮计数始终为 0。",
              "Try clicking the button: even though the overlay is translucent, default pointer-events: auto intercepts every click.",
            )
          : mode === 1
            ? t(
                locale,
                "切换为 pointer-events: none 后，再点中间按钮：指针直接穿过遮罩命中下层按钮，悬停与点击恢复正常。",
                "With pointer-events: none on the overlay, clicks pass straight through to the button underneath.",
              )
            : t(
                locale,
                "假禁用陷阱：只靠 pointer-events: none 挡得住鼠标，却挡不住键盘 Tab 聚焦后按回车提交；真正禁用必须用原生 disabled。",
                "Fake-disabled trap: pointer-events: none blocks mouse clicks, but keyboard Tab + Enter still triggers the button; always use native disabled.",
              )}
      </p>
    </VisualStage>
  );
}
