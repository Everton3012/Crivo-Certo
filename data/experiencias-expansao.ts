import type {
  AlternativasProduto,
  AnaliseIndividual,
  ComparacaoMultipla,
  SelecaoEditorial,
  SelecaoNecessidade,
  SelecaoOrcamento,
} from "@/lib/validators/catalogo"

const DATA_V2 = "2026-12-25"

const NOTA_METODOLOGIA_ANALISE =
  "Análise técnica baseada exclusivamente em especificações oficiais divulgadas pelo fabricante, manuais e critérios práticos de uso no mercado brasileiro. Não realizamos testes físicos em laboratório nem exibimos preços, descontos ou notas fictícias."

// =============================================================================
// +4 COMPARAÇÕES MÚLTIPLAS (/comparar/[slug]) — Total: 6
// =============================================================================
export const comparacoesMultiplasExpansao: ComparacaoMultipla[] = [
  {
    slug: "smart-tvs-4k-50-samsung-lg-tcl",
    categoriaSlug: "tecnologia",
    titulo: "Samsung 50DU7700 vs. LG 50UT8050 vs. TCL 50P755: 3 Smart TVs 4K Lado a Lado",
    tituloSeo: "Comparação Múltipla: Smart TVs 4K 50\" Samsung, LG e TCL",
    metaDescription:
      "Compare Samsung Crystal UHD DU7700, LG UT8050 ThinQ AI e TCL P755 Google TV lado a lado por sistema, HDR, conexões HDMI e recursos.",
    resumo:
      "Os três maiores sistemas smart (Tizen, webOS e Google TV) frente a frente em telas 4K de 50 polegadas.",
    status: "publicado",
    publicadoEm: DATA_V2,
    atualizadoEm: DATA_V2,
    introducao: [
      "Quando o tamanho (50\") e a resolução (4K UHD 60 Hz) já estão definidos, escolher entre Samsung, LG e TCL se resume a três pontos práticos: ecossistema de apps, formatos de HDR e conforto do controle remoto.",
    ],
    produtoIds: [
      "samsung-crystal-uhd-du7700-50",
      "lg-ut8050-4k-50",
      "tcl-p755-4k-50",
    ],
    colunasComparativo: ["Tela", "Sistema", "Conectividade", "Recursos"],
    destaquesPorCriterio: [
      {
        criterio: "Melhor variedade de apps e Dolby Vision",
        produtoId: "tcl-p755-4k-50",
        justificativa:
          "Única desta matriz que combina Google TV com Chromecast embutido, Dolby Vision e Dolby Atmos.",
      },
      {
        criterio: "Controle SolarCell e Gaming Hub",
        produtoId: "samsung-crystal-uhd-du7700-50",
        justificativa:
          "Sistema Tizen com controle recarregável por luz ambiente e streaming de jogos direto na TV.",
      },
      {
        criterio: "Fidelidade de filmes e upgrades webOS",
        produtoId: "lg-ut8050-4k-50",
        justificativa:
          "Processador α5 Gen7, Filmmaker Mode e programa oficial de atualizações anuais do webOS.",
      },
    ],
    vereditosPorPerfil: [
      {
        perfil: "Quem prioriza Dolby Vision e ecossistema Android/Google",
        produtoId: "tcl-p755-4k-50",
        motivo: "Google TV centraliza recomendações e aceita a maior lista de aplicativos da Play Store.",
      },
      {
        perfil: "Quem prefere interface rápida sem pilhas no controle",
        produtoId: "samsung-crystal-uhd-du7700-50",
        motivo: "O controle SolarCell e a integração SmartThings facilitam o uso diário na sala.",
      },
    ],
    faq: [
      {
        pergunta: "Qual dessas três Smart TVs tem mais portas HDMI?",
        resposta: "Todas as três oferecem 3 entradas HDMI, suficientes para receptor, console e soundbar via eARC.",
      },
      {
        pergunta: "Alguma delas possui painel 120 Hz nativo?",
        resposta: "Não — todas operam em 60 Hz nativos em 4K UHD, voltadas para streaming e uso familiar.",
      },
    ],
    rankingsRelacionados: ["melhores-smart-tvs-4k-custo-beneficio"],
    guiasRelacionados: ["como-escolher-smart-tv-4k"],
  },
  {
    slug: "cadeiras-ergonomicas-elements-flexform-dt3",
    categoriaSlug: "escritorio",
    titulo: "Elements Astra Pro vs. Flexform Uni Pro vs. DT3 Moira: Cadeiras NR-17 Lado a Lado",
    tituloSeo: "Comparação Múltipla: Cadeiras Ergonômicas Elements, Flexform e DT3",
    metaDescription:
      "Compare Elements Astra Pro, Flexform Uni Pro e DT3 Moira por revestimento mesh, ajustes de braços (1D vs 3D), peso suportado e conformidade NR-17.",
    resumo:
      "Três campeãs de busca em home office colocadas na mesma régua de ajustes ergonômicos, ventilação e carga.",
    status: "publicado",
    publicadoEm: DATA_V2,
    atualizadoEm: DATA_V2,
    introducao: [
      "Trabalhar 8 horas por dia exige olhar além do visual: braços 3D, tipo de assento (espuma injetada vs. tela full mesh) e apoio de cabeça mudam totalmente o conforto ao fim da semana.",
    ],
    produtoIds: ["elements-astra-pro", "flexform-uni-pro", "dt3-moira"],
    colunasComparativo: ["Revestimento", "Peso suportado", "Braços", "Conformidade"],
    destaquesPorCriterio: [
      {
        criterio: "Maior limite de carga e ajustes 3D + cabeça",
        produtoId: "elements-astra-pro",
        justificativa: "Suporta até 140 kg com braços 3D, encosto de cabeça ajustável e lombar dedicado.",
      },
      {
        criterio: "Máxima ventilação (Full Mesh)",
        produtoId: "dt3-moira",
        justificativa: "Única com tela mesh tanto no encosto quanto no assento, excelente em cidades muito quentes.",
      },
      {
        criterio: "Laudo corporativo ABNT e garantia longa",
        produtoId: "flexform-uni-pro",
        justificativa: "Fabricação nacional com certificação NR-17/ABNT NBR 13962 e espuma injetada firme.",
      },
    ],
    vereditosPorPerfil: [
      {
        perfil: "Home office o dia inteiro querendo apoio de cabeça e braço 3D",
        produtoId: "elements-astra-pro",
        motivo: "Reúne o conjunto mais completo de regulagens sem abrir mão da tela mesh no encosto.",
      },
      {
        perfil: "Quem prefere assento estofado firme e padrão corporativo nacional",
        produtoId: "flexform-uni-pro",
        motivo: "Referência de durabilidade em empresas brasileiras com assistência e garantia de fábrica.",
      },
    ],
    faq: [
      {
        pergunta: "Assento em mesh (DT3 Moira) afunda com o tempo?",
        resposta: "Telas tensionadas de boa qualidade oferecem ótima ventilação e durabilidade, mas respeite sempre o limite de peso suportado (130 kg) e evite sentar com objetos pontiagudos no bolso.",
      },
      {
        pergunta: "A Flexform Uni Pro tem encosto de cabeça?",
        resposta: "Não de fábrica. Quem faz questão de apoio cervical deve olhar a Elements Astra Pro ou a DT3 Moira.",
      },
    ],
    rankingsRelacionados: ["melhores-cadeiras-ergonomicas-home-office"],
    guiasRelacionados: ["como-escolher-cadeira-ergonomica"],
  },
  {
    slug: "tenis-corrida-olympikus-corre-3-asics-nimbus-26-grafeno-2",
    categoriaSlug: "esporte-e-corrida",
    titulo: "Olympikus Corre 3 vs. ASICS Gel-Nimbus 26 vs. Corre Grafeno 2",
    tituloSeo: "Comparação Múltipla: 3 Tênis de Corrida (Treino, Conforto e Placa)",
    metaDescription:
      "Compare Olympikus Corre 3, ASICS Gel-Nimbus 26 e Olympikus Corre Grafeno 2 por peso em gramas, drop, solado e presença de placa propulsora.",
    resumo:
      "Entenda de forma visual a diferença entre treino diário leve, rodagem maximalista e performance com placa de grafeno.",
    status: "publicado",
    publicadoEm: DATA_V2,
    atualizadoEm: DATA_V2,
    introducao: [
      "Os três modelos compartilham drop de 8 mm, mas atendem propostas completamente diferentes no asfalto: quase 100 gramas separam o Corre 3 do maximalista Gel-Nimbus 26, enquanto o Grafeno 2 introduz placa propulsora.",
    ],
    produtoIds: [
      "olympikus-corre-3",
      "asics-gel-nimbus-26",
      "olympikus-corre-grafeno-2",
    ],
    colunasComparativo: ["Drop", "Peso aprox.", "Solado"],
    destaquesPorCriterio: [
      {
        criterio: "Mais leve e versátil para iniciantes",
        produtoId: "olympikus-corre-3",
        justificativa: "Aprox. 210 g sem placa rígida — excelente para evoluir em treinos diários variados.",
      },
      {
        criterio: "Maior absorção de impacto em rodagens longas",
        produtoId: "asics-gel-nimbus-26",
        justificativa: "Espuma FF Blast+ Eco + PureGEL focados em conforto articular e proteção.",
      },
      {
        criterio: "Propulsão em provas de 5 km a 21 km",
        produtoId: "olympikus-corre-grafeno-2",
        justificativa: "Placa de grafeno 1,8 mm combinada com borracha Michelin durável e ~215 g.",
      },
    ],
    vereditosPorPerfil: [
      {
        perfil: "Primeiro tênis sério de corrida para treinar 3 a 5x por semana",
        produtoId: "olympikus-corre-3",
        motivo: "Entrega leveza rara e transição natural sem exigir musculatura adaptada à placa.",
      },
      {
        perfil: "Quem prioriza maciez máxima e caminhadas/rodagens sem impacto",
        produtoId: "asics-gel-nimbus-26",
        motivo: "Um dos amortecimentos mais macios e protegidos disponíveis no mercado brasileiro.",
      },
    ],
    faq: [
      {
        pergunta: "Por que os três têm o mesmo drop de 8 mm mas sensações tão diferentes?",
        resposta: "O drop mede apenas a diferença de altura entre calcanhar e ponta; o comportamento na corrida depende muito mais da densidade da espuma, peso total e presença de placa.",
      },
      {
        pergunta: "Posso fazer rodízio entre Corre 3 e Nimbus 26?",
        resposta: "Sim! Usar um par mais leve para treinos rápidos e outro bem amortecido para dias longos ajuda a poupar articulações e prolongar a vida das espumas.",
      },
    ],
    rankingsRelacionados: ["melhores-tenis-de-corrida"],
    guiasRelacionados: [],
  },
  {
    slug: "parafusadeiras-bosch-gsr-120-wap-bpfi-12k4-dewalt-dcd7781",
    categoriaSlug: "ferramentas",
    titulo: "Bosch GSR 120-LI vs. WAP BPFI 12K4 vs. DeWalt DCD7781 20V Brushless",
    tituloSeo: "Comparação Múltipla: 3 Parafusadeiras (12V, Kit Impacto e 20V Brushless)",
    metaDescription:
      "Compare Bosch GSR 120-LI (30 Nm), WAP BPFI 12K4 (kit com impacto) e DeWalt DCD7781 20V Brushless (65 Nm) por torque, mandril e alvenaria.",
    resumo:
      "De 17 Nm a 65 Nm: veja o salto técnico entre uso doméstico, marcenaria leve e perfuração pesada em alvenaria.",
    status: "publicado",
    publicadoEm: DATA_V2,
    atualizadoEm: DATA_V2,
    introducao: [
      "Na prática de oficina ou reparos residenciais, escolher entre 12V sem impacto, 12V com impacto e 20V Brushless evita comprar uma ferramenta fraca demais para parede ou pesada demais para montar armários.",
    ],
    produtoIds: ["bosch-gsr-120-li", "wap-bpfi-12k4", "dewalt-dcd7781-20v"],
    colunasComparativo: ["Alimentação", "Torque máximo", "Mandril"],
    destaquesPorCriterio: [
      {
        criterio: "Maior força e motor sem escovas (65 Nm)",
        produtoId: "dewalt-dcd7781-20v",
        justificativa: "Motor Brushless 20V, mandril 13 mm e impacto encaram alvenaria e madeira maciça.",
      },
      {
        criterio: "Melhor leveza para montagem de móveis",
        produtoId: "bosch-gsr-120-li",
        justificativa: "30 Nm em corpo compacto 12V da linha azul Bosch — cabe dentro de gavetas e nichos.",
      },
      {
        criterio: "Kit mais pronto para casa (maleta + acessórios)",
        produtoId: "wap-bpfi-12k4",
        justificativa: "Já chega com brocas, bits e impacto leve para pequenos furos de bucha na parede.",
      },
    ],
    vereditosPorPerfil: [
      {
        perfil: "Montar móveis e fazer reparos em madeira/metal com agilidade",
        produtoId: "bosch-gsr-120-li",
        motivo: "Torque de 30 Nm e ergonomia 12V trazem controle excelente sem cansar o punho.",
      },
      {
        perfil: "Instalar prateleiras pesadas em alvenaria e uso frequente intenso",
        produtoId: "dewalt-dcd7781-20v",
        motivo: "O salto para 20V Brushless com 65 Nm e mandril 13 mm atende obra leve e oficina séria.",
      },
    ],
    faq: [
      {
        pergunta: "Consigo furar parede de tijolo com a Bosch GSR 120-LI?",
        resposta: "Ela não tem função impacto (foco em madeira, metal e parafusamento). Para paredes, escolha uma ferramenta com martelete/impacto como a WAP (ocasional) ou a DeWalt DCD7781.",
      },
      {
        pergunta: "Qual a diferença de mandril 10 mm (3/8\") para 13 mm (1/2\")?",
        resposta: "O mandril de 13 mm da DeWalt aceita brocas mais grossas e serra-copo com aperto mais robusto.",
      },
    ],
    rankingsRelacionados: ["melhores-parafusadeiras-e-furadeiras"],
    guiasRelacionados: ["como-escolher-parafusadeira"],
  },
]

