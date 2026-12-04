import { defineTerm } from "../../define-term.ts";

/* Classic 90s pixel desktop icons & 4-color Start flag */
const R95_FLAG_SVG =
  '<svg width="14" height="14" viewBox="0 0 8 8" aria-hidden="true"><rect x="1" y="1" width="3" height="3" fill="#ff3b30"/><rect x="4" y="1" width="3" height="3" fill="#34c759"/><rect x="1" y="4" width="3" height="3" fill="#007aff"/><rect x="4" y="4" width="3" height="3" fill="#ffcc00"/></svg>';
const R95_RADIO_ICON =
  '<svg width="28" height="28" viewBox="0 0 12 12" aria-hidden="true"><rect x="1" y="3" width="10" height="7" fill="#c0c0c0" stroke="#111" stroke-width="1"/><rect x="2" y="4" width="8" height="3" fill="#081810"/><rect x="3" y="5" width="5" height="1" fill="#39ff88"/><rect x="2" y="8" width="2" height="1" fill="#404040"/><rect x="8" y="8" width="2" height="1" fill="#000080"/><rect x="3" y="1" width="6" height="1" fill="#ffffff"/></svg>';
const R95_NOTE_ICON =
  '<svg width="28" height="28" viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="1" width="8" height="10" fill="#ffffff" stroke="#111" stroke-width="1"/><rect x="2" y="1" width="8" height="2" fill="#007aff"/><rect x="4" y="5" width="4" height="1" fill="#404040"/><rect x="4" y="7" width="5" height="1" fill="#404040"/><rect x="4" y="9" width="3" height="1" fill="#808080"/></svg>';
const R95_PC_ICON =
  '<svg width="28" height="28" viewBox="0 0 12 12" aria-hidden="true"><rect x="1" y="1" width="10" height="7" fill="#c0c0c0" stroke="#111" stroke-width="1"/><rect x="2" y="2" width="8" height="5" fill="#008080"/><rect x="4" y="8" width="4" height="2" fill="#808080"/><rect x="2" y="10" width="8" height="1" fill="#c0c0c0"/></svg>';
const R95_MINI_RADIO =
  '<svg width="13" height="13" viewBox="0 0 8 8" aria-hidden="true"><rect x="1" y="2" width="6" height="5" fill="#c0c0c0"/><rect x="2" y="3" width="4" height="2" fill="#081810"/><rect x="2" y="3" width="3" height="1" fill="#39ff88"/></svg>';
const R95_SPEAKER_SVG =
  '<svg width="13" height="13" viewBox="0 0 8 8" aria-hidden="true"><rect x="1" y="3" width="2" height="2" fill="#111"/><rect x="3" y="2" width="2" height="4" fill="#111"/><rect x="6" y="2" width="1" height="4" fill="#000080"/></svg>';

const R95_EQ_BARS =
  '<i style="height:40%"></i><i style="height:76%"></i><i style="height:58%"></i><i style="height:92%"></i><i style="height:64%"></i><i style="height:82%"></i><i style="height:48%"></i><i style="height:96%"></i><i style="height:70%"></i><i style="height:52%"></i><i style="height:84%"></i><i style="height:62%"></i><i style="height:44%"></i><i style="height:72%"></i>';

const RETRO_DEMO_ZH = `<div class="style-retro-demo retro-thumb">
  <div class="r95-workspace">
    <aside class="r95-icons">
      <div class="r95-icon is-selected">${R95_RADIO_ICON}<span>My Radio</span></div>
      <div class="r95-icon">${R95_NOTE_ICON}<span>Notes.txt</span></div>
    </aside>
    <section class="r95-raised r95-win">
      <header class="r95-titlebar">
        <span class="r95-title-left">${R95_MINI_RADIO} Radio_95.exe — 正在播放</span>
        <span class="r95-controls"><i>_</i><i>□</i><i>×</i></span>
      </header>
      <div class="r95-menubar">
        <span><u>F</u>ile</span>
        <span><u>C</u>hannels</span>
        <span><u>V</u>iew</span>
        <span><u>H</u>elp</span>
      </div>
      <div class="r95-body">
        <div class="r95-lcd">
          <div class="r95-lcd-top">
            <span>FM-95 · 深夜合成器</span>
            <small>02:14 / 03:48</small>
          </div>
          <div class="r95-eq">${R95_EQ_BARS}</div>
          <div class="r95-lcd-bar"><i></i></div>
        </div>
        <div class="r95-transport">
          <span class="r95-btn">|◀</span>
          <span class="r95-btn is-pressed">▶ 播放中</span>
          <span class="r95-btn">■</span>
          <span class="r95-btn">▶|</span>
          <span class="r95-vol"><span>VOL</span><span class="r95-vol-track"><i></i></span></span>
        </div>
      </div>
      <footer class="r95-statusbar">
        <span>Stereo · 128 kbps</span>
        <span>CH 04</span>
      </footer>
    </section>
  </div>
  <footer class="r95-taskbar">
    <span class="r95-start">${R95_FLAG_SVG} Start</span>
    <span class="r95-task-tab is-active">${R95_MINI_RADIO} Radio_95.exe</span>
    <span class="r95-tray">${R95_SPEAKER_SVG} 22:45</span>
  </footer>
</div>`;

