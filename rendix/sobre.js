// Página "Sobre e contato": quem está por trás, como o Rendix ganha dinheiro e de onde vêm os dados.
(() => {
const el = (t, p = {}, ...f) => { const e = Object.assign(document.createElement(t), p); e.append(...f); return e; };
const S = window.RENDIX_SOBRE || {}, T = window.RENDIX_TAXAS || {};
const zap = String(S.whatsapp || "").replace(/\D/g, ""), zapTxt = zap.length >= 12 ? `(${zap.slice(2, 4)}) ${zap.slice(4, zap.length - 4)}-${zap.slice(-4)}` : "";
const insta = String(S.instagram || "").replace(/[^\w.]/g, "");
const bloco = (t, ...c) => el("div", { className: "sb-b" }, el("h3", { textContent: t }), ...c);
const p = t => el("p", { textContent: t });
const contatos = [
  zap && el("a", { className: "btn", href: "https://wa.me/" + zap + "?text=" + encodeURIComponent("Olá! Vim pelo Rendix."), target: "_blank", rel: "noopener noreferrer", textContent: "Falar no WhatsApp" + (zapTxt ? " · " + zapTxt : "") }),
  S.email && el("a", { className: "btn sec", href: "mailto:" + S.email, textContent: S.email }),
  insta && el("a", { className: "btn sec", href: "https://instagram.com/" + insta, target: "_blank", rel: "noopener noreferrer", textContent: "Instagram @" + insta })
].filter(Boolean);
document.head.append(el("style", { textContent: `
.sb{display:grid;gap:16px}.sb h2{margin:0}.sb-hero{padding:24px;border-radius:24px;background:radial-gradient(420px 200px at 90% 0,rgba(255,20,120,.18),transparent 70%),linear-gradient(150deg,#1f1f1f,#141414);border:1.5px solid #333;display:grid;gap:10px}
.sb-hero p{margin:0;color:#d6d6d6;max-width:62ch;line-height:1.55}.sb-g{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.sb-b{padding:20px;border-radius:20px;background:#161616;border:1.5px solid #2e2e2e;display:grid;gap:8px;align-content:start}.sb-b h3{margin:0;font:700 17px "Space Grotesk",sans-serif;color:var(--y)}.sb-b p{margin:0;color:#d6d6d6;line-height:1.55;font-size:14.5px}
.sb-c{display:flex;gap:10px;flex-wrap:wrap}.sb-c .btn{display:inline-block}.sb-c .btn.sec{background:#222;color:#eee;border:1px solid #3a3a3a}
@media(max-width:760px){.sb-g{grid-template-columns:1fr}}` }));
const view = el("div", { className: "view", id: "v-sobre", hidden: true }, el("section", { className: "sb" },
  el("div", { className: "sb-hero" }, el("h2", {}, "Sobre o ", el("b", { textContent: "Rendix" })),
    p("O Rendix nasceu para responder uma pergunta simples: onde o meu dinheiro rende mais? Aqui você simula a caixinha ou o cofrinho do seu banco, compara dois bancos lado a lado e usa calculadoras para planejar o dinheiro, sem complicação e sem jargão."),
    S.nome ? p("Quem está por trás: " + S.nome + ". O Rendix é um projeto independente, feito no Brasil.") : p("O Rendix é um projeto independente, feito no Brasil.")),
  el("div", { className: "sb-g" },
    bloco("Como o Rendix ganha dinheiro", p("Hoje, só com a assinatura opcional do plano Rendix Ouro. Os bancos não nos pagam e não influenciam o ranking. Se um dia houver link de indicação ou parceria, vamos avisar na própria tela, e o ranking continua seguindo os números.")),
    bloco("De onde vêm os números", p("Selic, CDI e inflação (IPCA) vêm do Banco Central do Brasil e se atualizam todo dia. As taxas dos bancos são conferidas em páginas oficiais e fontes públicas" + (T.verificado ? " (última conferência: " + T.verificado + ")" : "") + " e podem mudar sem aviso: confirme sempre no app do banco.")),
    bloco("Independência", p("Não temos ligação com os bancos citados. Nomes e logos pertencem aos seus donos e aparecem só para identificar cada instituição.")),
    bloco("O que o Rendix não é", p("É uma ferramenta educativa. Não é consultoria nem recomendação de investimento, e os resultados são estimativas, não promessas de ganho.")),
    bloco("Seus dados", p("Não vendemos seus dados e não recebemos dados de cartão. Leia a Política de Privacidade e os Termos de Uso no rodapé do site.")),
    bloco("Plano Ouro e reembolso", p("O Ouro custa R$ 5,99 por mês, sem renovação automática. Em até 7 dias da compra você pode desistir e pedir o dinheiro de volta."))),
  bloco("Fale com a gente", p(contatos.length ? "Dúvida, sugestão ou problema com o acesso? Chame por aqui:" : "Em breve, os canais de contato aparecem aqui."), el("div", { className: "sb-c" }, ...contatos))));
const w = document.querySelector(".w");
w.insertBefore(view, w.querySelector(":scope > small"));
const link = el("a", { href: "#sobre", textContent: "Sobre e contato" });
function rota() {
  if (location.hash !== "#sobre") { view.hidden = true; return; }
  document.querySelectorAll(".view").forEach(v => v.hidden = v !== view);
  document.querySelectorAll("nav a[aria-current]").forEach(a => a.removeAttribute("aria-current")); scrollTo(0, 0);
}
addEventListener("hashchange", () => setTimeout(rota));
document.addEventListener("DOMContentLoaded", () => {
  const rod = document.querySelector(".rodape"); if (rod) rod.prepend(link);
  const as = document.querySelector("#v-assinar section"); if (as) as.append(el("small", { className: "m" }, "Quer saber quem está por trás? ", el("a", { href: "#sobre", textContent: "Veja Sobre e contato" }), "."));
  rota();
});
rota();
})();
