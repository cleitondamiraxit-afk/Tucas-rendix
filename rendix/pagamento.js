// Rendix Ouro: assinatura de R$ 5,99 por mês, paga por Pix e liberada pelo admin.
(() => {
// ===== ALTERE AQUI =====
const PRECO = "R$ 5,99";
// Seus dados de Pix ficam no arquivo pix.js (assim você não perde ao atualizar este arquivo).
const PIX = window.RENDIX_PIX || {};
const PIX_COPIA_E_COLA = PIX.copiaECola || "";
const IMAGEM_QR = PIX.imagemQR || "";
const COMO_CONFIRMAR = PIX.contato || "(31) 996305365";
const PAGAS = ["melhor", "investir"];   // abas inteiras que exigem assinatura
// As ferramentas pagas ficam na lista VIP do ferramentas.js. Salvar histórico e baixar CSV também são pagos.
// =======================
const el = (t, p = {}, ...f) => { const e = Object.assign(document.createElement(t), p); e.append(...f); return e; };
const real = !!(PIX_COPIA_E_COLA || IMAGEM_QR);
const codigo = PIX_COPIA_E_COLA || "CODIGO-PIX-DE-EXEMPLO-NAO-PAGAR";
const conf = () => /^https:\/\//.test((window.RENDIX || {}).url || "");
let eu = (window.rendixEstado || {}).eu || null, sabido = !!window.rendixEstado;
const acesso = () => !!eu && !eu.bloqueado && (eu.admin || eu.gratis || new Date(eu.pago_ate || 0) > new Date());
const travado = () => conf() && !acesso();

const SV = (d, c = "") => { const e = document.createElement("span"); e.className = "pl-i " + c; e.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; return e; };
const BOLT = '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', SPARK = '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16v4M17 18h4"/>', CHECK = '<path d="M5 12.5l4.5 4.5L19 7.5"/>';
document.head.append(el("style", { textContent: `
.pl{display:grid;gap:22px;justify-items:center;text-align:center}
.pl-pill{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:99px;background:rgba(255,229,0,.1);border:1px solid rgba(255,229,0,.35);color:var(--y);font:600 13px Inter,system-ui,sans-serif}
.pl-pill svg{width:14px;height:14px}
.pl h2{margin:0;font:700 clamp(30px,6vw,52px)/1.08 "Space Grotesk",sans-serif;color:#fff}.pl h2 b{background:linear-gradient(90deg,#FFE500,#FF1478);-webkit-background-clip:text;background-clip:text;color:transparent}
.pl-sub{max-width:560px;color:#cfcfcf;margin:0;font-size:16px}
.pl-st{margin:0;padding:8px 16px;border-radius:99px;background:#1b1b1b;border:1px solid #3a3a3a;color:#ddd;font-size:14px}.pl-st:empty{display:none}.pl-st.ok{border-color:var(--y);color:var(--y)}
.pl-g{display:grid;grid-template-columns:1fr 1fr;gap:18px;width:100%;max-width:820px;align-items:stretch;margin-top:10px}
.pl-c{position:relative;display:flex;flex-direction:column;gap:14px;text-align:left;padding:24px;border-radius:24px;background:linear-gradient(160deg,#1e1e1e,#141414);border:1.5px solid #333}
.pl-c.f{border-color:var(--y);background:linear-gradient(160deg,rgba(255,229,0,.12),#161616 55%);box-shadow:0 0 0 1px rgba(255,229,0,.15),0 20px 60px rgba(255,229,0,.1)}
.pl-tag{position:absolute;top:-14px;left:50%;transform:translateX(-50%);padding:5px 16px;border-radius:99px;background:linear-gradient(90deg,#FFE500,#FFB800);color:#101010;font:700 12px "Space Grotesk",sans-serif;letter-spacing:.04em;white-space:nowrap}
.pl-top{display:flex;justify-content:space-between;align-items:flex-start;gap:10px}
.pl-top h3{margin:0;font:700 22px "Space Grotesk",sans-serif;color:#fff}.pl-top small{color:#aaa;font-size:13px}
.pl-ic{display:grid;place-items:center;width:44px;height:44px;border-radius:13px;background:#262626;color:#ddd;border:1px solid #3a3a3a;flex:none}.pl-c.f .pl-ic{background:rgba(255,229,0,.15);color:var(--y);border-color:rgba(255,229,0,.4)}.pl-ic svg{width:22px;height:22px}
.pl-pr{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}.pl-pr b{font:700 46px/1 "Space Grotesk",sans-serif;color:#fff}.pl-c.f .pl-pr b{color:var(--y)}.pl-pr span{color:#aaa;font-size:14px}
.pl-nt{margin:-6px 0 0;color:#8f8f8f;font-size:12px}
.pl-l{list-style:none;margin:0;padding:0;display:grid;gap:11px;flex:1;align-content:start}
.pl-l li{display:flex;gap:10px;align-items:flex-start;color:#e6e6e6;font-size:14.5px;line-height:1.35}
.pl-l li.h{color:#aaa;font-size:13px;margin-top:2px}
.pl-i{display:grid;place-items:center;width:20px;height:20px;border-radius:50%;flex:none;margin-top:1px;background:#2a2a2a;color:#bbb}.pl-i svg{width:12px;height:12px}.pl-i.y{background:var(--y);color:#101010}
.pl-b{display:block;width:100%;text-align:center;padding:14px;border-radius:14px;font:700 15px "Space Grotesk",sans-serif;background:#2a2a2a;color:#fff;border:1px solid #444;text-decoration:none;cursor:pointer}
.pl-b:hover{transform:none;background:#363636;color:#fff}.pl-b.y{background:linear-gradient(90deg,#FFE500,#FFB800);color:#101010;border:0;box-shadow:0 10px 26px rgba(255,229,0,.25)}.pl-b.y:hover{background:linear-gradient(90deg,#FFE500,#FF1478);color:#fff}
.pl-b[aria-disabled=true]{opacity:.5;pointer-events:none}
.pl-p{width:100%;max-width:820px;text-align:left;padding:26px;border-radius:24px;background:#161616;border:1.5px solid #333}
.pl-p h3{margin:0 0 16px;font:700 20px "Space Grotesk",sans-serif;color:var(--y)}
.pl-s{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:22px}
.pl-s div{display:flex;gap:12px;align-items:flex-start;color:#ddd;font-size:14px;line-height:1.35}.pl-s b{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;flex:none;background:rgba(255,20,120,.18);color:#ff6aa8;border:1px solid rgba(255,20,120,.5);font:700 14px "Space Grotesk",sans-serif}
.pl-pix{display:grid;grid-template-columns:auto 1fr;gap:22px;align-items:center}
.qr{width:190px;height:190px;border-radius:16px;object-fit:contain;background:#fff;padding:8px}.qrx{width:190px;height:190px;border-radius:16px;border:2px dashed #FF1478;display:grid;place-items:center;text-align:center;color:#FF1478;font-weight:800;padding:12px}
.pl-pix .col{display:grid;gap:10px;min-width:0}.pl-pix input{width:100%;text-align:center}
.pl-av{margin:0;padding:10px 14px;border-radius:12px;background:rgba(255,20,120,.12);border:1px solid rgba(255,20,120,.5);color:#ffd0e3;font-weight:700;font-size:14px}
.pl-cp{padding:12px;border-radius:12px;font:700 14px Inter,system-ui,sans-serif;background:var(--y);color:#101010}
.pl-q{width:100%;max-width:820px;display:grid;gap:10px;text-align:left}
.pl-q details{background:#161616;border:1.5px solid #2e2e2e;border-radius:16px;padding:14px 18px}.pl-q summary{cursor:pointer;font-weight:600;color:#eee}.pl-q p{margin:10px 0 0;color:#bdbdbd;font-size:14px}
@media(max-width:700px){.pl-g{grid-template-columns:1fr}.pl-s{grid-template-columns:1fr}.pl-pix{grid-template-columns:1fr;justify-items:center}.pl-c.f{order:-1;margin-top:10px}}
nav a.assinar{color:#FF1478}` }));

const status = el("p", { role: "status", className: "pl-st" }), aviso = el("p", { role: "status" });
const campo = el("input", { readOnly: true, value: codigo, ariaLabel: "Código Pix copia e cola" });
const lista = (itens, cls) => el("ul", { className: "pl-l" }, ...itens.map(t => t instanceof Node ? t : el("li", {}, SV(CHECK, cls), el("span", { textContent: t }))));
const cabeca = (nome, sub, d) => el("div", { className: "pl-top" }, el("div", {}, el("h3", { textContent: nome }), el("small", { textContent: sub })), el("span", { className: "pl-ic", innerHTML: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>" }));
function planos() {
  const f = window.rendixFerr || [], gratis = f.filter(t => !t.full).map(t => t.titulo), pagas = f.filter(t => t.full).map(t => t.titulo);
  const g = el("div", { className: "pl-c" }, cabeca("Grátis", "Para começar a guardar", BOLT),
    el("div", { className: "pl-pr" }, el("b", { textContent: "R$ 0" }), el("span", { textContent: "para sempre" })),
    lista(["Simulador de todos os bancos", "Gráfico e cofrinho da meta", ...(gratis.length ? gratis : ["Quanto guardar por mês", "Inflação e poder de compra", "Orçamento 50/30/20"]), "Chat com 100 respostas prontas"]),
    el("a", { href: "#inicio", className: "pl-b", textContent: "Usar de graça" }));
  const full = el("div", { className: "pl-c f" }, el("span", { className: "pl-tag", textContent: "MAIS COMPLETO" }), cabeca("Ouro", "Acesso a todo o site", SPARK),
    el("div", { className: "pl-pr" }, el("b", { textContent: PRECO }), el("span", { textContent: "por mês" })),
    el("p", { className: "pl-nt", textContent: "Pix · vale 30 dias · sem renovação automática" }),
    lista([el("li", { className: "h", textContent: "Tudo do Grátis, mais:" }), "Ranking: o melhor banco para você", "Aba Investimentos", ...(pagas.length ? pagas : ["Reserva de emergência", "Independência financeira", "CDB x LCI/LCA", "Parcelado ou à vista"]), "Salvar histórico e baixar em CSV"], "y"), botao);
  return [g, full];
}
const botao = el("a", { href: "#assinar", className: "pl-b y", textContent: "Quero o Ouro" });
const grade = el("div", { className: "pl-g" });
const passos = ["Crie sua conta grátis ou entre nela.", `Pague ${PRECO} por Pix, pelo QR Code ou pelo código.`, `Envie o comprovante e o e-mail da conta para ${COMO_CONFIRMAR}. O Ouro é liberado por 30 dias.`];
const pagar = el("div", { className: "pl-p", id: "pagar", hidden: true }, el("div", { className: "pl-ph" }, el("h3", { textContent: "Como assinar" }), el("button", { type: "button", className: "pl-x", textContent: "Fechar", onclick: () => { pagar.hidden = true; } })),
  el("div", { className: "pl-s" }, ...passos.map((t, i) => el("div", {}, el("b", { textContent: String(i + 1) }), el("span", { textContent: t })))),
  el("div", { className: "pl-pix" },
    IMAGEM_QR ? el("img", { className: "qr", src: IMAGEM_QR, alt: "QR Code Pix" }) : real ? "" : el("div", { className: "qrx", textContent: "QR CODE DE EXEMPLO" }),
    el("div", { className: "col" }, ...(real ? [] : [el("p", { className: "pl-av", textContent: "Pagamento ainda não ativado. Não faça nenhum Pix." })]),
      ...(PIX_COPIA_E_COLA || !real ? [campo, el("button", { type: "button", className: "pl-cp", textContent: "Copiar código Pix", onclick: async () => {
        try { await navigator.clipboard.writeText(codigo); aviso.textContent = "Código copiado."; } catch { campo.select(); aviso.textContent = "Selecione e copie o código."; } } }), aviso] : []))));
const LINHAS = [["Simulador de todos os bancos", 1, 1], ["Gráfico e cofrinho da meta", 1, 1], ["Conversor de moedas", 1, 1], ["Mercado e notícias", 1, 1], ["Chat de dúvidas", 1, 1], ["Ranking: o melhor banco para você", 0, 1], ["Aba Investimentos", 0, 1], ["Ferramentas Ouro (reserva, independência, CDB x LCI, parcelado)", 0, 1], ["Salvar histórico e baixar CSV", 0, 1]];
const marca = ok => el("span", { className: "cm " + (ok ? "s" : "n"), textContent: ok ? "✓" : "—", ariaLabel: ok ? "Incluído" : "Não incluído" });
const comparar = el("div", { className: "pl-cmp" }, el("h3", { textContent: "Grátis ou Ouro: veja a diferença" }),
  el("div", { className: "pl-ct" }, el("div", { className: "pl-cr h" }, el("span"), el("b", { textContent: "Grátis" }), el("b", { className: "o", textContent: "Ouro" })),
    ...LINHAS.map(([t, g, o]) => el("div", { className: "pl-cr" }, el("span", { textContent: t }), marca(g), marca(o)))));
document.head.append(el("style", { textContent: `.pl-ph{display:flex;align-items:center;justify-content:space-between;gap:10px}.pl-ph h3{margin:0}.pl-x{padding:7px 14px;border-radius:10px;background:#222;color:#ddd;border:1px solid #3a3a3a;font:600 13px Inter,system-ui,sans-serif}.pl-x:hover{transform:none;background:#2e2e2e}
.pl-cmp{width:100%;max-width:820px;text-align:left;display:grid;gap:12px}.pl-cmp h3{margin:0;font:700 20px "Space Grotesk",sans-serif;color:#fff;text-align:center}
.pl-ct{border:1.5px solid #2e2e2e;border-radius:20px;overflow:hidden;background:#141414}.pl-cr{display:grid;grid-template-columns:1fr 64px 64px;gap:8px;align-items:center;padding:12px 16px;border-top:1px solid #242424;color:#e6e6e6;font-size:14.5px;line-height:1.35}.pl-cr:first-child{border-top:0}
.pl-cr.h{background:#1b1b1b;color:#bbb}.pl-cr.h b{text-align:center;font:700 14px "Space Grotesk",sans-serif}.pl-cr.h b.o{color:var(--y)}.pl-cr:nth-child(even):not(.h){background:#171717}
.cm{text-align:center;font-weight:700}.cm.s{color:var(--y);font-size:18px}.cm.n{color:#555}
@media(max-width:520px){.pl-cr{grid-template-columns:1fr 52px 52px;padding:11px 12px;font-size:13.5px}}` }));
const duv = (q, a) => el("details", {}, el("summary", { textContent: q }), el("p", { textContent: a }));
const faq = el("div", { className: "pl-q" },
  duv("A assinatura renova sozinha?", "Não. O Ouro vale 30 dias e nada é cobrado automaticamente. Para continuar, é só pagar de novo."),
  duv("Quanto tempo leva para liberar?", "A liberação é manual: acontece depois que conferirmos o seu comprovante."),
  duv("O que acontece quando vence?", "Você volta para o plano Grátis. Sua conta e o seu histórico continuam salvos; as áreas Ouro ficam bloqueadas até você renovar."),
  duv("Posso pedir o dinheiro de volta?", "Sim. Em até 7 dias da compra você pode desistir e pedir o reembolso (Código de Defesa do Consumidor, art. 49)."),
  duv("É seguro?", "O Pix vai direto para nós. Nunca pedimos senha de banco nem dados de cartão."));
const view = el("div", { className: "view", id: "v-assinar", hidden: true }, el("section", { className: "pl" },
  el("span", { className: "pl-pill" }, SV(SPARK).firstChild, "Planos e preços"),
  el("h2", {}, "Escolha o seu ", el("b", { textContent: "plano" })),
  el("p", { className: "pl-sub", textContent: "Comece de graça. Assine o Ouro só se quiser ir além do simulador. Sem fidelidade e sem renovação automática." }),
  status, grade, comparar, pagar, faq));
grade.append(...planos());

const w = document.querySelector(".w");
w.insertBefore(view, w.querySelector(":scope > small"));
const link = el("a", { href: "#assinar", className: "assinar", textContent: "Assinar" });
document.querySelector("nav").insertBefore(link, document.getElementById("nav-conta"));

// tela de bloqueio reutilizada pelas abas pagas, pelas ferramentas e pelo CSV
function aviso_trava(titulo) {
  return el("div", { className: "trava" }, el("h2", { textContent: titulo }),
    el("p", { className: "m", textContent: `Este recurso é do Rendix Ouro (${PRECO} por mês).` }),
    el("a", { href: "#assinar", className: "btn", textContent: "Ver o Rendix Ouro" }));
}
window.rendixTravado = travado;
window.rendixPreco = PRECO;
window.rendixTrava = aviso_trava;

const nomes = { melhor: "Melhor banco", investir: "Investimentos" };
let trava = null;
function rota() {
  const h = location.hash.slice(1);
  const bloqueada = PAGAS.includes(h) && travado();
  if (trava) { trava.remove(); trava = null; }
  if (h === "assinar") document.querySelectorAll(".view").forEach(v => v.hidden = v !== view);
  else {
    view.hidden = true;
    if (bloqueada) {
      document.querySelectorAll(".view").forEach(v => v.hidden = true);
      trava = el("div", { className: "view" }, el("section", {}, aviso_trava(nomes[h] || "Conteúdo exclusivo")));
      w.insertBefore(trava, w.querySelector(":scope > small"));
    }
  }
  if (h === "assinar") { document.querySelectorAll("nav a[aria-current]").forEach(a => a.removeAttribute("aria-current")); link.setAttribute("aria-current", "page"); } else link.removeAttribute("aria-current");
  const tem = acesso();
  botao.textContent = tem ? "Você já tem o Ouro" : !conf() ? "Ver como assinar" : !eu ? "Criar conta para assinar" : "Quero o Ouro";
  botao.setAttribute("aria-disabled", tem);
  botao.href = conf() && !eu ? "#criar-conta" : "#assinar";
  botao.onclick = e => { if (botao.getAttribute("href") === "#assinar") { e.preventDefault(); if (tem) return; pagar.hidden = false; pagar.scrollIntoView({ behavior: "smooth", block: "start" }); } };
  if (tem) pagar.hidden = true;
  status.classList.toggle("ok", tem);
  const ate = eu && eu.pago_ate && new Date(eu.pago_ate) > new Date() ? new Date(eu.pago_ate).toLocaleDateString("pt-BR") : "";
  status.textContent = !conf() ? "" : !sabido ? "Verificando sua conta..." : !eu ? "Entre na sua conta para assinar." :
    eu.bloqueado ? "Sua conta está bloqueada." : eu.admin ? "Você é admin: acesso liberado." : eu.gratis ? "Você tem acesso grátis ao Ouro." :
    ate ? "Sua assinatura vale até " + ate + "." : "Sua conta ainda não tem assinatura ativa.";
}
addEventListener("rendix-conta", e => { eu = e.detail.eu; sabido = true; rota(); window.dispatchEvent(new Event("rendix-acesso")); });
addEventListener("hashchange", () => setTimeout(rota)); rota();
})();
