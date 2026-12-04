import "@fontsource-variable/manrope";
import "./globals.css";
import "../site/styles/tabler-icons-subset.css";
import Image from "next/image";
import Link from "next/link";
import { headers } from "next/headers";
import type { Metadata } from "next";
import { buildNotFoundMetadata } from "../site/seo";
import { entryPath, withLocale } from "../site/routes";
import type { Locale } from "../site/locale";

interface NotFoundRoute {
  locale: Locale;
  path: string;
}

async function notFoundRoute(): Promise<NotFoundRoute> {
  const requestHeaders = await headers();
  const locale = requestHeaders.get("x-vibehub-locale") === "en" ? "en" : "zh";
  const path = requestHeaders.get("x-vibehub-path") || (locale === "en" ? "/en" : "/");
  return { locale, path };
}

export async function generateMetadata(): Promise<Metadata> {
  const { locale, path } = await notFoundRoute();
  /* Next adds the single 404 noindex tag for this routing-level page. */
  return buildNotFoundMetadata(locale, path, { includeRobots: false });
}

/* Next's routing-level 404 bypasses the dynamic [locale] root layout. */
export default async function GlobalNotFound() {
  const { locale } = await notFoundRoute();
  const isEn = locale === "en";
  return (
    <html lang={isEn ? "en-US" : "zh-CN"}>
      <body>
        <div className="nf-page">
          <nav className="nav">
            <Link className="vh-logo" href={withLocale("/", locale)}>
              <Image
                className="vh-logo-mark"
                src="/assets/vh-logo-v4-tight.png"
                alt=""
                width="30"
                height="30"
              />
              <span className="vh-word">
                Vibe<b>Hub</b>
              </span>
            </Link>
          </nav>
          <main className="nf-main">
            <Image className="nf-img" src="/assets/empty-box.png" alt="" width={500} height={400} />
            <div className="nf-code">404</div>
            <h1 className="nf-title">{isEn ? "We couldn’t find this page" : "这一页走丢了"}</h1>
            <p className="nf-desc">
              {isEn
                ? "The page may have moved, or the link may be incorrect. You can return to the glossary and keep exploring."
                : "你要找的页面不存在，或者搬了家。可以回到术语图鉴继续找。"}
            </p>
            <div className="nf-actions">
              <Link className="btn btn-primary" href={withLocale("/", locale)}>
                {isEn ? "Back to the glossary" : "回到首页"}
              </Link>
              <Link className="btn btn-outline" href={entryPath("button", locale)}>
                {isEn ? "Explore Button" : "先看看「按钮 Button」"}
              </Link>
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
