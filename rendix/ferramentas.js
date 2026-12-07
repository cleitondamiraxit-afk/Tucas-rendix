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
  } },
{ id: "moedas", titulo: "Conversor de moedas", desc: "Dólar, euro, kwanza e todas as outras moedas do mundo.", custom: true }
];

document.head.append(el("style", { textContent: ".fcards{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin-top:14px}.fcard{display:grid;gap:6px;text-align:left;background:#1b1b1b;color:#fff;border:1px solid #383838;border-radius:16px;padding:18px;font-weight:600}.fcard:hover{background:#222;color:#fff;border-color:var(--y);transform:translateY(-3px)}.fcard b{font:700 18px 'Space Grotesk',sans-serif;color:var(--y)}.fcard span{font:400 14px Inter,sans-serif;color:#bdbdbd}.vip{justify-self:start;background:var(--p);color:#fff;border-radius:99px;padding:2px 10px;font:700 11px 'Space Grotesk',sans-serif;letter-spacing:.06em}.fvoltar{padding:8px 16px;font-size:14px;margin-bottom:12px}.fgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:0 16px}.fres{margin-top:20px;padding:18px;border-radius:16px;background:#101010;border:1px solid #333}.fres .big{font-size:clamp(26px,5vw,38px)}.fres dl{margin-top:14px}@media(max-width:760px){nav,nav.rolou{position:static}}" }));
const IC = {
  metas: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/>',
  reserva: '<path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  independencia: '<circle cx="12" cy="14" r="4"/><path d="M12 4v3M4.6 8.6l2 2M19.4 8.6l-2 2M2 19h20"/>',
  lci: '<path d="M7 4v16M17 4v16M3 8l4-4 4 4M13 16l4 4 4-4"/>',
  parcelado: '<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10.5h18M7 15h4"/>',
  inflacao: '<path d="M3 7l6 6 4-4 8 8"/><path d="M15 17h6v-6"/>',
  moedas: '<circle cx="12" cy="12" r="9"/><path d="M14.6 9.4c-.5-.9-1.4-1.4-2.6-1.4-1.4 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2c-1.2 0-2.1-.5-2.6-1.4M12 6.5V8m0 8v1.5"/>',
  orcamento: '<path d="M12 3v9h9"/><path d="M20.5 15A9 9 0 1 1 9 3.5"/>'
};
const icone = id => { const e = el("span", { className: "fic" }); e.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[id] || IC.metas) + "</svg>"; return e; };
const cadeado = () => { const e = el("span", { className: "fcad" }); e.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>'; return e; };
document.head.append(el("style", { textContent: `
.fcards{grid-template-columns:repeat(auto-fill,minmax(250px,1fr))!important;gap:14px!important}
.fcard{position:relative;overflow:hidden;gap:10px!important;padding:20px!important;background:linear-gradient(160deg,#1f1f1f,#161616)!important;border-radius:20px!important;transition:transform .18s,border-color .18s,box-shadow .18s!important}
.fcard:hover{box-shadow:0 14px 34px rgba(0,0,0,.45),0 0 0 1px var(--y)}
.fcard::after{content:"";position:absolute;right:-40px;top:-40px;width:120px;height:120px;border-radius:50%;background:radial-gradient(circle,rgba(255,229,0,.16),transparent 70%);transition:transform .3s}
.fcard.full::after{background:radial-gradient(circle,rgba(255,20,120,.22),transparent 70%)}.fcard:hover::after{transform:scale(1.4)}
.ftop{display:flex;align-items:center;justify-content:space-between;gap:10px}
.fic{display:grid;place-items:center;width:46px;height:46px;border-radius:14px;background:rgba(255,229,0,.12);color:var(--y);border:1px solid rgba(255,229,0,.3)}
.fcard.full .fic{background:rgba(255,20,120,.14);color:#ff6aa8;border-color:rgba(255,20,120,.4)}
.fic svg{width:24px;height:24px}
.fbadge{display:inline-flex;align-items:center;gap:5px;border-radius:99px;padding:3px 10px;font:700 11px "Space Grotesk",sans-serif;letter-spacing:.06em;background:#2a2a2a;color:#cfcfcf}
.fbadge.f{background:var(--p);color:#fff}.fcad svg{width:12px;height:12px;display:block}
.fcard .fgo{margin-top:4px;font:700 13px "Space Grotesk",sans-serif!important;color:var(--y)!important}
.fcard .fgo i{display:inline-block;font-style:normal;transition:transform .18s}.fcard:hover .fgo i{transform:translateX(4px)}
.fgrid{align-items:end;row-gap:6px}.fgrid>div{display:flex;flex-direction:column;justify-content:flex-end;gap:6px;margin-bottom:8px}.fgrid>div>label{margin:0;line-height:1.25}
.mo{display:grid;gap:16px}.mo-row{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:12px;align-items:end}
.mo-row>div{display:flex;flex-direction:column;gap:6px;position:relative}.mo-row label{margin:0}
.mo-troca{width:46px;height:46px;padding:0;border-radius:50%;display:grid;place-items:center;background:#222;color:var(--y);border:1.5px solid #3a3a3a;font-size:20px}.mo-troca:hover{transform:rotate(180deg);background:#2c2c2c}
.mo-cb input{width:100%}.mo-lista{position:absolute;left:0;right:0;top:calc(100% + 6px);z-index:50;margin:0;padding:6px;list-style:none;background:#1b1b1b;border:1.5px solid #3a3a3a;border-radius:16px;box-shadow:0 18px 40px rgba(0,0,0,.6);max-height:300px;overflow:auto}
.mo-lista li{display:flex;gap:10px;align-items:baseline;padding:9px 12px;border-radius:10px;cursor:pointer;color:#ddd}.mo-lista li b{color:var(--y);min-width:42px}.mo-lista li small{color:#999;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mo-lista li:hover,.mo-lista li.on{background:#2a2a2a}.mo-lista .vazio{cursor:default;color:#999}
.mo-res{padding:22px;border-radius:20px;background:linear-gradient(150deg,rgba(255,229,0,.1),#121212 55%);border:1.5px solid rgba(255,229,0,.35);display:grid;gap:6px}
.mo-res .big{font:700 clamp(28px,6vw,44px)/1.1 "Space Grotesk",sans-serif;color:var(--y);overflow-wrap:anywhere}.mo-res .de{color:#cfcfcf}
.mo-pop{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px}
.mo-pop button{display:flex;justify-content:space-between;gap:10px;align-items:baseline;text-align:left;padding:11px 14px;border-radius:14px;background:#151515;color:#eee;border:1.5px solid #2c2c2c;font:600 14px Inter,system-ui,sans-serif}.mo-pop button:hover{transform:none;border-color:var(--y);background:#1c1c1c}.mo-pop button b{color:var(--y);font-weight:700}
@media(max-width:700px){.mo-row{grid-template-columns:1fr}.mo-troca{justify-self:center;transform:rotate(90deg)}.mo-troca:hover{transform:rotate(270deg)}}
.fchips{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0 4px}
.fchips button{padding:8px 16px;border-radius:99px;font:600 13px Inter,system-ui,sans-serif;background:#1d1d1d;color:#ddd;border:1.5px solid #3a3a3a}
.fchips button:hover{transform:none;background:#262626;color:#fff;border-color:#666}.fchips button.on{background:var(--y);color:#101010;border-color:var(--y)}
.fhead{display:flex;align-items:center;gap:14px;margin:6px 0 14px}.fhead .fic{width:54px;height:54px;border-radius:16px;flex:none}.fhead h2{margin:0}.fhead p{margin:2px 0 0}
.fres{margin-top:22px!important;padding:22px!important;border-radius:20px!important;background:linear-gradient(150deg,rgba(255,229,0,.1),#121212 55%)!important;border:1.5px solid rgba(255,229,0,.35)!important}
.fres .big{color:var(--y)}
.fres dl{display:grid;grid-template-columns:1fr auto;gap:0 18px}.fres dt,.fres dd{margin:0;padding:10px 0;border-top:1px solid #2a2a2a}.fres dt{color:#bdbdbd}.fres dd{text-align:right;font-weight:700}
.fcopia{margin-top:12px;padding:9px 16px;border-radius:12px;font:700 13px Inter,system-ui,sans-serif;background:#222;color:#eee;border:1px solid #3a3a3a}.fcopia:hover{transform:none;background:var(--y);color:#101010;border-color:var(--y)}
.fvoltar{background:#1d1d1d!important;color:#ddd!important;border:1px solid #3a3a3a!important;border-radius:12px!important}.fvoltar:hover{transform:none!important;background:#262626!important;color:#fff!important}
.ftrava{display:grid;gap:12px;justify-items:start;padding:24px;border-radius:20px;border:1.5px dashed rgba(255,20,120,.5);background:rgba(255,20,120,.06)}
` }));


window.rendixFerr = FERRAMENTAS.map(t => ({ id: t.id, titulo: t.titulo, full: VIP.includes(t.id) }));
const hub = el("section"), painel = el("section", { hidden: true });
const view = el("div", { className: "view", id: "v-ferramentas", hidden: true }, hub, painel);
const w = document.querySelector(".w");
w.insertBefore(view, w.querySelector(":scope > small"));
const link = el("a", { href: "#ferramentas", textContent: "Ferramentas" });
document.querySelector('nav a[href="#investir"]').before(link);

function copiar(t, r) {
  const b = el("button", { type: "button", className: "fcopia", textContent: "Copiar resumo" });
  b.onclick = async () => {
    const txt = t.titulo + " (Rendix)\n" + r.destaque + (r.sub ? " - " + r.sub : "") + "\n" + r.linhas.map(([k, x]) => k + ": " + x).join("\n");
    try { await navigator.clipboard.writeText(txt); b.textContent = "Copiado"; } catch { b.textContent = "Não consegui copiar"; }
    setTimeout(() => b.textContent = "Copiar resumo", 2000);
  };
  return b;
}

// ===== Conversor de moedas =====
// Cotações aproximadas (por 1 dólar) usadas só se a busca online falhar. O site busca as reais em /api/moedas.
const FALLBACK = {AED:3.6725,AFN:68,ALL:83,AMD:385,ANG:1.79,AOA:912,ARS:1450,AUD:1.52,AWG:1.79,AZN:1.7,BAM:1.7,BBD:2,BDT:122,BGN:1.7,BHD:.376,BIF:2950,BMD:1,BND:1.3,BOB:6.91,BRL:5.4,BSD:1,BTN:88,BWP:13.5,BYN:3.3,BZD:2,CAD:1.38,CDF:2250,CHF:.8,CLP:940,CNY:7.1,COP:3900,CRC:505,CUP:24,CVE:96,CZK:21,DJF:177.7,DKK:6.4,DOP:63,DZD:130,EGP:48,ERN:15,ETB:150,EUR:.86,FJD:2.25,FKP:.75,GBP:.75,GEL:2.7,GHS:11,GIP:.75,GMD:72,GNF:8700,GTQ:7.65,GYD:209,HKD:7.78,HNL:26.3,HTG:131,HUF:335,IDR:16600,ILS:3.2,INR:89,IQD:1310,IRR:42000,ISK:127,JMD:160,JOD:.709,JPY:155,KES:129,KGS:87.5,KHR:4020,KMF:428,KPW:900,KRW:1470,KWD:.307,KYD:.83,KZT:520,LAK:21700,LBP:89500,LKR:305,LRD:183,LSL:17.2,LYD:5.4,MAD:9.2,MDL:17,MGA:4500,MKD:53,MMK:2100,MNT:3600,MOP:8,MRU:40,MUR:46,MVR:15.4,MWK:1750,MXN:18.3,MYR:4.15,MZN:63.9,NAD:17.2,NGN:1450,NIO:36.8,NOK:10.1,NPR:141,NZD:1.73,OMR:.385,PAB:1,PEN:3.37,PGK:4.2,PHP:59,PKR:280,PLN:3.65,PYG:7000,QAR:3.64,RON:4.4,RSD:101,RUB:79,RWF:1450,SAR:3.75,SBD:8.3,SCR:14.5,SDG:600,SEK:9.4,SGD:1.3,SHP:.75,SLE:23,SOS:571,SRD:38,SSP:4600,STN:21.3,SVC:8.75,SYP:13000,SZL:17.2,THB:32.5,TJS:9.3,TMT:3.5,TND:2.95,TOP:2.4,TRY:42.5,TTD:6.78,TWD:31.5,TZS:2450,UAH:42,UGX:3600,USD:1,UYU:40,UZS:12000,VND:26300,VUV:120,WST:2.8,XAF:570,XCD:2.7,XOF:570,XPF:104,YER:250,ZAR:17.2,ZMW:22};
const POPULARES = ["USD", "EUR", "GBP", "AOA", "ARS", "JPY", "CAD", "CHF", "CNY", "MXN", "PYG", "UYU"];
const CH_M = "rendix-moedas-v1";
let cotacao = { rates: FALLBACK, quando: "", ao_vivo: false }, carregou = false;
let nomesM = null;
const nomeMoeda = c => { try { nomesM = nomesM || new Intl.DisplayNames(["pt-BR"], { type: "currency" }); const n = nomesM.of(c); return n && n !== c ? n.charAt(0).toUpperCase() + n.slice(1) : c; } catch { return c; } };
const semAcento = x => x.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
async function carregarCotacao() {
  if (carregou) return; carregou = true;
  try { const c = JSON.parse(localStorage.getItem(CH_M)); if (c && c.d && c.d.rates && Date.now() - c.t < 6 * 3600e3) { cotacao = { rates: c.d.rates, quando: c.d.atualizado || "", ao_vivo: true }; return; } } catch {}
  try {
    const r = await fetch("/api/moedas"); if (!r.ok) throw 0;
    const d = await r.json(); if (!d.rates || !d.rates.BRL) throw 0;
    cotacao = { rates: d.rates, quando: d.atualizado || "", ao_vivo: true };
    try { localStorage.setItem(CH_M, JSON.stringify({ t: Date.now(), d })); } catch {}
  } catch { carregou = false; }
}
const fmtM = v => !isFinite(v) ? "-" : v.toLocaleString("pt-BR", { maximumFractionDigits: Math.abs(v) >= 1 ? 2 : Math.abs(v) >= .01 ? 4 : 8, minimumFractionDigits: Math.abs(v) >= 1 ? 2 : 0 });
function combo(rotulo, id, inicial, aoMudar) {
  let cod = inicial;
  const inp = el("input", { id, type: "text", autocomplete: "off", role: "combobox", "aria-autocomplete": "list" }), ul = el("ul", { className: "mo-lista", hidden: true, role: "listbox" });
  const texto = c => c + " · " + nomeMoeda(c);
  const lista = filtro => {
    const f = semAcento(filtro || ""), cs = Object.keys(cotacao.rates).filter(c => !f || semAcento(c + " " + nomeMoeda(c)).includes(f)).sort((a, b) => (POPULARES.indexOf(a) + 1 || 999) - (POPULARES.indexOf(b) + 1 || 999) || a.localeCompare(b));
    ul.replaceChildren(...(cs.length ? cs.map(c => { const li = el("li", { role: "option" }, el("b", { textContent: c }), el("small", { textContent: nomeMoeda(c) })); li.onmousedown = e => { e.preventDefault(); escolher(c); }; return li; }) : [el("li", { className: "vazio", textContent: "Nenhuma moeda encontrada." })]));
  };
  const escolher = c => { cod = c; inp.value = texto(c); ul.hidden = true; aoMudar(); };
  inp.onfocus = () => { inp.select(); lista(""); ul.hidden = false; };
  inp.oninput = () => { lista(inp.value); ul.hidden = false; };
  inp.onblur = () => { ul.hidden = true; inp.value = texto(cod); };
  inp.onkeydown = e => { if (e.key === "Enter") { const p = ul.querySelector("li:not(.vazio)"); if (p) { e.preventDefault(); escolher(p.firstChild.textContent); inp.blur(); } } if (e.key === "Escape") inp.blur(); };
  inp.value = texto(cod); inp.dataset.ui = "1";
  const box = el("div", { className: "mo-cb" }, el("label", { htmlFor: id, textContent: rotulo }), inp, ul);
  return { box, get: () => cod, set: c => { cod = c; inp.value = texto(c); } };
}
function conversor() {
  const quant = el("input", { id: "mo-v", type: "number", inputMode: "decimal", min: 0, step: "any", value: 100 });
  const de = combo("De", "mo-de", "USD", calc), para = combo("Para", "mo-para", "BRL", calc);
  const troca = el("button", { type: "button", className: "mo-troca", "aria-label": "Inverter moedas", textContent: "⇄", onclick: () => { const a = de.get(); de.set(para.get()); para.set(a); calc(); } });
  const res = el("div", { className: "mo-res", "aria-live": "polite" }), pop = el("div", { className: "mo-pop" }), fonte = el("small", { className: "m" });
  quant.addEventListener("input", calc);
  function calc() {
    const r = cotacao.rates, a = de.get(), b = para.get(), v = Math.max(0, +quant.value || 0);
    if (!r[a] || !r[b]) return;
    const f = (x, y, q) => q / r[x] * r[y];
    res.replaceChildren(el("div", { className: "de", textContent: fmtM(v) + " " + nomeMoeda(a) }), el("div", { className: "big", textContent: fmtM(f(a, b, v)) + " " + b }),
      el("small", { className: "m", textContent: "1 " + a + " = " + fmtM(f(a, b, 1)) + " " + b + "  ·  1 " + b + " = " + fmtM(f(b, a, 1)) + " " + a }));
    pop.replaceChildren(...POPULARES.filter(c => c !== a && r[c]).map(c => { const bt = el("button", { type: "button" }, el("span", { textContent: nomeMoeda(c).split(" ").slice(0, 3).join(" ") }), el("b", { textContent: fmtM(f(a, c, v)) + " " + c })); bt.onclick = () => { para.set(c); calc(); }; return bt; }));
    fonte.textContent = cotacao.ao_vivo ? "Cotação de referência" + (cotacao.quando ? " de " + new Date(cotacao.quando).toLocaleDateString("pt-BR") : "") + ", atualizada todo dia. Bancos e casas de câmbio cobram taxas e spread, então o valor final costuma ser diferente."
      : "Valores aproximados, sem conexão com a cotação do dia. Quando o site estiver online, as cotações são atualizadas todo dia. Bancos e casas de câmbio cobram taxas e spread.";
  }
  carregarCotacao().then(calc); calc();
  return el("div", { className: "mo" }, el("div", {}, el("label", { htmlFor: "mo-v", textContent: "Valor" }), quant),
    el("div", { className: "mo-row" }, de.box, troca, para.box), res, el("h3", { textContent: "Mesmo valor em outras moedas" }), pop, fonte);
}
function abrirHub() { hub.hidden = false; painel.hidden = true; }
function abrir(t) {
  if (VIP.includes(t.id) && window.rendixTravado && window.rendixTravado()) {
    hub.hidden = true; painel.hidden = false;
    painel.replaceChildren(el("button", { type: "button", className: "fvoltar", textContent: "← Todas as ferramentas", onclick: abrirHub }), el("div", { className: "ftrava" }, window.rendixTrava(t.titulo)));
    scrollTo(0, 0); return;
  }
  if (t.custom) {
    hub.hidden = true; painel.hidden = false;
    painel.replaceChildren(el("button", { type: "button", className: "fvoltar", textContent: "← Todas as ferramentas", onclick: abrirHub }),
      el("div", { className: "fhead" }, icone(t.id), el("div", {}, el("h2", { textContent: t.titulo }), el("p", { className: "m", textContent: t.desc }))), conversor());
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
      ...(r.nota ? [el("p", {}, el("small", { textContent: r.nota }))] : []),
      copiar(t, r)));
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
    el("div", { className: "fhead" }, icone(t.id), el("div", {}, el("h2", { textContent: t.titulo }), el("p", { className: "m", textContent: t.desc }))), el("div", { className: "fgrid" }, ...campos), saida);
  calcular(); scrollTo(0, 0);
}
let filtroF = "todas";
const grade = el("div", { className: "fcards" }), chipsF = el("div", { className: "fchips" });
const ehFull = t => MOSTRAR_SELO_VIP && VIP.includes(t.id);
function pintarHub() {
  const travado = !!(window.rendixTravado && window.rendixTravado());
  chipsF.replaceChildren(...[["todas", "Todas"], ["gratis", "Grátis"], ["full", "Full"]].map(([k, tx]) => {
    const b = el("button", { type: "button", textContent: tx, className: k === filtroF ? "on" : "" }); b.setAttribute("aria-pressed", k === filtroF);
    b.onclick = () => { filtroF = k; pintarHub(); }; return b;
  }));
  grade.replaceChildren(...FERRAMENTAS.filter(t => filtroF === "todas" || (filtroF === "full") === ehFull(t)).map(t => {
    const f = ehFull(t), card = el("button", { type: "button", className: "fcard" + (f ? " full" : ""), onclick: () => abrir(t) });
    const sel = el("span", { className: "fbadge" + (f ? " f" : ""), textContent: f ? "FULL" : "GRÁTIS" });
    if (f && travado) sel.prepend(cadeado());
    card.append(el("div", { className: "ftop" }, icone(t.id), sel), el("b", { textContent: t.titulo }), el("span", { textContent: t.desc }),
      el("span", { className: "fgo" }, "Abrir ", el("i", { textContent: "→" })));
    return card;
  }));
}
hub.append(el("h2", { textContent: "Ferramentas" }), el("p", { className: "m", textContent: "Calculadoras para planejar suas finanças. Escolha uma." }),
  ...(MOSTRAR_SELO_VIP ? [el("p", {}, el("small", { textContent: "Ferramentas com o selo FULL são para assinantes do Rendix Full (R$ 5,99 por mês)." }))] : []), chipsF, grade);
pintarHub(); addEventListener("rendix-acesso", pintarHub);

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
