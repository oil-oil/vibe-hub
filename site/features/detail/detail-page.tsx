import { memo, Suspense, type RefObject } from "react";
import type {
  AppEntry,
  AppLocale,
  EntryNameResolver,
  TranslateItem,
  UiStrings,
} from "../../app-types";
import type { ResolvedCatalogEntry } from "../../../src/content/model/types.ts";
import { entryPath } from "../../routes";
import PronunciationButton from "../../pronunciation-button.tsx";
import { ResponsiveDetailDemo } from "../catalog/catalog-ui.tsx";
import { FavoriteButton } from "../favorites/favorite-button.tsx";
import { AgentPromptCard } from "./agent-prompt-card.tsx";
import { CheckIcon, CopyIcon, isConceptEntry, isFlowEntry, ArrowLeftIcon } from "./detail-ui.tsx";
import {
  FlowDetails,
  LessonExtras,
  OilUiProRecommendation,
  SpecialDetails,
  StandardDetailSections,
} from "./detail-resources.tsx";
import { renderDemo, richText } from "./detail-render-helpers.ts";
import { TermComparisonSection } from "./term-comparison-section.tsx";

interface DetailPageProps {
  readonly aliasesLabel: string | undefined;
  readonly catalogEntries: readonly AppEntry[];
  readonly copyCurrentDetailAsMarkdown: () => void;
  readonly current: AppEntry;
  readonly currentAliases: readonly string[];
  readonly currentDistinctions: readonly NonNullable<AppEntry["distinctions"]>[number][];
  readonly currentQuote: string | null;
  readonly detailLoadError?: boolean;
  readonly detailReady?: boolean;
  readonly detailReturnEntry: AppEntry | null | undefined;
  readonly detailTopbarRef: RefObject<HTMLDivElement | null>;
  readonly distinctionsLabel: string | undefined;
  readonly embedded: boolean;
  readonly entryName: EntryNameResolver;
  readonly favorite?: boolean;
  readonly favoriteLabel?: string;
  readonly isEn: boolean;
  readonly locale: AppLocale;
  readonly markdownCopied: boolean;
  readonly next: AppEntry | null | undefined;
  readonly onCopyPrompt: () => void;
  readonly onPrefetchEntry?: (entry: AppEntry) => void | Promise<unknown>;
  readonly onRetryDetail?: () => void;
  readonly onToggleFavorite?: () => void;
  readonly prerequisiteEntries: readonly AppEntry[];
  readonly prev: AppEntry | null | undefined;
  readonly returnToFavorites?: boolean;
  readonly strings: UiStrings;
  readonly suppressHeroId?: boolean;
  readonly showLessonPractice?: boolean;
  readonly translate: (entry: AppEntry, field: "tagline" | "desc") => string;
  readonly translateItem: TranslateItem;
  readonly useBrowserSceneFrame: boolean;
}