const RETRO_DEMO_EN = `<div class="style-retro-demo retro-thumb">
  <div class="r95-workspace">
    <aside class="r95-icons">
      <div class="r95-icon is-selected">${R95_RADIO_ICON}<span>My Radio</span></div>
      <div class="r95-icon">${R95_NOTE_ICON}<span>Notes.txt</span></div>
    </aside>
    <section class="r95-raised r95-win">
      <header class="r95-titlebar">
        <span class="r95-title-left">${R95_MINI_RADIO} Radio_95.exe — Playing</span>
        <span class="r95-controls"><i>_</i><i>□</i><i>×</i></span>
      </header>
      <div class="r95-menubar">
        <span><u>F</u>ile</span>
        <span><u>C</u>hannels</span>
        <span><u>V</u>iew</span>
        <span><u>H</u>elp</span>
      </div>
      <div class="r95-body">
        <div class="r95-lcd">
          <div class="r95-lcd-top">
            <span>FM-95 · LATE NIGHT SYNTH</span>
            <small>02:14 / 03:48</small>
          </div>
          <div class="r95-eq">${R95_EQ_BARS}</div>
          <div class="r95-lcd-bar"><i></i></div>
        </div>
        <div class="r95-transport">
          <span class="r95-btn">|◀</span>
          <span class="r95-btn is-pressed">▶ Playing</span>
          <span class="r95-btn">■</span>
          <span class="r95-btn">▶|</span>
          <span class="r95-vol"><span>VOL</span><span class="r95-vol-track"><i></i></span></span>
        </div>
      </div>
      <footer class="r95-statusbar">
        <span>Stereo · 128 kbps</span>
        <span>CH 04</span>
      </footer>
    </section>
  </div>
  <footer class="r95-taskbar">
    <span class="r95-start">${R95_FLAG_SVG} Start</span>
    <span class="r95-task-tab is-active">${R95_MINI_RADIO} Radio_95.exe</span>
    <span class="r95-tray">${R95_SPEAKER_SVG} 22:45</span>
  </footer>
</div>`;

const RETRO_DETAIL_ZH = `<div class="style-retro-demo retro-desktop">
  <div class="r95-workspace">
    <aside class="r95-icons">
      <div class="r95-icon">${R95_PC_ICON}<span>My PC</span></div>
      <div class="r95-icon is-selected">${R95_RADIO_ICON}<span>My Radio</span></div>
      <div class="r95-icon">${R95_NOTE_ICON}<span>Notes.txt</span></div>
    </aside>
    <section class="r95-raised r95-win">
      <header class="r95-titlebar">
        <span class="r95-title-left">${R95_MINI_RADIO} Radio_95.exe — FM-95 复古电台</span>
        <span class="r95-controls"><i>_</i><i>□</i><i>×</i></span>
      </header>
      <div class="r95-menubar">
        <span><u>F</u>ile</span>
        <span><u>C</u>hannels</span>
        <span><u>E</u>qualizer</span>
        <span><u>H</u>elp</span>
      </div>
      <div class="r95-body">
        <div class="r95-lcd">
          <div class="r95-lcd-top">
            <span>04. Neon Harbor — 深夜合成器</span>
            <small>02:14 / 03:48</small>
          </div>
          <div class="r95-eq">${R95_EQ_BARS}</div>
          <div class="r95-lcd-bar"><i></i></div>
        </div>
        <div class="r95-transport">
          <span class="r95-btn">|◀</span>
          <span class="r95-btn is-pressed">▶ 播放中</span>
          <span class="r95-btn">■ 停止</span>
          <span class="r95-btn">▶|</span>
          <span class="r95-vol"><span>VOL</span><span class="r95-vol-track"><i></i></span></span>
        </div>
        <div class="r95-recessed r95-playlist">
          <div><span>01. Rainy Modem (1996)</span><span>03:12</span></div>
          <div><span>02. Dial-Up Sunset</span><span>03:24</span></div>
          <div class="on"><span>▶ 04. Neon Harbor</span><span>03:48</span></div>
          <div><span>05. Cassette Loop</span><span>02:56</span></div>
          <div><span>06. CRT Glow</span><span>04:05</span></div>
        </div>
      </div>
      <footer class="r95-statusbar">
        <span>Stereo · 128 kbps · 44 kHz</span>
        <span>Signal: OK</span>
      </footer>
    </section>
    <section class="r95-raised r95-win r95-note-win">
      <header class="r95-titlebar is-inactive">
        <span class="r95-title-left">Notes.txt — Notepad</span>
        <span class="r95-controls"><i>_</i><i>×</i></span>
      </header>
      <div class="r95-menubar">
        <span><u>F</u>ile</span>
        <span><u>E</u>dit</span>
      </div>
      <div class="r95-body">
        <div class="r95-recessed r95-note-body">
          <b>今晚节目单 · 12.04</b>
          22:00 合成器午夜场<br/>
          23:00 磁带环境音<br/>
          00:00 独立播客重播<br/>
          <br/>
          投稿: fm95@retro.fm
        </div>
      </div>
    </section>
  </div>
  <footer class="r95-taskbar">
    <span class="r95-start">${R95_FLAG_SVG} Start</span>
    <span class="r95-task-tab is-active">${R95_MINI_RADIO} Radio_95.exe</span>
    <span class="r95-task-tab">Notes.txt</span>
    <span class="r95-tray">${R95_SPEAKER_SVG} 22:45</span>
  </footer>
</div>`;

