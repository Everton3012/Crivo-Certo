import type { Comparativo } from "@/lib/validators/catalogo"

const DATA_CURADORIA = "2026-12-24"

export const comparativos: Comparativo[] = [
  {
    slug: "air-fryer-digital-ou-analogica",
    categoriaSlug: "casa-e-cozinha",
    titulo: "Air Fryer Digital ou Analógica: Qual Vale Mais a Pena?",
    tituloSeo: "Air Fryer Digital ou Analógica: Diferenças e Escolha",
    metaDescription:
      "Compare air fryer digital touch vs. analógica (mecânica): precisão de tempo, facilidade de uso, limpeza, durabilidade e custo.",
    resumo:
      "Entenda as vantagens práticas de cada tipo de painel antes de escolher sua fritadeira sem óleo.",
    status: "publicado",
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    opcaoANome: "Air Fryer Digital",
    opcaoBNome: "Air Fryer Analógica (Mecânica)",
    introducao: [
      "Uma dúvida muito comum ao pesquisar uma air fryer é se o painel digital realmente prepara alimentos melhor do que o painel analógico com botões giratórios. Na prática, o sistema interno de aquecimento e circulação de ar funciona de maneira semelhante — o que muda é a experiência de controle.",
    ],
    tabela: [
      {
        criterio: "Ajuste de tempo e temperatura",
        opcaoA: "Preciso (grau a grau / minuto a minuto em visor)",
        opcaoB: "Aproximado por marcações no botão giratório",
      },
      {
        criterio: "Receitas pré-programadas",
        opcaoA: "Sim (ícones touch com atalhos)",
        opcaoB: "Não (apenas tabelas impressas no corpo ou manual)",
      },
      {
        criterio: "Simplicidade de operação",
        opcaoA: "Exige alguns toques no menu",
        opcaoB: "Direta: gire temperatura e timer e pronto",
      },
      {
        criterio: "Higienização frontal",
        opcaoA: "Superfície plana fácil de passar pano",
        opcaoB: "Reentrâncias ao redor dos botões giratórios",
      },
      {
        criterio: "Custo típico",
        opcaoA: "Geralmente mais cara no mesmo volume",
        opcaoB: "Costuma oferecer menor preço de entrada",
      },
      {
        criterio: "Manutenção de painel",
        opcaoA: "Placa eletrônica sensível a umidade/picos de energia",
        opcaoB: "Mecânica simples com menor complexidade eletrônica",
      },
    ],
    prosOpcaoA: [
      "Visual moderno e frente lisa fácil de limpar",
      "Precisão exata no timer para receitas delicadas",
      "Atalhos úteis para preparos frequentes",
    ],
    prosOpcaoB: [
      "Geralmente mais econômica na compra inicial",
      "Muito intuitiva para quem prefere zero menus",
      "Simplicidade construtiva no painel de comandos",
    ],
    quandoEscolherA:
      "Escolha a air fryer digital se você valoriza precisão no timer, estética minimalista em superfície touch e costuma repetir receitas que se beneficiam de predefinições.",
    quandoEscolherB:
      "Escolha a air fryer analógica se quer praticidade imediata ao girar dois botões, ótimo custo-benefício e não sente necessidade de visor digital.",
    veredito:
      "Nenhuma das duas garante comida automaticamente mais crocante só pelo tipo de painel — capacidade útil, formato do cesto e potência pesam mais no resultado final. A escolha entre digital e analógica é principalmente de ergonomia, estética e orçamento.",
    faq: [
      {
        pergunta: "Air fryer digital consome mais energia que a analógica?",
        resposta:
          "Não de forma relevante. O consumo depende da potência da resistência (watts) e do tempo de funcionamento, não do display digital.",
      },
      {
        pergunta: "O painel touch estraga rápido com vapor?",
        resposta:
          "Modelos de marcas consolidadas são projetados para o uso normal na cozinha. Evite apenas jogar água diretamente no painel ao limpar — use sempre pano macio levemente umedecido.",
      },
    ],
    rankingsRelacionados: ["melhores-air-fryers"],
    guiasRelacionados: ["como-escolher-air-fryer"],
  },

  {
    slug: "fone-intra-auricular-ou-over-ear",
    categoriaSlug: "tecnologia",
    titulo: "Fone Intra-Auricular (TWS) ou Over-Ear: Qual Escolher?",
    tituloSeo: "Fone TWS Intra-Auricular ou Over-Ear: Comparativo",
    metaDescription:
      "Compare fones intra-auriculares TWS e headphones over-ear em conforto, bateria, portabilidade, cancelamento de ruído e uso na academia.",
    resumo:
      "Veja qual formato de fone Bluetooth combina melhor com sua rotina de estudo, viagens ou exercícios.",
    status: "publicado",
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    opcaoANome: "Intra-Auricular (TWS)",
    opcaoBNome: "Headphone Over-Ear",
    introducao: [
      "Tanto fones TWS compactos quanto headphones over-ear evoluíram muito em autonomia e cancelamento de ruído (ANC). Porém, por questões físicas, cada formato se destaca em cenários diferentes.",
    ],
    tabela: [
      {
        criterio: "Portabilidade",
        opcaoA: "Cabe facilmente no bolso com o estojo",
        opcaoB: "Exige mochila ou estojo maior",
      },
      {
        criterio: "Autonomia por carga",
        opcaoA: "Tipicamente 5h a 8h (+ cargas no estojo)",
        opcaoB: "Tipicamente 35h a 60h contínuas",
      },
      {
        criterio: "Conforto em dias quentes / treino",
        opcaoA: "Excelente; não cobre a orelha inteira",
        opcaoB: "Pode esquentar e acumular suor nas almofadas",
      },
      {
        criterio: "Isolamento passivo natural",
        opcaoA: "Bom com borrachinha bem vedada",
        opcaoB: "Alto graças às conchas circumaurais",
      },
      {
        criterio: "Conforto para quem usa óculos",
        opcaoA: "Não pressiona as hastes dos óculos",
        opcaoB: "Pode pressionar dependendo da espuma e arco",
      },
    ],
    prosOpcaoA: [
      "Extremamente discreto e portátil para uso diário",
      "Mais estável e fresco para caminhadas e academia",
      "Não interfere com hastes de óculos",
    ],
    prosOpcaoB: [
      "Bateria muito mais longa sem depender de estojo",
      "Conforto acústico amplo para longas jornadas no PC",
      "Cancelamento de ruído normalmente mais envolvente em viagens",
    ],
    quandoEscolherA:
      "Prefira TWS se você quer um único fone para bolso, academia, ônibus e ligações rápidas ao longo do dia.",
    quandoEscolherB:
      "Prefira Over-Ear se seu foco principal é trabalhar, estudar em casa ou viajar por várias horas priorizando bateria longa e imersão.",
    veredito:
      "Quem busca máxima versatilidade fora de casa tende a aproveitar melhor um TWS. Para longas sessões sentado na mesa ou voos extensos, o Over-Ear oferece conforto sonoro e bateria muito difíceis de igualar no formato minúsculo.",
    faq: [
      {
        pergunta: "Qual dura mais anos: TWS ou Over-Ear?",
        resposta:
          "Como a bateria de cada fone TWS é minúscula, ela tende a perder capacidade antes das baterias maiores de um Over-Ear. Em contrapartida, almofadas de Over-Ear podem precisar de troca por desgaste após alguns anos.",
      },
      {
        pergunta: "Posso usar TWS com borracha se o canal auditivo for sensível?",
        resposta:
          "Algumas pessoas sentem incômodo com vedação intra-auricular prolongada. Nesses casos, fones on-ear leves ou over-ear costumam ser mais confortáveis.",
      },
    ],
    rankingsRelacionados: ["melhores-fones-bluetooth", "melhor-headset-custo-beneficio"],
    guiasRelacionados: ["como-escolher-fone-bluetooth"],
  },

  {
    slug: "teclado-mecanico-ou-membrana",
    categoriaSlug: "teclados",
    titulo: "Teclado Mecânico ou Membrana: Qual Faz Mais Sentido para Você?",
    tituloSeo: "Teclado Mecânico ou Membrana: Diferenças Reais",
    metaDescription:
      "Compare teclados mecânicos e de membrana em durabilidade, ruído, resposta tátil, manutenção e uso para jogos e trabalho.",
    resumo:
      "Análise direta para decidir se vale migrar para um teclado mecânico ou manter um modelo de membrana silencioso.",
    status: "publicado",
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    opcaoANome: "Teclado Mecânico",
    opcaoBNome: "Teclado de Membrana",
    introducao: [
      "Teclados mecânicos ganharam popularidade entre gamers e programadores, mas nem todo usuário precisa ou gosta do nível de ruído e altura das teclas. Entender as diferenças ajuda a fazer um investimento coerente com o seu ambiente.",
    ],
    tabela: [
      {
        criterio: "Mecanismo interno",
        opcaoA: "Switch individual dedicado em cada tecla",
        opcaoB: "Cúpulas de borracha sobre camada condutora",
      },
      {
        criterio: "Sensação de digitação",
        opcaoA: "Variável (linear, tátil ou clique) e mais firme",
        opcaoB: "Macia e geralmente mais baixa",
      },
      {
        criterio: "Nível de ruído",
        opcaoA: "Médio a alto (switches Blue são bem barulhentos)",
        opcaoB: "Silencioso na maioria dos modelos",
      },
      {
        criterio: "Manutenção / Reparo",
        opcaoA: "Troca individual de keycaps e switches (em modelos hot-swap)",
        opcaoB: "Normalmente exige troca completa se falhar",
      },
      {
        criterio: "Anti-ghosting",
        opcaoA: "Comum em 100% das teclas (N-Key Rollover)",
        opcaoB: "Frequentemente limitado a poucas teclas simultâneas",
      },
    ],
    prosOpcaoA: [
      "Resposta precisa e consistente em todas as teclas",
      "Personalização de switches, keycaps e layouts compactos (TKL/60%)",
      "Fácil manutenção em modelos com hot-swap",
    ],
    prosOpcaoB: [
      "Normalmente muito silencioso para escritórios e quartos compartilhados",
      "Menor preço de entrada e perfil mais baixo",
      "Leve e simples para transporte ocasional",
    ],
    quandoEscolherA:
      "Escolha mecânico se você joga com frequência, digita muito e valoriza resposta tátil precisa, anti-ghosting completo e formatos compactos.",
    quandoEscolherB:
      "Escolha membrana se o silêncio absoluto for prioridade, se você prefere teclas bem baixas (parecidas com notebook) ou quer gastar o mínimo possível.",
    veredito:
      "Um bom teclado mecânico com switch linear (Red) ou tátil silencioso (Brown) oferece experiência superior e maior durabilidade para quem passa horas no computador. Ainda assim, em ambientes que exigem silêncio total e orçamento restrito, um membrana de marca confiável continua sendo uma escolha totalmente válida.",
    faq: [
      {
        pergunta: "Teclado mecânico melhora desempenho em jogos?",
        resposta:
          "Ele não substitui habilidade, mas o anti-ghosting completo e a atuação consistente reduzem falhas ao pressionar várias teclas simultâneas em jogos rápidos.",
      },
      {
        pergunta: "Qual switch mecânico é mais silencioso?",
        resposta:
          "Switches lineares (como Red) e alguns táteis amortecidos são os mais discretos. Evite switches Blue caso divida o ambiente ou faça muitas chamadas de voz.",
      },
    ],
    rankingsRelacionados: ["melhor-teclado-ate-200", "melhor-mouse-para-fps"],
    guiasRelacionados: ["como-escolher-notebook-para-estudar"],
  },

  {
    slug: "colchao-molas-ensacadas-ou-espuma-d33",
    categoriaSlug: "moveis-e-colchoes",
    titulo: "Colchão de Molas Ensacadas ou Espuma D33: Qual Escolher?",
    tituloSeo: "Colchão Molas Ensacadas vs. Espuma D33: Diferenças Reais e Escolha",
    metaDescription:
      "Compare colchão de molas ensacadas vs. espuma selada D33 por isolamento de movimentos, firmeza, peso suportado Inmetro, ventilação e durabilidade.",
    resumo:
      "Entenda qual estrutura se adapta melhor ao seu biótipo, preferência de firmeza e sono em casal.",
    status: "publicado",
    publicadoEm: "2026-12-25",
    atualizadoEm: "2026-12-25",
    opcaoANome: "Molas Ensacadas Individualmente",
    opcaoBNome: "Espuma Selada D33",
    introducao: [
      "A dúvida entre molas ensacadas e espuma D33 certificada pelo Inmetro divide casais e compradores online. As duas estruturas são seguras quando certificadas, mas entregam sensações corporais e faixas de suporte bem diferentes.",
    ],
    tabela: [
      {
        criterio: "Isolamento de movimento (casal)",
        opcaoA: "Excelente — molas independentes reduzem balanço ao lado",
        opcaoB: "Bom — bloco contínuo de espuma firme",
      },
      {
        criterio: "Sensação de firmeza",
        opcaoA: "Conforto intermediário a adaptável (com pillow)",
        opcaoB: "Firme e uniforme sem afundamento acentuado",
      },
      {
        criterio: "Suporte típico de peso",
        opcaoA: "Frequentemente 110 a 130 kg por lado",
        opcaoB: "Tabela Inmetro D33 costuma atender até ~90–100 kg/pessoa",
      },
      {
        criterio: "Uso dupla face",
        opcaoA: "Em geral No Turn (apenas girar cabeça/pés)",
        opcaoB: "Muitos modelos permitem virar dos dois lados (dupla face)",
      },
    ],
    prosOpcaoA: [
      "Ótimo isolamento de movimento para casais com pesos diferentes",
      "Maior ventilação interna e sensação acolhedora no primeiro contato",
    ],
    prosOpcaoB: [
      "Sustentação firme consistente preferida por quem não gosta de afundar",
      "Construção dupla face ajuda no desgaste uniforme e costuma custar menos",
    ],
    quandoEscolherA:
      "Escolha molas ensacadas (ou espuma multicamadas de alta densidade) se divide a cama com outra pessoa, prefere conforto intermediário e precisa de suporte acima de 100 kg por lado.",
    quandoEscolherB:
      "Escolha espuma D33 certificada se prefere superfície firme tradicional, está dentro do limite de peso da densidade D33 e quer praticidade dupla face.",
    veredito:
      "Para casais e busca de conforto intermediário com maior suporte de peso, molas ensacadas (como Ortobom Physical Spring) ou multicamadas (Emma Original) levam vantagem; para firmeza clássica até 100 kg, a espuma D33 (Castor Silver Star) continua imbatível.",
    faq: [
      {
        pergunta: "Quem pesa 110 kg pode usar colchão de espuma D33?",
        resposta:
          "Não é o mais indicado para uso diário contínuo, pois a D33 tende a ceder mais rápido acima do limite especificado. Prefira espuma D45 ou molas ensacadas com suporte declarado de 120–130 kg.",
      },
      {
        pergunta: "Selo do Inmetro é obrigatório nos dois tipos?",
        resposta: "Sim! No Brasil, tanto colchões de espuma quanto de molas precisam de certificação compulsória do Inmetro.",
      },
    ],
    rankingsRelacionados: ["melhores-colchoes-para-dormir-bem", "melhores-travesseiros-e-conforto-sono"],
    guiasRelacionados: [],
  },

  {
    slug: "freio-hidraulico-ou-mecanico-bicicleta",
    categoriaSlug: "esporte-e-corrida",
    titulo: "Freio a Disco Hidráulico ou Mecânico na Bicicleta Aro 29: Qual Compensa?",
    tituloSeo: "Freio Hidráulico vs. Mecânico em Bike Aro 29: Diferenças na Prática",
    metaDescription:
      "Compare freio a disco hidráulico vs. mecânico em bicicletas aro 29: força na mão, frenagem na chuva, regulagem e manutenção em bicicletaria.",
    resumo:
      "Descubra quando vale investir um pouco mais na MTB com freio hidráulico e quando o mecânico atende seu pedal.",
    status: "publicado",
    publicadoEm: "2026-12-25",
    atualizadoEm: "2026-12-25",
    opcaoANome: "Freio a Disco Hidráulico",
    opcaoBNome: "Freio a Disco Mecânico (Cabo)",
    introducao: [
      "Ao comparar bicicletas aro 29 de alumínio (como Oggi Hacker HDS vs. Caloi Vulcan), a diferença mais sentida na segurança do primeiro pedal em descidas ou chuva está no sistema de acionamento do freio: óleo hidráulico vs. cabo de aço.",
    ],
    tabela: [
      {
        criterio: "Força necessária nos dedos",
        opcaoA: "Muito leve — 1 ou 2 dedos já modulam a frenagem",
        opcaoB: "Exige apertar a manete com mais força",
      },
      {
        criterio: "Consistência em descidas e chuva",
        opcaoA: "Superior e progressiva, cansa menos as mãos",
        opcaoB: "Boa para passeios planos, menos modulável em descidas longas",
      },
      {
        criterio: "Ajuste / Desregulagem",
        opcaoA: "Autoajusta o desgaste das pastilhas com pouca intervenção",
        opcaoB: "Cabo de aço estica e pede regulagens periódicas simples",
      },
      {
        criterio: "Manutenção de emergência",
        opcaoA: "Sangria de óleo exige kit específico ou bicicletaria",
        opcaoB: "Cabo de aço barato e fácil de ajustar em casa com chave Allen",
      },
    ],
    prosOpcaoA: [
      "Frenagem muito mais precisa, segura e confortável em descidas e piso molhado",
      "Desregula bem menos no uso semanal frequente",
    ],
    prosOpcaoB: [
      "Menor custo inicial da bicicleta",
      "Reparo de emergência muito simples e barato com cabo de aço",
    ],
    quandoEscolherA:
      "Escolha freio hidráulico (ex.: Oggi Hacker HDS) se vai pedalar várias vezes por semana, enfrentar ladeiras urbanas, trânsito ou estradões de terra.",
    quandoEscolherB:
      "Escolha freio mecânico (ex.: Caloi Vulcan) se o uso for estritamente passeios ocasionais em parques e ciclovias planas com orçamento enxuto.",
    veredito:
      "O freio a disco hidráulico é o upgrade com maior impacto real em segurança e prazer ao pedalar uma aro 29 — vale o salto sempre que o orçamento permitir e o pedal for frequente.",
    faq: [
      {
        pergunta: "Freio hidráulico dá muita manutenção cara?",
        resposta: "Não no uso urbano/trilha leve. As pastilhas duram bastante e a sangria de fluido costuma ser feita apenas em revisões anuais ou se entrar ar no sistema.",
      },
      {
        pergunta: "Posso colocar freio hidráulico depois numa bicicleta que veio mecânica?",
        resposta: "É possível, mas comprar o kit hidráulico separado + mão de obra frequentemente sai mais caro do que já escolher a bike equipada de fábrica.",
      },
    ],
    rankingsRelacionados: ["melhores-bicicletas-aro-29", "melhores-tenis-de-corrida"],
    guiasRelacionados: [],
  },

  {
    slug: "purificador-eletronico-ou-compressor",
    categoriaSlug: "eletrodomesticos",
    titulo: "Purificador de Água Eletrônico ou Compressor: Qual Gela Melhor?",
    tituloSeo: "Purificador Eletrônico (Peltier) vs. Compressor: Diferenças e Escolha",
    metaDescription:
      "Compare purificador de água eletrônico (bivolt compacto) vs. compressor (alta vazão gelada): consumo, ruído, tamanho e desempenho no verão.",
    resumo:
      "Evite arrependimento nos dias de 35 °C entendendo a capacidade real de refrigeração de cada sistema.",
    status: "publicado",
    publicadoEm: "2026-12-25",
    atualizadoEm: "2026-12-25",
    opcaoANome: "Purificador com Compressor",
    opcaoBNome: "Purificador Eletrônico (Placa Peltier)",
    introducao: [
      "Dois purificadores podem prometer 'água gelada', mas entregar resultados totalmente opostos quando quatro pessoas enchem garrafas em um dia quente. A diferença está entre o mini motor compressor (como uma geladeira) e a placa eletrônica Peltier.",
    ],
    tabela: [
      {
        criterio: "Temperatura no calor intenso",
        opcaoA: "Entrega água realmente gelada (~5 °C a 10 °C) continuamente",
        opcaoB: "Água fresca a gelada moderada; demora mais para gelar novo lote",
      },
      {
        criterio: "Reservatório gelado",
        opcaoA: "Amplo (ex.: ~2 L ou mais no IBBL FR600)",
        opcaoB: "Compacto (cerca de 0,6 L a 0,8 L)",
      },
      {
        criterio: "Tamanho e peso na bancada",
        opcaoA: "Maior e mais pesado devido ao motor",
        opcaoB: "Muito compacto, leve e fácil de fixar na parede",
      },
      {
        criterio: "Voltagem",
        opcaoA: "Geralmente dedicado (127V ou 220V)",
        opcaoB: "Quase sempre bivolt automático",
      },
    ],
    prosOpcaoA: [
      "Água gelada de verdade mesmo para famílias grandes, escritórios e verão rigoroso",
      "Atende vários copos e garrafas seguidos sem esquentar",
    ],
    prosOpcaoB: [
      "Compacto para cozinhas de apartamento, bivolt e investimento inicial menor",
      "Modelos como Consul CPB34AS entregam excelente filtragem Classe A",
    ],
    quandoEscolherA:
      "Escolha purificador com compressor (ex.: IBBL FR600 Speciale) se mora em região quente, tem família de 3+ pessoas ou faz questão de água bem gelada o dia inteiro.",
    quandoEscolherB:
      "Escolha purificador eletrônico (ex.: Consul CPB34AS ou Electrolux PE12B) se mora sozinho ou em casal, tem bancada pequena e prioriza filtragem compacta bivolt.",
    veredito:
      "Não existe escolha única: para água trincando em volume, compressor vence sem disputa; para apartamentos compactos de 1 a 2 pessoas buscando filtragem Classe A e praticidade bivolt, o eletrônico entrega ótimo equilíbrio.",
    faq: [
      {
        pergunta: "Purificador com compressor gasta muita luz?",
        resposta:
          "Embora o motor tenha pico maior quando liga, ele desliga automaticamente ao atingir a temperatura (termostato), resultando em consumo mensal eficiente comparado a placas eletrônicas ligadas continuamente.",
      },
      {
        pergunta: "O compressor faz barulho alto na cozinha?",
        resposta:
          "Faz um zumbido suave semelhante ao de uma geladeira moderna apenas nos ciclos em que está resfriando o reservatório.",
      },
    ],
    rankingsRelacionados: ["melhores-purificadores-de-agua", "melhores-aspiradores-robo"],
    guiasRelacionados: [],
  },
]
