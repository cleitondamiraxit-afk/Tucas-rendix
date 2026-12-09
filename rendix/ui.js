// Rendix UI: campos de número com + e −, lista suspensa própria, caixas de seleção em cartão,
// cofrinho da meta e gráfico interativo (estilos). Funciona sozinho: sem ele os campos nativos continuam valendo.
(() => {
const css = `
input:not([type=range]):not([type=checkbox]):not([type=file]),select{background:#141414;border:1.5px solid #333;border-radius:14px;padding-top:12px;padding-bottom:12px;padding-left:14px;font-size:16px;transition:border-color .15s,box-shadow .15s,background .15s}
input:not([type=range]):not([type=checkbox]):not([type=file]):hover,select:hover{border-color:#5a5a5a}
input:not([type=range]):not([type=checkbox]):not([type=file]):focus,input:not([type=range]):not([type=checkbox]):not([type=file]):focus-visible,select:focus-visible{outline:none;border-color:var(--y);box-shadow:0 0 0 4px rgba(255,229,0,.16);background:#171717}
.cs input{padding-right:92px!important}
.num{position:relative}.num input{padding-right:88px!important;-moz-appearance:textfield;appearance:textfield}
.num input::-webkit-outer-spin-button,.num input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}
.num .st{position:absolute;right:7px;top:50%;transform:translateY(-50%);display:flex;gap:5px}
.num .st button{width:34px;height:34px;padding:0;margin:0;border-radius:10px;background:#262626;color:var(--y);font:700 20px/1 "Space Grotesk",sans-serif;border:1px solid #3a3a3a;display:grid;place-items:center;transition:background .15s,color .15s,transform .1s}
.num .st button:hover{background:var(--y);color:#101010;transform:none;border-color:var(--y)}.num .st button:active{transform:scale(.92)}
.num .st button:focus-visible{outline:2px solid var(--y);outline-offset:1px}
select.sel-n{position:absolute;opacity:0;pointer-events:none;width:1px;height:1px;left:0;top:0}
.sel{position:relative}
.selb{width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;font:600 16px Inter,system-ui,sans-serif;background:#141414;color:var(--fg);border:1.5px solid #333;border-radius:14px;padding:12px 14px;transition:border-color .15s,box-shadow .15s}
.selb:hover{transform:none;background:#141414;color:var(--fg);border-color:#5a5a5a}
.selb:focus-visible,.sel.open .selb{outline:none;border-color:var(--y);box-shadow:0 0 0 4px rgba(255,229,0,.16)}
.selb span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.selb svg{flex:none;width:18px;height:18px;color:var(--y);transition:transform .2s}.sel.open .selb svg{transform:rotate(180deg)}
.sell{position:absolute;left:0;right:0;top:calc(100% + 8px);z-index:40;margin:0;padding:6px;list-style:none;background:#1b1b1b;border:1.5px solid #3a3a3a;border-radius:16px;box-shadow:0 18px 40px rgba(0,0,0,.55);max-height:264px;overflow:auto;animation:selin .14s ease-out}
.sell.up{top:auto;bottom:calc(100% + 8px)}
@keyframes selin{from{opacity:0;transform:translateY(-4px)}}
.sell li{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 12px;border-radius:11px;cursor:pointer;color:#ddd;font-size:15px}
.sell li.on{background:rgba(255,229,0,.12);color:#fff}.sell li.hi{background:#2a2a2a;color:#fff}.sell li.on.hi{background:rgba(255,229,0,.2)}
.sell li svg{width:16px;height:16px;color:var(--y);flex:none;visibility:hidden}.sell li.on svg{visibility:visible}
label.ck{display:flex;align-items:center;gap:14px;padding:14px 16px;background:#141414;border:1.5px solid #333;border-radius:14px;cursor:pointer;font-weight:500;line-height:1.35;transition:border-color .15s,background .15s}
label.ck:hover{border-color:#5a5a5a}
label.ck:has(input:checked){border-color:var(--y);background:rgba(255,229,0,.07)}
label.ck:has(input:focus-visible){box-shadow:0 0 0 4px rgba(255,229,0,.16)}
.ck input{-webkit-appearance:none;appearance:none;flex:none;width:26px!important;height:26px;margin:0;padding:0!important;border:2px solid #555!important;border-radius:9px!important;background:#101010!important;display:grid;place-items:center;cursor:pointer;transition:background .15s,border-color .15s,transform .15s;box-shadow:none!important}
.ck input::after{content:"";width:12px;height:7px;border:solid #101010;border-width:0 0 3px 3px;transform:rotate(-45deg) scale(0);margin-top:-3px;transition:transform .15s}
.ck input:checked{background:var(--y)!important;border-color:var(--y)!important}.ck input:checked::after{transform:rotate(-45deg) scale(1)}
.ck input:focus-visible{outline:none}
/* cofrinho da meta */
.pigw{display:grid;justify-items:center;gap:2px;margin:4px 0 6px}
.pigw svg{width:min(100%,250px);height:auto;overflow:visible}
.pigw.ok svg{filter:drop-shadow(0 0 16px rgba(255,229,0,.45))}
#pjl{transition:transform .9s cubic-bezier(.3,1.2,.4,1)}
.onda{animation:onda 2.2s linear infinite}@keyframes onda{to{transform:translateX(-55px)}}
.moeda{opacity:0}.moeda.cai{animation:cai .9s ease-in}
@keyframes cai{0%{opacity:1;transform:translateY(-34px) rotate(-20deg)}70%{opacity:1;transform:translateY(0) rotate(0)}100%{opacity:0;transform:translateY(8px)}}
.pjp{display:flex;align-items:baseline;gap:8px}.pjp b{font:700 34px "Space Grotesk",sans-serif;color:var(--y)}.pjp span{color:var(--mut);font-size:14px}
.fag{opacity:0}.pigw.ok .fag{animation:subir 2.4s ease-out infinite}.fag:nth-of-type(2){animation-delay:.8s!important}.fag:nth-of-type(3){animation-delay:1.6s!important}
@keyframes subir{0%{opacity:0;transform:translateY(0)}20%{opacity:1}100%{opacity:0;transform:translateY(-38px)}}
.zzz{animation:bal 3.2s ease-in-out infinite;transform-origin:110px 150px}@keyframes bal{50%{transform:rotate(-1.5deg)}}
/* gráfico */
.gwrap{position:relative}
#g{display:block;width:100%;height:auto;touch-action:pan-y;cursor:crosshair;outline:none;border-radius:12px}
#g:focus-visible{box-shadow:0 0 0 3px rgba(255,229,0,.35)}
#g text{font:12px Inter,system-ui,sans-serif;fill:var(--mut)}
#g .gl{stroke:#2c2c2c}#g .gx{stroke:#fff;stroke-opacity:.35;stroke-dasharray:3 4}
#g .meta{stroke:#fff;stroke-opacity:.5;stroke-dasharray:6 5}#g .metat{fill:#fff;font-weight:700}
.gt{position:absolute;top:6px;z-index:5;pointer-events:none;min-width:150px;background:#101010ee;border:1.5px solid #444;border-radius:14px;padding:10px 12px;box-shadow:0 12px 30px rgba(0,0,0,.5);font-size:13px;line-height:1.5}
.gt b{display:block;color:#fff;margin-bottom:4px}.gt div{display:flex;justify-content:space-between;gap:14px;color:#ccc}.gt div strong{color:#fff}
.gt i,.leg i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:6px}
.leg{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.leg button{display:inline-flex;align-items:center;gap:0;padding:8px 14px;border-radius:999px;font:600 13px Inter,system-ui,sans-serif;background:#1d1d1d;color:#eee;border:1.5px solid #3a3a3a}
.leg button:hover{transform:none;background:#262626;color:#fff;border-color:#666}
.leg button[aria-pressed=false]{opacity:.45;text-decoration:line-through}
.leg .fx{display:inline-flex;align-items:center;font-size:13px;color:var(--mut);padding:8px 6px}
/* fundo sem corte no degradê */
html{background:#101010;min-height:100%}
body{min-height:100vh;background:radial-gradient(900px 500px at 75% 12%,rgba(255,20,120,.16),transparent 70%),radial-gradient(700px 420px at 5% 55%,rgba(255,229,0,.07),transparent 70%),radial-gradient(800px 500px at 50% 100%,rgba(255,20,120,.07),transparent 70%),#101010;background-repeat:no-repeat;background-attachment:fixed}
/* ranking */
.rk{background:#141414;border:1.5px solid #2e2e2e;border-radius:16px;margin:8px 0;overflow:hidden;transition:border-color .15s}
.rk:hover{border-color:#555}.rk.on{border-color:rgba(255,229,0,.55);background:linear-gradient(90deg,rgba(255,229,0,.09),#141414 65%)}
.rkh{width:100%;display:grid;grid-template-columns:30px 44px minmax(100px,1.1fr) minmax(80px,2fr) minmax(88px,auto);grid-template-areas:"p l n b v";gap:12px;align-items:center;text-align:left;background:none;color:inherit;border:0;border-radius:0;padding:12px 14px;font:inherit}
.rkh:hover{transform:none;background:rgba(255,255,255,.03);color:inherit}.rkh:focus-visible{outline:2px solid var(--y);outline-offset:-2px}
.rk-pos{grid-area:p;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font:700 13px "Space Grotesk",sans-serif;background:#262626;color:#ddd}
.rk:nth-child(1) .rk-pos{background:linear-gradient(135deg,#FFE500,#FFB800);color:#101010}.rk:nth-child(2) .rk-pos{background:linear-gradient(135deg,#eee,#a9a9a9);color:#101010}.rk:nth-child(3) .rk-pos{background:linear-gradient(135deg,#f0a35e,#b3622b);color:#101010}
.rk-l{grid-area:l;width:44px;height:44px;border-radius:12px;object-fit:cover;background:#fff;display:grid;place-items:center;color:#101010;font-weight:700}
.rk-n{grid-area:n;min-width:0}.rk-n b{display:block;font-size:15px}.rk-n small{display:block;color:var(--mut);font-size:12px;line-height:1.3}
.rk-ex{display:inline-block;margin-left:6px;padding:1px 7px;border-radius:99px;background:#2a2a2a;color:#ccc;font-size:10px;font-weight:600;vertical-align:middle}
.rk-b{grid-area:b;height:12px;background:#0b0b0b;border-radius:99px;overflow:hidden}.rk-b i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#FF1478,#ff63a6);transition:width .6s cubic-bezier(.3,1,.4,1)}.rk.on .rk-b i{background:linear-gradient(90deg,#FFB800,#FFE500)}
.rk-v{grid-area:v;text-align:right}.rk-v b{display:block;font-size:15px}.rk-v small{color:var(--y);font-size:12px}
.rk-d{padding:2px 16px 14px;border-top:1px solid #2a2a2a}
.rk-d dl{display:grid;grid-template-columns:1fr auto;gap:6px 16px;margin:12px 0 10px;font-size:14px}.rk-d dt{color:var(--mut)}.rk-d dd{margin:0;text-align:right;font-weight:600}
.rk-d a{color:var(--y);font-weight:700}
.rk-dica{color:var(--mut);font-size:12px;margin:4px 0 0}
.wb{display:flex;align-items:center;gap:14px;margin:6px 0 8px}.wb .big{margin:0}.wl{display:flex}.wl img{width:56px;height:56px;border-radius:15px;object-fit:cover;background:#fff;border:3px solid #101010;margin-right:-10px}
@media(max-width:640px){.rkh{grid-template-columns:28px 42px minmax(0,1fr) auto;grid-template-areas:"p l n v" ". b b b";row-gap:10px}.rk-v{min-width:84px}}
/* admin */
.adm-top{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:6px}.adm-top h2{margin:0}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin:14px 0}
.kpi{background:#141414;border:1.5px solid #2e2e2e;border-radius:16px;padding:14px 16px}.kpi b{display:block;font:700 26px "Space Grotesk",sans-serif;color:#fff;line-height:1.1}.kpi span{font-size:12px;color:var(--mut)}.kpi.d{border-color:rgba(255,229,0,.5);background:linear-gradient(135deg,rgba(255,229,0,.1),#141414)}.kpi.d b{color:var(--y)}
.adm-bar{display:grid;gap:10px;margin:6px 0 12px}.adm-bar input{width:100%}
.adm-f{display:flex;gap:8px;flex-wrap:wrap}.adm-f button{padding:7px 14px;border-radius:99px;font:600 13px Inter,system-ui,sans-serif;background:#1d1d1d;color:#ddd;border:1.5px solid #3a3a3a}.adm-f button:hover{transform:none;background:#262626;color:#fff;border-color:#666}.adm-f button.on{background:var(--y);color:#101010;border-color:var(--y)}
.u{display:grid;grid-template-columns:auto 1fr;gap:14px;align-items:start;background:#141414;border:1.5px solid #2e2e2e;border-radius:18px;padding:14px 16px;margin:10px 0}
.u .avatar{width:52px;height:52px;font-size:20px}
.u-i{min-width:0}.u-n{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.u-n b{font:700 16px "Space Grotesk",sans-serif}
.pill{display:inline-block;padding:2px 10px;border-radius:99px;font:700 11px Inter,system-ui,sans-serif;background:#2a2a2a;color:#ccc;letter-spacing:.02em}
.pill.adm{background:var(--p);color:#fff}.pill.full{background:var(--y);color:#101010}.pill.cort{background:transparent;color:var(--y);border:1.5px solid var(--y)}.pill.venc{background:#ff9a3d;color:#101010}.pill.bloq{background:#ff3b3b;color:#fff}
.u-e,.u-m{display:block;color:var(--mut);font-size:13px;overflow-wrap:anywhere}.u-m{font-size:12px;margin-top:2px}
.u-a{grid-column:1/-1;display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding-top:10px;border-top:1px solid #262626}
.u-a button,.u-a summary{padding:8px 14px;border-radius:12px;font:700 13px Inter,system-ui,sans-serif}
.u-a button.pri{background:var(--y);color:#101010}.u-a button.sec{background:#222;color:#eee;border:1px solid #3a3a3a}.u-a button.sec:hover{background:#2e2e2e;color:#fff;transform:none}.u-a button.perigo{background:#2a1515;color:#ff8a8a;border:1px solid #5a2a2a}.u-a button.perigo:hover{background:#ff3b3b;color:#fff;transform:none}.u-a button.pri:hover{background:var(--p);color:#fff;transform:none}
.u-a button.conf{background:var(--p)!important;color:#fff!important;border-color:var(--p)!important}
.u-h{grid-column:1/-1}.u-h summary{cursor:pointer;color:#ddd;font-size:13px}.u-h div{display:grid;gap:3px;margin-top:8px;color:var(--mut);font-size:13px}
.adm-vazio{padding:26px;text-align:center;color:var(--mut);border:1.5px dashed #333;border-radius:16px}
/* dúvidas */
.dv{display:grid;gap:18px}
.dv-hero{display:flex;align-items:center;gap:16px}.dv-hero h2{margin:0}.dv-hero p{margin:2px 0 0}
.dv-big{width:60px;height:60px;border-radius:18px;background:rgba(255,20,120,.14);border:1.5px solid rgba(255,20,120,.5);display:grid;place-items:center;flex:none}.dv-big svg{width:40px;height:40px}
.dv-grid{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:18px;align-items:start}
.dv .chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}
.dv .chips button{padding:7px 14px;border-radius:99px;font:600 13px Inter,system-ui,sans-serif;background:#1d1d1d;color:#ddd;border:1.5px solid #3a3a3a}
.dv .chips button:hover{transform:none;background:#262626;color:#fff;border-color:#666}.dv .chips button.on{background:var(--y);color:#101010;border-color:var(--y)}
.dv .duv-lista{display:flex;flex-direction:column;gap:8px;margin:0;max-height:560px;overflow:auto;padding-right:4px}
.dv .duv-q{position:relative;text-align:left;background:#151515;color:#eee;border:1.5px solid #2f2f2f;border-radius:14px;padding:12px 38px 12px 14px;font:500 14.5px/1.35 Inter,system-ui,sans-serif}
.dv .duv-q::after{content:"→";position:absolute;right:14px;top:50%;transform:translateY(-50%);color:var(--y);transition:transform .15s}
.dv .duv-q:hover{background:#1c1c1c;border-color:var(--y);transform:none;color:#fff}.dv .duv-q:hover::after{transform:translate(4px,-50%)}
.dv-chat{display:flex;flex-direction:column;background:#121212;border:1.5px solid #333;border-radius:22px;overflow:hidden;position:sticky;top:76px}
.dv-ch{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid #2a2a2a;background:linear-gradient(90deg,rgba(255,20,120,.12),transparent)}
.dv-ch b{font:700 15px "Space Grotesk",sans-serif}.dv-ch small{color:var(--mut)}.dv-ch .mini{margin-left:auto;background:#222;color:#ddd;border:1px solid #3a3a3a;padding:6px 12px;font-size:12px}.dv-ch .mini:hover{transform:none;background:#2e2e2e;color:#fff}
.dv-on{width:9px;height:9px;border-radius:50%;background:#3ddc84;box-shadow:0 0 0 4px rgba(61,220,132,.2)}
.dv-chat #chat{height:420px;max-height:none;min-height:0;overflow:auto;padding:16px;display:flex;flex-direction:column;gap:10px;scroll-behavior:smooth;background:none;border:0}
.dm{display:flex;gap:8px;align-items:flex-end;max-width:92%;animation:dmin .25s ease-out}.dm.me{align-self:flex-end;flex-direction:row-reverse}
@keyframes dmin{from{opacity:0;transform:translateY(6px)}}
.dm-av{width:30px;height:30px;border-radius:50%;background:#2a0f1c;display:grid;place-items:center;flex:none}.dm-av svg{width:24px;height:24px}
.dm .msg{margin:0;padding:11px 14px;border-radius:18px;line-height:1.45;font-size:14.5px;background:#222;color:#eee;border-bottom-left-radius:6px;max-width:none}
.dm.me .msg{background:linear-gradient(135deg,#FF1478,#d10a5f);color:#fff;border-bottom-left-radius:18px;border-bottom-right-radius:6px}
.dm-dig{display:flex;gap:4px;align-items:center;padding:14px 16px!important}.dm-dig i{width:7px;height:7px;border-radius:50%;background:#aaa;animation:dig 1s infinite}.dm-dig i:nth-child(2){animation-delay:.15s}.dm-dig i:nth-child(3){animation-delay:.3s}
@keyframes dig{0%,60%,100%{transform:translateY(0);opacity:.5}30%{transform:translateY(-5px);opacity:1}}
.dv-chat .duv-extra{margin:-2px 0 2px 38px}
.dv-chat #ask{display:flex;gap:8px;padding:12px;border-top:1px solid #2a2a2a;margin:0;background:#161616}
.dv-chat #ask input{flex:1;min-width:0;border-radius:99px;padding-left:18px}
.dv-chat #send{width:46px;height:46px;padding:0;border-radius:50%;display:grid;place-items:center;flex:none;font-size:0}.dv-chat #send svg{width:20px;height:20px}
@media(max-width:860px){.dv-grid{grid-template-columns:1fr}.dv-chat{order:-1;position:static}.dv-chat #chat{height:340px}.dv .duv-lista{max-height:none}}
/* minha conta */
.mc{display:grid;gap:16px}
.mc-top{display:flex;align-items:center;gap:18px;flex-wrap:wrap;padding:20px;border-radius:22px;background:linear-gradient(135deg,rgba(255,20,120,.16),rgba(255,229,0,.06) 60%,#141414);border:1.5px solid #333}
.mc-av{position:relative;display:block;cursor:pointer;flex:none;border-radius:50%}
.mc-av .avatar{width:92px;height:92px;font-size:36px;border:3px solid #101010;box-shadow:0 0 0 3px var(--y)}
.mc-cam{position:absolute;right:-2px;bottom:-2px;width:32px;height:32px;border-radius:50%;background:var(--y);color:#101010;display:grid;place-items:center;border:3px solid #141414;transition:transform .15s}.mc-cam svg{width:16px;height:16px}.mc-av:hover .mc-cam{transform:scale(1.12)}
.mc-file{position:absolute;opacity:0;width:1px;height:1px;overflow:hidden}.mc-av:focus-within{outline:3px solid rgba(255,229,0,.5);outline-offset:4px}
.mc-id{flex:1;min-width:180px;display:grid;gap:4px}.mc-id h2{margin:0;font-size:26px}.mc-id .m{overflow-wrap:anywhere}
.mc-top .mini{background:#222;color:#eee;border:1px solid #3a3a3a}.mc-top .mini:hover{transform:none;background:#ff3b3b;color:#fff;border-color:#ff3b3b}
.mc-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.mc-card{padding:20px;border-radius:20px;background:#161616;border:1.5px solid #2e2e2e;display:grid;gap:12px;align-content:start}.mc-card h3{margin:0;font:700 17px "Space Grotesk",sans-serif;color:var(--y)}
.mc-card.pl{background:linear-gradient(150deg,rgba(255,229,0,.1),#161616 60%);border-color:rgba(255,229,0,.4)}
.mc-pl{text-align:left}.mc-card .btn{justify-self:start;display:inline-block}.mc-pl b{display:block;font:700 34px/1.1 "Space Grotesk",sans-serif;color:#fff}.mc-pl span{color:#bbb;font-size:14px}.mc-bar{height:8px;border-radius:99px;background:#0b0b0b;overflow:hidden;margin-top:10px}.mc-bar i{display:block;height:100%;background:linear-gradient(90deg,#FF1478,#FFE500);border-radius:99px}
.mc-card .btn{display:block;text-align:center}
.mc-hh{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}.mc-hh .mini{background:#222;color:#eee;border:1px solid #3a3a3a}.mc-hh .mini:hover{transform:none;background:var(--y);color:#101010}
.mc-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.mc-stats div{padding:12px 14px;border-radius:14px;background:#101010;border:1px solid #2a2a2a}.mc-stats b{display:block;font:700 20px "Space Grotesk",sans-serif;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mc-stats span{font-size:12px;color:var(--mut)}
.h-i{display:grid;grid-template-columns:44px 1fr auto;gap:12px;align-items:center;padding:12px;border-radius:16px;background:#121212;border:1.5px solid #2a2a2a;margin-top:8px}
.h-i img,.h-i .h-l{width:44px;height:44px;border-radius:12px;object-fit:cover;background:#fff;display:grid;place-items:center;color:#101010;font-weight:700}
.h-i b{display:block}.h-i small{display:block;color:var(--mut);line-height:1.4}.h-t{color:var(--y);font-weight:700}
.h-a{display:flex;gap:6px;grid-column:1/-1;padding-top:8px;border-top:1px solid #222}.h-a button{padding:7px 14px;border-radius:10px;font:700 13px Inter,system-ui,sans-serif;background:#222;color:#eee;border:1px solid #3a3a3a}.h-a button:first-child{background:var(--y);color:#101010;border-color:var(--y)}.h-a button:hover{transform:none}.h-a button:last-child:hover{background:#ff3b3b;color:#fff;border-color:#ff3b3b}
#v-conta>section:has(#logado:not([hidden])){max-width:860px}
@media(max-width:700px){.mc-grid{grid-template-columns:1fr}.mc-stats{grid-template-columns:1fr 1fr}.mc-stats div:last-child{grid-column:1/-1}}
.iv-ic{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;color:var(--c);background:color-mix(in srgb,var(--c) 16%,#101010);border:1.5px solid color-mix(in srgb,var(--c) 45%,transparent)}.iv-ic svg{width:22px;height:22px}
@media(min-width:1081px){nav{flex-wrap:nowrap!important;gap:2px!important}nav>a:not(.logo){padding:8px 10px!important;font-size:14px!important;white-space:nowrap}nav>a.logo{margin-right:auto;flex:none}nav #nav-conta,nav #nav-criar{padding:8px 14px!important;margin-left:4px}}
@media(max-width:1080px){nav{flex-wrap:wrap!important;gap:6px!important;padding:8px 0!important;align-items:center}
nav a.logo{order:0;margin-right:auto!important}
nav #nav-conta{order:1;padding:9px 16px!important}
.menu-btn{order:2;display:grid!important;place-content:center;gap:5px;width:46px;height:42px;padding:0;border-radius:12px;background:#1d1d1d;border:1.5px solid #3a3a3a;cursor:pointer}
.menu-btn i{display:block;width:20px;height:2.5px;border-radius:2px;background:var(--y);transition:transform .25s,opacity .2s}
nav.aberto .menu-btn{background:var(--y)}nav.aberto .menu-btn i{background:#101010}
nav.aberto .menu-btn i:nth-child(1){transform:translateY(7.5px) rotate(45deg)}nav.aberto .menu-btn i:nth-child(2){opacity:0}nav.aberto .menu-btn i:nth-child(3){transform:translateY(-7.5px) rotate(-45deg)}
nav a:not(.logo):not(#nav-conta){display:none!important;order:3;flex:1 0 100%;padding:14px 16px!important;font-size:16px!important;border-radius:12px!important;text-align:left;background:#181818;border:1px solid #2a2a2a!important;color:#eee!important}
nav.aberto a:not(.logo):not(#nav-conta){display:block!important;animation:menuin .22s ease-out both}
nav.aberto a[aria-current]:not(.logo){background:rgba(255,229,0,.14)!important;border-color:rgba(255,229,0,.5)!important;color:var(--y)!important}
nav.aberto{max-height:calc(100vh - 8px);overflow-y:auto;background:#101010!important;border-bottom:1px solid #333}
@keyframes menuin{from{opacity:0;transform:translateY(-6px)}}
nav.rolou{border-radius:0!important;padding:8px 0!important}}
/* portão: só com conta */
body.portao .view:not(#v-conta):not(.legal),body.portao .tick,body.portao nav a:not(.logo):not(#nav-conta):not(#nav-criar){display:none!important}body.portao .menu-btn{display:none!important}
.portao-msg{margin:0 0 14px;padding:14px 16px;border-radius:14px;background:rgba(255,229,0,.1);border:1px solid rgba(255,229,0,.35);color:#f3eeb5;line-height:1.45}.portao-msg b{color:var(--y)}
/* mercado */
.mk{display:grid;gap:18px}.mk-news{display:grid;gap:10px}
.mk-n{display:grid;gap:4px;padding:14px 16px;border-radius:16px;background:#151515;border:1.5px solid #2c2c2c;color:#eee;text-decoration:none;transition:border-color .15s,transform .15s}
.mk-n>div{display:grid;gap:4px;min-width:0}.mk-n.com-foto{grid-template-columns:104px 1fr;gap:14px;align-items:center}.mk-n img{width:104px;height:78px;object-fit:cover;border-radius:12px;background:#222}
@media(max-width:480px){.mk-n.com-foto{grid-template-columns:84px 1fr;gap:12px}.mk-n img{width:84px;height:68px}}
.mk-n:hover{border-color:var(--y);transform:translateY(-2px)}.mk-n b{font:600 16px/1.35 Inter,system-ui,sans-serif;color:#fff}.mk-n small{color:var(--mut)}.mk-n small i{font-style:normal;color:var(--y);font-weight:700}
[data-live].flash{animation:fl 1s}@keyframes fl{from{color:#fff;text-shadow:0 0 12px var(--y)}}
/* investimentos */
.iv{display:grid;gap:18px}
.iv-hero{padding:26px;border-radius:24px;background:radial-gradient(500px 220px at 90% 0,rgba(255,229,0,.14),transparent 70%),linear-gradient(150deg,#1f1f1f,#141414);border:1.5px solid #333;display:grid;gap:12px}
.iv-hero h2{margin:0;font:700 clamp(28px,5vw,44px)/1.1 "Space Grotesk",sans-serif}.iv-hero h2 b{background:linear-gradient(90deg,#FFE500,#FF1478);-webkit-background-clip:text;background-clip:text;color:transparent}.iv-hero p{margin:0;max-width:640px;color:#cfcfcf}
.iv-ks{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:4px}
.iv-k{padding:14px 16px;border-radius:16px;background:#101010;border:1px solid #2c2c2c}.iv-k span{display:block;font-size:12px;color:var(--mut)}.iv-k b{font:700 26px "Space Grotesk",sans-serif;color:#fff}.iv-k.l b{color:var(--y)}.iv-k small{display:block;color:#777;font-size:11px;margin-top:2px}
.iv-sec{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:6px 0 -6px}.iv-sec h3{margin:0;font:700 14px "Space Grotesk",sans-serif;color:#aaa;letter-spacing:.08em;text-transform:uppercase}
.iv-obj{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px}
.iv-o{position:relative;overflow:hidden;padding:20px;border-radius:20px;background:linear-gradient(160deg,#1e1e1e,#151515);border:1.5px solid #2e2e2e;display:grid;gap:10px;align-content:start;transition:border-color .18s,transform .18s}
.iv-o:hover{border-color:var(--y);transform:translateY(-3px)}
.iv-o .fic{width:44px;height:44px}.iv-o h3{margin:0;font:700 18px "Space Grotesk",sans-serif;color:#fff}.iv-o p{margin:0;color:#cfcfcf;font-size:14.5px;line-height:1.45}
.iv-t{display:flex;gap:6px;flex-wrap:wrap}.iv-t span{padding:3px 10px;border-radius:99px;background:#262626;color:#ddd;font-size:11.5px;font-weight:600}.iv-t span.g{background:rgba(61,220,132,.15);color:#7be3a0}.iv-t span.y{background:rgba(255,229,0,.14);color:var(--y)}.iv-t span.p{background:rgba(255,20,120,.16);color:#ff8cbc}
.iv-cmp{padding:22px;border-radius:22px;background:#161616;border:1.5px solid #2e2e2e;display:grid;gap:14px}
.iv-cmp h2{margin:0}.iv-cmp h2 b{color:#fff}.iv-ctl{display:grid;grid-template-columns:minmax(0,260px) 1fr;gap:14px;align-items:end}
.iv-per{display:flex;gap:6px;flex-wrap:wrap}.iv-per button{padding:9px 15px;border-radius:99px;font:600 13px Inter,system-ui,sans-serif;background:#1d1d1d;color:#ddd;border:1.5px solid #3a3a3a}.iv-per button:hover{transform:none;background:#262626;color:#fff}.iv-per button[aria-pressed=true]{background:var(--y);color:#101010;border-color:var(--y)}
.iv-r{display:grid;grid-template-columns:minmax(130px,1.1fr) minmax(80px,2fr) minmax(110px,auto);gap:14px;align-items:center;padding:12px 14px;border-radius:14px;background:#121212;border:1.5px solid #272727}.iv-r.on{border-color:rgba(255,229,0,.5);background:linear-gradient(90deg,rgba(255,229,0,.09),#121212 70%)}
.iv-n b{display:block;font-size:14.5px}.iv-n small{color:var(--mut);font-size:12px}.iv-b{height:12px;border-radius:99px;background:#0b0b0b;overflow:hidden}.iv-b i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#FF1478,#ff63a6);transition:width .5s cubic-bezier(.3,1,.4,1)}.iv-r.on .iv-b i{background:linear-gradient(90deg,#FFB800,#FFE500)}
.iv-v{text-align:right}.iv-v b{display:block;color:var(--y)}.iv-v small{color:var(--mut);font-size:12px}
.iv-dif{margin:0;padding:10px 14px;border-radius:12px;background:rgba(255,229,0,.08);color:#e9e2a0;font-size:14px}
.iv-two{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.iv-box{padding:22px;border-radius:22px;background:#161616;border:1.5px solid #2e2e2e;display:grid;gap:10px;align-content:start}.iv-box h2{margin:0}
.iv-tt{display:grid;grid-template-columns:1fr auto;gap:2px 12px;align-items:center;padding:11px 14px;border-radius:14px;background:#121212;border:1px solid #272727}.iv-tt b{font-size:14.5px}.iv-tt em{font-style:normal;font:700 17px "Space Grotesk",sans-serif;color:#fff;text-align:right}.iv-tt small{color:var(--mut);font-size:12px}
.iv-tag{display:inline-block;padding:1px 8px;border-radius:99px;font-size:10.5px;font-weight:700;margin-left:6px;vertical-align:middle;background:rgba(255,229,0,.15);color:var(--y)}.iv-tag.p{background:rgba(255,20,120,.2);color:#ff8cbc}.iv-tag.b{background:rgba(120,170,255,.18);color:#9cc0ff}
.iv-rk{display:grid;grid-template-columns:1fr auto;gap:2px 12px;align-items:center;padding:11px 14px;border-radius:14px;background:#121212;border:1px solid #272727}.iv-rk b{font-size:14.5px}.iv-rk small{grid-column:1;color:var(--mut);font-size:12px;line-height:1.35}
.iv-pt{grid-row:1/3;grid-column:2;display:flex;gap:4px}.iv-pt i{width:9px;height:18px;border-radius:3px;background:#2c2c2c}.iv-pt i.f{background:var(--c)}
.iv-st{display:grid;gap:0;margin:0;padding:0;list-style:none;counter-reset:s}
.iv-st li{position:relative;padding:0 0 18px 52px;counter-increment:s;color:#ddd;line-height:1.45}.iv-st li:last-child{padding-bottom:0}
.iv-st li::before{content:counter(s);position:absolute;left:0;top:0;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:rgba(255,20,120,.18);border:1.5px solid rgba(255,20,120,.6);color:#ff8cbc;font:700 15px "Space Grotesk",sans-serif}
.iv-st li::after{content:"";position:absolute;left:16px;top:36px;bottom:2px;width:2px;background:#2c2c2c}.iv-st li:last-child::after{display:none}
.iv-st b{display:block;color:#fff}
@media(max-width:760px){.iv-two{grid-template-columns:1fr}.iv-ctl{grid-template-columns:1fr}.iv-r{grid-template-columns:1fr auto}.iv-b{grid-column:1/-1;grid-row:2}.iv-v{grid-row:1;grid-column:2}}
/* ranking: empate */
.wch{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 4px}.wc{display:inline-flex;align-items:center;gap:8px;padding:5px 12px 5px 5px;border-radius:99px;background:#101010;border:1.5px solid rgba(255,229,0,.4);color:#fff;font:600 14px Inter,system-ui,sans-serif}.wc img{width:26px;height:26px;border-radius:50%;object-fit:cover;background:#fff}
#win .big{font-size:clamp(24px,4.4vw,36px);line-height:1.15}#win .wdica{color:#cfc99a;font-size:14px}
.rk.on .rk-pos{background:#FFD21F!important;color:#101010!important}
nav.rolou{background:#101010!important;box-shadow:0 8px 30px rgba(0,0,0,.5)}
/* celular e polimento */
.menu-btn{display:none}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}a,button,[role=button],label,select,input{-webkit-tap-highlight-color:transparent;touch-action:manipulation}
:focus-visible{outline:2px solid var(--y);outline-offset:2px}
.como{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.como>div{padding:18px;border-radius:18px;background:#151515;border:1.5px solid #2c2c2c;display:grid;gap:6px;align-content:start}
.como i{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:rgba(255,20,120,.18);border:1.5px solid rgba(255,20,120,.6);color:#ff8cbc;font:700 15px "Space Grotesk",sans-serif;font-style:normal}.como b{font:700 16px "Space Grotesk",sans-serif;color:#fff}.como span{color:#cfcfcf;font-size:14px;line-height:1.45}
.app-card{display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:18px 20px;border-radius:20px;background:linear-gradient(135deg,rgba(255,229,0,.12),rgba(255,20,120,.1));border:1.5px solid rgba(255,229,0,.35)}
.app-card>div{flex:1;min-width:200px}.app-card b{display:block;font:700 17px "Space Grotesk",sans-serif}.app-card span{color:#d6d6d6;font-size:14px}.app-card button{padding:11px 20px}
.compart{margin-left:8px}
body>small{display:block;max-width:1200px;margin:0 auto;padding:8px max(16px,env(safe-area-inset-right,0px)) calc(32px + env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px));color:#9a9a9a;line-height:1.55}
@media(pointer:coarse),(max-width:760px){.num .st button{width:40px;height:40px}.num input{padding-right:100px!important}button[aria-pressed],.fchips button,.iv-per button,.dv .chips button{min-height:42px}button.mini{min-height:42px}.h-a button{min-height:42px}}
@media(max-width:760px){

.cookie{left:8px!important;right:8px!important;padding:10px 12px!important;font-size:13px;gap:8px!important;border-radius:14px!important}.cookie span{min-width:0!important}.cookie button{padding:9px 16px!important}
.como{grid-template-columns:1fr}.como>div{grid-template-columns:auto 1fr;column-gap:12px;align-items:center}.como i{grid-row:1/3}
h2{font-size:19px}.hero h1{font-size:clamp(34px,11vw,48px)}
.tri{grid-template-columns:1fr!important}.tri .yc{padding:14px 16px}
.compart{margin:8px 0 0;display:inline-block}
}
@media(max-width:380px){body{font-size:14.5px}.iv-hero,.mc-top{padding:16px}.mk-n b{font-size:15px}}
@media(prefers-reduced-motion:reduce){.onda,.zzz,.pigw.ok .fag,.moeda.cai{animation:none}#pjl{transition:none}}
`;
document.head.append(Object.assign(document.createElement("style"), { textContent: css }));

const NS = "http://www.w3.org/2000/svg";
const chev = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7.5l5 5 5-5"/></svg>';
const tick = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 10.5l3.5 3.5 7.5-8"/></svg>';
let uid = 0;

// ---------- número com − e + ----------
function numero(inp) {
  if (inp.dataset.ui) return; inp.dataset.ui = "1";
  const w = document.createElement("div"); w.className = "num";
  inp.replaceWith(w);
  const passo = () => {
    const s = parseFloat(inp.step); if (s > 0) return s;
    const v = Math.abs(parseFloat(inp.value) || 0);
    return v >= 10000 ? 1000 : v >= 1000 ? 100 : v >= 100 ? 10 : 1;
  };
  const mudar = d => {
    const p = passo(); let v = (parseFloat(inp.value) || 0) + d * p;
    if (inp.min !== "" && v < +inp.min) v = +inp.min;
    if (inp.max !== "" && v > +inp.max) v = +inp.max;
    inp.value = String(Math.round(v * 1e6) / 1e6);
    inp.dispatchEvent(new Event("input", { bubbles: true })); inp.dispatchEvent(new Event("change", { bubbles: true }));
  };
  const b = (t, d, rot) => { const e = document.createElement("button"); e.type = "button"; e.textContent = t; e.setAttribute("aria-label", rot); e.tabIndex = -1; e.onclick = () => mudar(d); return e; };
  const st = document.createElement("div"); st.className = "st"; st.append(b("−", -1, "Diminuir"), b("+", 1, "Aumentar"));
  w.append(inp, st);
}

// ---------- lista suspensa ----------
function lista(sel) {
  if (sel.dataset.ui) return; sel.dataset.ui = "1";
  const id = "sel" + (++uid), w = document.createElement("div"); w.className = "sel";
  const btn = document.createElement("button"); btn.type = "button"; btn.className = "selb"; btn.setAttribute("aria-haspopup", "listbox"); btn.setAttribute("aria-expanded", "false");
  const rot = sel.id && document.querySelector(`label[for="${sel.id}"]`);
  if (rot) { if (!rot.id) rot.id = id + "-l"; btn.setAttribute("aria-labelledby", rot.id + " " + id + "-t"); rot.addEventListener("click", e => { e.preventDefault(); btn.focus(); }); }
  const txt = document.createElement("span"); txt.id = id + "-t";
  btn.append(txt); btn.insertAdjacentHTML("beforeend", chev);
  const ul = document.createElement("ul"); ul.className = "sell"; ul.setAttribute("role", "listbox"); ul.id = id + "-u"; ul.hidden = true; btn.setAttribute("aria-controls", ul.id);
  sel.replaceWith(w); sel.classList.add("sel-n"); sel.tabIndex = -1; sel.setAttribute("aria-hidden", "true");
  w.append(sel, btn, ul);
  let hi = -1;
  const itens = () => [...ul.children];
  const pinta = () => itens().forEach((li, i) => { li.classList.toggle("on", i === sel.selectedIndex); li.classList.toggle("hi", i === hi); li.setAttribute("aria-selected", i === sel.selectedIndex); });
  const montar = () => {
    txt.textContent = (sel.selectedOptions[0] || {}).textContent || "";
    ul.replaceChildren(...[...sel.options].map((o, i) => {
      const li = document.createElement("li"); li.setAttribute("role", "option"); li.id = id + "-o" + i;
      li.append(Object.assign(document.createElement("span"), { textContent: o.textContent })); li.insertAdjacentHTML("beforeend", tick);
      li.onmousedown = e => e.preventDefault();
      li.onclick = () => escolher(i); li.onmousemove = () => { hi = i; pinta(); };
      return li;
    })); pinta();
  };
  const abrir = () => {
    if (!ul.hidden) return;
    ul.hidden = false; w.classList.add("open"); btn.setAttribute("aria-expanded", "true");
    const r = btn.getBoundingClientRect(); ul.classList.toggle("up", innerHeight - r.bottom < 280 && r.top > 280);
    hi = sel.selectedIndex; pinta(); const li = itens()[hi]; if (li) li.scrollIntoView({ block: "nearest" });
  };
  const fechar = () => { ul.hidden = true; w.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); btn.removeAttribute("aria-activedescendant"); };
  const escolher = i => {
    fechar(); btn.focus(); if (i === sel.selectedIndex) return;
    sel.selectedIndex = i; txt.textContent = sel.options[i].textContent; pinta();
    sel.dispatchEvent(new Event("input", { bubbles: true })); sel.dispatchEvent(new Event("change", { bubbles: true }));
  };
  const ir = d => { const n = itens().length; hi = (hi + d + n) % n; pinta(); const li = itens()[hi]; li.scrollIntoView({ block: "nearest" }); btn.setAttribute("aria-activedescendant", li.id); };
  btn.onclick = () => ul.hidden ? abrir() : fechar();
  btn.onkeydown = e => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (ul.hidden) abrir(); else ir(e.key === "ArrowDown" ? 1 : -1); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (ul.hidden) abrir(); else escolher(hi < 0 ? sel.selectedIndex : hi); }
    else if (e.key === "Escape" && !ul.hidden) { e.preventDefault(); fechar(); }
    else if (e.key === "Tab") fechar();
    else if (e.key === "Home" && !ul.hidden) { e.preventDefault(); hi = -1; ir(1); }
    else if (e.key === "End" && !ul.hidden) { e.preventDefault(); hi = 0; ir(-1); }
  };
  document.addEventListener("pointerdown", e => { if (!w.contains(e.target)) fechar(); });
  sel.addEventListener("change", () => { txt.textContent = (sel.selectedOptions[0] || {}).textContent || ""; pinta(); });
  new MutationObserver(montar).observe(sel, { childList: true });
  montar();
}

function varrer(raiz) {
  if (!raiz.querySelectorAll) return;
  raiz.querySelectorAll('input[type=number]:not([data-ui])').forEach(numero);
  raiz.querySelectorAll("select:not([data-ui])").forEach(lista);
}
varrer(document);
new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) { if (n.matches && n.matches("input[type=number]:not([data-ui])")) numero(n); else if (n.matches && n.matches("select:not([data-ui])")) lista(n); else varrer(n); } })))
  .observe(document.body, { childList: true, subtree: true });
})();
