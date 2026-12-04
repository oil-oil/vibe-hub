export const applicationArchitectureScenes = {
  "fe-use-ui":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">浏览器中的用户操作</div>\n  <div class="foundation-boxes"><span class="foundation-box blue"><small>按钮</small><b>保存</b></span><span class="foundation-box "><small>输入框</small><b>oil@example.com</b></span><span class="foundation-box green"><small>操作结果</small><b>✓ 已保存</b></span></div>\n  <div class="foundation-note">页面应根据操作进度和结果提供清晰反馈</div>\n</div>',
  "fe-use-api":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">接口数据 → 页面内容</div>\n  <div class="foundation-compare">\n  <span class=""><small>API 返回</small><b>{ "name": "小林", "plan": "Pro" }</b></span>\n  <i>→</i>\n  <span class="green"><small>页面显示</small><b>小林 · Pro 会员</b></span>\n</div>\n  <div class="foundation-note">前端把机器数据整理成人能读懂的界面</div>\n</div>',
  "fe-use-responsive":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">同一功能，两种屏幕</div>\n  <div class="foundation-boxes"><span class="foundation-box "><small>手机 390px</small><b>单列 · 大按钮</b></span><span class="foundation-box blue"><small>电脑 1440px</small><b>双列 · 完整导航</b></span></div>\n  <div class="foundation-note">不是把电脑页面等比例缩小</div>\n</div>',
  "fe-use-flow":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">先保证关键流程</div>\n  <div class="foundation-flow"><span class="foundation-step blue">填写邮箱</span><span class="foundation-arrow">→</span><span class="foundation-step blue">提交</span><span class="foundation-arrow">→</span><span class="foundation-step green">看到成功</span></div>\n  <div class="foundation-note">动画和阴影可以等流程能用以后再补</div>\n</div>',
  "fe-dont-secret":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">前端资源可被浏览器获取</div>\n  <div class="foundation-code"><span><em>app.js</em></span><span>const DB_PASSWORD = <b class="danger">"admin-123"</b></span><span>const AI_KEY = <b class="danger">"sk-live-••••"</b></span></div>\n  <div class="foundation-note">发送到浏览器的代码和配置不应包含服务端密钥</div>\n</div>',
  "fe-dont-static":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">看起来像按钮，但没有行为</div>\n  <div class="foundation-boxes"><span class="foundation-box blue"><small>画面</small><b>保存</b></span><span class="foundation-box red"><small>点击后</small><b>没有请求 · 没有提示</b></span></div>\n  <div class="foundation-note">视觉完成不等于功能完成</div>\n</div>',
  "fe-dont-rule":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">浏览器里的值可以被修改</div>\n  <div class="foundation-compare">\n  <span class=""><small>页面价格</small><b>¥99</b></span>\n  <i>→</i>\n  <span class="red"><small>改完再提交</small><b>¥1</b></span>\n</div>\n  <div class="foundation-note">价格和权限应由后端基于可信数据重新核对</div>\n</div>',
  "fe-dont-frameworks":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">一个简单页面</div>\n  <div class="foundation-flow"><span class="foundation-step red">React</span><span class="foundation-arrow">→</span><span class="foundation-step red">Vue</span><span class="foundation-arrow">→</span><span class="foundation-step red">jQuery</span><span class="foundation-arrow">→</span><span class="foundation-step red">三套状态库</span></div>\n  <div class="foundation-note">依赖越多，安装、升级和排错越复杂</div>\n</div>',
  "be-use-login":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">需要确认身份并保存数据</div>\n  <div class="foundation-flow"><span class="foundation-step blue">登录表单</span><span class="foundation-arrow">→</span><span class="foundation-step orange">后端验密码</span><span class="foundation-arrow">→</span><span class="foundation-step green">建立会话</span></div>\n  \n</div>',
  "be-use-api":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">一次提交，由后端串起步骤</div>\n  <div class="foundation-flow"><span class="foundation-step blue">校验</span><span class="foundation-arrow">→</span><span class="foundation-step orange">写数据库</span><span class="foundation-arrow">→</span><span class="foundation-step green">发送通知</span></div>\n  <div class="foundation-note">前端只提交一次，并接收最终结果</div>\n</div>',
  "be-use-rules":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">关键规则在服务端再算一遍</div>\n  <div class="foundation-compare">\n  <span class="red"><small>前端传来</small><b>total = ¥1</b></span>\n  <i>→</i>\n  <span class="green"><small>后端重算</small><b>total = ¥99</b></span>\n</div>\n  \n</div>',
  "be-use-flow":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">先画清最小请求流程</div>\n  <div class="foundation-flow"><span class="foundation-step blue">POST /orders</span><span class="foundation-arrow">→</span><span class="foundation-step orange">检查库存</span><span class="foundation-arrow">→</span><span class="foundation-step orange">保存订单</span><span class="foundation-arrow">→</span><span class="foundation-step green">201 成功</span></div>\n  \n</div>',
  "be-dont-static":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">只有文字和图片的介绍页</div>\n  <div class="foundation-compare">\n  <span class=""><small>真正需要</small><b>HTML + CSS</b></span>\n  <i>→</i>\n  <span class="red"><small>额外增加</small><b>服务器 + 数据库</b></span>\n</div>\n  <div class="foundation-note">没有动态数据或服务端能力需求时，应评估后端是否必要</div>\n</div>',
  "be-dont-secret":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">管理密钥进入前端包</div>\n  <div class="foundation-code"><span><em>main.js · 浏览器可获取</em></span><span>SUPABASE_SERVICE_ROLE=<b class="danger">eyJ••••</b></span></div>\n  <div class="foundation-note">获取管理密钥的人可能绕过应用层权限访问或修改数据</div>\n</div>',
  "be-dont-deploy":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">部署成功 ≠ 已经安全</div>\n  <div class="foundation-boxes"><span class="foundation-box green"><small>部署</small><b>✓ Online</b></span><span class="foundation-box red"><small>输入校验</small><b>✕ 缺失</b></span><span class="foundation-box red"><small>权限检查</small><b>✕ 缺失</b></span></div>\n  \n</div>',
  "be-dont-architecture":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">先完成一条请求流程</div>\n  <div class="foundation-compare">\n  <span class="green"><small>第一版</small><b>1 个接口 · 1 张表</b></span>\n  <i>→</i>\n  <span class="red"><small>过早设计</small><b>12 个服务 · 6 个队列</b></span>\n</div>\n  \n</div>',
  "lang-use-node":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">沿用已经熟悉的语法</div>\n  <div class="foundation-boxes"><span class="foundation-box "><small>前端</small><b>app.tsx</b></span><span class="foundation-box blue"><small>后端</small><b>api.ts</b></span></div>\n  <div class="foundation-note">都使用 JavaScript / TypeScript，切换成本较低</div>\n</div>',
  "lang-use-python":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">Python 的常见生态</div>\n  <div class="foundation-flow"><span class="foundation-step blue">读取数据</span><span class="foundation-arrow">→</span><span class="foundation-step orange">调用 AI 模型</span><span class="foundation-arrow">→</span><span class="foundation-step green">返回结果</span></div>\n  <div class="foundation-note">自动化、数据和 AI 库通常更丰富</div>\n</div>',
  "lang-use-context":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">先看现实条件，再选语言</div>\n  <div class="foundation-flow"><span class="foundation-step blue">现有项目</span><span class="foundation-arrow">→</span><span class="foundation-step blue">部署平台</span><span class="foundation-arrow">→</span><span class="foundation-step blue">团队经验</span><span class="foundation-arrow">→</span><span class="foundation-step green">选定一门</span></div>\n  \n</div>',
  "lang-use-basics":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">先会语言，再学框架</div>\n  <div class="foundation-flow"><span class="foundation-step blue">变量与函数</span><span class="foundation-arrow">→</span><span class="foundation-step orange">异步与错误</span><span class="foundation-arrow">→</span><span class="foundation-step green">框架</span></div>\n  \n</div>',
  "lang-dont-feature":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">用户看到的是产品，不是语言</div>\n  <div class="foundation-boxes"><span class="foundation-box green"><small>Node.js 后端</small><b>订单已创建</b></span><span class="foundation-box green"><small>Python 后端</small><b>订单已创建</b></span></div>\n  <div class="foundation-note">语言不会自动让界面更好用</div>\n</div>',
  "lang-dont-switch":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">频繁切换而未完成完整流程</div>\n  <div class="foundation-flow"><span class="foundation-step red">Node: Hello World</span><span class="foundation-arrow">→</span><span class="foundation-step red">Go: Hello World</span><span class="foundation-arrow">→</span><span class="foundation-step red">Rust: Hello World</span></div>\n  <div class="foundation-note">尚未用任一语言完成登录、数据库和部署流程</div>\n</div>',
  "lang-dont-performance":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">先找到真正的慢点</div>\n  <div class="foundation-boxes"><span class="foundation-box green"><small>代码运行</small><b>12ms</b></span><span class="foundation-box red"><small>数据库查询</small><b>420ms</b></span></div>\n  <div class="foundation-note">更换语言不能替代对数据库查询和索引的优化</div>\n</div>',
  "lang-dont-mix":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">不同语言不能直接混写</div>\n  <div class="foundation-code"><span><em>server.js</em></span><span>const user = await db.find() <b class="danger"># JS + Python?</b></span><span><b class="danger">SyntaxError</b></span></div>\n  \n</div>',
  "fw-use-existing":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">先沿用项目结构</div>\n  <div class="foundation-code"><span><em>src/</em></span><span>├─ routes/orders.ts</span><span>├─ services/payment.ts</span><span>└─ app.ts</span></div>\n  <div class="foundation-note">新代码放进团队已经熟悉的位置</div>\n</div>',
  "fw-use-scale":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">规模决定约束</div>\n  <div class="foundation-boxes"><span class="foundation-box green"><small>小型 API</small><b>Express · 少量目录</b></span><span class="foundation-box blue"><small>多人项目</small><b>NestJS · 明确模块</b></span></div>\n  \n</div>',
  "fw-use-docs":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">先跑通官方最小示例</div>\n  <div class="foundation-boxes"><span class="foundation-box green"><small>GET /hello</small><b>200 OK</b></span><span class="foundation-box green"><small>POST /items</small><b>201 Created</b></span><span class="foundation-box orange"><small>错误</small><b>400 Bad Request</b></span></div>\n  \n</div>',
  "fw-use-ai":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">让 AI 交代上下文</div>\n  <div class="foundation-boxes"><span class="foundation-box "><small>放在哪</small><b>routes/orders.ts</b></span><span class="foundation-box "><small>谁调用</small><b>POST /api/orders</b></span><span class="foundation-box green"><small>怎么验</small><b>npm test</b></span></div>\n  \n</div>',
  "fw-dont-name":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">框架不能替你决定业务</div>\n  <div class="foundation-compare">\n  <span class=""><small>换成 NestJS</small><b>✓ 目录更整齐</b></span>\n  <i>→</i>\n  <span class="red"><small>退款规则</small><b>? 仍未定义</b></span>\n</div>\n  \n</div>',
  "fw-dont-mix":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">一条请求穿过三套框架</div>\n  <div class="foundation-flow"><span class="foundation-step red">Next Route</span><span class="foundation-arrow">→</span><span class="foundation-step red">Express</span><span class="foundation-arrow">→</span><span class="foundation-step red">Fastify</span></div>\n  <div class="foundation-note">路由、插件和错误处理各管一套</div>\n</div>',
  "fw-dont-version":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">教程版本与项目版本不一致</div>\n  <div class="foundation-compare">\n  <span class=""><small>旧教程</small><b>Framework v3</b></span>\n  <i>→</i>\n  <span class="red"><small>当前项目</small><b>Framework v5</b></span>\n</div>\n  <div class="foundation-note">先查当前版本的官方文档</div>\n</div>',
  "fw-dont-template":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">模板能启动，但请求流程说不清</div>\n  <div class="foundation-flow"><span class="foundation-step red">请求从哪进？</span><span class="foundation-arrow">→</span><span class="foundation-step red">谁处理？</span><span class="foundation-arrow">→</span><span class="foundation-step red">响应从哪出？</span></div>\n  \n</div>',
  "route-use-method":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">方法说明动作，路径说明对象</div>\n  <div class="foundation-boxes"><span class="foundation-box green"><small>读取用户</small><b>GET /users</b></span><span class="foundation-box blue"><small>创建用户</small><b>POST /users</b></span></div>\n  \n</div>',
  "route-use-params":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">三种参数放在不同位置</div>\n  <div class="foundation-boxes"><span class="foundation-box "><small>路径</small><b>/users/42</b></span><span class="foundation-box "><small>查询</small><b>?tab=orders</b></span><span class="foundation-box blue"><small>请求体</small><b>{ "name": "小林" }</b></span></div>\n  \n</div>',
  "route-use-contract":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">一条端点要写清四件事</div>\n  <div class="foundation-boxes"><span class="foundation-box "><small>输入</small><b>email</b></span><span class="foundation-box green"><small>成功</small><b>201</b></span><span class="foundation-box orange"><small>失败</small><b>400 / 409</b></span><span class="foundation-box "><small>权限</small><b>需登录</b></span></div>\n  \n</div>',
  "route-use-test":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">先单独验证接口</div>\n  <div class="foundation-code"><span>curl -X POST /api/orders</span><span><b class="success">201 Created</b></span><span>{ "orderId": "o_42" }</span></div>\n  \n</div>',
  "route-dont-generic":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">一个端点包办一切</div>\n  <div class="foundation-code"><span>POST /api/doEverything</span><span>{ "action": "maybe-save-or-delete" }</span></div>\n  <div class="foundation-note">端点名称无法清楚表达其读取、修改或删除行为</div>\n</div>',
  "route-dont-method":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">方法和动作相反</div>\n  <div class="foundation-boxes"><span class="foundation-box red"><small>删除</small><b>GET /delete/42</b></span><span class="foundation-box red"><small>读取</small><b>POST /getUser</b></span></div>\n  \n</div>',
  "route-dont-errors":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">只设计成功分支</div>\n  <div class="foundation-flow"><span class="foundation-step green">200 成功</span><span class="foundation-arrow">→</span><span class="foundation-step red">500 失败</span><span class="foundation-arrow">→</span><span class="foundation-step red">缺少恢复提示</span></div>\n  <div class="foundation-note">参数缺失和服务失败也应有明确响应</div>\n</div>',
  "route-dont-secret":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">敏感信息出现在网址里</div>\n  <div class="foundation-code"><span>GET /report?<b class="danger">api_key=sk-live-••••</b></span><span><em>浏览历史 · 访问日志 · 分享截图</em></span></div>\n  \n</div>',
  "sql-use-select":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">先学会读数据</div>\n  <div class="foundation-compare">\n  <span class=""><small>查询</small><b>SELECT * FROM users WHERE id = 42</b></span>\n  <i>→</i>\n  <span class="green"><small>结果</small><b>42 · 小林</b></span>\n</div>\n  \n</div>',
  "sql-use-preview":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">删改前先预览影响范围</div>\n  <div class="foundation-flow"><span class="foundation-step blue">SELECT ... WHERE id=42</span><span class="foundation-arrow">→</span><span class="foundation-step green">确认 1 行</span><span class="foundation-arrow">→</span><span class="foundation-step orange">DELETE</span></div>\n  \n</div>',
  "sql-use-params":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">输入只作为数据</div>\n  <div class="foundation-code"><span>SELECT * FROM users WHERE email = <b>$1</b></span><span>$1 = "oil@example.com"</span></div>\n  <div class="foundation-note">参数不会被当作另一段 SQL 执行</div>\n</div>',
  "sql-use-schema":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">把表结构一起交给 AI</div>\n  <div class="foundation-boxes"><span class="foundation-box "><small>users.id</small><b>uuid</b></span><span class="foundation-box "><small>users.email</small><b>text · unique</b></span><span class="foundation-box green"><small>输出</small><b>解释影响几行</b></span></div>\n  \n</div>',
  "sql-dont-where":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">少了 WHERE 的删除</div>\n  <div class="foundation-compare">\n  <span class="red"><small>执行</small><b>DELETE FROM users</b></span>\n  <i>→</i>\n  <span class="red"><small>影响</small><b>12,480 行被删除</b></span>\n</div>\n  \n</div>',
  "sql-dont-injection":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">把输入直接拼进 SQL</div>\n  <div class="foundation-code"><span>email = <b class="danger">\' OR 1=1 --</b></span><span>SELECT * FROM users WHERE email = \'\' OR 1=1</span></div>\n  \n</div>',
  "sql-dont-prod":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">未确认条件就在生产库执行写操作</div>\n  <div class="foundation-boxes"><span class="foundation-box red"><small>当前环境</small><b>PRODUCTION</b></span><span class="foundation-box red"><small>准备执行</small><b>UPDATE users ...</b></span></div>\n  <div class="foundation-note">先在测试数据或事务中验证</div>\n</div>',
  "sql-dont-label":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">展示文字不能代替稳定字段</div>\n  <div class="foundation-compare">\n  <span class="red"><small>只存</small><b>“高级会员”</b></span>\n  <i>→</i>\n  <span class="green"><small>应该</small><b>plan_id: pro_2026</b></span>\n</div>\n  \n</div>',
  "val-use-rules":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">一眼看清字段规则</div>\n  <div class="foundation-boxes"><span class="foundation-box "><small>email</small><b>必填 · 邮箱格式</b></span><span class="foundation-box "><small>price</small><b>数字 · 大于 0</b></span><span class="foundation-box blue"><small>role</small><b>user / admin</b></span></div>\n  \n</div>',
  "val-use-field":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">错误要指向具体字段</div>\n  <div class="foundation-boxes"><span class="foundation-box "><small>商品价格</small><b>-3</b></span><span class="foundation-box red"><small>输入框下方</small><b>价格必须大于 0</b></span></div>\n  \n</div>',
  "val-use-before-write":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">校验通过才写数据库</div>\n  <div class="foundation-flow"><span class="foundation-step blue">收到输入</span><span class="foundation-arrow">→</span><span class="foundation-step orange">规则检查</span><span class="foundation-arrow">→</span><span class="foundation-step green">写入数据库</span></div>\n  \n</div>',
  "val-use-schema":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">规则集中在一份 Schema</div>\n  <div class="foundation-code"><span>email: string().email()</span><span>price: number().positive()</span><span>role: enum(["user", "admin"])</span></div>\n  \n</div>',
  "val-dont-client":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">页面检查可以被绕过</div>\n  <div class="foundation-flow"><span class="foundation-step red">跳过表单</span><span class="foundation-arrow">→</span><span class="foundation-step red">直接请求 API</span><span class="foundation-arrow">→</span><span class="foundation-step orange">后端仍需校验</span></div>\n  \n</div>',
  "val-dont-200":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">状态码与结果互相矛盾</div>\n  <div class="foundation-boxes"><span class="foundation-box green"><small>HTTP</small><b>200 OK</b></span><span class="foundation-box red"><small>响应内容</small><b>error: invalid email</b></span></div>\n  <div class="foundation-note">前端很容易把失败当成功</div>\n</div>',
  "val-dont-raw":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">不要把内部报错丢给用户</div>\n  <div class="foundation-code"><span><b class="danger">PrismaClientKnownRequestError</b></span><span>at node_modules/runtime/library.js:129:42</span></div>\n  <div class="foundation-note">页面应该显示：暂时无法保存，请稍后重试</div>\n</div>',
  "val-dont-fix":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">不要擅自修改关键数据</div>\n  <div class="foundation-compare">\n  <span class="red"><small>用户输入</small><b>价格 -99</b></span>\n  <i>→</i>\n  <span class="red"><small>系统擅自改成</small><b>价格 99</b></span>\n</div>\n  <div class="foundation-note">应明确拒绝并让用户确认</div>\n</div>',
  "auth-use-provider":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">成熟方案提供常见认证能力</div>\n  <div class="foundation-flow"><span class="foundation-step blue">密码 / 验证码</span><span class="foundation-arrow">→</span><span class="foundation-step orange">身份服务</span><span class="foundation-arrow">→</span><span class="foundation-step green">安全会话</span></div>\n  \n</div>',
  "auth-use-cookie":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">登录 Cookie 的常见保护</div>\n  <div class="foundation-boxes"><span class="foundation-box green"><small>HttpOnly</small><b>脚本不可读</b></span><span class="foundation-box green"><small>Secure</small><b>只走 HTTPS</b></span><span class="foundation-box green"><small>SameSite</small><b>限制跨站携带</b></span></div>\n  \n</div>',
  "auth-use-error":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">失败提示不泄露账号状态</div>\n  <div class="foundation-compare">\n  <span class="red"><small>不推荐</small><b>该邮箱不存在</b></span>\n  <i>→</i>\n  <span class="green"><small>推荐</small><b>账号或密码错误</b></span>\n</div>\n  \n</div>',
  "auth-use-logout":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">退出要让凭证真正失效</div>\n  <div class="foundation-flow"><span class="foundation-step blue">会话有效</span><span class="foundation-arrow">→</span><span class="foundation-step orange">服务端撤销</span><span class="foundation-arrow">→</span><span class="foundation-step green">再次请求 401</span></div>\n  \n</div>',
  "auth-dont-password":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">密码不能明文入库</div>\n  <div class="foundation-code"><span>email: oil@example.com</span><span>password: <b class="danger">123456</b></span></div>\n  <div class="foundation-note">数据库泄露后，明文存储的密码会直接暴露</div>\n</div>',
  "auth-dont-jwt":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">JWT 内容通常可以解码查看</div>\n  <div class="foundation-code"><span>header.payload.signature</span><span>payload: { "email": "oil@example.com" }</span></div>\n  <div class="foundation-note">不要在里面放密码、令牌等敏感信息</div>\n</div>',
  "auth-dont-local":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">改本地变量不能证明身份</div>\n  <div class="foundation-compare">\n  <span class="red"><small>控制台修改</small><b>isLoggedIn = true</b></span>\n  <i>→</i>\n  <span class="green"><small>服务端检查</small><b>没有有效会话 · 401</b></span>\n</div>\n  \n</div>',
  "auth-dont-rate":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">缺少限速的登录接口</div>\n  <div class="foundation-boxes"><span class="foundation-box red"><small>1 分钟</small><b>10,000 次尝试</b></span><span class="foundation-box red"><small>结果</small><b>可持续猜密码</b></span></div>\n  \n</div>',
  "az-use-every":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">每次敏感操作都经过权限判断</div>\n  <div class="foundation-flow"><span class="foundation-step blue">当前用户</span><span class="foundation-arrow">→</span><span class="foundation-step orange">权限规则</span><span class="foundation-arrow">→</span><span class="foundation-step green">允许 / 拒绝</span></div>\n  \n</div>',
  "az-use-owner":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">角色之外，还要看资源关系</div>\n  <div class="foundation-boxes"><span class="foundation-box "><small>当前用户</small><b>u_23</b></span><span class="foundation-box green"><small>文章作者</small><b>u_23</b></span><span class="foundation-box green"><small>结果</small><b>允许编辑</b></span></div>\n  \n</div>',
  "az-use-deny":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">默认拒绝，按需开放</div>\n  <div class="foundation-boxes"><span class="foundation-box red"><small>默认</small><b>DENY</b></span><span class="foundation-box green"><small>明确开放</small><b>viewer → read</b></span></div>\n  \n</div>',
  "az-use-audit":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">管理操作留下记录</div>\n  <div class="foundation-code"><span>16:42 · admin_u7</span><span>disabled user_u23</span><span>reason: repeated abuse</span></div>\n  \n</div>',
  "az-dont-hidden":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">隐藏按钮不等于接口安全</div>\n  <div class="foundation-compare">\n  <span class=""><small>页面</small><b>没有删除按钮</b></span>\n  <i>→</i>\n  <span class="red"><small>直接请求</small><b>DELETE /users/42 → 204</b></span>\n</div>\n  \n</div>',
  "az-dont-trust":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">前端声明的身份可以伪造</div>\n  <div class="foundation-code"><span>POST /api/admin/delete</span><span>{ "userId": "u_23", <b class="danger">"role": "admin"</b> }</span></div>\n  \n</div>',
  "az-dont-all":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">登录不代表能看所有数据</div>\n  <div class="foundation-flow"><span class="foundation-step green">已登录</span><span class="foundation-arrow">→</span><span class="foundation-step red">访问他人账单</span><span class="foundation-arrow">→</span><span class="foundation-step orange">应该 403</span></div>\n  \n</div>',
  "az-dont-scatter":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">同一规则散落多处</div>\n  <div class="foundation-boxes"><span class="foundation-box "><small>users.ts</small><b>检查 admin</b></span><span class="foundation-box red"><small>orders.ts</small><b>忘了检查</b></span><span class="foundation-box red"><small>reports.ts</small><b>规则不同</b></span></div>\n  \n</div>',
  "sl-use-small":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">适合短小、事件驱动的任务</div>\n  <div class="foundation-boxes"><span class="foundation-box blue"><small>HTTP</small><b>提交表单</b></span><span class="foundation-box orange"><small>Webhook</small><b>支付回调</b></span><span class="foundation-box green"><small>Cron</small><b>每日汇总</b></span></div>\n  \n</div>',
  "sl-use-deploy":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">前端与函数一起部署</div>\n  <div class="foundation-flow"><span class="foundation-step blue">git push</span><span class="foundation-arrow">→</span><span class="foundation-step orange">构建页面 + API</span><span class="foundation-arrow">→</span><span class="foundation-step green">获得网址</span></div>\n  <div class="foundation-note">可由平台托管运行环境，仍需管理配置、监控和成本</div>\n</div>',
  "sl-use-stateless":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">状态放到外部服务</div>\n  <div class="foundation-flow"><span class="foundation-step blue">请求</span><span class="foundation-arrow">→</span><span class="foundation-step orange">短时函数</span><span class="foundation-arrow">→</span><span class="foundation-step green">数据库 / 存储</span></div>\n  \n</div>',
  "sl-use-env":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">密钥放平台设置</div>\n  <div class="foundation-boxes"><span class="foundation-box green"><small>环境变量</small><b>AI_API_KEY = ••••••••</b></span><span class="foundation-box green"><small>Git 仓库</small><b>不包含密钥</b></span></div>\n  \n</div>',
  "sl-dont-long":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">任务时间超过函数上限</div>\n  <div class="foundation-compare">\n  <span class=""><small>视频转码</small><b>预计 10 分钟</b></span>\n  <i>→</i>\n  <span class="red"><small>函数上限</small><b>10 秒后超时</b></span>\n</div>\n  \n</div>',
  "sl-dont-memory":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">下一次请求可能换实例</div>\n  <div class="foundation-compare">\n  <span class=""><small>实例 A 内存</small><b>count = 8</b></span>\n  <i>→</i>\n  <span class="red"><small>实例 B 内存</small><b>count = 0</b></span>\n</div>\n  <div class="foundation-note">需要保留的数据应该写入数据库或缓存</div>\n</div>',
  "sl-dont-limits":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">上线前先看平台限制</div>\n  <div class="foundation-boxes"><span class="foundation-box orange"><small>超时</small><b>10s</b></span><span class="foundation-box "><small>区域</small><b>sin1</b></span><span class="foundation-box "><small>并发</small><b>100</b></span><span class="foundation-box red"><small>本月调用</small><b>82%</b></span></div>\n  \n</div>',
  "sl-dont-lockin":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">业务逻辑被平台 API 包住</div>\n  <div class="foundation-code"><span>vercel.only.doBusinessRule()</span><span>cloudflare.only.saveOrder()</span></div>\n  <div class="foundation-note">平台专用 API 过多会提高迁移或重构核心规则的成本</div>\n</div>',
  "log-use-fields":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">一条可定位的日志</div>\n  <div class="foundation-code"><span>12:08:31 <b>INFO</b> req_8fa2</span><span>POST /api/orders · <b class="success">201</b> · 184ms</span></div>\n  \n</div>',
  "log-use-split":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">用户和开发者看到不同层次</div>\n  <div class="foundation-boxes"><span class="foundation-box "><small>页面提示</small><b>暂时无法保存，请重试</b></span><span class="foundation-box blue"><small>服务端日志</small><b>DB timeout · stack trace</b></span></div>\n  \n</div>',
  "log-use-search":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">用 request id 串起一次请求</div>\n  <div class="foundation-code"><span><b>req_8fa2</b> · request received</span><span><b>req_8fa2</b> · payment checked</span><span><b>req_8fa2</b> · order created</span></div>\n  \n</div>',
  "log-use-alert":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">从单条日志上升到监控</div>\n  <div class="foundation-boxes"><span class="foundation-box red"><small>过去 5 分钟</small><b>错误率 8.2%</b></span><span class="foundation-box orange"><small>告警</small><b>已通知值班人员</b></span></div>\n  \n</div>',
  "log-dont-secret":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">日志中不能记录敏感信息</div>\n  <div class="foundation-code"><span>password=<b class="danger">123456</b></span><span>token=<b class="danger">eyJhbGciOi••••</b></span><span>cookie=<b class="danger">session=••••</b></span></div>\n  \n</div>',
  "log-dont-vague":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">这条日志无法帮助排错</div>\n  <div class="foundation-code"><span>16:42:09 <b class="danger">ERROR 出错了</b></span><span><em>缺少请求、动作、对象和原因</em></span></div>\n  \n</div>',
  "log-dont-handle":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">打印错误后仍返回成功</div>\n  <div class="foundation-flow"><span class="foundation-step red">数据库失败</span><span class="foundation-arrow">→</span><span class="foundation-step orange">console.error</span><span class="foundation-arrow">→</span><span class="foundation-step red">200 OK</span></div>\n  <div class="foundation-note">日志不能代替重试、回滚或失败响应</div>\n</div>',
  "log-dont-noise":
    '<div class="foundation-scene">\n  <div class="foundation-scene-head">调试日志淹没真正的问题</div>\n  <div class="foundation-boxes"><span class="foundation-box red"><small>每天</small><b>1,280 万行 DEBUG</b></span><span class="foundation-box red"><small>真正错误</small><b>3 行，被噪音盖住</b></span></div>\n  \n</div>',
};
