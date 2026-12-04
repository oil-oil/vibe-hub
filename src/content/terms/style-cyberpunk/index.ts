import { defineTerm } from "../../define-term.ts";

const CYBER_WAVE_SVG =
  '<svg viewBox="0 0 240 28" fill="none" aria-hidden="true"><path d="M0 15H24L32 7L40 22L48 11L56 15H84L92 4L100 24L108 9L116 15H150L158 6L166 21L174 12L182 15H240" stroke="#00f0ff" stroke-width="2" stroke-linejoin="round"/><path d="M0 15H240" stroke="rgba(255,42,133,0.35)" stroke-width="1" stroke-dasharray="3 4"/></svg>';

const CYBER_DEMO_ZH = `<div class="style-cyber-demo cyber-thumb">
  <header class="cyber-hud-bar">
    <b>NEON CIRCUIT // 2099</b>
    <span class="cyber-hud-code">SEC-09</span>
    <span class="cyber-live-tag"><i></i>LIVE · 第 4 局</span>
  </header>
  <div class="cyber-thumb-grid">
    <div class="cyber-bevel">
      <section class="cyber-bevel-in cyber-hero-in">
        <span class="cyber-eyebrow">总决赛 · 地图 03 新涩谷</span>
        <div class="cyber-match-row">
          <h2>KAIROS vs VEX-9</h2>
          <span class="cyber-score">13<em>:</em>11</span>
        </div>
        <div class="cyber-wave">${CYBER_WAVE_SVG}</div>
        <div class="cyber-btn-row">
          <span class="cyber-cta">进入直播信号 →</span>
          <span class="cyber-ghost">赛程表</span>
        </div>
      </section>
    </div>
    <div class="cyber-bevel is-magenta">
      <aside class="cyber-bevel-in cyber-side-in">
        <div class="cyber-side-head">
          <b>战队能量</b>
          <span>SYNC 98%</span>
        </div>
        <div class="cyber-meter-row">
          <div class="cyber-meter-head"><span>KAIRO-01</span><strong>94%</strong></div>
          <div class="cyber-meter-track"><i style="width:94%"></i></div>
        </div>
        <div class="cyber-meter-row">
          <div class="cyber-meter-head"><span>NYX-04</span><strong>86%</strong></div>
          <div class="cyber-meter-track"><i style="width:86%"></i></div>
        </div>
        <div class="cyber-meter-row">
          <div class="cyber-meter-head"><span>VEX-09</span><strong class="is-pink">71%</strong></div>
          <div class="cyber-meter-track"><i class="is-pink" style="width:71%"></i></div>
        </div>
        <div class="cyber-side-foot">
          <span>NEO-TYO</span>
          <strong>12ms</strong>
        </div>
      </aside>
    </div>
  </div>
</div>`;

const CYBER_DEMO_EN = `<div class="style-cyber-demo cyber-thumb">
  <header class="cyber-hud-bar">
    <b>NEON CIRCUIT // 2099</b>
    <span class="cyber-hud-code">SEC-09</span>
    <span class="cyber-live-tag"><i></i>LIVE · R04</span>
  </header>
  <div class="cyber-thumb-grid">
    <div class="cyber-bevel">
      <section class="cyber-bevel-in cyber-hero-in">
        <span class="cyber-eyebrow">GRAND FINALS · MAP 03</span>
        <div class="cyber-match-row">
          <h2>KAIROS vs VEX-9</h2>
          <span class="cyber-score">13<em>:</em>11</span>
        </div>
        <div class="cyber-wave">${CYBER_WAVE_SVG}</div>
        <div class="cyber-btn-row">
          <span class="cyber-cta">WATCH FEED →</span>
          <span class="cyber-ghost">BRACKET</span>
        </div>
      </section>
    </div>
    <div class="cyber-bevel is-magenta">
      <aside class="cyber-bevel-in cyber-side-in">
        <div class="cyber-side-head">
          <b>SQUAD LINK</b>
          <span>SYNC 98%</span>
        </div>
        <div class="cyber-meter-row">
          <div class="cyber-meter-head"><span>KAIRO-01</span><strong>94%</strong></div>
          <div class="cyber-meter-track"><i style="width:94%"></i></div>
        </div>
        <div class="cyber-meter-row">
          <div class="cyber-meter-head"><span>NYX-04</span><strong>86%</strong></div>
          <div class="cyber-meter-track"><i style="width:86%"></i></div>
        </div>
        <div class="cyber-meter-row">
          <div class="cyber-meter-head"><span>VEX-09</span><strong class="is-pink">71%</strong></div>
          <div class="cyber-meter-track"><i class="is-pink" style="width:71%"></i></div>
        </div>
        <div class="cyber-side-foot">
          <span>NEO-TYO</span>
          <strong>12ms</strong>
        </div>
      </aside>
    </div>
  </div>
</div>`;

