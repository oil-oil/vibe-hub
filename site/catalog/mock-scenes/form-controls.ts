export const formControlScenes = {
  "ta-comment":
    '<div class="mk-win"><span class="mk-textarea">这段说明清楚，便于理解。</span><div class="mk-row" style="justify-content:flex-end"><span class="mk-btn primary">发布</span></div></div>',
  "ta-prompt":
    '<div class="mk-win"><span class="mk-textarea">帮我把这段文案改得更口语化，保留原意……<i class="mk-line" style="width:70%"></i></span><div class="mk-row" style="justify-content:space-between"><span class="mk-tag blue">AI</span><span class="mk-btn primary">生成</span></div></div>',
  "ta-count":
    '<div class="mk-win"><span class="mk-textarea">这个组件的交互设计得很细致……</span><div class="mk-row" style="justify-content:flex-end"><span style="font-size:12px;color:var(--text-3)">48 / 500</span></div></div>',
  "ta-richtext":
    '<div class="mk-win"><span class="mk-textarea">我想把这段话加粗，再插一张图……</span><span style="font-size:12px;color:var(--red)">纯文本框不支持富文本编辑</span></div>',
  "ta-wall":
    '<div class="mk-win"><span class="mk-textarea"><i class="mk-line" style="width:95%"></i><i class="mk-line" style="width:88%"></i><i class="mk-line" style="width:92%"></i><i class="mk-line" style="width:60%"></i></span><span style="font-size:12px;color:var(--red)">一大段只读内容放进灰框，看起来像没填完的表单</span></div>',
  "num-cart":
    '<div class="mk-win"><div class="mk-row between"><span style="color:var(--text)">机械键盘</span><span style="flex:1"></span><span class="mk-btn outline">−</span><span class="mk-input" style="min-width:40px;justify-content:center">2</span><span class="mk-btn outline">＋</span></div></div>',
  "num-stock":
    '<div class="mk-win"><div class="mk-row "><span style="width:34px;color:var(--text-3)">库存</span><span class="mk-btn outline">−</span><span class="mk-input" style="min-width:40px;justify-content:center">50</span><span class="mk-btn outline">＋</span></div></div>',
  "num-range":
    '<div class="mk-win"><div class="mk-row "><span class="mk-btn outline">−</span><span class="mk-input" style="min-width:40px;justify-content:center">1</span><span class="mk-btn outline">＋</span></div><span style="font-size:12px;color:var(--text-3)">最小 1、最大 99，超出会被拦下</span></div>',
  "num-price":
    '<div class="mk-win"><div class="mk-row "><span style="width:34px;color:var(--text-3)">价格</span><span class="mk-input" style="min-width:64px;justify-content:center">19.90</span><span style="color:var(--text-3)">元</span></div><span style="font-size:12px;color:var(--text-3)">自动保留两位小数</span></div>',
  "num-phone":
    '<div class="mk-win"><div class="mk-row "><span style="width:34px;color:var(--text-3)">手机</span><span class="mk-btn outline">−</span><span class="mk-input" style="min-width:40px;justify-content:center">138****6688</span><span class="mk-btn outline">＋</span></div><span style="font-size:12px;color:var(--red)">手机号又不能加减</span></div>',
  "num-slider":
    '<div class="mk-row "><span style="color:var(--text-3)">预算</span><span class="mk-progress" style="width:110px"><i style="width:45%"></i></span><span style="color:var(--text-2)">≈ 450</span></div>',
  "num-date":
    '<div class="mk-win"><div class="mk-row "><span class="mk-input">2026-07-21 📅</span></div><span style="font-size:12px;color:var(--text-3)">日期有专门的选择器</span></div>',
  "num-big":
    '<div class="mk-win"><div class="mk-row "><span class="mk-btn outline">−</span><span class="mk-input" style="min-width:40px;justify-content:center">12,800</span><span class="mk-btn outline">＋</span></div><span style="font-size:12px;color:var(--red)">数值范围较大，应支持直接输入</span></div>',
  "radio-pay":
    '<div class="mk-win"><div class="mk-row "><span class="mk-choice"><i class="mk-radio on"></i>支付宝</span></div><div class="mk-row "><span class="mk-choice"><i class="mk-radio "></i>微信支付</span></div><div class="mk-row "><span class="mk-choice"><i class="mk-radio "></i>银行卡</span></div></div>',
  "radio-rich":
    '<div class="mk-win"><div class="mk-row "><span class="mk-choice"><i class="mk-radio on"></i>标准配送 <span style="color:var(--text-3)">免费 · 约 3 天</span></span></div><div class="mk-row "><span class="mk-choice"><i class="mk-radio "></i>加急配送 <span style="color:var(--text-3)">¥8 · 明天到</span></span></div></div>',
  "radio-many":
    '<div class="mk-win"><div class="mk-row"><span class="mk-choice"><i class="mk-radio "></i>北京</span><span class="mk-choice"><i class="mk-radio on"></i>上海</span><span class="mk-choice"><i class="mk-radio "></i>广州</span><span class="mk-choice"><i class="mk-radio "></i>深圳</span><span class="mk-choice"><i class="mk-radio "></i>杭州</span><span class="mk-choice"><i class="mk-radio "></i>成都</span><span class="mk-choice"><i class="mk-radio "></i>武汉</span><span class="mk-choice"><i class="mk-radio "></i>西安</span><span class="mk-choice"><i class="mk-radio "></i>…</span></div><span style="font-size:12px;color:var(--red)">选项过多，难以快速比较</span></div>',
  "radio-agree":
    '<div class="mk-win"><div class="mk-row "><span class="mk-choice"><i class="mk-radio on"></i>我已阅读并同意<span style="color:var(--brand)">《用户协议》</span></span></div><span style="font-size:12px;color:var(--red)">只有一个选项，不需要使用单选组</span></div>',
  "radio-multi":
    '<div class="mk-win"><div class="mk-row "><span class="mk-choice"><i class="mk-radio on"></i>前端</span><span class="mk-choice"><i class="mk-radio on"></i>后端</span><span class="mk-choice"><i class="mk-radio "></i>设计</span></div><span style="font-size:12px;color:var(--red)">需要多选时应使用复选框</span></div>',
  "radio-nocancel":
    '<div class="mk-win"><div class="mk-row "><span class="mk-choice"><i class="mk-radio on"></i>男</span><span class="mk-choice"><i class="mk-radio "></i>女</span></div><span style="font-size:12px;color:var(--red)">点过的单选取消不掉</span></div>',
  "check-filter":
    '<div class="mk-win"><div class="mk-row "><span style="color:var(--text-3)">筛选</span><span class="mk-choice"><i class="mk-box on"></i>前端</span><span class="mk-choice"><i class="mk-box on"></i>后端</span><span class="mk-choice"><i class="mk-box "></i>设计</span></div><i class="mk-line" style="width:75%"></i></div>',
  "check-interest":
    '<div class="mk-win"><div class="mk-row "><span class="mk-choice"><i class="mk-box on"></i>音乐</span><span class="mk-choice"><i class="mk-box "></i>电影</span><span class="mk-choice"><i class="mk-box on"></i>运动</span><span class="mk-choice"><i class="mk-box "></i>读书</span><span class="mk-choice"><i class="mk-box "></i>游戏</span></div></div>',
  "check-all":
    '<div class="mk-win"><div class="mk-row "><span class="mk-choice"><i class="mk-box on"></i>全选</span></div><div class="mk-row "><span style="width:12px"></span><span class="mk-choice"><i class="mk-box on"></i>设计稿.sketch</span></div><div class="mk-row "><span style="width:12px"></span><span class="mk-choice"><i class="mk-box on"></i>需求文档.md</span></div></div>',
  "check-vs-radio":
    '<div class="mk-win"><div class="mk-row "><span class="mk-choice"><i class="mk-box on"></i>选项 A</span><span class="mk-choice"><i class="mk-box on"></i>选项 B</span></div><span style="font-size:12px;color:var(--red)">互斥选项不应使用复选框</span></div>',
  "check-autosave":
    '<div class="mk-win"><div class="mk-row "><span class="mk-choice"><i class="mk-box on"></i>自动保存</span></div><span style="font-size:12px;color:var(--red)">切换后应提供明确的生效反馈</span></div>',
  "check-action":
    '<div class="mk-win"><div class="mk-row "><span class="mk-choice"><i class="mk-box on"></i>提交订单</span></div><span style="font-size:12px;color:var(--red)">复选框不是按钮，点它不会“提交”</span></div>',
  "check-many":
    '<div class="mk-win"><div class="mk-row"><span class="mk-choice"><i class="mk-box on"></i>北京</span><span class="mk-choice"><i class="mk-box on"></i>上海</span><span class="mk-choice"><i class="mk-box "></i>广州</span><span class="mk-choice"><i class="mk-box "></i>深圳</span><span class="mk-choice"><i class="mk-box "></i>杭州</span><span class="mk-choice"><i class="mk-box "></i>成都</span><span class="mk-choice"><i class="mk-box "></i>武汉</span><span class="mk-choice"><i class="mk-box "></i>西安</span><span class="mk-choice"><i class="mk-box "></i>南京</span><span class="mk-choice"><i class="mk-box "></i>…</span></div><span style="font-size:12px;color:var(--red)">大量选项平铺，占用过多空间</span></div>',
  "sld-volume":
    '<div class="mk-row "><span style="color:var(--text-2)">🔊</span><span class="mk-progress" style="width:110px"><i style="width:60%"></i></span><span style="color:var(--text-3)">60</span></div>',
  "sld-price":
    '<div class="mk-win"><div class="mk-row "><span style="color:var(--text-3)">价格</span><span class="mk-progress" style="width:110px"><i style="width:50%;margin-left:25%"></i></span></div><div class="mk-row "><span style="color:var(--text-2)">¥100 — ¥300</span></div></div>',
  "sld-level":
    '<div class="mk-win"><div class="mk-row "><span style="width:46px;color:var(--text-3)">创作强度</span><span class="mk-progress" style="width:110px"><i style="width:70%"></i></span><span style="color:var(--text-2)">较强</span></div></div>',
  "sld-brightness":
    '<div class="mk-row "><span style="color:var(--text-2)">☀</span><span class="mk-progress" style="width:110px"><i style="width:80%"></i></span></div>',
  "sld-exact":
    '<div class="mk-row "><span class="mk-progress" style="width:110px"><i style="width:63%"></i></span><span style="font-size:12px;color:var(--red)">需要精确数值时，应配合数字输入框</span></div>',
  "sld-few":
    '<div class="mk-row "><span class="mk-progress" style="width:110px"><i style="width:33%"></i></span><span style="font-size:12px;color:var(--red)">只有少量离散档位时，可直接列出选项</span></div>',
  "sld-huge":
    '<div class="mk-win"><div class="mk-row "><span class="mk-progress" style="width:110px"><i style="width:2%"></i></span><span style="color:var(--text-2)">2,431 / 100,000</span></div><span style="font-size:12px;color:var(--red)">范围跨度过大，拖动难以定位目标值</span></div>',
  "sld-date":
    '<div class="mk-win"><div class="mk-row "><span class="mk-progress" style="width:110px"><i style="width:40%"></i></span><span style="color:var(--text-2)">7 月 12 日</span></div><span style="font-size:12px;color:var(--red)">日期应使用日期选择器</span></div>',
  "rate-product":
    '<div class="mk-win"><div class="mk-row between"><span style="color:var(--text)">蓝牙耳机</span><span style="flex:1"></span><span style="color:var(--warning)">★</span><span style="color:var(--warning)">★</span><span style="color:var(--warning)">★</span><span style="color:var(--warning)">★</span><span style="color:var(--text-3)">★</span><span style="color:var(--text-3)">4.0</span></div><i class="mk-line" style="width:80%"></i></div>',
  "rate-satis":
    '<div class="mk-win"><div class="mk-row "><span style="color:var(--text-2)">请为本次服务评分</span></div><div class="mk-row "><span style="color:var(--warning)">★</span><span style="color:var(--warning)">★</span><span style="color:var(--warning)">★</span><span style="color:var(--warning)">★</span><span style="color:var(--warning)">★</span></div></div>',
  "rate-half":
    '<div class="mk-row "><span style="color:var(--warning)">★</span><span style="color:var(--warning)">★</span><span style="color:var(--warning)">★</span><span style="background:linear-gradient(90deg,var(--warning) 50%,#d8dade 50%);-webkit-background-clip:text;background-clip:text;color:transparent">★</span><span style="color:var(--text-3)">★</span><span style="color:var(--text-2)">3.5 分</span></div>',
  "rate-avg":
    '<div class="mk-win"><div class="mk-row "><span style="color:var(--warning)">★</span><span style="color:var(--warning)">★</span><span style="color:var(--warning)">★</span><span style="color:var(--warning)">★</span><span style="color:var(--text-3)">★</span><b style="color:var(--text)">评分</b><span style="color:var(--text-3)">样本量与统计口径</span></div><i class="mk-line" style="width:70%"></i></div>',
  "rate-like":
    '<div class="mk-row "><span class="mk-btn outline">♥ 赞同</span><span style="font-size:12px;color:var(--text-3)">只有正负反馈时，使用点赞或点踩更合适</span></div>',
  "rate-nps":
    '<div class="mk-win"><div class="mk-row "><span style="color:var(--text-2)">推荐意愿评分</span></div><div class="mk-row "><span style="color:var(--warning)">★</span><span style="color:var(--warning)">★</span><span style="color:var(--warning)">★</span><span style="color:var(--warning)">★</span><span style="color:var(--warning)">★</span><span style="color:var(--warning)">★</span><span style="color:var(--warning)">★</span><span style="color:var(--text-3)">★</span><span style="color:var(--text-3)">★</span><span style="color:var(--text-3)">★</span></div><span style="font-size:12px;color:var(--red)">选项较多且需要逐一计数时，应使用更适合的控件</span></div>',
  "rate-text":
    '<div class="mk-win"><div class="mk-row "><span style="color:var(--warning)">★</span><span style="color:var(--warning)">★</span><span style="color:var(--text-3)">★</span><span style="color:var(--text-3)">★</span><span style="color:var(--text-3)">★</span></div><span class="mk-textarea">请说明评分原因……</span></div>',
  "rate-count":
    '<div class="mk-win"><div class="mk-row "><span style="color:var(--text-3)">购买数量</span><span style="color:var(--warning)">★</span><span style="color:var(--warning)">★</span><span style="color:var(--warning)">★</span><span style="color:var(--text-3)">★</span><span style="color:var(--text-3)">★</span></div><span style="font-size:12px;color:var(--red)">数量应使用数字输入控件</span></div>',
  "ac-suggest":
    '<div class="mk-row"><span class="mk-input focus">vibe</span><div class="mk-drop"><span class="mk-opt on"><b style="color:var(--brand)">vibe</b> coding 入门</span><span class="mk-opt"><b style="color:var(--brand)">vibe</b>-ui-guide</span><span class="mk-opt"><b style="color:var(--brand)">vibe</b> 设计规范</span></div></div>',
  "ac-email":
    '<div class="mk-row"><span class="mk-input focus">oil-oil@</span><div class="mk-drop"><span class="mk-opt on">oil-oil@<b style="color:var(--brand)">gmail.com</b></span><span class="mk-opt">oil-oil@<b style="color:var(--brand)">qq.com</b></span><span class="mk-opt">oil-oil@<b style="color:var(--brand)">163.com</b></span></div></div>',
  "ac-history":
    '<div class="mk-win"><span class="mk-input focus"><em>🔍 搜索组件…</em></span><div class="mk-row" style="gap:6px"><span style="font-size:12px;color:var(--text-3)">最近搜索</span><span class="mk-tag gray">日期选择器</span><span class="mk-tag gray">表单校验</span></div></div>',
  "ac-command":
    '<div class="mk-win"><span class="mk-input focus">⌘ 新建</span><div class="mk-drop" style="width:100%"><span class="mk-opt on">➕ 新建项目</span><span class="mk-opt">📄 新建文档</span><span class="mk-opt">📁 新建文件夹</span></div></div>',
  "ac-mismatch":
    '<div class="mk-win"><div class="mk-row"><span style="width:34px;color:var(--text-3)">城市</span><span class="mk-input">深圳s</span></div><span style="font-size:12px;color:var(--red)">错误值仍能提交，会影响后续统计</span></div>',
  "casc-org":
    '<div class="mk-row"><span class="mk-select">技术中心 / 前端组<i class="mk-caret"></i></span><span class="mk-casc"><span class="mk-opt on">技术中心 ▸</span><span class="mk-opt on">平台研发 ▸</span><span class="mk-opt">前端组</span></span></div>',
  "casc-category":
    '<div class="mk-row"><span class="mk-casc"><span class="mk-opt on">数码电器 ▸</span><span class="mk-opt on">手机通讯 ▸</span><span class="mk-opt">智能手机</span></span></div>',
  "casc-path":
    '<div class="mk-win"><div class="mk-row"><span style="width:34px;color:var(--text-3)">地址</span><span class="mk-select">广东省 / 深圳市 / 南山区<i class="mk-caret"></i></span></div><span style="font-size:12px;color:var(--text-3)">回显完整路径，选了哪一目了然</span></div>',
  "casc-flat":
    '<div class="mk-row"><span class="mk-casc"><span class="mk-opt on">进行中 ▸</span><span class="mk-opt">进行中</span></span><span style="font-size:12px;color:var(--red);max-width:100px">数据只有一层，不需要增加二级菜单</span></div>',
  "casc-search":
    '<div class="mk-win"><span class="mk-input focus">南山</span><div class="mk-drop" style="width:100%"><span class="mk-opt on">广东省 / 深圳市 / <b style="color:var(--brand)">南山</b>区</span><span class="mk-opt">广东省 / 广州市 / <b style="color:var(--brand)">南山</b>街道</span></div></div>',
  "ts-dept":
    '<div class="mk-row"><span class="mk-select">研发部 ×2<i class="mk-caret"></i></span><div class="mk-drop" style="width:128px"><span class="mk-opt on">☑ 研发部</span><span class="mk-opt" style="padding-left:18px">☑ 前端组</span><span class="mk-opt" style="padding-left:18px">☐ 后端组</span><span class="mk-opt">☐ 设计部</span></div></div>',
  "ts-cat":
    '<div class="mk-row"><div class="mk-drop" style="width:128px"><span class="mk-opt on">☑ 服饰</span><span class="mk-opt" style="padding-left:18px">☑ 男装</span><span class="mk-opt" style="padding-left:30px">☑ 衬衫</span><span class="mk-opt">☐ 数码</span><span class="mk-opt on">☑ 家居</span></div><span style="font-size:12px;color:var(--text-3);max-width:96px">跨大类勾了 3 个分类</span></div>',
  "ts-parent":
    '<div class="mk-win"><div class="mk-row" style="gap:6px"><span style="color:var(--text-2)">☑ 研发部</span><span style="font-size:12px;color:var(--text-3)">→ 自动带上整个分支</span></div><div class="mk-row" style="gap:6px"><span class="mk-tag blue">研发部 ×</span><span class="mk-tag blue">前端组 ×</span><span class="mk-tag blue">后端组 ×</span></div></div>',
  "ts-search":
    '<div class="mk-row"><div class="mk-drop" style="width:150px"><span class="mk-input focus" style="min-width:0;width:calc(100% - 8px);margin:2px 4px 4px">前端</span><span class="mk-opt on">研发部 / <b style="color:var(--brand)">前端</b>组</span><span class="mk-opt">设计部 / <b style="color:var(--brand)">前端</b>体验组</span></div></div>',
  "ts-view":
    '<div class="mk-win"><div class="mk-row" style="gap:6px"><span style="color:var(--text-3)">▾</span><span style="color:var(--text)">研发部</span></div><div class="mk-row" style="gap:6px;padding-left:16px"><span style="color:var(--text-3)">▸</span><span style="color:var(--text)">前端组</span></div><span style="font-size:12px;color:var(--red)">只想看看组织结构，却被要求先选一项</span></div>',
  "ts-fake":
    '<div class="mk-row"><div class="mk-drop" style="width:110px"><span class="mk-opt">▾ 北京</span><span class="mk-opt" style="padding-left:18px">上海</span><span class="mk-opt" style="padding-left:18px">广州</span></div><span style="font-size:12px;color:var(--red);max-width:100px">城市间没有父子关系，层级是硬编的</span></div>',
  "dp-single":
    '<div class="mk-row"><span class="mk-select">2026-07-21<i class="mk-caret"></i></span><div class="mk-drop" style="width:126px;padding:6px 8px"><div style="font-size:12px;font-weight:600;color:var(--text);text-align:center;padding-bottom:3px">2026 年 7 月</div><div style="display:grid;grid-template-columns:repeat(7,1fr);font-size:12px;color:var(--text-3);text-align:center;padding-bottom:2px"><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span><span>日</span></div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:1px;font-size:12px;color:var(--text-2);text-align:center"><span style="padding:1.5px 0;border-radius:3px;">20</span><span style="padding:1.5px 0;border-radius:3px;background:var(--brand);color:var(--on-brand)">21</span><span style="padding:1.5px 0;border-radius:3px;">22</span><span style="padding:1.5px 0;border-radius:3px;">23</span><span style="padding:1.5px 0;border-radius:3px;">24</span><span style="padding:1.5px 0;border-radius:3px;">25</span><span style="padding:1.5px 0;border-radius:3px;">26</span></div></div></div>',
  "dp-range":
    '<div class="mk-win"><div class="mk-row" style="gap:6px"><span class="mk-select">07-10</span><span style="color:var(--text-3)">→</span><span class="mk-select">07-17</span></div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:1px;font-size:12px;color:var(--text-2);text-align:center"><span style="padding:1.5px 0;border-radius:3px;background:var(--brand);color:var(--on-brand)">10</span><span style="padding:1.5px 0;border-radius:3px;background:var(--brand-light);color:var(--brand)">11</span><span style="padding:1.5px 0;border-radius:3px;background:var(--brand-light);color:var(--brand)">12</span><span style="padding:1.5px 0;border-radius:3px;background:var(--brand-light);color:var(--brand)">13</span><span style="padding:1.5px 0;border-radius:3px;background:var(--brand-light);color:var(--brand)">14</span><span style="padding:1.5px 0;border-radius:3px;background:var(--brand-light);color:var(--brand)">15</span><span style="padding:1.5px 0;border-radius:3px;background:var(--brand-light);color:var(--brand)">16</span><span style="padding:1.5px 0;border-radius:3px;background:var(--brand);color:var(--on-brand)">17</span></div></div>',
  "dp-disabled":
    '<div class="mk-row"><span class="mk-select">选个预约日<i class="mk-caret"></i></span><div class="mk-drop" style="width:126px;padding:6px 8px"><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:1px;font-size:12px;color:var(--text-2);text-align:center"><span style="padding:1.5px 0;border-radius:3px;color:var(--text-3);opacity:.5;text-decoration:line-through">19</span><span style="padding:1.5px 0;border-radius:3px;color:var(--text-3);opacity:.5;text-decoration:line-through">20</span><span style="padding:1.5px 0;border-radius:3px;background:var(--brand);color:var(--on-brand)">21</span><span style="padding:1.5px 0;border-radius:3px;">22</span><span style="padding:1.5px 0;border-radius:3px;">23</span><span style="padding:1.5px 0;border-radius:3px;">24</span><span style="padding:1.5px 0;border-radius:3px;">25</span></div><span style="font-size:12px;color:var(--text-3)">过去的日子不可选</span></div></div>',
  "dp-quick":
    '<div class="mk-win"><div class="mk-row" style="gap:6px"><span class="mk-tag blue">今天</span><span class="mk-tag gray">最近 7 天</span><span class="mk-tag gray">最近 30 天</span></div><div class="mk-row"><span class="mk-select">07-15 ~ 07-21<i class="mk-caret"></i></span></div></div>',
  "dp-manual":
    '<div class="mk-win"><div class="mk-row"><span style="width:34px;color:var(--text-3)">日期</span><span class="mk-input" style="border-color:var(--red)">2026/7/32</span></div><span style="font-size:12px;color:var(--red)">手输的日期，格式和日子都能错</span></div>',
  "dp-coarse":
    '<div class="mk-row"><div class="mk-drop" style="width:126px;padding:6px 8px"><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:1px;font-size:12px;color:var(--text-2);text-align:center"><span style="padding:1.5px 0;border-radius:3px;">13</span><span style="padding:1.5px 0;border-radius:3px;">14</span><span style="padding:1.5px 0;border-radius:3px;">15</span><span style="padding:1.5px 0;border-radius:3px;">16</span><span style="padding:1.5px 0;border-radius:3px;">17</span><span style="padding:1.5px 0;border-radius:3px;">18</span><span style="padding:1.5px 0;border-radius:3px;">19</span></div></div><span style="font-size:12px;color:var(--red);max-width:100px">仅需粗粒度范围时，完整日历增加操作成本</span></div>',
  "tp-meeting":
    '<div class="mk-row"><span class="mk-select">14:30<i class="mk-caret"></i></span><div style="display:flex;background:var(--bg);border:1px solid var(--border);border-radius:6px;box-shadow:0 4px 14px rgba(29,33,41,.12);overflow:hidden"><div style="display:flex;flex-direction:column"><span class="mk-opt " style="text-align:center">13</span><span class="mk-opt on" style="text-align:center">14</span><span class="mk-opt " style="text-align:center">15</span></div><div style="width:1px;background:var(--border-light)"></div><div style="display:flex;flex-direction:column"><span class="mk-opt " style="text-align:center">00</span><span class="mk-opt on" style="text-align:center">30</span><span class="mk-opt " style="text-align:center">45</span></div></div></div>',
  "tp-range":
    '<div class="mk-win"><div class="mk-row" style="gap:6px"><span style="width:44px;color:var(--text-3)">营业时间</span><span class="mk-select">09:00</span><span style="color:var(--text-3)">→</span><span class="mk-select">18:00</span></div></div>',
  "tp-cron":
    '<div class="mk-win"><div class="mk-row" style="gap:6px"><span style="color:var(--text-2)">每天</span><span class="mk-select">09:00<i class="mk-caret"></i></span><span style="color:var(--text-2)">自动同步数据</span></div></div>',
  "tp-step":
    '<div class="mk-row"><div style="display:flex;background:var(--bg);border:1px solid var(--border);border-radius:6px;box-shadow:0 4px 14px rgba(29,33,41,.12);overflow:hidden"><div style="display:flex;flex-direction:column"><span class="mk-opt " style="text-align:center">09:00</span><span class="mk-opt on" style="text-align:center">09:30</span><span class="mk-opt " style="text-align:center">10:00</span><span class="mk-opt " style="text-align:center">10:30</span></div></div><span style="font-size:12px;color:var(--text-3);max-width:96px">每 30 分钟一档，不会选出 09:17</span></div>',
  "tp-datetime":
    '<div class="mk-row"><span class="mk-select">14:30<i class="mk-caret"></i></span><span style="font-size:12px;color:var(--red);max-width:110px">需要具体时刻时，还应提供日期</span></div>',
  "tp-coarse":
    '<div class="mk-row"><div style="display:flex;background:var(--bg);border:1px solid var(--border);border-radius:6px;box-shadow:0 4px 14px rgba(29,33,41,.12);overflow:hidden"><div style="display:flex;flex-direction:column"><span class="mk-opt on" style="text-align:center">上午</span><span class="mk-opt " style="text-align:center">下午</span><span class="mk-opt " style="text-align:center">晚上</span></div><div style="width:1px;background:var(--border-light)"></div><div style="display:flex;flex-direction:column"><span class="mk-opt on" style="text-align:center">00</span><span class="mk-opt " style="text-align:center">30</span></div></div><span style="font-size:12px;color:var(--red);max-width:100px">选「上午」而已，分钟级面板太重</span></div>',
  "tp-text":
    '<div class="mk-win"><div class="mk-row"><span style="width:34px;color:var(--text-3)">时间</span><span class="mk-input" style="border-color:var(--red)">下午三点</span></div><span style="font-size:12px;color:var(--red)">解析失败：请输入 HH:mm</span></div>',
  "tp-timezone":
    '<div class="mk-row"><span class="mk-select">14:30<i class="mk-caret"></i></span><span style="font-size:12px;color:var(--red);max-width:120px">跨时区安排应明确标注时区</span></div>',
  "ul-drag":
    '<div class="mk-win"><div style="border:1.5px dashed var(--border);border-radius:6px;padding:10px 8px;text-align:center;font-size:12px;color:var(--text-3)">⬆ 把文件拖到这里，或点击选择</div></div>',
  "ul-img":
    '<div class="mk-win"><div class="mk-row" style="gap:6px"><span style="width:34px;height:34px;border-radius:5px;background:var(--bg-hover);display:flex;align-items:center;justify-content:center;font-size:14px">🖼</span><span style="width:34px;height:34px;border-radius:5px;background:var(--bg-hover);display:flex;align-items:center;justify-content:center;font-size:14px">🖼</span><span style="width:34px;height:34px;border-radius:5px;border:1.5px dashed var(--border);display:flex;align-items:center;justify-content:center;color:var(--text-3)">＋</span></div></div>',
  "ul-list":
    '<div class="mk-win"><div class="mk-row between"><span style="color:var(--text)">📄 需求文档.pdf</span><span style="color:var(--green)">✓</span></div><div class="mk-row between"><span style="color:var(--text)">📄 设计稿.fig</span><span style="color:var(--text-3)">66%</span></div><span class="mk-progress" style="width:100%"><i style="width:66%"></i></span></div>',
  "ul-limit":
    '<div class="mk-win"><div style="border:1.5px dashed var(--border);border-radius:6px;padding:8px;text-align:center;font-size:12px;color:var(--text-3)">⬆ 点击或拖拽上传</div><span style="font-size:12px;color:var(--text-3);text-align:center">支持 JPG / PNG，单个不超过 10MB</span></div>',
  "ul-link":
    '<div class="mk-win"><div class="mk-row between"><span style="width:44px;color:var(--text-3)">视频链接</span><span class="mk-btn outline">⬆ 上传</span></div><span style="font-size:12px;color:var(--red)">用户手里只有一个 URL，给个输入框就行</span></div>',
  "ul-many":
    '<div class="mk-win"><div class="mk-row between"><span style="color:var(--text)">🖼 IMG_001.jpg</span><span style="color:var(--text-3);font-size:12px">12 / 38</span></div><span class="mk-progress" style="width:100%"><i style="width:31%"></i></span><span style="font-size:12px;color:var(--red)">大量小文件逐个上传，耗时且难以管理进度</span></div>',
  "ul-fail":
    '<div class="mk-win"><div class="mk-row between"><span style="color:var(--text)">📄 视频素材.mp4</span><span style="color:var(--red)">✕ 失败</span></div><span class="mk-progress stuck" style="width:100%"><i style="width:82%"></i></span><span style="font-size:12px;color:var(--red)">缺少重试入口，失败后需要重新上传</span></div>',
  "ul-big":
    '<div class="mk-win"><div class="mk-row between"><span style="color:var(--text)">🎬 成片-4K.mp4（1.8GB）</span><span style="color:var(--text-3)">99%</span></div><span class="mk-progress" style="width:100%"><i style="width:99%"></i></span><span style="font-size:12px;color:var(--red)">传到 99% 才提示超出大小限制</span></div>',
  "form-validate":
    '<div class="mk-win"><div class="mk-row"><span style="width:34px;color:var(--text-3)">邮箱</span><span class="mk-input" style="border-color:var(--red)">oil-oil@abc</span></div><span style="font-size:12px;color:var(--red);padding-left:40px">✕ 邮箱格式不正确</span></div>',
  "form-mix":
    '<div class="mk-win"><div class="mk-row"><span style="width:34px;color:var(--text-3)">姓名</span><span class="mk-input" style="min-width:80px">林小hu</span></div><div class="mk-row"><span style="width:34px;color:var(--text-3)">城市</span><span class="mk-select">深圳<i class="mk-caret"></i></span></div><div class="mk-row"><span style="width:34px;color:var(--text-3)">通知</span><span class="mk-switch on"><i></i></span></div><div class="mk-row" style="justify-content:flex-end"><span class="mk-btn primary">保存</span></div></div>',
  "form-single":
    '<div class="mk-win"><div style="font-size:12px;font-weight:600;color:var(--text)">搜索表单</div><div class="mk-row"><span class="mk-input focus" style="flex:1"><em>输入关键词…</em></span><span class="mk-btn primary">提交</span></div><span style="font-size:12px;color:var(--red)">单个搜索字段不需要额外的表单结构</span></div>',
  "form-long":
    '<div class="mk-win"><i class="mk-line" style="width:88%"></i><i class="mk-line" style="width:70%"></i><i class="mk-line" style="width:92%"></i><i class="mk-line" style="width:64%"></i><i class="mk-line" style="width:80%"></i><i class="mk-line" style="width:74%"></i><i class="mk-line" style="width:86%"></i><span style="font-size:12px;color:var(--red)">大量字段集中在一页，填写负担过高</span></div>',
  "form-hidden":
    '<div class="mk-win"><div class="mk-row"><span style="width:34px;color:var(--text-3)">密码</span><span class="mk-input" style="min-width:90px">123</span></div><span class="mk-toast"><i class="mk-dot red"></i>提交失败：密码至少 8 位</span><span style="font-size:12px;color:var(--red)">规则提前不说，提交才报错</span></div>',
  "form-readonly":
    '<div class="mk-win"><div class="mk-row"><span style="width:34px;color:var(--text-3)">版本</span><span class="mk-input" style="background:var(--bg-hover);color:var(--text-3)">v2.4.0</span></div><div class="mk-row"><span style="width:34px;color:var(--text-3)">作者</span><span class="mk-input" style="background:var(--bg-hover);color:var(--text-3)">oil-oil</span></div><span style="font-size:12px;color:var(--red)">只读信息塞输入框，用户以为能改</span></div>',
  "cp-brand":
    '<div class="mk-win"><span style="font-size:12px;color:var(--text-2)">品牌色</span><span style="display:flex;gap:7px"><i style="width:24px;height:24px;border-radius:50%;background:#7257d8"></i><i style="width:24px;height:24px;border-radius:50%;background:#ff7a59"></i><i style="width:24px;height:24px;border-radius:50%;background:#2ca37a"></i></span></div>',
  "label-form":
    '<div class="mk-win"><label style="font-size:12px;color:var(--text)">邮箱 <b style="color:var(--red)">*</b></label><span class="mk-input"><em>you@example.com</em></span></div>',
};
