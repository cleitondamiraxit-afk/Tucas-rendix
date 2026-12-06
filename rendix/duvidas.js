// Rendix Dúvidas: chat com perguntas e respostas prontas (sem IA, sem API).
// Para editar: cada linha é [categoria, pergunta, resposta, palavras-chave, link opcional].
(() => {
"use strict";
const C = ["Começando", "Bancos", "CDI e Selic", "Renda fixa", "Impostos", "Segurança", "Metas", "Usar o Rendix", "Conta", "Dia a dia"];
const T = {
  melhor: ["#melhor", "Abrir o ranking de bancos"], inicio: ["#inicio", "Escolher um banco"],
  invest: ["#investir", "Ver investimentos"], ferr: ["#ferramentas", "Abrir as ferramentas"],
  conta: ["#conta", "Entrar na conta"], criar: ["#criar-conta", "Criar conta"], privacidade: ["#privacidade", "Ler a Política de Privacidade"]
};
const Q = [
// ---------- Começando ----------
[0,"O que é uma caixinha ou cofrinho?","É um espaço dentro do app do banco onde você separa dinheiro e ele rende todo dia. Em geral o dinheiro fica ligado a um CDB, que paga uma parte do CDI. Você pode guardar e tirar quando precisar, conforme as regras de cada banco.","caixinha cofrinho cofre o que e guardar","inicio"],
[0,"Como eu começo a guardar dinheiro?","Comece pequeno e constante. Defina quanto sobra por mês, escolha uma caixinha com liquidez diária e programe um depósito logo que o salário cair. Depois de montar a reserva de emergência, você pode olhar outras opções.","comecar iniciar primeira vez guardar poupar","ferr"],
[0,"Com quanto dinheiro dá pra começar?","Dá para começar com qualquer valor. Muitas caixinhas aceitam depósito de poucos reais. O que muda o resultado é a constância: R$ 50 todo mês por anos pesam mais do que R$ 1.000 uma vez e nenhum depósito depois.","minimo pouco dinheiro 10 reais 50 100 quanto preciso","ferr"],
[0,"O que é renda fixa?","É um tipo de investimento em que as regras de remuneração são conhecidas na hora da compra: um percentual do CDI, uma taxa fixa ou a inflação mais uma taxa. CDB, LCI, LCA e Tesouro Direto são exemplos.","renda fixa o que e conceito","invest"],
[0,"O que é juros compostos?","É o juro sobre juros. Todo mês o rendimento é somado ao saldo e, no mês seguinte, rende também. Por isso o tempo faz tanta diferença: a curva do dinheiro vai ficando mais inclinada. No simulador do Rendix dá para ver isso no gráfico.","juros compostos juro sobre juro bola de neve","inicio"],
[0,"Guardar dinheiro na caixinha é investir?","Na prática, sim: a maioria das caixinhas é um investimento em renda fixa, geralmente CDB. Por isso ela rende e tem imposto de renda. O que muda de uma poupança comum é a regra de rendimento e a forma de tributação.","caixinha e investimento e investir diferenca","inicio"],
[0,"Qual a diferença entre poupar e investir?","Poupar é separar dinheiro de gastos. Investir é colocar esse dinheiro para render. Primeiro você poupa; depois escolhe onde investir. Sem o primeiro passo, não existe o segundo.","poupar investir diferenca","invest"],
[0,"Vale a pena guardar R$ 10 por dia?","Vale. R$ 10 por dia dá cerca de R$ 300 por mês. Em 2 anos, só de depósitos, são R$ 7.200, mais o rendimento. A ferramenta Quanto guardar por mês mostra o resultado com a taxa atual.","10 reais por dia diario","ferr"],
[0,"Quanto tempo leva para o dinheiro render de verdade?","Rende desde o primeiro dia útil, mas o efeito aparece com o tempo. Em prazos curtos, o rendimento é pequeno comparado ao que você depositou. Use o simulador com 1, 5 e 10 anos para ver a diferença.","quanto tempo demora render prazo","inicio"],
[0,"Eu preciso entender de finanças para usar o Rendix?","Não. Escolha o banco, coloque quanto tem e quanto pretende guardar por mês, e o simulador mostra o resultado. Se aparecer um termo estranho, procure aqui no chat.","precisa entender iniciante facil","inicio"],

// ---------- Bancos ----------
[1,"Qual banco rende mais na caixinha?","Depende do valor, do prazo e das condições de cada banco. Algumas caixinhas pagam 100% do CDI e outras só chegam perto disso em ofertas com regras. O ranking do Rendix compara tudo com os seus números.","melhor banco rende mais ranking comparar","melhor"],
[1,"A caixinha do Nubank rende bem?","As caixinhas do Nubank costumam acompanhar 100% do CDI, com uma condição turbinada em alguns casos. As regras mudam, então confira no app. No Rendix, escolha o Nubank e veja a simulação.","nubank nu roxinho caixinha","inicio"],
[1,"O Mercado Pago rende mais que o Nubank?","Às vezes, quando a oferta turbinada vale para o seu valor e você cumpre a condição pedida. Nessa oferta há um limite de valor e de regras. Compare as duas no ranking com o seu valor.","mercado pago mp nubank comparar","melhor"],
[1,"O PicPay vale a pena?","O PicPay tem cofrinhos e outras aplicações. Vale a pena se o rendimento e a liquidez cobrirem o que você precisa. Compare com os outros bancos pelo simulador antes de mover o dinheiro.","picpay cofrinho","inicio"],
[1,"O Inter rende bem?","O Inter tem aplicações de renda fixa e caixinhas. O resultado depende do percentual do CDI da opção escolhida. O simulador mostra o ganho líquido para o seu valor.","inter banco inter","inicio"],
[1,"E o C6 Bank, o que oferece?","O C6 tem CDBs e a conta com rendimento automático. Os percentuais variam por prazo e por perfil de cliente. No Rendix, os valores do C6 são exemplos; confira a taxa no app.","c6 c6 bank","inicio"],
[1,"O PagBank rende?","O PagBank oferece conta com rendimento e CDBs. A taxa mostrada no Rendix é um exemplo para estudo; confirme o percentual atual no app antes de decidir.","pagbank pagseguro","inicio"],
[1,"Vale a pena deixar dinheiro na Caixa?","A Caixa tem poupança e CDB. Quem já usa a Caixa pela conta ou pelo FGTS pode preferir manter tudo lá, mas vale comparar o rendimento do CDB com bancos digitais.","caixa caixa economica poupanca","inicio"],
[1,"Banco do Brasil, Itaú, Santander e Bradesco rendem bem?","São bancos tradicionais. Costumam ter CDB e fundos, mas a taxa para o cliente comum pode ser menor do que nos bancos digitais. Confira o percentual de CDI que oferecem para o seu valor e o seu prazo.","banco do brasil itau santander bradesco tradicional","inicio"],
[1,"Preciso ser cliente do banco para investir lá?","Na maioria dos casos, sim: você precisa ter conta no banco para usar a caixinha ou comprar o CDB pelo app. Corretoras permitem comprar títulos de vários bancos num só lugar.","preciso ser cliente conta aberta","invest"],
[1,"Devo dividir o dinheiro em vários bancos?","Pode ser útil acima do limite do FGC (R$ 250 mil por CPF e por instituição). Para valores menores, um só banco bom costuma bastar. Mais bancos significam mais apps e mais coisas para acompanhar.","dividir varios bancos diversificar","melhor"],
[1,"Por que o Rendix mostra taxas diferentes das que vejo no app?","As taxas mudam e algumas dos bancos são exemplos nossos. O Rendix é um simulador independente: use-o para comparar, e confirme a condição no app antes de aplicar.","taxa diferente app divergente","melhor"],

// ---------- CDI e Selic ----------
[2,"O que é CDI?","É uma taxa de referência do mercado: o rendimento médio dos empréstimos entre bancos. Anda muito perto da Selic. Os investimentos de renda fixa costumam pagar uma porcentagem dele, como 100% do CDI.","cdi o que e taxa","invest"],
[2,"O que é a Selic?","É a taxa básica de juros do Brasil, definida pelo Copom, do Banco Central. Ela influencia o rendimento da renda fixa, o custo dos empréstimos e o financiamento.","selic o que e taxa basica juros","invest"],
[2,"Quem define a Selic e quando?","O Copom, do Banco Central, decide em reuniões periódicas ao longo do ano. No topo do Rendix aparece a data da próxima. Cada reunião pode manter, subir ou baixar a taxa.","copom reuniao quando define","invest"],
[2,"Qual a diferença entre CDI e Selic?","A Selic é a taxa definida pelo Banco Central; o CDI é a taxa que os bancos praticam entre si. Os dois andam quase juntos, com o CDI um pouco abaixo da meta da Selic.","diferenca cdi selic","invest"],
[2,"O que significa render 100% do CDI?","Significa que o investimento paga exatamente a taxa do CDI no período, antes do imposto. 110% do CDI paga 10% a mais do que isso; 80% paga 20% a menos.","100% do cdi significa percentual","inicio"],
[2,"O que é IPCA?","É o índice oficial de inflação do Brasil, medido pelo IBGE. Mostra quanto os preços subiram. Se o seu dinheiro rende menos do que o IPCA, ele perde poder de compra.","ipca inflacao o que e","ferr"],
[2,"Quando a Selic sobe, o que acontece com a caixinha?","O CDI acompanha a Selic. Se ela sobe, o rendimento das caixinhas atreladas ao CDI tende a subir também. Se cair, o rendimento cai junto.","selic sobe caixinha rendimento","invest"],
[2,"Rendimento de 13% ao ano é muito por mês?","Divida por 12 de forma aproximada. Em juros compostos, 13% ao ano dá cerca de 1,02% ao mês. O Rendix faz essa conta por você e já desconta o imposto.","ao ano ao mes converter taxa","inicio"],
[2,"O CDI é fixo?","Não. Ele muda quase todo dia e acompanha a Selic. O Rendix usa a taxa informada no campo de CDI e assume que ela fica constante, o que é uma simplificação.","cdi fixo muda variavel","inicio"],
[2,"A taxa do Rendix está atualizada?","Os dados do site foram pesquisados em 05/12/2026 e podem ter mudado. Você pode editar o campo CDI do simulador para testar outros valores.","taxa atualizada data cdi selic hoje","inicio"],

// ---------- Renda fixa ----------
[3,"O que é CDB?","É o Certificado de Depósito Bancário. Você empresta dinheiro para o banco e recebe juros por isso. Costuma ser protegido pelo FGC dentro do limite. Pode render um percentual do CDI, uma taxa fixa ou IPCA mais uma taxa.","cdb o que e certificado deposito bancario","invest"],
[3,"O que é LCI e LCA?","São letras de crédito: a LCI financia imóveis e a LCA, o agronegócio. Para pessoa física, costumam ser isentas de imposto de renda, mas o rendimento nominal é menor que o de um CDB. Confira a regra vigente.","lci lca letra credito imobiliario agro","ferr"],
[3,"CDB ou LCI: qual é melhor?","Compare o rendimento líquido. Uma LCI de 90% do CDI pode render mais do que um CDB de 100% por causa da isenção, dependendo do prazo. A ferramenta CDB x LCI/LCA faz essa conta.","cdb lci qual melhor comparar","ferr"],
[3,"O que é Tesouro Direto?","É o programa em que você empresta dinheiro ao governo federal. Os principais são Tesouro Selic, IPCA+ e Prefixado. Tem IR regressivo e taxa de custódia para quem passa de certo valor.","tesouro direto o que e governo","invest"],
[3,"Tesouro Selic é seguro?","É considerado um dos investimentos de menor risco do país, porque o devedor é o governo federal. Rende perto da Selic e é muito usado para reserva de emergência.","tesouro selic seguro reserva","invest"],
[3,"O que é liquidez diária?","É poder resgatar o dinheiro todos os dias úteis, sem perder rendimento. As caixinhas costumam ter liquidez diária. Alguns CDBs prendem o dinheiro até o vencimento.","liquidez diaria resgatar sacar","inicio"],
[3,"O que é carência ou vencimento?","É o prazo em que o dinheiro fica preso. Se sair antes, pode perder rendimento ou nem conseguir sacar. Veja isso antes de aplicar o dinheiro que pode precisar.","carencia vencimento prazo preso","invest"],
[3,"O que é um título prefixado?","A taxa é combinada na compra, por exemplo 12% ao ano. Você sabe quanto vai receber no vencimento, mas se sair antes o preço pode oscilar e gerar perda.","prefixado taxa fixa","invest"],
[3,"O que é IPCA+?","O título paga a inflação mais uma taxa fixa. Ele protege o poder de compra no longo prazo, mas pode oscilar de preço se você vender antes do vencimento.","ipca+ ipca mais inflacao titulo","invest"],
[3,"O que são fundos de investimento?","São carteiras em que vários investidores colocam dinheiro e um gestor decide onde aplicar. Cobram taxas e têm regras de IR próprias. Para começar, renda fixa direta costuma ser mais simples de entender.","fundos fundo investimento gestor","invest"],
[3,"E ações, vale a pena?","Ações são renda variável: podem render mais, mas também perder valor. Para dinheiro que você vai precisar em breve, não são indicadas. O Rendix simula renda fixa, não ações.","acoes bolsa renda variavel","invest"],
[3,"Cripto serve como reserva?","O preço de criptomoedas oscila muito e não é garantido por ninguém. Por isso não costuma ser indicada como reserva de emergência. O Rendix não simula cripto.","cripto bitcoin reserva","invest"],

// ---------- Impostos ----------
[4,"Como funciona o imposto de renda na caixinha?","O IR incide só sobre o rendimento, não sobre o valor que você depositou. É descontado na retirada e segue a tabela regressiva: quanto mais tempo o dinheiro fica, menor a alíquota.","imposto renda ir caixinha como funciona","inicio"],
[4,"Qual a tabela do IR da renda fixa?","22,5% até 180 dias, 20% de 181 a 360 dias, 17,5% de 361 a 720 dias e 15% acima de 720 dias. O Rendix aplica essa tabela de acordo com o prazo que você escolher.","tabela ir regressiva aliquota 22,5 15","inicio"],
[4,"O que é IOF?","É um imposto que incide em resgates feitos antes de 30 dias, com alíquota que cai a cada dia até zerar. O Rendix não considera o IOF e avisa isso no rodapé.","iof imposto resgate 30 dias","inicio"],
[4,"A poupança paga imposto de renda?","Para pessoa física, não. Por isso ela é comparada com outras opções pelo rendimento líquido. Ainda assim, em geral rende menos do que uma caixinha de 100% do CDI.","poupanca imposto isenta ir","inicio"],
[4,"Preciso declarar a caixinha no imposto de renda?","Rendimentos de renda fixa costumam entrar na declaração, e o saldo também pode precisar aparecer em bens e direitos. As regras mudam, então confira com um contador ou no site da Receita Federal.","declarar imposto de renda irpf caixinha","inicio"],
[4,"O que é come-cotas?","É um adiantamento do IR em alguns fundos, cobrado em maio e novembro. Não existe em CDB e Tesouro Direto, que cobram o IR só no resgate.","come cotas fundos maio novembro","invest"],
[4,"Existe taxa para guardar dinheiro?","Na caixinha e no CDB do banco, em geral não. No Tesouro Direto há taxa de custódia para valores acima de um limite, e em fundos há taxa de administração. Veja isso antes de aplicar.","taxa custodia administracao cobranca","invest"],
[4,"O Rendix mostra o valor líquido ou bruto?","Mostra os dois: o bruto, antes do imposto, e o líquido, que já desconta o IR. O resultado que vale para o seu bolso é o líquido.","liquido bruto valor imposto descontado","inicio"],

// ---------- Segurança ----------
[5,"O que é o FGC?","É o Fundo Garantidor de Créditos. Se o banco quebrar, ele devolve até R$ 250 mil por CPF e por instituição, com um teto total por período. CDB, LCI, LCA e poupança costumam ser cobertos.","fgc fundo garantidor creditos protege","invest"],
[5,"Meu dinheiro na caixinha está seguro?","Em geral a caixinha é um CDB, coberto pelo FGC dentro do limite. Mas a regra depende do produto e da instituição. Confirme no app se o produto que você usa tem cobertura.","dinheiro seguro caixinha risco banco quebrar","invest"],
[5,"E se o banco quebrar?","Se o produto for coberto pelo FGC, você recebe de volta até o limite. Acima disso, parte do valor pode ficar fora da proteção. Por isso há quem divida valores grandes em mais de uma instituição.","banco quebrar falencia","invest"],
[5,"Banco digital é confiável?","Bancos digitais autorizados pelo Banco Central seguem as mesmas regras de supervisão. Confira se a instituição é autorizada e se o produto tem cobertura do FGC antes de investir.","banco digital confiavel autorizado","inicio"],
[5,"Como evitar golpes de investimento?","Desconfie de promessa de ganho garantido muito acima do mercado, de pressão para decidir logo e de pedido de dinheiro por Pix para pessoa física. Verifique se a empresa é autorizada pelo Banco Central ou pela CVM.","golpe fraude investimento pirâmide","invest"],
[5,"Rendimento garantido de 5% ao mês existe?","Não existe rendimento seguro nesse nível. Se alguém oferece isso, é sinal de alerta. A renda fixa tradicional rende na faixa do CDI, que é bem menos que isso por mês.","5% ao mes garantido promessa","invest"],
[5,"O Rendix pede minha senha do banco?","Nunca. O Rendix não se conecta ao seu banco e nunca pede senha ou dados bancários. Só pede nome e e-mail para criar a conta. Desconfie de qualquer pedido diferente disso.","senha banco pedir seguro dados","privacidade"],
[5,"Como proteger minha conta bancária?","Use senha forte e única, ative a verificação em duas etapas, não clique em links recebidos por mensagem e só instale o app pela loja oficial. O banco nunca pede sua senha por telefone.","proteger conta senha forte duas etapas","conta"],

// ---------- Metas ----------
[6,"O que é reserva de emergência?","É um dinheiro separado para imprevistos, como perda de renda ou conserto urgente. Deve ter liquidez diária e pouco risco. A ferramenta Reserva de emergência calcula o valor ideal para o seu perfil.","reserva emergencia o que e","ferr"],
[6,"Quanto devo ter de reserva de emergência?","A regra comum é de 3 a 12 meses de gastos essenciais, dependendo da estabilidade da sua renda. Quem tem renda variável costuma precisar de mais.","quanto reserva emergencia meses","ferr"],
[6,"Onde guardar a reserva de emergência?","Em algo com liquidez diária e baixo risco, como a caixinha de 100% do CDI ou o Tesouro Selic. Não é lugar de ação nem cripto.","onde guardar reserva emergencia","ferr"],
[6,"Como juntar dinheiro para uma viagem?","Defina o valor e a data. Divida pelo número de meses e programe o depósito. A ferramenta Quanto guardar por mês já calcula com o rendimento.","juntar viagem meta objetivo","ferr"],
[6,"Como juntar para comprar um carro ou uma casa?","Defina a entrada e o prazo. Depois veja quanto guardar por mês. Para metas longas, compare caixinha, CDB e Tesouro, e considere o IR regressivo, que fica menor com o tempo.","comprar carro casa entrada meta","ferr"],
[6,"O que é independência financeira?","É ter patrimônio suficiente para que os rendimentos paguem seus gastos sem precisar trabalhar. A ferramenta Independência financeira mostra quanto juntar para o seu estilo de vida.","independencia financeira aposentadoria viver de renda","ferr"],
[6,"Como funciona a regra 50/30/20?","É um jeito de dividir a renda: 50% para necessidades, 30% para desejos e 20% para guardar ou quitar dívidas. É um ponto de partida, não uma regra fixa. Dá para ajustar à sua realidade na ferramenta.","regra 50 30 20 orcamento","ferr"],
[6,"Devo quitar dívidas antes de investir?","Dívidas com juros altos, como cartão e cheque especial, costumam custar muito mais do que qualquer investimento rende. Em geral vale quitar essas primeiro, mantendo uma reserva mínima.","quitar divida antes investir cartao cheque especial","ferr"],
[6,"Quanto da renda devo guardar?","Muita gente mira em 10% a 20%, mas o importante é começar com o que for possível e aumentar com o tempo. Se hoje só dá 5%, 5% já ajuda.","quanto guardar renda porcentagem","ferr"],
[6,"Como não gastar o dinheiro que guardei?","Automatize: programe o depósito no dia do salário e deixe o dinheiro em uma caixinha com nome do objetivo. Separar por meta ajuda a não misturar com os gastos do mês.","nao gastar disciplina automatizar","ferr"],

// ---------- Usar o Rendix ----------
[7,"Como uso o simulador?","Escolha o banco na tela inicial, veja a caixinha, informe o valor inicial, o depósito mensal e o prazo. O Rendix mostra o saldo no fim e o ganho líquido.","como usar simulador passo a passo","inicio"],
[7,"O que o gráfico mostra?","Mostra a evolução do seu saldo mês a mês. Passe o mouse ou o dedo no gráfico para ver o valor de cada mês e quanto você colocou do próprio bolso.","grafico saldo evolucao","inicio"],
[7,"Como o Rendix escolhe o melhor banco?","Ele simula a mesma quantia em cada banco, com a taxa e as regras de cada um, e ordena pelo resultado líquido. Os bancos com taxa de exemplo aparecem marcados como não confirmados.","melhor banco como escolhe ranking criterio","melhor"],
[7,"O que são as opções turbinadas?","São ofertas de alguns bancos que pagam mais, mas só para quem cumpre uma condição, como um limite de valor ou um depósito mensal. O Rendix aplica o limite, e avisa que a condição precisa ser cumprida.","turbinada turbinado oferta condicao nubank mercado pago","melhor"],
[7,"O Rendix considera o IOF?","Não. O IOF só incide em resgates antes de 30 dias, então a simulação não o inclui. Evite resgatar nesse período.","rendix considera iof","inicio"],
[7,"As simulações são garantia de ganho?","Não. São estimativas educativas que supõem taxa constante, 21 dias úteis por mês e depósito no fim de cada mês. O resultado real pode ser diferente.","garantia ganho estimativa simulacao real","inicio"],
[7,"O Rendix tem relação com os bancos?","Não. É um simulador independente. Nomes e logos pertencem aos seus donos e servem só para identificar cada instituição. Nós não vendemos produtos financeiros.","rendix relacao bancos independente logos","inicio"],
[7,"Quais ferramentas o Rendix tem?","Quanto guardar por mês, Reserva de emergência, Independência financeira, CDB x LCI/LCA, Parcelado ou à vista, Inflação e poder de compra e Orçamento 50/30/20.","quais ferramentas calculadoras","ferr"],
[7,"Como saber se vale parcelar ou pagar à vista?","Use a ferramenta Parcelado ou à vista. Ela calcula o juro escondido do parcelamento e compara com o rendimento que o dinheiro teria se você pagasse a prazo.","parcelar vista parcelado juros escondidos","ferr"],
[7,"Como vejo quanto a inflação reduz meu dinheiro?","Na ferramenta Inflação e poder de compra, informe o valor e o prazo. Ela mostra quanto o dinheiro parado perde de poder de compra com o tempo.","inflacao poder de compra dinheiro parado perde","ferr"],

// ---------- Conta ----------
[8,"Preciso criar conta para usar o Rendix?","Não para simular. A conta serve para salvar seu histórico de simulações e acessar de qualquer aparelho. Criar é grátis.","preciso criar conta obrigatorio","criar"],
[8,"Como crio minha conta?","Clique em Criar conta no topo, informe nome, e-mail e uma senha de pelo menos 8 caracteres, repita a senha e aceite os termos. Dependendo da configuração, você confirma o e-mail pelo link que enviamos.","criar conta cadastro como","criar"],
[8,"Esqueci minha senha, e agora?","Na tela Entrar, clique em Esqueci minha senha, informe seu e-mail e enviaremos um link para criar uma nova. Veja também a caixa de spam.","esqueci senha recuperar redefinir","conta"],
[8,"Não chegou o e-mail de confirmação","Espere alguns minutos e olhe a caixa de spam. Se não chegar, tente de novo mais tarde. Em momentos de muito uso, o envio de e-mails pode atrasar ou ter um limite.","email confirmacao nao chegou spam","conta"],
[8,"Como salvo minhas simulações?","Entre na sua conta e use o botão de salvar no simulador. Elas ficam no histórico da sua conta, e você pode baixar tudo em CSV.","salvar simulacao historico","conta"],
[8,"Posso baixar meu histórico?","Sim. Logado, use o botão Baixar histórico (CSV). O arquivo abre no Excel e no Google Planilhas.","baixar historico csv excel exportar","conta"],
[8,"Como troco minha foto de perfil?","Entre na conta e use a opção de foto de perfil. Escolha uma imagem do seu aparelho. Use apenas fotos que você tem direito de usar.","foto perfil trocar imagem","conta"],
[8,"Como apago minha conta?","Envie o pedido ao contato informado na Política de Privacidade. Depois da exclusão, apagamos seus dados, salvo o que a lei obrigar a guardar.","apagar excluir conta deletar dados lgpd","privacidade"],
[8,"O Rendix guarda minha senha?","Não. A autenticação é feita pelo Supabase e o Rendix não vê sua senha. Mesmo assim, use uma senha única para o site.","rendix guarda senha seguranca supabase","privacidade"],
[8,"O que vocês fazem com meus dados?","Usamos nome e e-mail para a conta e salvamos as simulações que você pedir. Não vendemos seus dados. Os detalhes completos estão na Política de Privacidade.","dados lgpd privacidade o que fazem","privacidade"],

// ---------- Dia a dia ----------
[9,"Vale a pena deixar dinheiro parado na conta corrente?","Em geral não. A conta corrente comum costuma não render, e a inflação corrói o valor. Muitas contas digitais já rendem automaticamente, ou você pode mover o que sobra para uma caixinha.","conta corrente parado nao rende","inicio"],
[9,"Poupança ainda vale a pena?","Para quem quer simplicidade, ainda é uma opção. Mas na maior parte do tempo uma caixinha de 100% do CDI rende mais, mesmo com o IR. Compare no Rendix.","poupanca vale a pena ainda","inicio"],
[9,"Qual a diferença entre poupança e CDB?","A poupança tem regra própria e é isenta de IR. O CDB paga um percentual do CDI e tem IR sobre o rendimento. Em geral o CDB rende mais, mesmo depois do imposto.","poupanca cdb diferenca","inicio"],
[9,"Posso sacar a qualquer hora da caixinha?","Na maioria das caixinhas, sim, em dias úteis. Mas nas turbinadas e em CDBs com prazo pode haver regras. Confira no app do banco.","sacar qualquer hora resgate caixinha","inicio"],
[9,"Quanto rende R$ 1.000 na caixinha?","Em um ano a 100% do CDI, rende algo perto de R$ 110, já descontando o IR, com a taxa atual do site. O resultado exato depende do banco e do prazo. Simule o seu caso.","quanto rende 1000 mil reais","inicio"],
[9,"Quanto rendem R$ 10.000 por mês na caixinha?","Com o CDI atual do site, R$ 10.000 em 100% do CDI rendem em torno de R$ 85 a R$ 95 por mês líquidos. Faça a simulação com o seu banco para o número exato.","quanto rende 10000 por mes dez mil","inicio"],
[9,"Dá para viver de renda com R$ 100 mil?","Só rendendo muito pouco: R$ 100 mil rendem algo perto de R$ 850 a R$ 920 por mês líquidos com as taxas atuais. A ferramenta Independência financeira mostra o patrimônio necessário para a sua renda alvo.","viver de renda 100 mil cem mil","ferr"],
[9,"Por que meu rendimento foi menor que o esperado?","Pode ser o IR, que o Rendix mostra descontado; a taxa ter caído; ou o percentual do CDI ser menor que o simulado. Compare o valor bruto e o líquido do seu app.","rendimento menor esperado diferenca","inicio"],
[9,"Vale resgatar tudo no fim do mês?","Não necessariamente. Resgates antes de 30 dias podem ter IOF, e resgatar antes de 180 dias paga a alíquota mais alta de IR. Quando possível, deixar o dinheiro mais tempo reduz o imposto.","resgatar fim do mes tirar dinheiro","inicio"],
[9,"Posso confiar nas respostas deste chat?","As respostas são educativas, escritas com base nas regras gerais e nos dados de 05/12/2026. Elas não são recomendação de investimento. Para decidir, confira as condições na instituição.","confiar respostas chat recomendacao aviso","inicio"]
];

const $ = id => document.getElementById(id);
const norm = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9+% ]/g, " ");
const PARADA = new Set("o a os as de do da dos das em no na nos nas um uma uns umas que e eu me meu minha como para por com se ao aos ou qual quais quanto quando onde porque pq vc voce eh tem ter ser".split(" "));
const itens = Q.map(([c, q, a, k, l]) => ({ c, q, a, l: T[l], bag: new Set(norm(q + " " + k).split(/\s+/).filter(w => w && !PARADA.has(w))), nq: norm(q) }));