const CYBER_DETAIL_ZH = `<div class="style-cyber-demo cyber-app">
  <header class="cyber-hud-bar">
    <b>NEON CIRCUIT // 2099</b>
    <span class="cyber-hud-code">SEC-09</span>
    <nav class="cyber-app-tabs">
      <span class="on">主舞台</span>
      <span>对阵图</span>
      <span>遥测</span>
      <span>战队</span>
    </nav>
    <span class="cyber-live-tag"><i></i>LIVE · 决胜局</span>
  </header>
  <main class="cyber-app-grid">
    <div class="cyber-bevel">
      <section class="cyber-bevel-in cyber-app-stage">
        <div>
          <span class="cyber-eyebrow">MATCH 07 · NEO-SHIBUYA ARENA</span>
          <h2>霓虹巡回赛总决赛</h2>
          <p>加时赛赛点开启，十六支战队角逐年度总冠军，实时遥测信道稳定在线。</p>
        </div>
        <div class="cyber-scoreboard">
          <div class="cyber-team"><small>TEAM A · 进攻方</small><b>KAIROS</b></div>
          <div class="cyber-score">13<em>:</em>11</div>
          <div class="cyber-team is-right"><small>TEAM B · 防守方</small><b>VEX-9</b></div>
        </div>
        <div class="cyber-wave">${CYBER_WAVE_SVG}</div>
        <div class="cyber-btn-row">
          <span class="cyber-cta">接入主舞台信号 →</span>
          <span class="cyber-ghost">战术地图</span>
        </div>
      </section>
    </div>
    <div class="cyber-app-right">
      <div class="cyber-bevel is-magenta">
        <section class="cyber-bevel-in cyber-side-in">
          <div class="cyber-side-head">
            <b>选手护盾与能量</b>
            <span>144Hz</span>
          </div>
          <div class="cyber-meter-row">
            <div class="cyber-meter-head"><span>KAIRO-01 · 突击</span><strong>94%</strong></div>
            <div class="cyber-meter-track"><i style="width:94%"></i></div>
          </div>
          <div class="cyber-meter-row">
            <div class="cyber-meter-head"><span>NYX-04 · 侦察</span><strong>88%</strong></div>
            <div class="cyber-meter-track"><i style="width:88%"></i></div>
          </div>
          <div class="cyber-meter-row">
            <div class="cyber-meter-head"><span>VEX-09 · 狙击</span><strong class="is-pink">71%</strong></div>
            <div class="cyber-meter-track"><i class="is-pink" style="width:71%"></i></div>
          </div>
        </section>
      </div>
      <div class="cyber-bevel">
        <section class="cyber-bevel-in cyber-feed">
          <div class="cyber-side-head">
            <b>实时战报</b>
            <span>LOG // 04</span>
          </div>
          <div class="cyber-feed-line"><span><b>22:41</b> B 区中继节点占领</span><em>+150</em></div>
          <div class="cyber-feed-line"><span><b>22:42</b> 脉冲护盾充能完成</span><span>OK</span></div>
          <div class="cyber-feed-line"><span><b>22:43</b> KAIROS 进入赛点</span><em>LIVE</em></div>
        </section>
      </div>
    </div>
  </main>
  <footer class="cyber-status-strip">
    <span>NODE <b>NEO-TYO-04</b></span>
    <span>LATENCY <b>12ms</b></span>
    <span>BITRATE <b>18.4 Mbps</b></span>
    <span>PACKET LOSS <b>0.0%</b></span>
  </footer>
</div>`;

