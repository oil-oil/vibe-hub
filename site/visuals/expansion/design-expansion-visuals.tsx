"use client";

import { useState, type ReactNode } from "react";
import type { InteractiveExample } from "../../../src/content/model/types";
import { SceneControls, VisualStage } from "../visual-primitives";
import { VisualLocaleContext, type Locale } from "../visual-localization";

export const DESIGN_EXPANSION_VISUAL_IDS = [
  "style-claymorphism",
  "style-cyberpunk",
  "style-pixel-art",
  "style-retro-os",
] as const;

export type DesignExpansionVisualId = (typeof DESIGN_EXPANSION_VISUAL_IDS)[number];

const DESIGN_ID_SET: ReadonlySet<string> = new Set(DESIGN_EXPANSION_VISUAL_IDS);

function matchDesignVisualId(example: InteractiveExample): DesignExpansionVisualId | null {
  const firstStepId = example.steps[0]?.id ?? "";
  const prefix = firstStepId.split(":")[0] ?? "";
  return DESIGN_ID_SET.has(prefix) ? (prefix as DesignExpansionVisualId) : null;
}

function ClaymorphismVisual({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState(0);
  const [cups, setCups] = useState(5);
  const isEn = locale === "en";
  const modes = isEn
    ? ["Full clay volume", "No inner shadows", "Overused on dense form"]
    : ["完整黏土质感", "去掉双层内阴影", "反例：密集表单全膨胀"];

  const caption =
    mode === 0
      ? isEn
        ? "Large corner radii, a bright top inner shadow, a tinted bottom inner shadow, and a soft colored drop shadow create a soft 3D surface while keeping text sharp."
        : "大圆角加上“顶亮、底暗”双层内阴影和柔和带色外阴影，才能做出软质膨润立体感，同时正文保持高对比度。"
      : mode === 1
        ? isEn
          ? "Removing the dual inner shadows leaves only big rounded corners and a generic drop shadow—the sculpted clay volume disappears immediately."
          : "去掉双层内阴影后，只剩大圆角和普通投影，膨润的黏土质感立刻扁平化。"
        : isEn
          ? "Applying heavy clay inflation to every dense input blurs field boundaries and wastes space. Keep clay surfaces for key highlights and primary actions."
          : "把每个密集输入框都做成厚重膨胀块，会让填写区域拥挤、焦点不清；黏土质感只适合用在主卡片和核心操作上。";

  const pills =
    mode === 0
      ? isEn
        ? ["26px rounded volume", "Dual inner shadows", "Soft tinted drop shadow"]
        : ["大圆角 26px", "顶亮 + 底暗双内阴影", "柔和带色外阴影"]
      : mode === 1
        ? isEn
          ? ["Rounded corners only", "Missing inner sculpt", "Flattens to standard card"]
          : ["仅保留大圆角", "缺少内阴影塑形", "退化为普通卡片"]
        : isEn
          ? ["Every input inflated", "Weak scan hierarchy", "Harder to fill quickly"]
          : ["输入框全部膨胀", "主次层级混乱", "填写效率下降"];

  const step = (delta: number) => setMode((prev) => (prev + delta + modes.length) % modes.length);

  return (
    <VisualStage
      label={isEn ? "Claymorphism surface breakdown" : "黏土拟态质感拆解"}
      onPrevious={() => step(-1)}
      onNext={() => step(1)}
    >
      <div className="de-shell">
        <SceneControls items={modes} value={mode} onChange={setMode} />
        <div className="de-canvas-wrap">
          <div className={`de-clay-card${mode === 1 ? " is-flat" : ""}`}>
            <div className="de-clay-top">
              <b>{isEn ? "Mellow Daily" : "软糖打卡"}</b>
              <span className="de-clay-badge">{isEn ? "7-day streak" : "连续 7 天"}</span>
            </div>
            {mode === 2 ? (
              <div className="de-clay-overuse">
                <div className="de-clay-bloated-input">{isEn ? "Name *" : "姓名 *"}</div>
                <div className="de-clay-bloated-input">{isEn ? "Email *" : "邮箱 *"}</div>
                <div className="de-clay-bloated-input">{isEn ? "Goal (ml)" : "目标饮水量"}</div>
                <div className="de-clay-bloated-input">{isEn ? "Reminder" : "提醒时段"}</div>
              </div>
            ) : (
              <div className="de-clay-grid">
                <div className="de-clay-tile">
                  <small>{isEn ? "HYDRATION" : "今日喝水"}</small>
                  <strong>
                    {cups} / 8 {isEn ? "cups" : "杯"}
                  </strong>
                  <p>
                    {isEn
                      ? "Soft volume draws attention to one cheerful daily goal."
                      : "柔和膨润的表面把注意力引向一个轻松的日常目标。"}
                  </p>
                  <button
                    type="button"
                    className="de-clay-btn"
                    onClick={() => setCups((current) => (current >= 8 ? 1 : current + 1))}
                  >
                    {isEn ? "+1 cup" : "喝完一杯 +1"}
                  </button>
                </div>
                <div className="de-clay-tile is-peach">
                  <small>{isEn ? "REWARD" : "今日奖励"}</small>
                  <strong>{cups >= 8 ? (isEn ? "Unlocked" : "已解锁") : "+15 XP"}</strong>
                  <p>
                    {isEn
                      ? "Pastel fill stays distinct from the light canvas."
                      : "柔和彩色块独立悬浮于浅底，不与背景融成一团。"}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="de-meta-row">
          {pills.map((item) => (
            <span className="de-pill" key={item}>
              {item}
            </span>
          ))}
        </div>
        <p className="de-caption">{caption}</p>
      </div>
    </VisualStage>
  );
}

function CyberpunkVisual({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState(0);
  const [live, setLive] = useState(true);
  const isEn = locale === "en";
  const modes = isEn
    ? ["Controlled neon + HUD", "Overdone text glow", "Compare: Calm Dark UI"]
    : ["受控霓虹 + HUD 骨架", "反例：正文全发光", "对比：冷静深色界面"];

  const caption =
    mode === 0
      ? isEn
        ? "Neon cyan highlights only the chamfered frame and primary CTA, magenta marks live status, and body text stays clean off-white with zero glow."
        : "霓虹青只用来突出斜切边框和主按钮，品红只标记状态，正文坚持用干净浅灰白且不加发光，既有科幻气场又好读。"
      : mode === 1
        ? isEn
          ? "Putting layered cyan and magenta text-shadow on headlines and paragraphs blurs letter edges and causes eye strain within seconds."
          : "给标题和说明正文都叠上多层霓虹外发光，字形边缘会发糊刺眼，读者反而找不到主按钮。"
        : isEn
          ? "Removing chamfered corners, HUD readouts, and neon glow leaves a calm Dark UI—better for daily work tools, but no longer Cyberpunk."
          : "去掉斜切角、HUD 状态条和霓虹强调后，就回到了冷静克制的深色界面——更适合日常工具，但不再是赛博朋克。";

  const step = (delta: number) => setMode((prev) => (prev + delta + modes.length) % modes.length);

  return (
    <VisualStage
      label={isEn ? "Cyberpunk contrast and HUD comparison" : "赛博朋克霓虹边界对照"}
      onPrevious={() => step(-1)}
      onNext={() => step(1)}
    >
      <div className="de-shell">
        <SceneControls items={modes} value={mode} onChange={setMode} />
        <div className="de-canvas-wrap">
          <div
            className={`de-cyber-card${mode === 1 ? " is-glare" : mode === 2 ? " is-calm" : ""}`}
          >
            <div className="de-cyber-hud">
              <b>{mode === 2 ? "NOVA // CONSOLE" : "SECTOR-09 // HUD"}</b>
              <span className="de-cyber-status">
                {live ? (isEn ? "LIVE · ROUND 04" : "直播中 · 第 4 轮") : "SYNC · 00:42"}
              </span>
            </div>
            <div className="de-cyber-panel">
              <h3>{isEn ? "Neon Circuit Finals" : "霓虹巡回赛总决赛"}</h3>
              <p>
                {isEn
                  ? "Sixteen teams enter the arena tonight. Schedule and bracket updates refresh in real time."
                  : "十六支战队今晚进入主舞台，赛程与对阵积分实时刷新，正文保持清晰可读。"}
              </p>
              <div className="de-cyber-actions">
                <button
                  type="button"
                  className="de-cyber-cta"
                  onClick={() => setLive((value) => !value)}
                >
                  {isEn ? "Toggle HUD status" : "切换 HUD 状态"}
                </button>
                <span className="de-cyber-sec">{isEn ? "View bracket" : "查看赛程"}</span>
              </div>
            </div>
          </div>
        </div>
        <p className="de-caption">{caption}</p>
      </div>
    </VisualStage>
  );
}

function PixelArtVisual({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState(0);
  const [hp, setHp] = useState(3);
  const isEn = locale === "en";
  const modes = isEn
    ? ["Consistent pixel grid", "Mixed curves & blur", "Readable body balance"]
    : ["统一像素栅格", "反例：混搭圆角虚影", "长文可读性平衡"];

  const caption =
    mode === 0
      ? isEn
        ? "Square stepped borders, zero-blur offset shadows, segmented bars, and a tight palette all obey the same pixel grid."
        : "直角边框、零模糊硬偏移投影、分格血条和受限调色板共同守住同一套像素栅格，风格一眼成立。"
      : mode === 1
        ? isEn
          ? "Combining retro pixel headings with pill buttons, smooth gradients, and soft blur shadows breaks visual consistency right away."
          : "标题走复古像素，按钮却用胶囊圆角、平滑渐变和模糊阴影，两种渲染语言互相打架，画面立刻违和。"
        : isEn
          ? "Keep pixel borders, buttons, and status bars for framing, while switching multi-line descriptions to a crisp regular typeface."
          : "标题、边框、按钮和进度条保留完整像素语言，较长的说明正文切回清晰常规字体，兼顾复古识别与阅读舒适。";

  const step = (delta: number) => setMode((prev) => (prev + delta + modes.length) % modes.length);

  return (
    <VisualStage
      label={isEn ? "Pixel Art grid consistency sandbox" : "像素复古风栅格一致性示例"}
      onPrevious={() => step(-1)}
      onNext={() => step(1)}
    >
      <div className="de-shell">
        <SceneControls items={modes} value={mode} onChange={setMode} />
        <div className="de-canvas-wrap">
          <div className={`de-pixel-card${mode === 1 ? " is-mixed" : ""}`}>
            <div className="de-pixel-bar">
              <span>{isEn ? "QUEST LOG · LV.04" : "每日任务 · LV.04"}</span>
              <span className="de-pixel-hp" aria-label={`HP ${hp} / 5`}>
                {[1, 2, 3, 4, 5].map((slot) => (
                  <i key={slot} className={slot <= hp ? "" : "empty"} />
                ))}
              </span>
            </div>
            <div className={`de-pixel-quest${mode === 2 ? " is-readable-body" : ""}`}>
              <h3>{isEn ? "Ship the landing page" : "完成项目首页上线"}</h3>
              <p>
                {isEn
                  ? "Check mobile spacing, test all links, and publish the release note before midnight to earn your daily badge."
                  : "检查手机端间距、核对所有链接并在今晚前发布更新说明，即可获得今日像素徽章并推进主线进度。"}
              </p>
              <button
                type="button"
                className="de-pixel-btn"
                onClick={() => setHp((current) => (current >= 5 ? 1 : current + 1))}
              >
                {isEn ? "Complete quest (+1 block)" : "完成任务 (+1 格)"}
              </button>
            </div>
          </div>
        </div>
        <p className="de-caption">{caption}</p>
      </div>
    </VisualStage>
  );
}

function RetroOsVisual({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState(0);
  const [playing, setPlaying] = useState(false);
  const isEn = locale === "en";
  const modes = isEn
    ? ["Classic beveled window", "Pressed bevel invert", "Mobile single-column"]
    : ["经典斜面窗口", "按下态凹陷反转", "手机单列收敛"];

  const pressed = mode === 1 || playing;

  const caption =
    mode === 0
      ? isEn
        ? "Solid title bar, menu strip, system gray surface, and crisp light-top / dark-bottom bevels recreate classic 1990s desktop software with zero blur."
        : "实色标题栏、菜单栏、系统灰面板，加上“上左亮、下右暗”的凹凸斜面边框，不用任何模糊投影就能一眼认出经典桌面窗口。"
      : mode === 1
        ? isEn
          ? "When a classic OS button is pressed, the bevel simply flips—dark on top-left and white on bottom-right—giving immediate tactile feedback."
          : "按下按钮时，只需把边框反转成“上左暗、下右亮”，不用动画滤镜也能做出清晰的凹陷按压反馈。"
        : isEn
          ? "On narrow phone screens, stack desktop windows into a clean vertical column instead of overlapping draggable panes that cover each other."
          : "到了手机窄屏，不要强行模拟重叠拖拽的多窗口，而是收敛成上下排列的单列窗口，同时保留标题栏与斜面识别特征。";

  const step = (delta: number) => setMode((prev) => (prev + delta + modes.length) % modes.length);

  return (
    <VisualStage
      label={isEn ? "Retro OS window anatomy and mobile fallback" : "复古桌面风窗口结构与移动适配"}
      onPrevious={() => step(-1)}
      onNext={() => step(1)}
    >
      <div className="de-shell">
        <SceneControls items={modes} value={mode} onChange={setMode} />
        <div className="de-canvas-wrap">
          <div className="de-retro-card">
            <div className="de-retro-stack">
              <div className="de-retro-win">
                <div className="de-retro-titlebar">
                  <span>{isEn ? "Radio_95.exe — Now Playing" : "电台_95.exe — 正在播放"}</span>
                  <span className="de-retro-controls" aria-hidden="true">
                    <i>_</i>
                    <i>×</i>
                  </span>
                </div>
                <div className="de-retro-menubar">
                  <span>{isEn ? "File" : "文件"}</span>
                  <span>{isEn ? "Channels" : "频道"}</span>
                  <span>{isEn ? "Help" : "帮助"}</span>
                </div>
                <div className="de-retro-body">
                  <div className="de-retro-inset">
                    {pressed
                      ? isEn
                        ? "Playing: Late Night Synth · Track 04 (01:28 / 03:45)"
                        : "正在播放：深夜合成器 · 第 4 首（01:28 / 03:45）"
                      : isEn
                        ? "Ready: Click the beveled button below to inspect the recessed pressed state."
                        : "就绪：点击下方斜面按钮，观察边框从凸起反转为凹陷。"}
                  </div>
                  <div className="de-retro-actions">
                    <button
                      type="button"
                      className={`de-retro-btn${pressed ? " is-pressed" : ""}`}
                      aria-pressed={pressed}
                      onClick={() => setPlaying((value) => !value)}
                    >
                      {pressed
                        ? isEn
                          ? "Playing (Recessed)"
                          : "播放中（凹陷态）"
                        : isEn
                          ? "Play FM-95"
                          : "播放 FM-95"}
                    </button>
                  </div>
                </div>
                <div className="de-retro-statusbar">
                  <span>{isEn ? "Ready · 128 kbps" : "就绪 · 128 kbps"}</span>
                  <span>{mode === 2 ? (isEn ? "Mobile stack" : "单列窗口模式") : "1 window"}</span>
                </div>
              </div>
              {mode === 2 && (
                <div className="de-retro-win">
                  <div className="de-retro-titlebar">
                    <span>{isEn ? "Notes.txt — Stacked below" : "简介.txt — 纵向顺排"}</span>
                    <span className="de-retro-controls" aria-hidden="true">
                      <i>×</i>
                    </span>
                  </div>
                  <div className="de-retro-body">
                    <div className="de-retro-inset">
                      {isEn
                        ? "Secondary windows flow below instead of floating on top of controls."
                        : "次要窗口顺排在下方，不会挡住按钮，也不需要手指在窄屏上拖拽窗口。"}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        <p className="de-caption">{caption}</p>
      </div>
    </VisualStage>
  );
}

export function renderDesignExpansionVisual(
  example: InteractiveExample,
  locale: Locale,
): ReactNode | null {
  const visualId = matchDesignVisualId(example);
  if (!visualId) return null;

  let content: ReactNode = null;
  if (visualId === "style-claymorphism") content = <ClaymorphismVisual locale={locale} />;
  else if (visualId === "style-cyberpunk") content = <CyberpunkVisual locale={locale} />;
  else if (visualId === "style-pixel-art") content = <PixelArtVisual locale={locale} />;
  else if (visualId === "style-retro-os") content = <RetroOsVisual locale={locale} />;

  if (!content) return null;
  return <VisualLocaleContext.Provider value={locale}>{content}</VisualLocaleContext.Provider>;
}
