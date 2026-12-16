/**
 * Shared lexical search for the site UI and Agent API.
 * No embeddings / LLM — field-weighted ranking + intent synonyms + quote phrases.
 * Safe for the full catalog (~200 entries) in memory.
 */
/* Default search corpus is the light list payload (enough for ranking fields).
 * Callers that need the full server catalog should pass `entries` explicitly. */
import { LIST_ENTRIES } from "./catalog/generated/list-entries.ts";
import type { CatalogListItem, Distinction, LearningGoal } from "../src/content/model/types.ts";

export interface SearchEntry extends CatalogListItem {
  readonly learning?: LearningGoal;
  readonly distinctions?: readonly Distinction[];
}
type WeightedField = readonly [string, string, number];
interface SearchIndexEntry<Entry extends SearchEntry = SearchEntry> {
  readonly id: string;
  readonly entry: Entry;
  readonly fields: Readonly<Record<string, string>>;
  readonly weighted: readonly WeightedField[];
  readonly blob: string;
  readonly aliases: readonly string[];
  readonly quote: string;
}
interface SearchResult<Entry extends SearchEntry = SearchEntry> {
  readonly entry: Entry;
  readonly score: number;
  readonly matchedFields: readonly string[];
}

interface SearchCatalogBaseOptions {
  readonly query?: string;
  readonly category?: string;
  readonly limit?: number;
  readonly minScore?: number;
}

interface SearchCatalogOptions<
  Entry extends SearchEntry = SearchEntry,
> extends SearchCatalogBaseOptions {
  readonly entries?: readonly Entry[];
}

const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "or",
  "the",
  "versus",
  "vs",
  "for",
  "to",
  "of",
  "in",
  "on",
  "with",
  "is",
  "are",
  "be",
  "和",
  "或",
  "还是",
  "以及",
  "一个",
  "一种",
  "这个",
  "那个",
  "什么",
  "怎么",
  "如何",
  "可以",
  "需要",
  "帮我",
  "一下",
  "就是",
  "那种",
]);

/**
 * Extra search-only aliases. These do not change displayed aliases or page copy.
 * Prefer phrases people actually type when they don't know the term name.
 */
