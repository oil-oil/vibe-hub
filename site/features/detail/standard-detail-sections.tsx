import type {
  AppEntry,
  AppLocale,
  EntryNameResolver,
  TranslateItem,
  UiStrings,
} from "../../app-types";
import { entryPath } from "../../routes";
import { styleIconify } from "../../style-icons.ts";
import { CheckIcon, CloseIcon, ConceptPractice, PromptSection } from "./detail-ui.tsx";
import { richText } from "./detail-render-helpers.ts";
import { usageItems } from "./detail-usage-items.ts";

function deferBelowFoldImages(html: string): string {
  if (!html.includes("<img")) return html;
  return html.replace(/<img\b([^>]*)>/gi, (_match, attrs: string) => {
    let nextAttrs = attrs;
    if (!/\bloading\s*=/i.test(nextAttrs)) nextAttrs += ' loading="lazy"';
    if (!/\bdecoding\s*=/i.test(nextAttrs)) nextAttrs += ' decoding="async"';
    return `<img${nextAttrs}>`;
  });
}

interface StandardDetailSectionsProps {
  readonly catalogEntries: readonly AppEntry[];
  readonly current: AppEntry;
  readonly currentDistinctions: readonly NonNullable<AppEntry["distinctions"]>[number][];
  readonly distinctionsLabel: string | undefined;
  readonly entryName: EntryNameResolver;
  readonly isEn: boolean;
  readonly locale: AppLocale;
  readonly onCopyPrompt: () => void;
  readonly showPromptSection?: boolean;
  readonly strings: UiStrings;
  readonly translateItem: TranslateItem;
  readonly useBrowserSceneFrame: boolean;
}

