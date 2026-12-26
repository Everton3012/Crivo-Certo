import {
  alternativasProdutosExpansao,
  analisesIndividuaisExpansao,
  comparacoesMultiplasExpansao,
  selecoesEditoriaisExpansao,
  selecoesNecessidadeExpansao,
  selecoesOrcamentoExpansao,
} from "@/data/experiencias-expansao"
import type {
  AlternativasProduto,
  AnaliseIndividual,
  ComparacaoMultipla,
  SelecaoEditorial,
  SelecaoNecessidade,
  SelecaoOrcamento,
} from "@/lib/validators/catalogo"

const DATA_CURADORIA = "2026-12-24"

const NOTA_METODOLOGIA_ANALISE =
  "Análise técnica baseada exclusivamente em especificações oficiais divulgadas pelo fabricante, manuais e critérios práticos de uso no mercado brasileiro. Não realizamos testes físicos em laboratório nem exibimos preços, descontos ou notas fictícias."

export const RESERVED_FORMAT_PREFIXES = [
  "comparar",
  "para",
  "orcamento",
  "alternativas",
  "analises",
  "selecoes",
] as const

// =============================================================================
// 1. COMPARAÇÃO MÚLTIPLA (3–5 modelos lado a lado) — /comparar/[slug]
// =============================================================================
export const comparacoesMultiplas: ComparacaoMultipla[] = [
  {
    slug: "air-fryers-cesto-mondial-electrolux-oster-philips",
    categoriaSlug: "casa-e-cozinha",
    titulo:
      "Mondial AFN-50-BI vs. Electrolux EAF50 vs. Oster OFRT520 vs. Philips Walita RI9252",
    tituloSeo:
      "Comparação Múltipla: 4 Air Fryers de Cesto Lado a Lado",
    metaDescription:
      "Compare frente a frente 4 air fryers de cesto populares no Brasil (4,1 L a 5 L) por capacidade, potência em watts, painel, formato e garantia.",
    resumo:
      "Matriz objetiva entre quatro finalistas de cesto (4,1 L a 5 L) para decidir entre potência máxima, acabamento compacto ou painel digital.",
    status: "publicado",
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "Quando a decisão já está filtrada para air fryers de cesto entre 4 e 5 litros, comparar quatro modelos populares lado a lado economiza horas de leitura de fichas separadas. Aqui colocamos Mondial Grand Family 5L, Electrolux EAF50, Oster Compact Inox e Philips Walita Série 3000 na mesma régua técnica.",
      "Todas as medidas abaixo seguem estritamente as fichas oficiais dos fabricantes no Brasil — sem notas artificiais e sem preços inventados.",
    ],
    produtoIds: [
      "mondial-afn-50-bi",
      "electrolux-eaf50",
      "oster-ofrt520",
      "philips-walita-ri9252",
    ],
    colunasComparativo: ["Capacidade", "Potência", "Painel", "Temperatura / Timer"],
    destaquesPorCriterio: [
      {
        criterio: "Maior potência nominal",
        produtoId: "mondial-afn-50-bi",
        justificativa:
          "Entrega 1900 W no cesto quadrado de 5 L — acima dos 1800 W da Electrolux EAF50 e dos 1400–1500 W dos modelos menores.",
      },
      {
        criterio: "Painel digital e garantia estendida",
        produtoId: "philips-walita-ri9252",
        justificativa:
          "Única desta matriz com painel digital touch, tecnologia RapidAir no fundo e garantia de 2 anos declarada pelo fabricante.",
      },
      {
        criterio: "Encaixe em bancadas compactas com inox",
        produtoId: "oster-ofrt520",
        justificativa:
          "Equilibra corpo estreito com acabamento frontal em aço inox e 4,6 L de capacidade sem exigir o espaço de um gabinete de 5 L.",
      },
    ],
    vereditosPorPerfil: [
      {
        perfil: "Família de 3 a 5 pessoas que quer preparo ágil",
        produtoId: "mondial-afn-50-bi",
        motivo:
          "O cesto quadrado de 5 L aliado aos 1900 W aproveita melhor o fundo para assar mais alimento em menos levas.",
      },
      {
        perfil: "Cozinha minimalista com 5 L de volume",
        produtoId: "electrolux-eaf50",
        motivo:
          "Mantém 5 L e 1800 W com acabamento discreto e indicações diretas no corpo para uso cotidiano.",
      },
      {
        perfil: "Casal que prefere comandos digitais e 2 anos de garantia",
        produtoId: "philips-walita-ri9252",
        motivo:
          "Apesar do cesto útil de 2,6 L (4,1 L total), oferece painel touch preciso e a tradição da linha RapidAir.",
      },
    ],
    faq: [
      {
        pergunta: "Qual dessas quatro air fryers cabe mais comida em camada única?",
        resposta:
          "Mondial AFN-50-BI e Electrolux EAF50 empatam em volume nominal de 5 L, com leve vantagem prática no formato quadrado do cesto da Mondial para acomodar filés e salgados lado a lado.",
      },
      {
        pergunta: "A potência de 1400 W da Philips Walita é fraca?",
        resposta:
          "Para seu volume útil de cesto (2,6 L / 4,1 L total) com fundo RapidAir, 1400 W são proporcionais ao tamanho da câmara. A potência maior (1800–1900 W) torna-se mais importante em cubas de 5 L.",
      },
    ],
    rankingsRelacionados: ["melhores-air-fryers"],
    guiasRelacionados: ["como-escolher-air-fryer"],
  },
  {
    slug: "celulares-5g-galaxy-a55-a35-moto-g84-redmi-note-13",
    categoriaSlug: "celulares",
    titulo:
      "Galaxy A55 5G vs. Galaxy A35 5G vs. Moto G84 5G vs. Redmi Note 13 5G",
    tituloSeo:
      "Comparação Múltipla: 4 Celulares 5G Intermediários Lado a Lado",
    metaDescription:
      "Compare Samsung Galaxy A55, Galaxy A35, Motorola Moto G84 e Xiaomi Redmi Note 13 5G por tela 120 Hz, câmera com OIS, armazenamento, IP67 e recarga.",
    resumo:
      "Os quatro intermediários 5G mais disputados no Brasil lado a lado para escolher entre proteção IP67, leveza com 256 GB ou recarga rápida.",
    status: "publicado",
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "Na faixa intermediária 5G, a dúvida raramente envolve apenas dois aparelhos. Comparamos simultaneamente Galaxy A55 5G, Galaxy A35 5G, Moto G84 5G e Redmi Note 13 5G usando apenas especificações oficiais para tornar visível onde cada fabricante investiu — e onde cortou custos.",
    ],
    produtoIds: [
      "samsung-galaxy-a55-5g",
      "samsung-galaxy-a35-5g",
      "motorola-moto-g84-5g",
      "xiaomi-redmi-note-13-5g",
    ],
    colunasComparativo: [
      "Tela",
      "Processador",
      "Memória / Armazenamento",
      "Câmeras",
      "Bateria / Proteção",
    ],
    destaquesPorCriterio: [
      {
        criterio: "Construção, IP67 e câmera frontal",
        produtoId: "samsung-galaxy-a55-5g",
        justificativa:
          "Combina laterais em alumínio, vidro Gorilla Glass Victus+, proteção IP67, frontal de 32 MP e suporte prolongado de atualizações Android.",
      },
      {
        criterio: "Leveza e 256 GB de fábrica",
        produtoId: "motorola-moto-g84-5g",
        justificativa:
          "Pesa aproximadamente 166 g, já traz 8 GB/256 GB na configuração padrão e acompanha carregador de 30 W na embalagem.",
      },
      {
        criterio: "Carregamento rápido de 33 W e tela de 6,67\"",
        produtoId: "xiaomi-redmi-note-13-5g",
        justificativa:
          "Oferece a maior tela AMOLED da matriz (6,67\" 120 Hz) e carregamento de 33 W, embora abra mão da estabilização óptica (OIS).",
      },
    ],
    vereditosPorPerfil: [
      {
        perfil: "Quem pretende ficar 4 anos com o mesmo aparelho",
        produtoId: "samsung-galaxy-a55-5g",
        motivo:
          "A política de 4 atualizações de Android e 5 anos de segurança somada à resistência IP67 dá a maior longevidade do grupo.",
      },
      {
        perfil: "Quem quer IP67 e OIS sem pagar pelo alumínio do A55",
        produtoId: "samsung-galaxy-a35-5g",
        motivo:
          "Mantém tela Super AMOLED 120 Hz, câmera de 50 MP com OIS e IP67 trocando as laterais por plástico.",
      },
      {
        perfil: "Quem prioriza conforto na mão e 256 GB diretos",
        produtoId: "motorola-moto-g84-5g",
        motivo:
          "Os ~166 g, o painel pOLED e os 256 GB nativos tornam o uso com uma mão bem mais confortável.",
      },
    ],
    faq: [
      {
        pergunta: "Qual desses quatro modelos NÃO tem estabilização óptica (OIS)?",
        resposta:
          "Apenas o Xiaomi Redmi Note 13 5G não conta com OIS na câmera principal. Galaxy A55, Galaxy A35 e Moto G84 incluem estabilização óptica física.",
      },
      {
        pergunta: "Todos os quatro têm tela de 120 Hz e bateria de 5.000 mAh?",
        resposta:
          "Sim. A diferença está no tipo de proteção (IP67 nos Galaxy vs. IP54 nos concorrentes), na potência de recarga (25 W a 33 W) e no pacote de câmeras.",
      },
    ],
    rankingsRelacionados: ["melhores-celulares-custo-beneficio"],
    guiasRelacionados: ["como-escolher-celular-custo-beneficio"],
  },
  ...comparacoesMultiplasExpansao,
]

