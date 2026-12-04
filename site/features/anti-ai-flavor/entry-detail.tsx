"use client";

import type { AppLocale } from "../../app-types";
import { entryPath } from "../../routes";
import { ArrowLeftIcon, CheckIcon, CloseIcon, CopyIcon } from "../detail/detail-ui";
import type { FlavorEntry, FlavorPageCopy } from "./anti-ai-flavor-types";
import { buildEntryMarkdown } from "./build-entry-markdown";
import { DetailVisual } from "./detail-visual";
import { RecommendedSkill } from "./recommended-skill";
import { useCopyFeedback } from "./use-copy-feedback";

export function EntryDetail({
  copy,
  entry,
  locale,
  next,
  onBack,
  onNavigate,
  prev,
  relatedLabels,
}: {
  copy: FlavorPageCopy;
  entry: FlavorEntry;
  locale: AppLocale;
  next: FlavorEntry | null;
  onBack: () => void;
  onNavigate: (entry: FlavorEntry, direction: "prev" | "next") => void;
  prev: FlavorEntry | null;
  relatedLabels: Readonly<Record<string, string>>;
}) {
  const [markdownCopied, copyMarkdown] = useCopyFeedback();
  const [promptCopied, copyPrompt] = useCopyFeedback();
  const markdown = buildEntryMarkdown(entry, copy);

  return (
    <div className="detail aif-detail">
      <div className="detail-topbar">
        <nav className="detail-breadcrumb" aria-label={copy.back}>
          <button
            type="button"
            className="detail-back-button"
            onClick={onBack}
            aria-label={copy.back}
          >
            <ArrowLeftIcon />
          </button>
          <button type="button" className="breadcrumb-link" onClick={onBack}>
            {copy.back}
          </button>
          <span className="breadcrumb-separator" aria-hidden="true">
            ›
          </span>
          <span className="breadcrumb-current" aria-current="page">
            {entry.title}
          </span>
        </nav>
        <button
          type="button"
          className={`detail-copy-markdown${markdownCopied ? " is-copied" : ""}`}
          onClick={() => copyMarkdown(markdown)}
          aria-label={copy.copyMarkdown}
          data-locale={locale}
        >
          <span className="detail-copy-icon" aria-hidden="true">
            <CopyIcon className="copy-icon-default" />
            <CheckIcon className="copy-icon-success" />
          </span>
          <span className="detail-copy-label" aria-hidden="true">
            <span className="copy-label-default">{copy.copyMarkdown}</span>
            <span className="copy-label-success">{copy.copied}</span>
          </span>
        </button>
      </div>

      {prev && (
        <button
          type="button"
          className="float-nav left"
          aria-label={copy.prevEntry}
          title={prev.title}
          onClick={() => onNavigate(prev, "prev")}
        >
          <span className="fn-arrow">←</span>
          <span className="fn-text">{prev.title}</span>
        </button>
      )}
      {next && (
        <button
          type="button"
          className="float-nav right"
          aria-label={copy.nextEntry}
          title={next.title}
          onClick={() => onNavigate(next, "next")}
        >
          <span className="fn-text">{next.title}</span>
          <span className="fn-arrow">→</span>
        </button>
      )}

      <div className="detail-body">
        <section className="detail-hero" id="detail-hero">
          <div className="dh-head">
            <h1>{entry.title}</h1>
          </div>
          <div className="dh-quote">
            <span className="dh-quote-label">{copy.quote}</span>
            <p className="dh-quote-text">{entry.request}</p>
          </div>
          <div className="dh-tagline">
            <strong className="dh-summary-lead">{entry.tagline}</strong>
          </div>
        </section>

        <DetailVisual copy={copy} entry={entry} locale={locale} />

        <section className="aif-explanation-grid">
          <div className="aif-why">
            <h2 className="section-title">{copy.why}</h2>
            <p>{entry.why}</p>
          </div>
          <div className="aif-revision">
            <h2 className="section-title">{copy.avoid}</h2>
            <p>{entry.avoid}</p>
          </div>
        </section>

        <section className="usage-grid aif-boundary-grid">
          <div className="usage-box use">
            <h3>
              <span className="mark">
                <CheckIcon />
              </span>
              {copy.boundaryTitle}
            </h3>
            <ul>
              <li className="usage-text">{entry.normal}</li>
            </ul>
          </div>
          <div className="usage-box dont">
            <h3>
              <span className="mark">
                <CloseIcon />
              </span>
              {copy.examples}
            </h3>
            <ul>
              {entry.examples.map((example) => (
                <li className="usage-text" key={example}>
                  {example}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="prompt-section prompt-section-dialogue aif-agent-request">
          <h2 className="section-title">{copy.prompt}</h2>
          <div className="prompt-box prompt-box-dialogue">
            <blockquote>
              <p>{entry.prompt}</p>
            </blockquote>
            <button
              type="button"
              className="prompt-copy"
              aria-label={promptCopied ? copy.copied : copy.copyPrompt}
              title={promptCopied ? copy.copied : copy.copyPrompt}
              onClick={() => copyPrompt(entry.prompt)}
            >
              {promptCopied ? <CheckIcon /> : <CopyIcon />}
            </button>
          </div>
        </section>

        <RecommendedSkill category={entry.category} locale={locale} />

        <section className="aif-detail-related">
          <h2 className="section-title">{copy.related}</h2>
          <div>
            {entry.related.map((id) => (
              <a className="c-ref c-link" data-ref={id} key={id} href={entryPath(id, locale)}>
                {relatedLabels[id] || id}
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
