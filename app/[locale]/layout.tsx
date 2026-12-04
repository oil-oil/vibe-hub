import "@fontsource-variable/manrope";
import "../../site/styles/theme-tokens.css";
import "../globals.css";
import "../../site/features/shell/oil-book-promo.css";
import "../../site/features/shell/oss-chrome.css";
import "../../site/styles/tabler-icons-subset.css";
import { notFound } from "next/navigation";
import { SiteAnalytics } from "../site-analytics.tsx";
import CursorFX from "../../site/cursor-fx.tsx";
import { COLOR_MODE_INIT_SCRIPT } from "../../site/features/shell/color-mode.ts";
import { OSS_BANNER_INIT_SCRIPT } from "../../site/features/shell/github-stars.ts";
import { THEME_VARIABLES } from "../../site/themes.ts";
import { buildRootMetadata } from "../../site/seo.ts";
import { isLocale, LOCALE_META, SUPPORTED_LOCALES } from "../../site/locale";
import "../../site/styles/packs/core.ts";
import "../../site/styles/packs/frontend.ts";
import type { LocaleLayoutProps, LocalePageProps } from "../route-types";

const themeScript = `(function(){var id="klein";try{id=localStorage.getItem("vibe-guide-theme")||id}catch(e){}var themes=${JSON.stringify(THEME_VARIABLES)};var vars=Object.prototype.hasOwnProperty.call(themes,id)?themes[id]:themes.klein;Object.keys(vars).forEach(function(key){document.documentElement.style.setProperty(key,vars[key])})})();`;

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocalePageProps) {
  const { locale } = await params;
  return buildRootMetadata(locale);
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={LOCALE_META[locale].htmlLang} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: COLOR_MODE_INIT_SCRIPT + themeScript + OSS_BANNER_INIT_SCRIPT,
          }}
        />
      </head>
      <body>
        {children}
        <CursorFX />
        <SiteAnalytics />
      </body>
    </html>
  );
}
