import SiteApp from "../../../site/app.tsx";
import { antiAiFlavorJsonLd, buildAntiAiFlavorMetadata } from "../../../site/seo.ts";
import AntiAiFlavorStylePack from "../../../site/styles/pack-gates/anti-ai-flavor.tsx";
import type { LocalePageProps } from "../../route-types";

export async function generateMetadata({ params }: LocalePageProps) {
  const { locale } = await params;
  return buildAntiAiFlavorMetadata(locale);
}

export default async function AntiAiFlavorRoute({ params }: LocalePageProps) {
  const { locale } = await params;
  return (
    <>
      <AntiAiFlavorStylePack />
      <script
        id="vibehub-page-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={antiAiFlavorJsonLd(locale)}
      />
      <SiteApp
        locale={locale}
        initialSpecialPage="anti-ai-flavor"
        initialStylePacks={["anti-ai-flavor"]}
      />
    </>
  );
}
