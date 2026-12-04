import type { AppLocale } from "../../app-types";
import { AntiAiFlavorView } from "./anti-ai-flavor-view";

export function AntiAiFlavorPage({ locale }: { readonly locale: AppLocale }) {
  return <AntiAiFlavorView locale={locale} />;
}