const SEARCH_EXTRA_TERMS: Readonly<Record<string, readonly string[]>> = Object.freeze({
  "back-top": ["返回顶部", "回到顶部", "回顶部", "一键回顶", "back to top"],
  skeleton: ["骨架屏", "灰色占位", "内容占位", "loading skeleton", "占位骨架"],
  spinner: ["加载中", "转圈", "转圈圈", "loading", "加载圈圈", "请稍候"],
  "style-dark-tech": ["暗色模式", "深色模式", "dark mode", "夜间模式", "黑色主题", "暗黑模式"],
  commit: ["git 提交", "git commit", "提交代码", "保存版本", "提交改动", "commit 代码"],
  git: ["版本管理", "版本控制工具", "代码版本"],
  branch: ["git 分支", "开分支", "切分支", "新建分支"],
  merge: ["合并分支", "git merge", "分支合并", "合入主分支"],
  "pull-request": ["拉取请求", "合并请求", "提 pr", "开 pr", "code review", "代码评审"],
  push: ["推送代码", "git push", "推到远程"],
  pull: ["拉取代码", "git pull", "拉最新"],
  clone: ["克隆仓库", "git clone", "拉仓库"],
  deployment: ["上线", "发布上线", "部署上线", "发布网站", "怎么上线", "部署到线上", "给别人访问"],
  modal: ["登录弹窗", "确认弹窗", "中间弹框", "对话框", "弹层", "popup"],
  drawer: ["侧滑面板", "底部抽屉", "bottom sheet", "从侧面滑出"],
  "sidebar-layout": ["侧边栏", "左侧菜单", "后台布局", "侧栏布局"],
  toast: ["轻提示", "底部提示", "短暂提示", "snackbar"],
  notification: ["系统通知", "消息通知", "通知中心"],
  tooltip: ["鼠标提示", "悬停说明", "小气泡提示"],
  hover: ["鼠标悬停", "鼠标放上去", "悬浮变色", "hover 效果"],
  focus: ["键盘焦点", "聚焦状态", "tab 焦点"],
  switch: ["开关按钮", "一拨就开", "立即开关", "toggle"],
  checkbox: ["多选框", "勾选框", "打勾"],
  radio: ["单选项", "只能选一个"],
  select: ["下拉框", "下拉选择", "选择框"],
  dropdown: ["下拉菜单", "更多操作菜单", "操作下拉"],
  form: ["提交表单", "填写表单", "表单提交"],
  "data-validation": ["表单校验", "输入校验", "校验规则", "验证表单"],
  button: ["点一下", "操作按钮", "提交按钮"],
  breadcrumb: ["面包屑导航", "路径导航", "层级路径"],
  pagination: ["分页器", "翻页", "页码"],
  tabs: ["标签页", "选项卡", "tab 切换"],
  empty: ["空状态", "没有数据", "暂无内容"],
  alert: ["警告条", "错误提示条", "页面提示"],
  progress: ["进度条", "完成进度", "加载进度"],
  carousel: ["轮播图", "幻灯片", "banner 轮播"],
  upload: ["上传文件", "传图", "文件上传"],
  "date-picker": ["选日期", "日期选择", "日历选择"],
  "time-picker": ["选时间", "时间选择"],
  "auto-complete": ["自动补全", "输入建议", "搜索建议"],
  authentication: ["登录注册", "用户登录", "身份验证", "鉴权登录"],
  authorization: ["权限控制", "角色权限", "能不能访问"],
  database: ["存数据", "数据库", "持久化存储"],
  api: ["接口", "调用接口", "后端接口", "API 接口"],
  https: ["安全连接", "ssl", "https 证书", "加密访问"],
  "env-var": ["环境变量", "env", "密钥配置", ".env"],
  domain: ["域名", "绑域名", "自定义域名"],
  dns: ["域名解析", "解析域名", "A 记录"],
  cdn: ["内容分发", "静态加速", "cdn 加速"],
  npm: ["装依赖", "安装包", "package.json"],
  terminal: ["命令行", "终端", "黑窗口"],
  markdown: ["md", "md 文档", "readme"],
  react: ["react 框架", "reactjs"],
  nextjs: ["next", "next.js", "nextjs 框架"],
  "tailwind-css": ["tailwind", "原子化 css"],
  "vibe-coding": ["氛围编程", "vibe coding", "用自然语言写代码"],
  "ai-agent": ["ai 代理", "智能体", "agent"],
  "ai-basics": ["大模型", "llm", "人工智能基础"],
  token: ["token 计费", "字数 token"],
  mcp: ["model context protocol", "mcp 协议"],
  skill: ["skill", "agent skill", "技能包"],
  route: ["路由", "接口路由", "后端路由"],
  sql: ["sql 查询", "写 sql"],
  serverless: ["无服务器", "云函数", "serverless 函数"],
  "server-log": ["服务端日志", "看日志", "排查日志"],
  mvp: ["最小可行产品", "先做 mvp"],
  prd: ["产品需求", "需求文档", "写 prd"],
  "user-flow": ["用户流程", "操作路径", "流程图"],
  flex: ["弹性布局", "flex 布局", "flexbox"],
  grid: ["网格布局", "css grid"],
  margin: ["外边距", "外间距"],
  padding: ["内边距", "内间距"],
  sticky: ["吸顶", "粘性定位", "滚动吸顶"],
  position: ["定位", "绝对定位", "相对定位"],
  "z-index": ["层级", "叠在上面", "遮挡层级"],
  transition: ["过渡动画", "缓动过渡"],
  animation: ["动画效果", "关键帧动画"],
  "border-radius": ["圆角", "圆角边框"],
  shadow: ["阴影", "投影", "卡片阴影"],
  opacity: ["透明度", "半透明"],
  "text-truncate": ["文字省略", "超出省略", "ellipsis"],
  "backdrop-blur": ["毛玻璃", "背景模糊", "frosted glass"],
  hero: ["首屏", "头图区", "主视觉"],
  cta: ["行动号召", "立即开始按钮", "转化按钮"],
  faq: ["常见问题", "问答区"],
  pricing: ["价格表", "定价方案"],
  "social-proof": ["社会认同", "客户评价墙", "信任背书"],
  navbar: ["顶部导航", "导航栏"],
  header: ["页头", "网站头部"],
  footer: ["页脚", "网站底部"],
  "skip-link": ["无障碍", "a11y", "可访问性", "跳到正文", "键盘导航"],
  disabled: ["禁用状态", "灰掉不能点"],
  active: ["按下状态", "激活状态"],
  drag: ["拖拽", "拖放", "drag and drop"],
  cursor: ["鼠标样式", "手型光标"],
  selection: ["文字选中", "选中高亮"],
  badge: ["角标", "红点", "未读数"],
  tag: ["标签", "分类标签"],
  card: ["卡片", "信息卡片"],
  table: ["表格", "数据表"],
  list: ["列表", "条目列表"],
  image: ["图片", "插图组件"],
  icon: ["图标", "icon"],
  video: ["视频播放", "嵌入视频"],
  popover: ["气泡卡片", "点击浮层"],
  popconfirm: ["二次确认", "确认气泡"],
  result: ["结果页", "成功失败页"],
  steps: ["步骤条", "分步流程"],
  anchor: ["锚点导航", "页内目录"],
  menu: ["功能菜单", "侧栏菜单"],
  collapse: ["折叠面板", "展开收起"],
  segmented: ["分段控件", "分段切换"],
  rate: ["星级评分", "打分星星"],
  slider: ["滑杆", "拖动滑块"],
  textarea: ["多行输入", "大段文字输入"],
  "input-number": ["数字输入", "数量加减"],
  "color-picker": ["选颜色", "颜色选择器"],
  cascader: ["级联选择", "省市区选择"],
  "tree-select": ["树形选择"],
  tree: ["树形结构", "树控件"],
  timeline: ["时间线", "历程时间轴"],
  descriptions: ["描述列表", "详情字段"],
  statistic: ["统计数字", "数据指标"],
  avatar: ["头像", "用户头像"],
  file: ["文件项", "附件条目"],
  quote: ["引用块", "原话引用"],
  label: ["字段标签", "表单标签"],
  link: ["超链接", "文字链接"],
  typography: ["字体排版", "文字层级"],
  divider: ["分割线", "分隔线"],
  space: ["留白", "间距系统"],
  input: ["输入框", "文本框", "单行输入"],
  frontend: ["前端", "前端开发"],
  backend: ["后端", "后端开发"],
  "tech-stack": ["技术栈", "技术选型"],
  javascript: ["js", "java script"],
  typescript: ["ts", "类型脚本"],
  python: ["py"],
  vue: ["vuejs", "vue.js"],
  "shadcn-ui": ["shadcn", "组件库 shadcn"],
  "backend-framework": ["后端框架", "服务端框架"],
  http: ["http 请求", "请求响应"],
  json: ["json 数据", "json 格式"],
  url: ["网址", "链接地址"],
  diff: ["代码差异", "改动对比", "git diff"],
  stash: ["暂存改动", "git stash"],
  worktree: ["工作树", "git worktree"],
  gitignore: ["忽略文件", ".gitignore"],
  "context-window": ["上下文窗口", "上下文长度"],
  "system-prompt": ["系统提示词", "system prompt"],
  "tool-calling": ["工具调用", "function calling"],
  "streaming-response": ["流式输出", "边生成边显示"],
  "rate-limit": ["限流", "请求频率限制"],
  "token-cost": ["token 费用", "调用成本"],
  multimodal: ["多模态", "看图说话"],
  "conversation-history": ["对话历史", "聊天记录上下文"],
  "structured-output": ["结构化输出", "json 输出"],
  "stateless-request": ["无状态请求", "每次重新带上下文"],
  "react-pattern": ["react 模式", "推理行动观察"],
  "agent-loop": ["agent 循环", "代理循环"],
  "response-speed": ["响应速度", "生成速度"],
  "context-engineering": ["上下文工程", "上下文编排"],
  "sub-agent": ["子代理", "subagent"],
});

