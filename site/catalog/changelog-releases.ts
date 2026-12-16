/** 面向读者的产品更新。只写学习内容、功能和可观察的使用变化；不写内部技术维护或提交标题。 */
import type { ChangelogItem, ChangelogMilestone } from "./changelog.ts";

export const changelogReleases: Record<string, ChangelogMilestone & { items: ChangelogItem[] }> = {
  "2026-12-16": {
    title: "图鉴收录 500 词，新增材质、配色与构图示例",
    titleEn: "500 terms to explore, including materials, color and composition",
    items: [
      {
        icon: "sparkles",
        text: "新增 12 个材质与肌理词条、13 个色彩与构图词条。看金属和玻璃的细节，切换配色，还能打开构图线看看视线会落在哪里。",
        textEn:
          "Explore 12 terms on materials and surfaces and 13 on color and composition. Inspect metal and glass up close, compare palettes and toggle guides to see where your eye lands.",
      },
      {
        icon: "sparkles",
        text: "新增 17 个布光与镜头术语，以及负向提示词和风格参考。看实景图，比较硬光与柔光、广角与长焦。",
        textEn:
          "Explore 17 lighting and optics terms, negative prompts and style references. Compare hard and soft shadows or wide and telephoto perspectives.",
      },
      {
        icon: "sparkles",
        text: "新增 26 个交互示例。试试精简图表、找出标志里的负空间，或拖动滑块改变字重。",
        textEn:
          "Try 26 interactive examples. Simplify a chart, find the hidden shape in a logo, or slide between font weights.",
      },
    ],
  },
  "2026-12-03": {
    title: "新增「棘轮」词条，补充「夹具」中文称呼与检索",
    titleEn: "Added Ratchet entry and Chinese Fixture (夹具) search aliases",
    items: [
      {
        icon: "sparkles",
        text: "新增「棘轮（Ratchet）」词条，配有分步案例、练习与 AI Agent 提示词，讲清存量代码如何通过单向收紧基线做到只减不增。",
        textEn:
          "Added Ratchet with a step-by-step case, practice question, and AI prompt explaining how one-way baselines prevent legacy debt from creeping back.",
      },
      {
        icon: "check",
        text: "在「测试数据与 Fixture」词条补充「夹具」中文说明与检索别名，方便直接搜索「夹具」找到对应内容。",
        textEn:
          "Clarified the Chinese Fixture (夹具) wording and search alias on Test Data and Fixture so readers can find it directly.",
      },
    ],
  },
  "2026-12-01": {
    title: "新增 5 个高频投稿词条，补充英文 AI 口癖与快捷搜索",
    titleEn: "5 new requested terms, more English AI slop tells, and search shortcuts",
    items: [
      {
        icon: "sparkles",
        text: "新增命令面板、滚动条、代码仓库（Repo）、完成定义（DoD）和内部试用（Dogfooding）5 个词条，配有分步图解、练习和可以直接发给 AI Agent 的需求示例。",
        textEn:
          "Added Command Palette, Scrollbar, Repository (Repo), Definition of Done (DoD), and Dogfooding with step-by-step visuals, practice questions, and AI prompts.",
      },
      {
        icon: "bulb",
        text: "「防止 AI 味儿」新增 4 条高频英文口癖识别（Not Just X — It’s Y、破折号与三联排比、Seamless/Robust/Crucial、Moreover/Ultimately），帮助非英文母语读者识别和改写模板化英文。",
        textEn:
          "Added 4 English AI slop patterns to Avoid AI Slop (Not Just X — It’s Y, em-dash triads, filler modifiers like seamless/robust/crucial, and essay transitions).",
      },
      {
        icon: "check",
        text: "支持按 `/` 或 `⌘K` / `Ctrl+K` 快速聚焦顶部搜索框；中文词条的「你可以这样告诉 AI Agent」模块支持切换中英文对照并一键复制；补充 SHA、契约、基线等常见别名与易混淆说明，并移除了顶部交流群入口。",
        textEn:
          "Press `/` or `⌘K` / `Ctrl+K` to focus search from anywhere, switch and copy bilingual AI prompts on Chinese term pages, search added aliases such as SHA and Baseline, and browse a cleaner header with the community group entry removed.",
      },
    ],
  },
  "2026-10-01": {
    title: "新增小程序术语，改进近期词条的图解",
    titleEn: "New mini program terms and clearer visual examples",
    items: [
      {
        icon: "sparkles",
        text: "新增小程序、WXML、WXSS、rpx、页面生命周期和分包加载，配有中英文图解、练习及可以发给 AI Agent 的需求示例。",
        textEn:
          "Added Mini Program, WXML, WXSS, rpx, Page Lifecycle, and Subpackage Loading, with bilingual visual examples, practice questions, and AI prompts.",
      },
      {
        icon: "bulb",
        text: "用同一个预约场景查看小程序运行在哪里、模板和样式各改什么，以及页面宽度、返回操作和代码分包带来的变化。",
        textEn:
          "Follow one booking example to see where mini programs run, what templates and styles control, and how page width, navigation, and code packages affect the result.",
      },
      {
        icon: "check",
        text: "改清近期 AI、后端、网页基础及产品规划词条的案例。可以逐步对照检索依据、授权过程、记录读写和页面改动，理解每一步改变了什么、还需要检查什么。",
        textEn:
          "Revised recent AI, backend, web, and product planning examples. Compare retrieved evidence, authorization, stored records, and page changes step by step to see what changed and what still needs checking.",
      },
    ],
  },
  "2026-09-20": {
    title: "新增 32 个核心术语，配有图解与练习",
    titleEn: "Added 32 core terms with diagrams and practice questions",
    items: [
      {
        icon: "sparkles",
        text: "新增 32 个核心技术术语，涵盖 AI 模型与运维、后端与数据、Web 基础以及产品规划与 Git 协作，配有交互图解、实操练习与向 AI Agent 表达的需求示例。",
        textEn:
          "Added 32 core technical terms across AI foundations, backend data, web essentials, and product planning with Git. Each term includes interactive diagrams, practice questions, and practical AI prompts.",
      },
      {
        icon: "bulb",
        text: "通过图解理解 AI 与后端数据机制：对照查看 RAG 怎样依据检索结果作答，观察评论区隐藏指令怎样干扰回答，以及对象存储与数据库的分工。",
        textEn:
          "Explore how RAG answers from retrieved evidence, how hidden instructions in comments can interfere with an answer, and how object storage and databases divide their responsibilities.",
      },
      {
        icon: "check",
        text: "在原型走查中连续点击验证多页面操作流程；在 Git 冲突时学习核对两边改动、删掉冲突标记并重新提交的完整步骤，并分清未推送时用 reset 回退、已共享时用 revert 对冲的适用场景。",
        textEn:
          "Walk through multi-screen flows interactively with clickable prototypes. For Git conflicts, review both sides, remove markers, and commit cleanly; learn when to reset local commits versus reverting shared ones.",
      },
      {
        icon: "book-2",
        text: "梳理常见排错与规划判断：从错误信息和调用记录定位业务代码，区分缺少有效身份凭证与权限不足，并在向 AI 下达任务时明确改动边界。",
        textEn:
          "Use error messages and call records to locate app code, distinguish missing valid credentials from insufficient permission, and specify the scope of an AI task.",
      },
    ],
  },
  "2026-09-09": {
    title: "新增哈希与指针，支持明暗切换",
    titleEn: "New Hash and Pointer entries, plus light and dark modes",
    items: [
      {
        icon: "sparkles",
        text: "新增「哈希」和「指针」词条，配有图解、练习和可以直接运行的验证命令。",
        textEn:
          "Added Hash and Pointer entries with diagrams, practice questions, and commands you can run yourself.",
      },
      {
        icon: "bulb",
        text: "可以逐步看到文件内容变化后哈希怎样改变、页面为什么仍加载旧文件，以及共用配置被误改后怎样恢复。",
        textEn:
          "Follow how a content hash changes, why a page can still load an old file, and how to recover when shared settings are edited by mistake.",
      },
      {
        icon: "check",
        text: "新增白天与黑夜模式切换，术语图解和示例卡片随模式调整配色。",
        textEn: "Switch between light and dark modes, with matching term diagrams and examples.",
      },
      {
        icon: "check",
        text: "练习答对后，可以在新标签页打开对应术语；配置文件词条补充运行设置与项目规则的区别。",
        textEn:
          "After a correct answer, open the term in a new tab. The Configuration File entry clarifies runtime settings versus project rules.",
      },
    ],
  },
  "2026-09-06": {
    title: "新增质量门禁、功能权益和 PostgreSQL 三个词条",
    titleEn: "Added Quality Gate, Entitlement, and PostgreSQL terms",
    items: [
      {
        icon: "sparkles",
        text: "新增质量门禁、功能权益和 PostgreSQL 词条，配有图解与练习。",
        textEn:
          "Added Quality Gate, Entitlement, and PostgreSQL entries with visual examples and practice questions.",
      },
      {
        icon: "bulb",
        text: "可以逐步查看代码为何不能合并、付费后为何仍不能导出，以及订单为什么保存失败。",
        textEn:
          "Explore why a merge is blocked, why an export remains locked after payment, and why an order cannot be saved.",
      },
      {
        icon: "check",
        text: "调整练习选项顺序，让答题更侧重理解内容。",
        textEn: "Varied answer positions so practice focuses on understanding the content.",
      },
    ],
  },
  "2026-09-05": {
    version: "v0.3.0",
    title: "测试词条更容易找了",
    titleEn: "Testing terms are easier to find",
    items: [
      {
        icon: "sparkles",
        text: "首页增加独立的「测试」入口，新增契约测试、数据库迁移等 5 个词条。",
        textEn:
          "Added a dedicated Testing section and five entries, including Contract Testing and Database Migration.",
      },
      {
        icon: "bulb",
        text: "改清 AI 工具相关词条的解释，补充常见叫法和容易混淆的概念。",
        textEn:
          "Clarified AI tool entries with common names and comparisons between similar concepts.",
      },
    ],
  },
  "2026-09-02": {
    version: "v0.2.2",
    title: "新增 20 个后端与系统相关词条",
    titleEn: "20 new backend and system terms",
    summary: "新增 20 个词条，帮助理解数据怎样保存、多人同时操作时会遇到什么问题。",
    summaryEn:
      "Added 20 backend system terms covering data transactions, concurrency, and architecture.",
    items: [
      {
        icon: "sparkles",
        text: "新增原子性、分布式系统、背压、熔断机制、事务等 20 个后端核心词条",
        textEn:
          "Added 20 core backend terms including atomicity, distributed systems, and circuit breakers",
      },
      {
        icon: "bulb",
        text: "通过图解查看数据保存和多个系统协作时的过程",
        textEn:
          "Added intuitive state flow diagrams for data transactions and distributed interactions",
      },
    ],
  },
  "2026-08-31": {
    version: "v0.2.1",
    title: "新增 11 个 AI 工具相关词条",
    titleEn: "11 new AI tool terms",
    summary: "补充使用 AI 工具时常见的名称和设置说明。",
    summaryEn: "Integrated 11 essential AI tool & developer workflow terms into the catalog.",
    items: [
      {
        icon: "sparkles",
        text: "新增 API 代理、Base URL、配置文件、Hook、子代理等 11 个高频词条",
        textEn:
          "Added 11 AI tool terms including API proxy, base URL, config file, hook, and subagent",
      },
      {
        icon: "bulb",
        text: "拆解真实工具调用流程，帮助初学者看懂 Agent 运行时的提示与配置",
        textEn: "Explained realistic tool calling and permission flows for agent environments",
      },
    ],
  },
  "2026-08-28": {
    title: "练习范围选择更方便",
    titleEn: "Easier practice selection",
    items: [
      {
        icon: "check",
        text: "调整练习范围的下拉菜单，让手机和电脑上的选择方式保持一致。",
        textEn:
          "Updated the practice menu for a consistent selection experience on phones and computers.",
      },
    ],
  },
  "2026-08-27": {
    title: "练习模块支持分类筛选",
    titleEn: "Practice Category Filtering",
    summary: "可以只练习某一类题目，集中复习还不熟悉的内容。",
    summaryEn: "Filter practice questions by topic for focused review.",
    items: [
      {
        icon: "sparkles",
        text: "选择想复习的分类，只练习这一类题目",
        textEn: "Added domain filters for targeted self-assessment across categories",
      },
    ],
  },
  "2026-08-24": {
    title: "新增页面元素选取工具推荐",
    titleEn: "A tool recommendation for selecting page elements",
    summary: "在前端与界面类术语中引入 Selector Pro，帮助直观选取元素与样式。",
    summaryEn: "Integrated Selector Pro tool recommendations across relevant term categories.",
    items: [
      {
        icon: "sparkles",
        text: "在前端与界面类术语中增加 Selector Pro 辅助模块推荐",
        textEn: "Introduced Selector Pro tool cards across frontend and UI term entries",
      },
    ],
  },
  "2026-08-21": {
    title: "词条说明与分享预览更新",
    titleEn: "Clearer term descriptions and sharing previews",
    items: [
      {
        icon: "bulb",
        text: "改清词条说明，调整分享链接时显示的预览卡片。",
        textEn: "Clarified term descriptions and updated link-sharing previews.",
      },
    ],
  },
  "2026-08-20": {
    title: "新增词条与可操作的图解",
    titleEn: "New terms and interactive examples",
    summary: "新增 11 个词条，配合可以调节和观察变化的图解理解概念。",
    summaryEn: "Explore 11 new entries with visual examples you can adjust and observe.",
    items: [
      {
        icon: "sparkles",
        text: "新增无障碍、API 密钥、对比度、情绪板、占位符等 11 个核心词条",
        textEn:
          "Added 11 terms including accessibility, API key, contrast, moodboard, and placeholder",
      },
      {
        icon: "bulb",
        text: "为词条增加可操作的图解，支持调节参数、观察变化",
        textEn: "Equipped terms with interactive visual workbenches for real-time observation",
      },
      {
        icon: "check",
        text: "改写生硬的词条说明，让解释更自然、易懂",
        textEn: "Cleaned up artificial phrasing to keep descriptions in a natural human voice",
      },
    ],
  },
  "2026-08-17": {
    title: "新增工具应用常用词条",
    titleEn: "New terms for building tools",
    items: [
      {
        icon: "sparkles",
        text: "新增 CRUD、字段和数据类型，帮助理解记录的增删改查和填写内容。",
        textEn:
          "Added CRUD, Field, and Data Type to explain how records are managed and what their fields contain.",
      },
    ],
  },
  "2026-08-15": {
    title: "新增 17 个 Web 基础词条",
    titleEn: "Added 17 Web Foundation Terms",
    summary: "新增 17 个 Web 运行机制词汇，帮助理解页面结构、样式、缓存与元数据。",
    summaryEn: "Added 17 web foundation terms covering structure, styling, caching, and metadata.",
    items: [
      {
        icon: "sparkles",
        text: "新增 DOM、CSS、Cookie、缓存、页面元数据等 17 个 Web 基础关键概念",
        textEn: "Added 17 web foundation terms (DOM, CSS, Cookie, Cache, Metadata, Sitemap, etc.)",
      },
    ],
  },
  "2026-08-07": {
    title: "设计风格与版式布局词条",
    titleEn: "Design Styles & Layouts",
    summary: "扩充现代网页主流的版式布局与经典设计流派词条。",
    summaryEn: "Expanded design styles with masonry, split-screen, Art Deco, and Brutalism.",
    items: [
      {
        icon: "sparkles",
        text: "新增瀑布流布局、分屏布局、Art Deco 风格、野兽派风格等版式词条",
        textEn: "Added masonry, split-screen, Art Deco, and Brutalist design terms",
      },
    ],
  },
  "2026-08-04": {
    title: "发布与部署策略系列",
    titleEn: "Deployment Strategies",
    summary: "上线蓝绿部署与金丝雀发布词条，优化全站目录筛选定位。",
    summaryEn: "Added blue-green deployment and canary release terms, refined sticky filters.",
    items: [
      {
        icon: "sparkles",
        text: "新增蓝绿部署与金丝雀发布策略词条，帮助理解现代发布风险控制",
        textEn: "Added blue-green deployment and canary release terms for deployment risk control",
      },
      {
        icon: "check",
        text: "浏览较长的目录时，分类筛选栏会保留在顶部，方便切换。",
        textEn: "Category filters stay at the top while browsing long lists.",
      },
    ],
  },
  "2026-08-02": {
    title: "「防止 AI 味儿」专区上线",
    titleEn: "Anti-AI Flavor Guide Launched",
    summary: "系统梳理中英文高频 AI 写作口癖与界面模板感，给出直接有效的修正指导。",
    summaryEn: "Launched the Anti-AI Flavor guide to help identify and fix recurring AI slop.",
    items: [
      {
        icon: "sparkles",
        text: "正式上线「防止 AI 味儿」专区，梳理中英文常见 AI 口癖、界面模板感与改法",
        textEn: "Launched Anti-AI Flavor guide covering AI slop tells, UI templates, and revisions",
      },
      {
        icon: "bulb",
        text: "为每类口癖提供真实的 Agent 请求示例与前后对比",
        textEn: "Provided actionable agent prompts and before/after comparisons for each slop tell",
      },
    ],
  },
  "2026-07-30": {
    title: "本地术语收藏功能上线",
    titleEn: "Local Favorites Launched",
    summary: "无需登录即可在浏览器本地收藏重点术语，支持随时分类回顾。",
    summaryEn: "Added local term favorites with offline persistence and smooth transitions.",
    items: [
      {
        icon: "sparkles",
        text: "无需登录即可收藏词条，并按分类回顾已收藏的内容",
        textEn: "Save terms without signing in and review your favorites by category",
      },
      {
        icon: "check",
        text: "调整目录与详情页之间的切换动画",
        textEn: "Smoothed transitions between catalog and detail views",
      },
    ],
  },
  "2026-07-28": {
    version: "v0.1.0",
    title: "首批词条与练习上线",
    titleEn: "The first terms and practice questions are here",
    items: [
      {
        icon: "sparkles",
        text: "正式发布首批 244 个核心前端、设计、Git 与产品概念基础图鉴",
        textEn: "Released the baseline catalog of 244 foundational frontend, design, and git terms",
      },
      {
        icon: "sparkles",
        text: "新增 30 道初学者交互练习题，支持随机刷题与即时正误反馈",
        textEn: "Added 30 beginner-friendly interactive practice questions with immediate feedback",
      },
    ],
  },
  "2026-07-26": {
    title: "支持英文阅读，新增 VibeHub Skill",
    titleEn: "English Localization & VibeHub Skill",
    summary: "增加完整中英文双语支持，并上线可与 Coding Agent 联动的 VibeHub Skill。",
    summaryEn: "Added full English localization, locale detection, and VibeHub Skill.",
    items: [
      {
        icon: "sparkles",
        text: "可以切换中文和英文，网站会记住语言选择",
        textEn: "Switch between Chinese and English; the site remembers your language choice",
      },
      {
        icon: "sparkles",
        text: "推出 VibeHub Skill 协同指南，支持与常用 Coding Agent 联动边做边学",
        textEn: "Introduced VibeHub Skill to learn terminology directly within agent workflows",
      },
    ],
  },
  "2026-07-24": {
    title: "真实用户语录与一键复制 AI 提示词",
    titleEn: "User Quotes & Copyable Prompts",
    summary: "为每个词条加入「你可能会对 AI 说的话」及可直接发送给 AI 的提示词。",
    summaryEn: "Added authentic user-voice quotes and copyable AI prompts across term pages.",
    items: [
      {
        icon: "bulb",
        text: "引入「你可能会对 AI 说的话」真实人话语录，帮助用户从想要的效果找词条",
        textEn: "Added authentic 'You might say' quotes to identify terms from observed effects",
      },
      {
        icon: "sparkles",
        text: "上线一键复制 AI 提示词功能，学完可直接粘贴发给 Agent",
        textEn: "Added one-click copyable AI prompts ready to send directly to coding agents",
      },
      {
        icon: "check",
        text: "优化站内智能搜索，支持按别名、拼音和自然效果描述模糊查找",
        textEn: "Enhanced search ranking to support aliases, descriptions, and natural phrasing",
      },
    ],
  },
  "2026-07-22": {
    title: "VibeHub 首个版本亮相",
    titleEn: "Introducing VibeHub",
    items: [
      {
        icon: "sparkles",
        text: "用通俗解释和图解认识做网页、做产品时遇到的术语，帮助初学者向 AI 表达需求。",
        textEn:
          "Learn terms encountered while building websites and products through plain-language explanations and diagrams.",
      },
      {
        icon: "bulb",
        text: "首个版本开放体验，可以浏览词条并尝试页面交互。",
        textEn:
          "The first version is available to explore, with term pages and interactive examples.",
      },
    ],
  },
};
