// Rendix Full: assinatura de R$ 2,99 por mês, paga por Pix e liberada pelo admin.
(() => {
// ===== ALTERE AQUI =====
const PRECO = "R$ 2,99";
const PIX_COPIA_E_COLA = "00020126580014BR.GOV.BCB.PIX0136ed32dd8e-7068-47ef-8d14-650222f2b4bf52040000530398654042.995802BR5925Arthur de Oliveira Trinda6009SAO PAULO62140510Zl0P76lL3K63045071";      // cole aqui o seu código Pix verdadeiro (Pix copia e cola)
const IMAGEM_QR = "";             // ex.: "qrcode.png" (envie a imagem junto no GitHub)
const COMO_CONFIRMAR = "[(31) 996305365]";
const PAGAS = ["melhor", "investir"];   // abas inteiras que exigem assinatura
// As ferramentas pagas ficam na lista VIP do ferramentas.js. Salvar histórico e baixar CSV também são pagos.
// =======================
const el = (t, p = {}, ...f) => { const e = Object.assign(document.createElement(t), p); e.append(...f); return e; };
const real = !!(PIX_COPIA_E_COLA && IMAGEM_QR);
const codigo = real ? PIX_COPIA_E_COLA : "CODIGO-PIX-DE-EXEMPLO-NAO-PAGAR";
const conf = () => /^https:\/\//.test((window.RENDIX || {}).url || "");
let eu = (window.rendixEstado || {}).eu || null, sabido = !!window.rendixEstado;
const acesso = () => !!eu && !eu.bloqueado && (eu.admin || eu.gratis || new Date(eu.pago_ate || 0) > new Date());
const travado = () => conf() && !acesso();

document.head.append(el("style", { textContent: ".plano{display:grid;gap:12px;justify-items:center;text-align:center}.plano .big{font-size:52px;margin:0}.plano .m,.plano p{margin:0}.qr{width:200px;height:200px;border-radius:16px;object-fit:contain;background:#fff;padding:8px}.qrx{width:200px;height:200px;border-radius:16px;border:2px dashed #FF1478;display:grid;place-items:center;color:#FF1478;font-weight:800;padding:12px}.plano input{max-width:360px;text-align:center}.vs{display:grid;grid-template-columns:1fr 1fr;gap:12px;width:100%;text-align:left}.vs>div{background:#101010;border:1px solid #333;border-radius:16px;padding:14px 16px}.vs>div.full{border-color:#FFE500}.vs h3{margin:0 0 8px;font-size:17px;color:#FFE500}.vs ul{margin:0;padding-left:18px;color:#ddd;font-size:14px;line-height:1.7}@media(max-width:560px){.vs{grid-template-columns:1fr}}.trava{display:grid;gap:12px;justify-items:start}.trava .btn{display:inline-block}nav a.assinar{color:#FF1478}" }));

const status = el("p", { role: "status" }), aviso = el("p", { role: "status" });
const campo = el("input", { readOnly: true, value: codigo, ariaLabel: "Código Pix copia e cola" });
const entrar = el("a", { href: "#conta", className: "btn", textContent: "Entrar ou criar conta para assinar" });
const view = el("div", { className: "view", id: "v-assinar", hidden: true }, el("section", { className: "plano" },
  el("h2", { textContent: "Rendix Full" }), el("div", { className: "big", textContent: PRECO }),
  el("p", { textContent: "por mês · acesso a todo o site" }),
  el("div", { className: "vs" },
    el("div", {}, el("h3", { textContent: "Grátis" }), el("ul", {}, ...["Simulador de todos os bancos", "Quanto guardar por mês", "Inflação e poder de compra", "Orçamento 50/30/20", "Chat de dúvidas", "Conta grátis"].map(t => el("li", { textContent: t })))),
    el("div", { className: "full" }, el("h3", { textContent: "Full" }), el("ul", {}, ...["Tudo do grátis", "Ranking: melhor banco para você", "Aba Investimentos", "Reserva de emergência", "Independência financeira", "CDB x LCI/LCA", "Parcelado ou à vista", "Salvar histórico e baixar CSV"].map(t => el("li", { textContent: t }))))),
  status, entrar,
  real ? el("img", { className: "qr", src: IMAGEM_QR, alt: "QR Code Pix" }) : el("div", { className: "qrx", textContent: "QR CODE DE EXEMPLO" }),
  ...(real ? [] : [el("p", {}, el("b", { textContent: "Pagamento ainda não ativado. Não faça nenhum Pix." }))]),
  campo,
  el("button", { type: "button", className: "mini", textContent: "Copiar código Pix", onclick: async () => {
    try { await navigator.clipboard.writeText(codigo); aviso.textContent = "Código copiado."; } catch { campo.select(); aviso.textContent = "Selecione e copie o código."; } } }),
  aviso,
  el("p", { textContent: `Depois de pagar, envie o comprovante e o e-mail da sua conta para ${COMO_CONFIRMAR}. A liberação é manual e vale por 30 dias. Não há cobrança automática: para continuar, é só pagar de novo.` }),
  el("p", {}, el("small", { textContent: "Você pode desistir em até 7 dias da compra e pedir o dinheiro de volta (Código de Defesa do Consumidor, art. 49)." }))));

const w = document.querySelector(".w");
w.insertBefore(view, w.querySelector(":scope > small"));
const link = el("a", { href: "#assinar", className: "assinar", textContent: "Assinar" });
document.querySelector("nav").insertBefore(link, document.getElementById("nav-conta"));

// tela de bloqueio reutilizada pelas abas pagas, pelas ferramentas e pelo CSV
function aviso_trava(titulo) {
  return el("div", { className: "trava" }, el("h2", { textContent: titulo }),
    el("p", { className: "m", textContent: `Este recurso é do Rendix Full (${PRECO} por mês).` }),
    el("a", { href: "#assinar", className: "btn", textContent: "Ver o Rendix Full" }));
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
  if (h === "assinar") link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
  entrar.hidden = !!eu || !conf();
  const ate = eu && eu.pago_ate && new Date(eu.pago_ate) > new Date() ? new Date(eu.pago_ate).toLocaleDateString("pt-BR") : "";
  status.textContent = !conf() ? "" : !sabido ? "Verificando sua conta..." : !eu ? "Entre na sua conta para assinar." :
    eu.bloqueado ? "Sua conta está bloqueada." : eu.admin ? "Você é admin: acesso liberado." : eu.gratis ? "Você tem acesso grátis ao Full." :
    ate ? "Sua assinatura vale até " + ate + "." : "Sua conta ainda não tem assinatura ativa.";
}
addEventListener("rendix-conta", e => { eu = e.detail.eu; sabido = true; rota(); window.dispatchEvent(new Event("rendix-acesso")); });
addEventListener("hashchange", () => setTimeout(rota)); rota();
})();
