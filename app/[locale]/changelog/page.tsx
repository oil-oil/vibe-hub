import SiteApp from "../../../site/app.tsx";
import { buildChangelogMetadata } from "../../../site/seo.ts";
import type { LocalePageProps } from "../../route-types";

export async function generateMetadata({ params }: LocalePageProps) {
  const { locale } = await params;
  return buildChangelogMetadata(locale);
}

export default async function ChangelogRoute({ params }: LocalePageProps) {
  const { locale } = await params;
  return <SiteApp locale={locale} initialSpecialPage="changelog" />;
}
