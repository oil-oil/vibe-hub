import type { MarketingPreviewKind } from "./anti-ai-flavor-types";

function assertNever(value: never): never {
  throw new Error(`Unhandled marketing preview: ${value}`);
}

export function MarketingEntryPreview({
  className,
  isEn,
  preview,
  variant,
}: {
  className: string;
  isEn: boolean;
  preview: MarketingPreviewKind;
  variant: "bad" | "good";
}) {
  if (preview === "centered") {
    if (variant === "good") {
      return (
        <div className={className} aria-hidden="true">
          <div className="aif-product-copy">
            <small>{isEn ? "MEETING NOTES" : "会议纪要"}</small>
            <strong>{isEn ? "Leave with clear next steps" : "散会后，待办已经分好"}</strong>
            <p>
              {isEn
                ? "Upload a recording to get decisions and owners."
                : "上传录音，得到结论、负责人和截止时间。"}
            </p>
            <b>{isEn ? "Upload recording" : "上传录音"}</b>
          </div>
          <div className="aif-product-screen">
            <span />
            <i />
            <i />
            <i />
          </div>
        </div>
      );
    }
    return (
      <div className={className} aria-hidden="true">
        <small>{isEn ? "AI POWERED" : "AI 驱动"}</small>
        <strong>{isEn ? "Build the future." : "重新定义未来"}</strong>
        <p>{isEn ? "Everything your team needs." : "团队需要的一切，都在这里。"}</p>
        <div>
          <i />
          <i />
        </div>
      </div>
    );
  }

  if (preview === "three-cards") {
    return (
      <div className={className} aria-hidden="true">
        {[1, 2, 3].map((item) => (
          <i key={item}>
            <b />
            <span />
            <span />
          </i>
        ))}
      </div>
    );
  }

  if (preview === "glow") {
    return (
      <div className={className} aria-hidden="true">
        <i />
        <strong>
          {variant === "good"
            ? isEn
              ? "Meeting decisions"
              : "会议结论"
            : isEn
              ? "Next-gen platform"
              : "下一代智能平台"}
        </strong>
        <span />
      </div>
    );
  }

  if (preview === "heavy-headline") {
    return (
      <div className={className} aria-hidden="true">
        <strong>
          {isEn ? (
            <>
              Every meeting
              <br />
              moves work forward
            </>
          ) : (
            <>
              让每一次会议
              <br />
              都推动工作向前
            </>
          )}
        </strong>
        <p>
          {isEn
            ? "Turn recordings into decisions and assigned actions."
            : "把录音整理成结论、负责人和待办。"}
        </p>
      </div>
    );
  }

  if (preview === "emoji") {
    const iconItems =
      variant === "good"
        ? [
            ["01", isEn ? "IMPORT" : "导入"],
            ["02", isEn ? "REVIEW" : "检查"],
            ["03", isEn ? "EXPORT" : "导出"],
          ]
        : [
            ["🚀", isEn ? "FAST" : "极速"],
            ["✨", isEn ? "SMART" : "智能"],
            ["🛡️", isEn ? "SAFE" : "安全"],
          ];
    return (
      <div className={className} aria-hidden="true">
        {iconItems.map(([emoji, label]) => (
          <i key={label}>
            <b>{emoji}</b>
            <span>{label}</span>
          </i>
        ))}
      </div>
    );
  }

  return assertNever(preview);
}