const RETRO_DETAIL_EN = `<div class="style-retro-demo retro-desktop">
  <div class="r95-workspace">
    <aside class="r95-icons">
      <div class="r95-icon">${R95_PC_ICON}<span>My PC</span></div>
      <div class="r95-icon is-selected">${R95_RADIO_ICON}<span>My Radio</span></div>
      <div class="r95-icon">${R95_NOTE_ICON}<span>Notes.txt</span></div>
    </aside>
    <section class="r95-raised r95-win">
      <header class="r95-titlebar">
        <span class="r95-title-left">${R95_MINI_RADIO} Radio_95.exe — FM-95</span>
        <span class="r95-controls"><i>_</i><i>□</i><i>×</i></span>
      </header>
      <div class="r95-menubar">
        <span><u>F</u>ile</span>
        <span><u>C</u>hannels</span>
        <span><u>E</u>qualizer</span>
        <span><u>H</u>elp</span>
      </div>
      <div class="r95-body">
        <div class="r95-lcd">
          <div class="r95-lcd-top">
            <span>04. Neon Harbor — Midnight Tape</span>
            <small>02:14 / 03:48</small>
          </div>
          <div class="r95-eq">${R95_EQ_BARS}</div>
          <div class="r95-lcd-bar"><i></i></div>
        </div>
        <div class="r95-transport">
          <span class="r95-btn">|◀</span>
          <span class="r95-btn is-pressed">▶ Playing</span>
          <span class="r95-btn">■ Stop</span>
          <span class="r95-btn">▶|</span>
          <span class="r95-vol"><span>VOL</span><span class="r95-vol-track"><i></i></span></span>
        </div>
        <div class="r95-recessed r95-playlist">
          <div><span>01. Rainy Modem (1996)</span><span>03:12</span></div>
          <div><span>02. Dial-Up Sunset</span><span>03:24</span></div>
          <div class="on"><span>▶ 04. Neon Harbor</span><span>03:48</span></div>
          <div><span>05. Cassette Loop</span><span>02:56</span></div>
          <div><span>06. CRT Glow</span><span>04:05</span></div>
        </div>
      </div>
      <footer class="r95-statusbar">
        <span>Stereo · 128 kbps · 44 kHz</span>
        <span>Signal: OK</span>
      </footer>
    </section>
    <section class="r95-raised r95-win r95-note-win">
      <header class="r95-titlebar is-inactive">
        <span class="r95-title-left">Notes.txt — Notepad</span>
        <span class="r95-controls"><i>_</i><i>×</i></span>
      </header>
      <div class="r95-menubar">
        <span><u>F</u>ile</span>
        <span><u>E</u>dit</span>
      </div>
      <div class="r95-body">
        <div class="r95-recessed r95-note-body">
          <b>TONIGHT · DEC 04</b>
          22:00 Synthwave Hour<br/>
          23:00 Ambient Tapes<br/>
          00:00 Indie Replay<br/>
          <br/>
          Mail: fm95@retro.fm
        </div>
      </div>
    </section>
  </div>
  <footer class="r95-taskbar">
    <span class="r95-start">${R95_FLAG_SVG} Start</span>
    <span class="r95-task-tab is-active">${R95_MINI_RADIO} Radio_95.exe</span>
    <span class="r95-task-tab">Notes.txt</span>
    <span class="r95-tray">${R95_SPEAKER_SVG} 22:45</span>
  </footer>
</div>`;