// =============================================================================
// 2. PRODUTOS POR NECESSIDADE (USE-CASE) — /para/[slug]
// =============================================================================
export const selecoesNecessidade: SelecaoNecessidade[] = [
  {
    slug: "apartamento-pequeno-cozinha-e-limpeza",
    categoriaSlug: "casa-e-cozinha",
    cenario: "Apartamento compacto e bancadas estreitas",
    titulo: "Melhores Eletros para Apartamento Pequeno (Cozinha e Limpeza)",
    tituloSeo: "Eletroportáteis para Apartamento Pequeno: Seleção Técnica",
    metaDescription:
      "Seleção baseada em dimensões, altura útil e praticidade para apartamentos compactos: air fryer estreita, cafeteira ultracompacta e robô de 7 cm.",
    resumo:
      "Quando cada centímetro de bancada e vão de sofá conta, o critério principal deixa de ser o maior volume e passa a ser a proporção útil.",
    status: "publicado",
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "Em apartamentos compactos, comprar um aparelho grande demais cria um problema diário: a air fryer ocupa toda a pia, a cafeteira não cabe no cantinho do café e o aspirador robô com torre laser fica preso debaixo do sofá.",
      "Nesta seleção por necessidade, invertemos a ordem tradicional: definimos primeiro os requisitos físicos do ambiente e só depois indicamos modelos reais do catálogo que respeitam essas restrições.",
    ],
    requisitosObrigatorios: [
      "Corpo estreito ou ultracompacto com folga para ventilação traseira em bancadas pequenas.",
      "Altura reduzida (≤ 7,5 cm) no robô aspirador quando os móveis têm pés baixos.",
      "Operação direta e fácil lavagem em pias compactas, sem dezenas de acessórios soltos.",
    ],
    oQueDesqualifica: [
      "Air fryers Oven de 12 L quando não há espaço livre lateral e traseiro na bancada.",
      "Robôs aspiradores com torre laser de ~10 cm se o vão dos sofás e camas for inferior a 9 cm.",
      "Cafeteiras semiautomáticas volumosas com múltiplos reservatórios quando o foco é agilidade diária.",
    ],
    itens: [
      {
        produtoId: "oster-ofrt520",
        papelNoCenario: "Air fryer estreita com 4,6 L",
        porQueAtende:
          "Entrega 4,6 L de capacidade em um chassi enxuto com frente em inox e 1500 W, equilibrando espaço de bancada e porções para 2 a 3 pessoas.",
        quandoNaoServe:
          "Se você faz assados grandes em família de 5+ pessoas ou quer painel digital touch.",
      },
      {
        produtoId: "mondial-afn-40-bi",
        papelNoCenario: "Air fryer quadrada simples (4 L)",
        porQueAtende:
          "O cesto quadrado aproveita melhor a área interna mantendo o formato compacto de 4 L e fácil lavagem na pia do apartamento.",
        quandoNaoServe:
          "Se você prefere visor digital ou precisa cozinhar grandes marmitas em uma única leva.",
      },
      {
        produtoId: "nespresso-essenza-mini",
        papelNoCenario: "Cafeteira ultracompacta (2,3 kg)",
        porQueAtende:
          "Uma das menores máquinas de 19 bar disponíveis no Brasil; aquece em ~25 segundos e cabe em nichos estreitos.",
        quandoNaoServe:
          "Se a rotina exige garrafa térmica de café coado ou copos muito altos sob o bico.",
      },
      {
        produtoId: "electrolux-erb20",
        papelNoCenario: "Robô slim de 7 cm para móveis baixos",
        porQueAtende:
          "Com apenas 7 cm de altura e controle remoto físico, entra sob camas box e sofás baixos onde modelos com torre laser ficam barrados.",
        quandoNaoServe:
          "Se você quer mapeamento por cômodos no aplicativo, alta sucção para tapetes grossos ou retorno automático à base.",
      },
    ],
    checklistAmbiente: [
      "Meça largura, profundidade e altura livre sob armários aéreos antes de escolher a air fryer.",
      "Deixe ao menos 10 cm livres na saída de ar traseira da fritadeira elétrica.",
      "Meça o vão exato sob sofá, cama e rack antes de decidir entre robô slim (7 cm) e laser (~10 cm).",
      "Confirme a voltagem das tomadas da cozinha (127V ou 220V) e a corrente suportada (10 A vs. 20 A).",
    ],
    faq: [
      {
        pergunta: "Um robô de 7 cm limpa tão bem quanto um modelo a laser?",
        resposta:
          "Em navegação organizada, não — o modelo a laser mapeia cômodos com muito mais eficiência. A vantagem do perfil de 7 cm é estritamente física: conseguir acessar debaixo de móveis baixos em ambientes pequenos.",
      },
      {
        pergunta: "Air fryer de 4 L ou 4,6 L serve para quem mora sozinho?",
        resposta:
          "Sim, com boa folga para preparar proteína e acompanhamento juntos sem empilhar alimentos.",
      },
    ],
    rankingsRelacionados: [
      "melhores-air-fryers",
      "melhores-cafeteiras",
      "melhores-aspiradores-robo",
    ],
    guiasRelacionados: ["como-escolher-air-fryer", "como-escolher-aspirador-robo"],
  },
  {
    slug: "estudar-e-trabalhar-em-casa-com-foco",
    categoriaSlug: "informatica",
    cenario: "Estudos prolongados e home office silencioso",
    titulo: "Setup Técnico para Estudar e Trabalhar em Casa com Foco",
    tituloSeo: "Notebooks e Fones para Estudar e Trabalhar com Foco",
    metaDescription:
      "Requisitos técnicos obrigatórios e curadoria de notebooks Full HD com SSD e headphones com ANC para longas jornadas de estudo e home office.",
    resumo:
      "Tela Full HD confortável, possibilidade de upgrade de memória e headphones com cancelamento de ruído (ANC) para sustentar horas de concentração.",
    status: "publicado",
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "Estudar ou trabalhar várias horas seguidas em casa exige equipamentos escolhidos por ergonomia e resistência à fadiga — não apenas números de ficha isolados. Uma tela HD de baixo contraste cansa a vista, e um fone sem cancelamento ativo de ruído dificulta a concentração em ambientes movimentados.",
      "Abaixo definimos os requisitos mínimos obrigatórios para esse cenário e reunimos quatro produtos verificados do catálogo com seus limites claros.",
    ],
    requisitosObrigatorios: [
      "Notebook com tela de 15,6\" Full HD, SSD NVMe e pelo menos 8 GB de RAM (preferencialmente expansível).",
      "Teclado confortável no padrão ABNT2 para digitação longa de relatórios, códigos e trabalhos.",
      "Fone over-ear com ANC híbrido, almofadas macias e autonomia superior a 30 horas.",
    ],
    oQueDesqualifica: [
      "Notebooks com 4 GB de RAM ou armazenamento eMMC/HD mecânico para multitarefa acadêmica.",
      "Fones que oferecem apenas ENC de microfone vendidos como se fossem ANC para isolamento auditivo.",
      "Headphones on-ear de alta pressão lateral para jornadas contínuas de 6 a 8 horas com óculos.",
    ],
    itens: [
      {
        produtoId: "acer-aspire-5",
        papelNoCenario: "Notebook principal expansível",
        porQueAtende:
          "Combina tela 15,6\" Full HD (com opções IPS), SSD NVMe e facilidade de upgrade de RAM/SSD para acompanhar vários anos de faculdade ou trabalho.",
        quandoNaoServe:
          "Se você precisa de ultrabook muito leve abaixo de 1,3 kg ou placa de vídeo dedicada para 3D pesado.",
      },
      {
        produtoId: "dell-inspiron-15",
        papelNoCenario: "Alternativa focada em ergonomia e suporte",
        porQueAtende:
          "A dobradiça inclinável melhora o ângulo de digitação e a ventilação; há SKUs com tela Full HD 120 Hz e slots expansíveis de memória.",
        quandoNaoServe:
          "Se o critério decisivo for o corpo mais fino possível para transporte constante.",
      },
      {
        produtoId: "anker-soundcore-q30",
        papelNoCenario: "Headphone ANC + multiponto",
        porQueAtende:
          "Entrega até 40 h com ANC ligado, 3 modos de cancelamento e conexão multiponto para alternar entre aulas no notebook e ligações no celular.",
        quandoNaoServe:
          "Para uso em academia ou dias muito quentes sem ventilação, pois conchas over-ear retêm mais calor.",
      },
      {
        produtoId: "edifier-w820nb-plus",
        papelNoCenario: "Headphone confortável com áudio via USB-C",
        porQueAtende:
          "Almofadas macias para uso prolongado, certificação Hi-Res Audio e possibilidade de conexão digital direta por cabo USB-C no computador.",
        quandoNaoServe:
          "Se você precisa obrigatoriamente de cabo analógico P2 tradicional (3,5 mm).",
      },
    ],
    checklistAmbiente: [
      "Verifique o código completo (SKU) do notebook para confirmar tela Full HD e sistema operacional (Windows ou Linux).",
      "Se usa óculos por longas horas, faça pausas regulares com headphones over-ear e ajuste a altura do arco.",
      "Confira se a mesa comporta apoio para elevar a tela do notebook à altura dos olhos (evitando fadiga cervical).",
    ],
    faq: [
      {
        pergunta: "Vale usar headset gamer em vez de fone Bluetooth ANC para estudar?",
        resposta:
          "Se você faz muitas chamadas de voz ou joga no mesmo PC, um headset leve com bom microfone (como HyperX Cloud Stinger 2) ajuda na clareza da voz. Já para silenciar barulho externo da rua ou da casa, um over-ear com ANC é muito mais eficaz.",
      },
      {
        pergunta: "8 GB de RAM bastam para estudar com várias abas abertas?",
        resposta:
          "Sim para aulas, PDFs e pacote Office; porém escolher um chassi com slot livre de RAM (como muitos SKUs do Aspire 5 e Inspiron 15) garante margem segura para subir para 16 GB depois.",
      },
    ],
    rankingsRelacionados: [
      "melhores-notebooks-para-estudar",
      "melhores-fones-bluetooth",
    ],
    guiasRelacionados: [
      "como-escolher-notebook-para-estudar",
      "como-escolher-fone-bluetooth",
    ],
  },
  {
    slug: "top-3-essenciais-para-rotina-diaria",
    categoriaSlug: "casa-e-cozinha",
    cenario: "Escolhas rápidas para casa e dia a dia (Top 3)",
    titulo: "Top 3 Essenciais para Casa e Rotina: Escolhas Rápidas sem Dúvida",
    tituloSeo: "Top 3 Essenciais para Casa e Rotina Diária",
    metaDescription:
      "Não quer comparar dezenas de fichas? Veja um Top 3 direto de itens práticos — air fryer, fone Bluetooth e robô aspirador — com critérios objetivos.",
    resumo:
      "Para quem quer decidir rápido: três escolhas diretas e equilibradas que resolvem preparo de refeições, foco no dia a dia e limpeza básica.",
    status: "publicado",
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "Nem sempre você tem tempo para ler um Top 10 completo. Esta curadoria enxuta reúne apenas três produtos práticos do nosso catálogo que se destacam pela facilidade de uso no dia a dia brasileiro.",
      "Cada escolha traz exatamente o porquê de entrar no Top 3 e quando vale olhar outra opção — sem preços fictícios nem avaliações inventadas.",
    ],
    requisitosObrigatorios: [
      "Operação intuitiva logo no primeiro dia, sem configurações complicadas.",
      "Especificações oficiais equilibradas para uso diário contínuo.",
      "Disponibilidade recorrente nos grandes marketplaces brasileiros.",
    ],
    oQueDesqualifica: [
      "Modelos excessivamente complexos ou volumosos que exigem adaptação especial em casa.",
      "Produtos sem ficha técnica clara ou voltagem bem identificada.",
    ],
    itens: [
      {
        produtoId: "mondial-afn-50-bi",
        papelNoCenario: "Top 1 · Cozinha prática (5 L · 1900 W)",
        porQueAtende:
          "Combina cesto quadrado de 5 litros com 1900 W e painel mecânico super fácil de usar por qualquer pessoa da família.",
        quandoNaoServe:
          "Se sua bancada for muito pequena (prefira 4 L) ou se fizer questão de painel digital.",
      },
      {
        produtoId: "anker-soundcore-q30",
        papelNoCenario: "Top 2 · Foco e descanso (ANC + até 60 h)",
        porQueAtende:
          "Cancelamento ativo de ruído híbrido, conexão multiponto para celular e notebook e bateria que dura a semana inteira.",
        quandoNaoServe:
          "Se você prefere fone de bolso para academia (prefira um TWS resistente a suor).",
      },
      {
        produtoId: "xiaomi-robot-vacuum-s20",
        papelNoCenario: "Top 3 · Manutenção da casa (Laser LDS · 5.000 Pa)",
        porQueAtende:
          "Mapeamento a laser 360° com rotas organizadas e alta sucção declarada para manter o piso limpo entre faxinas.",
        quandoNaoServe:
          "Se seus sofás e camas tiverem vão menor que 10,5 cm (prefira um robô slim de 7 cm).",
      },
    ],
    checklistAmbiente: [
      "Confirme a voltagem (127V ou 220V) dos eletros de cozinha antes de finalizar na loja.",
      "Meça o espaço da bancada e a altura sob os móveis antes de escolher eletrodomésticos.",
      "Compare frete e prazo de entrega entre Mercado Livre, Shopee e Amazon.",
    ],
    faq: [
      {
        pergunta: "Por que esta lista tem apenas 3 produtos?",
        resposta:
          "Para ajudar quem quer um ponto de partida simples e direto. Se quiser comparar mais opções em cada categoria, acesse os rankings completos abaixo.",
      },
      {
        pergunta: "Posso conferir os preços reais desses 3 modelos agora?",
        resposta:
          "Sim! Os botões em cada card levam diretamente às buscas oficiais nas lojas parceiras para ver o preço e estoque atualizados.",
      },
    ],
    rankingsRelacionados: [
      "melhores-air-fryers",
      "melhores-fones-bluetooth",
      "melhores-aspiradores-robo",
    ],
    guiasRelacionados: [
      "como-escolher-air-fryer",
      "como-escolher-fone-bluetooth",
    ],
  },
  ...selecoesNecessidadeExpansao,
]

