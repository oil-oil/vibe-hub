import { defineTerm } from "../../define-term.ts";

/* Crisp 8-bit/16-bit pixel SVGs (shape-rendering="crispEdges") */
const PX_SHIELD_SVG =
  '<svg width="16" height="16" viewBox="0 0 8 8" aria-hidden="true"><rect x="1" y="1" width="6" height="4" fill="#ffd166"/><rect x="2" y="5" width="4" height="1" fill="#ffd166"/><rect x="3" y="6" width="2" height="1" fill="#ffd166"/><rect x="2" y="2" width="4" height="2" fill="#4cc9f0"/><rect x="3" y="4" width="2" height="1" fill="#4cc9f0"/></svg>';
const PX_COIN_SVG =
  '<svg width="14" height="14" viewBox="0 0 8 8" aria-hidden="true"><rect x="2" y="1" width="4" height="6" fill="#ffd166"/><rect x="1" y="2" width="6" height="4" fill="#ffd166"/><rect x="3" y="2" width="2" height="4" fill="#fff2b2"/><rect x="4" y="3" width="1" height="2" fill="#d99b26"/></svg>';
const PX_HEART_SVG =
  '<svg width="14" height="14" viewBox="0 0 8 8" aria-hidden="true"><rect x="1" y="2" width="2" height="2" fill="#ff5964"/><rect x="5" y="2" width="2" height="2" fill="#ff5964"/><rect x="2" y="1" width="1" height="1" fill="#ff5964"/><rect x="5" y="1" width="1" height="1" fill="#ff5964"/><rect x="2" y="3" width="4" height="2" fill="#ff5964"/><rect x="3" y="5" width="2" height="1" fill="#ff5964"/><rect x="2" y="2" width="1" height="1" fill="#ffb3b8"/></svg>';
const PX_SHIELD_SLOT_SVG =
  '<svg width="20" height="20" viewBox="0 0 8 8" aria-hidden="true"><rect x="1" y="1" width="6" height="4" fill="#ffd166"/><rect x="2" y="5" width="4" height="1" fill="#ffd166"/><rect x="3" y="6" width="2" height="1" fill="#ffd166"/><rect x="2" y="2" width="4" height="2" fill="#4cc9f0"/><rect x="3" y="4" width="2" height="1" fill="#4cc9f0"/></svg>';
const PX_POTION_SVG =
  '<svg width="20" height="20" viewBox="0 0 8 8" aria-hidden="true"><rect x="3" y="1" width="2" height="1" fill="#f4ecd8"/><rect x="2" y="2" width="4" height="1" fill="#9fb0d9"/><rect x="1" y="3" width="6" height="4" fill="#4cc9f0"/><rect x="2" y="4" width="1" height="2" fill="#ffffff"/></svg>';
const PX_SWORD_SVG =
  '<svg width="20" height="20" viewBox="0 0 8 8" aria-hidden="true"><rect x="5" y="1" width="2" height="2" fill="#e6ebff"/><rect x="4" y="2" width="2" height="2" fill="#b8c4e8"/><rect x="3" y="3" width="2" height="2" fill="#e6ebff"/><rect x="2" y="4" width="2" height="2" fill="#ffd166"/><rect x="1" y="6" width="2" height="1" fill="#d99b26"/></svg>';
const PX_KEY_SVG =
  '<svg width="20" height="20" viewBox="0 0 8 8" aria-hidden="true"><rect x="1" y="2" width="3" height="3" fill="#ffd166"/><rect x="2" y="3" width="1" height="1" fill="#171c36"/><rect x="4" y="3" width="3" height="1" fill="#ffd166"/><rect x="6" y="4" width="1" height="2" fill="#ffd166"/></svg>';
const PX_HERO_SVG =
  '<svg width="36" height="36" viewBox="0 0 12 12" aria-hidden="true"><rect x="3" y="1" width="6" height="2" fill="#3a52b8"/><rect x="2" y="3" width="8" height="2" fill="#526fe0"/><rect x="3" y="5" width="6" height="3" fill="#ffd8b0"/><rect x="4" y="6" width="1" height="1" fill="#0d1021"/><rect x="7" y="6" width="1" height="1" fill="#0d1021"/><rect x="3" y="8" width="6" height="3" fill="#ff5964"/><rect x="4" y="8" width="4" height="2" fill="#ffd166"/></svg>';

