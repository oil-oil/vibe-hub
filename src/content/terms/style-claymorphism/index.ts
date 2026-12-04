import { defineTerm } from "../../define-term.ts";

const CLAY_WATER_SVG =
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5C12 2.5 6 9.6 6 14.2a6 6 0 1 0 12 0C18 9.6 12 2.5 12 2.5z"/></svg>';
const CLAY_WALK_SVG =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/><path d="M7 21l3-6 2 2v4"/><path d="M16 14l-3-3-3 1-2 3"/></svg>';
const CLAY_BOOK_SVG =
  '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>';
const CLAY_SUN_SVG =
  '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const CLAY_MOON_SVG =
  '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/></svg>';
const CLAY_SPARK_SVG =
  '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.6 6.4L21 11l-6.4 2.6L12 20l-2.6-6.4L3 11l6.4-2.6z"/></svg>';

const CLAY_DEMO_ZH = `<div class="style-clay-demo clay-thumb">
  <header class="clay-thumb-head">
    <span class="clay-brand"><i>${CLAY_SPARK_SVG}</i>Puff · 轻习惯</span>
    <span class="clay-tab-pill">今日清单</span>
    <span class="clay-streak">连签 14 天</span>
  </header>
  <div class="clay-thumb-grid">
    <section class="clay-surface clay-hero-card">
      <div class="clay-hero-top">
        <span class="clay-orb is-sky">${CLAY_WATER_SVG}</span>
        <div>
          <small>晨间喝水</small>
          <strong>6 / 8 杯</strong>
        </div>
      </div>
      <div class="clay-puffs">
        <i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i>
      </div>
      <div class="clay-hero-foot">
        <span>已饮 1,500 ml</span>
        <span class="clay-btn">+ 记一杯</span>
      </div>
    </section>
    <div class="clay-thumb-side">
      <article class="clay-surface is-pink clay-mini-card">
        <span class="clay-orb is-coral">${CLAY_WALK_SVG}</span>
        <div class="clay-mini-copy">
          <small>午后散步</small>
          <b>20 分钟</b>
          <span>已完成 · +25 积分</span>
        </div>
      </article>
      <article class="clay-surface is-peach clay-mini-card">
        <div class="clay-ring-badge">
          <svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="18"/><circle class="fill" cx="22" cy="22" r="18"/></svg>
          <strong>82%</strong>
        </div>
        <div class="clay-mini-copy">
          <small>今日进度</small>
          <b>4 / 5 项</b>
          <span>还差睡前阅读</span>
        </div>
      </article>
    </div>
  </div>
</div>`;

const CLAY_DEMO_EN = `<div class="style-clay-demo clay-thumb">
  <header class="clay-thumb-head">
    <span class="clay-brand"><i>${CLAY_SPARK_SVG}</i>Puff Habits</span>
    <span class="clay-tab-pill">Today</span>
    <span class="clay-streak">14-day streak</span>
  </header>
  <div class="clay-thumb-grid">
    <section class="clay-surface clay-hero-card">
      <div class="clay-hero-top">
        <span class="clay-orb is-sky">${CLAY_WATER_SVG}</span>
        <div>
          <small>HYDRATION</small>
          <strong>6 / 8 cups</strong>
        </div>
      </div>
      <div class="clay-puffs">
        <i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i>
      </div>
      <div class="clay-hero-foot">
        <span>1,500 ml logged</span>
        <span class="clay-btn">+ Log cup</span>
      </div>
    </section>
    <div class="clay-thumb-side">
      <article class="clay-surface is-pink clay-mini-card">
        <span class="clay-orb is-coral">${CLAY_WALK_SVG}</span>
        <div class="clay-mini-copy">
          <small>AFTERNOON WALK</small>
          <b>20 min</b>
          <span>Done · +25 pts</span>
        </div>
      </article>
      <article class="clay-surface is-peach clay-mini-card">
        <div class="clay-ring-badge">
          <svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="18"/><circle class="fill" cx="22" cy="22" r="18"/></svg>
          <strong>82%</strong>
        </div>
        <div class="clay-mini-copy">
          <small>DAILY GOAL</small>
          <b>4 of 5</b>
          <span>Reading left</span>
        </div>
      </article>
    </div>
  </div>
</div>`;

