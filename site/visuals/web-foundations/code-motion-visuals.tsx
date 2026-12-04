"use client";

import { useState } from "react";
import { SceneControls, VisualStage } from "../shared-runtime";
import { text, useLocale } from "./shared";

const REGEX_CASES = [
  { input: "48120", pass: true, why: "整串都是数字", why_en: "the whole string is digits" },
  {
    input: "+86 138",
    pass: false,
    why: "含空格和加号",
    why_en: "it contains a space and a plus sign",
  },
  { input: "abc", pass: false, why: "不是数字", why_en: "it is not digits" },
  {
    input: "",
    pass: false,
    why: "空值：+ 要求至少一个数字",
    why_en: "+ requires at least one digit",
  },
];

export function RegexVisual() {
  const locale = useLocale();
  const [active, setActive] = useState(0);
  return (
    <VisualStage
      label={text(
        locale,
        "一段正则：点几个输入，看通过还是拒绝",
        "One regex: click inputs and see pass or reject",
      )}
      className="wf-stage wf-regex-stage"
    >
      <div className="wf-regex-pattern">
        <small>{text(locale, "校验规则", "Validation rule")}</small>
        <code>/^\d+$/</code>
      </div>
      <div className="wf-regex-cases">
        {REGEX_CASES.map((item, index) => (
          <button
            type="button"
            className={`wf-regex-case${item.pass ? " pass" : " reject"}${index === active ? " on" : ""}`}
            aria-pressed={index === active}
            key={item.input}
            onClick={() => setActive(index)}
          >
            <code>{item.input === "" ? text(locale, "（空）", "(empty)") : item.input}</code>
            <span>{item.pass ? text(locale, "通过", "Pass") : text(locale, "拒绝", "Reject")}</span>
          </button>
        ))}
      </div>
      <p className="wf-regex-verdict">
        {text(locale, "选中：", "Selected: ")}
        <code>
          {REGEX_CASES[active]!.input === ""
            ? text(locale, "（空）", "(empty)")
            : REGEX_CASES[active]!.input}
        </code>
        {text(locale, " → ", " → ")}
        {REGEX_CASES[active]!.pass
          ? text(locale, "通过，因为", "passes because")
          : text(locale, "拒绝，因为", "is rejected because")}
        {locale === "en" ? REGEX_CASES[active]!.why_en : REGEX_CASES[active]!.why}
      </p>
      <p className="wf-stage-note">
        {text(
          locale,
          "本例检查数字文本，不验证手机号；验收要覆盖带空格、字母和空值等应拒绝的输入。",
          "This checks numeric text, not phone validity; acceptance should cover rejects such as spaces, letters, and empty input.",
        )}
      </p>
    </VisualStage>
  );
}

/* ---- 关键帧：指定的状态点与补齐的中间过程 ---- */

