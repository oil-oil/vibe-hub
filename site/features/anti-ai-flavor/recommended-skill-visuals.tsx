import type { AppLocale } from "../../app-types";

export type RecommendedSkillId = "oil-tone" | "oil-frontend";

function OilToneVisual({ locale }: { readonly locale: AppLocale }) {
  const text =
    locale === "zh"
      ? {
          subtitle: "让 AI 文案保持真实、平实、完整和易读",
          before: "修改前",
          beforeLine1: "单文件 HTML 的结构：",
          beforeLine2: "简单，但不随意",
          after: "修改后",
          afterLine1: "单文件 HTML",
          afterLine2: "的基本结构",
        }
      : {
          subtitle: "Keep AI-written copy factual, plain, complete, and readable",
          before: "BEFORE",
          beforeLine1: "Single-file HTML:",
          beforeLine2: "Simple, yet intentional",
          after: "AFTER",
          afterLine1: "The basics of a",
          afterLine2: "single-file HTML page",
        };

  return (
    <svg
      aria-hidden="true"
      className="aif-skill-visual"
      viewBox="0 0 1200 400"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="1200" height="400" rx="28" fill="#f6f2ea" />
      <path d="M0 319H704" stroke="#d8d0c4" />
      <path d="M704 52V348" stroke="#d8d0c4" />

      <g transform="translate(60 60)">
        <text
          x="0"
          y="78"
          fill="#1f1e1b"
          fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', sans-serif"
          fontSize="88"
          fontWeight="750"
        >
          oil-tone
        </text>
        <text
          x="2"
          y="134"
          fill="#4d4943"
          fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', sans-serif"
          fontSize={locale === "zh" ? "28" : "24"}
        >
          {text.subtitle}
        </text>

        <g transform="translate(2 190)">
          <rect x="0" y="0" width="110" height="34" rx="17" fill="#1f1e1b" />
          <text
            x="55"
            y="23"
            textAnchor="middle"
            fill="#f6f2ea"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="15"
          >
            FACTS
          </text>
          <rect x="122" y="0" width="128" height="34" rx="17" fill="#e6ded2" />
          <text
            x="186"
            y="23"
            textAnchor="middle"
            fill="#4d4943"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="15"
          >
            LANGUAGE
          </text>
          <rect x="262" y="0" width="140" height="34" rx="17" fill="#e6ded2" />
          <text
            x="332"
            y="23"
            textAnchor="middle"
            fill="#4d4943"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="15"
          >
            STRUCTURE
          </text>
        </g>
      </g>

      <g transform="translate(752 64)">
        <text
          x="0"
          y="30"
          fill="#8c8175"
          fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', sans-serif"
          fontSize="18"
        >
          {text.before}
        </text>
        <text
          x="0"
          y="70"
          fill="#6f6860"
          fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', sans-serif"
          fontSize="23"
        >
          {text.beforeLine1}
        </text>
        <text
          x="0"
          y="104"
          fill="#6f6860"
          fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', sans-serif"
          fontSize="23"
        >
          {text.beforeLine2}
        </text>
        <path d="M-3 94L248 111" stroke="#e85d3f" strokeWidth="4" strokeLinecap="round" />
        <path d="M0 146H388" stroke="#d8d0c4" />
        <text
          x="0"
          y="192"
          fill="#e85d3f"
          fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', sans-serif"
          fontSize="18"
          fontWeight="650"
        >
          {text.after}
        </text>
        <text
          x="0"
          y="238"
          fill="#1f1e1b"
          fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', sans-serif"
          fontSize={locale === "zh" ? "29" : "26"}
          fontWeight="680"
        >
          {text.afterLine1}
        </text>
        <text
          x="0"
          y="276"
          fill="#1f1e1b"
          fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', sans-serif"
          fontSize={locale === "zh" ? "29" : "26"}
          fontWeight="680"
        >
          {text.afterLine2}
        </text>
      </g>
    </svg>
  );
}