// =============================================================================
// 3. PRODUTOS POR ORÇAMENTO / PATAMARES — /orcamento/[slug] (ZERO PREÇOS FALSOS!)
// =============================================================================
export const selecoesOrcamento: SelecaoOrcamento[] = [
  {
    slug: "air-fryers-entrada-intermediaria-e-oven",
    categoriaSlug: "casa-e-cozinha",
    titulo: "Air Fryers por Patamar Técnico: Entrada, Intermediário e Oven",
    tituloSeo: "Air Fryers por Faixa de Mercado: O Que Muda em Cada Patamar",
    metaDescription:
      "Entenda o que realmente muda nas air fryers ao subir de patamar técnico — de modelos compactos de 4 L a cestos de 5 L–7,5 L e modelos Oven de 12 L.",
    resumo:
      "Mapa de decisão sem preços fictícios: veja exatamente quais recursos você ganha ao subir de categoria e quando faz sentido ficar no básico.",
    avisoVolatilidade:
      "Não publicamos preços fixos em reais porque valores e promoções mudam diariamente entre Mercado Livre, Shopee e Amazon. Segmentamos os modelos por patamar técnico e posicionamento de linha — confira o preço real no momento da compra nas lojas parceiras.",
    status: "publicado",
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "Muita gente paga a mais por recursos de air fryer que nunca usa — ou economiza no volume e descobre depois que precisa fazer duas levas para cada refeição. Organizar a decisão em três patamares técnicos mostra exatamente o que muda no produto à medida que o investimento sobe.",
    ],
    patamares: [
      {
        nivel: "entrada",
        rotulo: "Patamar de Entrada · Compactas Mecânicas (4 L · 1500 W)",
        resumoTecnico:
          "Foco no essencial: cesto removível de 4 litros, potência de 1500 W e botões giratórios de temperatura (até 200 °C) e timer de 60 minutos.",
        oQueGanhaAoSubir:
          "Aqui você tem o menor investimento inicial e limpeza muito rápida, atendendo com folga 1 a 3 pessoas.",
        compromissos:
          "Sem painel digital, sem visor frontal e capacidade limitada para assados familiares grandes.",
        produtoIds: ["mondial-afn-40-bi", "philco-pfr15p"],
      },
      {
        nivel: "intermediario",
        rotulo: "Patamar Intermediário · Cesto Família 5 L ou Digital",
        resumoTecnico:
          "Sobe para 5 litros de cesto com 1800 W a 1900 W (Mondial AFN-50-BI e Electrolux EAF50) ou traz painel digital touch com garantia de 2 anos (Philips Walita RI9252).",
        oQueGanhaAoSubir:
          "Mais área útil para cozinhar porções familiares em uma só leva, aquecimento mais ágil ou controle digital preciso.",
        compromissos:
          "Corpo mais largo na bancada (nos modelos de 5 L) ou menor volume útil no modelo digital compacto.",
        produtoIds: [
          "mondial-afn-50-bi",
          "electrolux-eaf50",
          "philips-walita-ri9252",
        ],
      },
      {
        nivel: "premium",
        rotulo: "Patamar Avançado · Grande Porte (7,5 L) e Multifuncional Oven (12 L)",
        resumoTecnico:
          "Chega a 7,5 L em cesto digital único (Arno AFD7) ou 12 L tipo forno com porta transparente, múltiplas assadeiras, cesto 2 em 1 e até 2000–2200 W.",
        oQueGanhaAoSubir:
          "Prepara receitas simultâneas em vários níveis, substitui um forno elétrico pequeno e permite acompanhar o ponto pelo visor.",
        compromissos:
          "Maior ocupação de bancada, limpeza com mais peças/bandejas e atenção obrigatória à corrente elétrica da tomada.",
        produtoIds: ["arno-afd7", "mondial-afon-12l-bi", "electrolux-eaf90"],
      },
    ],
    quandoInvestirMais:
      "Suba para o patamar intermediário (5 L) se cozinhar diariamente para 3 a 5 pessoas; escolha o patamar Oven (12 L) apenas se realmente for usar bandejas em múltiplos níveis ou substituir um forno compacto.",
    quandoEconomizar:
      "Fique no patamar de entrada (4 L mecânica) se mora sozinho ou em casal e quer apenas agilidade cotidiana para carnes, legumes e lanches com a limpeza mais simples possível.",
    faq: [
      {
        pergunta: "Por que o Crivo Certo não coloca valores como 'até R$ 300' fixos nos cards?",
        resposta:
          "Preços de eletroportáteis oscilam toda semana conforme estoque, voltagem (127V vs. 220V) e campanhas das lojas. Trabalhar por patamar técnico evita prometer um valor desatualizado e deixa você conferir o preço real ao vivo na loja parceira.",
      },
      {
        pergunta: "Uma air fryer mais cara cozinha melhor do que uma de entrada?",
        resposta:
          "O princípio de circulação de ar quente é o mesmo. O que muda ao subir de patamar é volume útil, potência proporcional, tipo de painel, acabamento e versatilidade de acessórios.",
      },
    ],
    rankingsRelacionados: ["melhores-air-fryers"],
    guiasRelacionados: ["como-escolher-air-fryer"],
  },
  {
    slug: "fones-bluetooth-por-patamar-tecnico",
    categoriaSlug: "tecnologia",
    titulo: "Fones Bluetooth por Patamar: Entrada TWS, Equilíbrio e ANC Avançado",
    tituloSeo: "Fones Bluetooth por Patamar Técnico: O Que Muda ao Investir Mais",
    metaDescription:
      "Compare fones Bluetooth por patamar de mercado — do TWS básico com IPX4 aos headphones over-ear com ANC híbrido, multiponto e Hi-Res Audio.",
    resumo:
      "Veja o que muda em isolamento de ruído (ENC vs. ANC), autonomia e conforto ao avançar de um TWS de entrada para um over-ear completo.",
    avisoVolatilidade:
      "Valores de fones importados e nacionais variam com câmbio e estoque. Agrupamos os modelos pelo conjunto técnico entregue em cada degrau — consulte o valor atualizado nas lojas parceiras.",
    status: "publicado",
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "No mercado de fones Bluetooth, o salto de preço só compensa quando traz um recurso que resolve um incômodo real do seu dia a dia — como cancelamento ativo de ruído no transporte ou conexão multiponto para trabalho. Esta escada técnica separa cada degrau com clareza.",
    ],
    patamares: [
      {
        nivel: "entrada",
        rotulo: "Patamar de Entrada · TWS Prático para o Dia a Dia",
        resumoTecnico:
          "Intra-auricular leve com boa bateria total no estojo (~40 h), proteção IPX4 contra respingos e aplicativo para equalização básica.",
        oQueGanhaAoSubir:
          "Entrega liberdade total sem fios no bolso e resistência a suor em caminhadas gastando o mínimo.",
        compromissos:
          "Oferece ENC apenas para chamadas (sem cancelamento ativo de ruído externo na versão padrão).",
        produtoIds: ["qcy-t13-enc"],
      },
      {
        nivel: "intermediario",
        rotulo: "Patamar Intermediário · Bateria Longa On-Ear ou TWS com ANC",
        resumoTecnico:
          "Divide-se em duas rotas: máxima bateria com Bluetooth 5.3 e multiponto no on-ear (JBL Tune 520BT) ou formato de bolso já com ANC ativo (Galaxy Buds FE).",
        oQueGanhaAoSubir:
          "Você escolhe entre até 57 h contínuas com multiponto ou cancelamento ativo de ruído com encaixe firme no bolso.",
        compromissos:
          "O on-ear não tem ANC; o TWS com ANC tem autonomia por carga mais curta (~6 h) que headphones grandes.",
        produtoIds: ["jbl-tune-520bt", "samsung-galaxy-buds-fe"],
      },
      {
        nivel: "premium",
        rotulo: "Patamar Avançado · Over-Ear com ANC Híbrido e Longa Jornada",
        resumoTecnico:
          "Conchas que envolvem toda a orelha, ANC híbrido dedicado, certificação Hi-Res (via cabo/USB-C), equalização avançada e até 40–60 horas de bateria.",
        oQueGanhaAoSubir:
          "Redução real de ruído contínuo em viagens, escritórios e estudos, além de conforto acústico para jornadas extensas.",
        compromissos:
          "Volume maior na mochila e maior retenção de calor em climas quentes ou treinos intensos.",
        produtoIds: ["anker-soundcore-q30", "edifier-w820nb-plus"],
      },
    ],
    quandoInvestirMais:
      "Vale subir para o patamar com ANC híbrido (over-ear) se você enfrenta transporte barulhento, viaja ou estuda em casa com ruído constante ao redor.",
    quandoEconomizar:
      "Se o objetivo principal é ouvir podcasts na caminhada, ir à academia ou ter um fone reserva no bolso, o patamar de entrada TWS com IPX4 já resolve muito bem.",
    faq: [
      {
        pergunta: "Um fone mais caro sempre tem melhor microfone em chamadas?",
        resposta:
          "Nem sempre. Em locais com muito vento, vários fones Bluetooth com foco musical ainda sofrem em captação de voz. Para reuniões frequentes no computador, um headset dedicado com haste de microfone costuma captar a voz com mais clareza.",
      },
      {
        pergunta: "Qual é o principal recurso que justifica subir do patamar de entrada?",
        resposta:
          "Na prática, a chegada do Cancelamento Ativo de Ruído (ANC) real e da conexão multiponto simultânea entre celular e notebook.",
      },
    ],
    rankingsRelacionados: ["melhores-fones-bluetooth"],
    guiasRelacionados: ["como-escolher-fone-bluetooth"],
  },
  ...selecoesOrcamentoExpansao,
]

