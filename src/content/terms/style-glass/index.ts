import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "style-glass",
  name: "Glassmorphism",
  cn: "玻璃拟态",
  cat: "设计风格",
  tagline: "玻璃拟态是一种用半透明和背景模糊表现前后层次的视觉风格",
  desc: "它常在导航、浮层和展示页面中配合边界高光与柔和阴影使用。文字对比度要先于材质效果，并为低性能或不支持滤镜的设备准备实色背景。",
  quote: "半透明的磨砂玻璃块，后面隐约透出背景那种。",
  references: [
    {
      title: "backdrop-filter",
      title_en: "backdrop-filter",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter",
    },
  ],
  demo: '<div class="style-glass-demo glass-player"><span class="glass-orb one"></span><span class="glass-orb two"></span><span class="glass-orb three"></span><header><b><i class="ti ti-wave-sine"></i>sonora</b><span>For you</span><span>Browse</span><span>Radio</span><button><i class="ti ti-search"></i></button><button><i class="ti ti-user"></i></button></header><main><div class="glass-album"><img src="/assets/slide-forest.png" alt="Album cover"><span></span></div><section class="glass-now"><small>NOW PLAYING</small><h2>After the rain</h2><p>Arlo Parks · Softly</p><div class="glass-progress"><i></i></div><div class="glass-time"><span>1:42</span><span>3:56</span></div><nav><i class="ti ti-player-track-prev"></i><b class="ti ti-player-pause"></b><i class="ti ti-player-track-next"></i><i class="ti ti-volume"></i></nav></section><aside class="glass-queue"><header>UP NEXT <i class="ti ti-list"></i></header><p><b>01</b><span>Slow motion<small>Raveena</small></span><i>3:12</i></p><p class="on"><b>02</b><span>After the rain<small>Arlo Parks</small></span><i>3:56</i></p><p><b>03</b><span>Salt air<small>Golden Vessel</small></span><i>2:48</i></p></aside></main></div>',
  principles: [
    {
      t: "<b>先确认背后有可感知的内容</b>：半透明和模糊共同建立材质，但参数要按背景现场调试",
      m: "style-glass-three",
    },
    {
      t: "<b>细描边可以模拟边缘高光</b>：颜色、粗细和透明度跟随明暗主题，不必固定为 1px 白线",
      m: "style-glass-edge",
    },
    {
      t: "<b>透明度、边界和阴影共同表达层级</b>：近层通常更清楚，远层可以更弱",
      m: "style-glass-layer",
    },
    {
      t: "<b>背景只需提供足够变化</b>：图片、渐变或普通内容都可以，关键是模糊后仍不干扰文字",
      m: "style-glass-bg",
    },
    {
      t: "<b>用实色或 tint 保证对比</b>：深浅和透明度由文字颜色、背景与对比测试决定",
      m: "style-glass-contrast",
    },
  ],
  use: [
    {
      t: "音乐和视频界面的控制层，需要保留背景联系",
      m: "style-glass-use-music",
    },
    {
      t: "仪表盘浮层，用材质表达前后关系",
      m: "style-glass-use-float",
    },
    {
      t: "展示型登录页，但表单边界必须清楚",
      m: "style-glass-use-login",
    },
    {
      t: "作品集和主题页面，局部增加轻盈层次",
      m: "style-glass-use-portfolio",
    },
  ],
  dont: [
    {
      t: "把长篇正文直接放在复杂模糊背景上",
      m: "style-glass-dont-read",
      bad: true,
    },
    {
      t: "没有层级需求时仍让所有区域变成玻璃",
      m: "style-glass-dont-plain",
      bad: true,
    },
    {
      t: "大面积持续模糊，却没有测试目标设备性能",
      m: "style-glass-dont-perf",
      bad: true,
    },
    {
      t: "背景过透，导致文字和边界难以识别",
      m: "style-glass-dont-contrast",
      bad: true,
    },
  ],
  scenes: ["音乐播放器玻璃卡", "渐变底登录页", "玻璃拟态仪表盘", "iOS 式控制中心"],
  sceneUI: [
    '<div style="max-width:560px;margin:0 auto;border-radius:18px;overflow:hidden;position:relative;background:linear-gradient(130deg,#1e1b4b,#6d28d9 45%,#db2777 85%);padding:30px 24px">\n      <span style="position:absolute;width:150px;height:150px;border-radius:50%;background:#38bdf8;filter:blur(40px);opacity:.7;left:-40px;top:-30px"></span>\n      <span style="position:absolute;width:130px;height:130px;border-radius:50%;background:#fbbf24;filter:blur(40px);opacity:.6;right:-20px;bottom:-30px"></span>\n      <div style="position:relative;background:rgba(255,255,255,.13);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,.32);border-radius:20px;padding:16px 18px;color:#fff">\n        <div style="display:flex;align-items:center;gap:12px">\n          <img src="/assets/slide-forest.png" style="width:52px;height:52px;border-radius:12px;object-fit:cover;box-shadow:0 6px 16px rgba(0,0,0,.3)" alt="">\n          <div style="flex:1;min-width:0">\n            <div style="font-size:14px;font-weight:700">夜航星 Night Voyager</div>\n            <div style="font-size:12px;color:rgba(255,255,255,.7);margin-top:2px">不才 · 我的三体</div>\n          </div>\n          <span style="font-size:14px">🤍</span>\n        </div>\n        <div style="display:flex;align-items:center;gap:8px;margin-top:14px">\n          <span style="font-size:12px;color:rgba(255,255,255,.7)">1:24</span>\n          <div style="flex:1;height:4px;border-radius:2px;background:rgba(255,255,255,.22)"><div style="width:42%;height:100%;border-radius:2px;background:#fff"></div></div>\n          <span style="font-size:12px;color:rgba(255,255,255,.7)">3:12</span>\n        </div>\n        <div style="display:flex;justify-content:center;align-items:center;gap:26px;margin-top:12px;font-size:16px"><span>⏮</span><span style="width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.92);color:#6d28d9;display:inline-flex;align-items:center;justify-content:center;font-size:14px;box-shadow:0 6px 16px rgba(0,0,0,.25)">▶</span><span>⏭</span></div>\n      </div>\n      <div style="position:relative;display:flex;gap:8px;margin-top:12px">\n        <span style="background:rgba(255,255,255,.12);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.28);border-radius:999px;font-size:12px;color:#fff;padding:4px 12px">🔀 随机</span>\n        <span style="background:rgba(255,255,255,.12);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.28);border-radius:999px;font-size:12px;color:#fff;padding:4px 12px">📜 歌词</span>\n        <span style="background:rgba(255,255,255,.12);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.28);border-radius:999px;font-size:12px;color:#fff;padding:4px 12px">📻 电台</span>\n      </div>\n    </div>',
    '<div style="max-width:560px;margin:0 auto;border-radius:18px;overflow:hidden;position:relative;background:linear-gradient(135deg,#0f172a,#312e81 40%,#7c3aed 75%,#db2777);padding:34px 20px">\n      <span style="position:absolute;width:180px;height:180px;border-radius:50%;background:#22d3ee;filter:blur(50px);opacity:.5;left:-50px;bottom:-60px"></span>\n      <div style="position:relative;max-width:300px;margin:0 auto;background:rgba(255,255,255,.1);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,.3);border-radius:20px;padding:22px;color:#fff;box-shadow:0 20px 50px rgba(0,0,0,.3)">\n        <div style="text-align:center;font-size:18px;font-weight:700;letter-spacing:-.3px">欢迎回来 👋</div>\n        <div style="text-align:center;font-size:12px;color:rgba(255,255,255,.65);margin-top:4px">登录你的 Aurora 账号</div>\n        <div style="margin-top:16px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:10px;padding:9px 12px;font-size:12px;color:rgba(255,255,255,.75)">📮 you@example.com</div>\n        <div style="margin-top:10px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:10px;padding:9px 12px;font-size:12px;color:rgba(255,255,255,.75)">🔒 ••••••••</div>\n        <div style="margin-top:14px;background:rgba(255,255,255,.92);color:#312e81;text-align:center;font-size:13px;font-weight:700;border-radius:10px;padding:10px 0">登 录</div>\n        <div style="text-align:center;font-size:12px;color:rgba(255,255,255,.6);margin-top:12px">还没有账号？<b style="color:#fff">免费注册 →</b></div>\n      </div>\n    </div>',
    '<div style="max-width:640px;margin:0 auto;border-radius:18px;overflow:hidden;position:relative;background:linear-gradient(120deg,#164e63,#7c3aed 55%,#be185d);padding:18px">\n      <div style="position:relative;display:flex;align-items:center;gap:10px;margin-bottom:12px">\n        <b style="font-size:15px;color:#fff">Pulse 数据台</b>\n        <span style="margin-left:auto;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);border-radius:999px;font-size:12px;color:#fff;padding:3px 11px">本周 ⌄</span>\n      </div>\n      <div style="position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:10px">\n        <div style="background:rgba(255,255,255,.12);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.3);border-radius:14px;padding:12px"><div style="font-size:12px;color:rgba(255,255,255,.7)">活跃用户</div><b style="font-size:20px;color:#fff">示例</b><div style="font-size:12px;color:#6ee7b7">说明统计口径</div></div>\n        <div style="background:rgba(255,255,255,.12);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.3);border-radius:14px;padding:12px"><div style="font-size:12px;color:rgba(255,255,255,.7)">转化率</div><b style="font-size:20px;color:#fff">示例</b><div style="font-size:12px;color:#6ee7b7">说明统计口径</div></div>\n        <div style="background:rgba(255,255,255,.12);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.3);border-radius:14px;padding:12px"><div style="font-size:12px;color:rgba(255,255,255,.7)">营收</div><b style="font-size:20px;color:#fff">示例</b><div style="font-size:12px;color:#fda4af">说明统计口径</div></div>\n      </div>\n      <div style="position:relative;margin-top:10px;background:rgba(255,255,255,.12);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.3);border-radius:14px;padding:14px">\n        <div style="font-size:12px;color:rgba(255,255,255,.7);margin-bottom:10px">近 7 日访问趋势</div>\n        <div style="display:flex;align-items:flex-end;gap:8px;height:56px">\n          <i style="flex:1;height:35%;border-radius:4px 4px 0 0;background:rgba(255,255,255,.45)"></i>\n          <i style="flex:1;height:55%;border-radius:4px 4px 0 0;background:rgba(255,255,255,.45)"></i>\n          <i style="flex:1;height:45%;border-radius:4px 4px 0 0;background:rgba(255,255,255,.45)"></i>\n          <i style="flex:1;height:70%;border-radius:4px 4px 0 0;background:rgba(255,255,255,.45)"></i>\n          <i style="flex:1;height:60%;border-radius:4px 4px 0 0;background:rgba(255,255,255,.45)"></i>\n          <i style="flex:1;height:85%;border-radius:4px 4px 0 0;background:#fff"></i>\n          <i style="flex:1;height:100%;border-radius:4px 4px 0 0;background:#fff"></i>\n        </div>\n      </div>\n    </div>',
    '<div style="max-width:560px;margin:0 auto;border-radius:18px;overflow:hidden;position:relative;background:url(\'/assets/slide-city.png\') center/cover;padding:26px 22px">\n      <div style="position:absolute;inset:0;background:rgba(0,0,0,.25)"></div>\n      <div style="position:relative;display:grid;grid-template-columns:repeat(4,1fr);gap:12px;max-width:360px;margin:0 auto">\n        <div style="background:rgba(255,255,255,.22);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.35);border-radius:16px;aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:#fff"><span style="font-size:18px">✈️</span><span style="font-size:12px">飞行</span></div>\n        <div style="background:rgba(56,189,248,.5);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.45);border-radius:16px;aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:#fff"><span style="font-size:18px">📶</span><span style="font-size:12px">Wi-Fi</span></div>\n        <div style="background:rgba(59,130,246,.5);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.45);border-radius:16px;aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:#fff"><span style="font-size:18px">🦷</span><span style="font-size:12px">蓝牙</span></div>\n        <div style="background:rgba(255,255,255,.22);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.35);border-radius:16px;aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:#fff"><span style="font-size:18px">🌙</span><span style="font-size:12px">勿扰</span></div>\n        <div style="grid-column:span 2;background:rgba(255,255,255,.22);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.35);border-radius:16px;padding:12px;color:#fff"><div style="font-size:12px">☀️ 亮度</div><div style="height:6px;border-radius:3px;background:rgba(255,255,255,.3);margin-top:8px"><div style="width:70%;height:100%;border-radius:3px;background:#fff"></div></div></div>\n        <div style="grid-column:span 2;background:rgba(255,255,255,.22);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.35);border-radius:16px;padding:12px;color:#fff"><div style="font-size:12px">🔊 音量</div><div style="height:6px;border-radius:3px;background:rgba(255,255,255,.3);margin-top:8px"><div style="width:45%;height:100%;border-radius:3px;background:#fff"></div></div></div>\n      </div>\n    </div>',
  ],
  anatomy: {
    demo: '<span style="display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap">\n      <span class="ap" data-ap="bg"><span class="style-glass-chip"><i style="background:linear-gradient(120deg,#4338ca,#ec4899)"></i>鲜艳背景</span></span><span style="color:var(--text-3)">+</span>\n      <span class="ap" data-ap="tint"><span class="style-glass-chip"><i style="background:rgba(124,58,237,.18)"></i>半透明底色</span></span><span style="color:var(--text-3)">+</span>\n      <span class="ap" data-ap="blur"><span class="style-glass-chip"><i style="background:repeating-linear-gradient(45deg,#e9e4f7 0 4px,#d8ccf0 4px 8px)"></i>blur 模糊</span></span><span style="color:var(--text-3)">+</span>\n      <span class="ap" data-ap="edge"><span class="style-glass-chip"><i style="background:rgba(255,255,255,.3);border:1.5px solid rgba(255,255,255,.9)"></i>半透白描边</span></span><span style="color:var(--text-3)">=</span>\n      <span class="ap" data-ap="shadow"><span class="style-glass-chip"><i style="background:rgba(255,255,255,.6);border:none;box-shadow:0 6px 14px rgba(80,20,120,.3)"></i>悬浮软阴影</span></span>\n    </span>',
    parts: [
      {
        key: "bg",
        cn: "背景内容",
        en: "Backdrop",
        desc: "背后需要有可感知的明暗或色彩变化，模糊后仍不能干扰前景",
        desc_en:
          "There needs to be perceptible changes in light and shade or color behind the scene, and the blur should not interfere with the foreground.",
      },
      {
        key: "tint",
        cn: "半透明底色",
        en: "Tint",
        desc: "透明度按主题和对比度调整；完全不透明时看不到背后的模糊",
        desc_en:
          "Transparency adjusts by subject and contrast; no blur behind is visible at full opacity",
      },
      {
        key: "blur",
        cn: "背景模糊",
        en: "blur()",
        desc: "blur 数值按组件尺寸和背景复杂度调试，并提供无滤镜回退",
        desc_en:
          "The blur value is debugged according to component size and background complexity, and provides filter-free fallback.",
      },
      {
        key: "edge",
        cn: "边缘高光",
        en: "Edge Light",
        desc: "细描边可增强材质边界，颜色和强度要适配明暗主题",
        desc_en:
          "Thin strokes can enhance material boundaries, and the color and intensity should match the light and dark theme.",
      },
      {
        key: "shadow",
        cn: "悬浮软阴影",
        en: "Shadow",
        desc: "投影可以把浮层从背景中托起，但不要求使用彩色或固定范围",
        desc_en:
          "Drop shadows can lift overlays from the background, but do not require the use of color or a fixed range",
      },
    ],
    demo_en:
      '<span style="display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap">\n      <span class="ap" data-ap="bg"><span class="style-glass-chip"><i style="background:linear-gradient(120deg,#4338ca,#ec4899)"></i>Bright background</span></span><span style="color:var(--text-3)">+</span>\n      <span class="ap" data-ap="tint"><span class="style-glass-chip"><i style="background:rgba(124,58,237,.18)"></i>Translucent background</span></span><span style="color:var(--text-3)">+</span>\n      <span class="ap" data-ap="blur"><span class="style-glass-chip"><i style="background:repeating-linear-gradient(45deg,#e9e4f7 0 4px,#d8ccf0 4px 8px)"></i>blur blur</span></span><span style="color:var(--text-3)">+</span>\n      <span class="ap" data-ap="edge"><span class="style-glass-chip"><i style="background:rgba(255,255,255,.3);border:1.5px solid rgba(255,255,255,.9)"></i> Semi-transparent white stroke</span></span><span style="color:var(--text-3)">=</span>\n      <span class="ap" data-ap="shadow"><span class="style-glass-chip"><i style="background:rgba(255,255,255,.6);border:none;box-shadow:0 6px 14px rgba(80,20,120,.3)"></i>Suspended soft shadow</span></span>\n    </span>',
  },
  prompt:
    "做一个音乐活动的报名页，在有层次的背景上放置半透明信息面板。活动时间、地点、票价和报名按钮必须清楚可辨；玻璃效果不能降低可读性。活动信息只用我提供的资料，缺少的先标“待补充”，不要自行生成。",
  en: {
    quote:
      "Use translucent frosted-glass panels where you can faintly see the background through them.",
    tagline: "Use translucent, blurred surfaces to separate layered content",
    desc: "Glassmorphism combines transparent color, backdrop blur, light borders, and layered backgrounds. It can make floating controls feel connected to the scene behind them. Readability depends on the background, so important text needs a stable surface and sufficient contrast.",
    scenes: ["Media player", "Floating navbar", "Dashboard overlay", "Visual landing page"],
    prompt:
      "Glassmorphism interface on a controlled vivid gradient, translucent cards, backdrop blur, 1px semi-transparent white borders, soft colored shadows, stable high-contrast text surfaces",
    sceneUI: [
      '<div style="max-width:560px;margin:0 auto;border-radius:18px;overflow:hidden;position:relative;background:linear-gradient(130deg,#1e1b4b,#6d28d9 45%,#db2777 85%);padding:30px 24px">\n      <span style="position:absolute;width:150px;height:150px;border-radius:50%;background:#38bdf8;filter:blur(40px);opacity:.7;left:-40px;top:-30px"></span>\n      <span style="position:absolute;width:130px;height:130px;border-radius:50%;background:#fbbf24;filter:blur(40px);opacity:.6;right:-20px;bottom:-30px"></span>\n      <div style="position:relative;background:rgba(255,255,255,.13);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,.32);border-radius:20px;padding:16px 18px;color:#fff">\n        <div style="display:flex;align-items:center;gap:12px">\n          <img src="/assets/slide-forest.png" style="width:52px;height:52px;border-radius:12px;object-fit:cover;box-shadow:0 6px 16px rgba(0,0,0,.3)" alt="">\n          <div style="flex:1;min-width:0">\n            <div style="font-size:14px;font-weight:700">Night Voyager</div>\n            <div style="font-size:12px;color:rgba(255,255,255,.7);margin-top:2px">Bucai · My Three Body</div>\n          </div>\n          <span style="font-size:14px">🤍</span>\n        </div>\n        <div style="display:flex;align-items:center;gap:8px;margin-top:14px">\n          <span style="font-size:12px;color:rgba(255,255,255,.7)">1:24</span>\n          <div style="flex:1;height:4px;border-radius:2px;background:rgba(255,255,255,.22)"><div style="width:42%;height:100%;border-radius:2px;background:#fff"></div></div>\n          <span style="font-size:12px;color:rgba(255,255,255,.7)">3:12</span>\n        </div>\n        <div style="display:flex;justify-content:center;align-items:center;gap:26px;margin-top:12px;font-size:16px"><span>⏮</span><span style="width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.92);color:#6d28d9;display:inline-flex;align-items:center;justify-content:center;font-size:14px;box-shadow:0 6px 16px rgba(0,0,0,.25)">▶</span><span>⏭</span></div>\n      </div>\n      <div style="position:relative;display:flex;gap:8px;margin-top:12px">\n        <span style="background:rgba(255,255,255,.12);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.28);border-radius:999px;font-size:12px;color:#fff;padding:4px 12px">🔀 Random</span>\n        <span style="background:rgba(255,255,255,.12);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.28);border-radius:999px;font-size:12px;color:#fff;padding:4px 12px">📜 Lyrics</span>\n        <span style="background:rgba(255,255,255,.12);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.28);border-radius:999px;font-size:12px;color:#fff;padding:4px 12px">📻 Radio</span>\n      </div>\n    </div>',
      '<div style="max-width:560px;margin:0 auto;border-radius:18px;overflow:hidden;position:relative;background:linear-gradient(135deg,#0f172a,#312e81 40%,#7c3aed 75%,#db2777);padding:34px 20px">\n      <span style="position:absolute;width:180px;height:180px;border-radius:50%;background:#22d3ee;filter:blur(50px);opacity:.5;left:-50px;bottom:-60px"></span>\n      <div style="position:relative;max-width:300px;margin:0 auto;background:rgba(255,255,255,.1);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,.3);border-radius:20px;padding:22px;color:#fff;box-shadow:0 20px 50px rgba(0,0,0,.3)">\n        <div style="text-align:center;font-size:18px;font-weight:700;letter-spacing:-.3px">Welcome back 👋</div>\n        <div style="text-align:center;font-size:12px;color:rgba(255,255,255,.65);margin-top:4px">Log in to your Aurora account</div>\n        <div style="margin-top:16px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:10px;padding:9px 12px;font-size:12px;color:rgba(255,255,255,.75)">📮 you@example.com</div>\n        <div style="margin-top:10px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:10px;padding:9px 12px;font-size:12px;color:rgba(255,255,255,.75)">🔒 ••••••••</div>\n        <div style="margin-top:14px;background:rgba(255,255,255,.92);color:#312e81;text-align:center;font-size:13px;font-weight:700;border-radius:10px;padding:10px 0">Log in</div>\n        <div style="text-align:center;font-size:12px;color:rgba(255,255,255,.6);margin-top:12px">Don’t have an account yet? <b style="color:#fff">Free registration →</b></div>\n      </div>\n    </div>',
      '<div style="max-width:640px;margin:0 auto;border-radius:18px;overflow:hidden;position:relative;background:linear-gradient(120deg,#164e63,#7c3aed 55%,#be185d);padding:18px">\n      <div style="position:relative;display:flex;align-items:center;gap:10px;margin-bottom:12px">\n        <b style="font-size:15px;color:#fff">Pulse Data Desk</b>\n        <span style="margin-left:auto;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);border-radius:999px;font-size:12px;color:#fff;padding:3px 11px">This week ⌄</span>\n      </div>\n      <div style="position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:10px">\n        <div style="background:rgba(255,255,255,.12);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.3);border-radius:14px;padding:12px"><div style="font-size:12px;color:rgba(255,255,255,.7)">Active users</div><b style="font-size:20px;color:#fff">Example</b><div style="font-size:12px;color:#6ee7b7">Explanation of calculation method</div></div>\n        <div style="background:rgba(255,255,255,.12);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.3);border-radius:14px;padding:12px"><div style="font-size:12px;color:rgba(255,255,255,.7)">Conversion rate</div><b style="font-size:20px;color:#fff">Example</b><div style="font-size:12px;color:#6ee7b7">Explanation of calculation method</div></div>\n        <div style="background:rgba(255,255,255,.12);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.3);border-radius:14px;padding:12px"><div style="font-size:12px;color:rgba(255,255,255,.7)">Revenue</div><b style="font-size:20px;color:#fff">Example</b><div style="font-size:12px;color:#fda4af">Explanation of calculation method</div></div>\n      </div>\n      <div style="position:relative;margin-top:10px;background:rgba(255,255,255,.12);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.3);border-radius:14px;padding:14px">\n        <div style="font-size:12px;color:rgba(255,255,255,.7);margin-bottom:10px">Visit trends in the past 7 days</div>\n        <div style="display:flex;align-items:flex-end;gap:8px;height:56px">\n          <i style="flex:1;height:35%;border-radius:4px 4px 0 0;background:rgba(255,255,255,.45)"></i>\n          <i style="flex:1;height:55%;border-radius:4px 4px 0 0;background:rgba(255,255,255,.45)"></i>\n          <i style="flex:1;height:45%;border-radius:4px 4px 0 0;background:rgba(255,255,255,.45)"></i>\n          <i style="flex:1;height:70%;border-radius:4px 4px 0 0;background:rgba(255,255,255,.45)"></i>\n          <i style="flex:1;height:60%;border-radius:4px 4px 0 0;background:rgba(255,255,255,.45)"></i>\n          <i style="flex:1;height:85%;border-radius:4px 4px 0 0;background:#fff"></i>\n          <i style="flex:1;height:100%;border-radius:4px 4px 0 0;background:#fff"></i>\n        </div>\n      </div>\n    </div>',
      '<div style="max-width:560px;margin:0 auto;border-radius:18px;overflow:hidden;position:relative;background:url(\'/assets/slide-city.png\') center/cover;padding:26px 22px">\n      <div style="position:absolute;inset:0;background:rgba(0,0,0,.25)"></div>\n      <div style="position:relative;display:grid;grid-template-columns:repeat(4,1fr);gap:12px;max-width:360px;margin:0 auto">\n        <div style="background:rgba(255,255,255,.22);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.35);border-radius:16px;aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:#fff"><span style="font-size:18px">✈️</span><span style="font-size:12px">Flying</span></div>\n        <div style="background:rgba(56,189,248,.5);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.45);border-radius:16px;aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:#fff"><span style="font-size:18px">📶</span><span style="font-size:12px">Wi-Fi</span></div>\n        <div style="background:rgba(59,130,246,.5);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.45);border-radius:16px;aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:#fff"><span style="font-size:18px">🦷</span><span style="font-size:12px">Bluetooth</span></div>\n        <div style="background:rgba(255,255,255,.22);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.35);border-radius:16px;aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:#fff"><span style="font-size:18px">🌙</span><span style="font-size:12px">Do not disturb</span></div>\n        <div style="grid-column:span 2;background:rgba(255,255,255,.22);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.35);border-radius:16px;padding:12px;color:#fff"><div style="font-size:12px">☀️ Brightness</div><div style="height:6px;border-radius:3px;background:rgba(255,255,255,.3);margin-top:8px"><div style="width:70%;height:100%;border-radius:3px;background:#fff"></div></div></div>\n        <div style="grid-column:span 2;background:rgba(255,255,255,.22);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.35);border-radius:16px;padding:12px;color:#fff"><div style="font-size:12px">🔊 volume</div><div style="height:6px;border-radius:3px;background:rgba(255,255,255,.3);margin-top:8px"><div style="width:45%;height:100%;border-radius:3px;background:#fff"></div></div></div>\n      </div>\n    </div>',
    ],
    principles: [
      {
        t: "Use translucency only where a real layer relationship exists",
        m: "style-glass-three",
      },
      {
        t: "Keep text contrast stable across changing backgrounds",
        m: "style-glass-edge",
      },
      {
        t: "Pair blur with a visible tint and edge",
        m: "style-glass-layer",
      },
      {
        t: "Limit the number of overlapping glass surfaces",
        m: "style-glass-bg",
      },
      {
        t: "Provide a clear fallback when blur is unavailable",
        m: "style-glass-contrast",
      },
    ],
    use: [
      {
        t: "Media controls over imagery",
        m: "style-glass-use-music",
      },
      {
        t: "Floating navigation",
        m: "style-glass-use-float",
      },
      {
        t: "A compact overlay or status panel",
        m: "style-glass-use-login",
      },
      {
        t: "A visual product with controlled backgrounds",
        m: "style-glass-use-portfolio",
      },
    ],
    dont: [
      {
        t: "Place body text on unpredictable transparent backgrounds",
        m: "style-glass-dont-read",
        bad: true,
      },
      {
        t: "Nest many blurred panels",
        m: "style-glass-dont-plain",
        bad: true,
      },
      {
        t: "Use glass on every card and control",
        m: "style-glass-dont-perf",
        bad: true,
      },
      {
        t: "Rely on blur alone to show boundaries",
        m: "style-glass-dont-contrast",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div style="max-width:560px;margin:0 auto;border-radius:18px;overflow:hidden;position:relative;background:linear-gradient(130deg,#1e1b4b,#6d28d9 45%,#db2777 85%);padding:30px 24px">\n      <span style="position:absolute;width:150px;height:150px;border-radius:50%;background:#38bdf8;filter:blur(40px);opacity:.7;left:-40px;top:-30px"></span>\n      <span style="position:absolute;width:130px;height:130px;border-radius:50%;background:#fbbf24;filter:blur(40px);opacity:.6;right:-20px;bottom:-30px"></span>\n      <div style="position:relative;background:rgba(255,255,255,.13);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,.32);border-radius:20px;padding:16px 18px;color:#fff">\n        <div style="display:flex;align-items:center;gap:12px">\n          <img src="/assets/slide-forest.png" style="width:52px;height:52px;border-radius:12px;object-fit:cover;box-shadow:0 6px 16px rgba(0,0,0,.3)" alt="">\n          <div style="flex:1;min-width:0">\n            <div style="font-size:14px;font-weight:700">Night Voyager</div>\n            <div style="font-size:12px;color:rgba(255,255,255,.7);margin-top:2px">Bucai · My Three Body</div>\n          </div>\n          <span style="font-size:14px">🤍</span>\n        </div>\n        <div style="display:flex;align-items:center;gap:8px;margin-top:14px">\n          <span style="font-size:12px;color:rgba(255,255,255,.7)">1:24</span>\n          <div style="flex:1;height:4px;border-radius:2px;background:rgba(255,255,255,.22)"><div style="width:42%;height:100%;border-radius:2px;background:#fff"></div></div>\n          <span style="font-size:12px;color:rgba(255,255,255,.7)">3:12</span>\n        </div>\n        <div style="display:flex;justify-content:center;align-items:center;gap:26px;margin-top:12px;font-size:16px"><span>⏮</span><span style="width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.92);color:#6d28d9;display:inline-flex;align-items:center;justify-content:center;font-size:14px;box-shadow:0 6px 16px rgba(0,0,0,.25)">▶</span><span>⏭</span></div>\n      </div>\n      <div style="position:relative;display:flex;gap:8px;margin-top:12px">\n        <span style="background:rgba(255,255,255,.12);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.28);border-radius:999px;font-size:12px;color:#fff;padding:4px 12px">🔀 Random</span>\n        <span style="background:rgba(255,255,255,.12);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.28);border-radius:999px;font-size:12px;color:#fff;padding:4px 12px">📜 Lyrics</span>\n        <span style="background:rgba(255,255,255,.12);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.28);border-radius:999px;font-size:12px;color:#fff;padding:4px 12px">📻 Radio</span>\n      </div>\n    </div>',
    '<div style="max-width:560px;margin:0 auto;border-radius:18px;overflow:hidden;position:relative;background:linear-gradient(135deg,#0f172a,#312e81 40%,#7c3aed 75%,#db2777);padding:34px 20px">\n      <span style="position:absolute;width:180px;height:180px;border-radius:50%;background:#22d3ee;filter:blur(50px);opacity:.5;left:-50px;bottom:-60px"></span>\n      <div style="position:relative;max-width:300px;margin:0 auto;background:rgba(255,255,255,.1);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,.3);border-radius:20px;padding:22px;color:#fff;box-shadow:0 20px 50px rgba(0,0,0,.3)">\n        <div style="text-align:center;font-size:18px;font-weight:700;letter-spacing:-.3px">Welcome back 👋</div>\n        <div style="text-align:center;font-size:12px;color:rgba(255,255,255,.65);margin-top:4px">Log in to your Aurora account</div>\n        <div style="margin-top:16px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:10px;padding:9px 12px;font-size:12px;color:rgba(255,255,255,.75)">📮 you@example.com</div>\n        <div style="margin-top:10px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:10px;padding:9px 12px;font-size:12px;color:rgba(255,255,255,.75)">🔒 ••••••••</div>\n        <div style="margin-top:14px;background:rgba(255,255,255,.92);color:#312e81;text-align:center;font-size:13px;font-weight:700;border-radius:10px;padding:10px 0">Log in</div>\n        <div style="text-align:center;font-size:12px;color:rgba(255,255,255,.6);margin-top:12px">Don’t have an account yet? <b style="color:#fff">Free registration →</b></div>\n      </div>\n    </div>',
    '<div style="max-width:640px;margin:0 auto;border-radius:18px;overflow:hidden;position:relative;background:linear-gradient(120deg,#164e63,#7c3aed 55%,#be185d);padding:18px">\n      <div style="position:relative;display:flex;align-items:center;gap:10px;margin-bottom:12px">\n        <b style="font-size:15px;color:#fff">Pulse Data Desk</b>\n        <span style="margin-left:auto;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);border-radius:999px;font-size:12px;color:#fff;padding:3px 11px">This week ⌄</span>\n      </div>\n      <div style="position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:10px">\n        <div style="background:rgba(255,255,255,.12);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.3);border-radius:14px;padding:12px"><div style="font-size:12px;color:rgba(255,255,255,.7)">Active users</div><b style="font-size:20px;color:#fff">Example</b><div style="font-size:12px;color:#6ee7b7">Explanation of calculation method</div></div>\n        <div style="background:rgba(255,255,255,.12);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.3);border-radius:14px;padding:12px"><div style="font-size:12px;color:rgba(255,255,255,.7)">Conversion rate</div><b style="font-size:20px;color:#fff">Example</b><div style="font-size:12px;color:#6ee7b7">Explanation of calculation method</div></div>\n        <div style="background:rgba(255,255,255,.12);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.3);border-radius:14px;padding:12px"><div style="font-size:12px;color:rgba(255,255,255,.7)">Revenue</div><b style="font-size:20px;color:#fff">Example</b><div style="font-size:12px;color:#fda4af">Explanation of calculation method</div></div>\n      </div>\n      <div style="position:relative;margin-top:10px;background:rgba(255,255,255,.12);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.3);border-radius:14px;padding:14px">\n        <div style="font-size:12px;color:rgba(255,255,255,.7);margin-bottom:10px">Visit trends in the past 7 days</div>\n        <div style="display:flex;align-items:flex-end;gap:8px;height:56px">\n          <i style="flex:1;height:35%;border-radius:4px 4px 0 0;background:rgba(255,255,255,.45)"></i>\n          <i style="flex:1;height:55%;border-radius:4px 4px 0 0;background:rgba(255,255,255,.45)"></i>\n          <i style="flex:1;height:45%;border-radius:4px 4px 0 0;background:rgba(255,255,255,.45)"></i>\n          <i style="flex:1;height:70%;border-radius:4px 4px 0 0;background:rgba(255,255,255,.45)"></i>\n          <i style="flex:1;height:60%;border-radius:4px 4px 0 0;background:rgba(255,255,255,.45)"></i>\n          <i style="flex:1;height:85%;border-radius:4px 4px 0 0;background:#fff"></i>\n          <i style="flex:1;height:100%;border-radius:4px 4px 0 0;background:#fff"></i>\n        </div>\n      </div>\n    </div>',
    '<div style="max-width:560px;margin:0 auto;border-radius:18px;overflow:hidden;position:relative;background:url(\'/assets/slide-city.png\') center/cover;padding:26px 22px">\n      <div style="position:absolute;inset:0;background:rgba(0,0,0,.25)"></div>\n      <div style="position:relative;display:grid;grid-template-columns:repeat(4,1fr);gap:12px;max-width:360px;margin:0 auto">\n        <div style="background:rgba(255,255,255,.22);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.35);border-radius:16px;aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:#fff"><span style="font-size:18px">✈️</span><span style="font-size:12px">Flying</span></div>\n        <div style="background:rgba(56,189,248,.5);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.45);border-radius:16px;aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:#fff"><span style="font-size:18px">📶</span><span style="font-size:12px">Wi-Fi</span></div>\n        <div style="background:rgba(59,130,246,.5);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.45);border-radius:16px;aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:#fff"><span style="font-size:18px">🦷</span><span style="font-size:12px">Bluetooth</span></div>\n        <div style="background:rgba(255,255,255,.22);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.35);border-radius:16px;aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:#fff"><span style="font-size:18px">🌙</span><span style="font-size:12px">Do not disturb</span></div>\n        <div style="grid-column:span 2;background:rgba(255,255,255,.22);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.35);border-radius:16px;padding:12px;color:#fff"><div style="font-size:12px">☀️ Brightness</div><div style="height:6px;border-radius:3px;background:rgba(255,255,255,.3);margin-top:8px"><div style="width:70%;height:100%;border-radius:3px;background:#fff"></div></div></div>\n        <div style="grid-column:span 2;background:rgba(255,255,255,.22);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.35);border-radius:16px;padding:12px;color:#fff"><div style="font-size:12px">🔊 volume</div><div style="height:6px;border-radius:3px;background:rgba(255,255,255,.3);margin-top:8px"><div style="width:45%;height:100%;border-radius:3px;background:#fff"></div></div></div>\n      </div>\n    </div>',
  ],
  prompt_en:
    "Glassmorphism interface on a controlled vivid gradient, translucent cards, backdrop blur, 1px semi-transparent white borders, soft colored shadows, stable high-contrast text surfaces",
});
