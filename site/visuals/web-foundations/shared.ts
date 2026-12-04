"use client";

import { useContext } from "react";
import { VisualLocaleContext } from "../shared-runtime";

export type Locale = "zh" | "en";

export function useLocale(): Locale {
  return useContext(VisualLocaleContext) === "en" ? "en" : "zh";
}

export function text(locale: Locale, zh: string, en: string): string {
  return locale === "en" ? en : zh;
}
