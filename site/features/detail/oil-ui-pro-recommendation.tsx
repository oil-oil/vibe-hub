import type { AppLocale } from "../../app-types";

const promotion = {
  zh: {
    href: "https://ui.oiloil.org/",
    sectionLabel: "工具与支持",
    linkLabel: "了解 Oil UI Pro 界面设计 Skill",
    alt: "Oil UI Pro：把 AI 的设计能力发挥到极限。完整版多了交互、布局、配图、动效和反复评审。",
  },
  en: {
    href: "https://ui.oiloil.org/en/",
    sectionLabel: "Tools and support",
    linkLabel: "Explore Oil UI Pro, a UI design skill for AI",
    alt: "Oil UI Pro. Push AI’s design skills to the limit. Usability, existing projects and stricter review.",
  },
};

export function OilUiProRecommendation({ locale }: { readonly locale: AppLocale }) {
  const { href, sectionLabel, linkLabel, alt } = promotion[locale];

  return (
    <section className="oil-ui-pro-recommendation" aria-label={sectionLabel}>
      <a
        className="oil-ui-pro-banner"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={linkLabel}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/assets/services/oil-ui-pro-banner-${locale}.webp`}
          alt={alt}
          width="1600"
          height="560"
          loading="lazy"
        />
      </a>
    </section>
  );
}
