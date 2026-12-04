import SiteApp from "../../../../site/app.tsx";
import { buildLabMetadata, labJsonLd } from "../../../../site/seo.ts";
import SkillStylePack from "../../../../site/styles/pack-gates/skill.tsx";
import type { LocalePageProps } from "../../../route-types";

export async function generateMetadata({ params }: LocalePageProps) {
  const { locale } = await params;
  return buildLabMetadata(locale);
}

export default async function LearningLabRoute({ params }: LocalePageProps) {
  const { locale } = await params;
  return (
    <>
      <SkillStylePack />
      <script
        id="vibehub-page-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={labJsonLd(locale)}
      />
      <SiteApp locale={locale} initialSpecialPage="lab" initialStylePacks={["skill"]} />
    </>
  );
}
