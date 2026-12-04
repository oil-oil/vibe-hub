import type { PracticeOption } from "../../src/content/model/types.ts";

export interface PracticeQuestionCopy {
  readonly title: string;
  readonly instruction?: string;
  readonly options: readonly PracticeOption[];
  readonly termName: string;
  readonly termSecondaryName: string;
  readonly tagline: string;
  readonly visualHtml: string;
}

export interface PracticeQuestion {
  readonly id: string;
  readonly termId: string;
  readonly category: string;
  readonly zh: PracticeQuestionCopy;
  readonly en: PracticeQuestionCopy;
}
