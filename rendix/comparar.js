// Comparar dois bancos lado a lado, com o mesmo valor, aporte e prazo.
(() => {
const $ = i => document.getElementById(i);
const el = (t, p = {}, ...f) => { const e = Object.assign(document.createElement(t), p); e.append(...f); return e; };
const NS = "http://www.w3.org/2000/svg";
const bancos = Object.keys(B), logo = b => (typeof LOGOS !== "undefined" && LOGOS[b]) || "";
const estado = { a: ["Nubank", 0], b: ["PicPay", 0], ini: 5000, apo: 300, m: 12 };
const nav = document.querySelector("nav"), ref = nav.querySelector('a[href="#melhor"]');
const link = el("a", { href: "#comparar", textContent: "Comparar" });
(ref ? ref.after(link) : nav.append(link));

const css = el("style", { textContent: `
.cp{display:grid;gap:18px}.cp h2{margin:0}.cp-ctl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;padding:18px;border-radius:20px;background:#161616;border:1.5px solid #2e2e2e}
.cp-ctl>div{display:flex;flex-direction:column;gap:6px;justify-content:flex-end}.cp-ctl label{margin:0}
.cp-per{display:flex;gap:6px;flex-wrap:wrap}.cp-per button{padding:9px 14px;border-radius:99px;background:#1d1d1d;color:#ddd;border:1.5px solid #3a3a3a;font:600 13px Inter,system-ui,sans-serif}.cp-per button:hover{transform:none;background:#262626;color:#fff}.cp-per button[aria-pressed=true]{background:var(--y);color:#101010;border-color:var(--y)}
.cp-duo{display:grid;grid-template-columns:1fr auto 1fr;gap:12px;align-items:stretch}
.cp-vs{align-self:center;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:#101010;border:2px solid var(--y);color:var(--y);font:700 14px "Space Grotesk",sans-serif}
.cp-c{display:grid;gap:12px;align-content:start;padding:18px;border-radius:22px;background:linear-gradient(160deg,#1d1d1d,#141414);border:1.5px solid #333;position:relative;min-width:0}
.cp-c.v{border-color:var(--y);box-shadow:0 0 0 1px rgba(255,229,0,.18),0 18px 50px rgba(255,229,0,.08)}
.cp-win{position:absolute;top:-12px;right:16px;padding:4px 12px;border-radius:99px;background:linear-gradient(90deg,#FFE500,#FFB800);color:#101010;font:700 11px "Space Grotesk",sans-serif;letter-spacing:.06em}
.cp-h{display:flex;align-items:center;gap:12px}.cp-h img{width:44px;height:44px;border-radius:50%;object-fit:cover;background:#fff;flex:none}.cp-h b{font:700 19px "Space Grotesk",sans-serif;color:#fff;overflow-wrap:anywhere}
.cp-c label{margin:0}.cp-big{font:700 clamp(26px,4vw,36px)/1.1 "Space Grotesk",sans-serif;color:var(--y);overflow-wrap:anywhere}.cp-c.v .cp-big{color:#fff}
.cp-l{display:block!important;margin:0}.cp-l div{display:flex;justify-content:space-between;gap:10px;padding:9px 0;border-top:1px solid #272727;font-size:14px}.cp-l dt{color:#aaa}.cp-l dd{margin:0;font-weight:600;text-align:right}
.cp-n{margin:0;color:#9a9a9a;font-size:12.5px;line-height:1.4;min-height:1.4em}
.cp-res{padding:16px 18px;border-radius:18px;background:rgba(255,229,0,.09);border:1.5px solid rgba(255,229,0,.4);color:#f1ecb0;line-height:1.5}.cp-res b{color:#fff}
.cp-g{padding:16px;border-radius:20px;background:#161616;border:1.5px solid #2e2e2e}.cp-g svg{width:100%;height:auto;display:block}.cp-lg{display:flex;gap:16px;flex-wrap:wrap;margin-top:8px;font-size:13px;color:#ccc}.cp-lg i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:6px;vertical-align:-1px}
@media(max-width:760px){.cp-ctl{grid-template-columns:1fr}.cp-duo{grid-template-columns:1fr;gap:18px}.cp-vs{justify-self:center;margin:-6px 0}}` });
document.head.append(css);

function seletor(lado) {
  const cor = lado === "a" ? "#FF1478" : "#3BA0FF";
  const sb = el("select", { id: "cp-b" + lado, "aria-label": "Banco " + lado.toUpperCase() }), sp = el("select", { id: "cp-p" + lado, "aria-label": "Produto do banco " + lado.toUpperCase() });
  sb.append(...bancos.map(b => el("option", { value: b, textContent: b })));
  const nome = el("b"), img = el("img", { alt: "", width: 44, height: 44 }), nota = el("p", { className: "cp-n" }), big = el("div", { className: "cp-big" }), lista = el("dl", { className: "cp-l" }), win = el("span", { className: "cp-win", hidden: true, textContent: "RENDE MAIS" });
  const card = el("div", { className: "cp-c" }, win, el("div", { className: "cp-h" }, img, nome),
    el("div", {}, el("label", { htmlFor: sb.id, textContent: "Banco" }), sb), el("div", {}, el("label", { htmlFor: sp.id, textContent: "Produto" }), sp), nota,
    el("div", {}, el("small", { className: "m", textContent: "Você terá no fim (líquido)" }), big), lista);
  const preencherProdutos = () => { sp.replaceChildren(...B[sb.value].map((p, i) => el("option", { value: i, textContent: p[0] }))); sp.value = estado[lado][1]; };
  sb.onchange = () => { estado[lado] = [sb.value, 0]; preencherProdutos(); calc(); };
  sp.onchange = () => { estado[lado] = [sb.value, +sp.value]; calc(); };
  sb.value = estado[lado][0]; preencherProdutos();
  return { card, cor, nome, img, nota, big, lista, win, sb, sp };
}
const A = seletor("a"), Bn = seletor("b");
const vIni = el("input", { id: "cp-ini", type: "number", min: 0, value: estado.ini, inputMode: "decimal" }), vApo = el("input", { id: "cp-apo", type: "number", min: 0, value: estado.apo, inputMode: "decimal" });
const per = el("div", { className: "cp-per", id: "cp-per" }, ...[[3, "3 meses"], [6, "6 meses"], [12, "1 ano"], [24, "2 anos"], [60, "5 anos"]].map(([m, t]) => el("button", { type: "button", textContent: t, ariaPressed: String(m === estado.m), onclick: () => { estado.m = m; per.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x.textContent === t)); calc(); } })));
const res = el("p", { className: "cp-res", ariaLive: "polite" }), graf = el("div", { className: "cp-g" }), cdiNota = el("small", { className: "m" });
const troca = el("button", { type: "button", className: "mini", textContent: "Trocar A e B", onclick: () => { const t = estado.a; estado.a = estado.b; estado.b = t; A.sb.value = estado.a[0]; Bn.sb.value = estado.b[0]; A.sb.dispatchEvent(new Event("change")); } });
const view = el("div", { className: "view", id: "v-comparar", hidden: true }, el("section", { className: "cp" },
  el("h2", {}, "Compare ", el("b", { textContent: "dois bancos" })), el("p", { className: "m", textContent: "Mesmo valor, mesmo aporte, mesmo prazo. Veja qual rende mais." }),
  el("div", { className: "cp-ctl" }, el("div", {}, el("label", { htmlFor: "cp-ini", textContent: "Quanto vai guardar (R$)" }), vIni), el("div", {}, el("label", { htmlFor: "cp-apo", textContent: "Aporte por mês (R$)" }), vApo), el("div", {}, el("label", { textContent: "Prazo" }), per)),
  el("div", { className: "cp-duo" }, A.card, el("div", { className: "cp-vs", textContent: "VS" }), Bn.card), res, graf, el("div", {}, troca), cdiNota,
  el("small", { className: "m", textContent: "Estimativa com CDI constante, sem IOF. Taxas conferidas em fontes públicas e sujeitas a mudança: confirme no app do banco." })));
