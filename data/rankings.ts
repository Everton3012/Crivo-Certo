import { rankingsExpansao } from "@/data/rankings-expansao"
import { rankingsExpansaoV2A } from "@/data/rankings-expansao-v2-a"
import { rankingsExpansaoV2B } from "@/data/rankings-expansao-v2-b"
import { rankingsExpansaoV3A } from "@/data/rankings-expansao-v3-a"
import { rankingsExpansaoV3B } from "@/data/rankings-expansao-v3-b"
import type { Ranking } from "@/lib/validators/catalogo"

const DATA_CURADORIA = "2026-12-24"

const NOTA_METODOLOGIA_PADRAO =
  "Não realizamos testes físicos em laboratório. Nossa curadoria compara exclusivamente especificações oficiais divulgadas pelos fabricantes, recursos técnicos, ergonomia, compatibilidade e critérios práticos de compra para o mercado brasileiro. Não exibimos preços, descontos ou avaliações fictícias — consulte os valores e a disponibilidade atualizados diretamente nas lojas parceiras."

export const rankings: Ranking[] = [
  // ===========================================================================
  // 1. TOP 10 AIR FRYERS
  // ===========================================================================
  {
    id: "melhores-air-fryers",
    categoriaSlug: "casa-e-cozinha",
    slug: "melhores-air-fryers",
    titulo: "Top 10 Melhores Air Fryers para Comprar no Brasil",
    tituloSeo: "Top 10 Melhores Air Fryers: Comparativo de Litros e Potência",
    metaDescription:
      "Compare 10 modelos de air fryer vendidos no Brasil (Mondial, Philips Walita, Electrolux, Oster, Arno e Philco) por capacidade, potência, painel e formato.",
    subtitulo:
      "Modelos compactos de 4 L, opções família com cesto amplo e air fryers Oven de 12 L selecionados por especificações oficiais.",
    queryReferencia: "melhor air fryer",
    palavraChavePrincipal: "melhor air fryer",
    status: "publicado",
    destaqueHome: true,
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "Escolher uma air fryer no Brasil ficou mais complexo com a variedade de capacidades (de 4 L a 12 L), formatos de cesto e versões tipo forno (Oven). Um modelo excelente para um casal pode ficar pequeno para uma família, enquanto um equipamento de 2200 W exige atenção extra na tomada da cozinha.",
      "Nesta seleção reunimos 10 modelos reais comercializados oficialmente no país por marcas consolidadas — Mondial, Philips Walita, Electrolux, Oster, Arno e Philco — organizados para ajudar você a comparar capacidade útil, potência nominal, tipo de painel e perfil de uso antes de conferir as ofertas nas lojas parceiras.",
    ],
    criteriosSelecao: [
      "Capacidade total e formato do cesto (quadrado, redondo ou forno com assadeiras).",
      "Potência nominal em watts compatível com o volume interno do aparelho.",
      "Facilidade de uso e limpeza (painel mecânico vs. digital touch e revestimento antiaderente).",
      "Presença de marca, garantia e rede de assistência técnica no Brasil.",
      "Variedade de perfis: compacto, família, digital, multifuncional Oven e entrada.",
    ],
    notaMetodologia: NOTA_METODOLOGIA_PADRAO,
    colunasComparativo: ["Capacidade", "Potência", "Painel"],
    itens: [
      {
        posicao: 1,
        produtoId: "mondial-afn-40-bi",
        seloPerfil: "Destaque custo-benefício 4 L",
        notaEditorial:
          "Combina cesto quadrado de 4 L com 1500 W de potência e painel mecânico direto, sendo uma das configurações mais equilibradas para uso diário de casais.",
      },
      {
        posicao: 2,
        produtoId: "mondial-afn-50-bi",
        seloPerfil: "Melhor cesto amplo de 5 L",
        notaEditorial:
          "Para famílias que preferem cesto tradicional em vez de forno, entrega 5 L quadrados aliados a 1900 W para acelerar o preparo de porções maiores.",
      },
      {
        posicao: 3,
        produtoId: "philips-walita-ri9252",
        seloPerfil: "Destaque digital e garantia",
        notaEditorial:
          "Referência histórica em tecnologia de circulação de ar (RapidAir), traz painel digital touch e 2 anos de garantia de fábrica.",
      },
      {
        posicao: 4,
        produtoId: "electrolux-eaf50",
        seloPerfil: "Design minimalista 5 L",
        notaEditorial:
          "Equilibra visual limpo com boa potência de 1800 W e volume de 5 L para quem prioriza estética e praticidade na bancada.",
      },
      {
        posicao: 5,
        produtoId: "oster-ofrt520",
        seloPerfil: "Compacta com acabamento inox",
        notaEditorial:
          "Boa escolha para bancadas menores que ainda precisam de 4,6 L de espaço interno sem abrir mão de detalhes em aço inox.",
      },
      {
        posicao: 6,
        produtoId: "arno-afd7",
        seloPerfil: "Maior cesto tradicional",
        notaEditorial:
          "Com 7,5 L em formato de cesto único e painel digital, atende bem famílias grandes que querem preparar tudo em uma única leva.",
      },
      {
        posicao: 7,
        produtoId: "mondial-afon-12l-bi",
        seloPerfil: "Oven 2 em 1 (cesto + assadeiras)",
        notaEditorial:
          "Diferencia-se ao reunir um cesto removível de 5 L e 3 assadeiras rasas no gabinete de 12 L, com potência elevada (2000 W / 2200 W).",
      },
      {
        posicao: 8,
        produtoId: "electrolux-eaf90",
        seloPerfil: "Oven com espeto giratório",
        notaEditorial:
          "Ótima alternativa para assar aves inteiras ou receitas em vários níveis, com visor frontal para acompanhar o ponto sem abrir a porta.",
      },
      {
        posicao: 9,
        produtoId: "oster-ofrt780",
        seloPerfil: "Oven multifuncional 1800 W",
        notaEditorial:
          "Reúne funções de air fryer, forno compacto e desidratador com painel digital touch em um gabinete de 12 L.",
      },
      {
        posicao: 10,
        produtoId: "philco-pfr15p",
        seloPerfil: "Opção compacta simples",
        notaEditorial:
          "Modelo direto com 4 L na cuba (3,2 L úteis no cesto) e 1500 W de potência para quem busca praticidade no preparo de porções individuais.",
      },
    ],
    faq: [
      {
        pergunta: "Air fryer de 4 litros é suficiente para uma família?",
        resposta:
          "Modelos de 4 L costumam atender bem de 1 a 3 pessoas. Para famílias de 4 pessoas ou quem gosta de preparar porções maiores de uma vez, vale priorizar cestos de 5 L a 7,5 L ou modelos Oven de 12 L.",
      },
      {
        pergunta: "Cesto quadrado faz diferença em relação ao cesto redondo?",
        resposta:
          "Sim. Para um mesmo volume em litros, o formato quadrado geralmente oferece maior área útil plana, facilitando acomodar carnes, legumes ou salgados lado a lado sem empilhar.",
      },
      {
        pergunta: "Qual a diferença entre air fryer de cesto e modelo Oven?",
        resposta:
          "As de cesto são mais simples de lavar e práticas para porções rápidas do dia a dia. As Oven (forno) têm capacidade maior (geralmente 12 L), visor frontal e assadeiras, sendo mais versáteis para assar em vários níveis.",
      },
      {
        pergunta: "É importante conferir a voltagem antes de comprar?",
        resposta:
          "Sim. Air fryers não são bivolt e têm potência alta (entre 1400 W e 2200 W). Verifique sempre se o modelo escolhido é 127V ou 220V e se a tomada da sua cozinha comporta a corrente necessária.",
      },
    ],
    conclusao: [
      "Para a maioria das casas brasileiras, modelos entre 4 L e 5 L com 1500 W a 1900 W entregam o melhor equilíbrio entre espaço na bancada, consumo e praticidade. Se você cozinha para muitas pessoas ou quer substituir um forno elétrico pequeno, considere as opções de 7,5 L ou 12 L Oven.",
      "Antes de finalizar a compra em lojas como Mercado Livre, Shopee ou Amazon, confirme a voltagem correta (127V ou 220V), o tipo de cesto e as dimensões externas em relação à sua bancada.",
    ],
    guiasRelacionados: ["como-escolher-air-fryer"],
    comparativosRelacionados: ["air-fryer-digital-ou-analogica"],
    rankingsRelacionados: ["melhores-cafeteiras", "melhores-aspiradores-robo"],
  },

  // ===========================================================================
  // 2. MELHORES CELULARES CUSTO-BENEFÍCIO
  // ===========================================================================
  {
    id: "melhores-celulares-custo-beneficio",
    categoriaSlug: "celulares",
    slug: "melhores-celulares-custo-beneficio",
    titulo: "5 Melhores Celulares Custo-Benefício para Comprar",
    tituloSeo: "Melhores Celulares Custo-Benefício: Comparativo de Specs",
    metaDescription:
      "Compare Galaxy A55, Galaxy A35, Moto G84, Moto G54 e Redmi Note 13 5G por tela, câmeras com OIS, memória, bateria e política de atualizações.",
    subtitulo:
      "Intermediários com 5G, tela de 120 Hz e bateria de 5.000 mAh comparados de forma transparente pelas fichas técnicas oficiais.",
    queryReferencia: "melhor celular custo beneficio",
    palavraChavePrincipal: "melhor celular custo-benefício",
    status: "publicado",
    destaqueHome: true,
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "Na faixa intermediária, os detalhes que mais impactam o uso diário nem sempre aparecem em destaque no anúncio: tipo de painel (AMOLED/pOLED vs. IPS), presença de estabilização óptica (OIS) na câmera principal, proteção contra água e quantos anos de atualização de Android a marca promete.",
      "Selecionamos cinco modelos populares no Brasil — da Samsung, Motorola e Xiaomi — comparando suas fichas técnicas oficiais para que você escolha com clareza de acordo com suas prioridades.",
    ],
    criteriosSelecao: [
      "Qualidade da tela (resolução FHD+, taxa de atualização de 120 Hz e tecnologia do painel).",
      "Memória RAM e armazenamento interno (priorizando versões com 8 GB / 256 GB quando disponíveis).",
      "Estabilização óptica (OIS) na câmera principal e qualidade da frontal.",
      "Política oficial de atualizações de segurança e sistema operacional.",
      "Construção, peso e proteção contra água/poeira (IP52, IP54 ou IP67).",
    ],
    notaMetodologia: NOTA_METODOLOGIA_PADRAO,
    colunasComparativo: ["Tela", "Processador", "Bateria / Proteção"],
    itens: [
      {
        posicao: 1,
        produtoId: "samsung-galaxy-a55-5g",
        seloPerfil: "Conjunto mais completo",
        notaEditorial:
          "Destaca-se pela estrutura em alumínio com vidro, IP67, câmera principal com OIS, frontal de 32 MP e suporte prolongado de atualizações Samsung.",
      },
      {
        posicao: 2,
        produtoId: "samsung-galaxy-a35-5g",
        seloPerfil: "IP67 por menos que o A55",
        notaEditorial:
          "Mantém a tela Super AMOLED de 120 Hz, câmera de 50 MP com OIS e certificação IP67, trocando as laterais de alumínio por plástico.",
      },
      {
        posicao: 3,
        produtoId: "motorola-moto-g84-5g",
        seloPerfil: "Mais leve com 256 GB",
        notaEditorial:
          "Ideal para quem prioriza conforto na mão (~166 g), painel pOLED de 120 Hz, 8 GB/256 GB de fábrica e carregador de 30 W na caixa.",
      },
      {
        posicao: 4,
        produtoId: "xiaomi-redmi-note-13-5g",
        seloPerfil: "Tela ampla e carga de 33 W",
        notaEditorial:
          "Traz tela AMOLED de 6,67\" e carregamento rápido de 33 W; vale ficar atento à ausência de OIS e diferenciar a versão 5G da 4G.",
      },
      {
        posicao: 5,
        produtoId: "motorola-moto-g54-5g",
        seloPerfil: "5G mais acessível",
        notaEditorial:
          "Entrega conectividade 5G e estabilização óptica na câmera principal; dê preferência à versão de 8 GB de RAM para melhor longevidade.",
      },
    ],
    faq: [
      {
        pergunta: "Vale priorizar 128 GB ou 256 GB de armazenamento?",
        resposta:
          "Com fotos em alta resolução, apps de banco e mensagens, 256 GB oferecem folga maior para 2 ou 3 anos de uso sem depender tanto de limpeza frequente ou nuvem paga.",
      },
      {
        pergunta: "O que significa OIS na câmera do celular?",
        resposta:
          "OIS (Optical Image Stabilization) é a estabilização óptica física da lente. Ela reduz tremidos em fotos noturnas e deixa vídeos caminhando significativamente mais estáveis.",
      },
      {
        pergunta: "Qual a diferença prática entre IP54 e IP67?",
        resposta:
          "IP54 indica proteção básica contra poeira limitada e respingos leves. IP67 oferece vedação completa contra poeira e resistência à imersão temporária em água doce em condições de teste de laboratório.",
      },
    ],
    conclusao: [
      "Se longevidade e resistência à água forem prioridades, Galaxy A55 e A35 saem à frente. Para leveza e 256 GB diretos na caixa, o Moto G84 se destaca; já quem busca economia com 5G encontra boas alternativas no Moto G54 (8 GB) e no Redmi Note 13 5G.",
      "Ao clicar nas lojas parceiras, confirme sempre a capacidade de RAM/armazenamento, a versão 5G/4G e a garantia nacional do anúncio.",
    ],
    guiasRelacionados: ["como-escolher-celular-custo-beneficio"],
    comparativosRelacionados: [],
    rankingsRelacionados: ["melhores-fones-bluetooth", "melhores-notebooks-para-estudar"],
  },

  // ===========================================================================
  // 3. MELHORES NOTEBOOKS PARA ESTUDAR
  // ===========================================================================
  {
    id: "melhores-notebooks-para-estudar",
    categoriaSlug: "informatica",
    slug: "melhores-notebooks-para-estudar",
    titulo: "5 Melhores Notebooks para Estudar e Trabalhar",
    tituloSeo: "Melhores Notebooks para Estudar: Comparativo de Linhas",
    metaDescription:
      "Compare Acer Aspire 5, Lenovo IdeaPad, Samsung Galaxy Book4, Dell Inspiron 15 e Asus Vivobook 15 avaliando tela, RAM, SSD e upgrades.",
    subtitulo:
      "Linhas confiáveis de 15,6\" com SSD NVMe e foco em estudos, aulas online, leitura de PDFs e multitarefa.",
    queryReferencia: "melhor notebook para estudar",
    palavraChavePrincipal: "melhor notebook para estudar",
    status: "publicado",
    destaqueHome: true,
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "Para estudar com tranquilidade, não é necessário investir em um notebook gamer caro — mas evitar configurações obsoletas (como 4 GB de RAM ou armazenamento eMMC/HD mecânico) faz toda a diferença na fluidez diária.",
      "Como fabricantes vendem dezenas de submodelos (SKUs) dentro da mesma linha no Brasil, este ranking compara as cinco linhas mais sólidas para estudantes destacando o que você deve conferir no código exato do anúncio antes de comprar.",
    ],
    criteriosSelecao: [
      "Mínimo recomendado de 8 GB de memória RAM e armazenamento em SSD NVMe.",
      "Conforto visual (priorizando telas 15,6\" Full HD e painéis IPS quando disponíveis).",
      "Possibilidade de upgrade futuro de RAM ou SSD para aumentar a vida útil.",
      "Ergonomia de teclado (padrão ABNT2) e portabilidade para mochila.",
      "Suporte técnico e presença oficial da marca no Brasil.",
    ],
    notaMetodologia: NOTA_METODOLOGIA_PADRAO,
    colunasComparativo: ["Tela", "Memória RAM", "Armazenamento"],
    itens: [
      {
        posicao: 1,
        produtoId: "acer-aspire-5",
        seloPerfil: "Melhor para upgrades futuros",
        notaEditorial:
          "Combina tela Full HD (com opções IPS) e boa facilidade de expansão de memória e SSD em vários SKUs comercializados no Brasil.",
      },
      {
        posicao: 2,
        produtoId: "lenovo-ideapad-slim-3",
        seloPerfil: "Equilíbrio e teclado ABNT2",
        notaEditorial:
          "Oferece digitação confortável e ampla variedade de configurações; prefira sempre os SKUs com tela Full HD em vez de HD TN.",
      },
      {
        posicao: 3,
        produtoId: "samsung-galaxy-book4",
        seloPerfil: "Mais fino e elegante",
        notaEditorial:
          "Excelente para quem carrega na mochila diariamente e usa celular Galaxy; atenção apenas à RAM soldada em vários modelos da linha.",
      },
      {
        posicao: 4,
        produtoId: "dell-inspiron-15",
        seloPerfil: "Confiabilidade e suporte",
        notaEditorial:
          "Traz ergonomia sólida com dobradiça inclinável e versões com tela de 120 Hz, além da rede de suporte tradicional da Dell.",
      },
      {
        posicao: 5,
        produtoId: "asus-vivobook-15",
        seloPerfil: "Visual moderno e bordas finas",
        notaEditorial:
          "Agradável para dividir tela entre PDF e editor de texto; confirme se o anúncio é do Vivobook 15 tradicional ou da linha Go.",
      },
    ],
    faq: [
      {
        pergunta: "8 GB de RAM ainda são suficientes para estudar?",
        resposta:
          "Para aulas online, editores de texto, planilhas, PDFs e várias abas no navegador, 8 GB atendem bem. Se o curso exigir programação pesada, máquinas virtuais ou edição de vídeo, priorize 16 GB ou um modelo com slot livre para upgrade.",
      },
      {
        pergunta: "SSD de 256 GB ou 512 GB: qual escolher?",
        resposta:
          "256 GB bastam para quem usa Google Docs e arquivos na nuvem. Se pretende guardar muitos vídeos, softwares técnicos ou jogos leves localmente, 512 GB trazem mais tranquilidade.",
      },
      {
        pergunta: "Notebook com Linux vale a pena para estudante?",
        resposta:
          "Costuma ter preço menor que o mesmo hardware com Windows pré-instalado. Se você já usa navegador, ferramentas web e LibreOffice, ou sabe instalar seu sistema preferido, pode gerar boa economia.",
      },
    ],
    conclusao: [
      "Acer Aspire 5 e Dell Inspiron 15 se destacam para quem quer longevidade com opção de upgrade. O Samsung Galaxy Book4 brilha em portabilidade, enquanto Lenovo IdeaPad e Asus Vivobook 15 entregam ótimo equilíbrio cotidiano.",
      "Sempre abra a ficha técnica do anúncio parceiro para checar o código completo do modelo (SKU), tipo de painel (Full HD/IPS vs. TN), quantidade de RAM e se o sistema é Windows ou Linux.",
    ],
    guiasRelacionados: ["como-escolher-notebook-para-estudar"],
    comparativosRelacionados: ["teclado-mecanico-ou-membrana"],
    rankingsRelacionados: ["melhores-celulares-custo-beneficio", "melhores-fones-bluetooth"],
  },

  // ===========================================================================
  // 4. MELHORES FONES BLUETOOTH
  // ===========================================================================
  {
    id: "melhores-fones-bluetooth",
    categoriaSlug: "tecnologia",
    slug: "melhores-fones-bluetooth",
    titulo: "5 Melhores Fones Bluetooth (Over-Ear, On-Ear e TWS)",
    tituloSeo: "Melhores Fones Bluetooth: Anker, Edifier, JBL, Samsung e QCY",
    metaDescription:
      "Compare Anker Soundcore Q30, Edifier W820NB Plus, JBL Tune 520BT, Galaxy Buds FE e QCY T13 por bateria, ANC, formato e conectividade.",
    subtitulo:
      "Opções intra-auriculares compactas e headphones de longa duração analisadas pelas especificações oficiais.",
    queryReferencia: "melhores fones bluetooth",
    palavraChavePrincipal: "melhores fones bluetooth",
    status: "publicado",
    destaqueHome: true,
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "Não existe um único fone Bluetooth ideal para todo mundo: quem anda de ônibus ou avião valoriza cancelamento ativo de ruído (ANC), quem faz caminhada prefere TWS compacto com IPX4, e quem trabalha no computador prioriza conexão multiponto e conforto prolongado.",
      "Reunimos cinco modelos de referência no Brasil cobrindo os três formatos principais — over-ear, on-ear e intra-auricular TWS — com comparação objetiva de autonomia, recursos e pontos de atenção.",
    ],
    criteriosSelecao: [
      "Autonomia de bateria declarada (com e sem ANC ativado).",
      "Presença de cancelamento ativo de ruído (ANC) ou isolamento passivo.",
      "Ergonomia e formato (over-ear, on-ear e TWS com/sem abas).",
      "Qualidade de ecossistema e aplicativos (equalizador, multiponto, modo jogo).",
      "Disponibilidade e reputação da fabricante no Brasil.",
    ],
    notaMetodologia: NOTA_METODOLOGIA_PADRAO,
    colunasComparativo: ["Formato", "Bateria", "Cancelamento de Ruído"],
    itens: [
      {
        posicao: 1,
        produtoId: "anker-soundcore-q30",
        seloPerfil: "Destaque ANC e bateria",
        notaEditorial:
          "Entrega ANC híbrido com 3 modos, conexão multiponto, app completo com equalizador e até 40 h com cancelamento ligado (60 h desligado).",
      },
      {
        posicao: 2,
        produtoId: "edifier-w820nb-plus",
        seloPerfil: "Conforto e Hi-Res Audio",
        notaEditorial:
          "Ótimo para longas horas em frente ao computador, com áudio equilibrado, suporte via cabo USB-C e modo jogo de baixa latência.",
      },
      {
        posicao: 3,
        produtoId: "jbl-tune-520bt",
        seloPerfil: "On-ear leve e durável",
        notaEditorial:
          "Com até 57 horas de bateria, Bluetooth 5.3 e conexão multiponto, é excelente para quem prefere fone dobrável sem ANC.",
      },
      {
        posicao: 4,
        produtoId: "samsung-galaxy-buds-fe",
        seloPerfil: "Melhor TWS com ANC",
        notaEditorial:
          "Formato compacto com abas de fixação firme e cancelamento ativo eficiente, com vantagem extra para quem usa celular Samsung.",
      },
      {
        posicao: 5,
        produtoId: "qcy-t13-enc",
        seloPerfil: "TWS de entrada econômico",
        notaEditorial:
          "Combina até 40 horas totais com o estojo, proteção IPX4 e aplicativo de customização — confira a diferença entre versão ENC e ANC.",
      },
    ],
    faq: [
      {
        pergunta: "Qual a diferença entre ENC e ANC em fones Bluetooth?",
        resposta:
          "ANC (Active Noise Cancellation) reduz o ruído externo que *você* ouve enquanto escuta música ou estuda. ENC (Environmental Noise Cancellation) atua apenas nos microfones para diminuir o barulho de fundo que *outras pessoas* escutam em ligações.",
      },
      {
        pergunta: "Posso conectar um fone multiponto no celular e no notebook ao mesmo tempo?",
        resposta:
          "Sim. Modelos com conexão multiponto (como Soundcore Q30 e JBL Tune 520BT) ficam pareados em dois dispositivos simultaneamente e alternam o áudio automaticamente quando entra uma chamada.",
      },
      {
        pergunta: "Qual formato é melhor para academia?",
        resposta:
          "Intra-auriculares TWS com certificação contra suor (como IPX4 no QCY T13) costumam ser mais confortáveis e estáveis do que headphones over-ear grandes, que acumulam calor.",
      },
    ],
    conclusao: [
      "Para foco em trabalho, estudo e viagens, Anker Soundcore Q30 e Edifier W820NB Plus entregam ótimo conjunto com ANC. Quem prefere leveza sem fio no bolso fica bem servido por Galaxy Buds FE (com ANC) ou QCY T13 (entrada).",
      "Antes de comprar, verifique o código exato da variante (ex.: W820NB vs. W820NB Plus, QCY T13 ENC vs. T13 ANC) nas lojas parceiras.",
    ],
    guiasRelacionados: ["como-escolher-fone-bluetooth"],
    comparativosRelacionados: ["fone-intra-auricular-ou-over-ear"],
    rankingsRelacionados: ["melhores-celulares-custo-beneficio", "melhor-headset-custo-beneficio"],
  },

  // ===========================================================================
  // 5. MELHORES ASPIRADORES ROBÔS
  // ===========================================================================
  {
    id: "melhores-aspiradores-robo",
    categoriaSlug: "eletrodomesticos",
    slug: "melhores-aspiradores-robo",
    titulo: "5 Melhores Aspiradores Robôs para Casa",
    tituloSeo: "Melhores Aspiradores Robôs: Laser LDS vs. Entrada",
    metaDescription:
      "Compare Xiaomi Robot Vacuum S20, KaBuM! Smart 700, WAP Robot W400, Electrolux ERB20 e WAP Robot W100 por navegação, sucção e autonomia.",
    subtitulo:
      "Do modelo básico para poeira leve aos robôs com mapeamento a laser LDS e alta sucção para pelos de pets.",
    queryReferencia: "melhor aspirador robo",
    palavraChavePrincipal: "melhor aspirador robô",
    status: "publicado",
    destaqueHome: true,
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "A maior diferença entre um aspirador robô de entrada e um modelo intermediário está na navegação. Robôs aleatórios mantêm a poeira leve sob controle em cômodos pequenos, mas podem repetir trajetos; já modelos com mapeamento a laser (LDS) limpam por cômodo em rotas organizadas e retornam sozinhos à base.",
      "Esta seleção compara cinco modelos reais vendidos no Brasil cobrindo necessidades distintas: pelos de pets, mapeamento inteligente, móveis baixos e primeiro contato econômico.",
    ],
    criteriosSelecao: [
      "Tipo de navegação (aleatória vs. giroscópio/laser LDS 360°).",
      "Capacidade de sucção e tamanho dos reservatórios de pó e água.",
      "Altura do aparelho (impacta acesso sob camas e sofás).",
      "Base de carregamento automático e controle via aplicativo/assistente de voz.",
      "Presença de filtro HEPA e facilidade de manutenção.",
    ],
    notaMetodologia: NOTA_METODOLOGIA_PADRAO,
    colunasComparativo: ["Navegação", "Sucção", "Reservatórios"],
    itens: [
      {
        posicao: 1,
        produtoId: "xiaomi-robot-vacuum-s20",
        seloPerfil: "Destaque pets e mapeamento",
        notaEditorial:
          "Sucção de 5.000 Pa aliada ao mapeamento a laser LDS 360° e rotas inteligentes em Y para passagem de pano mais consistente.",
      },
      {
        posicao: 2,
        produtoId: "kabum-smart-700",
        seloPerfil: "Laser LDS + reservatório 600 ml",
        notaEditorial:
          "Traz mapeamento LDS, filtro HEPA, controle eletrônico de água em 3 níveis e um dos maiores depósitos de pó (600 ml) da categoria.",
      },
      {
        posicao: 3,
        produtoId: "wap-robot-w400",
        seloPerfil: "Intermediário nacional",
        notaEditorial:
          "Opção 3 em 1 com base automática de carregamento e ampla disponibilidade de peças e suporte da WAP no Brasil.",
      },
      {
        posicao: 4,
        produtoId: "electrolux-erb20",
        seloPerfil: "Melhor para móveis baixos (7 cm)",
        notaEditorial:
          "Com apenas 7 cm de altura, controle remoto físico e filtro HEPA, alcança áreas sob móveis onde robôs com torre laser não entram.",
      },
      {
        posicao: 5,
        produtoId: "wap-robot-w100",
        seloPerfil: "Entrada para poeira leve",
        notaEditorial:
          "Simples e acessível para conhecer a automação doméstica em ambientes pequenos e sem tapetes altos.",
      },
    ],
    faq: [
      {
        pergunta: "Aspirador robô substitui completamente a faxina pesada?",
        resposta:
          "Não. Ele é excelente para manutenção diária (poeira fina, cabelos, pelos de pets e migalhas), mantendo a casa limpa por mais tempo e reduzindo a frequência da faxina manual completa.",
      },
      {
        pergunta: "Por que a altura do robô importa?",
        resposta:
          "Robôs com torre laser LDS geralmente medem cerca de 9,5 cm a 10,5 cm de altura. Se o vão sob seu sofá ou cama for menor, um modelo slim (como o Electrolux ERB20 de 7 cm) consegue limpar lá embaixo.",
      },
      {
        pergunta: "Mapeamento a laser realmente vale a diferença?",
        resposta:
          "Em apartamentos e casas com vários cômodos, sim. O laser LDS permite criar paredes virtuais, escolher cômodos específicos pelo app e evita que o robô fique batendo aleatoriamente em móveis.",
      },
    ],
    conclusao: [
      "Se você tem pets ou vários cômodos, priorize Xiaomi Robot Vacuum S20 ou KaBuM! Smart 700 pelo mapeamento a laser e retorno automático à base. Para espaços compactos com móveis baixos ou orçamento inicial restrito, Electrolux ERB20 e WAP W100 cumprem bem o papel básico.",
      "Meça o vão livre dos seus móveis e verifique a compatibilidade de voltagem da base antes de concluir a compra.",
    ],
    guiasRelacionados: ["como-escolher-aspirador-robo"],
    comparativosRelacionados: [],
    rankingsRelacionados: ["melhores-air-fryers", "melhores-cafeteiras"],
  },

  // ===========================================================================
  // 6. MELHORES CAFETEIRAS
  // ===========================================================================
  {
    id: "melhores-cafeteiras",
    categoriaSlug: "casa-e-cozinha",
    slug: "melhores-cafeteiras",
    titulo: "5 Melhores Cafeteiras (Cápsulas, Espresso e Coado)",
    tituloSeo: "Melhores Cafeteiras: Nespresso, Dolce Gusto, Oster e Filtro",
    metaDescription:
      "Compare Nespresso Essenza Mini, Dolce Gusto Genio S, Oster PrimaLatte, Electrolux ECM10 e Mondial C-08 por tipo de bebida, pressão e praticidade.",
    subtitulo:
      "Guia comparativo entre cápsulas de espresso, multibebidas, semiautomática com leite e cafeteiras elétricas tradicionais.",
    queryReferencia: "melhor cafeteira",
    palavraChavePrincipal: "melhor cafeteira",
    status: "publicado",
    destaqueHome: true,
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "A melhor cafeteira depende inteiramente do ritual de café da sua casa. Quem toma uma xícara rápida antes de sair costuma preferir cápsulas; já quem prepara café preto em quantidade para a manhã toda economiza muito com uma cafeteira elétrica de filtro.",
      "Nesta curadoria reunimos cinco modelos populares no Brasil representando cada categoria principal, detalhando pressão, capacidade, compatibilidade e rotina de limpeza.",
    ],
    criteriosSelecao: [
      "Sistema de extração (cápsula espresso, cápsula multibebidas, semiautomática 3 em 1 ou filtro).",
      "Pressão nominal da bomba (15 bar ou 19 bar nos modelos de extração sob pressão).",
      "Capacidade do reservatório de água/jarra e espaço ocupado na bancada.",
      "Custo recorrente de insumos (cápsulas vs. café moído e filtro reutilizável).",
      "Facilidade de higienização no dia a dia.",
    ],
    notaMetodologia: NOTA_METODOLOGIA_PADRAO,
    colunasComparativo: ["Sistema", "Pressão / Potência", "Capacidade"],
    itens: [
      {
        posicao: 1,
        produtoId: "nespresso-essenza-mini",
        seloPerfil: "Melhor espresso compacto",
        notaEditorial:
          "Combina bomba de 19 bar, aquecimento em ~25 segundos e corpo ultracompacto compatível com cápsulas Nespresso Original.",
      },
      {
        posicao: 2,
        produtoId: "dolce-gusto-genio-s",
        seloPerfil: "Melhor multibebidas",
        notaEditorial:
          "Prepara bebidas quentes e frias (cafés, achocolatados, cappuccinos e chás) com função XL de até 300 ml.",
      },
      {
        posicao: 3,
        produtoId: "oster-primalatte",
        seloPerfil: "Melhor para cappuccino com leite fresco",
        notaEditorial:
          "Semiautomática 3 em 1 (pó, sachê e adaptador Nespresso conforme versão) com espumação automática de leite.",
      },
      {
        posicao: 4,
        produtoId: "electrolux-ecm10",
        seloPerfil: "Coado com filtro permanente",
        notaEditorial:
          "Prática para café preto diário sem depender de filtros de papel, com sistema corta-pingos e placa aquecedora.",
      },
      {
        posicao: 5,
        produtoId: "mondial-c-08",
        seloPerfil: "Coado básico e econômico",
        notaEditorial:
          "Simples, leve e com porta-filtro removível para quem quer praticidade no café coado de pequenas porções.",
      },
    ],
    faq: [
      {
        pergunta: "Qual a diferença entre cápsula Nespresso e Dolce Gusto?",
        resposta:
          "A Nespresso Original é focada em café espresso puro (e longo), com ampla oferta de torras e cápsulas compatíveis. A Dolce Gusto foca em multibebidas — incluindo opções doces, com leite em pó, achocolatados e bebidas frias.",
      },
      {
        pergunta: "Cafeteira com filtro permanente dispensa filtro de papel?",
        resposta:
          "Sim. Modelos como a Electrolux ECM10 vêm com filtro lavável reutilizável, gerando economia contínua. Ainda assim, quem prefere bebida mais limpa sem sedimentos finos pode usar filtro de papel por dentro se preferir.",
      },
      {
        pergunta: "Cafeteiras de cápsula são bivolt?",
        resposta:
          "Em geral não. Confira sempre a voltagem correta (127V ou 220V) na página da loja antes de finalizar o pedido.",
      },
    ],
    conclusao: [
      "Escolha a Nespresso Essenza Mini para espresso prático e encorpado; a Dolce Gusto Genio S para variedade doce e fria em família; a Oster PrimaLatte se quiser leite fresco e liberdade de usar pó; e Electrolux ECM10 ou Mondial C-08 para economia máxima no café coado.",
    ],
    guiasRelacionados: ["como-escolher-air-fryer"],
    comparativosRelacionados: [],
    rankingsRelacionados: ["melhores-air-fryers", "melhores-aspiradores-robo"],
  },

  // ===========================================================================
  // 7. TECLADOS (preserva rota existente /teclados/melhor-teclado-ate-200)
  // ===========================================================================
  {
    id: "melhor-teclado-ate-200",
    categoriaSlug: "teclados",
    slug: "melhor-teclado-ate-200",
    titulo: "Melhores Teclados Mecânicos de Entrada e Custo-Benefício",
    tituloSeo: "Melhores Teclados Mecânicos de Entrada e Custo-Benefício",
    metaDescription:
      "Compare Redragon Kumara K552, Husky Blizzard, Machenike K500 e HyperX Alloy MKW100 por layout ABNT2/ANSI, switches, formato e hot-swap.",
    subtitulo:
      "Modelos populares para jogar e digitar com transparência: valores oscilam entre lojas, por isso comparamos especificações técnicas reais.",
    queryReferencia: "teclado mecânico até 200",
    palavraChavePrincipal: "melhor teclado mecânico custo-benefício",
    status: "publicado",
    destaqueHome: false,
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "Muitas pessoas buscam um teclado mecânico na faixa de entrada (como até R$ 200 em promoções), mas os preços no varejo brasileiro mudam diariamente conforme estoque, tipo de switch, iluminação RGB e câmbio. Em vez de prometer valores fixos que podem estar desatualizados, comparamos quatro modelos populares analisando layout, switches e construção.",
      "Antes de comprar, verifique sempre nas lojas parceiras o padrão das teclas (ABNT2 com tecla Ç vs. ANSI internacional) e o tipo de switch (Red silencioso, Brown tátil equilibrado ou Blue com clique audível).",
    ],
    criteriosSelecao: [
      "Formato ergonômico (60%, TKL sem numérico ou Full Size 100%).",
      "Disponibilidade do padrão ABNT2 para digitação em português.",
      "Tipo de switch mecânico e suporte a hot-swap quando disponível.",
      "Anti-ghosting (N-Key Rollover) e qualidade do chassi.",
      "Facilidade de manutenção (cabo USB-C destacável, keycaps e peças).",
    ],
    notaMetodologia: NOTA_METODOLOGIA_PADRAO,
    colunasComparativo: ["Formato / Layout", "Switches", "Destaque"],
    itens: [
      {
        posicao: 1,
        produtoId: "redragon-kumara-k552",
        seloPerfil: "Destaque TKL ABNT2",
        notaEditorial:
          "Um dos teclados mecânicos mais conhecidos no Brasil, combinando formato compacto TKL, padrão ABNT2 e estrutura reforçada.",
      },
      {
        posicao: 2,
        produtoId: "husky-blizzard",
        seloPerfil: "60% com ABNT2 e Gateron",
        notaEditorial:
          "Boa pedida para setups compactos que ainda fazem questão da tecla Ç e de switches Gateron com cabo USB-C destacável.",
      },
      {
        posicao: 3,
        produtoId: "machenike-k500",
        seloPerfil: "Recursos modernos compactos",
        notaEditorial:
          "Disponível em diferentes formatos compactos com RGB e opções hot-swap; fique atento ao layout ANSI na maioria dos anúncios.",
      },
      {
        posicao: 4,
        produtoId: "hyperx-alloy-mkw100",
        seloPerfil: "Full Size com apoio de punho",
        notaEditorial:
          "Para quem prefere teclado completo com numérico, chassi em alumínio escovado e switches TTC Red silenciosos.",
      },
    ],
    faq: [
      {
        pergunta: "Qual switch escolher: Red, Brown ou Blue?",
        resposta:
          "O Red é linear e mais silencioso (muito usado em FPS). O Brown tem leve sensação tátil sem clique alto (ótimo equilíbrio para jogar e digitar). O Blue tem clique sonoro pronunciado, podendo incomodar em escritórios ou chamadas.",
      },
      {
        pergunta: "Qual a vantagem de um teclado TKL ou 60% para jogos?",
        resposta:
          "Ao remover o bloco numérico da direita, você ganha mais espaço na mesa para movimentar o mouse e aproxima as mãos, melhorando a postura de ombros.",
      },
      {
        pergunta: "Esses teclados sempre custam até R$ 200?",
        resposta:
          "Não garantimos preços fixos. Edições básicas podem aparecer nessa faixa em promoções, enquanto versões RGB, sem fio ou Full Size costumam variar para cima. Confira o valor atualizado diretamente na loja parceira.",
      },
    ],
    conclusao: [
      "Quem digita muito em português e quer segurança no padrão ABNT2 tende a aproveitar melhor o Redragon Kumara K552 (TKL) ou o Husky Blizzard (60%). Para mesas amplas e digitação mais confortável com teclado numérico, o HyperX Alloy MKW100 se destaca.",
    ],
    guiasRelacionados: ["como-escolher-notebook-para-estudar"],
    comparativosRelacionados: ["teclado-mecanico-ou-membrana"],
    rankingsRelacionados: ["melhor-mouse-para-fps", "melhor-headset-custo-beneficio"],
  },

  // ===========================================================================
  // 8. MOUSES FPS (preserva rota existente /mouses/melhor-mouse-para-fps)
  // ===========================================================================
  {
    id: "melhor-mouse-para-fps",
    categoriaSlug: "mouses",
    slug: "melhor-mouse-para-fps",
    titulo: "Melhores Mouses Gamer para FPS",
    tituloSeo: "Melhores Mouses Gamer para FPS: Peso, Sensor e Pegada",
    metaDescription:
      "Compare Logitech G305 Lightspeed, Razer Cobra, Logitech G203 Lightsync e Razer DeathAdder Essential por peso, sensor, formato e conexão.",
    subtitulo:
      "Seleção de mouses com foco em jogos de tiro competitivos comparando peso, formato, cabo vs. sem fio e tipo de sensor.",
    queryReferencia: "mouse gamer fps",
    palavraChavePrincipal: "melhor mouse gamer para fps",
    status: "publicado",
    destaqueHome: false,
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "Em jogos FPS (como CS2, Valorant e Apex Legends), DPI altíssimo importa bem menos do que consistência de rastreamento, polling rate de 1.000 Hz, peso adequado e um formato que encaixe naturalmente na sua pegada (palm, claw ou fingertip).",
      "Comparamos quatro modelos consolidados no mercado brasileiro — incluindo opção sem fio de baixa latência, modelo ultraleve de 58 g e alternativas clássicas de entrada.",
    ],
    criteriosSelecao: [
      "Qualidade e estabilidade do sensor óptico em movimentos rápidos.",
      "Peso total e equilíbrio (mouses leves favorecem agilidade em flicks).",
      "Formato ergonômico vs. simétrico conforme tamanho da mão e pegada.",
      "Qualidade da conexão (sem fio 2,4 GHz 1 ms ou cabo flexível).",
      "Confiabilidade de switches e software oficial.",
    ],
    notaMetodologia: NOTA_METODOLOGIA_PADRAO,
    colunasComparativo: ["Sensor", "Peso", "Formato"],
    itens: [
      {
        posicao: 1,
        produtoId: "logitech-g305-lightspeed",
        seloPerfil: "Melhor sem fio para FPS",
        notaEditorial:
          "Sensor HERO de alta precisão e conexão Lightspeed de 1 ms livre de cabos, alimentado por uma pilha AA de longa duração.",
      },
      {
        posicao: 2,
        produtoId: "razer-cobra",
        seloPerfil: "Mais leve (58 g)",
        notaEditorial:
          "Excelente para pegadas claw e fingertip graças ao peso muito reduzido, cabo flexível Speedflex e switches de 3ª geração.",
      },
      {
        posicao: 3,
        produtoId: "logitech-g203-lightsync",
        seloPerfil: "Clássico de entrada",
        notaEditorial:
          "Formato simétrico consagrado, 1.000 Hz de polling rate e software G HUB para quem quer começar bem no competitivo.",
      },
      {
        posicao: 4,
        produtoId: "razer-deathadder-essential",
        seloPerfil: "Ergonômico para destros",
        notaEditorial:
          "Indicado para quem prefere apoiar toda a mão direita (palm grip) com corpo anatômico e 5 botões programáveis.",
      },
    ],
    faq: [
      {
        pergunta: "Mouse sem fio tem atraso em jogos FPS?",
        resposta:
          "Modelos dedicados de 2,4 GHz (como a tecnologia Lightspeed do Logitech G305) operam a 1 ms (1.000 Hz), equivalentes aos mouses com fio. O que deve ser evitado em FPS competitivo é o modo Bluetooth comum.",
      },
      {
        pergunta: "DPI mais alto deixa a mira melhor?",
        resposta:
          "Não. A maioria dos jogadores competitivos usa entre 400 e 1.600 DPI combinados com sensibilidade baixa no jogo. O importante é a precisão do sensor sem acelerar ou perder o rastreio.",
      },
      {
        pergunta: "Como escolher entre mouse simétrico e ergonômico?",
        resposta:
          "Se você apoia toda a palma da mão no mouse (palm), modelos ergonômicos como o DeathAdder costumam oferecer mais suporte. Para pegadas mais soltas e ágeis (claw/fingertip), formatos simétricos compactos como Cobra e G305 costumam se sair melhor.",
      },
    ],
    conclusao: [
      "O Logitech G305 segue como uma das opções sem fio mais confiáveis para quem quer se livrar do cabo. Já o Razer Cobra brilha em leveza (58 g), enquanto G203 e DeathAdder Essential atendem bem perfis de entrada simétrico e ergonômico, respectivamente.",
    ],
    guiasRelacionados: [],
    comparativosRelacionados: ["teclado-mecanico-ou-membrana"],
    rankingsRelacionados: ["melhor-teclado-ate-200", "melhor-headset-custo-beneficio"],
  },

  // ===========================================================================
  // 9. HEADSETS (preserva rota existente /headsets/melhor-headset-custo-beneficio)
  // ===========================================================================
  {
    id: "melhor-headset-custo-beneficio",
    categoriaSlug: "headsets",
    slug: "melhor-headset-custo-beneficio",
    titulo: "Melhores Headsets Gamer Custo-Benefício",
    tituloSeo: "Melhores Headsets Gamer Custo-Benefício: Comparativo",
    metaDescription:
      "Compare Havit H2002D, HyperX Cloud Stinger 2, Redragon Zeus H510 e JBL Quantum 100 por drivers, peso, microfone e compatibilidade.",
    subtitulo:
      "Headsets com fio analisados por conforto, construção, clareza de microfone e compatibilidade com PC e consoles.",
    queryReferencia: "headset gamer custo beneficio",
    palavraChavePrincipal: "melhor headset gamer custo-benefício",
    status: "publicado",
    destaqueHome: false,
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "Um bom headset gamer custo-benefício precisa equilibrar três pilares: conforto para longas sessões (peso e espuma), clareza de microfone para chamadas no Discord ou jogos e resistência estrutural na haste.",
      "Reunimos quatro modelos populares no Brasil — Havit H2002D, HyperX Cloud Stinger 2, Redragon Zeus e JBL Quantum 100 — com foco objetivo em suas especificações oficiais.",
    ],
    criteriosSelecao: [
      "Tamanho dos drivers e formato das conchas (circumaural/over-ear).",
      "Peso total e conforto térmico para sessões prolongadas.",
      "Praticidade do microfone (removível ou flip-to-mute).",
      "Qualidade construtiva da haste e cabos.",
      "Compatibilidade multiplataforma (P3 3,5 mm, adaptador P2 ou USB).",
    ],
    notaMetodologia: NOTA_METODOLOGIA_PADRAO,
    colunasComparativo: ["Drivers", "Conexão", "Microfone"],
    itens: [
      {
        posicao: 1,
        produtoId: "havit-h2002d",
        seloPerfil: "Melhor construção de entrada",
        notaEditorial:
          "Combina haste metálica reforçada, drivers de 53 mm, microfone removível e adaptador P2 incluso para PC.",
      },
      {
        posicao: 2,
        produtoId: "hyperx-cloud-stinger-2",
        seloPerfil: "Mais equilibrado em leveza",
        notaEditorial:
          "Com cerca de 275 g e microfone flip-to-mute muito prático, atende bem maratonas de jogos e aulas online.",
      },
      {
        posicao: 3,
        produtoId: "redragon-zeus-h510",
        seloPerfil: "Conchas amplas e drivers 53 mm",
        notaEditorial:
          "Boa alternativa para quem prefere acabamento encorpado; confira se a unidade anunciada é P3 ou USB (Zeus X).",
      },
      {
        posicao: 4,
        produtoId: "jbl-quantum-100",
        seloPerfil: "Ultraleve (220 g)",
        notaEditorial:
          "Ideal para quem sente desconforto com headsets pesados e quer uso plug-and-play P3 com microfone destacável.",
      },
    ],
    faq: [
      {
        pergunta: "Headset P3 funciona no PC de mesa?",
        resposta:
          "Muitos gabinetes têm entradas separadas para fone e microfone (P2 duplo). Para usar um headset P3 único nesses computadores, é necessário um cabo splitter P3→P2 duplo — que já vem na caixa do Havit H2002D.",
      },
      {
        pergunta: "Drivers de 53 mm são sempre melhores que os de 40 mm?",
        resposta:
          "O tamanho do driver ajuda na presença de graves e sensação espacial, mas a afinação acústica e o isolamento da almofada pesam tanto quanto o diâmetro. Modelos de 40 mm costumam ser mais leves.",
      },
      {
        pergunta: "Qual é mais confortável para quem usa óculos?",
        resposta:
          "Headsets mais leves (como Cloud Stinger 2 de 275 g e JBL Quantum 100 de 220 g) costumam exercer menos pressão lateral sobre as hastes dos óculos durante várias horas.",
      },
    ],
    conclusao: [
      "O Havit H2002D é referência de robustez de entrada, enquanto o HyperX Cloud Stinger 2 e o JBL Quantum 100 vencem no quesito leveza para longas sessões. Se você busca conchas maiores e mais presença, confira o Redragon Zeus identificando corretamente a versão do cabo.",
    ],
    guiasRelacionados: ["como-escolher-fone-bluetooth"],
    comparativosRelacionados: ["fone-intra-auricular-ou-over-ear"],
    rankingsRelacionados: ["melhor-teclado-ate-200", "melhor-mouse-para-fps"],
  },

  // ===========================================================================
  // 10. RASCUNHO (validação de fluxo editorial — NÃO exposto em rotas públicas/sitemap)
  // ===========================================================================
  {
    id: "melhores-smartwatches-custo-beneficio",
    categoriaSlug: "tecnologia",
    slug: "melhores-smartwatches-custo-beneficio",
    titulo: "Melhores Smartwatches Custo-Benefício (Em Curadoria)",
    tituloSeo: "Melhores Smartwatches Custo-Benefício",
    metaDescription:
      "Rascunho editorial em curadoria para futura comparação de relógios inteligentes com GPS, bateria e compatibilidade Android/iOS.",
    subtitulo:
      "Conteúdo em estágio de rascunho — não publicado nem indexado até conclusão da verificação técnica.",
    queryReferencia: "melhor smartwatch custo beneficio",
    palavraChavePrincipal: "melhor smartwatch custo-benefício",
    status: "rascunho",
    destaqueHome: false,
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "Este registro serve para validar o fluxo editorial de estados (rascunho, em revisão, publicado, arquivado) no painel administrativo.",
      "Ele permanece bloqueado para exibição pública e fora do sitemap até que as especificações oficiais dos modelos sejam totalmente revisadas.",
    ],
    criteriosSelecao: [
      "Autonomia de bateria e tipo de tela.",
      "Compatibilidade com Android e iOS.",
      "Sensores de saúde e resistência à água (ATM).",
    ],
    notaMetodologia: NOTA_METODOLOGIA_PADRAO,
    colunasComparativo: ["Tela", "Bateria"],
    itens: [
      {
        posicao: 1,
        produtoId: "samsung-galaxy-buds-fe",
        seloPerfil: "Placeholder interno de rascunho",
        notaEditorial:
          "Item provisório apenas para validação de integridade do schema enquanto os smartwatches são pesquisados.",
      },
    ],
    faq: [
      {
        pergunta: "Quando este ranking será publicado?",
        resposta: "Somente após a inclusão de especificações oficiais verificadas de smartwatches.",
      },
      {
        pergunta: "Este rascunho aparece no Google?",
        resposta: "Não. Rotas e sitemap filtram estritamente conteúdos com status publicado.",
      },
      {
        pergunta: "Onde alterar o status?",
        resposta: "Nos arquivos de data/rankings.ts versionados via Git após revisão editorial.",
      },
    ],
    conclusao: [
      "Rascunho interno não visível para visitantes externos.",
    ],
    guiasRelacionados: [],
    comparativosRelacionados: [],
    rankingsRelacionados: [],
  },
  ...rankingsExpansao,
  ...rankingsExpansaoV2A,
  ...rankingsExpansaoV2B,
  ...rankingsExpansaoV3A,
  ...rankingsExpansaoV3B,
]
