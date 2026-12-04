"use client";

import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "vibehub-oil-book-collapsed-v1";
const READING_URL = "https://book.oiloil.org/?utm_source=vibehub&utm_medium=floating_card";
const COVERS = ["ai-agent-selection-and-proxy", "subagent-workflow", "skill-dev-guide"];

export function OilBookPromo({ isEn }: { readonly isEn: boolean }) {
  const [ready, setReady] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);
  const expandButton = useRef<HTMLButtonElement>(null);
  const moveFocus = useRef(false);

  useEffect(() => {
    try {
      setCollapsed(localStorage.getItem(STORAGE_KEY) === "1");
    } catch {
      // The card remains usable when browser storage is unavailable.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!moveFocus.current) return;
    (collapsed ? expandButton : closeButton).current?.focus({ preventScroll: true });
    moveFocus.current = false;
  }, [collapsed]);

  function toggleCollapsed(value: boolean) {
    moveFocus.current = true;
    setCollapsed(value);
    try {
      localStorage.setItem(STORAGE_KEY, value ? "1" : "0");
    } catch {
      // A storage restriction must not prevent collapsing the card.
    }
  }

  if (!ready) return null;

  return (
    <aside
      className={`oil-book-promo${collapsed ? " is-collapsed" : ""}`}
      aria-label={isEn ? "Discover Oil Book" : "发现 Oil Book"}
    >
      <div
        className="oil-book-promo-card"
        id="oil-book-promo-content"
        inert={collapsed || undefined}
        aria-hidden={collapsed || undefined}
      >
        <button
          className="oil-book-promo-close"
          type="button"
          ref={closeButton}
          onClick={() => toggleCollapsed(true)}
          aria-label={isEn ? "Collapse Oil Book to a bookmark" : "将 Oil Book 收起为书签"}
          title={isEn ? "Collapse to bookmark" : "收起为书签"}
        >
          <svg
            viewBox="0 0 16 16"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />
          </svg>
        </button>

        <div className="oil-book-promo-books" aria-hidden="true">
          {COVERS.map((cover) => (
            <div className="oil-book-promo-book" key={cover}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/assets/oil-book/${cover}.webp`}
                alt=""
                width="720"
                height="960"
                loading="lazy"
                decoding="async"
                fetchPriority="low"
              />
            </div>
          ))}
        </div>

        <div className="oil-book-promo-copy">
          <p className="oil-book-promo-label">
            <span aria-hidden="true">✦</span>
            {isEn ? "OIL BOOK · FIELD GUIDES & MODEL TESTS" : "OIL BOOK · 实战长文与模型实测"}
          </p>
          <h2>{isEn ? "Practical Field Guides for the AI Era" : "AI 时代最好的实战指南"}</h2>
          <p className="oil-book-promo-description">
            {isEn
              ? "Firsthand guides to Agent setup, Skill development, multi-model workflows and independent income."
              : "Agent 配置、Skill 开发、多模型派工与独立变现的一手实战手册。"}
          </p>
          <a
            className="oil-book-promo-cta"
            href={READING_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{isEn ? "Read at book.oiloil.org" : "前往阅读 book.oiloil.org"}</span>
            <span className="oil-book-promo-arrow" aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </div>

      <div
        className="oil-book-promo-bookmark"
        inert={!collapsed || undefined}
        aria-hidden={!collapsed || undefined}
      >
        <a href={READING_URL} target="_blank" rel="noopener noreferrer">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/oil-book/64.png" alt="" width="22" height="22" />
          <span>
            Oil Book{" "}
            <span className="oil-book-promo-bookmark-subtitle">
              · {isEn ? "Field Guides" : "实战指南"}
            </span>
          </span>
        </a>
        <button
          type="button"
          ref={expandButton}
          onClick={() => toggleCollapsed(false)}
          aria-label={isEn ? "Expand Oil Book" : "展开 Oil Book"}
          title={isEn ? "Expand" : "展开"}
          aria-expanded={!collapsed}
          aria-controls="oil-book-promo-content"
        >
          <svg
            viewBox="0 0 16 16"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="m4 10 4-4 4 4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </aside>
  );
}
