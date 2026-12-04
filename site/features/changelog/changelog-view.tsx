"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { AppLocale } from "../../app-types";
import { getChangelog, type ChangelogDay } from "../../catalog/changelog.ts";
import { entryPath } from "../../routes.ts";

interface ChangelogViewProps {
  readonly locale: AppLocale;
  readonly onOpenTerm: (termId: string) => void;
  readonly onGoHome: () => void;
}

type FilterType = "all" | "terms" | "updates";

interface MonthGroup {
  readonly key: string;
  readonly label: string;
  readonly count: number;
}

function formatDate(dateStr: string, isEn: boolean): string {
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  const [year, month, day] = parts;
  if (isEn) {
    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    const monthIndex = parseInt(month || "1", 10) - 1;
    return `${monthNames[monthIndex]} ${parseInt(day || "1", 10)}, ${year}`;
  }
  return `${year} 年 ${parseInt(month || "1", 10)} 月 ${parseInt(day || "1", 10)} 日`;
}

export function ChangelogView({ locale, onOpenTerm, onGoHome }: ChangelogViewProps) {
  const isEn = locale === "en";
  const changelog = useMemo(() => getChangelog(), []);
  const [filter, setFilter] = useState<FilterType>("all");
  const [expandedDays, setExpandedDays] = useState<Record<string, boolean>>({});
  const [mounted, setMounted] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  const tabsRef = useRef<HTMLDivElement | null>(null);
  const btnRefs = useRef<Record<FilterType, HTMLButtonElement | null>>({
    all: null,
    updates: null,
    terms: null,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const updateIndicator = () => {
      const currentBtn = btnRefs.current[filter];
      if (currentBtn) {
        setIndicatorStyle({
          left: currentBtn.offsetLeft,
          width: currentBtn.offsetWidth,
        });
      }
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [filter, locale]);

  const toggleExpand = (date: string) => {
    setExpandedDays((prev) => ({ ...prev, [date]: !prev[date] }));
  };

  const filteredDays = useMemo(() => {
    return changelog.days.filter((day) => {
      if (filter === "terms") return day.terms.length > 0;
      if (filter === "updates") return day.items.length > 0 || Boolean(day.milestone);
      return true;
    });
  }, [changelog.days, filter]);

  const monthGroups = useMemo<MonthGroup[]>(() => {
    const map = new Map<string, number>();
    for (const day of changelog.days) {
      const key = day.date.slice(0, 7);
      map.set(key, (map.get(key) || 0) + 1);
    }
    const monthNamesEn = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    return Array.from(map.entries()).map(([key, count]) => {
      const [year, month] = key.split("-");
      const mInt = parseInt(month || "1", 10);
      const label = isEn ? `${monthNamesEn[mInt - 1]} ${year}` : `${year} 年 ${mInt} 月`;
      return { key, label, count };
    });
  }, [changelog.days, isEn]);

  const monthAnchorMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const day of filteredDays) {
      const m = day.date.slice(0, 7);
      if (!map[m]) {
        map[m] = day.date;
      }
    }
    return map;
  }, [filteredDays]);

  const scrollToMonth = (monthKey: string) => {
    const el = document.getElementById(`changelog-month-${monthKey}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="changelog-page">
      <div className="changelog-layout">
        {/* Left Sidebar */}
        <aside className="changelog-sidebar">
          <div className="changelog-sidebar-sticky">
            {/* Month Navigation */}
            <div className="changelog-sidebar-section">
              <div className="changelog-sidebar-heading">
                <i className="ti ti-calendar" aria-hidden="true" />
                <span>{isEn ? "Timeline" : "时间定位"}</span>
              </div>
              <nav
                className="changelog-sidebar-nav"
                aria-label={isEn ? "Month Navigation" : "按月份快速定位"}
              >
                {monthGroups.map((month) => (
                  <button
                    key={month.key}
                    type="button"
                    className="changelog-sidebar-link"
                    onClick={() => scrollToMonth(month.key)}
                  >
                    <span>{month.label}</span>
                    <span className="changelog-sidebar-count">{month.count}</span>
                  </button>
                ))}
              </nav>
            </div>

            {/* Sidebar Stats Summary */}
            <div className="changelog-sidebar-stats">
              <div className="changelog-sidebar-stat">
                <span className="changelog-stat-number">{changelog.totalDays}</span>
                <span className="changelog-stat-label">{isEn ? "Milestones" : "次重要迭代"}</span>
              </div>
              <div className="changelog-sidebar-stat">
                <span className="changelog-stat-number">{changelog.totalTermsTracked}</span>
                <span className="changelog-stat-label">
                  {isEn ? "Indexed Terms" : "个收录词汇"}
                </span>
              </div>
              <div className="changelog-sidebar-stat">
                <span className="changelog-stat-number">{changelog.totalUpdatesTracked}+</span>
                <span className="changelog-stat-label">{isEn ? "Highlights" : "项功能改进"}</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="changelog-main">
          {/* Breadcrumb */}
          <nav className="changelog-breadcrumb" aria-label="Breadcrumb">
            <button type="button" className="changelog-breadcrumb-link" onClick={onGoHome}>
              <i className="ti ti-arrow-left" aria-hidden="true" />
              <span>{isEn ? "All entries" : "术语图鉴"}</span>
            </button>
            <span className="changelog-breadcrumb-sep">/</span>
            <span className="changelog-breadcrumb-current">{isEn ? "Changelog" : "更新日志"}</span>
          </nav>

          {/* Page Header */}
          <header className="changelog-header">
            <div className="changelog-header-main">
              <h1 className="changelog-title">{isEn ? "Changelog" : "更新日志"}</h1>
              <p className="changelog-subtitle">
                {isEn
                  ? "See new terms, practice drills, and features to help you learn."
                  : "看看新增了哪些词条、练习和实用功能。"}
              </p>
            </div>

            {/* Silky Sliding Filter Tabs */}
            <div
              className="changelog-filter-group"
              ref={tabsRef}
              role="tablist"
              aria-label="Filter timeline"
            >
              <div
                className="changelog-filter-indicator"
                style={{
                  transform: `translateX(${indicatorStyle.left}px)`,
                  width: `${indicatorStyle.width}px`,
                  opacity: indicatorStyle.width > 0 ? 1 : 0,
                  transition: mounted
                    ? "transform 0.28s cubic-bezier(0.2, 0.8, 0.2, 1), width 0.28s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.15s ease"
                    : "none",
                }}
                aria-hidden="true"
              />
              <button
                ref={(el) => {
                  btnRefs.current.all = el;
                }}
                type="button"
                role="tab"
                aria-selected={filter === "all"}
                className={`changelog-filter-btn${filter === "all" ? " is-active" : ""}`}
                onClick={() => setFilter("all")}
              >
                {isEn ? "All" : "全部"}
              </button>
              <button
                ref={(el) => {
                  btnRefs.current.updates = el;
                }}
                type="button"
                role="tab"
                aria-selected={filter === "updates"}
                className={`changelog-filter-btn${filter === "updates" ? " is-active" : ""}`}
                onClick={() => setFilter("updates")}
              >
                {isEn ? "Updates" : "功能更新"}
              </button>
              <button
                ref={(el) => {
                  btnRefs.current.terms = el;
                }}
                type="button"
                role="tab"
                aria-selected={filter === "terms"}
                className={`changelog-filter-btn${filter === "terms" ? " is-active" : ""}`}
                onClick={() => setFilter("terms")}
              >
                {isEn ? "New Terms" : "新增词汇"}
              </button>
            </div>
          </header>

          {/* Timeline Stream */}
          <section className="changelog-timeline" aria-label="Timeline">
            {filteredDays.map((day) => {
              const monthKey = day.date.slice(0, 7);
              const isMonthFirst = monthAnchorMap[monthKey] === day.date;
              return (
                <TimelineEntry
                  key={day.date}
                  day={day}
                  filter={filter}
                  isEn={isEn}
                  locale={locale}
                  anchorId={isMonthFirst ? `changelog-month-${monthKey}` : undefined}
                  isExpanded={Boolean(expandedDays[day.date])}
                  onToggleExpand={() => toggleExpand(day.date)}
                  onOpenTerm={onOpenTerm}
                />
              );
            })}
          </section>
        </main>
      </div>
    </div>
  );
}

interface TimelineEntryProps {
  readonly day: ChangelogDay;
  readonly filter: FilterType;
  readonly isEn: boolean;
  readonly locale: AppLocale;
  readonly anchorId?: string;
  readonly isExpanded: boolean;
  readonly onToggleExpand: () => void;
  readonly onOpenTerm: (termId: string) => void;
}

function TimelineEntry({
  day,
  filter,
  isEn,
  locale,
  anchorId,
  isExpanded,
  onToggleExpand,
  onOpenTerm,
}: TimelineEntryProps) {
  const showUpdates = filter !== "terms" && (day.items.length > 0 || Boolean(day.milestone));
  const showTerms = filter !== "updates" && day.terms.length > 0;

  const milestoneTitle =
    isEn && day.milestone?.titleEn ? day.milestone.titleEn : day.milestone?.title;
  const milestoneSummary =
    isEn && day.milestone?.summaryEn ? day.milestone.summaryEn : day.milestone?.summary;

  const termLimit = 12;
  const hasMoreTerms = day.terms.length > termLimit;
  const displayedTerms = isExpanded ? day.terms : day.terms.slice(0, termLimit);

  return (
    <article className="changelog-entry" id={anchorId}>
      {/* Date & Track Bullet */}
      <div className="changelog-entry-meta">
        <div className="changelog-track-node" aria-hidden="true" />
        <time className="changelog-entry-date" dateTime={day.date}>
          {formatDate(day.date, isEn)}
        </time>
        {day.milestone?.version && (
          <span className="changelog-version-badge">{day.milestone.version}</span>
        )}
      </div>

      {/* Main Content (Direct, breathable, no heavy outer card container) */}
      <div className="changelog-entry-body">
        {/* Milestone Header (if present) */}
        {milestoneTitle && (
          <header className="changelog-milestone">
            <h2 className="changelog-milestone-title">{milestoneTitle}</h2>
            {milestoneSummary && <p className="changelog-milestone-summary">{milestoneSummary}</p>}
          </header>
        )}

        {/* Human-readable updates list with clean monochrome icons */}
        {showUpdates && day.items.length > 0 && (
          <div className="changelog-group changelog-updates-group">
            <ul className="changelog-items-list">
              {day.items.map((item, idx) => (
                <li key={idx} className="changelog-item">
                  <span className="changelog-item-icon" aria-hidden="true">
                    <i className={`ti ti-${item.icon}`} />
                  </span>
                  <span className="changelog-item-text">{isEn ? item.textEn : item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Newly Added Terms (Interactive Pills) */}
        {showTerms && (
          <div className="changelog-group changelog-terms-group">
            <div className="changelog-terms-heading">
              <span className="changelog-terms-label">
                <i className="ti ti-books" aria-hidden="true" />
                <span>
                  {isEn ? `New Terms (${day.terms.length})` : `收录新词汇（${day.terms.length}）`}
                </span>
              </span>
            </div>

            <div className="changelog-terms-grid">
              {displayedTerms.map((term) => (
                <a
                  key={term.id}
                  className="changelog-term-pill"
                  href={entryPath(term.id, locale)}
                  title={term.tagline}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenTerm(term.id);
                  }}
                >
                  <span className="changelog-term-cn">{term.cn}</span>
                  <span className="changelog-term-en">{term.name}</span>
                  <span className="changelog-term-cat">{term.cat}</span>
                </a>
              ))}
            </div>

            {hasMoreTerms && (
              <button type="button" className="changelog-expand-btn" onClick={onToggleExpand}>
                <i
                  className={`ti ${isExpanded ? "ti-chevron-up" : "ti-chevron-down"}`}
                  aria-hidden="true"
                />
                <span>
                  {isExpanded
                    ? isEn
                      ? "Collapse terms"
                      : "收起部分词条"
                    : isEn
                      ? `Show all ${day.terms.length} terms`
                      : `展开全部 ${day.terms.length} 个词条`}
                </span>
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
