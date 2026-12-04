export const webPlatformAndToolingScenes = {
  "dns-arecord":
    '<div class="mk-win"><div class="mk-row"><span class="mk-tag blue">A</span><span style="font-size:12px">@</span><span style="font-size:12px;color:var(--text);font-family:monospace">76.223.54.1</span></div><span style="font-size:12px;color:var(--text-3)">A 记录把名称指向 IPv4 地址</span></div>',
  "dns-cname":
    '<div class="mk-win"><div class="mk-row"><span class="mk-tag orange">CNAME</span><span style="font-size:12px">www</span><span style="font-size:12px;color:var(--text);font-family:monospace">vibeui.dev</span></div><span style="font-size:12px;color:var(--text-3)">CNAME 把一个名称指向另一个域名</span></div>',
  "dns-ttl":
    '<div class="mk-win"><div class="mk-row between"><span style="font-size:12px">TTL 600</span><span class="mk-tag blue">缓存上限 10 分钟</span></div><span class="mk-progress" style="width:100%"><i style="width:45%"></i></span></div>',
  "dns-check":
    '<div class="mk-win" style="background:#1d2129;border-color:#1d2129"><span style="font-size:12px;color:#a6d189;font-family:monospace">$ dig vibeui.dev</span><span style="font-size:12px;color:#c9cdd4;font-family:monospace">;; ANSWER: 76.223.54.1</span></div>',
  "dns-conflict":
    '<div class="mk-win"><div class="mk-row"><span class="mk-tag blue">A</span><span style="font-size:12px;font-family:monospace">www → 76.223.54.1</span></div><div class="mk-row"><span class="mk-tag red">CNAME</span><span style="font-size:12px;font-family:monospace">www → vibeui.dev</span></div><span style="font-size:12px;color:var(--red)">同一名称的 CNAME 通常不能与 A 记录并存</span></div>',
  "dns-impatient":
    '<div class="mk-win"><div class="mk-row"><span class="mk-tag gray">改成 A</span><span class="mk-tag gray">又改回</span><span class="mk-tag gray">多次变更</span></div><span style="font-size:12px;color:var(--red)">缓存尚未到期时反复改动，会让排查难以对应到单一配置</span></div>',
  "dns-ttl-long":
    '<div class="mk-win"><div class="mk-row between"><span style="font-size:12px">TTL 86400</span><span class="mk-tag red">最长缓存 1 天</span></div><span style="font-size:12px;color:var(--text-3)">旧记录可能被缓存较久，变更后的收敛时间也会更长</span></div>',
  "dns-typo":
    '<div class="mk-win"><div class="mk-row"><span class="mk-tag blue">A</span><span style="font-size:12px;color:var(--red);font-family:monospace">76.223.54.12</span></div><span style="font-size:12px;color:var(--text-3)">地址填写错误会让请求到达错误服务或无法访问</span></div>',
  "url-path":
    '<div class="mk-win"><span style="font-size:12px;font-family:monospace">vibeui.dev<span style="color:var(--warning)">/components/button</span></span><span style="font-size:12px;color:var(--text-3)">路径定位站点中的资源或页面</span></div>',
  "url-query":
    '<div class="mk-win"><span style="font-size:12px;font-family:monospace">/search<span style="color:var(--code-keyword)">?q=按钮&amp;sort=hot</span></span><span style="font-size:12px;color:var(--text-3)">查询参数随链接保存筛选或页面状态</span></div>',
  "url-hash":
    '<div class="mk-win"><span style="font-size:12px;font-family:monospace">/button<span style="color:var(--text-2)">#anatomy</span></span><span style="font-size:12px;color:var(--text-3)">片段标识可定位到页面中的指定位置</span></div>',
  "url-secret":
    '<div class="mk-win"><span style="font-size:12px;font-family:monospace;color:var(--red)">?token=sk-live-8f2k…</span><span style="font-size:12px;color:var(--text-3)">链接可能进入历史、日志和转发记录，不应包含密钥</span></div>',
  "url-encode":
    '<div class="mk-win"><span style="font-size:12px;font-family:monospace;color:var(--red)">/search?q=我的 页面</span><span style="font-size:12px;color:var(--text-3)">空格等字符需要按 URL 规则编码</span></div>',
  "url-lost":
    '<div class="mk-row"><span class="mk-win" style="flex:1"><span style="font-size:12px;font-family:monospace">vibeui.dev</span></span><span style="font-size:12px;color:var(--text-3);max-width:96px">只复制了域名，对方打开是首页</span></div>',
  "url-hash-server":
    '<div class="mk-win"><span style="font-size:12px;font-family:monospace">/pay<span style="color:var(--red)">#amount=999</span></span><span style="font-size:12px;color:var(--red)"># 后面的内容不会发给服务器</span></div>',
  "api-doc":
    '<div class="mk-win"><div class="mk-row"><span class="mk-tag green">GET</span><span style="font-size:12px;font-family:monospace">/api/weather</span></div><i class="mk-line" style="width:75%"></i><i class="mk-line" style="width:55%"></i></div>',
  "api-key":
    '<div class="mk-win"><div class="mk-row between"><span style="font-size:12px">API Key</span><span class="mk-tag gray">sk-••••3f2k</span></div><span style="font-size:12px;color:var(--text-3)">密钥型 Key 放服务端；可公开 Key 也要按服务商限制配置</span></div>',
  "api-status":
    '<div class="mk-win"><div class="mk-row between"><span class="mk-tag green">200</span><span style="font-size:12px;color:var(--text-3)">成功</span></div><div class="mk-row between"><span class="mk-tag orange">404</span><span style="font-size:12px;color:var(--text-3)">资源不存在</span></div><div class="mk-row between"><span class="mk-tag red">500</span><span style="font-size:12px;color:var(--text-3)">服务端错误</span></div></div>',
  "api-json":
    '<div class="mk-win" style="background:#1d2129;border-color:#1d2129"><span style="font-size:12px;font-family:monospace;color:#a6d189">{ "city": "深圳", "temp": 31 }</span><span style="font-size:12px;color:var(--code-muted)">返回是 JSON，先看清结构再取</span></div>',
  "api-key-leak":
    '<div class="mk-win" style="background:#1d2129;border-color:#1d2129"><span style="font-size:12px;font-family:monospace;color:#f38ba8">const key = "sk-live-8f2k…"</span><span style="font-size:12px;color:#f38ba8">前端代码可见，密钥会泄露</span></div>',
  "api-no-status":
    '<div class="mk-win"><div class="mk-row"><span class="mk-tag red">404</span><span style="font-size:12px;color:var(--text-3)">仍按成功数据处理</span></div></div>',
  "api-raw-error":
    '<div class="mk-win"><span class="mk-toast"><i class="mk-dot red"></i>AxiosError: ECONNREFUSED</span><span style="font-size:12px;color:var(--text-3)">缺少用户能够理解和执行的说明</span></div>',
  "api-spam":
    '<div class="mk-win"><div class="mk-row"><span class="mk-tag orange">429</span><span style="font-size:12px;color:var(--text-3)">频繁重复请求，触发限流</span></div></div>',
  "http-get":
    '<div class="mk-win"><div class="mk-row"><span style="font-size:12px">🔒</span><span style="font-size:12px;font-family:monospace;flex:1">vibeui.dev/components</span></div><div class="mk-row between"><span class="mk-tag green">GET</span><span style="font-size:12px;color:var(--text-3)">地址栏回车就是 GET</span></div></div>',
  "http-post":
    '<div class="mk-win"><span class="mk-input">you@example.com</span><span class="mk-input">••••••••</span><div class="mk-row between"><span class="mk-btn primary">登录</span><span class="mk-tag blue">POST</span></div></div>',
  "http-devtools":
    '<div class="mk-win"><div class="mk-row between"><span style="font-size:12px;color:var(--text-3)">Network</span><span class="mk-tag gray">Fetch/XHR</span></div><div class="mk-row between"><span class="mk-tag green">GET</span><span style="font-size:12px;font-family:monospace">/api/list</span><span style="font-size:12px;color:var(--green)">200</span></div><div class="mk-row between"><span class="mk-tag blue">POST</span><span style="font-size:12px;font-family:monospace">/api/save</span><span style="font-size:12px;color:var(--green)">200</span></div></div>',
  "http-methods":
    '<div class="mk-row"><span class="mk-tag green">GET</span><span class="mk-tag blue">POST</span><span class="mk-tag orange">PUT</span><span class="mk-tag red">DELETE</span></div><span style="font-size:12px;color:var(--text-3)">常见约定是读 / 提交或创建 / 替换 / 删除；以接口契约为准</span>',
  "http-get-pwd":
    '<div class="mk-win"><span style="font-size:12px;font-family:monospace;color:var(--red)">/login?pwd=123456</span><span style="font-size:12px;color:var(--text-3)">密码进了浏览器历史和服务器日志</span></div>',
  "http-get-body":
    '<div class="mk-win"><div class="mk-row"><span class="mk-tag green">GET</span><span style="font-size:12px;font-family:monospace">/api/list</span></div><span style="font-size:12px;color:var(--red)">GET 请求体没有通用语义，不应依赖服务端怎样处理它</span></div>',
  "http-double-post":
    '<div class="mk-win"><div class="mk-row"><span class="mk-tag blue">POST</span><span style="font-size:12px;font-family:monospace">/api/order ×3</span></div><span style="font-size:12px;color:var(--red)">重复请求可能创建多笔订单；服务端也要用幂等键或唯一约束兜底</span></div>',
  "http-blind":
    '<div class="mk-win"><i class="mk-line" style="width:70%"></i><span style="font-size:12px;color:var(--red)">未检查实际请求，就按假设修改接口格式</span></div>',
  "json-structure":
    '<div class="mk-win" style="background:#1d2129;border-color:#1d2129"><span style="font-size:12px;font-family:monospace;color:#c9cdd4">{ <span style="color:#7db3ff">"data"</span>: { <span style="color:#7db3ff">"list"</span>: [ … ] } }</span><span style="font-size:12px;color:var(--code-muted)">先确认整体结构，再按层级读取字段</span></div>',
  "json-array":
    '<div class="mk-win"><div class="mk-row"><span class="mk-tag blue">[</span><span class="mk-tag gray">{…}</span><span class="mk-tag gray">"文本"</span><span class="mk-tag gray">42</span><span class="mk-tag blue">]</span></div><span style="font-size:12px;color:var(--text-3)">有序 JSON 值列表；是否同构要看接口约定</span></div>',
  "json-nested":
    '<div class="mk-win"><div class="mk-row"><span class="mk-tag blue">data</span><span style="color:var(--text-3)">→</span><span class="mk-tag blue">user</span><span style="color:var(--text-3)">→</span><span class="mk-tag green">name</span></div><span style="font-size:12px;color:var(--text-3)">嵌套字段需要按层级读取</span></div>',
  "json-format":
    '<div class="mk-row"><span class="mk-tag gray" style="font-family:monospace">{"a":1,"b":[2,3]}</span><span style="color:var(--text-3)">→</span><span class="mk-tag green">格式化</span></div><span style="font-size:12px;color:var(--text-3)">格式化会加入缩进，便于检查层级</span>',
  "json-quote":
    '<div class="mk-win" style="background:#1d2129;border-color:#1d2129"><span style="font-size:12px;font-family:monospace;color:#c9cdd4">{ <span style="color:#f38ba8">name</span>: "小林" }</span><span style="font-size:12px;color:#f38ba8">键名缺少双引号，无法按 JSON 解析</span></div>',
  "json-comma":
    '<div class="mk-win" style="background:#1d2129;border-color:#1d2129"><span style="font-size:12px;font-family:monospace;color:#c9cdd4">[ "a", "b"<span style="color:#f38ba8">,</span> ]</span><span style="font-size:12px;color:#f38ba8">JSON 不允许最后一项后保留尾随逗号</span></div>',
  "json-single":
    '<div class="mk-win" style="background:#1d2129;border-color:#1d2129"><span style="font-size:12px;font-family:monospace;color:#c9cdd4">{ <span style="color:#f38ba8">\'name\'</span>: \'小林\' }</span><span style="font-size:12px;color:#f38ba8">JSON 的键和字符串必须使用双引号</span></div>',
  "json-comment":
    '<div class="mk-win" style="background:#1d2129;border-color:#1d2129"><span style="font-size:12px;font-family:monospace;color:#c9cdd4">{ <span style="color:#f38ba8">// 注释</span> "a": 1 }</span><span style="font-size:12px;color:#f38ba8">JSON 不支持注释</span></div>',
  "https-auto":
    '<div class="mk-win"><div class="mk-row between"><span style="font-size:12px;color:var(--text)">强制 HTTPS</span><span class="mk-switch on"><i></i></span></div><span style="font-size:12px;color:var(--text-3)">证书平台自动签发（Let\'s Encrypt）</span></div>',
  "https-lock":
    '<div class="mk-win"><div class="mk-row"><span style="font-size:12px">🔒</span><span style="font-size:12px;font-family:monospace;flex:1">vibeui.dev</span></div><span style="font-size:12px;color:var(--text-3)">加密连接，并校验证书是否匹配当前域名</span></div>',
  "https-resource":
    '<div class="mk-win"><span style="font-size:12px;font-family:monospace">&lt;img src="<span style="color:var(--green)">https://</span>cdn.vibeui.dev/a.png"&gt;</span><span style="font-size:12px;color:var(--text-3)">页面 https，资源也都要 https</span></div>',
  "https-login":
    '<div class="mk-win"><div class="mk-row"><span style="font-size:12px">🔒</span><span class="mk-input" style="flex:1">••••••••</span></div><span style="font-size:12px;color:var(--text-3)">密码在加密通道里传输</span></div>',
  "https-notsecure":
    '<div class="mk-win"><div class="mk-row"><span class="mk-tag red">不安全</span><span style="font-size:12px;font-family:monospace;flex:1">http://old-site.com</span></div><span style="font-size:12px;color:var(--text-3)">浏览器会提示连接未加密，用户无法确认传输是否受保护</span></div>',
  "https-mixed":
    '<div class="mk-win"><span style="font-size:12px;font-family:monospace">&lt;img src="<span style="color:var(--red)">http://</span>…"&gt;</span><span style="font-size:12px;color:var(--red)">混合内容，被浏览器拦下</span></div>',
  "https-expired":
    '<div class="mk-win"><div class="mk-row"><span class="mk-tag red">证书已过期 14 天</span></div><span style="font-size:12px;color:var(--text-3)">浏览器会显示证书警告，并可能阻止用户继续访问</span></div>',
  "https-ignore":
    '<div class="mk-win"><span style="font-size:12px;color:var(--red)">⚠ 您的连接不是私密连接</span><div class="mk-row"><span class="mk-btn text">仍然继续前往（不安全）</span></div></div>',
  "cdn-assets":
    '<div class="mk-win"><div class="mk-row between"><span style="font-size:12px">logo.png</span><span class="mk-tag blue">CDN</span></div><div class="mk-row between"><span style="font-size:12px">app.js</span><span class="mk-tag blue">CDN</span></div><span style="font-size:12px;color:var(--text-3)">CDN 可缓存并分发静态资源</span></div>',
  "cdn-platform":
    '<div class="mk-scene"><div class="mk-skel"><i class="mk-line" style="width:80%"></i><i class="mk-line" style="width:60%"></i></div><span class="mk-toast-float"><span class="mk-toast"><i class="mk-dot"></i>部署成功，已分发至全球节点</span></span></div>',
  "cdn-edge":
    '<div class="mk-win"><div class="mk-row between"><span style="font-size:12px">深圳用户</span><span class="mk-tag green">香港节点 · 18ms</span></div><div class="mk-row between"><span style="font-size:12px">柏林用户</span><span class="mk-tag green">法兰克福 · 22ms</span></div></div>',
  "cdn-purge":
    '<div class="mk-win"><div class="mk-row between"><span style="font-size:12px">logo.png 更新了</span><span class="mk-btn outline">刷新缓存</span></div><span style="font-size:12px;color:var(--text-3)">Purge 后节点重新回源取新文件</span></div>',
  "cdn-origin-only":
    '<div class="mk-win"><div class="mk-row between"><span style="font-size:12px">柏林用户</span><span class="mk-tag red">直连源站 · 380ms</span></div><span style="font-size:12px;color:var(--text-3)">用户与源站距离较远时，资源传输延迟会增加</span></div>',
  "cdn-stale":
    '<div class="mk-win"><div class="mk-row between"><span style="font-size:12px">logo.png</span><span class="mk-tag orange">缓存 30 天</span></div><span style="font-size:12px;color:var(--red)">缺少版本化或刷新策略时，用户可能继续看到旧资源</span></div>',
  "cdn-api-cache":
    '<div class="mk-win"><div class="mk-row"><span style="font-size:12px;font-family:monospace">/api/balance</span><span class="mk-tag red">缓存 1 小时</span></div><span style="font-size:12px;color:var(--red)">账户余额等私有动态数据需要严格的缓存策略与鉴权隔离</span></div>',
  "cdn-html-cache":
    '<div class="mk-win"><div class="mk-row between"><span style="font-size:12px">index.html</span><span class="mk-tag red">缓存 1 年</span></div><span style="font-size:12px;color:var(--text-3)">缓存期过长且没有更新策略时，用户可能继续看到旧版本</span></div>',
  "markdown-ai":
    '<div class="mk-win"><span style="align-self:flex-start;max-width:92%;background:var(--bg-soft);border-radius:8px 8px 8px 2px;padding:5px 8px;font-size:12px;color:var(--text-2);text-align:left"><b style="color:var(--text)">周末计划</b><br>· <b>周六</b>爬山<br>· 周日休息</span><span style="font-size:12px;color:var(--text-3)">许多聊天产品会把 Markdown 风格文本渲染成标题和列表</span></div>',
  "markdown-prompt":
    '<div class="mk-win"><span style="display:block;width:100%;text-align:left;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2);border:1px solid var(--border);border-radius:6px;padding:6px 8px"><b style="color:var(--brand)">#</b> 需求<br><b style="color:var(--brand)">-</b> 首页要吸顶导航<br><b style="color:var(--brand)">-</b> 按钮用蓝色</span><span style="font-size:12px;color:var(--text-3)">用标题和列表表达需求，便于 AI 识别层级</span></div>',
  "markdown-doc":
    '<div class="mk-win"><span style="display:block;width:100%;text-align:left;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)"><span style="color:var(--text-3)">README.md</span><br><b style="color:var(--brand)">#</b> 我的第一个页面<br><b style="color:var(--brand)">##</b> 运行方法<br><b style="color:var(--brand)">-</b> npm install</span><span style="font-size:12px;color:var(--text-3)">纯文本兼容多种编辑器，便于长期保存和查看</span></div>',
  "markdown-paste-bad":
    '<div class="mk-win"><span style="align-self:flex-end;max-width:92%;background:var(--brand-light);border-radius:8px 8px 2px 8px;padding:5px 8px;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text);text-align:left"># 周报 **完成**：首页改版 - 修 bug</span><span style="font-size:12px;color:var(--red)">目标聊天框不解析 Markdown，# 和 ** 会原样显示</span></div>',
  "markdown-word-bad":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span style="width:22px;height:26px;border:1px solid var(--red);border-radius:3px;display:flex;align-items:center;justify-content:center;font-size:12px;color:var(--red)">W</span><span style="font-size:12px;color:var(--text-2)">笔记.md → 另存为 笔记.docx</span></div><span style="font-size:12px;color:var(--red)">转换可能改变 Markdown 结构或转义部分符号</span></div>',
  "markdown-space-bad":
    '<div class="mk-win"><span style="display:block;width:100%;text-align:left;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">价格　　　¥199<br>库存　　　42 件</span><span style="font-size:12px;color:var(--red)">Markdown 会合并连续空格；请使用表格或列表排版</span></div>',
  "markdown-fence-bad":
    '<div class="mk-win"><span style="display:block;width:100%;text-align:left;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">```<br><span style="background:var(--bg-soft)">npm run dev</span><br><span style="background:var(--bg-soft)">下面是正文，却也成了代码</span></span><span style="font-size:12px;color:var(--red)">缺少结束反引号会使后续内容被解析为代码块</span></div>',
  "html-tree":
    '<div class="mk-win"><span style="display:block;width:100%;text-align:left;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--brand)">&lt;body&gt;<br><span style="margin-left:12px">&lt;h1&gt; 标题</span><br><span style="margin-left:12px">&lt;p&gt; 段落</span><br><span style="margin-left:12px">&lt;a&gt; 链接</span></span><span style="font-size:12px;color:var(--text-3)">页面主体由这类嵌套的 HTML 元素组成</span></div>',
  "html-text":
    '<div class="mk-win"><span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-3)">&lt;p&gt;<span style="background:var(--brand-light);color:var(--brand);padding:0 3px;border-radius:3px">我喜欢爬山</span>&lt;/p&gt;</span><span style="font-size:12px;color:var(--text-3)">改文案只动中间的字，别碰尖括号</span></div>',
  "html-head-body":
    '<div class="mk-win"><span style="display:block;width:100%;text-align:left;border:1px dashed var(--border);border-radius:5px;padding:3px 7px;font-size:12px;color:var(--text-3)">&lt;head&gt; 标题、编码等元数据</span><span style="display:block;width:100%;text-align:left;border:1px solid var(--brand);border-radius:5px;padding:3px 7px;font-size:12px;color:var(--text)">&lt;body&gt; 页面可见内容</span></div>',
  "html-nest":
    '<div class="mk-win"><span style="display:block;width:100%;border:1px solid var(--border);border-radius:6px;padding:5px"><span style="display:block;border:1px solid var(--border);border-radius:5px;padding:5px"><span style="display:block;border:1px solid var(--brand);border-radius:4px;padding:3px 6px;font-size:12px;color:var(--brand)">&lt;button&gt;</span></span></span><span style="font-size:12px;color:var(--text-3)">元素可嵌套，形成页面的层级结构</span></div>',
  "html-reading":
    '<div class="mk-win"><span style="align-self:flex-start;font-size:15px;font-weight:700;color:var(--text)">一份给人看的项目报告</span><span style="align-self:flex-start;font-size:12px;color:var(--text-2);text-align:left">清楚的标题、重点、图片和章节<br>让读者快速扫到真正关心的内容</span><span style="font-size:12px;color:var(--text-3)">HTML 把内容变成阅读体验</span></div>',
  "html-share":
    '<div class="mk-win"><span style="display:block;width:100%;border:1px solid var(--border);border-radius:6px;padding:5px 8px;font-size:12px;color:var(--text-2);text-align:left">🔒 report.example.com/launch</span><div class="mk-row" style="width:100%;justify-content:space-between"><b style="font-size:13px">新品发布报告</b><span class="mk-tag blue">打开网页</span></div><span style="font-size:12px;color:var(--text-3)">发一个网址，对方用浏览器就能看</span></div>',
  "html-interactive":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span class="mk-tag gray">▶ 视频</span><span class="mk-tag gray">↗ 链接</span><span class="mk-tag blue">填写表单</span></div><span style="font-size:12px;color:var(--text-3)">页面可提供媒体、链接和表单等交互元素</span></div>',
  "html-from-markdown":
    '<div class="mk-row"><span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)"># 发布计划<br>- 本周上线</span><span style="color:var(--text-3)">→</span><span style="background:var(--bg);border:1px solid var(--border);border-radius:6px;padding:7px 10px"><b style="display:block;font-size:13px">发布计划</b><span style="font-size:12px;color:var(--text-2)">· 本周上线</span></span></div><span style="font-size:12px;color:var(--text-3)">Markdown 负责写，HTML 负责呈现</span>',
  "html-unclosed-bad":
    '<div class="mk-win"><span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">&lt;div&gt; 卡片<br><span style="margin-left:12px;color:var(--red)">后续内容可能仍处于该元素内…</span></span><span style="font-size:12px;color:var(--red)">缺少 &lt;/div&gt; 会使 DOM 结构与预期不一致</span></div>',
  "html-cross-bad":
    '<div class="mk-win"><span style="font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--red)">&lt;b&gt;&lt;i&gt;文字&lt;/b&gt;&lt;/i&gt;</span><span style="font-size:12px;color:var(--red)">标签交叉嵌套，浏览器会按容错规则重排</span></div>',
  "html-head-bad":
    '<div class="mk-win"><span style="display:block;width:100%;text-align:left;border:1px solid var(--red);border-radius:5px;padding:3px 7px;font-size:12px;color:var(--red)">&lt;head&gt; 欢迎来到我的网站</span><span style="font-size:12px;color:var(--red)">结构无效，浏览器可能按容错规则把内容移到 body</span></div>',
  "html-word-bad":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span style="width:22px;height:26px;border:1px solid var(--red);border-radius:3px;display:flex;align-items:center;justify-content:center;font-size:12px;color:var(--red)">W</span><span style="font-size:12px;color:var(--text-2)">index.html → 另存为 .docx</span></div><span style="font-size:12px;color:var(--red)">DOCX 不是 HTML；浏览器不会将其作为网页结构解析</span></div>',
  "git-steps":
    '<div class="mk-row"><span class="mk-tag gray">init 初始化</span><span style="color:var(--text-3)">→</span><span class="mk-tag gray">add 选择改动</span><span style="color:var(--text-3)">→</span><span class="mk-tag blue">commit 记录版本</span></div><span style="font-size:12px;color:var(--text-3)">每完成一个可验证的小步就记录一次</span>',
  "git-commit":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span style="width:8px;height:8px;border-radius:50%;background:var(--brand)"></span><span style="flex:1;border-top:2px solid var(--border)"></span><span style="width:8px;height:8px;border-radius:50%;background:var(--brand)"></span><span style="flex:1;border-top:2px solid var(--border)"></span><span style="width:8px;height:8px;border-radius:50%;background:var(--brand)"></span></div><span style="font-size:12px;color:var(--text-3)">每个稳定小步都可以成为一次提交</span></div>',
  "git-rollback":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span style="width:8px;height:8px;border-radius:50%;background:var(--brand)"></span><span style="flex:1;border-top:2px dashed var(--brand)"></span><span style="width:8px;height:8px;border-radius:50%;background:var(--red)"></span></div><span style="font-size:12px;color:var(--text-3)">改动出现问题时可以回到之前的提交</span></div>',
  "git-github":
    '<div class="mk-row"><span style="font-size:12px;color:var(--text-2)">💻 本地仓库</span><span style="color:var(--text-3);font-size:12px">git push →</span><span style="font-size:12px;color:var(--text-2)">☁️ GitHub</span></div><span style="font-size:12px;color:var(--text-3)">远程仓库保留另一份提交记录</span>',
  "git-nocommit-bad":
    '<div class="mk-win"><i class="mk-line" style="width:85%"></i><i class="mk-line" style="width:70%"></i><i class="mk-line" style="width:78%"></i><i class="mk-line" style="width:60%"></i><span style="font-size:12px;color:var(--red)">长时间没有提交记录，难以恢复稳定版本</span></div>',
  "git-msg-bad":
    '<div class="mk-win"><span style="display:block;width:100%;text-align:left;font-size:12px;color:var(--text-2)">● 111<br>● 改了下<br>● asdf</span><span style="font-size:12px;color:var(--red)">说明含义不清，之后难以定位版本</span></div>',
  "git-delete-bad":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span style="font-size:14px">🗂</span><span style="font-size:12px;color:var(--text-2)">my-first-page</span><span style="flex:1"></span><span style="color:var(--red);font-size:12px">🗑 删除</span></div><span style="font-size:12px;color:var(--red)">删除项目目录会同时丢失本地历史</span></div>',
  "git-secret-bad":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span class="mk-tag red">.env</span><span style="color:var(--text-3);font-size:12px">git push →</span><span style="font-size:12px">☁️</span></div><span style="font-size:12px;color:var(--red)">密钥会进入远程提交历史</span></div>',
  "terminal-dev":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">npm run dev</b></span><span class="terminal-g">✓ Ready in 1.2s</span><span class="terminal-d">→ http://localhost:3000</span></div></div><span style="font-size:12px;color:var(--text-3)">先确认项目目录和脚本，再逐条执行</span>',
  "terminal-cd":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">ls</b> <span class="terminal-d">列出当前目录内容</span></span><span class="terminal-d">index.html  my-first-page</span><span><b class="terminal-p">$</b> <b class="terminal-c">cd my-first-page</b> <span class="terminal-d">进入项目目录</span></span></div></div>',
  "terminal-error":
    '<div class="terminal-win"><div class="terminal-body"><span class="terminal-d">▲ 编译失败</span><span style="border:1px solid #f87171;border-radius:4px;padding:1px 5px;color:#f87171">Error: Cannot find module \'react\'</span><span class="terminal-d">at build (build.js:12)</span></div></div><span style="font-size:12px;color:var(--text-3)">先找第一条可操作错误，并保留命令与上下文</span>',
  "terminal-install":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">npm install</b></span><span class="terminal-d">added 42 packages in 6s</span><span><b class="terminal-p">$</b> <b class="terminal-c">npm run build</b></span><span class="terminal-g">✓ built in 3.2s</span></div></div>',
  "terminal-panic-bad":
    '<div class="terminal-win" style="position:relative"><div class="terminal-body"><span class="terminal-r">Error: …</span><span class="terminal-r">Error: …</span><span class="terminal-d">（多条错误输出）</span></div><span style="position:absolute;top:4px;right:6px;width:14px;height:14px;border-radius:50%;background:var(--red);color:var(--on-status);font-size:12px;display:flex;align-items:center;justify-content:center">✕</span></div><span style="font-size:12px;color:var(--red)">关闭窗口会丢失当前输出；请先记录首条错误和执行命令</span>',
  "terminal-path-bad":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">~/Desktop $</b> <b class="terminal-c">npm run dev</b></span><span class="terminal-r">npm error: no package.json</span></div></div><span style="font-size:12px;color:var(--red)">当前目录没有 package.json；请先进入项目目录</span>',
  "terminal-paste-bad":
    '<div class="terminal-win"><div class="terminal-body"><span class="terminal-d">连续粘贴多条命令…</span><span><b class="terminal-c">npm install</b></span><span class="terminal-r">Error: 网络超时</span><span class="terminal-d">后续命令的结果难以归因</span></div></div><span style="font-size:12px;color:var(--red)">逐条执行并确认结果，便于定位失败步骤</span>',
  "terminal-sudo-bad":
    '<div class="terminal-win"><div class="terminal-body"><span><b class="terminal-p">$</b> <b class="terminal-c">sudo rm -rf</b> <span class="terminal-a">…</span></span><span class="terminal-r">以更高权限执行</span></div></div><span style="font-size:12px;color:var(--red)">未理解错误就加 sudo，可能绕过保护并删除错误目标</span>',
  "npm-json":
    '<div class="mk-win"><span style="display:block;width:100%;text-align:left;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)"><span style="color:var(--text-3)">package.json</span><br><b style="color:var(--brand)">"dependencies"</b>: react, vite<br><b style="color:var(--brand)">"scripts"</b>: dev, build</span><span style="font-size:12px;color:var(--text-3)">清单：装了哪些包、能跑哪些命令</span></div>',
  "npm-install":
    '<div class="npm-term"><div class="npm-tb"><span><b style="color:#4ade80">$</b> <b style="color:#fff">npm install</b></span><span style="color:#8a91a0">⸨░░░░░░⸩ idealTree</span><span style="color:#4ade80">added 42 packages in 6s</span></div></div><span style="font-size:12px;color:var(--text-3)">根据 package.json 和锁文件安装项目依赖</span>',
  "npm-run":
    '<div class="npm-term"><div class="npm-tb"><span><b style="color:#4ade80">$</b> <b style="color:#fff">npm run dev</b></span><span style="color:#8a91a0">&gt; vite</span><span style="color:#4ade80">✓ Ready in 1.2s</span></div></div><span style="font-size:12px;color:var(--text-3)">scripts 里写好的快捷命令</span>',
  "npm-clone":
    '<div class="mk-row"><span style="font-size:12px;color:var(--text-2)">☁️ 克隆项目</span><span style="color:var(--text-3);font-size:12px">→ install →</span><span style="font-size:12px;color:var(--text-2)">📦 仓库重建</span></div><span style="font-size:12px;color:var(--text-3)">清单和锁文件在，可按项目配置重新安装依赖</span>',
  "npm-edit-bad":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span style="font-size:12px">📁 node_modules / react</span><span style="flex:1"></span><span style="color:var(--red);font-size:12px">✎ 手动改</span></div><span style="font-size:12px;color:var(--red)">重新安装依赖时，这类本地改动通常会被替换</span></div>',
  "npm-commit-bad":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span class="mk-tag red">node_modules 380MB</span><span style="color:var(--text-3);font-size:12px">git push →</span></div><span style="font-size:12px;color:var(--red)">大量可重新安装的依赖进入仓库，应由 .gitignore 排除</span></div>',
  "npm-deljson-bad":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span style="font-size:12px;text-decoration:line-through;color:var(--red)">📄 package.json</span><span style="flex:1"></span><span style="color:var(--red);font-size:12px">🗑</span></div><span style="font-size:12px;color:var(--red)">依赖和脚本声明丢失，其他环境无法按项目配置重建</span></div>',
  "npm-hoard-bad":
    '<div class="mk-win"><span style="display:block;width:100%;text-align:left;font-size:12px;color:var(--text-2)">dependencies:<br>react, vue, jquery, lodash, moment, axios, fetch-huh…</span><span style="font-size:12px;color:var(--red)">没有定位原因就增加依赖，会扩大冲突和维护范围</span></div>',
  "env-var-file":
    '<div class="mk-win"><span style="display:block;width:100%;text-align:left;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)"><span style="color:var(--text-3)">.env</span><br><b style="color:var(--brand)">OPENAI_API_KEY</b>=sk-••••••<br><b style="color:var(--brand)">DATABASE_URL</b>=postgres://••••</span><span style="font-size:12px;color:var(--text-3)">本地配置一行一个；敏感值不要提交、截图或转发</span></div>',
  "env-var-code":
    '<div class="mk-win"><span style="display:block;width:100%;text-align:left;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)">const key = <b style="color:var(--brand)">process.env.OPENAI_API_KEY</b></span><span style="font-size:12px;color:var(--text-3)">代码读取变量名；替换配置值通常无需修改代码</span></div>',
  "env-var-gitignore":
    '<div class="mk-win"><span style="display:block;width:100%;text-align:left;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)"><span style="color:var(--text-3)">.gitignore</span><br>node_modules<br><b style="color:var(--brand)">.env</b></span><span style="font-size:12px;color:var(--text-3)">匹配规则的未跟踪文件会被跳过；已跟踪文件要另行处理</span></div>',
  "env-var-prod":
    '<div class="mk-row"><span style="border:1px solid var(--border);border-radius:5px;padding:3px 8px;font-size:12px;color:var(--text-2)">💻 本地 .env</span><span style="border:1px solid var(--border);border-radius:5px;padding:3px 8px;font-size:12px;color:var(--text-2)">☁️ 平台设置页</span></div><span style="font-size:12px;color:var(--text-3)">本地与线上环境分别配置，避免混用凭证和地址</span>',
  "env-var-hardcode-bad":
    '<div class="mk-win"><span style="display:block;width:100%;text-align:left;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--red)">const key = "sk-proj-8fk2…"</span><span style="font-size:12px;color:var(--red)">提交到仓库的密钥可能出现在提交历史、克隆副本或构建产物中</span></div>',
  "env-var-share-bad":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span class="mk-tag red">.env</span><span style="font-size:12px;color:var(--text-2)">→ 转发给同事 / 截图发群</span></div><span style="font-size:12px;color:var(--red)">通过文件或截图分享可能暴露其中的敏感值</span></div>',
  "env-var-front-bad":
    '<div class="mk-win"><span style="font-size:12px;color:var(--text-2)">右键 → 查看网页源代码</span><span style="display:block;width:100%;text-align:left;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--red)">&lt;script&gt; key="sk-…" &lt;/script&gt;</span><span style="font-size:12px;color:var(--red)">写进前端代码后，访问者可能直接读取</span></div>',
  "env-var-restart-bad":
    '<div class="npm-term"><div class="npm-tb"><span style="color:#8a91a0">改了 .env，直接刷新页面…</span><span style="color:#f87171">401 Unauthorized（仍在使用旧 Key）</span></div></div><span style="font-size:12px;color:var(--red)">多数服务需重启或重新部署后才会读取新的环境变量</span>',
  "deployment-build":
    '<div class="mk-row"><span style="font-size:12px;color:var(--text-2)">📄 源码</span><span style="color:var(--text-3);font-size:12px">npm run build →</span><span style="font-size:12px;color:var(--text-2)">📦 dist 成品</span></div><span style="font-size:12px;color:var(--text-3)">这是静态前端的常见流程；有些平台从源码构建或启动服务</span>',
  "deployment-platform":
    '<div class="mk-row"><span class="mk-tag gray">Vercel</span><span class="mk-tag gray">Netlify</span><span class="mk-tag gray">GitHub Pages</span></div><span style="font-size:12px;color:var(--text-3)">选择时核对静态托管能力、权限、配额和计费规则</span>',
  "deployment-auto":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span style="font-size:12px;color:var(--text-2)">git push</span><span style="flex:1;border-top:2px dashed var(--brand)"></span><span style="font-size:12px;color:var(--text-2)">☁️ 自动重新上线</span></div><span style="font-size:12px;color:var(--text-3)">配置了仓库、分支和构建规则后，匹配的 push 才会触发发布</span></div>',
  "deployment-domain":
    '<div class="mk-win"><span style="font-size:12px;color:var(--text-3);text-decoration:line-through">my-app-x8k2.vercel.app</span><span style="font-size:12px;color:var(--brand);font-family:ui-monospace,Menlo,monospace">www.mysite.com</span><span style="font-size:12px;color:var(--text-3)">平台给的网址能换成自己的域名</span></div>',
  "deployment-localhost-bad":
    '<div class="mk-win"><span style="display:block;width:100%;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--red);border:1px solid var(--red);border-radius:5px;padding:3px 7px">http://localhost:3000</span><span style="font-size:12px;color:var(--red)">localhost 是你自己电脑，别人打不开</span></div>',
  "deployment-file-bad":
    '<div class="mk-win"><span style="display:block;width:100%;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--red);border:1px solid var(--red);border-radius:5px;padding:3px 7px">file:///Users/…/index.html</span><span style="font-size:12px;color:var(--red)">file:// 指向本机文件，不等同于可供他人访问的部署地址</span></div>',
  "deployment-nobuild-bad":
    '<div class="mk-row"><span style="font-size:12px;color:var(--text-2)">⚙ 构建命令 / 输出目录填错</span><span style="color:var(--text-3)">→</span><span style="width:44px;height:30px;background:var(--bg);border:1px solid var(--red);border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:12px;color:var(--red)">失败</span></div><span style="font-size:12px;color:var(--red)">平台没找到正确产物，先看构建日志和项目文档</span>',
  "deployment-notest-bad":
    '<div class="mk-win"><span style="display:block;width:60px;height:36px;border:1px dashed var(--red);border-radius:5px;font-size:12px;color:var(--red);display:flex;align-items:center;justify-content:center">图片 404</span><span style="font-size:12px;color:var(--red)">未做线上验收，资源路径和环境变量问题可能影响正式页面</span></div>',
  "database-table":
    '<div class="mk-win"><span style="display:block;width:100%;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--text-2)"><span style="color:var(--text-3)">users 表</span><br>id │ 名字 │ 城市<br>1&nbsp;&nbsp;│ 小狸 │ 深圳<br>2&nbsp;&nbsp;│ 阿机 │ 杭州</span><span style="font-size:12px;color:var(--text-3)">行是记录、列是字段，像 Excel 一样看</span></div>',
  "database-crud":
    '<div class="mk-row"><span class="mk-tag blue">增</span><span class="mk-tag green">查</span><span class="mk-tag orange">改</span><span class="mk-tag red">删</span></div><span style="font-size:12px;color:var(--text-3)">注册=增、列表=查、改资料=改、注销=删</span>',
  "database-hosted":
    '<div class="mk-row"><span class="mk-tag gray">⚡ Supabase · SQL</span><span class="mk-tag gray">🔥 Firebase · 文档</span></div><span style="font-size:12px;color:var(--text-3)">都是托管服务，但数据模型和查询方式不同</span>',
  "database-ai":
    '<div class="mk-win"><span style="font-size:12px;color:var(--text-2)">“找出最近 7 天注册的用户”</span><span style="display:block;width:100%;text-align:left;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--brand)">SELECT * FROM users WHERE …</span><span style="font-size:12px;color:var(--text-3)">可用自然语言说明目标，再审查 AI 生成的 SQL</span></div>',
  "database-memory-bad":
    '<div class="mk-win"><span style="font-size:12px;color:var(--text-2)">用户数据存在页面变量里</span><span style="font-size:12px;color:var(--red)">⟳ 刷新页面后，该内存数据通常会丢失</span></div>',
  "database-excel-bad":
    '<div class="mk-win"><div class="mk-row" style="width:100%"><span style="font-size:12px">📊 用户表.xlsx</span><span style="flex:1"></span><span style="font-size:12px;color:var(--red)">两人同时保存，互相覆盖</span></div><span style="font-size:12px;color:var(--red)">Excel 不是多人在线数据库</span></div>',
  "database-selfhost-bad":
    '<div class="npm-term"><div class="npm-tb"><span><b style="color:#4ade80">$</b> <b style="color:#fff">brew install mysql</b></span><span style="color:#8a91a0">端口 · 权限 · 启动 · 备份</span><span style="color:#f87171">维护范围尚未评估</span></div></div><span style="font-size:12px;color:var(--red)">选择自托管前，先确认部署和维护成本</span>',
  "database-drop-bad":
    '<div class="npm-term"><div class="npm-tb"><span><b style="color:#4ade80">$</b> <b style="color:#fff">DROP TABLE users;</b></span><span style="color:#f87171">1,024 行记录，已删除</span></div></div><span style="font-size:12px;color:var(--red)">没有可用备份时，删除可能无法恢复</span>',
};
