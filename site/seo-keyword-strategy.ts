import type { CategoryId, Locale } from "../src/content/model/types.ts";

export interface SeoKeywordEntry {
  readonly id: string;
  readonly cat: CategoryId;
  readonly cn: string;
  readonly name: string;
  readonly aliases?: readonly string[];
  readonly distinctions?: readonly { readonly label: string }[];
}

const UI_COMPONENT_CATEGORIES = new Set<CategoryId>([
  "按钮与链接",
  "表单",
  "内容展示",
  "弹窗与提示",
  "导航",
]);

const WEB_DEVELOPMENT_CATEGORIES = new Set<CategoryId>([
  "网页基础",
  "网络与地址",
  "接口与数据",
  "上线与排错",
  "数据库",
  "后端开发",
  "账号与权限",
]);

const PRODUCT_CATEGORIES = new Set<CategoryId>(["用户与需求", "产品规划", "数据与验证"]);

const AI_CATEGORIES = new Set<CategoryId>([
  "AI 基础",
  "Agent 与工具",
  "上下文",
  "请求与输出",
  "性能与成本",
]);

/**
 * Reviewed against exact-match Semrush US data on 2026-09-02.
 * Only terms whose unqualified query still matches the page intent belong here;
 * ambiguous words such as Card, State, Token, and Prompt keep a category qualifier.
 */
const ENGLISH_PRIMARY_KEYWORD_OVERRIDES: Readonly<Record<string, string>> = Object.freeze({
  typography: "What Is Typography",
  "input-number": "Number Input",
  "date-picker": "Date Picker",
  "time-picker": "Time Picker",
  "back-top": "Back to Top Button",
  "skip-link": "Skip Link",
  cta: "What Is CTA",
  "text-truncate": "Text Truncate",
  "card-grid-layout": "Card Grid",
  "browser-storage": "Browser Storage",
  css: "What Is CSS",
  "title-tag": "What Is Title Tag",
  "page-metadata": "Page Metadata",
  "app-icon": "What Is App Icon",
  "browser-devtools": "Browser DevTools",
  "env-var": "Env Var",
  deployment: "Deployment",
  "acceptance-criteria": "Acceptance Criteria",
  "test-case": "Test Case",
  "unit-test": "Unit Test",
  "integration-test": "Integration Test",
  "smoke-test": "Smoke Test",
  "regression-test": "Regression Test",
  "test-coverage": "Test Coverage",
  "flaky-test": "Flaky Test",
  monitoring: "Monitoring",
  rollback: "Rollback",
  "feature-flag": "Feature Flag",
  "canary-release": "Canary Release",
  "pull-request": "Pull Request",
  "backend-framework": "Backend Framework",
  "server-log": "Server Logs",
  "user-story": "User Story",
  "use-case": "Use Case",
  "user-flow": "User Flow",
  prd: "PRD",
  "product-backlog": "Product Backlog",
  "product-roadmap": "Product Roadmap",
  "conversion-funnel": "Conversion Funnel",
  "tailwind-css": "What Is Tailwind CSS",
  "context-engineering": "What Is Context Engineering",
  "system-prompt": "System Prompt",
  "conversation-history": "Conversation History",
  "structured-output": "Structured Output",
  "agent-loop": "Agent Loop",
  "style-apple": "Apple HIG",
  "style-bento": "Bento Grid",
  "style-swiss": "Swiss Style",
  "style-flat": "What Is Flat Design",
  "style-material": "What Is Material Design",
  "style-dark-tech": "Dark UI",
  "style-organic": "Organic Design",
  crud: "What Is CRUD",
  "data-type": "Data Type",
  "api-key": "What Is API Key",
  accessibility: "What Is Accessibility",
  atomicity: "Atomicity",
  enqueue: "Enqueue",
  idempotency: "Idempotency",
  "race-condition": "Race Condition",
  "audit-log": "Audit Log",
  "load-testing": "What Is Load Testing",
  backpressure: "Backpressure",
  "distributed-system": "What Is Distributed System",
  "message-queue": "What Is Message Queue",
  "contract-testing": "Contract Testing",
  "database-migration": "Database Migration",
  "product-discovery": "Product Discovery",
  "heuristic-evaluation": "Heuristic Evaluation",
});

function includesToken(value: string, token: string): boolean {
  return value.toLocaleLowerCase("en-US").includes(token.toLocaleLowerCase("en-US"));
}