function OilFrontendVisual({ locale }: { readonly locale: AppLocale }) {
  const text =
    locale === "zh"
      ? {
          subtitle: "给前端 Agent 使用的产品界面与代码规范",
          line1: "同时检查用户任务、数据状态、界面结构和代码归属。",
          line2: "新实现接管以后，删除旧状态、旧样式和兼容分支。",
          pills: ["任务与信息", "状态与数据", "组件与代码"],
          action: "明确点名后启用",
        }
      : {
          subtitle: "Product interface and code rules for frontend agents",
          line1: "Checks user tasks, data state, interface structure, and code ownership together.",
          line2: "Removes stale state, styles, and compatibility branches after replacement.",
          pills: ["Tasks & info", "State & data", "Components & code"],
          action: "Invoke by name",
        };

  return (
    <svg
      aria-hidden="true"
      className="aif-skill-visual"
      viewBox="0 0 1200 420"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id={`aif-skill-grid-${locale}`}
          width="28"
          height="28"
          patternUnits="userSpaceOnUse"
        >
          <path d="M28 0H0V28" fill="none" stroke="#e7e4dc" strokeWidth="1" />
        </pattern>
        <pattern
          id={`aif-skill-dots-${locale}`}
          width="12"
          height="12"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="3" cy="3" r="1.8" fill="#171917" opacity=".22" />
        </pattern>
        <clipPath id={`aif-skill-bounds-${locale}`}>
          <rect x="10" y="10" width="1180" height="400" rx="28" />
        </clipPath>
      </defs>

      <g clipPath={`url(#aif-skill-bounds-${locale})`}>
        <rect width="1200" height="420" fill="#fbfaf6" />
        <rect width="1200" height="420" fill={`url(#aif-skill-grid-${locale})`} opacity=".7" />
        <circle cx="110" cy="65" r="210" fill="#fff" opacity=".72" />

        <g fontFamily="Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', sans-serif">
          <text x="66" y="140" fill="#171917" fontSize="72" fontWeight="700" letterSpacing="-2.6">
            oil-frontend
          </text>
          <rect x="64" y="164" width="540" height="18" rx="4" fill="#f3c95f" opacity=".9" />
          <text
            x="66"
            y="189"
            fill="#171917"
            fontSize={locale === "zh" ? "30" : "26"}
            fontWeight="650"
          >
            {text.subtitle}
          </text>
          <text x="66" y="244" fill="#4f534e" fontSize={locale === "zh" ? "21" : "18"}>
            {text.line1}
          </text>
          <text x="66" y="278" fill="#4f534e" fontSize={locale === "zh" ? "21" : "18"}>
            {text.line2}
          </text>

          <g transform="translate(66 322)" fontSize="17" fontWeight="620">
            {text.pills.map((pill, index) => {
              const x = index * 162;
              return (
                <g key={pill} transform={`translate(${x} 0)`}>
                  <rect
                    width="150"
                    height="38"
                    rx="19"
                    fill="#fff"
                    stroke="#cfcbc1"
                    strokeWidth="1.5"
                  />
                  <text x="75" y="25" fill="#343733" textAnchor="middle">
                    {pill}
                  </text>
                </g>
              );
            })}
          </g>
        </g>

        <rect x="728" y="72" width="422" height="290" rx="40" fill="#f3c95f" />
        <rect
          x="1035"
          y="88"
          width="92"
          height="92"
          rx="22"
          fill={`url(#aif-skill-dots-${locale})`}
        />
        <path
          d="M754 337c74-33 142-36 204-9 53 23 102 24 168 1"
          fill="none"
          stroke="#171917"
          strokeWidth="3"
          strokeLinecap="round"
          opacity=".22"
        />
        <image
          href="/assets/anti-ai-flavor/frontend-subject.webp"
          x="690"
          y="-2"
          width="474"
          height="474"
          preserveAspectRatio="xMidYMid meet"
        />

        <g fontFamily="Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', sans-serif">
          <rect x="960" y="352" width="182" height="38" rx="19" fill="#171917" />
          <text x="1051" y="377" fill="#fff" fontSize="16" fontWeight="650" textAnchor="middle">
            {text.action}
          </text>
        </g>
      </g>

      <rect
        x="10"
        y="10"
        width="1180"
        height="400"
        rx="28"
        fill="none"
        stroke="#cac6bc"
        strokeWidth="2"
      />
    </svg>
  );
}

export function RecommendedSkillVisual({
  locale,
  skillId,
}: {
  readonly locale: AppLocale;
  readonly skillId: RecommendedSkillId;
}) {
  return skillId === "oil-tone" ? (
    <OilToneVisual locale={locale} />
  ) : (
    <OilFrontendVisual locale={locale} />
  );
}
