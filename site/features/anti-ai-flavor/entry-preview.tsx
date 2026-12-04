import type { AppLocale } from "../../app-types";
import type {
  FlavorEntry,
  MarketingPreviewKind,
  PreviewKind,
  WritingFlavorEntry,
} from "./anti-ai-flavor-types";
import { InterfaceEntryPreview } from "./interface-entry-preview";
import { MarketingEntryPreview } from "./marketing-entry-preview";

const MARKETING_PREVIEW_KINDS = [
  "centered",
  "three-cards",
  "glow",
  "heavy-headline",
  "emoji",
] as const satisfies readonly MarketingPreviewKind[];

function isMarketingPreview(preview: PreviewKind): preview is MarketingPreviewKind {
  return (MARKETING_PREVIEW_KINDS as readonly PreviewKind[]).includes(preview);
}

function isWritingEntry(entry: FlavorEntry): entry is WritingFlavorEntry {
  return entry.category === "zh" || entry.category === "en";
}

export function EntryPreview({
  entry,
  locale,
  detail = false,
  variant = "bad",
}: {
  entry: FlavorEntry;
  locale: AppLocale;
  detail?: boolean;
  variant?: "bad" | "good";
}) {
  const className = `aif-entry-preview aif-preview-${entry.preview}${
    detail ? " is-detail" : ""
  }${variant === "good" ? " is-good" : ""}`;
  const isEn = locale === "en";

  if (isWritingEntry(entry)) {
    return (
      <div className={className} aria-hidden="true">
        <span>{entry.title}</span>
        <p>{entry.quote.replace(/[“”"]/g, "")}</p>
        <i />
      </div>
    );
  }

  const preview = entry.preview;

  if (isMarketingPreview(preview)) {
    return (
      <MarketingEntryPreview
        className={className}
        isEn={isEn}
        preview={preview}
        variant={variant}
      />
    );
  }

  return (
    <InterfaceEntryPreview className={className} isEn={isEn} preview={preview} variant={variant} />
  );
}
