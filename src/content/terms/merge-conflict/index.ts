import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "merge-conflict",
  name: "Merge Conflict",
  cn: "代码冲突",
  cat: "Git",
  aliases: ["冲突", "Merge Conflict"],
  tagline: "两边改动无法自动合并时，Git 会暂停并标出需要人判断的内容",
  desc: "合并 main 和 feature/new-nav 时，如果双方把 index.html 的同一处标题改成了不同文字，Git 会在文件里留下两版内容和冲突标记，暂停完成合并。先结合页面上下文理解两边改动，再保留合适的标题，同时留下对方新增且仍需要的导航；删除标记并完成合并后，重新打开页面确认结果。冲突标记本身不会告诉你哪一边正确。",
  quote: "拉取新版本后 Git 停下来说有冲突，我该打开哪个文件、改哪一段？",
  references: [
    {
      title: "解决合并冲突",
      title_en: "Git - Basic Merge Conflicts",
      source: "git-scm",
      url: "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging",
    },
    {
      title: "git-merge 冲突处理",
      title_en: "Git - git-merge: How conflicts are presented",
      source: "git-scm",
      url: "https://git-scm.com/docs/git-merge",
    },
  ],
  demo: '<div class="product-card product-card-merge-conflict git-story git-story--merge-conflict is-card">\n  <div class="git-story-main"><div class="merge-cf">\n      <span class="merge-cf-mark">&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD（main）</span>\n      <span class="merge-cf-yours">&lt;h1&gt;小狸的主页&lt;/h1&gt;</span>\n      <span class="merge-cf-sep">=======</span>\n      <span class="merge-cf-theirs">&lt;h1&gt;小狸的摄影主页&lt;/h1&gt;</span>\n      <span class="merge-cf-mark">&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature/new-nav</span>\n    </div></div>\n  \n</div>',
  demoDetail: `<div class="record-preview"><header class="record-header"><strong>标题冲突 · index.html</strong></header><div class="record-content"><div class="record-log">&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD (main)
&lt;h1&gt;小狸的主页&lt;/h1&gt;
&#61;&#61;&#61;&#61;&#61;&#61;
&lt;h1&gt;小狸的摄影主页&lt;/h1&gt;
&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature/new-nav</div><div class="record-row"><span>标记外仍要检查</span><strong>feature 导航 · main 联系内容</strong></div><header class="record-header"><strong>解决后的 index.html</strong></header><div class="record-log">&lt;nav&gt;作品　关于&lt;/nav&gt;
&lt;h1&gt;小狸的摄影主页&lt;/h1&gt;
&lt;p&gt;联系小狸&lt;/p&gt;</div><div class="real-browser"><div class="real-browser-bar"><i></i><i></i><i></i><span>my-first-page.example</span></div><div class="real-browser-page"><nav style="margin-bottom:12px">作品　关于</nav><h2 style="margin:0 0 10px">小狸的摄影主页</h2><p>联系小狸</p></div></div><p>标记删除后，页面显示最终标题；feature 新增的导航和 main 原有联系内容都还在。</p></div></div>`,
  use: [
    {
      t: "按 git status 列出的文件，打开冲突文件搜索冲突标记",
      m: "conflict-open-file",
    },
    {
      t: "理解两边意图后保留正确内容，而不是任选一边",
      m: "conflict-keep-both",
    },
    {
      t: "删掉全部冲突标记（含 &lt;&lt;&lt;&lt;、======、&gt;&gt;&gt;&gt;）后再 git add 并提交",
      m: "conflict-add-commit",
    },
    {
      t: "解决后重新运行项目，确认两边功能都还在",
      m: "conflict-rerun",
    },
  ],
  dont: [
    {
      t: "保留任何冲突标记就提交：这些标记不是可运行代码",
      m: "conflict-dont-markers",
      bad: true,
    },
    {
      t: "没有看懂另一边就整段删除：可能丢掉对方的修复",
      m: "conflict-dont-delete",
      bad: true,
    },
    {
      t: "把 git merge --abort 当成冲突解决：它只是返回合并前状态，改动仍未合入",
      m: "conflict-dont-abort",
      bad: true,
    },
    {
      t: "解决冲突时顺手改其他代码，让这次提交混杂无关改动",
      m: "conflict-dont-extra",
      bad: true,
    },
  ],
  scenes: ["合并暂停", "文件中的标题标记与两边改动", "查看状态和分支上下文", "最终文件与页面标题"],
  sceneUI: [
    '<div style="max-width:420px;margin:0 auto" class="terminal-win"><div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git merge feature/new-nav</b></span><span class="terminal-a">Auto-merging index.html</span><span class="terminal-r">CONFLICT (content): Merge conflict in index.html</span><span class="terminal-d">Automatic merge failed; fix conflicts and then commit the result.</span></div></div>',
    '<header class="record-header"><strong>index.html · 标题冲突</strong><span class="record-status is-error">1 处需要处理</span></header><div class="record-content"><div style="font:14px/1.8 ui-monospace,monospace;overflow-wrap:anywhere"><div style="color:var(--text-3)">&lt;nav&gt;作品　关于&lt;/nav&gt;　← feature/new-nav 新增</div><div style="color:var(--warning)">&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD (main)</div><div style="color:var(--green)">&lt;h1&gt;小狸的主页&lt;/h1&gt;</div><div style="color:var(--text-3)">=======</div><div style="color:var(--info)">&lt;h1&gt;小狸的摄影主页&lt;/h1&gt;</div><div style="color:var(--warning)">&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature/new-nav</div><div style="color:var(--text-3)">&lt;p&gt;联系小狸&lt;/p&gt;　← main 上原有内容</div></div></div><p>冲突区包住两个标题版本；导航在标记外，也要确认并保留。</p>',
    '<div style="max-width:420px;margin:0 auto" class="terminal-win"><div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git status</b></span><span class="terminal-d">You have unmerged paths.</span><span class="terminal-a">both modified: index.html</span><span><b class="terminal-p">$</b> <b class="terminal-c">git diff -- index.html</b></span><span class="terminal-d">main: 原标题和联系内容</span><span class="terminal-d">feature/new-nav: 摄影标题和新增导航</span></div></div>',
    '<header class="record-header"><strong>解决后的 index.html · 合并提交已完成</strong></header><div class="record-content"><div class="record-log">&lt;nav&gt;作品　关于&lt;/nav&gt;\n&lt;h1&gt;小狸的摄影主页&lt;/h1&gt;\n&lt;p&gt;联系小狸&lt;/p&gt;\n\n[main 3f9c2ab] Merge branch feature/new-nav</div><div class="real-browser" style="margin-top:12px"><div class="real-browser-bar"><i></i><i></i><i></i><span>my-first-page.example</span></div><div class="real-browser-page"><nav style="margin-bottom:12px">作品　关于</nav><h2 style="margin:0 0 10px">小狸的摄影主页</h2><p>联系小狸</p></div></div></div><p>标记已删除；页面显示最终标题，feature 分支新增的导航和 main 原有联系内容都保留。</p>',
  ],
  anatomy: {
    demo: '<div class="merge-cf">\n      <span class="ap merge-cf-mark" data-ap="begin">&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD（main）</span>\n      <span class="ap merge-cf-yours" data-ap="yours">&lt;h1&gt;小狸的主页&lt;/h1&gt;</span>\n      <span class="ap merge-cf-sep" data-ap="sep">=======</span>\n      <span class="ap merge-cf-theirs" data-ap="theirs">&lt;h1&gt;小狸的摄影主页&lt;/h1&gt;</span>\n      <span class="ap merge-cf-mark" data-ap="end">&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature/new-nav</span>\n    </div>',
    parts: [
      {
        key: "begin",
        cn: "你这边的版本",
        en: "Current Version",
        desc: "HEAD 下面是你当前分支上这行的内容",
        desc_en: "Below HEAD is this line on the branch you are currently on.",
      },
      {
        key: "yours",
        cn: "当前分支内容",
        en: "Current Change",
        desc: "这部分来自当前分支；来源标记不代表整段都该保留，先结合页面用途判断",
        desc_en:
          "This part came from the current branch; its source marker does not mean the whole section should be kept. Check the page context.",
      },
      {
        key: "sep",
        cn: "分隔线",
        en: "=======",
        desc: "两版内容的分界，解决冲突时和标记一起删掉",
        desc_en: "The divider between the two versions; delete it with the markers.",
      },
      {
        key: "theirs",
        cn: "对方分支内容",
        en: "Incoming Change",
        desc: "这部分来自被合入的分支；先看改动用途，来源标记不代表它对或错",
        desc_en:
          "This part came from the branch being merged; check what it does because the source marker does not say whether it is right.",
      },
      {
        key: "end",
        cn: "来源标记",
        en: "Source Marker",
        desc: "标出这段内容来自哪条分支，方便追溯",
        desc_en: "Marks which branch this content came from, for traceability.",
      },
    ],
    demo_en:
      '<div class="merge-cf">\n      <span class="ap merge-cf-mark" data-ap="begin">&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD (main)</span>\n      <span class="ap merge-cf-yours" data-ap="yours">&lt;h1&gt;Xiaoli\'s homepage&lt;/h1&gt;</span>\n      <span class="ap merge-cf-sep" data-ap="sep">=======</span>\n      <span class="ap merge-cf-theirs" data-ap="theirs">&lt;h1&gt;Xiaoli’s photography homepage&lt;/h1&gt;</span>\n      <span class="ap merge-cf-mark" data-ap="end">&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature/new-nav</span>\n    </div>',
  },
  variants: [
    {
      cn: "采用一边的必要内容",
      en: "Use needed content from one side",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">&lt;h1&gt;小狸的摄影主页&lt;/h1&gt;</span>',
      when: "确认一边的改动不再需要后，才删除对应内容",
      when_en: "After confirming one side's change is no longer needed, remove that content",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">&lt;h1&gt;Xiaoli’s photography homepage&lt;/h1&gt;</span>',
    },
    {
      cn: "合并两版",
      en: "Combine both",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">&lt;h1&gt;小狸的摄影主页&lt;/h1&gt;&lt;p&gt;城市风景集&lt;/p&gt;</span>',
      when: "把两边仍有用的内容整理成符合当前页面需求的结果",
      when_en: "Combine useful changes from both sides into the result the page needs",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">&lt;h1&gt;Xiaoli’s photography homepage&lt;/h1&gt;&lt;p&gt;City collection&lt;/p&gt;</span>',
    },
    {
      cn: "放弃本次合并",
      en: "merge --abort",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git merge --abort</span>',
      when: "冲突太复杂、需要先弄清情况时，回到合并前的状态",
      when_en: "When the conflict is too tangled, return to the pre-merge state",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git merge --abort</span>',
    },
  ],
  lessonPractice: {
    title: "主页标题冲突，feature 分支还加了导航。怎样留下正确标题并保留导航？",
    options: [
      {
        id: "open-and-decide",
        label: "检查标记附近内容，协调标题版本并保留需要的导航，删标记后提交",
        correct: true,
        feedback:
          "对。先读两边的标题和文件上下文；处理冲突区时仍要保留 feature 分支需要的导航，并在提交后重开页面验收。",
      },
      {
        id: "abort-immediately",
        label: "整段选 main 的版本，丢掉 feature 分支的新导航",
        correct: false,
        feedback: "标题可以按 main 的写法处理，但整段覆盖会连同 feature 分支新增的导航一起丢掉。",
      },
      {
        id: "delete-file",
        label: "整段选 feature 的版本，不再检查 main 上的其他内容",
        correct: false,
        feedback: "只选一边也可能抹掉仍需要的主线内容；先查看标记区之外的上下文和新增内容。",
      },
    ],
    en: {
      title:
        "The homepage title conflicts, and the feature branch also adds navigation. How do you keep the right title and preserve the navigation?",
      options: [
        {
          id: "open-and-decide",
          label:
            "Review the surrounding file, reconcile the title, keep needed navigation, remove markers, then commit",
          correct: true,
          feedback:
            "Correct. Read both title versions and the file context; retain the feature branch navigation while resolving the conflict, then reopen the page to verify it.",
        },
        {
          id: "abort-immediately",
          label:
            "Take main's version for the whole section and discard the feature branch navigation",
          correct: false,
          feedback:
            "You may choose main's heading, but replacing the whole section would also remove the navigation added by the feature branch.",
        },
        {
          id: "delete-file",
          label:
            "Take the feature version for the whole section without checking main's other content",
          correct: false,
          feedback:
            "Taking only one side can discard needed main-branch content; review the surrounding lines and additions first.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "合并 feature/new-nav 时 index.html 的标题发生冲突。请先解释 main 和 feature 分别改了什么，保留合理标题与对方新增的导航，以及 main 原有的联系内容；只处理必要差异，删除全部标记后再 add 并完成合并。重新打开页面确认标题、导航都在。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Merging feature/new-nav conflicts in the index.html heading. Explain what main and feature changed; keep an appropriate heading and the other branch's new navigation, along with main's existing contact content. Make only the needed edits, remove all markers, then stage and finish the merge. Reopen the page and check both heading and navigation.",
    },
  },
  en: {
    quote:
      "After pulling, Git stopped with a conflict. Which file do I open, and which section do I change?",
    tagline:
      "When the same content was changed differently on two branches, Git cannot choose and a person must decide what to keep",
    desc: "When Git cannot automatically reconcile changes while merging main and feature/new-nav—for example, both changed the same heading in index.html—it pauses and writes both versions with conflict markers. Review the surrounding page and understand each branch's intent, then choose or reconcile the heading while retaining the other branch's needed navigation. Remove the markers, finish the merge, and reopen the page to verify the result. Markers do not say which side is correct.",
    scenes: [
      "Merge pauses",
      "Title markers and changes from both branches",
      "Review status and branch context",
      "Final file and rendered heading",
    ],
    demo: '<div class="product-card product-card-merge-conflict git-story git-story--merge-conflict is-card">\n  <div class="git-story-main"><div class="merge-cf">\n      <span class="merge-cf-mark">&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD (main)</span>\n      <span class="merge-cf-yours">&lt;h1&gt;Xiaoli\'s homepage&lt;/h1&gt;</span>\n      <span class="merge-cf-sep">=======</span>\n      <span class="merge-cf-theirs">&lt;h1&gt;Xiaoli’s photography homepage&lt;/h1&gt;</span>\n      <span class="merge-cf-mark">&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature/new-nav</span>\n    </div></div>\n  \n</div>',
    demoDetail: `<div class="record-preview"><header class="record-header"><strong>Heading conflict · index.html</strong></header><div class="record-content"><div class="record-log">&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD (main)
&lt;h1&gt;Xiaoli's homepage&lt;/h1&gt;
&#61;&#61;&#61;&#61;&#61;&#61;
&lt;h1&gt;Xiaoli's photography homepage&lt;/h1&gt;
&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature/new-nav</div><div class="record-row"><span>Outside the markers</span><strong>Feature navigation · main contact content</strong></div><header class="record-header"><strong>Resolved index.html</strong></header><div class="record-log">&lt;nav&gt;Work　About&lt;/nav&gt;
&lt;h1&gt;Xiaoli's photography homepage&lt;/h1&gt;
&lt;p&gt;Contact Xiaoli&lt;/p&gt;</div><div class="real-browser"><div class="real-browser-bar"><i></i><i></i><i></i><span>my-first-page.example</span></div><div class="real-browser-page"><nav style="margin-bottom:12px">Work　About</nav><h2 style="margin:0 0 10px">Xiaoli's photography homepage</h2><p>Contact Xiaoli</p></div></div><p>After removing the markers, the page shows the final heading, feature navigation, and main's existing contact content.</p></div></div>`,
    sceneUI: [
      '<div style="max-width:420px;margin:0 auto" class="terminal-win"><div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git merge feature/new-nav</b></span><span class="terminal-a">Auto-merging index.html</span><span class="terminal-r">CONFLICT (content): Merge conflict in index.html</span><span class="terminal-d">Automatic merge failed; fix conflicts and then commit the result.</span></div></div>',
      '<header class="record-header"><strong>index.html · title conflict</strong><span class="record-status is-error">1 section to resolve</span></header><div class="record-content"><div style="font:14px/1.8 ui-monospace,monospace;overflow-wrap:anywhere"><div style="color:var(--text-3)">&lt;nav&gt;Work　About&lt;/nav&gt;　← added by feature/new-nav</div><div style="color:var(--warning)">&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD (main)</div><div style="color:var(--green)">&lt;h1&gt;Xiaoli’s homepage&lt;/h1&gt;</div><div style="color:var(--text-3)">=======</div><div style="color:var(--info)">&lt;h1&gt;Xiaoli’s photography homepage&lt;/h1&gt;</div><div style="color:var(--warning)">&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature/new-nav</div><div style="color:var(--text-3)">&lt;p&gt;Contact Xiaoli&lt;/p&gt;　← existing main content</div></div></div><p>The markers surround the two headings; the navigation outside them still needs to be retained.</p>',
      '<div style="max-width:420px;margin:0 auto" class="terminal-win"><div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git status</b></span><span class="terminal-d">You have unmerged paths.</span><span class="terminal-a">both modified: index.html</span><span><b class="terminal-p">$</b> <b class="terminal-c">git diff -- index.html</b></span><span class="terminal-d">main: original heading and contact content</span><span class="terminal-d">feature/new-nav: photography heading and new navigation</span></div></div>',
      '<header class="record-header"><strong>Resolved index.html · merge commit complete</strong></header><div class="record-content"><div class="record-log">&lt;nav&gt;Work　About&lt;/nav&gt;\n&lt;h1&gt;Xiaoli’s photography homepage&lt;/h1&gt;\n&lt;p&gt;Contact Xiaoli&lt;/p&gt;\n\n[main 3f9c2ab] Merge branch feature/new-nav</div><div class="real-browser" style="margin-top:12px"><div class="real-browser-bar"><i></i><i></i><i></i><span>my-first-page.example</span></div><div class="real-browser-page"><nav style="margin-bottom:12px">Work　About</nav><h2 style="margin:0 0 10px">Xiaoli’s photography homepage</h2><p>Contact Xiaoli</p></div></div></div><p>Markers are gone. The page shows the final heading, the feature branch navigation, and main’s existing contact content.</p>',
    ],
    variants: [
      {
        when: "After reading both sides, keep only the correct content from one",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">&lt;h1&gt;Xiaoli’s photography homepage&lt;/h1&gt;</span>',
      },
      {
        when: "When each side changed a different part and both are needed",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">&lt;h1&gt;Xiaoli’s photography homepage&lt;/h1&gt;&lt;p&gt;City collection&lt;/p&gt;</span>',
      },
      {
        when: "When the conflict is too tangled, return to the pre-merge state",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git merge --abort</span>',
      },
    ],
    use: [
      {
        t: "Find the conflicted files and open them",
        m: "conflict-open-file",
      },
      {
        t: "Keep the correct result after understanding both sides",
        m: "conflict-keep-both",
      },
      {
        t: "Stage and commit only after markers are gone",
        m: "conflict-add-commit",
      },
      {
        t: "Rerun the project to confirm both sides still work",
        m: "conflict-rerun",
      },
    ],
    dont: [
      {
        t: "Commit with any conflict marker left in the file",
        m: "conflict-dont-markers",
        bad: true,
      },
      {
        t: "Delete a whole section without reading the other side",
        m: "conflict-dont-delete",
        bad: true,
      },
      {
        t: "Treat git merge --abort as resolution: it only returns to the pre-merge state, leaving changes unmerged",
        m: "conflict-dont-abort",
        bad: true,
      },
      {
        t: "Mix unrelated edits into the conflict resolution",
        m: "conflict-dont-extra",
        bad: true,
      },
    ],
  },
  prerequisites: ["merge"],
});
