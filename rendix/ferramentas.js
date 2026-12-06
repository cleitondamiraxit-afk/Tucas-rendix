(() => {
// ===== AJUSTE AQUI =====
const MOSTRAR_SELO_VIP = true;   // false esconde os selos FULL e o aviso
const VIP = ["independencia", "lci", "parcelado", "reserva"];   // ferramentas exclusivas do plano pago (Rendix Full)
// =======================
const el = (t, p = {}, ...f) => { const e = Object.assign(document.createElement(t), p); e.append(...f); return e; };
const BRL = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const NUM = (v, c = 2) => v.toLocaleString("pt-BR", { minimumFractionDigits: c, maximumFractionDigits: c });
const cdiAno = () => { const e = document.getElementById("cdi"); return e && +e.value > 0 ? +e.value : 13.65; };
const aliq = dias => dias <= 180 ? .225 : dias <= 360 ? .2 : dias <= 720 ? .175 : .15;
const tempo = m => {
  if (m < 12) return m + (m === 1 ? " mês" : " meses");
  const a = Math.floor(m / 12), r = m % 12;
  return a + (a === 1 ? " ano" : " anos") + (r ? " e " + r + (r === 1 ? " mês" : " meses") : "");
};
// Mesma conta do simulador: aporte no fim de cada mês, IR regressivo por aplicação.
function liquido(ini, apo, m, pct, cdi) {
  const d = Math.pow(1 + cdi / 100, 1 / 252) - 1, r = Math.pow(1 + d * pct / 100, 21) - 1;
  let bruto = 0, ir = 0;
  for (let k = 0; k <= m; k++) {
    const c = k === 0 ? ini : apo, v = c * Math.pow(1 + r, m - k);
    bruto += v; ir += (v - c) * aliq((m - k) * 365 / 12);
  }
  return { investido: ini + apo * m, bruto, liquido: bruto - ir };
}
const nota = () => "Usa CDI de " + NUM(cdiAno()) + "% ao ano e IR regressivo. É uma estimativa educativa, não recomendação de investimento.";

const FERRAMENTAS = [
{ id: "metas", titulo: "Quanto guardar por mês", desc: "Diga a meta e o prazo. Mostramos o valor mensal.",
  campos: [["meta", "Meta (R$)", 10000], ["ini", "Já tenho (R$)", 0], ["meses", "Prazo (meses)", 24, 1, 600], ["pct", "Rendimento (% do CDI)", 100, 0, 200]],
  calc: v => {
    const cdi = cdiAno();
    if (v.ini >= v.meta) return { destaque: "Você já chegou lá", sub: "O valor que você tem cobre a meta.", linhas: [] };
    let lo = 0, hi = v.meta;
    for (let i = 0; i < 50; i++) { const mid = (lo + hi) / 2; if (liquido(v.ini, mid, v.meses, v.pct, cdi).liquido >= v.meta) hi = mid; else lo = mid; }
    const r = liquido(v.ini, hi, v.meses, v.pct, cdi);
    return { destaque: BRL(hi) + " por mês", sub: "para juntar " + BRL(v.meta) + " em " + tempo(v.meses),
      linhas: [["Você coloca no total", BRL(r.investido)], ["Rendimento líquido", BRL(r.liquido - r.investido)], ["Sem render, seriam", BRL((v.meta - v.ini) / v.meses) + " por mês"]], nota: nota() };
  } },
{ id: "reserva", titulo: "Reserva de emergência", desc: "Quanto você precisa ter guardado e em quanto tempo chega lá.",
  campos: [["gastos", "Gastos mensais (R$)", 3000], ["perfil", "Seu perfil de renda", 6, [[3, "Servidor público (3 meses)"], [6, "CLT ou renda estável (6 meses)"], [12, "Autônomo ou renda variável (12 meses)"]]], ["guardado", "Já guardado (R$)", 0], ["aporte", "Posso guardar por mês (R$)", 300]],
  calc: v => {
    const alvo = v.gastos * v.perfil, falta = Math.max(0, alvo - v.guardado);
    if (!alvo) return { destaque: BRL(0), sub: "Informe seus gastos mensais.", linhas: [] };
    let t = "Você já tem a reserva completa";
    if (falta > 0) {
      if (!v.aporte) t = "Informe quanto pode guardar por mês";
      else { let m = 0; for (let k = 1; k <= 600; k++) if (liquido(v.guardado, v.aporte, k, 100, cdiAno()).liquido >= alvo) { m = k; break; } t = m ? tempo(m) : "Mais de 50 anos"; }
    }
    return { destaque: BRL(alvo), sub: "reserva ideal: " + v.perfil + " meses de gastos", linhas: [["Já guardado", BRL(v.guardado)], ["Falta", BRL(falta)], ["Tempo para completar", t]],
      nota: "Deixe a reserva em caixinha com liquidez diária a 100% do CDI ou no Tesouro Selic. Ela serve para emergência, não para render mais." };
  } },
{ id: "independencia", titulo: "Independência financeira", desc: "Quanto juntar para viver de renda e se o seu plano chega lá.",
  campos: [["renda", "Renda mensal desejada, em valores de hoje (R$)", 5000], ["idade1", "Idade atual", 25, 0, 100], ["idade2", "Idade para viver de renda", 55, 1, 120], ["guardado", "Já guardado (R$)", 0], ["aporte", "Guardo por mês (R$)", 500], ["retorno", "Retorno líquido acima da inflação (% ao ano)", 5, 0, 30]],
  calc: v => {
    const a = v.idade2 - v.idade1, ra = v.retorno / 100;
    if (a <= 0) return { destaque: "Ajuste as idades", sub: "A idade para viver de renda precisa ser maior que a atual.", linhas: [] };
    if (ra <= 0) return { destaque: "Ajuste o retorno", sub: "Use um retorno acima de 0%.", linhas: [] };
    const rm = Math.pow(1 + ra, 1 / 12) - 1, f = Math.pow(1 + rm, a * 12);
    const nec = v.renda * 12 / ra, proj = v.guardado * f + v.aporte * (f - 1) / rm;
    const apNec = Math.max(0, (nec - v.guardado * f) * rm / (f - 1));
    return { destaque: proj >= nec ? "Você chega lá" : "Faltam " + BRL(nec - proj), sub: "aos " + v.idade2 + " anos, em valores de hoje",
      linhas: [["Patrimônio necessário", BRL(nec)], ["Patrimônio projetado", BRL(proj)], ["Renda mensal que ele gera", BRL(proj * ra / 12)], ["Aporte mensal necessário", BRL(apNec)]],
      nota: "Supõe viver só do rendimento, sem gastar o patrimônio. Os valores são em dinheiro de hoje, e o retorno é depois da inflação e dos impostos. Retornos reais variam muito." };
  } },
{ id: "lci", titulo: "CDB x LCI/LCA", desc: "Compare um CDB tributado com uma LCI ou LCA isenta de IR.",
  campos: [["valor", "Valor aplicado (R$)", 10000], ["meses", "Prazo (meses)", 12, 1, 120], ["cdb", "CDB paga (% do CDI)", 100, 0, 300], ["lci", "LCI/LCA paga (% do CDI)", 90, 0, 300]],
  calc: v => {
    const d = Math.pow(1 + cdiAno() / 100, 1 / 252) - 1, al = aliq(v.meses * 365 / 12);
    const ganho = p => v.valor * (Math.pow(Math.pow(1 + d * p / 100, 21), v.meses) - 1);
    const cdbL = ganho(v.cdb) * (1 - al), lciL = ganho(v.lci);
    let lo = 0, hi = 400;
    for (let i = 0; i < 50; i++) { const mid = (lo + hi) / 2; if (ganho(mid) * (1 - al) >= lciL) hi = mid; else lo = mid; }
    const dif = Math.abs(cdbL - lciL);
    return { destaque: dif < .005 ? "Empate" : lciL > cdbL ? "LCI/LCA rende mais" : "CDB rende mais", sub: "diferença de " + BRL(dif) + " em " + tempo(v.meses),
      linhas: [["Ganho líquido do CDB", BRL(cdbL)], ["Ganho da LCI/LCA", BRL(lciL)], ["IR cobrado no CDB", NUM(al * 100, 1) + "%"], ["CDB precisa pagar para empatar", "≈ " + NUM(hi, 0) + "% do CDI"]],
      nota: "LCI e LCA costumam ter carência e raramente têm liquidez diária. O FGC cobre até R$ 250 mil por CPF e instituição. " + nota() };
  } },
{ id: "parcelado", titulo: "Parcelado ou à vista?", desc: "Descubra os juros escondidos e o que compensa mais.",
  campos: [["avista", "Preço à vista (R$)", 1000], ["parcelas", "Número de parcelas", 10, 1, 120], ["parcela", "Valor de cada parcela (R$)", 120], ["rende", "Seu dinheiro rende (% ao mês)", ((Math.pow(1 + cdiAno() / 100, 1 / 12) - 1) * 100 * .825).toFixed(2), 0, 10]],
  calc: v => {
    const n = Math.max(1, Math.round(v.parcelas)), total = n * v.parcela, r = v.rende / 100;
    if (v.avista <= 0) return { destaque: "Informe o preço", sub: "Digite o preço à vista.", linhas: [] };
    let i = 0;
    if (total > v.avista) { let lo = 0, hi = 1; for (let k = 0; k < 60; k++) { const mid = (lo + hi) / 2; if (v.parcela * (1 - Math.pow(1 + mid, -n)) / mid > v.avista) lo = mid; else hi = mid; } i = (lo + hi) / 2; }
    const pv = r > 0 ? v.parcela * (1 - Math.pow(1 + r, -n)) / r : total, dif = Math.abs(v.avista - pv);
    return { destaque: dif < .005 ? "Empate" : pv < v.avista ? "Parcelar compensa" : "À vista compensa", sub: "diferença de " + BRL(dif) + " em dinheiro de hoje",
      linhas: [["Total parcelado", BRL(total)], ["Juros embutidos", total > v.avista ? BRL(total - v.avista) : "Sem juros"], ["Juros da loja", total > v.avista ? NUM(i * 100) + "% ao mês" : "0%"], ["Parcelas em dinheiro de hoje", BRL(pv)]],
      nota: "Parcelar só vale se o dinheiro ficar investido e você não atrasar nenhuma parcela. O rendimento sugerido é o CDI com IR de 17,5%: ajuste para a sua realidade." };
  } },
{ id: "inflacao", titulo: "Inflação e poder de compra", desc: "Veja quanto o dinheiro parado perde com o tempo.",
  campos: [["valor", "Valor hoje (R$)", 1000], ["anos", "Daqui a quantos anos", 10, 1, 60], ["inflacao", "Inflação (% ao ano)", 4.5, 0, 50], ["rend", "Rendimento líquido (% ao ano)", 10, 0, 50]],
  calc: v => {
    const f = Math.pow(1 + v.inflacao / 100, v.anos), inv = v.valor * Math.pow(1 + v.rend / 100, v.anos);
    return { destaque: BRL(v.valor / f), sub: "é o poder de compra de " + BRL(v.valor) + " daqui a " + v.anos + (v.anos === 1 ? " ano" : " anos"),
      linhas: [["Para manter o poder de compra", BRL(v.valor * f)], ["Se render " + NUM(v.rend, 1) + "% ao ano", BRL(inv)], ["Em dinheiro de hoje", BRL(inv / f)], ["Ganho real por ano", NUM(((1 + v.rend / 100) / (1 + v.inflacao / 100) - 1) * 100) + "%"]],
      nota: "A inflação é uma suposição constante. Confira o IPCA atual no site do IBGE." };
  } },
{ id: "orcamento", titulo: "Orçamento 50/30/20", desc: "Divida sua renda entre necessidades, desejos e o que guardar.",
  campos: [["renda", "Renda líquida mensal (R$)", 3000], ["necess", "Gasto com necessidades, opcional (R$)", 0], ["desejos", "Gasto com desejos, opcional (R$)", 0]],
  calc: v => {
    const r = v.renda, linhas = [["Necessidades (50%)", BRL(r * .5)], ["Desejos (30%)", BRL(r * .3)], ["Guardar e quitar dívidas (20%)", BRL(r * .2)],
      ["Guardando isso por 1 ano", BRL(liquido(0, r * .2, 12, 100, cdiAno()).liquido)]];
    if (v.necess + v.desejos > 0) linhas.push(["Seus gastos informados", BRL(v.necess + v.desejos)], ["Sobra por mês", BRL(r - v.necess - v.desejos)]);
    return { destaque: BRL(r * .2) + " por mês", sub: "para guardar, pela regra 50/30/20", linhas, nota: "Necessidades: moradia, comida, transporte, saúde. Desejos: lazer e compras. O ano de poupança usa 100% do CDI. " + nota() };
  } }
];

document.head.append(el("style", { textContent: ".fcards{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin-top:14px}.fcard{display:grid;gap:6px;text-align:left;background:#1b1b1b;color:#fff;border:1px solid #383838;border-radius:16px;padding:18px;font-weight:600}.fcard:hover{background:#222;color:#fff;border-color:var(--y);transform:translateY(-3px)}.fcard b{font:700 18px 'Space Grotesk',sans-serif;color:var(--y)}.fcard span{font:400 14px Inter,sans-serif;color:#bdbdbd}.vip{justify-self:start;background:var(--p);color:#fff;border-radius:99px;padding:2px 10px;font:700 11px 'Space Grotesk',sans-serif;letter-spacing:.06em}.fvoltar{padding:8px 16px;font-size:14px;margin-bottom:12px}.fgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:0 16px}.fres{margin-top:20px;padding:18px;border-radius:16px;background:#101010;border:1px solid #333}.fres .big{font-size:clamp(26px,5vw,38px)}.fres dl{margin-top:14px}@media(max-width:760px){nav,nav.rolou{position:static}}" }));

const hub = el("section"), painel = el("section", { hidden: true });
const view = el("div", { className: "view", id: "v-ferramentas", hidden: true }, hub, painel);
const w = document.querySelector(".w");
w.insertBefore(view, w.querySelector(":scope > small"));
const link = el("a", { href: "#ferramentas", textContent: "Ferramentas" });
document.querySelector('nav a[href="#investir"]').before(link);

function abrirHub() { hub.hidden = false; painel.hidden = true; }
function abrir(t) {
  if (VIP.includes(t.id) && window.rendixTravado && window.rendixTravado()) {
    hub.hidden = true; painel.hidden = false;
    painel.replaceChildren(el("button", { type: "button", className: "fvoltar", textContent: "← Todas as ferramentas", onclick: abrirHub }), window.rendixTrava(t.titulo));
    scrollTo(0, 0); return;
  }
  const saida = el("div"), entradas = {};
  saida.setAttribute("aria-live", "polite");
  const calcular = () => {
    const v = {};
    t.campos.forEach(([id, , , a, b]) => {
      const x = +entradas[id].value;
      v[id] = Array.isArray(a) ? x : Math.max(a ?? 0, Math.min(b ?? 1e12, x || 0));
    });
    const r = t.calc(v);
    saida.replaceChildren(el("div", { className: "fres" }, el("div", { className: "big", textContent: r.destaque }), el("div", { className: "m", textContent: r.sub || "" }),
      ...(r.linhas.length ? [el("dl", {}, ...r.linhas.flatMap(([k, x]) => [el("dt", { textContent: k }), el("dd", { textContent: x })]))] : []),
      ...(r.nota ? [el("p", {}, el("small", { textContent: r.nota }))] : [])));
  };
  const campos = t.campos.map(([id, rotulo, valor, a, b]) => {
    const dom = "f-" + t.id + "-" + id;
    const c = Array.isArray(a) ? el("select", { id: dom }, ...a.map(([val, txt]) => el("option", { value: val, textContent: txt, selected: val === valor })))
      : el("input", { id: dom, type: "number", inputMode: "decimal", step: "any", min: a ?? 0, max: b ?? "", value: valor });
    entradas[id] = c; c.addEventListener("input", calcular);
    return el("div", {}, el("label", { htmlFor: dom, textContent: rotulo }), c);
  });
  hub.hidden = true; painel.hidden = false;
  painel.replaceChildren(el("button", { type: "button", className: "fvoltar", textContent: "← Todas as ferramentas", onclick: abrirHub }),
    el("h2", { textContent: t.titulo }), el("p", { className: "m", textContent: t.desc }), el("div", { className: "fgrid" }, ...campos), saida);
  calcular(); scrollTo(0, 0);
}
hub.append(el("h2", { textContent: "Ferramentas" }), el("p", { className: "m", textContent: "Calculadoras para planejar suas finanças. Escolha uma." }),
  ...(MOSTRAR_SELO_VIP ? [el("p", {}, el("small", { textContent: "Ferramentas com o selo FULL são para assinantes do Rendix Full (R$ 2,99 por mês)." }))] : []),
  el("div", { className: "fcards" }, ...FERRAMENTAS.map(t => el("button", { type: "button", className: "fcard", onclick: () => abrir(t) },
    ...(MOSTRAR_SELO_VIP && VIP.includes(t.id) ? [el("span", { className: "vip", textContent: "FULL" })] : []), el("b", { textContent: t.titulo }), el("span", { textContent: t.desc })))));

link.onclick = abrirHub;
function rota() {
  if (location.hash === "#ferramentas") {
    document.querySelectorAll(".view").forEach(v => v.hidden = v !== view);
    document.querySelectorAll("nav a[aria-current]").forEach(a => a.removeAttribute("aria-current"));
    link.setAttribute("aria-current", "page");
  } else { view.hidden = true; link.removeAttribute("aria-current"); }
}
addEventListener("hashchange", rota); addEventListener("rendix-acesso", () => { if (!painel.hidden) abrirHub(); }); rota();
})();
