import SiteApp from "../../../../site/app.tsx";
import { MACRO_GROUPS } from "../../../../site/catalog/config.ts";
import { DEFAULT_MACRO_ID, isMacroId, macroZhFromId } from "../../../../site/routes";
import { buildMacroMetadata, macroJsonLd } from "../../../../site/seo.ts";
import { SUPPORTED_LOCALES } from "../../../../site/locale";
import { StylePackGateForMacro } from "../../../../site/styles/StylePackGate.tsx";
import { packsForMacro } from "../../../../site/styles/style-pack-map.ts";
import { notFound, redirect } from "next/navigation";
import type { MacroPageProps } from "../../../route-types";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.flatMap((locale) =>
    MACRO_GROUPS.map((group) => ({ locale, macro: group.id })),
  );
}

export async function generateMetadata({ params }: MacroPageProps) {
  const { locale, macro } = await params;
  if (!isMacroId(macro)) return {};
  return buildMacroMetadata(macro, locale);
}

export default async function MacroTopicPage({ params }: MacroPageProps) {
  const { locale, macro } = await params;
  if (!isMacroId(macro)) notFound();
  if (macro === DEFAULT_MACRO_ID) redirect(locale === "en" ? "/en" : "/");
  const macroZh = macroZhFromId(macro);
  if (!macroZh) notFound();
  const jsonLd = macroJsonLd(macro, locale);
  return (
    <>
      <StylePackGateForMacro macroZh={macroZh} />
      {jsonLd && (
        <script
          id="vibehub-page-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLd}
        />
      )}
      <SiteApp locale={locale} initialTab={macro} initialStylePacks={packsForMacro(macroZh)} />
    </>
  );
}
