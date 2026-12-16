import type { ReactNode } from "react";
import "./stage.css";
export type Props = { kind: string; locale: "zh" | "en" };
export function Stage({
  children,
  labels,
  index,
  choose,
  extra,
}: {
  children: ReactNode;
  labels: string[];
  index: number;
  choose: (n: number) => void;
  extra?: ReactNode;
}) {
  return (
    <div className="craft">
      <div className="craft-art">{children}</div>
      <div className="craft-actions">
        {labels.map((l, i) => (
          <button type="button" key={l} aria-pressed={index === i} onClick={() => choose(i)}>
            {l}
          </button>
        ))}
        {extra}
      </div>
    </div>
  );
}
