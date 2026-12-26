import type { OfertaAfiliado, ProdutoCatalogo } from "@/lib/validators/catalogo"

function ofertasPadrao(termoBusca: string): OfertaAfiliado[] {
  return [
    { lojaId: "mercadolivre", termoBusca, statusLink: "busca_oficial_pendente" },
    { lojaId: "shopee", termoBusca, statusLink: "busca_oficial_pendente" },
    { lojaId: "amazon", termoBusca, statusLink: "busca_oficial_pendente" },
  ]
}

const DATA_V2 = "2026-12-25"

/**
 * Expansão Universal v2 — Parte B (63 produtos reais: Grupos 19 a 39).
 * Saúde, Moda, Esporte, Automotivo, Ferramentas, Pets, Bebês, Viagem,
 * Hobbies, Café/Sustentáveis e Profissional/Presentes.
 * Zero preços, notas ou avaliações inventadas.
 */
export const produtosExpansaoV2B: ProdutoCatalogo[] = [
  // ===========================================================================
  // 19. BALANÇAS DIGITAIS E BIOIMPEDÂNCIA (saude-e-bem-estar)
  // ===========================================================================
  {
    id: "xiaomi-mi-body-composition-scale-2",
    nome: "Balança Digital Bioimpedância Xiaomi Mi Body Scale 2",
    marca: "Xiaomi",
    modelo: "Mi Body Composition Scale 2",
    categoriaSlug: "saude-e-bem-estar",
    resumo:
      "Balança inteligente em vidro temperado branco minimalista com Bluetooth 5.0, estimativa de 13 métricas corporais no app Zepp Life, alta sensibilidade (50 g) e suporte até 150 kg.",
    idealPara: "Quem quer acompanhar evolução de peso e composição corporal no celular com visual limpo.",
    especificacoes: [
      { chave: "Capacidade", valor: "5 kg a 150 kg (precisão 50 g)" },
      { chave: "Conectividade", valor: "Bluetooth 5.0 (app Zepp Life · até 16 perfis)" },
      { chave: "Métricas", valor: "Peso, IMC e estimativa de 13 índices por bioimpedância" },
      { chave: "Alimentação", valor: "4 pilhas AAA" },
    ],
    destaquesCurtos: ["Bluetooth 5.0", "Até 150 kg", "Precisão 50 g"],
    pros: [
      "Visor LED oculto sob o vidro temperado traz acabamento minimalista de fácil leitura",
      "Reconhece automaticamente vários moradores no aplicativo",
      "Alta sensibilidade de 50 g permite até pesar objetos pequenos/malas leves",
    ],
    contras: [
      "Bioimpedância residencial oferece estimativa de tendência — não substitui exame DEXA clínico",
      "Contraindicada para portadores de marca-passo ou implantes eletrônicos",
    ],
    ofertas: ofertasPadrao("Balanca Bioimpedancia Xiaomi Mi Body Scale 2"),
    fonteEspecificacoes: "Ficha técnica oficial Xiaomi",
    atualizadoEm: DATA_V2,
  },
  {
    id: "omron-hbf-222t-bioimpedancia",
    nome: "Balança de Bioimpedância Bluetooth Omron HBF-222T",
    marca: "Omron",
    modelo: "HBF-222T",
    categoriaSlug: "saude-e-bem-estar",
    resumo:
      "Balança de controle corporal da linha médica Omron com Bluetooth integrado ao app Omron Connect, reconhecimento automático de até 4 usuários e 6 parâmetros corporais.",
    idealPara: "Quem já usa monitor de pressão Omron e quer consolidar dados no mesmo ecossistema.",
    especificacoes: [
      { chave: "Capacidade", valor: "Até 150 kg (vidro temperado)" },
      { chave: "Conectividade", valor: "Bluetooth (app Omron Connect · 4 perfis + convidado)" },
      { chave: "Métricas", valor: "Peso, IMC, gordura corporal, músculo, visceral e metabolismo" },
      { chave: "Alimentação", valor: "4 pilhas AAA (inclusas)" },
    ],
    destaquesCurtos: ["Omron Connect", "4 Perfis Auto", "Até 150 kg"],
    pros: [
      "Integração direta com o app Omron Connect ao lado de aparelhos de pressão da marca",
      "Reconhecimento automático identifica quem subiu na balança sem precisar apertar botões",
      "Garantia e suporte técnico oficial Omron Healthcare no Brasil",
    ],
    contras: [
      "Posicionamento superior frente a balanças Bluetooth genéricas",
      "Não deve ser usada por pessoas com marca-passo ou desfibrilador implantado",
    ],
    ofertas: ofertasPadrao("Balanca Bioimpedancia Omron HBF-222T Bluetooth"),
    fonteEspecificacoes: "Ficha técnica oficial Omron Healthcare Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "relaxmedic-balanca-bioimpedancia",
    nome: "Balança Digital de Bioimpedância Relaxmedic Bluetooth",
    marca: "Relaxmedic",
    modelo: "RM-BD0205",
    categoriaSlug: "saude-e-bem-estar",
    resumo:
      "Balança digital em vidro temperado com sincronização Bluetooth via aplicativo, visor LCD retroiluminado, suporte até 180 kg e acompanhamento familiar de índices corporais.",
    idealPara: "Usuários que buscam capacidade ampliada de até 180 kg e visor iluminado de fácil leitura.",
    especificacoes: [
      { chave: "Capacidade", valor: "Até 180 kg (vidro temperado)" },
      { chave: "Conectividade", valor: "Bluetooth (app com histórico de múltiplos usuários)" },
      { chave: "Métricas", valor: "Peso, IMC, gordura, massa muscular, água e óssea" },
      { chave: "Alimentação", valor: "Pilhas AAA (confira versão USB ou pilhas no anúncio)" },
    ],
    destaquesCurtos: ["Até 180 kg", "Bluetooth", "Visor LCD"],
    pros: [
      "Suporte de até 180 kg atende público mais amplo que modelos de 150 kg",
      "Visor iluminado facilita enxergar o peso mesmo em banheiros com pouca luz",
      "Assistência nacional da Relaxmedic no Brasil",
    ],
    contras: [
      "Sempre realize as medições no mesmo horário e piso rígido plano para consistência",
      "Contraindicada para portadores de marca-passo",
    ],
    ofertas: ofertasPadrao("Balanca Bioimpedancia Relaxmedic Bluetooth"),
    fonteEspecificacoes: "Ficha técnica oficial Relaxmedic Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 20. OXÍMETROS, TERMÔMETROS E MASSAGEADORES (saude-e-bem-estar)
  // ===========================================================================
  {
    id: "g-tech-oximetro-oled-graph",
    nome: "Oxímetro de Pulso Digital G-Tech OLED Graph (Anvisa)",
    marca: "G-Tech",
    modelo: "OLED Graph",
    categoriaSlug: "saude-e-bem-estar",
    resumo:
      "Oxímetro de dedo com registro Anvisa, visor OLED de alto contraste com curva pletismográfica, leitura de saturação de oxigênio (SpO2) e frequência cardíaca.",
    idealPara: "Farmacinha residencial, idosos e acompanhamento respiratório com registro Anvisa.",
    especificacoes: [
      { chave: "Tipo", valor: "Oxímetro de pulso digital (SpO2 + BPM)" },
      { chave: "Certificação", valor: "Registro Anvisa · Visor OLED com gráfico" },
      { chave: "Alimentação", valor: "2 pilhas AAA + capa protetora" },
      { chave: "Indicação", valor: "Uso doméstico e clínico (adulto/pediátrico)" },
    ],
    destaquesCurtos: ["Registro Anvisa", "Visor OLED", "SpO2 + BPM"],
    pros: [
      "Visor OLED exibe a curva de pulso ajudando a confirmar se a leitura está estável",
      "Registro oficial Anvisa com garantia nacional G-Tech",
      "Compacto e com desligamento automático para economizar pilhas",
    ],
    contras: [
      "Esmalte escuro, mãos muito frias ou movimento durante o teste podem interferir na leitura",
      "Uso estritamente informativo — alterações relevantes exigem avaliação médica",
    ],
    ofertas: ofertasPadrao("Oximetro Digital G-Tech OLED Graph Anvisa"),
    fonteEspecificacoes: "Ficha técnica oficial G-Tech Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "g-tech-termometro-infravermelho-fr1dz1",
    nome: "Termômetro Clínico Infravermelho G-Tech FR1DZ1 (Sem Contato)",
    marca: "G-Tech",
    modelo: "FR1DZ1",
    categoriaSlug: "saude-e-bem-estar",
    resumo:
      "Termômetro infravermelho sem contato com registro Anvisa e selo Inmetro, medição em 1 segundo na testa, alarme visual de febre (visor muda de cor) e memória para 30 medições.",
    idealPara: "Famílias com bebês e crianças que precisam aferir febre à noite sem acordá-las.",
    especificacoes: [
      { chave: "Tipo", valor: "Termômetro infravermelho sem contato (1 segundo)" },
      { chave: "Certificação", valor: "Registro Anvisa e verificação Inmetro" },
      { chave: "Alimentação", valor: "2 pilhas AAA · Memória 30 medições" },
      { chave: "Indicação", valor: "Corpo humano (testa) e superfícies/mamadeiras" },
    ],
    destaquesCurtos: ["Anvisa + Inmetro", "1 Segundo", "Sem Contato"],
    pros: [
      "Aferição em 1 segundo sem encostar na pele é ideal para crianças dormindo",
      "Alarme visual de febre em cores facilita leitura no escuro",
      "Também mede temperatura de superfícies como água do banho e mamadeira",
    ],
    contras: [
      "Mantenha distância exata recomendada (3–5 cm) e testa seca para evitar leituras imprecisas",
      "Investimento maior do que termômetros digitais simples de axila",
    ],
    ofertas: ofertasPadrao("Termometro Infravermelho G-Tech FR1DZ1 Anvisa"),
    fonteEspecificacoes: "Ficha técnica oficial G-Tech Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "wap-pistola-massageadora-wp-mp01",
    nome: "Pistola Massageadora Percussiva WAP WP-MP01 (Sem Fio)",
    marca: "WAP",
    modelo: "WP-MP01",
    categoriaSlug: "saude-e-bem-estar",
    resumo:
      "Massageador muscular percussivo sem fio com bateria recarregável USB-C, 6 níveis de intensidade, 4 ponteiras intercambiáveis e funcionamento silencioso para pós-treino.",
    idealPara: "Alívio de tensão nos ombros após home office e soltura muscular pós-corrida ou academia.",
    especificacoes: [
      { chave: "Tipo", valor: "Pistola massageadora percussiva (6 velocidades)" },
      { chave: "Certificação", valor: "Equipamento de bem-estar · Garantia WAP Brasil" },
      { chave: "Alimentação", valor: "Bateria interna recarregável (USB-C / bivolt)" },
      { chave: "Indicação", valor: "4 ponteiras para grandes músculos, costas e pontos de tensão" },
    ],
    destaquesCurtos: ["6 Velocidades", "4 Ponteiras", "Sem Fio USB-C"],
    pros: [
      "Quatro ponteiras dedicadas adaptam a massagem para pernas, costas, ombros e pés",
      "Recarga via USB-C sem fios pendurados durante o uso",
      "Suporte e garantia de marca nacional estabelecida",
    ],
    contras: [
      "Não aplique diretamente sobre ossos, articulações, coluna ou lesões agudas",
      "Equipamento de bem-estar/relaxamento — não substitui fisioterapia médica",
    ],
    ofertas: ofertasPadrao("Pistola Massageadora WAP WP-MP01"),
    fonteEspecificacoes: "Ficha técnica oficial WAP Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 21. RELÓGIOS CASUAIS E ESPORTIVOS (moda-esportiva)
  // ===========================================================================
  {
    id: "casio-vintage-a168wa",
    nome: "Relógio Digital Casio Vintage A168WA-1WDF (Aço Inox)",
    marca: "Casio",
    modelo: "A168WA-1WDF",
    categoriaSlug: "moda-esportiva",
    resumo:
      "Ícone retrô unissex com pulseira em aço inoxidável ajustável, iluminação eletroluminescente azul uniforme, cronômetro, alarme diário e bateria de longa duração (até 7 anos).",
    idealPara: "Uso casual diário buscando estilo clássico atemporal, leveza e zero preocupação com recarga.",
    especificacoes: [
      { chave: "Mostrador", valor: "Digital com luz eletroluminescente (EL)" },
      { chave: "Resistência à água", valor: "Water Resistant (respingos e chuva leve)" },
      { chave: "Pulseira / Bateria", valor: "Aço inox ajustável · Bateria aprox. 7 anos" },
      { chave: "Funções", valor: "Cronômetro 1/100 s, alarme e calendário" },
    ],
    destaquesCurtos: ["Clássico Retrô", "Luz EL", "Bateria 7 anos"],
    pros: [
      "Luz eletroluminescente ilumina todo o visor uniformemente no escuro (melhor que o F-91W)",
      "Visual unissex versátil que combina com looks casuais e escritório",
      "Bateria dura anos e fecho deslizante dispensa ir ao relojoeiro para ajustar",
    ],
    contras: [
      "Resistente apenas a respingos (não indicado para banho quente ou piscina)",
      "Compre sempre de revendedores oficiais para evitar réplicas muito comuns no mercado",
    ],
    ofertas: ofertasPadrao("Relogio Casio Vintage A168WA Original"),
    fonteEspecificacoes: "Ficha técnica oficial Casio Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "casio-g-shock-dw-5600e",
    nome: "Relógio Casio G-Shock DW-5600UE (200 m / Resistente a Choques)",
    marca: "Casio G-Shock",
    modelo: "DW-5600UE-1V",
    categoriaSlug: "moda-esportiva",
    resumo:
      "O quadrado clássico da linha G-Shock com estrutura à prova de impactos, vedação de 200 metros (20 bar), vidro mineral, LED super iluminador e bateria de até 5 anos.",
    idealPara: "Esportes, piscina, trilhas, trabalho de campo e quem quer um relógio praticamente indestrutível.",
    especificacoes: [
      { chave: "Mostrador", valor: "Digital com vidro mineral + Super Illuminator LED" },
      { chave: "Resistência à água", valor: "200 metros (20 bar) + resistência a choques" },
      { chave: "Pulseira / Bateria", valor: "Resina resistente · Bateria aprox. 5 anos" },
      { chave: "Funções", valor: "Cronômetro, timer regressivo e alarme multifuncional" },
    ],
    destaquesCurtos: ["200 m (20 bar)", "Anti-Choque", "G-Shock Clássico"],
    pros: [
      "Resistência real a quedas, impactos, praia, natação e trabalho pesado",
      "Tamanho quadrado clássico veste bem na maioria dos pulsos sem ficar exagerado",
      "Nova revisão DW-5600UE atualizou o LED e elevou a autonomia da bateria para ~5 anos",
    ],
    contras: [
      "Visual esportivo utilitário não combina com trajes sociais formais",
      "Botão de ajuste superior esquerdo é propositalmente recuado para evitar toques acidentais",
    ],
    ofertas: ofertasPadrao("Relogio Casio G-Shock DW-5600 Original"),
    fonteEspecificacoes: "Ficha técnica oficial Casio G-Shock Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "orient-mbss1155a-aco",
    nome: "Relógio Analógico Orient MBSS1155A (Aço Inox · 50 m)",
    marca: "Orient",
    modelo: "MBSS1155A",
    categoriaSlug: "moda-esportiva",
    resumo:
      "Relógio analógico clássico em aço inoxidável com calendário de dia do mês, vidro cristal mineral, resistência à água de 50 metros e garantia oficial Orient no Brasil.",
    idealPara: "Escritório, eventos sociais e rotina profissional buscando elegância clássica em aço inox.",
    especificacoes: [
      { chave: "Mostrador", valor: "Analógico quartz com calendário" },
      { chave: "Resistência à água", valor: "50 metros (5 ATM)" },
      { chave: "Pulseira / Bateria", valor: "Aço inoxidável com fecho dobrável" },
      { chave: "Garantia", valor: "1 ano oficial Orient Relógios da Amazônia" },
    ],
    destaquesCurtos: ["Aço Inox", "50 metros", "Analógico"],
    pros: [
      "Caixa e pulseira 100% em aço inoxidável oferecem excelente durabilidade estética",
      "Visual limpo que transita facilmente entre camisa social e camiseta básica",
      "Ampla rede de assistência e garantia nacional da Orient",
    ],
    contras: [
      "Ajuste inicial dos elos da pulseira costuma exigir ferramenta ou ida rápida a relojoeiro",
      "Sem iluminação noturna ativa (apenas ponteiros com material luminoso leve)",
    ],
    ofertas: ofertasPadrao("Relogio Orient Masculino Aco MBSS1155A Original"),
    fonteEspecificacoes: "Ficha técnica oficial Orient Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 22. TÊNIS CASUAIS (moda-esportiva)
  // ===========================================================================
  {
    id: "adidas-grand-court-base-2",
    nome: "Tênis Casual Adidas Grand Court Base 2.0",
    marca: "Adidas",
    modelo: "Grand Court Base 2.0",
    categoriaSlug: "moda-esportiva",
    resumo:
      "Tênis casual inspirado nas quadras de tênis clássicas com cabedal sintético de fácil limpeza (contendo material reciclado), palmilha confortável e solado cupsole de borracha.",
    idealPara: "Rotina urbana, faculdade e escritório casual buscando um par versátil fácil de limpar.",
    especificacoes: [
      { chave: "Cabedal", valor: "Material sintético liso (fácil limpeza)" },
      { chave: "Solado", valor: "Borracha cupsole aderente" },
      { chave: "Uso indicado", valor: "Casual diário, trabalho e passeios urbanos" },
      { chave: "Modelagem", valor: "Padrão (consulte tabela em cm Adidas)" },
    ],
    destaquesCurtos: ["Fácil Limpeza", "Visual Clean", "Solado Borracha"],
    pros: [
      "Cabedal liso permite limpar sujeiras cotidianas rapidamente com pano úmido",
      "Design clássico das 3 listras combina com jeans, sarja e bermudas",
      "Bom conforto imediato para caminhadas urbanas moderadas",
    ],
    contras: [
      "Por ser casual de solado reto, não é indicado para corridas ou treinos de impacto",
      "Menor respirabilidade em dias muito quentes comparado a tênis de malha mesh",
    ],
    ofertas: ofertasPadrao("Tenis Adidas Grand Court Base 2.0 Original"),
    fonteEspecificacoes: "Ficha técnica oficial Adidas Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "nike-court-vision-low",
    nome: "Tênis Casual Nike Court Vision Low Next Nature",
    marca: "Nike",
    modelo: "Court Vision Low NN",
    categoriaSlug: "moda-esportiva",
    resumo:
      "Tênis casual inspirado no basquete dos anos 80 com perfurações frontais para ventilação, colarinho acolchoado, cabedal estruturado (com ao menos 20% material reciclado) e solado costurado.",
    idealPara: "Quem gosta do estilo retrô estruturado de basquete com alta durabilidade de cabedal.",
    especificacoes: [
      { chave: "Cabedal", valor: "Sintético estruturado com perfurações na ponta" },
      { chave: "Solado", valor: "Borracha cupsole costurada" },
      { chave: "Uso indicado", valor: "Urbano, streetwear e dia a dia" },
      { chave: "Modelagem", valor: "Padrão (verifique numeração BR/CM Nike)" },
    ],
    destaquesCurtos: ["Estilo Retrô", "Perfurações", "Solado Costurado"],
    pros: [
      "Perfurações na biqueira melhoram a entrada de ar frente a tênis fechados",
      "Construção firme e colarinho acolchoado mantêm o formato por bastante tempo",
      "Grande variedade de combinações clássicas de cores",
    ],
    contras: [
      "Cabedal mais estruturado pede alguns usos iniciais para lacear completamente",
      "Solado reto mais pesado que tênis esportivos de espuma",
    ],
    ofertas: ofertasPadrao("Tenis Nike Court Vision Low Next Nature Original"),
    fonteEspecificacoes: "Ficha técnica oficial Nike Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "vans-old-skool-classico",
    nome: "Tênis Casual Vans Old Skool Clássico",
    marca: "Vans",
    modelo: "Old Skool",
    categoriaSlug: "moda-esportiva",
    resumo:
      "Clássico urbano e de skate com cabedal em lona resistente e detalhes em camurça, faixa lateral icônica Sidestripe, biqueira reforçada e sola de borracha Waffle vulcanizada.",
    idealPara: "Uso casual diário, estilo streetwear e quem prefere solado vulcanizado de alta aderência.",
    especificacoes: [
      { chave: "Cabedal", valor: "Lona resistente + reforços em camurça" },
      { chave: "Solado", valor: "Borracha vulcanizada padrão Waffle" },
      { chave: "Uso indicado", valor: "Streetwear, skate e uso urbano diário" },
      { chave: "Modelagem", valor: "Padrão unissex (consulte tabela em cm Vans)" },
    ],
    destaquesCurtos: ["Sola Waffle", "Lona + Camurça", "Clássico"],
    pros: [
      "Design atemporal com biqueira reforçada e sola Waffle de ótima tração",
      "Muito versátil em looks informais masculinos e femininos",
      "Boa respirabilidade nas áreas laterais de lona",
    ],
    contras: [
      "Detalhes em camurça exigem limpeza a seco/escova macia (não mergulhar na máquina)",
      "Palmilha reta tradicional oferece menos amortecimento para ficar 10h em pé",
    ],
    ofertas: ofertasPadrao("Tenis Vans Old Skool Preto Branco Original"),
    fonteEspecificacoes: "Ficha técnica oficial Vans Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 23. TREINO EM CASA (esporte-e-corrida)
  // ===========================================================================
  {
    id: "acte-sports-kit-faixas-elasticas",
    nome: "Kit 3 Faixas Elásticas Mini Band Acte Sports (Leve, Média e Forte)",
    marca: "Acte Sports",
    modelo: "Kit Mini Band T73",
    categoriaSlug: "esporte-e-corrida",
    resumo:
      "Conjunto com 3 faixas elásticas circulares em látex de resistências progressivas (leve, média e forte) para fortalecimento de glúteos, pernas, ombros e reabilitação.",
    idealPara: "Treinos de força em apartamento, aquecimento pré-corrida e levar na mala de viagem.",
    especificacoes: [
      { chave: "Foco", valor: "Força, glúteos, mobilidade e fortalecimento" },
      { chave: "Material", valor: "Látex elástico (3 intensidades distintas)" },
      { chave: "Portabilidade", valor: "Ultracompacto (cabe no bolso/mochila)" },
      { chave: "Conteúdo", valor: "3 faixas (leve, média e forte)" },
    ],
    destaquesCurtos: ["3 Intensidades", "Ultracompacto", "Força/Glúteos"],
    pros: [
      "Três níveis de tensão permitem evoluir os exercícios sem ocupar espaço em casa",
      "Excelentes para fortalecimento de quadril e joelhos de corredores",
      "Custo acessível e peso quase nulo na mochila",
    ],
    contras: [
      "Faixas de látex podem enrolar na pele suada (faixas de tecido evitam isso, porém com menos elasticidade)",
      "Evite sol direto e objetos cortantes para não ressecar o látex",
    ],
    ofertas: ofertasPadrao("Kit Faixas Elasticas Mini Band Acte Sports"),
    fonteEspecificacoes: "Ficha técnica oficial Acte Sports Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "vollo-corda-pular-rolamento",
    nome: "Corda de Pular com Rolamento Vollo PVC Ajustável",
    marca: "Vollo",
    modelo: "VP1075 / Corda Rolamento",
    categoriaSlug: "esporte-e-corrida",
    resumo:
      "Corda de pular de alta agilidade com rolamentos internos nas manoplas ergonômicas, cabo em PVC flexível e comprimento ajustável para diferentes estaturas.",
    idealPara: "Treinos aeróbicos intensos em pouco tempo, coordenação motora e aquecimento.",
    especificacoes: [
      { chave: "Foco", valor: "Cardio, condicionamento e agilidade" },
      { chave: "Material", valor: "Cabo PVC + pegadores ergonômicos com rolamento" },
      { chave: "Portabilidade", valor: "Comprimento ajustável (~2,75 m)" },
      { chave: "Conteúdo", valor: "1 corda completa ajustável" },
    ],
    destaquesCurtos: ["Com Rolamento", "Ajustável", "Cardio Rápido"],
    pros: [
      "Rolamento interno entrega giro suave e constante sem torcer a corda",
      "Ajuste rápido do comprimento adapta-se à altura do praticante",
      "Alta queima calórica em sessões curtas de 15 a 20 minutos",
    ],
    contras: [
      "Use sobre piso liso ou tapete fino — asfalto áspero desgasta o cabo PVC mais rápido",
      "Exige pé-direito livre e cuidado com lustres em apartamentos",
    ],
    ofertas: ofertasPadrao("Corda de Pular com Rolamento Vollo"),
    fonteEspecificacoes: "Ficha técnica oficial Vollo Sports Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "acte-sports-tapete-yoga-tpe",
    nome: "Tapete de Yoga e Treino Acte Sports TPE 6 mm",
    marca: "Acte Sports",
    modelo: "Tapete TPE 6 mm",
    categoriaSlug: "esporte-e-corrida",
    resumo:
      "Tapete antiderrapante em TPE (elastômero termoplástico) de 6 mm de espessura, textura dupla face para maior aderência no piso e alça de transporte inclusa.",
    idealPara: "Yoga, pilates, abdominais e alongamento em casa com muito mais estabilidade que EVA fino.",
    especificacoes: [
      { chave: "Foco", valor: "Yoga, pilates, alongamento e abdominais" },
      { chave: "Material", valor: "TPE antiderrapante dupla face (6 mm)" },
      { chave: "Portabilidade", valor: "Enrolável leve com alça de transporte" },
      { chave: "Dimensões", valor: "Aprox. 183 × 61 cm · 6 mm de espessura" },
    ],
    destaquesCurtos: ["TPE 6 mm", "Antiderrapante", "183 × 61 cm"],
    pros: [
      "TPE adere muito melhor ao chão e esfarela muito menos do que colchonetes de EVA baratos",
      "Espessura de 6 mm protege joelhos e cotovelos sem tirar estabilidade em posturas de equilíbrio",
      "Fácil de limpar com pano úmido e enrolar após o treino",
    ],
    contras: [
      "Evite treinar com tênis de solado cravado sobre o TPE para não rasgar a superfície",
      "Guarde enrolado longe de sol intenso para preservar a aderência",
    ],
    ofertas: ofertasPadrao("Tapete de Yoga Acte Sports TPE 6mm"),
    fonteEspecificacoes: "Ficha técnica oficial Acte Sports Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 24. ASPIRADORES E LIMPEZA AUTOMOTIVA (automotivo-e-motos)
  // ===========================================================================
  {
    id: "wap-car-12v2-aspirador",
    nome: "Aspirador de Pó Automotivo WAP Car 12V2",
    marca: "WAP",
    modelo: "Car 12V2",
    categoriaSlug: "automotivo-e-motos",
    resumo:
      "Aspirador portátil automotivo ligado direto na tomada 12V do carro com cabo longo de 3,7 m, filtro HEPA lavável, bico canto, bico escova e mangueira flexível.",
    idealPara: "Manter tapetes, bancos e frestas do carro livres de poeira, areia e migalhas sem ir ao lava-rápido.",
    especificacoes: [
      { chave: "Tipo", valor: "Aspirador automotivo 12V com filtro HEPA" },
      { chave: "Aplicação", valor: "Interior de carros (tomada 12V · cabo 3,7 m)" },
      { chave: "Acessórios", valor: "Bico canto, escova e mangueira extensora" },
      { chave: "Manutenção", valor: "Recipiente lavável sem saco descartável" },
    ],
    destaquesCurtos: ["12V · Cabo 3,7 m", "Filtro HEPA", "Bico Canto"],
    pros: [
      "Cabo de 3,7 metros alcança bancos traseiros e porta-malas na maioria dos carros",
      "Filtro HEPA lavável retém poeira fina sem gastar com sacos de reposição",
      "Acompanha bicos dedicados para cantos estreitos entre os bancos",
    ],
    contras: [
      "Potência de 12V é focada em manutenção leve (areia e migalhas) — não substitui aspirador industrial 127V/220V",
      "Recomendado usar com o motor ligado para não descarregar a bateria do carro",
    ],
    ofertas: ofertasPadrao("Aspirador Automotivo WAP Car 12V2"),
    fonteEspecificacoes: "Ficha técnica oficial WAP Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "vonixx-blend-ceramic-spray",
    nome: "Cera Líquida Vonixx Blend Ceramic & Carnaúba Spray (500 ml)",
    marca: "Vonixx",
    modelo: "Blend Spray Wax 500 ml",
    categoriaSlug: "automotivo-e-motos",
    resumo:
      "Cera híbrida spray com sílica (SiO2) e carnaúba tipo 1 brasileira que oferece brilho intenso, hidrorrepelência e proteção de até 4 meses com aplicação rápida em microfibra.",
    idealPara: "Proteger e dar brilho à pintura do carro ou moto em minutos após a lavagem em casa.",
    especificacoes: [
      { chave: "Tipo", valor: "Cera híbrida SiO2 + Carnaúba tipo 1 (Spray)" },
      { chave: "Aplicação", valor: "Pintura automotiva limpa e fria (carros e motos)" },
      { chave: "Volume", valor: "500 ml com gatilho pulverizador" },
      { chave: "Proteção", valor: "Brilho profundo e hidrorrepelência (até 4 meses)" },
    ],
    destaquesCurtos: ["SiO2 + Carnaúba", "500 ml Spray", "Hidrorrepelente"],
    pros: [
      "Aplicação extremamente rápida em spray usando apenas duas flanelas de microfibra",
      "Une o brilho quente da carnaúba com a resistência hidrofóbica do SiO2",
      "Rendimento excelente: poucas borrifadas cobrem cada peça da lataria",
    ],
    contras: [
      "Nunca aplique sob sol quente ou na lataria aquecida (pode manchar e exigir lustro extra)",
      "Evite excesso de produto por painel para facilitar a remoção",
    ],
    ofertas: ofertasPadrao("Cera Vonixx Blend Spray 500ml"),
    fonteEspecificacoes: "Ficha técnica oficial Vonixx Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "vonixx-sintra-fast-500ml",
    nome: "Limpador Bactericida Interno Vonixx Sintra Fast (500 ml)",
    marca: "Vonixx",
    modelo: "Sintra Fast 500 ml",
    categoriaSlug: "automotivo-e-motos",
    resumo:
      "Multilimpador automotivo pronto para uso com pH balanceado e ação bactericida desenvolvido para painéis, bancos de couro/tecido, volantes, portas e carpetes.",
    idealPara: "Higienização interna segura sem deixar o painel gorduroso nem ressecar plásticos.",
    especificacoes: [
      { chave: "Tipo", valor: "Multilimpador interno pronto para uso (pH balanceado)" },
      { chave: "Aplicação", valor: "Painel, volante, bancos, portas e teto automotivo" },
      { chave: "Volume", valor: "500 ml com gatilho pronto para uso" },
      { chave: "Diferencial", valor: "Ação bactericida · Acabamento natural sem brilho oleoso" },
    ],
    destaquesCurtos: ["Pronto p/ Uso", "Bactericida", "Sem Gordura"],
    pros: [
      "Pronto para uso — dispensa fazer diluições em borrifadores separados",
      "Remove oleosidade de volante e painel mantendo aspecto original fosco de fábrica",
      "Seguro para plásticos, borrachas, vinil e estofados automotivos",
    ],
    contras: [
      "Para uso profissional em muitos carros, a versão concentrada Sintra Pro rende mais",
      "Em estofados muito encardidos exige auxílio de escova macia ou extratora",
    ],
    ofertas: ofertasPadrao("Vonixx Sintra Fast 500ml"),
    fonteEspecificacoes: "Ficha técnica oficial Vonixx Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 25. CAPACETES E SUPORTES VEICULARES (automotivo-e-motos)
  // ===========================================================================
  {
    id: "ls2-ff358-capacete-fechado",
    nome: "Capacete Fechado LS2 FF358 Classic (Inmetro)",
    marca: "LS2",
    modelo: "FF358",
    categoriaSlug: "automotivo-e-motos",
    resumo:
      "Capacete fechado em resina termoplástica ABS de alta pressão (HPTT) com certificação Inmetro, forração cortada a laser removível e lavável, viseira 2 mm antirrisco e fecho micrométrico.",
    idealPara: "Motociclistas urbanos e de estrada que querem conforto acústico superior e forro lavável.",
    especificacoes: [
      { chave: "Tipo", valor: "Capacete fechado em ABS HPTT (aprox. 1.400 g)" },
      { chave: "Certificação", valor: "Selo obrigatório Inmetro · Viseira 2 mm troca rápida" },
      { chave: "Conforto", valor: "Forração hipoalergênica removível e lavável" },
      { chave: "Fecho", valor: "Engate micrométrico reforçado" },
    ],
    destaquesCurtos: ["Selo Inmetro", "Forro Lavável", "Viseira 2 mm"],
    pros: [
      "Forração removível e lavável mantém o capacete higiênico no uso diário",
      "Sistema de troca rápida de viseira facilita substituir lentes riscadas ou fumê",
      "Boa estabilidade aerodinâmica em velocidades de rodovia",
    ],
    contras: [
      "A forma da LS2 costuma ser justa — meça a circunferência da cabeça em cm antes de escolher o número",
      "Não possui óculos solar interno embutido neste modelo FF358",
    ],
    ofertas: ofertasPadrao("Capacete LS2 FF358 Original Inmetro"),
    fonteEspecificacoes: "Ficha técnica oficial LS2 Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "pro-tork-r8-capacete",
    nome: "Capacete Fechado Pro Tork R8 (Certificado Inmetro)",
    marca: "Pro Tork",
    modelo: "R8",
    categoriaSlug: "automotivo-e-motos",
    resumo:
      "Capacete fechado nacional com casco injetado em ABS, selo de certificação Inmetro, viseira cristal de 2 mm em policarbonato, entradas de ar frontais e fecho micrométrico.",
    idealPara: "Deslocamentos urbanos diários e capacete reserva para garupa dentro da norma Inmetro.",
    especificacoes: [
      { chave: "Tipo", valor: "Capacete fechado urbano em ABS" },
      { chave: "Certificação", valor: "Selo obrigatório Inmetro · Viseira cristal 2 mm" },
      { chave: "Conforto", valor: "Forro antialérgico + entradas de ar frontais" },
      { chave: "Fecho", valor: "Engate micrométrico de liberação rápida" },
    ],
    destaquesCurtos: ["Selo Inmetro", "Viseira 2 mm", "Uso Urbano"],
    pros: [
      "Opção acessível certificada pelo Inmetro com peças e viseiras fáceis de achar no Brasil",
      "Leve para trajetos curtos na cidade",
      "Engate micrométrico prático para colocar e tirar",
    ],
    contras: [
      "Isolamento acústico e acabamento interno mais simples que modelos de estrada como o LS2 FF358",
      "Confira exatamente sua medida (56, 58, 60 ou 62)",
    ],
    ofertas: ofertasPadrao("Capacete Pro Tork R8 Inmetro"),
    fonteEspecificacoes: "Ficha técnica oficial Pro Tork Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "baseus-suporte-celular-carro-gravidade",
    nome: "Suporte Veicular de Celular Baseus Metal Age (Gravidade)",
    marca: "Baseus",
    modelo: "Metal Age Gravity",
    categoriaSlug: "automotivo-e-motos",
    resumo:
      "Suporte veicular metálico com trava automática por gravidade para saída de ar, encaixe com uma mão, braços revestidos em silicone e abertura inferior para cabo de recarga.",
    idealPara: "Usar Waze ou Google Maps no carro sem ventosas que descolam do vidro no sol.",
    especificacoes: [
      { chave: "Tipo", valor: "Suporte veicular metálico por gravidade (saída de ar)" },
      { chave: "Certificação", valor: "Liga de alumínio + garras revestidas em silicone" },
      { chave: "Compatibilidade", valor: "Smartphones de 4,7\" a 6,7\" (vertical)" },
      { chave: "Diferencial", valor: "Abertura para cabo USB + trava com uma única mão" },
    ],
    destaquesCurtos: ["Corpo Metálico", "Trava 1 Mão", "Saída de Ar"],
    pros: [
      "Basta apoiar o celular para as hastes travarem automaticamente pelo peso",
      "Estrutura em liga de alumínio tem durabilidade superior a suportes plásticos frágeis",
      "Não obstrui o campo de visão do para-brisa como ventosas grandes",
    ],
    contras: [
      "Funciona apenas com o celular na posição vertical (não gira para modo paisagem)",
      "Verifique se as aletas da saída de ar do seu carro são horizontais e compatíveis",
    ],
    ofertas: ofertasPadrao("Suporte Veicular Baseus Metal Age Gravidade"),
    fonteEspecificacoes: "Ficha técnica oficial Baseus",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 26. LAVADORAS DE ALTA PRESSÃO (ferramentas)
  // ===========================================================================
  {
    id: "wap-atacama-smart-2200",
    nome: "Lavadora de Alta Pressão WAP Atacama Smart 2200 (1400W)",
    marca: "WAP",
    modelo: "Atacama Smart 2200",
    categoriaSlug: "ferramentas",
    resumo:
      "Lavadora residencial de até 1500 PSI e 1400 W com sistema Stop Total, alça e rodas para transporte, bico regulável (leque ou concentrado) e engate rápido de mangueira.",
    idealPara: "Limpeza de quintais, garagens, bicicletas, carros e calçadas economizando água.",
    especificacoes: [
      { chave: "Pressão máxima", valor: "1500 PSI" },
      { chave: "Potência / Vazão", valor: "1400 W · 330 L/h" },
      { chave: "Recursos", valor: "Stop Total, bico regulável e porta-acessórios" },
      { chave: "Voltagem", valor: "127V ou 220V (selecione no anúncio)" },
    ],
    destaquesCurtos: ["1500 PSI", "1400 W", "Stop Total"],
    pros: [
      "Sistema Stop Total desliga o motor ao soltar o gatilho, aumentando vida útil e economia",
      "Rodas integradas e corpo leve facilitam deslocar pelo quintal",
      "Rede de assistência técnica e peças WAP presente em todo o Brasil",
    ],
    contras: [
      "Mangueira de alta pressão de 3 m pode exigir mover a máquina ao lavar carros grandes",
      "Não é bivolt — confirme a voltagem da tomada externa",
    ],
    ofertas: ofertasPadrao("Lavadora de Alta Pressao WAP Atacama Smart 2200"),
    fonteEspecificacoes: "Ficha técnica oficial WAP Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "karcher-k2-plus-turbo",
    nome: "Lavadora de Alta Pressão Kärcher K2 Plus Turbo (1600 PSI)",
    marca: "Kärcher",
    modelo: "K2 Plus Turbo",
    categoriaSlug: "ferramentas",
    resumo:
      "Lavadora compacta da Kärcher com até 1600 PSI, 1400 W, lança turbo + bico leque regulável, aplicador de detergente e sistema Stop Total.",
    idealPara: "Uso doméstico frequente em calçadas, pisos com limo leve, muros e veículos.",
    especificacoes: [
      { chave: "Pressão máxima", valor: "1600 PSI" },
      { chave: "Potência / Vazão", valor: "1400 W · 300 L/h" },
      { chave: "Recursos", valor: "Stop Total, lança turbo + vario power e alça" },
      { chave: "Voltagem", valor: "127V ou 220V (selecione no anúncio)" },
    ],
    destaquesCurtos: ["1600 PSI", "Lança Turbo", "Kärcher"],
    pros: [
      "Lança turbo inclusa facilita remover limo resistente de calçadas e pedras",
      "Economia de até 80% de água em comparação com mangueira de jardim aberta",
      "Tradição global da Kärcher com ampla oferta de acessórios compatíveis",
    ],
    contras: [
      "Evite usar a lança turbo rotativa diretamente na lataria do carro (use o bico leque)",
      "Modelo dedicado à voltagem escolhida (127V ou 220V)",
    ],
    ofertas: ofertasPadrao("Lavadora de Alta Pressao Karcher K2 Plus Turbo"),
    fonteEspecificacoes: "Ficha técnica oficial Kärcher Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "electrolux-ews30-powerwash",
    nome: "Lavadora de Alta Pressão Electrolux PowerWash EWS30 (1800 PSI)",
    marca: "Electrolux",
    modelo: "EWS30",
    categoriaSlug: "ferramentas",
    resumo:
      "Lavadora residencial potente de 1800 PSI e 1450 W com mangueira de 3 m + cabo de 5 m (alcance total de 9 m), aplicador de sabão incluso e sistema Stop Total.",
    idealPara: "Quem precisa de mais pressão (1800 PSI) e bom alcance de cabo para quintais maiores.",
    especificacoes: [
      { chave: "Pressão máxima", valor: "1800 PSI" },
      { chave: "Potência / Vazão", valor: "1450 W · 300 L/h" },
      { chave: "Recursos", valor: "Stop Total, aplicador de detergente e bico vario" },
      { chave: "Voltagem", valor: "127V ou 220V (selecione no anúncio)" },
    ],
    destaquesCurtos: ["1800 PSI", "Cabo 5 m", "Aplicador Sabão"],
    pros: [
      "1800 PSI entregam excelente poder de remoção em pisos externos encardidos",
      "Cabo elétrico de 5 m amplia o raio de trabalho sem depender tanto de extensões",
      "Já acompanha reservatório aplicador de shampoo/detergente",
    ],
    contras: [
      "Não é projetada para uso comercial contínuo de lava-jato (respeite pausas do manual)",
      "Confira voltagem 127V ou 220V",
    ],
    ofertas: ofertasPadrao("Lavadora de Alta Pressao Electrolux EWS30 1800 PSI"),
    fonteEspecificacoes: "Ficha técnica oficial Electrolux Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 27. MALETAS DE FERRAMENTAS E MEDIÇÃO (ferramentas)
  // ===========================================================================
  {
    id: "bosch-glm-40-trena-laser",
    nome: "Trena a Laser Digital Bosch GLM 40 (Alcance 40 m)",
    marca: "Bosch",
    modelo: "GLM 40",
    categoriaSlug: "ferramentas",
    resumo:
      "Medidor de distância a laser da linha profissional Bosch com alcance de até 40 m, precisão de ±1,5 mm, cálculo automático de área/volume/Pitágoras, proteção IP54 e memória de 10 medidas.",
    idealPara: "Reformas, compra de móveis, arquitetura, corretores e medição precisa por uma única pessoa.",
    especificacoes: [
      { chave: "Tipo", valor: "Trena a laser digital profissional (até 40 m)" },
      { chave: "Diferencial", valor: "Precisão ±1,5 mm · Área, volume e Pitágoras" },
      { chave: "Proteção", valor: "IP54 (poeira e respingos) + visor iluminado" },
      { chave: "Alimentação", valor: "2 pilhas AAA (inclusas)" },
    ],
    destaquesCurtos: ["Alcance 40 m", "±1,5 mm", "IP54 Bosch"],
    pros: [
      "Mede cômodos inteiros, pé-direito e metragem quadrada em segundos sem ajuda de outra pessoa",
      "Proteção IP54 preparada para poeira de obra e reformas",
      "Memória automática guarda as últimas 10 medições",
    ],
    contras: [
      "Sob luz solar externa muito forte, o ponto laser fica mais difícil de enxergar a longas distâncias",
      "Mede exclusivamente em linha reta (não substitui fita métrica em superfícies curvas)",
    ],
    ofertas: ofertasPadrao("Trena a Laser Bosch GLM 40"),
    fonteEspecificacoes: "Ficha técnica oficial Bosch Ferramentas Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "tramontina-maleta-ferramentas-110-pecas",
    nome: "Maleta de Ferramentas Tramontina Master 110 Peças",
    marca: "Tramontina",
    modelo: "Master 110 Peças",
    categoriaSlug: "ferramentas",
    resumo:
      "Kit residencial e automotivo completo com 110 peças em maleta plástica rígida, reunindo chaves combinadas, soquetes, catraca, alicates, martelo, estilete, chaves de fenda/Philips e bits.",
    idealPara: "Equipar uma casa nova ou oficina doméstica de uma só vez com organização em maleta rígida.",
    especificacoes: [
      { chave: "Tipo", valor: "Maleta completa multiuso (110 peças)" },
      { chave: "Diferencial", valor: "Alicates, martelo, catraca, soquetes, chaves e bits" },
      { chave: "Proteção", valor: "Maleta rígida com encaixes individuais" },
      { chave: "Material", valor: "Aço cromo-vanádio e aço carbono temperado" },
    ],
    destaquesCurtos: ["110 Peças", "Maleta Rígida", "Tramontina"],
    pros: [
      "Cobre 95% dos reparos domésticos e ajustes simples sem sair comprando peça por peça",
      "Encaixes dedicados na maleta ajudam a perceber rapidamente se alguma chave ficou fora",
      "Qualidade confiável da linha Tramontina Master",
    ],
    contras: [
      "Maleta completa é pesada (~6 kg) — mais pensada para ficar em casa/porta-malas",
      "Bits e soquetes são voltados para uso doméstico/hobby, não mecânica pesada industrial",
    ],
    ofertas: ofertasPadrao("Maleta de Ferramentas Tramontina 110 Pecas"),
    fonteEspecificacoes: "Ficha técnica oficial Tramontina Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "vonder-jogo-chaves-catraca-46-pecas",
    nome: "Jogo de Soquetes e Chaves Catraca Vonder 46 Peças (1/4\")",
    marca: "Vonder",
    modelo: "Jogo Soquetes 46 Peças 1/4\"",
    categoriaSlug: "ferramentas",
    resumo:
      "Estojo compacto em aço cromo-vanádio com chave catraca reversível 1/4\", soquetes sextavados de 4 a 14 mm, extensões, junta universal, cabo T e bits variados.",
    idealPara: "Manutenção de bicicletas, motos, móveis, eletrônicos e apertos rápidos no carro.",
    especificacoes: [
      { chave: "Tipo", valor: "Jogo compacto de soquetes e catraca 1/4\" (46 peças)" },
      { chave: "Diferencial", valor: "Soquetes 4 a 14 mm + bits Torx/Allen/Philips + junta" },
      { chave: "Proteção", valor: "Maleta termoplástica compacta" },
      { chave: "Material", valor: "Aço Cromo-Vanádio (Cr-V)" },
    ],
    destaquesCurtos: ["46 Peças Cr-V", "Catraca 1/4\"", "Compacto"],
    pros: [
      "Formato compacto cabe facilmente no porta-luvas do carro ou na caixa da bike",
      "Peças em aço cromo-vanádio oferecem ótima resistência ao torque em parafusos pequenos/médios",
      "Junta universal e extensão flexível ajudam a alcançar parafusos escondidos",
    ],
    contras: [
      "Encaixe 1/4\" vai até 14 mm — não serve para porcas grandes de roda de carro (exigem 1/2\")",
      "Não substitui martelo ou alicate numa maleta doméstica geral",
    ],
    ofertas: ofertasPadrao("Jogo de Chaves Soquetes Catraca Vonder 46 Pecas"),
    fonteEspecificacoes: "Ficha técnica oficial Vonder Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 28. HIGIENE E TAPETES PET (pets-e-cuidados)
  // ===========================================================================
  {
    id: "super-secao-tapete-higienico-30un",
    nome: "Tapete Higiênico Super Secão Citrus (30 Unidades · 80 × 60 cm)",
    marca: "Petix Super Secão",
    modelo: "Super Secão 80×60 30un",
    categoriaSlug: "pets-e-cuidados",
    resumo:
      "Tapete higiênico com gel superabsorvente, barreiras antivazamento, fitas adesivas de fixação no piso/parede, atrativo canino e dimensões de 80 × 60 cm.",
    idealPara: "Cães de porte pequeno e médio em apartamentos buscando alta absorção sem vazar pelas bordas.",
    especificacoes: [
      { chave: "Porte indicado", valor: "Cães filhotes, pequenos e médios (80 × 60 cm)" },
      { chave: "Material", valor: "Gel superabsorvente + barreiras + fitas adesivas" },
      { chave: "Rendimento", valor: "Pacote com 30 unidades" },
      { chave: "Diferencial", valor: "Atrativo canino e controle de odor" },
    ],
    destaquesCurtos: ["80 × 60 cm", "30 Unidades", "Gel + Fitas"],
    pros: [
      "Fitas adesivas nos cantos mantêm o tapete firme no chão ou dobrado na parede para machos",
      "Gel absorvente retém bem o xixi evitando patinhas molhadas pela casa",
      "Tamanho amplo de 80 × 60 cm reduz erros fora do alvo",
    ],
    contras: [
      "Versão Citrus tem fragrância leve — se seu cão for sensível a cheiros, prefira a versão sem perfume",
      "Gera resíduo descartável contínuo (alternativa sustentável: tapetes laváveis)",
    ],
    ofertas: ofertasPadrao("Tapete Higienico Super Secao 30 Unidades"),
    fonteEspecificacoes: "Ficha técnica oficial Petix Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "pipicat-classic-areia-12kg",
    nome: "Areia Sanitária para Gatos Pipicat Classic (12 kg)",
    marca: "Pipicat",
    modelo: "Classic 12 kg",
    categoriaSlug: "pets-e-cuidados",
    resumo:
      "Granulado sanitário natural de argila bentonita com formação de torrões firmes, controle natural de odores, sem fragrância adicionada e embalagem econômica de 12 kg.",
    idealPara: "Tutores de gatos buscando excelente rendimento mensal e aceitação natural sem perfume forte.",
    especificacoes: [
      { chave: "Porte indicado", valor: "Gatos de todas as idades e portes" },
      { chave: "Material", valor: "Argila esmectita natural (sem fragrância)" },
      { chave: "Rendimento", valor: "Pacote econômico de 12 kg" },
      { chave: "Diferencial", valor: "Formação de torrões firmes para remoção com pá" },
    ],
    destaquesCurtos: ["Pacote 12 kg", "Sem Perfume", "Torrão Firme"],
    pros: [
      "Ausência de fragrância artificial favorece a aceitação por gatos exigentes",
      "Pacote de 12 kg oferece ótimo rendimento para casas com 1 ou mais gatos",
      "Facilmente encontrada em todo o varejo brasileiro",
    ],
    contras: [
      "Como toda areia de argila clássica, levanta um pouco de poeira ao despejar e exige descarte no lixo comum (nunca no vaso)",
      "Embalagem de 12 kg é pesada para manusear em prateleiras altas",
    ],
    ofertas: ofertasPadrao("Areia Higienica Pipicat Classic 12kg"),
    fonteEspecificacoes: "Ficha técnica oficial Pipicat / Kelco Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "chalesco-rasqueadeira-autolimpante",
    nome: "Escova Rasqueadeira Autolimpante Chalesco (Cães e Gatos)",
    marca: "Chalesco",
    modelo: "Rasqueadeira Autolimpante",
    categoriaSlug: "pets-e-cuidados",
    resumo:
      "Escova rasqueadeira com cerdas metálicas finas de pontas protegidas e botão traseiro retrátil que ejeta o bloco de pelos soltos de uma só vez.",
    idealPara: "Reduzir queda de pelos no sofá e evitar nós em cães e gatos de pelagem média ou longa.",
    especificacoes: [
      { chave: "Porte indicado", valor: "Cães e gatos (pelagem média e longa)" },
      { chave: "Material", valor: "Cerdas em aço inox + cabo emborrachado ergonômico" },
      { chave: "Rendimento", valor: "Uso contínuo com botão autolimpante" },
      { chave: "Diferencial", valor: "Cerdas retráteis facilitam limpeza em 1 clique" },
    ],
    destaquesCurtos: ["Autolimpante", "Cães e Gatos", "Cabo Emborr."],
    pros: [
      "Botão traseiro recolhe as cerdas e solta todos os pelos acumulados de uma vez no lixo",
      "Escovação regular diminui significativamente pelos soltos pela casa e bolas de pelo em gatos",
      "Cabo ergonômico reduz cansaço no punho",
    ],
    contras: [
      "Escove sempre suavemente no sentido do pelo para não irritar a pele sensível do animal",
      "Confira o tamanho da escova (P, M ou G) conforme o porte do pet",
    ],
    ofertas: ofertasPadrao("Rasqueadeira Autolimpante Chalesco"),
    fonteEspecificacoes: "Ficha técnica oficial Chalesco Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 29. CAMAS E PASSEIO PET (pets-e-cuidados)
  // ===========================================================================
  {
    id: "zeedog-peitoral-mesh-plus",
    nome: "Peitoral Respirável Zee.Dog Mesh Plus para Cães",
    marca: "Zee.Dog",
    modelo: "Peitoral Mesh Plus",
    categoriaSlug: "pets-e-cuidados",
    resumo:
      "Peitoral anatômico em tela mesh leve e arejada com ajuste na barriga, fecho com sistema de trava de segurança de 4 pontos e argola metálica para guia sem pressionar o pescoço.",
    idealPara: "Passeios confortáveis em dias quentes com cães de pequeno e médio porte.",
    especificacoes: [
      { chave: "Porte indicado", valor: "Pequeno a Grande (escolha PP, P, M ou G por medida)" },
      { chave: "Material", valor: "Tela Mesh respirável + fecho trava 4 pontos" },
      { chave: "Higienização", valor: "Lavável à mão com secagem rápida" },
      { chave: "Segurança", valor: "Distribui tensão no peito sem sufocar a traqueia" },
    ],
    destaquesCurtos: ["Tela Respirável", "Trava 4 Pontos", "Zee.Dog"],
    pros: [
      "Tela mesh leve e ventilada evita superaquecimento do cão no clima brasileiro",
      "Fecho com trava de segurança reduz risco de abertura acidental durante puxões",
      "Não comprime a garganta como coleiras comuns de pescoço",
    ],
    contras: [
      "É indispensável medir o tórax e pescoço do cão em cm na tabela oficial da Zee.Dog antes de comprar",
      "Não é peitoral antitração frontal (para cães que puxam muito, avalie o modelo SofterWalk)",
    ],
    ofertas: ofertasPadrao("Peitoral Zee Dog Mesh Plus"),
    fonteEspecificacoes: "Ficha técnica oficial Zee.Dog Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "pickorruchos-cama-impermeavel-g",
    nome: "Cama Pet Impermeável com Zíper Pickorruchos (Lavável)",
    marca: "Pickorruchos",
    modelo: "Cama Impermeável Zíper",
    categoriaSlug: "pets-e-cuidados",
    resumo:
      "Caminha estruturada com tecido impermeável de alta resistência, fundo isolante contra friagem do piso e zíperes laterais completos para retirar todos os refis e lavar a capa na máquina.",
    idealPara: "Cães e gatos que sujam facilmente a caminha e precisam de higienização frequente.",
    especificacoes: [
      { chave: "Porte indicado", valor: "Pequeno, Médio ou Grande (confira medidas internas)" },
      { chave: "Material", valor: "Tecido impermeável resistente + enchimento removível" },
      { chave: "Higienização", valor: "Zíper total para lavagem da capa em máquina" },
      { chave: "Segurança", valor: "Base impermeável isola umidade e friagem do piso" },
    ],
    destaquesCurtos: ["Impermeável", "Zíper Lavável", "Isola Friagem"],
    pros: [
      "Zíperes nos quatro lados permitem remover os enchimentos e lavar a capa sem deformar",
      "Tecido impermeável facilita passar pano úmido e solta pelos com facilidade",
      "Laterais acolchoadas servem de apoio de cabeça para o pet",
    ],
    contras: [
      "Meça o pet deitado esticado para escolher o tamanho interno folgado",
      "Nenhum tecido comum é 100% à prova de cães destruidores que roem zíperes",
    ],
    ofertas: ofertasPadrao("Cama Pet Impermeavel com Ziper Pickorruchos"),
    fonteEspecificacoes: "Ficha técnica oficial Pickorruchos Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "furacao-pet-arranhador-rampa-gatos",
    nome: "Arranhador Rampa Furacão Pet para Gatos",
    marca: "Furacão Pet",
    modelo: "Arranhador Rampa",
    categoriaSlug: "pets-e-cuidados",
    resumo:
      "Arranhador inclinado em rampa que permite ao gato alongar a coluna e desgastar naturalmente as unhas em superfície resistente, ajudando a redirecionar arranhões para longe do sofá.",
    idealPara: "Enriquecimento ambiental de gatos em apartamentos protegendo sofás e poltronas.",
    especificacoes: [
      { chave: "Porte indicado", valor: "Gatos filhotes e adultos" },
      { chave: "Material", valor: "Base firme + superfície arranhadora texturizada" },
      { chave: "Higienização", valor: "Limpeza a seco / aspirador de pelos" },
      { chave: "Segurança", valor: "Formato inclinado estável que não tomba fácil" },
    ],
    destaquesCurtos: ["Protege Sofá", "Formato Rampa", "Para Gatos"],
    pros: [
      "Ângulo inclinado favorece o alongamento natural de costas e ombros dos felinos",
      "Base apoiada no chão não tomba quando o gato aplica força",
      "Fácil de posicionar próximo ao braço do sofá para redirecionar o hábito",
    ],
    contras: [
      "Superfície de papelão/sisal sofre desgaste natural com o uso (sinal de que o gato está usando!)",
      "Confira as medidas do anúncio caso seu gato seja muito grande",
    ],
    ofertas: ofertasPadrao("Arranhador Rampa para Gatos Furacao Pet"),
    fonteEspecificacoes: "Ficha técnica oficial Furacão Pet Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 30. CARRINHOS DE BEBÊ INMETRO (bebes-e-infantil)
  // ===========================================================================
  {
    id: "galzerano-olympus-carrinho",
    nome: "Carrinho de Bebê Berço Galzerano Olympus (Inmetro)",
    marca: "Galzerano",
    modelo: "Olympus",
    categoriaSlug: "bebes-e-infantil",
    resumo:
      "Carrinho berço e passeio certificado pelo Inmetro para bebês desde recém-nascido até 15 kg, com assento reversível que vira moisés, capota retrátil com visor e cinto de 5 pontos.",
    idealPara: "Quem quer função moisés desde o nascimento com possibilidade de acoplar bebê conforto.",
    especificacoes: [
      { chave: "Tipo / Peso", valor: "Berço/Moisés reversível · 0 a 15 kg" },
      { chave: "Certificação", valor: "Registro Inmetro + cinto de 5 pontos" },
      { chave: "Recursos", valor: "Assento reversível, capota com visor e porta-objetos" },
      { chave: "Compatibilidade", valor: "Aceita bebê conforto Grid/Cocoon (conforme versão)" },
    ],
    destaquesCurtos: ["Vira Moisés", "Selo Inmetro", "Até 15 kg"],
    pros: [
      "Função moisés oferece posição totalmente deitada confortável para recém-nascidos",
      "Assento reversível permite manter o bebê virado para os pais nos primeiros meses",
      "Marca nacional tradicional com peças fáceis de encontrar",
    ],
    contras: [
      "Mais volumoso fechado do que carrinhos pocket compactos (confira o porta-malas)",
      "Verifique se o anúncio é apenas o carrinho ou o conjunto Travel System com bebê conforto",
    ],
    ofertas: ofertasPadrao("Carrinho de Bebe Galzerano Olympus"),
    fonteEspecificacoes: "Ficha técnica oficial Galzerano Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "cosco-reverse-carrinho-berco",
    nome: "Carrinho de Bebê Cosco Reverse (Alça Reversível · Inmetro)",
    marca: "Cosco",
    modelo: "Reverse",
    categoriaSlug: "bebes-e-infantil",
    resumo:
      "Carrinho berço e passeio com certificação Inmetro (até 15 kg), alça reversível prática em um movimento, encosto com múltiplas posições de reclínio, bandeja frontal e cesto inferior.",
    idealPara: "Passeios cotidianos buscando virar a alça rapidamente contra sol ou vento com ótimo custo-benefício.",
    especificacoes: [
      { chave: "Tipo / Peso", valor: "Berço com alça reversível · 0 a 15 kg" },
      { chave: "Certificação", valor: "Registro Inmetro + cinto 5 pontos + freios traseiros" },
      { chave: "Recursos", valor: "Alça reversível, bandeja frontal e apoio de pés ajustável" },
      { chave: "Fechamento", valor: "Fechamento tipo envelope com trava" },
    ],
    destaquesCurtos: ["Alça Reversível", "Selo Inmetro", "0 a 15 kg"],
    pros: [
      "Alça reversível muda a direção sem precisar desencaixar o assento com o bebê",
      "Bandeja frontal com porta-copos útil para lanches e mamadeira durante o passeio",
      "Acolchoado removível e lavável",
    ],
    contras: [
      "Fechamento envelope ocupa mais largura no porta-malas do que modelos compactos de viagem",
      "Rodas voltadas para calçadas e shoppings (não para terrenos irregulares pesados)",
    ],
    ofertas: ofertasPadrao("Carrinho de Bebe Cosco Reverse"),
    fonteEspecificacoes: "Ficha técnica oficial Cosco Kids Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "burigotto-up-carrinho-compacto",
    nome: "Carrinho Compacto de Viagem Burigotto Up! (Inmetro)",
    marca: "Burigotto",
    modelo: "Up!",
    categoriaSlug: "bebes-e-infantil",
    resumo:
      "Carrinho ultracompacto certificado pelo Inmetro (até 15 kg) com fechamento super compacto e alça estilo mala para carregar no ombro ou guardar em porta-malas pequenos.",
    idealPara: "Famílias com carro hatch pequeno, apartamentos sem elevador ou viagens de avião.",
    especificacoes: [
      { chave: "Tipo / Peso", valor: "Compacto de viagem (~6,6 kg) · 0 a 15 kg" },
      { chave: "Certificação", valor: "Registro Inmetro + cinto 5 pontos" },
      { chave: "Recursos", valor: "Fechamento compacto, alça de transporte e múltiplas posições" },
      { chave: "Diferencial", valor: "Cabe em porta-malas compactos e fácil de subir escadas" },
    ],
    destaquesCurtos: ["Compacto ~6,6 kg", "Alça Mala", "Inmetro"],
    pros: [
      "Peso leve e fechamento reduzido salvam espaço no porta-malas em viagens",
      "Pode ser aberto e fechado rapidamente na rotina urbana",
      "Encosto multiposições com capota regulável",
    ],
    contras: [
      "Não possui alça reversível nem vira moisés estruturado",
      "Antes de levar na cabine do avião, confirme sempre a política de dimensões da companhia aérea",
    ],
    ofertas: ofertasPadrao("Carrinho de Bebe Compacto Burigotto Up"),
    fonteEspecificacoes: "Ficha técnica oficial Burigotto Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 31. BABÁS ELETRÔNICAS E CUIDADOS DO BEBÊ (bebes-e-infantil)
  // ===========================================================================
  {
    id: "motorola-vm481-baba-eletronica",
    nome: "Babá Eletrônica com Tela Motorola Nursery VM481",
    marca: "Motorola Nursery",
    modelo: "VM481",
    categoriaSlug: "bebes-e-infantil",
    resumo:
      "Babá eletrônica com monitor colorido dedicado de 2,0\", conexão digital criptografada de 2,4 GHz FHSS (sem depender de internet/Wi-Fi), visão noturna infravermelha e zoom digital.",
    idealPara: "Pais que querem monitorar o berço em tela própria sem ocupar a bateria do celular nem depender de Wi-Fi.",
    especificacoes: [
      { chave: "Tipo", valor: "Babá eletrônica com monitor 2,0\" dedicado (FHSS)" },
      { chave: "Segurança", valor: "Conexão privada 2,4 GHz sem Wi-Fi · Homologada Anatel" },
      { chave: "Recursos", valor: "Visão noturna IR, microfone sensível e zoom digital" },
      { chave: "Alimentação", valor: "Unidade dos pais recarregável + câmera bivolt" },
    ],
    destaquesCurtos: ["Sem Wi-Fi (FHSS)", "Visão Noturna", "Monitor Próprio"],
    pros: [
      "Funciona mesmo se a internet cair ou em casas de praia/viagens sem Wi-Fi",
      "Deixa o celular livre e oferece conexão local privada sem exposição à nuvem",
      "Visão noturna infravermelha acompanha o sono com a luz totalmente apagada",
    ],
    contras: [
      "Tela de 2,0\" é compacta e não permite ver o bebê fora do alcance local da casa",
      "A câmera do quarto precisa ficar ligada na tomada (bivolt)",
    ],
    ofertas: ofertasPadrao("Baba Eletronica Motorola VM481"),
    fonteEspecificacoes: "Ficha técnica oficial Motorola Nursery Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "philips-avent-mamadeira-petala-3",
    nome: "Mamadeira Philips Avent Pétala 3.0 Anticólica (260 ml)",
    marca: "Philips Avent",
    modelo: "Pétala 3.0 (Natural Response) 260 ml",
    categoriaSlug: "bebes-e-infantil",
    resumo:
      "Mamadeira livre de BPA com bico Natural Response (libera o leite apenas quando o bebê suga ativamente), válvula anticólica integrada e gargalo largo fácil de higienizar.",
    idealPara: "Facilitar a rotina de alimentação com bico macio que reduz engasgos e entrada de ar.",
    especificacoes: [
      { chave: "Tipo", valor: "Mamadeira anticólica 260 ml · Bico Natural Response" },
      { chave: "Segurança", valor: "Livre de BPA · Registro Inmetro / Anvisa" },
      { chave: "Recursos", valor: "Válvula anticólica + bico que não goteja ao virar" },
      { chave: "Higienização", valor: "Poucas peças e gargalo largo fácil de esterilizar" },
    ],
    destaquesCurtos: ["Livre de BPA", "Anticólica", "260 ml"],
    pros: [
      "Bico Natural Response respeita o ritmo de sucção e pausa do bebê sem pingar",
      "Poucas peças facilitam muito a lavagem e esterilização diária",
      "Bicos de reposição com diferentes fluxos amplamente encontrados em farmácias e lojas",
    ],
    contras: [
      "Verifique a numeração de fluxo do bico (1 a 5) compatível com a fase do bebê",
      "Siga sempre a orientação do pediatra sobre aleitamento e uso de mamadeiras",
    ],
    ofertas: ofertasPadrao("Mamadeira Philips Avent Petala 3.0 260ml"),
    fonteEspecificacoes: "Ficha técnica oficial Philips Avent Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "fisher-price-tapete-atividades-piano",
    nome: "Tapete de Atividades Fisher-Price Piano Deluxe (Inmetro)",
    marca: "Fisher-Price",
    modelo: "Ginásio Piano Deluxe",
    categoriaSlug: "bebes-e-infantil",
    resumo:
      "Tapete sensorial certificado pelo Inmetro com arco de brinquedos reposicionáveis, espelho de autodescoberta e teclado piano removível acionado pelos pés ou mãos com tecnologia Smart Stages.",
    idealPara: "Estimular coordenação motora, tempo de bruços (tummy time) e sentidos desde os primeiros meses.",
    especificacoes: [
      { chave: "Tipo", valor: "Tapete ginásio sensorial com piano removível" },
      { chave: "Segurança", valor: "Certificação Inmetro · Tapete lavável à máquina" },
      { chave: "Recursos", valor: "4 modos de brincar (deitado, bruços, sentado e piano móvel)" },
      { chave: "Alimentação", valor: "3 pilhas AA para luzes e músicas educativas" },
    ],
    destaquesCurtos: ["Selo Inmetro", "Piano Removível", "Tapete Lavável"],
    pros: [
      "Acompanha o crescimento: começa no berço/chão e o piano destaca para brincar sentado",
      "Tapete acolchoado pode ser lavado facilmente na máquina após respingos",
      "Músicas e teclas luminosas mantêm o bebê entretido durante o tummy time",
    ],
    contras: [
      "Em pisos muito frios, vale colocar um tapete de EVA fino por baixo do tecido",
      "Confirme se o anúncio traz áudio em português (versão nacional Mattel Brasil)",
    ],
    ofertas: ofertasPadrao("Tapete de Atividades Fisher Price Piano Deluxe"),
    fonteEspecificacoes: "Ficha técnica oficial Fisher-Price / Mattel Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 32. MOCHILAS PARA NOTEBOOK E VIAGEM (viagem-e-malas)
  // ===========================================================================
  {
    id: "dell-essential-backpack-15",
    nome: "Mochila para Notebook Dell Essential 15,6\" (ES1520P)",
    marca: "Dell",
    modelo: "ES1520P",
    categoriaSlug: "viagem-e-malas",
    resumo:
      "Mochila leve e discreta projetada para notebooks até 15,6\", tecido externo resistente à água, detalhes refletivos frontais, bolso acolchoado dedicado e bolsos laterais para garrafa.",
    idealPara: "Faculdade, transporte público e rotina diária com notebook buscando leveza e visual sóbrio.",
    especificacoes: [
      { chave: "Notebook", valor: "Compartimento acolchoado até 15,6\"" },
      { chave: "Material / Proteção", valor: "Poliéster resistente à água + detalhes refletivos" },
      { chave: "Organização", valor: "Bolso frontal zíper + 2 bolsos laterais telados · ~450 g" },
      { chave: "Alça de mala", valor: "Não (foco em leveza urbana diária)" },
    ],
    destaquesCurtos: ["Até 15,6\"", "Leve ~450 g", "Refletiva"],
    pros: [
      "Extremamente leve (~450 g), evitando peso morto extra nas costas no dia a dia",
      "Visual minimalista resistente a garoas leves com detalhes refletivos para noite",
      "Qualidade de zíperes e costura oficial da Dell",
    ],
    contras: [
      "Não possui faixa traseira carona para acoplar na haste da mala de rodinhas",
      "Volume interno enxuto — não indicada para carregar roupas de viagem longa junto do notebook",
    ],
    ofertas: ofertasPadrao("Mochila Dell Essential 15.6 ES1520P Original"),
    fonteEspecificacoes: "Ficha técnica oficial Dell Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "samsonite-ikonn-mochila-notebook",
    nome: "Mochila Executiva Samsonite Ikonn para Notebook 15,6\"",
    marca: "Samsonite",
    modelo: "Ikonn Laptop Backpack",
    categoriaSlug: "viagem-e-malas",
    resumo:
      "Mochila executiva estruturada em poliéster de alta durabilidade com compartimento acolchoado para notebook até 15,6\", divisória para tablet, painel traseiro respirável e alça carona para mala.",
    idealPara: "Viagens de trabalho e rotina corporativa que exigem organização e encaixe na mala de bordo.",
    especificacoes: [
      { chave: "Notebook", valor: "Compartimento acolchoado até 15,6\" + bolso tablet" },
      { chave: "Material / Proteção", valor: "Poliéster reforçado resistente à água" },
      { chave: "Organização", valor: "Múltiplos compartimentos organizadores + costado acolchoado" },
      { chave: "Alça de mala", valor: "Sim (alça carona traseira para mala de rodinhas)" },
    ],
    destaquesCurtos: ["Alça p/ Mala", "Samsonite", "Executiva 15,6\""],
    pros: [
      "Alça carona traseira prende a mochila firmemente na haste da mala no aeroporto",
      "Acabamento executivo estruturado que mantém a mochila em pé e protege o notebook",
      "Excelente divisão interna para carregadores, documentos, canetas e tablet",
    ],
    contras: [
      "Mais estruturada e pesada do que mochilas finas universitárias",
      "Investimento superior frente a mochilas básicas de entrada",
    ],
    ofertas: ofertasPadrao("Mochila Samsonite Ikonn Notebook 15.6"),
    fonteEspecificacoes: "Ficha técnica oficial Samsonite Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "swissport-mochila-executiva-impermeavel",
    nome: "Mochila Executiva Impermeável Swissport com Alça de Mala",
    marca: "Swissport",
    modelo: "Executiva Impermeável 15,6\"",
    categoriaSlug: "viagem-e-malas",
    resumo:
      "Mochila espaçosa em poliéster de alta densidade resistente à água com compartimento para notebook até 15,6\", costura reforçada, bolso antifurto traseiro e encaixe para mala.",
    idealPara: "Quem precisa levar notebook, carregadores e muda de roupa extra com proteção contra chuva.",
    especificacoes: [
      { chave: "Notebook", valor: "Compartimento acolchoado até 15,6\"" },
      { chave: "Material / Proteção", valor: "Poliéster alta densidade resistente à água" },
      { chave: "Organização", valor: "3+ divisórias, bolso traseiro oculto e saída USB pass-through" },
      { chave: "Alça de mala", valor: "Sim (alça traseira para haste de mala)" },
    ],
    destaquesCurtos: ["Resist. Água", "Alça p/ Mala", "Bolso Oculto"],
    pros: [
      "Bolso oculto nas costas ajuda a proteger passaporte, carteira e celular em deslocamentos",
      "Bom espaço interno para combinar trabalho e viagens curtas de 1 a 2 dias",
      "Alças largas acolchoadas distribuem melhor o peso nos ombros",
    ],
    contras: [
      "A saída USB externa é apenas um cabo extensor — exige conectar seu próprio power bank por dentro",
      "Resistente à chuva comum, mas costuras/zíperes não foram feitos para submersão",
    ],
    ofertas: ofertasPadrao("Mochila Executiva Impermeavel Swissport Notebook"),
    fonteEspecificacoes: "Ficha técnica oficial Swissport Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 33. ACESSÓRIOS ESSENCIAIS DE VIAGEM (viagem-e-malas)
  // ===========================================================================
  {
    id: "anker-powercore-10000-powerbank",
    nome: "Carregador Portátil Power Bank Anker PowerCore 10.000 mAh",
    marca: "Anker",
    modelo: "PowerCore 10000 (USB-C)",
    categoriaSlug: "viagem-e-malas",
    resumo:
      "Bateria portátil ultracompacta de 10.000 mAh (37 Wh, liberada para bagagem de mão em voos) com sistema de proteção MultiProtect e entrega eficiente de carga para smartphones.",
    idealPara: "Garantir 1 a 2 recargas extras do celular em voos, passeios longos e emergências.",
    especificacoes: [
      { chave: "Tipo", valor: "Power Bank 10.000 mAh (37 Wh · ~180–210 g)" },
      { chave: "Bagagem de mão", valor: "Liberado na cabine (nunca despachar no porão)" },
      { chave: "Recursos", valor: "Proteção MultiProtect Anker + LEDs indicadores" },
      { chave: "Compatibilidade", valor: "Smartphones Android, iPhone, fones e relógios" },
    ],
    destaquesCurtos: ["10.000 mAh", "Anker Seguro", "Cabe no Bolso"],
    pros: [
      "Células confiáveis e sistema MultiProtect protegem a bateria do celular contra sobrecarga",
      "Capacidade de 37 Wh fica bem abaixo do limite de 100 Wh das companhias aéreas",
      "Leve e compacto para andar no bolso ou bolsa o dia todo",
    ],
    contras: [
      "Confira a versão exata das portas e potência (12W vs. 22.5W/PD) no anúncio",
      "Pelas normas de aviação, power banks devem ir SEMPRE na bagagem de mão, nunca despachados",
    ],
    ofertas: ofertasPadrao("Power Bank Anker 10000mAh Original"),
    fonteEspecificacoes: "Ficha técnica oficial Anker",
    atualizadoEm: DATA_V2,
  },
  {
    id: "baseus-carregador-gan-65w",
    nome: "Carregador Rápido Baseus GaN5 Pro 65W (3 Portas USB-C/USB-A)",
    marca: "Baseus",
    modelo: "GaN5 Pro 65W",
    categoriaSlug: "viagem-e-malas",
    resumo:
      "Carregador compacto de nitreto de gálio (GaN) bivolt com 65 W totais divididos em 2 portas USB-C Power Delivery + 1 USB-A, capaz de alimentar notebook USB-C, celular e fone na mesma tomada.",
    idealPara: "Substituir o tijolo grande do notebook e vários carregadores por uma única peça na mala.",
    especificacoes: [
      { chave: "Tipo", valor: "Carregador GaN 65 W (2× USB-C PD + 1× USB-A)" },
      { chave: "Bagagem de mão", valor: "Bivolt 100–240 V · Padrão brasileiro/EU compacto" },
      { chave: "Recursos", valor: "Power Delivery 3.0, PPS e controle térmico BCT" },
      { chave: "Compatibilidade", valor: "Notebooks USB-C (até 65 W), tablets e smartphones" },
    ],
    destaquesCurtos: ["65 W GaN", "3 Portas", "Carrega Notebook"],
    pros: [
      "Carrega notebook USB-C e celular ao mesmo tempo usando uma única tomada de hotel ou aeroporto",
      "Tecnologia GaN reduz drasticamente o tamanho e peso frente a fontes originais antigas",
      "Suporta padrões PD e PPS (compatível com carregamento super-rápido Samsung/iPhone/MacBook)",
    ],
    contras: [
      "Ao plugar 2 ou 3 aparelhos juntos, os 65 W são divididos entre as portas (ex.: 45 W + 20 W)",
      "Confira se o pino do anúncio já é padrão brasileiro (NBR) ou europeu compatível",
    ],
    ofertas: ofertasPadrao("Carregador Baseus GaN 65W 3 Portas Original"),
    fonteEspecificacoes: "Ficha técnica oficial Baseus",
    atualizadoEm: DATA_V2,
  },
  {
    id: "jacki-design-kit-organizador-mala-6p",
    nome: "Kit Organizador de Mala Jacki Design 6 Peças (Cubos de Viagem)",
    marca: "Jacki Design",
    modelo: "Kit Organizador 6 Peças",
    categoriaSlug: "viagem-e-malas",
    resumo:
      "Conjunto com 3 cubos telados de diferentes tamanhos para roupas + 3 bolsas fechadas para calçados, roupas íntimas e acessórios, mantendo a mala de bordo compacta e organizada.",
    idealPara: "Aproveitar cada centímetro da mala de bordo de 10 kg sem bagunçar tudo ao procurar uma camiseta.",
    especificacoes: [
      { chave: "Tipo", valor: "Kit 6 peças (3 cubos telados + 3 bolsas fechadas)" },
      { chave: "Bagagem de mão", valor: "Ideal para malas P (bordo ANAC), M e G" },
      { chave: "Recursos", valor: "Poliéster leve lavável + tela respirável com zíper" },
      { chave: "Compatibilidade", valor: "Separa roupas limpas, sujas, calçados e cabos" },
    ],
    destaquesCurtos: ["6 Peças", "Tela Respirável", "Para Bordo 10 kg"],
    pros: [
      "Facilita separar roupas por tipo ou por dia, evitando revirar a mala inteira no hotel",
      "Peso quase imperceptível — não rouba cota dos 10 kg da mala de bordo",
      "Visor telado nos cubos maiores permite identificar rapidamente o que está dentro",
    ],
    contras: [
      "Não são sacos a vácuo (organizam e comprimem levemente, sem bomba de sucção)",
      "Evite forçar zíperes com peças muito acima da capacidade de cada cubo",
    ],
    ofertas: ofertasPadrao("Kit Organizador de Mala 6 Pecas Jacki Design"),
    fonteEspecificacoes: "Ficha técnica oficial Jacki Design Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 34. INSTRUMENTOS E TECLADOS INICIANTES (hobbies-e-criatividade)
  // ===========================================================================
  {
    id: "casio-ct-s100-teclado-61",
    nome: "Teclado Musical Portátil Casio Casiotone CT-S100 (61 Teclas)",
    marca: "Casio",
    modelo: "CT-S100",
    categoriaSlug: "hobbies-e-criatividade",
    resumo:
      "Teclado arranjador portátil de 61 teclas tamanho padrão com alça de transporte integrada, 122 timbres, 61 ritmos, saída USB-MIDI para conectar ao computador/apps e funcionamento a fonte ou pilhas.",
    idealPara: "Iniciantes em música, aulas infantis/adultas e estudo portátil usando aplicativos de aprendizado.",
    especificacoes: [
      { chave: "Tipo", valor: "Teclado musical portátil 61 teclas (tamanho padrão)" },
      { chave: "Recursos", valor: "122 timbres, 61 ritmos, saída P2 fone e porta USB-MIDI" },
      { chave: "Alimentação", valor: "Fonte bivolt (confira se inclusa) ou 6 pilhas AA" },
      { chave: "Indicação", valor: "Iniciantes, estudo em casa e controlador MIDI leve" },
    ],
    destaquesCurtos: ["61 Teclas", "USB-MIDI", "Saída Fone"],
    pros: [
      "Porta USB-MIDI permite usar o teclado em programas musicais e apps de aula no PC",
      "Saída para fone de ouvido possibilita estudar à noite em apartamento sem incomodar vizinhos",
      "Alça integrada e peso leve (~3,3 kg) facilitam transportar para aulas",
    ],
    contras: [
      "Teclas não possuem sensibilidade ao toque (quem busca dinâmica de piano deve olhar CT-S300 ou pianos digitais)",
      "Estante em X e banqueta costumam ser vendidos separadamente",
    ],
    ofertas: ofertasPadrao("Teclado Musical Casio Casiotone CT-S100 61 Teclas"),
    fonteEspecificacoes: "Ficha técnica oficial Casio Musical Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "tagima-memphis-ac39-violao",
    nome: "Violão Clássico Nylon Tagima Memphis AC-39",
    marca: "Tagima Memphis",
    modelo: "AC-39",
    categoriaSlug: "hobbies-e-criatividade",
    resumo:
      "Violão acústico clássico 4/4 de entrada da linha Memphis by Tagima com cordas de nylon, corpo em Linden e tarraxas clássicas, muito adotado por iniciantes e escolas no Brasil.",
    idealPara: "Primeiro violão acessível com cordas de nylon macias para testar o hobby sem gastar muito.",
    especificacoes: [
      { chave: "Tipo", valor: "Violão clássico acústico 4/4 (cordas de nylon)" },
      { chave: "Recursos", valor: "Tampo/laterais em Linden · Braço confortável iniciante" },
      { chave: "Alimentação", valor: "Acústico puro (dispensa bateria ou amplificador)" },
      { chave: "Indicação", valor: "Primeiro violão, aulas escolares e estudo inicial" },
    ],
    destaquesCurtos: ["Nylon Macio", "Tagima Memphis", "Tamanho 4/4"],
    pros: [
      "Excelente porta de entrada com cordas de nylon que agridem menos os dedos de iniciantes",
      "Ampla disponibilidade de cores e kits com capa no mercado brasileiro",
      "Tamanho adulto 4/4 com escala padrão para aprendizado correto dos acordes",
    ],
    contras: [
      "Construção mais simples que o Yamaha C40M — recomenda-se uma regulagem leve e troca de encordoamento ao evoluir",
      "Versão acústica sem captador elétrico nem afinador embutido",
    ],
    ofertas: ofertasPadrao("Violao Tagima Memphis AC-39 Nylon"),
    fonteEspecificacoes: "Ficha técnica oficial Tagima Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "fender-afinador-clipe-ft-1",
    nome: "Afinador Digital de Clipe Cromático Fender FT-1 Pro",
    marca: "Fender",
    modelo: "FT-1 Pro Clip-On",
    categoriaSlug: "hobbies-e-criatividade",
    resumo:
      "Afinador cromático de clipe com sensor de vibração integrado (afina mesmo em salas barulhentas), visor LCD colorido giratório 360° e modos dedicados para violão, guitarra, baixo, ukulele e violino.",
    idealPara: "Todo estudante de cordas que precisa afinar o instrumento rápido e com precisão em segundos.",
    especificacoes: [
      { chave: "Tipo", valor: "Afinador digital cromático de clipe (por vibração)" },
      { chave: "Recursos", valor: "Modos Cromático, Violão, Baixo, Ukulele e Violino" },
      { chave: "Alimentação", valor: "Bateria moeda CR2032 (inclusa)" },
      { chave: "Indicação", valor: "Estudantes e músicos (funciona até em ambientes barulhentos)" },
    ],
    destaquesCurtos: ["Sensor Vibração", "Visor Colorido", "Fender"],
    pros: [
      "Capta a vibração direto da madeira do instrumento, sem sofrer com barulho externo como apps de celular",
      "Visor muda para verde quando a nota está exatamente afinada",
      "Clipe articulado serve em violão, guitarra, baixo e ukulele",
    ],
    contras: [
      "Utiliza bateria botão CR2032 (lembre de desligar após o uso para durar meses)",
      "Cuidado ao deixar preso na capa do violão para não pressionar o visor",
    ],
    ofertas: ofertasPadrao("Afinador Digital Fender FT-1 Pro Clip"),
    fonteEspecificacoes: "Ficha técnica oficial Fender",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 35. ACESSÓRIOS FOTO E VÍDEO CRIADORES (hobbies-e-criatividade)
  // ===========================================================================
  {
    id: "boya-by-m1-lapela",
    nome: "Microfone de Lapela Omnidirecional Boya BY-M1 (P2 / P3)",
    marca: "Boya",
    modelo: "BY-M1",
    categoriaSlug: "hobbies-e-criatividade",
    resumo:
      "Microfone de lapela clássico com cabo longo de 6 metros, chave seletora Câmera/Smartphone, espuma corta-vento e adaptador P10 para gravar entrevistas, aulas e vídeos com voz muito mais limpa.",
    idealPara: "Gravadores de aulas, entrevistas, Reels/YouTube buscando grande salto de áudio gastando pouco.",
    especificacoes: [
      { chave: "Tipo", valor: "Microfone de lapela omnidirecional (cabo 6 metros)" },
      { chave: "Compatibilidade", valor: "Câmeras DSLR/Mirrorless, PC e celulares (P3 / adaptador)" },
      { chave: "Recursos", valor: "Chave Câmera/Smartphone + clipe metálico + espuma" },
      { chave: "Alimentação", valor: "Passivo em smartphones · Bateria LR44 no modo Câmera" },
    ],
    destaquesCurtos: ["Cabo 6 metros", "Câmera + Celular", "Voz Clara"],
    pros: [
      "Cabo de 6 metros permite gravar planos abertos em pé sem precisar de sistema sem fio caro",
      "Melhora drasticamente a voz comparada ao microfone distante da câmera ou celular",
      "Funciona tanto em câmeras quanto em smartphones (usando adaptador USB-C/Lightning se o celular não tiver P3)",
    ],
    contras: [
      "Smartphones sem entrada P3 exigem adaptador USB-C/Lightning TRRS original à parte",
      "Lembre de deixar a chave em 'OFF/Smartphone' ao guardar para não gastar a bateria LR44",
    ],
    ofertas: ofertasPadrao("Microfone de Lapela Boya BY-M1 Original"),
    fonteEspecificacoes: "Ficha técnica oficial Boya Audio",
    atualizadoEm: DATA_V2,
  },
  {
    id: "ulanzi-vl49-led-rgb-portatil",
    nome: "Iluminador LED Portátil Recarregável Ulanzi VL49 RGB",
    marca: "Ulanzi",
    modelo: "VL49 RGB",
    categoriaSlug: "hobbies-e-criatividade",
    resumo:
      "Painel LED de bolso com bateria recarregável USB-C de 2.000 mAh, temperatura ajustável (2500K–9000K), modo colorido RGB completo, base magnética traseira e 3 encaixes sapata fria.",
    idealPara: "Iluminar rosto em gravações de celular/câmera ou criar luz de fundo colorida em estúdios compactos.",
    especificacoes: [
      { chave: "Tipo", valor: "Iluminador LED de bolso RGB + Bicolor (CRI 95+)" },
      { chave: "Compatibilidade", valor: "Rosca 1/4\", sapata de câmera e traseira magnética" },
      { chave: "Recursos", valor: "2500K–9000K, 360° RGB e visor LCD traseiro" },
      { chave: "Alimentação", valor: "Bateria interna 2.000 mAh USB-C (2h a 10h)" },
    ],
    destaquesCurtos: ["CRI 95+", "RGB + Bicolor", "Magnético USB-C"],
    pros: [
      "Ímã embutido na traseira permite fixar o LED em estruturas metálicas sem precisar de tripé",
      "Índice de reprodução de cor CRI 95+ entrega tons de pele naturais em vídeo",
      "Três sapatas frias nas laterais permitem acoplar microfone ou juntar vários VL49",
    ],
    contras: [
      "Tamanho compacto (6,6 cm) ilumina bem planos próximos, não substitui softbox grande para salas inteiras",
      "Em 100% de brilho contínuo, a bateria dura cerca de 2 horas (aceita usar plugado no USB-C)",
    ],
    ofertas: ofertasPadrao("Iluminador LED Ulanzi VL49 RGB Original"),
    fonteEspecificacoes: "Ficha técnica oficial Ulanzi",
    atualizadoEm: DATA_V2,
  },
  {
    id: "sandisk-extreme-pro-128gb-sdxc",
    nome: "Cartão de Memória SanDisk Extreme PRO 128 GB SDXC (UHS-I V30)",
    marca: "SanDisk",
    modelo: "SDSDXXD-128G-GN4IN",
    categoriaSlug: "hobbies-e-criatividade",
    resumo:
      "Cartão SD de alto desempenho para fotografia RAW em rajada e gravação de vídeo 4K UHD sem travamentos, classe U3 / V30 e leitura de até 200 MB/s (escrita até 90 MB/s).",
    idealPara: "Câmeras DSLR, mirrorless e gravadores que exigem gravação 4K estável e rápida descarga de fotos.",
    especificacoes: [
      { chave: "Tipo", valor: "Cartão SDXC 128 GB UHS-I (Classe 10 / U3 / V30)" },
      { chave: "Compatibilidade", valor: "Câmeras DSLR, mirrorless, filmadoras e notebooks SD" },
      { chave: "Recursos", valor: "Leitura até 200 MB/s · Gravação até 90 MB/s (4K UHD)" },
      { chave: "Durabilidade", valor: "Resistente a temperatura, choques, água e raios-X" },
    ],
    destaquesCurtos: ["128 GB · V30", "Vídeo 4K", "Até 200 MB/s"],
    pros: [
      "Classificação V30 garante gravação mínima contínua de 30 MB/s sem interromper vídeos 4K",
      "Alta velocidade de escrita limpa rapidamente o buffer em fotos RAW sequenciais",
      "Referência de confiabilidade entre fotógrafos e videomakers",
    ],
    contras: [
      "Formato SD tamanho padrão (não é microSD para celulares ou drones)",
      "Atenção redobrada contra falsificações — compre somente de lojas oficiais e revendedores confiáveis",
    ],
    ofertas: ofertasPadrao("Cartao de Memoria SanDisk Extreme PRO 128GB SDXC Original"),
    fonteEspecificacoes: "Ficha técnica oficial Western Digital / SanDisk",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 36. MOEDORES E PREPARO DE CAFÉ ESPECIAL (alimentos-e-sustentaveis)
  // ===========================================================================
  {
    id: "hamilton-beach-moedor-cafe-80335",
    nome: "Moedor de Café Elétrico Hamilton Beach Custom Grind (80335)",
    marca: "Hamilton Beach",
    modelo: "80335-BZ",
    categoriaSlug: "alimentos-e-sustentaveis",
    resumo:
      "Moedor elétrico compacto de lâminas em aço inox com câmara removível fácil de lavar, desligamento automático por número de xícaras (4 a 14) e seletor de textura (grosso a fino).",
    idealPara: "Começar a moer café em grãos na hora para coado, prensa francesa ou cafeteira elétrica.",
    especificacoes: [
      { chave: "Tipo", valor: "Moedor elétrico de lâminas em aço inox (removível)" },
      { chave: "Preparo", valor: "Seletor de xícaras (4 a 14) + 5 níveis de textura" },
      { chave: "Alimentação", valor: "Elétrico 127V ou 220V (selecione no anúncio)" },
      { chave: "Limpeza", valor: "Copo moedor de inox totalmente destacável" },
    ],
    destaquesCurtos: ["Câmara Removível", "Auto-Desliga", "Inox"],
    pros: [
      "Copo de inox removível facilita despejar o pó sem sujeira e lavar com praticidade",
      "Desligamento automático evita ficar segurando o botão durante a moagem",
      "Porta-fio retrátil na base deixa a bancada limpa",
    ],
    contras: [
      "Como todo moedor de lâminas, não oferece uniformidade micrométrica de moedores de mós cônicas para espresso profissional",
      "Não é bivolt — confirme a voltagem da sua cozinha",
    ],
    ofertas: ofertasPadrao("Moedor de Cafe Hamilton Beach 80335"),
    fonteEspecificacoes: "Ficha técnica oficial Hamilton Beach Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "hario-v60-02-coador-acrilico",
    nome: "Coador de Café Hario V60 Tamanho 02 (Acrílico Transparente)",
    marca: "Hario",
    modelo: "V60-02 (VD-02T)",
    categoriaSlug: "alimentos-e-sustentaveis",
    resumo:
      "O clássico suporte cônico japonês tamanho 02 (1 a 4 xícaras) com espirais internas elevadas que liberam ar durante a extração, gerando uma bebida mais limpa, aromática e doce.",
    idealPara: "Extrair notas sensoriais de cafés especiais moídos na hora gastando pouco e sem tomada.",
    especificacoes: [
      { chave: "Tipo", valor: "Coador manual cônico V60 tamanho 02 (acrílico BPA Free)" },
      { chave: "Preparo", valor: "1 a 4 xícaras · Fluxo rápido com espirais internas" },
      { chave: "Alimentação", valor: "Manual (sem energia · aceita filtros de papel V60-02)" },
      { chave: "Limpeza", valor: "Enxágue instantâneo em água corrente" },
    ],
    destaquesCurtos: ["Hario Original", "Tamanho 02", "Café Limpo"],
    pros: [
      "Versão em acrílico retém melhor o calor da água durante a passagem do que cerâmica fria e não quebra fácil",
      "Ressalta acidez equilibrada e aromas de cafés 100% Arábica",
      "Acompanha colher dosadora oficial Hario",
    ],
    contras: [
      "Utiliza filtros de papel cônicos padrão V60-02 (não encaixa perfeitamente filtro 102/103 comum sem dobrar)",
      "Requer despejo controlado de água (chaleira bico de ganso ajuda muito, embora não seja obrigatória)",
    ],
    ofertas: ofertasPadrao("Coador de Cafe Hario V60 02 Acrilico Original"),
    fonteEspecificacoes: "Ficha técnica oficial Hario",
    atualizadoEm: DATA_V2,
  },
  {
    id: "bialetti-moka-express-3-xicaras",
    nome: "Cafeteira Italiana Bialetti Moka Express (3 Xícaras)",
    marca: "Bialetti",
    modelo: "Moka Express 3 TZ",
    categoriaSlug: "alimentos-e-sustentaveis",
    resumo:
      "Icônica cafeteira italiana octogonal em alumínio fundido com válvula de segurança exclusiva Bialetti, preparo direto no fogão a gás ou elétrico entregando café encorpado sem cápsulas.",
    idealPara: "Quem ama café forte e encorpado estilo italiano sem depender de energia elétrica ou cápsulas caras.",
    especificacoes: [
      { chave: "Tipo", valor: "Cafeteira italiana Moka em alumínio (3 xícaras italianas / ~130 ml)" },
      { chave: "Preparo", valor: "Fogão a gás, elétrico e vitrocerâmico (não indução)" },
      { chave: "Alimentação", valor: "Manual no fogão · Válvula de segurança patenteada" },
      { chave: "Limpeza", valor: "Lavar apenas com água morna (sem detergente/lava-louças)" },
    ],
    destaquesCurtos: ["Bialetti Itália", "Sem Cápsulas", "3 Xícaras"],
    pros: [
      "Prepara café aromático e bem mais encorpado que coado tradicional em poucos minutos",
      "Zero lixo de cápsulas e peças de reposição (borracha e funil) fáceis de achar",
      "Construção clássica durável para décadas de uso quando bem cuidada",
    ],
    contras: [
      "3 xícaras no padrão italiano equivalem a cerca de 130 ml totais (1 caneca pequena ou 2 espressos)",
      "Alumínio não funciona diretamente em fogões de indução (para indução existe a linha Bialetti Moka Induction)",
    ],
    ofertas: ofertasPadrao("Cafeteira Italiana Bialetti Moka Express 3 Xicaras Original"),
    fonteEspecificacoes: "Ficha técnica oficial Bialetti",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 37. GARRAFAS TÉRMICAS E POTES HERMÉTICOS (alimentos-e-sustentaveis)
  // ===========================================================================
  {
    id: "stanley-classic-bottle-950ml",
    nome: "Garrafa Térmica Stanley Classic Legendary (950 ml · Inox)",
    marca: "Stanley",
    modelo: "Classic Legendary 950 ml",
    categoriaSlug: "alimentos-e-sustentaveis",
    resumo:
      "Garrafa térmica hermética à prova de vazamentos em aço inox 18/8 com parede dupla a vácuo, rolha de fluxo contínuo e tampa externa que funciona como copo — conserva quente ou gelado por até 24h.",
    idealPara: "Viagens de carro, trilhas, camping e trabalho externo exigindo vedação 100% hermética na mochila.",
    especificacoes: [
      { chave: "Tipo", valor: "Garrafa térmica hermética Inox 18/8 (com tampa-copo)" },
      { chave: "Capacidade / Peso", valor: "950 ml · Conservação até 24h quente / 24h frio" },
      { chave: "Vedação", valor: "100% antivazamento (pode ir deitada na mochila)" },
      { chave: "Material", valor: "Aço inox 18/8 livre de BPA · Garantia vitalícia Stanley" },
    ],
    destaquesCurtos: ["950 ml", "Até 24h Quente/Frio", "Antivazamento"],
    pros: [
      "Vedação realmente hermética permite transportar deitada na mochila sem vazar",
      "Conservação térmica de referência tanto para café/chimarrão quente quanto água gelada",
      "Tampa externa isolada dispensa levar caneca separada",
    ],
    contras: [
      "Corpo mais pesado e alto do que garrafas esportivas leves",
      "Compre sempre em lojas oficiais para fugir de falsificações e garantir a garantia Stanley",
    ],
    ofertas: ofertasPadrao("Garrafa Termica Stanley Classic 950ml Original"),
    fonteEspecificacoes: "Ficha técnica oficial Stanley Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "kouda-garrafa-termica-660ml",
    nome: "Garrafa Térmica Esportiva Kouda Inox 660 ml (Parede Dupla)",
    marca: "Kouda",
    modelo: "Kouda 660 ml Inox",
    categoriaSlug: "alimentos-e-sustentaveis",
    resumo:
      "Garrafa térmica em aço inoxidável 18/8 com isolamento a vácuo de parede dupla (não sua por fora), tampa rosqueável com alça de transporte e boca prática para colocar gelo.",
    idealPara: "Academia, escritório e mochila diária mantendo água gelada por horas sem molhar documentos.",
    especificacoes: [
      { chave: "Tipo", valor: "Garrafa térmica de uso diário Inox 18/8" },
      { chave: "Capacidade / Peso", valor: "660 ml · Parede dupla a vácuo (não transpira)" },
      { chave: "Vedação", valor: "Tampa rosqueável hermética com alça integrada" },
      { chave: "Material", valor: "Aço inox 18/8 livre de BPA" },
    ],
    destaquesCurtos: ["660 ml", "Não Transpira", "Inox 18/8"],
    pros: [
      "Formato ergonômico de 660 ml cabe em bolsos laterais de mochila e suportes de academia",
      "Parede dupla evita condensação externa — não molha a mesa nem cadernos na bolsa",
      "Tampa hermética com alça confortável para carregar na mão",
    ],
    contras: [
      "Não vai ao congelador nem ao micro-ondas (como toda garrafa metálica a vácuo)",
      "Prefira lavar à mão com escova macia para preservar a pintura externa",
    ],
    ofertas: ofertasPadrao("Garrafa Termica Kouda 660ml Inox"),
    fonteEspecificacoes: "Ficha técnica oficial Kouda Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "electrolux-potes-hermeticos-vidro-kit",
    nome: "Conjunto de Potes Herméticos de Vidro Electrolux com Travas",
    marca: "Electrolux",
    modelo: "Kit Potes Herméticos Vidro Borossilicato",
    categoriaSlug: "alimentos-e-sustentaveis",
    resumo:
      "Conjunto de potes reutilizáveis em vidro borossilicato resistente a choques térmicos com tampas livres de BPA de 4 travas e anel de silicone antivazamento, indo do freezer ao forno/micro-ondas.",
    idealPara: "Marmitas da semana sem manchar de molho de tomate, sem cheiro e livres de plástico aquecido.",
    especificacoes: [
      { chave: "Tipo", valor: "Kit potes herméticos em vidro borossilicato (tampas 4 travas)" },
      { chave: "Capacidade / Peso", valor: "Conjunto multi-tamanhos (confira litragem do kit)" },
      { chave: "Vedação", valor: "Anel de silicone removível + 4 travas herméticas" },
      { chave: "Material", valor: "Vidro borossilicato + tampa PP livre de BPA" },
    ],
    destaquesCurtos: ["Vidro Borossilicato", "Freezer ao Forno", "Sem Manchas"],
    pros: [
      "Vidro não absorve cheiro nem mancha com molhos como potes plásticos tradicionais",
      "Suporta freezer, micro-ondas e forno (sempre retirando a tampa ao aquecer)",
      "Anel de silicone destacável facilita higienização completa sem mofo",
    ],
    contras: [
      "Mais pesados na bolsa do que potes plásticos e exigem cuidado contra quedas",
      "Nunca leve a tampa plástica ao forno convencional",
    ],
    ofertas: ofertasPadrao("Conjunto Potes Hermeticos Vidro Electrolux"),
    fonteEspecificacoes: "Ficha técnica oficial Electrolux Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 38. NOBREAKS E PROTEÇÃO ELÉTRICA (profissional-e-presentes)
  // ===========================================================================
  {
    id: "intelbras-attive-600va-nobreak",
    nome: "Nobreak Interativo Intelbras ATTIV 600VA (4 Tomadas)",
    marca: "Intelbras",
    modelo: "ATTIV 600VA",
    categoriaSlug: "profissional-e-presentes",
    resumo:
      "Nobreak interativo de 600 VA (300 W) com 9 níveis de proteção elétrica, 4 tomadas padrão NBR 14136, bateria selada 12V 7Ah interna, religamento automático e design moderno para mesa ou chão.",
    idealPara: "Manter roteador Wi-Fi, câmera de segurança, ponto de venda ou PC básico ligados durante quedas rápidas.",
    especificacoes: [
      { chave: "Tipo", valor: "Nobreak interativo 600 VA / 300 W (Onda semissenoidal)" },
      { chave: "Conectividade", valor: "4 tomadas NBR 14136 · 120V ou Bivolt (verifique SKU)" },
      { chave: "Proteção / Backup", valor: "Bateria 12V 7Ah interna + 9 níveis de proteção" },
      { chave: "Indicação", valor: "Roteadores, PDV, CFTV e computadores leves" },
    ],
    destaquesCurtos: ["600 VA / 300 W", "4 Tomadas", "Intelbras"],
    pros: [
      "Evita perder trabalhos ou derrubar reuniões quando há piscadas de energia na rede",
      "Mantém roteador e modem ligados por bastante tempo em falta de luz devido ao baixo consumo deles",
      "Assistência técnica nacional e bateria padrão 12V 7Ah fácil de substituir no futuro",
    ],
    contras: [
      "Onda semissenoidal (não recomendada para fontes de PC gamer de alta potência com PFC ativo rigoroso — prefira senoidal puro nesses casos)",
      "Confira atentamente a versão de voltagem (120V vs. Bivolt com saída 120V) e nunca ligue impressora laser no nobreak",
    ],
    ofertas: ofertasPadrao("Nobreak Intelbras ATTIV 600VA"),
    fonteEspecificacoes: "Ficha técnica oficial Intelbras Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "apc-bz600-br-nobreak",
    nome: "Nobreak APC Back-UPS 600VA (BZ600-BR · 4 Tomadas)",
    marca: "APC by Schneider Electric",
    modelo: "BZ600-BR",
    categoriaSlug: "profissional-e-presentes",
    resumo:
      "Nobreak Back-UPS de 600 VA (300 W) da Schneider Electric com 4 tomadas NBR 14136, estabilização automática de tensão (AVR), bateria recarregável e sinalização sonora/LED de status.",
    idealPara: "Escritórios, computadores de rotina, modems e estações de trabalho buscando confiabilidade APC.",
    especificacoes: [
      { chave: "Tipo", valor: "Nobreak interativo 600 VA / 300 W (AVR integrado)" },
      { chave: "Conectividade", valor: "4 tomadas NBR 14136 · Entrada 115V/220V (confira versão)" },
      { chave: "Proteção / Backup", valor: "Bateria selada interna + proteção contra surtos e subtensão" },
      { chave: "Indicação", valor: "Estações de trabalho, modems, switches e automação comercial" },
    ],
    destaquesCurtos: ["APC Schneider", "600 VA / 300 W", "AVR Integrado"],
    pros: [
      "Marca global referência em proteção elétrica corporativa e residencial",
      "Função AVR corrige oscilações leves sem acionar a bateria desnecessariamente",
      "Partida a frio (DC Start) permite ligar o equipamento mesmo sem energia da concessionária",
    ],
    contras: [
      "Limite de 300 W reais — não atende PCs gamer de alto consumo nem impressoras laser",
      "Confirme a versão exata de entrada (BZ600-BR mono vs. BZ600BI-BR bivolt)",
    ],
    ofertas: ofertasPadrao("Nobreak APC Back-UPS 600VA BZ600"),
    fonteEspecificacoes: "Ficha técnica oficial APC / Schneider Electric Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "iclamper-energia-8-tomadas",
    nome: "Filtro de Linha DPS iCLAMPER Energia 8 Tomadas",
    marca: "CLAMPER",
    modelo: "iCLAMPER Energia 8",
    categoriaSlug: "profissional-e-presentes",
    resumo:
      "Protetor contra surtos elétricos DPS Classe III com 8 tomadas espaçadas padrão NBR 14136 (10 A), filtro EMI/RFI contra ruídos, bivolt automático e microdisjuntor rearmável.",
    idealPara: "Setups completos de TV + console + soundbar ou escritório com PC, dois monitores e periféricos.",
    especificacoes: [
      { chave: "Tipo", valor: "Filtro de linha DPS Classe III (sem bateria · 8 tomadas 10A)" },
      { chave: "Conectividade", valor: "8 tomadas espaçadas NBR 14136 · Bivolt · Cabo 1 m" },
      { chave: "Proteção / Backup", valor: "Proteção DPS contra raios/surtos + chave disjuntora" },
      { chave: "Indicação", valor: "PCs gamer (inclusive PFC ativo), TVs 4K, consoles e som" },
    ],
    destaquesCurtos: ["8 Tomadas", "DPS Classe III", "Para PC/TV 4K"],
    pros: [
      "Compatível com qualquer fonte com PFC ativo (PC gamer, PS5, Smart TV 4K) sem risco de incompatibilidade de onda",
      "8 tomadas bem espaçadas acomodam fontes maiores lado a lado",
      "Microdisjuntor dispensa troca de fusíveis e tem garantia oficial CLAMPER",
    ],
    contras: [
      "Não mantém equipamentos ligados quando acaba a luz (função exclusiva de nobreaks)",
      "Respeite a carga máxima de 10 A (1270 W em 127V / 2200 W em 220V)",
    ],
    ofertas: ofertasPadrao("Filtro de Linha iClamper Energia 8 Tomadas"),
    fonteEspecificacoes: "Ficha técnica oficial CLAMPER Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 39. PRESENTES ÚTEIS TECNOLOGIA E CASA (profissional-e-presentes)
  // ===========================================================================
  {
    id: "kindle-paperwhite-16gb",
    nome: "Leitor Digital Amazon Kindle Paperwhite (16 GB · À Prova d'Água)",
    marca: "Amazon",
    modelo: "Kindle Paperwhite 16 GB",
    categoriaSlug: "profissional-e-presentes",
    resumo:
      "Leitor digital avançado com tela plana antirreflexo de 7\" (300 ppi), temperatura de luz ajustável (do branco ao âmbar quente para leitura noturna), proteção IPX8 à prova d'água e USB-C.",
    idealPara: "Presente memorável para leitores ávidos que leem à noite, na praia ou na piscina.",
    especificacoes: [
      { chave: "Tipo", valor: "Leitor digital E-Ink à prova d'água (IPX8)" },
      { chave: "Conectividade", valor: "Wi-Fi Dual Band + USB-C · 16 GB" },
      { chave: "Tela / Luz", valor: "Tela plana 300 ppi + luz quente ajustável" },
      { chave: "Bateria", valor: "Semanas de leitura por recarga" },
    ],
    destaquesCurtos: ["IPX8 Água", "Luz Quente", "Tela 300 ppi"],
    pros: [
      "Luz frontal com ajuste de temperatura âmbar deixa a leitura antes de dormir muito mais confortável",
      "Certificação IPX8 protege contra respingos na piscina, banheira ou praia",
      "Tela plana rente à borda facilita limpeza e traz resposta de virada de página mais ágil",
    ],
    contras: [
      "Investimento maior do que o Kindle 11ª geração padrão",
      "Tela monocromática focada em livros de texto (não voltada para revistas coloridas)",
    ],
    ofertas: ofertasPadrao("Kindle Paperwhite 16GB Original Amazon"),
    fonteEspecificacoes: "Ficha técnica oficial Amazon Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "echo-pop-smart-speaker",
    nome: "Smart Speaker Compacto Amazon Echo Pop com Alexa",
    marca: "Amazon",
    modelo: "Echo Pop",
    categoriaSlug: "profissional-e-presentes",
    resumo:
      "Caixa de som inteligente ultracompacta frontal com Alexa integrada em português, Bluetooth, Wi-Fi, bivolt automático e botão físico de privacidade para microfone.",
    idealPara: "Presente criativo e acessível para quartos, mesas de cabeceira e escritórios pequenos.",
    especificacoes: [
      { chave: "Tipo", valor: "Smart Speaker compacto frontal com Alexa" },
      { chave: "Conectividade", valor: "Wi-Fi Dual Band + Bluetooth · Bivolt" },
      { chave: "Recursos", valor: "Comandos de voz PT-BR, música, alarmes e casa inteligente" },
      { chave: "Privacidade", valor: "Botão físico para desligar microfones" },
    ],
    destaquesCurtos: ["Compacto", "Alexa PT-BR", "Bivolt"],
    pros: [
      "Formato frontal discreto encaixa perfeitamente em criados-mudos e estantes estreitas",
      "Bivolt automático dispensa saber a voltagem da casa de quem vai ganhar o presente",
      "Ótima porta de entrada para experimentar comandos de voz e rotinas Alexa",
    ],
    contras: [
      "Não possui sensor de temperatura ambiente nem o grave mais encorpado do Echo Dot 5",
      "Opera conectada na tomada (sem bateria portátil)",
    ],
    ofertas: ofertasPadrao("Amazon Echo Pop Alexa Original"),
    fonteEspecificacoes: "Ficha técnica oficial Amazon Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "jbl-clip-5-portatil",
    nome: "Caixa de Som Portátil JBL Clip 5 com Mosquetão (IP67)",
    marca: "JBL",
    modelo: "Clip 5",
    categoriaSlug: "profissional-e-presentes",
    resumo:
      "Caixa Bluetooth portátil de 7 W RMS com mosquetão integrado redesenhado de abertura larga para prender em mochilas, bikes ou bolsas, proteção IP67, Auracast e até 12 horas de bateria.",
    idealPara: "Presente versátil para quem viaja, faz trilhas, pedala ou ouve podcasts pela casa.",
    especificacoes: [
      { chave: "Tipo", valor: "Caixa Bluetooth portátil 7 W RMS com mosquetão" },
      { chave: "Conectividade", valor: "Bluetooth 5.3 + Auracast + USB-C" },
      { chave: "Proteção", valor: "IP67 (à prova de água e poeira)" },
      { chave: "Bateria", valor: "Até 12 horas (+ Playtime Boost)" },
    ],
    destaquesCurtos: ["Mosquetão", "IP67", "Até 12 h"],
    pros: [
      "Mosquetão integrado facilita prender na alça da mochila, bicicleta ou barra do chuveiro",
      "12 horas de autonomia superam bem a menor JBL Go 4 mantendo peso leve",
      "Não depende de voltagem (carrega via USB-C) e agrada diferentes perfis",
    ],
    contras: [
      "Som mono de 7 W voltado para uso pessoal/próximo, não para animar festas grandes",
      "Verifique revendedor autorizado para evitar cópias paralelas",
    ],
    ofertas: ofertasPadrao("Caixa de Som JBL Clip 5 Original"),
    fonteEspecificacoes: "Ficha técnica oficial JBL Brasil",
    atualizadoEm: DATA_V2,
  },
]