export const DetailPage = memo(function DetailPage({
  aliasesLabel,
  catalogEntries,
  copyCurrentDetailAsMarkdown,
  current,
  currentAliases,
  currentDistinctions,
  currentQuote,
  detailLoadError = false,
  detailReady = true,
  detailReturnEntry,
  detailTopbarRef,
  distinctionsLabel,
  embedded,
  entryName,
  favorite = false,
  favoriteLabel,
  isEn,
  locale,
  markdownCopied,
  next,
  onCopyPrompt,
  onPrefetchEntry,
  onRetryDetail,
  onToggleFavorite,
  prerequisiteEntries,
  prev,
  returnToFavorites = false,
  strings,
  suppressHeroId = false,
  showLessonPractice = true,
  translate,
  translateItem,
  useBrowserSceneFrame,
}: DetailPageProps) {
  const comparison = isEn ? current.en?.comparison || current.comparison : current.comparison;

  return (
    <div className={`detail${embedded ? " is-embedded" : ""}`}>
      {!embedded && (
        <div className="detail-topbar" ref={detailTopbarRef}>
          <nav className="detail-breadcrumb" aria-label={strings.breadcrumbLabel}>
            <button
              type="button"
              className="detail-back-button"
              data-back
              aria-label={returnToFavorites ? strings.backToFavorites : strings.backToCatalog}
              title={returnToFavorites ? strings.backToFavorites : strings.backToCatalog}
            >
              <ArrowLeftIcon />
            </button>
            <button type="button" className="breadcrumb-link" data-back>
              {returnToFavorites ? strings.favoritesBreadcrumb : strings.breadcrumbHome}
            </button>
            <span className="breadcrumb-separator" aria-hidden="true">
              ›
            </span>
            {detailReturnEntry && (
              <>
                <button type="button" className="breadcrumb-link" data-return-detail>
                  {entryName(detailReturnEntry).main}
                </button>
                <span className="breadcrumb-separator" aria-hidden="true">
                  ›
                </span>
              </>
            )}
            <span className="breadcrumb-current" aria-current="page">
              {entryName(current).main}
            </span>
          </nav>
          <div className="detail-topbar-actions">
            {favoriteLabel && onToggleFavorite ? (
              <FavoriteButton
                isFavorite={favorite}
                label={favoriteLabel}
                onToggle={onToggleFavorite}
              />
            ) : null}
            <button
              type="button"
              className={`detail-copy-markdown${markdownCopied ? " is-copied" : ""}`}
              onClick={copyCurrentDetailAsMarkdown}
              aria-label={strings.copyMarkdown}
              data-locale={locale}
            >
              <span className="detail-copy-icon" aria-hidden="true">
                <CopyIcon className="copy-icon-default" />
                <CheckIcon className="copy-icon-success" />
              </span>
              <span className="detail-copy-label" aria-hidden="true">
                <span className="copy-label-default">{strings.copyMarkdown}</span>
                <span className="copy-label-success">{strings.copiedMarkdownAction}</span>
              </span>
            </button>
          </div>
        </div>
      )}

      {!embedded && (prev || next) && (
        <div className="detail-entry-navigation">
          {!embedded && prev && (
            <button
              className="float-nav left"
              data-goto={prev.id}
              aria-label={strings.prevEntry}
              title={entryName(prev).main}
              onPointerEnter={() => {
                void onPrefetchEntry?.(prev);
              }}
              onFocus={() => {
                void onPrefetchEntry?.(prev);
              }}
              onPointerDown={() => {
                void onPrefetchEntry?.(prev);
              }}
            >
              <span className="fn-arrow">←</span>
              <span className="fn-text">{entryName(prev).main}</span>
            </button>
          )}
          {!embedded && next && (
            <button
              className="float-nav right"
              data-goto={next.id}
              aria-label={strings.nextEntry}
              title={entryName(next).main}
              onPointerEnter={() => {
                void onPrefetchEntry?.(next);
              }}
              onFocus={() => {
                void onPrefetchEntry?.(next);
              }}
              onPointerDown={() => {
                void onPrefetchEntry?.(next);
              }}
            >
              <span className="fn-text">{entryName(next).main}</span>
              <span className="fn-arrow">→</span>
            </button>
          )}
        </div>
      )}

      <div className={`detail-body detail-entry-${current.id}`}>
        <section className="detail-hero" id={suppressHeroId ? undefined : "detail-hero"}>
          <div className="dh-head">
            <h1>
              {entryName(current).main}
              {entryName(current).sub && <span>{entryName(current).sub}</span>}
            </h1>
            <PronunciationButton entryId={current.id} term={current.name} isEn={isEn} />
          </div>
          {currentQuote && (
            <div className="dh-quote">
              <span className="dh-quote-label">{strings.userQuote}</span>
              <p className="dh-quote-text">{currentQuote}</p>
            </div>
          )}
          <div className="dh-tagline">
            <strong className="dh-summary-lead">{translate(current, "tagline")}</strong>
            <span className="dh-summary-separator" aria-hidden="true">
              ·
            </span>
            <span
              dangerouslySetInnerHTML={{ __html: richText(translate(current, "desc"), locale) }}
            />
            {prerequisiteEntries.length > 0 && (
              <div className="prerequisite-row" aria-label={strings.prerequisites}>
                <span className="prerequisite-label">{strings.prerequisites}</span>
                <div className="prerequisite-links">
                  {prerequisiteEntries.map((entry) => {
                    const name = entryName(entry);
                    return (
                      <a
                        className="c-ref c-link"
                        href={entryPath(entry.id, locale)}
                        data-ref={entry.id}
                        key={entry.id}
                        onPointerEnter={() => {
                          void onPrefetchEntry?.(entry);
                        }}
                        onFocus={() => {
                          void onPrefetchEntry?.(entry);
                        }}
                        onPointerDown={() => {
                          void onPrefetchEntry?.(entry);
                        }}
                      >
                        {name.main}
                        {name.sub && (
                          <>
                            {" "}
                            <b>{name.sub}</b>
                          </>
                        )}
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
          {currentAliases.length > 0 && (
            <div className="alias-row" aria-label={aliasesLabel}>
              <span>{aliasesLabel}</span>
              {currentAliases.map((alias) => (
                <em key={alias}>{alias}</em>
              ))}
            </div>
          )}
          {!isFlowEntry(current) &&
            !isConceptEntry(current) &&
            (current.cat === "设计风格" ? (
              <>
                <p className="style-demo-scroll-hint">
                  {isEn ? "Scroll sideways to explore the full example" : "左右滑动查看完整示例"}
                </p>
                <div
                  className="dh-demo style-detail-demo"
                  role="region"
                  aria-label={isEn ? "Style example, scroll horizontally" : "风格示例，可横向滚动"}
                  tabIndex={0}
                >
                  <div
                    className="style-detail-canvas"
                    dangerouslySetInnerHTML={{ __html: renderDemo(current, true, isEn) }}
                  />
                </div>
              </>
            ) : (
              <ResponsiveDetailDemo
                entry={current}
                html={renderDemo(current, true, isEn)}
                isEn={isEn}
              />
            ))}
        </section>

        {!detailReady ? (
          detailLoadError ? (
            <section className="detail-body-loading is-error" role="alert">
              <p>{strings.detailLoadFailed}</p>
              {onRetryDetail && (
                <button type="button" className="detail-retry-btn" onClick={onRetryDetail}>
                  {isEn ? "Try again" : "重新加载"}
                </button>
              )}
            </section>
          ) : (
            <section
              className="detail-body-loading"
              aria-busy="true"
              aria-label={isEn ? "Loading term details" : "正在加载详情内容"}
            >
              <span className="detail-loading-bar is-title" />
              <span className="detail-loading-bar is-wide" />
              <span className="detail-loading-bar is-mid" />
            </section>
          )
        ) : (
          <>
            <AgentPromptCard
              current={current}
              embedded={embedded}
              isEn={isEn}
              locale={locale}
              onCopyPrompt={onCopyPrompt}
              translateItem={translateItem}
            />

            {isFlowEntry(current) ? (
              <Suspense fallback={null}>
                <FlowDetails
                  key={`${current.id}-${locale}`}
                  entry={current}
                  isEn={isEn}
                  showPractice={showLessonPractice}
                  showAgentPrompt={false}
                />
              </Suspense>
            ) : isConceptEntry(current) ? (
              <Suspense fallback={null}>
                <SpecialDetails
                  key={`${current.id}-${locale}`}
                  entry={current}
                  components={catalogEntries as ResolvedCatalogEntry[]}
                  entryName={entryName}
                  richText={richText}
                  locale={locale}
                  showLessonPractice={showLessonPractice}
                />
              </Suspense>
            ) : (
              <Suspense fallback={null}>
                <StandardDetailSections
                  catalogEntries={catalogEntries}
                  current={current}
                  currentDistinctions={currentDistinctions}
                  distinctionsLabel={distinctionsLabel}
                  entryName={entryName}
                  isEn={isEn}
                  locale={locale}
                  onCopyPrompt={onCopyPrompt}
                  showPromptSection={false}
                  strings={strings}
                  translateItem={translateItem}
                  useBrowserSceneFrame={useBrowserSceneFrame}
                />
                <LessonExtras
                  key={`${current.id}-${locale}`}
                  entry={current as ResolvedCatalogEntry}
                  isEn={isEn}
                  showPractice={showLessonPractice}
                  showAgentPrompt={false}
                />
              </Suspense>
            )}

            {comparison && (
              <TermComparisonSection
                catalogEntries={catalogEntries}
                comparison={comparison}
                entryName={entryName}
                locale={locale}
              />
            )}

            {!embedded && (
              <Suspense fallback={null}>
                <OilUiProRecommendation locale={locale} />
              </Suspense>
            )}

            {current.references?.length > 0 && (
              <section className="references-section">
                <div className="section-title">{strings.references}</div>
                <div className="reference-list">
                  {current.references.map((reference) => (
                    <a
                      className="reference-link"
                      href={reference.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      key={reference.url}
                    >
                      <span className="reference-title">
                        {(isEn && reference.title_en) ||
                          (isEn && /[\u3400-\u9fff]/u.test(reference.title)
                            ? reference.source
                            : reference.title)}
                      </span>
                      <span className="reference-source">{reference.source} ↗</span>
                    </a>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
});
