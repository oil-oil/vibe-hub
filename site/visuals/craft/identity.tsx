import { useId, useState } from "react";
import { Stage, type Props } from "./stage";
import "./identity.css";
const cut = "M-30 -9H1V-26L31 0 1 26V9H-30Z";
function Orbit({
  x,
  y,
  size = 100,
  reveal = false,
}: {
  x: number;
  y: number;
  size?: number;
  reveal?: boolean;
}) {
  return (
    <g transform={"translate(" + x + " " + y + ") scale(" + size / 100 + ")"}>
      <path fillRule="evenodd" d={"M0 -50a50 50 0 1 1-.01 0Z " + cut} />
      {reveal && <path d={cut} fill="#ed803f" />}
    </g>
  );
}
export default function Identity({ kind, locale }: Props) {
  const zh = locale === "zh",
    [n, set] = useState(0),
    [shift, toggle] = useState(true),
    [level, tune] = useState(48),
    uid = useId();
  const controls = (cn: string, en: string) => ({
    index: n,
    choose: set,
    labels: (zh ? cn : en).split("|"),
  });
  if (kind === "style-braun")
    return (
      <div className="craft">
        <div className="craft-art">
          <div className="craft-radio">
            <div className="craft-speaker" />
            <div className="craft-dial">
              <b>F M　 /　 01</b>
              <div className="craft-ticks">
                <i style={{ left: level + "%", opacity: n ? 1 : 0.25 }} />
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={level}
                aria-label={zh ? "音量" : "Volume"}
                onChange={(e) => {
                  tune(+e.target.value);
                  set(1);
                }}
              />
              <div className="craft-power">
                <span>−　　+</span>
                <button
                  aria-label={zh ? "电源" : "Power"}
                  aria-pressed={!!n}
                  onClick={() => set(1 - n)}
                >
                  ⏻
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  if (kind === "style-risograph")
    return (
      <Stage
        {...controls("钴蓝与珊瑚|松绿与黄", "Blue / Coral|Pine / Sun")}
        extra={
          <button aria-pressed={shift} onClick={() => toggle(!shift)}>
            {zh ? "错版" : "Offset"}
          </button>
        }
      >
        <svg
          viewBox="0 0 260 300"
          style={{ maxWidth: 260, filter: "drop-shadow(0 8px 9px #30211324)" }}
        >
          <defs>
            <filter id={uid}>
              <feTurbulence
                type="fractalNoise"
                baseFrequency=".64"
                numOctaves="3"
                stitchTiles="stitch"
              />
            </filter>
          </defs>
          <rect x="20" width="220" height="300" fill="#f5e9cd" />
          <g fill={n ? "#135d44" : "#203fbc"}>
            <text x="34" y="57" style={{ fontSize: 58, fontWeight: 800, letterSpacing: -4 }}>
              ECHO
            </text>
            {Array.from({ length: 16 }, (_, i) => (
              <path
                key={i}
                d={"M" + (34 + i * 12) + " 251v-" + (14 + Math.sin(i * 0.27) * 68 + 60) + "h8V251Z"}
              />
            ))}
            <text x="34" y="279" style={{ fontSize: 13, letterSpacing: 2 }}>
              PRINT　/　02　　↗
            </text>
          </g>
          <g
            fill={n ? "#ffca19" : "#fc5545"}
            style={{
              mixBlendMode: "multiply",
              transform: shift ? "translate(8px,-6px)" : "none",
              transition: "transform .3s",
            }}
          >
            <circle cx="130" cy="153" r="86" />
            <rect x="35" y="64" width="188" height="4" />
          </g>
          <rect
            x="20"
            width="220"
            height="300"
            opacity=".32"
            filter={"url(#" + uid + ")"}
            style={{ mixBlendMode: "multiply" }}
          />
        </svg>
      </Stage>
    );
  if (kind === "logo-lockup")
    return (
      <Stage {...controls("横版|竖版|图标", "Header|Cover|Icon")}>
        <svg viewBox="0 0 360 212">
          <rect
            x={[13, 106, 124][n]}
            y={[64, 12, 50][n]}
            width={[334, 148, 112][n]}
            height={[84, 188, 112][n]}
            rx={n === 2 ? 26 : 6}
            fill="var(--bg)"
          />
          <Orbit x={n ? 180 : 62} y={n === 1 ? 85 : 106} size={[50, 78, 72][n]} />
          {n !== 2 && (
            <text
              x={n ? 180 : 100}
              y={n ? 165 : 118}
              textAnchor={n ? "middle" : "start"}
              style={{ fontSize: 36, fontWeight: 800, letterSpacing: -2 }}
            >
              Orbit
            </text>
          )}
          {!n && <path d="M291 101h28m-28 10h28" stroke="currentColor" strokeWidth="3" />}
        </svg>
      </Stage>
    );
  if (kind === "clear-space")
    return (
      <Stage {...controls("太挤|留出净空", "Crowded|Clear space")}>
        <svg viewBox="0 0 360 170">
          <rect y="22" width="360" height="126" rx="8" fill="var(--bg)" />
          <Orbit x={78} y={85} size={66} />
          <rect
            x="16"
            y="23"
            width="124"
            height="124"
            strokeDasharray="4 4"
            stroke="var(--ink)"
            fill="none"
          />
          <text
            x="115"
            y="94"
            style={{
              fontSize: 26,
              fontWeight: 700,
              transform: n ? "translateX(38px)" : "none",
              transition: "transform .35s",
            }}
          >
            {zh ? "合作伙伴" : "Partners"}
          </text>
          <circle cx="323" cy="85" r="14" fill="var(--border)" />
        </svg>
      </Stage>
    );
  if (kind === "monochrome-reversibility")
    return (
      <Stage {...controls("依靠颜色|切出轮廓", "Color only|Cutout")}>
        <svg viewBox="0 0 360 146">
          {["#365ac9", "#292b31", "#edeee8"].map((color, i) => (
            <g key={i} fill={color}>
              <rect x={120 * i} width="120" height="146" fill={i === 2 ? "#292b31" : "#edeee8"} />
              {n ? (
                <Orbit x={60 + i * 120} y={73} size={80} />
              ) : (
                <g transform={"translate(" + (60 + i * 120) + " 73) scale(.8)"}>
                  <circle r="50" />
                  <path d={cut} fill={i ? color : "#ffab54"} />
                </g>
              )}
            </g>
          ))}
        </svg>
      </Stage>
    );
  if (kind === "brand-pattern")
    return (
      <Stage {...controls("发布封面|卡片一角", "Cover|Card accent")}>
        <svg viewBox="0 0 360 230">
          <defs>
            <pattern
              id={uid}
              patternUnits="userSpaceOnUse"
              width="60"
              height="60"
              patternTransform="rotate(-35)"
            >
              <Orbit x={30} y={30} size={56} />
            </pattern>
          </defs>
          <Orbit x={49} y={115} size={76} />
          <rect
            x="116"
            y={n ? 56 : 8}
            width="237"
            height={n ? 118 : 214}
            fill="var(--ink)"
            rx="7"
          />
          <g fill="var(--on-brand)">
            <rect
              x={n ? 262 : 116}
              y={n ? 56 : 8}
              width={n ? 91 : 237}
              height={n ? 118 : 214}
              fill={"url(#" + uid + ")"}
              opacity=".16"
            />
            <text x="132" y={n ? 124 : 188} style={{ fontSize: 33, fontWeight: 800 }}>
              Orbit®
            </text>
          </g>
        </svg>
      </Stage>
    );
  if (kind === "dynamic-identity")
    return (
      <Stage {...controls("静候|思考|完成", "Idle|Thinking|Done")}>
        <svg viewBox="0 0 320 200">
          <circle cx="160" cy="100" r="79" fill="var(--ink)" />
          <g stroke="var(--on-brand)" strokeWidth="13" strokeLinecap="round">
            {[0, 1, 2].map((i) => (
              <path
                key={i}
                d="M0 0v1"
                style={{
                  transform:
                    "translate(" +
                    (132 + i * 28) +
                    "px, " +
                    (n === 2 ? [98, 120, 83][i] : 100) +
                    "px) rotate(" +
                    (n === 2 ? [-45, 37, 37][i] : 0) +
                    "deg) scaleY(" +
                    (n === 1 ? [18, 36, 18][i] : 1) +
                    ")",
                  transition: "transform .4s",
                }}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </g>
          {n === 2 && (
            <path
              d="M132 98l28 22 28-37"
              fill="none"
              stroke="var(--on-brand)"
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="13"
            />
          )}
        </svg>
      </Stage>
    );
  const grid = kind === "logo-construction-grid";
  return (
    <Stage
      {...(grid
        ? controls("标志|制图网格", "Mark|Guides")
        : controls("原图|揭示负空间", "Mark|Reveal arrow"))}
    >
      <svg viewBox="0 0 360 220">
        <Orbit x={180} y={110} size={160} reveal={!grid && !!n} />
        {grid && !!n && (
          <g stroke="var(--ink)" strokeWidth="1" fill="none">
            {Array.from({ length: 11 }, (_, i) => (
              <path
                key={i}
                d={"M" + (100 + i * 16) + " 5v210M57 " + (30 + i * 16) + "h246"}
                opacity=".55"
              />
            ))}
            <circle cx="180" cy="110" r="80" />
            <path d="M122 17L230 110 122 203M60 95.6h240M60 124.4h240" />
          </g>
        )}
      </svg>
    </Stage>
  );
}