/**
 * Phrase → preferred entry ids (hard boost).
 * Used when users describe a job instead of naming a component.
 */
const INTENT_PHRASES = Object.freeze([
  { phrase: "返回顶部", ids: ["back-top"] },
  { phrase: "回到顶部", ids: ["back-top"] },
  { phrase: "回顶部", ids: ["back-top"] },
  { phrase: "暗色模式", ids: ["style-dark-tech"] },
  { phrase: "深色模式", ids: ["style-dark-tech"] },
  { phrase: "dark mode", ids: ["style-dark-tech"] },
  { phrase: "夜间模式", ids: ["style-dark-tech"] },
  { phrase: "git 提交", ids: ["commit", "git"] },
  { phrase: "提交代码", ids: ["commit"] },
  { phrase: "保存版本", ids: ["commit"] },
  { phrase: "登录弹窗", ids: ["modal", "authentication"] },
  { phrase: "确认删除", ids: ["modal", "popconfirm"] },
  { phrase: "骨架屏", ids: ["skeleton"] },
  { phrase: "加载中", ids: ["spinner", "skeleton"] },
  { phrase: "转圈", ids: ["spinner"] },
  { phrase: "上线", ids: ["deployment"] },
  { phrase: "发布网站", ids: ["deployment"] },
  { phrase: "给别人访问", ids: ["deployment", "domain"] },
  { phrase: "鼠标放上去", ids: ["hover"] },
  { phrase: "悬浮变色", ids: ["hover"] },
  { phrase: "一拨就开", ids: ["switch"] },
  { phrase: "点一下立即生效", ids: ["switch"] },
  { phrase: "选完统一保存", ids: ["checkbox", "form"] },
  { phrase: "下拉菜单", ids: ["dropdown", "select"] },
  { phrase: "侧边栏", ids: ["sidebar-layout", "menu"] },
  { phrase: "底部抽屉", ids: ["drawer"] },
  { phrase: "bottom sheet", ids: ["drawer"] },
  { phrase: "表单校验", ids: ["data-validation", "form"] },
  { phrase: "环境变量", ids: ["env-var"] },
  { phrase: "拉取请求", ids: ["pull-request"] },
  { phrase: "合并请求", ids: ["pull-request"] },
  { phrase: "合并分支", ids: ["merge"] },
  { phrase: "面包屑", ids: ["breadcrumb"] },
  { phrase: "无障碍", ids: ["skip-link"] },
  { phrase: "a11y", ids: ["skip-link"] },
  { phrase: "可访问性", ids: ["skip-link"] },
  { phrase: "登录注册", ids: ["authentication"] },
  { phrase: "权限", ids: ["authorization", "authentication"] },
  { phrase: "接口", ids: ["api", "http", "route"] },
  { phrase: "数据库", ids: ["database", "sql"] },
  { phrase: "域名", ids: ["domain", "dns"] },
  { phrase: "部署", ids: ["deployment"] },
  { phrase: "轮播", ids: ["carousel"] },
  { phrase: "空状态", ids: ["empty"] },
  { phrase: "进度条", ids: ["progress"] },
  { phrase: "角标", ids: ["badge"] },
  { phrase: "红点", ids: ["badge"] },
  { phrase: "吸顶", ids: ["sticky"] },
  { phrase: "毛玻璃", ids: ["backdrop-blur", "style-glass"] },
  { phrase: "氛围编程", ids: ["vibe-coding"] },
  { phrase: "vibe coding", ids: ["vibe-coding"] },
  { phrase: "智能体", ids: ["ai-agent"] },
  { phrase: "大模型", ids: ["ai-basics", "token"] },
  { phrase: "流式输出", ids: ["streaming-response"] },
  { phrase: "工具调用", ids: ["tool-calling"] },
  { phrase: "系统提示词", ids: ["system-prompt"] },
  { phrase: "上下文窗口", ids: ["context-window"] },
  { phrase: "技术栈", ids: ["tech-stack"] },
  { phrase: "最小可行", ids: ["mvp"] },
  { phrase: "需求文档", ids: ["prd"] },
  { phrase: "用户流程", ids: ["user-flow"] },
]);