const CLAY_DETAIL_ZH = `<div class="style-clay-demo clay-app">
  <header class="clay-app-nav">
    <span class="clay-brand"><i>${CLAY_SPARK_SVG}</i>Puff · Daily Habits</span>
    <div class="clay-app-tabs">
      <span class="on">今日</span>
      <span>周统计</span>
      <span>徽章</span>
    </div>
    <div class="clay-app-user">
      <span class="clay-streak">连签 14 天</span>
      <span class="clay-avatar">L</span>
    </div>
  </header>
  <main class="clay-app-main">
    <section class="clay-surface clay-app-hero">
      <div class="clay-hero-top">
        <span class="clay-orb is-sky">${CLAY_WATER_SVG}</span>
        <div>
          <small>今日饮水目标</small>
          <h2>6 / 8 杯</h2>
          <p>已完成 1,500 ml · 下一杯提醒 16:30</p>
        </div>
      </div>
      <div class="clay-puffs">
        <i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i>
      </div>
      <div class="clay-app-actions">
        <span class="clay-btn">+ 记一杯 250 ml</span>
        <span class="clay-btn is-soft">稍后提醒</span>
      </div>
    </section>
    <section class="clay-habit-grid">
      <article class="clay-surface is-mint clay-habit-tile">
        <span class="clay-orb is-mint">${CLAY_BOOK_SVG}</span>
        <div>
          <b>晨间阅读</b>
          <span>20 分钟 · 纸质书</span>
        </div>
        <span class="clay-pill-tag">已完成</span>
      </article>
      <article class="clay-surface is-pink clay-habit-tile">
        <span class="clay-orb is-coral">${CLAY_WALK_SVG}</span>
        <div>
          <b>午后快走</b>
          <span>4,200 步 · 公园</span>
        </div>
        <span class="clay-pill-tag">已完成</span>
      </article>
      <article class="clay-surface is-peach clay-habit-tile">
        <span class="clay-orb is-sun">${CLAY_SUN_SVG}</span>
        <div>
          <b>肩颈拉伸</b>
          <span>10 分钟 · 久坐放松</span>
        </div>
        <span class="clay-pill-tag">待打卡</span>
      </article>
      <article class="clay-surface clay-habit-tile">
        <span class="clay-orb is-violet">${CLAY_MOON_SVG}</span>
        <div>
          <b>23:00 关灯</b>
          <span>连续达标 6 晚</span>
        </div>
        <span class="clay-pill-tag">今晚</span>
      </article>
    </section>
    <aside class="clay-surface is-lavender clay-summary-col">
      <small>WEEKLY RHYTHM</small>
      <div class="clay-big-ring">
        <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42"/><circle class="fill" cx="50" cy="50" r="42"/></svg>
        <div><b>82%</b><span>4 / 5 项</span></div>
      </div>
      <div class="clay-week-dots">
        <span><i class="on"></i>一</span>
        <span><i class="on"></i>二</span>
        <span><i class="on"></i>三</span>
        <span><i class="on"></i>四</span>
        <span><i class="on"></i>五</span>
        <span><i></i>六</span>
        <span><i></i>日</span>
      </div>
      <div class="clay-reward-pill">+120 积分 · 软云徽章</div>
    </aside>
  </main>
</div>`;

const CLAY_DETAIL_EN = `<div class="style-clay-demo clay-app">
  <header class="clay-app-nav">
    <span class="clay-brand"><i>${CLAY_SPARK_SVG}</i>Puff · Daily Habits</span>
    <div class="clay-app-tabs">
      <span class="on">Today</span>
      <span>Weekly</span>
      <span>Badges</span>
    </div>
    <div class="clay-app-user">
      <span class="clay-streak">14-day streak</span>
      <span class="clay-avatar">L</span>
    </div>
  </header>
  <main class="clay-app-main">
    <section class="clay-surface clay-app-hero">
      <div class="clay-hero-top">
        <span class="clay-orb is-sky">${CLAY_WATER_SVG}</span>
        <div>
          <small>DAILY HYDRATION</small>
          <h2>6 / 8 cups</h2>
          <p>1,500 ml logged · Next ping at 16:30</p>
        </div>
      </div>
      <div class="clay-puffs">
        <i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i>
      </div>
      <div class="clay-app-actions">
        <span class="clay-btn">+ Log 250 ml</span>
        <span class="clay-btn is-soft">Snooze</span>
      </div>
    </section>
    <section class="clay-habit-grid">
      <article class="clay-surface is-mint clay-habit-tile">
        <span class="clay-orb is-mint">${CLAY_BOOK_SVG}</span>
        <div>
          <b>Read 20 min</b>
          <span>Paperback · Morning</span>
        </div>
        <span class="clay-pill-tag">Done</span>
      </article>
      <article class="clay-surface is-pink clay-habit-tile">
        <span class="clay-orb is-coral">${CLAY_WALK_SVG}</span>
        <div>
          <b>Park Walk</b>
          <span>4,200 steps · Noon</span>
        </div>
        <span class="clay-pill-tag">Done</span>
      </article>
      <article class="clay-surface is-peach clay-habit-tile">
        <span class="clay-orb is-sun">${CLAY_SUN_SVG}</span>
        <div>
          <b>Stretch Break</b>
          <span>10 min · Desk reset</span>
        </div>
        <span class="clay-pill-tag">Due</span>
      </article>
      <article class="clay-surface clay-habit-tile">
        <span class="clay-orb is-violet">${CLAY_MOON_SVG}</span>
        <div>
          <b>Lights Out</b>
          <span>23:00 · 6-night run</span>
        </div>
        <span class="clay-pill-tag">Tonight</span>
      </article>
    </section>
    <aside class="clay-surface is-lavender clay-summary-col">
      <small>WEEKLY RHYTHM</small>
      <div class="clay-big-ring">
        <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42"/><circle class="fill" cx="50" cy="50" r="42"/></svg>
        <div><b>82%</b><span>4 of 5</span></div>
      </div>
      <div class="clay-week-dots">
        <span><i class="on"></i>M</span>
        <span><i class="on"></i>T</span>
        <span><i class="on"></i>W</span>
        <span><i class="on"></i>T</span>
        <span><i class="on"></i>F</span>
        <span><i></i>S</span>
        <span><i></i>S</span>
      </div>
      <div class="clay-reward-pill">+120 pts · Soft Cloud</div>
    </aside>
  </main>
</div>`;

