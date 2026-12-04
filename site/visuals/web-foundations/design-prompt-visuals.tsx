"use client";

import { useState } from "react";
import { SceneControls, VisualStage } from "../shared-runtime";
import { text, useLocale } from "./shared";

export function ApiKeyVisual() {
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const labels = [
    text(locale, "放对：环境变量", "Right: env var"),
    text(locale, "放错：写进代码", "Wrong: in code"),
    text(locale, "泄露：吊销重发", "Leaked: revoke"),
  ];
  return (
    <VisualStage
      label={text(
        locale,
        "API Key 放在环境变量里还是写在代码里",
        "API key in an environment variable or hardcoded in source",
      )}
      className="wf-stage wf-key-stage"
    >
      <SceneControls items={labels} value={step} onChange={setStep} />
      <div className={`wf-key-demo step-${step}`}>
        {step === 0 ? (
          <>
            <div className="wf-key-row is-ok">
              <small>{text(locale, "部署平台的环境变量", "Env var on the deploy platform")}</small>
              <code>AI_API_KEY = sk-••••3f2k</code>
            </div>
            <div className="wf-key-row is-ok">
              <small>{text(locale, "代码里只引用名字", "Code references the name only")}</small>
              <code>process.env.AI_API_KEY</code>
            </div>
          </>
        ) : null}
        {step === 1 ? (
          <>
            <div className="wf-key-row is-bad">
              <small>{text(locale, "硬编码在源码里", "Hardcoded in source")}</small>
              <code>{"const KEY = 'sk-live-3f2k'"}</code>
            </div>
            <div className="wf-key-row is-bad">
              <small>{text(locale, "跟着代码进了仓库", "Committed to the repo")}</small>
              <code>git log · config.js ✗</code>
            </div>
          </>
        ) : null}
        {step === 2 ? (
          <>
            <div className="wf-key-row is-bad">
              <small>{text(locale, "Key 出现在聊天记录里", "Key spotted in a chat")}</small>
              <code>sk-live-•••• ✗</code>
            </div>
            <div className="wf-key-row is-ok">
              <small>
                {text(locale, "后台吊销旧 Key，创建新的", "Revoke the old key, create a new one")}
              </small>
              <code>
                {text(
                  locale,
                  "吊销 → 重新生成 → 换到环境变量",
                  "Revoke → regenerate → move to env var",
                )}
              </code>
            </div>
          </>
        ) : null}
      </div>
      <div className="wf-crud-result">
        <strong>
          {text(
            locale,
            "Key 是程序的门禁卡，不是给人记的密码",
            "The key is a badge for programs, not a password to memorize",
          )}
        </strong>
        <small>
          {text(
            locale,
            "创建时通常只完整显示一次；泄露第一反应是吊销。",
            "It usually displays fully once at creation; on leak, revoke first.",
          )}
        </small>
      </div>
    </VisualStage>
  );
}

export function PromptVisual() {
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const labels = [
    text(locale, "系统提示词", "System prompt"),
    text(locale, "你的提示词", "Your prompt"),
    text(locale, "AI 的产出", "The output"),
  ];
  return (
    <VisualStage
      label={text(
        locale,
        "一次请求里的两层：开发者预设的和你写的",
        "Two layers in one request: the preset and yours",
      )}
      className="wf-stage wf-prompt-stage"
    >
      <SceneControls items={labels} value={step} onChange={setStep} />
      <div className={`wf-prompt-demo step-${step}`}>
        <div className={`wf-prompt-layer is-system ${step === 0 ? "on" : ""}`}>
          <small>
            {text(
              locale,
              "系统提示词 · 开发者预设，你看不见",
              "System prompt · preset, invisible to you",
            )}
          </small>
          <code>
            {text(
              locale,
              "你是前端实现助手，只改用户指定的文件……",
              "You are a frontend assistant; touch only the files the user names…",
            )}
          </code>
        </div>
        <div className={`wf-prompt-layer is-user ${step === 1 ? "on" : ""}`}>
          <small>
            {text(locale, "你的提示词 · 每一轮你写的", "Your prompt · what you write each turn")}
          </small>
          <b>
            {text(
              locale,
              "做一个报价列表：客户名、金额、日期、状态，先存浏览器本地，按时间倒序。",
              "Build a quote list: client, amount, date, status; store locally; newest first.",
            )}
          </b>
        </div>
        <div className={`wf-prompt-layer is-output ${step === 2 ? "on" : ""}`}>
          <small>
            {text(locale, "产出 · 顺着你的提示词长出来", "Output · grows from your prompt")}
          </small>
          <span>
            {text(
              locale,
              "报价列表：能增删改查，四个字段，倒序 ✓",
              "Quote list: full CRUD, four fields, newest first ✓",
            )}
          </span>
        </div>
      </div>
      <div className="wf-crud-result">
        <strong>
          {text(locale, "结果偏了，先改你写的这一层", "Off-target result? Fix the layer you write")}
        </strong>
        <small>
          {text(
            locale,
            "补上对象、要求、怎样算完成——比换工具快得多。",
            "Add the object, requirements, and done-criteria—far faster than switching tools.",
          )}
        </small>
      </div>
    </VisualStage>
  );
}