function pontuar(texto) {
  const ws = norm(texto).split(/\s+/).filter(w => w.length > 1 && !PARADA.has(w));
  if (!ws.length) return [];
  return itens.map(it => {
    let p = 0;
    for (const w of ws) {
      if (it.bag.has(w)) p += 3;
      else if (w.length > 3) for (const b of it.bag) if (b.length > 3 && (b.startsWith(w) || w.startsWith(b))) { p += 1.5; break; }
    }
    if (it.nq.includes(norm(texto).trim())) p += 6;
    return { it, p };
  }).filter(x => x.p >= 3).sort((x, y) => y.p - x.p);
}

const chat = $("chat"), chips = $("chips"), lista = $("duv-lista"), txt = $("txt");
let cat = 0;

const PIG = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 14l-2-8 9 4zM32 14l2-8-9 4z" fill="#FF1478"/><circle cx="20" cy="22" r="14" fill="#FF1478"/><ellipse cx="20" cy="26" rx="7" ry="5" fill="#ff7ab4"/><circle cx="17.5" cy="26" r="1.2" fill="#101010"/><circle cx="22.5" cy="26" r="1.2" fill="#101010"/><circle cx="14" cy="18" r="2" fill="#101010"/><circle cx="26" cy="18" r="2" fill="#101010"/></svg>';
const mobile = () => matchMedia("(max-width:860px)").matches, calmo = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
function bolha(t, eu) {
  const w = document.createElement("div"); w.className = "dm " + (eu ? "me" : "bot");
  if (!eu) { const a = document.createElement("span"); a.className = "dm-av"; a.innerHTML = PIG; w.append(a); }
  const e = document.createElement("div"); e.className = "msg"; e.textContent = t; w.append(e);
  chat.append(w); chat.scrollTop = chat.scrollHeight; return w;
}
function digitando() {
  const w = document.createElement("div"); w.className = "dm bot"; const a = document.createElement("span"); a.className = "dm-av"; a.innerHTML = PIG;
  const e = document.createElement("div"); e.className = "msg dm-dig"; e.innerHTML = "<i></i><i></i><i></i>"; e.setAttribute("aria-label", "Digitando");
  w.append(a, e); chat.append(w); chat.scrollTop = chat.scrollHeight; return w;
}
function botao(t, fn, cls) {
  const b = document.createElement("button"); b.type = "button"; b.textContent = t; if (cls) b.className = cls; b.onclick = fn; return b;
}
function sugestoes(lista, titulo) {
  const extra = document.createElement("div"); extra.className = "duv-extra";
  if (titulo) { const t = document.createElement("small"); t.textContent = titulo; extra.append(t); }
  lista.forEach(r => extra.append(botao(r.q, () => perguntar(r.q, r)))); return extra;
}
function responder(it, relacionadas) {
  bolha(it.a, false);
  const extra = document.createElement("div"); extra.className = "duv-extra";
  if (it.l) { const a = document.createElement("a"); a.href = it.l[0]; a.className = "duv-go"; a.textContent = it.l[1] + " →"; extra.append(a); }
  if (relacionadas && relacionadas.length) extra.append(...sugestoes(relacionadas, "Veja também").childNodes);
  if (extra.childNodes.length) chat.append(extra);
  chat.scrollTop = chat.scrollHeight;
}
function depois(fn) { const d = digitando(); const f = () => { d.remove(); fn(); }; calmo() ? f() : setTimeout(f, 550); }
function perguntar(texto, item) {
  texto = texto.trim(); if (!texto) return;
  bolha(texto, true); txt.value = "";
  if (mobile()) $("dv-chat").scrollIntoView({ behavior: "smooth", block: "start" });
  if (item) {
    const rel = itens.filter(x => x.c === item.c && x !== item).sort(() => .5 - Math.random()).slice(0, 3);
    return depois(() => responder(item, rel));
  }
  const r = pontuar(texto);
  if (r.length) return depois(() => responder(r[0].it, r.slice(1, 4).map(x => x.it)));
  depois(() => {
    bolha("Não achei uma resposta pronta para isso. Escolha um dos temas ao lado ou tente outras palavras, como CDI, imposto, FGC, reserva ou Nubank.", false);
    chat.append(sugestoes(itens.filter(x => x.c === cat).slice(0, 3))); chat.scrollTop = chat.scrollHeight;
  });
}
function pintarLista() {
  chips.replaceChildren(...C.map((n, i) => { const b = botao(n, () => { cat = i; pintarLista(); }, i === cat ? "on" : ""); b.setAttribute("aria-pressed", i === cat); return b; }));
  lista.replaceChildren(...itens.filter(x => x.c === cat).map(x => botao(x.q, () => perguntar(x.q, x), "duv-q")));
}
pintarLista();
$("ask").onsubmit = e => { e.preventDefault(); perguntar(txt.value); };
$("duv-limpar").onclick = () => { chat.replaceChildren(); bolha("Chat limpo. O que você quer saber?", false); };
bolha("Oi! Eu sou o Rendix Dúvidas. Escolha um tema, toque numa pergunta ou escreva a sua. As respostas são prontas e educativas, não são recomendação de investimento.", false);

// atalhos antigos (#ia) levam para a nova aba
if (location.hash === "#ia") location.hash = "#duvidas";
addEventListener("hashchange", () => { if (location.hash === "#ia") location.hash = "#duvidas"; });
})();
