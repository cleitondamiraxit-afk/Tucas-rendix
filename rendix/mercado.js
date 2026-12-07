// Taxas do Banco Central (SGS) e manchetes por RSS. Não precisa de chave.
const SERIES = { selic: 432, cdi: 4389, ipca: 13522 };
const FEEDS = [
  ["Agência Brasil", "https://agenciabrasil.ebc.com.br/rss/economia/feed.xml"],
  ["InfoMoney", "https://www.infomoney.com.br/feed/"]
];

const buscar = async url => {
  const r = await fetch(url, { headers: { "user-agent": "Rendix/1.0" }, signal: AbortSignal.timeout(8000) });
  if (!r.ok) throw new Error(url + " " + r.status);
  return r;
};

async function taxa(codigo) {
  const r = await buscar(`https://api.bcb.gov.br/dados/serie/bcdata.sgs.${codigo}/dados/ultimos/1?formato=json`);
  const [d] = await r.json();
  const valor = Number(d.valor);
  if (!Number.isFinite(valor)) throw new Error("valor invalido " + codigo);
  return { valor, data: d.data };
}

const limpar = t => (t || "")
  .replace(/<!\[CDATA\[|\]\]>/g, "")
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")
  .trim();

// Procura a foto da notícia: enclosure, media:content, media:thumbnail ou a primeira <img> do texto.
const imagem = item => {
  const bruto = item.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
  const achados = [
    ...bruto.matchAll(/<enclosure[^>]+>/gi), ...bruto.matchAll(/<media:(?:content|thumbnail)[^>]+>/gi)
  ].map(m => m[0]).filter(t => !/type=["']?(?!image)[a-z]+\//i.test(t) || /type=["']?image/i.test(t))
    .map(t => (t.match(/url=["']([^"']+)["']/i) || [])[1]);
  const img = (bruto.match(/<img[^>]+src=["']([^"']+)["']/i) || [])[1];
  const url = [...achados, img].find(u => u && /^https:\/\//i.test(u) && !/\.(mp3|mp4|pdf)(\?|$)/i.test(u));
  return url || null;
};

async function noticias([fonte, url]) {
  const xml = await (await buscar(url)).text();
  return (xml.match(/<item[\s>][\s\S]*?<\/item>/g) || []).slice(0, 10).map(item => {
    const campo = n => limpar((item.match(new RegExp(`<${n}[^>]*>([\\s\\S]*?)</${n}>`)) || [])[1]);
    const data = new Date(campo("pubDate"));
    return { fonte, titulo: campo("title"), link: campo("link"), data: isNaN(data) ? null : data.toISOString(), imagem: imagem(item) };
  }).filter(n => n.titulo && n.link.startsWith("https://"));
}

// Cache de 1 hora na borda da Vercel: os índices são diários, então o BCB é consultado no máximo 1x por hora.
module.exports = async (req, res) => {
  const nomes = Object.keys(SERIES);
  const [taxas, feeds] = await Promise.all([
    Promise.allSettled(nomes.map(n => taxa(SERIES[n]))),
    Promise.allSettled(FEEDS.map(noticias))
  ]);
  const saida = { taxas: {}, noticias: [], atualizado: new Date().toISOString() };
  taxas.forEach((r, i) => { if (r.status === "fulfilled") saida.taxas[nomes[i]] = r.value; else console.error(r.reason); });
  feeds.forEach(r => { if (r.status === "fulfilled") saida.noticias.push(...r.value); else console.error(r.reason); });
  saida.noticias.sort((a, b) => String(b.data).localeCompare(String(a.data)));
  const completo = taxas.every(r => r.status === "fulfilled") && saida.noticias.length;
  res.setHeader("Cache-Control", completo ? "s-maxage=3600, stale-while-revalidate=86400" : "no-store");
  return res.status(200).json(saida);
};