const PIXEL_DEMO_ZH = `<div class="style-pixel-demo pixel-thumb">
  <header class="px-hud">
    ${PX_SHIELD_SVG}
    <b>PIXEL QUEST</b>
    <span class="px-lv-pill">LV.14</span>
    <span class="px-gold">${PX_COIN_SVG} 2,480 G</span>
  </header>
  <div class="pixel-thumb-grid">
    <section class="px-box px-hero-card">
      <div class="px-char-row">
        <div class="px-portrait">${PX_HERO_SVG}</div>
        <div class="px-char-meta">
          <b>ARIA</b>
          <span>星辉法师 · 4 区</span>
        </div>
      </div>
      <div class="px-gauge">
        ${PX_HEART_SVG}
        <span class="px-gauge-label">HP</span>
        <div class="px-blocks"><i class="hp"></i><i class="hp"></i><i class="hp"></i><i class="hp"></i><i class="hp"></i><i class="hp"></i><i></i><i></i></div>
      </div>
      <div class="px-gauge">
        <span class="px-gauge-label" style="color:#4cc9f0">MP</span>
        <div class="px-blocks"><i class="mp"></i><i class="mp"></i><i class="mp"></i><i class="mp"></i><i class="mp"></i><i></i><i></i><i></i></div>
      </div>
      <div class="px-gauge">
        <span class="px-gauge-label">XP</span>
        <div class="px-blocks"><i class="xp"></i><i class="xp"></i><i class="xp"></i><i class="xp"></i><i class="xp"></i><i class="xp"></i><i class="xp"></i><i></i></div>
      </div>
    </section>
    <section class="px-box px-quest-card">
      <div>
        <span class="px-quest-tag">★ 主线委托 · CH.04</span>
        <h2>清理沉没遗迹史莱姆</h2>
        <p>前往港口灯塔地下室，找回失落的星尘齿轮并交付铁匠。</p>
      </div>
      <div class="px-reward-row">
        <div class="px-loot">
          <span>+350 XP</span>
          <span class="is-gold">+120 G</span>
        </div>
        <span class="px-btn">▶ 出发</span>
      </div>
    </section>
  </div>
</div>`;

const PIXEL_DEMO_EN = `<div class="style-pixel-demo pixel-thumb">
  <header class="px-hud">
    ${PX_SHIELD_SVG}
    <b>PIXEL QUEST</b>
    <span class="px-lv-pill">LV.14</span>
    <span class="px-gold">${PX_COIN_SVG} 2,480 G</span>
  </header>
  <div class="pixel-thumb-grid">
    <section class="px-box px-hero-card">
      <div class="px-char-row">
        <div class="px-portrait">${PX_HERO_SVG}</div>
        <div class="px-char-meta">
          <b>ARIA</b>
          <span>STAR MAGE · W4</span>
        </div>
      </div>
      <div class="px-gauge">
        ${PX_HEART_SVG}
        <span class="px-gauge-label">HP</span>
        <div class="px-blocks"><i class="hp"></i><i class="hp"></i><i class="hp"></i><i class="hp"></i><i class="hp"></i><i class="hp"></i><i></i><i></i></div>
      </div>
      <div class="px-gauge">
        <span class="px-gauge-label" style="color:#4cc9f0">MP</span>
        <div class="px-blocks"><i class="mp"></i><i class="mp"></i><i class="mp"></i><i class="mp"></i><i class="mp"></i><i></i><i></i><i></i></div>
      </div>
      <div class="px-gauge">
        <span class="px-gauge-label">XP</span>
        <div class="px-blocks"><i class="xp"></i><i class="xp"></i><i class="xp"></i><i class="xp"></i><i class="xp"></i><i class="xp"></i><i class="xp"></i><i></i></div>
      </div>
    </section>
    <section class="px-box px-quest-card">
      <div>
        <span class="px-quest-tag">★ MAIN QUEST · CH.04</span>
        <h2>Clear the Sunken Ruin</h2>
        <p>Descend beneath Harbor Lighthouse and recover the Starlight Gear.</p>
      </div>
      <div class="px-reward-row">
        <div class="px-loot">
          <span>+350 XP</span>
          <span class="is-gold">+120 G</span>
        </div>
        <span class="px-btn">▶ START</span>
      </div>
    </section>
  </div>
</div>`;

const PIXEL_DETAIL_ZH = `<div class="style-pixel-demo pixel-app">
  <header class="px-hud">
    ${PX_SHIELD_SVG}
    <b>PIXEL QUEST // CH.04</b>
    <nav class="px-nav-tabs">
      <span class="on">委托</span>
      <span>小队</span>
      <span>背包</span>
      <span>地图</span>
    </nav>
    <span class="px-gold">${PX_COIN_SVG} 2,480 G</span>
  </header>
  <main class="pixel-app-grid">
    <section class="px-box px-party-col">
      <div class="px-char-row">
        <div class="px-portrait">${PX_HERO_SVG}</div>
        <div class="px-char-meta">
          <b>ARIA · LV.14</b>
          <span>星辉法师 · 港口营地</span>
        </div>
      </div>
      <div class="px-gauges-stack">
        <div class="px-gauge">
          ${PX_HEART_SVG}
          <span class="px-gauge-label">HP</span>
          <div class="px-blocks"><i class="hp"></i><i class="hp"></i><i class="hp"></i><i class="hp"></i><i class="hp"></i><i class="hp"></i><i></i><i></i></div>
          <span>148</span>
        </div>
        <div class="px-gauge">
          <span class="px-gauge-label" style="color:#4cc9f0">MP</span>
          <div class="px-blocks"><i class="mp"></i><i class="mp"></i><i class="mp"></i><i class="mp"></i><i class="mp"></i><i></i><i></i><i></i></div>
          <span>72</span>
        </div>
        <div class="px-gauge">
          <span class="px-gauge-label">XP</span>
          <div class="px-blocks"><i class="xp"></i><i class="xp"></i><i class="xp"></i><i class="xp"></i><i class="xp"></i><i class="xp"></i><i class="xp"></i><i></i></div>
          <span>840</span>
        </div>
      </div>
      <div class="px-stats-strip"><span>ATK <b>28</b></span><span>DEF <b>19</b></span><span>SPD <b>22</b></span></div>
      <div class="px-equip-grid">
        <div class="px-slot">${PX_SWORD_SVG}</div>
        <div class="px-slot">${PX_SHIELD_SLOT_SVG}</div>
        <div class="px-slot">${PX_POTION_SVG}</div>
        <div class="px-slot">${PX_KEY_SVG}</div>
      </div>
    </section>
    <section class="px-quest-col">
      <div class="px-box px-quest-list">
        <div class="px-quest-tag">★ 冒险者公告栏 · 3 项委托</div>
        <div class="px-quest-row is-done"><span>[✓] 修复港口木桥</span><em>已完成</em></div>
        <div class="px-quest-row is-active"><span>[▶] 清理沉没遗迹史莱姆</span><em>+350 XP</em></div>
        <div class="px-quest-row"><span>[ ] 锻造星光短剑</span><em>+500 G</em></div>
      </div>
      <div class="px-box is-cream px-dialog">
        <div class="px-dialog-copy">
          <b>▶ 铁匠布鲁诺：</b>
          <p>带上两瓶蓝药水，灯塔三层的宝箱钥匙就在水闸后面。</p>
        </div>
        <div class="px-dialog-actions">
          <span class="px-btn">▶ 立即出发</span>
          <span class="px-btn is-secondary">整备</span>
        </div>
      </div>
    </section>
  </main>
</div>`;