const w = document.querySelector(".w");
w.insertBefore(view, w.querySelector(":scope > small"));
[vIni, vApo].forEach(i => i.addEventListener("input", calc));

const num = i => Math.max(0, +i.value || 0);
const brl = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
function rodar(lado) {
  const p = B[lado.sb.value][+lado.sp.value || 0] || B[lado.sb.value][0], cdi = +($("cdi") || {}).value || 13.65;
  return { p, s: sim(p, p === P ? 0 : p[1], num(vIni), num(vApo), estado.m, cdi), cdi };
}
function calc() {
  const ra = rodar(A), rb = rodar(Bn), m = estado.m;
  for (const [L, r] of [[A, ra], [Bn, rb]]) {
    L.nome.textContent = L.sb.value; L.img.src = logo(L.sb.value); L.img.hidden = !L.img.src;
    L.nota.textContent = r.p[3] || (r.p === P ? "Isenta de IR." : "");
    L.big.textContent = brl(r.s.net);
    const pc = r.p === P ? "poupança" : r.p[1] + "% do CDI";
    L.lista.replaceChildren(...[["Rendimento", pc], ["Você colocou", brl(r.s.inv)], ["Lucro líquido", brl(r.s.net - r.s.inv)], ["Imposto de Renda", "− " + brl(r.s.ir)], ["Rende no 1º mês (bruto)", brl(r.s.first)]].map(([k, v]) => el("div", {}, el("dt", { textContent: k }), el("dd", { textContent: v }))));
  }
  const d = ra.s.net - rb.s.net, empate = Math.abs(d) < 0.005;
  A.card.classList.toggle("v", !empate && d > 0); Bn.card.classList.toggle("v", !empate && d < 0);
  A.win.hidden = !(!empate && d > 0); Bn.win.hidden = !(!empate && d < 0);
  const prazo = m < 12 ? m + (m > 1 ? " meses" : " mês") : (m / 12).toString().replace(".", ",") + (m === 12 ? " ano" : " anos");
  res.replaceChildren(...(empate ? ["Empate: os dois rendem o mesmo valor em " + prazo + "."] : [el("b", { textContent: (d > 0 ? A.sb.value : Bn.sb.value) + " (" + (d > 0 ? ra.p[0] : rb.p[0]) + ")" }), " rende ", el("b", { textContent: brl(Math.abs(d)) }), " a mais em " + prazo + ", já descontado o Imposto de Renda."]));
  cdiNota.textContent = "CDI usado: " + ra.cdi.toFixed(2).replace(".", ",") + "% ao ano (o mesmo do simulador).";
  desenhar(ra, rb);
}
function desenhar(ra, rb) {
  const W = Math.max(280, Math.min(760, graf.clientWidth - 32 || 600)), H = 220, pad = { l: 8, r: 8, t: 14, b: 14 }, n = ra.s.h.length - 1;
  const ga = ra.s.h.map(e => e[0] - e[1]), gb = rb.s.h.map(e => e[0] - e[1]), max = Math.max(...ga, ...gb, 1);
  const X = i => pad.l + i / Math.max(n, 1) * (W - pad.l - pad.r), Y = v => H - pad.b - v / max * (H - pad.b - pad.t);
  const svg = document.createElementNS(NS, "svg"); svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("role", "img"); svg.setAttribute("aria-label", "Rendimento acumulado nos dois bancos");
  const linha = (h, cor) => { const pl = document.createElementNS(NS, "polyline"); pl.setAttribute("points", h.map((v, i) => X(i).toFixed(1) + "," + Y(v).toFixed(1)).join(" ")); pl.setAttribute("fill", "none"); pl.setAttribute("stroke", cor); pl.setAttribute("stroke-width", 3); pl.setAttribute("stroke-linejoin", "round"); pl.setAttribute("stroke-linecap", "round"); return pl; };
  const base = document.createElementNS(NS, "line"); base.setAttribute("x1", pad.l); base.setAttribute("x2", W - pad.r); base.setAttribute("y1", H - pad.b); base.setAttribute("y2", H - pad.b); base.setAttribute("stroke", "#333");
  svg.append(base, linha(gb, Bn.cor), linha(ga, A.cor));
  graf.replaceChildren(el("small", { className: "m", textContent: "Rendimento acumulado (bruto, antes do IR)" }), svg, el("div", { className: "cp-lg" }, ...[[A.cor, A.sb.value + ": " + brl(ga[n])], [Bn.cor, Bn.sb.value + ": " + brl(gb[n])]].map(([c, t]) => el("span", {}, el("i", { style: "background:" + c }), t))));
}
function rota() {
  if (location.hash !== "#comparar") { view.hidden = true; link.removeAttribute("aria-current"); return; }
  document.querySelectorAll(".view").forEach(v => v.hidden = v !== view);
  document.querySelectorAll("nav a[aria-current]").forEach(a => a.removeAttribute("aria-current"));
  link.setAttribute("aria-current", "page"); calc(); scrollTo(0, 0);
}
addEventListener("hashchange", () => setTimeout(rota)); addEventListener("resize", () => { if (!view.hidden) calc(); });
rota();
})();