const SCENE_UI_ZH = [
  `<div style="max-width:560px;margin:0 auto;border-radius:22px;padding:18px 20px;background:linear-gradient(145deg,#eef0ff,#fff4ee);color:#242145">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
      <b style="font-size:15px;font-weight:800">Puff · 今日打卡</b>
      <span style="padding:4px 11px;border-radius:999px;background:#d7f5e6;color:#155237;font-size:12px;font-weight:700;box-shadow:inset 0 3px 4px rgba(255,255,255,.8),inset 0 -3px 5px rgba(24,126,80,.2)">连签 14 天</span>
    </div>
    <div style="display:grid;grid-template-columns:1.2fr .8fr;gap:12px">
      <div style="background:#fff;border-radius:22px;padding:15px 16px;box-shadow:inset 0 6px 10px rgba(255,255,255,.95),inset 0 -7px 12px rgba(108,118,194,.2),0 12px 22px rgba(96,108,178,.15)">
        <div style="font-size:12px;color:#6b6891;font-weight:700">晨间冥想</div>
        <div style="font-size:22px;font-weight:800;margin-top:4px">12 分钟</div>
        <div style="margin-top:12px;display:inline-block;padding:8px 16px;border-radius:16px;background:linear-gradient(180deg,#7c84ff,#5c65f5);color:#fff;font-size:12px;font-weight:700;box-shadow:inset 0 4px 6px rgba(255,255,255,.4),inset 0 -5px 8px rgba(38,44,148,.35),0 8px 16px rgba(98,108,245,.32)">开始计时</div>
      </div>
      <div style="background:#ffe0ec;border-radius:22px;padding:15px 16px;color:#491a32;box-shadow:inset 0 6px 10px rgba(255,255,255,.84),inset 0 -7px 12px rgba(196,72,124,.22),0 12px 20px rgba(196,72,124,.15)">
        <div style="font-size:12px;opacity:.76;font-weight:700">本周达成</div>
        <div style="font-size:24px;font-weight:800;margin-top:4px">86%</div>
        <div style="font-size:12px;margin-top:8px;font-weight:600">超越上周 12%</div>
      </div>
    </div>
    <div style="margin-top:12px;display:flex;justify-content:space-around;padding:9px 12px;border-radius:999px;background:#fff;box-shadow:inset 0 4px 6px rgba(255,255,255,.95),inset 0 -4px 8px rgba(110,122,196,.18),0 8px 18px rgba(96,108,178,.14);font-size:12px;font-weight:700">
      <span style="color:#5c65f5">今日</span><span style="color:#77749c">日历</span><span style="color:#77749c">社区</span><span style="color:#77749c">我的</span>
    </div>
  </div>`,
  `<div style="max-width:560px;margin:0 auto;border-radius:22px;padding:18px 20px;background:linear-gradient(150deg,#fff3e6,#f4f0ff);color:#2d2246">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
      <b style="font-size:15px;font-weight:800">Lumi Kids · 单词冒险</b>
      <span style="padding:4px 11px;border-radius:999px;background:#ffe5a8;color:#664000;font-size:12px;font-weight:800;box-shadow:inset 0 3px 4px rgba(255,255,255,.8),inset 0 -3px 5px rgba(188,120,16,.24)">★ 32 颗星</span>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">
      <div style="background:#d7f5e6;border-radius:20px;padding:14px 12px;text-align:center;color:#154932;box-shadow:inset 0 5px 8px rgba(255,255,255,.85),inset 0 -6px 10px rgba(28,132,86,.22),0 10px 18px rgba(28,132,86,.14)">
        <div style="font-size:18px;font-weight:800">Frog</div>
        <div style="font-size:12px;margin-top:4px;font-weight:600">青蛙 · 已通关</div>
      </div>
      <div style="background:#ffffff;border-radius:20px;padding:14px 12px;text-align:center;color:#2d2246;box-shadow:inset 0 5px 8px rgba(255,255,255,.95),inset 0 -6px 10px rgba(108,118,194,.22),0 10px 18px rgba(108,118,194,.16)">
        <div style="font-size:18px;font-weight:800">Cloud</div>
        <div style="font-size:12px;margin-top:4px;color:#5c65f5;font-weight:700">进行中 · 3/5</div>
      </div>
      <div style="background:#ffe0ec;border-radius:20px;padding:14px 12px;text-align:center;color:#491a32;box-shadow:inset 0 5px 8px rgba(255,255,255,.85),inset 0 -6px 10px rgba(196,72,124,.22),0 10px 18px rgba(196,72,124,.14)">
        <div style="font-size:18px;font-weight:800">Peach</div>
        <div style="font-size:12px;margin-top:4px;font-weight:600">下一关</div>
      </div>
    </div>
  </div>`,
  `<div style="max-width:520px;margin:0 auto;border-radius:22px;padding:18px 20px;background:linear-gradient(145deg,#eef9f3,#f3f0ff);color:#1f2c38">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b style="font-size:15px;font-weight:800">Mochi 储蓄罐</b>
      <span style="font-size:12px;color:#2b6b4f;font-weight:700">目标 ¥6,000</span>
    </div>
    <div style="margin-top:12px;background:#fff;border-radius:22px;padding:16px 18px;box-shadow:inset 0 6px 10px rgba(255,255,255,.95),inset 0 -7px 12px rgba(48,142,102,.18),0 12px 24px rgba(48,142,102,.14)">
      <div style="font-size:12px;color:#526675;font-weight:700">京都秋季旅行</div>
      <div style="font-size:26px;font-weight:800;margin-top:4px">¥4,380</div>
      <div style="height:12px;border-radius:999px;background:#e6f2ec;margin-top:12px;overflow:hidden;box-shadow:inset 0 2px 3px rgba(30,96,68,.18)">
        <div style="width:73%;height:100%;border-radius:999px;background:linear-gradient(90deg,#5ce0a0,#28b878);box-shadow:inset 0 3px 4px rgba(255,255,255,.55)"></div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px">
        <span style="font-size:12px;color:#4f6675">已完成 73% · 还差 3 周</span>
        <span style="padding:7px 14px;border-radius:14px;background:#28b878;color:#fff;font-size:12px;font-weight:700;box-shadow:inset 0 4px 6px rgba(255,255,255,.4),inset 0 -4px 7px rgba(15,98,60,.34),0 8px 14px rgba(40,184,120,.28)">+ 存入 ¥200</span>
      </div>
    </div>
  </div>`,
  `<div style="max-width:520px;margin:0 auto;border-radius:22px;padding:18px 20px;background:linear-gradient(155deg,#fff0f6,#eef2ff);color:#242145">
    <div style="font-size:15px;font-weight:800;margin-bottom:12px">Moodie · 今晚心情如何？</div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;text-align:center">
      <div style="background:#ffe5d4;border-radius:18px;padding:12px 6px;box-shadow:inset 0 4px 6px rgba(255,255,255,.85),inset 0 -5px 8px rgba(196,94,48,.22),0 8px 14px rgba(196,94,48,.14)"><b style="display:block;font-size:13px;color:#4a2414">雀跃</b><span style="font-size:11px;color:#7a452d">92%</span></div>
      <div style="background:#d7f5e6;border-radius:18px;padding:12px 6px;box-shadow:inset 0 4px 6px rgba(255,255,255,.85),inset 0 -5px 8px rgba(28,132,86,.22),0 8px 14px rgba(28,132,86,.14)"><b style="display:block;font-size:13px;color:#154932">平静</b><span style="font-size:11px;color:#286b4c">已选</span></div>
      <div style="background:#e6e0ff;border-radius:18px;padding:12px 6px;box-shadow:inset 0 4px 6px rgba(255,255,255,.85),inset 0 -5px 8px rgba(102,84,206,.22),0 8px 14px rgba(102,84,206,.14)"><b style="display:block;font-size:13px;color:#2f235c">放空</b><span style="font-size:11px;color:#5b4d96">微累</span></div>
      <div style="background:#ffe0ec;border-radius:18px;padding:12px 6px;box-shadow:inset 0 4px 6px rgba(255,255,255,.85),inset 0 -5px 8px rgba(196,72,124,.22),0 8px 14px rgba(196,72,124,.14)"><b style="display:block;font-size:13px;color:#491a32">充电</b><span style="font-size:11px;color:#7d3354">休息</span></div>
    </div>
    <div style="margin-top:12px;background:#fff;border-radius:18px;padding:12px 14px;font-size:12px;color:#4a4770;box-shadow:inset 0 4px 6px rgba(255,255,255,.95),inset 0 -5px 8px rgba(110,122,196,.18),0 8px 16px rgba(96,108,178,.12)">「晚饭后去河边走了二十分钟，风很舒服。」</div>
  </div>`,
];

