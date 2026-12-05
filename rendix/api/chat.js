// Servidor da Rendix IA (função serverless da Vercel).
// Modelo Llama por API compatível com OpenAI (padrão: OpenRouter).
// Variáveis: AI_KEY (obrigatória), AI_URL e AI_MODEL (opcionais).
// A chave fica na variável de ambiente AI_KEY. Nunca coloque no index.html.
const REGRAS = "Você é a Rendix IA, assistente de educação financeira para jovens brasileiros. Responda em português, curto, simples, sem markdown. Dados de 05/12/2026: Selic 13,75% a.a. (mantida em 4/11; Copom decide em 9/12, mercado espera manutenção); CDI 13,65% a.a.; IPCA-15 de novembro 4,64% em 12 meses; Focus 23/11: IPCA 5,15% em 2026, Selic 13% no fim de 2027; poupança cerca de 0,64% ao mês; Tesouro em 26/11: Prefixado 2029 14,47%, IPCA+ 2032 IPCA+7,69%; caixinhas: Nubank 100% do CDI (115% e 120% com condições), Mercado Pago igual, PicPay 102%, Inter e Itaú 100%, BB cerca de 96%. Você não tem acesso à internet: diga isso se pedirem dados mais novos. Não invente números. Não é recomendação de investimento.";

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "metodo" });
  const key = process.env.AI_KEY;
  if (!key) return res.status(500).json({ error: "sem chave" });

  const list = req.body && req.body.messages;
  const ok = Array.isArray(list) && list.length > 0 && list.length <= 9 &&
    list.every(m => m && (m.role === "user" || m.role === "assistant") &&
      typeof m.content === "string" && m.content.trim() &&
      m.content.length <= (m.role === "user" ? 500 : 4000)) &&
    list[0].role === "user" && list[list.length - 1].role === "user";
  if (!ok) return res.status(400).json({ error: "pergunta invalida" });

  try {
    const url = process.env.AI_URL || "https://openrouter.ai/api/v1/chat/completions";
    const r = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json", "authorization": "Bearer " + key },
      body: JSON.stringify({
        model: process.env.AI_MODEL || "meta-llama/llama-3.3-70b-instruct",
        max_tokens: 700,
        messages: [{ role: "system", content: REGRAS }, ...list.map(m => ({ role: m.role, content: m.content }))]
      })
    });
    if (!r.ok) {
      console.error(r.status, await r.text());
      return res.status(r.status === 429 ? 429 : 502).json({ error: r.status === 429 ? "limite" : "falha" });
    }
    const data = await r.json();
    const text = data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
    if (!text) { console.error("resposta vazia", JSON.stringify(data)); return res.status(502).json({ error: "falha" }); }
    return res.status(200).json({ text });
  } catch (e) {
    console.error(e);
    return res.status(502).json({ error: "falha" });
  }
};