const SCENE_UI_ZH = [
  `<div style="max-width:560px;margin:0 auto;background:#008080;padding:12px 14px 0;color:#111">
    <div style="background:#c0c0c0;border-top:2px solid #fff;border-left:2px solid #fff;border-right:2px solid #404040;border-bottom:2px solid #404040;margin-bottom:10px">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:4px 7px;background:linear-gradient(90deg,#000080,#1084d0);color:#fff;font-size:12px;font-weight:700"><span>FM-95 复古网络电台</span><span>_ □ ×</span></div>
      <div style="padding:10px;display:flex;align-items:center;gap:10px">
        <div style="flex:1;background:#081810;color:#39ff88;padding:8px 10px;border:2px inset #808080;font-family:ui-monospace,monospace;font-size:12px">▶ 04. Neon Harbor · 02:14</div>
        <span style="padding:6px 12px;background:#b6b6b6;border-top:2px solid #404040;border-left:2px solid #404040;border-right:2px solid #fff;border-bottom:2px solid #fff;font-size:12px;font-weight:700">暂停</span>
      </div>
    </div>
    <div style="margin:0 -14px;padding:4px 8px;background:#c0c0c0;border-top:2px solid #fff;display:flex;align-items:center;gap:8px;font-size:12px;font-weight:700">
      <span style="padding:2px 8px;border-top:2px solid #fff;border-left:2px solid #fff;border-right:2px solid #404040;border-bottom:2px solid #404040">Start</span>
      <span style="padding:2px 8px;background:#dfdfdf;border-top:1px solid #404040;border-left:1px solid #404040;border-right:1px solid #fff;border-bottom:1px solid #fff">FM-95</span>
      <span style="margin-left:auto">22:45</span>
    </div>
  </div>`,
  `<div style="max-width:560px;margin:0 auto;background:#c0c0c0;border-top:2px solid #fff;border-left:2px solid #fff;border-right:2px solid #404040;border-bottom:2px solid #404040;color:#111">
    <div style="display:flex;justify-content:space-between;padding:4px 8px;background:linear-gradient(90deg,#000080,#1084d0);color:#fff;font-size:12px;font-weight:700"><span>C:\\Portfolio_98</span><span>_ □ ×</span></div>
    <div style="padding:4px 10px;border-bottom:1px solid #808080;font-size:12px">文件　查看　收藏</div>
    <div style="margin:8px;background:#fff;border-top:2px solid #404040;border-left:2px solid #404040;border-right:2px solid #fff;border-bottom:2px solid #fff;padding:12px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;text-align:center;font-size:12px">
      <div><b style="display:block;color:#000080">📁 海报设计</b><span style="color:#555">14 项</span></div>
      <div><b style="display:block;color:#000080">📁 独立工具</b><span style="color:#555">6 项</span></div>
      <div><b style="display:block;color:#000080">📄 Resume.txt</b><span style="color:#555">12 KB</span></div>
    </div>
  </div>`,
  `<div style="max-width:520px;margin:0 auto;background:#c0c0c0;border-top:2px solid #fff;border-left:2px solid #fff;border-right:2px solid #404040;border-bottom:2px solid #404040;color:#111">
    <div style="display:flex;justify-content:space-between;padding:4px 8px;background:linear-gradient(90deg,#000080,#1084d0);color:#fff;font-size:12px;font-weight:700"><span>Journal_2026.txt — Notepad</span><span>×</span></div>
    <div style="margin:8px;background:#fff;border-top:2px solid #404040;border-left:2px solid #404040;border-right:2px solid #fff;border-bottom:2px solid #fff;padding:10px 12px;font-family:ui-monospace,monospace;font-size:12px;line-height:1.6">
      <b>2026-12-04 周五</b><br/>
      把博客换成了纯文本记事本窗口，首屏加载不到 30 KB，手机端按单列窗口顺排。
    </div>
    <div style="padding:3px 10px 5px;font-size:11px;color:#333;display:flex;justify-content:space-between"><span>Ln 3, Col 18</span><span>UTF-8</span></div>
  </div>`,
  `<div style="max-width:440px;margin:0 auto;background:#c0c0c0;border-top:2px solid #fff;border-left:2px solid #fff;border-right:2px solid #404040;border-bottom:2px solid #404040;color:#111">
    <div style="display:flex;justify-content:space-between;padding:4px 8px;background:linear-gradient(90deg,#000080,#1084d0);color:#fff;font-size:12px;font-weight:700"><span>System Notice</span><span>×</span></div>
    <div style="padding:14px 16px;display:flex;gap:12px;align-items:center">
      <span style="width:28px;height:28px;flex:none;background:#ffcc00;border:2px solid #111;display:inline-flex;align-items:center;justify-content:center;font-weight:900;font-size:16px">!</span>
      <div style="font-size:12px;line-height:1.5">新单曲《午夜电波》已发布，是否立即载入磁带播放器？</div>
    </div>
    <div style="display:flex;justify-content:flex-end;gap:8px;padding:0 14px 12px">
      <span style="padding:5px 16px;background:#c0c0c0;border-top:2px solid #fff;border-left:2px solid #fff;border-right:2px solid #404040;border-bottom:2px solid #404040;font-size:12px;font-weight:700">确定</span>
      <span style="padding:5px 14px;background:#c0c0c0;border-top:2px solid #fff;border-left:2px solid #fff;border-right:2px solid #404040;border-bottom:2px solid #404040;font-size:12px">取消</span>
    </div>
  </div>`,
];

