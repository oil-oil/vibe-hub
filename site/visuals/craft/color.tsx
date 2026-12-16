import { useState } from "react";
import { Stage, type Props } from "./stage";
import "./color.css";

const labels = {
  "color-rule-60-30-10": [
    ["失衡 33/33/33", "黄金 60/30/10"],
    ["Equal thirds", "60/30/10"],
  ],
  "monochromatic-accent": [
    ["黑白灰", "信号橙点缀"],
    ["Grayscale", "Signal orange"],
  ],
  "hue-shifting": [
    ["直接加黑", "色相偏移"],
    ["Add black", "Shift hues"],
  ],
  "split-complementary": [
    ["直接互补", "分裂互补"],
    ["Direct", "Split"],
  ],
  "muted-palette": [
    ["高饱和", "低饱和莫兰迪"],
    ["Saturated", "Muted"],
  ],
} satisfies Record<string, [string[], string[]]>;
function Editorial({ on, en }: { on: boolean; en: boolean }) {
  const navy = "#132e42",
    paper = "#fbf4e5",
    coral = "#fc6339";
  return (
    <>
      <rect width="480" height="246" rx="12" fill={paper} />
      <path
        fill={navy}
        d={on ? "M336 0H468Q480 0 480 12V234Q480 246 468 246H336Z" : "M160 0H320V246H160Z"}
      />
      {!on && <path fill={coral} d="M320 0H468Q480 0 480 12V234Q480 246 468 246H320Z" />}
      <g fill={navy}>
        <text x="22" y="38" className="color-small">
          VOL. 08
        </text>
        <text x="20" y="110" className="color-serif">
          Tide
        </text>
        <path d="M22 137H136" stroke={navy} strokeWidth="2" />
      </g>
      <g transform={on ? "translate(408 125)" : "translate(240 125)"} fill={paper}>
        <circle cy="-43" r="42" />
        {Array.from({ length: 7 }, (_, i) => (
          <path
            key={i}
            transform={"translate(0 " + i * 14 + ")"}
            d="M-72 0Q-36 -28 0 0T72 0"
            fill="none"
            stroke={paper}
            strokeWidth="4"
          />
        ))}
      </g>
      <g transform={on ? "translate(20 172)" : "translate(327 172)"}>
        <rect width={on ? 204 : 146} height="56" rx="6" fill={coral} />
        <text x="16" y="36" fill="#161a1e" className="color-small">
          {en ? "Read" : "阅读"} ↗
        </text>
      </g>
      <rect y="266" width="480" height="14" fill={coral} />
      <rect y="266" width={on ? 432 : 320} height="14" fill={navy} />
      <rect y="266" width={on ? 288 : 160} height="14" fill={paper} />
    </>
  );
}
function Receiver({ on }: { on: boolean }) {
  return (
    <>
      <rect x="22" y="30" width="436" height="232" rx="21" fill="#adaca7" />
      <rect x="22" y="25" width="436" height="230" rx="21" fill="#e6e5e0" />
      <g fill="#363634">
        {Array.from({ length: 17 }, (_, i) => (
          <rect key={i} x="52" y={55 + 8 * i} width="164" height="4" rx="2" />
        ))}
      </g>
      <text className="color-small" x="50" y="231" fill="#262622">
        FM / 01
      </text>
      <g transform="translate(345 122)">
        {Array.from({ length: 31 }, (_, i) => (
          <path
            key={i}
            transform={"rotate(" + (i * 9 - 135) + ")"}
            d={i % 5 ? "M0 -70v5" : "M0 -77v12"}
            stroke="#363634"
            strokeWidth="2"
          />
        ))}
        <circle cy="4" r="56" fill="#aaa9a6" />
        <circle r="56" fill="#262625" />
        <circle cy="-3" r="51" fill="#383836" />
        <path d="M20 -23L32 -38" stroke="#fafafa" strokeWidth="4" />
      </g>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={"translate(" + (257 + i * 45) + " 207)"}>
          <rect width="36" height="25" rx="5" fill="#777" />
          <rect width="36" height="22" rx="5" fill={i === 3 && on ? "#fa5000" : "#525250"} />
        </g>
      ))}
    </>
  );
}
function Ramps({ on }: { on: boolean }) {
  const rows = on
    ? [
        ["#ffec56", "#ffd034", "#ffac20", "#f08019", "#cf5321", "#a63432"],
        ["#89ea85", "#42d789", "#08ba91", "#009b95", "#017590", "#164e77"],
      ]
    : [
        ["#ffec56", "#d6c648", "#ad9f3b", "#857a2d", "#5c551f", "#332f11"],
        ["#89ea85", "#73c570", "#5d9f5a", "#477a45", "#315430", "#1b2f1b"],
      ];
  return (
    <>
      {rows.map((row, r) =>
        row.map((fill, i) => (
          <g key={i} transform={"translate(" + i * 80 + " " + (23 + r * 124) + ")"}>
            <rect width="80" height="110" fill={fill} />
            <circle cx="40" cy="55" r="26" fill={row[Math.min(5, i + 1)]} />
          </g>
        )),
      )}
    </>
  );
}
function Poster({ on }: { on: boolean }) {
  const angles: [number, number] | [number, number, number] = on ? [225, 15, 75] : [225, 45];
  const hue = (a: number) => "hsl(" + a + " 84% 54%)";
  const point = (a: number) => [
    118 + 89 * Math.sin((a * Math.PI) / 180),
    140 - 89 * Math.cos((a * Math.PI) / 180),
  ];
  return (
    <>
      {Array.from({ length: 72 }, (_, i) => (
        <path
          key={i}
          transform={"rotate(" + 5 * i + " 118 140)"}
          d="M112 35H124L122 69H114Z"
          fill={hue(i * 5)}
        />
      ))}
      <polygon
        points={angles.map((a) => point(a).join(",")).join(" ")}
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
      {angles.map((a) => (
        <circle
          key={a}
          cx={point(a)[0]}
          cy={point(a)[1]}
          r="11"
          fill={hue(a)}
          stroke="white"
          strokeWidth="5"
        />
      ))}
      <rect x="260" y="4" width="208" height="272" fill={hue(225)} />
      <circle cx="367" cy="113" r="79" fill={hue(angles[1])} />
      {Array.from({ length: 6 }, (_, i) => (
        <path
          key={i}
          transform={"translate(0 " + i * 13 + ")"}
          d="M260 160L468 86V99L260 173Z"
          fill={i % 2 ? hue(225) : hue(angles[2] ?? 45)}
        />
      ))}
      <text x="275" y="253" fill={hue(angles[2] ?? 45)} className="color-serif">
        Sól
      </text>
    </>
  );
}
function Reading({ on, en }: { on: boolean; en: boolean }) {
  const [sage, oat, blue, clay] = on
    ? ["#afbfac", "#f1e6d2", "#b3cad5", "#c58467"]
    : ["#4afa63", "#ffe832", "#40cdff", "#ff5019"];
  return (
    <>
      <rect width="480" height="278" rx="12" fill={oat} />
      <rect x="14" y="14" width="206" height="250" rx="8" fill={blue} />
      <circle cx="107" cy="103" r="59" fill={clay} />
      <path fill={sage} d="M14 150Q90 100 220 226V264H14Z" />
      <path fill="#223531" d="M14 242Q82 177 220 130V264H14Z" />
      <g fill="#252c2b">
        <text x="243" y="66" className="color-small">
          {en ? "FIELD NOTES" : "自然笔记"}
        </text>
        <text x="241" y="145" className="color-heading">
          {en ? "Still hills" : "山间小记"}
        </text>
        <text x="243" y="201" className="color-small">
          {en ? "A morning walk" : "清晨沿山径漫步"}
        </text>
      </g>
      <rect x="243" y="228" width="88" height="7" fill={clay} />
    </>
  );
}
export default function ColorDemo({ kind, locale }: Props) {
  const [index, choose] = useState(1);
  const en = locale === "en";
  const Art = {
    "color-rule-60-30-10": Editorial,
    "monochromatic-accent": Receiver,
    "hue-shifting": Ramps,
    "split-complementary": Poster,
    "muted-palette": Reading,
  }[kind as keyof typeof labels];
  const options = labels[kind as keyof typeof labels][en ? 1 : 0];
  return (
    <Stage labels={options} index={index} choose={choose}>
      <svg className="color-study" viewBox="0 0 480 282" role="img" aria-label={options[index]}>
        <Art on={index === 1} en={en} />
      </svg>
    </Stage>
  );
}
