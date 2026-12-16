import { useState } from "react";
import { Stage, type Props } from "./stage";
const ink = "var(--ink)",
  muted = "var(--border)";
// Use the same vertical measure on both edges so adjacent ribbons meet exactly.
function ribbon(start: number, middle: number, end: number, width: number) {
  const a = start - width / 2,
    b = middle - width / 2,
    c = end - width / 2;
  return `M17 ${a} C95 ${a} 99 ${b} 180 ${b} S265 ${c} 343 ${c} v${width} C265 ${c + width} 261 ${b + width} 180 ${b + width} S95 ${a + width} 17 ${a + width} Z`;
}
const series = [
  [22, 31, 25, 44, 37, 59, 65],
  [60, 43, 38, 47, 33, 32, 21],
  [34, 18, 27, 31, 54, 41, 50],
  [15, 39, 42, 22, 26, 51, 39],
];
function path(values: number[]) {
  return values
    .map((v, i) => (i ? "L" : "M") + (i * 144) / (values.length - 1) + " " + (74 - v))
    .join(" ");
}
export default function Charts({ kind, locale }: Props) {
  const zh = locale === "zh",
    [n, set] = useState(kind === "sankey-diagram" ? 0 : 1),
    [hover, point] = useState(-1);
  const labels = (cn: string, en: string) => (zh ? cn : en).split("|");
  const controls = {
    index: n,
    choose: (i: number) => {
      set(i);
      point(-1);
    },
  };
  if (kind === "sparkline")
    return (
      <Stage {...controls} labels={labels("7 天|30 天", "7 days|30 days")}>
        <div className="craft-chart">
          {labels("访问|收藏|分享", "Visits|Saves|Shares").map((l, i) => {
            const values = n
              ? Array.from({ length: 30 }, (_, j) =>
                  Math.round(
                    35 + Math.sin(i + j * 0.66) * 11 + Math.sin(j * 2.4) * 6 + (1 - i) * j * 0.55,
                  ),
                )
              : series[i]!;
            return (
              <div key={l} className="craft-row" onPointerLeave={() => point(-1)}>
                <span>{l}</span>
                <strong>{values[hover >= 0 ? hover : values.length - 1]! * 10}</strong>
                <svg
                  viewBox="-5 0 154 80"
                  onPointerMove={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    point(
                      Math.max(
                        0,
                        Math.min(
                          values.length - 1,
                          Math.round(((e.clientX - r.left) / r.width) * (values.length - 1)),
                        ),
                      ),
                    );
                  }}
                >
                  <path d={path(values)} stroke={ink} strokeWidth="3" fill="none" />
                  <circle
                    cx={hover < 0 ? 144 : (hover * 144) / (values.length - 1)}
                    cy={74 - values[hover < 0 ? values.length - 1 : hover]!}
                    r="5"
                    fill={ink}
                  />
                </svg>
              </div>
            );
          })}
        </div>
      </Stage>
    );
  if (kind === "heatmap") {
    const slots = Array.from({ length: 42 }, (_, i) =>
      Math.round(
        6 +
          12 * Math.sin(i * 4) ** 2 +
          (i % 7 >= 5 === Boolean(n) ? 68 : 9) *
            Math.exp(-((Math.floor(i / 7) - (n ? 3 : 2)) ** 2) / 2),
      ),
    );
    const k = hover < 0 ? slots.indexOf(Math.max(...slots)) : hover;
    const days = labels("一|二|三|四|五|六|日", "Mo|Tu|We|Th|Fr|Sa|Su");
    return (
      <Stage {...controls} labels={labels("工作日高峰|周末高峰", "Weekday peak|Weekend peak")}>
        <div className="craft-chart">
          <div className="craft-heat">
            {days.map((d) => (
              <span key={d}>{d}</span>
            ))}
            {slots.map((v, i) => (
              <i
                key={i}
                style={{ opacity: v / 90 }}
                onPointerEnter={() => point(i)}
                onPointerDown={() => point(i)}
              />
            ))}
          </div>
          <output>
            {zh ? "周" : ""}
            {days[k % 7]} · {Math.floor(k / 7) * 4}:00 – {Math.floor(k / 7) * 4 + 4}:00 · {slots[k]}{" "}
            {zh ? "次" : "visits"}
          </output>
        </div>
      </Stage>
    );
  }
  if (kind === "small-multiples")
    return (
      <Stage {...controls} labels={labels("叠在一起|统一标尺", "Overlay|Shared scale")}>
        <svg viewBox="0 0 360 228" onPointerLeave={() => point(-1)}>
          {series.map((values, i) => (
            <g
              key={i}
              transform={
                n
                  ? "translate(" + (16 + (i % 2) * 180) + " " + (28 + Math.floor(i / 2) * 110) + ")"
                  : "translate(21 28) scale(2.2)"
              }
              onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                point(Math.round((6 * (e.clientX - r.left)) / r.width));
              }}
            >
              <rect width="144" height="74" fill="transparent" />
              <path d="M0 74H144" stroke={muted} />
              <path
                d={path(values)}
                stroke={n ? ink : [ink, "#c27638", "#89979c", "#9576cf"][i]}
                strokeWidth={n ? 3 : 1.6}
                fill="none"
              />
              {n ? (
                <text y="-3">{labels("搜索|推荐|广告|直达", "Search|Referral|Ads|Direct")[i]}</text>
              ) : null}
              {values[hover] !== undefined ? (
                <circle cx={24 * hover} cy={74 - values[hover]} r="5" />
              ) : null}
            </g>
          ))}
        </svg>
      </Stage>
    );
  if (kind === "sankey-diagram") {
    const sources = labels("搜索|广告", "Search|Ads");
    return (
      <Stage {...controls} labels={sources}>
        <svg viewBox="0 0 360 224" onPointerLeave={() => point(-1)}>
          {sources.map((s, i) => (
            <g
              key={s}
              onPointerEnter={() => point(i)}
              onClick={() => set(i)}
              style={{
                cursor: "pointer",
                transition: "opacity .24s",
                opacity: (hover < 0 ? n : hover) === i ? 1 : 0.42,
              }}
            >
              <text x="6" y={i ? 154 : 27}>
                {s} {i ? 40 : 60}
              </text>
              <rect x="8" y={i ? 162 : 36} width="9" height={i ? 40 : 60} />
              {(i
                ? ([
                    [170, 116, 54, 16],
                    [190, 136, 180, 24],
                  ] as const)
                : ([
                    [56, 68, 26, 40],
                    [86, 98, 158, 20],
                  ] as const)
              ).map(([start, mid, end, w]) => (
                <path
                  key={start}
                  d={ribbon(start, mid, end, w)}
                  fill={i ? "#cf8342" : ink}
                  fillOpacity=".8"
                />
              ))}
            </g>
          ))}
          <path d="M180 48v100M347 6v56M347 148v44" stroke="currentColor" strokeWidth="8" />
          <text x="180" y="37" textAnchor="middle">
            {zh ? "访问" : "Visits"} 100
          </text>
          <text x="351" y="102" textAnchor="end">
            {zh ? "购买" : "Buy"} 56
          </text>
          <text x="351" y="216" textAnchor="end">
            {zh ? "离开" : "Exit"} 44
          </text>
        </svg>
      </Stage>
    );
  }
  if (kind === "radial-chart")
    return (
      <Stage {...controls} labels={labels("目标进度|全天节奏", "Goals|24 hours")}>
        <svg viewBox="0 0 320 228">
          {n
            ? Array.from({ length: 24 }, (_, i) => (
                <path
                  data-arc=""
                  onPointerEnter={() => point(i)}
                  onPointerLeave={() => point(-1)}
                  key={i}
                  transform={"rotate(" + i * 15 + " 160 114)"}
                  d={"M160 61v-" + (10 + Math.round(42 * Math.sin(i / 6) ** 4))}
                  stroke={ink}
                  strokeWidth="9"
                  strokeLinecap="round"
                  opacity={0.45 + i / 44}
                >
                  <title>{i + ":00"}</title>
                </path>
              ))
            : [85, 64, 42].map((v, i) => (
                <g key={v} transform="rotate(-90 160 114)" fill="none" strokeWidth="14">
                  <circle cx="160" cy="114" r={97 - i * 22} stroke={muted} />
                  <circle
                    data-arc=""
                    onPointerEnter={() => point(v)}
                    onPointerLeave={() => point(-1)}
                    cx="160"
                    cy="114"
                    r={97 - i * 22}
                    pathLength="100"
                    strokeDasharray={v + " 100"}
                    stroke={ink}
                    opacity={1 - i * 0.21}
                    strokeLinecap="round"
                  >
                    <title>{v + "%"}</title>
                  </circle>
                </g>
              ))}
          <text x="160" y="120" textAnchor="middle">
            {n ? (hover < 0 ? "24 h" : hover + ":00") : (hover < 0 ? 85 : hover) + "%"}
          </text>
        </svg>
      </Stage>
    );
  const semantic = kind === "semantic-color-scale",
    busy = !n && !semantic;
  return (
    <Stage
      {...controls}
      labels={
        semantic
          ? labels("多色|突出异常", "Rainbow|Highlight")
          : labels("装饰繁多|精简", "Cluttered|Clean")
      }
    >
      <svg viewBox="-4 -22 369 250">
        <text x="4" y="-3">
          {zh ? "订单数" : "Orders"}
        </text>
        {busy && (
          <rect
            x="37"
            y="10"
            width="311"
            height="177"
            fill={muted}
            stroke="currentColor"
            strokeWidth="3"
          />
        )}
        {[0, 50, 100].map((v) => (
          <g key={v}>
            <text x="32" textAnchor="end" y={191 - v * 1.5}>
              {v}
            </text>
            <path d={"M38 " + (185 - v * 1.5) + "h309"} stroke={busy ? "currentColor" : muted} />
          </g>
        ))}
        {[24, 39, 29, 45, 56, 46, 51, 98, 63, 49, 67, 59].map((v, i) => (
          <g key={i} transform={"translate(" + (44 + i * 25) + " 185)"}>
            {busy && <path d="M0 0V-175" stroke="currentColor" opacity=".5" />}
            <rect
              y={-v * 1.5}
              width="17"
              height={v * 1.5}
              rx="2"
              fill={!n ? "hsl(" + i * 34 + " 55% 55%)" : i === 7 ? ink : "currentColor"}
              opacity={n && i !== 7 ? 0.35 : 1}
              style={{
                filter: busy ? "drop-shadow(4px -4px 1px #46444488)" : "none",
                transition: "fill .3s",
              }}
            />
            {i === 7 && !!n && (
              <text x="8" y="-157" textAnchor="middle">
                98
              </text>
            )}
            {[0, 7, 11].includes(i) && (
              <text x="9" y="27" textAnchor="middle">
                {zh ? i + 1 + "月" : i === 0 ? "Jan" : i === 7 ? "Aug" : "Dec"}
              </text>
            )}
          </g>
        ))}
      </svg>
    </Stage>
  );
}