function unique<T>(values: readonly (T | null | undefined | false)[]): T[] {
  return [...new Set(values.filter((value): value is T => Boolean(value)))];
}

export function normalizeSearchText(value: unknown): string {
  return String(value || "")
    .normalize("NFKC")
    .toLocaleLowerCase()
    .replace(/[^\p{Letter}\p{Number}]+/gu, " ")
    .trim();
}

function plain(value: unknown): string {
  return String(value || "")
    .replace(/\{c:([\w-]+)\}/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Tokenize for multi-word queries.
 * Keep the full normalized query as the primary phrase token.
 * CJK bigrams are computed separately for soft coverage (not as free OR tokens).
 */
export function searchTokens(query: unknown): string[] {
  const normalized = normalizeSearchText(query);
  if (!normalized) return [];
  const parts = normalized
    .split(/\s+/)
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token));
  return unique([normalized, ...parts]);
}

function cjkBigrams(value: unknown): string[] {
  const grams: string[] = [];
  for (const segment of String(value || "").match(/[\p{Script=Han}]+/gu) || []) {
    if (segment.length === 1) {
      grams.push(segment);
      continue;
    }
    for (let index = 0; index < segment.length - 1; index += 1) {
      grams.push(segment.slice(index, index + 2));
    }
  }
  return grams;
}