export function WireframeVisual() {
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const labels = [
    text(locale, "线框：灰色骨架", "Wireframe: gray skeleton"),
    text(locale, "成品：上完样式", "Finished: styled"),
  ];
  return (
    <VisualStage
      label={text(
        locale,
        "先用灰块排好位置，再上颜色和字体",
        "Arrange positions in gray blocks first, then apply colors and fonts",
      )}
      className="wf-stage wf-wire-stage"
    >
      <SceneControls items={labels} value={step} onChange={setStep} />
      <div className={`wf-wire-page step-${step}`}>
        <div className="wf-wire-head">
          <i />
          <span>
            {step === 0 ? text(locale, "页头（占位）", "Header (placeholder)") : "作品页工具"}
          </span>
          {step === 0 ? <b /> : <b>{text(locale, "功能 示例 FAQ", "Features Examples FAQ")}</b>}
        </div>
        <div className={step === 0 ? "wf-wire-hero" : "wf-wire-hero is-styled"}>
          {step === 0 ? (
            <>
              <span>{text(locale, "一句主标题（占位）", "One headline (placeholder)")}</span>
              <span>{text(locale, "一段说明（占位）", "One paragraph (placeholder)")}</span>
              <b>{text(locale, "主要按钮（占位）", "Main button (placeholder)")}</b>
            </>
          ) : (
            <>
              <b>
                {text(
                  locale,
                  "把散落的项目素材，整理成作品页",
                  "Turn scattered assets into a portfolio page",
                )}
              </b>
              <span>
                {text(locale, "整理背景、过程和结果", "Organize background, process, and results")}
              </span>
              <em>{text(locale, "查看完整示例", "View full example")}</em>
            </>
          )}
        </div>
        <div className="wf-wire-cards">
          {[0, 1, 2].map((i) =>
            step === 0 ? (
              <i key={i} />
            ) : (
              <div key={i}>
                <b>
                  {
                    [
                      text(locale, "整理背景", "Organize"),
                      text(locale, "梳理过程", "Structure"),
                      text(locale, "呈现结果", "Present"),
                    ][i]
                  }
                </b>
                <span>{text(locale, "说明一行", "one line")}</span>
              </div>
            ),
          )}
        </div>
      </div>
      <div className="wf-crud-result">
        <strong>
          {step === 0
            ? text(
                locale,
                "线框阶段只确认位置，改起来只动方框",
                "The wireframe stage confirms positions; changes only move boxes",
              )
            : text(
                locale,
                "位置确认后再上颜色和字体",
                "Colors and fonts come after positions are confirmed",
              )}
        </strong>
        <small>
          {text(
            locale,
            "先骨架后皮肤，返工成本最低。",
            "Skeleton first, skin second—rework costs least.",
          )}
        </small>
      </div>
    </VisualStage>
  );
}

