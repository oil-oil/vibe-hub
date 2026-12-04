import type { InterfacePreviewKind } from "./anti-ai-flavor-types";

function assertNever(value: never): never {
  throw new Error(`Unhandled interface preview: ${value}`);
}

export function InterfaceEntryPreview({
  className,
  isEn,
  preview,
  variant,
}: {
  className: string;
  isEn: boolean;
  preview: InterfacePreviewKind;
  variant: "bad" | "good";
}) {
  if (preview === "rounded") {
    return (
      <div className={className} aria-hidden="true">
        <div>
          <span>{isEn ? "Project overview" : "项目概览"}</span>
          <i>
            <em>{isEn ? "This week" : "本周进度"}</em>
            <b>{isEn ? "8 tasks done" : "已完成 8 项"}</b>
          </i>
        </div>
      </div>
    );
  }

  if (preview === "divider-everywhere") {
    const rows = isEn
      ? [
          ["Email updates", "On"],
          ["Product news", "Off"],
          ["Weekly summary", "On"],
        ]
      : [
          ["邮件通知", "开启"],
          ["产品更新", "关闭"],
          ["每周摘要", "开启"],
        ];
    return (
      <div className={className} aria-hidden="true">
        <div>
          <strong>{isEn ? "Notifications" : "通知设置"}</strong>
          {rows.map(([label, value]) => (
            <p key={label}>
              <span>{label}</span>
              <b>{value}</b>
            </p>
          ))}
        </div>
      </div>
    );
  }

  if (preview === "left-border-callouts") {
    const items = isEn
      ? [
          ["Scope", "Current project only"],
          ["Sync", "After saving"],
          ["Release", "Friday at 18:00"],
        ]
      : [
          ["影响范围", "仅当前项目"],
          ["同步时间", "保存完成后"],
          ["发布时间", "周五 18:00"],
        ];
    return (
      <div className={className} aria-hidden="true">
        <strong>{isEn ? "Release details" : "发布说明"}</strong>
        <div>
          {items.map(([label, value]) => (
            <p key={label}>
              <b>{label}</b>
              <span>{value}</span>
            </p>
          ))}
        </div>
      </div>
    );
  }

  if (preview === "motion") {
    return (
      <div className={className} aria-hidden="true">
        <span>{isEn ? "Read the update" : "查看本周更新"}</span>
        <i />
        <i />
        <i />
      </div>
    );
  }

  if (preview === "responsive") {
    return (
      <div className={className} aria-hidden="true">
        <div className="aif-phone-bar" />
        <div className="aif-phone-side">
          <i />
          <i />
          <i />
        </div>
        <div className="aif-phone-main">
          <strong>{isEn ? "Orders" : "订单"}</strong>
          <span />
          <span />
          <span />
        </div>
        <b>{isEn ? "Review order" : "查看订单"}</b>
      </div>
    );
  }

  if (preview === "sidebar-copy") {
    const items = isEn
      ? [
          ["Recent notes", "Notes you opened recently"],
          ["Projects", "Organize notes by project"],
          ["Archive", "Notes you no longer need"],
        ]
      : [
          ["最近笔记", "查看你最近打开的笔记"],
          ["项目", "按照项目整理笔记"],
          ["归档", "存放暂时不用的笔记"],
        ];
    return (
      <div className={className} aria-hidden="true">
        <div>
          <strong>{isEn ? "Workspace" : "工作区"}</strong>
          {variant === "bad" ? (
            <p>
              {isEn ? "Manage your knowledge and ideas here." : "在这里管理你的知识、灵感和想法。"}
            </p>
          ) : null}
          <ul>
            {items.map(([label, description], index) => (
              <li key={label} className={index === 0 ? "is-current" : undefined}>
                <b>{label}</b>
                {variant === "bad" ? <span>{description}</span> : null}
              </li>
            ))}
          </ul>
        </div>
        <section>
          <b>{isEn ? "Recent notes" : "最近笔记"}</b>
          <i />
          <i />
          <i />
        </section>
      </div>
    );
  }

  if (preview === "naming-drift") {
    const labels =
      variant === "good"
        ? isEn
          ? ["New note", "New note", "New note"]
          : ["新建笔记", "新建笔记", "新建笔记"]
        : isEn
          ? ["New note", "Add page", "Create document"]
          : ["新建笔记", "添加页面", "创建文档"];
    const locations = isEn ? ["Sidebar", "Empty state", "Dialog"] : ["侧栏", "空状态", "弹窗"];
    return (
      <div className={className} aria-hidden="true">
        {labels.map((label, index) => (
          <div key={locations[index]}>
            <small>{locations[index]}</small>
            <b>{label}</b>
          </div>
        ))}
      </div>
    );
  }

  if (preview === "inert") {
    return (
      <div className={className} aria-hidden="true">
        <div>
          <span>{isEn ? "All" : "全部"}</span>
          <span>{isEn ? "Pending" : "待处理"}</span>
          <span>{isEn ? "Export" : "导出"}</span>
        </div>
        <p>
          {variant === "good"
            ? isEn
              ? "2 pending items"
              : "2 项待处理"
            : isEn
              ? "8 items"
              : "8 项结果"}
        </p>
        <i />
        <i />
        <i />
      </div>
    );
  }

  if (preview === "icon-maze") {
    const actions =
      variant === "good"
        ? isEn
          ? ["Edit", "Share", "Delete"]
          : ["编辑", "分享", "删除"]
        : ["✎", "⧉", "↗", "⌁", "×"];
    return (
      <div className={className} aria-hidden="true">
        <p>{isEn ? "Project actions" : "项目操作"}</p>
        <div>
          {actions.map((action) => (
            <span key={action}>{action}</span>
          ))}
        </div>
      </div>
    );
  }

  return assertNever(preview);
}