/** Soft CJK similarity: require enough shared bigrams to avoid random 2-char hits. */
function cjkCoverageScore(queryValue: string, fieldValue: string): number {
  const queryGrams = cjkBigrams(queryValue);
  if (queryGrams.length < 3) return 0;
  const hits = queryGrams.filter((gram) => fieldValue.includes(gram)).length;
  const coverage = hits / queryGrams.length;
  if (hits < 3 || coverage < 0.45) return 0;
  return coverage;
}

function fieldIncludes(fieldValue: string, needle: string): boolean {
  if (!fieldValue || !needle) return false;
  return fieldValue.includes(needle);
}

/**
 * Score how well a normalized field matches a query.
 * Used by lesson search and journey search so behavior stays aligned.
 */
export function scoreFieldMatch(
  fieldValue: string,
  normalizedQuery: string,
  tokens: readonly string[],
  weight: number,
): number {
  if (!fieldValue || !weight) return 0;
  if (fieldValue === normalizedQuery) return weight * 2.4;
  if (fieldValue.startsWith(normalizedQuery) && normalizedQuery.length >= 2) return weight * 1.6;
  if (fieldIncludes(fieldValue, normalizedQuery)) return weight;

  if (tokens.length > 1) {
    const significant = tokens.filter((token) => token !== normalizedQuery && token.length >= 2);
    if (significant.length) {
      const hits = significant.filter((token) => fieldIncludes(fieldValue, token));
      if (hits.length) {
        const coverage = hits.length / significant.length;
        /* Prefer AND coverage; partial multi-token still contributes weakly. */
        return Math.round(weight * coverage * (coverage === 1 ? 0.85 : 0.35));
      }
    }
  }

  /* Long Chinese natural-language queries: soft bigram overlap (journeys + plain phrases). */
  const soft = cjkCoverageScore(normalizedQuery, fieldValue);
  if (soft > 0) return Math.round(weight * soft * 0.72);
  return 0;
}

