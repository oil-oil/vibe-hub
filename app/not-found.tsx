import "../app/globals.css";
import Image from "next/image";
import Link from "next/link";
import { catalog } from "../site/catalog/index.ts";

import { buildNotFoundMetadata } from "../site/seo";

/* 404:页面走丢了。风格与主站一致:清爽、现代、留白 */
export const metadata = buildNotFoundMetadata();

export default function NotFound() {
  return (
    <div className="nf-page">
      <nav className="nav">
        <Link className="vh-logo" href="/">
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
        <h1 className="nf-title">这一页走丢了</h1>
        <p className="nf-desc">
          你要找的页面不存在,或者搬了家。别慌,回首页慢慢翻,{catalog.size} 个条目都在。
        </p>
        <div className="nf-actions">
          <Link className="btn btn-primary" href="/">
            回到首页
          </Link>
          <Link className="btn btn-outline" href="/button">
            先看看「按钮 Button」
          </Link>
        </div>
      </main>
    </div>
  );
}
