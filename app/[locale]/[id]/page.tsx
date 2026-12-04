import SiteApp from "../../../site/app.tsx";
import { catalog, getEntry, listEntries, MOCK_SCENES } from "../../../site/catalog/index.ts";
import { usageMocksForEntry } from "../../../site/catalog/usage-mocks.ts";
import { buildEntryMetadata, buildNotFoundMetadata, entryJsonLd } from "../../../site/seo.ts";
import { normalizeLocale, SUPPORTED_LOCALES } from "../../../site/locale";
import { entryPath } from "../../../site/routes";
import { StylePackGateForEntry } from "../../../site/styles/StylePackGate.tsx";
import { packsForEntry } from "../../../site/styles/style-pack-map.ts";
import { notFound } from "next/navigation";
import type { EntryPageProps } from "../../route-types";

/* Unknown slugs must reach this segment so it can emit locale-specific 404 metadata. */
export const dynamicParams = true;

export function generateStaticParams() {
  const entries = listEntries();
  return SUPPORTED_LOCALES.flatMap((locale) => entries.map((entry) => ({ locale, id: entry.id })));
}

export async function generateMetadata({ params }: EntryPageProps) {
  const { locale, id } = await params;
  const resolvedLocale = normalizeLocale(locale);
  const entry = getEntry(id, resolvedLocale);
  if (!entry) return buildNotFoundMetadata(locale, entryPath(id, locale));
  return buildEntryMetadata(entry, { locale: resolvedLocale });
}

const embedBootstrapScript = `
try {
  if (new URLSearchParams(window.location.search).get("embed") === "1") {
    document.documentElement.dataset.vhEmbed = "1";
  }
} catch {}
`;

export default async function EntryPage({ params }: EntryPageProps) {
  const { locale, id } = await params;
  if (!catalog.has(id)) notFound();
  const resolvedLocale = normalizeLocale(locale);
  const catalogEntry = getEntry(id, resolvedLocale);
  if (!catalogEntry) notFound();
  const entry = {
    ...catalogEntry,
    usageMocks: usageMocksForEntry(catalogEntry, MOCK_SCENES),
  };
  const jsonLd = entryJsonLd(entry, resolvedLocale);
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: embedBootstrapScript }} />
      <StylePackGateForEntry entry={entry} />
      {jsonLd && (
        <script
          id="vibehub-page-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLd}
        />
      )}
      <SiteApp
        locale={resolvedLocale}
        initialId={id}
        initialEntry={entry}
        initialStylePacks={packsForEntry(entry)}
      />
    </>
  );
}
