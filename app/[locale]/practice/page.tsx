import SiteApp from "../../../site/app.tsx";
import { CAT_ORDER, catalogEntries } from "../../../site/catalog/index.ts";
import { buildPracticeQuestions } from "../../../site/catalog/practice-builder.ts";
import { buildPracticeMetadata, practiceJsonLd } from "../../../site/seo.ts";
import type { LocalePageProps } from "../../route-types";

export async function generateMetadata({ params }: LocalePageProps) {
  const { locale } = await params;
  return buildPracticeMetadata(locale);
}

export default async function PracticeRoute({ params }: LocalePageProps) {
  const { locale } = await params;
  const questions = buildPracticeQuestions(catalogEntries, CAT_ORDER);
  return (
    <>
      <script
        id="vibehub-page-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={practiceJsonLd(locale)}
      />
      <SiteApp
        locale={locale}
        initialPracticeQuestions={questions}
        initialSpecialPage="practice"
        initialStylePacks={["frontend"]}
      />
    </>
  );
}
