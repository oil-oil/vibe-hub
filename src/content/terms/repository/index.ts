import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "repository",
  name: "Repository",
  cn: "代码仓库",
  cat: "Git",
  quote: "AI 老说“检查当前 repo”或者“推到 GitHub repo”，repo 跟我电脑上的项目文件夹有什么区别？",
  tagline: "同时保存项目文件与完整 Git 版本历史（`.git` 目录）的代码仓库，常简称为 Repo。",
  desc: "例如你在本地项目目录运行 `git init` 后，目录里会多出一个隐藏的 `.git` 文件夹，从此它才是一个本地 Repo，能记录提交和切换分支。GitHub 页面上看到的是托管在云端的远端 Repo；如果只是点「Download ZIP」下载代码压缩包，解压后只有当前文件而没有 `.git`，不属于 Git 仓库。",
  aliases: ["repo", "Repo", "仓库", "Git 仓库", "本地仓库", "项目仓库"],
  prerequisites: ["git"],
  references: [
    {
      title: "获取 Git 仓库（Pro Git）",
      title_en: "Getting a Git Repository (Pro Git)",
      source: "git-scm",
      url: "https://git-scm.com/book/en/v2/Git-Basics-Getting-a-Git-Repository",
    },
    {
      title: "关于仓库（GitHub Docs）",
      title_en: "About repositories",
      source: "GitHub Docs",
      url: "https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories",
    },
  ],
  distinctions: [
    {
      targetId: "remote-repository",
      label: "远程仓库",
      text: "{c:repository} 既可以是你电脑上的本地仓库，也可以是托管平台上的云端仓库；{c:remote-repository} 专指通过网络访问、用于同步与协作的另一处仓库副本。",
    },
    {
      targetId: "branch",
      label: "分支",
      text: "{c:repository} 是整个项目的文件与版本库容器；{c:branch} 是仓库内部用来并行开发或隔离改动的一条提交指针。",
    },
  ],
  learning: {
    assumes: "在电脑上建过项目文件夹，并在 GitHub 上见过代码项目页。",
    outcome:
      "能区分普通文件夹、本地代码仓库与远程仓库，并判断为什么 ZIP 解压目录无法直接执行 Git 历史操作。",
  },
  lessonPractice: {
    title:
      "你从 GitHub 点了「Download ZIP」把项目下载并解压到桌面，接着运行 `git log` 想看提交记录，终端却报错 `not a git repository`。原因是什么？",
    options: [
      {
        id: "zip-no-git",
        label: "ZIP 压缩包只包含当前文件快照，没有 `.git` 版本历史目录",
        feedback:
          "对。没有 `.git` 就只是普通文件夹而不是仓库；想要完整提交历史与远程关联，需要用 `git clone` 克隆仓库。",
        correct: true,
      },
      {
        id: "need-github-login",
        label: "还没在终端登录 GitHub 账号，所以本地看不到任何提交历史",
        feedback:
          "查看已克隆仓库的本地 `git log` 不需要联网登录；报错直接说明当前目录本身不是 Git 仓库。",
        correct: false,
      },
      {
        id: "wrong-branch",
        label: "解压后默认停在空分支上，需要切换回 `main` 才会显示记录",
        feedback:
          "普通文件夹里根本没有分支和提交数据，切换分支命令同样会报 `not a git repository`。",
        correct: false,
      },
    ],
    en: {
      title:
        "You clicked “Download ZIP” on GitHub, extracted the folder, and ran `git log` to inspect commits, but the terminal reported `not a git repository`. Why?",
      options: [
        {
          id: "zip-no-git",
          label:
            "A ZIP download only contains current files and omits the `.git` history directory",
          feedback:
            "Correct. Without `.git`, it is an ordinary folder rather than a repository. Use `git clone` to copy the full history and remote link.",
          correct: true,
        },
        {
          id: "need-github-login",
          label: "The terminal is not signed in to GitHub, so local commit history cannot be read",
          feedback:
            "Reading local `git log` in a cloned repo requires no login; the error specifically means this folder is not a Git repository.",
          correct: false,
        },
        {
          id: "wrong-branch",
          label: "Extracting starts on an empty branch and needs a switch back to `main` first",
          feedback:
            "An ordinary folder has no branches or commits at all, so switching branches will fail with the same error.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请先确认当前项目目录是不是一个 Git 代码仓库（检查 `git status` 和是否已关联远程仓库 `git remote -v`）。如果还只是普通文件夹，先帮我初始化本地 repo 并补好 `.gitignore`，不要自动推送到远端；完成后告诉我当前分支、最近提交和关联地址。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Check whether the current project folder is already a Git repository (`git status` and `git remote -v`). If it is still a plain folder, initialize a local repo and add `.gitignore` without pushing anywhere. Report the current branch, latest commit, and linked remote URL afterward.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="record-preview"><header class="record-header"><strong>my-site/ · 本地代码仓库（Repo）</strong><span class="record-status is-success">含 .git/</span></header><div class="record-content"><div class="record-row"><span>项目文件</span><strong>index.html · styles.css</strong></div><div class="record-row"><span>版本历史</span><strong>.git/（提交、分支、远程配置）</strong></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "普通文件夹怎样变成一个 Repo（代码仓库）",
      visualKind: "repository",
      example: {
        label: "代码仓库结构分步示例",
        steps: [
          {
            id: "folder",
            label: "普通文件夹",
            demo: '<header class="record-header"><strong>my-site/ · 普通文件夹</strong><span class="record-status">还不是 Repo</span></header><div class="record-content"><div class="record-row"><span>目录内容</span><strong>index.html · styles.css</strong></div><div class="record-row"><span>执行 git status</span><strong class="is-error">fatal: not a git repository</strong></div><div class="record-log">只保存文件当前这一刻的样子，无法比较改前改后或回滚旧版本</div></div>',
            caption:
              "新建的项目目录最初只是普通文件夹：只有当前文件，没有版本记录，Git 命令无法工作。",
            action: {
              label: "运行 git init 初始化本地仓库",
              target: "local-repo",
            },
          },
          {
            id: "local-repo",
            label: "本地 Repo",
            demo: '<header class="record-header"><strong>my-site/ · 本地代码仓库</strong><span class="record-status is-success">已成为 Repo</span></header><div class="record-content"><div class="record-row"><span>项目文件</span><strong>index.html · styles.css</strong></div><div class="record-row"><span>隐藏目录</span><strong class="is-success">.git/（保存提交、分支与配置）</strong></div><div class="record-log">即使还没上传到 GitHub，本地也已经是一个完整的 Git 仓库</div></div>',
            caption:
              "运行 `git init` 后出现隐藏的 `.git/` 目录，它负责存放每一次提交与分支信息；如果把 `.git/` 删掉，版本历史会一起消失。",
            action: {
              label: "推送到 GitHub 形成远端 Repo",
              target: "remote-repo",
            },
          },
          {
            id: "remote-repo",
            label: "本地 + 远端",
            demo: '<header class="record-header"><strong>本地 Repo ↔ 远端 Repo（GitHub）</strong><span class="record-status is-success">两份独立仓库</span></header><div class="record-content"><div class="record-row"><span>你电脑上的 Repo</span><strong>my-site/（含 .git/）</strong></div><div class="record-row"><span>GitHub 上的 Repo</span><strong>github.com/you/my-site</strong></div><div class="record-log">平时在本地提交，需要同步或协作时再通过 push / pull 交换提交</div></div>',
            caption:
              "GitHub 页面展示的是托管在服务器上的远端仓库；本地和远端各自保存完整历史，需要主动推送或拉取才会同步。",
            action: {
              label: "对比 Download ZIP 与 git clone",
              target: "zip-vs-clone",
            },
          },
          {
            id: "zip-vs-clone",
            label: "ZIP 对比 Clone",
            demo: '<header class="record-header"><strong>从 GitHub 获取项目的两种方式</strong><span class="record-status">有无 .git/</span></header><div class="record-content"><div class="record-row"><span>Download ZIP 解压</span><strong class="is-error">只有当前文件 · 无 .git/ · 不能直接 git pull</strong></div><div class="record-row"><span>git clone 地址</span><strong class="is-success">文件 + .git/ + 远程关联 · 完整 Repo</strong></div></div>',
            caption:
              "想继续跟踪更新、查看提交记录或提交 PR，用 `git clone` 获取仓库；仅临时看一眼文件时才用下载 ZIP。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "关于 Repo 的两个常见误区",
      items: [
        {
          title: "Repo 不等于 GitHub 网页",
          text: "GitHub、GitLab、Gitee 只是托管仓库的平台。没有账号、没有联网时，你电脑里带 `.git` 目录的项目就已经是一个本地 Repo。",
        },
        {
          title: "不要在仓库里再嵌套无关仓库",
          text: "一个项目通常对应一个根仓库。误在子目录里再次运行 `git init`，会导致外层仓库无法正常跟踪子目录改动，让 AI 和 Git 状态变得混乱。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "公开仓库与私有仓库的边界",
      text: "托管平台上的仓库通常分为公开（Public）和私有（Private）。公开仓库任何人都能查看代码和历史提交，因此密钥、密码和 `.env` 文件绝不能提交进仓库；哪怕后续删除，旧提交历史里仍可能残留。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["remote-repository", "clone", "commit", "gitignore"],
    },
  ],
  en: {
    quote:
      "AI keeps saying “check the current repo” or “push to the GitHub repo”—how is a repo different from my project folder?",
    tagline:
      "A project folder together with its complete Git version history (`.git`), commonly shortened to repo.",
    desc: "Running `git init` inside a project directory creates a hidden `.git` folder, turning it into a local repository that records commits and branches. A GitHub page hosts a remote copy of that repo. Downloading a ZIP archive gives you only current files without `.git`, so it is not a Git repository.",
    demo: '<div class="record-preview"><header class="record-header"><strong>my-site/ · Local Repository (Repo)</strong><span class="record-status is-success">Has .git/</span></header><div class="record-content"><div class="record-row"><span>Project files</span><strong>index.html · styles.css</strong></div><div class="record-row"><span>Version history</span><strong>.git/ (commits, branches, remotes)</strong></div></div></div>',
    learning: {
      assumes: "You have created a project folder and seen code projects on GitHub.",
      outcome:
        "Distinguish a plain folder, a local repository, and a remote repository, and understand why an extracted ZIP cannot run Git history commands.",
    },
    distinctions: [
      {
        targetId: "remote-repository",
        label: "Remote Repository",
        text: "A {c:repository} can be local on your machine or hosted elsewhere. A {c:remote-repository} specifically refers to the network-accessible copy used for syncing and collaboration.",
      },
      {
        targetId: "branch",
        label: "Branch",
        text: "A {c:repository} holds the entire project and its history; a {c:branch} is a movable line of development inside that repository.",
      },
    ],
    lessonPractice: {
      title:
        "You clicked “Download ZIP” on GitHub, extracted the folder, and ran `git log` to inspect commits, but the terminal reported `not a git repository`. Why?",
      options: [
        {
          id: "zip-no-git",
          label:
            "A ZIP download only contains current files and omits the `.git` history directory",
          feedback:
            "Correct. Without `.git`, it is an ordinary folder rather than a repository. Use `git clone` to copy the full history and remote link.",
          correct: true,
        },
        {
          id: "need-github-login",
          label: "The terminal is not signed in to GitHub, so local commit history cannot be read",
          feedback:
            "Reading local `git log` in a cloned repo requires no login; the error specifically means this folder is not a Git repository.",
          correct: false,
        },
        {
          id: "wrong-branch",
          label: "Extracting starts on an empty branch and needs a switch back to `main` first",
          feedback:
            "An ordinary folder has no branches or commits at all, so switching branches will fail with the same error.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Check whether the current project folder is already a Git repository (`git status` and `git remote -v`). If it is still a plain folder, initialize a local repo and add `.gitignore` without pushing anywhere. Report the current branch, latest commit, and linked remote URL afterward.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How a plain folder becomes a repository (repo)",
        visualKind: "repository",
        example: {
          label: "Repository structure step-by-step example",
          steps: [
            {
              id: "folder",
              label: "Plain folder",
              demo: '<header class="record-header"><strong>my-site/ · Plain folder</strong><span class="record-status">Not a repo yet</span></header><div class="record-content"><div class="record-row"><span>Folder contents</span><strong>index.html · styles.css</strong></div><div class="record-row"><span>Run git status</span><strong class="is-error">fatal: not a git repository</strong></div><div class="record-log">Stores only the current files with no commit history or rollback points</div></div>',
              caption:
                "A newly created folder holds only current files. Without Git metadata, version commands cannot run.",
              action: {
                label: "Run git init to create a local repo",
                target: "local-repo",
              },
            },
            {
              id: "local-repo",
              label: "Local repo",
              demo: '<header class="record-header"><strong>my-site/ · Local repository</strong><span class="record-status is-success">Now a repo</span></header><div class="record-content"><div class="record-row"><span>Project files</span><strong>index.html · styles.css</strong></div><div class="record-row"><span>Hidden directory</span><strong class="is-success">.git/ (commits, branches, config)</strong></div><div class="record-log">Even before uploading to GitHub, this folder is already a full local Git repo</div></div>',
              caption:
                "`git init` creates the hidden `.git/` directory where commits and branches live. Deleting `.git/` erases the local history.",
              action: {
                label: "Push to GitHub as a remote repo",
                target: "remote-repo",
              },
            },
            {
              id: "remote-repo",
              label: "Local + Remote",
              demo: '<header class="record-header"><strong>Local Repo ↔ Remote Repo (GitHub)</strong><span class="record-status is-success">Two separate repos</span></header><div class="record-content"><div class="record-row"><span>Your computer</span><strong>my-site/ (with .git/)</strong></div><div class="record-row"><span>GitHub hosted</span><strong>github.com/you/my-site</strong></div><div class="record-log">Commit locally, then exchange commits with push and pull when syncing</div></div>',
              caption:
                "GitHub hosts a remote copy of the repository. Local and remote repos track history independently until synced.",
              action: {
                label: "Compare Download ZIP vs git clone",
                target: "zip-vs-clone",
              },
            },
            {
              id: "zip-vs-clone",
              label: "ZIP vs Clone",
              demo: '<header class="record-header"><strong>Two ways to get a project from GitHub</strong><span class="record-status">.git/ present?</span></header><div class="record-content"><div class="record-row"><span>Download ZIP</span><strong class="is-error">Current files only · No .git/ · Cannot git pull</strong></div><div class="record-row"><span>git clone URL</span><strong class="is-success">Files + .git/ + remote link · Full repo</strong></div></div>',
              caption:
                "Use `git clone` whenever you need commit history, updates, or pull requests; use ZIP only for a quick one-off file snapshot.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Two common misconceptions about repos",
        items: [
          {
            title: "A repo is not the same as GitHub",
            text: "GitHub, GitLab, and Gitee host repositories online. Offline on your laptop, any directory initialized with `.git` is already a complete local repository.",
          },
          {
            title: "Avoid accidental nested repos",
            text: "One project normally lives in one root repository. Running `git init` again inside a subfolder prevents the outer repo from tracking those files normally.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Public vs. private repository boundary",
        text: "Hosted repos can be public or private. Anyone can read files and commit history in a public repo, so secrets, API keys, and `.env` files must never be committed—deleting them in a later commit still leaves them in earlier history.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["remote-repository", "clone", "commit", "gitignore"],
      },
    ],
  },
});
