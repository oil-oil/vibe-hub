export const masonryAndSplitLayoutScenes = {
  "masonry-use-gallery":
    '<span style="display:flex;gap:4px;width:100%"><span style="flex:1;display:flex;flex-direction:column;gap:4px"><span style="height:16px;background:var(--bg-soft);border:1px solid var(--border);border-radius:3px"></span><span style="height:10px;background:var(--bg-soft);border:1px solid var(--border);border-radius:3px"></span></span><span style="flex:1;display:flex;flex-direction:column;gap:4px"><span style="height:10px;background:var(--bg-soft);border:1px solid var(--border);border-radius:3px"></span><span style="height:16px;background:var(--bg-soft);border:1px solid var(--border);border-radius:3px"></span></span><span style="flex:1;display:flex;flex-direction:column;gap:4px"><span style="height:13px;background:var(--bg-soft);border:1px solid var(--border);border-radius:3px"></span><span style="height:13px;background:var(--bg-soft);border:1px solid var(--border);border-radius:3px"></span></span></span><span style="font-size:12px;color:var(--text-3)">作品比例不一，补位保持紧凑</span>',
  "masonry-use-feed":
    '<div class="mk-win"><span style="display:flex;gap:4px"><span style="flex:1;height:14px;background:var(--bg-soft);border:1px solid var(--border);border-radius:3px"></span><span style="flex:1;height:20px;background:var(--bg-soft);border:1px solid var(--border);border-radius:3px"></span><span style="flex:1;height:11px;background:var(--bg-soft);border:1px solid var(--border);border-radius:3px"></span></span><span style="font-size:12px;color:var(--text-3)">向下滚动继续加载</span></div><span style="font-size:12px;color:var(--text-3)">灵感流连续向下浏览</span>',
  "masonry-use-cover":
    '<div class="mk-win"><div class="mk-row between"><span style="font-size:12px;color:var(--text-2)">降噪耳机</span><span style="font-size:12px;color:var(--red)">¥ 899</span></div><div class="mk-row between"><span style="font-size:12px;color:var(--text-2)">护眼台灯</span><span style="font-size:12px;color:var(--red)">¥ 199</span></div></div><span style="font-size:12px;color:var(--text-3)">封面尺寸不一也能保持紧凑</span>',
  "masonry-use-density":
    '<div class="mk-row"><span style="width:30px;height:22px;background:var(--bg-soft);border:1px solid var(--border);border-radius:3px"></span><span style="width:30px;height:14px;background:var(--bg-soft);border:1px solid var(--border);border-radius:3px"></span><span style="width:30px;height:18px;background:var(--bg-soft);border:1px solid var(--border);border-radius:3px"></span></div><span style="font-size:12px;color:var(--text-3)">补位比整行留白更省高度</span>',
  "masonry-dont-order":
    '<div class="mk-win"><div class="mk-row"><span style="font-size:12px;color:var(--text-2)">步骤 1</span><span style="font-size:12px;color:var(--text-2)">步骤 2</span></div><div class="mk-row"><span style="font-size:12px;color:var(--red)">步骤 4 排到了步骤 3 前面</span></div></div><span style="font-size:12px;color:var(--red)">有先后顺序的内容会被补位打乱</span>',
  "masonry-dont-compare":
    '<div class="mk-win"><div class="mk-row"><i class="mk-line" style="width:30%"></i><i class="mk-line" style="width:22%"></i></div><div class="mk-row"><i class="mk-line" style="width:24%"></i><i class="mk-line" style="width:34%"></i></div></div><span style="font-size:12px;color:var(--red)">列不对齐，逐行比较更费力</span>',
  "masonry-dont-mobile":
    '<div style="display:flex;gap:2px;width:80px;border:1px solid var(--border);border-radius:6px;padding:3px"><span style="flex:1;height:30px;background:var(--bg-soft);border-radius:2px"></span><span style="flex:1;height:30px;background:var(--bg-soft);border-radius:2px"></span><span style="flex:1;height:30px;background:var(--bg-soft);border-radius:2px"></span></div><span style="font-size:12px;color:var(--red)">手机上保留多列会被压窄</span>',
  "masonry-dont-text":
    '<div class="mk-win"><i class="mk-line" style="width:85%"></i><i class="mk-line" style="width:60%"></i><i class="mk-line" style="width:75%"></i></div><span style="font-size:12px;color:var(--red)">长文补位后无法连续读完</span>',
  "split-use-login":
    '<div class="mk-win" style="display:flex;padding:0;overflow:hidden"><span style="flex:1;background:#1d2129;color:#fff;font-size:12px;padding:10px">品牌介绍</span><span style="flex:1;font-size:12px;padding:10px;color:var(--text-2)">登录表单</span></div><span style="font-size:12px;color:var(--text-3)">一侧品牌，一侧表单</span>',
  "split-use-audience":
    '<div class="mk-row"><span class="mk-btn primary">个人版</span><span class="mk-btn outline">企业版</span></div><span style="font-size:12px;color:var(--text-3)">两类用户各占一半入口</span>',
  "split-use-paths":
    '<div class="mk-row"><span class="mk-btn primary">在线试用</span><span class="mk-btn outline">预约演示</span></div><span style="font-size:12px;color:var(--text-3)">两条路径并列呈现</span>',
  "split-use-compare":
    '<div class="mk-win" style="display:flex;padding:0;overflow:hidden"><span style="flex:1;font-size:12px;padding:8px;color:var(--text-2);border-right:1px solid var(--border-light)">方案 A · 按年付</span><span style="flex:1;font-size:12px;padding:8px;color:var(--text-2)">方案 B · 按月付</span></div><span style="font-size:12px;color:var(--text-3)">两个方案同屏对照</span>',
  "split-dont-decoration":
    '<div class="mk-win" style="display:flex;padding:0;overflow:hidden"><span style="flex:1;background:var(--bg-soft)"></span><span style="flex:1;font-size:12px;padding:10px;color:var(--text-2)">全部内容都在右侧</span></div><span style="font-size:12px;color:var(--red)">一边只是装饰图，不是分屏</span>',
  "split-dont-sidebar":
    '<div class="mk-win" style="display:flex;padding:0;overflow:hidden"><span style="width:34px;background:var(--bg-soft);border-right:1px solid var(--border)"></span><span style="flex:1;padding:8px"><i class="mk-line" style="width:80%"></i><i class="mk-line" style="width:60%"></i></span></div><span style="font-size:12px;color:var(--red)">主从悬殊应使用左侧栏布局</span>',
  "split-dont-mobile":
    '<div style="display:flex;width:90px;border:1px solid var(--border);border-radius:6px;overflow:hidden"><span style="flex:1;background:#1d2129;height:36px"></span><span style="flex:1;background:var(--bg);height:36px"></span></div><span style="font-size:12px;color:var(--red)">手机上左右分屏被压窄</span>',
  "split-dont-crowded":
    '<div class="mk-win" style="display:flex;padding:0;overflow:hidden"><span style="flex:1;padding:6px;border-right:1px solid var(--border-light)"><i class="mk-line" style="width:90%"></i><i class="mk-line" style="width:70%"></i><i class="mk-line" style="width:80%"></i></span><span style="flex:1;padding:6px"><i class="mk-line" style="width:85%"></i><i class="mk-line" style="width:75%"></i><i class="mk-line" style="width:88%"></i></span></div><span style="font-size:12px;color:var(--red)">两边都塞满，焦点互相争抢</span>',
};