// =============================================================================
// +3 SELEÇÕES POR NECESSIDADE (/para/[slug]) — Total: 6
// =============================================================================
export const selecoesNecessidadeExpansao: SelecaoNecessidade[] = [
  {
    slug: "montar-home-office-ergonomico-completo",
    categoriaSlug: "escritorio",
    cenario: "Home Office Ergonômico",
    titulo: "Montar Home Office Ergonômico Completo (Postura, Tela e Proteção)",
    tituloSeo: "Home Office Ergonômico: Cadeira NR-17, Monitor 100Hz, Braço e DPS",
    metaDescription:
      "Seleção completa para trabalhar 8 horas em casa sem dor nas costas: cadeira NR-17, monitor IPS 100 Hz, suporte a gás, combo ABNT2 e filtro DPS.",
    resumo:
      "Os 5 pilares reais para transformar um quarto ou canto da sala em estação de trabalho saudável e produtiva.",
    status: "publicado",
    publicadoEm: DATA_V2,
    atualizadoEm: DATA_V2,
    introducao: [
      "Improvisar home office na cadeira de jantar e olhando para baixo no notebook cobra um preço rápido no pescoço e na lombar. Esta seleção organiza os cinco itens que entregam o maior retorno ergonômico imediato.",
    ],
    requisitosObrigatorios: [
      "Cadeira com apoio lombar, braços ajustáveis e revestimento respirável (NR-17).",
      "Tela posicionada na altura dos olhos (monitor VESA + braço articulado).",
      "Proteção elétrica real contra surtos (DPS Classe III) para todo o setup.",
    ],
    oQueDesqualifica: [
      "Cadeiras decorativas fixas sem ajuste lombar nem altura correta.",
      "Réguas de tomada comuns sem circuito DPS nem proteção.",
    ],
    itens: [
      {
        produtoId: "elements-astra-pro",
        papelNoCenario: "Base postural (Cadeira NR-17 Mesh)",
        porQueAtende:
          "Tela mesh respirável, apoio de cabeça, lombar e braços 3D sustentam jornadas de 8 horas com conforto.",
        quandoNaoServe: "Se você prefere assento em espuma injetada tradicional (nesse caso veja a Flexform Uni Pro).",
      },
      {
        produtoId: "lg-24ms500-ips-100hz",
        papelNoCenario: "Tela principal sem cansaço (24\" IPS 100 Hz)",
        porQueAtende:
          "Painel IPS Full HD fluido com 2× HDMI e furação VESA pronto para braço articulado.",
        quandoNaoServe: "Se você trabalha com edição de vídeo 4K ou precisa de tela ultrawide 34\".",
      },
      {
        produtoId: "elg-f80n-suporte-pistao",
        papelNoCenario: "Altura dos olhos + mesa livre (Pistão a Gás)",
        porQueAtende:
          "Ajusta altura, distância e inclinação do monitor com uma mão e libera toda a área sob a tela.",
        quandoNaoServe: "Se sua mesa tiver tampo de vidro temperado fino incompatível com morsa.",
      },
      {
        produtoId: "logitech-mk235-combo-sem-fio",
        papelNoCenario: "Digitação livre de fios (ABNT2)",
        porQueAtende:
          "Teclado brasileiro completo com Ç + mouse em um único receptor USB para manter os braços alinhados.",
        quandoNaoServe: "Se você prefere switches mecânicos ou teclas retroiluminadas à noite.",
      },
      {
        produtoId: "iclamper-energia-5-tomadas",
        papelNoCenario: "Blindagem contra surtos (DPS)",
        porQueAtende:
          "Protege notebook, monitor e carregadores contra raios e oscilações elétricas com chave disjuntora.",
        quandoNaoServe: "Se precisa manter o computador ligado durante quedas totais de energia (exige nobreak).",
      },
    ],
    checklistAmbiente: [
      "Regule a altura da cadeira para manter pés totalmente apoiados no chão (ou apoio de pés).",
      "Posicione a borda superior do monitor alinhada com a linha dos olhos a cerca de um braço de distância.",
      "Mantenha a iluminação lateral ou com Light Bar evitando reflexo direto de janelas na tela.",
    ],
    faq: [
      {
        pergunta: "Por qual item devo começar se só posso comprar um agora?",
        resposta:
          "Comece pela cadeira ergonômica (ou pelo suporte de notebook + teclado externo se você já trabalha curvado sobre a tela baixa) — e garanta sempre um filtro DPS iCLAMPER.",
      },
      {
        pergunta: "O braço ELG F80N serve no monitor LG 24MS500?",
        resposta: "Sim! O LG 24MS500 possui furação VESA 75×75 mm e peso compatível com o pistão do ELG F80N.",
      },
    ],
    rankingsRelacionados: [
      "melhores-cadeiras-ergonomicas-home-office",
      "melhores-monitores-ips-trabalho-e-estudo",
      "melhores-suportes-articulados-monitor-e-notebook",
    ],
    guiasRelacionados: ["como-escolher-cadeira-ergonomica"],
  },
  {
    slug: "comecar-na-corrida-de-rua-com-seguranca",
    categoriaSlug: "esporte-e-corrida",
    cenario: "Corrida de Rua Iniciante",
    titulo: "Começar na Corrida de Rua com Segurança (Tênis, Roupa, GPS e Hidratação)",
    tituloSeo: "Kit para Começar a Correr: Tênis, Camiseta UV50+, GPS e Fortalecimento",
    metaDescription:
      "Tudo o que realmente faz diferença nos primeiros 5 km: tênis sem placa, camiseta UV50+, relógio com GPS, mini band e garrafa térmica.",
    resumo:
      "Evite gastar em placa de carbono cedo demais — monte um kit equilibrado de conforto, proteção solar e prevenção de lesões.",
    status: "publicado",
    publicadoEm: DATA_V2,
    atualizadoEm: DATA_V2,
    introducao: [
      "Começar a correr exige poucos itens, mas escolhidos com critério: um tênis leve sem placa rígida, tecido que não assa no suor, proteção solar UV50+ e fortalecimento muscular simples fazem toda a diferença para evoluir sem lesões.",
    ],
    requisitosObrigatorios: [
      "Tênis respirável sem placa propulsora rígida para adaptação articular natural.",
      "Camiseta em poliamida leve com secagem rápida e proteção UV50+.",
      "Fortalecimento complementar de quadril/glúteos e acompanhamento de ritmo.",
    ],
    oQueDesqualifica: [
      "Tênis casuais de solado reto sem amortecimento esportivo.",
      "Camisetas grossas de algodão comum que encharcam e causam assaduras.",
    ],
    itens: [
      {
        produtoId: "olympikus-corre-3",
        papelNoCenario: "Tênis versátil de treino diário (~210 g)",
        porQueAtende:
          "Combina leveza, espuma Eleva Pro e cabedal ventilado Oxitec sem rigidez excessiva para iniciantes.",
        quandoNaoServe: "Se você tem sobrepeso elevado ou busca maciez extrema (avalie o ASICS Gel-Nimbus 26).",
      },
      {
        produtoId: "track-field-thermodry",
        papelNoCenario: "Proteção solar e conforto térmico (UV50+)",
        porQueAtende:
          "Poliamida fresca de evaporação acelerada protegendo a pele em corridas matinais ou ao ar livre.",
        quandoNaoServe: "Se você treina exclusivamente em esteira climatizada e quer opção mais básica.",
      },
      {
        produtoId: "amazfit-bip-5",
        papelNoCenario: "GPS próprio sem levar celular no bolso",
        porQueAtende:
          "Registra pace, distância e mapa em 4 sistemas de satélite com sincronização fácil no Strava.",
        quandoNaoServe: "Se você prefere correr sempre com celular na pochete e quer pulseira AMOLED fina (Xiaomi Band 9).",
      },
      {
        produtoId: "acte-sports-kit-faixas-elasticas",
        papelNoCenario: "Prevenção de lesões em casa",
        porQueAtende:
          "10 minutos de fortalecimento de quadril e joelhos com mini bands reduzem dores comuns de iniciantes.",
        quandoNaoServe: "Se você já faz musculação completa orientada em academia.",
      },
    ],
    checklistAmbiente: [
      "Compre o tênis conferindo a medida em centímetros (deixando ~0,5 a 1 cm de folga na frente dos dedos).",
      "Alterne dias de corrida leve com caminhada ou fortalecimento nas primeiras semanas.",
      "Mantenha hidratação antes e depois do treino e consulte avaliação médica antes de iniciar treinos intensos.",
    ],
    faq: [
      {
        pergunta: "Posso começar com o Olympikus Corre Grafeno 2?",
        resposta: "É mais recomendável iniciar com um modelo sem placa como o Corre 3 ou o Gel-Nimbus 26, deixando a placa para quando já correr distâncias regulares com boa base muscular.",
      },
      {
        pergunta: "Preciso de GPS integrado logo no primeiro mês?",
        resposta: "Não é obrigatório — você pode começar usando o app Strava no celular ou uma Xiaomi Band 9 e migrar para o Amazfit Bip 5 quando quiser correr com mãos livres.",
      },
    ],
    rankingsRelacionados: [
      "melhores-tenis-de-corrida",
      "melhores-camisetas-esportivas-e-funcionais",
      "melhores-smartwatches-e-pulseiras-fitness",
    ],
    guiasRelacionados: [],
  },
  {
    slug: "viajar-apenas-com-mala-de-bordo-anac",
    categoriaSlug: "viagem-e-malas",
    cenario: "Viagem Só com Bagagem de Mão",
    titulo: "Viajar Só com Mala de Bordo ANAC (10 kg) sem Despachar Bagagem",
    tituloSeo: "Kit Mala de Bordo ANAC: Mala Polipropileno, Mochila, GaN 65W e Cubos",
    metaDescription:
      "Monte o kit ideal para voar sem taxa de despacho: mala de bordo polipropileno TSA, mochila executiva, carregador GaN 65W, power bank e cubos.",
    resumo:
      "Economize tempo na esteira e taxas de despacho combinando bagagem de mão resistente com eletrônicos enxutos.",
    status: "publicado",
    publicadoEm: DATA_V2,
    atualizadoEm: DATA_V2,
    introducao: [
      "Viajar levando apenas a mala de bordo (até 10 kg · 55 × 35 × 25 cm) mais uma mochila como item pessoal agiliza embarques e elimina o risco de extravio — desde que cada item escolhido seja leve, compacto e liberado na cabine.",
    ],
    requisitosObrigatorios: [
      "Mala rígida dentro das medidas externas ANAC com rodas 360° e cadeado TSA.",
      "Um único carregador GaN bivolt substituindo múltiplas fontes pesadas.",
      "Bateria portátil abaixo de 100 Wh sempre transportada na cabine.",
    ],
    oQueDesqualifica: [
      "Malas com expansor aberto excedendo 25 cm de profundidade no embarque.",
      "Secadores ou eletrônicos não-bivolt que queimam em hotéis 220V/127V.",
    ],
    itens: [
      {
        produtoId: "sestini-360-ultra-light-p",
        papelNoCenario: "Mala de bordo resistente (Polipropileno + TSA)",
        porQueAtende:
          "Casco em polipropileno aguenta melhor eventuais despachos na porta do avião que ABS comum, com cadeado TSA.",
        quandoNaoServe: "Se você faz questão de bolso externo rápido para notebook (para isso use a mochila abaixo).",
      },
      {
        produtoId: "samsonite-ikonn-mochila-notebook",
        papelNoCenario: "Item pessoal encaixado na haste da mala",
        porQueAtende:
          "Alça carona traseira prende na mala de bordo mantendo notebook, documentos e fone sempre à mão.",
        quandoNaoServe: "Se você não leva notebook na viagem e prefere uma bolsa compacta menor.",
      },
      {
        produtoId: "baseus-carregador-gan-65w",
        papelNoCenario: "Carregador único bivolt (Notebook + Celular)",
        porQueAtende:
          "3 portas (2× USB-C + 1× USB-A) em corpo diminuto eliminam o peso de três carregadores separados.",
        quandoNaoServe: "Se seu notebook gamer exige carregador proprietário acima de 100 W.",
      },
      {
        produtoId: "anker-powercore-10000-powerbank",
        papelNoCenario: "Energia reserva liberada na cabine (37 Wh)",
        porQueAtende:
          "Garante recarga durante conexões longas ou dias inteiros de passeio com segurança MultiProtect.",
        quandoNaoServe: "Se precisa carregar notebook inteiro longe da tomada (exigiria power bank 20.000 mAh PD).",
      },
      {
        produtoId: "jacki-design-kit-organizador-mala-6p",
        papelNoCenario: "Organização compacta de 10 kg",
        porQueAtende:
          "Separa roupas limpas, sujas e calçados sem acrescentar peso relevante na cota de bordo.",
        quandoNaoServe: "Se você viaja com casacos de neve volumosos que pedem sacos a vácuo.",
      },
    ],
    checklistAmbiente: [
      "Meça a mala incluindo rodinhas e alça (limite padrão ANAC: 55 × 35 × 25 cm e 10 kg).",
      "Mantenha power banks, notebooks e medicamentos SEMPRE na mochila/cabine.",
      "Para roupas que não amassam na mala, combine com camisetas funcionais de modal (ex.: Insider Tech T-Shirt).",
    ],
    faq: [
      {
        pergunta: "Posso levar a mala de bordo E a mochila Samsonite Ikonn sem pagar extra?",
        resposta: "Na maioria das tarifas nacionais com bagagem de mão incluída, sim: 1 mala de bordo até 10 kg no compartimento superior + 1 item pessoal (mochila) sob o assento à frente — confirme sempre na sua tarifa.",
      },
      {
        pergunta: "Preciso de cadeado TSA em voos dentro do Brasil?",
        resposta: "Não é obrigatório em voos domésticos, mas já deixa sua mala preparada para viagens internacionais sem precisar comprar outra mala.",
      },
    ],
    rankingsRelacionados: [
      "melhores-malas-de-bordo-anac",
      "melhores-mochilas-notebook-e-viagem",
      "melhores-acessorios-essenciais-de-viagem",
    ],
    guiasRelacionados: [],
  },
]

