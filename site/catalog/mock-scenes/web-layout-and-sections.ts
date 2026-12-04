export const webLayoutAndSectionScenes = {
  "margin-sections":
    '<div style="display:flex;flex-direction:column;gap:14px;width:100%"><div class="mk-win" style="padding:6px 10px"><i class="mk-line" style="width:70%"></i></div><div class="mk-win" style="padding:6px 10px"><i class="mk-line" style="width:55%"></i></div></div><span style="font-size:12px;color:var(--text-3)">模块间距按层级、密度和相邻内容关系设定</span>',
  "margin-auto":
    '<div class="mk-win"><span style="display:block;width:58%;height:18px;margin:0 auto;background:var(--brand-light);border:1px solid var(--brand);border-radius:4px"></span><span style="font-size:12px;color:var(--text-3);text-align:center">margin: 0 auto，定宽块自动居中</span></div>',
  "margin-one-side":
    '<div class="mk-win"><i class="mk-line" style="width:80%"></i><span style="height:10px"></span><i class="mk-line" style="width:65%"></i><span style="font-size:12px;color:var(--text-3)">统一用 margin-bottom，间距只朝一个方向</span></div>',
  "margin-nudge":
    '<div class="mk-row"><span class="mk-icon-btn">★</span><span style="font-size:12px;color:var(--text);transform:translateY(1px)">收藏</span></div><span style="font-size:12px;color:var(--text-3)">先检查行高和对齐规则；确有光学偏差时再局部微调</span>',
  "margin-collapse":
    '<div style="display:flex;flex-direction:column;align-items:center;gap:3px;width:100%"><span style="background:var(--bg);border:1px solid var(--border);border-radius:4px;padding:3px 10px;font-size:12px">块 A · margin-bottom: 20</span><span style="font-size:12px;color:var(--red)">↕ 合并成 20（不是 32）</span><span style="background:var(--bg);border:1px solid var(--border);border-radius:4px;padding:3px 10px;font-size:12px">块 B · margin-top: 12</span></div>',
  "margin-vs-padding":
    '<div class="mk-win"><span style="display:flex;flex-direction:column;gap:3px;border:1px dashed var(--text-3);border-radius:5px;padding:6px"><span style="font-size:12px;color:var(--text-3)">margin ↔ 拉开外部距离</span><span style="background:var(--brand-light);border:1px solid var(--brand);border-radius:4px;padding:6px;font-size:12px;color:var(--brand)">padding ↔ 增加内部留白<b style="display:block;color:var(--text);font-size:12px">内容</b></span></span></div>',
  "margin-negative":
    '<div class="mk-win" style="position:relative"><i class="mk-line" style="width:72%"></i><i class="mk-line" style="width:58%"></i><span style="position:absolute;top:4px;right:8px;background:var(--red-light);color:var(--red);font-size:12px;padding:2px 6px;border-radius:3px">负 margin 让元素与前一部分重叠</span></div>',
  "margin-empty":
    '<div class="mk-win"><i class="mk-line" style="width:80%"></i><span style="display:flex;align-items:center;justify-content:center;height:24px;border:1px dashed var(--red);border-radius:3px;font-size:12px;color:var(--red)">仅用于制造间距的空 div</span><i class="mk-line" style="width:65%"></i></div>',
  "padding-btn":
    '<div class="mk-row"><span class="mk-btn primary" style="padding:2px 6px">过小</span><span class="mk-btn primary" style="padding:8px 20px">合适</span></div><span style="font-size:12px;color:var(--text-3)">padding 会影响按钮尺寸和可点击区域</span>',
  "padding-input":
    '<div class="mk-row" style="align-items:stretch;width:100%"><span class="mk-input" style="flex:1;min-width:0;padding:1px 3px">间距过小</span><span class="mk-input" style="flex:1;min-width:0;padding:6px 10px">保留内边距</span></div>',
  "padding-even":
    '<div class="mk-win" style="position:relative;padding:14px"><span style="position:absolute;inset:4px;border:1px dashed var(--brand);border-radius:4px;pointer-events:none"></span><i class="mk-line" style="width:78%"></i><i class="mk-line" style="width:55%"></i></div><span style="font-size:12px;color:var(--text-3)">容器四边统一 padding，内容不顶边</span>',
  "padding-tight":
    '<div class="mk-win" style="padding:1px 3px"><i class="mk-line" style="width:92%"></i><i class="mk-line" style="width:70%"></i></div><span style="font-size:12px;color:var(--text-3)">内边距过小，内容紧贴容器边界</span>',
  "padding-line":
    '<div class="mk-win"><span style="background:var(--bg-hover);padding:8px 4px;font-size:12px;color:var(--text-2)">第一行</span><span style="background:var(--bg-hover);padding:8px 4px;font-size:12px;color:var(--text-2)">第二行</span><span style="font-size:12px;color:var(--text-3)">段落行距应使用 line-height，而不是逐行增加 padding</span></div>',
  "padding-huge":
    '<div class="mk-win" style="padding:26px 42px"><i class="mk-line" style="width:100%"></i></div><span style="font-size:12px;color:var(--text-3)">padding 过大，内容可用空间不足</span>',
  "radius-card":
    '<div class="mk-win"><span class="mk-input" style="width:100%;border-radius:8px">输入控件：control token</span><span style="background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:5px 8px;font-size:12px;color:var(--text-2)">内容容器：surface token</span></div>',
  "radius-avatar":
    '<div class="mk-row"><span style="width:26px;height:26px;border-radius:50%;background:linear-gradient(135deg,var(--brand),#722ed1);color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:12px">林</span><span style="font-size:12px;color:var(--text-2)">正方形 + 50% = 正圆头像</span></div>',
  "radius-pill":
    '<div class="mk-row"><span class="mk-tag blue" style="border-radius:999px;padding:3px 12px">胶囊标签</span><span class="mk-btn outline" style="border-radius:999px">胶囊按钮</span></div>',
  "radius-scale":
    '<div class="mk-row"><span style="width:20px;height:20px;background:var(--brand-light);border:1px solid var(--brand);border-radius:3px"></span><span style="font-size:12px;color:var(--text-3)">小档</span><span style="width:20px;height:20px;background:var(--brand-light);border:1px solid var(--brand);border-radius:7px"></span><span style="font-size:12px;color:var(--text-3)">中档</span><span style="width:20px;height:20px;background:var(--brand-light);border:1px solid var(--brand);border-radius:15px"></span><span style="font-size:12px;color:var(--text-3)">大档</span></div>',
  "radius-mess":
    '<div class="mk-row"><span style="width:28px;height:22px;background:var(--bg);border:1px solid var(--border);border-radius:3px"></span><span style="width:28px;height:22px;background:var(--bg);border:1px solid var(--border);border-radius:11px"></span><span style="width:28px;height:22px;background:var(--bg);border:1px solid var(--border);border-radius:6px"></span><span style="width:28px;height:22px;background:var(--bg);border:1px solid var(--border);border-radius:18px"></span></div><span style="font-size:12px;color:var(--text-3)">多个无语义档位混用，组件关系不一致</span>',
  "radius-ellipse":
    '<div class="mk-row"><span style="width:52px;height:22px;border-radius:50%;background:var(--red-light);border:1px solid var(--red)"></span><span style="font-size:12px;color:var(--text-3)">长方形 + 50% = 椭圆，不是胶囊</span></div>',
  "radius-clip":
    '<span style="display:inline-block;border-radius:10px;border:1px solid var(--border)"><span style="display:block;width:52px;height:30px;background:var(--brand-light)"></span></span><span style="font-size:12px;color:var(--text-3);max-width:130px">容器有圆角，但子内容仍超出圆角边界</span>',
  "radius-random-corners":
    '<div class="mk-row"><span style="width:26px;height:22px;background:var(--bg);border:1px solid var(--border);border-radius:10px 2px 8px 0"></span><span style="width:26px;height:22px;background:var(--bg);border:1px solid var(--border);border-radius:0 12px 3px 9px"></span></div><span style="font-size:12px;color:var(--text-3)">各角半径没有明确规则，组件外观难以保持一致</span>',
  "shadow-hover":
    '<div class="mk-row"><span style="width:40px;height:26px;background:var(--bg);border:1px solid var(--border-light);border-radius:5px"></span><span style="font-size:12px;color:var(--text-3)">→</span><span style="width:40px;height:26px;background:var(--bg);border:1px solid var(--border-light);border-radius:5px;box-shadow:0 4px 12px rgba(29,33,41,.14)"></span></div><span style="font-size:12px;color:var(--text-3)">悬停时用轻微阴影增强可操作反馈</span>',
  "shadow-float":
    '<div class="mk-scene"><div class="mk-skel"><i class="mk-line" style="width:85%"></i><i class="mk-line" style="width:60%"></i></div><span style="position:absolute;top:14px;right:12px;width:56px;height:34px;background:var(--bg);border:1px solid var(--border-light);border-radius:5px;box-shadow:0 8px 24px rgba(29,33,41,.22)"></span></div><span style="font-size:12px;color:var(--text-3)">浮层可用更明显的阴影区分前后层级</span>',
  "shadow-inset":
    '<div class="mk-row"><span style="width:70px;height:14px;border-radius:99px;background:#ebedf0;box-shadow:inset 0 1px 3px rgba(29,33,41,.18)"></span><span style="font-size:12px;color:var(--text-3)">内阴影可以表现向内凹陷的表面</span></div>',
  "shadow-heavy":
    '<span style="width:52px;height:30px;background:var(--bg);border-radius:5px;box-shadow:0 6px 10px rgba(0,0,0,.55)"></span><span style="font-size:12px;color:var(--text-3)">阴影过深过重，层级显得突兀</span>',
  "shadow-everywhere":
    '<div class="mk-row"><span style="width:24px;height:16px;background:var(--bg);border-radius:3px;box-shadow:0 3px 8px rgba(29,33,41,.3)"></span><span style="width:24px;height:16px;background:var(--bg);border-radius:3px;box-shadow:0 3px 8px rgba(29,33,41,.3)"></span><span style="width:24px;height:16px;background:var(--bg);border-radius:3px;box-shadow:0 3px 8px rgba(29,33,41,.3)"></span><span style="width:24px;height:16px;background:var(--bg);border-radius:3px;box-shadow:0 3px 8px rgba(29,33,41,.3)"></span></div><span style="font-size:12px;color:var(--text-3)">所有元素使用同等阴影，会失去层级区分</span>',
  "shadow-direction":
    '<div class="mk-row"><span style="width:24px;height:16px;background:var(--bg);border-radius:3px;box-shadow:0 4px 6px rgba(29,33,41,.25)"></span><span style="width:24px;height:16px;background:var(--bg);border-radius:3px;box-shadow:0 -4px 6px rgba(29,33,41,.25)"></span><span style="width:24px;height:16px;background:var(--bg);border-radius:3px;box-shadow:5px 0 6px rgba(29,33,41,.25)"></span></div><span style="font-size:12px;color:var(--text-3)">阴影方向不一致，层级关系不清晰</span>',
  "shadow-text":
    '<span style="font-size:13px;font-weight:600;color:var(--text);text-shadow:2px 2px 3px rgba(0,0,0,.5)">正文加了投影</span><span style="font-size:12px;color:var(--text-3)">过重的文字阴影会降低字形清晰度</span>',
  "flex-row":
    '<div class="mk-row" style="width:100%;justify-content:flex-start;gap:12px"><span style="font-size:12px;color:var(--text)">首页</span><span style="font-size:12px;color:var(--text-2)">组件</span><span style="font-size:12px;color:var(--text-2)">术语</span></div><span style="font-size:12px;color:var(--text-3)">display: flex 默认沿水平方向排列直接子元素</span>',
  "flex-column":
    '<div class="mk-win" style="gap:7px"><span class="mk-input" style="width:100%">姓名</span><span class="mk-input" style="width:100%">邮箱</span><span style="font-size:12px;color:var(--text-3)">flex-direction: column 改为垂直排列</span></div>',
  "flex-center":
    '<div class="mk-win" style="align-items:center"><span class="mk-btn primary">登录</span><span style="font-size:12px;color:var(--text-3)">主轴与交叉轴都设为 center</span></div>',
  "flex-between":
    '<div class="mk-win"><div class="mk-row between" style="width:100%"><span style="font-size:12px;font-weight:600;color:var(--text)">项目动态</span><span class="mk-btn text" style="font-size:12px">查看全部</span></div></div><span style="font-size:12px;color:var(--text-3)">space-between：标题靠左，操作靠右</span>',
  "flex-float":
    '<div class="mk-win"><span style="float:left;font-size:12px;color:var(--text)">左浮动</span><span style="float:right;font-size:12px;color:var(--text-2)">右浮动</span><span style="clear:both;font-size:12px;color:var(--text-3)">用于常规排列时还需额外清除浮动</span></div>',
  "flex-vs-grid":
    '<div class="mk-row"><span style="display:grid;grid-template-columns:repeat(3,18px);gap:3px"><span style="height:14px;background:var(--brand-light);border:1px solid var(--brand);border-radius:2px"></span><span style="height:14px;background:var(--brand-light);border:1px solid var(--brand);border-radius:2px"></span><span style="height:14px;background:var(--brand-light);border:1px solid var(--brand);border-radius:2px"></span><span style="height:14px;background:var(--brand-light);border:1px solid var(--brand);border-radius:2px"></span><span style="height:14px;background:var(--brand-light);border:1px solid var(--brand);border-radius:2px"></span><span style="height:14px;background:var(--brand-light);border:1px solid var(--brand);border-radius:2px"></span></span><span style="font-size:12px;color:var(--text-3);max-width:120px">需要同时控制行列关系时，Grid 通常更直接</span></div>',
  "flex-overflow":
    '<div class="mk-win" style="overflow:hidden"><div class="mk-row" style="flex-wrap:nowrap"><span style="width:44px;height:16px;flex:none;background:var(--bg);border:1px solid var(--border);border-radius:3px"></span><span style="width:44px;height:16px;flex:none;background:var(--bg);border:1px solid var(--border);border-radius:3px"></span><span style="width:44px;height:16px;flex:none;background:var(--bg);border:1px solid var(--border);border-radius:3px"></span><span style="width:44px;height:16px;flex:none;background:var(--bg);border:1px solid var(--red);border-radius:3px"></span></div><span style="font-size:12px;color:var(--text-3)">固定宽度且禁止换行时，子元素可能溢出容器</span></div>',
  "flex-nowrap":
    '<div class="mk-row" style="flex-wrap:nowrap;overflow:hidden;width:100%"><span class="mk-tag blue">标签一</span><span class="mk-tag blue">标签二</span><span class="mk-tag blue">标签三</span><span class="mk-tag blue">标签四</span><span class="mk-tag blue">标签五</span><span class="mk-tag blue">标签六</span></div><span style="font-size:12px;color:var(--text-3)">未设置 flex-wrap，标签空间不足而压缩</span>',
  "grid-cards":
    '<span style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;width:100%"><span style="height:16px;background:var(--bg);border:1px solid var(--border);border-radius:3px"></span><span style="height:16px;background:var(--bg);border:1px solid var(--border);border-radius:3px"></span><span style="height:16px;background:var(--bg);border:1px solid var(--border);border-radius:3px"></span><span style="height:16px;background:var(--bg);border:1px solid var(--border);border-radius:3px"></span><span style="height:16px;background:var(--bg);border:1px solid var(--border);border-radius:3px"></span><span style="height:16px;background:var(--bg);border:1px solid var(--border);border-radius:3px"></span></span><span style="font-size:12px;color:var(--text-3)">三列等分：repeat(3, 1fr)</span>',
  "grid-autofill":
    '<span style="display:grid;grid-template-columns:repeat(auto-fill,minmax(26px,1fr));gap:4px;width:100%"><span style="height:16px;background:var(--brand-light);border:1px solid var(--brand);border-radius:3px"></span><span style="height:16px;background:var(--brand-light);border:1px solid var(--brand);border-radius:3px"></span><span style="height:16px;background:var(--brand-light);border:1px solid var(--brand);border-radius:3px"></span><span style="height:16px;background:var(--brand-light);border:1px solid var(--brand);border-radius:3px"></span><span style="height:16px;background:var(--brand-light);border:1px solid var(--brand);border-radius:3px"></span></span><span style="font-size:12px;color:var(--text-3)">auto-fill 会按最小列宽在容器中创建可容纳的列</span>',
  "grid-layout":
    '<div class="mk-win" style="padding:4px"><span style="display:grid;grid-template-columns:22px 1fr;gap:4px;width:100%"><span style="height:32px;background:var(--brand-light);border:1px solid var(--brand);border-radius:3px"></span><span style="display:grid;grid-template-rows:repeat(2,1fr);gap:4px"><span style="background:var(--bg);border:1px solid var(--border);border-radius:3px"></span><span style="background:var(--bg);border:1px solid var(--border);border-radius:3px"></span></span></span></div><span style="font-size:12px;color:var(--text-3)">Grid 可直接定义侧栏与主要内容的列宽关系</span>',
  "grid-gap":
    '<span style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:100%"><span style="height:16px;background:var(--bg);border:1px solid var(--border);border-radius:3px"></span><span style="height:16px;background:var(--bg);border:1px solid var(--border);border-radius:3px"></span><span style="height:16px;background:var(--bg);border:1px solid var(--border);border-radius:3px"></span></span><span style="font-size:12px;color:var(--text-3)">gap 统一管格距，不用逐个写 margin</span>',
  "grid-percent":
    '<div class="mk-win"><div class="mk-row" style="gap:0"><span style="width:33.33%;height:14px;background:var(--bg);border:1px solid var(--red);font-size:11px;color:var(--red);display:flex;align-items:center;justify-content:center">33.33%</span><span style="width:33.33%;height:14px;background:var(--bg);border:1px solid var(--red);font-size:11px;color:var(--red);display:flex;align-items:center;justify-content:center">33.33%</span><span style="width:33.33%;height:14px;background:var(--bg);border:1px solid var(--red);font-size:11px;color:var(--red);display:flex;align-items:center;justify-content:center">33.33%</span></div><span style="font-size:12px;color:var(--text-3)">手写百分比栅格，调整间距时需要额外计算</span></div>',
  "grid-fixed":
    '<div class="mk-row"><span class="mk-phone" style="width:40px"><span style="display:grid;grid-template-columns:repeat(4,14px);gap:2px"><span style="height:10px;background:var(--red-light);border:1px solid var(--red)"></span><span style="height:10px;background:var(--red-light);border:1px solid var(--red)"></span><span style="height:10px;background:var(--red-light);border:1px solid var(--red)"></span><span style="height:10px;background:var(--red-light);border:1px solid var(--red)"></span></span></span><span style="font-size:12px;color:var(--text-3);max-width:110px">固定列数与列宽可能在窄屏溢出</span></div>',
  "grid-margin":
    '<span style="display:grid;grid-template-columns:repeat(3,1fr);width:100%"><span style="height:14px;margin:0 6px 6px 0;background:var(--bg);border:1px solid var(--red);border-radius:3px"></span><span style="height:14px;margin:0 6px 6px 0;background:var(--bg);border:1px solid var(--red);border-radius:3px"></span><span style="height:14px;margin:0 0 6px;background:var(--bg);border:1px solid var(--red);border-radius:3px"></span></span><span style="font-size:12px;color:var(--text-3)">逐项使用 margin 会增加边缘间距的单独处理</span>',
  "zindex-fixed":
    '<div class="mk-scene"><span style="position:absolute;top:0;left:0;right:0;height:14px;background:var(--bg);border-bottom:1px solid var(--border);z-index:2;display:flex;align-items:center;padding:0 6px;font-size:11px;color:var(--text-2)">导航 · z-index: 100</span><div class="mk-skel" style="top:6px"><i class="mk-line" style="width:80%"></i><i class="mk-line" style="width:65%"></i><i class="mk-line" style="width:72%"></i></div></div><span style="font-size:12px;color:var(--text-3)">在同一层叠规则里，让导航高于滚动内容</span>',
  "zindex-float":
    '<div class="mk-win" style="position:relative"><span class="mk-select">全部状态<i class="mk-caret"></i></span><span class="mk-drop" style="position:absolute;top:26px;left:10px;z-index:2"><span class="mk-opt">全部状态</span><span class="mk-opt on">进行中</span></span><i class="mk-line" style="width:70%"></i></div><span style="font-size:12px;color:var(--text-3)">下拉浮在内容上，不被裁不被盖</span>',
  "zindex-scale":
    '<div class="mk-row"><span class="mk-tag gray">内容 1</span><span class="mk-tag blue">吸顶 100</span><span class="mk-tag orange">浮层 1000</span><span class="mk-tag red">弹窗 10000</span></div><span style="font-size:12px;color:var(--text-3)">定几个固定档位，全项目统一用</span>',
  "zindex-static":
    '<div class="mk-win"><i class="mk-line" style="width:60%"></i><span style="background:var(--red-light);color:var(--red);font-size:12px;padding:2px 8px;border-radius:3px;align-self:flex-start">z-index: 99 但没设 position</span><i class="mk-line" style="width:75%"></i></div><span style="font-size:12px;color:var(--text-3)">static 元素上 z-index 无效</span>',
  "zindex-9999":
    '<div class="mk-row"><span class="mk-tag red">z-index: 9999</span><span class="mk-tag red">z-index: 99999</span><span class="mk-tag red">z-index: 999999</span></div><span style="font-size:12px;color:var(--text-3)">用更大数值覆盖问题，层级规则难以维护</span>',
  "zindex-nested":
    '<div class="mk-win" style="position:relative"><span style="display:inline-block;background:var(--bg);border:1px solid var(--border);border-radius:4px;padding:5px;font-size:12px;color:var(--text-2)">父级 z-index: 1<span style="display:inline-block;background:var(--brand-light);color:var(--brand);padding:1px 5px;border-radius:2px;margin-left:4px">子级 9999</span></span><span style="position:absolute;top:18px;left:96px;background:var(--inverse-bg);color:var(--inverse-text);font-size:12px;padding:2px 6px;border-radius:3px">z-index: 2</span></div><span style="font-size:12px;color:var(--text-3)">子级再大，也翻不出父级的层级</span>',
  "zindex-dom":
    '<div class="mk-win"><span style="font-size:12px;color:var(--text-2)">代码中较早出现的内容</span><span style="background:var(--red-light);color:var(--red);font-size:12px;padding:1px 6px;border-radius:2px;align-self:flex-start">用 z-index 强行改变遮盖顺序</span><span style="font-size:12px;color:var(--text-3)">若视觉顺序应与文档顺序一致，应先调整 DOM 结构</span></div>',
  "opacity-disabled":
    '<div class="mk-row"><span class="mk-btn primary">可用</span><span class="mk-btn primary" style="opacity:.4">禁用</span></div><span style="font-size:12px;color:var(--text-3)">禁用态：opacity 降到 0.4 左右</span>',
  "opacity-hover":
    '<div class="mk-row"><span class="mk-icon-btn" style="opacity:.55">✎</span><span style="font-size:12px;color:var(--text-3)">→</span><span class="mk-icon-btn">✎</span></div><span style="font-size:12px;color:var(--text-3)">次要图标淡一点，悬停恢复 1</span>',
  "opacity-mask":
    '<div class="mk-scene"><div class="mk-skel"><i class="mk-line" style="width:85%"></i><i class="mk-line" style="width:60%"></i></div><div class="mk-mask"></div><span style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);background:var(--bg);border-radius:4px;padding:3px 10px;font-size:12px">弹窗</span></div><span style="font-size:12px;color:var(--text-3)">遮罩半透明，页面还隐约可见</span>',
  "opacity-fade":
    '<div class="mk-row"><span style="width:22px;height:16px;background:var(--brand);border-radius:3px"></span><span style="width:22px;height:16px;background:var(--brand);border-radius:3px;opacity:.6"></span><span style="width:22px;height:16px;background:var(--brand);border-radius:3px;opacity:.3"></span><span style="width:22px;height:16px;background:var(--brand);border-radius:3px;opacity:.08"></span></div><span style="font-size:12px;color:var(--text-3)">配合 transition，淡入淡出最常用</span>',
  "opacity-vs-rgba":
    '<div class="mk-row"><span style="background:var(--brand);opacity:.4;color:var(--on-brand);font-size:12px;padding:3px 8px;border-radius:3px">opacity .4</span><span style="background:rgba(22,93,255,.4);color:#fff;font-size:12px;padding:3px 8px;border-radius:3px">rgba .4</span></div><span style="font-size:12px;color:var(--text-3)">左边连文字一起淡，右边只淡背景</span>',
  "opacity-text":
    '<span style="font-size:12px;color:var(--text);opacity:.35;line-height:1.8;text-align:left">正文透明度过低，文字对比度不足。</span>',
  "opacity-zero":
    '<div class="mk-win" style="position:relative"><i class="mk-line" style="width:70%"></i><i class="mk-line" style="width:55%"></i><span style="position:absolute;inset:8px;border:1px dashed var(--red);border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:12px;color:var(--red)">这里有个 opacity: 0 的按钮，还点得到</span></div>',
  "opacity-stack":
    '<div class="mk-row"><span style="position:relative;width:24px;height:24px;border-radius:4px;background:var(--brand);opacity:.5"><span style="position:absolute;inset:5px;border-radius:3px;background:var(--brand);opacity:.5"></span></span><span style="font-size:12px;color:var(--text-3);max-width:130px">多层透明度会叠加，实际颜色更难预测</span></div>',
  "hero-structure":
    '<div class="mk-win"><span style="font-size:12px;font-weight:700;color:var(--text)">把想法变成网页，只需一句话</span><i class="mk-line" style="width:70%"></i><div class="mk-row"><span class="mk-btn primary">免费开始</span></div></div><span style="font-size:12px;color:var(--text-3)">一句话价值 + 一句补充 + 一个主按钮</span>',
  "hero-visual":
    '<div class="mk-win"><div class="mk-row" style="align-items:flex-start;gap:8px;flex-wrap:nowrap"><span style="flex:1;min-width:0;display:flex;flex-direction:column;gap:5px"><b style="font-size:12px;color:var(--text)">一句话标题</b><i class="mk-line" style="width:85%"></i><span class="mk-btn primary" style="align-self:flex-start">开始</span></span><span style="width:54px;height:40px;flex:none;border-radius:5px;border:1px solid var(--border);background:url(\'/assets/cover-workspace.png\') center/cover"></span></div></div><span style="font-size:12px;color:var(--text-3)">主视觉帮用户「看见」产品长什么样</span>',
  "hero-nocta":
    '<div class="mk-win"><span style="font-size:12px;font-weight:700;color:var(--text)">把想法变成网页，只需一句话</span><i class="mk-line" style="width:70%"></i><span style="font-size:12px;color:var(--text-3)">内容说明了价值，但没有提供明确的下一步</span></div>',
  "hero-vague":
    '<div class="mk-win"><span style="font-size:12px;font-weight:700;color:var(--text)">赋能 · 连接 · 重构未来</span><i class="mk-line" style="width:60%"></i><span style="font-size:12px;color:var(--text-3)">没有说明产品用途、适用对象或下一步</span></div>',
  "hero-wall":
    '<div class="mk-win"><i class="mk-line" style="width:92%"></i><i class="mk-line" style="width:88%"></i><i class="mk-line" style="width:90%"></i><i class="mk-line" style="width:76%"></i><i class="mk-line" style="width:84%"></i></div><span style="font-size:12px;color:var(--text-3)">信息量过大，核心价值不容易扫描</span>',
  "cta-support":
    '<div class="mk-win"><div class="mk-row"><span class="mk-btn primary">开始免费试用</span></div><span style="font-size:12px;color:var(--text-3)">试用期限 · 是否需要信用卡 · 取消规则</span></div><span style="font-size:12px;color:var(--text-3)">在行动入口旁说明影响决定的条件</span>',
  "cta-repeat":
    '<div class="mk-win"><div class="mk-row"><span class="mk-btn primary">开始使用</span></div><i class="mk-line" style="width:85%"></i><i class="mk-line" style="width:70%"></i><i class="mk-line" style="width:78%"></i><div class="mk-row"><span class="mk-btn primary">开始使用</span></div></div><span style="font-size:12px;color:var(--text-3)">长页顶部和结尾各放一次</span>',
  "cta-hidden":
    '<div class="mk-win"><i class="mk-line" style="width:85%"></i><i class="mk-line" style="width:70%"></i><i class="mk-line" style="width:78%"></i><span class="mk-link" style="font-size:12px;align-self:flex-start">注册</span></div><span style="font-size:12px;color:var(--text-3)">主要行动仅以低强调的小链接出现，难以识别</span>',
  "cta-bait":
    '<div class="mk-win"><span class="mk-tag red">仅剩 3 个名额！</span><span class="mk-btn primary" style="align-self:flex-start">马上抢购</span><span style="font-size:12px;color:var(--text-3)">名额提示没有对应的真实库存或截止规则</span></div>',
  "uv-source":
    '<div class="mk-win"><div class="mk-row" style="align-items:flex-start;gap:6px;flex-wrap:nowrap"><span class="uv-ava uv-ava-txt" style="width:18px;height:18px;font-size:10px">例</span><span style="flex:1;min-width:0"><b style="display:block;font-size:12px;color:var(--text)">已授权原话</b><span style="font-size:12px;color:var(--text-3)">来源类型 · 取得方式 · 授权状态</span></span></div></div><span style="font-size:12px;color:var(--text-3)">身份可以匿名，但来源和授权不能省略</span>',
  "uv-specific":
    '<div class="mk-win"><div class="mk-row" style="align-items:flex-start;gap:6px;flex-wrap:nowrap"><span class="uv-ava uv-ava-txt" style="width:18px;height:18px;font-size:10px">例</span><span style="flex:1;min-width:0"><span style="display:block;font-size:12px;color:var(--text-2)">「在新手引导任务中，完成时间从原来的范围缩短到新的范围。」</span><span style="font-size:12px;color:var(--text-3)">来源类型 · 授权状态 · 统计口径</span></span></div></div><span style="font-size:12px;color:var(--text-3)">具体场景和可复核结果比泛泛称赞更有参考价值</span>',
  "uv-rating":
    '<div class="mk-win"><div class="mk-row" style="align-items:center;gap:7px"><span style="font-size:12px;letter-spacing:1px;color:var(--text)">★★★★★</span><b style="font-size:12px;color:var(--text)">平均分</b></div><span style="font-size:12px;color:var(--text-3)">样本量 · 来源平台 · 统计时间</span></div><span style="font-size:12px;color:var(--text-3)">缺少任一口径时，不展示具体评分</span>',
  "uv-avatars":
    '<div class="mk-win"><div class="mk-row" style="gap:6px"><span style="display:inline-flex"><span class="uv-ava uv-ava-txt" style="width:18px;height:18px;font-size:10px">例</span><span class="uv-ava uv-ava-txt" style="width:18px;height:18px;font-size:10px;margin-left:-5px">例</span></span><span style="font-size:12px;color:var(--text-2)">已授权头像</span></div><span style="font-size:12px;color:var(--text-3)">人数口径 · 展示范围 · 授权记录</span></div><span style="font-size:12px;color:var(--text-3)">头像只能代表有依据的人，不能暗示虚构规模</span>',
  "uv-empty":
    '<div class="mk-win"><span style="font-size:12px;color:var(--text-2)">「非常好用」「很推荐」</span><span style="font-size:12px;color:var(--text-3)">没有场景或结果，读者无法判断评价依据</span></div>',
  "uv-anon":
    '<div class="mk-win"><div class="mk-row"><span style="width:16px;height:16px;border-radius:50%;background:var(--bg-hover)"></span><span style="font-size:12px;color:var(--text-3)">匿名反馈 · 来源类型与取得方式</span></div></div><span style="font-size:12px;color:var(--text-3)">匿名并不等于无效，但仍需保留可核验信息</span>',
  "uv-fake":
    '<div class="mk-win"><span style="font-size:12px;color:var(--text-2)">「这款产品彻底改变了我的生活！」—— 身份不明</span><span style="font-size:12px;color:var(--text-3)">无法核对来源、授权和使用背景</span></div>',
  "header-parts":
    '<div class="mk-win" style="padding:6px 8px"><div class="mk-row between" style="width:100%"><b style="font-size:12px;color:var(--brand)">◆ 品牌</b><span style="display:flex;gap:8px;font-size:12px;color:var(--text-2)"><span>产品</span><span>定价</span></span><span style="font-size:12px;color:var(--text-3)">搜索 · 登录</span></div></div><span style="font-size:12px;color:var(--text-3)">品牌、导航和辅助操作共同组成页头</span>',
  "header-search":
    '<div class="mk-win"><div class="mk-row between" style="width:100%"><b style="font-size:12px;color:var(--text)">文档中心</b><span class="mk-input" style="min-width:105px">⌕ 搜索文档</span><span class="mk-tag gray">登录</span></div></div><span style="font-size:12px;color:var(--text-3)">搜索和账号入口也可以放在页头</span>',
  "header-mobile":
    '<div class="mk-win" style="max-width:180px"><div class="mk-row between" style="width:100%"><b style="font-size:12px;color:var(--brand)">◆ 品牌</b><span class="mk-icon-btn" style="width:20px;height:20px;font-size:12px">☰</span></div></div><span style="font-size:12px;color:var(--text-3)">窄屏保留品牌，把次要入口收进菜单</span>',
  "header-banner":
    '<div class="mk-win" style="padding:0;overflow:hidden"><div style="padding:3px 8px;background:var(--brand-light);font-size:11px;color:var(--brand);text-align:center">新版本已发布 · 查看更新</div><div class="mk-row between" style="width:100%;padding:6px 8px"><b style="font-size:12px">◆ 品牌</b><span style="font-size:12px;color:var(--text-2)">产品　文档　登录</span></div></div><span style="font-size:12px;color:var(--text-3)">公告条属于页头，但不是导航栏本身</span>',
  "header-crowded":
    '<div class="mk-win"><span style="font-size:11px;color:var(--text-2);line-height:1.8">品牌　产品　方案　客户　价格　文档　博客　活动　招聘　搜索　登录　注册</span></div><span style="font-size:12px;color:var(--red)">入口全部挤在顶部，用户很难找到重点</span>',
  "header-tall":
    '<div class="mk-scene"><span style="position:absolute;inset:0 0 auto;height:38px;background:var(--bg);border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:12px;color:var(--text-2);z-index:2">固定页头占据近半屏</span><div class="mk-skel" style="top:30px"><i class="mk-line" style="width:75%"></i><i class="mk-line" style="width:60%"></i></div></div><span style="font-size:12px;color:var(--red)">页头过高会持续挤压正文空间</span>',
  "header-no-brand":
    '<div class="mk-win"><div class="mk-row" style="gap:10px;font-size:12px;color:var(--text-2)"><span>产品</span><span>价格</span><span>帮助</span><span>登录</span></div></div><span style="font-size:12px;color:var(--red)">没有品牌或首页入口，用户难以确认自己在哪个网站</span>',
  "header-nav-only":
    '<div class="mk-win"><div class="mk-row" style="gap:10px;font-size:12px;color:var(--text-2)"><span>产品</span><span>价格</span><span>文档</span></div></div><span style="font-size:12px;color:var(--red)">Header 描述顶部容器，Navbar 描述导航职责；两者可能视觉重合</span>',
  "navbar-parts":
    '<div class="mk-win" style="padding:6px 8px"><div class="mk-row between" style="width:100%"><b style="font-size:12px;color:var(--brand)">◆ Logo</b><span style="display:flex;gap:8px;font-size:12px;color:var(--text-2)"><span>产品</span><span>定价</span><span>文档</span></span><span class="mk-btn primary" style="padding:2px 8px;font-size:12px">免费开始</span></div></div><span style="font-size:12px;color:var(--text-3)">品牌 + 入口 + 主操作，三段式</span>',
  "navbar-sticky":
    '<div class="mk-scene"><span style="position:absolute;top:0;left:0;right:0;height:14px;background:var(--bg);border-bottom:1px solid var(--border);display:flex;align-items:center;padding:0 6px;font-size:11px;color:var(--text-2);z-index:2">导航栏 · 吸顶</span><div class="mk-skel" style="top:6px"><i class="mk-line" style="width:80%"></i><i class="mk-line" style="width:65%"></i><i class="mk-line" style="width:72%"></i></div></div><span style="font-size:12px;color:var(--text-3)">长页面中保留需要频繁使用的导航入口</span>',
  "navbar-burger":
    '<div class="mk-win" style="padding:6px 8px"><div class="mk-row between" style="width:100%"><b style="font-size:12px;color:var(--brand)">◆ Logo</b><span class="mk-icon-btn" style="width:18px;height:18px;font-size:12px">☰</span></div></div><span style="font-size:12px;color:var(--text-3)">桌面空间充足时仍隐藏全部主要入口，会增加访问步骤</span>',
  "navbar-noactive":
    '<div class="mk-win"><div class="mk-row" style="gap:10px;font-size:12px;color:var(--text-2)"><span>首页</span><span>产品</span><span>文档</span><span>定价</span></div><span style="font-size:12px;color:var(--text-3)">没有高亮，我现在在哪一页？</span></div>',
  "footer-groups":
    '<div class="mk-win"><div class="mk-row" style="align-items:flex-start;gap:16px"><span style="display:flex;flex-direction:column;gap:3px"><b style="font-size:12px;color:var(--text)">产品</b><span style="font-size:12px;color:var(--text-3)">功能</span><span style="font-size:12px;color:var(--text-3)">定价</span></span><span style="display:flex;flex-direction:column;gap:3px"><b style="font-size:12px;color:var(--text)">支持</b><span style="font-size:12px;color:var(--text-3)">文档</span><span style="font-size:12px;color:var(--text-3)">联系</span></span></div><span style="font-size:12px;color:var(--text-3)">© 2026 VibeUI</span></div><span style="font-size:12px;color:var(--text-3)">链接按用途分组，末尾保留版权信息</span>',
  "footer-contact":
    '<div class="mk-win"><div class="mk-row"><span class="mk-icon-btn" style="width:16px;height:16px;font-size:12px">✉</span><span class="mk-icon-btn" style="width:16px;height:16px;font-size:12px">X</span><span class="mk-icon-btn" style="width:16px;height:16px;font-size:12px">▶</span><span style="font-size:12px;color:var(--text-3)">hi@vibeui.dev</span></div></div><span style="font-size:12px;color:var(--text-3)">让人找得到你</span>',
  "footer-maze":
    '<div class="mk-win"><span style="font-size:12px;color:var(--text-3);line-height:1.9;text-align:left">关于我们 加入我们 新闻中心 投资者关系 合作伙伴 开发者 开放平台 API 文档 帮助中心 社区 博客 活动 招聘 公益 隐私 条款 网站地图</span></div><span style="font-size:12px;color:var(--text-3)">链接过多且没有分组，扫描和查找成本都会增加</span>',
  "footer-stale":
    '<div class="mk-win"><i class="mk-line" style="width:70%"></i><span style="font-size:12px;color:var(--text-3)">© 起始年份–当前年份 权利主体</span></div><span style="font-size:12px;color:var(--text-3)">版权信息应准确；维护状态应另行标注更新时间</span>',
  "footer-no-contact":
    '<div class="mk-win"><span style="font-size:12px;color:var(--text-3)">© 2026 某公司</span></div><span style="font-size:12px;color:var(--text-3)">需要用户咨询或反馈的页面，还应提供合适的联系入口</span>',
  "footer-spam":
    '<div class="mk-win"><span style="font-size:11px;color:var(--text-3);line-height:1.8;text-align:left">最好用的建站工具 免费建站 网站模板 网页设计 在线建站 SEO 优化 企业官网 快速建站……</span></div><span style="font-size:12px;color:var(--text-3)">给搜索引擎看的关键词堆砌</span>',
  "faq-real":
    '<div class="mk-win"><span style="font-size:12px;font-weight:600;color:var(--text)">免费版够用吗？</span><i class="mk-line" style="width:80%"></i><span style="font-size:12px;color:var(--text-3)">从真实客服记录里挑问题</span></div>',
  "faq-direct":
    '<div class="mk-win"><span style="font-size:12px;font-weight:600;color:var(--text)">如何取消订阅？</span><span style="font-size:12px;color:var(--text-2)">先给结论，再说明入口、生效时间和费用处理。</span></div><span style="font-size:12px;color:var(--text-3)">第一句回答问题，后面补充必要条件</span>',
  "faq-marketing":
    '<div class="mk-win"><span style="font-size:12px;font-weight:600;color:var(--text)">为什么我们是行业第一？</span><i class="mk-line" style="width:75%"></i></div><span style="font-size:12px;color:var(--text-3)">自问自答的软文，不是 FAQ</span>',
  "faq-long":
    '<div class="mk-win"><span style="font-size:12px;font-weight:600;color:var(--text)">如何退款？</span><i class="mk-line" style="width:92%"></i><i class="mk-line" style="width:88%"></i><i class="mk-line" style="width:90%"></i><i class="mk-line" style="width:70%"></i></div><span style="font-size:12px;color:var(--text-3)">答案过长时，应先给结论并分段突出条件</span>',
  "faq-wall":
    '<div class="mk-win"><span style="font-size:12px;color:var(--text)">问题一</span><i class="mk-line" style="width:85%"></i><span style="font-size:12px;color:var(--text)">问题二</span><i class="mk-line" style="width:75%"></i><span style="font-size:12px;color:var(--text)">问题三</span><i class="mk-line" style="width:80%"></i></div><span style="font-size:12px;color:var(--text-3)">问题很多时全部展开，会增加浏览和检索成本</span>',
  "faq-hide":
    '<div class="mk-win"><span style="font-size:12px;color:var(--text-2)">价格与计费规则</span><span style="font-size:12px;color:var(--text-3)">关键信息只出现在 FAQ 后部，主要决策位置没有说明</span></div>',
  "pricing-three":
    '<div class="mk-row" style="align-items:stretch;gap:5px"><span style="flex:1;border:1px solid var(--border);border-radius:5px;background:var(--bg);padding:4px;display:flex;flex-direction:column;gap:2px"><b style="font-size:12px;color:var(--text)">入门</b><span style="font-size:12px;font-weight:700;color:var(--text)">示例价格</span></span><span style="flex:1;border:1px solid var(--border);border-radius:5px;background:var(--bg-soft);padding:4px;display:flex;flex-direction:column;gap:2px"><b style="font-size:12px;color:var(--text)">协作</b><span style="font-size:12px;font-weight:700;color:var(--text)">示例价格</span></span><span style="flex:1;border:1px solid var(--border);border-radius:5px;background:var(--bg);padding:4px;display:flex;flex-direction:column;gap:2px"><b style="font-size:12px;color:var(--text)">组织</b><span style="font-size:12px;font-weight:700;color:var(--text)">联系报价</span></span></div><span style="font-size:12px;color:var(--text-3)">示例结构：按真实用户分层决定档位数量</span>',
  "pricing-recommend":
    '<div class="mk-win"><b style="font-size:12px;color:var(--text)">推荐方案</b><span style="font-size:12px;color:var(--text-3)">只在有使用数据或明确适用条件时标注，并说明依据</span></div>',
  "pricing-anchor":
    '<div class="mk-win"><div class="mk-row"><span style="font-size:12px;color:var(--text)">月付价格</span><span style="font-size:12px;color:var(--text)">年付总价</span></div></div><span style="font-size:12px;color:var(--text-3)">同时列出周期、总价与取消规则，不用折扣制造压力</span>',
  "pricing-cta":
    '<div class="mk-row" style="align-items:center;justify-content:center;gap:8px"><span class="mk-btn outline" style="font-size:12px;padding:3px 7px">开始免费版</span><span class="mk-btn primary" style="font-size:12px;padding:3px 7px">升级专业版</span></div><span style="font-size:12px;color:var(--text-3)">可购买方案各有清楚下一步；也可联系销售或标记当前方案</span>',
  "pricing-many":
    '<div class="mk-row" style="gap:3px"><span style="width:16px;height:22px;border:1px solid var(--border);border-radius:3px;background:var(--bg)"></span><span style="width:16px;height:22px;border:1px solid var(--border);border-radius:3px;background:var(--bg)"></span><span style="width:16px;height:22px;border:1px solid var(--border);border-radius:3px;background:var(--bg)"></span><span style="width:16px;height:22px;border:1px solid var(--border);border-radius:3px;background:var(--bg)"></span><span style="width:16px;height:22px;border:1px solid var(--border);border-radius:3px;background:var(--bg)"></span><span style="width:16px;height:22px;border:1px solid var(--border);border-radius:3px;background:var(--bg)"></span></div><span style="font-size:12px;color:var(--text-3)">相似档位过多，比较成本会明显增加</span>',
  "pricing-hidden":
    '<div class="mk-win"><i class="mk-line" style="width:60%"></i><span class="mk-btn outline" style="align-self:flex-start;font-size:12px">联系销售获取报价</span></div><span style="font-size:12px;color:var(--text-3)">标准化个人方案通常应直接说明价格；复杂企业方案可以询价</span>',
  "pricing-dark":
    '<div class="mk-win"><span class="mk-choice"><i class="mk-box on"></i><span style="font-size:12px">加购专属客服 ¥30/月</span></span><span class="mk-btn primary" style="align-self:flex-start">立即支付 ¥79</span><span style="font-size:12px;color:var(--text-3)">预先勾选付费项会改变用户原本选择的总价</span></div>',
  "pricing-fineprint":
    '<div class="mk-win"><span style="font-size:12px;font-weight:700;color:var(--text)">¥9.9/月</span><span style="font-size:11px;color:var(--text-3)">* 仅限首月，次月恢复 ¥99，需承诺在网 24 个月</span></div><span style="font-size:12px;color:var(--text-3)">续费价格和期限不应只放在难以注意的位置</span>',
  "sp-logos":
    '<div class="mk-win sp-mock-win"><small style="font-size:11px;color:var(--text-3)">示例占位 · 仅展示已授权标识</small><span class="sp-mock-kicker">客户标识</span><div class="sp-brand-strip sp-brand-strip-mini"><b>客户 A</b><b>客户 B</b><b>客户 C</b></div></div><span style="font-size:12px;color:var(--text-3)">遵守品牌标识规范，并统一尺寸、间距和视觉权重</span>',
  "sp-numbers":
    '<div class="mk-row" style="gap:16px"><span style="text-align:center"><b style="font-size:13px;color:var(--text)">用户量</b><span style="display:block;font-size:11px;color:var(--text-3)">统计口径</span></span><span style="text-align:center"><b style="font-size:13px;color:var(--text)">评分</b><span style="display:block;font-size:11px;color:var(--text-3)">来源平台</span></span><span style="text-align:center"><b style="font-size:13px;color:var(--text)">可用率</b><span style="display:block;font-size:11px;color:var(--text-3)">时间范围</span></span></div><span style="font-size:12px;color:var(--text-3)">每个数字都要附来源、时间和计算口径</span>',
  "sp-rating-source":
    '<div class="mk-row" style="gap:10px"><b style="font-size:13px;color:var(--text)">评分</b><span style="font-size:12px;color:var(--text-3)">平台 · 样本量 · 抓取时间</span></div>',
  "sp-avatar-source":
    '<div class="mk-row" style="gap:8px"><span class="mk-tag gray">授权头像</span><span style="font-size:12px;color:var(--text-3)">人数口径 · 展示范围</span></div>',
  "sp-fake":
    '<div class="mk-win"><span style="font-size:12px;color:var(--text-2)">「改变世界的工具」—— 某知名媒体</span><span style="font-size:12px;color:var(--text-3)">查不到出处的引述</span></div>',
  "sp-tiny":
    '<div class="mk-win"><span style="font-size:12px;color:var(--text-2)">某项用户数量</span><span style="font-size:12px;color:var(--text-3)">是否展示取决于统计口径和对目标用户的参考价值</span></div>',
  "sp-stale":
    '<div class="mk-win"><span style="font-size:12px;color:var(--text-2)">🏆 2018 年度最佳应用</span><span style="font-size:12px;color:var(--text-3)">八年前的奖项还在墙上</span></div>',
  "sp-mess":
    '<div class="mk-win"><div class="mk-row" style="flex-wrap:wrap;gap:5px"><span class="mk-tag blue">A</span><span class="mk-tag red">B</span><span class="mk-tag green">C</span><span class="mk-tag orange">D</span><span class="mk-tag gray">E</span><span class="mk-tag blue">F</span><span class="mk-tag red">G</span><span class="mk-tag green">H</span></div></div><span style="font-size:12px;color:var(--text-3)">标识颜色、尺寸和间距缺少统一规则，会干扰正文重点</span>',
  "serif-headline":
    '<div class="mk-win"><span style="font-family:Georgia,\'Songti SC\',serif;font-size:14px;font-weight:700;color:var(--text)">设计的气质</span><i class="mk-line" style="width:70%"></i><span style="font-size:12px;color:var(--text-3)">衬线大标题，自带编辑感</span></div>',
  "serif-trust":
    '<div class="mk-win"><span style="font-family:Georgia,\'Songti SC\',serif;font-size:12px;font-weight:700;color:var(--text)">恒丰私人银行</span><i class="mk-line" style="width:82%"></i><span style="font-size:12px;color:var(--text-3)">金融、律所：衬线 = 可信赖</span></div>',
  "serif-ui-sans":
    '<div class="mk-win"><span class="mk-input" style="width:100%">项目名称</span><span class="mk-input" style="width:100%">负责人</span><span style="font-size:12px;color:var(--text-3)">界面用非衬线：干净、高效、读得快</span></div>',
  "serif-quote":
    '<div class="mk-win"><span style="font-family:Georgia,\'Songti SC\',serif;font-size:12px;color:var(--text-2)">“好的设计是尽可能少的设计。”</span><span style="font-size:12px;color:var(--text-3)">引文可用不同字体形成对比，但仍需匹配语言与语境</span></div>',
  "serif-body-bad":
    '<div class="mk-win"><span style="font-family:Georgia,\'Songti SC\',serif;font-size:12px;color:var(--text-2);line-height:1.8;text-align:left">这是一段用小字号衬线字体排版的长正文。在当前屏幕和字重下，笔画细节不够清楚。</span></div><span style="font-size:12px;color:var(--red)">字号、字重或渲染不合适时，正文可读性会下降</span>',
  "serif-mismatch":
    '<div class="mk-win"><span style="font-family:Georgia,\'Songti SC\',serif;font-size:13px;font-weight:700;color:var(--text)">服务器监控大盘</span><div class="mk-row"><span class="mk-tag green">正常</span><span class="mk-tag orange">告警 3</span></div><span style="font-size:12px;color:var(--red)">工程工具硬凹优雅，气质错位</span></div>',
  "serif-fallback":
    '<div class="mk-win"><span style="font-size:12px;color:var(--text)"><span style="font-family:Georgia,serif">Vibe </span><span style="font-family:serif">设计指南</span></span><span style="font-size:12px;color:var(--red)">只写 Georgia，中文掉成浏览器默认衬线</span></div>',
  "serif-mess":
    '<div class="mk-win"><span style="font-family:Georgia,\'Songti SC\',serif;font-size:13px;font-weight:700;color:var(--text)">本月目标</span><span style="font-size:13px;font-weight:700;color:var(--text)">数据看板</span><span style="font-family:Georgia,\'Songti SC\',serif;font-size:13px;font-weight:700;color:var(--text)">团队成员</span><span style="font-size:12px;color:var(--red)">同级标题两种字体混用，气质分裂</span></div>',
  "grad-linear":
    '<div class="mk-win" style="padding:0;overflow:hidden"><span style="display:block;height:52px;background:linear-gradient(120deg,#165dff,#722ed1)"></span></div>',
  "grad-radial":
    '<div class="mk-row"><span style="width:96px;height:52px;border-radius:7px;background:radial-gradient(circle at 50% 40%,#7fb2ff,#165dff);display:inline-flex;align-items:center;justify-content:center"><span class="mk-btn" style="background:var(--bg);color:var(--brand);border:none;font-size:12px;padding:1px 8px">开始</span></span></div>',
  "grad-duo":
    '<div class="mk-row"><span style="width:52px;height:34px;border-radius:5px;background:linear-gradient(120deg,#f76965,#f7ba1e)"></span><span style="width:52px;height:34px;border-radius:5px;background:linear-gradient(120deg,#722ed1,#14c9c9)"></span></div>',
  "grad-mono":
    '<div class="mk-win" style="min-height:52px;background:linear-gradient(160deg,#f7faff,#dbe7ff);border:1px solid var(--border-light)"><i class="mk-line" style="width:75%"></i><i class="mk-line" style="width:52%"></i></div>',
  "grad-bg-bad":
    '<div class="mk-win" style="min-height:52px;background:linear-gradient(120deg,#f53f3f,#287947);border:none"><span style="font-size:12px;line-height:1.5;color:#fff">夏日活动今天开始，登录后即可领取奖励</span></div>',
  "grad-text-bad":
    '<div class="mk-win" style="min-height:52px;background:linear-gradient(90deg,#165dff,#e8f0ff);border:none"><span style="font-size:12px;color:#fff">会员权益说明</span></div>',
  "grad-mess":
    '<div class="mk-row"><span style="width:34px;height:24px;border-radius:4px;background:linear-gradient(45deg,#165dff,#722ed1)"></span><span style="width:34px;height:24px;border-radius:4px;background:linear-gradient(160deg,#f53f3f,#f7ba1e)"></span><span style="width:34px;height:24px;border-radius:4px;background:linear-gradient(270deg,#287947,#14c9c9)"></span></div>',
  "grad-everywhere":
    '<div class="mk-win"><span style="height:12px;border-radius:3px;background:linear-gradient(120deg,#165dff,#722ed1)"></span><span style="height:12px;border-radius:3px;background:linear-gradient(120deg,#f76965,#f7ba1e)"></span><span style="height:12px;border-radius:3px;background:linear-gradient(120deg,#287947,#14c9c9)"></span></div>',
  "corner-sharp":
    '<div class="mk-row"><span style="background:var(--bg);border:1px solid var(--border);border-radius:0;padding:4px 10px;font-size:12px;color:var(--text-2)">直角卡片</span><span class="mk-btn primary" style="border-radius:0">确定</span></div><span style="font-size:12px;color:var(--text-3)">直角保留清楚边缘，感受还取决于边框、字体和间距</span>',
  "corner-subtle":
    '<div class="mk-row"><span style="background:var(--bg);border:1px solid var(--border);border-radius:6px;padding:4px 10px;font-size:12px;color:var(--text-2)">较小圆角卡片</span><span class="mk-btn primary" style="border-radius:6px">保存</span></div><span style="font-size:12px;color:var(--text-3)">相对尺寸较小的圆角仍保留明显边缘</span>',
  "corner-friendly":
    '<div class="mk-row"><span style="background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:4px 10px;font-size:12px;color:var(--text-2)">较大圆角卡片</span><span class="mk-btn primary" style="border-radius:12px">关注我</span></div><span style="font-size:12px;color:var(--text-3)">圆弧更明显，需要结合组件尺寸判断</span>',
  "corner-pill":
    '<div class="mk-row"><span class="mk-btn primary" style="border-radius:999px">立即体验</span><span style="width:22px;height:22px;border-radius:50%;background:linear-gradient(135deg,var(--brand),#722ed1);color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:12px">林</span></div><span style="font-size:12px;color:var(--text-3)">胶囊和圆形由半径与组件比例共同形成</span>',
  "corner-mess":
    '<div class="mk-row"><span style="width:24px;height:18px;background:var(--bg);border:1px solid var(--border);border-radius:2px"></span><span style="width:24px;height:18px;background:var(--bg);border:1px solid var(--border);border-radius:9px"></span><span style="width:24px;height:18px;background:var(--bg);border:1px solid var(--border);border-radius:16px"></span><span style="width:24px;height:18px;background:var(--bg);border:1px solid var(--border);border-radius:0"></span></div><span style="font-size:12px;color:var(--red)">同类元素没有统一规则，界面关系难以辨认</span>',
  "corner-mismatch":
    '<div class="mk-win"><span style="font-size:12px;font-weight:600;color:var(--text)">恒丰银行 · 大额转账</span><div class="mk-row"><span class="mk-btn primary" style="border-radius:999px;background:#f7ba1e;border-color:#f7ba1e;color:#1d2129">立即转账</span></div><span style="font-size:12px;color:var(--red)">按钮轮廓与页面其他控件差异过大，可能削弱整体一致性</span></div>',
  "corner-overdose":
    '<div class="mk-win"><span style="border:1px solid var(--border);border-radius:20px;padding:3px 8px;font-size:12px;color:var(--text-2);align-self:flex-start">大圆角卡片</span><span class="mk-input" style="border-radius:20px;width:100%">大圆角输入框</span><span class="mk-btn primary" style="border-radius:20px;align-self:flex-start">大圆角按钮</span><span style="font-size:12px;color:var(--red)">所有层级使用相同显著圆角，组件角色不易区分</span></div>',
  "corner-random":
    '<div class="mk-row"><span style="font-size:12px;color:var(--text-2);border:1px solid var(--border);border-radius:7px;padding:3px 8px">值 A</span><span style="font-size:12px;color:var(--text-2);border:1px solid var(--border);border-radius:13px;padding:3px 8px">值 B</span><span style="font-size:12px;color:var(--text-2);border:1px solid var(--border);border-radius:5px;padding:3px 8px">值 C</span></div><span style="font-size:12px;color:var(--red)">数值没有对应组件角色或设计 token</span>',
};