export function StandardDetailSections({
  catalogEntries,
  current,
  currentDistinctions,
  distinctionsLabel,
  entryName,
  isEn,
  locale,
  onCopyPrompt,
  showPromptSection = false,
  strings,
  translateItem,
  useBrowserSceneFrame,
}: StandardDetailSectionsProps) {
  return (
    <>
      {current.practice && (
        <ConceptPractice key={`${current.id}-${locale}`} practice={current.practice} isEn={isEn} />
      )}

      {showPromptSection && current.prompt && current.promptPlacement === "after-practice" && (
        <PromptSection entry={current} isEn={isEn} strings={strings} onCopy={onCopyPrompt} />
      )}

      {current.principles?.length > 0 && (
        <section className="principles-section">
          <div className="section-title">{strings.principles}</div>
          <div className="usage-box use principles-box">
            <ul
              dangerouslySetInnerHTML={{
                __html: usageItems(
                  current.principles.map((item, index) => ({
                    ...item,
                    t: translateItem(current, "principles", index).t,
                  })),
                  locale,
                  current.cat === "设计风格",
                ),
              }}
            />
          </div>
        </section>
      )}

      {currentDistinctions.length > 0 && (
        <section className="distinctions">
          <div className="section-title">{distinctionsLabel}</div>
          <div className="distinction-grid">
            {currentDistinctions.map((item, index) => {
              const target = item.targetId
                ? catalogEntries.find((entry) => entry.id === item.targetId)
                : null;
              const currentTerm = entryName(current);
              const targetTerm = target ? entryName(target) : null;
              return (
                <div className="distinction-card" key={`${item.label}-${index}`}>
                  <div className="distinction-head">
                    <span>
                      {currentTerm.main}
                      {currentTerm.sub && <small>{currentTerm.sub}</small>}
                    </span>
                    <b>≠</b>
                    {target && targetTerm ? (
                      <a
                        className="c-ref c-link"
                        href={entryPath(target.id, locale)}
                        data-ref={target.id}
                      >
                        {targetTerm.main}
                        {targetTerm.sub && (
                          <>
                            {" "}
                            <b>{targetTerm.sub}</b>
                          </>
                        )}
                      </a>
                    ) : (
                      <span>{item.label}</span>
                    )}
                  </div>
                  <p dangerouslySetInnerHTML={{ __html: richText(item.text, locale) }} />
                </div>
              );
            })}
          </div>
        </section>
      )}

      {!current.omitUsage && current.use?.length > 0 && current.dont?.length > 0 && (
        <div className="usage-grid">
          <div className="usage-box use">
            <h3>
              <span className="mark">
                <CheckIcon />
              </span>
              {strings.useTitle}
            </h3>
            <ul
              dangerouslySetInnerHTML={{
                __html: usageItems(
                  current.use.map((item, index) => ({
                    ...item,
                    t: translateItem(current, "use", index).t,
                  })),
                  locale,
                  current.cat === "设计风格",
                  current.usageMocks,
                ),
              }}
            />
          </div>
          <div className="usage-box dont">
            <h3>
              <span className="mark">
                <CloseIcon />
              </span>
              {strings.dontTitle}
            </h3>
            <ul
              dangerouslySetInnerHTML={{
                __html: usageItems(
                  current.dont.map((item, index) => ({
                    ...item,
                    t: translateItem(current, "dont", index).t,
                  })),
                  locale,
                  current.cat === "设计风格",
                  current.usageMocks,
                ),
              }}
            />
          </div>
        </div>
      )}

      {current.history && (
        <section>
          <div className="section-title">{strings.history}</div>
          <div className="history-rail">
            {current.history.map((history, index) => (
              <div className="history-item" key={index}>
                <span className="hi-year">{history.year}</span>
                <div className="hi-body">
                  <b>{(isEn && history.title_en) || history.title}</b>
                  <p>{(isEn && history.desc_en) || history.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {current.anatomy && (
        <section>
          <div className="section-title">{strings.anatomy}</div>
          <div className="anat-wrap">
            <div
              className="anat-stage"
              dangerouslySetInnerHTML={{
                __html:
                  current.cat === "设计风格"
                    ? styleIconify((isEn && current.anatomy.demo_en) || current.anatomy.demo)
                    : (isEn && current.anatomy.demo_en) || current.anatomy.demo,
              }}
            />
            <div className="anat-parts">
              {current.anatomy.parts.map((part, index) => (
                <div className="anat-part" data-ap={part.key} key={part.key}>
                  <button className="anat-part-trigger" type="button" aria-pressed="false">
                    <span className="idx">{index + 1}</span>
                    <span className="pn">{isEn ? part.en : part.cn}</span>
                    {!isEn && <span className="pe">{part.en}</span>}
                  </button>
                  <span
                    className="pd"
                    dangerouslySetInnerHTML={{
                      __html: richText((isEn && part.desc_en) || part.desc, locale),
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {current.variants && current.variants.length > 0 && (
        <section>
          <div className="section-title">{strings.variants}</div>
          <div className="variant-grid">
            {current.variants.map((variant, index) => (
              <div className="variant-card" key={index}>
                <div className="variant-name">
                  {isEn ? variant.en : variant.cn}
                  {!isEn && <span>{variant.en}</span>}
                </div>
                <div
                  className="variant-demo"
                  dangerouslySetInnerHTML={{
                    __html:
                      current.cat === "设计风格"
                        ? styleIconify((isEn && variant.demo_en) || variant.demo)
                        : (isEn && variant.demo_en) || variant.demo,
                  }}
                />
                {variant.when && (
                  <div
                    className="variant-when"
                    dangerouslySetInnerHTML={{
                      __html: richText((isEn && variant.when_en) || variant.when, locale),
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {showPromptSection && current.prompt && current.promptPlacement !== "after-practice" && (
        <PromptSection entry={current} isEn={isEn} strings={strings} onCopy={onCopyPrompt} />
      )}

      {current.scenes?.length > 0 && (
        <section className="scenes">
          <div className="section-title">{strings.scenes}</div>
          <div className="scene-list">
            {current.scenes.map((scene, index) => (
              <div className="scene-item" key={scene}>
                <div className="scene-cap">{translateItem(current, "scenes", index)}</div>
                {current.cat === "设计风格" && (
                  <p className="style-demo-scroll-hint">
                    {isEn ? "Scroll sideways to explore the full example" : "左右滑动查看完整示例"}
                  </p>
                )}
                <div
                  className={`scene-shot ${useBrowserSceneFrame ? "is-browser" : "is-plain"}${current.cat === "设计风格" ? " is-style-scene" : ""}`}
                >
                  {useBrowserSceneFrame && (
                    <div className="sc-bar">
                      <i></i>
                      <i></i>
                      <i></i>
                      <span className="sc-url"></span>
                    </div>
                  )}
                  <div
                    className="sc-body"
                    role={current.cat === "设计风格" ? "region" : undefined}
                    aria-label={
                      current.cat === "设计风格"
                        ? translateItem(current, "scenes", index)
                        : undefined
                    }
                    tabIndex={current.cat === "设计风格" ? 0 : undefined}
                  >
                    <div
                      className="sc-body-inner"
                      dangerouslySetInnerHTML={{
                        __html: deferBelowFoldImages(
                          current.cat === "设计风格"
                            ? styleIconify(
                                (isEn && current.sceneUI_en?.[index]) ||
                                  current.sceneUI?.[index] ||
                                  "",
                              )
                            : (isEn && current.sceneUI_en?.[index]) ||
                                current.sceneUI?.[index] ||
                                "",
                        ),
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

export default StandardDetailSections;
