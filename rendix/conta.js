(() => {
const $ = i => document.getElementById(i);
const el = (tag, props = {}, ...filhos) => { const e = Object.assign(document.createElement(tag), props); e.append(...filhos); return e; };
const cfg = window.RENDIX || {};
const pronto = /^https:\/\//.test(cfg.url || "") && !!window.supabase;
const db = pronto ? window.supabase.createClient(cfg.url, cfg.key, { auth: { flowType: "pkce" } }) : null;
let eu = null, recuperando = false, ultimoHist = [];
const aviso = (t, id = "aviso") => $(id).textContent = t;
const botao = (t, f) => el("button", { type: "button", className: "mini", textContent: t, onclick: f });

function foto(p) {
  if (p && p.foto) return el("img", { className: "avatar", alt: "Foto de perfil", src: db.storage.from("fotos").getPublicUrl(p.foto).data.publicUrl + "?v=" + p.foto_v });
  return el("span", { className: "avatar", textContent: ((p && (p.nome || p.email)) || "?")[0].toUpperCase() });
}

function pintar() {
  $("deslogado").hidden = !!eu || recuperando;
  $("logado").hidden = !eu || recuperando;
  $("nova").hidden = !recuperando;
  $("nav-admin").hidden = !(eu && eu.admin && !eu.bloqueado);
  $("nav-conta").textContent = eu ? "Minha conta" : "Entrar";
  $("nav-criar").hidden = !!eu;
  if (eu && ["#criar-conta", "#recuperar"].includes(location.hash)) location.hash = "conta";
  if (!eu) { $("lista").replaceChildren(); $("usuarios").replaceChildren(); return; }
  $("foto").replaceChildren(foto(eu));
  $("ola").textContent = eu.nome || eu.email;
  $("meunome").value = eu.nome;
  const ate = eu.pago_ate && new Date(eu.pago_ate) > new Date() ? new Date(eu.pago_ate).toLocaleDateString("pt-BR") : "";
  $("plano").textContent = eu.admin ? "Plano: admin (acesso total)" : eu.gratis ? "Plano: Full (cortesia)" : ate ? "Plano: Full até " + ate : "Plano: grátis. Veja o Rendix Full na aba Assinar.";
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
  $("lista").replaceChildren(...(data.length ? data.map(h => el("div", { className: "item" },
    el("div", {}, el("b", { textContent: h.banco + " · " + h.produto }),
      el("small", { textContent: `${new Date(h.criado_em).toLocaleDateString("pt-BR")} · ${R(+h.inicial)} + ${R(+h.mensal)}/mês · ${h.meses} meses · total ${R(+h.total)}` })),
    botao("Abrir", () => abrir(h)),
    botao("Apagar", async () => { const r = await db.from("historico").delete().eq("id", h.id); if (r.error) aviso("Não consegui apagar."); else historico(); })
  )) : [el("p", { textContent: "Nada salvo ainda. Abra um banco e toque em Salvar no histórico." })]));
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

async function painel() {
  const [u, h] = await Promise.all([
    db.from("perfis").select("*").order("criado_em", { ascending: false }).limit(500),
    db.from("historico").select("*").order("criado_em", { ascending: false }).limit(1000)]);
  if (u.error || h.error) return aviso("Não consegui carregar o painel.", "aviso-admin");
  $("resumo").textContent = `${u.data.length} usuários · ${h.data.length} simulações recentes`;
  $("usuarios").replaceChildren(...u.data.map(p => {
    const dele = h.data.filter(x => x.usuario === p.id);
    const linha = el("div", { className: "item" }, foto(p), el("div", {},
      el("b", { textContent: (p.nome || "Sem nome") + (p.admin ? " (admin)" : p.bloqueado ? " (bloqueado)" : "") }),
      el("small", { textContent: `${p.email} · ${dele.length} salvas` }),
      el("small", { textContent: p.admin ? "Acesso de admin" : p.gratis ? "Acesso grátis (cortesia)" : new Date(p.pago_ate || 0) > new Date() ? "Pago até " + new Date(p.pago_ate).toLocaleDateString("pt-BR") : "Sem assinatura" }),
      el("details", {}, el("summary", { textContent: "Ver histórico" }),
        ...dele.map(x => el("small", { textContent: `${x.banco} · ${x.meses} meses · ${R(+x.total)}` })))));
    const chamar = async (fn, dados, pergunta, b) => {
      if (b.dataset.ok !== "1") { b.dataset.ok = "1"; b.textContent = pergunta; return; }
      const r = await db.rpc(fn, { alvo: p.id, ...dados });
      if (r.error) aviso("Não consegui alterar. Você rodou o assinatura.sql?", "aviso-admin"); else painel();
    };
    const acao = (texto, fn, dados) => { const b = botao(texto, () => chamar(fn, dados, "Confirmar: " + texto, b)); return b; };
    if (!p.admin) linha.append(acao("Liberar 30 dias", "liberar", { dias: 30 }), acao("Tirar assinatura", "liberar", { dias: 0 }),
      acao(p.gratis ? "Tirar cortesia" : "Dar cortesia", "cortesia", { valor: !p.gratis }));
    if (!p.admin) linha.append(botao(p.bloqueado ? "Desbloquear" : "Bloquear", async () => {
      const r = await db.rpc("bloquear", { alvo: p.id, valor: !p.bloqueado });
      if (r.error) aviso("Não consegui alterar.", "aviso-admin"); else painel();
    }));
    return linha;
  }));
}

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
  aviso(error ? "Não consegui salvar. Salvar o histórico é do plano Full." : "Salvo no seu histórico.", "salvo");
  if (!error) { historico(); if (eu.admin) painel(); }
};
addEventListener("hashchange", () => { aviso("", "salvo"); if (eu && location.hash === "#admin" && eu.admin) painel(); });
// setTimeout evita chamar o Supabase de dentro do proprio aviso de login
db.auth.onAuthStateChange((evento, sessao) => {
  if (evento === "PASSWORD_RECOVERY") { recuperando = true; location.hash = "conta"; }
  if (evento !== "TOKEN_REFRESHED") setTimeout(() => carregar(sessao), 0);
});
})();