export function ContrastVisual() {
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const labels = [
    text(locale, "对比度不足", "Insufficient"),
    text(locale, "达到 4.5:1", "Meets 4.5:1"),
    text(locale, "深色模式翻车", "Dark-mode fail"),
  ];
  return (
    <VisualStage
      label={text(
        locale,
        "文字和背景的明暗差别，够不够看得清",
        "Is the brightness gap between text and background enough to read?",
      )}
      className="wf-stage wf-contrast-stage"
    >
      <SceneControls items={labels} value={step} onChange={setStep} />
      <div className={`wf-contrast-demo step-${step}`}>
        <div className="wf-contrast-panel">
          <small>
            {step === 2
              ? text(locale, "深色背景", "Dark background")
              : text(locale, "浅色背景", "Light background")}
          </small>
          <div
            className={`wf-contrast-sample is-${step === 0 ? "low" : step === 1 ? "ok" : "low-dark"}`}
          >
            <b>
              {text(
                locale,
                "整理项目背景、过程和结果，生成可以分享的页面。",
                "Organize project background, process, and results into a shareable page.",
              )}
            </b>
          </div>
          <span className={step === 0 || step === 2 ? "is-bad" : "is-ok"}>
            {step === 0
              ? text(
                  locale,
                  "灰底配浅灰字：眯眼就消失",
                  "Gray on light gray: vanishes when you squint",
                )
              : step === 1
                ? text(locale, "深字同底：轻松读完整段", "Dark text, same bg: reads easily")
                : text(
                    locale,
                    "黑底配原来的灰：低于门槛",
                    "Black bg with the old gray: below the line",
                  )}
          </span>
        </div>
      </div>
      <div className="wf-crud-result">
        <strong>
          {text(
            locale,
            "正文 4.5:1、辅助文字 3:1，用比值说话",
            "Body 4.5:1, secondary 3:1—speak in ratios",
          )}
        </strong>
        <small>
          {text(
            locale,
            "深色模式要单独查，别沿用浅色那档文字色。",
            "Re-check dark mode; don't reuse the light-mode text shade.",
          )}
        </small>
      </div>
    </VisualStage>
  );
}

export function VisualHierarchyVisual() {
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const labels = [
    text(locale, "全部一样大", "All the same size"),
    text(locale, "分了三层", "Three layers"),
  ];
  return (
    <VisualStage
      label={text(
        locale,
        "眯眼看这两个首屏，视线落点在哪",
        "Squint at these two heroes—where does your eye land",
      )}
      className="wf-stage wf-hierarchy-stage"
    >
      <SceneControls items={labels} value={step} onChange={setStep} />
      <div className={`wf-hierarchy-demo step-${step}`}>
        {step === 0 ? (
          <div className="wf-hierarchy-flat">
            <b>{text(locale, "把项目素材整理成作品页", "Turn assets into a portfolio")}</b>
            <b>{text(locale, "整理背景、过程和结果", "Organize background, process, results")}</b>
            <b>{text(locale, "查看完整示例", "View full example")}</b>
            <b>{text(locale, "了解更多", "Learn more")}</b>
          </div>
        ) : (
          <div className="wf-hierarchy-layered">
            <b className="l1">
              {text(
                locale,
                "把散落的项目素材，整理成作品页",
                "Turn scattered assets into a portfolio page",
              )}
            </b>
            <span className="l2">
              {text(
                locale,
                "整理背景、过程和结果，生成可以分享的页面",
                "Organize background, process, and results into a shareable page",
              )}
            </span>
            <div className="l3">
              <em>{text(locale, "查看完整示例", "View full example")}</em>
              <i>{text(locale, "了解更多", "Learn more")}</i>
            </div>
          </div>
        )}
      </div>
      <div className="wf-crud-result">
        <strong>
          {step === 0
            ? text(locale, "四行一样重，眼睛不知道从哪开始", "Four equal weights—nowhere to start")
            : text(
                locale,
                "大小、深浅、底色各管一层，顺序自己浮现",
                "Size, shade, and fill each own a layer—the order emerges",
              )}
        </strong>
        <small>
          {text(
            locale,
            "诊断口诀：眯眼看页面，第一落点对不对。",
            "The test: squint—does the eye land where you want?",
          )}
        </small>
      </div>
    </VisualStage>
  );
}

