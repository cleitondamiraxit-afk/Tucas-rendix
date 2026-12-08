// Taxas de cada produto (em % do CDI). É o único lugar para atualizar as taxas dos bancos.
// Formato de cada produto: ["Nome", % do CDI, limite em R$ (0 = sem limite), "observação"].  "POUP" = poupança.
// Quando conferir as taxas nos apps/sites dos bancos, mude a data em "verificado".
window.RENDIX_TAXAS = {
  verificado: "08/12/2026",
  bancos: {
    "Nubank": [["Caixinha", 100, 0, "Rende de 100% a 104% do CDI conforme o prazo; aqui usamos 100%."],
      ["Caixinha Turbo", 120, 5000, "Até 120% do CDI para quem movimenta R$ 900 por mês. Limite de R$ 5 mil; o que passar disso rende 100%."],
      ["Turbo Nubank+ / Ultravioleta", 120, 10000, "Até 120% do CDI com limite de R$ 10 mil. Mensalidades não incluídas."]],
    "Mercado Pago": [["Cofrinho", 100, 0, ""],
      ["Cofrinho turbinado", 120, 5000, "Até 120% do CDI nos primeiros R$ 5 mil, com as condições do app. O que passar rende 100%."],
      ["Cofrinho Meli+", 120, 10000, "Limite de R$ 10 mil com a assinatura Meli+ (não incluída)."]],
    "Caixa": ["POUP"],
    "Inter": [["Porquinho por Objetivo", 100, 0, "100% do CDI com resgate imediato."], ["Porquinho Dia a Dia", 80, 0, "80% do CDI com resgate imediato."], "POUP"],
    "Itaú": [["Cofrinhos", 100, 0, "Confira a taxa do seu perfil no app."], "POUP"],
    "Santander": [["Minhas Reservas (CDB)", 100, 0, "CDB com liquidez diária e FGC. Resgate em menos de 30 dias tem IOF."], "POUP"],
    "Bradesco": [["CDB via Next", 100, 0, "Mínimo de R$ 100. O CDB Fidelidade chega a 101% com prazo de 721 dias."], "POUP"],
    "PicPay": [["Cofrinho", 102, 100000, "Até 102% do CDI para saldo parado há 30 dias, até R$ 100 mil."], "POUP"],
    "Banco do Brasil": [["Cofrinho BB (fundo)", 96, 0, "Fundo sem FGC. 96% é o realizado em 12 meses até out/2026, sem garantia de repetir."], "POUP"],
    "C6 Bank": [["CDB", 100, 0, "Varia de 100% a 107% do CDI conforme valor e prazo; aqui usamos 100%."], "POUP"],
    "PagBank": [["CDB", 100, 0, "A taxa de até 130% é promoção só para novos clientes (máx. 2 meses); aqui usamos 100%."], "POUP"]
  }
};