export function KeyframeVisual() {
  const locale = useLocale();
  const [mode, setMode] = useState(1);
  return (
    <VisualStage
      label={text(locale, "关键帧指定了哪些状态点", "Which state points the keyframes specify")}
      className="wf-stage wf-kf-stage"
    >
      <SceneControls
        items={[
          text(locale, "过渡：只有两态", "Transition: two states"),
          text(locale, "关键帧：多状态循环", "Keyframes: multi-state loop"),
        ]}
        value={mode}
        onChange={setMode}
      />
      <div className="wf-kf-window">
        <div className={`wf-kf-stage-box${mode === 1 ? " looping" : ""}`}>
          <i className="wf-kf-shape" aria-hidden="true"></i>
          <small>
            {mode === 1
              ? text(locale, "循环播放中", "Looping")
              : text(locale, "状态切换时播放一次", "Plays once on state change")}
          </small>
        </div>
        <div className="wf-kf-code">
          <div className="wf-kf-code-head">
            <b>animation.css</b>
          </div>
          <pre>
            {mode === 1
              ? `@keyframes spin {\n  0%   { rotate: 0deg }\n  50%  { rotate: 180deg }\n  100% { rotate: 360deg }\n}\n.spin { animation: spin 2s; animation-iteration-count: infinite }`
              : `.box {\n  transition: rotate .3s ease\n}\n.box:hover {\n  rotate: 90deg\n}`}
          </pre>
        </div>
      </div>
      <div className="wf-kf-states">
        {mode === 1 ? (
          <>
            <span className="on">{text(locale, "0% · 0 度", "0% · 0 deg")}</span>
            <i aria-hidden="true">{text(locale, "中间值", "in between")}</i>
            <span>{text(locale, "50% · 180 度", "50% · 180 deg")}</span>
            <i aria-hidden="true">{text(locale, "中间值", "in between")}</i>
            <span className="on">{text(locale, "100% · 360 度", "100% · 360 deg")}</span>
          </>
        ) : (
          <>
            <span className="on">{text(locale, "初始 · 0 度", "Start · 0 deg")}</span>
            <i aria-hidden="true">{text(locale, "过渡", "transition")}</i>
            <span className="on">{text(locale, "悬停 · 90 度", "Hover · 90 deg")}</span>
          </>
        )}
      </div>
      <p className="wf-stage-note">
        {mode === 1
          ? text(
              locale,
              "你指定关键帧；浏览器只会为可插值属性计算中间值，其他属性可能直接切换。",
              "You specify the keyframes; the browser interpolates eligible properties, while other properties may switch discretely.",
            )
          : text(
              locale,
              "过渡只有起始和结束两态，由悬停等切换触发，播放一次即停。",
              "A transition has only start and end states, triggered by changes like hover, and stops after one play.",
            )}
      </p>
    </VisualStage>
  );
}

/* ---- 减少动效：系统开关与页面响应 ---- */

export function PrefersReducedMotionVisual() {
  const locale = useLocale();
  const [reduced, setReduced] = useState(false);
  return (
    <VisualStage
      label={text(
        locale,
        "模拟系统偏好，看页面动画怎样响应",
        "Simulate the system preference and see the page respond",
      )}
      className="wf-stage wf-rm-stage"
    >
      <SceneControls
        items={[
          text(locale, "预览：动效偏好未开启", "Preview: reduced motion off"),
          text(locale, "预览：减少动效已开启", "Preview: reduced motion on"),
        ]}
        value={reduced ? 1 : 0}
        onChange={(index) => setReduced(index === 1)}
      />
      <div className="wf-rm-window">
        <div className="wf-rm-page">
          <div className="wf-rm-page-head">
            <i></i>
            <span>example.com</span>
          </div>
          <div className="wf-rm-page-body">
            <div className={`wf-rm-banner${reduced ? "" : " animated"}`}>
              <span>{text(locale, "横幅背景渐变", "Banner background gradient")}</span>
            </div>
            <div className="wf-rm-cards">
              <span className="wf-rm-card">{text(locale, "卡片一", "Card one")}</span>
              <span className="wf-rm-card">{text(locale, "卡片二", "Card two")}</span>
              <span className="wf-rm-card">{text(locale, "卡片三", "Card three")}</span>
            </div>
            <div className="wf-rm-loading">
              <i className={`wf-rm-spinner${reduced ? " still" : ""}`} aria-hidden="true"></i>
              <small>
                {reduced
                  ? text(
                      locale,
                      "加载状态仍清楚（静态提示）",
                      "Loading status stays clear (static cue)",
                    )
                  : text(
                      locale,
                      "加载指示 + 装饰动画都在动",
                      "Loading indicator and decorative motion both running",
                    )}
              </small>
            </div>
          </div>
        </div>
        <div className={`wf-rm-verdict${reduced ? " reduced" : ""}`}>
          <div className="wf-rm-verdict-head">
            <strong>
              {reduced
                ? text(locale, "减少动效：已开启", "Reduce motion: on")
                : text(locale, "减少动效：未开启", "Reduce motion: off")}
            </strong>
          </div>
          <ul>
            <li>
              {reduced
                ? text(locale, "背景渐变装饰：静止", "Decorative gradient: static")
                : text(locale, "背景渐变装饰：缓慢移动", "Decorative gradient: shifting slowly")}
            </li>
            <li>{text(locale, "页面布局：保留", "Page layout: kept")}</li>
            <li>
              {reduced
                ? text(locale, "加载状态：静态提示清楚", "Loading status: clear static cue")
                : text(locale, "加载状态：旋转指示", "Loading status: spinning cue")}
            </li>
          </ul>
        </div>
      </div>
      <p className="wf-stage-note">
        {text(
          locale,
          "这里用控件模拟系统偏好；开启后背景渐变和旋转指示停止，页面仍保留可读的加载状态。",
          "These controls simulate the system preference; with it on, the background gradient and spinner stop while the loading state remains readable.",
        )}
      </p>
    </VisualStage>
  );
}

