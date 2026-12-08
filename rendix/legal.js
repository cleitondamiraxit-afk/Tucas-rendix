(() => {
// PREENCHA antes de divulgar o site:
const SOBRE = window.RENDIX_SOBRE || {};
const RESPONSAVEL = SOBRE.nome || "[SEU NOME COMPLETO OU EMPRESA]";
const CONTATO = SOBRE.email || "[SEU E-MAIL DE CONTATO]";
const DATA = "05/12/2026";

const PAGINAS = {
privacidade: ["Política de Privacidade", [
["Quem é o responsável", `O Rendix é operado por ${RESPONSAVEL}, controlador dos dados. Contato: ${CONTATO}.`],
["Dados que coletamos", "Cadastro: nome, e-mail e senha (a autenticação é feita pelo Supabase, e o Rendix não vê sua senha). Perfil: foto, se você enviar. Uso: simulações que você salvar. Chat de dúvidas: as respostas são prontas e as perguntas que você digita não são enviadas nem salvas. Técnicos: endereço IP, data, hora e informações do navegador, registrados pelos serviços de hospedagem."],
["Para que usamos e com qual base legal", "Criar e manter sua conta, salvar o histórico e responder no chat: execução do serviço que você pediu (LGPD, art. 7º, V). Segurança e prevenção de abuso: legítimo interesse (art. 7º, IX). Guarda de registros e ordens de autoridades: obrigação legal (art. 7º, II)."],
["Quem pode ver", "O administrador do Rendix pode ver nome, e-mail, foto e simulações salvas, e pode bloquear contas. A foto de perfil fica acessível a qualquer pessoa que tenha o link dela. Não vendemos seus dados."],
["Com quem compartilhamos", "Supabase (contas, banco de dados e fotos), Vercel (hospedagem), Google Fonts e jsDelivr (arquivos do site, recebem seu IP). Alguns ficam fora do Brasil, o que envolve transferência internacional de dados."],
["Pagamentos", "O Rendix não recebe nem guarda dados de cartão. O pagamento é por Pix e você nos envia o comprovante (que contém nome e dados da transação) por e-mail ou WhatsApp. Guardamos o comprovante e a data da liberação pelo tempo necessário para comprovar o pagamento e cumprir obrigações legais."],
["Por quanto tempo", "Enquanto sua conta existir. Depois do pedido de exclusão, apagamos os dados, salvo o que a lei obrigar a guardar, como registros de acesso por 6 meses (Marco Civil, art. 15, quando aplicável)."],
["Seus direitos (LGPD, art. 18)", `Você pode pedir confirmação, acesso, correção, anonimização, bloqueio, eliminação, portabilidade, informação sobre compartilhamento e revogar consentimentos. Escreva para ${CONTATO}. Você também pode reclamar à ANPD.`],
["Crianças e adolescentes", "O cadastro é destinado a maiores de 18 anos. Se soubermos de uma conta de menor, ela poderá ser excluída."],
["Segurança e mudanças", "Usamos conexão protegida e regras de acesso no banco de dados, mas nenhum sistema é totalmente seguro. Mudanças nesta política serão publicadas nesta página."]]],
termos: ["Termos de Uso", [
["O que é o Rendix", `Simulador educativo de rendimentos, operado por ${RESPONSAVEL}. Não é banco, corretora nem consultoria, e não tem ligação com as instituições citadas.`],
["Não é recomendação", "Os resultados são estimativas. Taxas podem estar desatualizadas ou ser apenas exemplos. As respostas do chat de dúvidas são prontas, gerais e educativas. Confirme as condições na instituição antes de decidir."],
["Assinatura Rendix Ouro", "O Rendix tem uma parte grátis e o plano Rendix Ouro, de R$ 5,99 por mês, que libera os recursos marcados como Ouro. O pagamento é feito por Pix e a liberação é manual: depois que você envia o comprovante e o e-mail da conta, o acesso vale por 30 dias. Não há renovação nem cobrança automática. Como a compra é feita à distância, você pode desistir em até 7 dias e pedir o dinheiro de volta (CDC, art. 49), pelo contato abaixo. O preço e o que cada plano inclui podem mudar, sem afetar o período já pago."],
["Sua conta", "Você precisa ter 18 anos ou mais, informar dados verdadeiros e proteger sua senha."],
["O que não é permitido", "Invadir ou sobrecarregar o site, usar robôs para sobrecarregar o site, acessar contas alheias ou enviar foto ilegal, ofensiva ou sem direito de uso. Contas que descumprirem podem ser bloqueadas."],
["Disponibilidade e responsabilidade", "O serviço pode mudar ou ficar fora do ar. Nada nestes termos retira direitos garantidos pelo Código de Defesa do Consumidor ou por outras leis."],
["Encerramento, lei e foro", `Você pode pedir a exclusão da conta em ${CONTATO}. Aplica-se a lei brasileira, e o consumidor pode usar o foro do seu domicílio.`]]],
cookies: ["Política de Cookies", [
["O que usamos", "Cookies e tecnologias parecidas, como o armazenamento local do navegador. O Rendix não usa cookies de publicidade nem ferramentas de análise de audiência."],
["Itens necessários", "Sessão de login (Supabase), para manter você conectado, e o registro de que você viu o aviso de cookies."],
["Serviços externos", "Google Fonts, jsDelivr, Supabase e Vercel recebem dados técnicos, como o IP, para o site funcionar."],
["Como controlar", "Você pode apagar os dados do site nas configurações do navegador. Ao fazer isso, sairá da conta e o aviso aparecerá de novo."]]],
leis: ["Leis que seguimos como referência", [
["LGPD — Lei nº 13.709/2018", "Protege dados pessoais e define os direitos do titular."],
["Marco Civil da Internet — Lei nº 12.965/2014", "Princípios, direitos e deveres no uso da internet no Brasil."],
["Código de Defesa do Consumidor — Lei nº 8.078/1990", "Informação clara e proteção contra práticas abusivas."],
["ECA — Lei nº 8.069/1990 e ECA Digital — Lei nº 15.211/2025", "Proteção de crianças e adolescentes, inclusive em ambientes digitais."],
["Onde ler", "Os textos oficiais estão em planalto.gov.br. Orientações sobre dados e cookies estão em gov.br/anpd."]]]
};

const el = (t, p = {}, ...f) => { const e = Object.assign(document.createElement(t), p); e.append(...f); return e; };
const link = k => el("a", { href: "#" + k, textContent: k === "leis" ? "Leis" : PAGINAS[k][0] });
document.head.append(el("style", { textContent: ".rodape{display:flex;gap:8px 18px;flex-wrap:wrap;font-size:13px;padding:8px 0}.rodape a,.cookie a,.aceite a{color:var(--y)}.legal p{max-width:70ch}.legal h3{margin-top:18px}.cookie{position:fixed;z-index:30;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));max-width:640px;margin:auto;background:#181818;border:2px solid var(--y);border-radius:18px;padding:14px 16px;display:flex;gap:12px;align-items:center;flex-wrap:wrap;box-shadow:0 8px 30px #000a}.cookie span{flex:1;min-width:200px}.cookie button{padding:10px 18px}.aceite{display:flex;gap:8px;align-items:flex-start}.aceite input{width:auto;margin-top:5px}" }));

const w = document.querySelector(".w");
for (const [k, [titulo, partes]] of Object.entries(PAGINAS))
  w.append(el("div", { className: "view legal", id: "v-" + k, hidden: true }, el("section", {}, el("h2", { textContent: titulo }), el("small", { textContent: "Atualizado em " + DATA }),
    ...partes.flatMap(([h, t]) => [el("h3", { textContent: h }), el("p", { textContent: t })]), el("a", { href: "#inicio", className: "btn", textContent: "Voltar ao início" }))));
w.append(el("footer", { className: "rodape" }, ...Object.keys(PAGINAS).map(link)));

function rota() {
  const k = location.hash.slice(1), legal = Object.hasOwn(PAGINAS, k);
  if (legal) document.querySelectorAll(".view").forEach(v => v.hidden = v.id !== "v-" + k);
  else Object.keys(PAGINAS).forEach(n => document.getElementById("v-" + n).hidden = true);
  if (legal) { document.querySelectorAll("nav a[aria-current]").forEach(a => a.removeAttribute("aria-current")); scrollTo(0, 0); }
}
addEventListener("hashchange", rota); rota();

let visto = false;
try { visto = localStorage.getItem("rendix-cookies") === "1"; } catch {}
if (!visto) {
  const caixa = el("div", { className: "cookie", role: "region", ariaLabel: "Aviso de cookies" },
    el("span", {}, "Usamos apenas cookies e armazenamento necessários para o site e o login funcionarem. ", link("cookies")),
    el("button", { type: "button", textContent: "Entendi", onclick: () => { try { localStorage.setItem("rendix-cookies", "1"); } catch {} caixa.remove(); } }));
  document.body.append(caixa);
}

const form = document.getElementById("criarform");
if (form) form.insertBefore(el("label", { className: "aceite" }, el("input", { type: "checkbox", id: "aceite" }),
  el("span", {}, "Tenho 18 anos ou mais, aceito os ", link("termos"), " e li a ", link("privacidade"), ".")), form.querySelector(".acoes"));
})();
