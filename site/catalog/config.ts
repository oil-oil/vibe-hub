import type { CategoryId, MacroId } from "../../src/content/model/types.ts";

export const MACRO_GROUPS = [
  {
    id: "frontend",
    zh: "前端",
    en: "Frontend",
    cats: [
      "网页基础",
      "小程序",
      "按钮与链接",
      "表单",
      "内容展示",
      "弹窗与提示",
      "导航",
      "官网区块",
      "页面布局",
      "CSS 布局",
      "文字",
      "外观",
      "动画",
      "鼠标",
    ],
  },
  {
    id: "backend",
    zh: "后端",
    en: "Backend",
    cats: ["网络与地址", "接口与数据", "数据库", "后端开发", "账号与权限", "上线与排错"],
  },
  {
    id: "product",
    zh: "产品",
    en: "Product",
    cats: ["用户与需求", "产品规划", "数据与验证"],
  },
  {
    id: "testing",
    zh: "测试",
    en: "Testing",
    cats: ["测试"],
  },
  {
    id: "technology",
    zh: "技术栈",
    en: "Tech Stack",
    cats: ["开发工具", "技术栈", "编程语言", "前端框架", "CSS 与组件"],
  },
  {
    id: "ai",
    zh: "AI",
    en: "AI",
    cats: [
      "AI 基础",
      "上下文",
      "请求与输出",
      "Agent 与工具",
      "连接与配置",
      "规则与扩展",
      "权限与运行",
      "性能与成本",
    ],
  },
  { id: "git", zh: "Git", en: "Git", cats: ["Git"] },
  {
    id: "design",
    zh: "视觉与设计",
    en: "Design & Visuals",
    cats: ["设计风格", "数据可视化", "品牌标识", "布光与镜头", "材质与肌理", "色彩与构图"],
  },
] as const satisfies readonly {
  readonly id: MacroId;
  readonly zh: string;
  readonly en: string;
  readonly cats: readonly CategoryId[];
}[];

export const CAT_ORDER = MACRO_GROUPS.flatMap((group) => group.cats);

export const CAT_MACRO = Object.freeze(
  Object.fromEntries(
    MACRO_GROUPS.flatMap((group) => group.cats.map((category) => [category, group.zh])),
  ) as Record<CategoryId, string>,
);

export const CATEGORY_LABELS_EN = {
  网页基础: "Web Basics",
  小程序: "Mini Programs",
  按钮与链接: "Buttons & Links",
  表单: "Forms",
  内容展示: "Content",
  弹窗与提示: "Dialogs & Feedback",
  导航: "Navigation",
  官网区块: "Website Sections",
  页面布局: "Page Layouts",
  "CSS 布局": "CSS Layout",
  文字: "Typography",
  外观: "Visual Styling",
  动画: "Motion",
  鼠标: "Pointer",
  网络与地址: "Web & Addresses",
  接口与数据: "APIs & Data",
  数据库: "Databases",
  后端开发: "Backend Development",
  账号与权限: "Accounts & Access",
  上线与排错: "Launch & Debugging",
  Git: "Git",
  设计风格: "Design Styles",
  数据可视化: "Data Visualization",
  品牌标识: "Brand Identity",
  布光与镜头: "Lighting & Optics",
  材质与肌理: "Materials & Surfaces",
  色彩与构图: "Color & Composition",
  开发工具: "Developer Tools",
  测试: "Testing",
  技术栈: "Tech Stack",
  编程语言: "Programming Languages",
  前端框架: "Frontend Frameworks",
  "CSS 与组件": "CSS & Components",
  用户与需求: "Users & Requirements",
  产品规划: "Product Planning",
  数据与验证: "Product Analytics",
  "AI 基础": "AI Basics",
  上下文: "Context",
  请求与输出: "Requests & Output",
  "Agent 与工具": "Agents & Tools",
  性能与成本: "Performance & Cost",
  连接与配置: "Connections & Configuration",
  规则与扩展: "Rules & Extensions",
  权限与运行: "Permissions & Runtime",
} as const satisfies Record<CategoryId, string>;

/** Terms pinned to the front of their category on the list page. */
export const PIN_FIRST = new Set(["frontend", "backend", "tech-stack", "ai-basics", "prd"]);
