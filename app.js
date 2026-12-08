
:root{color-scheme:dark;--bg:#090b10;--cd:#151923;--ln:#29303d;--tx:#f4f2ed;--mu:#9ba3b2;--ac:#d8b77a;--gn:#8fc9aa;--glass:#111722;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px)}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{height:100%;margin:0}
body{background:radial-gradient(ellipse at 50% -20%,#202a3b 0%,var(--bg) 55%);color:var(--tx);font:14px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;display:flex;flex-direction:column;letter-spacing:.01em}
.tab{display:none;flex:1;min-height:0;overflow:auto}.tab.on{display:flex;flex-direction:column}
nav{display:flex;border-top:1px solid #ffffff12;background:#0d1119ed;backdrop-filter:blur(18px);padding-bottom:env(safe-area-inset-bottom,0px);box-shadow:0 -10px 30px #0003}
nav button{flex:1;background:none;border:0;color:var(--mu);padding:10px 0;font:inherit;font-size:12px}
nav button.on{color:var(--ac)}nav i{display:block;font-style:normal;font-size:20px;margin-bottom:2px}nav button{padding:11px 0 9px}
button,select{font:inherit;color:var(--tx);cursor:pointer}
/* CAMERA */
.vf{position:relative;flex:1;min-height:300px;background:#05070b;overflow:hidden;max-width:620px;width:100%;margin:10px auto 0;border:1px solid #ffffff12;border-radius:22px;box-shadow:0 18px 55px #0008;touch-action:none;overscroll-behavior:contain;user-select:none;-webkit-user-select:none}
.vf video,.vf canvas.fx,.vf canvas.demo{transform-origin:0 0;position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .25s}
#ov{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.focus-ring{position:absolute;width:54px;height:54px;border:1.5px solid #f2d69b;border-radius:50%;z-index:4;pointer-events:none;display:none;transform:translate(-50%,-50%);filter:drop-shadow(0 2px 5px #000);animation:focusPulse .75s ease-out}
.focus-ring:before,.focus-ring:after{content:"";position:absolute;background:#f2d69b}
.focus-ring:before{width:1px;height:12px;left:50%;top:-7px}.focus-ring:after{height:1px;width:12px;top:50%;left:-7px}
@keyframes focusPulse{0%{opacity:.4;scale:.78}35%{opacity:1;scale:1.08}100%{opacity:.9;scale:1}}
@media (pointer:fine){.focus-ring{border-radius:10px}}
.top{position:absolute;top:8px;left:10px;right:10px;display:flex;justify-content:space-between;align-items:center;z-index:3}
.pill{background:#111722bd;border:1px solid #ffffff1b;border-radius:20px;padding:7px 12px;font-size:12px;backdrop-filter:blur(14px);box-shadow:0 4px 16px #0004}
.sug{position:absolute;left:50%;top:52px;transform:translateX(-50%);background:#d8b77ae8;color:#17130b;font-weight:700;border-radius:20px;padding:7px 15px;font-size:12px;z-index:3;white-space:nowrap;transition:.2s;box-shadow:0 5px 20px #0005}
.sug.ok{background:#34d399cc}
.sugbtn{position:absolute;left:50%;top:84px;transform:translateX(-50%);display:flex;gap:8px;z-index:3}
.sugbtn button{border:0;border-radius:18px;padding:8px 18px;font-weight:700;font-size:13px;background:#34d399;color:#04210f}
.sugbtn button.no{background:#000a;color:#fff;font-weight:500;backdrop-filter:blur(8px)}
.lens{position:absolute;left:0;right:0;bottom:8px;display:flex;flex-direction:column;align-items:center;gap:8px;z-index:3}
.lens-opts{display:none;gap:8px}.lens.open .lens-opts{display:flex}
.lens .lens-main{width:46px;height:46px;color:var(--ac);border-color:var(--ac);font-weight:700}
.lens button{width:38px;height:38px;border-radius:50%;background:#0009;border:1px solid #fff3;font-size:12px}
.lens button.on{color:var(--ac);border-color:var(--ac);transform:scale(1.12)}
.ctrl{max-width:620px;width:100%;margin:0 auto;background:linear-gradient(180deg,#090b10,#111722);padding:12px 18px 16px;border-radius:0 0 22px 22px}
.modes{display:flex;justify-content:center;gap:20px;color:var(--mu);margin-bottom:8px}
.modes b{font-weight:500;cursor:pointer;padding:2px 0}.modes b.on{color:var(--ac);border-bottom:2px solid var(--ac)}
.shutrow{display:flex;align-items:center;justify-content:space-between}
.thumb{width:50px;height:50px;border-radius:14px;background:#222 center/cover;border:1px solid #ffffff30;box-shadow:0 5px 18px #0005}
.shut{width:72px;height:72px;border-radius:50%;border:2px solid #f4e6c8;background:linear-gradient(145deg,#d8b77a,#f3e1b8);padding:5px;box-shadow:0 0 0 5px #d8b77a22,0 8px 25px #0007}.shut i{display:block;width:100%;height:100%;border-radius:50%;background:#fffaf0}.shut:active i{transform:scale(.88)}
.flip{width:48px;height:48px;border-radius:50%;background:#202735;border:1px solid #ffffff18;display:grid;place-items:center}
.pro{display:none;background:#000;border-top:1px solid var(--ln);padding:8px 14px;max-width:560px;margin:0 auto;width:100%}.pro.on{display:block}
.pro .sl{display:grid;grid-template-columns:62px 1fr 56px;gap:8px;align-items:center;font:11px ui-monospace,monospace;color:var(--mu);margin:3px 0}
.pro .sl output{color:var(--gn);text-align:right}
#hist{width:100%;height:42px;background:#0a0a0c;border:1px solid var(--ln);border-radius:6px;margin-bottom:4px}
input[type=range]{width:100%;accent-color:var(--ac)}
/* GALLERY */
.gh{padding:16px 16px;display:flex;gap:8px;align-items:center;position:sticky;top:0;background:#0b0f17ed;backdrop-filter:blur(16px);z-index:2;border-bottom:1px solid #ffffff10}
.gh h2{margin:0;font-size:21px;flex:1;font-weight:650;letter-spacing:-.03em}
.gb{background:#1a2230;border:1px solid #ffffff16;border-radius:20px;padding:7px 12px;font-size:12px;color:#e9e3d7}
.day{padding:14px 16px 7px;color:var(--ac);font-size:12px;font-weight:650;letter-spacing:.04em}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:5px;padding:0 8px 10px}
.grid div{aspect-ratio:1;background:#222 center/cover;position:relative;cursor:pointer;border-radius:9px;overflow:hidden;box-shadow:0 4px 14px #0004}
.grid span{position:absolute;right:4px;bottom:4px;font-size:10px;background:#0009;border-radius:4px;padding:1px 4px}
.empty{padding:60px 20px;text-align:center;color:var(--mu)}
.viewer{position:fixed;inset:0;background:#050506f5;z-index:20;display:none;flex-direction:column;align-items:center;justify-content:center;padding:18px}
.viewer.on{display:flex}
.viewer img{max-width:100%;max-height:calc(100% - 110px);object-fit:contain}
.viewer .vbar{width:min(100%,560px);display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:14px}
.viewer .vbar .btn{padding:10px 16px}
.viewer .vclose{position:absolute;top:calc(12px + env(safe-area-inset-top,0px));right:14px;border:0;border-radius:50%;width:40px;height:40px;background:#25262b;color:white;font-size:22px}
/* STUDIO */
.st{display:grid;grid-template-columns:minmax(0,1fr) 300px;flex:1;min-height:0}
@media(max-width:780px){.st{grid-template-columns:1fr;grid-template-rows:minmax(220px,40%) minmax(0,1fr)}.pnl{border-left:0;border-top:1px solid #ffffff14;padding:13px 14px 24px}.cv{min-height:220px}.pnl .rw:first-child{position:sticky;top:-13px;z-index:4;background:#151b27ed;padding:7px 0 10px;margin-top:-7px;backdrop-filter:blur(12px)}.pnl .sl{grid-template-columns:76px 1fr 36px;margin:7px 0}.pnl input[type=range]{min-height:26px}.tag{top:10px}}
.cv{position:relative;background:#050506;display:grid;place-items:center;overflow:hidden;min-height:0}
.cv .stk{position:relative;max-width:100%;max-height:100%}
.cv canvas{display:block;max-width:100%;max-height:100%}
#cvO{position:absolute;inset:0;width:100%;height:100%}
.tag{position:absolute;top:8px;background:#000a;border-radius:4px;padding:2px 8px;font-size:11px}
.pnl{background:linear-gradient(180deg,#151b27,#10151e);border-left:1px solid #ffffff12;overflow:auto;padding:16px 15px}
.pnl h4{margin:17px 0 7px;font-size:10px;letter-spacing:.15em;color:var(--ac);text-transform:uppercase}
.pnl .sl{display:grid;grid-template-columns:78px 1fr 34px;gap:6px;align-items:center;font-size:12px;color:#c5c7cf;margin:2px 0}
.pnl .sl output{text-align:right;color:var(--ac);font-size:11px}
.pnl input[type=range]{accent-color:#8ab4ff}
.btn{background:#202838;border:1px solid #ffffff18;border-radius:11px;padding:9px 12px;font-size:12px;color:#eee9df;transition:.18s}.btn.p{background:linear-gradient(135deg,#d8b77a,#f0d8a8);color:#1c170d;border-color:#e6c98f;font-weight:750;box-shadow:0 5px 16px #d8b77a22}
.rw{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}
.pnl input[type=text],.pnl input[type=password],.pnl textarea{width:100%;background:#0b1019;border:1px solid #ffffff1c;border-radius:11px;color:var(--tx);padding:10px;font:inherit;font-size:12px;margin:4px 0}
.note{font-size:11px;color:var(--mu)}
.vf video,.vf canvas.demo{transition:none;transform-origin:0 0;will-change:transform}
.pill.on{background:var(--ac);color:#190a00;font-weight:700}
#bAI{padding:8px 14px}
@media(orientation:landscape) and (max-height:620px){
#t-cam.on{flex-direction:row}.vf{max-width:none;margin:0}
.top{flex-direction:column;align-items:flex-start;right:auto;gap:8px}.sug{top:8px}.sugbtn{top:44px}
.lens{left:auto;right:10px;top:0;bottom:0;flex-direction:row;justify-content:center}.lens-opts{flex-direction:column}
.ctrl{max-width:none;width:150px;margin:0;display:flex;flex-direction:column;justify-content:center;gap:12px;padding:8px}
.modes{flex-direction:column;align-items:center;gap:10px;margin:0}.shutrow{flex-direction:column;gap:14px}
.pro{max-width:230px;margin:0;border-top:0;border-left:1px solid var(--ln);order:2;overflow:auto}
}
/* Studio controls: compact rows; expand only the selected adjustment */
.pnl .sl{grid-template-columns:1fr 42px;gap:7px;padding:6px 8px;background:#0e141e;border:1px solid #ffffff0c;border-radius:9px;margin:5px 0}
.pnl .sl>span{grid-column:1;grid-row:1;font-weight:550}.pnl .sl>output{grid-column:2;grid-row:1}.pnl .sl>input{grid-column:1 / -1;grid-row:2;display:none;margin:2px 0 0}
.pnl .sl.open>input{display:block}.pnl .sl:not(.open)>input{display:none}
/* ===== AI ===== */
.btn:disabled{opacity:.4;cursor:default}
.chips{display:flex;gap:6px;overflow-x:auto;padding:2px 0 6px;scrollbar-width:none}.chips::-webkit-scrollbar{display:none}
.chip{flex:none;border:1px solid #ffffff1c;background:#202838;color:#eee9df;border-radius:16px;padding:6px 12px;font-size:12px}.chip.on{background:var(--ac);color:#1c170d;font-weight:700;border-color:var(--ac)}.chip small{opacity:.6}
.sugbtn{width:max-content;max-width:94%}.sugbtn button{white-space:nowrap}
.scene{position:absolute;left:50%;bottom:54px;transform:translateX(-50%);width:max-content;max-width:92%;display:none;align-items:center;gap:6px;background:#111722d9;border:1px solid #ffffff1b;border-radius:18px;padding:5px 6px 5px 12px;font-size:12px;z-index:3;backdrop-filter:blur(14px);box-shadow:0 4px 16px #0004}
.scene button{border:0;border-radius:14px;padding:5px 10px;font-size:12px;background:#202838;color:#eee9df;flex:none}.scene #sceneGo{background:var(--ac);color:#1c170d;font-weight:700}
.gsearch{padding:10px 14px 0}.gsearch input{width:100%;background:#0b1019;border:1px solid #ffffff1c;border-radius:20px;color:var(--tx);padding:9px 14px;font:inherit;font-size:13px}
#gTags{padding:8px 14px 0}
.grid span.ai{left:4px;top:4px;right:auto;bottom:auto;background:#d8b77aee;color:#1c170d;font-weight:700}
.aiOut{background:#0b1019;border:1px solid #ffffff14;border-radius:12px;padding:10px;font-size:12px;margin:6px 0}
.tags{display:flex;flex-wrap:wrap;gap:5px;margin:6px 0}.tags span{background:#202838;border-radius:12px;padding:2px 9px;font-size:11px;color:var(--ac)}
.aipage{max-width:640px;width:100%;margin:0 auto;padding:16px 14px 28px}
.aipage h2{margin:4px 0 12px;font-size:21px;font-weight:650;letter-spacing:-.03em}
.card{background:linear-gradient(180deg,#151b27,#10151e);border:1px solid #ffffff12;border-radius:16px;padding:14px;margin-bottom:12px}
.card h3{margin:0 0 8px;font-size:11px;letter-spacing:.14em;color:var(--ac);text-transform:uppercase}
.aipage input[type=text],.aipage input[type=password],.aipage textarea,.aipage select{width:100%;background:#0b1019;border:1px solid #ffffff1c;border-radius:11px;color:var(--tx);padding:10px;font:inherit;font-size:13px;margin:4px 0}
.chk{display:flex;gap:8px;align-items:flex-start;font-size:12px;color:#c5c7cf;margin:6px 0}.chk input{margin-top:3px}
.two{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.aipage ul{margin:4px 0;padding-left:18px;list-style:none}.aipage li{font-size:12px;color:#c5c7cf;margin:3px 0;margin-left:-18px}
/* Pro controls */
.pro{max-width:620px;padding:10px 14px 12px;background:linear-gradient(180deg,#080b10,#111722)}
.pro-head{display:flex;justify-content:space-between;align-items:center;font-size:10px;letter-spacing:.13em;color:var(--ac);margin-bottom:8px}
.pro-values{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.pro-param{display:flex;align-items:center;justify-content:space-between;gap:5px;background:#171e29;border:1px solid #ffffff16;border-radius:10px;padding:8px 10px;text-align:left;min-width:0}
.pro-param small{font-size:10px;color:var(--mu)}.pro-param b{font:600 13px ui-monospace,monospace;color:#f0d8a8}
.pro-param.on{border-color:var(--ac);background:#29251d}
.pro-adjust{margin-top:8px;padding:9px 10px;background:#0d131d;border:1px solid #ffffff12;border-radius:12px}
.pro-adjust-title{display:flex;justify-content:space-between;align-items:center;font-size:12px;margin-bottom:4px}.pro-adjust-title output{color:var(--ac);font:600 13px ui-monospace,monospace}
.pro-adjust .sl{display:block;margin:0}.pro-adjust .sl[hidden]{display:none}.pro-adjust .sl input{width:100%;margin:4px 0}.pro-adjust .sl output{display:none}.pro-hint{font-size:10px;color:var(--mu);margin-top:3px}
#hist{height:32px;margin:7px 0 0}
.gal-tools{padding:8px 14px 2px}.gal-filters{display:flex;gap:6px;overflow:auto}.gal-selection{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:12px;color:var(--ac)}
.grid div.selected{outline:2px solid var(--ac);outline-offset:-2px}.grid div .selmark{position:absolute;left:5px;top:5px;background:var(--ac);color:#1c170d;border-radius:50%;width:22px;height:22px;display:grid;place-items:center;font-weight:800}
.viewer .vbar{flex-wrap:wrap;justify-content:center}.viewer .vbar #vInfo{flex:1 0 100%;text-align:center}.viewer .vbar .btn{padding:9px 12px}
@media(max-width:780px){.gh{flex-wrap:wrap}.gh h2{flex:1 0 100%}.gh .gb{flex:1}.pro{padding:8px 10px}.pro-values{grid-template-columns:repeat(3,minmax(0,1fr))}.pro-param{padding:8px}.viewer{padding:14px}.viewer .vbar{gap:5px}}
@media(orientation:landscape) and (max-height:620px){.pro{max-width:250px}.pro-values{grid-template-columns:repeat(2,minmax(0,1fr))}}
/* Camera upgrades: looks, settings, theme */
.look-row{display:flex;gap:6px;overflow-x:auto;padding:3px 0 10px;scrollbar-width:none}
.look-row::-webkit-scrollbar{display:none}
.look-chip{flex:none;border:1px solid #ffffff20;background:#202838;color:#d9dce3;border-radius:18px;padding:6px 11px;font-size:11px}
.look-chip.on{background:var(--ac);color:#1b160c;border-color:var(--ac);font-weight:700}
.settings-overlay{position:fixed;inset:0;z-index:40;background:#000b;display:none;align-items:flex-end;justify-content:center;padding:12px}
.settings-overlay.on{display:flex}
.settings-panel{width:min(100%,560px);max-height:88%;overflow:auto;background:#151b27;border:1px solid #ffffff24;border-radius:20px;padding:16px;box-shadow:0 18px 60px #0009}
.settings-head{display:flex;align-items:center;justify-content:space-between;font-size:17px;margin-bottom:12px}
.settings-panel h4{margin:15px 0 6px;color:var(--ac);font-size:10px;letter-spacing:.14em;text-transform:uppercase}
.setting-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid #ffffff12;font-size:13px}
.setting-row select{max-width:58%;background:#0b1019;border:1px solid #ffffff25;border-radius:9px;padding:8px;color:var(--tx)}
.setting-row input{width:18px;height:18px;accent-color:var(--ac)}
.setting-disabled{font-size:11px;color:#9ba3b2;text-align:right}
.setting-note{font-size:11px;color:#9ba3b2;padding:8px 0;line-height:1.5}
body[data-theme="light"]{--bg:#eef1f5;--cd:#fff;--ln:#d8dee8;--tx:#18202b;--mu:#657184;--glass:#e7ebf2;background:linear-gradient(180deg,#f8fafc,#e9edf3);color:var(--tx)}
body[data-theme="light"] nav{background:#ffffffed;border-color:#d8dee8}
body[data-theme="light"] .ctrl,body[data-theme="light"] .pnl,body[data-theme="light"] .card,body[data-theme="light"] .settings-panel{background:#fff;color:#18202b}
body[data-theme="light"] .gh{background:#ffffffed;border-color:#d8dee8}
body[data-theme="light"] .btn,body[data-theme="light"] .chip,body[data-theme="light"] .look-chip{background:#e8edf4;color:#18202b;border-color:#d5dce7}
body[data-theme="light"] .pro,body[data-theme="light"] .pro-adjust{background:#e9edf3;color:#18202b}
body[data-theme="light"] .pro-param{background:#fff;color:#18202b;border-color:#d5dce7}
body[data-theme="light"] .pro-param.on{background:#f7ecd5;border-color:#b28b45}
body[data-theme="light"] .pnl .sl,body[data-theme="light"] .aipage input,body[data-theme="light"] .aipage textarea,body[data-theme="light"] .aipage select{background:#f2f5f9;color:#18202b;border-color:#d5dce7}
body[data-theme="light"] .settings-panel .setting-row select{background:#f2f5f9;color:#18202b}
@media(max-width:780px){.look-row{padding-bottom:8px}.settings-overlay{padding:0}.settings-panel{border-radius:20px 20px 0 0;max-height:90%;padding-bottom:calc(16px + env(safe-area-inset-bottom,0px))}}
@media(orientation:landscape) and (max-height:620px){.look-row{max-width:620px;margin:auto}}
/* Thanh trên: nút biểu tượng, khung hình; phong cách; zoom */
.top .pill{height:38px;display:grid;place-items:center;padding:0 14px;min-width:38px}
.pill.ico{width:38px;padding:0}.pill svg{width:18px;height:18px}.pill.na{opacity:.4}
.look-btn{display:block;margin:0 auto 10px;background:#202838;border:1px solid #ffffff20;border-radius:18px;padding:6px 14px;font-size:12px;color:#d9dce3}
.look-btn b{color:var(--ac);font-weight:700}
.look-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.look-grid .look-chip{padding:12px 8px;font-size:13px}
body[data-theme="light"] .look-btn{background:#e8edf4;color:#18202b;border-color:#d5dce7}


/* ==========================================
   HASSELBLAD-INSPIRED PRO VIEWFINDER
   Decorative overlay; existing camera controls remain functional.
========================================== */
.vf .hb-camera-ui {
  position:absolute; inset:0; z-index:2; display:none; overflow:hidden;
  color:rgba(245,245,242,.88); pointer-events:none;
  font-family:Arial,Helvetica,sans-serif;
  background:linear-gradient(180deg,rgba(0,0,0,.18),transparent 18%,transparent 78%,rgba(0,0,0,.24));
}
#t-cam:has(.modes [data-m="pro"].on) .vf .hb-camera-ui { display:block; }
/* Fallback: also show when the Pro control panel itself is active. */
#t-cam:has(#pro.on) .vf .hb-camera-ui { display:block; }
.hb-brand {
  position:absolute; top:48px; left:50%; transform:translateX(-50%);
  white-space:nowrap; font-size:clamp(10px,2.4vw,16px);
  font-weight:600; font-style:italic; letter-spacing:.34em;
  text-shadow:0 1px 8px #000; opacity:.88;
}
.hb-grid {
  position:absolute; inset:0; display:grid;
  grid-template-columns:repeat(3,1fr); grid-template-rows:repeat(3,1fr);
}
.hb-grid i { border-right:1px solid rgba(255,255,255,.13); border-bottom:1px solid rgba(255,255,255,.13); }
.hb-grid i:nth-child(3n) { border-right:0; }
.hb-grid i:nth-last-child(-n+3) { border-bottom:0; }
.hb-center-focus {
  position:absolute; left:50%; top:50%; width:82px; height:82px;
  transform:translate(-50%,-50%); display:grid; place-items:center;
  color:rgba(245,245,242,.8); text-shadow:0 1px 6px #000;
}
.hb-center-focus i {
  position:absolute; inset:7px;
  background:
    linear-gradient(currentColor,currentColor) left top/22px 2px no-repeat,
    linear-gradient(currentColor,currentColor) left top/2px 22px no-repeat,
    linear-gradient(currentColor,currentColor) right top/22px 2px no-repeat,
    linear-gradient(currentColor,currentColor) right top/2px 22px no-repeat,
    linear-gradient(currentColor,currentColor) left bottom/22px 2px no-repeat,
    linear-gradient(currentColor,currentColor) left bottom/2px 22px no-repeat,
    linear-gradient(currentColor,currentColor) right bottom/22px 2px no-repeat,
    linear-gradient(currentColor,currentColor) right bottom/2px 22px no-repeat;
}
.hb-center-focus b { font-size:22px; font-weight:400; }
.hb-readouts {
  position:absolute; left:12px; top:24%; display:flex; flex-direction:column;
  align-items:flex-start; gap:clamp(16px,4vh,30px); font-size:10px;
  line-height:1.35; color:rgba(255,255,255,.82); text-shadow:0 1px 5px #000;
}
.hb-readouts span { display:block; }
.hb-readouts b { display:block; font-size:13px; font-weight:500; letter-spacing:.02em; }
.hb-readouts .hb-af {
  border:1px solid rgba(255,255,255,.58); border-radius:4px;
  padding:3px 8px; font-size:11px; letter-spacing:.08em;
}
.hb-bottom-meta {
  position:absolute; left:10px; right:10px; bottom:48px;
  display:flex; align-items:center; justify-content:space-around; gap:5px;
  padding:7px 8px; border:1px solid rgba(255,255,255,.2);
  border-radius:8px; background:rgba(0,0,0,.32);
  backdrop-filter:blur(5px); font-size:clamp(9px,2.1vw,12px);
  letter-spacing:.02em; text-shadow:0 1px 5px #000;
}
.hb-bottom-meta .hb-m { font-size:17px; font-weight:700; }
.hb-bottom-meta .hb-raw {
  border:1px solid rgba(255,255,255,.55); border-radius:3px;
  padding:2px 5px; font-size:9px;
}
@media(max-width:480px) {
  .hb-brand { top:49px; font-size:10px; letter-spacing:.25em; }
  .hb-readouts { left:8px; gap:17px; font-size:9px; }
  .hb-readouts b { font-size:12px; }
  .hb-center-focus { width:70px; height:70px; }
  .hb-bottom-meta { bottom:48px; left:7px; right:7px; padding:6px 4px; }
}
@media(orientation:landscape) and (max-height:620px) {
  .hb-brand { top:46px; }
  .hb-readouts { top:22%; gap:12px; }
  .hb-bottom-meta { bottom:45px; }
}
/* =====================================================
   HASSELBLAD X2D II INSPIRED CAMERA SHELL
   Full redesign for Photo, Portrait, Night and Pro modes.
   Existing camera/AI/gallery/studio logic is preserved.
===================================================== */
#t-cam.on{display:block;overflow:auto;background:#08090b;padding:12px 14px 18px}
.hb-camera-layout{width:min(100%,1180px);margin:0 auto;display:grid;grid-template-columns:minmax(0,1fr) minmax(220px,34%);gap:14px;align-items:stretch}
.hb-camera-left{min-width:0;display:flex;flex-direction:column;gap:10px}
.hb-camera-left .vf{width:100%;max-width:none;min-height:clamp(340px,57vh,680px);margin:0;border:7px solid #55565a;border-radius:24px;background:#050505;box-shadow:0 0 0 2px #858589,0 18px 45px #000b;}
.hb-camera-left .ctrl{width:100%;max-width:none;margin:0;padding:12px 16px 14px;border:1px solid #35363a;border-radius:14px;background:linear-gradient(145deg,#292a2d,#111214 65%);box-shadow:inset 0 1px #ffffff20,0 10px 30px #0008}
.hb-camera-left .pro{width:100%;max-width:none;margin:0;border:1px solid #48494c;border-radius:14px;background:linear-gradient(145deg,#252629,#101113);padding:12px 14px}
.hb-camera-left .pro.on{display:block}
.hb-camera-left .pro:not(.on){display:none}
.hb-camera-left .modes{gap:clamp(12px,3vw,28px);margin:0 0 10px;color:#c4c4c5}
.hb-camera-left .modes b{font-size:13px;letter-spacing:.04em;padding:5px 2px}
.hb-camera-left .modes b.on{color:#f39a39;border-color:#f39a39}
.hb-camera-left .look-btn{background:#191a1c;border:1px solid #55565a;color:#e7e2da;border-radius:22px;padding:7px 16px;letter-spacing:.04em}
.hb-camera-left .look-btn b{color:#f29a3d}
.hb-camera-left .shutrow{max-width:430px;margin:8px auto 0;width:100%}
.hb-camera-left .shut{width:72px;height:72px;border:3px solid #6e421f;background:linear-gradient(145deg,#ffd65a,#f28a12 65%,#9d4a0b);box-shadow:0 0 0 5px #0008,0 5px 18px #000b}
.hb-camera-left .shut i{background:linear-gradient(145deg,#ffc94b,#ef8610);border:2px solid #ffce65}
.hb-camera-left .flip{background:#242629;border:1px solid #666;border-radius:50%;color:#eee}
.hb-camera-left .thumb{border-radius:10px;border:2px solid #777}
.hb-camera-left .vf .top{top:12px;left:14px;right:14px;z-index:8}
.hb-camera-left .vf .pill{background:#101114bb;border:1px solid #ffffff40;color:#fff;backdrop-filter:blur(8px)}
.hb-camera-left .vf .lens{z-index:8;bottom:12px}
.hb-side-panel{position:relative;min-height:100%;overflow:hidden;border:1px solid #55565a;border-radius:25px;padding:20px 18px;color:#eee;background-color:#171719;background-image:radial-gradient(ellipse at 50% 35%,#454548 0,#262629 35%,#101012 78%),repeating-linear-gradient(35deg,#ffffff08 0 1px,transparent 1px 3px);box-shadow:inset 0 1px 2px #ffffff35,inset 0 -18px 35px #0009,0 18px 40px #0008;display:flex;flex-direction:column;gap:22px}
.hb-side-panel:before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.2;background-image:repeating-radial-gradient(ellipse at 20% 20%,transparent 0 2px,#aaa 2.5px,#111 3px,transparent 4px);background-size:7px 7px;mix-blend-mode:soft-light}
.hb-side-panel>*{position:relative;z-index:1}
.hb-side-top{display:flex;justify-content:space-between;align-items:center;padding-bottom:14px;border-bottom:1px solid #ffffff24}
.hb-x2d{font:italic 700 23px Georgia,serif;letter-spacing:.08em;color:#d4d0c9;text-shadow:0 2px 4px #000}
.hb-side-status{font:10px ui-monospace,monospace;color:#b4c6a0;letter-spacing:.1em}
.hb-lut-control{width:100%;height:48px;border:1px solid #777;border-radius:30px;background:linear-gradient(#45464a,#17181b);color:#eee;display:flex;align-items:center;justify-content:space-between;padding:0 15px;box-shadow:inset 0 1px #ffffff35,0 5px 12px #0008}
.hb-lut-control span{font:italic 17px Georgia,serif;color:#f29a3d;letter-spacing:.08em}.hb-lut-control i{height:20px;flex:1;margin:0 12px;border-radius:12px;background:repeating-linear-gradient(90deg,#aaa 0 3px,transparent 3px 9px);opacity:.65}.hb-lut-control b{font-size:10px;letter-spacing:.08em;white-space:nowrap}
.hb-side-section{border-top:1px solid #ffffff1c;padding-top:15px}.hb-side-section>small{display:block;color:#b6b2ac;font-size:9px;letter-spacing:.2em;margin-bottom:12px}
.hb-lenses{display:flex;justify-content:space-around;gap:8px}.hb-lenses button{width:62px;height:62px;border-radius:50%;border:1px solid #8b6748;background:linear-gradient(145deg,#48494c,#17181a);color:#eee;font:18px Georgia,serif;box-shadow:inset 0 2px 4px #ffffff22,0 4px 8px #0008}.hb-lenses button small{display:block;font-size:10px}.hb-lenses button.on{border:2px solid #ed9136;color:#f4a04b;background:linear-gradient(145deg,#4a3829,#191715)}
.hb-dial{width:94px;height:94px;margin:0 auto;border-radius:50%;display:grid;place-items:center;border:7px double #777;background:radial-gradient(circle at 35% 25%,#555,#191a1c 70%);box-shadow:0 5px 12px #0009,inset 0 2px 8px #000}.hb-dial span{font:11px ui-monospace,monospace;color:#f2a04a;letter-spacing:.08em}
.hb-side-actions{display:flex;align-items:center;justify-content:center;gap:24px;margin-top:auto}.hb-record{width:64px;height:64px;border-radius:50%;border:5px solid #4c4d50;background:radial-gradient(circle,#f64b42 0 22%,#8b1616 24% 43%,#222 45%);box-shadow:0 0 0 3px #111,0 5px 12px #0009}.hb-record:active{transform:scale(.94)}.hb-shutter-mark{width:92px;height:92px;border-radius:50%;border:3px solid #a56a24;background:linear-gradient(145deg,#ffe36a,#f3a316 55%,#9a4c0c);color:#39200b;font:bold italic 48px Georgia,serif;box-shadow:0 0 0 5px #111,0 8px 18px #000b;text-shadow:0 1px 1px #fff8}.hb-side-footer{display:flex;flex-direction:column;align-items:center;gap:4px;padding-top:14px;border-top:1px solid #ffffff22;color:#b7b2aa}.hb-side-footer b{font:italic 700 15px Georgia,serif;letter-spacing:.22em}.hb-side-footer span{font-size:7px;letter-spacing:.18em;color:#8b8986}
/* Finder overlay is active in BOTH standard and Pro capture modes. */
.vf .hb-camera-ui{display:block;position:absolute;inset:0;z-index:4;pointer-events:none;overflow:hidden;color:#f5f2eb;background:linear-gradient(180deg,#0005,transparent 20%,transparent 76%,#0005);font-family:Georgia,serif}
.hb-brand{position:absolute;left:50%;bottom:8px;top:auto;transform:translateX(-50%);padding:2px 12px;background:#080808b8;color:#fff;font:italic 700 clamp(12px,2vw,20px) Georgia,serif;letter-spacing:.28em;text-shadow:0 2px 5px #000}
.hb-shot-label{position:absolute;top:18px;left:24px;font:italic 12px Georgia,serif;color:#fff;text-shadow:0 1px 5px #000;opacity:.9}
.hb-grid{position:absolute;inset:0;display:grid;grid-template:repeat(3,1fr)/repeat(3,1fr);opacity:.75}
.hb-grid i{border-right:1px solid #ffffff25;border-bottom:1px solid #ffffff25}.hb-grid i:nth-child(3n){border-right:0}.hb-grid i:nth-last-child(-n+3){border-bottom:0}
.hb-center-focus{position:absolute;left:50%;top:50%;width:74px;height:74px;transform:translate(-50%,-50%);display:grid;place-items:center;color:#fff;text-shadow:0 1px 5px #000}.hb-center-focus i{position:absolute;inset:5px;border:1.5px solid transparent;border-radius:2px;background:linear-gradient(#0000,#0000) padding-box,conic-gradient(#fff 0 18%,transparent 18% 32%,#fff 32% 48%,transparent 48% 64%,#fff 64% 82%,transparent 82%) border-box}.hb-center-focus b{font-size:20px;font-weight:400}
.hb-readouts{position:absolute;top:18px;right:22px;left:auto;display:flex;gap:16px;align-items:center;font:11px Arial,sans-serif;text-shadow:0 1px 5px #000}.hb-readouts span{display:block}.hb-readouts b{display:inline;font-size:13px;font-weight:600}.hb-readouts .hb-af{border:1px solid #fff;border-radius:4px;padding:3px 7px}
.hb-exposure{position:absolute;left:18px;top:22%;bottom:22%;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;font:9px Arial,sans-serif;color:#fff;text-shadow:0 1px 4px #000;opacity:.92}.hb-exposure:before{content:"";position:absolute;left:29px;top:0;bottom:0;width:2px;background:repeating-linear-gradient(to bottom,#fff 0 2px,transparent 2px 7px)}.hb-exposure span{padding-left:42px}.hb-exposure b{position:absolute;left:22px;top:50%;transform:translateY(-50%);white-space:nowrap;font-size:12px}.hb-exposure em{font-style:normal;color:#f7a04b}
.hb-bottom-meta{position:absolute;bottom:43px;left:34px;right:34px;display:flex;justify-content:space-between;align-items:center;padding:7px 10px;background:linear-gradient(90deg,#0008,transparent,#0008);font:clamp(10px,1.5vw,15px) Georgia,serif;text-shadow:0 1px 5px #000}.hb-bottom-meta .hb-m{font-size:18px;font-weight:bold}.hb-bottom-meta .hb-raw{border:1px solid #fff8;border-radius:3px;padding:2px 5px;font:9px Arial,sans-serif}
.hb-corner{position:absolute;width:42px;height:42px;border-color:#fff;border-style:solid;opacity:.8;filter:drop-shadow(0 1px 3px #000)}.hb-tl{top:12px;left:12px;border-width:3px 0 0 3px;border-radius:12px 0 0}.hb-tr{top:12px;right:12px;border-width:3px 3px 0 0;border-radius:0 12px 0 0}.hb-bl{bottom:12px;left:12px;border-width:0 0 3px 3px;border-radius:0 0 0 12px}.hb-br{bottom:12px;right:12px;border-width:0 3px 3px 0;border-radius:0 0 12px}
#t-cam[data-mode="pro"] .hb-shot-label{content:"";color:#f3a04b}#t-cam[data-mode="pro"] .hb-brand{letter-spacing:.34em}#t-cam[data-mode="pro"] .hb-exposure{opacity:1}
#t-cam[data-mode="photo"] .hb-readouts{opacity:.78}#t-cam[data-mode="portrait"] .hb-center-focus{width:100px;height:100px}#t-cam[data-mode="night"] .hb-grid{opacity:.35}
@media(max-width:760px){#t-cam.on{padding:7px}.hb-camera-layout{grid-template-columns:1fr;gap:9px}.hb-camera-left .vf{min-height:clamp(350px,53vh,600px);border-width:5px;border-radius:19px}.hb-side-panel{min-height:210px;padding:13px 14px;display:grid;grid-template-columns:1fr 1fr;gap:12px;border-radius:18px}.hb-side-top{grid-column:1/-1;padding-bottom:8px}.hb-lut-control{grid-column:1/-1;height:40px}.hb-side-section{padding-top:8px}.hb-lenses button{width:48px;height:48px;font-size:15px}.hb-dial{width:62px;height:62px;border-width:5px}.hb-side-actions{gap:12px;margin:0}.hb-record{width:43px;height:43px}.hb-shutter-mark{width:58px;height:58px;font-size:31px}.hb-side-footer{display:none}.hb-readouts{right:14px;top:56px;gap:8px;font-size:9px}.hb-readouts b{font-size:11px}.hb-shot-label{top:60px;left:14px;font-size:10px}.hb-exposure{left:8px;top:28%;bottom:28%;font-size:8px}.hb-bottom-meta{left:22px;right:22px;bottom:36px;padding:5px}.hb-brand{bottom:5px;font-size:11px}.hb-corner{width:28px;height:28px}.hb-camera-left .pro-values{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(orientation:landscape) and (max-height:620px){#t-cam.on{padding:6px}.hb-camera-layout{grid-template-columns:minmax(0,1fr) 210px;gap:8px}.hb-camera-left{display:grid;grid-template-columns:minmax(0,1fr) 190px;grid-template-rows:minmax(0,1fr) auto;gap:7px}.hb-camera-left .vf{grid-row:1/3;min-height:0;height:calc(100vh - 28px)}.hb-camera-left .ctrl{padding:8px}.hb-camera-left .pro{max-height:38vh;overflow:auto}.hb-side-panel{padding:12px;gap:10px}.hb-lenses button{width:45px;height:45px}.hb-shutter-mark{width:62px;height:62px}.hb-record{width:42px;height:42px}.hb-side-footer{display:none}}