/* ---- 语义化标签与标题层级：页面大纲 ---- */

const SEMANTIC_SECTIONS = [
  {
    tag: "h1",
    text: "小狸的摄影主页",
    text_en: "Lily's photography page",
    role: "页面主要内容标题",
    role_en: "A main content heading",
  },
  {
    tag: "h2",
    text: "作品集",
    text_en: "Portfolio",
    role: "H1 下的一级小节标题",
    role_en: "A first-level section under the H1",
  },
  {
    tag: "h3",
    text: "城市风景",
    text_en: "City scenes",
    role: "H2 下的子节标题",
    role_en: "A subsection under the H2",
  },
  {
    tag: "h1",
    text: "关于小狸",
    text_en: "About Lily",
    role: "另一组主要内容的标题；HTML 允许多个 H1",
    role_en: "Another main content heading; HTML allows multiple H1s",
  },
];

export function SemanticHtmlVisual() {
  const locale = useLocale();
  const [index, setIndex] = useState(0);
  const current = SEMANTIC_SECTIONS[index]!;
  return (
    <VisualStage
      label={text(
        locale,
        "页面的标题层级：点一段看它是什么标签",
        "A page's heading levels: click a section to see its tag",
      )}
      className="wf-stage wf-sem-stage"
    >
      <div className="wf-sem-window">
        <div className="wf-sem-page">
          <div className="wf-sem-page-head">
            <i></i>
            <span>example.com</span>
          </div>
          <div className="wf-sem-page-body">
            {SEMANTIC_SECTIONS.map((section, sectionIndex) => (
              <button
                type="button"
                className={`wf-sem-block level-${section.tag}${sectionIndex === index ? " on" : ""}`}
                aria-pressed={sectionIndex === index}
                key={`${section.tag}-${section.text}`}
                onClick={() => setIndex(sectionIndex)}
              >
                <span className="wf-sem-tag">{section.tag.toUpperCase()}</span>
                <strong>{text(locale, section.text, section.text_en)}</strong>
              </button>
            ))}
            <div className="wf-sem-para">
              <i className="mk-line" style={{ width: "90%" }}></i>
              <i className="mk-line" style={{ width: "70%" }}></i>
            </div>
          </div>
        </div>
        <div className={`wf-sem-verdict level-${current.tag}`}>
          <div className="wf-sem-verdict-head">
            <span className="wf-sem-tag">{current.tag.toUpperCase()}</span>
            <strong>{text(locale, current.text, current.text_en)}</strong>
          </div>
          <p>{locale === "en" ? current.role_en : current.role}</p>
          <ul>
            <li>
              {text(
                locale,
                "大纲按标签读，不按字号读",
                "The outline is read by tags, not by font size",
              )}
            </li>
            <li>
              {text(
                locale,
                "标题级别表达内容从属；不必要的跳级会让大纲更难读",
                "Heading levels show nesting; unnecessary skips can make the outline harder to follow",
              )}
            </li>
          </ul>
        </div>
      </div>
      <p className="wf-stage-note">
        {text(
          locale,
          "字号最大不等于层级最高：标题标签表达结构，视觉大小只是样式。",
          "Biggest font size does not mean highest level: heading tags express structure, visual size is only styling.",
        )}
      </p>
    </VisualStage>
  );
}
