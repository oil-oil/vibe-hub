import { useContext } from "react";
import type { HTMLAttributes, KeyboardEvent, ReactNode } from "react";
import {
  LocalizedVisualContent,
  translateVisualText,
  VISUAL_STAGE_LABELS,
  VisualLocaleContext,
} from "./visual-localization";

export function VisualStage({
  label,
  children,
  onPrevious,
  onNext,
  className = "",
  ...rest
}: {
  label: string;
  children: ReactNode;
  onPrevious?: () => void;
  onNext?: () => void;
  className?: string;
} & Omit<HTMLAttributes<HTMLDivElement>, "className" | "children" | "onKeyDown">) {
  const locale = useContext(VisualLocaleContext);
  const stageLabel = locale === "en" ? VISUAL_STAGE_LABELS[label] || label : label;
  return (
    <div
      className={`concept-stage interactive-demo ${className}`.trim()}
      tabIndex={0}
      aria-label={`${stageLabel}${onNext ? (locale === "en" ? ", use the left and right arrow keys to switch steps" : "，可用左右方向键切换") : ""}`}
      onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        event.stopPropagation();
        if (event.key === "ArrowLeft") onPrevious?.();
        if (event.key === "ArrowRight") onNext?.();
      }}
      {...rest}
    >
      <LocalizedVisualContent>{children}</LocalizedVisualContent>
    </div>
  );
}

export function VisualChoices({
  items,
  index,
  onSelect,
  label,
  className = "",
}: {
  items: readonly string[];
  index: number;
  onSelect: (index: number) => void;
  label: string;
  className?: string;
}) {
  return (
    <div className={`visual-choice-list ${className}`.trim()} role="group" aria-label={label}>
      {items.map((item, itemIndex) => (
        <button
          type="button"
          className={`visual-selectable${itemIndex === index ? " on" : ""}`}
          aria-pressed={itemIndex === index}
          onClick={() => onSelect(itemIndex)}
          key={`${item}-${itemIndex}`}
        >
          <i>{itemIndex + 1}</i>
          <span>{item}</span>
        </button>
      ))}
    </div>
  );
}

export function SceneControls({
  items,
  value,
  onChange,
  label = "切换图解状态",
}: {
  items: readonly string[];
  value: number;
  onChange: (index: number) => void;
  label?: string;
}) {
  const locale = useContext(VisualLocaleContext);
  return (
    <div className="scene-controls" role="group" aria-label={translateVisualText(label, locale)}>
      {items.map((item, index) => (
        <button
          type="button"
          className={value === index ? "on" : ""}
          aria-pressed={value === index}
          onClick={() => onChange(index)}
          key={item}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

export function Editor({
  filename,
  children,
  tone = "",
}: {
  filename: string;
  children: ReactNode;
  tone?: string;
}) {
  return (
    <div className={`real-editor ${tone}`.trim()}>
      <div className="real-editor-head">
        <span></span>
        <span></span>
        <span></span>
        <b>{filename}</b>
      </div>
      <div className="real-code">{children}</div>
    </div>
  );
}

export function CodeLine({
  n,
  active = false,
  error = false,
  children,
}: {
  n: string | number;
  active?: boolean;
  error?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`${active ? "active" : ""}${error ? " error" : ""}`.trim()}>
      <i>{n}</i>
      <code>{children}</code>
    </div>
  );
}

export function BrowserPane({
  url = "localhost:3000",
  children,
  status,
}: {
  url?: string;
  children: ReactNode;
  status?: ReactNode;
}) {
  return (
    <div className="real-browser">
      <div className="real-browser-bar">
        <i></i>
        <i></i>
        <i></i>
        <span>{url}</span>
      </div>
      <div className="real-browser-page">{children}</div>
      {status && (
        <div className="real-browser-status" aria-live="polite">
          {status}
        </div>
      )}
    </div>
  );
}

export function Terminal({ children }: { children: ReactNode }) {
  return (
    <div className="real-terminal">
      <div>
        <i></i>
        <i></i>
        <i></i>
        <b>Terminal</b>
      </div>
      <pre>{children}</pre>
    </div>
  );
}
