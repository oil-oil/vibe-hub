export interface JourneyStage {
  readonly id: string;
  readonly title: string;
  readonly lessonIds: readonly string[];
  readonly action: string;
  readonly evidence: string;
  readonly optionalWhen: string | null;
}
export interface Journey {
  readonly id: string;
  readonly title: string;
  readonly outcome: string;
  readonly intentExamples: readonly string[];
  readonly stages: readonly JourneyStage[];
}

export const stage = (
  id: string,
  title: string,
  lessonIds: readonly string[],
  action: string,
  evidence: string,
  optionalWhen: string | null = null,
): JourneyStage => ({
  id,
  title,
  lessonIds,
  action,
  evidence,
  optionalWhen,
});

export const journey = (
  id: string,
  title: string,
  outcome: string,
  intentExamples: readonly string[],
  stages: readonly JourneyStage[],
): Journey => ({
  id,
  title,
  outcome,
  intentExamples,
  stages,
});
