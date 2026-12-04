"use client";

import type { AppLocale } from "../../app-types.ts";
import { EmbeddedTermDetail } from "../detail/embedded-term-detail.tsx";

export default function PracticeTermDetail({
  locale,
  onCopyPrompt,
  termId,
}: {
  readonly locale: AppLocale;
  readonly onCopyPrompt: () => void;
  readonly termId: string;
}) {
  return (
    <EmbeddedTermDetail
      className="practice-term-content"
      locale={locale}
      onCopyPrompt={onCopyPrompt}
      termId={termId}
    />
  );
}