// =============================================================================
// +3 SELEÇÕES POR ORÇAMENTO / PATAMARES (/orcamento/[slug]) — Total: 5
// =============================================================================
export const selecoesOrcamentoExpansao: SelecaoOrcamento[] = [
  {
    slug: "cadeirinhas-inmetro-cinto-isofix-e-360",
    categoriaSlug: "bebes-e-infantil",
    titulo: "Cadeirinhas de Carro Inmetro por Patamar: Cinto, ISOFIX e Giro 360°",
    tituloSeo: "Cadeirinhas Inmetro por Patamar: O que Muda do Cinto ao ISOFIX 360°",
    metaDescription:
      "Entenda o que realmente muda entre cadeirinha de cinto (Burigotto), multigrupos ISOFIX (Cosco) e rotação 360° (Maxi-Cosi) sem preços inventados.",
    resumo:
      "Todas possuem selo Inmetro — veja exatamente onde investir a mais entrega ergonomia e vida útil real.",
    avisoVolatilidade:
      "Não exibimos preços fixos porque ofertas e cores variam diariamente nas lojas. Organizamos por patamar técnico real de fixação, grupos de peso e conveniência diária.",
    status: "publicado",
    publicadoEm: DATA_V2,
    atualizadoEm: DATA_V2,
    introducao: [
      "Na compra da cadeirinha infantil, segurança certificada pelo Inmetro é requisito básico em todos os patamares. O que varia entre os níveis de investimento é quantos anos a cadeira acompanha a criança (25 kg vs. 36 kg), a facilidade do ISOFIX e o conforto de girar a base 360°.",
    ],
    patamares: [
      {
        nivel: "entrada",
        rotulo: "Patamar Essencial (Cinto 3 Pontos · 0 a 25 kg)",
        resumoTecnico: "Instalação universal por cinto de 3 pontos com 4 posições de reclínio.",
        oQueGanhaAoSubir: "Ideal para carros sem ISOFIX com conforto de reclínio consolidado.",
        compromissos: "Vai até 25 kg (exige booster depois) e não tem ancoragem rígida ISOFIX.",
        produtoIds: ["burigotto-matrix-evolution-k"],
      },
      {
        nivel: "intermediario",
        rotulo: "Patamar Multigrupos (ISOFIX · 0 a 36 kg)",
        resumoTecnico: "Acompanha todas as fases até 36 kg com instalação rígida ISOFIX + Top Tether ou cinto.",
        oQueGanhaAoSubir: "Elimina a compra de uma segunda cadeira no futuro e reduz erro de instalação com ISOFIX.",
        compromissos: "Não gira lateralmente para a porta ao colocar o bebê.",
        produtoIds: ["cosco-unique-2-isofix"],
      },
      {
        nivel: "premium",
        rotulo: "Patamar Conforto Máximo (ISOFIX + Giro 360° · 0 a 36 kg)",
        resumoTecnico: "Base giratória 360° com haste frontal e proteção lateral G-CELL.",
        oQueGanhaAoSubir: "Poupa a coluna dos pais todos os dias ao virar a cadeirinha de frente para a porta.",
        compromissos: "Maior peso e exige veículo com ISOFIX + espaço para haste frontal.",
        produtoIds: ["maxi-cosi-spinel-360"],
      },
    ],
    quandoInvestirMais:
      "Vale subir para a Maxi-Cosi Spinel 360° se você coloca e tira o bebê do carro várias vezes por dia em vagas estreitas e possui veículo compatível com ISOFIX.",
    quandoEconomizar:
      "Se o seu carro não tem ISOFIX, a Burigotto Matrix Evolution K entrega reclínio excelente; se tem ISOFIX e quer ótimo equilíbrio até 36 kg sem pagar pelo giro 360°, a Cosco Unique 2 ISOFIX é o ponto doce.",
    faq: [
      {
        pergunta: "Cadeirinha mais cara é automaticamente mais segura?",
        resposta: "Todas precisam passar pela certificação obrigatória do Inmetro. O salto de preço normalmente compra instalação mais à prova de erros (ISOFIX), maior faixa de peso (até 36 kg) e ergonomia diária (giro 360°).",
      },
      {
        pergunta: "Posso usar a Cosco Unique 2 ISOFIX em um carro sem ISOFIX?",
        resposta: "Sim! Ela aceita tanto instalação ISOFIX + Top Tether quanto cinto de 3 pontos convencional.",
      },
    ],
    rankingsRelacionados: ["melhores-cadeirinhas-de-carro-inmetro"],
    guiasRelacionados: [],
  },
  {
    slug: "parafusadeiras-domestica-marcenaria-e-profissional",
    categoriaSlug: "ferramentas",
    titulo: "Parafusadeiras por Patamar Técnico: Doméstica, 12V Pro e 20V Brushless",
    tituloSeo: "Parafusadeiras por Patamar: WAP 12K4 vs. Bosch GSR 120-LI vs. DeWalt 20V",
    metaDescription:
      "Entenda o que muda no torque (17 Nm, 30 Nm e 65 Nm), bateria e motor Brushless antes de decidir quanto investir em uma parafusadeira.",
    resumo:
      "Não pague por 65 Nm se só vai montar móveis — nem compre 17 Nm se pretende furar alvenaria toda semana.",
    avisoVolatilidade:
      "Preços de kits mudam conforme quantidade de baterias (1 ou 2) e maleta. Nossa divisão compara exclusivamente capacidade técnica verificada.",
    status: "publicado",
    publicadoEm: DATA_V2,
    atualizadoEm: DATA_V2,
    introducao: [
      "Ferramentas a bateria variam muito mais em torque real, robustez de mandril e tipo de motor do que na aparência externa. Separar os três patamares técnicos evita gastar de mais ou comprar uma máquina subdimensionada.",
    ],
    patamares: [
      {
        nivel: "entrada",
        rotulo: "Doméstico Pronto (12V · 17 Nm + Impacto Leve)",
        resumoTecnico: "Kit completo com maleta, brocas, bits e impacto eventual para pequenas buchas.",
        oQueGanhaAoSubir: "Resolve reparos ocasionais em apartamento gastando pouco e já com acessórios.",
        compromissos: "Menor torque e autonomia limitada para serviços pesados contínuos.",
        produtoIds: ["wap-bpfi-12k4"],
      },
      {
        nivel: "intermediario",
        rotulo: "Linha Profissional Compacta (12V · 30 Nm)",
        resumoTecnico: "Plataforma profissional Bosch 12V com 2 velocidades mecânicas e proteção ECP.",
        oQueGanhaAoSubir: "Quase o dobro de torque (30 Nm) em corpo leve e ergonômico para móveis e madeira.",
        compromissos: "Sem função impacto (não voltada para alvenaria pesada).",
        produtoIds: ["bosch-gsr-120-li"],
      },
      {
        nivel: "premium",
        rotulo: "Força Profissional (20V Brushless · 65 Nm + Impacto)",
        resumoTecnico: "Motor sem escovas, mandril 13 mm e ecossistema DeWalt 20V MAX.",
        oQueGanhaAoSubir: "Salto definitivo de potência, autonomia e capacidade real em alvenaria e serra-copo.",
        compromissos: "Maior peso na mão e investimento inicial mais alto em baterias 20V.",
        produtoIds: ["dewalt-dcd7781-20v"],
      },
    ],
    quandoInvestirMais:
      "Suba para a DeWalt DCD7781 20V se você fura paredes com frequência, trabalha com madeira maciça ou planeja expandir sua oficina no ecossistema 20V.",
    quandoEconomizar:
      "Para montar um guarda-roupa e pendurar quadros poucas vezes no ano, a WAP BPFI 12K4 resolve com folga; para montagens frequentes sem alvenaria, a Bosch GSR 120-LI é excelente.",
    faq: [
      {
        pergunta: "Qual a diferença prática do motor Brushless?",
        resposta: "Motores Brushless eliminam o atrito das escovas de carvão, esquentando menos, entregando mais torque no mesmo tamanho e estendendo a autonomia da bateria.",
      },
      {
        pergunta: "Preciso comprar kit com 2 baterias?",
        resposta: "Para uso profissional ou reformas demoradas, sim (uma trabalha enquanto a outra carrega). Para uso doméstico esporádico, 1 bateria costuma bastar.",
      },
    ],
    rankingsRelacionados: ["melhores-parafusadeiras-e-furadeiras"],
    guiasRelacionados: ["como-escolher-parafusadeira"],
  },
  {
    slug: "malas-de-bordo-abs-polipropileno-e-policarbonato",
    categoriaSlug: "viagem-e-malas",
    titulo: "Malas de Bordo ANAC por Patamar: ABS vs. Polipropileno vs. Policarbonato",
    tituloSeo: "Malas de Bordo por Material: Swiss Move ABS, Sestini PP e Samsonite Policarbonato",
    metaDescription:
      "Compare os 3 materiais de malas rígidas de bordo (ABS, Polipropileno e Policarbonato) por resistência a impactos, peso e cadeado TSA.",
    resumo:
      "Descubra quando uma mala de ABS atende bem na cabine e quando polipropileno ou policarbonato se pagam.",
    avisoVolatilidade:
      "Preços mudam conforme cor e temporada de viagens. A classificação abaixo reflete exclusivamente o salto estrutural dos materiais.",
    status: "publicado",
    publicadoEm: DATA_V2,
    atualizadoEm: DATA_V2,
    introducao: [
      "Duas malas de bordo podem parecer idênticas na foto, mas reagir de formas opostas ao primeiro impacto no bagageiro ou esteira: o segredo está no polímero do casco (ABS, polipropileno ou policarbonato) e no padrão do cadeado.",
    ],
    patamares: [
      {
        nivel: "entrada",
        rotulo: "Entrada Cabine (ABS Leve)",
        resumoTecnico: "Casco rígido acessível em ABS com 4 rodas 360° e cadeado numérico simples.",
        oQueGanhaAoSubir: "Resolve viagens esporádicas nacionais onde a mala segue com você na cabine.",
        compromissos: "Menor elasticidade contra pancadas fortes se precisar despachar e sem TSA.",
        produtoIds: ["swiss-move-bordo-abs-p"],
      },
      {
        nivel: "intermediario",
        rotulo: "Equilíbrio de Resistência (Polipropileno + TSA)",
        resumoTecnico: "Casco flexível em polipropileno resistente a trincas, rodas duplas e cadeado TSA.",
        oQueGanhaAoSubir: "Absorve impactos com muito mais segurança que ABS e já atende voos internacionais (TSA).",
        compromissos: "Sem expansor de profundidade extra.",
        produtoIds: ["sestini-360-ultra-light-p"],
      },
      {
        nivel: "premium",
        rotulo: "Viajante Frequente (Policarbonato Antirrisco + Expansor)",
        resumoTecnico: "Policarbonato microtexturizado leve, rodas spinner, cadeado TSA e zíper expansor.",
        oQueGanhaAoSubir: "Máxima relação leveza/resistência, textura que disfarça riscos e marca global Samsonite.",
        compromissos: "Lembre de manter o expansor fechado ao embarcar na cabine para respeitar os 25 cm.",
        produtoIds: ["samsonite-fiero-2-bordo"],
      },
    ],
    quandoInvestirMais:
      "Se você voa várias vezes por ano ou faz voos internacionais onde a mala de bordo às vezes é despachada no portão, polipropileno (Sestini) ou policarbonato (Samsonite) evitam prejuízo com casco rachado.",
    quandoEconomizar:
      "Se você faz 1 ou 2 viagens curtas de carro/ônibus ou voos nacionais simples por ano levando sempre na mão, a Swiss Move ABS atende sem gastar muito.",
    faq: [
      {
        pergunta: "Polipropileno ou policarbonato: qual risca menos?",
        resposta: "O policarbonato microtexturizado (como a Samsonite Fiero 2.0) costuma disfarçar arranhões de transporte muito bem, enquanto o polipropileno se destaca pela flexibilidade contra impactos.",
      },
      {
        pergunta: "O que significa padrão ANAC?",
        resposta: "Dimensões máximas de 55 cm de altura × 35 cm de largura × 25 cm de profundidade (incluindo rodinhas e alças) e peso até 10 kg.",
      },
    ],
    rankingsRelacionados: ["melhores-malas-de-bordo-anac"],
    guiasRelacionados: [],
  },
]

