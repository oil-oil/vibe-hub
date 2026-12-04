import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "rebase",
  name: "Rebase",
  cn: "变基",
  cat: "Git",
  quote: "AI 说先把我的分支 rebase 到最新 main 上再提 PR，这跟直接 merge main 有什么不一样？",
  tagline: "把当前分支的提交按顺序重放到目标分支最新位置上，形成没有分叉节点的线性提交历史。",
  desc: "例如你在个人分支 `feat/nav` 上写了两条提交，期间 `main` 又更新了导航样式；执行 `git rebase main` 会把你的两条改动改接到最新 `main` 后面并生成全新提交哈希。它适合尚未共享的个人分支整理历史；一旦分支已有同事拉取协作，变基会改写共同提交 ID 并导致后续推送冲突，此时应改用合并。",
  aliases: ["Git Rebase", "变基操作", "线性历史", "git rebase"],
  prerequisites: ["branch", "merge"],
  references: [
    {
      title: "git-rebase 官方文档",
      title_en: "Git - git-rebase Documentation",
      source: "git-scm",
      url: "https://git-scm.com/docs/git-rebase",
    },
    {
      title: "变基（Pro Git）",
      title_en: "Pro Git - Git Branching: Rebasing",
      source: "git-scm",
      url: "https://git-scm.com/book/en/v2/Git-Branching-Rebasing",
    },
  ],
  distinctions: [
    {
      targetId: "merge",
      label: "合并",
      text: "{c:merge} 保留两条分支原有的提交哈希与分叉记录，再新增一个汇合节点；{c:rebase} 把当前分支的提交逐条重放到新基线后，生成新的提交哈希和一条直线历史。",
    },
    {
      targetId: "reset-revert",
      label: "重置与回退提交",
      text: "{c:reset-revert} 用于撤销或抵消已有提交；{c:rebase} 保留你的改动内容，只是更换这些提交所依赖的起始基线。",
    },
  ],
  learning: {
    assumes: "知道怎样在分支上提交改动，也见过主分支与功能分支同时推进的情况。",
    outcome: "能根据分支是否已被他人拉取协作判断是否适合使用 Rebase，并理解变基后提交哈希会变化。",
  },
  lessonPractice: {
    title:
      "功能分支 `feat/search` 已经推到远端，同事也基于它提交了 2 次改动。现在 `main` 有更新，想同步到 `feat/search`，哪种做法更稳妥？",
    options: [
      {
        id: "merge-shared",
        label: "在 `feat/search` 上合并最新 `main`，保留已有提交记录和哈希",
        feedback:
          "对。同事已经基于这条分支的提交继续开发，合并不会改写共享历史，双方拉取和推送都能正常对接。",
        correct: true,
      },
      {
        id: "rebase-and-force",
        label: "在 `feat/search` 上变基到 `main`，再用强制推送覆盖远端分支",
        feedback:
          "变基会为已有提交生成全新哈希；强制覆盖共享分支会让同事本地的历史分叉，拉取时出现重复提交与冲突。",
        correct: false,
      },
      {
        id: "copy-files-manually",
        label: "从 `main` 手动复制最新文件覆盖到本地，再新建一条普通提交",
        feedback:
          "手动复制容易覆盖同事改过的同一文件，也不会让 Git 知道两条分支已经整合，后续提 PR 仍会反复冲突。",
        correct: false,
      },
    ],
    en: {
      title:
        "Feature branch `feat/search` is already on the remote and a teammate built two commits on top of it. `main` has new updates—how should you sync `feat/search`?",
      options: [
        {
          id: "merge-shared",
          label: "Merge the latest `main` into `feat/search`, keeping existing commits and hashes",
          feedback:
            "Correct. Because a teammate already depends on those commit IDs, merging preserves shared history so everyone can pull and push cleanly.",
          correct: true,
        },
        {
          id: "rebase-and-force",
          label: "Rebase `feat/search` onto `main` and force-push to overwrite the remote branch",
          feedback:
            "Rebasing assigns brand-new hashes to shared commits; force-pushing leaves your teammate with diverged history and duplicate conflicts.",
          correct: false,
        },
        {
          id: "copy-files-manually",
          label: "Copy the updated files from `main` manually and save them as a regular commit",
          feedback:
            "Manual copying can overwrite your teammate's edits and leaves Git unaware that the branches were integrated, causing conflicts later.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请先确认当前分支只有我自己在使用、没有协作者基于它提交。确认后把它 rebase 到最新的 `origin/main`；如果重放过程中出现冲突，先停下来说明涉及哪些文件再由我确认。完成后运行测试，并告诉我新旧提交哈希的变化，先不要自动强制推送。",
    en: {
      title: "You can say this to an AI Agent",
      text: "First verify that only I am working on this branch and no teammate has commits on it. Then rebase it onto the latest `origin/main`; if conflicts happen during replay, stop and list the affected files before continuing. Run tests afterward, show the updated commit hashes, and do not force-push automatically.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="record-preview"><header class="record-header"><strong>feat/nav · Rebase 到 main</strong><span class="record-status is-success">线性历史</span></header><div class="record-content"><div class="branch-row"><span class="branch-tag">main</span><span class="branch-dot"></span><span class="branch-link"></span><span class="branch-dot"></span><span class="branch-link"></span><span class="branch-dot green"></span><span class="branch-link"></span><span class="branch-dot green"></span></div><div class="record-row"><span>提交重放</span><strong>C → C\'（新哈希）</strong></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "Rebase 怎样把分叉历史重放成一条直线",
      visualKind: "rebase",
      example: {
        label: "Git Rebase 提交树变化步骤",
        steps: [
          {
            id: "rebase-diverged",
            label: "1. 分叉现状",
            demo: '<header class="record-header"><strong>分叉现状 · feat/nav 基于旧的 B</strong><span class="record-status">落后 main 1 条提交</span></header><div class="record-content"><div class="record-row"><span>main 主干</span><strong>A → B → M（新导航样式）</strong></div><div class="record-row"><span>feat/nav</span><strong>B → C (c1a8e) → D (d4b7a)</strong></div></div>',
            caption:
              "你从 B 切出个人分支并提交了 C、D；同时 main 前进到了 M，两条分支目前处于分叉状态。",
            action: {
              label: "运行 git rebase main 重放提交",
              target: "rebase-replay",
            },
          },
          {
            id: "rebase-replay",
            label: "2. 逐条重放",
            demo: '<header class="record-header"><strong>git rebase main · 迁移基线到 M</strong><span class="record-status">生成新提交哈希</span></header><div class="record-content"><div class="record-row"><span>重放 C</span><strong>c1a8e → c9f2b (C\')</strong></div><div class="record-row"><span>重放 D</span><strong>d4b7a → d7e0c (D\')</strong></div></div>',
            caption:
              "Git 把基线挪到 M，再按顺序把 C、D 的改动重新应用一遍；改动内容不变，但父提交变了，所以哈希也会全部更新。",
            action: {
              label: "查看重放后的线性提交树",
              target: "rebase-linear",
            },
          },
          {
            id: "rebase-linear",
            label: "3. 线性结果",
            demo: '<header class="record-header"><strong>feat/nav 已对齐最新 main</strong><span class="record-status is-success">可直接快进合并</span></header><div class="record-content"><div class="record-row"><span>新历史线</span><strong class="is-success">A → B → M → C\' → D\'</strong></div><div class="record-row"><span>推送个人分支</span><strong>git push --force-with-lease</strong></div></div>',
            caption:
              "历史排成一条直线，没有多余的合并节点；若该个人分支之前推过远端，需要用更安全的 `--force-with-lease` 更新远端引用。",
            action: {
              label: "如果同事已在旧 D 上提交会怎样？",
              target: "rebase-shared-risk",
            },
          },
          {
            id: "rebase-shared-risk",
            label: "4. 共享红线",
            demo: '<header class="record-header"><strong>已共享分支误用 Rebase</strong><span class="record-status is-error">历史分叉冲突</span></header><div class="record-content"><div class="record-row"><span>同事本地</span><strong>B → C → D → E（依赖旧哈希 d4b7a）</strong></div><div class="record-row"><span>远端被重写</span><strong class="is-error">M → C\' → D\'（旧 D 已被替换）</strong></div></div>',
            caption:
              "一旦别人已经基于旧 D 提交了 E，变基再强推会造成新旧两套提交同时存在。团队共享分支应坚持用 Merge，不要改写历史。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "什么时候该用 Rebase",
      items: [
        {
          title: "个人分支提 PR 前同步最新主干",
          text: "只有你自己在这条分支上开发时，先 `git fetch origin` 再 `git rebase origin/main`，可以把冲突提前在本地解完，让评审人看到的差异只包含你的功能改动。",
        },
        {
          title: "推送重放后的分支用 --force-with-lease",
          text: "变基改写了提交哈希，所以普通 `git push` 会被远端拒绝。个人分支确实需要更新时，优先用 `--force-with-lease` 而不是裸 `--force`——如果远端意外多了别人推的新提交，它会先拦下来保护现场。",
        },
        {
          title: "解冲突卡住时随时可以安全撤回",
          text: "重放过程中如果某一步冲突太多、不确定怎么处理，运行 `git rebase --abort` 就能完整回到变基开始前的原状态，不会丢失已提交的代码。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "黄金边界：不改写已共享历史",
      text: "判断能不能 Rebase 只需要问一个问题：除了你之外，还有没有人拉取过这条分支继续开发？如果有，或者这是 `main`、发布分支等公共分支，就不要 Rebase，改用 {c:merge} 保留原有提交 ID。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["squash-merge", "merge-conflict", "reset-revert", "pull-request"],
    },
  ],
  en: {
    quote:
      "AI suggested rebasing my branch onto the latest main before opening a PR—how is that different from merging main?",
    tagline:
      "Replay commits from your current branch onto the latest tip of another branch to produce a linear commit history.",
    desc: "Suppose you made two commits on a personal branch `feat/nav` while `main` moved ahead. Running `git rebase main` reapplies your two commits on top of the latest `main` with brand-new commit hashes. It keeps unshared personal branches tidy, but you should avoid rebasing branches teammates already pulled—rewriting shared hashes breaks their history, so use merge instead.",
    demo: '<div class="record-preview"><header class="record-header"><strong>feat/nav · Rebase onto main</strong><span class="record-status is-success">Linear history</span></header><div class="record-content"><div class="branch-row"><span class="branch-tag">main</span><span class="branch-dot"></span><span class="branch-link"></span><span class="branch-dot"></span><span class="branch-link"></span><span class="branch-dot green"></span><span class="branch-link"></span><span class="branch-dot green"></span></div><div class="record-row"><span>Replayed</span><strong>C → C\' (new hash)</strong></div></div></div>',
    learning: {
      assumes: "You know how to commit on a branch and have seen two branches diverge.",
      outcome:
        "Decide whether rebase is safe based on whether a branch is shared, and understand why commit hashes change after rebasing.",
    },
    distinctions: [
      {
        targetId: "merge",
        label: "Merge",
        text: "{c:merge} keeps both branches' original commit hashes and adds a join commit; {c:rebase} replays your branch's commits onto a new base, producing new hashes in a straight line.",
      },
      {
        targetId: "reset-revert",
        label: "Reset & Revert",
        text: "{c:reset-revert} undoes or offsets commits; {c:rebase} keeps your changes and only moves the starting commit they sit on.",
      },
    ],
    lessonPractice: {
      title:
        "Feature branch `feat/search` is already on the remote and a teammate built two commits on top of it. `main` has new updates—how should you sync `feat/search`?",
      options: [
        {
          id: "merge-shared",
          label: "Merge the latest `main` into `feat/search`, keeping existing commits and hashes",
          feedback:
            "Correct. Because a teammate already depends on those commit IDs, merging preserves shared history so everyone can pull and push cleanly.",
          correct: true,
        },
        {
          id: "rebase-and-force",
          label: "Rebase `feat/search` onto `main` and force-push to overwrite the remote branch",
          feedback:
            "Rebasing assigns brand-new hashes to shared commits; force-pushing leaves your teammate with diverged history and duplicate conflicts.",
          correct: false,
        },
        {
          id: "copy-files-manually",
          label: "Copy the updated files from `main` manually and save them as a regular commit",
          feedback:
            "Manual copying can overwrite your teammate's edits and leaves Git unaware that the branches were integrated, causing conflicts later.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "First verify that only I am working on this branch and no teammate has commits on it. Then rebase it onto the latest `origin/main`; if conflicts happen during replay, stop and list the affected files before continuing. Run tests afterward, show the updated commit hashes, and do not force-push automatically.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How rebase replays a diverged branch into a straight line",
        visualKind: "rebase",
        example: {
          label: "Git rebase commit-tree steps",
          steps: [
            {
              id: "rebase-diverged",
              label: "1. Diverged",
              demo: '<header class="record-header"><strong>Diverged · feat/nav starts at old B</strong><span class="record-status">1 commit behind main</span></header><div class="record-content"><div class="record-row"><span>main</span><strong>A → B → M (nav style update)</strong></div><div class="record-row"><span>feat/nav</span><strong>B → C (c1a8e) → D (d4b7a)</strong></div></div>',
              caption:
                "You branched from B and committed C and D while main moved forward to M, creating a fork in history.",
              action: {
                label: "Run git rebase main to replay commits",
                target: "rebase-replay",
              },
            },
            {
              id: "rebase-replay",
              label: "2. Replay",
              demo: '<header class="record-header"><strong>git rebase main · Move base to M</strong><span class="record-status">New commit hashes</span></header><div class="record-content"><div class="record-row"><span>Replay C</span><strong>c1a8e → c9f2b (C\')</strong></div><div class="record-row"><span>Replay D</span><strong>d4b7a → d7e0c (D\')</strong></div></div>',
              caption:
                "Git moves the base to M and reapplies C and D one by one. Because their parent commit changed, Git creates new hashes C' and D'.",
              action: {
                label: "Inspect the linear commit tree",
                target: "rebase-linear",
              },
            },
            {
              id: "rebase-linear",
              label: "3. Linear",
              demo: '<header class="record-header"><strong>feat/nav now sits on latest main</strong><span class="record-status is-success">Ready for fast-forward</span></header><div class="record-content"><div class="record-row"><span>New line</span><strong class="is-success">A → B → M → C\' → D\'</strong></div><div class="record-row"><span>Update personal PR</span><strong>git push --force-with-lease</strong></div></div>',
              caption:
                "History reads as a single straight line without extra merge commits. If the personal branch was already pushed, update it safely with `--force-with-lease`.",
              action: {
                label: "What if a teammate already built on D?",
                target: "rebase-shared-risk",
              },
            },
            {
              id: "rebase-shared-risk",
              label: "4. Shared risk",
              demo: '<header class="record-header"><strong>Rebasing a shared branch</strong><span class="record-status is-error">History diverges</span></header><div class="record-content"><div class="record-row"><span>Teammate local</span><strong>B → C → D → E (depends on d4b7a)</strong></div><div class="record-row"><span>Remote rewritten</span><strong class="is-error">M → C\' → D\' (old D replaced)</strong></div></div>',
              caption:
                "If someone already added E on top of old D, rewriting the branch splits history into two incompatible versions. Use merge on shared branches.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "When rebase is the right tool",
        items: [
          {
            title: "Catching up a solo branch before review",
            text: "When only you work on a feature branch, running `git fetch origin` and `git rebase origin/main` resolves conflicts early and keeps the PR diff focused strictly on your feature.",
          },
          {
            title: "Use --force-with-lease if already pushed",
            text: "Because rebase creates new commit hashes, a plain `git push` is rejected. Prefer `--force-with-lease` over raw `--force` so Git refuses to overwrite unexpected remote commits.",
          },
          {
            title: "Abort safely if conflicts get tangled",
            text: "If replay hits messy conflicts mid-way, run `git rebase --abort` to restore the branch cleanly to its exact pre-rebase state without losing committed work.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Golden rule: never rewrite shared history",
        text: "Ask one question before rebasing: has anyone else pulled this branch to build on it? If yes—or if it is `main` or a shared release branch—use {c:merge} instead so shared commit IDs remain intact.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["squash-merge", "merge-conflict", "reset-revert", "pull-request"],
      },
    ],
  },
});
