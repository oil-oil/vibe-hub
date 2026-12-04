import { JOURNEYS_EN } from "./copy/en/journeys.ts";
import type { Journey } from "./journeys/model.ts";
import { websiteJourneys } from "./journeys/website-projects.ts";
import { applicationJourneys } from "./journeys/application-features.ts";
import { interfaceJourneys } from "./journeys/interface-quality.ts";
import { deliveryJourneys } from "./journeys/development-and-delivery.ts";

export type { Journey, JourneyStage } from "./journeys/model.ts";

export const JOURNEYS: readonly Journey[] = [
  ...websiteJourneys,
  ...applicationJourneys,
  ...interfaceJourneys,
  ...deliveryJourneys,
];

const JOURNEY_BY_ID = new Map<string, Journey>(JOURNEYS.map((item) => [item.id, item]));

function localizeJourney(item: Journey | undefined, locale: string = "zh"): Journey | undefined {
  if (!item || locale !== "en") return item;
  const copy = JOURNEYS_EN[item.id as keyof typeof JOURNEYS_EN];
  if (!copy) return item;
  return {
    ...item,
    ...copy,
    stages: item.stages.map((itemStage, index) => ({
      ...itemStage,
      ...(copy.stages[index] || {}),
    })),
  };
}

export function getJourney(id: string, locale: string = "zh"): Journey | undefined {
  return localizeJourney(JOURNEY_BY_ID.get(id), locale);
}

export function listJourneys(locale: string = "zh"): readonly Journey[] {
  return JOURNEYS.map((item) => localizeJourney(item, locale)!);
}
