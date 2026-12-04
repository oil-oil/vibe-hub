import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "monorepo",
  name: "Monorepo",
  cn: "单仓多包",
  cat: "技术栈",
  detailKind: "technology",
  aliases: ["单一代码库", "多包仓库", "Monorepo 仓库", "Workspaces"],
  quote: "这个项目里同时有 apps/web、apps/admin 和 packages/ui，改一个按钮怎么两个网站都变了？",
  tagline: "把多个相关应用和共享代码包放在同一个代码仓库里统一管理的项目组织方式。",
  desc: "当官网、管理后台和共享组件库放在同一个仓库时，修改共享包里的按钮代码后，引用它的两个应用可以直接拿到同一份更新，不必先发包再逐仓升级。把代码放在同一个仓库不代表必须打包成一个程序或同时上线，但改动共享包前需要核对受影响的每个子应用。",
  learning: {
    assumes: "知道一个 Git 仓库里可以存放项目代码和子目录。",
    outcome:
      "能在带有 apps/ 和 packages/ 的仓库里分辨改单个应用与改共享包的影响范围，并知道同仓不等于必须一起部署。",
  },
  distinctions: [
    {
      targetId: "repository",
      label: "普通单应用仓库",
      text: "普通{c:repository}通常只维护一个独立应用；{c:monorepo}在同一个仓库内通过工作区配置同时管理多个子应用和共享包。",
    },
    {
      targetId: "tech-stack",
      label: "技术栈",
      text: "{c:tech-stack}回答项目选用哪些语言、框架和工具；{c:monorepo}回答多个应用与共享代码包怎样在仓库目录里组织和协作。",
    },
  ],
  references: [
    {
      title: "Workspaces 工作区",
      title_en: "Workspaces",
      source: "pnpm",
      url: "https://pnpm.io/workspaces",
    },
    {
      title: "npm Workspaces 说明",
      title_en: "npm Workspaces",
      source: "npm",
      url: "https://docs.npmjs.com/cli/v11/using-npm/workspaces",
    },
  ],
  lessonPractice: {
    title:
      "仓库里包含 apps/web、apps/admin 和共享包 packages/ui。你为了调整官网样式，直接改了 packages/ui 里的 Button 组件。验收时应该重点确认什么？",
    options: [
      {
        id: "check-all-consumers",
        label: "分别检查 apps/web 和 apps/admin 的按钮样式与构建，确认后台没有被意外改坏",
        correct: true,
        feedback:
          "对。packages/ui 是共享包，改动会同时影响所有引用它的应用；验收不能只看官网，还要确认后台不受副作用影响。",
      },
      {
        id: "only-check-web",
        label: "只需要打开 apps/web 验收，因为这次任务目标只是调整官网页面样式",
        correct: false,
        feedback:
          "虽然目标是官网，但改动落在共享包里；不检查 apps/admin 可能会把样式回归带进管理后台。",
      },
      {
        id: "redeploy-everything",
        label: "必须把仓库里所有应用和后端接口打包成同一个服务一起重新部署",
        correct: false,
        feedback:
          "单仓多包不等于单体应用；各子应用仍可独立构建和部署，但凡受共享包影响的应用才需要验证与按需发布。",
      },
    ],
    en: {
      title:
        "A repository contains apps/web, apps/admin, and a shared packages/ui library. To tweak the marketing site, you edited Button inside packages/ui. What should you verify?",
      options: [
        {
          id: "check-all-consumers",
          label:
            "Check button appearance and builds in both apps/web and apps/admin to catch unintended regressions",
          correct: true,
          feedback:
            "Correct. Because packages/ui is shared, edits flow to every consuming app; verifying only one site misses regressions in the other.",
        },
        {
          id: "only-check-web",
          label:
            "Verify only apps/web because the requested visual change was intended for the marketing site",
          correct: false,
          feedback:
            "The edit touched a shared package, not a web-only file; skipping apps/admin can silently break the admin UI.",
        },
        {
          id: "redeploy-everything",
          label:
            "Bundle every app and backend service in the repository into one combined server before deploying",
          correct: false,
          feedback:
            "A monorepo is not a monolith; each app can still build and deploy independently, though affected apps must be tested.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "这个仓库是单仓多包结构。我只想改 apps/web 里的首页按钮样式，不想影响 apps/admin。请先确认按钮组件是不是来自共享包 packages/ui；如果是，优先在 apps/web 传入局部样式或扩展属性，不要直接破坏共享默认样式。改完后分别跑受影响子包的检查并说明改动范围。",
    en: {
      title: "You can say this to an AI Agent",
      text: "This repository is a monorepo. I only want to change the homepage button styling in apps/web without affecting apps/admin. First check whether Button comes from the shared packages/ui package; if it does, customize it in apps/web or add an opt-in variant instead of changing the shared default. Run checks for every affected workspace and report the blast radius.",
    },
  },
  demo: '<div class="tech-card-visual tc-monorepo"><div class="tc-mono-repo"><small>my-product/</small><div class="tc-mono-grid"><span>apps/web</span><span>apps/admin</span></div><div class="tc-mono-shared"><b>packages/ui</b><em>两处共用</em></div></div><div class="tc-foot">同仓共享代码 · 子应用仍可独立构建</div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "改子应用还是改共享包？看单仓多包的影响范围",
      visualKind: "monorepo",
    },
    {
      type: "plain-explanation",
      title: "单仓多包解决什么问题，又带来什么边界",
      items: [
        {
          title: "多项目共用代码，不必反复发包",
          text: "把共享组件、工具函数和类型定义放在 packages/ 下，apps/ 里的官网和后台可以直接通过工作区引用，改一次就能同步联调。",
        },
        {
          title: "命令要分清针对根目录还是某个子包",
          text: "根目录通常有工作区配置文件（如 pnpm-workspace.yaml 或 package.json 中的 workspaces），启动开发服务或构建时常会指定具体子包，避免每次把全部项目都跑一遍。",
        },
        {
          title: "改共享包必须核对全部使用方",
          text: "共享带来效率，也放大了改动半径。修改 packages/ 里的公共组件或类型后，要确认引用它的每个应用都没有报错或跑版。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "单仓多包不是单体应用（Monolith）。单体应用是把所有业务打成一个程序一起运行；单仓多包只是把源码放在同一个代码仓库里，里面的官网、后台和接口服务依然可以各自独立构建、测试和部署。反过来，如果项目本来只有一个独立网站，强行拆成单仓多包只会增加配置复杂度。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["tech-stack", "lockfile", "build", "ci"],
    },
  ],
  en: {
    quote:
      "This repo has apps/web, apps/admin, and packages/ui—why did editing one button change both websites?",
    tagline:
      "A repository structure that manages multiple related apps and shared packages together in one codebase.",
    desc: "When a marketing site, admin console, and shared UI library live in one repository, updating a shared component immediately reaches both apps without publishing intermediate packages. Sharing a repository does not force every app to deploy as one monolith, but editing a shared package means checking every app that consumes it.",
    demo: '<div class="tech-card-visual tc-monorepo"><div class="tc-mono-repo"><small>my-product/</small><div class="tc-mono-grid"><span>apps/web</span><span>apps/admin</span></div><div class="tc-mono-shared"><b>packages/ui</b><em>shared by both</em></div></div><div class="tc-foot">Shared code in one repo · apps still build independently</div></div>',
    learning: {
      assumes: "You know a Git repository holds project source files and subdirectories.",
      outcome:
        "You can tell the blast radius of editing an app folder versus a shared package in a monorepo, and know that one repository does not mean one deployment.",
    },
    distinctions: [
      {
        targetId: "repository",
        label: "Single-app repository",
        text: "A single-app {c:repository} typically tracks one standalone project, whereas a {c:monorepo} uses workspaces to coordinate multiple apps and shared packages inside one repository.",
      },
      {
        targetId: "tech-stack",
        label: "Tech Stack",
        text: "{c:tech-stack} describes which languages, frameworks, and tools a project uses; {c:monorepo} describes how multiple apps and shared packages are organized inside one repository.",
      },
    ],
    modules: [
      {
        type: "concept-visual",
        title: "Editing an app vs. a shared package: inspect monorepo impact",
        visualKind: "monorepo",
      },
      {
        type: "plain-explanation",
        title: "What a monorepo solves and what you need to watch",
        items: [
          {
            title: "Share code across apps without repeated package publishing",
            text: "Shared UI components, utilities, and types live under packages/ so apps/web and apps/admin import them directly via workspaces and stay in sync.",
          },
          {
            title: "Target the right workspace when running commands",
            text: "A root workspace config such as pnpm-workspace.yaml connects the folders. Dev and build commands often filter to one app so you do not rebuild everything unnecessarily.",
          },
          {
            title: "Shared edits widen the blast radius",
            text: "Changing a shared component or type affects every consumer. Always verify each app that imports the package before finishing.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "A monorepo is not a monolith. A monolith deploys everything as one tightly coupled runtime, whereas apps in a monorepo can still build, test, and deploy independently. Conversely, a single standalone website rarely needs monorepo tooling upfront.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["tech-stack", "lockfile", "build", "ci"],
      },
    ],
  },
  prerequisites: ["repository", "dependency", "tech-stack"],
});
