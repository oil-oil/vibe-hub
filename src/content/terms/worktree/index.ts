import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "worktree",
  name: "Worktree",
  cn: "工作树",
  cat: "Git",
  tagline: "让同一个 Git 仓库同时出现在多个文件夹里，每个文件夹处理一条分支",
  desc: "例如，原文件夹继续做首页，另一个文件夹单独处理线上修复，两边可以同时打开和运行。移除额外文件夹前，先保存其中的改动并停止正在运行的服务；不要直接删除文件夹，应使用 Git 的 worktree 命令移除。",
  quote: "功能改到一半突然要修紧急 bug，我又不想收拾现在这个现场。",
  lessonPractice: {
    title:
      "首页分支正在运行且改到一半，现在要并行修复线上 Bug，又不想收起当前改动或切换分支。怎样做？",
    options: [
      {
        id: "separate-branch-worktree",
        label: "为修复分支创建额外 Worktree，在另一个目录独立修改和运行",
        correct: true,
        feedback: "同一仓库的不同分支分配到不同目录，两项任务可同时保留文件和进程现场。",
      },
      {
        id: "same-branch-two-folders",
        label: "让两个 Worktree 同时打开首页分支，分别修改不同文件",
        correct: false,
        feedback: "同一分支不能同时检出到两个 Worktree，任务也应使用职责清楚的独立分支。",
      },
      {
        id: "manual-folder-copy",
        label: "复制当前项目文件夹后直接修改，修完再手工把变化文件拷回原目录",
        correct: false,
        feedback: "普通副本没有清楚的分支对应关系，手工回拷也容易遗漏、覆盖或混入当前未完成改动。",
      },
    ],
    en: {
      title:
        "A homepage branch is running with unfinished changes when an urgent production fix arrives, and the current workspace must remain. What should be done?",
      options: [
        {
          id: "separate-branch-worktree",
          label:
            "Create another worktree for the fix branch and edit and run it in a separate directory",
          correct: true,
          feedback:
            "Different branches of one repository get separate directories, preserving both file and process workspaces.",
        },
        {
          id: "same-branch-two-folders",
          label: "Open the homepage branch in two worktrees and edit different files in each",
          correct: false,
          feedback:
            "One branch cannot be checked out in two worktrees, and tasks need distinct responsibility branches.",
        },
        {
          id: "manual-folder-copy",
          label:
            "Copy the current project folder, edit it directly, and manually copy changed files back afterward",
          correct: false,
          feedback:
            "A plain copy lacks a clear branch mapping, and manual copying can omit, overwrite, or mix unfinished changes.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请保留当前首页 Worktree，为最新 main 上的 hotfix 分支创建独立 Worktree 和目录。分别使用不同端口运行；修复合并后先确认目录干净、服务停止，再用 Git Worktree 命令移除。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Keep the current homepage worktree and create a separate directory and hotfix branch from latest main. Run on different ports; after merge, confirm a clean directory and stopped services before removing it with Git worktree.",
    },
  },
  references: [
    {
      title: "git-worktree 官方文档",
      title_en: "Git - git-worktree Documentation",
      source: "git-scm",
      url: "https://git-scm.com/docs/git-worktree",
    },
  ],
  demo: '<div class="git-story git-story--worktree is-card">\n  <div class="git-story-main"><div class="git-worktree-visual">\n      <div class="git-shared-history"><span>同一份 Git 历史</span><span class="git-version-dots"><i></i><i></i><i class="is-current"></i></span></div>\n      <div class="git-worktree-lines"><i></i><i></i></div>\n      <div class="git-worktree-folders"><div class="git-folder-card"><span class="git-folder-icon"></span><span><b>项目主版本</b><small>继续保持运行</small></span></div><div class="git-folder-card is-green"><span class="git-folder-icon"></span><span><b>新功能版本</b><small>在另一个文件夹修改</small></span></div></div>\n    </div></div>\n  \n</div>',
  demoDetail:
    '<div class="git-story git-story--worktree is-detail">\n  <div class="git-story-main"><div class="git-worktree-visual">\n      <div class="git-shared-history"><span>同一份 Git 历史</span><span class="git-version-dots"><i></i><i></i><i class="is-current"></i></span></div>\n      <div class="git-worktree-lines"><i></i><i></i></div>\n      <div class="git-worktree-folders"><div class="git-folder-card"><span class="git-folder-icon"></span><span><b>项目主版本</b><small>继续保持运行</small></span></div><div class="git-folder-card is-green"><span class="git-folder-icon"></span><span><b>新功能版本</b><small>在另一个文件夹修改</small></span></div></div>\n    </div></div>\n  <div class="git-story-answer"><span class="git-command">git worktree add 新文件夹 新分支</span><p>Worktree 让同一个 Git 项目同时出现在两个文件夹里，每个文件夹打开不同分支。它适合不想中断当前工作、又要临时处理另一件事。\n</p></div>\n</div>',
  use: [
    {
      t: "当前任务不能中断、又要临时处理另一件事时创建 Worktree",
      m: "worktree-add",
    },
    {
      t: "让每个文件夹对应一条明确分支，避免内容混在一起",
      m: "worktree-fire",
    },
    {
      t: "使用列表命令确认每个文件夹与分支的对应关系",
      m: "worktree-ai",
    },
    {
      t: "确认改动已保存且服务已停止后，再移除 Worktree",
      m: "worktree-remove",
    },
  ],
  dont: [
    {
      t: "只是普通切换任务也创建许多工作树，让目录越来越难管理",
      m: "worktree-switch-bad",
      bad: true,
    },
    {
      t: "在两个文件夹里同时尝试打开同一条分支",
      m: "worktree-leftover-bad",
      bad: true,
    },
    {
      t: "未保存改动或仍有服务运行时就移除目录",
      m: "worktree-same-bad",
      bad: true,
    },
    {
      t: "直接删除文件夹；应使用 Worktree 的移除命令更新 Git 记录",
      m: "worktree-rm-bad",
      bad: true,
    },
  ],
  scenes: [
    "git worktree add 创建目录",
    "额外目录处理修复",
    "AI 两个窗口并行修改",
    "list 查看与 remove 清理",
  ],
  sceneUI: [
    '<div style="max-width:440px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git worktree add -b hotfix/login ../my-first-page-hotfix main</b></span>\n        <span class="terminal-d">Preparing worktree (new branch \'hotfix/login\')</span>\n        <span class="terminal-g">HEAD is now at a1b2c3d 首页基础版本</span>\n        <span><b class="terminal-p">$</b> <b class="terminal-c">ls ..</b></span>\n        <span class="terminal-d">my-first-page  my-first-page-hotfix</span>\n        <span class="terminal-d">已创建额外工作目录，共用同一仓库历史</span>\n      </div>\n    </div>',
    '<div style="max-width:440px;margin:0 auto;display:flex;align-items:stretch;gap:10px">\n      <div style="flex:1;min-width:0;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:12px 14px">\n        <div style="font-size:12px;font-weight:600;font-family:ui-monospace,Menlo,monospace;margin-bottom:6px">📁 my-first-page</div>\n        <span class="demo-tag blue">main</span>\n        <div style="font-size:12px;color:var(--text-2);margin-top:8px;line-height:1.6">首页改动尚未完成<br>3 个文件尚未提交</div>\n      </div>\n      <div style="flex:1;min-width:0;background:var(--bg);border:1px solid #f0b429;border-radius:10px;padding:12px 14px">\n        <div style="font-size:12px;font-weight:600;font-family:ui-monospace,Menlo,monospace;margin-bottom:6px">📁 my-first-page-hotfix</div>\n        <span class="demo-tag orange">hotfix/login</span>\n        <div style="font-size:12px;color:var(--text-2);margin-top:8px;line-height:1.6">正式环境登录失败<br>在这里修复 → Commit → Push</div>\n      </div>\n    </div>',
    '<div style="max-width:440px;margin:0 auto;display:flex;flex-direction:column;gap:8px">\n      <div style="background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:10px 14px;display:flex;align-items:center;gap:10px">\n        <span class="demo-tag blue">窗口 A</span>\n        <div style="flex:1;min-width:0"><div style="font-size:12px">AI 正在改导航栏</div><div style="font-size:12px;color:var(--text-3);font-family:ui-monospace,Menlo,monospace">my-first-page-nav · feat/nav</div></div>\n        <span style="font-size:12px;color:var(--text-3)">运行中…</span>\n      </div>\n      <div style="background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:10px 14px;display:flex;align-items:center;gap:10px">\n        <span class="demo-tag orange">窗口 B</span>\n        <div style="flex:1;min-width:0"><div style="font-size:12px">AI 正在改定价页</div><div style="font-size:12px;color:var(--text-3);font-family:ui-monospace,Menlo,monospace">my-first-page-pricing · feat/pricing</div></div>\n        <span style="font-size:12px;color:var(--text-3)">运行中…</span>\n      </div>\n      <div style="font-size:12px;color:var(--text-3);text-align:center">各占一个 worktree，改完各自开 PR，互不覆盖</div>\n    </div>',
    '<div style="max-width:440px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git worktree list</b></span>\n        <span class="terminal-d">/Users/hu/my-first-page         a1b2c3d [main]</span>\n        <span class="terminal-d">/Users/hu/my-first-page-hotfix  e5f6a7b [hotfix/login]</span>\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git worktree remove ../my-first-page-hotfix</b></span>\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git worktree list</b></span>\n        <span class="terminal-d">/Users/hu/my-first-page  a1b2c3d [main]</span>\n        <span class="terminal-g">修复完成后，已移除链接工作目录</span>\n      </div>\n    </div>',
  ],
  anatomy: {
    demo: '<div class="wt-anat">\n      <span class="ap wt-repo" data-ap="repo">🗄 同一个本地仓库（.git）<span style="font-size:12px;color:var(--text-3)">共享历史和分支引用</span></span>\n      <div class="wt-anat-dirs">\n        <span class="ap wt-dir" data-ap="main"><span class="wt-dir-name">📁 my-first-page</span><span class="wt-dir-branch">main</span><span class="wt-dir-note">主工作目录</span></span>\n        <span class="ap wt-dir" data-ap="linked"><span class="wt-dir-name">📁 my-first-page-hotfix</span><span class="wt-dir-branch">hotfix/login</span><span class="wt-dir-note">add 出来的隔壁目录</span></span>\n      </div>\n    </div>',
    parts: [
      {
        key: "repo",
        cn: "本地仓库",
        en: "Repository",
        desc: "主工作目录包含 .git；所有 worktree 共享同一套历史和分支引用",
        desc_en:
          "The main working directory contains .git; all worktrees share the same set of history and branch references",
      },
      {
        key: "main",
        cn: "主工作目录",
        en: "Main Worktree",
        desc: "常用的工作目录，当前检出 main 分支",
        desc_en: "Commonly used working directory, currently checking out the main branch",
      },
      {
        key: "linked",
        cn: "链接工作目录",
        en: "Linked Worktree",
        desc: "通过 worktree add 创建的额外目录，检出另一条分支",
        desc_en:
          "Check out another branch through the additional directory created by worktree add",
      },
    ],
    demo_en:
      '<div class="wt-anat">\n      <span class="ap wt-repo" data-ap="repo">🗄 The same local repository (.git) <span style="font-size:12px;color:var(--text-3)">Shared history and branch references</span></span>\n      <div class="wt-anat-dirs">\n        <span class="ap wt-dir" data-ap="main"><span class="wt-dir-name">📁 my-first-page</span><span class="wt-dir-branch">main</span><span class="wt-dir-note">Main working directory</span></span>\n        <span class="ap wt-dir" data-ap="linked"><span class="wt-dir-name">📁 my-first-page-hotfix</span><span class="wt-dir-branch">hotfix/login</span><span class="wt-dir-note">add the directory next to it</span></span>\n      </div>\n    </div>',
  },
  variants: [
    {
      cn: "新建分支目录",
      en: "Add",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git worktree add -b hotfix/login ../hotfix main</span>',
      when: "要从 main 新开分支和工作目录时",
      when_en: "When you want to open a new branch and working directory from main",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git worktree add -b hotfix/login ../hotfix main</span>',
    },
    {
      cn: "查看清单",
      en: "List",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git worktree list</span>',
      when: "查看已有工作目录及其分支",
      when_en: "View the existing working directory and its branches",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git worktree list</span>',
    },
    {
      cn: "移除目录",
      en: "Remove",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git worktree remove ../hotfix</span>',
      when: "完成任务并确认无需保留目录后",
      when_en:
        "After completing the task and confirming that the directory does not need to be preserved",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git worktree remove ../hotfix</span>',
    },
  ],
  en: {
    quote:
      "I'm halfway through a feature and an urgent bug just came up. I don't want to clean up my current work first.",
    tagline: "Check out another branch in a second working directory",
    desc: "A Git worktree lets one repository have several working directories at the same time. It is useful when a long task must stay open while another branch needs attention. Each worktree has its own checked-out files, but they share the repository history.",
    scenes: ["Urgent hotfix", "Parallel feature", "Code review", "Side-by-side comparison"],
    demo: '<div class="git-story git-story--worktree is-card">\n  <div class="git-story-main"><div class="git-worktree-visual">\n      <div class="git-shared-history"><span>The same Git history</span><span class="git-version-dots"><i></i><i></i><i class="is-current"></i></span></div>\n      <div class="git-worktree-lines"><i></i><i></i></div>\n      <div class="git-worktree-folders"><div class="git-folder-card"><span class="git-folder-icon"></span><span><b>Project master version</b><small>Keep running</small></span></div><div class="git-folder-card is-green"><span class="git-folder-icon"></span><span><b>New feature version</b><small>Modified in another folder</small></span></div></div>\n    </div></div>\n  \n</div>',
    demoDetail:
      '<div class="git-story git-story--worktree is-detail">\n  <div class="git-story-main"><div class="git-worktree-visual">\n      <div class="git-shared-history"><span>The same Git history</span><span class="git-version-dots"><i></i><i></i><i class="is-current"></i></span></div>\n      <div class="git-worktree-lines"><i></i><i></i></div>\n      <div class="git-worktree-folders"><div class="git-folder-card"><span class="git-folder-icon"></span><span><b>Project master version</b><small>Keep running</small></span></div><div class="git-folder-card is-green"><span class="git-folder-icon"></span><span><b>New feature version</b><small>Modified in another folder</small></span></div></div>\n    </div></div>\n  <div class="git-story-answer"><span class="git-command">git worktree add new folder new branch</span><p>Worktree allows the same Git project to appear in two folders at the same time, and each folder opens a different branch. It is suitable for people who do not want to interrupt their current work but need to deal with another thing temporarily.\n</p></div>\n</div>',
    sceneUI: [
      '<div style="max-width:440px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git worktree add -b hotfix/login ../my-first-page-hotfix main</b></span>\n        <span class="terminal-d">Preparing worktree (new branch \'hotfix/login\')</span>\n        <span class="terminal-g">HEAD is now at a1b2c3d Initial home page</span>\n        <span><b class="terminal-p">$</b> <b class="terminal-c">ls ..</b></span>\n        <span class="terminal-d">my-first-page my-first-page-hotfix</span>\n        <span class="terminal-d">The extra working directory shares the same repository history</span>\n      </div>\n    </div>',
      '<div style="max-width:440px;margin:0 auto;display:flex;align-items:stretch;gap:10px">\n      <div style="flex:1;min-width:0;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:12px 14px">\n        <div style="font-size:12px;font-weight:600;font-family:ui-monospace,Menlo,monospace;margin-bottom:6px">📁 my-first-page</div>\n        <span class="demo-tag blue">main</span>\n        <div style="font-size:12px;color:var(--text-2);margin-top:8px;line-height:1.6">Homepage changes have not been completed<br>3 files have not been submitted</div>\n      </div>\n      <div style="flex:1;min-width:0;background:var(--bg);border:1px solid #f0b429;border-radius:10px;padding:12px 14px">\n        <div style="font-size:12px;font-weight:600;font-family:ui-monospace,Menlo,monospace;margin-bottom:6px">📁 my-first-page-hotfix</div>\n        <span class="demo-tag orange">hotfix/login</span>\n        <div style="font-size:12px;color:var(--text-2);margin-top:8px;line-height:1.6">Formal environment login failed<br>Fix here → Commit → Push</div>\n      </div>\n    </div>',
      '<div style="max-width:440px;margin:0 auto;display:flex;flex-direction:column;gap:8px">\n      <div style="background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:10px 14px;display:flex;align-items:center;gap:10px">\n        <span class="demo-tag blue">Window A</span>\n        <div style="flex:1;min-width:0"><div style="font-size:12px">AI is changing the navigation bar</div><div style="font-size:12px;color:var(--text-3);font-family:ui-monospace,Menlo,monospace">my-first-page-nav · feat/nav</div></div>\n        <span style="font-size:12px;color:var(--text-3)">Running...</span>\n      </div>\n      <div style="background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:10px 14px;display:flex;align-items:center;gap:10px">\n        <span class="demo-tag orange">Window B</span>\n        <div style="flex:1;min-width:0"><div style="font-size:12px">AI is changing the pricing page</div><div style="font-size:12px;color:var(--text-3);font-family:ui-monospace,Menlo,monospace">my-first-page-pricing · feat/pricing</div></div>\n        <span style="font-size:12px;color:var(--text-3)">Running...</span>\n      </div>\n      <div style="font-size:12px;color:var(--text-3);text-align:center">Each one occupies one worktree. After the modification, each will open a PR and do not cover each other</div>\n    </div>',
      '<div style="max-width:440px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git worktree list</b></span>\n        <span class="terminal-d">/Users/hu/my-first-page a1b2c3d [main]</span>\n        <span class="terminal-d">/Users/hu/my-first-page-hotfix e5f6a7b [hotfix/login]</span>\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git worktree remove ../my-first-page-hotfix</b></span>\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git worktree list</b></span>\n        <span class="terminal-d">/Users/hu/my-first-page a1b2c3d [main]</span>\n        <span class="terminal-g">After the repair is completed, the linked working directory has been removed</span>\n      </div>\n    </div>',
    ],
    variants: [
      {
        when: "When you want to open a new branch and working directory from main",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git worktree add -b hotfix/login ../hotfix main</span>',
      },
      {
        when: "View the existing working directory and its branches",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git worktree list</span>',
      },
      {
        when: "After completing the task and confirming that the directory does not need to be preserved",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git worktree remove ../hotfix</span>',
      },
    ],
    use: [
      {
        t: "Handle an urgent fix without closing current work",
        m: "worktree-add",
      },
      {
        t: "Compare two branches side by side",
        m: "worktree-fire",
      },
      {
        t: "Run separate builds from the same repository",
        m: "worktree-ai",
      },
      {
        t: "Keep a long-running task open while reviewing another branch",
        m: "worktree-remove",
      },
    ],
    dont: [
      {
        t: "Create worktrees without tracking where they live",
        m: "worktree-switch-bad",
        bad: true,
      },
      {
        t: "Edit the same generated output from several worktrees",
        m: "worktree-leftover-bad",
        bad: true,
      },
      {
        t: "Delete the directory manually and leave stale metadata",
        m: "worktree-same-bad",
        bad: true,
      },
      {
        t: "Use worktrees when simply switching a clean branch is enough",
        m: "worktree-rm-bad",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div style="max-width:440px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git worktree add -b hotfix/login ../my-first-page-hotfix main</b></span>\n        <span class="terminal-d">Preparing worktree (new branch \'hotfix/login\')</span>\n        <span class="terminal-g">HEAD is now at a1b2c3d Initial home page</span>\n        <span><b class="terminal-p">$</b> <b class="terminal-c">ls ..</b></span>\n        <span class="terminal-d">my-first-page my-first-page-hotfix</span>\n        <span class="terminal-d">The extra working directory shares the same repository history</span>\n      </div>\n    </div>',
    '<div style="max-width:440px;margin:0 auto;display:flex;align-items:stretch;gap:10px">\n      <div style="flex:1;min-width:0;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:12px 14px">\n        <div style="font-size:12px;font-weight:600;font-family:ui-monospace,Menlo,monospace;margin-bottom:6px">📁 my-first-page</div>\n        <span class="demo-tag blue">main</span>\n        <div style="font-size:12px;color:var(--text-2);margin-top:8px;line-height:1.6">Homepage changes have not been completed<br>3 files have not been submitted</div>\n      </div>\n      <div style="flex:1;min-width:0;background:var(--bg);border:1px solid #f0b429;border-radius:10px;padding:12px 14px">\n        <div style="font-size:12px;font-weight:600;font-family:ui-monospace,Menlo,monospace;margin-bottom:6px">📁 my-first-page-hotfix</div>\n        <span class="demo-tag orange">hotfix/login</span>\n        <div style="font-size:12px;color:var(--text-2);margin-top:8px;line-height:1.6">Formal environment login failed<br>Fix here → Commit → Push</div>\n      </div>\n    </div>',
    '<div style="max-width:440px;margin:0 auto;display:flex;flex-direction:column;gap:8px">\n      <div style="background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:10px 14px;display:flex;align-items:center;gap:10px">\n        <span class="demo-tag blue">Window A</span>\n        <div style="flex:1;min-width:0"><div style="font-size:12px">AI is changing the navigation bar</div><div style="font-size:12px;color:var(--text-3);font-family:ui-monospace,Menlo,monospace">my-first-page-nav · feat/nav</div></div>\n        <span style="font-size:12px;color:var(--text-3)">Running...</span>\n      </div>\n      <div style="background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:10px 14px;display:flex;align-items:center;gap:10px">\n        <span class="demo-tag orange">Window B</span>\n        <div style="flex:1;min-width:0"><div style="font-size:12px">AI is changing the pricing page</div><div style="font-size:12px;color:var(--text-3);font-family:ui-monospace,Menlo,monospace">my-first-page-pricing · feat/pricing</div></div>\n        <span style="font-size:12px;color:var(--text-3)">Running...</span>\n      </div>\n      <div style="font-size:12px;color:var(--text-3);text-align:center">Each one occupies one worktree. After the modification, each will open a PR and do not cover each other</div>\n    </div>',
    '<div style="max-width:440px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git worktree list</b></span>\n        <span class="terminal-d">/Users/hu/my-first-page a1b2c3d [main]</span>\n        <span class="terminal-d">/Users/hu/my-first-page-hotfix e5f6a7b [hotfix/login]</span>\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git worktree remove ../my-first-page-hotfix</b></span>\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git worktree list</b></span>\n        <span class="terminal-d">/Users/hu/my-first-page a1b2c3d [main]</span>\n        <span class="terminal-g">After the repair is completed, the linked working directory has been removed</span>\n      </div>\n    </div>',
  ],
  prerequisites: ["branch", "terminal"],
});
