import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "npm",
  name: "npm",
  cn: "npm",
  cat: "开发工具",
  aliases: ["包管理", "Node 包管理"],
  tagline: "npm 是给 JavaScript 项目下载所需工具、运行项目命令的工具。",
  desc: "项目会列出需要下载哪些工具和版本，npm 按这份清单下载到本机，也能启动项目或执行检查。下载时可能运行额外脚本，所以要先确认自己位于正确项目目录，并了解陌生依赖会做什么。",
  quote: "AI 让我先“装依赖”，敲了一行命令就哗啦啦下载一堆东西，这是在干嘛？",
  lessonPractice: {
    title:
      "刚 Clone 一个 JavaScript 项目，仓库里有 package.json 和锁文件，但没有 node_modules。下一步怎样恢复依赖？",
    options: [
      {
        id: "copy-node-modules",
        label: "让同事压缩并传来他的 node_modules，直接覆盖到项目里",
        correct: false,
        feedback: "依赖目录可能与系统和环境不同，也无需手工传递；项目清单和锁文件才是可重建依据。",
      },
      {
        id: "install-from-manifest",
        label: "进入项目目录运行 npm install，再执行项目定义的脚本",
        correct: true,
        feedback: "npm 会根据 package.json 和锁文件恢复依赖，随后 scripts 才能使用项目约定的工具。",
      },
      {
        id: "install-random-globals",
        label: "看到缺哪个包就全局安装哪个，直到启动不再报错",
        correct: false,
        feedback: "逐个猜包会偏离项目锁定的依赖版本，也无法让其他环境按同一清单重建。",
      },
    ],
    en: {
      title:
        "You just cloned a JavaScript project. It contains package.json and a lockfile but no node_modules. How should dependencies be restored?",
      options: [
        {
          id: "copy-node-modules",
          label: "Ask a teammate to zip their node_modules and copy it over the project",
          correct: false,
          feedback:
            "The dependency directory may differ by system and does not need manual transfer. The manifest and lockfile are the reproducible source.",
        },
        {
          id: "install-from-manifest",
          label:
            "Enter the project directory, run npm install, then use the project's defined scripts",
          correct: true,
          feedback:
            "npm restores dependencies from package.json and the lockfile so project scripts can use the intended tools.",
        },
        {
          id: "install-random-globals",
          label: "Install every missing package globally until the startup errors disappear",
          correct: false,
          feedback:
            "Guessing global packages bypasses the project's locked versions and cannot reproduce the same environment elsewhere.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请先确认当前目录有 package.json 和锁文件，再按项目现有包管理方式恢复依赖。不要复制或修改 node_modules，也不要随意全局安装。完成后运行项目已有的 dev 或 check 脚本，并告诉我实际结果。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Confirm that the current directory contains package.json and its lockfile, then restore dependencies with the project's existing package manager. Do not copy or edit node_modules or add arbitrary global packages. Run the existing dev or check script afterward and report the result.",
    },
  },
  references: [
    {
      title: "包管理基础",
      title_en: "Package management basics",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_tools/Package_management",
    },
  ],
  demo: '<div class="npm-demo">\n    <div class="npm-card">\n      <span class="npm-tag">package.json · 清单</span>\n      <span><b class="npm-k">"react"</b>: "^19.0.0"</span>\n      <span><b class="npm-k">"vite"</b>: "^6.0.0"</span>\n      <span><b class="npm-k">"scripts"</b>: dev / build</span>\n    </div>\n    <span class="npm-arrow">npm<br>install<br>→</span>\n    <div class="npm-card">\n      <span class="npm-tag">node_modules · 依赖目录</span>\n      <span>📦 react</span>\n      <span>📦 vite</span>\n      <span>📦 …共 42 个包</span>\n    </div>\n  </div>',
  use: [
    {
      t: "<b>package.json 是清单</b>：记录项目名称、依赖范围和可运行脚本",
      m: "npm-json",
    },
    {
      t: "{c:clone} 项目后运行 <b>npm install</b>，按 package.json 和锁文件恢复声明的依赖",
      m: "npm-install",
    },
    {
      t: "<b>npm run dev</b>：跑 scripts 里写好的快捷命令",
      m: "npm-run",
    },
    {
      t: "<b>克隆别人的项目先 install</b>：根据清单和锁文件重建依赖目录",
      m: "npm-clone",
    },
  ],
  dont: [
    {
      t: "不要直接修改 node_modules，重新安装依赖时改动会丢失",
      m: "npm-edit-bad",
      bad: true,
    },
    {
      t: "不要把 node_modules 提交进 Git，它可以根据配置重新安装",
      m: "npm-commit-bad",
      bad: true,
    },
    {
      t: "删掉 <b>package.json</b>：依赖和脚本声明丢失，其他环境无法按项目配置重建",
      m: "npm-deljson-bad",
      bad: true,
    },
    {
      t: "没有定位报错原因就安装多个包，会增加依赖冲突和排查范围",
      m: "npm-hoard-bad",
      bad: true,
    },
  ],
  scenes: [
    "package.json 清单示例",
    "npm install 安装依赖",
    "不直接修改 node_modules",
    "npm run dev 启动开发服务",
  ],
  sceneUI: [
    '<div style="max-width:400px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;overflow:hidden">\n      <div style="display:flex;align-items:center;gap:8px;padding:7px 14px;border-bottom:1px solid var(--border-light);font-size:12px;color:var(--text-3)"><span style="background:var(--bg-soft);border-radius:4px;padding:1px 8px;font-family:ui-monospace,Menlo,monospace;color:var(--text-2)">package.json</span></div>\n      <div style="padding:10px 14px;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2);line-height:1.8">\n        {<br>\n        &nbsp;&nbsp;<span style="color:var(--brand)">"name"</span>: <span style="color:var(--warning)">"my-first-page"</span>,<br>\n        &nbsp;&nbsp;<span style="color:var(--brand)">"dependencies"</span>: { <span style="color:var(--brand)">"react"</span>: <span style="color:var(--warning)">"^19.0.0"</span> },<br>\n        &nbsp;&nbsp;<span style="color:var(--brand)">"scripts"</span>: { <span style="color:var(--brand)">"dev"</span>: <span style="color:var(--warning)">"vite"</span>, <span style="color:var(--brand)">"build"</span>: <span style="color:var(--warning)">"vite build"</span> }<br>\n        }\n      </div>\n    </div>',
    '<div style="max-width:420px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">$</b> <b class="terminal-c">npm install</b></span>\n        <span class="terminal-d">⸨████████░░⸩ reify: react</span>\n        <span class="terminal-g">added 42 packages in 6s</span>\n        <span class="terminal-d">依赖会按 package.json 和锁文件安装到 node_modules</span>\n      </div>\n    </div>',
    '<div style="max-width:400px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;overflow:hidden">\n      <div style="padding:8px 14px;border-bottom:1px solid var(--border-light);font-size:12px;font-weight:600">my-first-page</div>\n      <div style="display:flex;align-items:center;gap:10px;padding:8px 14px;border-bottom:1px solid var(--border-light);font-size:12px;color:var(--text-3)"><span style="flex:1">📁 node_modules</span><span style="font-size:12px">380 MB · ⚠ 自动生成，勿动</span></div>\n      <div style="display:flex;align-items:center;gap:10px;padding:8px 14px;border-bottom:1px solid var(--border-light);font-size:12px"><span style="flex:1">📄 package.json</span><span style="font-size:12px;color:var(--text-3)">清单</span></div>\n      <div style="display:flex;align-items:center;gap:10px;padding:8px 14px;font-size:12px"><span style="flex:1">📄 .gitignore</span><span style="font-size:12px;color:var(--text-3)">里面写着 node_modules 和 .env</span></div>\n    </div>',
    '<div style="max-width:420px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">$</b> <b class="terminal-c">npm run dev</b></span>\n        <span class="terminal-d">&gt; my-first-page@0.1.0 dev</span>\n        <span class="terminal-g">✓ Ready in 1.2s → http://localhost:3000</span>\n        <span class="terminal-d">scripts 里的快捷命令，一条顶一串</span>\n      </div>\n    </div>',
  ],
  anatomy: {
    demo: '<div class="npm-anat">\n      <span class="md-l">{</span>\n      <span class="md-l">&nbsp;&nbsp;<span class="ap" data-ap="name"><b class="npm-k">"name"</b>: "my-first-page"</span>,</span>\n      <span class="md-l">&nbsp;&nbsp;<span class="ap" data-ap="deps"><b class="npm-k">"dependencies"</b>: { "react": "^19.0.0" }</span>,</span>\n      <span class="md-l">&nbsp;&nbsp;<span class="ap" data-ap="scripts"><b class="npm-k">"scripts"</b>: { "dev": "vite", "build": "vite build" }</span></span>\n      <span class="md-l">}</span>\n    </div>',
    parts: [
      {
        key: "name",
        cn: "项目名",
        en: "name",
        desc: "项目的名字和版本，发布、分享时用到",
        desc_en: "The name and version of the project, used when publishing and sharing",
      },
      {
        key: "deps",
        cn: "依赖清单",
        en: "dependencies",
        desc: "装了哪些包、什么版本；install 就照它搬货",
        desc_en:
          "Which packages and versions are installed; install and move the goods accordingly.",
      },
      {
        key: "scripts",
        cn: "快捷命令",
        en: "scripts",
        desc: "npm run dev 跑的就是这里写的命令",
        desc_en: "npm run dev runs the command written here",
      },
    ],
    demo_en:
      '<div class="npm-anat">\n      <span class="md-l">{</span>\n      <span class="md-l">&nbsp;&nbsp;<span class="ap" data-ap="name"><b class="npm-k">"name"</b>: "my-first-page"</span>,</span>\n      <span class="md-l">&nbsp;&nbsp;<span class="ap" data-ap="deps"><b class="npm-k">"dependencies"</b>: { "react": "^19.0.0" }</span>,</span>\n      <span class="md-l">&nbsp;&nbsp;<span class="ap" data-ap="scripts"><b class="npm-k">"scripts"</b>: { "dev": "vite", "build": "vite build" }</span></span>\n      <span class="md-l">}</span>\n    </div>',
  },
  variants: [
    {
      cn: "安装",
      en: "install",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">npm install</span>',
      when: "装新包，或重建 node_modules",
      when_en: "Install new packages, or rebuild node_modules",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">npm install</span>',
    },
    {
      cn: "运行脚本",
      en: "run",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">npm run dev</span>',
      when: "执行 scripts 里的快捷命令",
      when_en: "Execute shortcut commands in scripts",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">npm run dev</span>',
    },
    {
      cn: "卸载",
      en: "uninstall",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">npm uninstall lodash</span>',
      when: "包用不上了，从清单划掉",
      when_en: "The bag is no longer needed, so cross it off the list.",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">npm uninstall lodash</span>',
    },
    {
      cn: "锁版本",
      en: "lockfile",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">package-lock.json</span>',
      when: "团队统一版本，别手动改它",
      when_en: "Team unified version, don’t change it manually",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">package-lock.json</span>',
    },
  ],
  en: {
    quote:
      "AI told me to install dependencies, and one command downloaded a ton of stuff. What's going on?",
    tagline: "Install JavaScript packages and run project scripts",
    desc: "npm is a package manager and command runner for JavaScript projects. package.json records dependencies and named scripts, while the lockfile keeps installed versions reproducible. Install packages intentionally and review scripts before running code from an unfamiliar project.",
    scenes: ["Project setup", "Add dependency", "Development server", "Production build"],
    demo: '<div class="npm-demo">\n    <div class="npm-card">\n      <span class="npm-tag">package.json · Manifest</span>\n      <span><b class="npm-k">"react"</b>: "^19.0.0"</span>\n      <span><b class="npm-k">"vite"</b>: "^6.0.0"</span>\n      <span><b class="npm-k">"scripts"</b>: dev / build</span>\n    </div>\n    <span class="npm-arrow">npm<br>install<br>→</span>\n    <div class="npm-card">\n      <span class="npm-tag">node_modules · Dependency directory</span>\n      <span>📦 react</span>\n      <span>📦 vite</span>\n      <span>📦…42 packages in total</span>\n    </div>\n  </div>',
    sceneUI: [
      '<div style="max-width:400px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;overflow:hidden">\n      <div style="display:flex;align-items:center;gap:8px;padding:7px 14px;border-bottom:1px solid var(--border-light);font-size:12px;color:var(--text-3)"><span style="background:var(--bg-soft);border-radius:4px;padding:1px 8px;font-family:ui-monospace,Menlo,monospace;color:var(--text-2)">package.json</span></div>\n      <div style="padding:10px 14px;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2);line-height:1.8">\n        {<br>\n        &nbsp;&nbsp;<span style="color:var(--brand)">"name"</span>: <span style="color:var(--warning)">"my-first-page"</span>,<br>\n        &nbsp;&nbsp;<span style="color:var(--brand)">"dependencies"</span>: { <span style="color:var(--brand)">"react"</span>: <span style="color:var(--warning)">"^19.0.0"</span> },<br>\n        &nbsp;&nbsp;<span style="color:var(--brand)">"scripts"</span>: { <span style="color:var(--brand)">"dev"</span>: <span style="color:var(--warning)">"vite"</span>, <span style="color:var(--brand)">"build"</span>: <span style="color:var(--warning)">"vite build"</span> }<br>\n        }\n      </div>\n    </div>',
      '<div style="max-width:420px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">$</b> <b class="terminal-c">npm install</b></span>\n        <span class="terminal-d">⸨████████░░⸩ reify: react</span>\n        <span class="terminal-g">added 42 packages in 6s</span>\n        <span class="terminal-d">Dependencies will be installed to node_modules according to package.json and lock files</span>\n      </div>\n    </div>',
      '<div style="max-width:400px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;overflow:hidden">\n      <div style="padding:8px 14px;border-bottom:1px solid var(--border-light);font-size:12px;font-weight:600">my-first-page</div>\n      <div style="display:flex;align-items:center;gap:10px;padding:8px 14px;border-bottom:1px solid var(--border-light);font-size:12px;color:var(--text-3)"><span style="flex:1">📁 node_modules</span><span style="font-size:12px">380 MB · ⚠ Automatically generated, do not move</span></div>\n      <div style="display:flex;align-items:center;gap:10px;padding:8px 14px;border-bottom:1px solid var(--border-light);font-size:12px"><span style="flex:1">📄 package.json</span><span style="font-size:12px;color:var(--text-3)">Events</span></div>\n      <div style="display:flex;align-items:center;gap:10px;padding:8px 14px;font-size:12px"><span style="flex:1">📄 .gitignore</span><span style="font-size:12px;color:var(--text-3)">It says node_modules and .env</span></div>\n    </div>',
      '<div style="max-width:420px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">$</b> <b class="terminal-c">npm run dev</b></span>\n        <span class="terminal-d">> my-first-page@0.1.0 dev</span>\n        <span class="terminal-g">✓ Ready in 1.2s → http://localhost:3000</span>\n        <span class="terminal-d">Shortcut commands in scripts, one for each string</span>\n      </div>\n    </div>',
    ],
    variants: [
      {
        when: "Install new packages, or rebuild node_modules",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">npm install</span>',
      },
      {
        when: "Execute shortcut commands in scripts",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">npm run dev</span>',
      },
      {
        when: "The bag is no longer needed, so cross it off the list.",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">npm uninstall lodash</span>',
      },
      {
        when: "Team unified version, don’t change it manually",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">package-lock.json</span>',
      },
    ],
    use: [
      {
        t: "Install declared dependencies",
        m: "npm-json",
      },
      {
        t: "Add a library to a project",
        m: "npm-install",
      },
      {
        t: "Run scripts such as dev, test, and build",
        m: "npm-run",
      },
      {
        t: "Keep dependency versions reproducible with a lockfile",
        m: "npm-clone",
      },
    ],
    dont: [
      {
        t: "Commit the node_modules directory",
        m: "npm-edit-bad",
        bad: true,
      },
      {
        t: "Delete the lockfile whenever versions conflict",
        m: "npm-commit-bad",
        bad: true,
      },
      {
        t: "Install a package before checking whether the platform already provides the feature",
        m: "npm-deljson-bad",
        bad: true,
      },
      {
        t: "Run an unfamiliar package script without reading it",
        m: "npm-hoard-bad",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div style="max-width:400px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;overflow:hidden">\n      <div style="display:flex;align-items:center;gap:8px;padding:7px 14px;border-bottom:1px solid var(--border-light);font-size:12px;color:var(--text-3)"><span style="background:var(--bg-soft);border-radius:4px;padding:1px 8px;font-family:ui-monospace,Menlo,monospace;color:var(--text-2)">package.json</span></div>\n      <div style="padding:10px 14px;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2);line-height:1.8">\n        {<br>\n        &nbsp;&nbsp;<span style="color:var(--brand)">"name"</span>: <span style="color:var(--warning)">"my-first-page"</span>,<br>\n        &nbsp;&nbsp;<span style="color:var(--brand)">"dependencies"</span>: { <span style="color:var(--brand)">"react"</span>: <span style="color:var(--warning)">"^19.0.0"</span> },<br>\n        &nbsp;&nbsp;<span style="color:var(--brand)">"scripts"</span>: { <span style="color:var(--brand)">"dev"</span>: <span style="color:var(--warning)">"vite"</span>, <span style="color:var(--brand)">"build"</span>: <span style="color:var(--warning)">"vite build"</span> }<br>\n        }\n      </div>\n    </div>',
    '<div style="max-width:420px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">$</b> <b class="terminal-c">npm install</b></span>\n        <span class="terminal-d">⸨████████░░⸩ reify: react</span>\n        <span class="terminal-g">added 42 packages in 6s</span>\n        <span class="terminal-d">Dependencies will be installed to node_modules according to package.json and lock files</span>\n      </div>\n    </div>',
    '<div style="max-width:400px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;overflow:hidden">\n      <div style="padding:8px 14px;border-bottom:1px solid var(--border-light);font-size:12px;font-weight:600">my-first-page</div>\n      <div style="display:flex;align-items:center;gap:10px;padding:8px 14px;border-bottom:1px solid var(--border-light);font-size:12px;color:var(--text-3)"><span style="flex:1">📁 node_modules</span><span style="font-size:12px">380 MB · ⚠ Automatically generated, do not move</span></div>\n      <div style="display:flex;align-items:center;gap:10px;padding:8px 14px;border-bottom:1px solid var(--border-light);font-size:12px"><span style="flex:1">📄 package.json</span><span style="font-size:12px;color:var(--text-3)">Events</span></div>\n      <div style="display:flex;align-items:center;gap:10px;padding:8px 14px;font-size:12px"><span style="flex:1">📄 .gitignore</span><span style="font-size:12px;color:var(--text-3)">It says node_modules and .env</span></div>\n    </div>',
    '<div style="max-width:420px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">$</b> <b class="terminal-c">npm run dev</b></span>\n        <span class="terminal-d">> my-first-page@0.1.0 dev</span>\n        <span class="terminal-g">✓ Ready in 1.2s → http://localhost:3000</span>\n        <span class="terminal-d">Shortcut commands in scripts, one for each string</span>\n      </div>\n    </div>',
  ],
  prerequisites: ["terminal"],
});
