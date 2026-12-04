"use client";

import type { AppLocale, SpecialPage, UiStrings } from "../../app-types";
import { antiAiFlavorPath, changelogPath, practicePath, skillPath, withLocale } from "../../routes";
import { THEMES } from "../../themes.ts";
import { NavColorModeToggle } from "./nav-color-mode-toggle.tsx";
import { NavLanguagePicker, NavSearch, NavThemePicker } from "./nav-controls.tsx";
import { NavGithubLink } from "./nav-github-link.tsx";

interface SiteNavigationProps {
  readonly isEn: boolean;
  readonly locale: AppLocale;
  readonly onBackFromLab: () => void;
  readonly onGoAntiAiFlavorPage: () => void;
  readonly onGoChangelogPage: () => void;
  readonly onGoPracticePage: () => void;
  readonly onGoSkillPage: () => void;
  readonly onGoTermsPage: () => void;
  readonly onClearSearch: () => void;
  readonly onLogoClick: () => void;
  readonly onPrefetchAntiAiFlavor: () => void;
  readonly onPrefetchPractice: () => void;
  readonly onPrefetchSkill: () => void;
  readonly onSearch: (query: string) => void | Promise<void>;
  readonly onSelectLocale: (locale: AppLocale) => void | Promise<void>;
  readonly onThemePick: (theme: (typeof THEMES)[number]) => void;
  readonly query: string;
  readonly specialPage: SpecialPage | null;
  readonly strings: UiStrings;
  readonly theme: string;
}

export function SiteNavigation({
  isEn,
  locale,
  onBackFromLab,
  onGoAntiAiFlavorPage,
  onGoChangelogPage,
  onGoPracticePage,
  onGoSkillPage,
  onGoTermsPage,
  onClearSearch,
  onLogoClick,
  onPrefetchAntiAiFlavor,
  onPrefetchPractice,
  onPrefetchSkill,
  onSearch,
  onSelectLocale,
  onThemePick,
  query,
  specialPage,
  strings,
  theme,
}: SiteNavigationProps) {
  return (
    <nav className="nav">
      <div className="nav-left">
        <a
          className="vh-logo"
          href={withLocale("/", locale)}
          onClick={(event) => {
            event.preventDefault();
            onLogoClick();
          }}
          aria-label="VibeHub"
          data-locale={locale}
        >
          {/* The local 20px brand mark is already shipped at its rendered size. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="vh-logo-mark"
            src="/assets/vh-logo-v4-tight.png"
            alt=""
            width="20"
            height="20"
          />
          <span className="vh-logo-stage" aria-hidden="true">
            <span className="vh-word vh-word-brand">
              Vibe<b>Hub</b>
            </span>
            <span className="vh-word vh-word-tagline">{strings.logoTagline}</span>
          </span>
        </a>
        <div className="nav-primary">
          <a
            className={`nav-primary-item${specialPage ? "" : " is-current"}`}
            href={withLocale("/", locale)}
            aria-current={specialPage ? undefined : "page"}
            onClick={(event) => {
              event.preventDefault();
              onGoTermsPage();
            }}
          >
            {isEn ? "Terms" : "术语"}
          </a>
          <a
            className={`nav-primary-item${specialPage === "practice" ? " is-current" : ""}`}
            href={practicePath(locale)}
            aria-current={specialPage === "practice" ? "page" : undefined}
            onPointerEnter={onPrefetchPractice}
            onFocus={onPrefetchPractice}
            onClick={(event) => {
              event.preventDefault();
              onGoPracticePage();
            }}
          >
            {isEn ? "Practice" : "练习"}
          </a>
          {!isEn ? (
            <a
              className="nav-primary-item"
              href="https://book.oiloil.org/?utm_source=vibehub&utm_medium=topnav"
              target="_blank"
              rel="noopener noreferrer"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="nav-course-icon"
                src="/assets/oil-book/64.png"
                alt=""
                width="18"
                height="18"
              />
              课程
            </a>
          ) : null}
          <a
            className={`nav-primary-item${specialPage === "anti-ai-flavor" ? " is-current" : ""}`}
            href={antiAiFlavorPath(locale)}
            aria-current={specialPage === "anti-ai-flavor" ? "page" : undefined}
            onPointerEnter={onPrefetchAntiAiFlavor}
            onFocus={onPrefetchAntiAiFlavor}
            onClick={(event) => {
              event.preventDefault();
              onGoAntiAiFlavorPage();
            }}
          >
            {isEn ? "AI Slop" : "防止 AI 味儿"}
          </a>
          <a
            className={`nav-primary-item${specialPage === "changelog" ? " is-current" : ""}`}
            href={changelogPath(locale)}
            aria-current={specialPage === "changelog" ? "page" : undefined}
            onClick={(event) => {
              event.preventDefault();
              onGoChangelogPage();
            }}
          >
            {strings.changelogNav}
          </a>
          <a
            className={`nav-skill-link${specialPage === "skill" || specialPage === "lab" ? " is-current" : ""}`}
            href={skillPath(locale)}
            aria-label="Skill"
            aria-current={specialPage === "skill" || specialPage === "lab" ? "page" : undefined}
            onPointerEnter={onPrefetchSkill}
            onFocus={onPrefetchSkill}
            onClick={(event) => {
              event.preventDefault();
              if (specialPage === "lab") onBackFromLab();
              else onGoSkillPage();
            }}
          >
            <i className="ti ti-ai-agent" aria-hidden="true" />
            <span>Skill</span>
          </a>
        </div>
      </div>
      <div className="nav-right">
        <NavSearch isEn={isEn} query={query} onSearch={onSearch} onClear={onClearSearch} />
        <NavGithubLink strings={strings} />
        <NavLanguagePicker locale={locale} onSelect={onSelectLocale} />
        <NavThemePicker theme={theme} onPick={onThemePick} isEn={isEn} />
        <NavColorModeToggle isEn={isEn} />
      </div>
    </nav>
  );
}
