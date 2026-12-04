export function productText(locale: "zh" | "en", zh: string, en: string) {
  return locale === "en" ? en : zh;
}
