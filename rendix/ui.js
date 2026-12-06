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
