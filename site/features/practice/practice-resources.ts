import type { PracticeQuestion } from "../../catalog/practice-model.ts";

interface PracticePayload {
  readonly __formatVersion: 1;
  readonly questions: readonly PracticeQuestion[];
}

let practiceQuestionsPromise: Promise<readonly PracticeQuestion[]> | null = null;

function isPracticePayload(value: unknown): value is PracticePayload {
  if (!value || typeof value !== "object") return false;
  const payload = value as Partial<PracticePayload>;
  return payload.__formatVersion === 1 && Array.isArray(payload.questions);
}

export function loadPracticeQuestions(): Promise<readonly PracticeQuestion[]> {
  if (practiceQuestionsPromise) return practiceQuestionsPromise;
  practiceQuestionsPromise = fetch("/catalog/practice.json")
    .then(async (response) => {
      if (!response.ok) throw new Error(`Practice payload request failed: ${response.status}`);
      const payload: unknown = await response.json();
      if (!isPracticePayload(payload)) throw new Error("Practice payload format is invalid");
      return payload.questions;
    })
    .catch((error) => {
      practiceQuestionsPromise = null;
      throw error;
    });
  return practiceQuestionsPromise;
}

export function prefetchPracticeQuestions(): void {
  loadPracticeQuestions().catch(() => {});
}
