// Taxas (Selic, CDI, IPCA) e notícias: busca /api/mercado, guarda no aparelho por 6 horas.
// Sem a API (ou offline) o site continua com os números que já estão na página.
(() => {
const $ = i => document.getElementById(i);
const CH = "rendix-mercado-v1", VALIDADE = 6 * 3600e3;
const pct = (v, c = 2) => Number(v).toFixed(c).replace(".", ",") + "%";
const guardar = d => { try { localStorage.setItem(CH, JSON.stringify({ t: Date.now(), d })); } catch (e) {} };
const ler = () => { try { return JSON.parse(localStorage.getItem(CH)); } catch (e) { return null; } };

// link "Mercado" na barra
const nav = document.querySelector("nav"), viewM = $("v-mercado");
const dv = nav && nav.querySelector('a[href="#duvidas"]');
let link = null;
if (dv) { link = document.createElement("a"); link.href = "#mercado"; link.textContent = "Mercado"; dv.before(link); }

function rota() {
  if (location.hash !== "#mercado") { viewM.hidden = true; if (link) link.removeAttribute("aria-current"); return; }
  document.querySelectorAll(".view").forEach(v => v.hidden = v !== viewM);
  document.querySelectorAll("nav a[aria-current]").forEach(a => a.removeAttribute("aria-current"));
  if (link) link.setAttribute("aria-current", "page");
  scrollTo(0, 0);
}

function aplicar(d) {
  const t = d.taxas || {}, ok = k => t[k] && Number.isFinite(+t[k].valor) && +t[k].valor > 0 && +t[k].valor < 100;
  const set = (k, txt) => document.querySelectorAll(`[data-live="${k}"]`).forEach(e => { if (e.textContent !== txt) { e.textContent = txt; e.classList.remove("flash"); void e.offsetWidth; e.classList.add("flash"); } });
  if (ok("selic")) set("selic", pct(t.selic.valor));
  if (ok("cdi")) set("cdi", pct(t.cdi.valor));
  if (ok("ipca")) set("ipca", pct(t.ipca.valor));
  const data = (t.cdi || t.selic || t.ipca || {}).data;
  if (data) set("quando", "Dados de " + data + ".");
  // ticker
  const tick = document.querySelector(".tick > div");
  if (tick) tick.querySelectorAll("span").forEach(s => {
    const x = s.textContent;
    if (ok("cdi") && /^CDI /.test(x)) s.textContent = "CDI " + pct(t.cdi.valor) + " a.a.";
    else if (ok("selic") && /^SELIC /.test(x)) s.textContent = "SELIC " + pct(t.selic.valor) + " a.a.";
    else if (ok("ipca") && /^IPCA/.test(x)) s.textContent = "IPCA " + pct(t.ipca.valor) + " em 12 meses";
    else if (data && /^Dados de/.test(x)) s.textContent = "Dados de " + data;
  });
  // início e simulador
  setTimeout(() => document.querySelectorAll("[data-n]").forEach(e => {
    const k = e.closest("div").querySelector("span"), n = k && /Selic/.test(k.textContent) ? "selic" : k && /CDI/.test(k.textContent) ? "cdi" : "";
    if (n && ok(n)) { const c = e.cloneNode(false); c.dataset.n = (+t[n].valor).toFixed(2); c.textContent = pct(t[n].valor); e.replaceWith(c); }
  }), 300);
  const cdi = $("cdi");
  if (cdi && ok("cdi") && !cdi.dataset.mexeu) {
    cdi.value = (+t.cdi.valor).toFixed(2);
    cdi.dispatchEvent(new Event("input", { bubbles: true }));
  }
  if (typeof window.rendixStudy === "function") window.rendixStudy();
  noticias(d.noticias || []);
}

function noticias(l) {
  const box = $("mk-news"); if (!box) return;
  if (!l.length) return;
  box.replaceChildren(...l.slice(0, 14).map(n => {
    const a = document.createElement("a"); a.className = "mk-n"; a.href = n.link; a.target = "_blank"; a.rel = "noopener noreferrer";
    const b = document.createElement("b"); b.textContent = n.titulo;
    const s = document.createElement("small"), f = document.createElement("i"); f.textContent = n.fonte;
    s.append(f, n.data ? " · " + new Date(n.data).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" }) : "");
    const txt = document.createElement("div"); txt.append(b, s);
    if (typeof n.imagem === "string" && n.imagem.startsWith("https://")) {
      const im = document.createElement("img"); im.src = n.imagem; im.alt = ""; im.loading = "lazy"; im.decoding = "async"; im.referrerPolicy = "no-referrer";
      im.onerror = () => { im.remove(); a.classList.remove("com-foto"); };
      a.classList.add("com-foto"); a.append(im);
    }
    a.append(txt); return a;
  }));
}

async function carregar() {
  const c = ler();
  if (c && c.d) { aplicar(c.d); if (Date.now() - c.t < VALIDADE) return; }
  try {
    const r = await fetch("/api/mercado", { cache: "no-cache" });
    if (!r.ok) throw 0;
    const d = await r.json();
    if (d && d.taxas && Object.keys(d.taxas).length) { guardar(d); aplicar(d); }
    else if (d && d.noticias) noticias(d.noticias);
  } catch (e) {
    const box = $("mk-news");
    if (box && box.querySelector("p")) box.querySelector("p").textContent = "Não consegui carregar as notícias agora. Tente de novo em alguns minutos.";
  }
}

// se a pessoa mexer no CDI do simulador, não sobrescrevemos mais
const cdi = $("cdi"); if (cdi) cdi.addEventListener("input", e => { if (e.isTrusted) cdi.dataset.mexeu = "1"; });
addEventListener("hashchange", rota); rota();
carregar();
})();
