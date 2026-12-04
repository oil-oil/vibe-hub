import type { Locale } from "../src/content/model/types.ts";

export const SOCIAL_CARD_WIDTH = 1200;
export const SOCIAL_CARD_HEIGHT = 630;

const SOCIAL_CARDS = {
  zh: {
    path: "/assets/social-card-zh.png",
    alt: "VibeHub：把大白话翻译成准确术语",
  },
  en: {
    path: "/assets/social-card-en.png",
    alt: "VibeHub: turn plain words into precise terms",
  },
} as const satisfies Record<Locale, { readonly path: string; readonly alt: string }>;

export function socialCardFor(locale: Locale) {
  const card = SOCIAL_CARDS[locale];
  return {
    ...card,
    width: SOCIAL_CARD_WIDTH,
    height: SOCIAL_CARD_HEIGHT,
  };
}

export function openGraphImageFor(locale: Locale) {
  const { path: url, alt, width, height } = socialCardFor(locale);
  return { url, alt, width, height };
}
