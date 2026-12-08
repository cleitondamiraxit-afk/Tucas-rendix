(() => {
const $ = i => document.getElementById(i);
const el = (tag, props = {}, ...filhos) => { const e = Object.assign(document.createElement(tag), props); e.append(...filhos); return e; };
const cfg = window.RENDIX || {};
const pronto = /^https:\/\//.test(cfg.url || "") && !!window.supabase;
const db = pronto ? window.supabase.createClient(cfg.url, cfg.key, { auth: { flowType: "pkce" } }) : null;
// Portão: com o login configurado, só quem tem conta vê o site. Sem login configurado (prévia), fica aberto.
const LIVRES = ["conta", "criar-conta", "recuperar", "privacidade", "termos", "cookies", "leis"];
const EXIGIR_CONTA = false;   // true = só quem tem conta vê o site; false = site aberto (conta só para salvar e assinar)
let portaoAtivo = EXIGIR_CONTA && !!db;
if (portaoAtivo) document.body.classList.add("portao");
function guarda() {
  if (!portaoAtivo) return;
  if (!LIVRES.includes(location.hash.slice(1))) location.replace("#conta");
}
let eu = null, recuperando = false, ultimoHist = [];
const aviso = (t, id = "aviso") => $(id).textContent = t;
const botao = (t, f) => el("button", { type: "button", className: "mini", textContent: t, onclick: f });

function foto(p) {
  if (p && p.foto) return el("img", { className: "avatar", alt: "Foto de perfil", src: db.storage.from("fotos").getPublicUrl(p.foto).data.publicUrl + "?v=" + p.foto_v });
  return el("span", { className: "avatar", textContent: ((p && (p.nome || p.email)) || "?")[0].toUpperCase() });
}

function pintar() {
  const antes = portaoAtivo; portaoAtivo = EXIGIR_CONTA && !!db && !eu;
  document.body.classList.toggle("portao", portaoAtivo);
  const pm = $("portao-msg"); if (pm) pm.hidden = !portaoAtivo;
  if (antes && !portaoAtivo && !recuperando && ["#conta", "#criar-conta"].includes(location.hash)) location.hash = "inicio";
  guarda();
  $("deslogado").hidden = !!eu || recuperando;
  $("logado").hidden = !eu || recuperando;
  $("nova").hidden = !recuperando;
  $("nav-admin").hidden = !(eu && eu.admin && !eu.bloqueado);
  $("nav-conta").textContent = eu ? "Minha conta" : "Entrar";
  $("nav-criar").hidden = !!eu;
  if (eu && ["#criar-conta", "#recuperar"].includes(location.hash)) location.hash = "conta";
  if (!eu) { $("lista").replaceChildren(); $("mc-stats").replaceChildren(); $("usuarios").replaceChildren(); return; }
  $("foto").replaceChildren(foto(eu));
  $("ola").textContent = eu.nome || eu.email;
  $("meunome").value = eu.nome;
  const ate = eu.pago_ate && new Date(eu.pago_ate) > new Date() ? new Date(eu.pago_ate).toLocaleDateString("pt-BR") : "";
  $("email-mc").textContent = eu.email || "";
  const dias = ate ? Math.max(0, Math.ceil((new Date(eu.pago_ate) - new Date()) / 864e5)) : 0;
  const full = eu.admin || eu.gratis || !!ate;
  $("plano").textContent = eu.admin ? "Plano: admin (acesso total)" : eu.gratis ? "Plano: Ouro (cortesia)" : ate ? "Plano: Ouro até " + ate : "Plano: grátis";
  $("pl-t").textContent = eu.admin ? "Admin" : full ? "Rendix Ouro" : "Grátis";
  $("pl-s").textContent = eu.admin ? "Acesso total ao site." : eu.gratis ? "Acesso Ouro por cortesia." : ate ? "Ativo até " + ate + " (" + dias + " dias restantes)" : "Simulador completo. Desbloqueie ferramentas e o melhor banco no Ouro.";
  $("pl-bar").hidden = !(ate && !eu.admin && !eu.gratis);
  if (ate) $("pl-bar").firstChild.style.width = Math.min(100, dias / 30 * 100) + "%";
  $("pl-cta").hidden = eu.admin || eu.gratis;
  $("pl-cta").textContent = ate ? "Renovar o Ouro" : "Ver o Rendix Ouro";
  if (eu.bloqueado) aviso("Sua conta está bloqueada. Fale com o administrador.");
}

async function carregar(sessao) {
  eu = null;
  if (sessao) {
    const { data, error } = await db.from("perfis").select("*").eq("id", sessao.user.id).single();
    if (error) aviso("Não consegui carregar seu perfil."); else eu = data;
  }
  window.rendixEstado = { eu, db };
  dispatchEvent(new CustomEvent("rendix-conta", { detail: { eu, db } }));
  pintar();
  if (eu) { await historico(); if (eu.admin) await painel(); }
}

async function historico() {
  const { data, error } = await db.from("historico").select("*").eq("usuario", eu.id).order("criado_em", { ascending: false }).limit(100);
  if (error) return aviso("Não consegui carregar o histórico.");
  ultimoHist = data;
  const tot = data.reduce((a, h) => a + (+h.total || 0), 0), max = data.reduce((a, h) => Math.max(a, +h.total || 0), 0);
  const cont = {}; data.forEach(h => cont[h.banco] = (cont[h.banco] || 0) + 1);
  const top = Object.entries(cont).sort((a, b) => b[1] - a[1])[0];
  const st = (v, l) => el("div", {}, el("b", { textContent: v }), el("span", { textContent: l }));
  $("mc-stats").replaceChildren(...(data.length ? [st(String(data.length), "simulações salvas"), st(R(max), "maior resultado"), st(top ? top[0] : "-", "banco mais usado")] : []));
  const logo = b => { const u = typeof LOGOS !== "undefined" && LOGOS[b]; return u ? el("img", { src: u, alt: "", loading: "lazy" }) : el("span", { className: "h-l", textContent: (b || "?")[0] }); };
  $("lista").replaceChildren(...(data.length ? data.map(h => el("div", { className: "h-i" },
    logo(h.banco),
    el("div", {}, el("b", { textContent: h.banco + " · " + h.produto }),
      el("small", { textContent: `${new Date(h.criado_em).toLocaleDateString("pt-BR")} · ${R(+h.inicial)} + ${R(+h.mensal)}/mês · ${h.meses} meses` })),
    el("span", { className: "h-t", textContent: R(+h.total) }),
    el("div", { className: "h-a" }, botao("Abrir", () => abrir(h)),
      botao("Apagar", async () => { const r = await db.from("historico").delete().eq("id", h.id); if (r.error) aviso("Não consegui apagar."); else historico(); }))
  )) : [el("p", { className: "m", textContent: "Nada salvo ainda. Abra um banco e toque em Salvar no histórico." })]));
}

function abrir(h) {
  if (!B[h.banco]) return;
  const mostrar = () => {
    const i = B[h.banco].findIndex(p => p[0] === h.produto);
    sel(h.banco); $("prod").value = Math.max(0, i); pick();
    $("pct").value = h.pct; $("ini").value = h.inicial; $("apo").value = h.mensal; $("mes").value = h.meses; $("cdi").value = h.cdi; draw();
  };
  addEventListener("hashchange", mostrar, { once: true });
  location.hash = slug(h.banco);
}

let admDados = null, admFiltro = "todos", admBusca = "";
const DIA = 864e5, dtbr = d => new Date(d).toLocaleDateString("pt-BR");
const estado = p => {
  if (p.admin) return "admin"; if (p.bloqueado) return "bloqueado"; if (p.gratis) return "cortesia";
  const ate = p.pago_ate ? new Date(p.pago_ate) : null;
  if (ate && ate > new Date()) return (ate - Date.now()) / DIA <= 7 ? "vencendo" : "full";
  return ate ? "vencido" : "gratis";
};
const FILTROS = [["todos", "Todos"], ["full", "Assinantes"], ["vencendo", "Vencendo em 7 dias"], ["vencido", "Vencidos"], ["gratis", "Grátis"], ["bloqueado", "Bloqueados"]];
const noFiltro = (p, f) => f === "todos" || (f === "full" ? ["full", "vencendo", "cortesia"].includes(estado(p)) : estado(p) === f);
function confirmar(b, texto, fn) {
  const orig = b.textContent;
  b.onclick = () => {
    if (b.classList.contains("conf")) { fn(); return; }
    b.classList.add("conf"); b.textContent = "Confirmar: " + texto;
    setTimeout(() => { b.classList.remove("conf"); b.textContent = orig; }, 4000);
  };
  return b;
}
const cel = v => { v = String(v ?? ""); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
function baixarUsuarios() {
  if (!admDados) return;
  const nomes = { admin: "Admin", bloqueado: "Bloqueado", cortesia: "Cortesia", full: "Ouro", vencendo: "Ouro (vencendo)", vencido: "Vencido", gratis: "Grátis" };
  const linhas = [["Nome", "E-mail", "Plano", "Pago até", "Cadastro", "Simulações salvas"]].concat(admDados.u.map(p =>
    [p.nome || "", p.email, nomes[estado(p)], p.pago_ate ? dtbr(p.pago_ate) : "", p.criado_em ? dtbr(p.criado_em) : "", admDados.h.filter(x => x.usuario === p.id).length]));
  const blob = new Blob(["﻿" + linhas.map(l => l.map(cel).join(";")).join("\r\n")], { type: "text/csv;charset=utf-8" });
  const a = el("a", { href: URL.createObjectURL(blob), download: "usuarios-rendix.csv" }); document.body.append(a); a.click(); a.remove();
}
function pintarAdmin() {
  const { u, h } = admDados, agora = Date.now();
  const ativos = u.filter(p => ["full", "vencendo"].includes(estado(p))).length;
  const kpi = (n, t, d) => el("div", { className: "kpi" + (d ? " d" : "") }, el("b", { textContent: n }), el("span", { textContent: t }));
  $("kpis").replaceChildren(kpi(u.length, "usuários"), kpi(ativos, "assinantes pagos"),
    kpi(R(ativos * 5.99), "receita mensal estimada", true), kpi(u.filter(p => p.gratis).length, "cortesias"),
    kpi(u.filter(p => p.criado_em && agora - new Date(p.criado_em) < 7 * DIA).length, "novos em 7 dias"), kpi(h.length, "simulações salvas"));
  $("adm-f").replaceChildren(...FILTROS.map(([k, t]) => {
    const b = el("button", { type: "button", textContent: `${t} (${u.filter(p => noFiltro(p, k)).length})`, className: k === admFiltro ? "on" : "" });
    b.setAttribute("aria-pressed", k === admFiltro); b.onclick = () => { admFiltro = k; pintarAdmin(); }; return b;
  }));
  const q = admBusca.trim().toLowerCase();
  const lista = u.filter(p => noFiltro(p, admFiltro) && (!q || (p.nome || "").toLowerCase().includes(q) || (p.email || "").toLowerCase().includes(q)));
  $("resumo").textContent = `Mostrando ${lista.length} de ${u.length} usuários`;
  const rotulos = { admin: ["adm", "Admin"], bloqueado: ["bloq", "Bloqueado"], cortesia: ["cort", "Cortesia"], gratis: ["", "Grátis"] };
  $("usuarios").replaceChildren(...(lista.length ? lista.map(p => {
    const dele = h.filter(x => x.usuario === p.id), st = estado(p), ate = p.pago_ate ? new Date(p.pago_ate) : null;
    const [cls, txt] = rotulos[st] || (st === "full" ? ["full", "Ouro até " + dtbr(ate)] : st === "vencendo" ? ["venc", "Vence em " + Math.max(0, Math.ceil((ate - agora) / DIA)) + " d"] : ["", "Venceu em " + dtbr(ate)]);
    const card = el("div", { className: "u" }, foto(p), el("div", { className: "u-i" },
      el("div", { className: "u-n" }, el("b", { textContent: p.nome || "Sem nome" }), el("span", { className: "pill " + cls, textContent: txt })),
      el("span", { className: "u-e", textContent: p.email }),
      el("span", { className: "u-m", textContent: `Entrou em ${p.criado_em ? dtbr(p.criado_em) : "—"} · ${dele.length} ${dele.length === 1 ? "simulação" : "simulações"}` })));
    const acoes = el("div", { className: "u-a" });
    const rpc = async (fn, dados) => { const r = await db.rpc(fn, { alvo: p.id, ...dados }); if (r.error) aviso("Não consegui alterar. Você rodou o assinatura.sql?", "aviso-admin"); else { aviso("", "aviso-admin"); painel(); } };
    if (!p.admin) {
      acoes.append(confirmar(el("button", { type: "button", className: "pri", textContent: "+30 dias" }), "liberar 30 dias", () => rpc("liberar", { dias: 30 })));
      if (ate && ate > agora) acoes.append(confirmar(el("button", { type: "button", className: "sec", textContent: "Tirar assinatura" }), "tirar assinatura", () => rpc("liberar", { dias: 0 })));
      acoes.append(confirmar(el("button", { type: "button", className: "sec", textContent: p.gratis ? "Tirar cortesia" : "Dar cortesia" }), p.gratis ? "tirar cortesia" : "dar cortesia", () => rpc("cortesia", { valor: !p.gratis })));
    }
    const cp = el("button", { type: "button", className: "sec", textContent: "Copiar e-mail" });
    cp.onclick = async () => { try { await navigator.clipboard.writeText(p.email); cp.textContent = "Copiado"; } catch { cp.textContent = p.email; } setTimeout(() => cp.textContent = "Copiar e-mail", 2000); };
    acoes.append(cp);
    if (!p.admin) acoes.append(confirmar(el("button", { type: "button", className: "perigo", textContent: p.bloqueado ? "Desbloquear" : "Bloquear" }), p.bloqueado ? "desbloquear" : "bloquear", async () => {
      const r = await db.rpc("bloquear", { alvo: p.id, valor: !p.bloqueado }); if (r.error) aviso("Não consegui alterar.", "aviso-admin"); else painel(); }));
    card.append(acoes);
    if (dele.length) card.append(el("details", { className: "u-h" }, el("summary", { textContent: `Ver histórico (${dele.length})` }),
      el("div", {}, ...dele.slice(0, 30).map(x => el("span", { textContent: `${x.banco} · ${x.meses} meses · ${R(+x.total)}` })))));
    return card;
  }) : [el("div", { className: "adm-vazio", textContent: "Nenhum usuário encontrado." })]));
}
async function painel() {
  const [u, h] = await Promise.all([
    db.from("perfis").select("*").order("criado_em", { ascending: false }).limit(500),
    db.from("historico").select("*").order("criado_em", { ascending: false }).limit(1000)]);
  if (u.error || h.error) return aviso("Não consegui carregar o painel.", "aviso-admin");
  admDados = { u: u.data, h: h.data }; pintarAdmin();
}
$("adm-q").oninput = e => { admBusca = e.target.value; if (admDados) pintarAdmin(); };
$("adm-csv").onclick = baixarUsuarios;

// ---- abas: Entrar / Criar conta / Recuperar senha (funcionam mesmo sem Supabase) ----
const FORMS = { "conta": "entrar", "criar-conta": "criarform", "recuperar": "recuperar" };
function abaAtual() {
  const id = FORMS[location.hash.slice(1)] || "entrar";
  Object.values(FORMS).forEach(f => $(f).hidden = f !== id);
  $("aba-entrar").setAttribute("aria-selected", id === "entrar");
  $("aba-criar").setAttribute("aria-selected", id === "criarform");
}
$("aba-entrar").onclick = () => { location.hash = "conta"; };
$("aba-criar").onclick = () => { location.hash = "criar-conta"; };
addEventListener("hashchange", () => { aviso(""); abaAtual(); });
abaAtual();
document.querySelectorAll(".ver").forEach(b => b.onclick = () => {
  const campos = b.dataset.alvo.split(" ").map($), mostrar = campos[0].type === "password";
  campos.forEach(c => c.type = mostrar ? "text" : "password"); b.textContent = mostrar ? "Ocultar" : "Mostrar";
});
$("csenha").oninput = () => {
  const falta = 8 - $("csenha").value.length;
  $("forca").textContent = falta > 0 ? "Faltam " + falta + " caracteres." : "Senha com tamanho bom.";
  $("forca").className = falta > 0 ? "" : "ok";
};
const erro = e => ({ over_email_send_rate_limit: "Muitos e-mails enviados agora. Tente de novo mais tarde.", user_already_exists: "Esse e-mail já tem conta. Use a aba Entrar.", weak_password: "Senha fraca. Use 8 caracteres ou mais.", email_address_invalid: "E-mail inválido." }[e.code] || "Não foi possível concluir (" + (e.code || e.status || "erro") + ").");

if (!db) {
  aviso("Login ainda não configurado. Siga o arquivo LEIA-ME.txt.");
  $("deslogado").querySelectorAll("input,form button").forEach(e => e.disabled = true);
  $("salvar").onclick = () => aviso("O login ainda não foi configurado.", "salvo");
  return;
}
guarda();
const volta = location.origin + location.pathname;
$("entrar").onsubmit = async e => {
  e.preventDefault(); aviso("Entrando...");
  const { error } = await db.auth.signInWithPassword({ email: $("lemail").value.trim(), password: $("lsenha").value });
  aviso(error ? "Não entrou. Confira e-mail e senha. Se criou a conta agora, confirme o e-mail primeiro." : "");
  if (!error) $("lsenha").value = "";
};
$("criarform").onsubmit = async e => {
  e.preventDefault();
  if ($("csenha").value !== $("csenha2").value) return aviso("As senhas não são iguais.");
  if (!$("aceite")?.checked) return aviso("Marque a caixa aceitando os Termos de Uso e a Política de Privacidade.");
  aviso("Criando conta...");
  const { data, error } = await db.auth.signUp({ email: $("cemail").value.trim(), password: $("csenha").value, options: { data: { nome: $("cnome").value.trim(), aceitou_termos_em: new Date().toISOString() }, emailRedirectTo: volta } });
  if (error) return aviso(erro(error));
  $("csenha").value = $("csenha2").value = "";
  aviso(data.session ? "Conta criada! Você já está dentro." : "Pronto! Confira seu e-mail para confirmar a conta.");
};
$("recuperar").onsubmit = async e => {
  e.preventDefault(); aviso("Enviando...");
  const { error } = await db.auth.resetPasswordForEmail($("remail").value.trim(), { redirectTo: volta });
  aviso(error ? erro(error) : "Se a conta existir, você receberá um e-mail com o link.");
};
$("nova").onsubmit = async e => {
  e.preventDefault();
  const { error } = await db.auth.updateUser({ password: $("novasenha").value });
  if (error) return aviso("Não consegui trocar a senha.");
  recuperando = false; aviso("Senha trocada."); pintar();
};
$("sair").onclick = async () => { await db.auth.signOut(); aviso(""); };
$("csv").onclick = () => {
  if (window.rendixTravado && window.rendixTravado()) { location.hash = "assinar"; return; }
  if (!ultimoHist.length) return aviso("Ainda não há simulações para baixar.");
  const t = v => { let x = String(v ?? ""); if (/^[=+\-@\t\r]/.test(x)) x = "'" + x; return '"' + x.replace(/"/g, '""') + '"'; };
  const n = v => String(+v).replace(".", ",");
  const linhas = [["Data", "Banco", "Produto", "% do CDI", "Valor inicial", "Aporte mensal", "Meses", "CDI ao ano", "Total líquido"].map(t).join(";"),
    ...ultimoHist.map(h => [new Date(h.criado_em).toLocaleDateString("pt-BR"), h.banco, h.produto, n(h.pct), n(h.inicial), n(h.mensal), h.meses, n(h.cdi), n(h.total)].map(t).join(";"))];
  const a = el("a", { href: URL.createObjectURL(new Blob(["\ufeff" + linhas.join("\r\n")], { type: "text/csv;charset=utf-8" })), download: "historico-rendix.csv" });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
$("salvarnome").onclick = async () => {
  const { error } = await db.from("perfis").update({ nome: $("meunome").value.trim() }).eq("id", eu.id);
  if (error) return aviso("Não consegui salvar o nome.");
  eu.nome = $("meunome").value.trim(); pintar(); aviso("Nome salvo.");
};
$("arquivo").onchange = async () => {
  const f = $("arquivo").files[0]; if (!f || !eu) return;
  if (f.size > 2097152 || !/^image\/(jpeg|png|webp|gif)$/.test(f.type)) return aviso("Use JPG, PNG, WEBP ou GIF de até 2 MB.");
  aviso("Enviando foto...");
  const caminho = eu.id + "/foto", v = Date.now();
  let r = await db.storage.from("fotos").upload(caminho, f, { upsert: true, contentType: f.type });
  if (!r.error) r = await db.from("perfis").update({ foto: caminho, foto_v: v }).eq("id", eu.id);
  if (r.error) return aviso("Não consegui enviar a foto.");
  Object.assign(eu, { foto: caminho, foto_v: v }); pintar(); aviso("Foto atualizada.");
};
$("salvar").onclick = async () => {
  if (!eu) { location.hash = "conta"; return aviso("Entre na sua conta para salvar."); }
  if (window.rendixTravado && window.rendixTravado()) { location.hash = "assinar"; return; }
  $("salvar").disabled = true;
  const { error } = await db.from("historico").insert({ banco: bank, produto: B[bank][$("prod").value][0], pct: n("pct"), inicial: n("ini"), mensal: n("apo"), meses: +$("mes").value, cdi: n("cdi"), total: Math.round(S.net * 100) / 100 });
  $("salvar").disabled = false;
  aviso(error ? "Não consegui salvar. Salvar o histórico é do plano Ouro." : "Salvo no seu histórico.", "salvo");
  if (!error) { historico(); if (eu.admin) painel(); }
};
addEventListener("hashchange", () => { guarda(); aviso("", "salvo"); if (eu && location.hash === "#admin" && eu.admin) painel(); });
// setTimeout evita chamar o Supabase de dentro do proprio aviso de login
db.auth.onAuthStateChange((evento, sessao) => {
  if (evento === "PASSWORD_RECOVERY") { recuperando = true; location.hash = "conta"; }
  if (evento !== "TOKEN_REFRESHED") setTimeout(() => carregar(sessao), 0);
});
})();