function buildEntryIndex<Entry extends SearchEntry>(entry: Entry): SearchIndexEntry<Entry> {
  const extra = SEARCH_EXTRA_TERMS[entry.id] || [];
  const aliases = unique([...(entry.aliases || []), ...extra]);
  const quote = plain(entry.quote || "");
  const title = plain(entry.cn || entry.name || "");
  const name = plain(entry.name || "");
  const id = normalizeSearchText(entry.id);
  const fields = {
    id,
    title: normalizeSearchText(title),
    name: normalizeSearchText(name),
    aliases: normalizeSearchText(aliases.join(" ")),
    quote: normalizeSearchText(quote),
    category: normalizeSearchText(entry.cat || ""),
    tagline: normalizeSearchText(plain(entry.tagline)),
    description: normalizeSearchText(plain(entry.desc)),
    learning: normalizeSearchText(plain(entry.learning?.outcome || entry.searchOutcome || "")),
    distinctions: normalizeSearchText(
      (entry.distinctions || []).map((item) => plain(item.text || item.label || "")).join(" "),
    ),
  };

  /* Weighted searchable fields — title/aliases/quote beat long body text. */
  const weighted: WeightedField[] = [
    ["id", fields.id, 120],
    ["title", fields.title, 115],
    ["secondaryTitle", fields.name, 105],
    ["aliases", fields.aliases, 100],
    ["quote", fields.quote, 88],
    ["category", fields.category, 42],
    ["tagline", fields.tagline, 58],
    ["description", fields.description, 22],
    ["learning", fields.learning, 30],
    ["distinctions", fields.distinctions, 26],
  ];

  const blob = normalizeSearchText(
    [
      fields.id,
      fields.title,
      fields.name,
      fields.aliases,
      fields.quote,
      fields.category,
      fields.tagline,
      fields.description,
      fields.learning,
      fields.distinctions,
    ].join(" "),
  );

  return {
    id: entry.id,
    entry,
    fields,
    weighted,
    blob,
    aliases,
    quote,
  };
}

let cachedIndex: readonly SearchIndexEntry[] | null = null;
let cachedEntriesRef: readonly SearchEntry[] | null = null;

function getSearchIndex<Entry extends SearchEntry>(
  entries?: readonly Entry[],
): readonly SearchIndexEntry<Entry>[] {
  const source = (entries || LIST_ENTRIES) as readonly Entry[];
  /* Rebuild only when the array identity changes (module-level catalog is stable). */
  if (cachedIndex && cachedEntriesRef === source) {
    return cachedIndex as readonly SearchIndexEntry<Entry>[];
  }
  cachedEntriesRef = source;
  cachedIndex = source.map(buildEntryIndex);
  return cachedIndex as readonly SearchIndexEntry<Entry>[];
}

function intentBoosts(normalizedQuery: string): Map<string, number> {
  const boosts = new Map<string, number>();
  for (const item of INTENT_PHRASES) {
    const phrase = normalizeSearchText(item.phrase);
    if (!phrase) continue;
    if (
      normalizedQuery === phrase ||
      normalizedQuery.includes(phrase) ||
      phrase.includes(normalizedQuery)
    ) {
      const strength =
        normalizedQuery === phrase ? 220 : fieldIncludes(normalizedQuery, phrase) ? 160 : 90;
      for (const id of item.ids) {
        boosts.set(id, Math.max(boosts.get(id) || 0, strength));
      }
    }
  }
  return boosts;
}

/**
 * Score a single indexed entry. Returns { score, matchedFields }.
 */
export function scoreIndexedEntry(
  indexed: SearchIndexEntry,
  query: string,
  boosts: ReadonlyMap<string, number> = new Map(),
): { score: number; matchedFields: string[] } {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return { score: 0, matchedFields: [] };

  const tokens = searchTokens(query);
  let score = 0;
  const matchedFields = [];

  for (const [name, value, weight] of indexed.weighted) {
    const fieldScore = scoreFieldMatch(value, normalizedQuery, tokens, weight);
    if (fieldScore > 0) {
      score += fieldScore;
      matchedFields.push(name);
    }
  }

  /* Multi-token AND across the whole blob — helps "git 提交", "dark mode". */
  const significant = tokens.filter((token) => token !== normalizedQuery && token.length >= 2);
  if (significant.length > 1) {
    const hits = significant.filter((token) => indexed.blob.includes(token));
    if (hits.length === significant.length) score += 48;
    else if (hits.length) score += Math.round(18 * (hits.length / significant.length));
  }

  const boost = boosts.get(indexed.id) || 0;
  if (boost) {
    score += boost;
    if (!matchedFields.includes("intent")) matchedFields.push("intent");
  }

  return { score, matchedFields };
}

