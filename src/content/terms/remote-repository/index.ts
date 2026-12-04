import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "remote-repository",
  name: "Remote Repository",
  cn: "远程仓库",
  cat: "Git",
  aliases: ["远程", "Remote", "origin"],
  tagline: "位于另一处、可通过网络访问并与本地仓库交换提交的仓库",
  desc: "你在本地提交了 B，GitHub 上的远程 main（origin）仍指向 A；提交只在本地，直到 push 把它发送到远程。之后同事可以基于远程历史提交 C；如果远程比本地多了提交，直接 push 会被拒绝。pull 会先 fetch，再按当前配置用 merge 或 rebase 集成远程提交。origin 只是常见的远程名称；推送到仓库不等于网页已经部署。",
  quote: "我的提交只在自己电脑上，怎么让别人也能看到？",
  references: [
    {
      title: "git-remote 官方文档",
      title_en: "Git - git-remote Documentation",
      source: "git-scm",
      url: "https://git-scm.com/docs/git-remote",
    },
    {
      title: "远程仓库（Pro Git）",
      title_en: "Pro Git - Working with Remotes",
      source: "git-scm",
      url: "https://git-scm.com/book/en/v2/Git-Basics-Working-with-Remotes",
    },
    {
      title: "git-push 官方文档",
      title_en: "Git - git-push Documentation",
      source: "git-scm",
      url: "https://git-scm.com/docs/git-push",
    },
    {
      title: "git-pull 官方文档",
      title_en: "Git - git-pull Documentation",
      source: "git-scm",
      url: "https://git-scm.com/docs/git-pull",
    },
  ],
  demo: `<div class="product-card product-card-remote-repository" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:8px">
  <table class="record-table" style="font-size:11px"><caption style="padding:4px;font-size:12px">push 前</caption><tbody><tr><th style="padding:5px">本地 main</th><td style="padding:5px"><span class="branch-row"><i class="branch-dot"></i><small>A</small><i class="branch-link"></i><i class="branch-dot"></i><small>B</small></span></td></tr><tr><th style="padding:5px">远程 main（origin）</th><td style="padding:5px"><span class="branch-row"><i class="branch-dot"></i><small>A</small></span></td></tr></tbody></table>
  <table class="record-table" style="font-size:11px"><caption style="padding:4px;font-size:12px">push 后</caption><tbody><tr><th style="padding:5px">本地 main</th><td style="padding:5px"><span class="branch-row"><i class="branch-dot"></i><small>A</small><i class="branch-link"></i><i class="branch-dot"></i><small>B</small></span></td></tr><tr><th style="padding:5px">远程 main（origin）</th><td style="padding:5px"><span class="branch-row"><i class="branch-dot"></i><small>A</small><i class="branch-link"></i><i class="branch-dot"></i><small>B</small></span></td></tr></tbody></table>
  <p style="grid-column:1/-1;margin:0;text-align:center;font-size:12px;color:var(--text-2)">B 先只在本地；push 成功后，远程历史才前进到 B</p>
</div>`,
  demoDetail: `<div class="record-preview"><header class="record-header"><strong>本地 main 与远程 main（origin）的提交历史</strong></header><div class="record-content"><div class="record-row"><span>push 前</span><strong>本地 A → B；远程 A</strong></div><div class="record-row"><span>push 成功</span><strong>本地与远程都有 A、B</strong></div><div class="record-row"><span>同事推送 C 后</span><strong>本地 A → B；远程 main（origin）A → B → C</strong></div><div class="record-row"><span>pull 并集成后</span><strong>本地与远程都有 A、B、C</strong></div><div class="record-log">git pull 先 fetch；fetch 后本地记录 origin/main 更新为 A → B → C，再按配置 merge / rebase。本例中本地 main 可快进到 C。</div><p>提交只在本地时，别人看不到；push 同步到远程也不等于网站已部署。</p></div></div>`,
  use: [
    {
      t: "用 git remote -v 查看当前仓库关联了哪个远程地址",
      m: "remote-list",
    },
    {
      t: "克隆或初始化时把远程仓库命名为 origin，后续命令直接用它",
      m: "remote-origin",
    },
    {
      t: "push 被拒绝时先查看远程多出的提交，再 pull 并集成后推送",
      m: "remote-pull-first",
    },
    {
      t: "clone 会复制远程当时的提交，并默认把远程命名为 origin",
      m: "remote-clone-same",
    },
  ],
  dont: [
    {
      t: "把密钥、密码或 .env 提交并推送到远程仓库",
      m: "remote-dont-secret",
      bad: true,
    },
    {
      t: "推送被拒绝时直接强推覆盖远程历史",
      m: "remote-dont-force",
      bad: true,
    },
    {
      t: "在错误的远程地址上推送，改动进入别人的仓库",
      m: "remote-dont-wrong-url",
      bad: true,
    },
    {
      t: "以为推送即上线：远程仓库不等于网站已经部署",
      m: "remote-dont-deploy",
      bad: true,
    },
  ],
  scenes: [
    "本地提交 B 尚未发送到远程",
    "push 后两边都有 A、B",
    "同事提交 C 后，本地 push 被拒绝",
    "pull 后按配置集成 C 并复查提交",
  ],
  sceneUI: [
    '<header class="record-header"><strong>push 前 · B 只在本地</strong></header><div class="record-content"><div class="record-log">共同起点：A\n\n本地 main: A → B (HEAD)\n远程 main（origin）: A</div><div class="record-row"><span>提交 B</span><strong>尚未发送</strong></div><div class="record-row"><span>网页上的仓库</span><strong>仍停在 A</strong></div></div><p class="scene-caption">提交先进入本地仓库；只有 push 成功后，远程分支才会前进。</p>',
    '<header class="record-header"><strong>push 成功 · 两边都有 A、B</strong></header><div class="record-content"><div class="record-log">本地 main:   A → B (HEAD)\n远程 main（origin）: A → B</div><table class="record-table"><caption>提交 B 的位置</caption><tbody><tr><td>本地仓库</td><td><strong>有 B</strong></td></tr><tr><td>远程 main（origin）</td><td><strong>有 B</strong></td></tr></tbody></table><div class="record-row"><span>push 做了什么</span><strong>把可达提交发送到远程</strong></div></div><p class="scene-caption">同步到远程只表示代码提交可见；是否部署还取决于另一个部署流程。</p>',
    '<header class="record-header"><strong>同事推送 C · 你的本地还没有</strong></header><div class="record-content"><div class="record-log">本地 main:   A → B (HEAD)\n远程 main（origin）: A → B → C</div><table class="record-table"><caption>此时的提交位置</caption><tbody><tr><td>A</td><td>本地 + 远程</td></tr><tr><td>B</td><td>本地 + 远程</td></tr><tr><td>C · 同事的修复</td><td>远程；本地未取回</td></tr></tbody></table><div class="record-log">git push origin main\n! [rejected] main (non-fast-forward)</div></div><p class="scene-caption">远程包含你没有的 C，Git 拒绝这次直接推送以免覆盖对方历史。先查看并集成 C。</p>',
    '<header class="record-header"><strong>pull 后 · 本地也包含同事的 C</strong></header><div class="record-content"><div class="record-log">git pull origin main\n\n本地 main:   A → B → C (HEAD)\n本地远程跟踪记录 origin/main: A → B → C\n远程 main（origin）: A → B → C</div><div class="record-row"><span>pull 第一步</span><strong>fetch 取回远程提交</strong></div><div class="record-row"><span>pull 第二步</span><strong>按配置 merge / rebase 集成</strong></div><div class="record-row"><span>这个例子</span><strong>线性历史可直接前进到 C</strong></div></div><p class="scene-caption">先确认 C 的内容，再按项目的 pull 配置集成；保留同事提交后，本地与远程历史一致。</p>',
  ],
  anatomy: {
    demo: '<div class="git-remote-anat"><span class="ap git-remote-url" data-ap="url">https://github.com/you/my-first-page.git</span></div>',
    parts: [
      {
        key: "url",
        cn: "远程仓库地址",
        en: "Remote URL",
        desc: "指向可通过网络访问的仓库；origin 只是常见名称，换名不改变仓库内容",
        desc_en:
          "Points to a network-accessible repository; origin is a common nickname, and renaming it does not change the repository content.",
      },
    ],
    demo_en:
      '<div class="git-remote-anat"><span class="ap git-remote-url" data-ap="url">https://github.com/you/my-first-page.git</span></div>',
  },
  variants: [
    {
      cn: "查看远程",
      en: "remote -v",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git remote -v</span>',
      when: "确认本地仓库关联了哪些远程地址",
      when_en: "See which remote addresses this repository is linked to",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git remote -v</span>',
    },
    {
      cn: "新增远程",
      en: "remote add",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git remote add origin https://…</span>',
      when: "本地仓库还没有关联远程地址时",
      when_en: "When the local repository has no remote address yet",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git remote add origin https://…</span>',
    },
    {
      cn: "推送",
      en: "push",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git push origin main</span>',
      when: "把本地提交送到远程仓库",
      when_en: "Send local commits to the remote repository",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git push origin main</span>',
    },
    {
      cn: "拉取",
      en: "pull",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git pull origin main</span>',
      when: "先 fetch 取回远程提交，再按配置 merge/rebase 集成本地历史",
      when_en: "Fetch remote commits, then integrate them locally using the configured behavior",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git pull origin main</span>',
    },
  ],
  lessonPractice: {
    title: "本地有 A、B，远程另有同事提交的 C，直接 push 被拒绝。接下来怎么做？",
    options: [
      {
        id: "pull-then-push",
        label: "先查看 C 的内容，再 git pull 按项目配置集成远程历史；确认后再推送",
        correct: true,
        feedback:
          "对。pull 会先 fetch，再按 merge/rebase 配置集成；先保留并查看同事的 C，再确认本地历史和改动后决定是否继续 push。",
      },
      {
        id: "force-push",
        label: "直接 git push --force 覆盖远程的 C",
        correct: false,
        feedback: "强推可能移除同事已推送的 C；先取回并理解对方提交，不能为了通过推送而覆盖它。",
      },
      {
        id: "new-remote",
        label: "把本地 main 改名后推到同一个远程",
        correct: false,
        feedback: "改本地分支名不会把 C 集成进来；远程历史仍领先，推送问题仍在。",
      },
    ],
    en: {
      title:
        "Local has A and B, while the remote also has a teammate’s C; push is rejected. What next?",
      options: [
        {
          id: "pull-then-push",
          label:
            "Review C, then use git pull with the project’s configured integration behavior before deciding whether to push",
          correct: true,
          feedback:
            "Correct. Pull fetches first, then integrates using the configured merge/rebase behavior. Keep and review the teammate's C before deciding whether to push.",
        },
        {
          id: "force-push",
          label: "Run git push --force to overwrite the remote’s C",
          correct: false,
          feedback:
            "A force push can remove C, which the teammate already pushed. Understand and integrate that commit rather than overwriting it to make push succeed.",
        },
        {
          id: "new-remote",
          label: "Rename local main and push it to the same remote",
          correct: false,
          feedback:
            "Renaming the local branch does not integrate C; the remote history is still ahead and the push problem remains.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请先 git fetch origin，再比较本地 main 与更新后的本地远程跟踪记录 origin/main。如果远程 main（origin）多了同事的提交 C，说明它改了什么，再用 git pull 按项目配置的 merge/rebase 方式集成并处理冲突。确认 C 的改动保留、页面检查通过后再推送；说明 push 只同步到远程，不代表网站已经部署。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Run git fetch origin, then compare local main with the updated local remote-tracking reference origin/main. If remote main (origin) has a teammate’s C, explain what it changes, then run git pull using the project’s configured merge/rebase behavior and resolve any conflicts. Confirm C is preserved and the page still works before pushing; explain that push syncs to the remote but does not mean the site was deployed.",
    },
  },
  en: {
    quote: "My commits only exist on my computer. How can others see them?",
    tagline: "A repository accessible elsewhere that exchanges commits with a local repository",
    desc: "You commit B locally, while remote main (origin) on GitHub still points to A; B exists only on your computer until push sends it to the remote. A teammate can then build commit C on the remote history. If the remote has commits missing locally, a direct push is rejected. Pull fetches first, then integrates remote commits using the configured merge or rebase behavior. origin is a common remote name; pushing to a repository does not mean a website has been deployed.",
    scenes: [
      "Local commit B has not been sent to the remote",
      "Both sides have A and B after push",
      "A teammate adds C and local push is rejected",
      "Pull integrates C according to configuration",
    ],
    demo: `<div class="product-card product-card-remote-repository" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:8px">
  <table class="record-table" style="font-size:11px"><caption style="padding:4px;font-size:12px">Before push</caption><tbody><tr><th style="padding:5px">Local main</th><td style="padding:5px"><span class="branch-row"><i class="branch-dot"></i><small>A</small><i class="branch-link"></i><i class="branch-dot"></i><small>B</small></span></td></tr><tr><th style="padding:5px">Remote main (origin)</th><td style="padding:5px"><span class="branch-row"><i class="branch-dot"></i><small>A</small></span></td></tr></tbody></table>
  <table class="record-table" style="font-size:11px"><caption style="padding:4px;font-size:12px">After push</caption><tbody><tr><th style="padding:5px">Local main</th><td style="padding:5px"><span class="branch-row"><i class="branch-dot"></i><small>A</small><i class="branch-link"></i><i class="branch-dot"></i><small>B</small></span></td></tr><tr><th style="padding:5px">Remote main (origin)</th><td style="padding:5px"><span class="branch-row"><i class="branch-dot"></i><small>A</small><i class="branch-link"></i><i class="branch-dot"></i><small>B</small></span></td></tr></tbody></table>
  <p style="grid-column:1/-1;margin:0;text-align:center;font-size:12px;color:var(--text-2)">B is local first; after a successful push, the remote history advances to B.</p>
</div>`,
    demoDetail: `<div class="record-preview"><header class="record-header"><strong>Commit history · local main and remote main (origin)</strong></header><div class="record-content"><div class="record-row"><span>Before push</span><strong>Local A → B; remote A</strong></div><div class="record-row"><span>Push succeeds</span><strong>Both have A and B</strong></div><div class="record-row"><span>Teammate pushes C</span><strong>Local A → B; remote main (origin) A → B → C</strong></div><div class="record-row"><span>After pull and integration</span><strong>Both have A, B, and C</strong></div><div class="record-log">git pull fetches first; fetch updates the local origin/main tracking reference to A → B → C, then configured merge / rebase integrates it. Here local main can fast-forward to C.</div><p>A commit is local until pushed. Syncing it to a remote does not mean the site has been deployed.</p></div></div>`,
    sceneUI: [
      '<header class="record-header"><strong>Before push · B is local only</strong></header><div class="record-content"><div class="record-log">Shared starting point: A\n\nLocal main: A → B (HEAD)\nRemote main (origin): A</div><div class="record-row"><span>Commit B</span><strong>Not sent yet</strong></div><div class="record-row"><span>Hosted repository</span><strong>Still at A</strong></div></div><p class="scene-caption">A commit first exists in the local repository. The remote branch moves only after a successful push.</p>',
      '<header class="record-header"><strong>Push succeeds · both sides have A and B</strong></header><div class="record-content"><div class="record-log">Local main:   A → B (HEAD)\nRemote main (origin): A → B</div><table class="record-table"><caption>Where commit B exists</caption><tbody><tr><td>Local repository</td><td><strong>Has B</strong></td></tr><tr><td>Remote main (origin)</td><td><strong>Has B</strong></td></tr></tbody></table><div class="record-row"><span>What push does</span><strong>Sends reachable commits to the remote</strong></div></div><p class="scene-caption">A remote commit is available to others; deployment still depends on a separate deployment process.</p>',
      '<header class="record-header"><strong>A teammate pushes C · your local copy has not fetched it</strong></header><div class="record-content"><div class="record-log">Local main:   A → B (HEAD)\nRemote main (origin): A → B → C</div><table class="record-table"><caption>Where commits exist now</caption><tbody><tr><td>A</td><td>Local + remote</td></tr><tr><td>B</td><td>Local + remote</td></tr><tr><td>C · teammate\'s fix</td><td>Remote; not local yet</td></tr></tbody></table><div class="record-log">git push origin main\n! [rejected] main (non-fast-forward)</div></div><p class="scene-caption">The remote has C, which your local branch lacks. Git rejects a direct push to protect the other commit; inspect and integrate C first.</p>',
      '<header class="record-header"><strong>After pull · local also includes the teammate\'s C</strong></header><div class="record-content"><div class="record-log">git pull origin main\n\nLocal main:   A → B → C (HEAD)\nLocal tracking ref origin/main: A → B → C\nRemote main (origin): A → B → C</div><div class="record-row"><span>First, pull</span><strong>Fetches remote commits</strong></div><div class="record-row"><span>Then, pull</span><strong>Integrates using configured merge / rebase</strong></div><div class="record-row"><span>In this example</span><strong>Linear history can fast-forward to C</strong></div></div><p class="scene-caption">Review C, then integrate according to the project\'s pull configuration. Keeping the teammate\'s commit brings both histories back in sync.</p>',
    ],
    variants: [
      {
        when: "See which remote addresses this repository is linked to",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git remote -v</span>',
      },
      {
        when: "When the local repository has no remote address yet",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git remote add origin https://…</span>',
      },
      {
        when: "Send local commits to the remote repository",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git push origin main</span>',
      },
      {
        when: "Fetch remote commits, then integrate them locally using the configured behavior",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git pull origin main</span>',
      },
    ],
    use: [
      {
        t: "Check the linked remote addresses",
        m: "remote-list",
      },
      {
        t: "Name the default remote origin",
        m: "remote-origin",
      },
      {
        t: "After a rejected push, review remote commits, pull to integrate them, then decide whether to push",
        m: "remote-pull-first",
      },
      {
        t: "Clone copies the remote’s current commits and commonly names that remote origin",
        m: "remote-clone-same",
      },
    ],
    dont: [
      {
        t: "Commit secrets or .env files and push them",
        m: "remote-dont-secret",
        bad: true,
      },
      {
        t: "Force push over remote history after a rejection",
        m: "remote-dont-force",
        bad: true,
      },
      {
        t: "Push to the wrong remote address",
        m: "remote-dont-wrong-url",
        bad: true,
      },
      {
        t: "Assume pushing means the site is deployed",
        m: "remote-dont-deploy",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<header class="record-header"><strong>Before push · B is local only</strong></header><div class="record-content"><div class="record-log">Shared starting point: A\n\nLocal main: A → B (HEAD)\nRemote main (origin): A</div><div class="record-row"><span>Commit B</span><strong>Not sent yet</strong></div><div class="record-row"><span>Hosted repository</span><strong>Still at A</strong></div></div><p class="scene-caption">A commit first exists in the local repository. The remote branch moves only after a successful push.</p>',
    '<header class="record-header"><strong>Push succeeds · both sides have A and B</strong></header><div class="record-content"><div class="record-log">Local main:   A → B (HEAD)\nRemote main (origin): A → B</div><table class="record-table"><caption>Where commit B exists</caption><tbody><tr><td>Local repository</td><td><strong>Has B</strong></td></tr><tr><td>Remote main (origin)</td><td><strong>Has B</strong></td></tr></tbody></table><div class="record-row"><span>What push does</span><strong>Sends reachable commits to the remote</strong></div></div><p class="scene-caption">A remote commit is available to others; deployment still depends on a separate deployment process.</p>',
    '<header class="record-header"><strong>A teammate pushes C · your local copy has not fetched it</strong></header><div class="record-content"><div class="record-log">Local main:   A → B (HEAD)\nRemote main (origin): A → B → C</div><table class="record-table"><caption>Where commits exist now</caption><tbody><tr><td>A</td><td>Local + remote</td></tr><tr><td>B</td><td>Local + remote</td></tr><tr><td>C · teammate\'s fix</td><td>Remote; not local yet</td></tr></tbody></table><div class="record-log">git push origin main\n! [rejected] main (non-fast-forward)</div></div><p class="scene-caption">The remote has C, which your local branch lacks. Git rejects a direct push to protect the other commit; inspect and integrate C first.</p>',
    '<header class="record-header"><strong>After pull · local also includes the teammate\'s C</strong></header><div class="record-content"><div class="record-log">git pull origin main\n\nLocal main:   A → B → C (HEAD)\nLocal tracking ref origin/main: A → B → C\nRemote main (origin): A → B → C</div><div class="record-row"><span>First, pull</span><strong>Fetches remote commits</strong></div><div class="record-row"><span>Then, pull</span><strong>Integrates using configured merge / rebase</strong></div><div class="record-row"><span>In this example</span><strong>Linear history can fast-forward to C</strong></div></div><p class="scene-caption">Review C, then integrate according to the project\'s pull configuration. Keeping the teammate\'s commit brings both histories back in sync.</p>',
  ],
  prerequisites: ["push"],
});
