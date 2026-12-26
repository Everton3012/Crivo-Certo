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
 * Expansão Missão 6.0 (v3) — Esporte, Automotivo e Ferramentas (44 produtos reais).
 * Zero preços, descontos, notas, avaliações ou testes em laboratório inventados.
 */
export const produtosV3EsporteAutoFerr: ProdutoCatalogo[] = [
  // ===========================================================================
  // 1. ESPORTE E CORRIDA — TÊNIS DE CORRIDA (6 produtos)
  // ===========================================================================
  {
    id: "asics-gel-kayano-31",
    nome: "Tênis de Corrida ASICS Gel-Kayano 31",
    marca: "ASICS",
    modelo: "Gel-Kayano 31",
    categoriaSlug: "esporte-e-corrida",
    resumo:
      "Tênis de estabilidade e máximo amortecimento com entressola FF Blast+ Eco, sistema 4D Guidance, PureGEL no calcanhar, drop de 10 mm e solado Hybrid ASICSGRIP.",
    idealPara: "Corredores com pisada pronada ou que buscam estabilidade e conforto em rodagens longas.",
    especificacoes: [
      { chave: "Drop", valor: "10 mm (40 mm / 30 mm)" },
      { chave: "Peso aproximado", valor: "305 g (masculino US 9) / 256 g (feminino US 8)" },
      { chave: "Entressola", valor: "FF Blast+ Eco com PureGEL e 4D Guidance System" },
      { chave: "Solado", valor: "Hybrid ASICSGRIP" },
    ],
    destaquesCurtos: ["Drop 10 mm", "Estabilidade 4D", "Sem Placa"],
    pros: [
      "Sistema 4D Guidance oferece suporte progressivo sem a rigidez de placas de plástico antigas",
      "Entressola FF Blast+ Eco combinada ao PureGEL prioriza absorção de impacto em treinos longos",
      "Solado Hybrid ASICSGRIP entrega aderência consistente em asfalto seco e úmido",
    ],
    contras: [
      "Peso acima de 300 g no tamanho masculino de referência reduz a agilidade em tiros curtos",
      "Posicionamento na faixa superior da linha de estabilidade da marca",
    ],
    ofertas: ofertasPadrao("Tenis ASICS Gel Kayano 31 Original"),
    fonteEspecificacoes: "Ficha técnica oficial ASICS",
    atualizadoEm: DATA_V3,
  },
  {
    id: "nike-pegasus-41",
    nome: "Tênis de Corrida Nike Pegasus 41",
    marca: "Nike",
    modelo: "Pegasus 41",
    categoriaSlug: "esporte-e-corrida",
    resumo:
      "Clássico versátil de treino diário atualizado com espuma ReactX e duas unidades Air Zoom (antepé e calcanhar), drop de 10 mm e cabedal em mesh respirável.",
    idealPara: "Quem busca um único tênis durável para rodagens diárias, academia e treinos leves no asfalto.",
    especificacoes: [
      { chave: "Drop", valor: "10 mm (37 mm / 27 mm)" },
      { chave: "Peso aproximado", valor: "297 g (masculino US 9) / 243 g (feminino US 7.5)" },
      { chave: "Entressola", valor: "Espuma ReactX + dupla unidade Air Zoom" },
      { chave: "Solado", valor: "Borracha padrão Waffle" },
    ],
    destaquesCurtos: ["Espuma ReactX", "Duplo Air Zoom", "Drop 10 mm"],
    pros: [
      "Combinação ReactX e Air Zoom entrega resposta equilibrada e alta durabilidade estrutural",
      "Solado Waffle de borracha espessa aguenta quilometragem elevada no asfalto brasileiro",
      "Cabedal em engineered mesh melhora a ventilação em treinos sob calor",
    ],
    contras: [
      "Drop de 10 mm pode não agradar corredores adaptados a perfis mais baixos (4–6 mm)",
      "Mais firme e estruturado que modelos maximalistas voltados exclusivamente à maciez",
    ],
    ofertas: ofertasPadrao("Tenis Nike Pegasus 41 Original"),
    fonteEspecificacoes: "Ficha técnica oficial Nike",
    atualizadoEm: DATA_V3,
  },
  {
    id: "adidas-ultraboost-light",
    nome: "Tênis de Corrida Adidas Ultraboost Light",
    marca: "Adidas",
    modelo: "Ultraboost Light",
    categoriaSlug: "esporte-e-corrida",
    resumo:
      "Evolução mais leve da linha Ultraboost com entressola Light BOOST, cabedal Primeknit+ de ajuste em meia, solado de borracha Continental e drop de 10 mm.",
    idealPara: "Corridas urbanas moderadas, caminhadas longas e uso diário com ajuste elástico confortável.",
    especificacoes: [
      { chave: "Drop", valor: "10 mm (30 mm / 20 mm)" },
      { chave: "Peso aproximado", valor: "299 g (masculino UK 8.5) / 262 g (feminino UK 5.5)" },
      { chave: "Entressola", valor: "Light BOOST (geração mais leve da espuma BOOST)" },
      { chave: "Solado", valor: "Borracha Continental™" },
    ],
    destaquesCurtos: ["Light BOOST", "Sola Continental", "Primeknit+"],
    pros: [
      "Solado Continental oferece excelente tração em calçadas e asfalto molhado",
      "Cabedal Primeknit+ abraça o pé como meia e reduz pontos de atrito no peito do pé",
      "Versatilidade estética permite transitar entre corrida leve e rotina casual",
    ],
    contras: [
      "Mesmo aliviado frente às versões anteriores, segue próximo de 300 g no tamanho masculino",
      "Ajuste em meia do colarinho pode ficar justo para quem tem peito do pé muito alto",
    ],
    ofertas: ofertasPadrao("Tenis Adidas Ultraboost Light Original"),
    fonteEspecificacoes: "Ficha técnica oficial Adidas",
    atualizadoEm: DATA_V3,
  },
  {
    id: "new-balance-fuelcell-rebel-v4",
    nome: "Tênis de Corrida New Balance FuelCell Rebel v4",
    marca: "New Balance",
    modelo: "FuelCell Rebel v4",
    categoriaSlug: "esporte-e-corrida",
    resumo:
      "Tênis leve de performance sem placa rígida com espuma FuelCell (mescla PEBA e EVA), geometria mais larga na base, drop de 6 mm e cabedal FantomFit ultraleve.",
    idealPara: "Treinos de ritmo, intervalados e provas de 5 km a 21 km sem a rigidez de placas de carbono.",
    especificacoes: [
      { chave: "Drop", valor: "6 mm (30 mm / 24 mm)" },
      { chave: "Peso aproximado", valor: "197 g (masculino US 9.5) / 172 g (feminino US 7.5)" },
      { chave: "Entressola", valor: "FuelCell (composto PEBA + EVA, sem placa)" },
      { chave: "Cabedal", valor: "FantomFit respirável de malha fina" },
    ],
    destaquesCurtos: ["Aprox. 197 g", "Drop 6 mm", "Espuma FuelCell"],
    pros: [
      "Peso abaixo de 200 g na referência masculina facilita mudanças rápidas de cadência",
      "Base mais larga melhora a estabilidade lateral frente a outros tênis leves de treino",
      "Excelente retorno de energia sem exigir adaptação a placa de carbono",
    ],
    contras: [
      "Menor cobertura de borracha no solado reduz durabilidade se usado como único tênis diário",
      "Drop de 6 mm exige transição gradual para quem corre apenas com 10–12 mm",
    ],
    ofertas: ofertasPadrao("Tenis New Balance FuelCell Rebel v4 Original"),
    fonteEspecificacoes: "Ficha técnica oficial New Balance",
    atualizadoEm: DATA_V3,
  },
  {
    id: "fila-float-maxxi-2",
    nome: "Tênis de Corrida Fila Float Maxxi 2",
    marca: "Fila",
    modelo: "Float Maxxi 2",
    categoriaSlug: "esporte-e-corrida",
    resumo:
      "Modelo nacional de amortecimento maximalista com espuma Float em toda a extensão da entressola, solado Evergrip de boa aderência, drop de 8 mm e cabedal Duo Mesh.",
    idealPara: "Corredores iniciantes, caminhadas longas e treinos regenerativos priorizando maciez.",
    especificacoes: [
      { chave: "Drop", valor: "8 mm (34 mm / 26 mm)" },
      { chave: "Peso aproximado", valor: "277 g (masculino 40) / 225 g (feminino 40)" },
      { chave: "Entressola", valor: "Float (alta altura de amortecimento)" },
      { chave: "Solado", valor: "Borracha Evergrip" },
    ],
    destaquesCurtos: ["Drop 8 mm", "Float Maximalista", "Solado Evergrip"],
    pros: [
      "Espuma alta absorve bem o impacto em ritmos leves e caminhadas prolongadas",
      "Peso equilibrado para um modelo maximalista com base estável",
      "Desenvolvimento nacional com ampla disponibilidade de numeração no Brasil",
    ],
    contras: [
      "Não é focado em tiros velozes ou provas de ritmo elevado",
      "Perfil mais alto pode exigir atenção em curvas fechadas ou pisos irregulares",
    ],
    ofertas: ofertasPadrao("Tenis Fila Float Maxxi 2 Original"),
    fonteEspecificacoes: "Ficha técnica oficial Fila Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "mizuno-wave-rider-27",
    nome: "Tênis de Corrida Mizuno Wave Rider 27",
    marca: "Mizuno",
    modelo: "Wave Rider 27",
    categoriaSlug: "esporte-e-corrida",
    resumo:
      "Tradicional tênis neutro de treino diário com espuma Mizuno Enerzy, placa Wave de polímero voltada à estabilidade (não propulsora de carbono), solado X10 e drop de 12 mm.",
    idealPara: "Corredores que aterrissam primeiro com o calcanhar e valorizam durabilidade clássica.",
    especificacoes: [
      { chave: "Drop", valor: "12 mm (38,5 mm / 26,5 mm)" },
      { chave: "Peso aproximado", valor: "280 g (masculino US 9) / 235 g (feminino US 8)" },
      { chave: "Entressola", valor: "Mizuno Enerzy + Wave Plate de estabilidade" },
      { chave: "Solado", valor: "Borracha de carbono X10" },
    ],
    destaquesCurtos: ["Drop 12 mm", "Mizuno Enerzy", "Solado X10"],
    pros: [
      "Borracha X10 nas áreas de alto desgaste prolonga a vida útil em rodagens no asfalto",
      "Drop elevado de 12 mm alivia tensão na panturrilha e no tendão de Aquiles",
      "Transição firme e previsível para treinos diários de pisada neutra",
    ],
    contras: [
      "Sensação sob o pé é mais estruturada que espumas ultramacias da concorrência",
      "Drop de 12 mm pode parecer alto para quem prefere aterrissagem de mediopé",
    ],
    ofertas: ofertasPadrao("Tenis Mizuno Wave Rider 27 Original"),
    fonteEspecificacoes: "Ficha técnica oficial Mizuno",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 2. ESPORTE E CORRIDA — BICICLETAS ARO 29 (4 produtos)
  // ===========================================================================
  {
    id: "caloi-explorer-comp-29",
    nome: "Bicicleta Aro 29 Caloi Explorer Comp (Alumínio / Hidráulico)",
    marca: "Caloi",
    modelo: "Explorer Comp",
    categoriaSlug: "esporte-e-corrida",
    resumo:
      "Mountain bike aro 29 com quadro em alumínio hidroformado de cabeamento interno, suspensão de 100 mm com trava, freios a disco hidráulicos Shimano e transmissão Shimano (CUES ou Alivio/Acera conforme ano/lote).",
    idealPara: "Evoluir da ciclovia para estradas de terra e trilhas leves com frenagem hidráulica confiável.",
    especificacoes: [
      { chave: "Aro / Quadro", valor: "Aro 29 · Alumínio com cabeamento interno" },
      { chave: "Freios", valor: "Disco hidráulico Shimano (ex.: MT200)" },
      { chave: "Suspensão", valor: "100 mm de curso com trava" },
      { chave: "Transmissão", valor: "Shimano (CUES 1x10v / 2x9v conforme safra)" },
    ],
    destaquesCurtos: ["Aro 29 Alumínio", "Disco Hidráulico", "Grupo Shimano"],
    pros: [
      "Freios a disco hidráulicos Shimano entregam modulação e segurança superiores em descidas",
      "Quadro moderno com cabeamento interno e suporte à evolução de componentes",
      "Ampla rede de assistência e revendedores autorizados Caloi no Brasil",
    ],
    contras: [
      "Configuração exata de marchas varia entre lotes anuais (confira se é CUES ou linha anterior no anúncio)",
      "Requer revisão básica e montagem em bicicletaria especializada ao receber na caixa",
    ],
    ofertas: ofertasPadrao("Bicicleta Caloi Explorer Comp Aro 29"),
    fonteEspecificacoes: "Ficha técnica oficial Caloi Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "sense-fun-comp-29",
    nome: "Bicicleta Aro 29 Sense Fun Comp (16v / Disco Hidráulico)",
    marca: "Sense",
    modelo: "Fun Comp 29",
    categoriaSlug: "esporte-e-corrida",
    resumo:
      "Mountain bike de entrada intermediária com quadro Sense em alumínio 6061 T4/T6 de dupla espessura, suspensão RST Gila de 100 mm, relação 2x8v (16 marchas) e freios a disco hidráulicos Shimano.",
    idealPara: "Ciclistas iniciantes que querem geometria esportiva bem acertada e peças Shimano confiáveis.",
    especificacoes: [
      { chave: "Aro / Quadro", valor: "Aro 29 · Alumínio 6061 T4/T6 dupla espessura" },
      { chave: "Freios", valor: "Disco hidráulico Shimano" },
      { chave: "Suspensão", valor: "RST Gila 29 · 100 mm de curso" },
      { chave: "Transmissão", valor: "16 velocidades (2x8v · Shimano Altus/Tourney ou Acera)" },
    ],
    destaquesCurtos: ["Alumínio 6061", "16v Shimano", "Disco Hidráulico"],
    pros: [
      "Quadro de alumínio tratado dupla espessura oferece boa geometria para trilhas leves e passeios",
      "Pedivela duplo 36x22D com cassete amplo ajuda em subidas íngremes",
      "Freios hidráulicos Shimano reduzem o esforço nas mãos em percursos longos",
    ],
    contras: [
      "Suspensão de molas RST Gila atende trilhas leves, mas não substitui garfo a ar em uso técnico",
      "Relação 2x8v tem saltos maiores entre marchas que grupos de 10 ou 11 velocidades",
    ],
    ofertas: ofertasPadrao("Bicicleta Sense Fun Comp Aro 29"),
    fonteEspecificacoes: "Ficha técnica oficial Sense Bike Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "oggi-big-wheel-7-0-29",
    nome: "Bicicleta Aro 29 Oggi Big Wheel 7.0 (Shimano CUES)",
    marca: "Oggi",
    modelo: "Big Wheel 7.0",
    categoriaSlug: "esporte-e-corrida",
    resumo:
      "Referência nacional em MTB esportiva intermediária com quadro alumínio 6061 T6, cabeamento interno, suspensão 100 mm com trava remota no guidão, freios hidráulicos Shimano MT200 e transmissão Shimano CUES 1x9v (coroa única) nos lotes recentes.",
    idealPara: "Uso esportivo regular em estradões, subidas e trilhas intermediárias com manutenção simplificada.",
    especificacoes: [
      { chave: "Aro / Quadro", valor: "Aro 29 · Alumínio 6061 T6 cabeamento interno" },
      { chave: "Freios", valor: "Disco hidráulico Shimano MT200 (rotores 160 mm)" },
      { chave: "Suspensão", valor: "MTB 100 mm com trava remota no guidão" },
      { chave: "Transmissão", valor: "Shimano CUES 1x9v (11–46D) · safras anteriores 2x9v" },
    ],
    destaquesCurtos: ["Trava no Guidão", "Shimano CUES", "Disco Hidráulico"],
    pros: [
      "Trava remota no guidão permite travar a suspensão rapidamente em subidas e trechos asfaltados",
      "Transmissão 1x9v elimina o câmbio dianteiro, reduzindo desregulagens e peso",
      "Freios hidráulicos Shimano MT200 são amplamente elogiados pela durabilidade e peças fáceis",
    ],
    contras: [
      "Coroa única (32D) foca em trilhas e subidas — ciclistas muito rápidos no asfalto plano podem sentir falta de marcha pesada",
      "Confira no anúncio o ano/lote (CUES 1x9v vs. Alivio 2x9v) e o tamanho correto do quadro",
    ],
    ofertas: ofertasPadrao("Bicicleta Oggi Big Wheel 7.0 Aro 29"),
    fonteEspecificacoes: "Ficha técnica oficial Oggi Bikes Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "ksw-xlt-aro-29",
    nome: "Bicicleta Aro 29 KSW XLT (Alumínio 6061 / 21–24v)",
    marca: "KSW",
    modelo: "XLT Aro 29",
    categoriaSlug: "esporte-e-corrida",
    resumo:
      "Bicicleta aro 29 de entrada muito popular no Brasil com quadro em alumínio 6061 T4/T6, suspensão mecânica frontal e configurações variadas de 21 ou 24 velocidades com freio a disco mecânico ou hidráulico.",
    idealPara: "Primeiro contato com bicicleta aro 29 em ciclovias, parques e deslocamentos urbanos leves.",
    especificacoes: [
      { chave: "Aro / Quadro", valor: "Aro 29 · Alumínio 6061 T4/T6" },
      { chave: "Freios", valor: "Disco mecânico (configuração base) ou hidráulico conforme kit" },
      { chave: "Suspensão", valor: "Garfo de suspensão mecânica (80–100 mm)" },
      { chave: "Transmissão", valor: "21 ou 24 velocidades (componentes de entrada conforme anúncio)" },
    ],
    destaquesCurtos: ["Aro 29", "Alumínio 6061", "Entrada Urbana"],
    pros: [
      "Quadro em alumínio 6061 é mais leve e imune à ferrugem que bicicletas de aço simples",
      "Ampla oferta de cores e tamanhos de quadro (15, 17, 19 e 21\")",
      "Plataforma simples permite upgrades graduais de freios e câmbios ao longo do tempo",
    ],
    contras: [
      "Componentes variam bastante entre lojistas (ex.: catraca de rosca vs. cassete e disco mecânico vs. hidráulico)",
      "Não é recomendada para trilhas técnicas agressivas sem upgrades estruturais",
    ],
    ofertas: ofertasPadrao("Bicicleta KSW XLT Aro 29 Aluminio"),
    fonteEspecificacoes: "Ficha técnica oficial KSW Bikes Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 3. ESPORTE E CORRIDA — FITNESS EM CASA (5 produtos)
  // ===========================================================================
  {
    id: "muvin-colchonete-eva",
    nome: "Colchonete para Academia e Exercícios Muvin EVA",
    marca: "Muvin",
    modelo: "Colchonete EVA",
    categoriaSlug: "esporte-e-corrida",
    resumo:
      "Colchonete leve de espuma EVA com superfície lavável e isolamento térmico básico contra o piso frio, voltado para abdominais, alongamentos e exercícios funcionais em casa.",
    idealPara: "Abdominais, pranchas e alongamento diário em casa ocupando mínimo espaço de guarda.",
    especificacoes: [
      { chave: "Material", valor: "Espuma EVA de célula fechada" },
      { chave: "Foco de uso", valor: "Abdominais, alongamento e treino funcional" },
      { chave: "Limpeza", valor: "Superfície lavável com pano úmido e sabão neutro" },
      { chave: "Portabilidade", valor: "Ultraleve e fácil de guardar em pé ou enrolado" },
    ],
    destaquesCurtos: ["Espuma EVA", "Fácil Limpeza", "Uso em Casa"],
    pros: [
      "Isola bem a coluna da friagem de pisos de cerâmica ou porcelanato",
      "Muito leve e simples de guardar atrás de portas ou dentro do armário",
      "Higienização rápida após treinos com suor",
    ],
    contras: [
      "Aderência inferior à de tapetes em TPE para posturas dinâmicas de yoga descalço",
      "Confira comprimento e espessura (ex.: 10 mm ou 20 mm) para atender sua estatura",
    ],
    ofertas: ofertasPadrao("Colchonete Academia EVA Muvin"),
    fonteEspecificacoes: "Ficha técnica oficial Muvin Esportes",
    atualizadoEm: DATA_V3,
  },
  {
    id: "yangfit-kit-mini-bands-tecido",
    nome: "Kit 3 Mini Bands em Tecido Elástico Yangfit",
    marca: "Yangfit",
    modelo: "Kit Mini Bands Tecido",
    categoriaSlug: "esporte-e-corrida",
    resumo:
      "Conjunto com 3 faixas elásticas circulares em poliéster com látex antiderrapante interno (leve, média e forte) desenvolvidas para não enrolar na pele durante agachamentos e glúteos.",
    idealPara: "Treinos de pernas, glúteos e ativação muscular em casa sem o incômodo das faixas de látex puro.",
    especificacoes: [
      { chave: "Material", valor: "Tecido poliéster reforçado com fios elásticos antiderrapantes" },
      { chave: "Níveis", valor: "3 resistências (Leve, Média e Forte)" },
      { chave: "Foco de uso", valor: "Glúteos, pernas, abdução e fortalecimento" },
      { chave: "Portabilidade", valor: "Acompanha bolsa compacta de transporte" },
    ],
    destaquesCurtos: ["Tecido Não Enrola", "3 Intensidades", "Com Bolsa"],
    pros: [
      "Textura em tecido com aderência interna evita que a faixa enrole ou belisque a pele",
      "Resistência muito superior ao rompimento comparada a mini bands finas de látex",
      "Cabe na mochila ou mala de viagem para treinar em qualquer lugar",
    ],
    contras: [
      "Esticam menos que látex puro, limitando o uso para exercícios longos de ombros/braços",
      "Recomendada lavagem manual suave para preservar o elástico interno",
    ],
    ofertas: ofertasPadrao("Kit Mini Bands Tecido Yangfit 3 pecas"),
    fonteEspecificacoes: "Ficha técnica oficial Yangfit Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "polimet-barra-fixa-porta",
    nome: "Barra Fixa de Porta Ajustável Polimet",
    marca: "Polimet",
    modelo: "Barra Fixa Porta",
    categoriaSlug: "esporte-e-corrida",
    resumo:
      "Barra fixa residencial extensível para batentes de porta em aço com pintura eletrostática, pegadas revestidas em espuma e ponteiras de fixação com suporte para treino de costas e braços.",
    idealPara: "Treinos de costas, bíceps, abdômen suspenso e postura em apartamentos sem furar a parede de alvenaria.",
    especificacoes: [
      { chave: "Material", valor: "Aço carbono com pegadores em espuma" },
      { chave: "Instalação", valor: "Batente de porta (ajuste extensível · verifique largura mínima/máxima)" },
      { chave: "Foco de uso", valor: "Costas, barra fixa, bíceps e core" },
      { chave: "Segurança", valor: "Exige batente firme (evitar drywall/portas ocas)" },
    ],
    destaquesCurtos: ["Aço Carbono", "Batente de Porta", "Pegada Espuma"],
    pros: [
      "Permite fazer barra fixa e elevação de joelhos em casa ocupando zero espaço no chão",
      "Ajuste telescópico adapta-se à largura padrão da maioria dos batentes residenciais",
      "Pegadores em espuma ajudam a reduzir calos durante séries repetidas",
    ],
    contras: [
      "Não instale em batentes frágeis, verniz escorregadio ou paredes de drywall sem suporte adequado",
      "Confira sempre o peso máximo suportado declarado na embalagem do lote escolhido",
    ],
    ofertas: ofertasPadrao("Barra Fixa de Porta Polimet"),
    fonteEspecificacoes: "Ficha técnica oficial Polimet Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "acte-sports-roda-abdominal",
    nome: "Roda Abdominal Dupla Acte Sports com Apoio de Joelho",
    marca: "Acte Sports",
    modelo: "Roda Abdominal",
    categoriaSlug: "esporte-e-corrida",
    resumo:
      "Equipamento compacto para fortalecimento profundo de core, abdômen, ombros e lombar com roda revestida em material antiderrapante, eixo resistente e pegadas ergonômicas.",
    idealPara: "Intensificar treinos de abdômen e estabilidade de tronco gastando pouquíssimo espaço.",
    especificacoes: [
      { chave: "Material", valor: "Estrutura reforçada + pegadas ergonômicas + roda antiderrapante" },
      { chave: "Foco de uso", valor: "Core, abdômen, ombros e estabilização lombar" },
      { chave: "Estabilidade", valor: "Roda dupla facilita o controle lateral para iniciantes" },
      { chave: "Portabilidade", valor: "Desmontável e ultracompacta" },
    ],
    destaquesCurtos: ["Roda Dupla", "Foco em Core", "Ultracompacta"],
    pros: [
      "Ativa abdômen profundo, ombros e costas simultaneamente em movimentos curtos",
      "Configuração de roda dupla aumenta a estabilidade lateral frente a rodas finas únicas",
      "Fácil de guardar em qualquer gaveta ou levar para treinar fora",
    ],
    contras: [
      "Exige execução controlada da lombar para evitar compensações na coluna",
      "Use sobre tapete ou colchonete para proteger os joelhos durante a execução",
    ],
    ofertas: ofertasPadrao("Roda Abdominal Acte Sports"),
    fonteEspecificacoes: "Ficha técnica oficial Acte Sports Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "vollo-bola-suica-65cm",
    nome: "Bola Suíça Gym Ball 65 cm Vollo (Sistema Anti-Estouro)",
    marca: "Vollo",
    modelo: "Gym Ball 65 cm",
    categoriaSlug: "esporte-e-corrida",
    resumo:
      "Bola de exercícios em PVC com tecnologia anti-estouro (esvazia lentamente em caso de perfuração), diâmetro de 65 cm, indicada para pilates, alongamento, gestantes e fortalecimento de core.",
    idealPara: "Pilates em casa, alongamentos de coluna, mobilidade e fortalecimento abdominal com segurança.",
    especificacoes: [
      { chave: "Diâmetro", valor: "65 cm (indicada em média para estaturas de 1,70 m a 1,87 m)" },
      { chave: "Material", valor: "PVC resistente com sistema anti-estouro" },
      { chave: "Foco de uso", valor: "Pilates, core, mobilidade e postura" },
      { chave: "Acessórios", valor: "Consulte inclusão de bomba manual no anúncio" },
    ],
    destaquesCurtos: ["65 cm", "Anti-Estouro", "Pilates & Core"],
    pros: [
      "Sistema anti-estouro traz segurança adicional ao evitar rompimentos súbitos sob carga",
      "Versátil para dezenas de exercícios de abdômen, lombar, glúteos e alongamento",
      "Textura levemente aderente auxilia no controle sobre pisos lisos",
    ],
    contras: [
      "Ocupa espaço fixo considerável quando cheia em apartamentos pequenos",
      "Escolha o diâmetro correto conforme sua altura (55 cm, 65 cm ou 75 cm)",
    ],
    ofertas: ofertasPadrao("Bola Suica Gym Ball 65cm Vollo"),
    fonteEspecificacoes: "Ficha técnica oficial Vollo Sports Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 4. AUTOMOTIVO — ACESSÓRIOS AUTOMOTIVOS (8 produtos)
  // ===========================================================================
  {
    id: "70mai-dash-cam-m300",
    nome: "Câmera Veicular (Dash Cam) 70mai M300 (2,3K / Wi-Fi)",
    marca: "70mai",
    modelo: "Dash Cam M300",
    categoriaSlug: "automotivo-e-motos",
    resumo:
      "Câmera veicular discreta sem tela com gravação 2,3K (2304 × 1296 a 30 fps), lente 140° F2.1, WDR com redução de ruído 3D, sensor G de colisão, gravação em loop e Wi-Fi para o app 70mai.",
    idealPara: "Motoristas urbanos e de estrada que querem registro em alta definição com visual discreto atrás do retrovisor.",
    especificacoes: [
      { chave: "Resolução / Lente", valor: "2,3K (2304 × 1296 · 30 fps) · 140° F2.1" },
      { chave: "Armazenamento", valor: "microSD de 16 GB até 128 GB (U3, não incluso)" },
      { chave: "Recursos", valor: "WDR, 3D DNR, G-Sensor, Wi-Fi 2,4 GHz e app oficial" },
      { chave: "Alimentação", valor: "Tomada 12V veicular (kit Hardwire vendido à parte)" },
    ],
    destaquesCurtos: ["Vídeo 2,3K", "Ângulo 140°", "Wi-Fi + App"],
    pros: [
      "Resolução 2,3K facilita identificar placas em distância superior a câmeras 720p/1080p básicas",
      "Formato compacto sem tela não distrai o motorista e fica discreto no para-brisa",
      "Sensor G bloqueia automaticamente trechos de frenagem brusca ou impacto",
    ],
    contras: [
      "Cartão microSD de alta resistência (U3/Endurance) é adquirido separadamente",
      "Monitoramento de estacionamento 24 h exige instalação do kit 70mai Hardwire opcional",
    ],
    ofertas: ofertasPadrao("Dash Cam 70mai M300 Original"),
    fonteEspecificacoes: "Ficha técnica oficial 70mai",
    atualizadoEm: DATA_V3,
  },
  {
    id: "baseus-carregador-veicular-65w",
    nome: "Carregador Veicular Rápido Baseus Golden Contactor Pro 65W",
    marca: "Baseus",
    modelo: "Golden Contactor Pro 65W",
    categoriaSlug: "automotivo-e-motos",
    resumo:
      "Carregador automotivo compacto em liga metálica para tomada 12V–24V com potência combinada de até 65 W, saídas USB-C (PD) e USB-A de carga rápida para manter celular e acessórios abastecidos em viagens.",
    idealPara: "Viagens longas e motoristas de app que precisam carregar celular com GPS ligado sem perder bateria.",
    especificacoes: [
      { chave: "Potência total", valor: "Até 65 W (USB-C PD + USB-A)" },
      { chave: "Compatibilidade elétrica", valor: "Veículos 12V (carros) e 24V (caminhões/vans)" },
      { chave: "Construção", valor: "Corpo metálico com iluminação LED suave de aro" },
      { chave: "Proteções", valor: "Controle contra sobrecorrente, sobretensão e aquecimento" },
    ],
    destaquesCurtos: ["Até 65 W PD", "12V e 24V", "Corpo Metálico"],
    pros: [
      "Potência de até 65 W abastece smartphones em alta velocidade e até notebooks USB-C compatíveis",
      "Corpo metálico dissipa calor melhor que carregadores plásticos genéricos",
      "Compatibilidade 12V–24V atende carros de passeio e utilitários",
    ],
    contras: [
      "Para atingir 65 W reais em notebook ou carga máxima, exige cabo USB-C com chip E-Marker adequado",
      "Divisão de potência ocorre quando duas portas são usadas simultaneamente",
    ],
    ofertas: ofertasPadrao("Carregador Veicular Baseus 65W Original"),
    fonteEspecificacoes: "Ficha técnica oficial Baseus",
    atualizadoEm: DATA_V3,
  },
  {
    id: "tramontina-aspirador-automotivo-12v",
    nome: "Aspirador de Pó Automotivo Tramontina 12V (0,5 L)",
    marca: "Tramontina",
    modelo: "Aspirador Automotivo 12V",
    categoriaSlug: "automotivo-e-motos",
    resumo:
      "Aspirador portátil compacto em ABS conectado diretamente à tomada 12V do veículo, reservatório de 0,5 L sem saco descartável e bocal prolongador e escova para frestas e bancos.",
    idealPara: "Retirar migalhas, areia e poeira leve no carro no dia a dia com apoio de marca nacional.",
    especificacoes: [
      { chave: "Alimentação", valor: "Tomada 12V veicular (60 W ou 70 W conforme versão)" },
      { chave: "Reservatório", valor: "0,5 L (coletor removível e lavável)" },
      { chave: "Cabo elétrico", valor: "Aprox. 2 m a 3,5 m (confira versão do anúncio)" },
      { chave: "Acessórios", valor: "Bocal prolongador reto + bocal escova" },
    ],
    destaquesCurtos: ["Tomada 12V", "0,5 L Lavável", "Tramontina"],
    pros: [
      "Corpo leve em ABS de fácil armazenamento no porta-malas",
      "Coletor de 0,5 L dispensa compra de sacos descartáveis",
      "Bocal prolongador alcança cantos estreitos sob os bancos",
    ],
    contras: [
      "Potência de 60–70 W atende sujeira seca leve — não substitui aspirador residencial de tomada",
      "Confira o comprimento do cabo na versão escolhida para garantir alcance ao porta-malas",
    ],
    ofertas: ofertasPadrao("Aspirador de Po Automotivo Tramontina 12V"),
    fonteEspecificacoes: "Ficha técnica oficial Tramontina Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "vonixx-delet-500ml",
    nome: "Limpador de Pneus e Borrachas Vonixx Delet (500 ml)",
    marca: "Vonixx",
    modelo: "Delet 500 ml",
    categoriaSlug: "automotivo-e-motos",
    resumo:
      "Limpador de alta performance pronto para uso desenvolvido exclusivamente para remover sujeira impregnada e encardimento marrom de pneus e borrachas, devolvendo aspecto original antes do selante.",
    idealPara: "Preparar pneus e borrachas encardidas antes de aplicar pretinho ou condicionador de longa duração.",
    especificacoes: [
      { chave: "Função", valor: "Desincrustante exclusivo para pneus e borrachas" },
      { chave: "Volume / Diluição", valor: "500 ml · Pronto para uso com gatilho espumador" },
      { chave: "Aplicação", valor: "Pneu seco, agir 30–60 s, esfregar e enxaguar" },
      { chave: "Indicação", valor: "Carros, SUVs, caminhonetes e motos (evitar rodas sem proteção)" },
    ],
    destaquesCurtos: ["500 ml Pronto", "Pneus & Borracha", "Ação Rápida"],
    pros: [
      "Remove o aspecto marrom de pneus velhos ou com resíduos acumulados de silicone barato",
      "Gatilho espumador facilita o controle da aplicação e reduz desperdício",
      "Prepara a borracha para maior fixação de revitalizadores de pneu",
    ],
    contras: [
      "Não deve secar ao sol nem ser aplicado sobre pinturas ou plásticos delicados",
      "Recomenda-se uso de luvas e escova específica para pneus durante a esfregação",
    ],
    ofertas: ofertasPadrao("Vonixx Delet 500ml Limpador Pneus"),
    fonteEspecificacoes: "Ficha técnica oficial Vonixx Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "vonixx-native-cera-carnauba",
    nome: "Cera de Carnaúba Vonixx Native Spray Wax (500 ml)",
    marca: "Vonixx",
    modelo: "Native Spray Wax 500 ml",
    categoriaSlug: "automotivo-e-motos",
    resumo:
      "Cera líquida em spray formulada com pura cera de carnaúba tipo 1 cearense e polímeros de brilho, isenta de abrasivos, pronta para uso com proteção declarada de até 4 meses.",
    idealPara: "Entusiastas que buscam brilho quente profundo da carnaúba pura com aplicação ágil após a lavagem.",
    especificacoes: [
      { chave: "Composição", valor: "Cera de carnaúba amarela tipo 1 + polímeros de brilho" },
      { chave: "Volume / Diluição", valor: "500 ml · Pronto para uso (sem abrasivos)" },
      { chave: "Indicação", valor: "Pintura, black piano e cromados (carros e motos)" },
      { chave: "Proteção declarada", valor: "Até 4 meses com efeito hidrofóbico" },
    ],
    destaquesCurtos: ["Carnaúba Tipo 1", "500 ml Spray", "Sem Abrasivos"],
    pros: [
      "Entrega brilho úmido clássico da carnaúba pura sem agredir o verniz",
      "Aplicação e remoção rápidas trabalhando em áreas pequenas de até 60 × 60 cm",
      "Isenta de abrasivos, podendo ser usada sobre pinturas novas ou já vitrificadas",
    ],
    contras: [
      "Exige pintura fria, limpa e à sombra para evitar manchas no lustro",
      "Não substitui polimento corretivo em pinturas fortemente riscadas ou oxidadas",
    ],
    ofertas: ofertasPadrao("Vonixx Native Cera Carnauba Spray Wax 500ml"),
    fonteEspecificacoes: "Ficha técnica oficial Vonixx Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "vonixx-restaurax-500ml",
    nome: "Restaurador de Plásticos Vonixx Restaurax (500 ml)",
    marca: "Vonixx",
    modelo: "Restaurax 500 ml",
    categoriaSlug: "automotivo-e-motos",
    resumo:
      "Renovador e protetor de plásticos à base de polímeros que recupera o tom natural de para-choques, retrovisores, frisos e painéis desbotados pela ação do sol.",
    idealPara: "Devolver cor e proteção UV a plásticos externos acinzentados de carros e motos.",
    especificacoes: [
      { chave: "Função", valor: "Restaurador e protetor de plásticos internos e externos" },
      { chave: "Volume / Diluição", valor: "500 ml · Pronto para uso" },
      { chave: "Durabilidade declarada", valor: "Até 60 dias (externos) / até 6 meses (internos)" },
      { chave: "Restrição", valor: "Não recomendado para couro" },
    ],
    destaquesCurtos: ["500 ml Pronto", "Interno e Externo", "Proteção Plástica"],
    pros: [
      "Frasco de 500 ml oferece altíssimo rendimento em carros e carenagens plásticas de moto",
      "Permite acabamento acetinado ao fazer o lustro final com toalha de microfibra seca",
      "Acompanha uso seguro tanto em para-choques externos quanto painéis internos",
    ],
    contras: [
      "Superfície precisa estar limpa e seca antes da aplicação (use limpador APC previamente)",
      "Não indicado para bancos ou revestimentos de couro",
    ],
    ofertas: ofertasPadrao("Vonixx Restaurax 500ml"),
    fonteEspecificacoes: "Ficha técnica oficial Vonixx Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "black-decker-compressor-asi400",
    nome: "Compressor de Ar Digital Portátil Black+Decker ASI400 (160 PSI)",
    marca: "Black+Decker",
    modelo: "ASI400",
    categoriaSlug: "automotivo-e-motos",
    resumo:
      "Calibrador e inflador dual-mode 12V com pressão máxima de até 160 PSI (11 bar), visor digital programável com desligamento automático e modo de alto volume para colchões e infláveis.",
    idealPara: "Manter no porta-malas para calibrar pneus de carro/moto/bike e encher colchões de acampamento.",
    especificacoes: [
      { chave: "Pressão máxima", valor: "Até 160 PSI (11 bar)" },
      { chave: "Alimentação", valor: "12V DC (tomada veicular)" },
      { chave: "Recursos", valor: "Visor digital + desligamento automático (Auto-Cut)" },
      { chave: "Peso aproximado", valor: "1,8 kg · Modo alta pressão e alto volume" },
    ],
    destaquesCurtos: ["Até 160 PSI", "Auto-Cut Digital", "Alta/Baixa Pressão"],
    pros: [
      "Função de desligamento automático evita encher o pneu além da calibragem programada",
      "Modo de alto volume adicional facilita inflar colchões de ar e boias de praia",
      "Compartimento integrado organiza mangueira e bicos no próprio corpo",
    ],
    contras: [
      "Depende da tomada 12V do carro (não possui bateria interna sem fio)",
      "Mais volumoso que minicompressores digitais de bolso",
    ],
    ofertas: ofertasPadrao("Compressor de Ar Portatil Black Decker ASI400"),
    fonteEspecificacoes: "Ficha técnica oficial Black+Decker",
    atualizadoEm: DATA_V3,
  },
  {
    id: "noco-boost-plus-gb40",
    nome: "Auxiliar de Partida Portátil NOCO Boost Plus GB40 (1000A)",
    marca: "NOCO",
    modelo: "Boost Plus GB40",
    categoriaSlug: "automotivo-e-motos",
    resumo:
      "Jump starter compacto de íons de lítio com pico de 1.000 A, tecnologia UltraSafe à prova de faíscas e inversão de polaridade, vedação IP65, lanterna LED de 100 lúmens e saída USB.",
    idealPara: "Emergências de bateria arriada em viagens sem depender de outro carro ou cabos de chupeta.",
    especificacoes: [
      { chave: "Corrente de pico", valor: "1.000 A (bateria lítio 24 Wh)" },
      { chave: "Motores compatíveis", valor: "Gasolina/Flex até 6,0 L · Diesel até 3,0 L" },
      { chave: "Segurança / Proteção", valor: "UltraSafe (sem faíscas / polaridade reversa) · IP65" },
      { chave: "Extras / Peso", valor: "Lanterna LED 100 lm (SOS) · Saída USB 2,1 A · ~1,1 kg" },
    ],
    destaquesCurtos: ["Pico 1.000 A", "UltraSafe IP65", "Até 6.0 L Flex"],
    pros: [
      "Sistema UltraSafe impede faíscas e protege contra inversão acidental dos polos positivo/negativo",
      "Compacto e leve (~1,1 kg) para ficar guardado com segurança no porta-luvas",
      "Funciona também como power bank de emergência e lanterna com modo SOS",
    ],
    contras: [
      "Exige checar e recarregar periodicamente a bateria interna para estar pronto em emergências",
      "Posicionamento de investimento superior frente a cabos de chupeta tradicionais",
    ],
    ofertas: ofertasPadrao("NOCO Boost Plus GB40 Auxiliar Partida"),
    fonteEspecificacoes: "Ficha técnica oficial NOCO",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 5. AUTOMOTIVO — CAPACETES E SUPORTES (6 produtos)
  // ===========================================================================
  {
    id: "peels-spike-ii-capacete",
    nome: "Capacete Fechado Peels Spike II (Inmetro / ABS)",
    marca: "Peels",
    modelo: "Spike II",
    categoriaSlug: "automotivo-e-motos",
    resumo:
      "Capacete integral leve fabricado no Brasil em ABS injetado (~1.270 g) com certificação Inmetro NBR 7471, viseira cristal 2 mm antirrisco de troca rápida, forro removível lavável e spoiler traseiro.",
    idealPara: "Uso urbano diário em motos de baixa e média cilindrada priorizando leveza no pescoço.",
    especificacoes: [
      { chave: "Casco / Peso médio", valor: "ABS injetado · aprox. 1.270 g" },
      { chave: "Viseira", valor: "Cristal 2 mm antirrisco (troca rápida)" },
      { chave: "Forração", valor: "Antialérgica, removível e lavável + bavete" },
      { chave: "Certificação / Fecho", valor: "Inmetro NBR 7471 · Engate micrométrico" },
    ],
    destaquesCurtos: ["Aprox. 1.270 g", "Forro Lavável", "Selo Inmetro"],
    pros: [
      "Peso médio de ~1.270 g está entre os mais baixos da categoria urbana fechada",
      "Forração totalmente removível e lavável facilita a higiene no calor brasileiro",
      "Viseiras de reposição e peças Peels são fáceis de encontrar no Brasil",
    ],
    contras: [
      "Não possui óculos solar interno embutido",
      "Isolamento acústico voltado ao trânsito urbano — em rodovia rápida o vento é mais perceptível",
    ],
    ofertas: ofertasPadrao("Capacete Peels Spike II Inmetro"),
    fonteEspecificacoes: "Ficha técnica oficial Peels Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "norisk-ff302-soul-capacete",
    nome: "Capacete Fechado Norisk FF302 Soul (Óculos Solar Interno / Inmetro)",
    marca: "Norisk",
    modelo: "FF302 Soul",
    categoriaSlug: "automotivo-e-motos",
    resumo:
      "Capacete integral de estrada e cidade em resina ABS com óculos solar interno retrátil, viseira principal 2 mm UV/antirrisco com 6 estágios, forração lavável preparada para intercomunicador e selo Inmetro.",
    idealPara: "Motociclistas que alternam cidade e rodovia sob sol forte e valorizam viseira solar interna.",
    especificacoes: [
      { chave: "Casco / Peso médio", valor: "ABS aerodinâmico · aprox. 1.490–1.510 g" },
      { chave: "Viseiras", valor: "Principal 2 mm UV/antirrisco + óculos solar interno" },
      { chave: "Forração", valor: "Hipoalergênica lavável + espaço p/ intercomunicador" },
      { chave: "Certificação / Fecho", valor: "Inmetro NBR 7471 · Engate micrométrico" },
    ],
    destaquesCurtos: ["Óculos Interno", "Selo Inmetro", "Pronto Interc."],
    pros: [
      "Óculos solar interno retrátil evita trocar de viseira ao alternar entre dia e noite",
      "EPS preparado para encaixar alto-falantes de intercomunicador sem machucar as orelhas",
      "Trava de viseira frontal e 6 estágios de abertura reforçam segurança na rodovia",
    ],
    contras: [
      "Peso médio próximo de 1.500 g é um pouco maior que modelos sem mecanismo solar interno",
      "Meça exatamente a circunferência da cabeça em cm antes de comprar",
    ],
    ofertas: ofertasPadrao("Capacete Norisk FF302 Soul Inmetro"),
    fonteEspecificacoes: "Ficha técnica oficial Norisk Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "bieffe-b12-capacete",
    nome: "Capacete Fechado Bieffe B12 (HEAP / Easy Fit / Inmetro)",
    marca: "Bieffe",
    modelo: "B12",
    categoriaSlug: "automotivo-e-motos",
    resumo:
      "Capacete integral desenvolvido em túnel de vento virtual com casco HEAP em ABS de alta absorção (~1.373–1.417 g), viseira plana 2 mm UV/antirrisco preparada para Pinlock, Easy Fit para óculos de grau e selo Inmetro.",
    idealPara: "Quem usa óculos de grau e procura aerodinâmica refinada com foco em conforto acústico.",
    especificacoes: [
      { chave: "Casco / Peso médio", valor: "Polímero HEAP (ABS) · aprox. 1.373–1.417 g" },
      { chave: "Viseira", valor: "Plana 2 mm UV/antirrisco · pronta para antifog" },
      { chave: "Forração", valor: "Jersey lavável · Easy Fit (óculos) · espaço intercomunicador" },
      { chave: "Certificação / Fecho", valor: "Inmetro NBR 7471 · Engate micrométrico" },
    ],
    destaquesCurtos: ["Easy Fit Óculos", "Aprox. 1.390 g", "Selo Inmetro"],
    pros: [
      "Canaleta Easy Fit reduz a pressão das hastes de óculos de grau nas têmporas",
      "Equilíbrio entre peso moderado, boa vedação de vento e campo visual amplo",
      "Viseira com borda estrutural de 3 mm e preparo para película antiembaçante",
    ],
    contras: [
      "Não traz viseira solar interna embutida (necessário viseira fumê opcional para sol forte)",
      "Acabamento superior posiciona o modelo acima de capacetes urbanos básicos",
    ],
    ofertas: ofertasPadrao("Capacete Bieffe B12 Inmetro"),
    fonteEspecificacoes: "Ficha técnica oficial Bieffe Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "taurus-san-marino-capacete",
    nome: "Capacete Fechado Taurus San Marino (Tradicional / Inmetro)",
    marca: "Taurus",
    modelo: "San Marino",
    categoriaSlug: "automotivo-e-motos",
    resumo:
      "Um dos capacetes integrais mais tradicionais do Brasil com casco em ABS natural injetado, viseira cristal de abertura automática por botão lateral, forro antialérgico e certificação Inmetro NBR 7471.",
    idealPara: "Trajetos urbanos curtos e capacete reserva certificado de manutenção simples.",
    especificacoes: [
      { chave: "Casco / Peso médio", valor: "ABS natural injetado · aprox. 1.450–1.550 g" },
      { chave: "Viseira", valor: "Cristal com abertura automática por botão" },
      { chave: "Forração", valor: "Tecido antialérgico" },
      { chave: "Certificação / Fecho", valor: "Inmetro NBR 7471 · Engate micrométrico" },
    ],
    destaquesCurtos: ["Clássico Urbano", "Selo Inmetro", "Abertura Botão"],
    pros: [
      "Viseiras e reposição amplamente disponíveis em praticamente qualquer loja de motopeças",
      "Estrutura robusta e simples aprovada na norma obrigatória Inmetro",
      "Operação direta com botão lateral para abrir a viseira rapidamente",
    ],
    contras: [
      "Forração fixa/simples e isolamento acústico inferior a modelos de estrada (como Norisk e Bieffe)",
      "Versões tradicionais exigem cuidado extra para não riscar a viseira cristal",
    ],
    ofertas: ofertasPadrao("Capacete Taurus San Marino Inmetro"),
    fonteEspecificacoes: "Ficha técnica oficial Taurus Helmets Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "i2go-suporte-veicular-magnetico",
    nome: "Suporte Veicular Magnético para Saída de Ar i2GO",
    marca: "i2GO",
    modelo: "Suporte Magnético Ar",
    categoriaSlug: "automotivo-e-motos",
    resumo:
      "Suporte automotivo compacto com fixação por clipe emborrachado na saída de ar, cabeça magnética com placas metálicas inclusas e rotação 360° para posicionamento vertical ou horizontal.",
    idealPara: "Quem prefere encaixar e retirar o celular no carro em um segundo sem ocupar espaço no painel.",
    especificacoes: [
      { chave: "Fixação no veículo", valor: "Clipe emborrachado na saída de ar" },
      { chave: "Fixação do aparelho", valor: "Magnética (acompanha placas metálicas finas)" },
      { chave: "Orientação", valor: "Vertical e horizontal (rotação 360°)" },
      { chave: "Compatibilidade", valor: "Maioria dos smartphones com placa instalada" },
    ],
    destaquesCurtos: ["Encaixe Magnético", "Giro 360°", "Compacto"],
    pros: [
      "Retira e posiciona o celular instantaneamente com apenas uma mão",
      "Permite girar facilmente para modo paisagem em aplicativos de mapa",
      "Tamanho mínimo praticamente desaparece na saída de ar quando está sem o celular",
    ],
    contras: [
      "Placa metálica colada na capinha pode bloquear carregamento sem fio (indução) e interferir em NFC dependendo da posição",
      "Verifique a firmeza das aletas horizontais do seu carro antes de instalar",
    ],
    ofertas: ofertasPadrao("Suporte Veicular Magnetico i2GO Saida de Ar"),
    fonteEspecificacoes: "Ficha técnica oficial i2GO Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "ugreen-suporte-veicular-gravidade",
    nome: "Suporte Veicular por Gravidade para Saída de Ar Ugreen",
    marca: "Ugreen",
    modelo: "Gravity Car Mount",
    categoriaSlug: "automotivo-e-motos",
    resumo:
      "Suporte veicular com trava mecânica por gravidade, garras revestidas em silicone antiderrapante, fixação reforçada na saída de ar e abertura inferior dedicada ao cabo de carregamento.",
    idealPara: "Motoristas que não querem colar placas metálicas no celular ou usam carregamento por indução.",
    especificacoes: [
      { chave: "Fixação no veículo", valor: "Garra para saída de ar (aletas horizontais)" },
      { chave: "Fixação do aparelho", valor: "Trava mecânica automática por gravidade" },
      { chave: "Compatibilidade", valor: "Smartphones aprox. 4,7\" a 7,0\" (com capinha fina)" },
      { chave: "Diferencial", valor: "Sem ímãs · Acesso livre à porta USB inferior" },
    ],
    destaquesCurtos: ["Sem Placa/Ímã", "Trava Gravidade", "Silicone Anti-Risco"],
    pros: [
      "Dispensa colar ímãs ou placas metálicas atrás do telefone (preserva carregamento wireless)",
      "Abertura inferior permite deixar o cabo USB conectado sem dobrar o conector",
      "Borrachas internas protegem as laterais do aparelho e evitam ruídos de vibração",
    ],
    contras: [
      "Trava por gravidade atua exclusivamente com o celular na vertical",
      "Aletas redondas ou verticais muito espessas podem não ser compatíveis com o clipe",
    ],
    ofertas: ofertasPadrao("Suporte Veicular Gravidade Ugreen Saida de Ar"),
    fonteEspecificacoes: "Ficha técnica oficial Ugreen",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 6. FERRAMENTAS — FURADEIRAS / PARAFUSADEIRAS (5 produtos)
  // ===========================================================================
  {
    id: "bosch-gsb-180-li",
    nome: "Furadeira e Parafusadeira de Impacto Bosch GSB 180-LI (18V · 54 Nm)",
    marca: "Bosch",
    modelo: "GSB 180-LI",
    categoriaSlug: "ferramentas",
    resumo:
      "Ferramenta profissional a bateria 18V com torque máximo de 54 Nm (junta dura), função impacto de até 27.000 ipm, mandril metálico de 13 mm (1/2\"), duas velocidades e escovas de carvão substituíveis pelo usuário.",
    idealPara: "Reformas residenciais frequentes, marcenaria, instalação de móveis e alvenaria leve em um só kit.",
    especificacoes: [
      { chave: "Torque máximo", valor: "54 Nm (duro) / 21 Nm (leve)" },
      { chave: "Alimentação", valor: "Bateria 18V Bosch (2 velocidades: 0–450 / 1.700 rpm)" },
      { chave: "Impacto / Mandril", valor: "Até 27.000 ipm · Mandril 1/2\" (13 mm)" },
      { chave: "Motor", valor: "Com escovas de carvão substituíveis" },
    ],
    destaquesCurtos: ["54 Nm · 18V", "Com Impacto", "Mandril 13 mm"],
    pros: [
      "Escovas de carvão acessíveis facilitam manutenção preventiva sem trocar o motor inteiro",
      "54 Nm de torque e mandril de 13 mm cobrem madeira, metal e furos em alvenaria",
      "Compatível com toda a plataforma de baterias 18V Bosch Professional",
    ],
    contras: [
      "Mais pesada e robusta que modelos compactos 12V para montagem prolongada de móveis leves",
      "Motor com escovas tem menor eficiência energética que modelos brushless mais caros",
    ],
    ofertas: ofertasPadrao("Furadeira Parafusadeira Bosch GSB 180-LI 18V"),
    fonteEspecificacoes: "Ficha técnica oficial Bosch Ferramentas Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "makita-hp333dwye-12v",
    nome: "Furadeira e Parafusadeira de Impacto Makita HP333DWYE (12V · 30 Nm)",
    marca: "Makita",
    modelo: "HP333DWYE",
    categoriaSlug: "ferramentas",
    resumo:
      "Modelo compacto da linha 12V CXT com torque máximo de 30 Nm (junta rígida), função impacto (25.500 ipm), mandril de aperto rápido 3/8\" (10 mm), duas velocidades e peso reduzido (~1,1–1,3 kg).",
    idealPara: "Quem busca ergonomia leve para trabalhar em locais altos ou apertados sem abrir mão de impacto.",
    especificacoes: [
      { chave: "Torque máximo", valor: "30 Nm (rígida) / 14 Nm (flexível)" },
      { chave: "Alimentação", valor: "Bateria 12V CXT (2 velocidades: 0–450 / 1.700 rpm)" },
      { chave: "Impacto / Mandril", valor: "Até 25.500 ipm · Mandril 3/8\" (10 mm)" },
      { chave: "Peso aproximado", valor: "1,1 kg a 1,3 kg (com bateria)" },
    ],
    destaquesCurtos: ["30 Nm · 12V CXT", "Com Impacto", "Ultraleve"],
    pros: [
      "Excelente equilíbrio entre baixo peso e torque real de 30 Nm com função impacto",
      "Kit DWYE costuma incluir baterias da plataforma CXT e maleta de transporte (confira no anúncio)",
      "Precisão de embreagem ideal para marcenaria leve e instalações internas",
    ],
    contras: [
      "Mandril de 10 mm e 12V não substituem uma 18V/20V para concreto armado ou serra-copo pesada",
      "Baterias CXT 12V não são compatíveis com a linha 18V LXT da Makita",
    ],
    ofertas: ofertasPadrao("Parafusadeira Furadeira Makita HP333DWYE 12V"),
    fonteEspecificacoes: "Ficha técnica oficial Makita Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "black-decker-cd121k-12v",
    nome: "Furadeira e Parafusadeira sem Impacto Black+Decker CD121K (12V)",
    marca: "Black+Decker",
    modelo: "CD121K",
    categoriaSlug: "ferramentas",
    resumo:
      "Parafusadeira e furadeira leve de 12V sem função impacto, torque na faixa de 12–13 Nm, 17 posições de embreagem, velocidade variável (até 550 rpm) e mandril 3/8\" (10 mm) de aperto rápido.",
    idealPara: "Uso doméstico ocasional: montar móveis, apertar dobradiças e perfurar madeira macia ou MDF.",
    especificacoes: [
      { chave: "Torque máximo", valor: "12 Nm a 13 Nm (17 posições + perfuração)" },
      { chave: "Alimentação", valor: "Bateria 12V (1 velocidade: 0–550 rpm)" },
      { chave: "Impacto / Mandril", valor: "Sem impacto · Mandril 3/8\" (10 mm)" },
      { chave: "Perfil", valor: "Uso doméstico / bricolagem leve" },
    ],
    destaquesCurtos: ["12–13 Nm · 12V", "17 Posições", "Uso Ocasional"],
    pros: [
      "Simples de operar e leve para montagens rápidas em apartamento",
      "17 posições de torque ajudam a não espanar parafusos em MDF",
      "Frequentemente vendida em kit prático com maleta",
    ],
    contras: [
      "Sem função impacto: não indicada para perfurar paredes de concreto ou alvenaria densa",
      "Torque limitado e apenas uma faixa de velocidade reduzem versatilidade em obra",
    ],
    ofertas: ofertasPadrao("Parafusadeira Furadeira Black Decker CD121K 12V"),
    fonteEspecificacoes: "Ficha técnica oficial Black+Decker Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "vonder-pfv-012-12v",
    nome: "Furadeira e Parafusadeira sem Impacto Vonder PFV 012 (12V · 15,5 Nm)",
    marca: "Vonder",
    modelo: "PFV 012",
    categoriaSlug: "ferramentas",
    resumo:
      "Parafusadeira e furadeira compacta de lítio 12V com torque máximo de 15,5 Nm, 18 posições de torque + 1 de perfuração, rotação de até 650 rpm e mandril 3/8\" (10 mm) de aperto rápido.",
    idealPara: "Reparos domésticos leves, instalação de suportes de madeira e manutenção ocasional em casa.",
    especificacoes: [
      { chave: "Torque máximo", valor: "15,5 Nm (18 posições + perfuração)" },
      { chave: "Alimentação", valor: "Bateria 12V íons de lítio (0–650 rpm)" },
      { chave: "Impacto / Mandril", valor: "Sem impacto · Mandril 3/8\" (10 mm)" },
      { chave: "Garantia / Rede", valor: "Assistência Vonder em todo o Brasil" },
    ],
    destaquesCurtos: ["15,5 Nm · 12V", "18 Posições", "Íons de Lítio"],
    pros: [
      "Bateria de íons de lítio retém carga por mais tempo parada na gaveta que NiCd antigas",
      "LED frontal auxilia ao parafusar dentro de armários escuros",
      "Carregador bivolt acompanha boa parte dos kits oficiais (confira no anúncio)",
    ],
    contras: [
      "Não possui função impacto para alvenaria dura ou concreto",
      "Velocidade única limita furos maiores em metais espessos",
    ],
    ofertas: ofertasPadrao("Parafusadeira Furadeira Vonder PFV 012 12V"),
    fonteEspecificacoes: "Ficha técnica oficial Vonder Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "dewalt-dcd996b-20v-xr",
    nome: "Furadeira e Parafusadeira de Impacto DeWalt DCD996B (20V XR · 95 Nm)",
    marca: "DeWalt",
    modelo: "DCD996B",
    categoriaSlug: "ferramentas",
    resumo:
      "Ferramenta topo de linha da família 20V MAX XR com motor brushless, torque bruto de 95 Nm, caixa de 3 velocidades totalmente metálica (até 2.000 rpm), 38.250 ipm de impacto e mandril metálico 13 mm (somente o corpo).",
    idealPara: "Profissionais, marceneiros e instaladores que já possuem baterias 20V DeWalt e exigem força máxima.",
    especificacoes: [
      { chave: "Torque máximo", valor: "95 Nm · 3 velocidades (0–450 / 1.300 / 2.000 rpm)" },
      { chave: "Alimentação", valor: "20V MAX XR (letra B: sem bateria e sem carregador)" },
      { chave: "Impacto / Mandril", valor: "Até 38.250 ipm · Mandril metálico 1/2\" (13 mm)" },
      { chave: "Motor", valor: "Brushless (sem escovas de carvão)" },
    ],
    destaquesCurtos: ["95 Nm · Brushless", "3 Velocidades", "Só Corpo (B)"],
    pros: [
      "Torque de 95 Nm e 38.250 ipm encaram alvenaria pesada, madeira dura e parafusos estruturais",
      "Motor brushless prolonga vida útil e autonomia das baterias 20V MAX",
      "LED com 3 níveis incluindo modo holofote temporizado",
    ],
    contras: [
      "Sufixo 'B' significa ferramenta nua: bateria 20V e carregador precisam ser adquiridos separadamente",
      "Peso elevado e empunhadura auxiliar recomendam uso consciente em serviços longos",
    ],
    ofertas: ofertasPadrao("Furadeira Parafusadeira DeWalt DCD996B 20V"),
    fonteEspecificacoes: "Ficha técnica oficial DeWalt Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 7. FERRAMENTAS — LAVADORAS DE ALTA PRESSÃO (4 produtos)
  // ===========================================================================
  {
    id: "karcher-compacta-1500",
    nome: "Lavadora de Alta Pressão Kärcher Compacta (1500 PSI · 1400W)",
    marca: "Kärcher",
    modelo: "Compacta 1500",
    categoriaSlug: "ferramentas",
    resumo:
      "Lavadora ultracompacta (~3 kg) com pressão máxima de 1500 PSI (103 bar), 1400 W de potência, vazão de 300 L/h, mangueira de 3 m, aplicador de detergente integrado e sistema Stop Total.",
    idealPara: "Sacadas, garagens pequenas, bicicletas e carros onde espaço de armazenagem é mínimo.",
    especificacoes: [
      { chave: "Pressão máxima", valor: "1500 PSI (103 bar)" },
      { chave: "Potência / Vazão", valor: "1400 W · 300 L/h" },
      { chave: "Recursos", valor: "Stop Total, mangueira 3 m e aplicador de sabão" },
      { chave: "Voltagem", valor: "127V ou 220V (confirme no anúncio)" },
    ],
    destaquesCurtos: ["1500 PSI", "1400 W · 300 L/h", "Ultracompacta"],
    pros: [
      "Corpo leve de ~3 kg cabe em armários baixos e é muito fácil de transportar",
      "Sistema Stop Total desliga o motor ao soltar o gatilho economizando energia e água",
      "Ecossistema Kärcher com ampla oferta de acessórios no Brasil",
    ],
    contras: [
      "Sem rodas integradas e com mangueira de 3 m exige deslocar o aparelho em carros grandes",
      "Não é bivolt — escolha exatamente 127V ou 220V",
    ],
    ofertas: ofertasPadrao("Lavadora Alta Pressao Karcher Compacta 1500 PSI"),
    fonteEspecificacoes: "Ficha técnica oficial Kärcher Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "wap-ousada-plus-2200",
    nome: "Lavadora de Alta Pressão WAP Ousada Plus 2200 (1750 PSI · 1500W)",
    marca: "WAP",
    modelo: "Ousada Plus 2200",
    categoriaSlug: "ferramentas",
    resumo:
      "Lavadora doméstica com pressão máxima de 1750 PSI, motor de 1500 W, boa vazão de 342 L/h, bico regulável (leque ou concentrado), alça e rodas para deslocamento e sistema Stop Total.",
    idealPara: "Limpeza frequente de quintais, calçadas com sujeira aderida, carros e áreas externas.",
    especificacoes: [
      { chave: "Pressão máxima", valor: "1750 PSI" },
      { chave: "Potência / Vazão", valor: "1500 W · 342 L/h" },
      { chave: "Recursos", valor: "Stop Total, rodas, engate rápido e mangueira 3 m" },
      { chave: "Voltagem", valor: "127V ou 220V (confirme no anúncio)" },
    ],
    destaquesCurtos: ["1750 PSI", "1500 W · 342 L/h", "Com Rodas"],
    pros: [
      "Vazão de 342 L/h aliada a 1750 PSI entrega bom poder de enxágue em calçadas e muros",
      "Alça e rodas integradas facilitam deslocamento em pisos externos",
      "Ampla disponibilidade nacional de peças de reposição WAP",
    ],
    contras: [
      "Mangueira de alta pressão de 3 m é curta para contornar veículos maiores sem puxar a máquina",
      "Modelo de voltagem dedicada (127V ou 220V)",
    ],
    ofertas: ofertasPadrao("Lavadora Alta Pressao WAP Ousada Plus 2200"),
    fonteEspecificacoes: "Ficha técnica oficial WAP Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "electrolux-powerwash-ews10",
    nome: "Lavadora de Alta Pressão Electrolux PowerWash EWS10 (1800W)",
    marca: "Electrolux",
    modelo: "PowerWash EWS10",
    categoriaSlug: "ferramentas",
    resumo:
      "Lavadora de 1800 W com pressão máxima de pico declarada de até 2200 PSI (1450 PSI nominal), vazão de 300 L/h, mangueira mais longa de 5 metros, bico vario e sistema Stop Total.",
    idealPara: "Quem valoriza mangueira de 5 m para lavar carros e quintais com menor necessidade de mover o aparelho.",
    especificacoes: [
      { chave: "Pressão máxima", valor: "2200 PSI pico (1450 PSI nominal)" },
      { chave: "Potência / Vazão", valor: "1800 W · 300 L/h (5 L/min)" },
      { chave: "Recursos", valor: "Stop Total, mangueira 5 m e bico vario" },
      { chave: "Voltagem", valor: "127V ou 220V (confirme no anúncio)" },
    ],
    destaquesCurtos: ["1800 W", "Mangueira 5 m", "Stop Total"],
    pros: [
      "Mangueira de 5 m supera as concorrentes compactas de 3 m no dia a dia",
      "Motor de 1800 W e bico vario regulável cobrem desde lavagem de carro até pisos externos",
      "Porta-acessórios no corpo mantém pistola e lança organizados",
    ],
    contras: [
      "Compare sempre pressão nominal (1450 PSI) e de pico (2200 PSI) ao confrontar fichas técnicas",
      "Verifique voltagem da tomada externa (127V ou 220V)",
    ],
    ofertas: ofertasPadrao("Lavadora Alta Pressao Electrolux PowerWash EWS10"),
    fonteEspecificacoes: "Ficha técnica oficial Electrolux Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "bosch-easyaquatak-110",
    nome: "Lavadora de Alta Pressão Bosch EasyAquatak 110 (110 bar · 1300W)",
    marca: "Bosch",
    modelo: "EasyAquatak 110",
    categoriaSlug: "ferramentas",
    resumo:
      "Lavadora portátil com bomba metálica de 3 cilindros, pressão de 110 bar (~1600 PSI), motor de 1300 W, vazão de 330 L/h, função autoaspirante para balde/reservatório e bico detergente de 450 ml.",
    idealPara: "Apartamentos, varandas, carros e locais sem torneira próxima graças à sucção autoaspirante.",
    especificacoes: [
      { chave: "Pressão máxima", valor: "110 bar (aprox. 1600 PSI)" },
      { chave: "Potência / Vazão", valor: "1300 W · 330 L/h" },
      { chave: "Recursos", valor: "Bomba metálica, autoaspirante e bico detergente 450 ml" },
      { chave: "Voltagem", valor: "127V ou 220V (confirme no anúncio)" },
    ],
    destaquesCurtos: ["110 bar (1600 PSI)", "Autoaspirante", "Bomba Metálica"],
    pros: [
      "Função autoaspirante permite puxar água de reservatório ou balde com acessório adequado",
      "Bomba metálica de 3 cilindros e bico de detergente de 450 ml incluso",
      "Design horizontal baixo oferece boa estabilidade durante o uso",
    ],
    contras: [
      "Mangueira de 3 m limita o raio de ação sem extensão",
      "Não é indicada para uso comercial intenso diário",
    ],
    ofertas: ofertasPadrao("Lavadora Alta Pressao Bosch EasyAquatak 110"),
    fonteEspecificacoes: "Ficha técnica oficial Bosch Ferramentas Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 8. FERRAMENTAS — MANUAIS E MEDIÇÃO (6 produtos)
  // ===========================================================================
  {
    id: "bosch-gll-2-12-nivel-laser",
    nome: "Nível a Laser de Linhas Cruzadas Bosch GLL 2-12 Professional",
    marca: "Bosch",
    modelo: "GLL 2-12",
    categoriaSlug: "ferramentas",
    resumo:
      "Nível a laser compacto de linhas cruzadas (horizontal e vertical) com alcance de até 12 m, precisão de ±0,8 mm/m, autonivelamento de ±4°, rosca 1/4\" para tripé e suporte multiarticulado MM02.",
    idealPara: "Alinhar quadros, prateleiras, revestimentos e armários planejados com rapidez por uma única pessoa.",
    especificacoes: [
      { chave: "Tipo", valor: "Nível a laser de linhas cruzadas (Classe 2)" },
      { chave: "Alcance / Precisão", valor: "Até 12 m · ±0,8 mm/m (autonivelamento ±4°)" },
      { chave: "Proteção / Peso", valor: "IP40 · 0,25 kg · rosca 1/4\"" },
      { chave: "Alimentação", valor: "2 pilhas AA + suporte MM02 incluso" },
    ],
    destaquesCurtos: ["Alcance 12 m", "±0,8 mm/m", "Suporte MM02"],
    pros: [
      "Acompanha suporte articulado MM02 para prender em bordas e superfícies sem comprar tripé à parte",
      "Autonivelamento em poucos segundos agiliza instalações internas",
      "Peso de apenas 250 g facilita transporte na caixa de ferramentas",
    ],
    contras: [
      "Laser vermelho de uso interno — perde visibilidade sob luz solar externa forte",
      "Proteção IP40 destina-se a ambientes internos secos",
    ],
    ofertas: ofertasPadrao("Nivel a Laser Bosch GLL 2-12"),
    fonteEspecificacoes: "Ficha técnica oficial Bosch Ferramentas Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "bosch-gms-120-detector",
    nome: "Detector de Materiais Digital Bosch GMS 120 Professional",
    marca: "Bosch",
    modelo: "GMS 120",
    categoriaSlug: "ferramentas",
    resumo:
      "Scanner de parede profissional que identifica metais magnéticos (até 120 mm), cobre (até 80 mm), cabos energizados (até 50 mm) e madeira em drywall (até 38 mm), com proteção IP54 e anel LED indicador.",
    idealPara: "Evitar perfurar fios elétricos ou tubulações metálicas antes de instalar TVs, nichos e prateleiras.",
    especificacoes: [
      { chave: "Tipo", valor: "Detector / scanner de materiais de parede" },
      { chave: "Profundidade máx.", valor: "Ferro 120 mm · Cobre 80 mm · Energia 50 mm · Madeira 38 mm" },
      { chave: "Proteção / Peso", valor: "IP54 (pó e respingos) · aprox. 0,27 kg" },
      { chave: "Alimentação", valor: "1 bateria 9V (ou AA na revisão GMS 120-27)" },
    ],
    destaquesCurtos: ["Até 120 mm", "Detecta Fios", "IP54 Bosch"],
    pros: [
      "Anel LED em três cores (verde, amarelo, vermelho) deixa clara a área segura de perfuração",
      "Dispensa calibração manual antes de começar a varredura",
      "Reduz riscos de curto-circuito e danos em reformas residenciais",
    ],
    contras: [
      "Não detecta canos de PVC vazios ou cheios de água (somente metais, fios energizados e madeira)",
      "Requer leitura atenta em paredes muito úmidas ou rebocos espessos",
    ],
    ofertas: ofertasPadrao("Detector de Materiais Bosch GMS 120"),
    fonteEspecificacoes: "Ficha técnica oficial Bosch Ferramentas Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "stanley-trena-global-plus-5m",
    nome: "Trena Manual Stanley Global Plus 5 m (Classe II / Nylon)",
    marca: "Stanley",
    modelo: "Global Plus 5 m",
    categoriaSlug: "ferramentas",
    resumo:
      "Fita métrica profissional de 5 metros com revestimento de nylon extrudado para preservar as marcações, gancho móvel Zero Absoluto para medidas internas/externas precisas, trava rápida e corpo emborrachado.",
    idealPara: "Uso diário em casa, marcenaria e obra onde medições curvas e rápidas dispensam laser.",
    especificacoes: [
      { chave: "Tipo", valor: "Trena manual retrátil de bolso" },
      { chave: "Comprimento / Largura", valor: "5 m · 19 mm (ou 16 mm conforme ref.)" },
      { chave: "Precisão / Fita", valor: "Classe II · aço revestido em nylon · Zero Absoluto" },
      { chave: "Corpo", valor: "ABS de alto impacto com revestimento emborrachado TPR" },
    ],
    destaquesCurtos: ["Fita 5 metros", "Classe II", "Nylon + TPR"],
    pros: [
      "Revestimento de nylon resiste melhor a atrito e desgaste que fitas pintadas simples",
      "Gancho Zero Absoluto compensa automaticamente sua própria espessura em medições de encosto",
      "Corpo emborrachado absorve quedas e traz presilha metálica para cinto",
    ],
    contras: [
      "Medições longas acima de 2 m sem apoio exigem ajuda para não dobrar a fita",
      "Versões de 16 mm e 19 mm variam conforme referência Stanley (ex.: 30-615 / 30-716)",
    ],
    ofertas: ofertasPadrao("Trena Stanley Global Plus 5m"),
    fonteEspecificacoes: "Ficha técnica oficial Stanley Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "minipa-multimetro-et-1002",
    nome: "Multímetro Digital Compacto Minipa ET-1002 (CAT I 600V)",
    marca: "Minipa",
    modelo: "ET-1002",
    categoriaSlug: "ferramentas",
    resumo:
      "Multímetro digital de entrada com visor 3½ dígitos (2.000 contagens), faixa manual para tensão AC/DC até 600 V, corrente DC até 10 A, resistência, teste de diodo e transistores (hFE).",
    idealPara: "Testar pilhas, baterias, fontes DC, continuidade e eletrônica básica em bancada doméstica.",
    especificacoes: [
      { chave: "Tipo", valor: "Multímetro digital portátil (mudança de faixa manual)" },
      { chave: "Segurança / Display", valor: "CAT I 600V · Display 3½ dígitos (2.000 contagens)" },
      { chave: "Funções", valor: "Tensão AC/DC (600 V), Corrente DC (10 A), Resistência, Diodo e hFE" },
      { chave: "Alimentação / Peso", valor: "1 bateria 9V · aprox. 130 g" },
    ],
    destaquesCurtos: ["CAT I 600V", "2.000 Contagens", "Minipa Brasil"],
    pros: [
      "Tamanho compacto de ~130 g cabe facilmente em qualquer maleta de reparos",
      "Qualidade e documentação em português de marca líder em instrumentação no Brasil",
      "Testa rapidamente baterias de 12V, fontes e componentes eletrônicos básicos",
    ],
    contras: [
      "Classificação CAT I 600V é voltada a eletrônica e baixa energia — não indicado para quadros elétricos prediais (exige CAT III/IV)",
      "Mudança de faixa é manual e não possui bip sonoro dedicado de continuidade em todas as revisões",
    ],
    ofertas: ofertasPadrao("Multimetro Digital Minipa ET-1002"),
    fonteEspecificacoes: "Ficha técnica oficial Minipa Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "gedore-jogo-chaves-combinadas",
    nome: "Jogo de Chaves Combinadas Gedore (Aço Cromo-Vanádio)",
    marca: "Gedore",
    modelo: "Jogo Chaves Combinadas",
    categoriaSlug: "ferramentas",
    resumo:
      "Conjunto profissional de chaves combinadas (boca fixa de um lado e estrela do outro) forjadas em aço cromo-vanádio com acabamento niquelado/cromado, alta precisão dimensional e suporte organizador.",
    idealPara: "Manutenção de carros, motos, bicicletas e equipamentos mecânicos sem espanar cabeças de parafuso.",
    especificacoes: [
      { chave: "Tipo", valor: "Jogo de chaves combinadas (boca + estrela)" },
      { chave: "Material", valor: "Aço Cromo-Vanádio (Cr-V) forjado" },
      { chave: "Medidas", valor: "Kits variados em milímetros (ex.: 6 a 22 mm — confira o anúncio)" },
      { chave: "Acabamento", valor: "Niquelado/cromado com resistência à corrosão" },
    ],
    destaquesCurtos: ["Aço Cr-V", "Boca + Estrela", "Linha Gedore"],
    pros: [
      "Aço Gedore forjado e medidas usinadas com precisão reduzem risco de espanar porcas",
      "Lado estrela distribui melhor o esforço em parafusos muito apertados",
      "Ferramenta durável com ampla reputação técnica no Brasil",
    ],
    contras: [
      "Confira no anúncio se o kit pertence à linha Gedore Red ou Gedore Azul/Classic e o total exato de peças",
      "Não inclui catraca reversível em jogos combinados padrão",
    ],
    ofertas: ofertasPadrao("Jogo de Chaves Combinadas Gedore"),
    fonteEspecificacoes: "Ficha técnica oficial Gedore Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "tramontina-jogo-alicates-3-pecas",
    nome: "Jogo de Alicates Tramontina Master 3 Peças (Universal, Bico e Corte)",
    marca: "Tramontina",
    modelo: "Master 3 Peças",
    categoriaSlug: "ferramentas",
    resumo:
      "Trio essencial de oficina residencial forjado em aço cromo-vanádio temperado reunindo alicate universal 8\", alicate de corte diagonal 6\" e alicate de bico meia-cana 6\" com cabos ergonômicos isolados até 1.000 V (norma aplicável conforme modelo).",
    idealPara: "Compor o kit básico de casa para cortes de fios, torção, aperto e reparos rápidos com precisão.",
    especificacoes: [
      { chave: "Tipo", valor: "Kit com 3 alicates (Universal 8\", Corte 6\" e Bico 6\")" },
      { chave: "Material", valor: "Aço Cromo-Vanádio temperado com gumes temperados por indução" },
      { chave: "Empunhadura", valor: "Cabos ergonômicos com abas protetoras" },
      { chave: "Indicação", valor: "Reparos residenciais, elétrica leve e oficina doméstica" },
    ],
    destaquesCurtos: ["Kit 3 Peças", "Aço Cr-V", "Tramontina"],
    pros: [
      "Cobre de uma vez as três funções mais usadas em casa: segurar, cortar e alcançar frestas",
      "Gumes temperados mantêm fio por mais tempo em fios de cobre e abraçadeiras",
      "Boa ergonomia para uso frequente sem escorregar facilmente da mão",
    ],
    contras: [
      "Confira no anúncio se o modelo específico possui certificação NBR 9699 (1.000 V) antes de qualquer uso em rede energizada",
      "Acompanhe sempre com armazenamento seco para evitar oxidação leve na articulação",
    ],
    ofertas: ofertasPadrao("Jogo de Alicates Tramontina 3 Pecas Master"),
    fonteEspecificacoes: "Ficha técnica oficial Tramontina Brasil",
    atualizadoEm: DATA_V3,
  },
]