// =============================================================================
// 4. ALTERNATIVAS A PRODUTOS POPULARES — /alternativas/[slug]
// =============================================================================
export const alternativasProdutos: AlternativasProduto[] = [
  {
    slug: "alternativas-samsung-galaxy-a55-5g",
    categoriaSlug: "celulares",
    produtoReferenciaId: "samsung-galaxy-a55-5g",
    titulo: "Alternativas ao Samsung Galaxy A55 5G: O Que Iguala e O Que Muda",
    tituloSeo: "4 Alternativas ao Samsung Galaxy A55 5G (Comparativo Delta)",
    metaDescription:
      "Veja 4 alternativas reais ao Samsung Galaxy A55 5G (Galaxy A35, Moto G84, Redmi Note 13 5G e Moto G54) comparando IP67, OIS, peso e armazenamento.",
    resumo:
      "Achou o Galaxy A55 acima do orçamento ou pesado demais? Compare quatro substitutos reais destacando exatamente o que se mantém e o que muda.",
    status: "publicado",
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "O Samsung Galaxy A55 5G virou referência entre intermediários pelo conjunto de alumínio, proteção IP67, câmera com OIS e suporte longo de Android. Porém, nem todo comprador precisa pagar pelo acabamento metálico — e outros preferem um aparelho mais leve ou com carregador mais rápido na caixa.",
      "Abaixo colocamos a ficha do Galaxy A55 5G como referência fixa e mostramos o delta técnico exato de cada alternativa no nosso catálogo.",
    ],
    oQueManter: [
      "Conectividade 5G e taxa de atualização de 120 Hz para fluidez no uso diário.",
      "Bateria de 5.000 mAh para fechar o dia com folga.",
      "Estabilização óptica (OIS) na câmera principal sempre que fotos noturnas forem prioridade.",
    ],
    oQuePodeAbrirMao: [
      "Laterais em alumínio (substituíveis por acabamento em plástico sem perda estrutural crítica).",
      "Certificação IP67 de imersão caso proteção básica contra respingos (IP54) seja suficiente na sua rotina.",
      "Câmera frontal de 32 MP se selfies em alta resolução não forem essenciais.",
    ],
    alternativas: [
      {
        produtoId: "samsung-galaxy-a35-5g",
        perfilAlternativa: "Alternativa mais próxima na mesma marca",
        oQueIguala:
          "Preserva tela Super AMOLED 6,6\" 120 Hz com Gorilla Glass Victus+, IP67, bateria de 5.000 mAh, câmera de 50 MP com OIS e política longa de atualizações.",
        oQueMuda:
          "Troca as laterais de alumínio por plástico, usa Exynos 1380 (vs. 1480) e reduz ultrawide para 8 MP e frontal para 13 MP.",
        paraQuemCompensa:
          "Quem quer praticamente a mesma segurança de software e IP67 do A55 pagando menos no chassi.",
      },
      {
        produtoId: "motorola-moto-g84-5g",
        perfilAlternativa: "Mais leve e já com 256 GB na caixa",
        oQueIguala:
          "Tela OLED de 120 Hz (pOLED), 5G, câmera principal de 50 MP com OIS e bateria de 5.000 mAh.",
        oQueMuda:
          "Pesa apenas ~166 g, já entrega 8 GB/256 GB de fábrica e carregador 30 W incluso — mas desce para IP54 e tem ciclo menor de atualizações de Android.",
        paraQuemCompensa:
          "Quem se incomoda com celulares pesados e quer 256 GB nativos com recarga mais rápida sem comprar carregador à parte.",
      },
      {
        produtoId: "xiaomi-redmi-note-13-5g",
        perfilAlternativa: "Foco em tela ampla e carga de 33 W",
        oQueIguala:
          "Painel AMOLED FHD+ de 120 Hz, 5G e bateria de 5.000 mAh em corpo fino.",
        oQueMuda:
          "Sobe carregamento para 33 W e sensor principal para 108 MP, porém perde estabilização óptica (OIS) e fica na proteção IP54.",
        paraQuemCompensa:
          "Quem prioriza tela ampla para vídeos e carregamento mais ágil em vez de proteção IP67.",
      },
      {
        produtoId: "motorola-moto-g54-5g",
        perfilAlternativa: "Rota de economia mantendo 5G e OIS",
        oQueIguala:
          "Mantém 5G, taxa de 120 Hz, bateria de 5.000 mAh e câmera principal de 50 MP com OIS.",
        oQueMuda:
          "Tela passa para IPS LCD (menor contraste que AMOLED) e proteção cai para IP52; importante escolher a versão de 8 GB de RAM.",
        paraQuemCompensa:
          "Quem quer gastar o mínimo possível sem abrir mão de 5G e câmera principal estabilizada.",
      },
    ],
    faq: [
      {
        pergunta: "Qual alternativa chega mais perto do Galaxy A55 5G sem perder IP67?",
        resposta:
          "O Samsung Galaxy A35 5G é a única alternativa deste grupo que mantém a certificação IP67 contra água e poeira junto da política estendida de atualizações.",
      },
      {
        pergunta: "O Moto G84 perde muito em tela para o Galaxy A55?",
        resposta:
          "Não em contraste geral, pois ambos usam tecnologia OLED (pOLED vs. Super AMOLED) com 120 Hz. A principal vantagem do A55 fica no vidro Gorilla Glass Victus+ e na estrutura mais robusta.",
      },
    ],
    rankingsRelacionados: ["melhores-celulares-custo-beneficio"],
    guiasRelacionados: ["como-escolher-celular-custo-beneficio"],
  },
  {
    slug: "alternativas-anker-soundcore-life-q30",
    categoriaSlug: "tecnologia",
    produtoReferenciaId: "anker-soundcore-q30",
    titulo: "Alternativas ao Anker Soundcore Life Q30: Over-Ear, On-Ear e TWS",
    tituloSeo: "4 Alternativas ao Anker Soundcore Life Q30 (Delta Técnico)",
    metaDescription:
      "Compare alternativas ao Anker Soundcore Q30 (Edifier W820NB Plus, JBL Tune 520BT, Galaxy Buds FE e QCY T13) por ANC, USB-C, peso e formato.",
    resumo:
      "Procurando um substituto para o Soundcore Q30 — seja com áudio USB-C, formato mais leve ou compacto no bolso? Veja o que muda em cada opção.",
    status: "publicado",
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "O Anker Soundcore Life Q30 ganhou espaço por combinar ANC híbrido, multiponto e até 60 horas de bateria. Ainda assim, estoques variam e nem todo usuário quer um headphone grande sobre as orelhas o dia inteiro.",
      "Compare abaixo quatro alternativas disponíveis no mercado brasileiro contra a ficha de referência do Q30.",
    ],
    oQueManter: [
      "Boa autonomia de bateria para evitar recargas constantes durante a semana.",
      "Aplicativo oficial para ajustar equalização e controles.",
      "Cancelamento ativo de ruído (ANC) caso o foco principal seja estudo ou viagens.",
    ],
    oQuePodeAbrirMao: [
      "Formato over-ear volumoso, trocando por TWS de bolso quando portabilidade ou calor pesarem mais.",
      "ANC híbrido, se o uso for majoritariamente em casa silenciosa e o foco for peso leve e bateria longa.",
      "Entrada analógica P2 tradicional caso você prefira conexão digital por cabo USB-C.",
    ],
    alternativas: [
      {
        produtoId: "edifier-w820nb-plus",
        perfilAlternativa: "Rival direto over-ear com áudio via USB-C",
        oQueIguala:
          "Formato over-ear confortável, cancelamento ativo híbrido (ANC), certificação Hi-Res Audio e longa duração de bateria.",
        oQueMuda:
          "Troca a entrada P2 tradicional por áudio digital direto via USB-C e adiciona modo Game de baixa latência; autonomia máxima é ligeiramente menor (~49–50 h sem ANC vs. 60 h).",
        paraQuemCompensa:
          "Quem trabalha no notebook e prefere som equilibrado com suporte USB-C e almofadas muito macias.",
      },
      {
        produtoId: "jbl-tune-520bt",
        perfilAlternativa: "Mais leve e dobrável mantendo multiponto",
        oQueIguala:
          "Bateria extensa (até 57 h), conexão multiponto e aplicativo oficial com equalizador.",
        oQueMuda:
          "Muda para formato on-ear (apoia sobre a orelha) com Bluetooth 5.3, mas abre mão do cancelamento ativo de ruído (ANC).",
        paraQuemCompensa:
          "Quem quer um fone leve e durável para o dia a dia urbano sem depender de ANC.",
      },
      {
        produtoId: "samsung-galaxy-buds-fe",
        perfilAlternativa: "ANC no formato compacto de bolso",
        oQueIguala:
          "Oferece cancelamento ativo de ruído (ANC) e modo som ambiente para viagens e transporte.",
        oQueMuda:
          "Reduz drasticamente o tamanho (5,6 g por fone com abas auriculares), porém a autonomia contínua com ANC cai para até 6 h (~21 h com estojo).",
        paraQuemCompensa:
          "Quem usa celular Android/Samsung, sente calor com over-ear ou prefere levar o fone no bolso.",
      },
      {
        produtoId: "qcy-t13-enc",
        perfilAlternativa: "TWS de entrada econômico com IPX4",
        oQueIguala:
          "Entrega boa bateria acumulada com o estojo (~40 h) e customização via app oficial.",
        oQueMuda:
          "Formato TWS básico com proteção IPX4 contra suor, mas sem ANC na versão padrão (apenas ENC em microfone) e sem multiponto.",
        paraQuemCompensa:
          "Quem quer economizar e precisa de um fone compacto para caminhadas, treinos leves e podcasts.",
      },
    ],
    faq: [
      {
        pergunta: "Entre Edifier W820NB Plus e Soundcore Q30, qual muda mais no uso no PC?",
        resposta:
          "O Edifier W820NB Plus aceita áudio digital diretamente via cabo USB-C e conta com modo jogo de baixa latência, enquanto o Q30 mantém a conexão analógica P2 tradicional e traz multiponto nativo.",
      },
      {
        pergunta: "Alguma alternativa TWS entrega 40 horas seguidas sem voltar ao estojo?",
        resposta:
          "Não. Por limite físico da bateria interna, fones TWS entregam de 6 h a 8 h contínuas e completam o restante das horas por meio de recargas no estojo.",
      },
    ],
    rankingsRelacionados: ["melhores-fones-bluetooth"],
    guiasRelacionados: ["como-escolher-fone-bluetooth"],
  },
  ...alternativasProdutosExpansao,
]

