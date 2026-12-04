import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "semantic-versioning",
  name: "Semantic Versioning",
  cn: "语义化版本",
  cat: "开发工具",
  aliases: ["语义化版本号", "SemVer"],
  tagline: "用 1.4.2 这样的三个数字，说明升级后现有用法会不会被破坏",
  desc: "AI 建议把依赖从 1.9.0 升到 2.0.0。主版本变了，通常意味着旧写法可能失效；先看发布说明，再决定要不要升。版本号是项目作者对兼容性的约定，不是升级风险分数；0.y.z 版本尚未承诺稳定 API。",
  quote: "AI 建议我把依赖从 1.9.0 升到 2.0.0，我该直接升级吗？",
  references: [
    {
      title: "语义化版本规范 2.0.0",
      title_en: "Semantic Versioning 2.0.0",
      source: "semver.org",
      url: "https://semver.org/lang/zh-CN/",
    },
  ],
  learning: {
    assumes: "见过依赖后面跟着的数字版本，或遇到过升级后页面出错。",
    outcome:
      "能在项目采用 SemVer 时读出 X.Y.Z 各段表达的兼容承诺，并知道还要查看项目说明和实际改动。",
  },
  distinctions: [
    {
      label: "日期版本",
      text: "日期版本用 2026.09 这类编号，只说明发布时间；语义化版本的三段数字分别说明改动影响范围。",
    },
    {
      label: "构建号",
      text: "构建号只表示第几次打包，与改动是否兼容无关；语义化版本专门用来预告兼容性。",
    },
  ],
  lessonPractice: {
    title:
      "示例库 sample-lib 是 ^1.2.3，AI 建议直接改成 2.0.0 并说“版本越新越好”。怎样处理更稳妥？",
    options: [
      {
        id: "read-changelog",
        label: "先查 2.0.0 的发布说明，评估不兼容改动对项目的影响再决定",
        correct: true,
        feedback: "对。主版本变化可能包含破坏性改动；发布说明列出改动清单，是升级前必须看的材料。",
      },
      {
        id: "always-latest",
        label: "直接用最新版本，新版本总是更好的",
        correct: false,
        feedback: "版本号新不等于兼容；跨主版本可能让原有代码失效。",
      },
      {
        id: "pin-forever",
        label: "永远不升级，锁定在所有依赖的最低版本",
        correct: false,
        feedback: "长期不升级会积累安全和兼容问题；应按需、按发布说明升级。",
      },
    ],
    en: {
      title:
        "The example library sample-lib is at ^1.2.3, and AI suggests changing it to 2.0.0 because newer is better. What is the more careful approach?",
      options: [
        {
          id: "read-changelog",
          label:
            "Check the 2.0.0 release notes for breaking changes and assess the impact before upgrading",
          correct: true,
          feedback:
            "Correct. A major version change can include breaking changes; the release notes list them and are required reading before upgrading.",
        },
        {
          id: "always-latest",
          label: "Always use the newest version because newer is always better",
          correct: false,
          feedback:
            "A newer number does not mean compatible; a major bump can invalidate existing code.",
        },
        {
          id: "pin-forever",
          label: "Never upgrade and lock every dependency at its lowest version",
          correct: false,
          feedback:
            "Never upgrading accumulates security and compatibility problems; upgrade deliberately based on release notes.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "示例库 sample-lib 当前是 ^1.2.3，请先读 2.0.0 的发布说明，列出会影响本项目的改动，再决定要不要升级。如果决定升级，改完后逐个页面确认没有报错，不要顺手升其他依赖。",
    en: {
      title: "You can say this to an AI Agent",
      text: "The example library sample-lib is at ^1.2.3. First read the 2.0.0 release notes and list the changes that affect this project, then decide whether to upgrade. If you upgrade, check every page for errors afterward and do not upgrade other dependencies along the way.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-semver-card"><div class="wf-semver-mini"><div class="wf-semver-mini-head"><b>package.json · 示例</b><code>"sample-lib": "^1.2.3"</code></div><div class="wf-semver-mini-num"><span>1</span><i>.</i><span>2</span><i>.</i><span>3</span></div><small>主版本 . 次版本 . 修订号</small></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "点一个数字，看它变化表达什么兼容承诺",
      visualKind: "semantic-versioning",
    },
    {
      type: "plain-explanation",
      title: "三段数字各自说明什么",
      items: [
        {
          title: "修订号：通常是修复",
          text: "在遵守 SemVer 的稳定版本中，修订号表示兼容修复；仍要查看发布说明并按项目流程验收。",
        },
        {
          title: "次版本：通常是新增功能",
          text: "在遵守 SemVer 的稳定版本中，次版本表示兼容新增；升级前看新增内容是否影响到你。",
        },
        {
          title: "主版本：可能不兼容",
          text: "在遵守 SemVer 的稳定版本中，主版本表示不兼容变化；升级前读发布说明，改完后按项目流程验收。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "在 npm 中，^1.2.3 允许主版本 1 内的次版本与修订号更新，不跨到 2.0.0；~1.2.3 只允许 1.2 内的修订号更新。^ 和 ~ 是 npm 的范围语法，不属于 SemVer；其他包管理器可能不同，按对应文档确认。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["npm", "build"],
    },
  ],
  en: {
    quote: "AI suggests moving a dependency from 1.9.0 to 2.0.0. Should I just upgrade?",
    tagline: "Three numbers such as 1.4.2 that say whether an upgrade may break existing usage",
    desc: "AI suggests moving a dependency from 1.9.0 to 2.0.0. A major-version change usually means existing usage may break; read the release notes before upgrading. The version is the author’s compatibility promise, not an upgrade risk score; 0.y.z versions have not promised a stable API.",
    learning: {
      assumes: "You have seen version numbers on dependencies, or hit errors after an upgrade.",
      outcome:
        "When a project uses SemVer, you can read the compatibility promise in X.Y.Z and know to check project documentation and actual changes too.",
    },
    distinctions: [
      {
        label: "Date versioning",
        text: "Date versions like 2026.09 only mark release time; semantic versioning's three segments each express a change's impact.",
      },
      {
        label: "Build number",
        text: "A build number only counts builds and says nothing about compatibility; semantic versioning exists to announce compatibility.",
      },
    ],
    lessonPractice: {
      title:
        "The example library sample-lib is at ^1.2.3, and AI suggests changing it to 2.0.0 because newer is better. What is the more careful approach?",
      options: [
        {
          id: "read-changelog",
          label:
            "Check the 2.0.0 release notes for breaking changes and assess the impact before upgrading",
          correct: true,
          feedback:
            "Correct. A major version change can include breaking changes; the release notes list them and are required reading before upgrading.",
        },
        {
          id: "always-latest",
          label: "Always use the newest version because newer is always better",
          correct: false,
          feedback:
            "A newer number does not mean compatible; a major bump can invalidate existing code.",
        },
        {
          id: "pin-forever",
          label: "Never upgrade and lock every dependency at its lowest version",
          correct: false,
          feedback:
            "Never upgrading accumulates security and compatibility problems; upgrade deliberately based on release notes.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "The example library sample-lib is at ^1.2.3. First read the 2.0.0 release notes and list the changes that affect this project, then decide whether to upgrade. If you upgrade, check every page for errors afterward and do not upgrade other dependencies along the way.",
    },
    demo: '<div class="wf-card wf-semver-card"><div class="wf-semver-mini"><div class="wf-semver-mini-head"><b>package.json · example</b><code>"sample-lib": "^1.2.3"</code></div><div class="wf-semver-mini-num"><span>1</span><i>.</i><span>2</span><i>.</i><span>3</span></div><small>major . minor . patch</small></div></div>',
    modules: [
      {
        type: "concept-visual",
        title: "Read what each version segment promises",
        visualKind: "semantic-versioning",
      },
      {
        type: "plain-explanation",
        title: "What each segment communicates",
        items: [
          {
            title: "Patch: usually a fix",
            text: "For a stable public API, a patch change promises a compatible fix. Check the project's release notes and run its acceptance checks after upgrading.",
          },
          {
            title: "Minor: usually new features",
            text: "For a stable public API, a minor release promises compatible additions; check whether the new features affect you.",
          },
          {
            title: "Major: possibly incompatible",
            text: "For a stable public API, a major release signals incompatible changes; read the release notes before upgrading and verify your project flows afterward.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "In npm, ^1.2.3 allows minor and patch updates within major version 1, not 2.0.0; ~1.2.3 allows patch updates within 1.2. The ^ and ~ symbols are npm range syntax, not part of SemVer. Other package managers may differ, so check their documentation.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["npm", "build"],
      },
    ],
  },
  prerequisites: ["npm"],
});