const CYBER_DETAIL_EN = `<div class="style-cyber-demo cyber-app">
  <header class="cyber-hud-bar">
    <b>NEON CIRCUIT // 2099</b>
    <span class="cyber-hud-code">SEC-09</span>
    <nav class="cyber-app-tabs">
      <span class="on">ARENA</span>
      <span>BRACKET</span>
      <span>TELEMETRY</span>
      <span>ROSTER</span>
    </nav>
    <span class="cyber-live-tag"><i></i>LIVE · MATCH PT</span>
  </header>
  <main class="cyber-app-grid">
    <div class="cyber-bevel">
      <section class="cyber-bevel-in cyber-app-stage">
        <div>
          <span class="cyber-eyebrow">MATCH 07 · NEO-SHIBUYA ARENA</span>
          <h2>Neon Circuit Finals</h2>
          <p>Overtime match point live. Sixteen squads compete for the orbital cup with zero packet drop.</p>
        </div>
        <div class="cyber-scoreboard">
          <div class="cyber-team"><small>TEAM A · ATK</small><b>KAIROS</b></div>
          <div class="cyber-score">13<em>:</em>11</div>
          <div class="cyber-team is-right"><small>TEAM B · DEF</small><b>VEX-9</b></div>
        </div>
        <div class="cyber-wave">${CYBER_WAVE_SVG}</div>
        <div class="cyber-btn-row">
          <span class="cyber-cta">JOIN LIVE FEED →</span>
          <span class="cyber-ghost">TACTICAL MAP</span>
        </div>
      </section>
    </div>
    <div class="cyber-app-right">
      <div class="cyber-bevel is-magenta">
        <section class="cyber-bevel-in cyber-side-in">
          <div class="cyber-side-head">
            <b>SQUAD SHIELDS</b>
            <span>144Hz</span>
          </div>
          <div class="cyber-meter-row">
            <div class="cyber-meter-head"><span>KAIRO-01 · STRIKER</span><strong>94%</strong></div>
            <div class="cyber-meter-track"><i style="width:94%"></i></div>
          </div>
          <div class="cyber-meter-row">
            <div class="cyber-meter-head"><span>NYX-04 · RECON</span><strong>88%</strong></div>
            <div class="cyber-meter-track"><i style="width:88%"></i></div>
          </div>
          <div class="cyber-meter-row">
            <div class="cyber-meter-head"><span>VEX-09 · SNIPER</span><strong class="is-pink">71%</strong></div>
            <div class="cyber-meter-track"><i class="is-pink" style="width:71%"></i></div>
          </div>
        </section>
      </div>
      <div class="cyber-bevel">
        <section class="cyber-bevel-in cyber-feed">
          <div class="cyber-side-head">
            <b>LIVE FEED</b>
            <span>LOG // 04</span>
          </div>
          <div class="cyber-feed-line"><span><b>22:41</b> Sector B relay captured</span><em>+150</em></div>
          <div class="cyber-feed-line"><span><b>22:42</b> Pulse shield restored</span><span>OK</span></div>
          <div class="cyber-feed-line"><span><b>22:43</b> KAIROS reaches match point</span><em>LIVE</em></div>
        </section>
      </div>
    </div>
  </main>
  <footer class="cyber-status-strip">
    <span>NODE <b>NEO-TYO-04</b></span>
    <span>LATENCY <b>12ms</b></span>
    <span>BITRATE <b>18.4 Mbps</b></span>
    <span>PACKET LOSS <b>0.0%</b></span>
  </footer>
</div>`;

const SCENE_UI_ZH = [
  `<div style="max-width:580px;margin:0 auto;background:#070a14;background-image:linear-gradient(rgba(0,240,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(0,240,255,.06) 1px,transparent 1px);background-size:20px 20px;border:1px solid rgba(0,240,255,.45);padding:18px 20px;color:#f1f5f9">
    <div style="display:flex;align-items:center;justify-content:space-between;font-family:ui-monospace,monospace;font-size:12px;border-bottom:1px solid rgba(0,240,255,.25);padding-bottom:8px">
      <b style="color:#00f0ff;letter-spacing:1px">NEON CIRCUIT // 2099</b>
      <span style="padding:2px 8px;border:1px solid #ff2a85;background:rgba(255,42,133,.16);color:#ff7eb6;font-weight:700">● LIVE</span>
    </div>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;margin-top:14px">
      <div>
        <div style="font-family:ui-monospace,monospace;font-size:11px;color:#fcee0a;letter-spacing:1px">GRAND FINALS · BO5</div>
        <div style="font-size:20px;font-weight:800;margin-top:3px">KAIROS 13 : 11 VEX-9</div>
        <div style="font-size:12px;color:#cbd5e1;margin-top:4px">今晚 21:30 新涩谷主舞台 · 4K 144fps 直播</div>
      </div>
      <span style="padding:9px 15px;background:#00f0ff;color:#03111a;font-family:ui-monospace,monospace;font-size:12px;font-weight:800;clip-path:polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,0 100%)">立即观赛</span>
    </div>
  </div>`,
  `<div style="max-width:560px;margin:0 auto;background:#090b16;border:1px solid rgba(255,42,133,.45);padding:18px 20px;color:#f8fafc">
    <div style="display:flex;justify-content:space-between;align-items:center;font-family:ui-monospace,monospace;font-size:12px">
      <span style="color:#ff7eb6;font-weight:800">SYNTHWAVE FEST // NEO-07</span>
      <span style="color:#fcee0a">10.24 — 10.26</span>
    </div>
    <div style="font-size:21px;font-weight:800;margin-top:8px">合成器午夜音乐节</div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:12px;font-family:ui-monospace,monospace">
      <div style="background:#11172a;border:1px solid rgba(0,240,255,.35);padding:10px"><div style="font-size:11px;color:#00f0ff">21:00</div><b style="font-size:13px">KAVINSKY</b></div>
      <div style="background:#11172a;border:1px solid rgba(255,42,133,.45);padding:10px"><div style="font-size:11px;color:#ff7eb6">22:30</div><b style="font-size:13px">PERTURBATOR</b></div>
      <div style="background:#11172a;border:1px solid rgba(252,238,10,.35);padding:10px"><div style="font-size:11px;color:#fcee0a">00:00</div><b style="font-size:13px">NIGHTCALL</b></div>
    </div>
  </div>`,
  `<div style="max-width:540px;margin:0 auto;background:#080d1a;border:1px solid rgba(0,240,255,.4);padding:16px 18px;color:#f1f5f9;font-family:ui-monospace,monospace">
    <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:10px">
      <b style="color:#00f0ff">CYBER-DECK v4.2</b>
      <span style="color:#cbd5e1">RAM 24 / 32 GB</span>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      <div style="background:#10182d;border-left:3px solid #00f0ff;padding:10px"><div style="font-size:11px;color:#94a3b8">光学义眼</div><b style="font-size:14px;color:#f8fafc">MK-IV 8x</b></div>
      <div style="background:#10182d;border-left:3px solid #ff2a85;padding:10px"><div style="font-size:11px;color:#94a3b8">神经超频</div><b style="font-size:14px;color:#f8fafc">+18% 反应</b></div>
    </div>
  </div>`,
  `<div style="max-width:540px;margin:0 auto;background:#070a14;border:1px solid rgba(0,240,255,.38);padding:18px 20px;color:#f8fafc">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <span style="padding:2px 8px;background:#fcee0a;color:#070a14;font-family:ui-monospace,monospace;font-size:11px;font-weight:800">48H HACKATHON</span>
      <span style="font-family:ui-monospace,monospace;font-size:12px;color:#00f0ff">剩余 12 席</span>
    </div>
    <div style="font-size:19px;font-weight:800;margin-top:8px">NIGHTCODE // 硬件与 AI 赛道</div>
    <div style="font-size:12px;color:#cbd5e1;margin-top:4px">11 月 15 日 · 上海西岸穹顶 · 现场组队与 Demo 路演</div>
    <div style="margin-top:12px;display:inline-block;padding:8px 16px;background:#00f0ff;color:#03111a;font-family:ui-monospace,monospace;font-size:12px;font-weight:800">提交报名 →</div>
  </div>`,
];

