import type { AppLocale } from "../../app-types";
import type { CategoryId } from "./anti-ai-flavor-types";
import { RecommendedSkillVisual, type RecommendedSkillId } from "./recommended-skill-visuals";

const REPOSITORIES: Readonly<Record<RecommendedSkillId, string>> = {
  "oil-tone": "https://github.com/oil-oil/oil-tone",
  "oil-frontend": "https://github.com/oil-oil/oil-frontend",
};

export function RecommendedSkill({
  category,
  locale,
}: {
  readonly category: CategoryId;
  readonly locale: AppLocale;
}) {
  const skillId: RecommendedSkillId =
    category === "zh" || category === "en" ? "oil-tone" : "oil-frontend";
  const label = locale === "zh" ? `在 GitHub 查看 ${skillId}` : `View ${skillId} on GitHub`;
  const title = locale === "zh" ? "推荐使用的 Skill" : "Recommended Skill";

  return (
    <section
      className="aif-detail-skill-recommendation"
      aria-labelledby="aif-recommended-skill-title"
    >
      <h2 className="section-title" id="aif-recommended-skill-title">
        {title}
      </h2>
      <a href={REPOSITORIES[skillId]} rel="noreferrer" target="_blank" aria-label={label}>
        <RecommendedSkillVisual locale={locale} skillId={skillId} />
      </a>
    </section>
  );
}
