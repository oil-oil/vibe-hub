import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "lockfile",
  name: "Lockfile",
  cn: "锁文件",
  cat: "开发工具",
  detailKind: "technology",
  aliases: ["依赖锁文件", "package-lock.json", "pnpm-lock.yaml", "yarn.lock"],
  quote: "我就装了一个小包，为什么 pnpm-lock.yaml 多了几百行改动，能直接删掉吗？",
  tagline: "锁文件记录包管理器实际解析出的精确依赖版本与校验信息，让不同机器装出同一套依赖。",
  desc: "克隆同一个仓库时，package.json 常只写允许的版本范围，包管理器会按锁文件安装完全一致的具体版本与子依赖。不要手工编辑或随意删除锁文件；它锁定的是依赖版本，不会替你锁定系统里的 Node.js 版本或环境变量。",
  learning: {
    assumes: "见过项目根目录里的 package.json，也运行过安装依赖的命令。",
    outcome:
      "能区分依赖清单与锁文件的职责，遇到锁文件大段改动或安装不一致时知道交给包管理器同步并随代码提交。",
  },
  distinctions: [
    {
      targetId: "dependency",
      label: "依赖清单（package.json）",
      text: "package.json 声明项目需要哪些{c:dependency}及允许的版本范围；{c:lockfile}记录按范围解析后实际装进项目的精确版本和子依赖树。",
    },
    {
      targetId: "semantic-versioning",
      label: "语义化版本",
      text: "{c:semantic-versioning}约定版本号如何表达兼容性，让范围写法有依据；{c:lockfile}则把范围定格成某一次安装得到的确定版本快照。",
    },
  ],
  references: [
    {
      title: "package-lock.json 说明",
      title_en: "package-lock.json",
      source: "npm",
      url: "https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json",
    },
    {
      title: "锁文件与 Git 协作",
      title_en: "Lockfiles — Git & pnpm",
      source: "pnpm",
      url: "https://pnpm.io/git#lockfiles",
    },
  ],
  lessonPractice: {
    title:
      "你刚把依赖升级提交到仓库，CI 构建却在 pnpm install --frozen-lockfile 这一步失败并提示锁文件过期。下一步怎么处理？",
    options: [
      {
        id: "sync-and-commit",
        label: "在本地用包管理器重新安装以更新锁文件，确认测试通过后连同锁文件一起提交",
        correct: true,
        feedback:
          "对。--frozen-lockfile 要求依赖清单与锁文件保持同步；由包管理器重新生成并提交锁文件，CI 和其他成员才能装出同一套版本。",
      },
      {
        id: "delete-lockfile",
        label: "把仓库里的锁文件直接删掉并加入 .gitignore，让 CI 每次按最新范围自由安装",
        correct: false,
        feedback:
          "删掉锁文件会失去版本一致性保障，不同时间构建可能拉到不同的子依赖版本，反而埋下“本地能跑、线上报错”的隐患。",
      },
      {
        id: "hand-edit-version",
        label: "手工打开锁文件只改那一行的版本号，避免产生太多 Git 变更记录",
        correct: false,
        feedback:
          "锁文件还包含子依赖树和完整性校验哈希，手工只改一行版本号会让校验或解析树失配，安装更容易失败。",
      },
    ],
    en: {
      title:
        "You updated a dependency in package.json, and CI fails at pnpm install --frozen-lockfile saying the lockfile is out of date. What should happen next?",
      options: [
        {
          id: "sync-and-commit",
          label:
            "Run the package manager locally to update the lockfile, verify checks pass, and commit the updated lockfile",
          correct: true,
          feedback:
            "Correct. Frozen-lockfile mode requires package.json and the lockfile to match; regenerating it through the package manager keeps CI and teammates on the exact same tree.",
        },
        {
          id: "delete-lockfile",
          label:
            "Delete the lockfile and add it to .gitignore so CI can resolve the newest version in range every time",
          correct: false,
          feedback:
            "Removing the lockfile drops reproducibility, so later builds can pull different sub-dependency versions and break unexpectedly.",
        },
        {
          id: "hand-edit-version",
          label:
            "Edit only that single version string inside the lockfile by hand to keep the Git diff small",
          correct: false,
          feedback:
            "A lockfile also stores nested dependency graphs and integrity hashes; hand-editing one version line breaks consistency and causes install failures.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "安装依赖时提示锁文件和 package.json 不一致。请不要手工修改或删除锁文件，而是用项目当前的包管理器重新同步锁文件，确认包管理器未混用（只保留仓库约定的一份锁文件），然后重新跑一遍安装与检查并告诉我具体更新了哪些包。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Dependency installation says the lockfile does not match package.json. Do not hand-edit or delete the lockfile; update it with the project's current package manager, make sure no second lockfile from another manager was introduced, then rerun install and checks and report which packages changed.",
    },
  },
  demo: '<div class="tech-card-visual tc-lockfile"><div class="tc-lock-row"><section class="tc-lock-spec"><small>package.json</small><code>"date-kit": "^1.2.0"</code></section><i>→</i><section class="tc-lock-pin"><small>pnpm-lock.yaml</small><code>date-kit@1.2.4</code><em>sha512 · 锁定</em></section></div><div class="tc-lock-machines"><span>本地 → 1.2.4</span><span>CI → 1.2.4</span></div><div class="tc-foot">清单写范围 · 锁文件定精确版本</div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "有没有锁文件，两台机器装出的依赖会有什么区别？",
      visualKind: "lockfile",
    },
    {
      type: "plain-explanation",
      title: "为什么锁文件要由工具生成并提交进仓库",
      items: [
        {
          title: "清单写范围，锁文件定精确快照",
          text: "package.json 里常见 ^1.2.0 这种版本范围，不同时间安装可能解析到不同小版本；锁文件把主依赖和所有间接子依赖都固定到具体版本号。",
        },
        {
          title: "记录完整性校验，不只记版本号",
          text: "锁文件里同时保存每个包的下载来源和内容哈希，帮助包管理器确认下载到的压缩包没有被意外替换或损坏。",
        },
        {
          title: "大段改动属于正常现象，不要手改",
          text: "增删一个直接依赖时，它背后的几十个子依赖都会一起记录进锁文件。更新锁文件只需运行项目约定的安装命令，然后与 package.json 一起提交。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "同一个项目只应维护一种包管理器对应的锁文件（例如 pnpm-lock.yaml、package-lock.json 或 yarn.lock 中的一种），混用命令会产生两套冲突的锁记录。另外，锁文件只固定依赖包版本，不能替代对本机 Node.js 版本、操作系统差异或环境变量的核对。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["dependency", "semantic-versioning", "ci"],
    },
  ],
  en: {
    quote:
      "I only added one small package—why did pnpm-lock.yaml change by hundreds of lines, and can I just delete it?",
    tagline:
      "A generated file that records the exact resolved dependency versions and integrity hashes so every machine installs the same tree.",
    desc: "When teammates or CI clone a repo, package.json often lists version ranges while the lockfile pins every direct and nested package to an exact version. Update it through the package manager rather than editing or deleting it; it pins package versions, not your local Node.js version or environment variables.",
    demo: '<div class="tech-card-visual tc-lockfile"><div class="tc-lock-row"><section class="tc-lock-spec"><small>package.json</small><code>"date-kit": "^1.2.0"</code></section><i>→</i><section class="tc-lock-pin"><small>pnpm-lock.yaml</small><code>date-kit@1.2.4</code><em>sha512 · pinned</em></section></div><div class="tc-lock-machines"><span>Local → 1.2.4</span><span>CI → 1.2.4</span></div><div class="tc-foot">Manifest states ranges · lockfile pins exact versions</div></div>',
    learning: {
      assumes: "You have seen package.json at a project root and run a dependency install command.",
      outcome:
        "You can separate the dependency manifest from the lockfile and keep lockfiles synced through the package manager instead of hand-editing or deleting them.",
    },
    distinctions: [
      {
        targetId: "dependency",
        label: "Dependency manifest (package.json)",
        text: "package.json declares which {c:dependency} packages a project wants and their allowed ranges; the {c:lockfile} records the exact resolved versions and nested tree actually installed.",
      },
      {
        targetId: "semantic-versioning",
        label: "Semantic Versioning",
        text: "{c:semantic-versioning} defines what version numbers promise about compatibility, while a {c:lockfile} freezes those ranges into one reproducible install snapshot.",
      },
    ],
    modules: [
      {
        type: "concept-visual",
        title: "With vs. without a lockfile: what do two machines install?",
        visualKind: "lockfile",
      },
      {
        type: "plain-explanation",
        title: "Why lockfiles are generated by tools and committed to Git",
        items: [
          {
            title: "The manifest allows ranges; the lockfile freezes exact versions",
            text: "Entries like ^1.2.0 in package.json can resolve to newer minor versions later. The lockfile pins both direct dependencies and every nested sub-dependency to exact versions.",
          },
          {
            title: "It stores integrity checks, not just version numbers",
            text: "Lockfiles also record resolved package URLs and content hashes so the package manager can verify downloaded tarballs match what was recorded.",
          },
          {
            title: "Large diffs are normal—never hand-edit them",
            text: "Adding one library can bring in dozens of transitive packages. Let the project's package manager update the lockfile and commit it alongside package.json.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Keep only one package manager's lockfile per project (such as pnpm-lock.yaml, package-lock.json, or yarn.lock) instead of mixing managers. A lockfile pins package versions, but it does not pin your Node.js version, OS binaries, or environment variables.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["dependency", "semantic-versioning", "ci"],
      },
    ],
  },
  prerequisites: ["dependency", "npm", "semantic-versioning"],
});