const SCENE_UI_EN = [
  `<div style="max-width:580px;margin:0 auto;background:#070a14;background-image:linear-gradient(rgba(0,240,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(0,240,255,.06) 1px,transparent 1px);background-size:20px 20px;border:1px solid rgba(0,240,255,.45);padding:18px 20px;color:#f1f5f9">
    <div style="display:flex;align-items:center;justify-content:space-between;font-family:ui-monospace,monospace;font-size:12px;border-bottom:1px solid rgba(0,240,255,.25);padding-bottom:8px">
      <b style="color:#00f0ff;letter-spacing:1px">NEON CIRCUIT // 2099</b>
      <span style="padding:2px 8px;border:1px solid #ff2a85;background:rgba(255,42,133,.16);color:#ff7eb6;font-weight:700">● LIVE</span>
    </div>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;margin-top:14px">
      <div>
        <div style="font-family:ui-monospace,monospace;font-size:11px;color:#fcee0a;letter-spacing:1px">GRAND FINALS · BO5</div>
        <div style="font-size:20px;font-weight:800;margin-top:3px">KAIROS 13 : 11 VEX-9</div>
        <div style="font-size:12px;color:#cbd5e1;margin-top:4px">Tonight 21:30 · Neo-Shibuya Main Stage · 4K 144fps</div>
      </div>
      <span style="padding:9px 15px;background:#00f0ff;color:#03111a;font-family:ui-monospace,monospace;font-size:12px;font-weight:800;clip-path:polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,0 100%)">WATCH LIVE</span>
    </div>
  </div>`,
  `<div style="max-width:560px;margin:0 auto;background:#090b16;border:1px solid rgba(255,42,133,.45);padding:18px 20px;color:#f8fafc">
    <div style="display:flex;justify-content:space-between;align-items:center;font-family:ui-monospace,monospace;font-size:12px">
      <span style="color:#ff7eb6;font-weight:800">SYNTHWAVE FEST // NEO-07</span>
      <span style="color:#fcee0a">OCT 24 — OCT 26</span>
    </div>
    <div style="font-size:21px;font-weight:800;margin-top:8px">Midnight Synth Festival</div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:12px;font-family:ui-monospace,monospace">
      <div style="background:#11172a;border:1px solid rgba(0,240,255,.35);padding:10px"><div style="font-size:11px;color:#00f0ff">21:00</div><b style="font-size:13px">KAVINSKY</b></div>
      <div style="background:#11172a;border:1px solid rgba(255,42,133,.45);padding:10px"><div style="font-size:11px;color:#ff7eb6">22:30</div><b style="font-size:13px">PERTURBATOR</b></div>
      <div style="background:#11172a;border:1px solid rgba(252,238,10,.35);padding:10px"><div style="font-size:11px;color:#fcee0a">00:00</div><b style="font-size:13px">NIGHTCALL</b></div>
    </div>
  </div>`,
  `<div style="max-width:540px;margin:0 auto;background:#080d1a;border:1px solid rgba(0,240,255,.4);padding:16px 18px;color:#f1f5f9;font-family:ui-monospace,monospace">
    <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:10px">
      <b style="color:#00f0ff">CYBER-DECK v4.2</b>
      <span style="color:#cbd5e1">RAM 24 / 32 GB</span>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      <div style="background:#10182d;border-left:3px solid #00f0ff;padding:10px"><div style="font-size:11px;color:#94a3b8">Kiroshi Optics</div><b style="font-size:14px;color:#f8fafc">MK-IV 8x</b></div>
      <div style="background:#10182d;border-left:3px solid #ff2a85;padding:10px"><div style="font-size:11px;color:#94a3b8">Reflex Boost</div><b style="font-size:14px;color:#f8fafc">+18% Sync</b></div>
    </div>
  </div>`,
  `<div style="max-width:540px;margin:0 auto;background:#070a14;border:1px solid rgba(0,240,255,.38);padding:18px 20px;color:#f8fafc">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <span style="padding:2px 8px;background:#fcee0a;color:#070a14;font-family:ui-monospace,monospace;font-size:11px;font-weight:800">48H HACKATHON</span>
      <span style="font-family:ui-monospace,monospace;font-size:12px;color:#00f0ff">12 SEATS LEFT</span>
    </div>
    <div style="font-size:19px;font-weight:800;margin-top:8px">NIGHTCODE // Hardware & AI Track</div>
    <div style="font-size:12px;color:#cbd5e1;margin-top:4px">Nov 15 · West Bund Dome · Live teams and midnight demo finals</div>
    <div style="margin-top:12px;display:inline-block;padding:8px 16px;background:#00f0ff;color:#03111a;font-family:ui-monospace,monospace;font-size:12px;font-weight:800">REGISTER NOW →</div>
  </div>`,
];

