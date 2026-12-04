import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "stash",
  name: "Stash",
  cn: "贮藏",
  cat: "Git",
  tagline: "把当前没做完的改动临时收起来，让工作区先恢复干净",
  desc: "例如，首页改到一半却要切去修 Bug，可以先 Stash，处理完再恢复。刚新建且从未加入 Git 的文件默认不会被收起，操作前要看 git status；Stash 只适合短期中转，正式成果仍要{c:commit}。",
  quote: "改到一半要切去干别的，先把现在这些东西临时收起来。",
  lessonPractice: {
    title:
      "功能改到一半要临时切分支修 Bug，其中还有刚新建、尚未跟踪的文件。怎样使用 Stash 更稳妥？",
    options: [
      {
        id: "inspect-described-stash",
        label: "先看状态，确认包含哪些文件，带说明贮藏，恢复后再逐项检查",
        correct: true,
        feedback: "状态检查能发现未跟踪文件，清楚说明和恢复验收避免拿错或遗漏临时现场。",
      },
      {
        id: "stash-as-backup",
        label: "把重要成果长期放在 Stash 里，当作正式版本和远端备份",
        correct: false,
        feedback: "Stash 是本地短期中转，不具备清楚版本历史和远端备份能力。",
      },
      {
        id: "assume-all-files",
        label: "直接 Stash 并假设新建文件一定会一起收起，不再查看状态",
        correct: false,
        feedback: "未跟踪文件默认可能不被包含，切换前必须确认实际收起范围。",
      },
    ],
    en: {
      title:
        "A half-finished feature must pause for a bugfix and includes newly created untracked files. How can Stash be used safely?",
      options: [
        {
          id: "inspect-described-stash",
          label:
            "Inspect status, confirm included files, stash with a description, and review after restoring",
          correct: true,
          feedback:
            "Status reveals untracked files, while a clear description and restore review prevent loss or confusion.",
        },
        {
          id: "stash-as-backup",
          label: "Keep important results in Stash long-term as formal versions and remote backup",
          correct: false,
          feedback:
            "Stash is local short-term transport without clear version history or remote backup.",
        },
        {
          id: "assume-all-files",
          label: "Stash immediately and assume every new file is included without checking status",
          correct: false,
          feedback:
            "Untracked files may not be included by default, so actual scope must be confirmed before switching.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请先展示 git status，指出已跟踪和未跟踪改动，再用包含任务名称的说明创建 Stash，并确认工作区干净。修复完成后恢复但先不删除记录，检查内容无误后再清理；正式成果必须 Commit。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Show git status and distinguish tracked from untracked work, then create a stash with the task name and confirm a clean workspace. Restore without immediately dropping it, verify contents, then clean up; formal results require a commit.",
    },
  },
  references: [
    {
      title: "git-stash 官方文档",
      title_en: "Git - git-stash Documentation",
      source: "git-scm",
      url: "https://git-scm.com/docs/git-stash",
    },
    {
      title: "贮藏与清理（Pro Git）",
      title_en: "Pro Git - Stashing and Cleaning",
      source: "git-scm",
      url: "https://git-scm.com/book/en/v2/Git-Tools-Stashing-and-Cleaning",
    },
  ],
  demo: '<div class="git-story git-story--stash is-card">\n  <div class="git-story-main"><div class="git-stash-visual">\n      <div class="git-file-card is-change"><span class="git-file-mark"></span><span><b>表单还没改完</b><small>暂时不能保存成版本</small></span></div>\n      <div class="git-motion"><span>临时收起</span><small>stash</small><i>→</i></div>\n      <div class="git-drawer"><span class="git-drawer-handle"></span><b>未完成改动</b><small>需要时再放回</small></div>\n      <div class="git-clean-state"><i>✓</i><span><b>工作区已清爽</b><small>可以先切换任务</small></span></div>\n    </div></div>\n  \n</div>',
  demoDetail:
    '<div class="git-story git-story--stash is-detail">\n  <div class="git-story-main"><div class="git-stash-visual">\n      <div class="git-file-card is-change"><span class="git-file-mark"></span><span><b>表单还没改完</b><small>暂时不能保存成版本</small></span></div>\n      <div class="git-motion"><span>临时收起</span><small>stash</small><i>→</i></div>\n      <div class="git-drawer"><span class="git-drawer-handle"></span><b>未完成改动</b><small>需要时再放回</small></div>\n      <div class="git-clean-state"><i>✓</i><span><b>工作区已清爽</b><small>可以先切换任务</small></span></div>\n    </div></div>\n  <div class="git-story-answer"><span class="git-command">git stash push -m "表单做到一半"</span><p>Stash 只适合短暂收起未完成改动，方便切换分支或处理急事。它不是正式版本，也不是远端备份；完成后仍要 Commit。\n</p></div>\n</div>',
  use: [
    {
      t: "临时切换任务前，用清楚的说明收起未完成改动",
      m: "stash-push",
    },
    {
      t: "回来后先放回改动并确认内容，再继续修改",
      m: "stash-pop",
    },
    {
      t: "忘记收过什么时，用列表查看已有记录和说明",
      m: "stash-list",
    },
    {
      t: "任务完成后仍要 Commit，不要长期依赖 Stash 保存成果",
      m: "stash-msg",
    },
  ],
  dont: [
    {
      t: "把 Stash 当成正式版本或远端备份",
      m: "stash-hoard-bad",
      bad: true,
    },
    {
      t: "不写说明就连续收起多次，之后无法判断每一份是什么",
      m: "stash-wrong-bad",
      bad: true,
    },
    {
      t: "恢复后没有检查内容，就直接删除 Stash 记录",
      m: "stash-forget-bad",
      bad: true,
    },
    {
      t: "长期把重要成果放在 Stash 中，却一直不 Commit",
      m: "stash-redo-bad",
      bad: true,
    },
  ],
  scenes: [
    "未完成改动时执行 stash push",
    "stash list 查看暂存清单",
    "stash apply 恢复",
    "确认后 drop 清理",
  ],
  sceneUI: [
    '<div style="max-width:440px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git status</b></span>\n        <span class="terminal-d">modified: index.html（改动尚未完成）</span>\n        <span class="terminal-r">⚡ 正式环境登录失败，需要切换到 hotfix/login</span>\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git stash push -m "首页改动尚未完成"</b></span>\n        <span class="terminal-g">Saved working directory and index state On main: 首页改动尚未完成</span>\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git checkout hotfix/login</b></span>\n        <span class="terminal-g">Switched to branch \'hotfix/login\'</span>\n      </div>\n    </div>',
    '<div style="max-width:440px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git stash list</b></span>\n        <span><span class="terminal-a">stash@{0}</span>: On main: 首页改动尚未完成</span>\n        <span><span class="terminal-a">stash@{1}</span>: WIP on main: a1b2c3d 首页基础版本</span>\n        <span class="terminal-d">编号越小越新，pop 默认取 stash@{0}</span>\n      </div>\n    </div>',
    '<div style="max-width:440px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git checkout main</b></span>\n        <span class="terminal-g">Switched to branch \'main\'</span>\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git stash apply stash@{0}</b></span>\n        <span class="terminal-d">On branch main</span>\n        <span class="terminal-d">Changes not staged for commit:</span>\n        <span class="terminal-r">modified: index.html</span>\n        <span class="terminal-g">Changes restored to the working tree</span>\n        <span class="terminal-d">改动已恢复，确认无误后再执行 drop</span>\n      </div>\n    </div>',
    '<div style="max-width:440px;margin:0 auto;display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center">\n      <span style="background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:8px 12px;font-size:12px">🛠 首页改动尚未完成</span>\n      <span style="color:var(--text-3);font-size:12px">stash push →</span>\n      <span style="background:var(--bg);border:1px solid var(--brand);border-radius:8px;padding:8px 12px;font-size:12px">📦 stash@{0}</span>\n      <span style="color:var(--text-3);font-size:12px">→ 处理其他任务 →</span>\n      <span style="background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:8px 12px;font-size:12px">🛠 stash apply 恢复</span>\n    </div>',
  ],
  anatomy: {
    demo: '<div class="stash-demo">\n      <span class="ap stash-box" data-ap="work"><b>🛠 工作区</b>尚未完成修改的 index.html</span>\n      <span class="stash-arr">stash push →</span>\n      <span class="stash-stack">\n        <span class="ap stash-item top" data-ap="s0"><b>stash@{0}</b> 首页改动尚未完成 ← 最新</span>\n        <span class="ap stash-item" data-ap="s1"><b>stash@{1}</b> WIP on main: a1b2c3d</span>\n        <span class="ap stash-item" data-ap="s2"><b>stash@{2}</b> WIP on main: 0f1e2d3</span>\n      </span>\n    </div>',
    parts: [
      {
        key: "work",
        cn: "工作区改动",
        en: "Working Dir",
        desc: "尚未 commit 的改动，可通过 stash 临时保存",
        desc_en:
          "Temporarily stores uncommitted changes so you can switch context without committing them",
      },
      {
        key: "s0",
        cn: "最新一包",
        en: "stash@{0}",
        desc: "最后一次 git stash push 保存的改动；未指定时 pop 默认取它",
        desc_en:
          "The most recent stash. git stash pop uses this entry by default unless you name another one.",
      },
      {
        key: "s1",
        cn: "较早记录",
        en: "stash@{1}",
        desc: "每次执行 git stash push 后，已有记录的编号依次增加",
        desc_en: "Each git stash push creates a new entry at the top of the stack.",
      },
      {
        key: "s2",
        cn: "更早记录",
        en: "stash@{2}",
        desc: "编号越大表示记录越早；应及时确认是否恢复或删除",
        desc_en:
          "Higher numbers refer to older entries; restore or drop them once they are no longer needed.",
      },
    ],
    demo_en:
      '<div class="stash-demo">\n      <span class="ap stash-box" data-ap="work"><b>🛠 Working tree</b> unfinished changes to index.html</span>\n      <span class="stash-arr">stash push →</span>\n      <span class="stash-stack">\n        <span class="ap stash-item top" data-ap="s0"><b>stash@{0}</b> Unfinished home-page changes ← Latest</span>\n        <span class="ap stash-item" data-ap="s1"><b>stash@{1}</b> WIP on main: a1b2c3d</span>\n        <span class="ap stash-item" data-ap="s2"><b>stash@{2}</b> WIP on main: 0f1e2d3</span>\n      </span>\n    </div>',
  },
  variants: [
    {
      cn: "保存",
      en: "git stash push",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git stash push -m "首页改动尚未完成"</span>',
      when: "需要暂存改动后切换任务；不会推送到远程",
      when_en:
        "When you need to set aside local changes before switching tasks; a stash is not pushed to the remote",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git stash push -m "Home page changes have not been completed"</span>',
    },
    {
      cn: "查看",
      en: "List",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git stash list</span>',
      when: "查看已有的 stash 记录",
      when_en: "View existing stash records",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git stash list</span>',
    },
    {
      cn: "恢复",
      en: "Apply",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git stash apply stash@{0}</span>',
      when: "先恢复但保留备份，确认后再 drop",
      when_en: "Restore first but keep the backup, then drop after confirming",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git stash apply stash@{0}</span>',
    },
    {
      cn: "应用并保留",
      en: "Apply",
      demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git stash apply</span>',
      when: "恢复改动，同时保留 stash 记录",
      when_en: "When you want to restore the most recent stash while retaining it",
      demo_en:
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git stash apply</span>',
    },
  ],
  en: {
    quote:
      "I'm in the middle of changes but need to switch to something else. Can I put this work aside for now?",
    tagline: "Temporarily set aside uncommitted changes",
    desc: "Stash stores selected working changes and restores a cleaner directory so another task can proceed. It is useful for short interruptions, not as a long-term archive. Name important stashes and inspect conflicts when applying them later.",
    scenes: [
      "Quick branch switch",
      "Temporary clean state",
      "Interrupted task",
      "Move a small patch",
    ],
    demo: '<div class="git-story git-story--stash is-card">\n  <div class="git-story-main"><div class="git-stash-visual">\n      <div class="git-file-card is-change"><span class="git-file-mark"></span><span><b>The form has not been changed yet</b><small>Cannot be saved as a version yet</small></span></div>\n      <div class="git-motion"><span>Temporarily collapse</span><small>stash</small><i>→</i></div>\n      <div class="git-drawer"><span class="git-drawer-handle"></span><b>Unfinished changes</b><small>Replace if needed</small></div>\n      <div class="git-clean-state"><i>✓</i><span><b>The workspace is clean</b><small>You can switch tasks first</small></span></div>\n    </div></div>\n  \n</div>',
    demoDetail:
      '<div class="git-story git-story--stash is-detail">\n  <div class="git-story-main"><div class="git-stash-visual">\n      <div class="git-file-card is-change"><span class="git-file-mark"></span><span><b>The form has not been changed yet</b><small>Cannot be saved as a version yet</small></span></div>\n      <div class="git-motion"><span>Temporarily collapse</span><small>stash</small><i>→</i></div>\n      <div class="git-drawer"><span class="git-drawer-handle"></span><b>Unfinished changes</b><small>Replace if needed</small></div>\n      <div class="git-clean-state"><i>✓</i><span><b>The workspace is clean</b><small>You can switch tasks first</small></span></div>\n    </div></div>\n  <div class="git-story-answer"><span class="git-command">git stash push -m "The form is halfway done"</span><p>Stash is only suitable for temporarily putting away unfinished changes to facilitate switching branches or handling urgent matters. It is not an official version, nor is it a remote backup; you still need to Commit when completed.\n</p></div>\n</div>',
    sceneUI: [
      '<div style="max-width:440px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git status</b></span>\n        <span class="terminal-d">modified: index.html (modification not yet completed)</span>\n        <span class="terminal-r">⚡ Login to the official environment failed, you need to switch to hotfix/login</span>\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git stash push -m "Home page changes have not been completed"</b></span>\n        <span class="terminal-g">Saved working directory and index state On main: Home page changes have not been completed</span>\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git checkout hotfix/login</b></span>\n        <span class="terminal-g">Switched to branch \'hotfix/login\'</span>\n      </div>\n    </div>',
      '<div style="max-width:440px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git stash list</b></span>\n        <span><span class="terminal-a">stash@{0}</span>: On main: Home page changes have not been completed</span>\n        <span><span class="terminal-a">stash@{1}</span>: WIP on main: a1b2c3d Home page basic version</span>\n        <span class="terminal-d">The smaller the number, the newer it is. Pop defaults to stash@{0}</span>\n      </div>\n    </div>',
      '<div style="max-width:440px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git checkout main</b></span>\n        <span class="terminal-g">Switched to branch \'main\'</span>\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git stash apply stash@{0}</b></span>\n        <span class="terminal-d">On branch main</span>\n        <span class="terminal-d">Changes not staged for commit:</span>\n        <span class="terminal-r">modified: index.html</span>\n        <span class="terminal-g">Changes restored to the working tree</span>\n        <span class="terminal-d">The changes have been restored, please confirm that they are correct before executing drop</span>\n      </div>\n    </div>',
      '<div style="max-width:440px;margin:0 auto;display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center">\n      <span style="background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:8px 12px;font-size:12px">🛠 Home page changes not yet completed</span>\n      <span style="color:var(--text-3);font-size:12px">stash push →</span>\n      <span style="background:var(--bg);border:1px solid var(--brand);border-radius:8px;padding:8px 12px;font-size:12px">📦 stash@{0}</span>\n      <span style="color:var(--text-3);font-size:12px">→ Handle other tasks →</span>\n      <span style="background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:8px 12px;font-size:12px">🛠 stash apply restore</span>\n    </div>',
    ],
    variants: [
      {
        when: "When you need to set aside local changes before switching tasks; a stash is not pushed to the remote",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git stash push -m "Home page changes have not been completed"</span>',
      },
      {
        when: "View existing stash records",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git stash list</span>',
      },
      {
        when: "Restore first but keep the backup, then drop after confirming",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git stash apply stash@{0}</span>',
      },
      {
        when: "When you want to restore the most recent stash while retaining it",
        demo: '<span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">git stash apply</span>',
      },
    ],
    use: [
      {
        t: "Pause unfinished work briefly",
        m: "stash-push",
      },
      {
        t: "Switch branches with a dirty working tree",
        m: "stash-pop",
      },
      {
        t: "Test the current branch without local edits",
        m: "stash-list",
      },
      {
        t: "Move a small uncommitted change to another context",
        m: "stash-msg",
      },
    ],
    dont: [
      {
        t: "Use stash as permanent storage",
        m: "stash-hoard-bad",
        bad: true,
      },
      {
        t: "Build a large anonymous pile of stashes",
        m: "stash-wrong-bad",
        bad: true,
      },
      {
        t: "Assume ignored and untracked files are always included",
        m: "stash-forget-bad",
        bad: true,
      },
      {
        t: "Apply a stash and ignore resulting conflicts",
        m: "stash-redo-bad",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div style="max-width:440px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git status</b></span>\n        <span class="terminal-d">modified: index.html (modification not yet completed)</span>\n        <span class="terminal-r">⚡ Login to the official environment failed, you need to switch to hotfix/login</span>\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git stash push -m "Home page changes have not been completed"</b></span>\n        <span class="terminal-g">Saved working directory and index state On main: Home page changes have not been completed</span>\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git checkout hotfix/login</b></span>\n        <span class="terminal-g">Switched to branch \'hotfix/login\'</span>\n      </div>\n    </div>',
    '<div style="max-width:440px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git stash list</b></span>\n        <span><span class="terminal-a">stash@{0}</span>: On main: Home page changes have not been completed</span>\n        <span><span class="terminal-a">stash@{1}</span>: WIP on main: a1b2c3d Home page basic version</span>\n        <span class="terminal-d">The smaller the number, the newer it is. Pop defaults to stash@{0}</span>\n      </div>\n    </div>',
    '<div style="max-width:440px;margin:0 auto" class="terminal-win">\n      <div class="terminal-bar"><i></i><i></i><i></i><span>zsh — my-first-page</span></div>\n      <div class="terminal-body">\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git checkout main</b></span>\n        <span class="terminal-g">Switched to branch \'main\'</span>\n        <span><b class="terminal-p">$</b> <b class="terminal-c">git stash apply stash@{0}</b></span>\n        <span class="terminal-d">On branch main</span>\n        <span class="terminal-d">Changes not staged for commit:</span>\n        <span class="terminal-r">modified: index.html</span>\n        <span class="terminal-g">Changes restored to the working tree</span>\n        <span class="terminal-d">The changes have been restored, please confirm that they are correct before executing drop</span>\n      </div>\n    </div>',
    '<div style="max-width:440px;margin:0 auto;display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center">\n      <span style="background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:8px 12px;font-size:12px">🛠 Home page changes not yet completed</span>\n      <span style="color:var(--text-3);font-size:12px">stash push →</span>\n      <span style="background:var(--bg);border:1px solid var(--brand);border-radius:8px;padding:8px 12px;font-size:12px">📦 stash@{0}</span>\n      <span style="color:var(--text-3);font-size:12px">→ Handle other tasks →</span>\n      <span style="background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:8px 12px;font-size:12px">🛠 stash apply restore</span>\n    </div>',
  ],
  prerequisites: ["git", "branch"],
});