function englishKeywordStem(entry: SeoKeywordEntry): string {
  const reviewedKeyword = ENGLISH_PRIMARY_KEYWORD_OVERRIDES[entry.id];
  if (reviewedKeyword) return reviewedKeyword;
  const name = entry.name.trim();
  if (UI_COMPONENT_CATEGORIES.has(entry.cat)) return `${name} UI Component`;
  if (entry.cat === "CSS 布局") return `${name} in CSS`;
  if (entry.cat === "文字" || entry.cat === "外观") return `${name} in Web Design`;
  if (entry.cat === "鼠标") return `${name} UI Interaction`;
  if (entry.cat === "动画") return `${name} Web Animation`;
  if (entry.cat === "页面布局") return `${name} Web Layout`;
  if (entry.cat === "官网区块") return `${name} Website Section`;
  if (entry.cat === "小程序")
    return includesToken(name, "mini program") ? name : `${name} in Mini Programs`;
  if (WEB_DEVELOPMENT_CATEGORIES.has(entry.cat)) return `${name} in Web Development`;
  if (entry.cat === "Git") return includesToken(name, "git") ? name : `Git ${name}`;
  if (entry.cat === "开发工具" || entry.cat === "技术栈") return `${name} in Software Development`;
  if (entry.cat === "测试") return `${name} in Software Testing`;
  if (entry.cat === "编程语言") return `${name} Programming Language`;
  if (entry.cat === "前端框架") return `${name} Frontend Framework`;
  if (entry.cat === "CSS 与组件") return `${name} Frontend UI`;
  if (PRODUCT_CATEGORIES.has(entry.cat)) return `${name} in Product Management`;
  if (AI_CATEGORIES.has(entry.cat)) return includesToken(name, "ai") ? name : `${name} in AI`;
  if (entry.cat === "设计风格") return `${name} Web Design Style`;
  return name;
}

function chineseKeyword(entry: SeoKeywordEntry): string {
  const name = entry.cn.trim() || entry.name.trim();
  if (UI_COMPONENT_CATEGORIES.has(entry.cat)) return `${name} UI 组件是什么`;
  if (entry.cat === "CSS 布局") return `${name}在 CSS 中是什么`;
  if (entry.cat === "文字" || entry.cat === "外观") return `${name}在网页设计中是什么`;
  if (entry.cat === "鼠标") return `${name}网页交互是什么`;
  if (entry.cat === "动画") return `${name}网页动画是什么`;
  if (entry.cat === "页面布局") return `${name}网页布局是什么`;
  if (entry.cat === "官网区块") return `${name}官网设计是什么`;
  if (entry.cat === "小程序")
    return name === "小程序" ? `${name}是什么` : `${name}在小程序中是什么`;
  if (entry.cat === "Git") return name === "Git" ? "Git 是什么" : `Git ${name}是什么`;
  if (entry.cat === "测试") return `${name}在软件测试中是什么`;
  if (PRODUCT_CATEGORIES.has(entry.cat)) return `${name}在产品管理中是什么`;
  if (AI_CATEGORIES.has(entry.cat))
    return includesToken(name, "AI") ? `${name}是什么` : `${name}在 AI 中是什么`;
  if (entry.cat === "设计风格") return `${name}网页设计风格是什么`;
  return `${name}是什么`;
}

function uniqueKeywords(values: readonly string[]): string[] {
  const seen = new Set<string>();
  return values.filter((value) => {
    const key = value.trim().toLocaleLowerCase();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function primaryKeywordForEntry(entry: SeoKeywordEntry, locale: Locale): string {
  return locale === "en" ? englishKeywordStem(entry) : chineseKeyword(entry);
}

export function secondaryKeywordsForEntry(entry: SeoKeywordEntry, locale: Locale): string[] {
  const distinction = entry.distinctions?.[0]?.label?.trim();
  if (locale === "en") {
    return uniqueKeywords([
      `What Is ${entry.name}`,
      `${entry.name} Explained`,
      distinction ? `${entry.name} vs ${distinction}` : "",
      `How to Use ${entry.name}`,
      ...(entry.aliases || []).filter((alias) => !/[\u3400-\u9fff]/u.test(alias)),
    ]).slice(0, 4);
  }
  return uniqueKeywords([
    `${entry.cn}是什么`,
    `${entry.name}是什么意思`,
    distinction ? `${entry.cn}和${distinction}的区别` : "",
    `${entry.cn}怎么用`,
    ...(entry.aliases || []).filter((alias) => /[\u3400-\u9fff]/u.test(alias)),
  ]).slice(0, 4);
}

export function metadataKeywordsForEntry(
  entry: SeoKeywordEntry,
  locale: Locale,
  extras: readonly string[] = [],
): string[] {
  const localizedNames =
    locale === "en"
      ? [entry.name, ...(entry.aliases || []).filter((alias) => !/[\u3400-\u9fff]/u.test(alias))]
      : [entry.cn, entry.name, ...(entry.aliases || [])];
  return uniqueKeywords([
    primaryKeywordForEntry(entry, locale),
    ...secondaryKeywordsForEntry(entry, locale),
    ...localizedNames,
    ...extras,
  ]);
}

export function buildSeoEntryTitle(entry: SeoKeywordEntry, locale: Locale): string {
  if (locale === "en") {
    const stem = englishKeywordStem(entry);
    const detailed = /^what is /i.test(stem) ? `${stem}? | VibeHub` : `${stem} Explained | VibeHub`;
    return detailed.length <= 70 ? detailed : `${entry.name} Explained | VibeHub`;
  }
  const bilingual =
    entry.name && entry.name !== entry.cn ? `${entry.cn}（${entry.name}）` : entry.cn;
  return `${bilingual}是什么｜${entry.cat} · VibeHub`;
}