const SCENE_UI_EN = [
  `<div style="max-width:560px;margin:0 auto;border-radius:22px;padding:18px 20px;background:linear-gradient(145deg,#eef0ff,#fff4ee);color:#242145">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
      <b style="font-size:15px;font-weight:800">Puff · Daily Check-in</b>
      <span style="padding:4px 11px;border-radius:999px;background:#d7f5e6;color:#155237;font-size:12px;font-weight:700;box-shadow:inset 0 3px 4px rgba(255,255,255,.8),inset 0 -3px 5px rgba(24,126,80,.2)">14-day streak</span>
    </div>
    <div style="display:grid;grid-template-columns:1.2fr .8fr;gap:12px">
      <div style="background:#fff;border-radius:22px;padding:15px 16px;box-shadow:inset 0 6px 10px rgba(255,255,255,.95),inset 0 -7px 12px rgba(108,118,194,.2),0 12px 22px rgba(96,108,178,.15)">
        <div style="font-size:12px;color:#6b6891;font-weight:700">Morning Breathing</div>
        <div style="font-size:22px;font-weight:800;margin-top:4px">12 min</div>
        <div style="margin-top:12px;display:inline-block;padding:8px 16px;border-radius:16px;background:linear-gradient(180deg,#7c84ff,#5c65f5);color:#fff;font-size:12px;font-weight:700;box-shadow:inset 0 4px 6px rgba(255,255,255,.4),inset 0 -5px 8px rgba(38,44,148,.35),0 8px 16px rgba(98,108,245,.32)">Start timer</div>
      </div>
      <div style="background:#ffe0ec;border-radius:22px;padding:15px 16px;color:#491a32;box-shadow:inset 0 6px 10px rgba(255,255,255,.84),inset 0 -7px 12px rgba(196,72,124,.22),0 12px 20px rgba(196,72,124,.15)">
        <div style="font-size:12px;opacity:.76;font-weight:700">This week</div>
        <div style="font-size:24px;font-weight:800;margin-top:4px">86%</div>
        <div style="font-size:12px;margin-top:8px;font-weight:600">+12% vs last week</div>
      </div>
    </div>
    <div style="margin-top:12px;display:flex;justify-content:space-around;padding:9px 12px;border-radius:999px;background:#fff;box-shadow:inset 0 4px 6px rgba(255,255,255,.95),inset 0 -4px 8px rgba(110,122,196,.18),0 8px 18px rgba(96,108,178,.14);font-size:12px;font-weight:700">
      <span style="color:#5c65f5">Today</span><span style="color:#77749c">Calendar</span><span style="color:#77749c">Club</span><span style="color:#77749c">Profile</span>
    </div>
  </div>`,
  `<div style="max-width:560px;margin:0 auto;border-radius:22px;padding:18px 20px;background:linear-gradient(150deg,#fff3e6,#f4f0ff);color:#2d2246">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
      <b style="font-size:15px;font-weight:800">Lumi Kids · Word Quest</b>
      <span style="padding:4px 11px;border-radius:999px;background:#ffe5a8;color:#664000;font-size:12px;font-weight:800;box-shadow:inset 0 3px 4px rgba(255,255,255,.8),inset 0 -3px 5px rgba(188,120,16,.24)">★ 32 stars</span>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">
      <div style="background:#d7f5e6;border-radius:20px;padding:14px 12px;text-align:center;color:#154932;box-shadow:inset 0 5px 8px rgba(255,255,255,.85),inset 0 -6px 10px rgba(28,132,86,.22),0 10px 18px rgba(28,132,86,.14)">
        <div style="font-size:18px;font-weight:800">Frog</div>
        <div style="font-size:12px;margin-top:4px;font-weight:600">Cleared</div>
      </div>
      <div style="background:#ffffff;border-radius:20px;padding:14px 12px;text-align:center;color:#2d2246;box-shadow:inset 0 5px 8px rgba(255,255,255,.95),inset 0 -6px 10px rgba(108,118,194,.22),0 10px 18px rgba(108,118,194,.16)">
        <div style="font-size:18px;font-weight:800">Cloud</div>
        <div style="font-size:12px;margin-top:4px;color:#5c65f5;font-weight:700">3 of 5</div>
      </div>
      <div style="background:#ffe0ec;border-radius:20px;padding:14px 12px;text-align:center;color:#491a32;box-shadow:inset 0 5px 8px rgba(255,255,255,.85),inset 0 -6px 10px rgba(196,72,124,.22),0 10px 18px rgba(196,72,124,.14)">
        <div style="font-size:18px;font-weight:800">Peach</div>
        <div style="font-size:12px;margin-top:4px;font-weight:600">Up next</div>
      </div>
    </div>
  </div>`,
  `<div style="max-width:520px;margin:0 auto;border-radius:22px;padding:18px 20px;background:linear-gradient(145deg,#eef9f3,#f3f0ff);color:#1f2c38">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b style="font-size:15px;font-weight:800">Mochi Savings Jar</b>
      <span style="font-size:12px;color:#2b6b4f;font-weight:700">Goal $1,200</span>
    </div>
    <div style="margin-top:12px;background:#fff;border-radius:22px;padding:16px 18px;box-shadow:inset 0 6px 10px rgba(255,255,255,.95),inset 0 -7px 12px rgba(48,142,102,.18),0 12px 24px rgba(48,142,102,.14)">
      <div style="font-size:12px;color:#526675;font-weight:700">Kyoto Autumn Trip</div>
      <div style="font-size:26px;font-weight:800;margin-top:4px">$876</div>
      <div style="height:12px;border-radius:999px;background:#e6f2ec;margin-top:12px;overflow:hidden;box-shadow:inset 0 2px 3px rgba(30,96,68,.18)">
        <div style="width:73%;height:100%;border-radius:999px;background:linear-gradient(90deg,#5ce0a0,#28b878);box-shadow:inset 0 3px 4px rgba(255,255,255,.55)"></div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px">
        <span style="font-size:12px;color:#4f6675">73% saved · 3 weeks left</span>
        <span style="padding:7px 14px;border-radius:14px;background:#28b878;color:#fff;font-size:12px;font-weight:700;box-shadow:inset 0 4px 6px rgba(255,255,255,.4),inset 0 -4px 7px rgba(15,98,60,.34),0 8px 14px rgba(40,184,120,.28)">+ Add $40</span>
      </div>
    </div>
  </div>`,
  `<div style="max-width:520px;margin:0 auto;border-radius:22px;padding:18px 20px;background:linear-gradient(155deg,#fff0f6,#eef2ff);color:#242145">
    <div style="font-size:15px;font-weight:800;margin-bottom:12px">Moodie · How is tonight?</div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;text-align:center">
      <div style="background:#ffe5d4;border-radius:18px;padding:12px 6px;box-shadow:inset 0 4px 6px rgba(255,255,255,.85),inset 0 -5px 8px rgba(196,94,48,.22),0 8px 14px rgba(196,94,48,.14)"><b style="display:block;font-size:13px;color:#4a2414">Bright</b><span style="font-size:11px;color:#7a452d">92%</span></div>
      <div style="background:#d7f5e6;border-radius:18px;padding:12px 6px;box-shadow:inset 0 4px 6px rgba(255,255,255,.85),inset 0 -5px 8px rgba(28,132,86,.22),0 8px 14px rgba(28,132,86,.14)"><b style="display:block;font-size:13px;color:#154932">Calm</b><span style="font-size:11px;color:#286b4c">Picked</span></div>
      <div style="background:#e6e0ff;border-radius:18px;padding:12px 6px;box-shadow:inset 0 4px 6px rgba(255,255,255,.85),inset 0 -5px 8px rgba(102,84,206,.22),0 8px 14px rgba(102,84,206,.14)"><b style="display:block;font-size:13px;color:#2f235c">Dreamy</b><span style="font-size:11px;color:#5b4d96">Mellow</span></div>
      <div style="background:#ffe0ec;border-radius:18px;padding:12px 6px;box-shadow:inset 0 4px 6px rgba(255,255,255,.85),inset 0 -5px 8px rgba(196,72,124,.22),0 8px 14px rgba(196,72,124,.14)"><b style="display:block;font-size:13px;color:#491a32">Rest</b><span style="font-size:11px;color:#7d3354">Recharge</span></div>
    </div>
    <div style="margin-top:12px;background:#fff;border-radius:18px;padding:12px 14px;font-size:12px;color:#4a4770;box-shadow:inset 0 4px 6px rgba(255,255,255,.95),inset 0 -5px 8px rgba(110,122,196,.18),0 8px 16px rgba(96,108,178,.12)">"Took a 20-minute riverside walk after dinner. Cool breeze."</div>
  </div>`,
];

