"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { entryPath, withLocale } from "../../site/routes";
import type { Locale } from "../../site/locale";

export default function LocaleNotFound() {
  const params = useParams<{ locale?: string }>();
  const locale: Locale = params.locale === "en" ? "en" : "zh";
  const isEn = locale === "en";
  return (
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
  );
}