export default defineTerm({
  id: "style-cyberpunk",
  name: "Cyberpunk",
  cn: "赛博朋克",
  cat: "设计风格",
  quote: "想做成未来科幻游戏那种页面，深黑底色配青色和玫红霓虹发光，卡片带斜切角和状态条。",
  tagline:
    "赛博朋克是一种用深暗底色、高饱和霓虹强调色、斜切几何边角与抬头显示（HUD）元素营造未来科幻氛围的网页视觉风格。",
  desc: "适合科幻游戏官网、电竞赛事、音乐演出与创意科技活动专题页，用斜切边框、技术编号和克制的霓虹光束建立强辨识度。如果把大段正文也加上霓虹外发光或全屏铺满故障闪烁，文字会立刻刺眼发糊，在工具后台和长文阅读场景里更会明显拖慢操作。",
  aliases: ["赛博风", "霓虹科幻风", "Cyberpunk UI", "Neon HUD"],
  prerequisites: ["dark-mode", "contrast", "visual-hierarchy"],
  references: [
    {
      title: "W3C WCAG 2.2：最小文本对比度",
      title_en: "W3C WCAG 2.2: Contrast (Minimum)",
      source: "W3C",
      url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
    },
    {
      title: "MDN：CSS clip-path 裁切路径",
      title_en: "MDN: CSS clip-path",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/clip-path",
    },
    {
      title: "MDN：prefers-reduced-motion 媒体查询",
      title_en: "MDN: prefers-reduced-motion",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion",
    },
  ],
  distinctions: [
    {
      targetId: "style-dark-tech",
      label: "深色界面",
      text: "{c:style-dark-tech} 用冷静分层灰度与克制状态色支持长时间专注操作；{c:style-cyberpunk} 以斜切边角、HUD 仪表语境和高饱和霓虹光效强化科幻情绪，更偏向活动与娱乐展示。",
    },
    {
      targetId: "style-terminal",
      label: "终端极客风",
      text: "{c:style-terminal} 模仿命令行提示符、纯文本日志与等宽输入输出；{c:style-cyberpunk} 依靠高对比霓虹色块、斜切面板与发光主按钮构建未来视觉舞台，不局限于命令行语境。",
    },
  ],
  demo: CYBER_DEMO_ZH,
  demoDetail: CYBER_DETAIL_ZH,
  principles: [
    {
      t: "<b>深渊暗底配细坐标网格托起霓虹反差</b>：用极暗蓝黑打底，霓虹光效才有立足点",
      m: "style-cyber-base",
    },
    {
      t: "<b>用斜切边角与 HUD 编号建立骨架</b>：`clip-path` 切角、等宽坐标和能量条决定科幻识别度",
      m: "style-cyber-chamfer",
    },
    {
      t: "<b>只选一主一副两种霓虹色分工</b>：例如电光青管主按钮和焦点框，品红只标 LIVE 或告警状态",
      m: "style-cyber-neon",
    },
    {
      t: "<b>正文与赛程信息坚持干净浅白不加发光</b>：绝不给段落叠文字阴影，保住对比度与扫描速度",
      m: "style-cyber-copy",
    },
    {
      t: "<b>扫描线与故障动效克制且遵守减少动效偏好</b>：低透明度纹理不抢戏，并响应 `prefers-reduced-motion`",
      m: "style-cyber-motion",
    },
  ],
  use: [
    {
      t: "科幻电竞总决赛、实时战报与赛事专题页",
      m: "style-cyber-use-esports",
    },
    {
      t: "科幻游戏官网、角色装备面板与预约落地页",
      m: "style-cyber-use-game",
    },
    {
      t: "合成器电音节、夜间演出与厂牌宣传页",
      m: "style-cyber-use-music",
    },
    {
      t: "硬核黑客松、极客赛事与短期科技活动站",
      m: "style-cyber-use-hack",
    },
  ],
  dont: [
    {
      t: "给长段落正文和说明文字叠多层青红霓虹外发光",
      m: "style-cyber-dont-glow",
      bad: true,
    },
    {
      t: "把赛博朋克当成财务、医疗或日常办公后台的默认深色皮肤",
      m: "style-cyber-dont-saas",
      bad: true,
    },
    {
      t: "在纯白或浅灰背景上硬配高饱和荧光青字",
      m: "style-cyber-dont-white",
      bad: true,
    },
    {
      t: "同屏堆砌五六种霓虹色且全屏高频闪烁",
      m: "style-cyber-dont-rainbow",
      bad: true,
    },
  ],
  history: [
    {
      year: "1982–1984",
      title: "电影与小说奠定视觉原型",
      desc: "《银翼杀手》与《神经漫游者》将雨夜暗城、高对比霓虹招牌与精密冷光仪表组合成经典赛博美学。",
      year_en: "1982–1984",
      title_en: "Cinema and fiction establish the archetype",
      desc_en:
        "Blade Runner and Neuromancer fused rain-soaked night cities, glowing signage, and sharp technical telemetry into the cyberpunk visual vocabulary.",
    },
    {
      year: "1990s–2000s",
      title: "科幻游戏与 HUD 界面定型",
      desc: "街机格斗、第一人称射击与科幻 RPG 把斜切角框架、雷达网格与能量槽沉淀成可复用的数字界面语言。",
      year_en: "1990s–2000s",
      title_en: "Sci-fi games formalize HUD framing",
      desc_en:
        "Arcade fighters and sci-fi games codified chamfered panels, coordinate grids, and segmented status bars as recognizable interface motifs.",
    },
    {
      year: "2020–至今",
      title: "Web 端走向高对比可读与克制光效",
      desc: "随着 `clip-path` 与深色主题普及，现代赛博网页把发光收束在焦点边框和主按钮上，让正文回归高可读浅白。",
      year_en: "2020–present",
      title_en: "Modern web balances neon with legibility",
      desc_en:
        "With native CSS clip-path and accessibility standards, modern cyberpunk web design limits glow to focal frames while keeping copy crisp.",
    },
  ],
  anatomy: {
    demo: '<span class="style-exp-anat"><span class="ap" data-ap="base"><span class="style-cyber-chip"><i style="background:#070a14;border:1px solid #1e283b"></i>深渊暗底</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="chamfer"><span class="style-cyber-chip"><i style="background:#00f0ff;clip-path:polygon(0 0,calc(100% - 6px) 0,100% 6px,100% 100%,6px 100%,0 calc(100% - 6px))"></i>斜切 HUD 框</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="neon"><span class="style-cyber-chip"><i style="background:linear-gradient(135deg,#00f0ff 50%,#ff2a85 50%)"></i>青+品红分工</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="hud"><span class="style-cyber-chip"><i style="background:#0c1224;background-image:linear-gradient(rgba(0,240,255,.45) 1px,transparent 1px),linear-gradient(90deg,rgba(0,240,255,.45) 1px,transparent 1px);background-size:6px 6px"></i>网格与编号</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="copy"><span class="style-cyber-chip"><i style="background:#070a14;color:#f1f5f9;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:800">Aa</i>无发光正文</span></span></span>',
    demo_en:
      '<span class="style-exp-anat"><span class="ap" data-ap="base"><span class="style-cyber-chip"><i style="background:#070a14;border:1px solid #1e283b"></i>Abyss dark base</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="chamfer"><span class="style-cyber-chip"><i style="background:#00f0ff;clip-path:polygon(0 0,calc(100% - 6px) 0,100% 6px,100% 100%,6px 100%,0 calc(100% - 6px))"></i>Chamfered HUD</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="neon"><span class="style-cyber-chip"><i style="background:linear-gradient(135deg,#00f0ff 50%,#ff2a85 50%)"></i>Cyan + magenta</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="hud"><span class="style-cyber-chip"><i style="background:#0c1224;background-image:linear-gradient(rgba(0,240,255,.45) 1px,transparent 1px),linear-gradient(90deg,rgba(0,240,255,.45) 1px,transparent 1px);background-size:6px 6px"></i>Grid & indices</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="copy"><span class="style-cyber-chip"><i style="background:#070a14;color:#f1f5f9;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:800">Aa</i>Glow-free copy</span></span></span>',
    parts: [
      {
        key: "base",
        cn: "深渊暗底",
        en: "Deep Dark Canvas",
        desc: "深蓝黑或炭黑背景拉大明度反差，让局部霓虹清晰发光",
        desc_en:
          "A near-black midnight base creates the luminance range needed for crisp neon accents",
      },
      {
        key: "chamfer",
        cn: "斜切 HUD 框架",
        en: "Chamfered HUD Frame",
        desc: "通过 `clip-path` 斜切边角和双层描边塑造精密科幻硬件轮廓",
        desc_en:
          "Angled clip-path corners and razor borders give panels a sci-fi hardware silhouette",
      },
      {
        key: "neon",
        cn: "双霓虹职责分工",
        en: "Controlled Neon Pair",
        desc: "高饱和青色突出主行动与焦点线，品红仅用于 LIVE 或状态警示",
        desc_en:
          "Assign electric cyan to primary CTAs and focal lines, reserving magenta for live or alert tags",
      },
      {
        key: "hud",
        cn: "坐标网格与等宽编号",
        en: "Grid & Telemetry Cues",
        desc: "低透明度网格、波形和 `SEC-09` 类技术编号建立控制室语境",
        desc_en:
          "Subtle coordinate grids, waveforms, and monospace indices anchor the heads-up display mood",
      },
      {
        key: "copy",
        cn: "无发光高对比正文",
        en: "Crisp Unblurred Copy",
        desc: "所有正文和说明使用干净浅灰白并去掉文字外发光，避免刺眼和模糊",
        desc_en:
          "Keep paragraphs in clean off-white with zero text-shadow so schedules and descriptions stay legible",
      },
    ],
  },
  scenes: ["科幻电竞总决赛落地页", "赛博音乐节票务页", "游戏角色装备 HUD", "夜间黑客松报名页"],
  sceneUI: SCENE_UI_ZH,
  sceneUI_en: SCENE_UI_EN,
  prompt:
    "把电竞赛事专题页做成赛博朋克风格：深炭黑底色配斜切几何主卡和顶部 HUD 状态条，用高饱和霓虹青突出主按钮和卡片焦点边，品红只标直播或紧急状态；所有正文和赛程说明用干净浅灰白且不加文字发光。如果有扫描线或闪烁动效，遵守 prefers-reduced-motion 减少动效设置。改完后检查手机端按钮与文字对比度。",
  prompt_en:
    "Style the esports event landing page in Cyberpunk: use a deep charcoal base, chamfered hero panel, and a top HUD status bar, reserve neon cyan for the primary CTA and focal border, and use magenta only for live status tags. Keep all body text and schedules in crisp off-white with zero text glow, and respect prefers-reduced-motion for any scanline or flicker animation. Check contrast and readability on mobile afterward.",
  lessonPractice: {
    title:
      "你让 AI 把科幻电竞赛事专题页改成赛博朋克风格，结果整页赛程说明和正文都带着青色外发光，看几秒就很刺眼。怎么改最合适？",
    options: [
      {
        id: "restrict-neon-to-accents",
        label: "去掉正文发光改用清晰浅灰白，把霓虹光效只留在斜切边框、状态标和主按钮",
        feedback:
          "对。赛博朋克成立靠的是深底骨架加受控霓虹聚焦；正文不发光才能保证对比度和长时间可读性。",
        correct: true,
      },
      {
        id: "switch-to-white-bg",
        label: "把页面背景改成纯白同时保留霓虹青和品红荧光文字，用来降低深色画面的压迫感",
        feedback:
          "浅底配高饱和荧光字对比度更低、更刺眼，还会直接破坏赛博朋克依赖深暗底色建立的光学反差。",
        correct: false,
      },
      {
        id: "strip-all-cyber-traits",
        label: "把斜切边角、HUD 状态条和全部霓虹色一起删掉，改成全中性灰黑圆角卡片布局",
        feedback:
          "删掉所有斜切几何、HUD 语境与霓虹强调后就变成了冷静的深色界面，虽然好读，但丢掉了赛博朋克识别度。",
        correct: false,
      },
    ],
    en: {
      title:
        "You asked the AI to style an esports tournament page in Cyberpunk, and it added cyan outer glow to all schedule copy and paragraphs, causing instant eye strain. What is the best fix?",
      options: [
        {
          id: "restrict-neon-to-accents",
          label:
            "Remove text glow with clean light-gray body copy, keeping neon on bevel frames, tags, and the main CTA",
          feedback:
            "Correct. Cyberpunk works when dark structure holds controlled neon accents while body text stays crisp and unblurred.",
          correct: true,
        },
        {
          id: "switch-to-white-bg",
          label:
            "Switch the page background to bright white while keeping neon cyan and magenta glowing text to lighten the mood",
          feedback:
            "Fluorescent neon text on white has even worse contrast and breaks the high-contrast night atmosphere Cyberpunk depends on.",
          correct: false,
        },
        {
          id: "strip-all-cyber-traits",
          label:
            "Remove chamfered corners, HUD readouts, and all neon colors, replacing everything with neutral charcoal rounded cards",
          feedback:
            "Stripping every geometric cue and neon accent turns the page into calm Dark UI, losing the Cyberpunk identity altogether.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "把电竞赛事专题页做成赛博朋克风格：深炭黑底色配斜切几何主卡和顶部 HUD 状态条，用高饱和霓虹青突出主按钮和卡片焦点边，品红只标直播或紧急状态；所有正文和赛程说明用干净浅灰白且不加文字发光。如果有扫描线或闪烁动效，遵守 prefers-reduced-motion 减少动效设置。改完后检查手机端按钮与文字对比度。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Style the esports event landing page in Cyberpunk: use a deep charcoal base, chamfered hero panel, and a top HUD status bar, reserve neon cyan for the primary CTA and focal border, and use magenta only for live status tags. Keep all body text and schedules in crisp off-white with zero text glow, and respect prefers-reduced-motion for any scanline or flicker animation. Check contrast and readability on mobile afterward.",
    },
  },
  en: {
    quote:
      "Make it look like a futuristic sci-fi game site—deep black background with glowing cyan and magenta accents, angled corners, and HUD status bars.",
    tagline:
      "A futuristic visual style combining dark high-contrast surfaces, controlled neon accents, chamfered geometry, and HUD-like technical readouts.",
    desc: "Fits sci-fi game launches, esports events, music shows, and creative hackathons where angled frames, technical indices, and restrained neon beams create instant atmosphere. Adding neon text-shadow to paragraphs or constant glitch flicker ruins legibility and makes everyday productivity tools tiring to use.",
    demo: CYBER_DEMO_EN,
    demoDetail: CYBER_DETAIL_EN,
    distinctions: [
      {
        targetId: "style-dark-tech",
        label: "Dark UI",
        text: "{c:style-dark-tech} uses layered neutral grays and restrained signals for sustained focus in daily tools; {c:style-cyberpunk} uses chamfered frames, HUD readouts, and high-saturation neon for dramatic sci-fi atmosphere.",
      },
      {
        targetId: "style-terminal",
        label: "Terminal Aesthetic",
        text: "{c:style-terminal} borrows command prompts, plain logs, and monospace CLI flows; {c:style-cyberpunk} builds a high-contrast neon stage with angled panels and glowing focal actions beyond command-line tools.",
      },
    ],
    principles: [
      {
        t: "Anchor the canvas in deep abyss dark tones with a fine coordinate grid",
        m: "style-cyber-base",
      },
      {
        t: "Build sci-fi identity with chamfered clip-path frames and HUD indices",
        m: "style-cyber-chamfer",
      },
      {
        t: "Assign one primary neon for focus and a second accent strictly for live alerts",
        m: "style-cyber-neon",
      },
      {
        t: "Keep body copy and schedules in crisp off-white with zero text glow",
        m: "style-cyber-copy",
      },
      {
        t: "Keep scanlines subtle and disable flicker under prefers-reduced-motion",
        m: "style-cyber-motion",
      },
    ],
    use: [
      {
        t: "Sci-fi esports finals, match scoreboards, and live stream hubs",
        m: "style-cyber-use-esports",
      },
      {
        t: "Sci-fi game launches and cybernetic equipment HUDs",
        m: "style-cyber-use-game",
      },
      {
        t: "Synthwave music festivals and late-night live shows",
        m: "style-cyber-use-music",
      },
      {
        t: "Creative hackathons and short-run tech event sites",
        m: "style-cyber-use-hack",
      },
    ],
    dont: [
      {
        t: "Adding cyan and magenta outer glow to paragraphs and schedule copy",
        m: "style-cyber-dont-glow",
        bad: true,
      },
      {
        t: "Using Cyberpunk as the default dark skin for finance or daily SaaS tools",
        m: "style-cyber-dont-saas",
        bad: true,
      },
      {
        t: "Placing fluorescent cyan text directly on bright white backgrounds",
        m: "style-cyber-dont-white",
        bad: true,
      },
      {
        t: "Mixing five neon hues with rapid full-screen glitch flicker",
        m: "style-cyber-dont-rainbow",
        bad: true,
      },
    ],
    scenes: [
      "Esports finals landing",
      "Synthwave festival lineup",
      "Cyber-deck gear HUD",
      "48h hackathon registration",
    ],
    sceneUI: SCENE_UI_EN,
    prompt:
      "Style the esports event landing page in Cyberpunk: use a deep charcoal base, chamfered hero panel, and a top HUD status bar, reserve neon cyan for the primary CTA and focal border, and use magenta only for live status tags. Keep all body text and schedules in crisp off-white with zero text glow, and respect prefers-reduced-motion for any scanline or flicker animation. Check contrast and readability on mobile afterward.",
  },
});
