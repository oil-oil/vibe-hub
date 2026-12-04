import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "cherry-pick",
  name: "Cherry-pick",
  cn: "摘取提交",
  cat: "Git",
  quote:
    "我在实验分支里顺手修好了一个线上报错，但我只要那一条修复上 main，不想把半成品功能一起合进去。",
  tagline: "从另一条分支中单独挑选指定提交的改动，复制为一条新提交应用到当前分支。",
  desc: "例如你在 `feat/redesign` 上改版首页时，中途单独提交了一条“修复登录空指针”的 commit；切回 `main` 后运行 `git cherry-pick <哈希>`，就能只把那条修复带到主干，不带入旁边没做完的改版页面。它不会移走原分支的提交，而是在当前分支生成一条新哈希副本；若目标提交依赖了前一条提交新建的文件，摘取时会触发冲突或缺少代码。",
  aliases: ["Git Cherry-pick", "挑选提交", "单条提交移植", "git cherry-pick"],
  prerequisites: ["commit", "branch"],
  references: [
    {
      title: "git-cherry-pick 官方文档",
      title_en: "Git - git-cherry-pick Documentation",
      source: "git-scm",
      url: "https://git-scm.com/docs/git-cherry-pick",
    },
    {
      title: "维护项目与挑选提交（Pro Git）",
      title_en: "Pro Git - Maintaining a Project",
      source: "git-scm",
      url: "https://git-scm.com/book/en/v2/Distributed-Git-Maintaining-a-Project",
    },
  ],
  distinctions: [
    {
      targetId: "merge",
      label: "合并",
      text: "{c:merge} 会把另一条分支从分叉点以来的全部提交整段合入当前分支；{c:cherry-pick} 只精准复制你指定的一条或几条提交，忽略同一分支上的其他未完成改动。",
    },
    {
      targetId: "stash",
      label: "贮藏",
      text: "{c:stash} 临时收起的是还没提交的工作区半成品；{c:cherry-pick} 搬运的是已经写入 Git 历史、带有明确提交哈希的正式提交。",
    },
  ],
  learning: {
    assumes: "知道如何查看提交哈希（git log）并能在分支之间切换。",
    outcome:
      "能在不合入整条半成品分支的前提下精准摘取单条修复提交，并识别新提交哈希与前置依赖冲突。",
  },
  lessonPractice: {
    title:
      "你在 `feat/new-ui` 上有 4 条提交：前 3 条是未完成的新界面，第 4 条顺手修好了线上支付按钮无响应的问题。要立刻把支付修复发布到 `main`，怎么做最合适？",
    options: [
      {
        id: "pick-single-fix",
        label: "切回 `main`，用 `git cherry-pick` 单独摘取第 4 条修复提交并验证",
        feedback:
          "对。摘取提交只复制那条独立修复的差异到 `main`，不会把前 3 条未完成界面提前带上主干。",
        correct: true,
      },
      {
        id: "merge-whole-branch",
        label: "切回 `main`，用 `git merge feat/new-ui` 把整条分支一次合并进去",
        feedback: "合并会把前 3 条未完成的新界面提交一起带进 `main`，导致半成品直接进入正式分支。",
        correct: false,
      },
      {
        id: "stash-and-pop",
        label: "在 `feat/new-ui` 上运行 `git stash`，切到 `main` 后再弹出改动",
        feedback:
          "第 4 条修复已经形成正式提交，工作区里并没有未提交改动，stash 无法跨分支提取历史提交。",
        correct: false,
      },
    ],
    en: {
      title:
        "Your `feat/new-ui` branch has 4 commits: the first 3 are an unfinished redesign, and the 4th fixes a broken production checkout button. How should you ship only that fix to `main`?",
      options: [
        {
          id: "pick-single-fix",
          label: "Switch to `main`, run `git cherry-pick` on the 4th commit hash, and run tests",
          feedback:
            "Correct. Cherry-pick copies only the diff from that bugfix commit onto `main` without pulling in the three unfinished redesign commits.",
          correct: true,
        },
        {
          id: "merge-whole-branch",
          label: "Switch to `main` and run `git merge feat/new-ui` to bring the whole branch in",
          feedback:
            "Merging pulls all 4 commits into `main`, shipping the unfinished redesign alongside the hotfix.",
          correct: false,
        },
        {
          id: "stash-and-pop",
          label: "Run `git stash` on `feat/new-ui`, switch to `main`, and pop the changes there",
          feedback:
            "The 4th fix is already committed rather than sitting in the working tree, so stash has nothing from that commit to move.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请先查看 `feat/redesign` 的提交日志，找到“修复登录空指针”那一条 commit 并检查它的 diff，确认不依赖其他未完成提交。确认后切到最新 `main`（或新建 hotfix 分支），用 `git cherry-pick` 只摘取这一条提交，跑完登录相关测试后告诉我新生成的 commit hash。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Inspect the log on `feat/redesign`, locate the login null-pointer fix commit, and check its diff to confirm it does not depend on unfinished commits. Then switch to the latest `main` (or a hotfix branch), cherry-pick only that commit, run the login tests, and report the new commit hash.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="record-preview"><header class="record-header"><strong>feat/redesign → main</strong><span class="record-status">仅摘取 1 条</span></header><div class="record-content"><ul class="gitx-mini-list"><li><span>C1 首页改版草稿</span><small>留在原分支</small></li><li class="is-picked"><strong>C2 修复登录崩溃</strong><small>→ 复制到 main</small></li><li><span>C3 实验弹窗</span><small>留在原分支</small></li></ul></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "Cherry-pick 怎样只摘走一条提交而不带入整条分支",
      visualKind: "cherry-pick",
      example: {
        label: "Git Cherry-pick 摘取提交步骤",
        steps: [
          {
            id: "cherry-pick-before",
            label: "1. 识别目标",
            demo: '<header class="record-header"><strong>feat/redesign 上混着 3 条提交</strong><span class="record-status">不能整条合并</span></header><div class="record-content"><div class="record-row"><span>C1 · 首页改版草稿</span><strong>未完成（不能上 main）</strong></div><div class="record-row"><span>C2 · 修复登录崩溃 (f8e2a1)</span><strong class="is-success">需要立刻上线</strong></div><div class="record-row"><span>C3 · 实验弹窗</span><strong>未完成（不能上 main）</strong></div></div>',
            caption:
              "实验分支里有 3 条提交，只有中间的 C2 是紧急线上修复；如果直接 merge，C1 和 C3 两个半成品也会被带入 main。",
            action: {
              label: "切回 main 并定位 f8e2a1",
              target: "cherry-pick-target",
            },
          },
          {
            id: "cherry-pick-target",
            label: "2. 切到接收分支",
            demo: '<header class="record-header"><strong>git switch main · 准备接收</strong><span class="record-status">工作区干净</span></header><div class="record-content"><div class="record-row"><span>当前分支</span><strong>main (HEAD → B)</strong></div><div class="record-row"><span>目标提交</span><strong>f8e2a1 · 修复登录崩溃</strong></div></div>',
            caption:
              "先切换到准备接收改动的分支（如 main 或 hotfix 分支），并检查目标提交的 diff 是否独立、工作区是否干净。",
            action: {
              label: "执行 git cherry-pick f8e2a1",
              target: "cherry-pick-apply",
            },
          },
          {
            id: "cherry-pick-apply",
            label: "3. 复制为新提交",
            demo: '<header class="record-header"><strong>main 收到新提交 C2\' (9c4d0b)</strong><span class="record-status is-success">未带入半成品</span></header><div class="record-content"><div class="record-row"><span>main 主干</span><strong class="is-success">A → B → C2\' (9c4d0b)</strong></div><div class="record-row"><span>feat/redesign</span><strong>C1 → C2 (f8e2a1) → C3（原样保留）</strong></div></div>',
            caption:
              "Git 把 f8e2a1 的改动复制到 main 末尾，生成一条全新哈希 9c4d0b；原分支上的 C1、C2、C3 全部留在原地，不会被删掉。",
            action: {
              label: "查看依赖冲突与复查边界",
              target: "cherry-pick-boundary",
            },
          },
          {
            id: "cherry-pick-boundary",
            label: "4. 冲突与边界",
            demo: '<header class="record-header"><strong>若目标提交依赖前置改动</strong><span class="record-status is-error">可能冲突或报错</span></header><div class="record-content"><div class="record-row"><span>缺失前置函数</span><strong class="is-error">main 没有 C1 新建的工具函数</strong></div><div class="record-row"><span>中断命令</span><strong>git cherry-pick --abort</strong></div></div>',
            caption:
              "如果 C2 调用了 C1 才新建的函数，摘取到 main 时会出现冲突或运行报错；必须检查改动并跑测试，不合适就用 `--abort` 取消。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "两个最常用的摘取场景",
      items: [
        {
          title: "紧急修复落在了错误或未完成的分支上",
          text: "AI 或开发者顺手在功能分支里修好了一个线上 Bug。只要那条修复提交足够独立，切到 `main` 或 `hotfix` 分支后 cherry-pick 这一条就能立刻发版，不必等整条大功能做完。",
        },
        {
          title: "把主干安全补丁同步到旧版本发布分支",
          text: "产品同时维护 `main` 和旧版本分支 `release/1.x` 时，可以在 `main` 修完缺陷后，把那一条修复提交单独 cherry-pick 到 `release/1.x`，不引入主干上的新功能。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "别把 Cherry-pick 当成常规合并方式",
      text: "每次摘取都会生成一条内容相同但哈希不同的新提交。如果频繁把一条分支的提交零散摘到另一条分支，日后真正 {c:merge} 两条分支时，Git 更容易因为重复改动报冲突；需要整合整条分支时，还是直接用合并或 PR。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["merge", "merge-conflict", "rebase", "reset-revert"],
    },
  ],
  en: {
    quote:
      "I fixed a production bug inside an experimental branch, and I want only that one fix on main without merging the unfinished feature.",
    tagline:
      "Copy the changes from one or more specific commits on another branch onto your current branch as new commits.",
    desc: "Suppose you committed a standalone login bugfix in the middle of an unfinished `feat/redesign` branch. Switching to `main` and running `git cherry-pick <hash>` applies only that fix to `main` while leaving the unfinished pages behind. It does not remove the original commit and creates a new commit hash; if the picked commit relies on earlier commits from its source branch, conflicts or missing code can occur.",
    demo: '<div class="record-preview"><header class="record-header"><strong>feat/redesign → main</strong><span class="record-status">Pick 1 commit</span></header><div class="record-content"><ul class="gitx-mini-list"><li><span>C1 Draft homepage</span><small>Stays behind</small></li><li class="is-picked"><strong>C2 Fix login crash</strong><small>→ Copied to main</small></li><li><span>C3 Modal prototype</span><small>Stays behind</small></li></ul></div></div>',
    learning: {
      assumes: "You know how to find commit hashes in git log and switch branches.",
      outcome:
        "Bring a single standalone fix across branches without merging unfinished work, and check for new hashes and missing dependencies.",
    },
    distinctions: [
      {
        targetId: "merge",
        label: "Merge",
        text: "{c:merge} integrates every commit from another branch since it diverged; {c:cherry-pick} copies only the specific commit(s) you name and leaves the rest untouched.",
      },
      {
        targetId: "stash",
        label: "Stash",
        text: "{c:stash} temporarily sets aside uncommitted working-tree edits; {c:cherry-pick} copies changes from an already recorded commit identified by its hash.",
      },
    ],
    lessonPractice: {
      title:
        "Your `feat/new-ui` branch has 4 commits: the first 3 are an unfinished redesign, and the 4th fixes a broken production checkout button. How should you ship only that fix to `main`?",
      options: [
        {
          id: "pick-single-fix",
          label: "Switch to `main`, run `git cherry-pick` on the 4th commit hash, and run tests",
          feedback:
            "Correct. Cherry-pick copies only the diff from that bugfix commit onto `main` without pulling in the three unfinished redesign commits.",
          correct: true,
        },
        {
          id: "merge-whole-branch",
          label: "Switch to `main` and run `git merge feat/new-ui` to bring the whole branch in",
          feedback:
            "Merging pulls all 4 commits into `main`, shipping the unfinished redesign alongside the hotfix.",
          correct: false,
        },
        {
          id: "stash-and-pop",
          label: "Run `git stash` on `feat/new-ui`, switch to `main`, and pop the changes there",
          feedback:
            "The 4th fix is already committed rather than sitting in the working tree, so stash has nothing from that commit to move.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Inspect the log on `feat/redesign`, locate the login null-pointer fix commit, and check its diff to confirm it does not depend on unfinished commits. Then switch to the latest `main` (or a hotfix branch), cherry-pick only that commit, run the login tests, and report the new commit hash.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How cherry-pick copies one commit without merging the whole branch",
        visualKind: "cherry-pick",
        example: {
          label: "Git cherry-pick step-by-step example",
          steps: [
            {
              id: "cherry-pick-before",
              label: "1. Spot target",
              demo: '<header class="record-header"><strong>feat/redesign has 3 commits</strong><span class="record-status">Cannot merge all</span></header><div class="record-content"><div class="record-row"><span>C1 · Draft homepage</span><strong>Unfinished (keep off main)</strong></div><div class="record-row"><span>C2 · Fix login crash (f8e2a1)</span><strong class="is-success">Needed urgently</strong></div><div class="record-row"><span>C3 · Modal prototype</span><strong>Unfinished (keep off main)</strong></div></div>',
              caption:
                "Only C2 is the urgent bugfix; merging the whole branch would drag unfinished C1 and C3 into main.",
              action: {
                label: "Switch to main and target f8e2a1",
                target: "cherry-pick-target",
              },
            },
            {
              id: "cherry-pick-target",
              label: "2. Switch branch",
              demo: '<header class="record-header"><strong>git switch main · Ready to receive</strong><span class="record-status">Clean working tree</span></header><div class="record-content"><div class="record-row"><span>Current branch</span><strong>main (HEAD → B)</strong></div><div class="record-row"><span>Target commit</span><strong>f8e2a1 · Fix login crash</strong></div></div>',
              caption:
                "Switch to the receiving branch (`main` or a hotfix branch), check that the target commit's diff is self-contained, and confirm a clean working tree.",
              action: {
                label: "Run git cherry-pick f8e2a1",
                target: "cherry-pick-apply",
              },
            },
            {
              id: "cherry-pick-apply",
              label: "3. Copy commit",
              demo: '<header class="record-header"><strong>main receives new commit C2\' (9c4d0b)</strong><span class="record-status is-success">Unfinished work excluded</span></header><div class="record-content"><div class="record-row"><span>main</span><strong class="is-success">A → B → C2\' (9c4d0b)</strong></div><div class="record-row"><span>feat/redesign</span><strong>C1 → C2 (f8e2a1) → C3 (untouched)</strong></div></div>',
              caption:
                "Git applies the diff of f8e2a1 as a brand-new commit 9c4d0b on main. C1, C2, and C3 remain unchanged on feat/redesign.",
              action: {
                label: "Check conflict & dependency boundary",
                target: "cherry-pick-boundary",
              },
            },
            {
              id: "cherry-pick-boundary",
              label: "4. Boundary",
              demo: '<header class="record-header"><strong>When the picked commit depends on C1</strong><span class="record-status is-error">Conflicts or missing helper</span></header><div class="record-content"><div class="record-row"><span>Missing prerequisite</span><strong class="is-error">Helper created in C1 does not exist on main</strong></div><div class="record-row"><span>Cancel safely</span><strong>git cherry-pick --abort</strong></div></div>',
              caption:
                "If C2 calls a helper introduced in C1, applying it to main triggers conflicts or test failures. Always verify behavior, or cancel cleanly with `--abort`.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Two practical places to use cherry-pick",
        items: [
          {
            title: "Rescuing a bugfix made on the wrong or unfinished branch",
            text: "If you or an AI Agent fixed a live issue inside a half-finished feature branch, cherry-picking that standalone commit onto `main` lets you ship the fix immediately.",
          },
          {
            title: "Backporting a security fix to an older release branch",
            text: "When maintaining both `main` and a `release/1.x` branch, fix the bug on `main` first and cherry-pick just that patch commit into `release/1.x` without pulling new features.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Do not use cherry-pick as a substitute for normal merging",
        text: "Every cherry-pick creates a duplicate commit with a new hash. Repeatedly cherry-picking pieces between branches makes a later {c:merge} far more likely to conflict; when an entire branch is ready, merge it through a normal PR.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["merge", "merge-conflict", "rebase", "reset-revert"],
      },
    ],
  },
});