const PIXEL_DETAIL_EN = `<div class="style-pixel-demo pixel-app">
  <header class="px-hud">
    ${PX_SHIELD_SVG}
    <b>PIXEL QUEST // CH.04</b>
    <nav class="px-nav-tabs">
      <span class="on">QUESTS</span>
      <span>PARTY</span>
      <span>BAG</span>
      <span>MAP</span>
    </nav>
    <span class="px-gold">${PX_COIN_SVG} 2,480 G</span>
  </header>
  <main class="pixel-app-grid">
    <section class="px-box px-party-col">
      <div class="px-char-row">
        <div class="px-portrait">${PX_HERO_SVG}</div>
        <div class="px-char-meta">
          <b>ARIA · LV.14</b>
          <span>STAR MAGE · HARBOR</span>
        </div>
      </div>
      <div class="px-gauges-stack">
        <div class="px-gauge">
          ${PX_HEART_SVG}
          <span class="px-gauge-label">HP</span>
          <div class="px-blocks"><i class="hp"></i><i class="hp"></i><i class="hp"></i><i class="hp"></i><i class="hp"></i><i class="hp"></i><i></i><i></i></div>
          <span>148</span>
        </div>
        <div class="px-gauge">
          <span class="px-gauge-label" style="color:#4cc9f0">MP</span>
          <div class="px-blocks"><i class="mp"></i><i class="mp"></i><i class="mp"></i><i class="mp"></i><i class="mp"></i><i></i><i></i><i></i></div>
          <span>72</span>
        </div>
        <div class="px-gauge">
          <span class="px-gauge-label">XP</span>
          <div class="px-blocks"><i class="xp"></i><i class="xp"></i><i class="xp"></i><i class="xp"></i><i class="xp"></i><i class="xp"></i><i class="xp"></i><i></i></div>
          <span>840</span>
        </div>
      </div>
      <div class="px-stats-strip"><span>ATK <b>28</b></span><span>DEF <b>19</b></span><span>SPD <b>22</b></span></div>
      <div class="px-equip-grid">
        <div class="px-slot">${PX_SWORD_SVG}</div>
        <div class="px-slot">${PX_SHIELD_SLOT_SVG}</div>
        <div class="px-slot">${PX_POTION_SVG}</div>
        <div class="px-slot">${PX_KEY_SVG}</div>
      </div>
    </section>
    <section class="px-quest-col">
      <div class="px-box px-quest-list">
        <div class="px-quest-tag">★ GUILD BOARD · 3 ACTIVE</div>
        <div class="px-quest-row is-done"><span>[✓] Repair the Harbor Bridge</span><em>DONE</em></div>
        <div class="px-quest-row is-active"><span>[▶] Clear the Sunken Ruin</span><em>+350 XP</em></div>
        <div class="px-quest-row"><span>[ ] Forge Starlight Blade</span><em>+500 G</em></div>
      </div>
      <div class="px-box is-cream px-dialog">
        <div class="px-dialog-copy">
          <b>▶ Blacksmith Bruno:</b>
          <p>Pack two mana potions—the lighthouse vault key rests behind the sluice gate.</p>
        </div>
        <div class="px-dialog-actions">
          <span class="px-btn">▶ EMBARK</span>
          <span class="px-btn is-secondary">GEAR</span>
        </div>
      </div>
    </section>
  </main>
</div>`;