const SCENE_UI_EN = [
  `<div style="max-width:560px;margin:0 auto;background:#008080;padding:12px 14px 0;color:#111">
    <div style="background:#c0c0c0;border-top:2px solid #fff;border-left:2px solid #fff;border-right:2px solid #404040;border-bottom:2px solid #404040;margin-bottom:10px">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:4px 7px;background:linear-gradient(90deg,#000080,#1084d0);color:#fff;font-size:12px;font-weight:700"><span>FM-95 Retro Web Radio</span><span>_ □ ×</span></div>
      <div style="padding:10px;display:flex;align-items:center;gap:10px">
        <div style="flex:1;background:#081810;color:#39ff88;padding:8px 10px;border:2px inset #808080;font-family:ui-monospace,monospace;font-size:12px">▶ 04. Neon Harbor · 02:14</div>
        <span style="padding:6px 12px;background:#b6b6b6;border-top:2px solid #404040;border-left:2px solid #404040;border-right:2px solid #fff;border-bottom:2px solid #fff;font-size:12px;font-weight:700">Pause</span>
      </div>
    </div>
    <div style="margin:0 -14px;padding:4px 8px;background:#c0c0c0;border-top:2px solid #fff;display:flex;align-items:center;gap:8px;font-size:12px;font-weight:700">
      <span style="padding:2px 8px;border-top:2px solid #fff;border-left:2px solid #fff;border-right:2px solid #404040;border-bottom:2px solid #404040">Start</span>
      <span style="padding:2px 8px;background:#dfdfdf;border-top:1px solid #404040;border-left:1px solid #404040;border-right:1px solid #fff;border-bottom:1px solid #fff">FM-95</span>
      <span style="margin-left:auto">22:45</span>
    </div>
  </div>`,
  `<div style="max-width:560px;margin:0 auto;background:#c0c0c0;border-top:2px solid #fff;border-left:2px solid #fff;border-right:2px solid #404040;border-bottom:2px solid #404040;color:#111">
    <div style="display:flex;justify-content:space-between;padding:4px 8px;background:linear-gradient(90deg,#000080,#1084d0);color:#fff;font-size:12px;font-weight:700"><span>C:\\Portfolio_98</span><span>_ □ ×</span></div>
    <div style="padding:4px 10px;border-bottom:1px solid #808080;font-size:12px">File　View　Favorites</div>
    <div style="margin:8px;background:#fff;border-top:2px solid #404040;border-left:2px solid #404040;border-right:2px solid #fff;border-bottom:2px solid #fff;padding:12px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;text-align:center;font-size:12px">
      <div><b style="display:block;color:#000080">📁 Posters</b><span style="color:#555">14 items</span></div>
      <div><b style="display:block;color:#000080">📁 Indie Apps</b><span style="color:#555">6 items</span></div>
      <div><b style="display:block;color:#000080">📄 Resume.txt</b><span style="color:#555">12 KB</span></div>
    </div>
  </div>`,
  `<div style="max-width:520px;margin:0 auto;background:#c0c0c0;border-top:2px solid #fff;border-left:2px solid #fff;border-right:2px solid #404040;border-bottom:2px solid #404040;color:#111">
    <div style="display:flex;justify-content:space-between;padding:4px 8px;background:linear-gradient(90deg,#000080,#1084d0);color:#fff;font-size:12px;font-weight:700"><span>Journal_2026.txt — Notepad</span><span>×</span></div>
    <div style="margin:8px;background:#fff;border-top:2px solid #404040;border-left:2px solid #404040;border-right:2px solid #fff;border-bottom:2px solid #fff;padding:10px 12px;font-family:ui-monospace,monospace;font-size:12px;line-height:1.6">
      <b>2026-12-04 Fri</b><br/>
      Switched my blog to a plain notepad window: under 30 KB total and stacks cleanly on phones.
    </div>
    <div style="padding:3px 10px 5px;font-size:11px;color:#333;display:flex;justify-content:space-between"><span>Ln 3, Col 18</span><span>UTF-8</span></div>
  </div>`,
  `<div style="max-width:440px;margin:0 auto;background:#c0c0c0;border-top:2px solid #fff;border-left:2px solid #fff;border-right:2px solid #404040;border-bottom:2px solid #404040;color:#111">
    <div style="display:flex;justify-content:space-between;padding:4px 8px;background:linear-gradient(90deg,#000080,#1084d0);color:#fff;font-size:12px;font-weight:700"><span>System Notice</span><span>×</span></div>
    <div style="padding:14px 16px;display:flex;gap:12px;align-items:center">
      <span style="width:28px;height:28px;flex:none;background:#ffcc00;border:2px solid #111;display:inline-flex;align-items:center;justify-content:center;font-weight:900;font-size:16px">!</span>
      <div style="font-size:12px;line-height:1.5">New single "Midnight Signal" is out. Load it in the tape player now?</div>
    </div>
    <div style="display:flex;justify-content:flex-end;gap:8px;padding:0 14px 12px">
      <span style="padding:5px 16px;background:#c0c0c0;border-top:2px solid #fff;border-left:2px solid #fff;border-right:2px solid #404040;border-bottom:2px solid #404040;font-size:12px;font-weight:700">OK</span>
      <span style="padding:5px 14px;background:#c0c0c0;border-top:2px solid #fff;border-left:2px solid #fff;border-right:2px solid #404040;border-bottom:2px solid #404040;font-size:12px">Cancel</span>
    </div>
  </div>`,
];

