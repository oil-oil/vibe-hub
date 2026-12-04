import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "terminal",
  name: "Terminal",
  cn: "终端命令行",
  cat: "开发工具",
  tagline: "终端命令行是通过输入文字命令操作电脑和运行程序的界面",
  desc: "许多项目命令和相对路径取决于当前目录，例如启动开发服务前要先进入项目目录并观察输出。删除文件、改权限或上传数据前，先确认命令作用的准确目标和影响。",
  quote: "AI 丢给我一串命令让我运行，我都不知道它会干什么，敢直接跑吗？",
  lessonPractice: {
    title:
      "Agent 让你运行 npm install 和 npm run dev，但终端刚打开，不确定当前在哪个目录。应该先做什么？",
    options: [
      {
        id: "paste-anywhere",
        label: "把两条命令一次粘贴运行，报错后再寻找项目",
        correct: false,
        feedback: "命令依赖当前目录；一次执行多条还会让后续命令在前一步失败后继续，增加混乱。",
      },
      {
        id: "confirm-directory",
        label: "先用 pwd 和 ls 确认项目目录，再逐条运行并看输出",
        correct: true,
        feedback: "先确认作用目标能避免在错误目录安装或启动；逐条执行也能保留第一条可处理的结果。",
      },
      {
        id: "add-sudo",
        label: "先给两条命令加 sudo，避免之后出现权限错误",
        correct: false,
        feedback: "尚未出现权限问题时提高权限会扩大影响范围，也不能解决当前目录是否正确。",
      },
    ],
    en: {
      title:
        "An Agent asks you to run npm install and npm run dev, but the terminal just opened and you do not know the current directory. What comes first?",
      options: [
        {
          id: "paste-anywhere",
          label: "Paste both commands at once and locate the project only after an error",
          correct: false,
          feedback:
            "Commands depend on the current directory, and batching them may continue after the first one fails.",
        },
        {
          id: "confirm-directory",
          label: "Use pwd and ls to confirm the project, then run each command and read its output",
          correct: true,
          feedback:
            "Confirming the target avoids changing the wrong directory, and one-at-a-time execution preserves the first actionable result.",
        },
        {
          id: "add-sudo",
          label: "Add sudo to both commands before any permission error appears",
          correct: false,
          feedback:
            "Increasing privileges expands the impact and does not establish whether the command is running in the correct project.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请先告诉我这两条命令分别做什么，并确认终端当前位于包含 package.json 的项目目录。逐条运行，任何一步失败就停止，保留命令和第一条错误，不要自行加 sudo。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Explain what each command will do and confirm that the terminal is in the project directory containing package.json. Run commands one at a time, stop on failure, keep the command and first error, and do not add sudo automatically.",
    },
  },
  references: [
    {
      title: "命令行速成",
      title_en: "Command line crash course",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Command_line",
    },
  ],
  demo: '<div class="terminal-win">\n    <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n    <div class="terminal-body">\n      <span><b class="terminal-p">$</b> <b class="terminal-c">npm run dev</b></span>\n      <span class="terminal-d">&gt; my-first-page@0.1.0 dev</span>\n      <span class="terminal-g">✓ Ready in 1.2s</span>\n      <span>→ Local: <b class="terminal-c">http://localhost:3000</b></span>\n      <span class="terminal-d">浏览器打开这个地址，就能看见你的页面</span>\n    </div>\n  </div>',
  use: [
    {
      t: "运行命令前先用 <b>pwd / ls 确认项目目录</b>，再逐条执行",
      m: "terminal-dev",
    },
    {
      t: "<b>cd 进入目录、ls 查看内容</b>：先知道自己站在哪里",
      m: "terminal-cd",
    },
    {
      t: "<b>先找第一条可操作错误</b>：连同执行命令、前后输出和环境信息一起分析",
      m: "terminal-error",
    },
    {
      t: "安装依赖、启动项目和运行构建等开发任务",
      m: "terminal-install",
    },
  ],
  dont: [
    {
      t: "出现多条错误输出时直接<b>关闭窗口并重试</b>：会丢失定位问题所需的命令和首条错误",
      m: "terminal-panic-bad",
      bad: true,
    },
    {
      t: "未确认工作目录就执行命令：项目脚本可能找不到 package.json 或配置文件",
      m: "terminal-path-bad",
      bad: true,
    },
    {
      t: "一次<b>粘贴多条相互依赖的命令</b>：中间失败后，后续命令可能在错误状态下继续执行",
      m: "terminal-paste-bad",
      bad: true,
    },
    {
      t: "未理解错误就<b>加 sudo</b>：可能绕过权限保护并修改或删除错误目标",
      m: "terminal-sudo-bad",
      bad: true,
    },
  ],
  scenes: ["npm run dev 启动项目", "从首条错误开始定位", "cd / ls 目录操作", "Ctrl+C 中止服务"],
  sceneUI: [
    '<div style="max-width:420px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">$</b> <b class="terminal-c">npm run dev</b></span>\n        <span class="terminal-d">&gt; my-first-page@0.1.0 dev</span>\n        <span class="terminal-d">&gt; vite</span>\n        <span class="terminal-g">✓ Ready in 1.2s</span>\n        <span>→ Local:&nbsp;&nbsp; <b class="terminal-c">http://localhost:3000</b></span>\n        <span class="terminal-d">开发服务在此进程中运行；中止进程后本地地址将停止响应</span>\n      </div>\n    </div>',
    '<div style="max-width:420px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span class="terminal-r">Failed to compile</span>\n        <span style="border:1px solid #f87171;border-radius:4px;padding:1px 6px;color:#f87171">Error: Cannot find module \'react\'</span>\n        <span class="terminal-d">&nbsp;&nbsp;at build (vite.config.js:12)</span>\n        <span class="terminal-d">&nbsp;&nbsp;at processTicksAndRejections (node:internal)</span>\n        <span class="terminal-d">↑ 错误信息和调用栈要结合执行命令一起判断</span>\n      </div>\n    </div>',
    '<div style="max-width:420px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">~/Desktop $</b> <b class="terminal-c">ls</b></span>\n        <span class="terminal-d">Documents&nbsp;&nbsp;Downloads&nbsp;&nbsp;my-first-page</span>\n        <span><b class="terminal-p">~/Desktop $</b> <b class="terminal-c">cd my-first-page</b></span>\n        <span><b class="terminal-p">~/Desktop/my-first-page $</b> <b class="terminal-c">ls</b></span>\n        <span class="terminal-d">index.html&nbsp;&nbsp;package.json&nbsp;&nbsp;README.md</span>\n      </div>\n    </div>',
    '<div style="max-width:420px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span class="terminal-g">✓ Ready — http://localhost:3000</span>\n        <span><b class="terminal-c">^C</b></span>\n        <span><b class="terminal-p">~/Desktop/my-first-page $</b> <span class="terminal-d">服务已停止，终端返回提示符</span></span>\n        <span class="terminal-d">Ctrl + C：中止正在前台运行的命令</span>\n      </div>\n    </div>',
  ],
  anatomy: {
    demo: '<div class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i></div>\n      <div class="terminal-body">\n        <span><span class="ap terminal-p" data-ap="prompt">$</span> <span class="ap terminal-c" data-ap="cmd">npm</span> <span class="ap terminal-a" data-ap="args">run dev</span></span>\n        <span class="ap terminal-g" data-ap="output" style="display:block">✓ Ready in 1.2s → http://localhost:3000</span>\n      </div>\n    </div>',
    parts: [
      {
        key: "prompt",
        cn: "提示符",
        en: "Prompt",
        desc: "$ 或 % 开头；前面的路径表示当前工作目录",
        desc_en:
          "Starting with $ or %; the preceding path represents the current working directory",
      },
      {
        key: "cmd",
        cn: "命令",
        en: "Command",
        desc: "第一个词指定外部程序或 shell 内建功能，例如 npm、cd、ls、git",
        desc_en:
          "The first word specifies an external program or shell built-in function, such as npm, cd, ls, git",
      },
      {
        key: "args",
        cn: "参数",
        en: "Arguments",
        desc: "命令后的补充信息，例如 run dev 指定要执行的脚本",
        desc_en:
          "Supplementary information after the command, such as run dev specifies the script to be executed",
      },
      {
        key: "output",
        cn: "输出",
        en: "Output",
        desc: "命令返回的结果、警告和错误；先找能够采取行动的线索",
        desc_en:
          "Results, warnings, and errors returned by commands; first look for clues that lead to action",
      },
    ],
    demo_en:
      '<div class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i></div>\n      <div class="terminal-body">\n        <span><span class="ap terminal-p" data-ap="prompt">$</span> <span class="ap terminal-c" data-ap="cmd">npm</span> <span class="ap terminal-a" data-ap="args">run dev</span></span>\n        <span class="ap terminal-g" data-ap="output" style="display:block">✓ Ready in 1.2s → http://localhost:3000</span>\n      </div>\n    </div>',
  },
  variants: [
    {
      cn: "cd / ls 目录操作",
      en: "cd & ls",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">cd my-first-page&nbsp;&nbsp;ls</span>',
      when: "进入项目目录并列出其中的文件",
      when_en: "Go into the project directory and list the files in it",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">cd my-first-page&nbsp;&nbsp;ls</span>',
    },
    {
      cn: "npm run 执行脚本",
      en: "npm run",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">npm run dev</span>',
      when: "执行 package.json 中声明的启动或构建脚本",
      when_en: "Execute startup or build scripts declared in package.json",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">npm run dev</span>',
    },
    {
      cn: "Ctrl + C 中止",
      en: "Ctrl+C",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">Ctrl + C</span>',
      when: "中止前台运行的命令或开发服务",
      when_en: "Stop a command or development service running in the foreground",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">Ctrl + C</span>',
    },
    {
      cn: "clear 清屏",
      en: "clear",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">clear</span>',
      when: "屏幕内容过多时清空显示",
      when_en: "Clear the display when there is too much content on the screen",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">clear</span>',
    },
  ],
  en: {
    quote: "AI gave me a command to run, but I don't know what it will do. Is it safe to run?",
    tagline: "Run text commands in a specific folder on your computer or server",
    desc: "A terminal gives you a prompt where commands can start tools, install packages, inspect files, and run a project. The current directory changes what a command affects. Read the command and confirm the path before running anything that changes or deletes files.",
    scenes: ["Run a project", "Install packages", "Build and test", "Read logs"],
    demo: '<div class="terminal-win">\n    <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n    <div class="terminal-body">\n      <span><b class="terminal-p">$</b> <b class="terminal-c">npm run dev</b></span>\n      <span class="terminal-d">> my-first-page@0.1.0 dev</span>\n      <span class="terminal-g">✓ Ready in 1.2s</span>\n      <span>→ Local: <b class="terminal-c">http://localhost:3000</b></span>\n      <span class="terminal-d">Open this address in your browser and you will be able to see your page</span>\n    </div>\n  </div>',
    sceneUI: [
      '<div style="max-width:420px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">$</b> <b class="terminal-c">npm run dev</b></span>\n        <span class="terminal-d">> my-first-page@0.1.0 dev</span>\n        <span class="terminal-d">> vite</span>\n        <span class="terminal-g">✓ Ready in 1.2s</span>\n        <span>→ Local: <b class="terminal-c">http://localhost:3000</b></span>\n        <span class="terminal-d">The development service runs in this process; the local address will stop responding after aborting the process</span>\n      </div>\n    </div>',
      '<div style="max-width:420px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span class="terminal-r">Failed to compile</span>\n        <span style="border:1px solid #f87171;border-radius:4px;padding:1px 6px;color:#f87171">Error: Cannot find module \'react\'</span>\n        <span class="terminal-d"> at build (vite.config.js:12)</span>\n        <span class="terminal-d"> at processTicksAndRejections (node:internal)</span>\n        <span class="terminal-d">↑ The error message and call stack must be judged together with the execution command</span>\n      </div>\n    </div>',
      '<div style="max-width:420px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">~/Desktop $</b> <b class="terminal-c">ls</b></span>\n        <span class="terminal-d">Documents&nbsp;&nbsp;Downloads&nbsp;&nbsp;my-first-page</span>\n        <span><b class="terminal-p">~/Desktop $</b> <b class="terminal-c">cd my-first-page</b></span>\n        <span><b class="terminal-p">~/Desktop/my-first-page $</b> <b class="terminal-c">ls</b></span>\n        <span class="terminal-d">index.html&nbsp;&nbsp;package.json&nbsp;&nbsp;README.md</span>\n      </div>\n    </div>',
      '<div style="max-width:420px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span class="terminal-g">✓ Ready — http://localhost:3000</span>\n        <span><b class="terminal-c">^C</b></span>\n        <span><b class="terminal-p">~/Desktop/my-first-page $</b> <span class="terminal-d">The service has stopped and the terminal returns the prompt</span></span>\n        <span class="terminal-d">Ctrl + C: Abort the command running in the foreground</span>\n      </div>\n    </div>',
    ],
    variants: [
      {
        when: "Go into the project directory and list the files in it",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">cd my-first-page&nbsp;&nbsp;ls</span>',
      },
      {
        when: "Execute startup or build scripts declared in package.json",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">npm run dev</span>',
      },
      {
        when: "Stop a command or development service running in the foreground",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">Ctrl + C</span>',
      },
      {
        when: "Clear the display when there is too much content on the screen",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">clear</span>',
      },
    ],
    use: [
      {
        t: "Start a development server",
        m: "terminal-dev",
      },
      {
        t: "Install project dependencies",
        m: "terminal-cd",
      },
      {
        t: "Run build and test commands",
        m: "terminal-error",
      },
      {
        t: "Inspect files, processes, and logs",
        m: "terminal-install",
      },
    ],
    dont: [
      {
        t: "Paste a command you do not understand with elevated permission",
        m: "terminal-panic-bad",
        bad: true,
      },
      {
        t: "Run project commands from an unrelated directory",
        m: "terminal-path-bad",
        bad: true,
      },
      {
        t: "Share terminal output that contains secrets",
        m: "terminal-paste-bad",
        bad: true,
      },
      {
        t: "Use a destructive command with an unverified path or wildcard",
        m: "terminal-sudo-bad",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div style="max-width:420px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">$</b> <b class="terminal-c">npm run dev</b></span>\n        <span class="terminal-d">> my-first-page@0.1.0 dev</span>\n        <span class="terminal-d">> vite</span>\n        <span class="terminal-g">✓ Ready in 1.2s</span>\n        <span>→ Local: <b class="terminal-c">http://localhost:3000</b></span>\n        <span class="terminal-d">The development service runs in this process; the local address will stop responding after aborting the process</span>\n      </div>\n    </div>',
    '<div style="max-width:420px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span class="terminal-r">Failed to compile</span>\n        <span style="border:1px solid #f87171;border-radius:4px;padding:1px 6px;color:#f87171">Error: Cannot find module \'react\'</span>\n        <span class="terminal-d"> at build (vite.config.js:12)</span>\n        <span class="terminal-d"> at processTicksAndRejections (node:internal)</span>\n        <span class="terminal-d">↑ The error message and call stack must be judged together with the execution command</span>\n      </div>\n    </div>',
    '<div style="max-width:420px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">~/Desktop $</b> <b class="terminal-c">ls</b></span>\n        <span class="terminal-d">Documents&nbsp;&nbsp;Downloads&nbsp;&nbsp;my-first-page</span>\n        <span><b class="terminal-p">~/Desktop $</b> <b class="terminal-c">cd my-first-page</b></span>\n        <span><b class="terminal-p">~/Desktop/my-first-page $</b> <b class="terminal-c">ls</b></span>\n        <span class="terminal-d">index.html&nbsp;&nbsp;package.json&nbsp;&nbsp;README.md</span>\n      </div>\n    </div>',
    '<div style="max-width:420px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span class="terminal-g">✓ Ready — http://localhost:3000</span>\n        <span><b class="terminal-c">^C</b></span>\n        <span><b class="terminal-p">~/Desktop/my-first-page $</b> <span class="terminal-d">The service has stopped and the terminal returns the prompt</span></span>\n        <span class="terminal-d">Ctrl + C: Abort the command running in the foreground</span>\n      </div>\n    </div>',
  ],
});