const SCENE_UI_ZH = [
  `<div style="max-width:560px;margin:0 auto;background:#1b1f3b;border:4px solid #f4ecd8;box-shadow:5px 5px 0 #0d1021;padding:16px 18px;color:#f4ecd8;font-family:ui-monospace,monospace">
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid #f4ecd8;padding-bottom:8px;font-size:12px">
      <b style="color:#ffd166">HABIT RPG · LV.09</b>
      <span style="color:#52d17a">HP 180 / 200</span>
    </div>
    <div style="display:grid;grid-template-columns:1fr auto;gap:12px;align-items:center;margin-top:12px">
      <div>
        <div style="font-size:15px;font-weight:800;color:#fff">连续跑步 20 分钟</div>
        <div style="font-family:system-ui,sans-serif;font-size:12px;color:#d8dff5;margin-top:4px">完成后解锁「耐力护符」并恢复 2 格生命值</div>
      </div>
      <span style="padding:8px 14px;background:#ffd166;color:#0d1021;border:3px solid #0d1021;box-shadow:3px 3px 0 #0d1021;font-size:12px;font-weight:900">完成 +40 XP</span>
    </div>
  </div>`,
  `<div style="max-width:560px;margin:0 auto;background:#22284a;border:4px solid #0d1021;box-shadow:5px 5px 0 #0d1021;padding:18px 20px;color:#f4ecd8">
    <div style="display:flex;justify-content:space-between;align-items:center;font-family:ui-monospace,monospace">
      <b style="font-size:16px;color:#ffd166;letter-spacing:1px">STARBIT CHRONICLES</b>
      <span style="padding:2px 8px;background:#ff5964;color:#fff;font-size:11px;font-weight:800">DEMO 可玩</span>
    </div>
    <div style="font-size:13px;color:#e6ebff;margin-top:8px">16-bit 回合制太空探索冒险，2026 秋季登陆 Steam 与掌机平台。</div>
    <div style="display:flex;gap:10px;margin-top:14px;font-family:ui-monospace,monospace">
      <span style="padding:7px 14px;background:#52d17a;color:#0d1021;border:3px solid #0d1021;box-shadow:3px 3px 0 #0d1021;font-size:12px;font-weight:900">加入愿望单</span>
      <span style="padding:7px 14px;background:#f4ecd8;color:#0d1021;border:3px solid #0d1021;box-shadow:3px 3px 0 #0d1021;font-size:12px;font-weight:900">试玩第 1 章</span>
    </div>
  </div>`,
  `<div style="max-width:540px;margin:0 auto;background:#f4ecd8;border:4px solid #0d1021;box-shadow:5px 5px 0 #0d1021;padding:16px 18px;color:#16192e">
    <div style="display:flex;justify-content:space-between;align-items:center;font-family:ui-monospace,monospace;border-bottom:3px solid #0d1021;padding-bottom:8px">
      <b style="font-size:14px">KAI.DEV // 8-BIT</b>
      <span style="font-size:12px;color:#3a52b8;font-weight:800">STAGE 03</span>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px">
      <div style="background:#fffaf0;border:3px solid #0d1021;padding:10px;box-shadow:3px 3px 0 #0d1021"><b style="font-family:ui-monospace,monospace;font-size:12px">SYNTH-BOX</b><div style="font-size:12px;color:#4a4f69;margin-top:3px">浏览器 8-bit 编曲机</div></div>
      <div style="background:#fffaf0;border:3px solid #0d1021;padding:10px;box-shadow:3px 3px 0 #0d1021"><b style="font-family:ui-monospace,monospace;font-size:12px">TILE-MAP</b><div style="font-size:12px;color:#4a4f69;margin-top:3px">轻量像素关卡编辑器</div></div>
    </div>
  </div>`,
  `<div style="max-width:520px;margin:0 auto;background:#181c36;border:4px solid #ffd166;box-shadow:5px 5px 0 #0d1021;padding:16px 18px;color:#f4ecd8;font-family:ui-monospace,monospace">
    <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:10px">
      <b style="color:#ffd166">♪ CHIPTUNE FM</b>
      <span style="color:#4cc9f0">8-BIT STEREO</span>
    </div>
    <div style="background:#283056;border:3px solid #f4ecd8;padding:10px 12px;display:flex;justify-content:space-between;align-items:center">
      <div><b style="font-size:13px;color:#fff">02. Moonlit Castle</b><div style="font-size:11px;color:#cbd5e1;margin-top:2px">01:44 / 03:10</div></div>
      <span style="padding:5px 12px;background:#ffd166;color:#0d1021;border:2px solid #0d1021;font-size:12px;font-weight:900">▶ PLAY</span>
    </div>
  </div>`,
];