export default defineTerm({
  id: "style-claymorphism",
  name: "Claymorphism",
  cn: "黏土拟态",
  cat: "设计风格",
  quote: "想把首页卡片和按钮做得胖乎乎的，像软陶或橡皮泥那样鼓起来、软绵绵的立体感。",
  tagline: "黏土拟态是一种用大圆角、柔和双层内阴影与带色外阴影塑造膨润软质立体感的界面视觉风格。",
  desc: "常见于习惯养成、少儿学习与消费级 App 的引导页，用独立悬浮的柔和色块把注意力引向主卡片和核心按钮。只把圆角调大而不加顶亮底暗的内阴影，画面会退化成普通扁平卡片；把它套到密集表单或长列表上，则会让输入边界模糊、占满空间。",
  aliases: ["粘土拟态", "黏土风", "软陶风", "Clay UI"],
  prerequisites: ["border-radius", "shadow", "contrast"],
  references: [
    {
      title: "MDN：CSS box-shadow 属性",
      title_en: "MDN: CSS box-shadow",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/box-shadow",
    },
    {
      title: "NN/g：UX 中的视觉层级",
      title_en: "NN/g: Visual Hierarchy in UX",
      source: "NN/g",
      url: "https://www.nngroup.com/articles/visual-hierarchy-ux-definition/",
    },
    {
      title: "W3C WCAG 2.2：最小文本对比度",
      title_en: "W3C WCAG 2.2: Contrast (Minimum)",
      source: "W3C",
      url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
    },
  ],
  distinctions: [
    {
      targetId: "style-neumorphism",
      label: "新拟态",
      text: "{c:style-neumorphism} 与背景保持同色，靠一亮一暗两道外阴影从底面挤出浮雕，对比度偏低；{c:style-claymorphism} 是高明度柔和色块独立悬浮在浅色画布上，依靠顶部高光与底部暗色双层内阴影做出膨润体积感。",
    },
    {
      targetId: "style-glass",
      label: "玻璃拟态",
      text: "{c:style-glass} 通过半透明与背景模糊透出下层色彩来表达前后层次；{c:style-claymorphism} 使用不透明的哑光软质表面和内阴影塑形，强调厚实触感而非通透感。",
    },
  ],
  demo: CLAY_DEMO_ZH,
  demoDetail: CLAY_DETAIL_ZH,
  principles: [
    {
      t: "<b>用大圆角定出软质轮廓</b>：主卡片常见 22–28px 圆角，按钮和徽章跟随尺寸使用饱满胶囊或圆球形",
      m: "style-clay-radius",
    },
    {
      t: "<b>靠顶亮底暗的双层内阴影塑出体积</b>：顶部浅白高光模拟受光面，底部偏暗同色内阴影托出软陶厚度",
      m: "style-clay-inner",
    },
    {
      t: "<b>配柔和带色外阴影让色块浮起</b>：投影色相跟随卡片底色微调，避免脏灰黑影破坏轻盈感",
      m: "style-clay-outer",
    },
    {
      t: "<b>高明度粉彩配深色高对比文字</b>：柔粉、奶油白、薄荷绿和薰衣草紫负责亲和力，正文必须用深色保住清晰度",
      m: "style-clay-pastel",
    },
    {
      t: "<b>只把立体膨胀留给焦点卡片和主按钮</b>：密集表单、明细列表和次要选项退回轻量平面，避免满屏拥挤",
      m: "style-clay-focus",
    },
  ],
  use: [
    {
      t: "习惯养成、健康打卡与专注计时等轻消费级 App",
      m: "style-clay-use-habit",
    },
    {
      t: "少儿启蒙、单词闯关与游戏化激励面板",
      m: "style-clay-use-kids",
    },
    {
      t: "轻记账、储蓄目标与个人情绪日记界面",
      m: "style-clay-use-consumer",
    },
    {
      t: "需要亲和触感的引导页主卡片和核心 CTA 按钮",
      m: "style-clay-use-hero",
    },
  ],
  dont: [
    {
      t: "把密集多字段表单和后台审批输入全部做成厚重膨胀块",
      m: "style-clay-dont-form",
      bad: true,
    },
    {
      t: "只调大圆角却漏掉双层内阴影，卡片立刻扁平失真",
      m: "style-clay-dont-flat",
      bad: true,
    },
    {
      t: "在粉彩底面上使用浅灰或浅粉文字，导致可读性不足",
      m: "style-clay-dont-contrast",
      bad: true,
    },
    {
      t: "套用到高密度金融行情表、专业报表或长篇文档页",
      m: "style-clay-dont-table",
      bad: true,
    },
  ],
  history: [
    {
      year: "2020",
      title: "3D 软质插画进入数字产品",
      desc: "Blender 与 Spline 制作的哑光软陶风 3D 图标在消费级 App 和引导页中流行，带火了“软绵绵的立体触感”。",
      year_en: "2020",
      title_en: "Soft 3D clay icons enter product UI",
      desc_en:
        "Matte, puffy 3D illustrations made in Blender and Spline spread across consumer onboarding screens and playful apps.",
    },
    {
      year: "2021",
      title: "Claymorphism 命名并形成 CSS 配方",
      desc: "设计师 Michal Malewicz 提出 Claymorphism，用大圆角、顶亮底暗双层内阴影和柔和带色外阴影直接用纯 CSS 做出软陶体积感。",
      year_en: "2021",
      title_en: "Claymorphism gets its name and CSS recipe",
      desc_en:
        "Designer Michal Malewicz coined Claymorphism, formalizing large corner radii, dual inner shadows, and soft tinted outer shadows in CSS.",
    },
    {
      year: "2022–至今",
      title: "收敛为局部焦点表达",
      desc: "相比早期整页膨胀的实验稿，如今成熟产品通常只在主卡片、徽章、空状态和主按钮上使用黏土质感，表单和列表保持简洁。",
      year_en: "2022–present",
      title_en: "Refined into focused hero accents",
      desc_en:
        "Rather than inflating every control, mature consumer products reserve clay surfaces for hero tiles, badges, and primary actions.",
    },
  ],
  anatomy: {
    demo: '<span class="style-exp-anat"><span class="ap" data-ap="radius"><span class="style-clay-chip"><i style="background:#eef0ff;border:1.5px solid #8a92e8;border-radius:10px"></i>大圆角 24px</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="inner-light"><span class="style-clay-chip"><i style="background:#dbe6ff;border-radius:8px;box-shadow:inset 0 5px 5px #fff"></i>顶部内高光</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="inner-shade"><span class="style-clay-chip"><i style="background:#ffe0ec;border-radius:8px;box-shadow:inset 0 -5px 6px rgba(196,72,124,.35)"></i>底部同色内影</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="outer-shadow"><span class="style-clay-chip"><i style="background:#d7f5e6;border-radius:8px;box-shadow:0 6px 12px rgba(28,132,86,.35)"></i>柔和带色外影</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="pastel"><span class="style-clay-chip"><i style="background:linear-gradient(135deg,#ffe0ec 50%,#d7f5e6 50%);border-radius:999px"></i>粉彩底+深字</span></span></span>',
    demo_en:
      '<span class="style-exp-anat"><span class="ap" data-ap="radius"><span class="style-clay-chip"><i style="background:#eef0ff;border:1.5px solid #8a92e8;border-radius:10px"></i>24px radius</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="inner-light"><span class="style-clay-chip"><i style="background:#dbe6ff;border-radius:8px;box-shadow:inset 0 5px 5px #fff"></i>Top inner light</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="inner-shade"><span class="style-clay-chip"><i style="background:#ffe0ec;border-radius:8px;box-shadow:inset 0 -5px 6px rgba(196,72,124,.35)"></i>Bottom inner shade</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="outer-shadow"><span class="style-clay-chip"><i style="background:#d7f5e6;border-radius:8px;box-shadow:0 6px 12px rgba(28,132,86,.35)"></i>Tinted outer shadow</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="pastel"><span class="style-clay-chip"><i style="background:linear-gradient(135deg,#ffe0ec 50%,#d7f5e6 50%);border-radius:999px"></i>Pastel + dark ink</span></span></span>',
    parts: [
      {
        key: "radius",
        cn: "饱满大圆角",
        en: "Generous Radius",
        desc: "卡片使用 22–28px 圆角、按钮和图标采用圆润轮廓，先定出软陶外形",
        desc_en:
          "Use 22–28px radii on focal cards and rounded pills or spheres on controls to set the soft silhouette",
      },
      {
        key: "inner-light",
        cn: "顶部内高光",
        en: "Top Inner Highlight",
        desc: "上边缘柔和白光模拟上方受光，没有它表面就会显得僵硬发平",
        desc_en: "A soft bright inner shadow along the top edge simulates overhead light",
      },
      {
        key: "inner-shade",
        cn: "底部同色内影",
        en: "Bottom Inner Shade",
        desc: "底边缘叠加偏暗的同色内阴影，和顶部高光共同撑出鼓起来的厚度",
        desc_en:
          "A darker same-hue inner shadow at the bottom pairs with the top highlight to create plump depth",
      },
      {
        key: "outer-shadow",
        cn: "柔和带色外影",
        en: "Tinted Outer Shadow",
        desc: "用低不透明度的带色弥散投影托起卡片，避免纯黑脏影",
        desc_en:
          "Float each tile with a diffused, hue-matched drop shadow instead of muddy pure black",
      },
      {
        key: "pastel",
        cn: "粉彩底与深色正文",
        en: "Pastel & High-Contrast Ink",
        desc: "用高明度奶油、粉、薄荷色做容器，内部数字和正文保持深色确保清晰可读",
        desc_en:
          "Pair bright pastel surfaces with deep, high-contrast ink so labels and numbers stay effortless to read",
      },
    ],
  },
  scenes: ["习惯打卡首页", "少儿单词闯关页", "轻记账储蓄罐", "情绪日记打卡"],
  sceneUI: SCENE_UI_ZH,
  sceneUI_en: SCENE_UI_EN,
  prompt:
    "把习惯打卡首页的主卡片和主按钮改成黏土拟态：用大圆角，每块卡片补上“顶部柔和白色内高光 + 底部偏暗同色内阴影”和柔和带色外阴影，正文保持深色高对比度。设置表单和次要列表保持轻量简洁，不要全部膨胀。改完后检查桌面与手机端文字是否清晰、卡片间距是否拥挤。",
  prompt_en:
    "Restyle the hero cards and primary button on our habit-tracker homepage in Claymorphism: use generous rounded corners, dual inner shadows (soft top light highlight plus darker bottom tint), and a soft colored drop shadow, while keeping body copy dark and high-contrast. Keep dense forms and secondary lists flat and clean instead of inflating every element. Afterward check text contrast and card spacing on desktop and mobile.",
  lessonPractice: {
    title:
      "你让 AI 把习惯打卡首页改成黏土拟态，AI 调大了卡片圆角并加了普通灰阴影，画面看起来依然扁平。下一步该怎么改？",
    options: [
      {
        id: "add-inner-sculpt",
        label: "补上顶亮底暗的双层内阴影，并把外阴影改为柔和带色投影",
        feedback:
          "对。黏土拟态的膨润体积感主要来自“顶部浅色高光 + 底部偏暗色调”的双层内阴影，配合柔和带色外阴影，软质立体感才会成立。",
        correct: true,
      },
      {
        id: "same-color-extrude",
        label: "把卡片改成与页面背景完全同色，再用黑白双方向外阴影从底面挤出浮雕质感",
        feedback:
          "这是新拟态的做法。同色底面叠加明暗外阴影会降低元素与背景的对比度，不是色彩独立悬浮的黏土拟态。",
        correct: false,
      },
      {
        id: "inflate-every-input",
        label: "把页面里所有输入框、细标签和列表行都加上加厚描边与高光，让整页显得更立体",
        feedback:
          "把厚重立体效果铺满密集控件会让页面失去主次、挤压填写空间，也解决不了核心卡片缺少内阴影塑形的问题。",
        correct: false,
      },
    ],
    en: {
      title:
        "You asked the AI to restyle a habit-tracker homepage in Claymorphism, and it only increased the corner radius with a plain gray shadow so the cards still look flat. What should you ask next?",
      options: [
        {
          id: "add-inner-sculpt",
          label: "Add top-light and bottom-tinted inner shadows plus a soft colored drop shadow",
          feedback:
            "Correct. Claymorphism's plump 3D volume comes from pairing a bright top inner highlight and darker bottom inner shadow with a soft tinted outer shadow.",
          correct: true,
        },
        {
          id: "same-color-extrude",
          label:
            "Match every card color to the page background and extrude it with opposite light and dark outer shadows",
          feedback:
            "That describes Neumorphism, which lowers element-to-background contrast rather than creating floating pastel clay surfaces.",
          correct: false,
        },
        {
          id: "inflate-every-input",
          label:
            "Add thick borders and glossy highlights to every dense input field, small tag, and list row on the page",
          feedback:
            "Inflating dense controls crowds the layout and blurs form hierarchy without fixing the missing inner shadows on the hero cards.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "把习惯打卡首页的主卡片和主按钮改成黏土拟态：用大圆角，每块卡片补上“顶部柔和白色内高光 + 底部偏暗同色内阴影”和柔和带色外阴影，正文保持深色高对比度。设置表单和次要列表保持轻量简洁，不要全部膨胀。改完后检查桌面与手机端文字是否清晰、卡片间距是否拥挤。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Restyle the hero cards and primary button on our habit-tracker homepage in Claymorphism: use generous rounded corners, dual inner shadows (soft top light highlight plus darker bottom tint), and a soft colored drop shadow, while keeping body copy dark and high-contrast. Keep dense forms and secondary lists flat and clean instead of inflating every element. Afterward check text contrast and card spacing on desktop and mobile.",
    },
  },
  en: {
    quote:
      "I want the cards and buttons on the homepage to look plump and squishy, like soft clay or 3D putty.",
    tagline:
      "A tactile visual style that uses large corner radii, dual inner shadows, and soft colored drop shadows to create plump, soft 3D surfaces.",
    desc: "Common in habit trackers, kids' learning apps, and consumer onboarding pages, where floating pastel volumes draw focus to key cards and primary actions. Increasing border radius without top-light and bottom-dark inner shadows falls back to plain flat cards, while inflating dense forms or tables crowds the layout and blurs input boundaries.",
    demo: CLAY_DEMO_EN,
    demoDetail: CLAY_DETAIL_EN,
    distinctions: [
      {
        targetId: "style-neumorphism",
        label: "Neumorphism",
        text: "{c:style-neumorphism} matches the surface color to the background and extrudes low-contrast reliefs with opposing outer shadows; {c:style-claymorphism} floats vibrant pastel volumes on a light canvas using top-light and bottom-tinted inner shadows.",
      },
      {
        targetId: "style-glass",
        label: "Glassmorphism",
        text: "{c:style-glass} uses translucency and backdrop blur to reveal background layers; {c:style-claymorphism} uses opaque matte surfaces sculpted by inner shadows to feel thick and tactile rather than transparent.",
      },
    ],
    principles: [
      {
        t: "Set a plush silhouette with generous 22–28px radii and pill controls",
        m: "style-clay-radius",
      },
      {
        t: "Sculpt depth with dual inner shadows: bright top highlight plus darker bottom tint",
        m: "style-clay-inner",
      },
      {
        t: "Float tiles on soft hue-matched outer shadows instead of muddy gray",
        m: "style-clay-outer",
      },
      {
        t: "Pair bright pastel surfaces with dark, high-contrast ink for effortless reading",
        m: "style-clay-pastel",
      },
      {
        t: "Reserve clay inflation for focal cards and primary actions, keeping dense forms flat",
        m: "style-clay-focus",
      },
    ],
    use: [
      {
        t: "Habit trackers, wellness check-ins, and focus timers",
        m: "style-clay-use-habit",
      },
      {
        t: "Children's learning apps and gamified milestone cards",
        m: "style-clay-use-kids",
      },
      {
        t: "Personal savings jars and playful mood journals",
        m: "style-clay-use-consumer",
      },
      {
        t: "Friendly consumer onboarding heroes and primary CTA buttons",
        m: "style-clay-use-hero",
      },
    ],
    dont: [
      {
        t: "Inflating dense multi-field forms or enterprise approval inputs",
        m: "style-clay-dont-form",
        bad: true,
      },
      {
        t: "Increasing border radius without dual inner shadows, leaving flat cards",
        m: "style-clay-dont-flat",
        bad: true,
      },
      {
        t: "Setting pale gray or pastel text on pastel tiles with weak contrast",
        m: "style-clay-dont-contrast",
        bad: true,
      },
      {
        t: "Applying heavy puffy tiles to financial tables or long-form reading",
        m: "style-clay-dont-table",
        bad: true,
      },
    ],
    scenes: [
      "Habit check-in home",
      "Kids' word adventure",
      "Personal savings jar",
      "Daily mood journal",
    ],
    sceneUI: SCENE_UI_EN,
    prompt:
      "Restyle the hero cards and primary button on our habit-tracker homepage in Claymorphism: use generous rounded corners, dual inner shadows (soft top light highlight plus darker bottom tint), and a soft colored drop shadow, while keeping body copy dark and high-contrast. Keep dense forms and secondary lists flat and clean instead of inflating every element. Afterward check text contrast and card spacing on desktop and mobile.",
  },
});
