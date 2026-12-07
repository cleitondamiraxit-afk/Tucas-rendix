// Cotações de todas as moedas do mundo (base dólar). Fonte: open.er-api.com, gratuita e sem chave.
// A Vercel guarda a resposta por 1 hora; a fonte atualiza 1 vez por dia.
module.exports = async (req, res) => {
  try {
    const r = await fetch("https://open.er-api.com/v6/latest/USD", { headers: { "user-agent": "rendix" } });
    if (!r.ok) throw new Error("fonte " + r.status);
    const j = await r.json();
    if (j.result !== "success" || !j.rates || !j.rates.BRL) throw new Error("resposta inesperada");
    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
    res.status(200).json({ base: "USD", atualizado: j.time_last_update_utc || null, rates: j.rates });
  } catch (e) {
    res.setHeader("Cache-Control", "no-store");
    res.status(502).json({ erro: "Não consegui buscar as cotações agora." });
  }
};