const SCENE_UI_EN = [
  `<div style="max-width:560px;margin:0 auto;background:#1b1f3b;border:4px solid #f4ecd8;box-shadow:5px 5px 0 #0d1021;padding:16px 18px;color:#f4ecd8;font-family:ui-monospace,monospace">
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid #f4ecd8;padding-bottom:8px;font-size:12px">
      <b style="color:#ffd166">HABIT RPG · LV.09</b>
      <span style="color:#52d17a">HP 180 / 200</span>
    </div>
    <div style="display:grid;grid-template-columns:1fr auto;gap:12px;align-items:center;margin-top:12px">
      <div>
        <div style="font-size:15px;font-weight:800;color:#fff">20-min Morning Run</div>
        <div style="font-family:system-ui,sans-serif;font-size:12px;color:#d8dff5;margin-top:4px">Unlocks Stamina Charm and restores 2 heart blocks</div>
      </div>
      <span style="padding:8px 14px;background:#ffd166;color:#0d1021;border:3px solid #0d1021;box-shadow:3px 3px 0 #0d1021;font-size:12px;font-weight:900">DONE +40 XP</span>
    </div>
  </div>`,
  `<div style="max-width:560px;margin:0 auto;background:#22284a;border:4px solid #0d1021;box-shadow:5px 5px 0 #0d1021;padding:18px 20px;color:#f4ecd8">
    <div style="display:flex;justify-content:space-between;align-items:center;font-family:ui-monospace,monospace">
      <b style="font-size:16px;color:#ffd166;letter-spacing:1px">STARBIT CHRONICLES</b>
      <span style="padding:2px 8px;background:#ff5964;color:#fff;font-size:11px;font-weight:800">DEMO LIVE</span>
    </div>
    <div style="font-size:13px;color:#e6ebff;margin-top:8px">A 16-bit turn-based space RPG launching on Steam and handhelds this autumn.</div>
    <div style="display:flex;gap:10px;margin-top:14px;font-family:ui-monospace,monospace">
      <span style="padding:7px 14px;background:#52d17a;color:#0d1021;border:3px solid #0d1021;box-shadow:3px 3px 0 #0d1021;font-size:12px;font-weight:900">WISHLIST</span>
      <span style="padding:7px 14px;background:#f4ecd8;color:#0d1021;border:3px solid #0d1021;box-shadow:3px 3px 0 #0d1021;font-size:12px;font-weight:900">PLAY CH.1</span>
    </div>
  </div>`,
  `<div style="max-width:540px;margin:0 auto;background:#f4ecd8;border:4px solid #0d1021;box-shadow:5px 5px 0 #0d1021;padding:16px 18px;color:#16192e">
    <div style="display:flex;justify-content:space-between;align-items:center;font-family:ui-monospace,monospace;border-bottom:3px solid #0d1021;padding-bottom:8px">
      <b style="font-size:14px">KAI.DEV // 8-BIT</b>
      <span style="font-size:12px;color:#3a52b8;font-weight:800">STAGE 03</span>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px">
      <div style="background:#fffaf0;border:3px solid #0d1021;padding:10px;box-shadow:3px 3px 0 #0d1021"><b style="font-family:ui-monospace,monospace;font-size:12px">SYNTH-BOX</b><div style="font-size:12px;color:#4a4f69;margin-top:3px">Browser chiptune sequencer</div></div>
      <div style="background:#fffaf0;border:3px solid #0d1021;padding:10px;box-shadow:3px 3px 0 #0d1021"><b style="font-family:ui-monospace,monospace;font-size:12px">TILE-MAP</b><div style="font-size:12px;color:#4a4f69;margin-top:3px">Lightweight pixel level tool</div></div>
    </div>
  </div>`,
  `<div style="max-width:520px;margin:0 auto;background:#181c36;border:4px solid #ffd166;box-shadow:5px 5px 0 #0d1021;padding:16px 18px;color:#f4ecd8;font-family:ui-monospace,monospace">
    <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:10px">
      <b style="color:#ffd166">♪ CHIPTUNE FM</b>
      <span style="color:#4cc9f0">8-BIT STEREO</span>
    </div>
    <div style="background:#283056;border:3px solid #f4ecd8;padding:10px 12px;display:flex;justify-content:space-between;align-items:center">
      <div><b style="font-size:13px;color:#fff">02. Moonlit Castle</b><div style="font-size:11px;color:#cbd5e1;margin-top:2px">01:44 / 03:10</div></div>
      <span style="padding:5px 12px;background:#ffd166;color:#0d1021;border:2px solid #0d1021;font-size:12px;font-weight:900">▶ PLAY</span>
    </div>
  </div>`,
];

