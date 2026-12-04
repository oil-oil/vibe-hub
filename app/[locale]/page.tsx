import SiteApp from "../../site/app.tsx";
import { buildHomeMetadata, homeJsonLd } from "../../site/seo.ts";
import type { LocalePageProps } from "../route-types";

export async function generateMetadata({ params }: LocalePageProps) {
  const { locale } = await params;
  return buildHomeMetadata(locale);
}

export default async function Home({ params }: LocalePageProps) {
  const { locale } = await params;
  return (
    <>
      <script
        id="vibehub-page-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={homeJsonLd(locale)}
      />
      <SiteApp locale={locale} initialTab="frontend" />
    </>
  );
}