export function MoodboardVisual() {
  const locale = useLocale();
  return (
    <VisualStage
      label={text(
        locale,
        "开工前的一张板：喜欢的、不喜欢的、主色",
        "One board before starting: likes, dislikes, and the main color",
      )}
      className="wf-stage wf-mood-stage"
    >
      <div className="wf-mood-grid">
        <div className="wf-mood-tile is-ok">
          <i>{text(locale, "参考 1", "Ref 1")}</i>
          <span>{text(locale, "安静 · 大留白", "quiet · airy")}</span>
          <b>✓</b>
        </div>
        <div className="wf-mood-tile is-ok">
          <i>{text(locale, "参考 2", "Ref 2")}</i>
          <span>{text(locale, "纸质感 · 米白", "papery · off-white")}</span>
          <b>✓</b>
        </div>
        <div className="wf-mood-tile is-ok">
          <i>{text(locale, "参考 3", "Ref 3")}</i>
          <span>{text(locale, "细线 · 少即是多", "thin lines · less is more")}</span>
          <b>✓</b>
        </div>
        <div className="wf-mood-tile is-bad">
          <i>{text(locale, "反例", "Avoid")}</i>
          <span>{text(locale, "渐变 · 大圆角", "gradients · big radius")}</span>
          <b>✗</b>
        </div>
        <div className="wf-mood-color">
          <small>{text(locale, "主色", "Main color")}</small>
          <i />
          <span>#1e40d8</span>
        </div>
      </div>
      <div className="wf-crud-result">
        <strong>
          {text(
            locale,
            "图比形容词准：喜欢的定方向，标叉的划边界",
            "Pictures beat adjectives: likes set direction, the ✗ draws the boundary",
          )}
        </strong>
        <small>
          {text(
            locale,
            "发给 AI 时说「学氛围，别照搬布局」。",
            "Tell the AI: 'capture the mood, don\'t copy the layout.'",
          )}
        </small>
      </div>
    </VisualStage>
  );
}

export function AccessibilityVisual() {
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const labels = [
    text(locale, "图片：配文字说明", "Images: alt text"),
    text(locale, "键盘：Tab 能到达", "Keyboard: Tab reaches"),
    text(locale, "对比度：足够", "Contrast: sufficient"),
  ];
  return (
    <VisualStage
      label={text(
        locale,
        "不用鼠标、看不清字的人，也能用你的页面吗",
        "Can people without a mouse or with faint vision still use your page?",
      )}
      className="wf-stage wf-a11y-stage"
    >
      <SceneControls items={labels} value={step} onChange={setStep} />
      <div className={`wf-a11y-demo step-${step}`}>
        {step === 0 ? (
          <>
            <div className="wf-a11y-img">
              <i className="wf-a11y-imgph" aria-hidden="true">
                <span />
                <span />
                <span />
              </i>
              <span>{text(locale, "作品页示例截图", "Portfolio example screenshot")}</span>
            </div>
            <div className="wf-a11y-alt">
              <small>alt</small>
              <code>
                {text(
                  locale,
                  "「作品页示例：项目背景、过程和结果」",
                  "'Portfolio example: project background, process, results'",
                )}
              </code>
            </div>
          </>
        ) : null}
        {step === 1 ? (
          <div className="wf-a11y-tab">
            {[
              text(locale, "功能", "Features"),
              text(locale, "完整示例", "Examples"),
              text(locale, "FAQ", "FAQ"),
            ].map((t, i) => (
              <span key={t} className={i === 1 ? "is-focused" : undefined}>
                {t}
                {i === 1 ? <i>Tab ↹</i> : null}
              </span>
            ))}
            <small>
              {text(
                locale,
                "拔掉鼠标走一遍：每个按钮都能到、焦点看得见",
                "Unplug the mouse: every button reachable, focus visible",
              )}
            </small>
          </div>
        ) : null}
        {step === 2 ? (
          <div className="wf-a11y-contrast">
            <div className="wf-a11y-contrast-row is-bad">
              <span>
                {text(locale, "浅灰底浅灰字 2.1:1 ✗", "light gray on light gray 2.1:1 ✗")}
              </span>
            </div>
            <div className="wf-a11y-contrast-row is-ok">
              <span>{text(locale, "深字同底 7.8:1 ✓", "dark text same bg 7.8:1 ✓")}</span>
            </div>
            <small>
              {text(
                locale,
                "阳光下眯眼的人也靠这条活着",
                "People squinting in sunlight rely on this too",
              )}
            </small>
          </div>
        ) : null}
      </div>
      <div className="wf-crud-result">
        <strong>
          {text(locale, "无障碍做好，普通用户也受益", "Good accessibility benefits everyone")}
        </strong>
        <small>
          {text(
            locale,
            "a11y = a + 11 个字母 + y，AI 回复里常见。",
            "a11y = a + 11 letters + y, common in AI replies.",
          )}
        </small>
      </div>
    </VisualStage>
  );
}