export default defineTerm({
  id: "style-pixel-art",
  name: "Pixel Art",
  cn: "像素复古风",
  cat: "设计风格",
  quote: "想做成老式红白机或掌机游戏那种一格一格的像素画面，边框、按钮和进度条都是像素块。",
  tagline:
    "像素复古风是一种刻意保留离散像素栅格、直角阶梯轮廓、硬切投影与有限复古调色板的界面视觉风格。",
  desc: "常见于独立游戏官网、RPG 习惯养成打卡工具和开发者个人作品集，用统一的像素边框、分格进度条和硬偏移阴影建立鲜明辨识度。只换像素字体却保留大圆角与高斯模糊阴影，两种渲染语言会立刻冲突；而把大段说明正文也强行用小号像素字排版，则会造成明显阅读疲劳。",
  aliases: ["像素风", "8-bit 风格", "复古像素风", "8-bit UI", "Retro Pixel"],
  prerequisites: ["typography", "border-radius", "shadow"],
  references: [
    {
      title: "MDN：CSS image-rendering 图像缩放渲染",
      title_en: "MDN: CSS image-rendering",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/image-rendering",
    },
    {
      title: "MDN：CSS steps() 逐帧步进缓动",
      title_en: "MDN: CSS steps() easing function",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function/steps",
    },
    {
      title: "W3C WCAG 2.2：文本视觉呈现",
      title_en: "W3C WCAG 2.2: Visual Presentation",
      source: "W3C",
      url: "https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html",
    },
  ],
  distinctions: [
    {
      targetId: "style-terminal",
      label: "终端极客风",
      text: "{c:style-terminal} 借用命令行提示符、纯文本日志和闪烁光标营造工程语境；{c:style-pixel-art} 的核心是离散像素栅格、阶梯像素边、分格血条与受限游戏调色板。",
    },
    {
      targetId: "style-y2k",
      label: "Y2K",
      text: "{c:style-y2k} 重现千禧年前后的液态金属、玻璃高光与彩虹渐变；{c:style-pixel-art} 刻意拒绝平滑渐变与抗锯齿柔光，用硬边像素块和离散色阶建立复古质感。",
    },
  ],
  demo: PIXEL_DEMO_ZH,
  demoDetail: PIXEL_DETAIL_ZH,
  principles: [
    {
      t: "<b>所有边框与控件服从同一离散栅格</b>：保持 0px 圆角与等宽像素边框，不混入光滑胶囊圆角",
      m: "style-pixel-grid",
    },
    {
      t: "<b>用 0-blur 硬切偏移阴影替代模糊投影</b>：如 `4px 4px 0 #0d1021`，边缘干净利落",
      m: "style-pixel-shadow",
    },
    {
      t: "<b>收敛为 4–6 色复古调色板</b>：受限色阶搭配 `image-rendering: pixelated` 才能保持精灵图锐利",
      m: "style-pixel-palette",
    },
    {
      t: "<b>进度条与动效也走离散分格节奏</b>：用一格一格的血条、蓝条和 `steps()` 步进动画强化手感",
      m: "style-pixel-bars",
    },
    {
      t: "<b>像素字留给标题与数据，长说明回到清晰常规字</b>：避免中文小字粘连导致阅读疲劳",
      m: "style-pixel-copy",
    },
  ],
  use: [
    {
      t: "独立像素游戏官网、试玩发布页与 Steam 专题",
      m: "style-pixel-use-game",
    },
    {
      t: "RPG 游戏化习惯养成、打卡与任务积分面板",
      m: "style-pixel-use-rpg",
    },
    {
      t: "独立开发者、音频制作人的个性化作品集",
      m: "style-pixel-use-portfolio",
    },
    {
      t: "怀旧电玩节、8-bit 音乐站与创意互动专题页",
      m: "style-pixel-use-event",
    },
  ],
  dont: [
    {
      t: "标题走复古像素，卡片和按钮却混搭大圆角、渐变与模糊阴影",
      m: "style-pixel-dont-mix",
      bad: true,
    },
    {
      t: "把整段长篇中文说明强行排成极小号像素字体",
      m: "style-pixel-dont-longcopy",
      bad: true,
    },
    {
      t: "套用到银行、医疗、政务或企业大宗采购系统",
      m: "style-pixel-dont-bank",
      bad: true,
    },
    {
      t: "放大像素图标却不设 `image-rendering: pixelated`，边缘被插值糊掉",
      m: "style-pixel-dont-blur",
      bad: true,
    },
  ],
  history: [
    {
      year: "1983–1990",
      title: "8-bit 家用机与掌机确立像素语法",
      desc: "受限于显存与低分辨率屏幕，FC 红白机与 Game Boy 催生了受限色板、分格血条和硬边对话窗。",
      year_en: "1983–1990",
      title_en: "8-bit consoles establish pixel grammar",
      desc_en:
        "Hardware limits on the NES and Game Boy shaped limited palettes, segmented health bars, and crisp tiled dialogue boxes.",
    },
    {
      year: "1991–1998",
      title: "16-bit RPG 深化层次与像素精灵",
      desc: "SFC 与 GBA 时代拓展了双层像素描边、细腻图标精灵与多层卷轴场景，成为今天像素复古风的主要审美参照。",
      year_en: "1991–1998",
      title_en: "16-bit RPGs refine sprite craft",
      desc_en:
        "SNES and GBA RPGs introduced richer multi-step frames, expressive inventory icons, and cohesive color ramps still referenced today.",
    },
    {
      year: "2010s–至今",
      title: "独立游戏与游戏化 Web 复兴",
      desc: "独立游戏热潮带动像素界面回归网页，配合现代清晰正文排版形成既有情怀又易读的混合体系。",
      year_en: "2010s–present",
      title_en: "Indie games and gamified web revive the style",
      desc_en:
        "Indie hits brought pixel UI back to the web, pairing crisp sprite frames with legible modern body copy for real usability.",
    },
  ],
  anatomy: {
    demo:
      '<span class="style-exp-anat"><span class="ap" data-ap="grid"><span class="style-pixel-chip"><i style="background:#283056;border:3px solid #f4ecd8"></i>0px 直角像素边</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="shadow"><span class="style-pixel-chip"><i style="background:#ffd166;border:2px solid #0d1021;box-shadow:3px 3px 0 #0d1021"></i>硬切偏移影</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="sprite"><span class="style-pixel-chip"><i style="display:inline-flex;align-items:center;justify-content:center;background:#1b1f3b">' +
      PX_HEART_SVG +
      '</i>清晰像素精灵</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="palette"><span class="style-pixel-chip"><i style="background:linear-gradient(90deg,#1b1f3b 25%,#ffd166 25% 50%,#52d17a 50% 75%,#ff5964 75%)"></i>受限调色板</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="bars"><span class="style-pixel-chip"><i style="background:repeating-linear-gradient(90deg,#52d17a 0 4px,#0d1021 4px 6px)"></i>分格能量条</span></span></span>',
    demo_en:
      '<span class="style-exp-anat"><span class="ap" data-ap="grid"><span class="style-pixel-chip"><i style="background:#283056;border:3px solid #f4ecd8"></i>0px pixel edge</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="shadow"><span class="style-pixel-chip"><i style="background:#ffd166;border:2px solid #0d1021;box-shadow:3px 3px 0 #0d1021"></i>Hard offset shadow</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="sprite"><span class="style-pixel-chip"><i style="display:inline-flex;align-items:center;justify-content:center;background:#1b1f3b">' +
      PX_HEART_SVG +
      '</i>Crisp sprites</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="palette"><span class="style-pixel-chip"><i style="background:linear-gradient(90deg,#1b1f3b 25%,#ffd166 25% 50%,#52d17a 50% 75%,#ff5964 75%)"></i>Tight palette</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="bars"><span class="style-pixel-chip"><i style="background:repeating-linear-gradient(90deg,#52d17a 0 4px,#0d1021 4px 6px)"></i>Segmented bars</span></span></span>',
    parts: [
      {
        key: "grid",
        cn: "直角像素边框",
        en: "Discrete Pixel Border",
        desc: "统一 `0px` 圆角和 3–4px 像素厚度边框，拒绝柔和圆角",
        desc_en:
          "Enforce 0px border-radius and uniform 3–4px solid edges across every panel and button",
      },
      {
        key: "shadow",
        cn: "零模糊硬偏移影",
        en: "Hard Offset Shadow",
        desc: "用 `4px 4px 0` 硬切投影表现立体按压，不加高斯模糊",
        desc_en: "Use zero-blur offset shadows such as 4px 4px 0 instead of soft diffused drops",
      },
      {
        key: "sprite",
        cn: "像素精灵与图标",
        en: "Pixel Sprites",
        desc: "盾牌、心形、金币等位图/SVG 使用 `crispEdges` 或 `image-rendering: pixelated` 保持锐利",
        desc_en:
          "Render hearts, shields, and coins with crispEdges or pixelated scaling so edges never blur",
      },
      {
        key: "palette",
        cn: "受限复古调色板",
        en: "Limited Retro Palette",
        desc: "整屏收敛在 4–6 个高辨识度纯色阶内，不使用平滑多色渐变",
        desc_en:
          "Restrict the UI to 4–6 coordinated flat hues instead of smooth multi-stop gradients",
      },
      {
        key: "bars",
        cn: "分格能量条",
        en: "Segmented Bars",
        desc: "HP/MP/XP 按离散方块切分，配合常规清晰正文兼顾手感与可读性",
        desc_en:
          "Divide HP, MP, and XP gauges into discrete blocks while keeping long copy in a clean typeface",
      },
    ],
  },
  scenes: ["RPG 习惯打卡面板", "独立像素游戏官网", "开发者像素作品集", "像素风点唱机"],
  sceneUI: SCENE_UI_ZH,
  sceneUI_en: SCENE_UI_EN,
  prompt:
    "把这个每日任务打卡页做成像素复古风：所有卡片、按钮和进度条使用直角或阶梯像素边框、零模糊硬偏移投影和 4–6 种受限复古配色，图标和位图设置 image-rendering: pixelated，动效用 steps() 步进。较长的任务说明正文保留清晰常规无衬线字体确保易读。改完后检查页面里是否残留了圆角或模糊阴影。",
  prompt_en:
    "Style this daily quest tracker in Pixel Art: use square or stepped pixel borders, zero-blur hard offset shadows, a tight 4–6 color retro palette, image-rendering: pixelated on bitmap icons, and steps() transitions. Keep multi-line quest descriptions in a crisp regular sans-serif font so they remain comfortable to read. Afterward audit the page for any leftover rounded corners or soft blur shadows.",
  lessonPractice: {
    title:
      "你让 AI 把个人作品集做成像素复古风，AI 换了像素字体，但卡片还是大圆角并带着柔化渐变阴影，整页显得很违和。问题出在哪？",
    options: [
      {
        id: "grid-consistency-broken",
        label: "圆角和模糊阴影破坏了像素栅格一致性，应改为直角阶梯边框、硬切阴影和受限色板",
        feedback:
          "对。像素复古风成立的关键在于整套界面共用离散像素栅格，圆角、柔和渐变与模糊阴影都会立刻打破这种统一感。",
        correct: true,
      },
      {
        id: "missing-cli-prompt",
        label: "首屏没有加入黑色命令行窗口、绿色提示符和滚动构建日志，缺少极客终端交互氛围",
        feedback:
          "那是终端极客风的特征。像素复古风表达的是 8-bit/16-bit 游戏化离散栅格，并不依赖命令行提示符。",
        correct: false,
      },
      {
        id: "pixel-font-for-all-copy",
        label: "应该把页面里所有长篇项目介绍和说明正文也全部换成极小号像素字体，强化复古质感",
        feedback:
          "长段落正文使用小号像素字体极易引起阅读疲劳，正确做法是让标题、边框和按钮保持像素感，正文维持清晰易读。",
        correct: false,
      },
    ],
    en: {
      title:
        "You asked the AI to style a portfolio in Pixel Art; it loaded a pixel font, yet kept large rounded cards with soft blur shadows so the page feels mismatched. What is wrong?",
      options: [
        {
          id: "grid-consistency-broken",
          label:
            "Smooth curves and blur shadows break pixel-grid consistency—switch to crisp square borders, hard offset shadows, and a tight palette",
          feedback:
            "Correct. Pixel Art holds together only when borders, shadows, controls, and colors obey the same discrete grid without soft blur or pill radii.",
          correct: true,
        },
        {
          id: "missing-cli-prompt",
          label:
            "The hero is missing a black command-line window, green shell prompt, and scrolling build logs to establish developer authenticity",
          feedback:
            "Those cues belong to Terminal Aesthetic, not Pixel Art, which relies on bitmap grids and game-like stepped graphics.",
          correct: false,
        },
        {
          id: "pixel-font-for-all-copy",
          label:
            "All multi-paragraph project write-ups and body descriptions should also be switched to tiny pixel fonts for stronger nostalgia",
          feedback:
            "Tiny pixel fonts make long paragraphs exhausting to read; frame headings and controls in pixel style while keeping body copy crisp.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "把这个每日任务打卡页做成像素复古风：所有卡片、按钮和进度条使用直角或阶梯像素边框、零模糊硬偏移投影和 4–6 种受限复古配色，图标和位图设置 image-rendering: pixelated，动效用 steps() 步进。较长的任务说明正文保留清晰常规无衬线字体确保易读。改完后检查页面里是否残留了圆角或模糊阴影。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Style this daily quest tracker in Pixel Art: use square or stepped pixel borders, zero-blur hard offset shadows, a tight 4–6 color retro palette, `image-rendering: pixelated` on bitmap icons, and `steps()` transitions. Keep multi-line quest descriptions in a crisp regular sans-serif font so they remain comfortable to read. Afterward audit the page for any leftover rounded corners or soft blur shadows.",
    },
  },
  en: {
    quote:
      "Make the site look like a classic 8-bit handheld game, where every border, button, and health bar is built from crisp pixel blocks.",
    tagline:
      "A retro digital style that intentionally preserves a discrete pixel grid, square or stepped edges, hard offset shadows, and a limited color palette.",
    desc: "Popular for indie game sites, RPG habit trackers, and developer portfolios, where stepped borders, segmented bars, and hard-edge shadows create immediate charm. Loading a pixel font while keeping pill buttons and blur shadows breaks consistency, and forcing long body paragraphs into tiny pixel type causes rapid eye fatigue.",
    demo: PIXEL_DEMO_EN,
    demoDetail: PIXEL_DETAIL_EN,
    distinctions: [
      {
        targetId: "style-terminal",
        label: "Terminal Aesthetic",
        text: "{c:style-terminal} uses command prompts, text logs, and monospace CLI flows to evoke developer tools; {c:style-pixel-art} centers on discrete bitmap grids, stepped borders, segmented bars, and game-inspired retro palettes.",
      },
      {
        targetId: "style-y2k",
        label: "Y2K",
        text: "{c:style-y2k} revives early-2000s liquid chrome, glossy highlights, and iridescent gradients; {c:style-pixel-art} rejects smooth gradients and soft gloss in favor of crisp hard-edge blocks and limited color steps.",
      },
    ],
    principles: [
      {
        t: "Keep every border and button on one discrete 0px-radius pixel grid",
        m: "style-pixel-grid",
      },
      {
        t: "Replace soft blur shadows with zero-blur hard offset shadows",
        m: "style-pixel-shadow",
      },
      {
        t: "Restrict the palette to 4–6 retro hues and scale bitmaps with pixelated rendering",
        m: "style-pixel-palette",
      },
      {
        t: "Build meters and transitions in discrete blocks using steps() timing",
        m: "style-pixel-bars",
      },
      {
        t: "Use pixel display type for headings and stats, keeping multi-line copy clean",
        m: "style-pixel-copy",
      },
    ],
    use: [
      {
        t: "Indie pixel game homepages and playable demo launches",
        m: "style-pixel-use-game",
      },
      {
        t: "RPG habit trackers and gamified quest dashboards",
        m: "style-pixel-use-rpg",
      },
      {
        t: "Developer and chiptune artist portfolios",
        m: "style-pixel-use-portfolio",
      },
      {
        t: "Retro arcade festivals and creative interactive microsites",
        m: "style-pixel-use-event",
      },
    ],
    dont: [
      {
        t: "Mixing pixel headings with pill buttons, smooth gradients, and blur shadows",
        m: "style-pixel-dont-mix",
        bad: true,
      },
      {
        t: "Setting long multi-line paragraphs in tiny pixel typefaces",
        m: "style-pixel-dont-longcopy",
        bad: true,
      },
      {
        t: "Using 8-bit themes on banking, healthcare, or government portals",
        m: "style-pixel-dont-bank",
        bad: true,
      },
      {
        t: "Upscaling pixel sprites without pixelated rendering so edges blur",
        m: "style-pixel-dont-blur",
        bad: true,
      },
    ],
    scenes: [
      "RPG habit tracker",
      "Indie pixel game launch",
      "Developer 8-bit portfolio",
      "Chiptune radio player",
    ],
    sceneUI: SCENE_UI_EN,
    prompt:
      "Style this daily quest tracker in Pixel Art: use square or stepped pixel borders, zero-blur hard offset shadows, a tight 4–6 color retro palette, image-rendering: pixelated on bitmap icons, and steps() transitions. Keep multi-line quest descriptions in a crisp regular sans-serif font so they remain comfortable to read. Afterward audit the page for any leftover rounded corners or soft blur shadows.",
  },
});