// =============================================================================
// +3 ALTERNATIVAS A PRODUTOS POPULARES (/alternativas/[slug]) — Total: 5
// =============================================================================
export const alternativasProdutosExpansao: AlternativasProduto[] = [
  {
    slug: "alternativas-kindle-11-geracao",
    categoriaSlug: "profissional-e-presentes",
    produtoReferenciaId: "kindle-11-geracao-16gb",
    titulo: "Alternativas ao Kindle 11ª Geração: Paperwhite ou Tablet para Ler e Estudar?",
    tituloSeo: "Alternativas ao Kindle 11ª Geração: Paperwhite, Tab S6 Lite e Redmi Pad SE",
    metaDescription:
      "Compare alternativas reais ao Amazon Kindle 11ª Geração: Kindle Paperwhite (IPX8 e luz quente), Galaxy Tab S6 Lite (S Pen) e Redmi Pad SE 11\".",
    resumo:
      "Veja quando vale subir para o Kindle Paperwhite e quando um tablet de 10–11\" atende melhor PDFs técnicos e anotações.",
    status: "publicado",
    publicadoEm: DATA_V2,
    atualizadoEm: DATA_V2,
    introducao: [
      "O Kindle 11ª geração é excelente para livros em texto corrido, mas deixa dúvidas para quem lê PDFs técnicos, quadrinhos coloridos ou precisa de luz quente e proteção à prova d'água. Comparamos três alternativas diretas do catálogo.",
    ],
    oQueManter: [
      "Portabilidade para carregar dezenas de livros e apostilas na mochila.",
      "Conforto visual adequado ao tipo de leitura (E-Ink vs. tela grande baixa luz azul).",
    ],
    oQuePodeAbrirMao: [
      "Peso ultraleve de 158 g (se migrar para um tablet de 10–11\").",
      "Bateria de semanas do E-Ink em troca de cores e escrita à mão em PDF.",
    ],
    alternativas: [
      {
        produtoId: "kindle-paperwhite-16gb",
        perfilAlternativa: "Upgrade E-Ink (Luz Quente + IPX8)",
        oQueIguala: "Tela E-Ink 300 ppi antirreflexo, USB-C, 16 GB e bateria durando semanas.",
        oQueMuda: "Adiciona tela plana maior, luz âmbar ajustável para leitura noturna e proteção à prova d'água IPX8.",
        paraQuemCompensa: "Quem lê muito à noite no quarto escuro ou leva o leitor para piscina e praia.",
      },
      {
        produtoId: "samsung-galaxy-tab-s6-lite-2024",
        perfilAlternativa: "Para PDFs técnicos e anotações com caneta",
        oQueIguala: "Excelente foco em leitura e estudos com alta portabilidade.",
        oQueMuda: "Tela colorida de 10,4\" com caneta S Pen na caixa para grifar e escrever em apostilas PDF.",
        paraQuemCompensa: "Estudantes universitários e concurseiros que precisam anotar em PDFs coloridos.",
      },
      {
        produtoId: "redmi-pad-se-11",
        perfilAlternativa: "Tela grande 11\" colorida (HQ e cursos)",
        oQueIguala: "Ótimo conforto para leitura prolongada com certificação TÜV baixa luz azul.",
        oQueMuda: "Tela 11\" 90 Hz colorida com 4 alto-falantes e 8.000 mAh para vídeo + quadrinhos.",
        paraQuemCompensa: "Quem alterna leitura de HQs/revistas coloridas com videoaulas e séries.",
      },
    ],
    faq: [
      {
        pergunta: "Qual a diferença de cansaço visual entre Kindle e Tablet?",
        resposta: "A tela E-Ink do Kindle reflete a luz ambiente como papel (zero luz emitida direto nos olhos), sendo insuperável para horas seguidas de texto sob sol ou à noite.",
      },
      {
        pergunta: "Consigo ler PDFs de faculdade no Kindle 11ª geração?",
        resposta: "Até abre, mas a tela de 6\" exige zoom constante em PDFs de duas colunas. Para PDFs técnicos, um tablet de 10–11\" é muito mais prático.",
      },
    ],
    rankingsRelacionados: [
      "melhores-equipamentos-profissionais-e-presentes",
      "melhores-tablets-para-estudar",
    ],
    guiasRelacionados: [],
  },
  {
    slug: "alternativas-stanley-quencher",
    categoriaSlug: "alimentos-e-sustentaveis",
    produtoReferenciaId: "stanley-quencher-1-18l",
    titulo: "Alternativas ao Stanley Quencher 1,18L: Garrafas que Não Vazam na Mochila",
    tituloSeo: "Alternativas ao Stanley Quencher: Stanley Classic, Kouda 660ml e Termolar",
    metaDescription:
      "Compare alternativas reais ao Stanley Quencher H2.0: Stanley Classic 950 ml antivazamento, Kouda 660 ml para mochila e Termolar Magic Pump 1L.",
    resumo:
      "O Quencher é ótimo na mesa e no carro, mas não fecha 100% para jogar na mochila — conheça 3 alternativas práticas.",
    status: "publicado",
    publicadoEm: DATA_V2,
    atualizadoEm: DATA_V2,
    introducao: [
      "O Stanley Quencher H2.0 1,18L conquistou espaço pela enorme capacidade com alça, mas sua tampa com canudo não foi desenhada para ir deitada dentro de bolsas. Veja três alternativas conforme o seu uso real.",
    ],
    oQueManter: [
      "Conservação térmica real reduzindo garrafas e copos descartáveis.",
      "Materiais seguros livres de BPA com longa durabilidade.",
    ],
    oQuePodeAbrirMao: [
      "Canudo aberto de acesso rápido na mesa em troca de vedação 100% hermética.",
      "Volume gigante de 1,18 L em troca de peso menor na mochila.",
    ],
    alternativas: [
      {
        produtoId: "stanley-classic-bottle-950ml",
        perfilAlternativa: "Mesma marca, 100% antivazamento (Quente/Frio)",
        oQueIguala: "Aço inox 18/8 com parede dupla a vácuo e garantia vitalícia Stanley.",
        oQueMuda: "Fecha hermeticamente para ir deitada na mochila e mantém café quente ou água gelada por até 24h.",
        paraQuemCompensa: "Quem viaja, faz trilhas ou carrega bebida na mochila sem risco de molhar nada.",
      },
      {
        produtoId: "kouda-garrafa-termica-660ml",
        perfilAlternativa: "Mais leve e compacta para academia/escritório",
        oQueIguala: "Aço inox 18/8 parede dupla livre de BPA que não transpira por fora.",
        oQueMuda: "660 ml bem mais leves com tampa hermética e alça para caber no bolso lateral da mochila.",
        paraQuemCompensa: "Quem achou o Quencher pesado demais para carregar a pé ou na academia.",
      },
      {
        produtoId: "termolar-garrafa-magic-pump-1l",
        perfilAlternativa: "Foco em café quente na mesa de casa",
        oQueIguala: "Capacidade próxima de 1 litro com ótima conservação térmica.",
        oQueMuda: "Ampola de vidro clássica com bomba de pressão superior para servir café com uma mão.",
        paraQuemCompensa: "Quem queria um recipiente térmico para manter café coado quente na mesa do escritório.",
      },
    ],
    faq: [
      {
        pergunta: "O Stanley Quencher vaza se cair de lado no banco do carro?",
        resposta: "Sim, pode respingar pela abertura do canudo. Para levar solto na mochila ou banco, prefira garrafas rosqueáveis herméticas como a Stanley Classic ou a Kouda.",
      },
      {
        pergunta: "A garrafa Kouda mantém água gelada com gelo o dia todo?",
        resposta: "Sim — a parede dupla a vácuo em aço inox 18/8 segura água gelada por muitas horas sem suar por fora.",
      },
    ],
    rankingsRelacionados: [
      "melhores-itens-cafe-termicos-e-sustentaveis",
      "melhores-garrafas-termicas-e-marmitas-inox",
    ],
    guiasRelacionados: [],
  },
  {
    slug: "alternativas-olympikus-corre-3",
    categoriaSlug: "esporte-e-corrida",
    produtoReferenciaId: "olympikus-corre-3",
    titulo: "Alternativas ao Olympikus Corre 3: Mais Amortecimento, Placa ou Uso Casual",
    tituloSeo: "Alternativas ao Olympikus Corre 3: ASICS Nimbus 26, Corre Grafeno 2 e Mais",
    metaDescription:
      "Veja alternativas ao Olympikus Corre 3 dependendo do seu objetivo: ASICS Gel-Nimbus 26 (máximo conforto), Corre Grafeno 2 (placa) ou uso casual.",
    resumo:
      "Saiba exatamente o que muda ao migrar do Corre 3 para máximo amortecimento ou para a placa propulsora.",
    status: "publicado",
    publicadoEm: DATA_V2,
    atualizadoEm: DATA_V2,
    introducao: [
      "O Olympikus Corre 3 é um dos queridinhos da corrida brasileira pela leveza (~210 g), mas nem todo corredor busca a mesma batida: alguns querem proteção maximalista contra impacto e outros querem resposta de placa para baixar tempo em prova.",
    ],
    oQueManter: [
      "Drop equilibrado de 8 mm em todos os modelos de corrida desta página.",
      "Solado em borracha resistente preparada para asfalto brasileiro.",
    ],
    oQuePodeAbrirMao: [
      "Peso ultraleve de 210 g ao buscar espuma maximalista.",
      "Suavidade sem placa ao evoluir para tênis de prova com grafeno.",
    ],
    alternativas: [
      {
        produtoId: "asics-gel-nimbus-26",
        perfilAlternativa: "Máximo amortecimento e conforto articular",
        oQueIguala: "Drop de 8 mm sem placa rígida, excelente para treinos diários.",
        oQueMuda: "Entressola bem mais alta e macia (FF Blast+ Eco + PureGEL), pesando ~304 g.",
        paraQuemCompensa: "Quem prioriza conforto absoluto em caminhadas, rodagens longas ou recuperação.",
      },
      {
        produtoId: "olympikus-corre-grafeno-2",
        perfilAlternativa: "Salto para provas com placa de grafeno",
        oQueIguala: "Peso próximo (~215 g), drop de 8 mm e DNA nacional da linha Corre.",
        oQueMuda: "Adiciona placa propulsora de grafeno 1,8 mm e solado em parceria com a Michelin.",
        paraQuemCompensa: "Corredores já adaptados buscando mais retorno em treinos de ritmo e provas.",
      },
      {
        produtoId: "adidas-grand-court-base-2",
        perfilAlternativa: "Se o uso real for apenas casual urbano",
        oQueIguala: "Conforto para rotina fora das pistas com visual limpo.",
        oQueMuda: "Cabedal liso fácil de limpar e solado cupsole voltado para trabalho/passeio (não para correr).",
        paraQuemCompensa: "Quem percebeu que precisa na verdade de um tênis versátil para trabalhar e sair.",
      },
    ],
    faq: [
      {
        pergunta: "Vale ter o Corre 3 e o Corre Grafeno 2 ao mesmo tempo?",
        resposta: "Para quem corre 4+ vezes por semana, é uma dupla excelente: Corre 3 nos treinos leves/diários e Grafeno 2 nos treinos de velocidade e provas.",
      },
      {
        pergunta: "O Gel-Nimbus 26 esquenta mais que o Corre 3?",
        resposta: "O cabedal mais acolchoado do Nimbus 26 abraça mais o pé, enquanto a tela Oxitec do Corre 3 prioriza máxima ventilação.",
      },
    ],
    rankingsRelacionados: ["melhores-tenis-de-corrida", "melhores-tenis-casuais-para-dia-a-dia"],
    guiasRelacionados: [],
  },
]

