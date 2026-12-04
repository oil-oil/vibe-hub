import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "git-tag",
  name: "Git Tag",
  cn: "版本标签",
  cat: "Git",
  quote: "网站刚做完第一版上线，怎么在 Git 里把现在这版固定标记成 v1.0.0，以后随时能找回？",
  tagline:
    "钉在某一条历史提交上的固定版本标记（如 `v1.0.0`），用来标记发布里程碑且不随新提交移动。",
  desc: '例如通过上线验收后，在当前提交上运行 `git tag -a v1.0.0 -m "首发版本"`，就给这一刻的代码挂上了永久门牌；之后 `main` 继续新增提交时，`v1.0.0` 仍固定留在原提交上，方便对比或回溯。注意普通的 `git push` 默认只推分支、不会上传本地标签，需要显式执行 `git push origin v1.0.0` 才会出现在 GitHub 并触发 Release。',
  aliases: ["Release Tag", "版本里程碑", "代码标签", "打标签", "Annotated Tag"],
  prerequisites: ["commit", "push", "semantic-versioning"],
  references: [
    {
      title: "打标签（Pro Git）",
      title_en: "Pro Git - Git Basics: Tagging",
      source: "git-scm",
      url: "https://git-scm.com/book/en/v2/Git-Basics-Tagging",
    },
    {
      title: "git-tag 官方文档",
      title_en: "Git - git-tag Documentation",
      source: "git-scm",
      url: "https://git-scm.com/docs/git-tag",
    },
    {
      title: "关于 GitHub Releases（GitHub Docs）",
      title_en: "About releases (GitHub Docs)",
      source: "GitHub Docs",
      url: "https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases",
    },
  ],
  distinctions: [
    {
      targetId: "branch",
      label: "分支",
      text: "{c:branch} 是会随着每次新提交自动前移的开发指针；{c:git-tag} 永远钉在打标签时选定的那一条提交上，用来固定某个发版快照。",
    },
    {
      targetId: "semantic-versioning",
      label: "语义化版本",
      text: "{c:semantic-versioning} 规定版本号怎么起名（如 `1.2.0` 的主、次、修订号含义）；{c:git-tag} 是 Git 里把版本号真正绑定到具体提交的机制。",
    },
  ],
  learning: {
    assumes: "知道提交、推送和版本号（如 v1.0.0）的基本概念。",
    outcome:
      "能区分固定不变的版本标签与会移动的分支，并记得发布时要显式推送标签而不是只跑普通 `git push`。",
  },
  lessonPractice: {
    title:
      '你在本地执行 `git tag -a v1.0.0 -m "首发版"`，接着运行了平常用的 `git push`，但打开 GitHub 的 Releases 页面却看不到 `v1.0.0`。原因是什么？',
    options: [
      {
        id: "push-tags-explicitly",
        label: "普通 `git push` 默认只推分支提交，需要再显式推送 `git push origin v1.0.0`",
        feedback:
          "对。Git 默认不会把本地标签随分支一起上传，必须指定推送某个标签（或 `--tags`）后，远端仓库和 Release 才会看到它。",
        correct: true,
      },
      {
        id: "branch-moved-tag",
        label: "打完标签后本地又提交了新代码，导致 `v1.0.0` 标签自动失效被移除",
        feedback:
          "新提交只会让分支指针前移，不会删除或移动已经打好的版本标签；本地用 `git tag` 依然能看到它。",
        correct: false,
      },
      {
        id: "release-needs-branch",
        label: "只有新建 `release/1.0` 分支才会出现在 GitHub，Git 标签本身无法推送",
        feedback:
          "Git 标签完全可以推送到远端，而且 GitHub Releases 和自动化发布流程正是基于已推送的标签触发的。",
        correct: false,
      },
    ],
    en: {
      title:
        'You ran `git tag -a v1.0.0 -m "First release"` locally and then ran a regular `git push`, but `v1.0.0` does not show up on GitHub Releases. Why?',
      options: [
        {
          id: "push-tags-explicitly",
          label:
            "Plain `git push` pushes branch commits only; you must run `git push origin v1.0.0`",
          feedback:
            "Correct. Git does not transfer local tags automatically on a normal push—you have to push the tag explicitly for the remote and Releases to see it.",
          correct: true,
        },
        {
          id: "branch-moved-tag",
          label: "Making another local commit after tagging invalidated and removed `v1.0.0`",
          feedback:
            "New commits only advance the branch pointer; existing tags stay pinned to their original commit locally.",
          correct: false,
        },
        {
          id: "release-needs-branch",
          label: "Only a `release/1.0` branch can be pushed to GitHub; Git tags stay local-only",
          feedback:
            "Tags can be pushed directly to remotes, and GitHub Releases and release pipelines specifically trigger from pushed tags.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请先确认 `main` 分支工作区干净且全部检查已通过，在当前最新提交上创建一个附注版本标签 `v1.0.0`，说明写清本次发布包含的主要功能。先本地检查 `git show v1.0.0` 并把结果发我确认，确认无误后再执行 `git push origin v1.0.0`。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Verify that `main` has a clean working tree and passing checks, then create an annotated tag `v1.0.0` on the latest commit with a release summary. Show me `git show v1.0.0` locally first, and push `git push origin v1.0.0` only after I confirm.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="record-preview"><header class="record-header"><strong>v1.0.0 · 固定版本标签</strong><span class="record-status is-success">已锚定</span></header><div class="record-content"><div class="gitx-mini-timeline"><span>c1</span><b>c2 · v1.0.0</b><span>c3</span><i>c4 · main</i></div><div class="record-row"><span>v1.0.0</span><strong>固定停在 c2</strong></div><div class="record-row"><span>main</span><strong class="is-success">继续推进到 c4</strong></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "为什么分支会一直往前走，而版本标签永远钉在原地",
      visualKind: "git-tag",
      example: {
        label: "Git Tag 固定快照与推送步骤",
        steps: [
          {
            id: "git-tag-pin",
            label: "1. 打上标签",
            demo: '<header class="record-header"><strong>git tag -a v1.0.0 -m "首次公开发布"</strong><span class="record-status is-success">钉在 c2</span></header><div class="record-content"><div class="record-row"><span>提交线</span><strong>c1 → c2 [main, v1.0.0]</strong></div><div class="record-row"><span>附注信息</span><strong>记录标签作者、日期与发布说明</strong></div></div>',
            caption:
              "发版验收通过后，用 `-a` 创建附注标签（Annotated Tag），在 c2 上记录版本号、发布人和说明，正式发布优先用附注标签。",
            action: {
              label: "在 main 上继续开发提交 c3、c4",
              target: "git-tag-fixed",
            },
          },
          {
            id: "git-tag-fixed",
            label: "2. 主干前移",
            demo: '<header class="record-header"><strong>新提交推进 main，标签不动</strong><span class="record-status">分支 ≠ 标签</span></header><div class="record-content"><div class="record-row"><span>v1.0.0</span><strong>仍固定在 c2（随时可比对/检出）</strong></div><div class="record-row"><span>main</span><strong class="is-success">已前移到 c4</strong></div></div>',
            caption:
              "之后无论 main 又提交多少新功能，v1.0.0 始终钉在 c2 上；想看线上第一版到底长什么样，直接按 v1.0.0 就能精确定位。",
            action: {
              label: "把标签推送到 GitHub 远端",
              target: "git-tag-push",
            },
          },
          {
            id: "git-tag-push",
            label: "3. 显式推送",
            demo: '<header class="record-header"><strong>git push origin v1.0.0</strong><span class="record-status is-success">远端已同步</span></header><div class="record-content"><div class="record-row"><span>普通 git push</span><strong class="is-error">不会上传本地标签</strong></div><div class="record-row"><span>显式推标签</span><strong class="is-success">同步到 GitHub 并可触发 Release / CI</strong></div></div>',
            caption:
              "普通 `git push` 只传分支提交；显式运行 `git push origin v1.0.0` 后，GitHub 才会显示该版本并触发自动化发版。",
            action: {
              label: "发现 v1.0.0 有小 Bug 怎么办？",
              target: "git-tag-immutable",
            },
          },
          {
            id: "git-tag-immutable",
            label: "4. 不可回改",
            demo: '<header class="record-header"><strong>已公开标签不要删了重打</strong><span class="record-status is-error">应发 v1.0.1</span></header><div class="record-content"><div class="record-row"><span>错误做法</span><strong class="is-error">删除远端 v1.0.0 再改指到 c4</strong></div><div class="record-row"><span>标准做法</span><strong class="is-success">修复后在新提交上打 v1.0.1</strong></div></div>',
            caption:
              "已经公开的标签可能已被 CI、包管理器或同事缓存；发现缺陷应直接发新修订版 v1.0.1，不要偷偷移动旧标签。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "轻量标签与附注标签的区别",
      items: [
        {
          title: "正式发版优先用附注标签（-a）",
          text: '运行 `git tag -a v1.0.0 -m "发布说明"` 会在 Git 里保存独立对象，记录谁打的标签、何时打的以及发布说明，适合正式上线和 GitHub Release。',
        },
        {
          title: "轻量标签只适合本机临时记号",
          text: "不带 `-a` 的 `git tag temp-check` 只是一个指向提交的纯名字，没有作者、日期和说明，用来在本地临时做标记可以，正式发布尽量不要用它。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "不要在标签上直接继续开发提交",
      text: "运行 `git checkout v1.0.0` 查看旧版本代码时，Git 会进入“分离头指针（detached HEAD）”状态。如果要在旧版本基础上修紧急 Bug，先用 `git switch -c hotfix/1.0.1 v1.0.0` 切出一条新 {c:branch} 再改代码，不要直接在标签上提交。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["branch", "rollback", "cd", "pull-request"],
    },
  ],
  en: {
    quote:
      "We just shipped version one of the site—how do I pin this exact commit as v1.0.0 in Git so we can always find it later?",
    tagline:
      "A fixed label (such as `v1.0.0`) pinned to a specific commit to mark a release milestone without moving on future commits.",
    desc: 'After release checks pass, running `git tag -a v1.0.0 -m "Initial release"` pins a permanent version marker to that exact commit. Even as `main` advances with new commits, `v1.0.0` stays fixed so you can inspect or roll back to it anytime. A plain `git push` does not upload local tags—run `git push origin v1.0.0` to publish the tag and trigger GitHub Releases.',
    demo: '<div class="record-preview"><header class="record-header"><strong>v1.0.0 · Fixed version tag</strong><span class="record-status is-success">Pinned</span></header><div class="record-content"><div class="gitx-mini-timeline"><span>c1</span><b>c2 · v1.0.0</b><span>c3</span><i>c4 · main</i></div><div class="record-row"><span>v1.0.0</span><strong>Stays fixed on c2</strong></div><div class="record-row"><span>main</span><strong class="is-success">Advances to c4</strong></div></div></div>',
    learning: {
      assumes: "You know basic commits, pushing, and version numbers like v1.0.0.",
      outcome:
        "Tell a fixed version tag apart from a moving branch, and remember to push tags explicitly during releases.",
    },
    distinctions: [
      {
        targetId: "branch",
        label: "Branch",
        text: "A {c:branch} pointer moves forward automatically with each new commit; a {c:git-tag} stays permanently pinned to the commit it marked.",
      },
      {
        targetId: "semantic-versioning",
        label: "Semantic Versioning",
        text: "{c:semantic-versioning} defines how version numbers like `1.2.0` are named; {c:git-tag} is the Git mechanism that binds that version string to a real commit.",
      },
    ],
    lessonPractice: {
      title:
        'You ran `git tag -a v1.0.0 -m "First release"` locally and then ran a regular `git push`, but `v1.0.0` does not show up on GitHub Releases. Why?',
      options: [
        {
          id: "push-tags-explicitly",
          label:
            "Plain `git push` pushes branch commits only; you must run `git push origin v1.0.0`",
          feedback:
            "Correct. Git does not transfer local tags automatically on a normal push—you have to push the tag explicitly for the remote and Releases to see it.",
          correct: true,
        },
        {
          id: "branch-moved-tag",
          label: "Making another local commit after tagging invalidated and removed `v1.0.0`",
          feedback:
            "New commits only advance the branch pointer; existing tags stay pinned to their original commit locally.",
          correct: false,
        },
        {
          id: "release-needs-branch",
          label: "Only a `release/1.0` branch can be pushed to GitHub; Git tags stay local-only",
          feedback:
            "Tags can be pushed directly to remotes, and GitHub Releases and release pipelines specifically trigger from pushed tags.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Verify that `main` has a clean working tree and passing checks, then create an annotated tag `v1.0.0` on the latest commit with a release summary. Show me `git show v1.0.0` locally first, and push `git push origin v1.0.0` only after I confirm.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Why a branch keeps moving while a version tag stays pinned",
        visualKind: "git-tag",
        example: {
          label: "Git tag pinning and pushing steps",
          steps: [
            {
              id: "git-tag-pin",
              label: "1. Pin tag",
              demo: '<header class="record-header"><strong>git tag -a v1.0.0 -m "Initial release"</strong><span class="record-status is-success">Pinned on c2</span></header><div class="record-content"><div class="record-row"><span>Commit line</span><strong>c1 → c2 [main, v1.0.0]</strong></div><div class="record-row"><span>Annotation</span><strong>Stores tagger, date, and release message</strong></div></div>',
              caption:
                "Once release checks pass, use `-a` to create an annotated tag on c2 with author, timestamp, and release notes.",
              action: {
                label: "Keep committing c3 and c4 on main",
                target: "git-tag-fixed",
              },
            },
            {
              id: "git-tag-fixed",
              label: "2. Main moves",
              demo: '<header class="record-header"><strong>main advances while v1.0.0 stays put</strong><span class="record-status">Branch ≠ Tag</span></header><div class="record-content"><div class="record-row"><span>v1.0.0</span><strong>Remains pinned at c2 for exact lookup</strong></div><div class="record-row"><span>main</span><strong class="is-success">Moved forward to c4</strong></div></div>',
              caption:
                "No matter how many commits land on main later, v1.0.0 stays anchored on c2 so you can always inspect or diff the exact shipped snapshot.",
              action: {
                label: "Push the tag to GitHub",
                target: "git-tag-push",
              },
            },
            {
              id: "git-tag-push",
              label: "3. Push tag",
              demo: '<header class="record-header"><strong>git push origin v1.0.0</strong><span class="record-status is-success">Published to remote</span></header><div class="record-content"><div class="record-row"><span>Plain git push</span><strong class="is-error">Does not upload local tags</strong></div><div class="record-row"><span>Explicit push</span><strong class="is-success">Syncs to GitHub and triggers Releases / CI</strong></div></div>',
              caption:
                "Normal `git push` transfers branch commits only. Push the tag explicitly with `git push origin v1.0.0` so GitHub Releases and CI pick it up.",
              action: {
                label: "What if v1.0.0 has a small bug?",
                target: "git-tag-immutable",
              },
            },
            {
              id: "git-tag-immutable",
              label: "4. Don't move it",
              demo: '<header class="record-header"><strong>Never move a published tag</strong><span class="record-status is-error">Ship v1.0.1 instead</span></header><div class="record-content"><div class="record-row"><span>Avoid</span><strong class="is-error">Deleting remote v1.0.0 and repointing it to c4</strong></div><div class="record-row"><span>Standard practice</span><strong class="is-success">Fix the issue and tag v1.0.1</strong></div></div>',
              caption:
                "Published tags may already be cached by teammates, CI, or package registries. Fix bugs forward and publish a new patch tag `v1.0.1`.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Annotated tags vs. lightweight tags",
        items: [
          {
            title: "Use annotated tags (-a) for releases",
            text: 'Running `git tag -a v1.0.0 -m "Release summary"` creates a full Git object storing tagger, date, and message—the right choice for public releases and GitHub Releases.',
          },
          {
            title: "Keep lightweight tags for local bookmarks",
            text: "A bare `git tag temp-check` is just a plain name pointing at a commit with no metadata; fine for quick local notes, not ideal for formal releases.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Do not commit directly on top of a tag",
        text: "Checking out `v1.0.0` puts Git into a detached HEAD state. If you need to patch an older release, create a new {c:branch} first (`git switch -c hotfix/1.0.1 v1.0.0`) before making commits.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["branch", "rollback", "cd", "pull-request"],
      },
    ],
  },
});
