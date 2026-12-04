import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "squash-merge",
  name: "Squash Merge",
  cn: "压缩合并",
  cat: "Git",
  quote:
    "让 AI 改一个小功能产生了七八条试错提交，GitHub 合并按钮里的 Squash and merge 是把它们合成一条吗？",
  tagline: "合并分支时把源分支的多条过程提交压成一条干净的新提交，再追加到目标分支上。",
  desc: "例如你在功能分支 `feat/search` 上为了修格式、改错别字和补测试提交了 4 次；在 PR 里选「Squash and merge」后，`main` 上只会出现一条“新增文章搜索 (#42)”的完整提交，后续查看历史或整项功能回滚都只需操作这一条。压缩合并不会保留与原分支提交的合并关联，合入后应及时删除旧功能分支，不要继续在旧分支上追加新功能。",
  aliases: ["Squash and Merge", "Git Squash", "压缩提交合并", "git merge --squash"],
  prerequisites: ["merge", "pull-request"],
  references: [
    {
      title: "关于拉取请求合并方式（GitHub Docs）",
      title_en: "About pull request merges (GitHub Docs)",
      source: "GitHub Docs",
      url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request/about-pull-request-merges",
    },
    {
      title: "git-merge 官方文档（--squash）",
      title_en: "Git - git-merge Documentation (--squash)",
      source: "git-scm",
      url: "https://git-scm.com/docs/git-merge",
    },
  ],
  distinctions: [
    {
      targetId: "merge",
      label: "合并",
      text: "普通 {c:merge} 会把功能分支上的每条中间提交都带进目标分支并记录两条分支的汇合；{c:squash-merge} 只把最终净改动压成一条新提交，去掉零碎试错过程。",
    },
    {
      targetId: "rebase",
      label: "变基",
      text: "{c:rebase} 会把源分支的每一条提交逐个重放到新基线，提交数量保持不变；{c:squash-merge} 则把多条提交折叠成单独一条汇总提交。",
    },
  ],
  learning: {
    assumes: "用过 GitHub Pull Request，见过合并按钮下拉菜单里的多种合并选项。",
    outcome:
      "能在合并 PR 时判断是否该用压缩合并清理过程提交，并在合入后及时删除旧分支避免重复冲突。",
  },
  lessonPractice: {
    title:
      "你刚用 GitHub 的「Squash and merge」把 `feat/search` 合并进 `main`。第二天想给搜索功能加筛选条件，怎样开分支更稳妥？",
    options: [
      {
        id: "delete-and-new-branch",
        label: "删掉已合并的 `feat/search`，拉取最新 `main` 后再切一条新分支开发",
        feedback:
          "对。压缩合并会在 `main` 生成全新哈希的提交，不与旧分支的历史挂钩；从最新 `main` 切新分支可以避免同一批改动反复冲突。",
        correct: true,
      },
      {
        id: "continue-old-branch",
        label: "继续停在原来的 `feat/search` 上追加新提交，改完再直接开一个 PR",
        feedback:
          "因为 Git 不认为旧分支的零碎提交已经合并进 `main`，继续复用旧分支会让刚才压缩过的改动再次参与比对并触发冲突。",
        correct: false,
      },
      {
        id: "revert-then-merge",
        label: "先在 `main` 撤销那条压缩提交，再把旧分支改用普通方式重新合并",
        feedback:
          "已经干净合入主干的功能不需要折腾撤销重合；只要结束旧分支的生命周期、基于最新 `main` 开新分支即可。",
        correct: false,
      },
    ],
    en: {
      title:
        "You just merged `feat/search` into `main` using GitHub's “Squash and merge”. The next day you want to add search filters—how should you start?",
      options: [
        {
          id: "delete-and-new-branch",
          label: "Delete `feat/search`, pull the latest `main`, and cut a fresh branch from it",
          feedback:
            "Correct. Squash merge creates a single new commit on `main` without linking old branch commits as merged, so starting fresh from `main` prevents repeated conflicts.",
          correct: true,
        },
        {
          id: "continue-old-branch",
          label: "Keep committing on the old `feat/search` branch and open a second PR from it",
          feedback:
            "Git does not mark the old branch's individual commits as merged into `main`, so reusing that branch replays already-merged edits and causes conflicts.",
          correct: false,
        },
        {
          id: "revert-then-merge",
          label: "Revert the squash commit on `main` first, then re-merge the old branch normally",
          feedback:
            "There is no reason to undo a clean merge; simply retire the old feature branch and create a new branch off updated `main`.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "确认 PR 的自动检查全部通过后，用 Squash Merge 把这个功能分支合入 `main`，合并提交标题写清这个 PR 完成了什么功能。合入后删除远端和本地的旧功能分支，切回 `main` 拉取最新代码，并告诉我新生成的单条 commit hash。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Once all PR checks are green, squash-merge this feature branch into `main` with a clear commit title summarizing the feature. Afterward, delete the merged remote and local feature branch, switch back to `main` and pull the latest commit, and share the new single commit hash.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="record-preview"><header class="record-header"><strong>PR #42 · Squash and merge</strong><span class="record-status is-success">4 条 → 1 条</span></header><div class="record-content"><div class="gitx-mini-squash"><div><span>wip</span><span>修报错</span><span>补测试</span></div><b>→</b><strong class="is-success">S1 新增搜索</strong></div><div class="record-row"><span>合入后动作</span><strong>删除旧功能分支</strong></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "Squash Merge 怎样把 4 条试错提交压成 1 条主干记录",
      visualKind: "squash-merge",
      example: {
        label: "Squash Merge 压缩合并对比步骤",
        steps: [
          {
            id: "squash-messy",
            label: "1. 零碎过程",
            demo: '<header class="record-header"><strong>feat/search · 4 条过程提交</strong><span class="record-status">含多次试错</span></header><div class="record-content"><div class="record-row"><span>c1 · c2</span><strong>初版搜索框 → 修回车报错</strong></div><div class="record-row"><span>c3 · c4</span><strong>修格式告警 → 补搜索单测</strong></div></div>',
            caption:
              "和 AI 多轮迭代开发一个功能时，分支上很容易留下 wip、修格式、临时回改等过程提交。",
            action: {
              label: "对比：如果直接用普通 Merge",
              target: "squash-compare",
            },
          },
          {
            id: "squash-compare",
            label: "2. 普通合并对照",
            demo: '<header class="record-header"><strong>Create a merge commit · 保留全部过程</strong><span class="record-status">主干多出 5 个节点</span></header><div class="record-content"><div class="record-row"><span>主干历史</span><strong>c1、c2、c3、c4 与汇合节点 M 全部进入 main</strong></div><div class="record-row"><span>回滚成本</span><strong>要回退整个功能需要区分多个中间节点</strong></div></div>',
            caption:
              "普通 Merge Commit 会把 4 条零碎提交原样带入 main，主干日志会被大量半成品和临时修复刷屏。",
            action: {
              label: "改用 Squash and merge 压缩合入",
              target: "squash-result",
            },
          },
          {
            id: "squash-result",
            label: "3. 压缩为 1 条",
            demo: '<header class="record-header"><strong>Squash and merge · 生成单条提交 S1</strong><span class="record-status is-success">主干清晰可回滚</span></header><div class="record-content"><div class="record-row"><span>main 新历史</span><strong class="is-success">A → B → S1（新增文章搜索 #42）</strong></div><div class="record-row"><span>紧急回退</span><strong>单次 git revert S1 即可完整撤回</strong></div></div>',
            caption:
              "压缩合并把 4 条提交的最终净结果合成一条干净提交 S1 落到 main；一个 PR 对应主干一条记录，阅读和回滚都更直接。",
            action: {
              label: "为什么要立刻删除旧分支？",
              target: "squash-delete-branch",
            },
          },
          {
            id: "squash-delete-branch",
            label: "4. 删除旧分支",
            demo: '<header class="record-header"><strong>合入后必须清理旧分支 feat/search</strong><span class="record-status is-error">勿复用旧分支</span></header><div class="record-content"><div class="record-row"><span>原因</span><strong>S1 是新哈希，未把 c1..c4 标记为已合并</strong></div><div class="record-row"><span>正确收尾</span><strong class="is-success">删旧分支 → 拉最新 main → 切新分支</strong></div></div>',
            caption:
              "由于 S1 没有指向旧分支的父节点，若继续在旧 feat/search 上开发再开 PR，旧改动会重复比对报冲突；合完务必删除旧分支。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "什么时候优先选压缩合并，什么时候不选",
      items: [
        {
          title: "小中体量功能 PR 与 AI 试错分支优先选它",
          text: "一个 PR 只做一件事、但中间经历过多轮调试和修 lint 时，Squash Merge 能让 `main` 保持“一个需求对应一条可运行提交”，配合 `git revert` 可以一键整项回退。",
        },
        {
          title: "长期分支或需要保留独立作者记录时不要压缩",
          text: "如果一条分支汇聚了多位协作者各自独立的大块改动，或者这是长期演进的集成分支（如 `develop` 合回 `main`），压缩会抹掉各自提交边界并破坏两条分支的共同祖先记录，此时应改用普通 {c:merge}。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "本地命令行用 --squash 不会自动提交",
      text: "在 GitHub 网页点「Squash and merge」会一步完成压缩和提交；但如果你在终端运行 `git merge --squash feat/search`，Git 只会把净改动放进暂存区，还必须手动再执行一次 `git commit` 才会真正落盘。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["rebase", "reset-revert", "cherry-pick", "git-tag"],
    },
  ],
  en: {
    quote:
      "Iterating with AI left seven messy trial commits on my branch—does GitHub's Squash and merge collapse them into one?",
    tagline:
      "Collapse all commits from a source branch into a single clean commit when merging it into the target branch.",
    desc: "Suppose `feat/search` accumulated four noisy commits while fixing typos, lint warnings, and tests. Choosing “Squash and merge” on the PR lands one tidy commit (`Add article search (#42)`) on `main`, making history easy to read and trivial to revert in one step. Because the squash commit does not mark individual old branch commits as merged, delete the old branch afterward instead of reusing it.",
    demo: '<div class="record-preview"><header class="record-header"><strong>PR #42 · Squash and merge</strong><span class="record-status is-success">4 → 1 commit</span></header><div class="record-content"><div class="gitx-mini-squash"><div><span>wip</span><span>fix bug</span><span>tests</span></div><b>→</b><strong class="is-success">S1 Add search</strong></div><div class="record-row"><span>After merge</span><strong>Delete old branch</strong></div></div></div>',
    learning: {
      assumes: "You have opened a GitHub Pull Request and seen the merge dropdown options.",
      outcome:
        "Decide when squash merging improves history clarity and remember to delete the source branch afterward to avoid repeated conflicts.",
    },
    distinctions: [
      {
        targetId: "merge",
        label: "Merge",
        text: "A regular {c:merge} brings every intermediate commit from the feature branch onto the target branch and records the join; {c:squash-merge} folds only the net changes into one new commit.",
      },
      {
        targetId: "rebase",
        label: "Rebase",
        text: "{c:rebase} replays each commit one by one onto a new base without reducing the commit count; {c:squash-merge} combines all of them into a single summary commit.",
      },
    ],
    lessonPractice: {
      title:
        "You just merged `feat/search` into `main` using GitHub's “Squash and merge”. The next day you want to add search filters—how should you start?",
      options: [
        {
          id: "delete-and-new-branch",
          label: "Delete `feat/search`, pull the latest `main`, and cut a fresh branch from it",
          feedback:
            "Correct. Squash merge creates a single new commit on `main` without linking old branch commits as merged, so starting fresh from `main` prevents repeated conflicts.",
          correct: true,
        },
        {
          id: "continue-old-branch",
          label: "Keep committing on the old `feat/search` branch and open a second PR from it",
          feedback:
            "Git does not mark the old branch's individual commits as merged into `main`, so reusing that branch replays already-merged edits and causes conflicts.",
          correct: false,
        },
        {
          id: "revert-then-merge",
          label: "Revert the squash commit on `main` first, then re-merge the old branch normally",
          feedback:
            "There is no reason to undo a clean merge; simply retire the old feature branch and create a new branch off updated `main`.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Once all PR checks are green, squash-merge this feature branch into `main` with a clear commit title summarizing the feature. Afterward, delete the merged remote and local feature branch, switch back to `main` and pull the latest commit, and share the new single commit hash.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How squash merge collapses 4 noisy commits into 1 clean commit on main",
        visualKind: "squash-merge",
        example: {
          label: "Squash merge comparison steps",
          steps: [
            {
              id: "squash-messy",
              label: "1. Messy branch",
              demo: '<header class="record-header"><strong>feat/search · 4 intermediate commits</strong><span class="record-status">Trial-and-error log</span></header><div class="record-content"><div class="record-row"><span>c1 · c2</span><strong>Initial search box → Fix Enter key bug</strong></div><div class="record-row"><span>c3 · c4</span><strong>Fix lint warning → Add unit tests</strong></div></div>',
              caption:
                "Iterating with an AI Agent naturally leaves small WIP, lint, and typo commits on a feature branch.",
              action: {
                label: "Compare with a regular merge commit",
                target: "squash-compare",
              },
            },
            {
              id: "squash-compare",
              label: "2. Regular merge",
              demo: '<header class="record-header"><strong>Create a merge commit · Keeps all 4</strong><span class="record-status">+5 nodes on main</span></header><div class="record-content"><div class="record-row"><span>Main log</span><strong>c1, c2, c3, c4, and merge node M all land on main</strong></div><div class="record-row"><span>Rollback</span><strong>Harder to scan and revert one feature cleanly</strong></div></div>',
              caption:
                "A standard merge commit preserves every intermediate trial commit in `main`, cluttering the release timeline.",
              action: {
                label: "Use Squash and merge instead",
                target: "squash-result",
              },
            },
            {
              id: "squash-result",
              label: "3. Squashed to 1",
              demo: '<header class="record-header"><strong>Squash and merge · Single commit S1</strong><span class="record-status is-success">Clean & revertible</span></header><div class="record-content"><div class="record-row"><span>New main line</span><strong class="is-success">A → B → S1 (Add article search #42)</strong></div><div class="record-row"><span>Fast rollback</span><strong>One `git revert S1` backs out the whole feature</strong></div></div>',
              caption:
                "Squash and merge packages the net result into one commit S1 on main—one PR equals one clean, revertible entry.",
              action: {
                label: "Why must you delete the old branch?",
                target: "squash-delete-branch",
              },
            },
            {
              id: "squash-delete-branch",
              label: "4. Delete branch",
              demo: '<header class="record-header"><strong>Retire feat/search right after merge</strong><span class="record-status is-error">Do not reuse</span></header><div class="record-content"><div class="record-row"><span>Why</span><strong>S1 has a new hash and no merge parent link to c1..c4</strong></div><div class="record-row"><span>Next step</span><strong class="is-success">Delete old branch → Pull main → New branch</strong></div></div>',
              caption:
                "Because S1 is not linked as a merge parent of c1..c4, continuing on old feat/search causes repeated conflicts in future PRs. Delete it once merged.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "When to choose squash merge—and when not to",
        items: [
          {
            title: "Ideal for focused feature PRs and AI iteration branches",
            text: "When a PR delivers one cohesive change after several rounds of fixes, Squash Merge keeps `main` readable with one passing commit per PR and makes rollback a single `git revert`.",
          },
          {
            title: "Avoid squashing long-lived integration branches",
            text: "When merging a long-lived branch like `develop` into `main` or combining distinct multi-author milestones, squashing erases shared merge ancestry and triggers recurring conflicts; use a regular {c:merge} instead.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "CLI git merge --squash does not commit automatically",
        text: "GitHub's “Squash and merge” button squashes and commits in one click, whereas running `git merge --squash feat/search` locally only stages the combined diff—you still need to run `git commit` to record the commit.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["rebase", "reset-revert", "cherry-pick", "git-tag"],
      },
    ],
  },
});
