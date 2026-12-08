// Rendix: extras para celular e crescimento (instalar como app, compartilhar, "como funciona").
(() => {
const $ = i => document.getElementById(i);
const el = (t, p = {}, ...f) => { const e = Object.assign(document.createElement(t), p); e.append(...f); return e; };

// 1. "Como funciona" e cartão de instalar na página inicial
const tri = document.querySelector("#v-inicio .tri");
let pedido = null;
if (tri) {
  const passo = (n, t, d) => el("div", {}, el("i", { textContent: n }), el("b", { textContent: t }), el("span", { textContent: d }));
  const como = el("section", {}, el("h2", { textContent: "Como funciona" }), el("div", { className: "como" },
    passo("1", "Escolha o banco", "Nubank, Inter, Itaú e mais 8 opções."),
    passo("2", "Simule o seu plano", "Coloque valor, prazo e veja quanto rende."),
    passo("3", "Compare e decida", "O ranking mostra onde o dinheiro rende mais.")));
  const btn = el("button", { type: "button", className: "mini principal", textContent: "Instalar" });
  const txt = el("span", { textContent: "Abre mais rápido e fica na tela inicial, como um app." });
  const card = el("div", { className: "app-card", hidden: true }, el("div", {}, el("b", { textContent: "Leve o Rendix no celular" }), txt), btn);
  tri.after(como); como.after(card);
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent), jaApp = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  if (!jaApp && ios) { card.hidden = false; btn.hidden = true; txt.textContent = "No iPhone: toque em Compartilhar e depois em Adicionar à Tela de Início."; }
  addEventListener("beforeinstallprompt", e => { e.preventDefault(); pedido = e; if (!jaApp) card.hidden = false; });
  btn.onclick = async () => { if (!pedido) return; pedido.prompt(); try { await pedido.userChoice; } catch {} pedido = null; card.hidden = true; };
  addEventListener("appinstalled", () => card.hidden = true);
}

// 2. Compartilhar o resultado da simulação
const salvar = $("salvar");
if (salvar) {
  const b = el("button", { type: "button", className: "mini compart", textContent: "Compartilhar" });
  salvar.after(b);
  b.onclick = async () => {
    const banco = ($("bn") || {}).textContent || "meu banco", fin = ($("fin") || {}).textContent || "", prazo = ($("mtx") || {}).textContent || "";
    const texto = `Simulei no Rendix: guardando no ${banco}, eu teria ${fin} em ${prazo.replace(/\s*\(.*\)/, "")}. Simule o seu:`;
    const url = location.origin + location.pathname;
    try { if (navigator.share) { await navigator.share({ title: "Rendix", text: texto, url }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(texto + " " + url); b.textContent = "Copiado"; } catch { b.textContent = "Não consegui copiar"; }
    setTimeout(() => b.textContent = "Compartilhar", 2000);
  };
}

// 3. Menu "sanduíche" no celular (os botões ficam escondidos até tocar nas 3 barrinhas)
const nav = document.querySelector("nav");
if (nav) {
  const bt = el("button", { type: "button", className: "menu-btn", ariaExpanded: "false", ariaLabel: "Abrir menu" });
  bt.append(el("i"), el("i"), el("i")); nav.append(bt);
  const fechar = () => { nav.classList.remove("aberto"); bt.setAttribute("aria-expanded", "false"); bt.setAttribute("aria-label", "Abrir menu"); };
  bt.onclick = () => { const a = nav.classList.toggle("aberto"); bt.setAttribute("aria-expanded", a); bt.setAttribute("aria-label", a ? "Fechar menu" : "Abrir menu"); };
  nav.addEventListener("click", e => { if (e.target.closest("a")) fechar(); });
  addEventListener("hashchange", fechar);
  addEventListener("keydown", e => { if (e.key === "Escape") fechar(); });
  document.addEventListener("click", e => { if (!nav.contains(e.target)) fechar(); });
  matchMedia("(min-width: 761px)").addEventListener("change", fechar);
}

// 4. App instalável e funcionamento sem internet (só em site https)
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
})();
