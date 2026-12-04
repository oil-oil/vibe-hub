"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, KeyboardEvent, MouseEvent } from "react";
import type { AppLocale, CssVariables } from "../../app-types";
import { THEMES } from "../../themes.ts";

export interface NavSearchProps {
  readonly isEn: boolean;
  readonly query: string;
  readonly onSearch: (query: string) => void;
  readonly onClear: () => void;
}

/* 搜索草稿留在子树内，避免每个按键重绘整页卡片网格。 */
export function NavSearch({ isEn, query, onSearch, onClear }: NavSearchProps) {
  const [draft, setDraft] = useState(query || "");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setDraft(query || "");
  }, [query]);

  useEffect(() => {
    const onGlobalKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.isComposing || event.defaultPrevented) return;
      const target = event.target;
      const isEditable =
        target instanceof HTMLElement &&
        (target.matches("input, textarea, select") || target.isContentEditable);
      const isCommandK = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      const isSlash =
        event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey && !isEditable;
      if (!isCommandK && !isSlash) return;
      const input = inputRef.current;
      if (!input || input.offsetParent === null) return;
      event.preventDefault();
      input.focus();
      input.select();
    };
    document.addEventListener("keydown", onGlobalKeyDown);
    return () => document.removeEventListener("keydown", onGlobalKeyDown);
  }, []);

  return (
    <div className="nav-search">
      <div className="search-box">
        <span className="search-icon">⌕</span>
        <input
          ref={inputRef}
          value={draft}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setDraft(e.target.value)}
          onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
            if (e.key === "Enter" && !e.nativeEvent.isComposing) onSearch(draft);
            if (e.key === "Escape") {
              e.stopPropagation();
              inputRef.current?.blur();
            }
          }}
          placeholder={
            isEn
              ? "Search terms: try button, hover, dark mode…"
              : "搜索术语：试试「按钮」「登录弹窗」「返回顶部」…"
          }
          aria-label={isEn ? "Search terms and components" : "搜索组件、技术栈和 AI 术语"}
          aria-keyshortcuts="/ Control+K Meta+K"
        />
        {draft ? (
          <button
            className="search-clear"
            onClick={() => {
              setDraft("");
              onClear();
            }}
            aria-label={isEn ? "Clear search" : "清除搜索"}
          >
            ×
          </button>
        ) : (
          <kbd
            className="search-shortcut"
            aria-hidden="true"
            title={isEn ? "Press / or ⌘K to search" : "按 / 或 ⌘K 聚焦搜索"}
          >
            /
          </kbd>
        )}
      </div>
    </div>
  );
}

export const EN_THEME_NAMES = {
  klein: "Indigo",
  violet: "Violet",
  teal: "Teal",
  amber: "Orange",
  rose: "Rose",
  pink: "Pink",
  yellow: "Gold",
  zinc: "Graphite",
};
export const NAV_PICKER_OPEN_EVENT = "vibehub:nav-picker-open";

type NavPickerKind = "theme" | "language";

function useNavPicker(kind: NavPickerKind, rootClassName: string) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const closeForOtherPicker = (event: Event) => {
      if (!(event instanceof CustomEvent) || event.detail !== kind) setOpen(false);
    };
    document.addEventListener(NAV_PICKER_OPEN_EVENT, closeForOtherPicker);
    return () => document.removeEventListener(NAV_PICKER_OPEN_EVENT, closeForOtherPicker);
  }, [kind]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: globalThis.PointerEvent) => {
      if (!(event.target instanceof Element) || !event.target.closest(rootClassName)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, rootClassName]);

  const toggleOpen = () => {
    if (!open) {
      document.dispatchEvent(new CustomEvent(NAV_PICKER_OPEN_EVENT, { detail: kind }));
    }
    setOpen((value) => !value);
  };

  return { open, setOpen, toggleOpen, triggerRef };
}

export interface NavThemePickerProps {
  readonly theme: string;
  readonly onPick: (theme: (typeof THEMES)[number]) => void;
  readonly isEn: boolean;
}

export function NavThemePicker({ theme, onPick, isEn }: NavThemePickerProps) {
  const { open, setOpen, toggleOpen, triggerRef } = useNavPicker("theme", ".nav-theme");

  return (
    <div className="nav-theme">
      <button
        ref={triggerRef}
        className="nav-circle"
        title={isEn ? "Theme color" : "主题色"}
        aria-label={isEn ? "Theme color" : "主题色"}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={(e: MouseEvent<HTMLButtonElement>) => {
          e.stopPropagation();
          toggleOpen();
        }}
      />
      {open && (
        <div className="nav-popover right" role="menu" aria-label={isEn ? "Theme color" : "主题色"}>
          {THEMES.map((item) => (
            <button
              key={item.id}
              className={`ts-dot${theme === item.id ? " on" : ""}`}
              style={{ "--c": item.brand } as CssVariables}
              title={isEn ? EN_THEME_NAMES[item.id as keyof typeof EN_THEME_NAMES] : item.name}
              aria-label={isEn ? EN_THEME_NAMES[item.id as keyof typeof EN_THEME_NAMES] : item.name}
              role="menuitemradio"
              aria-checked={theme === item.id}
              onClick={() => {
                onPick(item);
                setOpen(false);
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export interface NavLanguagePickerProps {
  readonly locale: AppLocale;
  readonly onSelect: (locale: AppLocale) => void;
}

export function NavLanguagePicker({ locale, onSelect }: NavLanguagePickerProps) {
  const { open, setOpen, toggleOpen, triggerRef } = useNavPicker("language", ".nav-language");
  const isEn = locale === "en";
  const languages = [
    { id: "zh", label: "中文" },
    { id: "en", label: "English" },
  ];

  return (
    <div className="nav-language">
      <button
        ref={triggerRef}
        className="nav-lang"
        type="button"
        aria-label={isEn ? "Choose language" : "选择语言"}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={(event: MouseEvent<HTMLButtonElement>) => {
          event.stopPropagation();
          toggleOpen();
        }}
      >
        <span>{isEn ? "English" : "中文"}</span>
        <i aria-hidden="true" />
      </button>
      {open && (
        <div
          className="nav-popover nav-language-popover right"
          role="menu"
          aria-label={isEn ? "Choose language" : "选择语言"}
        >
          {languages.map((language) => {
            const selected = language.id === locale;
            const className = `nav-language-option${selected ? " is-selected" : ""}`;
            const content = (
              <>
                <span>{language.label}</span>
                <i aria-hidden="true">{selected ? "✓" : ""}</i>
              </>
            );
            return selected ? (
              <button
                key={language.id}
                className={className}
                type="button"
                role="menuitemradio"
                aria-checked="true"
                onClick={() => setOpen(false)}
              >
                {content}
              </button>
            ) : (
              <button
                key={language.id}
                className={className}
                type="button"
                role="menuitemradio"
                aria-checked="false"
                onClick={() => {
                  setOpen(false);
                  onSelect(language.id as AppLocale);
                }}
              >
                {content}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
