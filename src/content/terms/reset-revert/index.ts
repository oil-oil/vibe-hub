import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "reset-revert",
  name: "Reset & Revert",
  cn: "重置与回退提交",
  cat: "Git",
  aliases: ["Reset", "Revert", "撤销提交"],
  tagline: "reset 移动当前分支指针并按模式处理改动；revert 追加一条抵消旧改动的新提交",
  desc: "main 上的 B 是正常改动，C 误加了调试入口。若 C 还只在本地，用 reset 挪动分支指针，按模式决定改动是否保留；若 C 已推到共享分支、同事可能基于它工作，用 revert 追加一条抵消提交，保留原历史。后续改动和 C 重叠时，revert 也可能要解决冲突。",
  quote: "误加调试代码的提交已经和同事共享了，我想撤掉它、保留后来的改动，怎么做？",
  references: [
    {
      title: "git-reset 官方文档",
      title_en: "Git - git-reset Documentation",
      source: "git-scm",
      url: "https://git-scm.com/docs/git-reset",
    },
    {
      title: "git-revert 官方文档",
      title_en: "Git - git-revert Documentation",
      source: "git-scm",
      url: "https://git-scm.com/docs/git-revert",
    },
  ],
  demo: `<div class="product-card product-card-reset-revert" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:8px">
  <section style="min-width:0;padding:9px;border:1px solid var(--border);border-radius:8px"><strong style="font-size:12px">未共享 · 调试提交</strong><div class="branch-row" style="margin-top:12px"><span class="branch-dot"></span><small>A</small><span class="branch-link"></span><span class="branch-dot"></span><small>B</small><span class="branch-link"></span><span class="branch-dot red"></span><small>C</small></div><p style="margin:10px 0 0;font-size:11px"><span class="branch-tag">HEAD → C</span> reset 后 main 回到 B；C 的改动怎样保留取决于模式</p></section>
  <section style="min-width:0;padding:9px;border:1px solid var(--border);border-radius:8px"><strong style="font-size:12px">已共享 · 同事提交 D</strong><div class="branch-row" style="margin-top:12px"><span class="branch-dot"></span><small>A</small><span class="branch-link"></span><span class="branch-dot"></span><small>B</small><span class="branch-link"></span><span class="branch-dot red"></span><small>C</small><span class="branch-link"></span><span class="branch-dot"></span><small>D</small><span class="branch-link"></span><span class="branch-dot"></span><small>E</small></div><p style="margin:10px 0 0;font-size:11px"><span class="branch-tag">HEAD → E</span> revert 追加 E 抵消 C；C 与 D 都留在历史里</p></section>
</div>`,
  demoDetail:
    '<div class="git-story git-story--reset is-detail"><div class="git-story-answer"><span class="git-command">git revert a1b2c3d</span><p>本地 B 是导航调整，C 是误加的调试入口；共享历史后来还有同事提交 D。reset 会移动分支指针并按模式更新暂存区和工作区；revert 则在 D 后追加 E，抵消 C 并保留历史。先查看提交差异和工作区状态，再选操作。</p></div></div>',
  use: [
    {
      t: "尚未共享、确定要移回前一提交时，可用 reset；先检查暂存区和工作区",
      m: "reset-local",
    },
    {
      t: "想保留改动、只重做提交时，用 reset --soft 回到提交前",
      m: "reset-soft",
    },
    {
      t: "共享分支上要抵消某条提交时，优先评估 revert，并检查它是否产生冲突",
      m: "revert-safe",
    },
    {
      t: "reset --hard 会覆盖目标提交之后已跟踪文件的暂存和工作区状态，执行前先检查",
      m: "reset-hard-check",
    },
  ],
  dont: [
    {
      t: "未与协作者约定就重置共享分支并强推，改写同事可能依赖的历史",
      m: "reset-dont-shared",
      bad: true,
    },
    {
      t: "没看清参数就用 reset --hard，连未保存的改动一起丢掉",
      m: "reset-dont-hard-blind",
      bad: true,
    },
    {
      t: "不看目标提交和后续改动就 revert，忽略它可能需要人工解决冲突",
      m: "revert-dont-silent",
      bad: true,
    },
    {
      t: "撤销后不重新运行验证，以为历史回到过去功能也回到过去",
      m: "reset-dont-notest",
      bad: true,
    },
  ],
  scenes: [
    "本地 B、C 提交和调试入口",
    "reset --soft 移动分支但保留暂存改动",
    "共享历史中用 revert 追加抵消提交",
    "复查保留导航与同事提交、移除调试入口",
  ],
  sceneUI: [
    '<header class="record-header"><strong>本地 main · C 尚未共享</strong></header><div class="record-content"><div class="record-log">a1b2c3d (HEAD → main) 误加调试入口 · C\n3f9c2ab 调整导航间距 · B\n81a0b11 创建页面</div><div class="record-row"><span>要撤销</span><strong>C · 调试入口</strong></div><div class="record-row"><span>需要保留</span><strong>B · 导航调整</strong></div></div><p>先用 git log / git show 确认目标提交和它包含的改动。</p>',
    '<header class="record-header"><strong>git reset --soft HEAD~1</strong></header><div class="record-content"><div class="record-log">HEAD -> 3f9c2ab 调整导航间距</div><div class="record-row"><span>分支指针</span><strong>移回 B</strong></div><div class="record-row"><span>暂存区</span><strong>保留 C 的改动</strong></div><div class="record-row"><span>工作区文件</span><strong>保留 C 的改动</strong></div></div><p>reset 会按参数更新分支、暂存区和工作区；--hard 会覆盖已跟踪文件的工作区改动，使用前先检查。</p>',
    '<header class="record-header"><strong>共享 main · 同事 D 已经在 C 之后提交</strong></header><div class="record-content"><div class="record-log">3f9c2ab B · 调整导航间距\na1b2c3d C · 误加调试入口\n9b8c7d6 D · 同事更新帮助说明 (HEAD, origin/main)</div><div class="record-row"><span>抵消 C</span><strong>git revert a1b2c3d</strong></div><div class="record-row"><span>得到 E</span><strong>在 D 后追加 Revert C</strong></div></div><p>不移走共享的 C 或同事的 D；如果后续改动与 C 重叠，revert 也可能要求手动解决冲突。</p>',
    '<header class="record-header"><strong>页面复查 · 保留 B 和 D，移除 C 的效果</strong></header><div class="record-content"><table class="record-table"><caption>合并后的历史</caption><tbody><tr><td>B</td><td>导航调整仍在</td></tr><tr><td>C</td><td>原提交保留在历史</td></tr><tr><td>D</td><td>同事的帮助说明仍在</td></tr><tr><td>E</td><td>抵消 C 的调试入口</td></tr></tbody></table><div style="margin-top:12px;border:1px solid var(--border);border-radius:8px;overflow:hidden"><div style="padding:8px 12px;background:var(--bg-soft);color:var(--text-3)">my-first-page</div><div style="padding:16px"><nav style="margin-bottom:10px">首页　作品　帮助说明</nav><h2 style="margin:0 0 8px">我的作品集</h2><p style="margin:0;color:var(--text-2)">导航和帮助说明保留；调试入口已移除。</p></div></div></div><p>运行页面并检查相关路径；revert 若与后续改动重叠，还需解决冲突。</p>',
  ],
  anatomy: {
    demo: '<div class="branch-graph">\n      <div class="branch-row"><span class="branch-tag">HEAD</span><span class="branch-dot"></span><span class="branch-link"></span><span class="ap branch-dot" data-ap="bad"></span><span class="branch-link"></span><span class="branch-dot"></span></div>\n      <span class="git-reset-back"><i></i>回到这里</span>\n    </div>',
    parts: [
      {
        key: "bad",
        cn: "要撤销的提交",
        en: "Commit to undo",
        desc: "reset 移动分支指针，让该提交不再位于当前分支后续历史中；其改动是否保留取决于模式。revert 保留原提交，再追加抵消它的提交。",
        desc_en:
          "Reset moves the branch pointer so the commit is no longer in that branch's later history; whether its changes remain depends on the mode. Revert keeps the original commit and adds an offsetting commit.",
      },
    ],
    demo_en:
      '<div class="branch-graph">\n      <div class="branch-row"><span class="branch-tag">HEAD</span><span class="branch-dot"></span><span class="branch-link"></span><span class="ap branch-dot" data-ap="bad"></span><span class="branch-link"></span><span class="branch-dot"></span></div>\n      <span class="git-reset-back"><i></i>Back to here</span>\n    </div>',
  },
  variants: [
    {
      cn: "reset --soft",
      en: "--soft",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git reset --soft HEAD~1</span>',
      when: "撤销提交但保留改动，方便重新整理后再提交",
      when_en: "Undo the commit but keep the changes to restage them",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git reset --soft HEAD~1</span>',
    },
    {
      cn: "reset --hard",
      en: "--hard",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git reset --hard HEAD~1</span>',
      when: "把分支移回前一提交，并覆盖之后已跟踪文件的暂存与工作区状态；执行前先检查",
      when_en:
        "Move the branch to the previous commit and replace later tracked-file index and working-tree state; check first",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git reset --hard HEAD~1</span>',
    },
    {
      cn: "revert",
      en: "revert",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git revert a1b2c3d</span>',
      when: "已推送的提交要撤销，不改写共享历史",
      when_en: "Undo a pushed commit without rewriting shared history",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git revert a1b2c3d</span>',
    },
  ],
  lessonPractice: {
    title: "误加调试入口的提交 C 已共享；同事之后又提交 D。要抵消 C 并保留 D，怎样做？",
    options: [
      {
        id: "revert-commit",
        label: "查看 C 与 D 的改动后，用 git revert C 追加抵消提交，再复查结果",
        correct: true,
        feedback:
          "对。revert 会在现有历史后追加提交；检查新差异，确认只抵消 C 并保留 B、D 的改动。若修改重叠，先解决冲突再验证。",
      },
      {
        id: "reset-force",
        label: "reset 到 C 之前并强推，删掉 C 和之后的提交 D",
        correct: false,
        feedback: "这会改写同事已经依赖的共享历史，还会把之后的 D 一起从分支线上移走。",
      },
      {
        id: "delete-file",
        label: "用 git revert HEAD 撤销最新提交 D，再推送",
        correct: false,
        feedback:
          "HEAD 指向同事之后提交的 D；撤销它会丢掉帮助说明，调试入口 C 仍在。要指定需要抵消的提交。",
      },
    ],
    en: {
      title:
        "Commit C added a debug entry and was shared; a teammate later made commit D. How can you offset C and keep D?",
      options: [
        {
          id: "revert-commit",
          label:
            "Review C and D, use git revert C to append an offsetting commit, then check the result",
          correct: true,
          feedback:
            "Correct. Revert appends a commit to the current history; inspect the new diff to confirm it offsets only C and keeps B and D. Resolve any overlapping edits before verifying.",
        },
        {
          id: "reset-force",
          label: "Reset to before C and force push, removing C and later commit D",
          correct: false,
          feedback:
            "That rewrites history teammates may already use and also removes D from the branch line.",
        },
        {
          id: "delete-file",
          label: "Run git revert HEAD to undo the latest commit D, then push",
          correct: false,
          feedback:
            "HEAD points to the teammate's later D; reverting it removes the help update while leaving debug entry C. Name the commit you intend to offset.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "提交 C 误加了调试入口，之后同事又提交了 D。请检查 C 和 D 的差异，用 git revert C 追加抵消提交；先说明可能的冲突，只处理与 C 相关的部分。确认 B 的导航和 D 的内容仍在、调试入口已移除，再运行页面验证并告诉我新提交号。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Commit C accidentally added a debug entry, and a teammate later made D. Review the diffs for C and D, then use git revert C to append an offsetting commit. Explain possible conflicts and only resolve the parts related to C. Confirm B’s navigation and D’s content remain, the debug entry is gone, rerun the page, and tell me the new commit hash.",
    },
  },
  en: {
    quote: "A shared commit added a debug entry. How can I undo that and keep later work?",
    tagline:
      "Reset moves the current branch and handles changes by mode; revert adds a commit that offsets an earlier change",
    desc: "B on main is a normal change; C accidentally adds a debug entry. If C is only local, use reset to move the branch pointer and choose a mode that keeps or discards the changes. If C is already on a shared branch and teammates may have built on it, use revert to append an offsetting commit and keep the history. If later edits overlap with C, revert may also need conflict resolution.",
    scenes: [
      "Local commits B and C, including a debug entry",
      "Reset --soft moves the branch but keeps staged changes",
      "Revert appends an offsetting commit to shared history",
      "Recheck navigation and teammate changes remain",
    ],
    demo: `<div class="product-card product-card-reset-revert" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:8px">
  <section style="min-width:0;padding:9px;border:1px solid var(--border);border-radius:8px"><strong style="font-size:12px">Not shared · debug commit</strong><div class="branch-row" style="margin-top:12px"><span class="branch-dot"></span><small>A</small><span class="branch-link"></span><span class="branch-dot"></span><small>B</small><span class="branch-link"></span><span class="branch-dot red"></span><small>C</small></div><p style="margin:10px 0 0;font-size:11px"><span class="branch-tag">HEAD → C</span> Reset moves main back to B; how C changes are kept depends on the mode</p></section>
  <section style="min-width:0;padding:9px;border:1px solid var(--border);border-radius:8px"><strong style="font-size:12px">Shared · teammate adds D</strong><div class="branch-row" style="margin-top:12px"><span class="branch-dot"></span><small>A</small><span class="branch-link"></span><span class="branch-dot"></span><small>B</small><span class="branch-link"></span><span class="branch-dot red"></span><small>C</small><span class="branch-link"></span><span class="branch-dot"></span><small>D</small><span class="branch-link"></span><span class="branch-dot"></span><small>E</small></div><p style="margin:10px 0 0;font-size:11px"><span class="branch-tag">HEAD → E</span> Revert adds E to offset C; C and teammate D stay in history</p></section>
</div>`,
    demoDetail:
      '<div class="git-story git-story--reset is-detail"><div class="git-story-answer"><span class="git-command">git revert a1b2c3d</span><p>Local B adjusts navigation, and C accidentally adds a debug entry; shared history later includes teammate D. Reset moves the branch pointer and updates the index or working tree by mode. Revert appends E after D, offsets C, and keeps history. Inspect the commit diffs and working-tree status before choosing.</p></div></div>',
    sceneUI: [
      '<header class="record-header"><strong>Local main · C has not been shared</strong></header><div class="record-content"><div class="record-log">a1b2c3d (HEAD → main) Add debug entry by mistake · C\n3f9c2ab Adjust navigation spacing · B\n81a0b11 Create page</div><div class="record-row"><span>Undo</span><strong>C · debug entry</strong></div><div class="record-row"><span>Keep</span><strong>B · navigation update</strong></div></div><p>Use git log / git show to confirm the target commit and its changes first.</p>',
      '<header class="record-header"><strong>git reset --soft HEAD~1</strong></header><div class="record-content"><div class="record-log">HEAD -> 3f9c2ab Adjust navigation spacing</div><div class="record-row"><span>Branch pointer</span><strong>Moves to B</strong></div><div class="record-row"><span>Index</span><strong>Keeps C\'s changes staged</strong></div><div class="record-row"><span>Working files</span><strong>Keep C\'s changes</strong></div></div><p>Reset updates the branch, index, and working tree according to its mode. --hard replaces tracked working-tree changes, so check status first.</p>',
      '<header class="record-header"><strong>Shared main · teammate D was committed after C</strong></header><div class="record-content"><div class="record-log">3f9c2ab B · Adjust navigation spacing\na1b2c3d C · Add debug entry by mistake\n9b8c7d6 D · Teammate updates help copy (HEAD, origin/main)</div><div class="record-row"><span>Offset C</span><strong>git revert a1b2c3d</strong></div><div class="record-row"><span>New E</span><strong>Append Revert C after D</strong></div></div><p>This does not move shared C or the teammate\'s D. If later edits overlap with C, revert may also require manual conflict resolution.</p>',
      '<header class="record-header"><strong>Page recheck · keep B and D, remove C\'s effect</strong></header><div class="record-content"><table class="record-table"><caption>History after the merge</caption><tbody><tr><td>B</td><td>Navigation update remains</td></tr><tr><td>C</td><td>Original commit stays in history</td></tr><tr><td>D</td><td>Teammate\'s help copy remains</td></tr><tr><td>E</td><td>Offsets C\'s debug entry</td></tr></tbody></table><div style="margin-top:12px;border:1px solid var(--border);border-radius:8px;overflow:hidden"><div style="padding:8px 12px;background:var(--bg-soft);color:var(--text-3)">my-first-page</div><div style="padding:16px"><nav style="margin-bottom:10px">Home　Work　Help</nav><h2 style="margin:0 0 8px">My portfolio</h2><p style="margin:0;color:var(--text-2)">Navigation and help copy remain; the debug entry is gone.</p></div></div></div><p>Run the page and inspect affected paths. If revert overlaps later work, resolve the conflict too.</p>',
    ],
    variants: [
      {
        when: "Undo the commit but keep the changes to restage them",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git reset --soft HEAD~1</span>',
      },
      {
        when: "Move the branch back and replace later tracked-file index and working-tree state; check first",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git reset --hard HEAD~1</span>',
      },
      {
        when: "Undo a pushed commit without rewriting shared history",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git revert a1b2c3d</span>',
      },
    ],
    use: [
      {
        t: "For an unshared commit, consider reset only after checking staged and working-tree changes",
        m: "reset-local",
      },
      {
        t: "Keep changes but redo the commit with --soft",
        m: "reset-soft",
      },
      {
        t: "For a shared commit, consider revert and check for conflicts",
        m: "revert-safe",
      },
      {
        t: "Before --hard, inspect tracked-file changes it will replace in the index and working tree",
        m: "reset-hard-check",
      },
    ],
    dont: [
      {
        t: "Reset a shared branch and force push without coordinating with teammates",
        m: "reset-dont-shared",
        bad: true,
      },
      {
        t: "Run reset --hard without checking which tracked-file changes it will replace",
        m: "reset-dont-hard-blind",
        bad: true,
      },
      {
        t: "Revert without reviewing later edits that may overlap and need conflict resolution",
        m: "revert-dont-silent",
        bad: true,
      },
      {
        t: "Skip verification after undoing",
        m: "reset-dont-notest",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<header class="record-header"><strong>Local main · C has not been shared</strong></header><div class="record-content"><div class="record-log">a1b2c3d (HEAD → main) Add debug entry by mistake · C\n3f9c2ab Adjust navigation spacing · B\n81a0b11 Create page</div><div class="record-row"><span>Undo</span><strong>C · debug entry</strong></div><div class="record-row"><span>Keep</span><strong>B · navigation update</strong></div></div><p>Use git log / git show to confirm the target commit and its changes first.</p>',
    '<header class="record-header"><strong>git reset --soft HEAD~1</strong></header><div class="record-content"><div class="record-log">HEAD -> 3f9c2ab Adjust navigation spacing</div><div class="record-row"><span>Branch pointer</span><strong>Moves to B</strong></div><div class="record-row"><span>Index</span><strong>Keeps C\'s changes staged</strong></div><div class="record-row"><span>Working files</span><strong>Keep C\'s changes</strong></div></div><p>Reset updates the branch, index, and working tree according to its mode. --hard replaces tracked working-tree changes, so check status first.</p>',
    '<header class="record-header"><strong>Shared main · teammate D was committed after C</strong></header><div class="record-content"><div class="record-log">3f9c2ab B · Adjust navigation spacing\na1b2c3d C · Add debug entry by mistake\n9b8c7d6 D · Teammate updates help copy (HEAD, origin/main)</div><div class="record-row"><span>Offset C</span><strong>git revert a1b2c3d</strong></div><div class="record-row"><span>New E</span><strong>Append Revert C after D</strong></div></div><p>This does not move shared C or the teammate\'s D. If later edits overlap with C, revert may also require manual conflict resolution.</p>',
    '<header class="record-header"><strong>Page recheck · keep B and D, remove C\'s effect</strong></header><div class="record-content"><table class="record-table"><caption>History after the merge</caption><tbody><tr><td>B</td><td>Navigation update remains</td></tr><tr><td>C</td><td>Original commit stays in history</td></tr><tr><td>D</td><td>Teammate\'s help copy remains</td></tr><tr><td>E</td><td>Offsets C\'s debug entry</td></tr></tbody></table><div style="margin-top:12px;border:1px solid var(--border);border-radius:8px;overflow:hidden"><div style="padding:8px 12px;background:var(--bg-soft);color:var(--text-3)">my-first-page</div><div style="padding:16px"><nav style="margin-bottom:10px">Home　Work　Help</nav><h2 style="margin:0 0 8px">My portfolio</h2><p style="margin:0;color:var(--text-2)">Navigation and help copy remain; the debug entry is gone.</p></div></div></div><p>Run the page and inspect affected paths. If revert overlaps later work, resolve the conflict too.</p>',
  ],
  prerequisites: ["commit", "push"],
});
