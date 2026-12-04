import SiteApp from "../../../site/app.tsx";
import { buildSkillMetadata, skillJsonLd } from "../../../site/seo.ts";
import SkillStylePack from "../../../site/styles/pack-gates/skill.tsx";
import type { LocalePageProps } from "../../route-types";

export async function generateMetadata({ params }: LocalePageProps) {
  const { locale } = await params;
  return buildSkillMetadata(locale);
}

export default async function SkillRoute({ params }: LocalePageProps) {
  const { locale } = await params;
  return (
    <>
      <SkillStylePack />
      <script
        id="vibehub-page-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={skillJsonLd(locale)}
      />
      <SiteApp locale={locale} initialSpecialPage="skill" initialStylePacks={["skill"]} />
    </>
  );
}
