import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "dependency",
  name: "Dependency",
  cn: "依赖",
  cat: "开发工具",
  aliases: ["依赖包", "Dependency"],
  tagline: "项目声明会使用的外部代码包，通常由包管理器按清单安装",
  desc: "克隆项目后，package.json 记录项目声明的依赖，锁文件记录解析出的具体版本；包管理器据此准备本地安装目录。源码仓库通常不提交 node_modules。遇到 Cannot find module 可以先看依赖是否安装，再按项目提示启动并核对实际报错。",
  quote: "刚下载好的项目一运行就报找不到模块，是代码坏了吗？",
  learning: {
    assumes: "见过项目需要先运行安装命令，或遇到过模块找不到的报错。",
    outcome: "能判断模块找不到时是先装依赖、版本不对，还是代码本身写错。",
  },
  distinctions: [
    {
      label: "npm",
      text: "npm 是安装和管理依赖的工具；依赖是它装进项目里的那些代码包本身。",
    },
    {
      label: "自己写的源码",
      text: "依赖是项目声明并由包管理器解析的外部包；自己写的文件直接属于项目仓库。两者都可能需要重新构建或刷新后才能看到改动。",
    },
  ],
  references: [
    {
      title: "关于依赖（npm 文档）",
      title_en: "About dependencies (npm Docs)",
      source: "npm",
      url: "https://docs.npmjs.com/about-dependencies",
    },
  ],
  lessonPractice: {
    title: "新克隆的项目运行 npm start 时报 Cannot find module 'react'。下一步怎么做？",
    options: [
      {
        id: "install-first",
        label: "先运行 npm install 安装依赖，再重新启动项目",
        correct: true,
        feedback: "对。克隆下来的项目通常不含依赖本身，只含记录；先安装再运行是正常流程。",
      },
      {
        id: "rewrite-code",
        label: "让 AI 把 import react 的代码删掉重写",
        correct: false,
        feedback: "报错说明依赖没装，不是代码写错；删代码会破坏功能。",
      },
      {
        id: "reinstall-node",
        label: "重新安装 Node.js，因为模块找不到是环境问题",
        correct: false,
        feedback:
          "Node.js 存在时，先装项目依赖；node 本身缺失会有不同的报错（command not found）。",
      },
    ],
    en: {
      title:
        "A newly cloned project reports Cannot find module 'react' when running npm start. What should happen next?",
      options: [
        {
          id: "install-first",
          label: "Run npm install first, then start the project again",
          correct: true,
          feedback:
            "Correct. A cloned project usually contains the dependency records, not the packages themselves. Installing first is the normal flow.",
        },
        {
          id: "rewrite-code",
          label: "Ask AI to rewrite the code without importing react",
          correct: false,
          feedback:
            "The error says dependencies are missing, not that the code is wrong; removing imports breaks the feature.",
        },
        {
          id: "reinstall-node",
          label: "Reinstall Node.js because a missing module is an environment problem",
          correct: false,
          feedback:
            "When Node.js exists, install the project's dependencies first; a missing node itself produces a different error (command not found).",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "刚克隆的项目运行时报 Cannot find module。请先运行安装依赖的命令，确认依赖清单里的包都装好，再重新启动。如果安装失败，说明是哪个包装不上、为什么，不要改业务代码绕过。",
    en: {
      title: "You can say this to an AI Agent",
      text: "The freshly cloned project reports Cannot find module. Run the dependency install command first, confirm every package in the manifest is installed, then start again. If installation fails, explain which package failed and why instead of working around it in business code.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-dep-card"><div class="wf-dep-mini"><div class="wf-dep-mini-head"><b>my-first-page/</b><code>npm install</code></div><div class="wf-dep-mini-tree"><span>package.json <i>记录清单</i></span><span>src/</span><span class="ok">node_modules/ <i>已安装</i></span></div></div><small>安装后依赖才真正进入项目</small></div>',
  modules: [
    {
      type: "concept-visual",
      title: "从克隆到启动：依赖在哪一步进入项目",
      visualKind: "dependency",
    },
    {
      type: "plain-explanation",
      title: "依赖为什么需要单独安装",
      items: [
        {
          title: "项目只存清单，不存依赖本身",
          text: "仓库里通常只有一份记录文件，写着项目需要哪些包和版本；依赖本体按需下载，不进版本库。",
        },
        {
          title: "安装准备本机的依赖目录",
          text: "包管理器读取清单和锁文件，下载或复用所需包并准备本地安装目录；新克隆项目或依赖变化后，通常要按项目说明重新安装。",
        },
        {
          title: "报错对应不同原因",
          text: "Cannot find module 先怀疑没装依赖；装过仍报错，再看版本是否匹配、是不是代码引用路径写错。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "安装成功不代表项目能跑：还需要版本满足要求、配置完整。安装失败时，先看清是哪个包、网络问题还是版本冲突，再决定重试还是调整版本。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["npm", "semantic-versioning"],
    },
  ],
  en: {
    quote: "I just downloaded the project and it reports a missing module. Is the code broken?",
    tagline:
      "External code packages a project declares it will use, usually installed from its manifest by a package manager",
    desc: "After cloning a project, package.json declares its dependencies and a lockfile records resolved versions; the package manager prepares a local install directory from them. Repositories usually do not commit node_modules. If you see Cannot find module, first check whether dependencies were installed, then start the project as documented and inspect the actual error.",
    learning: {
      assumes: "You have seen projects require an install step, or hit a missing-module error.",
      outcome:
        "You can tell whether a missing-module error means dependencies were never installed, the version is wrong, or the code itself is broken.",
    },
    distinctions: [
      {
        label: "npm",
        text: "npm is the tool that installs and manages dependencies; a dependency is one of the packages it installs into the project.",
      },
      {
        label: "Your own source code",
        text: "Dependencies are external packages declared and resolved by the package manager; your own files belong to the project repository. Changes to either may need a rebuild or refresh before they appear.",
      },
    ],
    lessonPractice: {
      title:
        "A newly cloned project reports Cannot find module 'react' when running npm start. What should happen next?",
      options: [
        {
          id: "install-first",
          label: "Run npm install first, then start the project again",
          correct: true,
          feedback:
            "Correct. A cloned project usually contains the dependency records, not the packages themselves. Installing first is the normal flow.",
        },
        {
          id: "rewrite-code",
          label: "Ask AI to rewrite the code without importing react",
          correct: false,
          feedback:
            "The error says dependencies are missing, not that the code is wrong; removing imports breaks the feature.",
        },
        {
          id: "reinstall-node",
          label: "Reinstall Node.js because a missing module is an environment problem",
          correct: false,
          feedback:
            "When Node.js exists, install the project's dependencies first; a missing node itself produces a different error (command not found).",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "The freshly cloned project reports Cannot find module. Run the dependency install command first, confirm every package in the manifest is installed, then start again. If installation fails, explain which package failed and why instead of working around it in business code.",
    },
    demo: '<div class="wf-card wf-dep-card"><div class="wf-dep-mini"><div class="wf-dep-mini-head"><b>my-first-page/</b><code>npm install</code></div><div class="wf-dep-mini-tree"><span>package.json <i>the list</i></span><span>src/</span><span class="ok">node_modules/ <i>installed</i></span></div></div><small>Dependencies enter the project only after installing</small></div>',
    modules: [
      {
        type: "concept-visual",
        title: "From clone to start: when dependencies enter the project",
        visualKind: "dependency",
      },
      {
        type: "plain-explanation",
        title: "Why dependencies need a separate install step",
        items: [
          {
            title: "The project stores a list, not the packages",
            text: "The repository usually tracks a manifest and may track a lockfile; the install directory is commonly generated locally rather than committed.",
          },
          {
            title: "Installing prepares the local dependency directory",
            text: "The package manager reads the manifest and lockfile, downloads or reuses required packages, and prepares a local install directory. A fresh clone or dependency change usually needs installation as documented by the project.",
          },
          {
            title: "Errors map to different causes",
            text: "Cannot find module first suggests dependencies were never installed. If it persists after installing, check the version match and whether the import path is wrong.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What success does not guarantee",
        text: "A successful install does not mean the project runs: versions must still match and configuration must be complete. When installation fails, identify which package failed and why before retrying or adjusting versions.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["npm", "semantic-versioning"],
      },
    ],
  },
  prerequisites: ["npm"],
});