// =============================================================================
// +3 ANÁLISES INDIVIDUAIS TÉCNICAS (/analises/[slug]) — Total: 5
// =============================================================================
export const analisesIndividuaisExpansao: AnaliseIndividual[] = [
  {
    slug: "bosch-gsr-120-li-ficha-tecnica",
    categoriaSlug: "ferramentas",
    produtoId: "bosch-gsr-120-li",
    titulo: "Bosch GSR 120-LI 12V Vale a Pena? Análise Técnica pela Ficha Oficial",
    tituloSeo: "Análise Técnica: Parafusadeira Bosch GSR 120-LI 12V (30 Nm)",
    metaDescription:
      "Análise técnica honesta da Bosch GSR 120-LI 12V: torque de 30 Nm, 2 velocidades, proteção ECP, quando ela brilha e o limite real em alvenaria.",
    resumo:
      "Tudo o que a ficha técnica oficial da linha azul Bosch 12V entrega — e por que ela não substitui uma furadeira de impacto em concreto.",
    notaMetodologia: NOTA_METODOLOGIA_ANALISE,
    vereditoResumo:
      "Uma das parafusadeiras 12V mais equilibradas do Brasil para móveis, marcenaria leve e reparos em madeira/metal; apenas lembre que ela não possui função impacto para concreto.",
    status: "publicado",
    publicadoEm: DATA_V2,
    atualizadoEm: DATA_V2,
    introducao: [
      "A Bosch GSR 120-LI é uma das ferramentas mais vendidas da linha profissional azul 12V no Brasil. Antes de clicar em comprar, vale entender exatamente onde os 30 Nm e a ausência de impacto fazem dela uma escolha brilhante — ou o modelo errado.",
    ],
    analiseTecnica: [
      {
        topico: "Torque real de 30 Nm + 20+1 embreagens",
        detalhe:
          "Entrega 30 Nm em torque duro (14 Nm macio) com duas marchas mecânicas: velocidade 1 para parafusar com controle sem espanar MDF e velocidade 2 para furar madeira e metal com agilidade.",
      },
      {
        topico: "Ergonomia 12V e sistema ECP de bateria",
        detalhe:
          "O formato compacto 12V permite trabalhar dentro de armários, gavetas e nichos estreitos sem cansar o pulso, com proteção eletrônica ECP contra sobrecarga e superaquecimento da célula de lítio.",
      },
      {
        topico: "Sem função impacto (diferença para GSB)",
        detalhe:
          "Na nomenclatura da Bosch, GSR significa parafusadeira/furadeira SEM impacto (foco em madeira/metal), enquanto GSB adiciona impacto para alvenaria. Se você quer furar paredes frequentemente, avalie uma ferramenta com impacto.",
      },
    ],
    fazSentidoPara: [
      "Montadores de móveis, marceneiros hobbistas e quem faz reparos frequentes em casa.",
      "Quem valoriza peso reduzido, mandril aperto rápido 10 mm e ecossistema Bosch 12V.",
    ],
    naoFazSentidoPara: [
      "Quem precisa furar paredes de concreto/alvenaria toda semana (prefira DeWalt DCD7781 20V ou versão GSB).",
      "Serviços industriais pesados com serra-copo grande que exigem mandril 13 mm.",
    ],
    pontosAtencaoCompra: [
      "Confira atentamente se o anúncio inclui 1 ou 2 baterias 12V, carregador bivolt e maleta.",
      "Guarde a nota fiscal para aproveitar a garantia oficial Bosch Ferramentas no Brasil.",
    ],
    concorrentesIds: ["wap-bpfi-12k4", "dewalt-dcd7781-20v"],
    faq: [
      {
        pergunta: "A bateria da Bosch GSR 120-LI serve em outras ferramentas Bosch 12V?",
        resposta: "Sim! Ela faz parte da plataforma intercambiável Bosch Professional 12V.",
      },
      {
        pergunta: "Qual o diâmetro máximo de broca que cabe na GSR 120-LI?",
        resposta: "O mandril de aperto rápido aceita hastes de até 10 mm (3/8\").",
      },
    ],
    rankingsRelacionados: ["melhores-parafusadeiras-e-furadeiras"],
    guiasRelacionados: ["como-escolher-parafusadeira"],
  },
  {
    slug: "elements-astra-pro-ficha-tecnica",
    categoriaSlug: "escritorio",
    produtoId: "elements-astra-pro",
    titulo: "Elements Astra Pro Vale a Pena? Análise Técnica pela Ficha Oficial",
    tituloSeo: "Análise Técnica: Cadeira Ergonômica Elements Astra Pro (NR-17)",
    metaDescription:
      "Análise técnica objetiva da cadeira Elements Astra Pro: tela mesh, braços 3D, apoio de cabeça, carga de 140 kg e comparação com Flexform e DT3.",
    resumo:
      "Veja o que a ficha técnica da Elements Astra Pro entrega para jornadas de 8 horas e o que conferir antes de montar.",
    notaMetodologia: NOTA_METODOLOGIA_ANALISE,
    vereditoResumo:
      "Combinação muito completa de tela mesh respirável, apoio cervical, braços 3D e suporte de até 140 kg para home office prolongado no clima brasileiro.",
    status: "publicado",
    publicadoEm: DATA_V2,
    atualizadoEm: DATA_V2,
    introducao: [
      "A Elements Astra Pro ganhou enorme popularidade entre profissionais remotos e desenvolvedores por entregar ajustes 3D, encosto de cabeça e tela mesh respirável com capacidade de até 140 kg.",
    ],
    analiseTecnica: [
      {
        topico: "Ventilação em tela mesh + postura NR-17",
        detalhe:
          "O encosto em tela mesh reduz drasticamente o suor nas costas em comparação com cadeiras gamer de courino fechado, mantendo alinhamento lombar compatível com a norma NR-17.",
      },
      {
        topico: "Braços 3D e apoio cervical ajustável",
        detalhe:
          "Os braços 3D permitem nivelar altura, profundidade e ângulo com o tampo da escrivaninha, evitando tensão nos trapézios durante longas horas de digitação.",
      },
      {
        topico: "Estrutura para até 140 kg",
        detalhe:
          "A margem estrutural declarada de 140 kg oferece boa folga de estabilidade para diferentes biótipos em uso diário intenso.",
      },
    ],
    fazSentidoPara: [
      "Quem trabalha ou estuda 6 a 10 horas por dia no computador em clima quente.",
      "Quem faz questão de apoio de cabeça e braços 3D no mesmo projeto.",
    ],
    naoFazSentidoPara: [
      "Quem prefere assento integralmente em tela mesh (para isso veja a DT3 Moira).",
      "Quem busca um modelo corporativo ultracompacto sem encosto de cabeça (Flexform Uni Pro).",
    ],
    pontosAtencaoCompra: [
      "Meça a altura livre sob sua escrivaninha para garantir que os braços 3D entrem confortavelmente.",
      "Reserve cerca de 30 minutos para montagem seguindo a ordem de parafusos do manual.",
    ],
    concorrentesIds: ["flexform-uni-pro", "dt3-moira"],
    faq: [
      {
        pergunta: "A Elements Astra Pro chega montada?",
        resposta: "Não — ela vem desmontada em caixa com chave e manual ilustrando o passo a passo.",
      },
      {
        pergunta: "Qual a diferença dela para a Flexform Uni Pro?",
        resposta: "A Astra Pro adiciona encosto de cabeça ajustável e braços 3D; a Flexform Uni Pro foca no padrão corporativo ABNT sem encosto de cabeça e com braços 1D.",
      },
    ],
    rankingsRelacionados: ["melhores-cadeiras-ergonomicas-home-office"],
    guiasRelacionados: ["como-escolher-cadeira-ergonomica"],
  },
  {
    slug: "samsung-du7700-50-ficha-tecnica",
    categoriaSlug: "tecnologia",
    produtoId: "samsung-crystal-uhd-du7700-50",
    titulo: "Smart TV Samsung 50\" DU7700 Vale a Pena? Análise pela Ficha Oficial",
    tituloSeo: "Análise Técnica: Smart TV Samsung 50\" Crystal UHD 4K DU7700",
    metaDescription:
      "Análise técnica oficial da Samsung 50DU7700: processador Crystal 4K, sistema Tizen, Gaming Hub, controle SolarCell, 3× HDMI e limites de 60 Hz.",
    resumo:
      "Os pontos fortes do Tizen e controle SolarCell — e quando vale olhar LG UT8050 ou TCL P755 com Dolby Vision.",
    notaMetodologia: NOTA_METODOLOGIA_ANALISE,
    vereditoResumo:
      "Escolha extremamente sólida para salas médias que valorizam sistema fluido, Gaming Hub e praticidade no controle SolarCell sem pilhas — ciente de que o painel é 60 Hz sem Dolby Vision.",
    status: "publicado",
    publicadoEm: DATA_V2,
    atualizadoEm: DATA_V2,
    introducao: [
      "A linha Crystal UHD da Samsung domina as buscas de TVs 4K de 50 polegadas no Brasil. Analisamos objetivamente a ficha da 50DU7700 para mostrar o que ela entrega e onde as concorrentes se diferenciam.",
    ],
    analiseTecnica: [
      {
        topico: "Painel 50\" 4K UHD 60 Hz + Crystal 4K",
        detalhe:
          "Entrega definição 4K nativa com bom processamento de upscaling para canais abertos e streaming em Full HD, operando em taxa padrão de 60 Hz.",
      },
      {
        topico: "Sistema Tizen, Gaming Hub e controle SolarCell",
        detalhe:
          "O Tizen traz todos os principais apps brasileiros, integração SmartThings, acesso ao Xbox Cloud Gaming via Gaming Hub e controle recarregável por luz dispensando pilhas AAA.",
      },
      {
        topico: "Conexões e formatos HDR",
        detalhe:
          "Traz 3 portas HDMI, Wi-Fi 5 e Bluetooth. Como padrão da Samsung, adota HDR10+ em vez de Dolby Vision (presente na TCL P755).",
      },
    ],
    fazSentidoPara: [
      "Salas de estar com 1,8 m a 2,6 m de distância para filmes, esportes e streaming.",
      "Quem busca controle remoto sem pilhas e interface rápida já familiar.",
    ],
    naoFazSentidoPara: [
      "Jogadores competitivos exigindo painel 120 Hz com VRR avançado.",
      "Quem faz questão absoluta de Dolby Vision e Google TV (nesse caso veja a TCL 50P755).",
    ],
    pontosAtencaoCompra: [
      "Confira a largura do seu rack para acomodar os pés laterais (ou planeje suporte de parede VESA).",
      "Ligue sempre em filtro de linha DPS (como iCLAMPER) para proteger a placa contra raios.",
    ],
    concorrentesIds: ["lg-ut8050-4k-50", "tcl-p755-4k-50"],
    faq: [
      {
        pergunta: "A Samsung DU7700 tem entrada de fone de ouvido P2?",
        resposta: "Não — fones sem fio conectam via Bluetooth integrado na TV.",
      },
      {
        pergunta: "Consigo jogar sem console na DU7700?",
        resposta: "Sim! Pelo Samsung Gaming Hub é possível conectar um controle Bluetooth (como Xbox Wireless) e jogar na nuvem assinando serviços compatíveis.",
      },
    ],
    rankingsRelacionados: ["melhores-smart-tvs-4k-custo-beneficio"],
    guiasRelacionados: ["como-escolher-smart-tv-4k"],
  },
]