export default defineTerm({
  id: "style-retro-os",
  name: "Retro OS",
  cn: "复古桌面风",
  cat: "设计风格",
  quote: "想做成老式 Windows 95 或早期苹果电脑桌面那种网站，灰色立体斜角窗口、深蓝标题栏和老按钮。",
  tagline:
    "复古桌面风是一种借用早期图形操作系统窗口标题栏、凹凸斜面边框与菜单栏隐喻的网页视觉风格。",
  desc: "常见于独立创作者作品集、复古网络电台和创意互动页，靠实色标题栏、系统灰面板和“上左亮、下右暗”的双线斜面让人瞬间认出 1980–90 年代的桌面软件体验。在手机窄屏上如果强行照搬可拖拽重叠的多窗口，窗口会互相遮挡且控件难以点击，必须收敛成纵向单列窗口。",
  aliases: ["Win95 风", "复古系统风", "经典桌面风", "Classic Desktop", "Retro GUI"],
  prerequisites: ["responsive-design", "border-radius", "visual-hierarchy"],
  references: [
    {
      title: "NN/g：拟物化与界面隐喻",
      title_en: "NN/g: Skeuomorphism",
      source: "NN/g",
      url: "https://www.nngroup.com/articles/skeuomorphism/",
    },
    {
      title: "W3C WAI-ARIA：常见组件交互模式指南",
      title_en: "W3C WAI-ARIA Authoring Practices Guide",
      source: "W3C",
      url: "https://www.w3.org/WAI/ARIA/apg/",
    },
    {
      title: "MDN：响应式网页设计",
      title_en: "MDN: Responsive Design",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design",
    },
  ],
  distinctions: [
    {
      targetId: "style-skeuomorphism",
      label: "拟物化",
      text: "{c:style-skeuomorphism} 模仿现实世界里的皮革、纸张、金属旋钮等物理材质；{c:style-retro-os} 模仿的是早期电脑操作系统的软件窗口、菜单栏与凹凸斜面控件骨架。",
    },
    {
      targetId: "style-brutalism",
      label: "新粗野",
      text: "{c:style-brutalism} 用粗黑描边、硬阴影和高饱和撞色制造直接冲击；{c:style-retro-os} 用系统灰、实色标题栏和对称斜面高光重建怀旧桌面软件的秩序感。",
    },
  ],
  demo: RETRO_DEMO_ZH,
  demoDetail: RETRO_DETAIL_ZH,
  principles: [
    {
      t: "<b>用双线凹凸斜面替代模糊阴影</b>：凸起窗口与按钮上左亮、下右暗，凹槽与按下态直接反转光影",
      m: "style-retro-bevel",
    },
    {
      t: "<b>深蓝渐变标题栏、菜单栏与状态栏搭出软件骨架</b>：搭配系统灰 `#C0C0C0` 与 `0px` 直角瞬间立住年代感",
      m: "style-retro-titlebar",
    },
    {
      t: "<b>底部任务栏与 Start 入口收束完整桌面氛围</b>：活动窗口凹陷高亮、右下角系统托盘显示时间",
      m: "style-retro-taskbar",
    },
    {
      t: "<b>青绿桌面底与快捷图标提供空间层次</b>：图标数量克制在 2–4 个，避免满屏杂乱",
      m: "style-retro-desktop",
    },
    {
      t: "<b>手机端收敛为纵向单列窗口并守住现代可用性</b>：不照搬重叠拖拽窗、不照搬 10px 极小字与假关闭按钮",
      m: "style-retro-mobile",
    },
  ],
  use: [
    {
      t: "复古网络电台、独立播客与音乐试听站",
      m: "style-retro-use-radio",
    },
    {
      t: "独立创作者的文件夹式个人作品集",
      m: "style-retro-use-portfolio",
    },
    {
      t: "记事本风格的轻量技术博客与更新日志",
      m: "style-retro-use-blog",
    },
    {
      t: "90 年代主题快闪活动与创意互动专题页",
      m: "style-retro-use-campaign",
    },
  ],
  dont: [
    {
      t: "在手机窄屏上强行照搬可拖拽重叠的多窗口遮挡按钮",
      m: "style-retro-dont-overlap",
      bad: true,
    },
    {
      t: "为了追求还原而照搬 10px 极小字号并去掉键盘焦点框",
      m: "style-retro-dont-tiny",
      bad: true,
    },
    {
      t: "放上看起来可点击却毫无反应的假关闭按钮误导用户",
      m: "style-retro-dont-fake",
      bad: true,
    },
    {
      t: "把 Win95 斜面窗口与现代大圆角、柔和模糊阴影硬凑在一起",
      m: "style-retro-dont-blur",
      bad: true,
    },
  ],
  history: [
    {
      year: "1984",
      title: "Classic Mac 确立桌面隐喻",
      desc: "Macintosh 将窗口、菜单栏、文件夹和废纸篓带入大众视野，奠定了图形界面的核心符号。",
      year_en: "1984",
      title_en: "Classic Mac establishes the desktop metaphor",
      desc_en:
        "Macintosh popularized windows, menu bars, folders, and icons, defining the shared language of personal computing.",
    },
    {
      year: "1995",
      title: "Windows 95 普及 3D 斜面与 Start 任务栏",
      desc: "系统灰双线凹凸斜面、深蓝标题栏、青绿桌面与底部 Start 任务栏成为全球最具辨识度的经典桌面外观。",
      year_en: "1995",
      title_en: "Windows 95 codifies 3D bevels and the Start taskbar",
      desc_en:
        "System-gray beveled chrome, navy title bars, teal wallpaper, and the Start taskbar became an unmistakable visual icon.",
    },
    {
      year: "2018–至今",
      title: "创意网页以怀旧外壳结合现代响应式交互",
      desc: "独立开发者与音乐厂牌把复古桌面骨架搬进浏览器，同时保留无障碍焦点、清晰字号与移动端单列排版。",
      year_en: "2018–present",
      title_en: "Creative web blends vintage chrome with modern UX",
      desc_en:
        "Indie studios and web radio stations pair 90s desktop framing with accessible focus rings, readable type, and responsive stacking.",
    },
  ],
  anatomy: {
    demo:
      '<span class="style-exp-anat"><span class="ap" data-ap="bevel-up"><span class="style-retro-chip"><i style="background:#c0c0c0;border-top:2px solid #fff;border-left:2px solid #fff;border-right:2px solid #404040;border-bottom:2px solid #404040"></i>凸起斜面</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="bevel-down"><span class="style-retro-chip"><i style="background:#b6b6b6;border-top:2px solid #404040;border-left:2px solid #404040;border-right:2px solid #fff;border-bottom:2px solid #fff"></i>凹陷反转</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="titlebar"><span class="style-retro-chip"><i style="background:linear-gradient(90deg,#000080,#1084d0)"></i>深蓝标题栏</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="chrome"><span class="style-retro-chip"><i style="background:linear-gradient(135deg,#008080 50%,#c0c0c0 50%)"></i>青绿底+系统灰</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="taskbar"><span class="style-retro-chip"><i style="display:inline-flex;align-items:center;justify-content:center;background:#c0c0c0">' +
      R95_FLAG_SVG +
      "</i>Start 任务栏</span></span></span>",
    demo_en:
      '<span class="style-exp-anat"><span class="ap" data-ap="bevel-up"><span class="style-retro-chip"><i style="background:#c0c0c0;border-top:2px solid #fff;border-left:2px solid #fff;border-right:2px solid #404040;border-bottom:2px solid #404040"></i>Raised bevel</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="bevel-down"><span class="style-retro-chip"><i style="background:#b6b6b6;border-top:2px solid #404040;border-left:2px solid #404040;border-right:2px solid #fff;border-bottom:2px solid #fff"></i>Recessed invert</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="titlebar"><span class="style-retro-chip"><i style="background:linear-gradient(90deg,#000080,#1084d0)"></i>Navy titlebar</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="chrome"><span class="style-retro-chip"><i style="background:linear-gradient(135deg,#008080 50%,#c0c0c0 50%)"></i>Teal + gray</span></span><span class="style-exp-plus">+</span><span class="ap" data-ap="taskbar"><span class="style-retro-chip"><i style="display:inline-flex;align-items:center;justify-content:center;background:#c0c0c0">' +
      R95_FLAG_SVG +
      "</i>Start taskbar</span></span></span>",
    parts: [
      {
        key: "bevel-up",
        cn: "凸起双线斜面",
        en: "Raised 3D Bevel",
        desc: "上左纯白、下右深灰黑的 2px 边框让窗口和按钮不靠模糊投影即可立起",
        desc_en:
          "White top-left and dark bottom-right 2px borders lift windows and buttons with zero blur",
      },
      {
        key: "bevel-down",
        cn: "凹陷与按下反转",
        en: "Recessed / Pressed Bevel",
        desc: "内容凹槽和按钮按下时反转边框明暗，直接给出清晰触感反馈",
        desc_en:
          "Inverting dark to top-left and white to bottom-right forms recessed fields and pressed buttons",
      },
      {
        key: "titlebar",
        cn: "深蓝渐变标题栏",
        en: "Active Title Bar",
        desc: "深蓝到钴蓝渐变承载程序名与 `_ □ ×` 控件，非活动窗口退成中灰",
        desc_en:
          "A navy-to-cerulean gradient anchors the active window title and controls, while inactive panes turn neutral gray",
      },
      {
        key: "chrome",
        cn: "青绿桌面与系统灰",
        en: "Teal Backdrop & System Gray",
        desc: "`#008080` 经典桌面色配 `#C0C0C0` 窗体灰，辅以 2–3 个像素快捷图标",
        desc_en:
          "Classic #008080 teal wallpaper paired with #C0C0C0 window chrome and a few pixel desktop shortcuts",
      },
      {
        key: "taskbar",
        cn: "底部 Start 任务栏",
        en: "Start Taskbar & Tray",
        desc: "左侧 Start 按钮、中间活动窗口凹陷标签、右侧时钟托盘构成完整桌面闭环",
        desc_en:
          "The Start button, depressed active task tab, and system tray clock complete the desktop shell",
      },
    ],
  },
  scenes: ["复古网络电台桌面", "文件夹式作品集", "记事本个人博客", "经典系统提示弹窗"],
  sceneUI: SCENE_UI_ZH,
  sceneUI_en: SCENE_UI_EN,
  prompt:
    "把独立播客主页做成复古桌面风：用青绿或经典桌面底色，内容放进系统灰斜面窗口，配深色实色标题栏、菜单栏和状态栏；按钮默认“上左白、下右暗”凸起，按下时反转成“上左暗、下右白”凹陷，不使用模糊阴影。手机宽度下自动改成单列纵向窗口并保证按钮高度至少 44px，不要重叠遮挡。改完后分别在桌面和手机宽度验收。",
  prompt_en:
    "Style the indie podcast homepage in Retro OS: place content inside system-gray beveled windows with solid dark title bars, menu strips, and status bars over a classic teal desktop backdrop. Give buttons raised light-top / dark-bottom bevels that invert to recessed when pressed, with zero blur shadows. On mobile widths, stack windows into a single vertical column with at least 44px tap targets and no overlapping panes. Verify both desktop and phone layouts afterward.",
  lessonPractice: {
    title:
      "你让 AI 把独立播客官网做成复古桌面风，桌面端有三个可拖拽重叠窗口，但在手机上互相遮挡、关闭按钮根本点不到。该怎么调整？",
    options: [
      {
        id: "stack-windows-mobile",
        label: "手机端改为单列纵向排列的窗口区块，保留标题栏和斜面边框并放大按钮触控区",
        feedback:
          "对。纵向顺排窗口既保住了复古桌面风的视觉识别，又解决了窄屏遮挡与触控目标过小的可用性问题。",
        correct: true,
      },
      {
        id: "scale-down-desktop",
        label: "把桌面端三个重叠窗口按屏幕宽度等比例缩小，完整保留手机上的自由拖拽叠放效果",
        feedback:
          "等比例缩小会让标题栏按钮和正文小到无法阅读和点击，手指拖拽重叠窗口在窄屏上也极易误触。",
        correct: false,
      },
      {
        id: "drop-retro-on-mobile",
        label: "在手机端去掉全部标题栏、系统灰面板和斜面边框，改用无边框纯白卡片加柔化大阴影",
        feedback:
          "这会让移动版彻底失去复古桌面风的品牌识别；移动端需要调整布局方式，而不是放弃整套视觉语言。",
        correct: false,
      },
    ],
    en: {
      title:
        "You asked the AI to style an indie podcast site in Retro OS with three draggable overlapping windows on desktop, and on phones they cover each other with tiny unclickable close buttons. How should you fix it?",
      options: [
        {
          id: "stack-windows-mobile",
          label:
            "Stack the windows vertically in a single column on phones while keeping title bars, bevels, and larger touch buttons",
          feedback:
            "Correct. Stacking windows keeps the Retro OS identity intact while removing overlap and making every control easy to tap on narrow screens.",
          correct: true,
        },
        {
          id: "scale-down-desktop",
          label:
            "Shrink the three overlapping desktop windows proportionally to fit the phone width so dragging still works identically",
          feedback:
            "Scaling desktop windows down makes text and close buttons unreadable and untappable, while dragging overlaps poorly on touch screens.",
          correct: false,
        },
        {
          id: "drop-retro-on-mobile",
          label:
            "Strip out all title bars, gray chrome, and beveled borders on phones in favor of borderless white cards with soft drop shadows",
          feedback:
            "Dropping every classic OS cue breaks visual continuity between desktop and mobile; adapt the layout, not the entire visual identity.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "把独立播客主页做成复古桌面风：用青绿或经典桌面底色，内容放进系统灰斜面窗口，配深色实色标题栏、菜单栏和状态栏；按钮默认“上左白、下右暗”凸起，按下时反转成“上左暗、下右白”凹陷，不使用模糊阴影。手机宽度下自动改成单列纵向窗口并保证按钮高度至少 44px，不要重叠遮挡。改完后分别在桌面和手机宽度验收。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Style the indie podcast homepage in Retro OS: place content inside system-gray beveled windows with solid dark title bars, menu strips, and status bars over a classic teal desktop backdrop. Give buttons raised light-top / dark-bottom bevels that invert to recessed when pressed, with zero blur shadows. On mobile widths, stack windows into a single vertical column with at least 44px tap targets and no overlapping panes. Verify both desktop and phone layouts afterward.",
    },
  },
  en: {
    quote:
      "Make my site look like a classic Windows 95 or early Mac desktop—gray beveled windows, solid blue title bars, and old-school clickable buttons.",
    tagline:
      "A nostalgic visual style that borrows window title bars, 3D beveled borders, and menu strips from classic 1980s–90s desktop operating systems.",
    desc: "Popular for indie creator portfolios, retro web radio stations, and playful microsites, where solid title bars, system-gray chrome, and crisp light-top / dark-bottom bevels evoke early personal computing immediately. Copying overlapping draggable windows onto narrow phones hides content and shrinks controls, so mobile layouts must stack windows cleanly in a single column.",
    demo: RETRO_DEMO_EN,
    demoDetail: RETRO_DETAIL_EN,
    distinctions: [
      {
        targetId: "style-skeuomorphism",
        label: "Skeuomorphism",
        text: "{c:style-skeuomorphism} imitates real-world physical materials such as leather, paper, and brushed metal knobs; {c:style-retro-os} recreates the software window chrome, menus, and beveled buttons of early desktop operating systems.",
      },
      {
        targetId: "style-brutalism",
        label: "Neo-Brutalism",
        text: "{c:style-brutalism} uses heavy black outlines, hard drop shadows, and bold color clashes for raw impact; {c:style-retro-os} uses system gray, solid title bars, and light/dark bevels to evoke structured vintage software.",
      },
    ],
    principles: [
      {
        t: "Replace blur shadows with crisp light-top / dark-bottom 3D bevels that invert when pressed",
        m: "style-retro-bevel",
      },
      {
        t: "Frame content with gradient title bars, menu strips, and system-gray 0px-radius chrome",
        m: "style-retro-titlebar",
      },
      {
        t: "Anchor the desktop with a Start taskbar, active task tab, and tray clock",
        m: "style-retro-taskbar",
      },
      {
        t: "Use a classic teal backdrop with a handful of crisp pixel shortcut icons",
        m: "style-retro-desktop",
      },
      {
        t: "Stack windows vertically on phones and preserve modern type sizes and focus rings",
        m: "style-retro-mobile",
      },
    ],
    use: [
      {
        t: "Retro web radio stations and indie podcast players",
        m: "style-retro-use-radio",
      },
      {
        t: "Folder-based portfolios for indie creators",
        m: "style-retro-use-portfolio",
      },
      {
        t: "Notepad-inspired lightweight blogs and changelogs",
        m: "style-retro-use-blog",
      },
      {
        t: "1990s-themed campaigns and playful interactive microsites",
        m: "style-retro-use-campaign",
      },
    ],
    dont: [
      {
        t: "Forcing overlapping draggable windows onto narrow mobile viewports",
        m: "style-retro-dont-overlap",
        bad: true,
      },
      {
        t: "Copying 10px unreadable type or removing keyboard focus outlines",
        m: "style-retro-dont-tiny",
        bad: true,
      },
      {
        t: "Placing fake close buttons that look clickable but do nothing",
        m: "style-retro-dont-fake",
        bad: true,
      },
      {
        t: "Mixing beveled Win95 chrome with modern pill radii and soft blur shadows",
        m: "style-retro-dont-blur",
        bad: true,
      },
    ],
    scenes: [
      "Retro web radio desktop",
      "Folder-style portfolio",
      "Notepad personal blog",
      "Classic system notice dialog",
    ],
    sceneUI: SCENE_UI_EN,
    prompt:
      "Style the indie podcast homepage in Retro OS: place content inside system-gray beveled windows with solid dark title bars, menu strips, and status bars over a classic teal desktop backdrop. Give buttons raised light-top / dark-bottom bevels that invert to recessed when pressed, with zero blur shadows. On mobile widths, stack windows into a single vertical column with at least 44px tap targets and no overlapping panes. Verify both desktop and phone layouts afterward.",
  },
});
