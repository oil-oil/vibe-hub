import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "gitignore",
  name: ".gitignore",
  cn: "忽略文件",
  cat: "Git",
  tagline: "告诉 Git 哪些本地文件不要加入版本记录的规则清单",
  desc: "例如可重新下载的工具文件和本机保存的密钥文件，通常会写进忽略规则。它只对还没被版本记录保存的文件生效；已经保存过的文件不会因此消失，已经泄露的密钥也必须立即更换。",
  quote: "有些文件我不想让 Git 管，比如密钥和依赖包，怎么排除掉？",
  lessonPractice: {
    title: "真实 `.env` 已经提交并推到远端，现在才把它写进 `.gitignore`。还需要做什么？",
    options: [
      {
        id: "untrack-and-rotate",
        label: "停止跟踪文件、保留无密钥示例，并立即轮换已经泄露的凭证",
        correct: true,
        feedback: "忽略规则只影响未跟踪内容，历史中的密钥已经暴露，必须作废和更换。",
      },
      {
        id: "ignore-only-fix",
        label: "只提交 `.gitignore`，旧文件和旧密钥会自动从历史消失",
        correct: false,
        feedback: "已跟踪文件不会因新规则消失，历史提交中的内容也仍然存在。",
      },
      {
        id: "ignore-as-encryption",
        label: "保留原密钥继续使用，因为 `.gitignore` 已经把它加密隐藏",
        correct: false,
        feedback: "Gitignore 只是匹配排除规则，不会加密已经提交或本地保存的内容。",
      },
    ],
    en: {
      title:
        "A real .env was already committed and pushed before being added to .gitignore. What else must happen?",
      options: [
        {
          id: "untrack-and-rotate",
          label:
            "Stop tracking it, keep a secret-free example, and immediately rotate exposed credentials",
          correct: true,
          feedback:
            "Ignore rules affect untracked content only, and credentials exposed in history must be revoked and replaced.",
        },
        {
          id: "ignore-only-fix",
          label: "Commit only .gitignore and assume the old file and secret disappear from history",
          correct: false,
          feedback:
            "Tracked files do not vanish from a new rule, and prior commit content remains.",
        },
        {
          id: "ignore-as-encryption",
          label: "Keep using the old secret because .gitignore has now encrypted and hidden it",
          correct: false,
          feedback: "Gitignore is a matching rule, not encryption for committed or local content.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请检查 `.env` 是否已被 Git 跟踪；若已提交，先停止跟踪并加入 `.gitignore`，提交不含真值的 `.env.example`。列出所有暴露凭证并立即轮换，不要把忽略规则当成历史清除或加密。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Check whether .env is tracked; if committed, stop tracking it, add it to .gitignore, and keep a value-free .env.example. List and rotate every exposed credential, and never treat ignore rules as history removal or encryption.",
    },
  },
  references: [
    {
      title: "gitignore 官方文档",
      title_en: "Git - gitignore Documentation",
      source: "git-scm",
      url: "https://git-scm.com/docs/gitignore",
    },
  ],
  demo: '<div class="git-story git-story--gitignore is-card">\n  <div class="git-story-main"><div class="git-ignore-visual">\n      <div class="git-file-list"><span><i></i>index.html <b>会记录</b></span><span><i></i>style.css <b>会记录</b></span><span class="is-secret"><i></i>.env <b>不记录</b></span></div>\n      <div class="git-ignore-rule"><span class="git-shield">×</span><span><b>.gitignore</b><small>把本地密钥挡在版本历史外</small></span></div>\n    </div></div>\n  \n</div>',
  demoDetail:
    '<div class="git-story git-story--gitignore is-detail">\n  <div class="git-story-main"><div class="git-ignore-visual">\n      <div class="git-file-list"><span><i></i>index.html <b>会记录</b></span><span><i></i>style.css <b>会记录</b></span><span class="is-secret"><i></i>.env <b>不记录</b></span></div>\n      <div class="git-ignore-rule"><span class="git-shield">×</span><span><b>.gitignore</b><small>把本地密钥挡在版本历史外</small></span></div>\n    </div></div>\n  <div class="git-story-answer"><span class="git-command">.gitignore 中写入 .env</span><p>.gitignore 告诉 Git 哪些“还没被记录过的新文件”不要加入版本历史。它不能清除已经提交的密钥；密钥一旦泄露，要立即更换。\n</p></div>\n</div>',
  use: [
    {
      t: "在项目开始时就建立 .gitignore，并用状态列表检查结果",
      m: "gitignore-file",
    },
    {
      t: "排除 node_modules 等能根据项目配置重新生成的内容",
      m: "gitignore-nm",
    },
    {
      t: "排除真实密钥文件，并提交不含真值的示例配置",
      m: "gitignore-env",
    },
    {
      t: "参考官方或社区模板后，再按当前项目调整规则",
      m: "gitignore-template",
    },
  ],
  dont: [
    {
      t: "把依赖目录提交到仓库，增加体积并制造无关差异",
      m: "npm-commit-bad",
      bad: true,
    },
    {
      t: "把 .gitignore 当成加密工具；它只是告诉 Git 不要记录",
      m: "gitignore-leak-bad",
      bad: true,
    },
    {
      t: "文件已经被跟踪后才补规则；还要另外停止跟踪",
      m: "gitignore-late-bad",
      bad: true,
    },
    {
      t: "密钥已经泄露却只删除文件，没有立即更换密钥",
      m: "gitignore-all-bad",
      bad: true,
    },
  ],
  scenes: ["新建 .gitignore 文件", "git status 前后对比", "GitHub 模板库", ".env 泄露补救"],
  sceneUI: [
    '<div style="max-width:400px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;overflow:hidden">\n      <div style="padding:8px 14px;border-bottom:1px solid var(--border-light);font-size:12px;color:var(--text-3);font-family:ui-monospace,Menlo,monospace">.gitignore</div>\n      <div style="padding:10px 14px;font-family:ui-monospace,Menlo,monospace;font-size:12px;line-height:1.9">\n        <div>node_modules/ <span style="color:var(--text-3);font-size:12px"># 依赖，能装回来</span></div>\n        <div>.next/ <span style="color:var(--text-3);font-size:12px"># 构建产物</span></div>\n        <div>.env <span style="color:var(--text-3);font-size:12px"># 密钥，不应提交</span></div>\n        <div>.DS_Store <span style="color:var(--text-3);font-size:12px"># mac 系统生成文件</span></div>\n      </div>\n    </div>',
    '<div style="max-width:440px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span class="terminal-d"># 没写 .gitignore 时：</span>\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git status</b></span>\n        <span class="terminal-r">Untracked: node_modules/ .next/ .env .DS_Store …（列表很长）</span>\n        <span class="terminal-d"># 写好 .gitignore 后：</span>\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git status</b></span>\n        <span class="terminal-g">Changes not staged: modified: index.html</span>\n        <span class="terminal-g">列表仅显示需要处理的项目文件</span>\n      </div>\n    </div>',
    '<div style="max-width:400px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:14px 16px">\n      <div style="font-size:13px;font-weight:600;margin-bottom:10px">Create a new repository</div>\n      <div style="display:flex;align-items:center;gap:8px;padding:8px 0;border-top:1px solid var(--border-light);font-size:12px">\n        <span style="flex:1;color:var(--text-2)">Add .gitignore</span>\n        <span style="border:1px solid var(--border);border-radius:6px;padding:3px 10px;font-size:12px;background:var(--bg-soft)">Node ▾</span>\n      </div>\n      <div style="background:var(--bg-soft);border-radius:8px;padding:8px 12px;font-size:12px;color:var(--text-2);margin-top:10px;line-height:1.7">\n        💡 已有项目想补模板？去 <span style="font-family:ui-monospace,Menlo,monospace;color:var(--brand)">github.com/github/gitignore</span>，搜 Node 复制整份\n      </div>\n    </div>',
    '<div style="max-width:400px;margin:0 auto;background:var(--bg);border:1px solid #f0b429;border-radius:10px;padding:14px 16px">\n      <div style="font-size:13px;font-weight:600;margin-bottom:4px">⚠ .env 已经推送到远端</div>\n      <div style="font-size:12px;color:var(--text-3);margin-bottom:10px">应立即把其中的密钥视为已经泄露</div>\n      <div style="display:flex;gap:8px;align-items:flex-start;margin-bottom:8px">\n        <span style="flex:none;width:18px;height:18px;border-radius:50%;background:var(--red);color:var(--on-status);font-size:12px;display:flex;align-items:center;justify-content:center">1</span>\n        <div style="font-size:12px;line-height:1.6">立即到服务平台<b>轮换或吊销该密钥</b>，并创建新的密钥</div>\n      </div>\n      <div style="display:flex;gap:8px;align-items:flex-start;margin-bottom:10px">\n        <span style="flex:none;width:18px;height:18px;border-radius:50%;background:var(--red);color:var(--on-status);font-size:12px;display:flex;align-items:center;justify-content:center">2</span>\n        <div style="font-size:12px;line-height:1.6">先备份，并按托管平台与团队流程评估是否清理历史。共享仓库需要协调协作者、分支和开放中的 PR；个人不要直接改写历史</div>\n      </div>\n      <div style="background:var(--bg-soft);border-radius:8px;padding:8px 12px;font-size:12px;color:var(--text-2)">BFG 或 git filter-repo 只是可选工具，改写后通常还涉及受控强推；Fork、缓存或旧克隆也可能保留对象。验收时先确认旧密钥已经失效</div>\n    </div>',
  ],
  anatomy: {
    demo: '<div class="gitignore-anat">\n      <span class="gitignore-tag">.gitignore</span>\n      <span class="ap" data-ap="nm">node_modules/ <span class="gi-c">依赖目录，npm install 随时装回来</span></span>\n      <span class="ap" data-ap="build">.next/ <span class="gi-c">构建产物，npm run build 会重新生成</span></span>\n      <span class="ap" data-ap="env">.env <span class="gi-c">密钥文件，见 {c:env-var}，不应提交到仓库</span></span>\n      <span class="ap" data-ap="junk">.DS_Store <span class="gi-c">mac 系统生成文件，与项目代码无关</span></span>\n    </div>',
    parts: [
      {
        key: "nm",
        cn: "依赖目录",
        en: "node_modules/",
        desc: "体积较大的第三方包；按 package.json 和锁文件可重新安装",
        desc_en:
          "Installed third-party packages; reinstall them from package.json and the lockfile",
      },
      {
        key: "build",
        cn: "构建产物",
        en: ".next/",
        desc: "打包生成的结果，每次 build 都会重新产出",
        desc_en: "Build output that can be regenerated by running the build command",
      },
      {
        key: "env",
        cn: "本地配置",
        en: ".env",
        desc: "可能包含 API 密钥等敏感配置，不应提交到仓库",
        desc_en: "May contain secrets such as API keys and should not be committed",
      },
      {
        key: "junk",
        cn: "系统生成文件",
        en: ".DS_Store",
        desc: "操作系统自动生成的小文件，与代码无关",
        desc_en: "A small operating-system file unrelated to the project source code",
      },
    ],
    demo_en:
      '<div class="gitignore-anat">\n      <span class="gitignore-tag">.gitignore</span>\n      <span class="ap" data-ap="nm">node_modules/ <span class="gi-c">Dependency directory, npm install can be installed back at any time</span></span>\n      <span class="ap" data-ap="build">.next/ <span class="gi-c">Build the product, npm run build will regenerate</span></span>\n      <span class="ap" data-ap="env">.env <span class="gi-c">Key file, see {c:env-var}, should not be submitted to the repository</span></span>\n      <span class="ap" data-ap="junk">.DS_Store <span class="gi-c">Mac system generated file, has nothing to do with project code</span></span>\n    </div>',
  },
  variants: [
    {
      cn: "指定文件",
      en: "Exact",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">.env</span>',
      when: "只忽略名称完全匹配的文件",
      when_en: "When you want to ignore files with this exact name",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">.env</span>',
    },
    {
      cn: "整个目录",
      en: "Directory",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">node_modules/</span>',
      when: "末尾加斜杠，忽略整个文件夹",
      when_en: "Add a trailing slash to ignore the entire folder",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">node_modules/</span>',
    },
    {
      cn: "通配一类",
      en: "Wildcard",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">*.log</span>',
      when: "同后缀的一类文件全部忽略",
      when_en: "When all files with the same extension should be ignored",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">*.log</span>',
    },
    {
      cn: "保留例外",
      en: "Negate",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">!keep.log</span>',
      when: "以感叹号开头，使该文件不受前面规则忽略",
      when_en: "When an exclamation point should re-include a file ignored by an earlier rule",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">!keep.log</span>',
    },
  ],
  en: {
    quote:
      "There are files I don't want Git to track, like secret keys and dependency packages. How do I exclude them?",
    tagline: "Tell Git which untracked files should stay out of version control",
    desc: ".gitignore patterns keep generated files, dependencies, local settings, and secrets from being added by accident. It does not remove files that are already tracked, and it should not replace secure secret management.",
    scenes: ["node_modules", "Build folder", "Environment file", "Editor cache"],
    demo: '<div class="git-story git-story--gitignore is-card">\n  <div class="git-story-main"><div class="git-ignore-visual">\n      <div class="git-file-list"><span><i></i>index.html <b>Tracked</b></span><span><i></i>style.css <b>Tracked</b></span><span class="is-secret"><i></i>.env <b>Ignored</b></span></div>\n      <div class="git-ignore-rule"><span class="git-shield">×</span><span><b>.gitignore</b><small>Keep local secrets out of version control</small></span></div>\n    </div></div>\n  \n</div>',
    demoDetail:
      '<div class="git-story git-story--gitignore is-detail">\n  <div class="git-story-main"><div class="git-ignore-visual">\n      <div class="git-file-list"><span><i></i>index.html <b>Tracked</b></span><span><i></i>style.css <b>Tracked</b></span><span class="is-secret"><i></i>.env <b>Ignored</b></span></div>\n      <div class="git-ignore-rule"><span class="git-shield">×</span><span><b>.gitignore</b><small>Keep local secrets out of version control</small></span></div>\n    </div></div>\n  <div class="git-story-answer"><span class="git-command">Add .env to .gitignore</span><p>A .gitignore file tells Git which untracked files and folders it should ignore. It does not remove a file that has already been committed. If a secret was exposed, rotate or revoke it immediately.\n</p></div>\n</div>',
    sceneUI: [
      '<div style="max-width:400px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;overflow:hidden">\n      <div style="padding:8px 14px;border-bottom:1px solid var(--border-light);font-size:12px;color:var(--text-3);font-family:ui-monospace,Menlo,monospace">.gitignore</div>\n      <div style="padding:10px 14px;font-family:ui-monospace,Menlo,monospace;font-size:12px;line-height:1.9">\n        <div>node_modules/ <span style="color:var(--text-3);font-size:12px"># Installed dependencies</span></div>\n        <div>.next/ <span style="color:var(--text-3);font-size:12px"># Generated build output</span></div>\n        <div>.env <span style="color:var(--text-3);font-size:12px"># Local secrets</span></div>\n        <div>.DS_Store <span style="color:var(--text-3);font-size:12px"># macOS metadata</span></div>\n      </div>\n    </div>',
      '<div style="max-width:440px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span class="terminal-d"># When .gitignore is not written:</span>\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git status</b></span>\n        <span class="terminal-r">Untracked: node_modules/ .next/ .env .DS_Store … (the list is very long)</span>\n        <span class="terminal-d"># After writing .gitignore:</span>\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git status</b></span>\n        <span class="terminal-g">Changes not staged: modified: index.html</span>\n        <span class="terminal-g">The list only displays project files that need to be processed</span>\n      </div>\n    </div>',
      '<div style="max-width:400px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:14px 16px">\n      <div style="font-size:13px;font-weight:600;margin-bottom:10px">Create a new repository</div>\n      <div style="display:flex;align-items:center;gap:8px;padding:8px 0;border-top:1px solid var(--border-light);font-size:12px">\n        <span style="flex:1;color:var(--text-2)">Add .gitignore</span>\n        <span style="border:1px solid var(--border);border-radius:6px;padding:3px 10px;font-size:12px;background:var(--bg-soft)">Node ▾</span>\n      </div>\n      <div style="background:var(--bg-soft);border-radius:8px;padding:8px 12px;font-size:12px;color:var(--text-2);margin-top:10px;line-height:1.7">\n        💡 For an existing project, open <span style="font-family:ui-monospace,Menlo,monospace;color:var(--brand)">github.com/github/gitignore</span>, find the Node template, and copy the rules your project needs.\n      </div>\n    </div>',
      '<div style="max-width:400px;margin:0 auto;background:var(--bg);border:1px solid #f0b429;border-radius:10px;padding:14px 16px">\n      <div style="font-size:13px;font-weight:600;margin-bottom:4px">⚠ .env was pushed to the remote repository</div>\n      <div style="font-size:12px;color:var(--text-3);margin-bottom:10px">Treat the key as compromised immediately</div>\n      <div style="display:flex;gap:8px;align-items:flex-start;margin-bottom:8px">\n        <span style="flex:none;width:18px;height:18px;border-radius:50%;background:var(--red);color:var(--on-status);font-size:12px;display:flex;align-items:center;justify-content:center">1</span>\n        <div style="font-size:12px;line-height:1.6">Use the service provider to <b>rotate or revoke the key</b>, then create a replacement</div>\n      </div>\n      <div style="display:flex;gap:8px;align-items:flex-start;margin-bottom:10px">\n        <span style="flex:none;width:18px;height:18px;border-radius:50%;background:var(--red);color:var(--on-status);font-size:12px;display:flex;align-items:center;justify-content:center">2</span>\n        <div style="font-size:12px;line-height:1.6">Coordinate any history cleanup with the team and hosting provider. Rewriting shared history affects collaborators, branches, and open pull requests.</div>\n      </div>\n      <div style="background:var(--bg-soft);border-radius:8px;padding:8px 12px;font-size:12px;color:var(--text-2)">BFG and git filter-repo can help remove a secret from Git history, but forks, caches, and old clones may keep copies. Verify first that the exposed key no longer works.</div>\n    </div>',
    ],
    variants: [
      {
        when: "When you want to ignore files with this exact name",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">.env</span>',
      },
      {
        when: "Add a trailing slash to ignore the entire folder",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">node_modules/</span>',
      },
      {
        when: "When all files with the same extension should be ignored",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">*.log</span>',
      },
      {
        when: "When an exclamation point should re-include a file ignored by an earlier rule",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">!keep.log</span>',
      },
    ],
    use: [
      {
        t: "Ignore dependency folders",
        m: "gitignore-file",
      },
      {
        t: "Exclude build output and caches",
        m: "gitignore-nm",
      },
      {
        t: "Keep local environment files out of commits",
        m: "gitignore-env",
      },
      {
        t: "Share project-wide ignore rules",
        m: "gitignore-template",
      },
    ],
    dont: [
      {
        t: "Assume it removes a file already committed",
        m: "npm-commit-bad",
        bad: true,
      },
      {
        t: "Ignore source files just to hide an accidental change",
        m: "gitignore-leak-bad",
        bad: true,
      },
      {
        t: "Commit a secret first and add it to .gitignore later",
        m: "gitignore-late-bad",
        bad: true,
      },
      {
        t: "Use broad patterns without checking what else they match",
        m: "gitignore-all-bad",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div style="max-width:400px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;overflow:hidden">\n      <div style="padding:8px 14px;border-bottom:1px solid var(--border-light);font-size:12px;color:var(--text-3);font-family:ui-monospace,Menlo,monospace">.gitignore</div>\n      <div style="padding:10px 14px;font-family:ui-monospace,Menlo,monospace;font-size:12px;line-height:1.9">\n        <div>node_modules/ <span style="color:var(--text-3);font-size:12px"># Installed dependencies</span></div>\n        <div>.next/ <span style="color:var(--text-3);font-size:12px"># Generated build output</span></div>\n        <div>.env <span style="color:var(--text-3);font-size:12px"># Local secrets</span></div>\n        <div>.DS_Store <span style="color:var(--text-3);font-size:12px"># macOS metadata</span></div>\n      </div>\n    </div>',
    '<div style="max-width:440px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span class="terminal-d"># When .gitignore is not written:</span>\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git status</b></span>\n        <span class="terminal-r">Untracked: node_modules/ .next/ .env .DS_Store … (the list is very long)</span>\n        <span class="terminal-d"># After writing .gitignore:</span>\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git status</b></span>\n        <span class="terminal-g">Changes not staged: modified: index.html</span>\n        <span class="terminal-g">The list only displays project files that need to be processed</span>\n      </div>\n    </div>',
    '<div style="max-width:400px;margin:0 auto;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:14px 16px">\n      <div style="font-size:13px;font-weight:600;margin-bottom:10px">Create a new repository</div>\n      <div style="display:flex;align-items:center;gap:8px;padding:8px 0;border-top:1px solid var(--border-light);font-size:12px">\n        <span style="flex:1;color:var(--text-2)">Add .gitignore</span>\n        <span style="border:1px solid var(--border);border-radius:6px;padding:3px 10px;font-size:12px;background:var(--bg-soft)">Node ▾</span>\n      </div>\n      <div style="background:var(--bg-soft);border-radius:8px;padding:8px 12px;font-size:12px;color:var(--text-2);margin-top:10px;line-height:1.7">\n        💡 For an existing project, open <span style="font-family:ui-monospace,Menlo,monospace;color:var(--brand)">github.com/github/gitignore</span>, find the Node template, and copy the rules your project needs.\n      </div>\n    </div>',
    '<div style="max-width:400px;margin:0 auto;background:var(--bg);border:1px solid #f0b429;border-radius:10px;padding:14px 16px">\n      <div style="font-size:13px;font-weight:600;margin-bottom:4px">⚠ .env was pushed to the remote repository</div>\n      <div style="font-size:12px;color:var(--text-3);margin-bottom:10px">Treat the key as compromised immediately</div>\n      <div style="display:flex;gap:8px;align-items:flex-start;margin-bottom:8px">\n        <span style="flex:none;width:18px;height:18px;border-radius:50%;background:var(--red);color:var(--on-status);font-size:12px;display:flex;align-items:center;justify-content:center">1</span>\n        <div style="font-size:12px;line-height:1.6">Use the service provider to <b>rotate or revoke the key</b>, then create a replacement</div>\n      </div>\n      <div style="display:flex;gap:8px;align-items:flex-start;margin-bottom:10px">\n        <span style="flex:none;width:18px;height:18px;border-radius:50%;background:var(--red);color:var(--on-status);font-size:12px;display:flex;align-items:center;justify-content:center">2</span>\n        <div style="font-size:12px;line-height:1.6">Coordinate any history cleanup with the team and hosting provider. Rewriting shared history affects collaborators, branches, and open pull requests.</div>\n      </div>\n      <div style="background:var(--bg-soft);border-radius:8px;padding:8px 12px;font-size:12px;color:var(--text-2)">BFG and git filter-repo can help remove a secret from Git history, but forks, caches, and old clones may keep copies. Verify first that the exposed key no longer works.</div>\n    </div>',
  ],
  prerequisites: ["git", "env-var"],
});
