import SiteApp from "../../../site/app.tsx";
import { buildFavoritesMetadata } from "../../../site/seo.ts";
import type { LocalePageProps } from "../../route-types";

export async function generateMetadata({ params }: LocalePageProps) {
  const { locale } = await params;
  return buildFavoritesMetadata(locale);
}

export default async function FavoritesRoute({ params }: LocalePageProps) {
  const { locale } = await params;
  return <SiteApp locale={locale} initialSpecialPage="favorites" />;
}
