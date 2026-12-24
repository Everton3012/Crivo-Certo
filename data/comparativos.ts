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
]
