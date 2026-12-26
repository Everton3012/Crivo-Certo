import type { OfertaAfiliado, ProdutoCatalogo } from "@/lib/validators/catalogo"

function ofertasPadrao(termoBusca: string): OfertaAfiliado[] {
  return [
    { lojaId: "mercadolivre", termoBusca, statusLink: "busca_oficial_pendente" },
    { lojaId: "shopee", termoBusca, statusLink: "busca_oficial_pendente" },
    { lojaId: "amazon", termoBusca, statusLink: "busca_oficial_pendente" },
  ]
}

const DATA_V3 = "2026-12-26"

/**
 * Expansão Universal v3 — Lote Casa, Cozinha, Eletrodomésticos, Móveis e Smart Home
 * (55 produtos reais e verificáveis comercializados oficialmente no Brasil).
 * Zero preços, descontos, notas, estoque ou avaliações inventadas.
 */
export const produtosV3Casa: ProdutoCatalogo[] = [
  // ===========================================================================
  // 1. AIR FRYERS (5 produtos — casa-e-cozinha)
  // ===========================================================================
  {
    id: "mondial-afn-80-bi",
    nome: "Air Fryer Mondial Mega Family 8L AFN-80-BI",
    marca: "Mondial",
    modelo: "AFN-80-BI",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Fritadeira elétrica sem óleo de 8 litros com cesto quadrado de ampla área plana, 1900 W de potência nominal e painel mecânico com acabamento Black Inox.",
    idealPara: "Famílias grandes que precisam preparar porções maiores ou assados inteiros sem empilhar alimentos.",
    especificacoes: [
      { chave: "Capacidade", valor: "8 litros (cesto quadrado)" },
      { chave: "Potência", valor: "1900 W (127V ou 220V)" },
      { chave: "Painel", valor: "Mecânico (botões giratórios até 200 °C)" },
      { chave: "Timer", valor: "60 minutos com desligamento automático" },
    ],
    destaquesCurtos: ["8 L", "1900 W", "Cesto quadrado"],
    pros: [
      "Cesto quadrado de 8 L acomoda peças grandes e porções familiares com melhor circulação",
      "Potência de 1900 W compatível com o volume amplo da cuba",
      "Operação direta em botões giratórios com ampla rede de assistência técnica no Brasil",
    ],
    contras: [
      "Exige mais espaço livre na bancada e tomada de 16 A/20 A conforme a tensão escolhida",
      "Não possui painel digital nem visor frontal transparente",
    ],
    ofertas: ofertasPadrao("Air Fryer Mondial 8L AFN-80-BI"),
    fonteEspecificacoes: "Ficha técnica oficial Mondial Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "philips-walita-ri9270-xl",
    nome: "Airfryer Philips Walita Essential XL 6,2L RI9270",
    marca: "Philips Walita",
    modelo: "RI9270",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Fritadeira elétrica Série 3000 com capacidade total de 6,2 L (cesto útil de cerca de 4,5–4,6 L), 2000 W de potência, painel digital touch e tecnologia RapidAir.",
    idealPara: "Quem prioriza circulação rápida de ar, predefinições digitais e garantia de 2 anos de fábrica.",
    especificacoes: [
      { chave: "Capacidade", valor: "6,2 L total (aprox. 1,2 kg de alimentos)" },
      { chave: "Potência", valor: "2000 W (127V ou 220V)" },
      { chave: "Painel", valor: "Digital Touch com predefinições" },
      { chave: "Temperatura", valor: "80 °C a 200 °C com timer de 60 min" },
    ],
    destaquesCurtos: ["6,2 L", "2000 W", "Digital Touch"],
    pros: [
      "Motorização de 2000 W entrega aquecimento ágil em conjunto com a base RapidAir",
      "Painel digital touch facilita repetir receitas e manter alimentos aquecidos",
      "Partes removíveis compatíveis com lava-louças segundo o fabricante",
    ],
    contras: [
      "Não é bivolt e requer atenção à corrente da tomada residencial",
      "Cesto redondo aproveita menos área plana que opções quadradas de 8 L",
    ],
    ofertas: ofertasPadrao("Airfryer Philips Walita Essential XL RI9270"),
    fonteEspecificacoes: "Ficha técnica oficial Philips Walita Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "oster-black-inox-ofrt660",
    nome: "Air Fryer Oster Black Inox 2 em 1 4,8L OFRT660",
    marca: "Oster",
    modelo: "OFRT660",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Fritadeira digital de 4,8 L com 1500 W, faixa ampliada de 40 °C a 200 °C, função desidratar programável por até 4 horas e 8 funções pré-programadas.",
    idealPara: "Casais e famílias médias que querem controle digital e função desidratar em tamanho compacto.",
    especificacoes: [
      { chave: "Capacidade", valor: "4,8 litros" },
      { chave: "Potência", valor: "1500 W (127V ou 220V)" },
      { chave: "Painel", valor: "Digital com 8 funções pré-programadas" },
      { chave: "Temperatura", valor: "40 °C a 200 °C (inclui modo desidratar)" },
    ],
    destaquesCurtos: ["4,8 L", "1500 W", "Desidratar"],
    pros: [
      "Controle a partir de 40 °C permite desidratar frutas e ervas sem ocupar espaço de forno Oven",
      "Acabamento Black Inox discreto com painel digital intuitivo",
      "Potência de 1500 W equilibra desempenho e menor exigência elétrica na maioria das cozinhas",
    ],
    contras: [
      "Capacidade de 4,8 L pode ficar justa para assados muito volumosos",
      "Não possui visor frontal transparente",
    ],
    ofertas: ofertasPadrao("Air Fryer Oster Black Inox OFRT660 4,8L"),
    fonteEspecificacoes: "Ficha técnica oficial Oster Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "arno-airfry-super-ey2018b2",
    nome: "Air Fryer Arno Airfry Super 4,2L EY2018B2",
    marca: "Arno",
    modelo: "EY2018B2",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Fritadeira sem óleo de cesto tradicional com 4,2 litros, 1400 W de potência, controle mecânico até 200 °C e timer de 60 minutos com desligamento automático.",
    idealPara: "Cozinhas compactas e uso diário descomplicado para 2 a 4 pessoas.",
    especificacoes: [
      { chave: "Capacidade", valor: "4,2 litros" },
      { chave: "Potência", valor: "1400 W (127V ou 220V)" },
      { chave: "Painel", valor: "Mecânico (temperatura até 200 °C)" },
      { chave: "Timer", valor: "Até 60 minutos com desligamento automático" },
    ],
    destaquesCurtos: ["4,2 L", "1400 W", "Compacta"],
    pros: [
      "Formato compacto encaixa facilmente em bancadas pequenas",
      "Controles mecânicos simples e diretos para o uso cotidiano",
      "Cesto removível com revestimento antiaderente facilita a limpeza",
    ],
    contras: [
      "Potência de 1400 W é mais modesta que modelos de 1900–2000 W",
      "Sem painel digital ou função desidratar em baixa temperatura",
    ],
    ofertas: ofertasPadrao("Air Fryer Arno Airfry Super 4,2L EY2018B2"),
    fonteEspecificacoes: "Ficha técnica oficial Arno Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "britania-air-fryer-oven-bfr2100p",
    nome: "Air Fryer Oven Britânia 12L BFR2100P",
    marca: "Britânia",
    modelo: "BFR2100P",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Fritadeira e forno elétrico 4 em 1 com 12 L de capacidade interna, 1800 W, cesto removível de 4 L, 2 assadeiras perfuradas, porta de vidro com luz e painel touch.",
    idealPara: "Quem deseja assar em mais de um nível, desidratar alimentos e acompanhar o ponto pelo visor.",
    especificacoes: [
      { chave: "Capacidade", valor: "12 L internos (cesto removível de 4 L)" },
      { chave: "Potência", valor: "1800 W (127V ou 220V)" },
      { chave: "Painel", valor: "Digital Touch com 9 funções" },
      { chave: "Acessórios", valor: "2 assadeiras perfuradas, cesto 4 L e bandeja coletora" },
    ],
    destaquesCurtos: ["Oven 12 L", "1800 W", "Visor com luz"],
    pros: [
      "Porta transparente com iluminação interna evita abrir o forno durante o preparo",
      "Faixa de 30 °C a 80 °C dedicada à função desidratar por até 24 horas",
      "Combina uso de cesto para batatas e assadeiras em múltiplos níveis",
    ],
    contras: [
      "Ocupa mais altura e profundidade na bancada e requer plugue 16 A conforme a versão",
      "Exige limpeza cuidadosa das paredes internas e das bandejas perfuradas",
    ],
    ofertas: ofertasPadrao("Air Fryer Oven Britania 12L BFR2100P"),
    fonteEspecificacoes: "Ficha técnica oficial Britânia Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 2. CAFETEIRAS (5 produtos — casa-e-cozinha)
  // ===========================================================================
  {
    id: "tres-coracoes-passione",
    nome: "Cafeteira Expresso Três Corações Passione",
    marca: "Três Corações",
    modelo: "Passione",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Cafeteira de cápsulas multibebidas com sistema multipressão de 2 a 15 bar, reservatório de 650 ml e preparo silencioso de espressos, filtrados, chás e bebidas cremosas.",
    idealPara: "Quem busca variedade de bebidas do sistema Três Corações em um aparelho compacto e silencioso.",
    especificacoes: [
      { chave: "Sistema", valor: "Cápsulas multibebidas Três Corações" },
      { chave: "Pressão", valor: "Multipressão (2 a 15 bar)" },
      { chave: "Reservatório", valor: "650 ml removível" },
      { chave: "Recursos", valor: "3 botões de dosagem e compartimento interno para cápsulas" },
    ],
    destaquesCurtos: ["Multipressão", "650 ml", "Multibebidas"],
    pros: [
      "Sistema multipressão extrai tanto espressos sob pressão quanto cafés filtrados e chás",
      "Formato estreito ocupa pouco espaço em bancadas ou escritórios compactos",
      "Ampla oferta de cápsulas em supermercados brasileiros",
    ],
    contras: [
      "Reservatório de 650 ml exige reabastecimento mais frequente para vários moradores",
      "Depende de cápsulas exclusivas do ecossistema Três Corações",
    ],
    ofertas: ofertasPadrao("Cafeteira Tres Coracoes Passione"),
    fonteEspecificacoes: "Ficha técnica oficial Três Corações Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "nespresso-inissia",
    nome: "Cafeteira Nespresso Inissia 19 Bar",
    marca: "Nespresso",
    modelo: "Inissia",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Máquina de café espresso compacta do sistema Nespresso Original com bomba de 19 bar, aquecimento rápido, reservatório de 700 ml e dois tamanhos programáveis.",
    idealPara: "Quem prefere espresso rápido com cápsulas Nespresso Original ou compatíveis em corpo leve.",
    especificacoes: [
      { chave: "Sistema", valor: "Cápsulas Nespresso Original e compatíveis" },
      { chave: "Pressão", valor: "19 bar" },
      { chave: "Reservatório", valor: "700 ml (até 11 cápsulas usadas)" },
      { chave: "Dosagem", valor: "Espresso (~40 ml) e Lungo (~110 ml)" },
    ],
    destaquesCurtos: ["19 bar", "700 ml", "Ultracompacta"],
    pros: [
      "Bomba de 19 bar e aquecimento rápido para xícaras de espresso e lungo",
      "Aceita ampla variedade de cápsulas compatíveis do padrão Original no Brasil",
      "Desligamento automático programável para economia de energia",
    ],
    contras: [
      "Não prepara bebidas lácteas automaticamente sem espumador separado",
      "Não é bivolt: exige escolha exata entre 127V e 220V",
    ],
    ofertas: ofertasPadrao("Cafeteira Nespresso Inissia"),
    fonteEspecificacoes: "Ficha técnica oficial Nespresso Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "philco-coffee-express-pcf24",
    nome: "Cafeteira Philco Coffee Express 20 Bar PCF24",
    marca: "Philco",
    modelo: "PCF24",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Cafeteira espresso 4 em 1 com 20 bar de pressão, reservatório de 1,6 L, compatibilidade com café moído e adaptadores para cápsulas Nespresso e Três Corações.",
    idealPara: "Quem quer alternar entre pó moído e dois sistemas de cápsulas com bico vaporizador.",
    especificacoes: [
      { chave: "Sistema", valor: "4 em 1 (pó, Nespresso e Três Corações)" },
      { chave: "Pressão", valor: "20 bar" },
      { chave: "Reservatório", valor: "1,6 litro removível" },
      { chave: "Recursos", valor: "Bico vaporizador e placa superior aquecida" },
    ],
    destaquesCurtos: ["20 bar", "1,6 L", "Pó + Cápsulas"],
    pros: [
      "Adaptadores inclusos permitem usar café moído ou cápsulas de dois sistemas populares",
      "Reservatório amplo de 1,6 L reduz reabastecimentos ao longo do dia",
      "Bico vaporizador possibilita espumar leite para cappuccinos e lattes",
    ],
    contras: [
      "Ocupa mais largura e profundidade na bancada que cafeteiras de cápsula simples",
      "Vaporização manual exige pequena curva de prática e limpeza após cada uso",
    ],
    ofertas: ofertasPadrao("Cafeteira Philco Coffee Express PCF24 20 Bar"),
    fonteEspecificacoes: "Ficha técnica oficial Philco Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "mondial-dolce-arome-c-32",
    nome: "Cafeteira Elétrica Mondial Dolce Arome C-32",
    marca: "Mondial",
    modelo: "C-32",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Cafeteira elétrica de filtro para até 32 xícaras pequenas (~1,28 L), 800 W, jarra de vidro com base aquecedora, corta-pingos e filtro permanente lavável.",
    idealPara: "Famílias e escritórios pequenos que consomem café coado fresco em maior volume diário.",
    especificacoes: [
      { chave: "Sistema", valor: "Filtro elétrico (coado)" },
      { chave: "Capacidade", valor: "1,28 L (até 32 xícaras de café)" },
      { chave: "Potência", valor: "800 W (127V ou 220V)" },
      { chave: "Recursos", valor: "Jarra de vidro, base aquecedora e filtro permanente" },
    ],
    destaquesCurtos: ["1,28 L", "800 W", "Filtro lavável"],
    pros: [
      "Alto volume por preparo mantém o café quente na base térmica de apoio",
      "Filtro permanente dispensa o uso contínuo de filtros de papel",
      "Sistema corta-pingos permite servir antes do término da passagem da água",
    ],
    contras: [
      "Jarra de vidro exige cuidado extra no manuseio e lavagem",
      "Não possui timer programável digital nem jarra térmica sem base",
    ],
    ofertas: ofertasPadrao("Cafeteira Mondial Dolce Arome C-32 32 xicaras"),
    fonteEspecificacoes: "Ficha técnica oficial Mondial Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "delonghi-dedica-ec685",
    nome: "Cafeteira Espresso De'Longhi Dedica EC685",
    marca: "De'Longhi",
    modelo: "EC685",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Máquina espresso semiautomática em corpo metálico estreito (15 cm de largura), bomba de 15 bar, sistema Thermoblock, reservatório de 1,1 L e vaporizador manual.",
    idealPara: "Entusiastas de café moído que têm pouco espaço na bancada e querem vaporização manual.",
    especificacoes: [
      { chave: "Sistema", valor: "Semiautomática (café moído ou sachê E.S.E.)" },
      { chave: "Pressão", valor: "15 bar" },
      { chave: "Reservatório", valor: "1,1 litro removível" },
      { chave: "Recursos", valor: "Aquecimento Thermoblock e vaporizador ajustável" },
    ],
    destaquesCurtos: ["15 bar", "1,1 L", "Corpo 15 cm"],
    pros: [
      "Largura reduzida de aproximadamente 15 cm encaixa bem em cozinhas compactas",
      "Sistema Thermoblock aquece rapidamente e permite ajustes básicos de temperatura e volume",
      "Bandeja dupla acomoda xícaras de espresso e canecas mais altas",
    ],
    contras: [
      "Exige moedor adequado à parte para extrair o melhor resultado com café fresco",
      "Não possui reservatório automático de leite nem moedor integrado",
    ],
    ofertas: ofertasPadrao("Cafeteira DeLonghi Dedica EC685"),
    fonteEspecificacoes: "Ficha técnica oficial De'Longhi Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 3. PANELAS DE PRESSÃO ELÉTRICAS (4 produtos — casa-e-cozinha)
  // ===========================================================================
  {
    id: "arno-panela-pressao-pp01",
    nome: "Panela de Pressão Elétrica Arno PP01 5L",
    marca: "Arno",
    modelo: "PP01",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Panela de pressão elétrica de 5 litros com 1000 W, 7 programas automáticos, timer de 60 minutos, função manter aquecido e 6 dispositivos de segurança.",
    idealPara: "Quem busca cozimento sob pressão simples por botão rotativo para 2 a 6 pessoas.",
    especificacoes: [
      { chave: "Capacidade", valor: "5 litros" },
      { chave: "Potência", valor: "1000 W (127V ou 220V)" },
      { chave: "Segurança", valor: "6 sistemas integrados de segurança" },
      { chave: "Recursos", valor: "7 programas automáticos e função manter aquecido" },
    ],
    destaquesCurtos: ["5 L", "1000 W", "6 travas"],
    pros: [
      "Botão rotativo intuitivo facilita programar feijão, carnes e sopas sem menus complexos",
      "Função manter aquecido preserva a temperatura após o término do ciclo",
      "Potência de 1000 W reduz o tempo de ganho de pressão em comparação a modelos de 900 W",
    ],
    contras: [
      "Sem painel digital com programação de início adiado",
      "Apenas uma opção de capacidade (5 L), menor que linhas familiares de 6 L",
    ],
    ofertas: ofertasPadrao("Panela de Pressao Eletrica Arno PP01 5L"),
    fonteEspecificacoes: "Ficha técnica oficial Arno Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "oster-panela-pressao-opan920",
    nome: "Panela de Pressão Elétrica Digital Oster OPAN920 5L",
    marca: "Oster",
    modelo: "OPAN920",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Panela de pressão digital de 5 litros com 900 W, cuba interna removível antiaderente, funções pré-programadas no painel frontal e travas de segurança.",
    idealPara: "Quem prefere painel digital em aço inox com operação silenciosa para porções médias.",
    especificacoes: [
      { chave: "Capacidade", valor: "5 litros" },
      { chave: "Potência", valor: "900 W (127V ou 220V)" },
      { chave: "Painel", valor: "Digital com funções automáticas" },
      { chave: "Segurança", valor: "Válvula reguladora e travas de tampa" },
    ],
    destaquesCurtos: ["5 L", "900 W", "Digital"],
    pros: [
      "Acabamento sóbrio com painel digital de fácil leitura na bancada",
      "Cuba removível antiaderente simplifica a lavagem após o preparo",
      "Substitui com segurança a panela de pressão convencional no fogão",
    ],
    contras: [
      "Potência de 900 W é um pouco inferior às concorrentes de 1000 W",
      "Não é bivolt: confirme 127V ou 220V antes da compra",
    ],
    ofertas: ofertasPadrao("Panela de Pressao Eletrica Oster OPAN920 5L"),
    fonteEspecificacoes: "Ficha técnica oficial Oster Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "midea-panela-pressao-ppa71",
    nome: "Panela de Pressão Elétrica Midea 6L PPA71",
    marca: "Midea",
    modelo: "PPA71",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Panela de pressão elétrica digital de 6 litros (5,8 L úteis), 1000 W de potência, múltiplos programas automáticos e dispositivos redundantes de segurança.",
    idealPara: "Famílias maiores e preparo de marmitas semanais em maior volume.",
    especificacoes: [
      { chave: "Capacidade", valor: "6 L total (5,8 L útil)" },
      { chave: "Potência", valor: "1000 W (127V ou 220V)" },
      { chave: "Painel", valor: "Digital com timer e funções programadas" },
      { chave: "Segurança", valor: "9 dispositivos de proteção de pressão e tampa" },
    ],
    destaquesCurtos: ["6 L", "1000 W", "9 proteções"],
    pros: [
      "Capacidade de 6 L acomoda cortes maiores e grandes lotes de feijão ou caldos",
      "Potência de 1000 W acelera o pré-aquecimento da cuba cheia",
      "Múltiplos sensores evitam abertura sob pressão residual",
    ],
    contras: [
      "Corpo mais largo exige espaço dedicado no armário ou bancada",
      "Cuidado para não riscar o revestimento antiaderente da cuba interna",
    ],
    ofertas: ofertasPadrao("Panela de Pressao Eletrica Midea 6L PPA71"),
    fonteEspecificacoes: "Ficha técnica oficial Midea Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "philips-walita-panela-ri3105",
    nome: "Panela de Pressão Elétrica Philips Walita Viva RI3105 5L",
    marca: "Philips Walita",
    modelo: "RI3105",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Panela elétrica linha Viva de 5 litros com 900 W, timer digital, desligamento automático, cuba antiaderente e sistemas de controle térmico e de pressão.",
    idealPara: "Quem busca durabilidade de marca tradicional e rotina prática para casais e famílias pequenas.",
    especificacoes: [
      { chave: "Capacidade", valor: "5 litros" },
      { chave: "Potência", valor: "900 W (127V ou 220V)" },
      { chave: "Painel", valor: "Digital com timer ajustável" },
      { chave: "Segurança", valor: "Válvula reguladora e proteção contra superaquecimento" },
    ],
    destaquesCurtos: ["5 L", "900 W", "Linha Viva"],
    pros: [
      "Operação previsível com controle automático de temperatura e pressão",
      "Revestimento interno facilita a remoção de resíduos de molhos e grãos",
      "Rede consolidada de peças de reposição (borracha de vedação e válvulas)",
    ],
    contras: [
      "Potência de 900 W exige alguns minutos a mais para grandes quantidades",
      "Capacidade de 5 L pode limitar preparos para muitos convidados",
    ],
    ofertas: ofertasPadrao("Panela de Pressao Eletrica Philips Walita RI3105 5L"),
    fonteEspecificacoes: "Ficha técnica oficial Philips Walita Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 4. BATEDEIRAS, MULTIPROCESSADORES E MIXERS (6 produtos — casa-e-cozinha)
  // ===========================================================================
  {
    id: "arno-planetaria-deluxe-sx83",
    nome: "Batedeira Planetária Arno Deluxe Inox SX83",
    marca: "Arno",
    modelo: "SX83",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Batedeira planetária com tigela em aço inox de 4 litros, 300 W de potência, 8 velocidades mais início suave e 3 batedores metálicos (globo, pá e gancho).",
    idealPara: "Preparo frequente de bolos, glacês, claras em neve e massas leves a médias.",
    especificacoes: [
      { chave: "Tipo", valor: "Batedeira planetária" },
      { chave: "Tigela", valor: "4 litros em aço inox" },
      { chave: "Potência", valor: "300 W (127V ou 220V)" },
      { chave: "Velocidades", valor: "8 níveis + início suave (3 batedores)" },
    ],
    destaquesCurtos: ["Tigela inox 4 L", "8 vel.", "3 batedores"],
    pros: [
      "Tigela em aço inox não absorve odores e resiste bem a choques térmicos",
      "Função início suave evita respingos de farinha ao ligar",
      "Movimento planetário mistura as bordas de maneira mais uniforme",
    ],
    contras: [
      "Potência nominal de 300 W é mais indicada para bolos e massas leves, não pães muito densos",
      "Verifique a tensão correta antes da compra",
    ],
    ofertas: ofertasPadrao("Batedeira Planetaria Arno Deluxe Inox SX83"),
    fonteEspecificacoes: "Ficha técnica oficial Arno Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "oster-planetaria-inox-obat641",
    nome: "Batedeira Planetária Oster Bowl Inox OBAT641 850W",
    marca: "Oster",
    modelo: "OBAT641",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Batedeira planetária de 850 W com bowl em aço inox de 4 L com alça, 12 velocidades com partida suave, ventosas na base, tampa antirrespingos e 3 batedores.",
    idealPara: "Quem faz tanto bolos e cremes quanto massas mais pesadas de pão e pizza em casa.",
    especificacoes: [
      { chave: "Tipo", valor: "Batedeira planetária" },
      { chave: "Tigela", valor: "4 litros em aço inox com alça" },
      { chave: "Potência", valor: "850 W (127V ou 220V)" },
      { chave: "Velocidades", valor: "12 níveis + partida suave (base com ventosas)" },
    ],
    destaquesCurtos: ["850 W", "Inox 4 L", "12 vel."],
    pros: [
      "Motor de 850 W enfrenta massas mais consistentes sem perder rotação facilmente",
      "Alça no bowl em inox facilita despejar massas pesadas",
      "Ventosas ajudam a manter estabilidade na bancada em velocidades altas",
    ],
    contras: [
      "Nível de ruído perceptível nas velocidades máximas",
      "Tigela de 4 L é menor que modelos grandes de 5 L ou mais",
    ],
    ofertas: ofertasPadrao("Batedeira Planetaria Oster OBAT641 850W"),
    fonteEspecificacoes: "Ficha técnica oficial Oster Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "mondial-planetaria-bp-03",
    nome: "Batedeira Planetária Mondial BP-03 700W",
    marca: "Mondial",
    modelo: "BP-03",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Batedeira planetária de 700 W com tigela plástica de 4,5 L, tampa antirrespingos, 12 velocidades e conjunto com 3 batedores para massas leves, médias e pesadas.",
    idealPara: "Cozinha doméstica que busca boa potência e tigela ampla de 4,5 L sem subir muito de categoria.",
    especificacoes: [
      { chave: "Tipo", valor: "Batedeira planetária" },
      { chave: "Tigela", valor: "4,5 litros (com tampa antirrespingos)" },
      { chave: "Potência", valor: "700 W (127V ou 220V)" },
      { chave: "Velocidades", valor: "12 níveis (3 batedores)" },
    ],
    destaquesCurtos: ["700 W", "4,5 L", "12 vel."],
    pros: [
      "Capacidade de 4,5 L atende receitas maiores de bolo e chantilly",
      "Motor de 700 W com 12 velocidades oferece boa progressão de preparo",
      "Acompanha tampa antirrespingos para adição gradual de ingredientes",
    ],
    contras: [
      "Tigela em plástico pode riscar com o tempo e exige limpeza mais cuidadosa que inox",
      "Não é bivolt",
    ],
    ofertas: ofertasPadrao("Batedeira Planetaria Mondial BP-03 700W"),
    fonteEspecificacoes: "Ficha técnica oficial Mondial Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "philips-walita-powerchop-ri7302",
    nome: "Multiprocessador Philips Walita PowerChop RI7302 750W",
    marca: "Philips Walita",
    modelo: "RI7302",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Multiprocessador Série 5000 com 750 W, tecnologia PowerChop, jarra de processador de 1,5 L e copo de liquidificador de 2 L (aprox. 1,5 L útil).",
    idealPara: "Quem quer picar, ralar, fatiar e liquidificar no mesmo motor compacto de bancada.",
    especificacoes: [
      { chave: "Tipo", valor: "Multiprocessador + liquidificador" },
      { chave: "Potência", valor: "750 W (127V ou 220V)" },
      { chave: "Jarra processador", valor: "1,5 litro" },
      { chave: "Copo liquidificador", valor: "2 L total (1,5 L útil)" },
    ],
    destaquesCurtos: ["750 W", "Jarra 1,5 L", "PowerChop"],
    pros: [
      "Substitui processador compacto e liquidificador ocupando uma única base",
      "Lâminas PowerChop entregam bom corte em legumes, castanhas e temperos",
      "Peças desmontáveis práticas para a rotina de saladas e refogados",
    ],
    contras: [
      "Jarra de 1,5 L é mais indicada para preparos cotidianos do que grandes lotes",
      "Menos acessórios extras que multiprocessadores 9 em 1 acima de 1400 W",
    ],
    ofertas: ofertasPadrao("Multiprocessador Philips Walita PowerChop RI7302"),
    fonteEspecificacoes: "Ficha técnica oficial Philips Walita Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "philco-multiprocessador-pmp1600p",
    nome: "Multiprocessador Philco PMP1600P 9 em 1 1700W",
    marca: "Philco",
    modelo: "PMP1600P",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Multiprocessador completo 9 em 1 com 1700 W, jarra de processador de 2,1 L, copo de liquidificador de 3,2 L total (1,7 L útil) e discos variados.",
    idealPara: "Cozinhas que concentram ralador, fatiador, espremedor e liquidificador de alto volume em um só kit.",
    especificacoes: [
      { chave: "Tipo", valor: "Multiprocessador 9 em 1" },
      { chave: "Potência", valor: "1700 W (127V ou 220V)" },
      { chave: "Jarra processador", valor: "2,1 litros" },
      { chave: "Copo liquidificador", valor: "3,2 L total (1,7 L útil)" },
    ],
    destaquesCurtos: ["1700 W", "9 em 1", "Jarra 2,1 L"],
    pros: [
      "Alta potência nominal de 1700 W e jarra ampla de 2,1 L para grandes preparos",
      "Copo de liquidificador de 3,2 L atende sucos e vitaminas familiares",
      "Kit multifuncional reúne lâminas, discos e acessórios em uma base única",
    ],
    contras: [
      "Quantidade maior de peças exige espaço dedicado no armário para guardar",
      "Confirme a versão exata (1700 W vs. variantes Glass Turbo) e a voltagem no anúncio",
    ],
    ofertas: ofertasPadrao("Multiprocessador Philco PMP1600P 9 em 1"),
    fonteEspecificacoes: "Ficha técnica oficial Philco Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "oster-mixer-3em1-omix570",
    nome: "Mixer Oster Power Black Inox 3 em 1 OMIX570 750W",
    marca: "Oster",
    modelo: "OMIX570",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Mixer de mão 3 em 1 de 750 W com haste em aço inox, copo medidor de 750 ml, mini processador de 500 ml e batedor fouet para molhos, sopas e temperos.",
    idealPara: "Apartamentos pequenos e preparo ágil de vitaminas, purês, temperos e claras em neve.",
    especificacoes: [
      { chave: "Tipo", valor: "Mixer 3 em 1 (mixer, mini processador e fouet)" },
      { chave: "Potência", valor: "750 W (127V ou 220V)" },
      { chave: "Recipientes", valor: "Copo 750 ml e mini processador 500 ml" },
      { chave: "Haste", valor: "Aço inoxidável desmontável" },
    ],
    destaquesCurtos: ["750 W", "3 em 1", "Haste inox"],
    pros: [
      "Haste em aço inox pode ir direto em panelas quentes para cremes e sopas",
      "Reúne mixer, mini processador de temperos e fouet em volume que cabe em gaveta",
      "Potência de 750 W acima da média de mixers de entrada (250–400 W)",
    ],
    contras: [
      "Mini processador de 500 ml não substitui processador grande para ralar peças inteiras",
      "Botão precisa ser mantido pressionado durante o uso conforme padrão de mixers de mão",
    ],
    ofertas: ofertasPadrao("Mixer Oster 3 em 1 OMIX570 750W"),
    fonteEspecificacoes: "Ficha técnica oficial Oster Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 5. ASPIRADORES ROBÔS (5 produtos — eletrodomesticos)
  // ===========================================================================
  {
    id: "liectroux-xr500",
    nome: "Aspirador Robô Liectroux XR500 Laser",
    marca: "Liectroux",
    modelo: "XR500",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Robô aspirador e passa pano com navegação a laser LDS, mapeamento por cômodos no aplicativo, depósito de pó de 600 ml e altura aproximada de 9,6 cm.",
    idealPara: "Casas e apartamentos com vários cômodos que exigem mapa preciso e zonas restritas.",
    especificacoes: [
      { chave: "Navegação", valor: "Laser LDS com mapa por aplicativo" },
      { chave: "Sucção nominal", valor: "Até 5.000 Pa (modo turbo, conforme lote)" },
      { chave: "Reservatório de pó", valor: "600 ml (tanque de água separado)" },
      { chave: "Altura aproximada", valor: "9,6 cm (retorno automático à base)" },
    ],
    destaquesCurtos: ["Laser LDS", "Pó 600 ml", "Retorno base"],
    pros: [
      "Mapeamento a laser cria rotas ordenadas e permite bloquear áreas pelo aplicativo",
      "Depósito de pó de 600 ml exige esvaziamento menos frequente",
      "Retorno automático à base e retomada de limpeza em ciclos maiores",
    ],
    contras: [
      "Torre laser eleva a altura para cerca de 9,6 cm (meça o vão de sofás baixos)",
      "Rede de assistência física no Brasil mais limitada que marcas tradicionais locais",
    ],
    ofertas: ofertasPadrao("Aspirador Robo Liectroux XR500"),
    fonteEspecificacoes: "Ficha técnica oficial Liectroux Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "roborock-q7-max",
    nome: "Aspirador Robô Roborock Q7 Max 4200 Pa",
    marca: "Roborock",
    modelo: "Q7 Max",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Robô aspirador e mop com navegação LiDAR de alta precisão, 4.200 Pa de sucção HyperForce, escova principal de borracha, reservatório de pó de 470 ml e água de 350 ml.",
    idealPara: "Residências com pelos de pets, múltiplos ambientes e exigência de aplicativo estável.",
    especificacoes: [
      { chave: "Navegação", valor: "Laser LDS LiDAR (multiandares)" },
      { chave: "Sucção nominal", valor: "4.200 Pa (HyperForce)" },
      { chave: "Reservatórios", valor: "470 ml (pó) e 350 ml (água)" },
      { chave: "Escova", valor: "Borracha inteiriça (menos embaraço de pelos)" },
    ],
    destaquesCurtos: ["4.200 Pa", "Laser LDS", "Escova borracha"],
    pros: [
      "Escova de borracha reduz drasticamente o acúmulo de cabelos e pelos de animais",
      "Aplicativo maduro com mapas multiandares, paredes virtuais e controle de fluxo de água",
      "Depósitos combinados permitem aspirar e passar pano úmido simultaneamente",
    ],
    contras: [
      "A versão padrão Q7 Max não traz torre autolimpante (recurso exclusivo da versão Q7 Max+)",
      "Investimento em patamar superior aos robôs nacionais de entrada",
    ],
    ofertas: ofertasPadrao("Aspirador Robo Roborock Q7 Max"),
    fonteEspecificacoes: "Ficha técnica oficial Roborock Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "wap-robot-w90",
    nome: "Aspirador Robô WAP Robot W90",
    marca: "WAP",
    modelo: "Robot W90",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Aspirador robô de entrada 3 em 1 (varre, aspira e passa pano) com altura de 8 cm, reservatório lavável de 250 ml e sensores antiqueda e anticolisão.",
    idealPara: "Quem busca o primeiro robô aspirador acessível para manutenção leve de poeira em pisos frios.",
    especificacoes: [
      { chave: "Navegação", valor: "Aleatória com sensores infravermelhos" },
      { chave: "Reservatório de pó", valor: "250 ml (lavável)" },
      { chave: "Altura aproximada", valor: "8 cm" },
      { chave: "Recarga", valor: "Manual por cabo (bivolt)" },
    ],
    destaquesCurtos: ["3 em 1", "8 cm altura", "Bivolt"],
    pros: [
      "Altura de 8 cm facilita acesso sob camas box e móveis de altura padrão",
      "Operação direta com um toque e ampla assistência técnica WAP no país",
      "Escovas laterais duplas alcançam cantos e rodapés em pisos lisos",
    ],
    contras: [
      "Sem mapeamento por aplicativo nem retorno automático à base carregadora",
      "Reservatório de 250 ml exige esvaziamento frequente em casas grandes",
    ],
    ofertas: ofertasPadrao("Aspirador Robo WAP Robot W90"),
    fonteEspecificacoes: "Ficha técnica oficial WAP Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "ropo-glass-4",
    nome: "Aspirador Robô Ropo Glass 4 Laser",
    marca: "Ropo",
    modelo: "Glass 4",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Robô aspirador nacional com mapeamento a laser LDS, sucção máxima de até 4.000 Pa, reservatório de pó de 600 ml, tanque de água de 360 ml e altura de 9,6 cm.",
    idealPara: "Quem prefere robô laser com suporte e peças de reposição oficiais no Brasil.",
    especificacoes: [
      { chave: "Navegação", valor: "Laser LDS com mapeamento via app" },
      { chave: "Sucção nominal", valor: "Até 4.000 Pa" },
      { chave: "Reservatórios", valor: "600 ml (pó) e 360 ml (água)" },
      { chave: "Altura aproximada", valor: "9,6 cm (base automática)" },
    ],
    destaquesCurtos: ["4.000 Pa", "Pó 600 ml", "Laser LDS"],
    pros: [
      "Combina boa capacidade de reservatório (600 ml) com tanque de água dedicado de 360 ml",
      "Aplicativo com zonas de exclusão e agendamento por cômodo",
      "Marca brasileira com suporte e disponibilidade local de refis",
    ],
    contras: [
      "Corpo de 9,6 cm pode encostar em sofás com vão inferior muito baixo",
      "Mop faz limpeza úmida de manutenção, não substituindo faxina pesada",
    ],
    ofertas: ofertasPadrao("Aspirador Robo Ropo Glass 4"),
    fonteEspecificacoes: "Ficha técnica oficial Ropo Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "electrolux-erb40",
    nome: "Aspirador Robô Electrolux Home-e Ultra Experience ERB40",
    marca: "Electrolux",
    modelo: "ERB40",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Robô aspirador 3 em 1 com design Ultra Slim de 8 cm, base de carregamento automático, filtro HEPA, controle remoto e sensores antiqueda.",
    idealPara: "Apartamentos compactos que querem retorno automático à base sem depender de Wi-Fi ou torre laser.",
    especificacoes: [
      { chave: "Navegação", valor: "Sensores infravermelhos + base automática" },
      { chave: "Altura aproximada", valor: "8 cm (Ultra Slim)" },
      { chave: "Filtragem", valor: "Filtro HEPA lavável" },
      { chave: "Recarga", valor: "Base automática bivolt" },
    ],
    destaquesCurtos: ["Base auto", "8 cm slim", "Filtro HEPA"],
    pros: [
      "Retorna automaticamente à base carregadora ao reduzir o nível da bateria",
      "Operação simples com controle remoto sem necessidade de configurar app",
      "Altura de 8 cm alcança boa parte dos sofás e camas residenciais",
    ],
    contras: [
      "Não possui mapeamento a laser LDS nem zonas virtuais por aplicativo",
      "Indicado principalmente para manutenção diária em ambientes livres de cabos soltos",
    ],
    ofertas: ofertasPadrao("Aspirador Robo Electrolux ERB40"),
    fonteEspecificacoes: "Ficha técnica oficial Electrolux Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 6. MICRO-ONDAS (5 produtos — eletrodomesticos)
  // ===========================================================================
  {
    id: "electrolux-meo44",
    nome: "Micro-ondas Electrolux 34L Branco MEO44",
    marca: "Electrolux",
    modelo: "MEO44",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Forno de micro-ondas de 34 litros com 1400 W de potência de entrada, 10 níveis de potência, função Tira Odor, painel integrado e trava de segurança.",
    idealPara: "Famílias que precisam aquecer travessas grandes no dia a dia com painel limpo e direto.",
    especificacoes: [
      { chave: "Capacidade", valor: "34 litros" },
      { chave: "Potência", valor: "1400 W (127V ou 220V)" },
      { chave: "Acabamento", valor: "Branco com painel integrado" },
      { chave: "Recursos", valor: "10 níveis, Tira Odor e Descongelar" },
    ],
    destaquesCurtos: ["34 L", "1400 W", "Tira Odor"],
    pros: [
      "Espaço interno amplo acomoda travessas retangulares e pratos familiares",
      "Função Tira Odor ajuda a reduzir cheiros residuais após descongelamentos",
      "10 níveis de potência oferecem controle útil para derreter chocolate ou cozinhar legumes",
    ],
    contras: [
      "Gabinete maior exige medição prévia do nicho na cozinha",
      "Acabamento branco tradicional não combina com cozinhas totalmente inox/espelhadas",
    ],
    ofertas: ofertasPadrao("Micro-ondas Electrolux 34L MEO44"),
    fonteEspecificacoes: "Ficha técnica oficial Electrolux Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "brastemp-bms46ar",
    nome: "Micro-ondas Brastemp 32L Espelhado BMS46AR",
    marca: "Brastemp",
    modelo: "BMS46AR",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Micro-ondas de 32 litros com acabamento cinza espelhado, 900 W de potência útil, 10 níveis, Menu Gourmet e painel integrado fácil de limpar.",
    idealPara: "Cozinhas planejadas modernas que buscam equilíbrio entre design espelhado e tamanho familiar.",
    especificacoes: [
      { chave: "Capacidade", valor: "32 L total (aprox. 21 L útil)" },
      { chave: "Potência", valor: "900 W (127V ou 220V)" },
      { chave: "Acabamento", valor: "Cinza espelhado / Inox" },
      { chave: "Recursos", valor: "Menu Gourmet, 10 níveis e trava de segurança" },
    ],
    destaquesCurtos: ["32 L", "900 W", "Espelhado"],
    pros: [
      "Porta espelhada de visual sóbrio integra bem em nichos de marcenaria",
      "Menu Gourmet agiliza receitas recorrentes como risoto e brigadeiro",
      "Painel touch liso facilita higienização com pano úmido",
    ],
    contras: [
      "Superfície espelhada evidencia marcas de dedo com maior facilidade",
      "Menor visibilidade interna durante o aquecimento que portas de vidro transparente",
    ],
    ofertas: ofertasPadrao("Micro-ondas Brastemp 32L BMS46AR Espelhado"),
    fonteEspecificacoes: "Ficha técnica oficial Brastemp Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "consul-cm020bf",
    nome: "Micro-ondas Consul 20L Espelhado CM020BF",
    marca: "Consul",
    modelo: "CM020BF",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Micro-ondas compacto de 20 litros com acabamento espelhado, 620 W de potência útil, 11 níveis de ajuste e modo econômico que desliga o visor quando ocioso.",
    idealPara: "Apartamentos compactos, estúdios e casais que usam o micro-ondas principalmente para aquecer pratos.",
    especificacoes: [
      { chave: "Capacidade", valor: "20 L total (aprox. 10 L útil)" },
      { chave: "Potência", valor: "620 W úteis (11 níveis)" },
      { chave: "Acabamento", valor: "Inox espelhado" },
      { chave: "Recursos", valor: "Modo econômico e menu fácil" },
    ],
    destaquesCurtos: ["20 L", "Compacto", "Espelhado"],
    pros: [
      "Dimensões enxutas encaixam em bancadas ou nichos rasos de apartamento",
      "Visual espelhado elegante em uma categoria normalmente dominada por modelos brancos",
      "Modo econômico apaga o visor em standby para reduzir consumo contínuo",
    ],
    contras: [
      "Potência útil de 620 W aquece travessas fundas mais devagar que modelos de 900 W",
      "Não comporta assadeiras grandes",
    ],
    ofertas: ofertasPadrao("Micro-ondas Consul 20L Espelhado CM020BF"),
    fonteEspecificacoes: "Ficha técnica oficial Consul Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "panasonic-nn-st67lsruk",
    nome: "Micro-ondas Panasonic 34L Inox NN-ST67LSRUK",
    marca: "Panasonic",
    modelo: "NN-ST67LSRUK",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Micro-ondas de 34 litros (23 L úteis) com 900 W de potência útil (1450 W de consumo), selo A Inmetro, revestimento Antibacteria Ag e função Pega Fácil.",
    idealPara: "Quem valoriza eficiência energética classe A, espaço amplo e limpeza interna facilitada.",
    especificacoes: [
      { chave: "Capacidade", valor: "34 L total (23 L útil)" },
      { chave: "Potência", valor: "900 W úteis (1450 W entrada)" },
      { chave: "Acabamento", valor: "Inox com porta espelhada" },
      { chave: "Recursos", valor: "Selo A, Pega Fácil, Antibacteria Ag e desodorizador" },
    ],
    destaquesCurtos: ["34 L", "Selo A", "Pega Fácil"],
    pros: [
      "Função Pega Fácil gira o prato de volta à posição inicial para retirar xícaras com segurança",
      "Revestimento interno antiaderente com tecnologia Antibacteria Ag facilita a limpeza",
      "Acompanha grelha para função Dupla Refeição em dois pratos simultâneos",
    ],
    contras: [
      "Atenção à amperagem e tensão dedicada (127V ou 220V) na instalação",
      "Frente espelhada reduz a visibilidade do alimento durante o giro",
    ],
    ofertas: ofertasPadrao("Micro-ondas Panasonic 34L NN-ST67LSRUK"),
    fonteEspecificacoes: "Ficha técnica oficial Panasonic Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "philco-pmo23eb",
    nome: "Micro-ondas Philco 20L Branco PMO23EB",
    marca: "Philco",
    modelo: "PMO23EB",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Micro-ondas compacto de 20 litros com 1100 W de potência nominal, eficiência energética classe A, pintura limpa-fácil e trava de segurança para crianças.",
    idealPara: "Uso básico diário em residências menores com foco em economia de espaço e eficiência classe A.",
    especificacoes: [
      { chave: "Capacidade", valor: "20 litros" },
      { chave: "Potência", valor: "1100 W (127V ou 220V)" },
      { chave: "Acabamento", valor: "Branco" },
      { chave: "Eficiência", valor: "Classe A Inmetro + trava de segurança" },
    ],
    destaquesCurtos: ["20 L", "1100 W", "Classe A"],
    pros: [
      "Compacto para cozinhas de apartamento sem abrir mão da classificação energética A",
      "Potência nominal de 1100 W garante aquecimento rápido para pratos individuais",
      "Teclas diretas de menu facilitam o uso por toda a família",
    ],
    contras: [
      "Volume interno limitado a pratos padrão e tigelas médias",
      "Acabamento branco simples sem função grill ou porta espelhada",
    ],
    ofertas: ofertasPadrao("Micro-ondas Philco 20L PMO23EB"),
    fonteEspecificacoes: "Ficha técnica oficial Philco Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 7. PURIFICADORES DE ÁGUA (5 produtos — eletrodomesticos)
  // ===========================================================================
  {
    id: "consul-cpb34af",
    nome: "Purificador de Água Consul CPB34AF Cinza",
    marca: "Consul",
    modelo: "CPB34AF",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Purificador compacto bivolt com refrigeração eletrônica Peltier, retenção de partículas Classe A Inmetro, eficiência bacteriológica aprovada e água natural sem energia.",
    idealPara: "Casais e famílias de até 4 pessoas que priorizam filtragem Classe A em corpo discreto.",
    especificacoes: [
      { chave: "Refrigeração", valor: "Eletrônica (Peltier) — 0,20 L/h gelada" },
      { chave: "Certificação Inmetro", valor: "Classe A partículas + bacteriológico" },
      { chave: "Energia", valor: "Bivolt (~7 kWh/mês)" },
      { chave: "Refil", valor: "Troca fácil a cada 1.500 L ou 6 meses" },
    ],
    destaquesCurtos: ["Classe A", "Bivolt", "Compacto"],
    pros: [
      "Retenção máxima de partículas Classe A e aprovação bacteriológica no Inmetro",
      "Fornece água natural mesmo em caso de queda de energia elétrica",
      "Instalação versátil em bancada ou parede com troca de refil sem ferramentas",
    ],
    contras: [
      "Taxa de resfriamento eletrônico (0,20 L/h) atende consumo moderado, não alto fluxo",
      "Reservatório gelado de 0,8 L pode acabar rápido em dias muito quentes",
    ],
    ofertas: ofertasPadrao("Purificador de Agua Consul CPB34AF"),
    fonteEspecificacoes: "Ficha técnica oficial Consul Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "electrolux-pa21g",
    nome: "Purificador de Água Electrolux PA21G Branco",
    marca: "Electrolux",
    modelo: "PA21G",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Purificador eletrônico bivolt com 3 temperaturas (natural, fria e gelada), painel touch, filtragem Classe A no Inmetro e eficiência bacteriológica aprovada.",
    idealPara: "Cozinhas residenciais que buscam filtragem Classe A e escolha de três temperaturas no toque.",
    especificacoes: [
      { chave: "Refrigeração", valor: "Eletrônica (Peltier) — 3 temperaturas" },
      { chave: "Certificação Inmetro", valor: "Classe A partículas + bacteriológico" },
      { chave: "Energia", valor: "Bivolt (7 a 9 kWh/mês aprox.)" },
      { chave: "Refil", valor: "Acqua Clean de troca fácil" },
    ],
    destaquesCurtos: ["Classe A", "3 temp.", "Bivolt"],
    pros: [
      "Combina retenção Classe A de partículas com redução de cloro e ação bacteriológica",
      "Painel touch seleciona água natural, fria ou gelada com rapidez",
      "Baixo consumo energético característico da refrigeração eletrônica",
    ],
    contras: [
      "Não entrega a mesma vazão de água trincando de modelos com compressor",
      "Acabamento plástico exige limpeza delicada para evitar riscos no painel",
    ],
    ofertas: ofertasPadrao("Purificador de Agua Electrolux PA21G"),
    fonteEspecificacoes: "Ficha técnica oficial Electrolux Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "soft-everest-slim",
    nome: "Purificador de Água Soft Everest Slim",
    marca: "Soft by Everest",
    modelo: "Slim",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Purificador refrigerado por compressor com reservatório hermético de 1,8 L, retenção de partículas Classe C Inmetro, redução de cloro e instalação em bancada ou parede.",
    idealPara: "Famílias em regiões quentes e escritórios que consomem água gelada continuamente.",
    especificacoes: [
      { chave: "Refrigeração", valor: "Compressor (reservatório 1,8 L)" },
      { chave: "Certificação Inmetro", valor: "Classe C partículas + redução de cloro" },
      { chave: "Energia", valor: "127V ou 220V (não bivolt)" },
      { chave: "Refil", valor: "4.000 L ou 9 a 12 meses" },
    ],
    destaquesCurtos: ["Compressor", "1,8 L gelada", "Refil 4.000 L"],
    pros: [
      "Refrigeração por compressor mantém água realmente gelada mesmo em calor intenso",
      "Reservatório hermético protege a água purificada de contato com o ar ambiente",
      "Longa vida útil do refil (4.000 L) reduz trocas ao longo do ano",
    ],
    contras: [
      "Classificação Classe C não possui selo bacteriológico autônomo (uso exclusivo em água tratada)",
      "Requer escolha correta da voltagem e mais profundidade que modelos slim eletrônicos",
    ],
    ofertas: ofertasPadrao("Purificador Soft Everest Slim"),
    fonteEspecificacoes: "Ficha técnica oficial Everest Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "latina-pa355",
    nome: "Purificador de Água Latina PA355",
    marca: "Latina",
    modelo: "PA355",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Purificador de alta vazão com refrigeração por compressor, reservatório gelado de 2 litros, termostato regulável (5 °C a 12 °C) e refil de 3.000 L.",
    idealPara: "Famílias grandes que precisam de bastante água gelada com controle manual de temperatura.",
    especificacoes: [
      { chave: "Refrigeração", valor: "Compressor (reservatório aprox. 2 L)" },
      { chave: "Certificação Inmetro", valor: "Classe C partículas + redução de cloro" },
      { chave: "Temperatura", valor: "Termostato regulável (5 °C a 12 °C)" },
      { chave: "Refil", valor: "3.000 L ou 6 meses" },
    ],
    destaquesCurtos: ["Compressor", "Termostato", "2 L gelada"],
    pros: [
      "Termostato frontal permite ajustar o nível de refrigeração conforme o clima da região",
      "Compressor silencioso atende bem residências com alto consumo de água gelada",
      "Troca giratória do refil sem necessidade de ferramentas ou técnico",
    ],
    contras: [
      "Não é bivolt: confirme 127V ou 220V antes do pedido",
      "Classe C indicada para água previamente tratada da rede pública",
    ],
    ofertas: ofertasPadrao("Purificador de Agua Latina PA355"),
    fonteEspecificacoes: "Ficha técnica oficial Latina Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "ibbl-fr600-exclusive",
    nome: "Purificador de Água IBBL FR600 Exclusive",
    marca: "IBBL",
    modelo: "FR600 Exclusive",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Purificador com refrigeração por compressor (gás R134a), eficiência bacteriológica aprovada pelo Inmetro, retenção Classe C, refil CZ+7 e LED indicador de troca.",
    idealPara: "Quem exige água gelada por compressor sem abrir mão de eficiência bacteriológica certificada.",
    especificacoes: [
      { chave: "Refrigeração", valor: "Compressor (~1,1 L/h gelada)" },
      { chave: "Certificação Inmetro", valor: "Classe C + eficiência bacteriológica" },
      { chave: "Energia", valor: "127V ou 220V (água natural sem energia)" },
      { chave: "Refil", valor: "CZ+7 (3.000 L ou 6 meses, LED alerta)" },
    ],
    destaquesCurtos: ["Compressor", "Bacteriológico", "Refil CZ+7"],
    pros: [
      "Diferente da versão Speciale, inclui certificação bacteriológica no Inmetro",
      "Compressor entrega água gelada de verdade em casas grandes e pequenos escritórios",
      "LED frontal avisa o momento correto de girar e substituir o refil",
    ],
    contras: [
      "Gabinete maior e mais pesado que purificadores eletrônicos de parede",
      "Modelo não é bivolt",
    ],
    ofertas: ofertasPadrao("Purificador IBBL FR600 Exclusive"),
    fonteEspecificacoes: "Ficha técnica oficial IBBL Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 8. LIQUIDIFICADORES (5 produtos — eletrodomesticos)
  // ===========================================================================
  {
    id: "arno-power-max-ln55",
    nome: "Liquidificador Arno Power Max 1000W LN55",
    marca: "Arno",
    modelo: "LN55",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Liquidificador de 1000 W com 15 velocidades mais função pulsar/gelo, jarra em San Cristal de 3,1 L total (1,75 L útil) e 6 lâminas em aço inox.",
    idealPara: "Famílias que fazem vitaminas, bolos e trituram gelo em grandes porções semanais.",
    especificacoes: [
      { chave: "Potência", valor: "1000 W (127V ou 220V)" },
      { chave: "Jarra", valor: "3,1 L total (1,75 L útil) em San Cristal" },
      { chave: "Velocidades", valor: "15 velocidades + pulsar/gelo" },
      { chave: "Lâminas", valor: "6 lâminas em aço inoxidável" },
    ],
    destaquesCurtos: ["1000 W", "3,1 L total", "15 vel."],
    pros: [
      "Jarra de 3,1 L acomoda receitas completas de bolos e sucos familiares",
      "Conjunto de 6 lâminas aliado aos 1000 W lida bem com gelo e frutas congeladas",
      "15 velocidades oferecem graduação fina de textura",
    ],
    contras: [
      "Ruído alto em velocidades máximas, típico da categoria de 1000 W+",
      "Lâminas integradas exigem atenção extra ao lavar o fundo da jarra",
    ],
    ofertas: ofertasPadrao("Liquidificador Arno Power Max 1000W LN55"),
    fonteEspecificacoes: "Ficha técnica oficial Arno Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "oster-osterizer-blst4655",
    nome: "Liquidificador Oster Osterizer Clássico BLST4655",
    marca: "Oster",
    modelo: "BLST4655",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Liquidificador clássico com jarra de vidro refratário de 1,25 L resistente a choques térmicos, acoplamento metálico All-Metal Drive e 700 W de potência nominal.",
    idealPara: "Quem prioriza durabilidade do encaixe metálico e jarra de vidro que não retém cheiro ou cor.",
    especificacoes: [
      { chave: "Potência", valor: "700 W (127V ou 220V)" },
      { chave: "Jarra", valor: "1,25 L em vidro refratário" },
      { chave: "Velocidades", valor: "3 velocidades" },
      { chave: "Acoplamento", valor: "Sistema metálico All-Metal Drive" },
    ],
    destaquesCurtos: ["Jarra vidro", "700 W", "All-Metal Drive"],
    pros: [
      "Acoplamento todo em metal reduz desgaste comum em encaixes plásticos",
      "Jarra de vidro não risca, não mancha com molho de tomate e tolera líquidos quentes",
      "Lâminas desmontáveis facilitam limpeza completa da base",
    ],
    contras: [
      "Capacidade de 1,25 L é pequena para famílias grandes",
      "Jarra de vidro é mais pesada e pode quebrar em quedas",
    ],
    ofertas: ofertasPadrao("Liquidificador Oster Osterizer Classico BLST4655"),
    fonteEspecificacoes: "Ficha técnica oficial Oster Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "electrolux-experience-ebs30",
    nome: "Liquidificador Electrolux Experience EBS30 Jarra de Vidro",
    marca: "Electrolux",
    modelo: "EBS30",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Liquidificador de 700 W com jarra de vidro de 1,95 L total (1,5 L útil), 5 velocidades mais função pulsar e tecnologia TruFlow com 4 lâminas removíveis.",
    idealPara: "Quem quer jarra de vidro com volume intermediário (1,5 L útil) e fácil desmontagem.",
    especificacoes: [
      { chave: "Potência", valor: "700 W (127V ou 220V)" },
      { chave: "Jarra", valor: "1,95 L total (1,5 L útil) em vidro" },
      { chave: "Velocidades", valor: "5 velocidades + pulsar" },
      { chave: "Lâminas", valor: "4 lâminas TruFlow removíveis em inox" },
    ],
    destaquesCurtos: ["Jarra vidro", "700 W", "1,95 L"],
    pros: [
      "Jarra de vidro resistente evita retenção de odores de temperos e alho",
      "Capacidade útil de 1,5 L atende bem casais e famílias de 3 a 4 pessoas",
      "Lâminas removíveis simplificam a higienização diária",
    ],
    contras: [
      "Potência de 700 W é menos indicada para massas muito pesadas que opções de 1200 W+",
      "Mais pesado que liquidificadores com copo plástico",
    ],
    ofertas: ofertasPadrao("Liquidificador Electrolux Experience EBS30"),
    fonteEspecificacoes: "Ficha técnica oficial Electrolux Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "philco-ph900",
    nome: "Liquidificador Philco PH900 1200W",
    marca: "Philco",
    modelo: "PH900",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Liquidificador de alta potência com 1200 W, copo de 3 litros, 12 velocidades mais pulsar/autolimpeza/Ice, 6 lâminas Pro Maxx e filtro separador de bagaços.",
    idealPara: "Quem prepara sucos coados, vitaminas densas e receitas de maior volume com frequência.",
    especificacoes: [
      { chave: "Potência", valor: "1200 W (127V ou 220V)" },
      { chave: "Jarra", valor: "3 litros (acompanha filtro)" },
      { chave: "Velocidades", valor: "12 velocidades + Pulsar, Ice e Autolimpeza" },
      { chave: "Lâminas", valor: "6 lâminas Pro Maxx integradas" },
    ],
    destaquesCurtos: ["1200 W", "3 L", "12 vel."],
    pros: [
      "1200 W e 6 lâminas trituram polpas congeladas e gelo com facilidade",
      "Acompanha filtro interno para separar sementes de sucos naturais",
      "Boa oferta de peças de reposição (copos e tampas) no varejo brasileiro",
    ],
    contras: [
      "Copo plástico de 3 L pode marcar/riscar com uso prolongado de gelo",
      "Funcionamento ruidoso nas faixas superiores de potência",
    ],
    ofertas: ofertasPadrao("Liquidificador Philco PH900 1200W"),
    fonteEspecificacoes: "Ficha técnica oficial Philco Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "britania-diamante-800",
    nome: "Liquidificador Britânia Diamante 800 1050W",
    marca: "Britânia",
    modelo: "Diamante 800",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Liquidificador doméstico com 1050 W na versão atual, copo graduado de 2,6 L total (1,5 L útil), 4 velocidades mais Ice/autolimpeza e filtro para sucos.",
    idealPara: "Uso doméstico variado que busca potência acima de 1000 W com operação simples de 4 velocidades.",
    especificacoes: [
      { chave: "Potência", valor: "1050 W (versões anteriores: 900 W)" },
      { chave: "Jarra", valor: "2,6 L total (1,5 L útil)" },
      { chave: "Velocidades", valor: "4 velocidades + Pulsar, Ice e Autolimpeza" },
      { chave: "Recursos", valor: "Filtro separador, base antiderrapante e porta-fio" },
    ],
    destaquesCurtos: ["1050 W", "2,6 L total", "Com filtro"],
    pros: [
      "Potência de 1050 W atualizada atende bem vitaminas e massas de bolo",
      "Seletor direto de 4 velocidades facilita o controle sem excesso de passos",
      "Acompanha filtro para preparo de sucos naturais",
    ],
    contras: [
      "Confira no anúncio se o lote é 1050 W ou 900 W e confirme a voltagem",
      "Conjunto de 4 lâminas integradas ao copo dificulta limpeza abaixo da faca",
    ],
    ofertas: ofertasPadrao("Liquidificador Britania Diamante 800"),
    fonteEspecificacoes: "Ficha técnica oficial Britânia Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 9. COLCHÕES (3 produtos — moveis-e-colchoes)
  // ===========================================================================
  {
    id: "guldi-original-colchao",
    nome: "Colchão Híbrido Guldi Original (Molas Ensacadas)",
    marca: "Guldi",
    modelo: "Original",
    categoriaSlug: "moveis-e-colchoes",
    resumo:
      "Colchão híbrido entregue em caixa com 25 cm de altura, molas ensacadas individualmente, camadas de espuma D30/D33, suporte até 110 kg por pessoa e certificação Inmetro.",
    idealPara: "Casais que buscam isolamento de movimento com molas ensacadas e compra prática em caixa.",
    especificacoes: [
      { chave: "Estrutura", valor: "Híbrido (molas ensacadas + espumas D30 e D33)" },
      { chave: "Altura", valor: "25 cm" },
      { chave: "Suporte de peso", valor: "Até 110 kg por pessoa" },
      { chave: "Certificação", valor: "Registro Inmetro + revestimento em malha" },
    ],
    destaquesCurtos: ["Híbrido", "25 cm", "110 kg/pessoa"],
    pros: [
      "Molas ensacadas reduzem a transferência de movimento entre o casal",
      "Combinação de espumas certificadas com 25 cm de altura padrão",
      "Embalagem compactada a vácuo facilita acesso em escadas e elevadores estreitos",
    ],
    contras: [
      "Suporte de 110 kg por pessoa pode exigir linha mais firme para biótipos acima desse limite",
      "Confirme as medidas exatas da sua cama box (Solteiro, Casal, Queen ou King)",
    ],
    ofertas: ofertasPadrao("Colchao Guldi Original"),
    fonteEspecificacoes: "Ficha técnica oficial Guldi Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "luuna-blue-colchao",
    nome: "Colchão de Espuma Luuna Blue",
    marca: "Luuna",
    modelo: "Blue",
    categoriaSlug: "moveis-e-colchoes",
    resumo:
      "Colchão em caixa com 20 a 21 cm de altura em espumas de alta densidade, camada superior respirável de células abertas, firmeza firme-intermediária e suporte até 150 kg por pessoa.",
    idealPara: "Quem prefere suporte mais firme sem molas e alta capacidade de carga declarada.",
    especificacoes: [
      { chave: "Estrutura", valor: "Espumas de alta densidade (sem molas)" },
      { chave: "Altura", valor: "20 cm a 21 cm (conforme medição da capa)" },
      { chave: "Suporte de peso", valor: "Até 150 kg por pessoa" },
      { chave: "Firmeza", valor: "Firme com toque macio (escala 4/5 da marca)" },
    ],
    destaquesCurtos: ["20–21 cm", "150 kg/pessoa", "Firme 4/5"],
    pros: [
      "Alta capacidade de suporte declarada (até 150 kg por lado)",
      "Espuma de células abertas ajuda a dissipar calor durante a noite",
      "Zero transferência de vibração de molas ao mudar de posição",
    ],
    contras: [
      "Perfil de firmeza mais elevado pode não agradar quem busca sensação ultra macia",
      "Altura de 20–21 cm exige atenção à profundidade de lençóis com elástico",
    ],
    ofertas: ofertasPadrao("Colchao Luuna Blue"),
    fonteEspecificacoes: "Ficha técnica oficial Luuna Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "ortobom-light-d33",
    nome: "Colchão de Espuma Ortobom Light D33",
    marca: "Ortobom",
    modelo: "Light D33",
    categoriaSlug: "moveis-e-colchoes",
    resumo:
      "Colchão de espuma D33 certificada compulsoriamente pelo Inmetro com proteção antiácaro/antifungo, firmeza moderada e suporte entre 100 e 110 kg por pessoa (conforme versão).",
    idealPara: "Quartos de uso diário, jovens ou hóspedes que buscam firmeza D33 acessível e certificada.",
    especificacoes: [
      { chave: "Estrutura", valor: "Espuma D33 selada" },
      { chave: "Altura", valor: "14 cm, 17 cm ou 20 cm (conforme SKU)" },
      { chave: "Suporte de peso", valor: "Até 100 kg por pessoa (versões até 110 kg)" },
      { chave: "Certificação", valor: "Selo compulsório Inmetro + tratamento antialérgico" },
    ],
    destaquesCurtos: ["Espuma D33", "Inmetro", "100 kg/pessoa"],
    pros: [
      "Certificação obrigatória Inmetro assegura densidade D33 declarada",
      "Versões dupla face prolongam o desgaste uniforme ao girar/virar o colchão",
      "Disponível em todos os tamanhos tradicionais no mercado nacional",
    ],
    contras: [
      "Menor altura e conforto de superfície que colchões híbridos com pillow top",
      "Verifique atentamente a altura exata (14, 17 ou 20 cm) no anúncio selecionado",
    ],
    ofertas: ofertasPadrao("Colchao Ortobom Light D33"),
    fonteEspecificacoes: "Ficha técnica oficial Ortobom Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 10. TRAVESSEIROS (2 produtos — moveis-e-colchoes)
  // ===========================================================================
  {
    id: "fibrasca-toque-de-pluma",
    nome: "Travesseiro Fibrasca Toque de Pluma / Plumax Lavável",
    marca: "Fibrasca",
    modelo: "Toque de Pluma (Plumax)",
    categoriaSlug: "moveis-e-colchoes",
    resumo:
      "Travesseiro com enchimento em fibra siliconizada em pérolas que não embolam, capa com zíper para ajuste de altura, tratamento antialérgico e lavável em máquina.",
    idealPara: "Quem valoriza maciez similar à pluma sintética com facilidade de lavar o travesseiro inteiro.",
    especificacoes: [
      { chave: "Enchimento", valor: "Fibra siliconizada em formato de pérolas" },
      { chave: "Ajuste", valor: "Capa com zíper (altura regulável)" },
      { chave: "Higienização", valor: "Integralmente lavável em máquina" },
      { chave: "Proteção", valor: "Antialérgico e antiácaro" },
    ],
    destaquesCurtos: ["Fibra pérola", "Lavável", "Altura ajustável"],
    pros: [
      "Formato em pérolas reduz embolamento após lavagens em máquina",
      "Zíper permite retirar parte do enchimento para adaptar à altura do ombro",
      "Proteção antialérgica prática para rotinas com rinite",
    ],
    contras: [
      "Sustentação mais macia que travesseiros de espuma firme ou D33 cervical",
      "Exige secagem completa à sombra após lavagem integral",
    ],
    ofertas: ofertasPadrao("Travesseiro Fibrasca Toque de Pluma Plumax"),
    fonteEspecificacoes: "Ficha técnica oficial Fibrasca Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "duoflex-altura-regulavel",
    nome: "Travesseiro Duoflex Altura Regulável 3 Camadas",
    marca: "Duoflex",
    modelo: "Altura Regulável",
    categoriaSlug: "moveis-e-colchoes",
    resumo:
      "Travesseiro com 3 camadas internas removíveis de espuma que permitem combinar até 4 alturas diferentes, capa lavável e proteção antiácaro.",
    idealPara: "Quem ainda não acertou a altura ideal do travesseiro para dormir de lado ou de costas.",
    especificacoes: [
      { chave: "Enchimento", valor: "Espuma em 3 camadas removíveis" },
      { chave: "Ajuste", valor: "Até 4 combinações de altura" },
      { chave: "Higienização", valor: "Capa externa removível e lavável" },
      { chave: "Proteção", valor: "Antiácaro, fungo e bactérias" },
    ],
    destaquesCurtos: ["3 camadas", "4 alturas", "Capa lavável"],
    pros: [
      "Camadas removíveis permitem personalizar a altura conforme a posição de sono",
      "Espuma mantém estrutura regular sem afundar de forma desigual",
      "Capa externa com zíper facilita a manutenção periódica",
    ],
    contras: [
      "O bloco interno de espuma não deve ser lavado em máquina como fibras sintéticas",
      "Toque mais estruturado que travesseiros de fibra siliconizada macia",
    ],
    ofertas: ofertasPadrao("Travesseiro Duoflex Altura Regulavel 3 Camadas"),
    fonteEspecificacoes: "Ficha técnica oficial Duoflex Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 11. VENTILADORES (3 produtos — moveis-e-colchoes)
  // ===========================================================================
  {
    id: "arno-silence-force-vf40",
    nome: "Ventilador de Mesa Arno Silence Force 40cm VF40",
    marca: "Arno",
    modelo: "VF40",
    categoriaSlug: "moveis-e-colchoes",
    resumo:
      "Ventilador de mesa de 40 cm com 6 pás, 126 W de potência, 3 velocidades e grade desenhada para aliar boa vazão de ar a menor ruído noturno.",
    idealPara: "Quartos e home offices onde o baixo ruído pesa tanto quanto o vento.",
    especificacoes: [
      { chave: "Diâmetro", valor: "40 cm" },
      { chave: "Hélice", valor: "6 pás" },
      { chave: "Potência", valor: "126 W (127V ou 220V)" },
      { chave: "Velocidades", valor: "3 níveis + oscilação horizontal" },
    ],
    destaquesCurtos: ["40 cm", "6 pás", "126 W"],
    pros: [
      "Projeto de grade e hélice de 6 pás equilibra fluxo forte e conforto acústico",
      "Grade desmontável facilita a remoção de poeira acumulada",
      "Consumo contido de 126 W com ampla rede de assistência Arno",
    ],
    contras: [
      "Não é bivolt: confirme 127V ou 220V antes da compra",
      "Corpo maior que ventiladores de mesa de 30 cm",
    ],
    ofertas: ofertasPadrao("Ventilador Arno Silence Force 40cm VF40"),
    fonteEspecificacoes: "Ficha técnica oficial Arno Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "mallory-neo-air-15-40cm",
    nome: "Ventilador Mallory Neo Air 15 40cm",
    marca: "Mallory",
    modelo: "Neo Air 15",
    categoriaSlug: "moveis-e-colchoes",
    resumo:
      "Ventilador de 40 cm com hélice exclusiva de 15 pás, 140 W de potência, classificação energética A nas 3 velocidades e grade com travas práticas.",
    idealPara: "Quem busca alta vazão de ar com ruído suave e eficiência energética classe A.",
    especificacoes: [
      { chave: "Diâmetro", valor: "40 cm" },
      { chave: "Hélice", valor: "15 pás" },
      { chave: "Potência", valor: "140 W (127V ou 220V)" },
      { chave: "Eficiência", valor: "Classe A nas 3 velocidades" },
    ],
    destaquesCurtos: ["40 cm", "15 pás", "140 W"],
    pros: [
      "Hélice de 15 pás busca distribuir o fluxo de ar de forma mais contínua",
      "Selo de eficiência A nas 3 velocidades ajuda a conter o consumo no verão",
      "Grade removível com cliques agiliza a limpeza mensal",
    ],
    contras: [
      "Versões com controle remoto (Total Control) são SKUs específicos — verifique o anúncio",
      "Não é bivolt",
    ],
    ofertas: ofertasPadrao("Ventilador Mallory Neo Air 15 40cm"),
    fonteEspecificacoes: "Ficha técnica oficial Mallory Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "mondial-super-turbo-vtx-40",
    nome: "Ventilador Mondial Super Turbo 40cm 8 Pás VTX-40",
    marca: "Mondial",
    modelo: "VTX-40",
    categoriaSlug: "moveis-e-colchoes",
    resumo:
      "Ventilador de mesa de 40 cm com hélice de 8 pás, 140 W de potência, 3 velocidades, inclinação vertical ajustável e grade desmontável.",
    idealPara: "Salas e quartos que priorizam vento forte com manutenção simples no dia a dia.",
    especificacoes: [
      { chave: "Diâmetro", valor: "40 cm" },
      { chave: "Hélice", valor: "8 pás" },
      { chave: "Potência", valor: "140 W (127V ou 220V)" },
      { chave: "Velocidades", valor: "3 níveis + inclinação regulável" },
    ],
    destaquesCurtos: ["40 cm", "8 pás", "140 W"],
    pros: [
      "Hélice de 8 pás entrega boa vazão de ar em ambientes quentes",
      "Alça traseira e grade frontal removível simplificam transporte e lavagem",
      "Disponível em versões mesa e coluna na mesma família",
    ],
    contras: [
      "Na velocidade máxima o ruído é perceptível para quem prefere silêncio absoluto",
      "Atenção à tensão correta (127V ou 220V)",
    ],
    ofertas: ofertasPadrao("Ventilador Mondial Super Turbo VTX-40 8 Pas"),
    fonteEspecificacoes: "Ficha técnica oficial Mondial Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 12. CÂMERAS DE SEGURANÇA WI-FI (3 produtos — casa-inteligente)
  // ===========================================================================
  {
    id: "tp-link-tapo-c210",
    nome: "Câmera Wi-Fi Interna 360° TP-Link Tapo C210 2K",
    marca: "TP-Link",
    modelo: "Tapo C210",
    categoriaSlug: "casa-inteligente",
    resumo:
      "Câmera interna motorizada pan/tilt (360° horizontal) com resolução 2K (3 MP), áudio bidirecional, visão noturna infravermelha, detecção de movimento e suporte microSD.",
    idealPara: "Monitorar salas, quartos de bebê ou pets com mais nitidez que câmeras 1080p básicas.",
    especificacoes: [
      { chave: "Resolução", valor: "2K QHD (3 MP · 2304 × 1296 px)" },
      { chave: "Movimento", valor: "Pan/Tilt motorizado 360°" },
      { chave: "Armazenamento", valor: "Cartão microSD (ou nuvem opcional Tapo Care)" },
      { chave: "Uso", valor: "Interno com áudio bidirecional e modo privacidade" },
    ],
    destaquesCurtos: ["2K (3 MP)", "360° motorizada", "microSD"],
    pros: [
      "Resolução 2K entrega melhor definição de detalhes em ambientes internos",
      "Gravação local em microSD dispensa assinatura mensal obrigatória",
      "Compatível com Alexa e Google Assistente para visualização em telas smart",
    ],
    contras: [
      "Uso exclusivamente interno (sem proteção contra chuva ou sol direto)",
      "Requer alimentação por tomada e Wi-Fi 2,4 GHz estável",
    ],
    ofertas: ofertasPadrao("Camera Wi-Fi TP-Link Tapo C210 2K"),
    fonteEspecificacoes: "Ficha técnica oficial TP-Link Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "intelbras-im4-c",
    nome: "Câmera Wi-Fi Interna 360° Intelbras iM4 C Full HD",
    marca: "Intelbras",
    modelo: "iM4 C",
    categoriaSlug: "casa-inteligente",
    resumo:
      "Câmera interna Wi-Fi Full HD 1080p com movimento 360°, visão noturna infravermelha, áudio bidirecional, alerta de ruído e aplicativo Mibo Smart em português.",
    idealPara: "Quem prefere marca nacional com suporte em português, monitoramento de bebê/pets e microSD.",
    especificacoes: [
      { chave: "Resolução", valor: "Full HD 1080p" },
      { chave: "Movimento", valor: "Rotação 360° horizontal + autotracking" },
      { chave: "Armazenamento", valor: "Cartão microSD (ou nuvem Mibo Cloud opcional)" },
      { chave: "Uso", valor: "Interno com alerta de movimento e ruído" },
    ],
    destaquesCurtos: ["Full HD", "360°", "Mibo Smart"],
    pros: [
      "Suporte e aplicativo oficial Intelbras em português com ótima adoção no Brasil",
      "Rastreamento automático de movimento e detecção sonora de choro ou latido",
      "Suporta cartão microSD local sem exigir plano em nuvem",
    ],
    contras: [
      "Resolução 1080p é inferior à nitidez 2K de modelos como a Tapo C210",
      "Sem vedação externa contra intempéries",
    ],
    ofertas: ofertasPadrao("Camera Wi-Fi Intelbras iM4 C Full HD"),
    fonteEspecificacoes: "Ficha técnica oficial Intelbras Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "tp-link-tapo-c310",
    nome: "Câmera Wi-Fi Externa TP-Link Tapo C310 2K IP66",
    marca: "TP-Link",
    modelo: "Tapo C310",
    categoriaSlug: "casa-inteligente",
    resumo:
      "Câmera externa bullet com resolução 2K (3 MP), vedação IP66 contra chuva e poeira, visão noturna IR até 30 m, conexão Wi-Fi ou cabo Ethernet e slot microSD.",
    idealPara: "Garagens, fachadas e corredores externos que pedem resistência à chuva e boa definição 2K.",
    especificacoes: [
      { chave: "Resolução", valor: "2K QHD (3 MP · 2304 × 1296 px)" },
      { chave: "Proteção", valor: "IP66 (uso externo contra chuva e poeira)" },
      { chave: "Visão noturna", valor: "Infravermelho até 30 metros" },
      { chave: "Conexão", valor: "Wi-Fi 2,4 GHz ou Ethernet RJ45 + microSD" },
    ],
    destaquesCurtos: ["2K (3 MP)", "IP66 externa", "Ethernet/Wi-Fi"],
    pros: [
      "Opção de cabo Ethernet RJ45 garante estabilidade quando o Wi-Fi chega fraco no portão",
      "Proteção IP66 e alcance IR de 30 m atendem fachadas expostas",
      "Alarme sonoro e luminoso integrado com gravação local microSD",
    ],
    contras: [
      "Corpo fixo bullet (não gira remotamente como modelos internos pan/tilt)",
      "Exige proteção adequada do ponto de energia externa durante a instalação",
    ],
    ofertas: ofertasPadrao("Camera Externa TP-Link Tapo C310 2K IP66"),
    fonteEspecificacoes: "Ficha técnica oficial TP-Link Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 13. FECHADURAS DIGITAIS (2 produtos — casa-inteligente)
  // ===========================================================================
  {
    id: "intelbras-ifr-7000",
    nome: "Fechadura Digital de Embutir Intelbras IFR 7000",
    marca: "Intelbras",
    modelo: "IFR 7000",
    categoriaSlug: "casa-inteligente",
    resumo:
      "Fechadura digital de embutir com maçaneta no padrão ABNT 14913, leitor biométrico (até 100 digitais), tags RFID, senha, chave mecânica e alimentação de emergência 9V.",
    idealPara: "Portas principais de madeira (30 a 60 mm) que buscam integração ao ecossistema Izy Smart.",
    especificacoes: [
      { chave: "Instalação", valor: "Embutir (padrão ABNT 14913 · portas 30–60 mm)" },
      { chave: "Acesso", valor: "Biometria (100), senha, RFID (100) e chave física" },
      { chave: "Alimentação", valor: "4 pilhas AA (~10 meses) + emergência 9V" },
      { chave: "Conectividade", valor: "Ecossistema Izy Smart (via hub compatível)" },
    ],
    destaquesCurtos: ["Embutir", "Biometria", "ABNT 14913"],
    pros: [
      "Padrão ABNT 14913 facilita substituição de fechaduras mecânicas existentes",
      "Múltiplos métodos de abertura combinando biometria, senha, tag e chave física",
      "Contatos externos para bateria 9V evitam ficar trancado caso as pilhas acabem",
    ],
    contras: [
      "Uso interno em portas protegidas contra sol e chuva diretos",
      "Funções remotas via aplicativo dependem de hub Zigbee da linha Izy Smart",
    ],
    ofertas: ofertasPadrao("Fechadura Digital Intelbras IFR 7000"),
    fonteEspecificacoes: "Ficha técnica oficial Intelbras Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "yale-ymf-40a",
    nome: "Fechadura Digital de Embutir Yale YMF 40A",
    marca: "Yale",
    modelo: "YMF 40A",
    categoriaSlug: "casa-inteligente",
    resumo:
      "Fechadura digital de embutir com maçaneta reversível, biometria capacitiva (até 100 usuários), senha numérica, chave mecânica de alta segurança e entrada 9V externa.",
    idealPara: "Portas de madeira ou metal de 35 a 100 mm que exigem robustez mecânica de marca global.",
    especificacoes: [
      { chave: "Instalação", valor: "Embutir (portas de 35 a 100 mm)" },
      { chave: "Acesso", valor: "Biometria (100), senha (100) e chave física" },
      { chave: "Alimentação", valor: "4 pilhas AA (~1 ano) + emergência 9V" },
      { chave: "Expansão", valor: "Compatível com módulo Yale Connect opcional" },
    ],
    destaquesCurtos: ["Embutir", "Biometria", "35–100 mm"],
    pros: [
      "Aceita ampla faixa de espessura de porta (35 mm a 100 mm), incluindo versões RL",
      "Guia de voz, alarme de bateria baixa e contato externo para bateria 9V",
      "Chave física mecânica de contingência acompanhando o cilindro",
    ],
    contras: [
      "Integração com app/Alexa exige módulo de conectividade vendido separadamente",
      "Instalação de embutir recomendada com profissional especializado",
    ],
    ofertas: ofertasPadrao("Fechadura Digital Yale YMF 40A"),
    fonteEspecificacoes: "Ficha técnica oficial Yale Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 14. DISPOSITIVOS SMART HOME (2 produtos — casa-inteligente)
  // ===========================================================================
  {
    id: "amazon-echo-show-5-3ger",
    nome: "Smart Display Amazon Echo Show 5 (3ª geração)",
    marca: "Amazon",
    modelo: "Echo Show 5 (3ª ger.)",
    categoriaSlug: "casa-inteligente",
    resumo:
      "Display inteligente com tela sensível ao toque de 5,5 polegadas, Alexa em português, câmera frontal com tampa física deslizante e controle de câmeras Wi-Fi compatíveis.",
    idealPara: "Criado-mudo, bancada de cozinha ou escritório para ver câmeras, timers, agenda e clima rapidamente.",
    especificacoes: [
      { chave: "Tela", valor: "5,5 polegadas sensível ao toque" },
      { chave: "Assistente", valor: "Alexa em português (bivolt)" },
      { chave: "Privacidade", valor: "Botão físico mute + tampa física da câmera" },
      { chave: "Conectividade", valor: "Wi-Fi Dual Band e Bluetooth" },
    ],
    destaquesCurtos: ["Tela 5,5\"", "Alexa PT-BR", "Tampa câmera"],
    pros: [
      "Exibe feed ao vivo de câmeras compatíveis (como Tapo/Intelbras) por comando de voz",
      "Tampa mecânica cobre a lente e botão físico desativa microfones quando desejado",
      "Compacto para cabeceira com relógio personalizável e alarmes por voz",
    ],
    contras: [
      "Tela de 5,5\" é pequena para assistir vídeos longos à distância",
      "Depende de energia elétrica na tomada (não possui bateria interna)",
    ],
    ofertas: ofertasPadrao("Amazon Echo Show 5 3 geracao"),
    fonteEspecificacoes: "Ficha técnica oficial Amazon Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "ekaza-smart-plug-wifi-16a",
    nome: "Tomada Inteligente Wi-Fi 16A Ekaza EKNX-T005",
    marca: "Ekaza",
    modelo: "EKNX-T005",
    categoriaSlug: "casa-inteligente",
    resumo:
      "Plugue inteligente padrão brasileiro NBR 14136 de até 16 A bivolt, com medidor de consumo em tempo real no aplicativo, proteção contra sobrecarga e Wi-Fi 2,4 GHz direto.",
    idealPara: "Automatizar e monitorar o consumo elétrico de eletros compatíveis sem necessidade de hub.",
    especificacoes: [
      { chave: "Corrente máxima", valor: "16 A (bivolt automático)" },
      { chave: "Conectividade", valor: "Wi-Fi 2,4 GHz (dispensa hub)" },
      { chave: "Monitoramento", valor: "Medidor de consumo de energia no app" },
      { chave: "Compatibilidade", valor: "Ekaza, Tuya/Smart Life, Alexa e Google" },
    ],
    destaquesCurtos: ["16 A bivolt", "Medidor kWh", "Sem hub"],
    pros: [
      "Suporta até 16 A, oferecendo margem maior que plugs básicos de 10 A",
      "Medição de consumo ajuda a identificar equipamentos que gastam mais em standby",
      "Integração ampla com Alexa, Google Assistente e rotinas Tuya / Smart Life",
    ],
    contras: [
      "Funciona apenas em redes Wi-Fi 2,4 GHz (não 5 GHz)",
      "Confira sempre o limite de potência (W) do eletrodoméstico em 127V vs. 220V antes de ligar",
    ],
    ofertas: ofertasPadrao("Tomada Smart Wi-Fi 16A Ekaza EKNX-T005"),
    fonteEspecificacoes: "Ficha técnica oficial Ekaza Brasil",
    atualizadoEm: DATA_V3,
  },
]
