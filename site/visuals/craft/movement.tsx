import { useState } from "react";
import { Stage, type Props } from "./stage";
import "./movement.css";
const actions = {
  "squash-and-stretch": ["刚性|挤压拉伸|落下", "Rigid|Squash|Drop"],
  anticipation: ["直接|先蓄力|发送", "Direct|Wind up|Send"],
  "follow-through": ["同步|跟随|下一张", "Together|Trail|Next"],
  "smear-frame": ["平移|拉伸|切换", "Slide|Smear|Switch"],
  hitstop: ["匀速|顿帧|盖章", "Linear|Hitstop|Stamp"],
} as const;
export default function Movement({ kind, locale }: Props) {
  const [mode, set] = useState(1),
    [run, replay] = useState(0);
  const zh = locale === "zh",
    labels = actions[kind as keyof typeof actions][zh ? 0 : 1].split("|");
  const play = () => replay((v) => v + 1);
  return (
    <Stage
      index={mode}
      choose={(i) => {
        set(i);
        play();
      }}
      labels={labels.slice(0, 2)}
      extra={<button onClick={play}>{labels[2]} ↻</button>}
    >
      <div
        key={run}
        className={
          "craft-motion " + (mode ? "expressive " : "") + (run % 2 ? "outbound" : "inbound")
        }
      >
        {kind === "squash-and-stretch" && (
          <>
            <div className="craft-floor" />
            <div className="craft-orb">
              <i />
            </div>
          </>
        )}
        {kind === "anticipation" && (
          <svg className="craft-plane" viewBox="0 0 100 90">
            <path d="M3 34L97 7 61 86 43 54 83 18 38 48Z" fill="var(--ink)" />
            <path d="M43 54L40 76 52 69Z" fill="currentColor" />
          </svg>
        )}
        {kind === "follow-through" && (
          <div className="craft-note">
            <i>{run % 2 ? "N" : "M"}</i>
            <div>
              <b>{run % 2 ? "Nora" : "Milo"}</b>
              <br />
              {zh
                ? run % 2
                  ? "相册已更新"
                  : "文件已送达"
                : run % 2
                  ? "Album updated"
                  : "File delivered"}
            </div>
            <span>↗</span>
          </div>
        )}
        {kind === "smear-frame" && (
          <div className="craft-tabs">
            <i />
            {["01", "02", "03", "04"].map((s, i) => (
              <span key={s} style={{ fontWeight: i === (run % 2 ? 3 : 0) ? 800 : 400 }}>
                {s}
              </span>
            ))}
          </div>
        )}
        {kind === "hitstop" && (
          <>
            <div className="craft-imprint" />
            <svg className="craft-stamp" viewBox="0 0 120 120">
              <path
                fill="currentColor"
                d="M48 81C48 50 32 49 32 29a28 28 0 0 1 56 0c0 20-16 21-16 52Z"
              />
              <rect x="7" y="73" width="106" height="27" rx="7" fill="currentColor" />
              <rect x="10" y="102" width="100" height="9" rx="2" fill="var(--ink)" />
            </svg>
          </>
        )}
      </div>
    </Stage>
  );
}