/**
 * Search catalog entries. Returns [{ entry, score, matchedFields }, ...] sorted by score.
 * Empty query returns entries in catalog order with score 0 (browse mode for Agent API).
 */
function runSearchCatalog({
  query = "",
  entries,
  category,
  limit = Infinity,
  minScore = 1,
}: SearchCatalogOptions = {}): SearchResult[] {
  const source = entries || LIST_ENTRIES;
  const filtered = category ? source.filter((entry) => entry.cat === category) : source;
  const index = getSearchIndex(source).filter((item) => !category || item.entry.cat === category);
  const trimmed = String(query || "").trim();

  if (!trimmed) {
    const browsed = filtered.map((entry) => ({
      entry,
      score: 0,
      matchedFields: [],
    }));
    return Number.isFinite(limit) ? browsed.slice(0, limit) : browsed;
  }

  const boosts = intentBoosts(normalizeSearchText(trimmed));
  const ranked = index
    .map((indexed, order) => {
      const { score, matchedFields } = scoreIndexedEntry(indexed, trimmed, boosts);
      return { entry: indexed.entry, score, matchedFields, order };
    })
    .filter((item) => item.score >= minScore)
    .sort((left, right) => right.score - left.score || left.order - right.order);

  return Number.isFinite(limit) ? ranked.slice(0, limit) : ranked;
}

export function searchCatalog<Entry extends SearchEntry>(
  options: SearchCatalogOptions<Entry> & { readonly entries: readonly Entry[] },
): SearchResult<Entry>[];
export function searchCatalog(options?: SearchCatalogOptions): SearchResult[];
export function searchCatalog(options: SearchCatalogOptions = {}): SearchResult[] {
  return runSearchCatalog(options);
}

/** Convenience: just the matching entry objects, best first. */
type SearchEntriesOptions<Entry extends SearchEntry = SearchEntry> = Omit<
  SearchCatalogOptions<Entry>,
  "query"
>;

export function searchEntries<Entry extends SearchEntry>(
  query: string,
  options: SearchEntriesOptions<Entry> & { readonly entries: readonly Entry[] },
): Entry[];
export function searchEntries(query: string, options?: SearchEntriesOptions): SearchEntry[];
export function searchEntries(query: string, options: SearchEntriesOptions = {}): SearchEntry[] {
  return runSearchCatalog({ query, ...options }).map((item) => item.entry);
}

/** Lightweight suggestions when the main search is empty. */
interface SuggestionOptions<Entry extends SearchEntry = SearchEntry> {
  readonly limit?: number;
  readonly entries?: readonly Entry[];
}

export function suggestEntries<Entry extends SearchEntry>(
  query: string,
  options: SuggestionOptions<Entry> & { readonly entries: readonly Entry[] },
): Entry[];
export function suggestEntries(query: string, options?: SuggestionOptions): SearchEntry[];
export function suggestEntries(
  query: string,
  { limit = 5, entries }: SuggestionOptions = {},
): SearchEntry[] {
  const normalized = normalizeSearchText(query);
  if (!normalized || normalized.length < 2) return [];
  const index = getSearchIndex(entries);
  const scored = index
    .map((indexed) => {
      let score = 0;
      if (indexed.fields.title!.includes(normalized) || normalized.includes(indexed.fields.title!))
        score += 50;
      if (indexed.fields.name!.includes(normalized)) score += 40;
      if (indexed.fields.aliases!.includes(normalized)) score += 45;
      if (indexed.fields.id!.includes(normalized)) score += 35;
      /* Soft prefix on short titles for typos like "modl" → modal is not handled; keep lexical. */
      const title = indexed.fields.title!;
      if (title && normalized.length >= 2) {
        let shared = 0;
        const max = Math.min(title.length, normalized.length);
        for (let i = 0; i < max; i += 1) {
          if (title[i] === normalized[i]) shared += 1;
          else break;
        }
        if (shared >= 2) score += shared * 8;
      }
      return { entry: indexed.entry, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.entry);
  return scored;
}

/** Expose for tests / debugging. */
export function __getSearchExtras() {
  return { SEARCH_EXTRA_TERMS, INTENT_PHRASES, STOP_WORDS };
}
