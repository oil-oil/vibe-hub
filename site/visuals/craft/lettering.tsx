import { useState } from "react";
import { Stage, type Props } from "./stage";
export default function Lettering({ kind, locale }: Props) {
  const zh = locale === "zh",
    [n, set] = useState(0),
    [show, mark] = useState(true),
    [weight, slide] = useState(440);
  const choices = (cn: string, en: string) => ({
    labels: (zh ? cn : en).split("|"),
    index: n,
    choose: set,
  });
  const guide = (cn: string, en: string) => (
    <button aria-pressed={show} onClick={() => mark(!show)}>
      {zh ? cn : en}
    </button>
  );
  if (kind === "variable-font")
    return (
      <Stage
        labels={zh ? ["常规", "粗体"] : ["Text", "Display"]}
        index={weight === 440 ? 0 : weight === 780 ? 1 : -1}
        choose={(i) => slide(i ? 780 : 440)}
      >
        <div style={{ width: "100%", textAlign: "center" }}>
          <div
            style={{
              fontSize: "min(23cqw,116px)",
              fontWeight: weight,
              letterSpacing: "-.065em",
              lineHeight: 1.5,
            }}
          >
            Forma
          </div>
          <input
            style={{ width: "min(75%,310px)" }}
            aria-label={zh ? "字重" : "Weight"}
            type="range"
            min="300"
            max="800"
            value={weight}
            onChange={(e) => slide(+e.target.value)}
          />
        </div>
      </Stage>
    );
  if (kind === "baseline-grid")
    return (
      <Stage {...choices("错开|对齐", "Uneven|Aligned")} extra={guide("基线", "Guides")}>
        <svg viewBox="0 0 340 204">
          {[
            zh
              ? ["晨雾", "天刚亮的时候，", "小船驶过河面。", "岸上的人听见了", "第一声汽笛。"]
              : ["Dawn", "A quiet boat", "cuts through", "the mist on", "the river."],
            zh
              ? ["潮声", "潮水卷起细沙，", "又悄悄退去。", "风从对岸吹来，", "树梢轻轻摇晃。"]
              : ["Tide", "The tide turns.", "A light breeze", "rustles the", "willow leaves."],
          ].map((lines, i) => (
            <g key={i}>
              {lines.map((l, j) => (
                <text
                  key={l}
                  x={10 + i * 172}
                  y={34 + j * 35}
                  style={{
                    fontFamily: "Georgia,serif",
                    fontSize: j ? 19 : 29,
                    fontWeight: j ? 400 : 700,
                    transform: "translateY(" + (i && !n ? 6 + j * 3 : 0) + "px)",
                    transition: "transform .3s",
                  }}
                >
                  {l}
                </text>
              ))}
            </g>
          ))}
          {show &&
            [0, 1, 2, 3, 4].map((i) => (
              <path key={i} stroke="var(--ink)" opacity=".6" d={"M0 " + (34 + i * 35) + "h340"} />
            ))}
        </svg>
      </Stage>
    );
  if (kind === "modular-scale")
    return (
      <Stage {...choices("紧凑 1.2×|杂志 1.33×", "UI 1.2×|Print 1.33×")}>
        <div style={{ width: "min(94%,410px)" }}>
          {(zh
            ? ["山海之间", "沿着海岸线向北", "从小镇出发，等一场日落。", "旅行手记　/　六月"]
            : [
                "The coast",
                "Heading north",
                "We set out in time for sunset.",
                "Field notes　/　June",
              ]
          ).map((s, i) => (
            <div
              key={s}
              style={{
                fontSize: 15 * (n ? 1.333 : 1.2) ** (3 - i),
                fontWeight: i < 2 ? 750 : 450,
                lineHeight: 1.65,
                transition: "font-size .32s",
                opacity: i === 3 ? 0.65 : 1,
              }}
            >
              {s}
            </div>
          ))}
        </div>
      </Stage>
    );
  if (kind === "tracking-kerning")
    return (
      <Stage {...choices("默认|微调", "Default|Tuned")} extra={guide("标出 AV", "Show AV")}>
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontSize: 15,
              letterSpacing: n ? ".34em" : "normal",
              transition: "letter-spacing .3s",
            }}
          >
            FIELD NOTES
          </div>
          <div
            style={{
              fontFamily: "Georgia,serif",
              fontKerning: "none",
              fontSize: "min(20cqw,100px)",
              letterSpacing: n ? "-.055em" : "0",
              transition: "letter-spacing .3s",
            }}
          >
            W
            <span style={{ color: show ? "var(--ink)" : "inherit" }}>
              A<span style={{ marginLeft: n ? "-.13em" : 0, transition: "margin .3s" }}>V</span>
            </span>
            E
          </div>
        </div>
      </Stage>
    );
  return (
    <Stage {...choices("开口大|开口小", "Open|Tight")} extra={guide("标注", "Highlight")}>
      <div style={{ width: "min(100%,420px)", textAlign: "center" }}>
        <svg viewBox="0 0 330 146" width="100%" fill="none" stroke="currentColor" strokeWidth="15">
          {[0, 1].map((i) => (
            <g key={i} transform={"translate(" + i * 110 + " 0)"}>
              <path
                d={
                  "M" +
                  (n ? 92 : 84) +
                  " " +
                  (n ? 94 : 108) +
                  " A40 40 0 1 1 " +
                  (i ? (n ? "92 72" : "84 58") : "94 83H15")
                }
              />
              {show && (
                <path
                  stroke="var(--ink)"
                  strokeWidth="5"
                  d={"M99 " + (n ? 75 : 60) + "V" + (n ? 91 : 106)}
                />
              )}
            </g>
          ))}
          <circle cx="276" cy="92" r={n ? 27 : 34} strokeWidth={n ? 28 : 15} />
          <path d="M242 91Q242 26 302 20" />
          {show && (
            <circle cx="276" cy="92" r={n ? 12 : 25} stroke="none" fill="var(--ink)" opacity=".4" />
          )}
        </svg>
        <div style={{ fontSize: 12, fontWeight: n ? 800 : 400 }}>ec6　access　cease　686</div>
      </div>
    </Stage>
  );
}