// =============================================================================
// 5. ANÁLISE INDIVIDUAL TÉCNICA — /analises/[slug] (ZERO TESTE FÍSICO FICTÍCIO!)
// =============================================================================
export const analisesIndividuais: AnaliseIndividual[] = [
  {
    slug: "mondial-afn-50-bi-ficha-tecnica",
    categoriaSlug: "casa-e-cozinha",
    produtoId: "mondial-afn-50-bi",
    titulo: "Mondial Grand Family AFN-50-BI 5L Vale a Pena? Análise Técnica",
    tituloSeo:
      "Análise Técnica: Air Fryer Mondial AFN-50-BI 5L (Ficha e Pontos de Atenção)",
    metaDescription:
      "Análise técnica baseada na ficha oficial da Air Fryer Mondial Grand Family AFN-50-BI 5L: cesto quadrado, 1900 W, para quem faz sentido e rivais diretos.",
    resumo:
      "Dossiê objetivo baseado nas especificações oficiais da Mondial: onde os 1900 W e o cesto quadrado de 5 L brilham e o que conferir antes de comprar.",
    notaMetodologia: NOTA_METODOLOGIA_ANALISE,
    vereditoResumo:
      "A Mondial Grand Family AFN-50-BI 5L entrega uma das relações mais diretas entre volume útil (cesto quadrado de 5 L) e potência nominal (1900 W) para famílias de 3 a 5 pessoas que preferem simplicidade mecânica sem pagar por painel touch.",
    status: "publicado",
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "A Mondial AFN-50-BI é uma das air fryers de 5 litros mais pesquisadas no Brasil justamente por juntar duas especificações práticas: cesto quadrado removível e potência de 1900 W. Mas uma ficha técnica forte não significa que ela seja a escolha certa para qualquer bancada.",
      "Nesta análise individual editorial, destrinchamos exclusivamente os dados oficiais do modelo para indicar claramente em quais cozinhas ele faz sentido — e quando vale olhar para um concorrente.",
    ],
    analiseTecnica: [
      {
        topico: "Cesto quadrado de 5 litros e aproveitamento de área",
        detalhe:
          "Diferente de cestos redondos de mesmo volume nominal, o formato quadrado oferece base plana mais aproveitável para acomodar carnes, legumes ou salgados em camada única — reduzindo a necessidade de empilhar alimentos e abrir o cesto várias vezes.",
      },
      {
        topico: "Potência de 1900 W e exigência elétrica na cozinha",
        detalhe:
          "Os 1900 W superam os 1400–1500 W típicos das fritadeiras de 4 L e ficam acima dos 1800 W de rivais diretas de 5 L. Em contrapartida, como o aparelho não é bivolt, é indispensável selecionar corretamente 127V ou 220V e confirmar que a tomada suporta a corrente recomendada no manual (especialmente em 127V).",
      },
      {
        topico: "Painel mecânico: robustez vs. precisão minuto a minuto",
        detalhe:
          "Os comandos giratórios de temperatura (até 200 °C) e timer (até 60 min) facilitam a rotina de qualquer pessoa da casa sem depender de menus digitais. Quem busca contagem regressiva exata no visor ou receitas pré-programadas, porém, ficará melhor atendido por um modelo digital.",
      },
    ],
    fazSentidoPara: [
      "Famílias de 3 a 5 pessoas ou quem prepara marmitas em maior quantidade.",
      "Quem prioriza aquecimento rápido (1900 W) e cesto tradicional simples de lavar.",
      "Consumidores que preferem controles mecânicos diretos sem curvas de aprendizado.",
    ],
    naoFazSentidoPara: [
      "Bancadas muito estreitas onde um chassi de 5 L compromete a área livre da cozinha.",
      "Quem faz questão de painel digital touch, visor frontal ou receitas em múltiplos níveis (formato Oven).",
    ],
    pontosAtencaoCompra: [
      "Selecione com atenção a voltagem (127V ou 220V) — air fryers não são bivolt.",
      "Verifique se o ponto elétrico da cozinha atende a amperagem de um aparelho de 1900 W.",
      "Preserve o antiaderente evitando esponjas abrasivas e utensílios metálicos na limpeza.",
    ],
    concorrentesIds: ["electrolux-eaf50", "mondial-afn-40-bi", "arno-afd7"],
    faq: [
      {
        pergunta: "Qual a diferença principal entre a Mondial AFN-50-BI e a AFN-40-BI?",
        resposta:
          "Ambas têm cesto quadrado e painel mecânico, mas a AFN-50-BI sobe a capacidade de 4 L para 5 L e a potência de 1500 W para 1900 W.",
      },
      {
        pergunta: "A Mondial AFN-50-BI tem visor transparente para ver o alimento?",
        resposta:
          "Não. Ela utiliza cesto fechado tradicional — para acompanhar visualmente sem abrir, considere modelos tipo Oven com porta de vidro.",
      },
    ],
    rankingsRelacionados: ["melhores-air-fryers"],
    guiasRelacionados: ["como-escolher-air-fryer"],
  },
  {
    slug: "xiaomi-robot-vacuum-s20-ficha-tecnica",
    categoriaSlug: "eletrodomesticos",
    produtoId: "xiaomi-robot-vacuum-s20",
    titulo: "Xiaomi Robot Vacuum S20 Vale a Pena? Análise Técnica da Ficha",
    tituloSeo:
      "Análise Técnica: Xiaomi Robot Vacuum S20 (5.000 Pa e Laser LDS)",
    metaDescription:
      "Análise técnica baseada na ficha oficial do Xiaomi Robot Vacuum S20: sucção de 5.000 Pa, navegação a laser LDS 360°, reservatórios e restrição de altura.",
    resumo:
      "Avaliação objetiva dos números oficiais do Xiaomi S20 para casas com pets e vários cômodos — incluindo o alerta de altura sob móveis baixos.",
    notaMetodologia: NOTA_METODOLOGIA_ANALISE,
    vereditoResumo:
      "O Xiaomi Robot Vacuum S20 reúne o pacote técnico mais forte do nosso catálogo para casas com pelos de pets e vários cômodos (5.000 Pa + laser LDS 360°), desde que seus móveis tenham vão livre acima da altura da torre laser (~10,3 cm).",
    status: "publicado",
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "Ao comparar robôs aspiradores, duas especificações separam rapidamente modelos básicos de equipamentos capazes de manter a casa organizada de forma autônoma: a tecnologia de navegação e a potência nominal de sucção. O Xiaomi Robot Vacuum S20 chama atenção por combinar laser LDS 360° e 5.000 Pa.",
      "Reunimos os dados oficiais do modelo para esclarecer o que ele entrega na prática, o que ele não inclui (como torre de autolimpeza) e quais rivais diretos valem a comparação.",
    ],
    analiseTecnica: [
      {
        topico: "Sucção declarada de 5.000 Pa para poeira fina e pelos",
        detalhe:
          "Com 5.000 Pa nominais, o S20 posiciona-se bem acima de robôs a laser intermediários de 2.000 Pa (como o KaBuM! Smart 700), oferecendo maior margem de trabalho para pelos de animais e tapetes baixos.",
      },
      {
        topico: "Navegação a laser LDS 360° e rotas organizadas",
        detalhe:
          "O mapeamento a laser permite reconhecer a planta da residência no aplicativo Mi Home / Xiaomi Home, traçar rotas em zigue-zague e em Y para passagem de pano e retornar automaticamente à base quando a bateria cai.",
      },
      {
        topico: "Reservatório 2 em 1 e atenção à altura de ~10,3 cm",
        detalhe:
          "O tanque integrado de 400 ml (pó) + 270 ml (água) reduz o trabalho de trocar módulos, embora seja menor em capacidade de pó do que os 600 ml do KaBuM! Smart 700. A torre superior eleva o corpo para ~10,3 cm, o que exige medir o vão de sofás e camas antes da compra.",
      },
    ],
    fazSentidoPara: [
      "Apartamentos e casas com vários cômodos que se beneficiam de mapa salvo e zonas restritas no app.",
      "Lares com cães ou gatos que soltam pelo diariamente em pisos frios, laminados e tapetes baixos.",
      "Usuários que desejam integração com Xiaomi Home, Alexa ou Google Assistant.",
    ],
    naoFazSentidoPara: [
      "Ambientes com sofás e camas baixos (abaixo de 10,5 cm) onde o robô não conseguirá entrar.",
      "Quem busca base com esvaziamento automático de pó integrado (o S20 possui base simples de recarga).",
    ],
    pontosAtencaoCompra: [
      "Meça o vão livre sob camas, racks e sofás considerando a altura aproximada de 10,3 cm.",
      "Confirme a voltagem e o padrão de plugue da base de carregamento no anúncio brasileiro.",
      "Lembre-se de esvaziar regularmente o reservatório de 400 ml e higienizar escovas e filtros.",
    ],
    concorrentesIds: ["kabum-smart-700", "wap-robot-w400", "electrolux-erb20"],
    faq: [
      {
        pergunta: "O Xiaomi Robot Vacuum S20 tem torre de autolimpeza?",
        resposta:
          "Não. Ele retorna automaticamente à base para recarregar a bateria, mas o esvaziamento do reservatório de pó de 400 ml é manual.",
      },
      {
        pergunta: "Qual a vantagem do KaBuM! Smart 700 frente ao Xiaomi S20?",
        resposta:
          "O KaBuM! Smart 700 traz reservatório de pó maior (600 ml vs. 400 ml) e de água (350 ml vs. 270 ml), enquanto o Xiaomi S20 sai na frente em potência nominal de sucção (5.000 Pa vs. 2.000 Pa).",
      },
    ],
    rankingsRelacionados: ["melhores-aspiradores-robo"],
    guiasRelacionados: ["como-escolher-aspirador-robo"],
  },
  ...analisesIndividuaisExpansao,
]

