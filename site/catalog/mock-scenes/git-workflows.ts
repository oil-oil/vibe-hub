export const gitWorkflowScenes = {
  "commit-add":
    '<div class="mk-row"><span class="mk-tag gray">git diff 查看改动</span><span style="color:var(--text-3)">→</span><span class="mk-tag gray">git add 选择改动</span><span style="color:var(--text-3)">→</span><span class="mk-tag blue">git commit 写入历史</span></div><span style="font-size:12px;color:var(--text-3)">查看并选择改动后，再创建提交</span>',
  "commit-msg-good":
    '<div class="mk-win"><span style="display:block;width:100%;text-align:left;font-size:12px;color:var(--text-2)">● 完成首页导航栏<br>● 修复按钮在手机上错位</span><span style="font-size:12px;color:var(--text-3)">说明提交完成的工作，便于识别</span></div>',
  "commit-log":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git log --oneline</b></span><span><span class="terminal-a">e7b2d48</span> 修复按钮在手机上错位</span><span><span class="terminal-a">a3f9c21</span> 完成首页导航栏</span><span><span class="terminal-a">0f1e2d3</span> 初始化项目</span></div></div><span style="font-size:12px;color:var(--text-3)">每行显示一条提交：短哈希值和说明</span>',
  "commit-hoard-bad":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span style="width:12px;height:12px;border-radius:50%;background:var(--red);flex:none"></span><span style="font-size:12px;color:var(--text-2)">37 个文件、一周的改动放入同一提交</span></div><span style="font-size:12px;color:var(--red)">回退时难以只撤销其中部分改动</span></div>',
  "commit-vague-bad":
    '<div class="mk-win"><span style="display:block;width:100%;text-align:left;font-size:12px;color:var(--text-2)">● 修改 index.html<br>● 改了 style.css</span><span style="font-size:12px;color:var(--red)">改了哪些文件 Git 自己会记，说明要写做了什么</span></div>',
  "commit-local-bad":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span style="font-size:12px;color:var(--text-2)">💻 本地 ●●●●</span><span style="flex:1;border-top:2px dashed var(--red)"></span><span style="font-size:12px;color:var(--text-3)">☁️ 空的</span></div><span style="font-size:12px;color:var(--red)">只 commit 而不 push，远程副本不会包含这些提交</span></div>',
  "branch-main":
    '<div class="branch-graph"><div class="branch-row"><span class="branch-tag">main</span><span class="branch-dot"></span><span class="branch-link"></span><span class="branch-dot"></span><span class="branch-link"></span><span class="branch-dot"></span></div></div><span style="font-size:12px;color:var(--text-3)">团队通常让 main 保持经过验证、可继续发布的状态</span>',
  "branch-name":
    '<div class="mk-row"><span class="mk-tag blue">feature/new-nav</span><span class="mk-tag blue">feature/dark-mode</span></div><span style="font-size:12px;color:var(--text-3)">使用 feature/功能名，便于识别用途</span>',
  "branch-switch":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git switch main</b></span><span class="terminal-g">Switched to branch \'main\'</span><span class="terminal-d">工作目录更新为 main 分支对应的文件版本</span></div></div>',
  "branch-feature":
    '<div class="branch-graph"><div class="branch-row"><span class="branch-tag">main</span><span class="branch-dot"></span><span class="branch-link"></span><span class="branch-dot"></span></div><div class="branch-row"><span class="branch-pad" style="width:64px"></span><span class="branch-tag green">feature</span><span class="branch-dot green"></span><span class="branch-link"></span><span class="branch-dot green"></span></div></div><span style="font-size:12px;color:var(--text-3)">实验提交先留在分支；删除前确认已合并或确实不再需要</span>',
  "branch-main-bad":
    '<div class="branch-graph"><div class="branch-row"><span class="branch-tag">main</span><span class="branch-dot"></span><span class="branch-link"></span><span class="branch-dot"></span><span class="branch-link"></span><span class="branch-dot red"></span></div></div><span style="font-size:12px;color:var(--red)">未验证的较大改动进入 main，会增加协作和发布风险；可通过历史提交恢复</span>',
  "branch-name-bad":
    '<div class="mk-win"><span style="display:block;width:100%;text-align:left;font-size:12px;color:var(--text-2)">⑂ test1<br>⑂ aaa<br>⑂ 新建分支2</span><span style="font-size:12px;color:var(--red)">名称未说明用途，后续难以区分分支</span></div>',
  "branch-lost-bad":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git switch main</b></span><span class="terminal-r">error: Your local changes would be</span><span class="terminal-r">overwritten by checkout.</span><span class="terminal-d">未提交改动可能阻止切换，或在切换后仍保留在工作目录</span></div></div>',
  "branch-stale-bad":
    '<div class="branch-graph"><div class="branch-row"><span class="branch-tag">main</span><span class="branch-dot"></span><span class="branch-link"></span><span class="branch-dot"></span></div><div class="branch-row"><span class="branch-pad" style="width:64px"></span><span class="branch-dot green"></span><span class="branch-link"></span><span class="branch-dot green"></span><span class="branch-link"></span><span class="branch-dot green"></span><span class="branch-link"></span><span class="branch-dot green"></span><span class="branch-link"></span><span class="branch-dot green"></span></div></div><span style="font-size:12px;color:var(--red)">分支长期不与主线同步，会增加后续合并冲突</span>',
  "merge-ff":
    '<div class="branch-graph"><div class="branch-row"><span class="branch-tag">main</span><span class="branch-dot"></span><span class="branch-link"></span><span class="branch-dot green"></span><span class="branch-link"></span><span class="branch-dot green"></span></div></div><span style="font-size:12px;color:var(--text-3)">目标分支没有新提交，可快进到功能分支</span>',
  "merge-commit":
    '<div class="branch-graph"><div class="branch-row"><span class="branch-pad" style="width:64px"></span><span class="branch-dot green"></span><span class="branch-link"></span><span class="branch-dot green"></span></div><div class="branch-row"><span class="branch-tag">main</span><span class="branch-dot"></span><span class="branch-link"></span><span class="branch-dot"></span><span class="branch-link"></span><span class="branch-dot merge"></span></div></div><span style="font-size:12px;color:var(--text-3)">两侧均有新提交，合并后生成 merge commit</span>',
  "merge-conflict":
    '<div class="merge-cf"><span class="merge-cf-mark">&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</span><span class="merge-cf-yours">标题：小狸的主页</span><span class="merge-cf-sep">=======</span><span class="merge-cf-theirs">标题：小狸的摄影主页</span><span class="merge-cf-mark">&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature</span></div><span style="font-size:12px;color:var(--text-3)">两边改了同一行，两版都摆着等你选</span>',
  "merge-resolve":
    '<div class="mk-row"><span class="mk-tag gray">编辑最终内容</span><span style="color:var(--text-3)">→</span><span class="mk-tag gray">git add</span><span style="color:var(--text-3)">→</span><span class="mk-tag blue">git commit</span></div><span style="font-size:12px;color:var(--text-3)">移除冲突标记并提交后，冲突才会解决</span>',
  "merge-broken-bad":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span style="font-size:12px;color:var(--text-2)">功能分支仍存在错误</span><span style="color:var(--text-3)">→ merge →</span><span style="font-size:12px;color:var(--red)">main 包含同一错误</span></div><span style="font-size:12px;color:var(--red)">未验证的改动合入 main，会增加发布风险</span></div>',
  "merge-panic-bad":
    '<div class="mk-win"><span style="display:block;width:100%;text-align:left;font-size:12px;color:var(--text-2)"><s>标题：小狸的主页</s><br><s>标题：小狸的摄影主页</s></span><span style="font-size:12px;color:var(--red)">删除双方内容可能移除原有功能</span></div>',
  "merge-half-bad":
    '<div class="mk-win"><span style="display:block;width:100%;text-align:left;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--red)">&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD<br>标题：小狸的主页</span><span style="font-size:12px;color:var(--red)">保留冲突标记可能导致代码无法解析</span></div>',
  "merge-notest-bad":
    '<div class="mk-row"><span class="mk-tag gray">merge ✓</span><span style="color:var(--text-3)">→</span><span class="mk-tag gray">push ✓</span><span style="color:var(--text-3)">→</span><span class="mk-tag red">线上报错</span></div><span style="font-size:12px;color:var(--red)">合并后未运行检查，错误会随发布进入正式环境</span>',
  "conflict-open-file":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git status</b></span><span class="terminal-a">both modified:   index.html</span><span class="terminal-d">先打开这个文件，再搜索冲突标记</span></div></div>',
  "conflict-keep-both":
    '<div class="mk-win"><div style="width:100%;font-family:ui-monospace,Menlo,monospace;font-size:12px;line-height:1.8"><div style="background:var(--green-light);color:var(--green);padding:0 8px;border-radius:3px">&lt;h1&gt;小狸的摄影主页&lt;/h1&gt;</div><div style="color:var(--text-2);padding:0 8px">&lt;p&gt;城市风景集&lt;/p&gt;</div></div><span style="font-size:12px;color:var(--text-3)">两边各改了一部分，都需要保留时合并成一版</span></div>',
  "conflict-add-commit":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git add index.html</b></span><span><b class="terminal-p">$</b> <b class="terminal-c">git commit</b></span><span class="terminal-g">[main 3f9c2ab] Merge branch feature/new-nav</span><span class="terminal-d">标记删净后才提交</span></div></div>',
  "conflict-rerun":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span style="font-size:12px;color:var(--text-2)">冲突已解决</span><span style="color:var(--text-3)">→</span><span class="mk-tag gray">打开页面</span><span style="color:var(--text-3)">→</span><span class="mk-tag green">标题正确 ✓</span></div><span style="font-size:12px;color:var(--text-3)">重新运行确认两边的改动都还在</span></div>',
  "conflict-dont-markers":
    '<div class="mk-win"><div style="width:100%;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--red)">&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD<br>&lt;h1&gt;小狸的主页&lt;/h1&gt;</div><span style="font-size:12px;color:var(--red)">标记留在文件里，页面无法解析</span></div>',
  "conflict-dont-delete":
    '<div class="mk-win"><span style="font-size:12px;color:var(--red)">对方刚修的标题 bug 一起被删掉</span><span style="font-size:12px;color:var(--text-3)">没看懂另一边就整段删除，可能丢掉必要修复</span></div>',
  "conflict-dont-abort":
    '<div class="mk-row"><span class="mk-tag red">git merge --abort</span><span style="color:var(--text-3)">→</span><span style="font-size:12px;color:var(--text-2)">改动全部留在未合入状态</span></div><span style="font-size:12px;color:var(--text-3)">同样两处改动下次再合仍会冲突</span>',
  "conflict-dont-extra":
    '<div class="mk-win"><span style="font-size:12px;color:var(--text-2)">解决标题冲突的同时改了样式和文案</span><span style="font-size:12px;color:var(--red)">这次提交混杂无关改动，难以回退和评审</span></div>',
  "remote-list":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git remote -v</b></span><span class="terminal-d">origin&nbsp;&nbsp;https://github.com/you/my-first-page.git (fetch)</span></div></div>',
  "remote-origin":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git remote add origin https://github.com/you/my-first-page.git</b></span><span class="terminal-d">克隆时通常已自动配好 origin</span></div></div>',
  "remote-pull-first":
    '<div class="mk-row"><span class="mk-tag gray">git pull</span><span style="color:var(--text-3)">→</span><span class="mk-tag blue">git push</span><span style="color:var(--text-3)">→</span><span class="mk-tag green">推送成功 ✓</span></div><span style="font-size:12px;color:var(--text-3)">先拉取合并远程改动，再推送不会被拒绝</span>',
  "remote-clone-same":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git clone https://github.com/you/my-first-page.git</b></span><span class="terminal-g">Cloning into \'my-first-page\'...</span></div></div>',
  "remote-dont-secret":
    '<div class="mk-win"><span style="font-size:12px;color:var(--red)">.env 里写着密钥，推送后任何人都能拉到</span><span style="font-size:12px;color:var(--text-3)">密钥、密码不要提交进仓库</span></div>',
  "remote-dont-force":
    '<div class="mk-win"><span style="font-size:12px;color:var(--red)">git push --force 抹掉了同事刚推送的 3 个提交</span><span style="font-size:12px;color:var(--text-3)">被拒绝时应先拉取合并，而不是强推</span></div>',
  "remote-dont-wrong-url":
    '<div class="mk-win"><span style="font-size:12px;color:var(--text-2)">推送到了别人的仓库地址</span><span style="font-size:12px;color:var(--red)">推送前用 git remote -v 确认地址</span></div>',
  "remote-dont-deploy":
    '<div class="mk-row"><span class="mk-tag gray">git push ✓</span><span style="color:var(--text-3)">→</span><span class="mk-tag red">网站没更新</span></div><span style="font-size:12px;color:var(--text-3)">远程仓库不等于部署；上线仍要 Deployment</span>',
  "reset-local":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git reset --hard HEAD~1</b></span><span class="terminal-g">HEAD is now at 3f9c2ab 调整导航间距</span></div></div>',
  "reset-soft":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git reset --soft HEAD~1</b></span><span class="terminal-d">改动仍在暂存区，可重新整理后再提交</span></div></div>',
  "revert-safe":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git revert a1b2c3d</b></span><span class="terminal-g">[main 9e8f7a6] Revert "误加调试代码"</span></div></div>',
  "reset-hard-check":
    '<div class="mk-win"><span style="font-size:12px;color:var(--text-2)">git status 显示有未提交改动</span><span style="font-size:12px;color:var(--warning)">reset --hard 会连这些改动一起丢弃</span></div>',
  "reset-dont-shared":
    '<div class="mk-win"><span style="font-size:12px;color:var(--red)">reset 已推送的提交后强推，同事本地出现分叉</span><span style="font-size:12px;color:var(--text-3)">共享历史不要改写，用 revert</span></div>',
  "reset-dont-hard-blind":
    '<div class="mk-win"><span style="font-size:12px;color:var(--red)">未提交的两小时改动随 reset --hard 一起消失</span><span style="font-size:12px;color:var(--text-3)">执行前先 git status 确认</span></div>',
  "revert-dont-silent":
    '<div class="mk-win"><span style="font-size:12px;color:var(--text-2)">没打招呼就 revert 了同事的提交</span><span style="font-size:12px;color:var(--red)">对方继续基于被撤销的改动开发，产生无谓冲突</span></div>',
  "reset-dont-notest":
    '<div class="mk-row"><span class="mk-tag gray">reset ✓</span><span style="color:var(--text-3)">→</span><span class="mk-tag red">页面报错</span></div><span style="font-size:12px;color:var(--text-3)">撤销后要重新运行确认功能状态</span>',
  "pull-daily":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git status --short</b></span><span class="terminal-d">（没有输出，工作区干净）</span><span><b class="terminal-p">$</b> <b class="terminal-c">git pull</b></span><span class="terminal-g">Fast-forward</span></div></div><span style="font-size:12px;color:var(--text-3)">先确认本地改动，再同步远程</span>',
  "pull-laptop":
    '<div class="mk-row"><span style="font-size:12px;color:var(--text-2)">设备 A 💻 push</span><span style="color:var(--text-3)">→</span><span style="font-size:12px;color:var(--text-2)">☁️</span><span style="color:var(--text-3)">→</span><span style="font-size:12px;color:var(--text-2)">设备 B 💻 pull</span></div><span style="font-size:12px;color:var(--text-3)">两台设备通过远程仓库同步提交</span>',
  "pull-vs-clone":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span class="mk-tag blue">clone</span><span style="font-size:12px;color:var(--text-2)">首次：复制工作文件与仓库历史</span></div><div class="mk-row" style="width:100%"><span class="mk-tag green">pull</span><span style="font-size:12px;color:var(--text-2)">后续：获取并整合远程更新</span></div></div>',
  "pull-conflict":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git pull</b></span><span class="terminal-d">Auto-merging index.html</span><span class="terminal-r">CONFLICT (content): Merge conflict in index.html</span><span class="terminal-d">拉取后也可能发生冲突，需要手动解决</span></div></div>',
  "pull-never-bad":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span style="font-size:12px;color:var(--text-2)">队友已推 12 个新提交</span><span style="flex:1"></span><span style="font-size:12px;color:var(--red)">本地仍是旧版本</span></div><span style="font-size:12px;color:var(--red)">长期不同步远端，会扩大分支差异并增加合并冲突</span></div>',
  "pull-ignore-bad":
    '<div class="terminal-win"><div class="terminal-body"><span class="terminal-r">Automatic merge failed;</span><span class="terminal-r">fix conflicts and then commit the result.</span><span><b class="terminal-p">(main|MERGING) $</b> <span class="terminal-d">冲突尚未处理</span></span></div></div><span style="font-size:12px;color:var(--red)">仓库会保持合并中状态，后续操作前应先完成或中止合并</span>',
  "pull-blind-bad":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span style="font-size:12px;color:var(--text-2)">pull 后有 3 个文件变化</span><span style="flex:1"></span><span style="font-size:12px;color:var(--red)">未检查改动</span></div><span style="font-size:12px;color:var(--red)">继续修改可能覆盖协作者已经完成的工作</span></div>',
  "pull-undelete-bad":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git pull</b></span><span class="terminal-g">Already up to date.</span><span class="terminal-r">未保存到 Git 历史的改动不会被取回</span></div></div><span style="font-size:12px;color:var(--red)">git pull 无法恢复从未提交到 Git 的本地改动</span>',
  "push-rejected":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git push</b></span><span class="terminal-r">! [rejected]  main -&gt; main (non-fast-forward)</span><span class="terminal-d">hint: \'git pull\' before pushing again.</span></div></div><span style="font-size:12px;color:var(--text-3)">远程分支已有本地缺少的提交；先获取并整合更新，再推送</span>',
  "push-check":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span style="font-size:12px;color:var(--text-2)">刷新 GitHub，最新提交已出现</span><span class="mk-tag green">✓ 已上传</span></div><span style="font-size:12px;color:var(--text-3)">Push 后核对远端分支和最新 Commit</span></div>',
  "push-local-bad":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span style="font-size:12px;color:var(--text-2)">💻 本地 ●●●●</span><span style="flex:1;border-top:2px dashed var(--red)"></span><span style="font-size:12px;color:var(--text-3)">☁️ 空的</span></div><span style="font-size:12px;color:var(--red)">只 commit 而不 push，远程仓库不会保存这些提交</span></div>',
  "push-force-bad":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git push --force</b></span><span class="terminal-r">+ a3f9c21...e7b2d48 main -&gt; main (forced update)</span><span class="terminal-d">远程分支上已有的提交可能被重写</span></div></div><span style="font-size:12px;color:var(--red)">--force 会重写远程分支历史</span>',
  "push-secret-bad":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span class="mk-tag red">.env</span><span style="font-size:12px;color:var(--text-2)">已在 GitHub 上公开可见</span></div><span style="font-size:12px;color:var(--red)">密钥一旦推送到远程仓库，即使删除提交也要按泄露处理</span></div>',
  "clone-url":
    '<div class="mk-win"><span class="clone-code-btn">&lt;&gt; Code ▾</span><span class="clone-url-row" style="padding:6px 0 0"><span class="clone-url">https://github.com/oil-oil/my-first-page.git</span><span class="clone-copy">📋</span></span><span style="font-size:12px;color:var(--text-3)">绿色 Code 按钮，复制 HTTPS 地址</span></div>',
  "clone-history":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git log --oneline</b></span><span><span class="terminal-a">e7b2d48</span> 修复按钮在手机上错位</span><span><span class="terminal-a">a3f9c21</span> 完成首页导航栏</span><span><span class="terminal-a">0f1e2d3</span> 初始化项目</span></div></div><span style="font-size:12px;color:var(--text-3)">clone 默认获取可达的提交历史</span>',
  "clone-update":
    '<div class="mk-row"><span class="mk-tag blue">第一次 clone 整仓</span><span style="color:var(--text-3)">→</span><span class="mk-tag green">之后 pull 增量</span></div><span style="font-size:12px;color:var(--text-3)">拿更新不用重新 clone</span>',
  "clone-fork":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span class="mk-tag gray">⑂ Fork</span><span style="color:var(--text-3)">→</span><span style="font-size:12px;color:var(--text-2)">在你的账号下创建仓库副本</span></div><span style="font-size:12px;color:var(--text-3)">fork 在托管平台复制，clone 下载到本地</span></div>',
  "clone-zip-bad":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span class="mk-tag gray">Download ZIP</span><span style="color:var(--text-3)">→</span><span style="font-size:12px;color:var(--text-2)">git log 无法运行</span></div><span style="font-size:12px;color:var(--red)">ZIP 包含工作文件，但不包含 .git 目录和提交历史</span></div>',
  "clone-fork-bad":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git push</b></span><span class="terminal-r">remote: Permission to oil-oil/my-first-page.git denied.</span></div></div><span style="font-size:12px;color:var(--red)">没有原仓库写入权限时，应 fork 到自己的账号后推送</span>',
  "clone-dup-bad":
    '<div class="mk-win"><span style="display:block;width:100%;text-align:left;font-size:12px;color:var(--text-2)">📁 my-first-page<br>📁 my-first-page-2<br>📁 my-first-page-最新</span><span style="font-size:12px;color:var(--red)">clone 三份后，难以确认哪个目录最新</span></div>',
  "clone-noinstall-bad":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">npm run dev</b></span><span class="terminal-r">Error: Cannot find module \'react\'</span></div></div><span style="font-size:12px;color:var(--red)">clone 后应先执行 npm install，再运行项目</span>',
  "pr-open":
    '<div class="mk-win"><span style="font-size:12px;color:var(--text-2)">feat/dark-mode 已推送到远程</span><div class="mk-row between"><span class="mk-tag blue">feat/dark-mode</span><span class="mk-btn primary" style="background:#1f883d;color:#fff;border-color:#1f883d">Compare &amp; pull request</span></div></div>',
  "pr-desc":
    '<div class="mk-win"><span class="mk-input" style="font-size:12px">feat: 首页加上深色模式</span><span style="display:block;width:100%;text-align:left;font-size:12px;color:var(--text-2)">改了什么：导航栏 + 卡片支持深色<br>怎么验证：切换右上角开关</span></div>',
  "pr-squash":
    '<div class="mk-win"><div class="mk-row"><span class="mk-btn primary" style="background:#1f883d;color:#fff;border-color:#1f883d">Squash and merge ▾</span></div><div class="mk-drop"><span class="mk-opt">Create a merge commit</span><span class="mk-opt on">Squash and merge</span><span class="mk-opt">Rebase and merge</span></div><span style="font-size:12px;color:var(--text-3)">将 7 条中间提交整理为 1 条主分支提交</span></div>',
  "pr-solo":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span class="mk-tag gray" style="background:#8250df;color:#fff">Merged</span><span style="font-size:12px;color:var(--text-2)">#12 feat: 深色模式</span></div><div class="mk-row" style="width:100%"><span class="mk-tag gray" style="background:#8250df;color:#fff">Merged</span><span style="font-size:12px;color:var(--text-2)">#11 fix: 手机端导航换行</span></div><span style="font-size:12px;color:var(--text-3)">个人项目也可保留带说明的改动记录</span></div>',
  "pr-cmd-bad":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git pull-request</b></span><span class="terminal-r">git: \'pull-request\' is not a git command.</span><span class="terminal-d">PR 是 GitHub 的网页功能，不是命令</span></div></div>',
  "pr-title-bad":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span class="mk-tag green">Open</span><span style="font-size:12px;color:var(--text-2)">update #14</span></div><span style="font-size:12px;color:var(--red)">标题与说明过于笼统，难以理解改动范围</span></div>',
  "pr-big-bad":
    '<div class="mk-win"><div class="mk-row between" style="width:100%"><span style="font-size:12px;color:var(--text-2)">Files changed <b>37</b></span><span style="font-size:12px"><span style="color:var(--green)">+2,140</span> <span style="color:var(--red)">−867</span></span></div><span style="font-size:12px;color:var(--red)">一个 PR 包含三个功能，评审范围过大</span></div>',
  "pr-merge-bad":
    '<div class="mk-win"><span style="display:block;width:100%;text-align:left;font-size:12px;color:var(--text-2)">提交说明：<br>● wip<br>● 调整实现<br>● 修正样式<br>● 完成修改</span><span style="font-size:12px;color:var(--red)">未按项目约定整理历史，后续追溯会更困难</span></div>',
  "worktree-add":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git worktree add -b hotfix/login ../my-first-page-hotfix main</b></span><span class="terminal-d">Preparing worktree (new branch \'hotfix/login\')</span><span class="terminal-g">HEAD is now at a1b2c3d 首页基础版本</span></div></div>',
  "worktree-fire":
    '<div class="mk-row"><span class="mk-win" style="flex:1"><span style="font-size:12px;color:var(--text)">📁 my-first-page</span><span style="font-size:12px;color:var(--text-3)">main · 首页改动尚未提交</span></span><span class="mk-win" style="flex:1"><span style="font-size:12px;color:var(--text)">📁 my-first-page-hotfix</span><span style="font-size:12px;color:var(--text-3)">hotfix/login · 修复登录问题</span></span></div>',
  "worktree-ai":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span class="mk-tag blue">窗口 A</span><span style="font-size:12px;color:var(--text-2)">AI 修改 feat/nav 导航</span></div><div class="mk-row" style="width:100%"><span class="mk-tag orange">窗口 B</span><span style="font-size:12px;color:var(--text-2)">AI 修改 feat/pricing 定价页</span></div><span style="font-size:12px;color:var(--text-3)">每个目录对应独立分支，改动不会互相覆盖</span></div>',
  "worktree-remove":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git worktree remove ../my-first-page-hotfix</b></span><span><b class="terminal-p">$</b> <b class="terminal-c">git worktree list</b></span><span class="terminal-d">/Users/hu/my-first-page  a1b2c3d [main]</span><span class="terminal-g">已移除链接工作目录，仅保留主工作目录</span></div></div>',
  "worktree-switch-bad":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git checkout hotfix/login</b></span><span class="terminal-r">error: Your local changes would be overwritten by checkout.</span><span class="terminal-d">未提交改动阻止切换分支，需要先处理这些改动</span></div></div>',
  "worktree-leftover-bad":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git worktree list</b></span><span class="terminal-d">my-first-page        a1b2c3d [main]</span><span class="terminal-d">my-first-page-hotfix  a1b2c3d [hotfix/login]</span><span class="terminal-d">my-first-page-test    0f1e2d3 [feat/test]</span><span class="terminal-d">my-first-page-old     9a8b7c6 [feat/old]</span><span class="terminal-r">未清理的工作目录会占用磁盘并增加维护成本</span></div></div>',
  "worktree-same-bad":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git worktree add ../dup main</b></span><span class="terminal-r">fatal: \'main\' is already checked out at \'…/my-first-page\'</span><span class="terminal-d">同一个分支同时只能在一个目录工作</span></div></div>',
  "worktree-rm-bad":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span style="font-size:12px;color:var(--text-2)">📁 my-first-page-hotfix</span><span style="flex:1"></span><span style="color:var(--red);font-size:12px">右键 → 移到废纸篓</span></div><span style="font-size:12px;color:var(--red)">Git 仍保留该工作目录的注册信息</span></div>',
  "stash-push":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git stash push -m "首页改动尚未完成"</b></span><span class="terminal-g">Saved working directory and index state On main: 首页改动尚未完成</span></div></div>',
  "stash-pop":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git stash apply stash@{0}</b></span><span class="terminal-g">Changes restored to the working tree</span><span class="terminal-d">先保留 stash，确认恢复正确后再 drop</span></div></div>',
  "stash-list":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git stash list</b></span><span><span class="terminal-a">stash@{0}</span>: On main: 首页改动尚未完成</span><span><span class="terminal-a">stash@{1}</span>: WIP on main: a1b2c3d 首页基础版本</span><span class="terminal-d">每次保存生成一条记录，最新记录编号为 0</span></div></div>',
  "stash-msg":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span class="mk-tag green">stash@{0}</span><span style="font-size:12px;color:var(--text)">首页改动尚未完成</span></div><div class="mk-row" style="width:100%"><span class="mk-tag gray">stash@{1}</span><span style="font-size:12px;color:var(--text-3)">WIP on main: a1b2c3d</span></div><span style="font-size:12px;color:var(--text-3)">使用描述性名称，便于识别保存的改动</span></div>',
  "stash-hoard-bad":
    '<div class="terminal-win"><div class="terminal-body"><span><span class="terminal-a">stash@{0}</span> … <span class="terminal-a">stash@{7}</span></span><span class="terminal-d">共有 8 条记录，最早创建于上个月</span><span class="terminal-r">长期不整理会增加识别每条记录用途的难度</span></div></div>',
  "stash-wrong-bad":
    '<div class="terminal-win"><div class="terminal-body"><span class="terminal-d">当前分支：hotfix/login</span><span><b class="terminal-p">$</b> <b class="terminal-c">git stash pop</b></span><span class="terminal-r">首页改动已应用到 hotfix/login 分支</span><span class="terminal-d">执行 pop 前先确认当前分支</span></div></div>',
  "stash-forget-bad":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span class="mk-tag gray">stash@{2}</span><span style="font-size:12px;color:var(--text-3)">WIP on main: 三周前</span></div><span style="font-size:12px;color:var(--red)">缺少说明，无法快速确认记录内容</span></div>',
  "stash-redo-bad":
    '<div class="mk-win"><span style="display:block;width:100%;text-align:left;font-size:12px;color:var(--text-2)">修复完成后重新实现了此前的改动</span><span style="font-size:12px;color:var(--red)">未恢复已有 stash，造成重复工作</span></div>',
  "gitignore-file":
    '<div class="mk-win"><span style="display:block;width:100%;text-align:left;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text)"><span style="color:var(--text-3)">.gitignore</span><br>node_modules/<br>.next/<br>.env<br>.DS_Store</span><span style="font-size:12px;color:var(--text-3)">匹配规则且尚未跟踪的文件会被忽略</span></div>',
  "gitignore-nm":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git status</b></span><span class="terminal-g">working tree clean</span><span class="terminal-d">node_modules 占用 380MB，未出现在待提交列表中</span></div></div>',
  "gitignore-env":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span class="mk-tag red">.env</span><span style="font-size:12px;color:var(--text-2)">🔒 仅保留在本地</span></div><span style="font-size:12px;color:var(--text-3)">密钥保留在本地，不提交到远程仓库</span></div>',
  "gitignore-template":
    '<div class="mk-win"><div class="mk-row between" style="width:100%"><span style="font-size:12px;color:var(--text-2)">Add .gitignore</span><span class="mk-select" style="font-size:12px">Node<i class="mk-caret"></i></span></div><span style="font-size:12px;color:var(--text-3)">模板库：github.com/github/gitignore</span></div>',
  "gitignore-leak-bad":
    '<div class="mk-win"><span style="display:block;width:100%;text-align:left;font-size:12px;color:var(--text-2)">.env 已推送到远程。<br>① 立即到服务平台<b style="color:var(--text)">轮换或吊销密钥</b><br>② 使用 BFG / filter-repo <b style="color:var(--text)">清理历史</b></span><span style="font-size:12px;color:var(--red)">删除当前文件不会移除历史提交中的敏感内容</span></div>',
  "gitignore-late-bad":
    '<div class="terminal-win"><div class="terminal-body"><span class="terminal-d">.env 已提交，之后才添加 .gitignore 规则…</span><span><b class="terminal-p">$</b> <b class="terminal-c">git status</b></span><span class="terminal-r">modified: .env</span><span class="terminal-d">已跟踪文件不受 .gitignore 影响，需要 git rm --cached</span></div></div>',
  "gitignore-all-bad":
    '<div class="mk-win"><span style="display:block;width:100%;text-align:left;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text)"><span style="color:var(--text-3)">.gitignore</span><br><span style="color:var(--red)">*</span></span><span style="font-size:12px;color:var(--red)">忽略全部文件会使新增页面无法进入版本控制</span></div>',
  "diff-unstaged":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git diff</b></span><span class="terminal-r">- &lt;button&gt;点我&lt;/button&gt;</span><span class="terminal-g">+ &lt;button class="btn btn-primary"&gt;立即开始&lt;/button&gt;</span><span class="terminal-d">红色表示删除，绿色表示新增；显示尚未 add 的改动</span></div></div>',
  "diff-last":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git diff HEAD~1 HEAD</b></span><span class="terminal-d"> 2 files changed, 18 insertions(+), 4 deletions(-)</span><span class="terminal-d">明确比较最近两个提交</span></div></div>',
  "diff-github":
    '<div class="mk-win"><div class="mk-row between" style="width:100%"><span style="font-size:12px;color:var(--text)">📄 index.html</span><span style="font-size:12px"><span style="color:var(--green)">+18</span> <span style="color:var(--red)">−4</span></span></div><span style="display:block;width:100%;text-align:left;font-size:12px;background:var(--red-light);color:var(--red);border-radius:3px;padding:1px 6px">- 点我</span><span style="display:block;width:100%;text-align:left;font-size:12px;background:var(--green-light);color:var(--green);border-radius:3px;padding:1px 6px">+ 立即开始</span></div>',
  "diff-check":
    '<div class="mk-row"><span class="mk-tag blue">AI 完成修改</span><span style="color:var(--text-3)">→</span><span class="mk-tag orange">git diff 逐行检查</span><span style="color:var(--text-3)">→</span><span class="mk-tag green">commit 提交记录</span></div><span style="font-size:12px;color:var(--text-3)">确认改动符合预期后再提交</span>',
  "diff-blind-bad":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">git add . &amp;&amp; git commit -m "AI 修改"</b></span><span class="terminal-d">47 files changed，未经过逐项检查</span><span class="terminal-r">出现问题后，难以确认具体改动</span></div></div>',
  "diff-debug-bad":
    '<div class="terminal-win"><div class="terminal-body"><span class="terminal-g">+ console.log("test 123")</span><span class="terminal-g">+ // debugger;</span><span class="terminal-r">临时调试代码被一并提交</span><span class="terminal-d">在提交前通过 diff 移除调试代码</span></div></div>',
  "diff-names-bad":
    '<div class="mk-win"><span style="font-size:12px;color:var(--text-2)">3 files changed</span><span style="font-size:12px;color:var(--red)">仅查看文件列表，无法确认各行的具体改动</span></div>',
  "diff-sneak-bad":
    '<div class="terminal-win"><div class="terminal-body"><span class="terminal-r">- &lt;nav&gt;…整个导航栏…&lt;/nav&gt;</span><span class="terminal-r">- &lt;footer&gt;…&lt;/footer&gt;</span><span class="terminal-g">+ &lt;nav&gt;新导航&lt;/nav&gt;</span><span class="terminal-r">删除范围包含页脚，需要确认是否符合预期</span></div></div>',
};