// =============================================================================
// +3 SELEÇÕES EDITORIAIS / KITS TEMÁTICOS (/selecoes/[slug]) — Total: 6
// =============================================================================
export const selecoesEditoriaisExpansao: SelecaoEditorial[] = [
  {
    slug: "kit-seguranca-e-casa-inteligente-sem-mensalidade",
    titulo: "Kit Casa Inteligente e Segurança Residencial Sem Mensalidade Obrigatória",
    tituloSeo: "Kit Segurança Residencial Wi-Fi: Câmeras microSD, Fechadura e Alexa",
    metaDescription:
      "Monte um kit de segurança e automação no Brasil usando câmeras Wi-Fi com cartão microSD, fechadura digital Intelbras e tomadas/lâmpadas smart.",
    resumo:
      "Câmeras internas e externas com gravação local, fechadura sem chave e automação de luzes funcionando direto no Wi-Fi.",
    sazonalidade: "Seleção Permanente · Casa Conectada",
    validadeEditorial: "2027-12-31",
    proximaRevisao: "2027-06-01",
    status: "publicado",
    publicadoEm: DATA_V2,
    atualizadoEm: DATA_V2,
    introducao: [
      "Proteger e automatizar sua casa não precisa custar mensalidades eternas: escolhendo câmeras com gravação em microSD, fechadura a pilhas AA e dispositivos Wi-Fi certificados Anatel, você mantém controle total pelo celular.",
    ],
    grupos: [
      {
        id: "monitoramento-interno-e-externo",
        titulo: "01 · Monitoramento por vídeo (sem plano obrigatório)",
        descricao:
          "Combine câmera interna 360° na sala com câmera externa IP67 resistente à chuva no portão ou garagem.",
        produtoIds: ["intelbras-im3-c", "tp-link-tapo-c200", "intelbras-im5-sc"],
      },
      {
        id: "acesso-e-automacao-por-voz",
        titulo: "02 · Entrada sem chaves e simulação de presença",
        descricao:
          "Fechadura digital na porta principal aliada à Alexa, tomada 16 A e lâmpada agendada para acender ao anoitecer.",
        produtoIds: [
          "intelbras-fr-101",
          "echo-dot-5-geracao",
          "positivo-smart-plug-wifi-16a",
          "intelbras-ews-410-lampada-smart",
        ],
      },
    ],
    checklistCompra: [
      "Adquira cartões microSD originais linha High Endurance para as câmeras gravarem continuamente.",
      "Confirme sinal Wi-Fi 2,4 GHz estável nos pontos externos de instalação.",
      "Verifique a espessura da porta (25 a 50 mm) antes de escolher a fechadura digital.",
    ],
    faq: [
      {
        pergunta: "Se acabar a energia da casa, a fechadura Intelbras FR 101 abre ou trava?",
        resposta: "Ela funciona com 4 pilhas AA independentes da rede elétrica, mantendo o acesso 100% normal mesmo no escuro.",
      },
      {
        pergunta: "Posso simular presença acendendo luzes quando viajo?",
        resposta: "Sim! Pelo app da lâmpada Intelbras EWS 410 ou rotinas na Alexa você agenda horários automáticos todos os dias.",
      },
    ],
    rankingsRelacionados: [
      "melhores-cameras-wifi-seguranca",
      "melhores-fechaduras-digitais-residenciais",
      "melhores-dispositivos-alexa-e-tomadas-smart",
    ],
    guiasRelacionados: [],
  },
  {
    slug: "kit-enxoval-completo-para-caes-e-gatos",
    titulo: "Kit Enxoval Completo para Quem Vai Adotar Cão ou Gato",
    tituloSeo: "Kit Adoção Pet: Hidratação, Higiene, Transporte e Conforto",
    metaDescription:
      "Checklist curado com itens essenciais reais para receber seu cachorro ou gato em casa: fonte de água, inox, higiene, passeio e transporte.",
    resumo:
      "Os itens certos desde o primeiro dia para garantir hidratação, higiene fácil e transporte seguro ao veterinário.",
    sazonalidade: "Seleção Permanente · Boas-Vindas Pet",
    validadeEditorial: "2027-12-31",
    proximaRevisao: "2027-06-01",
    status: "publicado",
    publicadoEm: DATA_V2,
    atualizadoEm: DATA_V2,
    introducao: [
      "Receber um novo pet em casa gera muita empolgação — e compras por impulso de acessórios que logo estragam. Reunimos itens higiênicos, laváveis e seguros divididos por função prática.",
    ],
    grupos: [
      {
        id: "alimentacao-e-hidratacao",
        titulo: "01 · Hidratação contínua e comedouro higiênico",
        descricao:
          "Água corrente estimula o consumo hídrico e tigelas de aço inox evitam bactérias e odores.",
        produtoIds: [
          "furacao-pet-bebedouro-fonte",
          "chalesco-comedouro-duplo-inox",
        ],
      },
      {
        id: "higiene-e-pelagem",
        titulo: "02 · Higiene diária e menos pelos pela casa",
        descricao:
          "Tapete absorvente para cães, areia sem perfume para gatos e escova autolimpante de 1 clique.",
        produtoIds: [
          "super-secao-tapete-higienico-30un",
          "pipicat-classic-areia-12kg",
          "chalesco-rasqueadeira-autolimpante",
        ],
      },
      {
        id: "conforto-passeio-e-transporte",
        titulo: "03 · Descanso lavável, passeio e veterinário",
        descricao:
          "Caixa rígida segura para idas ao vet, cama com zíper lavável, peitoral respirável e arranhador.",
        produtoIds: [
          "furacao-pet-caixa-transporte-n3",
          "pickorruchos-cama-impermeavel-g",
          "zeedog-peitoral-mesh-plus",
          "furacao-pet-arranhador-rampa-gatos",
        ],
      },
    ],
    checklistCompra: [
      "Meça o porte do pet antes de escolher o tamanho do peitoral, da caminha e da caixa de transporte.",
      "Em apartamentos com gatos, instale telas de proteção nas janelas antes da chegada do animal.",
      "Consulte sempre um médico-veterinário sobre vacinação e dieta adequada à fase do pet.",
    ],
    faq: [
      {
        pergunta: "Gato precisa mesmo de fonte de água corrente?",
        resposta: "Gatos naturalmente bebem pouca água parada; fontes com filtro costumam aumentar bastante a ingestão diária e ajudar na prevenção de problemas urinários.",
      },
      {
        pergunta: "Posso usar a caixa de transporte desde filhote?",
        resposta: "Sim! Deixar a caixa aberta com uma mantinha em casa ajuda o animal a associá-la a um lugar seguro, reduzindo estresse nas consultas.",
      },
    ],
    rankingsRelacionados: [
      "melhores-acessorios-para-pets",
      "melhores-itens-higiene-e-tapetes-pet",
      "melhores-camas-e-passeio-para-pets",
    ],
    guiasRelacionados: [],
  },
  {
    slug: "kit-pequeno-negocio-escritorio-e-pdv",
    titulo: "Kit Produtividade para Escritório, Comércio Local e Delivery",
    tituloSeo: "Kit Escritório e Comércio: Brother Laser, Elgin i9, Nobreak e DPS",
    metaDescription:
      "Equipamentos confiáveis para abrir ou organizar seu escritório ou balcão: multifuncional laser Brother, térmica Elgin i9, nobreak 600VA e proteção DPS.",
    resumo:
      "Impressão que não entope, emissão rápida de pedidos em 80 mm e proteção elétrica contra quedas de luz no caixa.",
    sazonalidade: "Seleção Permanente · Negócios & Escritório",
    validadeEditorial: "2027-12-31",
    proximaRevisao: "2027-06-01",
    status: "publicado",
    publicadoEm: DATA_V2,
    atualizadoEm: DATA_V2,
    introducao: [
      "Em um escritório pequeno ou balcão de atendimento, equipamento parado significa fila e prejuízo. Esta seleção foca em equipamentos de manutenção simples, alto ciclo de trabalho e proteção contra picos elétricos.",
    ],
    grupos: [
      {
        id: "impressao-e-atendimento",
        titulo: "01 · Impressão sem entupimento e balcão ágil",
        descricao:
          "Multifuncional laser duplex para contratos/notas A4 e impressora térmica 80 mm com guilhotina para pedidos e cupons.",
        produtoIds: ["brother-dcp-l2540dw", "elgin-i9-impressora-termica"],
      },
      {
        id: "energia-e-continuidade",
        titulo: "02 · Energia protegida para o caixa e internet não caírem",
        descricao:
          "Nobreak 600 VA para segurar roteador/PDV em piscadas e filtro DPS 8 tomadas para o restante da bancada.",
        produtoIds: [
          "intelbras-attive-600va-nobreak",
          "apc-bz600-br-nobreak",
          "iclamper-energia-8-tomadas",
        ],
      },
    ],
    checklistCompra: [
      "Atenção máxima: NUNCA conecte a impressora laser Brother DCP-L2540DW no nobreak de 600 VA (ligue em tomada dedicada compatível com 127V).",
      "Confirme se o seu sistema de PDV/delivery exige Elgin i9 apenas USB ou versão com porta Ethernet.",
      "Mantenha bobinas térmicas 80 mm e toner reserva em estoque para evitar paradas no pico.",
    ],
    faq: [
      {
        pergunta: "Por que a impressora laser Brother é melhor para contratos que jato de tinta?",
        resposta: "O toner em pó não resseca mesmo se ficar dias sem imprimir, entrega texto nítido resistente à água e agiliza documentos frente e verso automaticamente.",
      },
      {
        pergunta: "O nobreak 600 VA aguenta a Elgin i9 e o roteador juntos?",
        resposta: "Sim, tanto roteadores quanto impressoras térmicas de 80 mm têm consumo bem abaixo de 300 W, operando tranquilamente em um nobreak de 600 VA.",
      },
    ],
    rankingsRelacionados: [
      "melhores-equipamentos-profissionais-e-presentes",
      "melhores-nobreaks-e-protecao-eletrica",
    ],
    guiasRelacionados: [],
  },
]