// =============================================================================
// 6. SELEÇÕES EDITORIAIS E SAZONAIS — /selecoes/[slug] (VALIDADE EXPLÍCITA!)
// =============================================================================
export const selecoesEditoriais: SelecaoEditorial[] = [
  {
    slug: "volta-as-aulas-e-faculdade",
    titulo: "Seleção Volta às Aulas e Faculdade: Kit Técnico por Perfil de Estudo",
    tituloSeo: "Volta às Aulas e Faculdade: Notebooks, Fones e Periféricos",
    metaDescription:
      "Curadoria sazonal de notebooks Full HD, headphones com ANC e periféricos ABNT2 para escola, graduação e estudos em casa — com revisão programada.",
    resumo:
      "Agrupamento prático por rotina acadêmica com atalhos diretos para nossos rankings evergreen — sem falsas promessas de desconto.",
    sazonalidade: "Temporada Volta às Aulas · 1º Semestre",
    validadeEditorial: "2027-03-31",
    proximaRevisao: "2027-01-15",
    status: "publicado",
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "Na preparação para o início do semestre letivo, o erro mais frequente é comprar itens isolados sem olhar para a compatibilidade do conjunto. Esta vitrine sazonal agrupa modelos já auditados no catálogo do Crivo Certo em três frentes práticas de estudo.",
      "Não prometemos 'desconto garantido' nem exibimos preços congelados — utilize os links de cada produto para comparar disponibilidade e frete atualizados nas lojas parceiras.",
    ],
    grupos: [
      {
        id: "notebooks-rotina-academica",
        titulo: "01 · Notebooks para aulas, leitura de PDFs e trabalhos",
        descricao:
          "Linhas de 15,6\" Full HD com SSD NVMe escolhidas para dar fluidez em navegadores, planilhas e videoaulas, cobrindo foco em upgrade ou portabilidade na mochila.",
        produtoIds: ["acer-aspire-5", "lenovo-ideapad-slim-3", "samsung-galaxy-book4"],
      },
      {
        id: "audio-concentracao-aulas",
        titulo: "02 · Áudio para foco em trânsito e reuniões online",
        descricao:
          "Combinação de headphones com ANC para isolar ruído ambiente em bibliotecas/transporte e um headset leve com flip-to-mute para apresentações e grupos de estudo.",
        produtoIds: [
          "anker-soundcore-q30",
          "edifier-w820nb-plus",
          "hyperx-cloud-stinger-2",
        ],
      },
      {
        id: "mesa-estudo-ergonomia",
        titulo: "03 · Periféricos para montar a mesa de estudos",
        descricao:
          "Teclados ABNT2 compactos que liberam espaço no caderno e mouses confiáveis com fio ou sem fio de baixa latência para alternar entre estudo e lazer.",
        produtoIds: [
          "redragon-kumara-k552",
          "logitech-g305-lightspeed",
          "logitech-g203-lightsync",
        ],
      },
    ],
    checklistCompra: [
      "Confira o prazo real de entrega antes do início das aulas e prefira anúncios com garantia nacional.",
      "Em notebooks, confirme o código exato (SKU), quantidade de RAM, tela Full HD e sistema operacional (Windows vs. Linux).",
      "Em teclados, verifique se o layout é ABNT2 (com tecla Ç) caso digite redações e trabalhos em português.",
      "Cheque a política de troca e devolução da loja parceira antes de finalizar o pedido.",
    ],
    faq: [
      {
        pergunta: "Até quando esta seleção sazonal permanece ativa?",
        resposta:
          "Esta curadoria tem revisão editorial programada para 15/01/2027 e validade até 31/03/2027. Após o período, ela é atualizada ou movida para arquivo para manter o acervo sempre fiel ao momento.",
      },
      {
        pergunta: "Vale comprar notebook com Linux na volta às aulas?",
        resposta:
          "Se você usa ferramentas baseadas em navegador (Google Docs, salas virtuais) ou sabe instalar seu sistema operacional preferido, versões com Linux costumam reduzir o custo inicial pelo mesmo hardware.",
      },
    ],
    rankingsRelacionados: [
      "melhores-notebooks-para-estudar",
      "melhores-fones-bluetooth",
      "melhor-teclado-ate-200",
    ],
    guiasRelacionados: [
      "como-escolher-notebook-para-estudar",
      "como-escolher-fone-bluetooth",
    ],
  },
  {
    slug: "casa-nova-cozinha-e-rotina-pratica",
    titulo: "Seleção Casa Nova: Essenciais de Cozinha e Limpeza Prática",
    tituloSeo: "Seleção Casa Nova: Air Fryers, Cafeteiras e Aspiradores Robôs",
    metaDescription:
      "Curadoria organizada por ambiente para quem está montando casa nova ou lista de casamento: air fryers, cafeteiras e robôs aspiradores verificados.",
    resumo:
      "Seleção editorial para montar a rotina doméstica sem compras impulsivas: escolha por espaço disponível, voltagem e frequência de uso.",
    sazonalidade: "Edição Especial · Casa Nova & Lista de Presentes",
    validadeEditorial: "2027-06-30",
    proximaRevisao: "2027-03-01",
    status: "publicado",
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "Montar a primeira cozinha ou renovar eletroportáteis para uma mudança costuma gerar compras repetidas ou incompatíveis com a voltagem do imóvel. Esta seleção agrupa modelos consolidados do nosso catálogo em três blocos objetivos de uso diário.",
    ],
    grupos: [
      {
        id: "preparo-rapido-bancada",
        titulo: "01 · Preparo rápido no dia a dia (Air Fryers)",
        descricao:
          "Três perfis distintos para começar certo: compacta quadrada de 4 L para casais, cesto amplo de 5 L com 1900 W para famílias ou Oven 12 L para substituir forno pequeno.",
        produtoIds: [
          "mondial-afn-40-bi",
          "mondial-afn-50-bi",
          "mondial-afon-12l-bi",
        ],
      },
      {
        id: "cantinho-do-cafe",
        titulo: "02 · Cantinho do café (Espresso, Multibebidas ou Coado)",
        descricao:
          "Escolha conforme o hábito matinal da casa — da cápsula espresso ultracompacta ao coado com filtro permanente reutilizável.",
        produtoIds: [
          "nespresso-essenza-mini",
          "dolce-gusto-genio-s",
          "electrolux-ecm10",
        ],
      },
      {
        id: "manutencao-piso",
        titulo: "03 · Manutenção diária dos pisos (Aspiradores Robôs)",
        descricao:
          "Modelos para manter poeira e pelos sob controle entre faxinas completas, cobrindo mapeamento a laser LDS ou perfil ultra slim de 7 cm.",
        produtoIds: [
          "xiaomi-robot-vacuum-s20",
          "kabum-smart-700",
          "electrolux-erb20",
        ],
      },
    ],
    checklistCompra: [
      "Confirme a voltagem exata do novo endereço (127V ou 220V) antes de comprar qualquer eletroportátil.",
      "Em air fryers acima de 1500 W (127V), verifique se a cozinha possui tomada de 20 A adequada.",
      "Meça o vão dos móveis novos antes de escolher o aspirador robô e o nicho livre para a cafeteira.",
      "Consulte prazos de entrega e política de troca em caso de presente repetido.",
    ],
    faq: [
      {
        pergunta: "Air fryer e cafeteira de cápsula podem ligar na mesma tomada com benjamim?",
        resposta:
          "Não é recomendável. Aparelhos com resistência elétrica de alta potência devem ser ligados diretamente em tomadas dedicadas e compatíveis com a corrente especificada no manual.",
      },
      {
        pergunta: "Por que a seleção traz modelos de entrada e avançados juntos?",
        resposta:
          "Porque cada casa nova tem prioridades diferentes: quem cozinha pouco pode investir em uma air fryer de 4 L e priorizar um robô aspirador a laser para economizar tempo na limpeza.",
      },
    ],
    rankingsRelacionados: [
      "melhores-air-fryers",
      "melhores-cafeteiras",
      "melhores-aspiradores-robo",
    ],
    guiasRelacionados: [
      "como-escolher-air-fryer",
      "como-escolher-aspirador-robo",
    ],
  },
  {
    slug: "presentes-uteis-para-casa-e-tecnologia",
    titulo: "Guia de Presentes Úteis: Ideias Práticas para Casa, Estudo e Lazer",
    tituloSeo: "Presentes Úteis para Casa e Tecnologia: Kits por Perfil",
    metaDescription:
      "Ideias práticas de presentes para diferentes perfis e orçamentos — de fones Bluetooth e cafeteiras compactas a periféricos gamer e eletroportáteis.",
    resumo:
      "Escolher presente fica mais fácil quando você parte do hábito de quem vai receber. Separamos sugestões úteis do nosso catálogo em 3 perfis reais.",
    sazonalidade: "Guia Permanente · Presentes & Datas Especiais",
    validadeEditorial: "2027-12-31",
    proximaRevisao: "2027-06-01",
    status: "publicado",
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "Dar um presente útil evita itens esquecidos na gaveta. Em vez de listar produtos aleatórios, agrupamos opções reais do catálogo do Crivo Certo em três perfis fáceis de identificar: quem ama café e cozinha prática, quem vive com fone no ouvido e quem curte jogos ou trabalha no PC.",
      "Não exibimos preços fixos porque promoções e fretes mudam todos os dias — clique na loja de sua preferência para conferir o valor ao vivo e a entrega para sua região.",
    ],
    grupos: [
      {
        id: "presentes-cafe-e-cozinha",
        titulo: "01 · Para quem ama café e praticidade na cozinha",
        descricao:
          "Presentes com alto uso diário: cafeteira compacta de 19 bar, máquina multibebidas para toda a família ou air fryer quadrada de 4 L.",
        produtoIds: [
          "nespresso-essenza-mini",
          "dolce-gusto-genio-s",
          "mondial-afn-40-bi",
        ],
      },
      {
        id: "presentes-musica-e-foco",
        titulo: "02 · Para quem ouve música, estuda ou viaja",
        descricao:
          "Fones sem fio para diferentes bolsos e gostos — do TWS compacto resistente a respingos até on-ear de 57 h e over-ear com ANC.",
        produtoIds: [
          "qcy-t13-enc",
          "jbl-tune-520bt",
          "anker-soundcore-q30",
        ],
      },
      {
        id: "presentes-setup-e-games",
        titulo: "03 · Para quem joga ou passa horas no computador",
        descricao:
          "Periféricos que melhoram o uso na hora: mouse sem fio de baixa latência, teclado mecânico ABNT2 e headset leve multiplataforma.",
        produtoIds: [
          "logitech-g305-lightspeed",
          "redragon-kumara-k552",
          "hyperx-cloud-stinger-2",
        ],
      },
    ],
    checklistCompra: [
      "Para cafeteiras e air fryers, confirme antes qual é a voltagem da casa da pessoa presenteada (127V ou 220V).",
      "Verifique a política de troca da loja parceira e guarde a nota fiscal digital.",
      "Se o presente for para PC/console, confirme se o headset usa conexão P3 compatível.",
    ],
    faq: [
      {
        pergunta: "Qual é o presente mais seguro quando não sei a voltagem da casa da pessoa?",
        resposta:
          "Fones Bluetooth, mouses, teclados e headsets não dependem de voltagem 127V/220V (carregam via USB ou pilha), eliminando o risco de erro na compra.",
      },
      {
        pergunta: "Esses presentes servem tanto para o Dia das Mães, Dia dos Pais quanto Natal?",
        resposta:
          "Sim! Por serem organizados por hábito real de uso, funcionam durante o ano todo e são revisados periodicamente.",
      },
    ],
    rankingsRelacionados: [
      "melhores-cafeteiras",
      "melhores-fones-bluetooth",
      "melhor-mouse-para-fps",
    ],
    guiasRelacionados: [
      "como-escolher-fone-bluetooth",
      "como-escolher-air-fryer",
    ],
  },
  ...selecoesEditoriaisExpansao,
]
