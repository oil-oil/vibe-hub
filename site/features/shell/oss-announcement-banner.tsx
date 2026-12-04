"use client";

import { useEffect, useState } from "react";
import type { UiStrings } from "../../app-types";
import { getGithubRepoUrl, getTermSuggestionUrl } from "../../site-config.ts";
import { OSS_BANNER_STORAGE_KEY } from "./github-stars.ts";

export interface OssAnnouncementBannerProps {
  readonly strings: Pick<
    UiStrings,
    | "ossBannerBadge"
    | "ossBannerContributeCta"
    | "ossBannerDismiss"
    | "ossBannerMessage"
    | "ossBannerRegion"
    | "ossBannerRepoCta"
  >;
}

export function OssAnnouncementBanner({ strings }: OssAnnouncementBannerProps) {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(OSS_BANNER_STORAGE_KEY) === "1") {
        setDismissed(true);
      }
    } catch {
      // Keep the banner interactive when storage is unavailable.
    }

    const onStorage = (event: StorageEvent) => {
      if (event.key !== null && event.key !== OSS_BANNER_STORAGE_KEY) return;
      const isDismissed = event.newValue === "1";
      setDismissed(isDismissed);
      if (isDismissed) document.documentElement.dataset.ossBannerDismissed = "1";
      else delete document.documentElement.dataset.ossBannerDismissed;
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  if (dismissed) return null;

  const repoUrl = getGithubRepoUrl();
  const suggestionUrl = getTermSuggestionUrl();

  function handleDismiss() {
    setDismissed(true);
    document.documentElement.dataset.ossBannerDismissed = "1";
    try {
      localStorage.setItem(OSS_BANNER_STORAGE_KEY, "1");
    } catch {
      // A storage restriction must not prevent dismissing the banner.
    }
  }

  return (
    <aside className="oss-banner" aria-label={strings.ossBannerRegion}>
      <div className="oss-banner-inner">
        <div className="oss-banner-content">
          <span className="oss-banner-badge">
            <svg
              className="oss-banner-badge-icon"
              viewBox="0 0 16 16"
              width="12"
              height="12"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
            </svg>
            <span>{strings.ossBannerBadge}</span>
          </span>
          <p className="oss-banner-message">{strings.ossBannerMessage}</p>
          <span className="oss-banner-actions">
            <a className="oss-banner-link" href={repoUrl} target="_blank" rel="noopener noreferrer">
              <span>{strings.ossBannerRepoCta}</span>
              <span className="oss-banner-link-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
            <a
              className="oss-banner-link oss-banner-link-primary"
              href={suggestionUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{strings.ossBannerContributeCta}</span>
              <span className="oss-banner-link-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </span>
        </div>

        <button
          type="button"
          className="oss-banner-close"
          onClick={handleDismiss}
          aria-label={strings.ossBannerDismiss}
          title={strings.ossBannerDismiss}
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
      </div>
    </aside>
  );
}
