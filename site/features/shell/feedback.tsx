"use client";

import { useEffect, useState } from "react";
import type { Toast, ToastHostProps } from "../../app-types";
import {
  getGithubIssuesUrl,
  getGithubRepoSlug,
  getGithubRepoUrl,
  getTermSuggestionUrl,
  getXUrl,
} from "../../site-config.ts";

export function ToastHost({ apiRef }: ToastHostProps) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    apiRef.current = {
      show(text: string) {
        const id = Math.random().toString(36).slice(2);
        setToasts((items) => [...items, { id, text, leaving: false }]);
        window.setTimeout(() => {
          setToasts((items) =>
            items.map((item) => (item.id === id ? { ...item, leaving: true } : item)),
          );
        }, 2000);
        window.setTimeout(() => {
          setToasts((items) => items.filter((item) => item.id !== id));
        }, 2350);
      },
    };
    return () => {
      apiRef.current = null;
    };
  }, [apiRef]);

  return (
    <div id="toast-root">
      {toasts.map((toast) => (
        <div className={`toast${toast.leaving ? " leaving" : ""}`} key={toast.id}>
          <span className="t-dot"></span>
          {toast.text}
        </div>
      ))}
    </div>
  );
}

interface FooterLink {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly href: string;
  readonly icon?: string;
  readonly image?: string;
}

function formatXHandle(url: string): string {
  try {
    const parsed = new URL(url);
    return `${parsed.hostname.replace(/^www\./, "")}${parsed.pathname}`.replace(/\/+$/, "");
  } catch {
    return url;
  }
}

export interface SiteFooterProps {
  readonly isEn: boolean;
}

export function SiteFooter({ isEn }: SiteFooterProps) {
  const xUrl = getXUrl();
  const termSuggestionUrl = getTermSuggestionUrl();

  const footerLinks: FooterLink[] = [
    {
      id: "oil-book",
      label: "Oil Book",
      value: "book.oiloil.org",
      href: "https://book.oiloil.org/?utm_source=vibehub&utm_medium=footer",
      image: "/assets/oil-book/64.png",
    },
    {
      id: "github",
      label: "GitHub",
      value: getGithubRepoSlug(),
      href: getGithubRepoUrl(),
      icon: "ti-brand-github",
    },
    {
      id: "issues",
      label: isEn ? "Issues" : "问题反馈",
      value: isEn ? "Bug & content fixes" : "勘误与问题反馈",
      href: getGithubIssuesUrl(),
      icon: "ti-message-circle",
    },
    ...(xUrl
      ? [
          {
            id: "x",
            label: "X",
            value: formatXHandle(xUrl),
            href: xUrl,
            icon: "ti-brand-x",
          },
        ]
      : []),
  ];

  return (
    <footer className="site-footer" id="contact">
      <div className="site-footer-shell">
        <div className="site-footer-content">
          <div
            className="footer-wordmark"
            aria-hidden="true"
            style={{
              fontSize: "clamp(48px, 4vw, 68px)",
              height: "auto",
              lineHeight: 0.9,
              letterSpacing: "-0.05em",
              transform: "none",
            }}
          >
            VibeHub
          </div>

          <nav
            className="footer-socials"
            aria-label={isEn ? "Repository and contributions" : "开源仓库与贡献"}
          >
            {footerLinks.map((link, index) => (
              <a
                className="footer-social-link"
                data-social={link.id}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                key={link.id}
              >
                <span className="footer-social-index" aria-hidden="true">
                  0{index + 1}
                </span>
                <span className="footer-social-icon" aria-hidden="true">
                  {link.image ? (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={link.image} alt="" width="20" height="20" />
                    </>
                  ) : (
                    <i className={`ti ${link.icon}`} />
                  )}
                </span>
                <span className="footer-social-copy">
                  <strong>{link.label}</strong>
                  <small>{link.value}</small>
                </span>
                <i className="ti ti-arrow-up-right footer-social-arrow" aria-hidden="true" />
              </a>
            ))}
            <a
              className="footer-social-link footer-contribute-card"
              href={termSuggestionUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span className="footer-social-icon" aria-hidden="true">
                <i className="ti ti-pencil-plus" />
              </span>
              <span className="footer-social-copy">
                <strong>{isEn ? "Term suggestions" : "术语投稿"}</strong>
                <small>{isEn ? "Suggest a term" : "提交新术语建议"}</small>
              </span>
              <i className="ti ti-arrow-up-right footer-social-arrow" aria-hidden="true" />
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
