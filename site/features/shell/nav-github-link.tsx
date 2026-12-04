"use client";

import { useEffect, useState } from "react";
import type { UiStrings } from "../../app-types";
import { getGithubRepoUrl, getInitialGithubStarCount } from "../../site-config.ts";
import { fetchGithubStarCount, formatStarCount, parseGithubRepoSlug } from "./github-stars.ts";

export interface NavGithubLinkProps {
  readonly strings: Pick<UiStrings, "navGithubAria" | "navGithubStarsAria" | "navOpenSource">;
}

export function NavGithubLink({ strings }: NavGithubLinkProps) {
  const repoUrl = getGithubRepoUrl();
  const repoSlug = parseGithubRepoSlug(repoUrl);
  const [starCount, setStarCount] = useState<number | null>(() => getInitialGithubStarCount());

  useEffect(() => {
    if (!repoSlug) return;
    let active = true;
    const controller = new AbortController();

    void fetchGithubStarCount(repoSlug, { signal: controller.signal }).then((count) => {
      if (!active) return;
      if (typeof count === "number" && count > 0) {
        setStarCount(count);
      }
    });

    return () => {
      active = false;
      controller.abort();
    };
  }, [repoSlug]);

  const formattedStars = starCount !== null && starCount > 0 ? formatStarCount(starCount) : null;
  const ariaLabel = formattedStars
    ? strings.navGithubStarsAria(formattedStars)
    : strings.navGithubAria;

  return (
    <a
      className="nav-github"
      href={repoUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      title={ariaLabel}
      data-has-stars={formattedStars ? "1" : undefined}
    >
      <svg
        className="nav-github-icon"
        viewBox="0 0 16 16"
        width="15"
        height="15"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
      </svg>
      <span className="nav-github-label">{strings.navOpenSource}</span>
      {formattedStars && (
        <span className="nav-github-stars" aria-hidden="true">
          <svg
            className="nav-github-star-icon"
            viewBox="0 0 16 16"
            width="12"
            height="12"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M8 .6a.75.75 0 0 1 .67.42l1.89 3.83 4.23.62a.75.75 0 0 1 .42 1.28l-3.06 2.98.72 4.21a.75.75 0 0 1-1.09.79L8 12.74l-3.78 1.99a.75.75 0 0 1-1.09-.79l.72-4.21L.79 6.75a.75.75 0 0 1 .42-1.28l4.23-.62L7.33 1.02A.75.75 0 0 1 8 .6Z" />
          </svg>
          <span className="nav-github-star-count">{formattedStars}</span>
        </span>
      )}
    </a>
  );
}
