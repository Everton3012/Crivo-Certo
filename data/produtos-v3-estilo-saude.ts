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
 * Expansão Editorial v3 (Missão 6.0) — Beleza, Saúde & Moda (45 produtos reais).
 * 15 em `beleza`, 15 em `saude-e-bem-estar` e 15 em `moda-esportiva`.
 * Zero preços, descontos, notas, avaliações fictícias ou alegações médicas.
 */
export const produtosV3EstiloSaude: ProdutoCatalogo[] = [
  // ===========================================================================
  // 1. BELEZA — SECADORES E MODELADORES (5 produtos)
  // ===========================================================================
  {
    id: "taiff-vulcan-2500w",
    nome: "Secador de Cabelo Profissional Taiff Vulcan 2500W Motor V12",
    marca: "Taiff",
    modelo: "Vulcan 2500W",
    categoriaSlug: "beleza",
    resumo:
      "Secador profissional de alta potência com motor AC V12, 2500 W, emissão de íons negativos, tecnologia cerâmica, tampa traseira magnética removível, cabo de 3 metros e registro Inmetro.",
    idealPara:
      "Quem busca secagem rápida com alta vazão de ar e durabilidade de linha de salão no uso intenso.",
    especificacoes: [
      { chave: "Potência", valor: "2500 W (versões dedicadas 127V ou 220V)" },
      { chave: "Motor", valor: "AC Profissional V12 de alta rotação" },
      { chave: "Ajustes", valor: "3 temperaturas, 2 velocidades e jato de ar frio" },
      { chave: "Tecnologias", valor: "Íons negativos e cerâmica" },
      { chave: "Cabo / Inmetro", valor: "3 m · Tampa magnética · Inmetro 218.009/21" },
    ],
    destaquesCurtos: ["2500 W AC V12", "Íons Negativos", "Cabo 3 m"],
    pros: [
      "Motor AC V12 de 2500 W entrega alta vazão de ar para rotinas exigentes",
      "Tampa traseira magnética facilita a limpeza periódica do filtro de entrada",
      "Cabo longo de 3 metros com bico direcionador com trava para maior segurança",
    ],
    contras: [
      "Não é bivolt: exige escolha exata entre 127V e 220V",
      "Alta potência requer tomada e instalação elétrica compatíveis (atenção a 20A em 127V)",
    ],
    ofertas: ofertasPadrao("Secador Taiff Vulcan 2500W Motor V12"),
    fonteEspecificacoes: "Ficha técnica oficial Taiff Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "dyson-supersonic-hd08",
    nome: "Secador de Cabelo Dyson Supersonic HD08 Motor Digital V9",
    marca: "Dyson",
    modelo: "Supersonic HD08",
    categoriaSlug: "beleza",
    resumo:
      "Secador de engenharia avançada com motor digital brushless Dyson V9 (até 110.000 rpm), potência de 1600 W, controle térmico inteligente com sensores contínuos e bocal magnético Flyaway.",
    idealPara:
      "Quem prioriza controle térmico eletrônico, ergonomia balanceada no cabo e acessórios magnéticos.",
    especificacoes: [
      { chave: "Potência", valor: "1600 W (não é bivolt: 120V ou 220V–240V)" },
      { chave: "Motor", valor: "Digital brushless Dyson V9 (até 110.000 rpm)" },
      { chave: "Ajustes", valor: "4 temperaturas (28/60/80/100 °C) e 3 velocidades" },
      { chave: "Tecnologias", valor: "Fluxo Air Multiplier, íons negativos e sensores térmicos" },
      { chave: "Peso / Cabo", valor: "Aprox. 630–650 g · Cabo de 2,7 m" },
    ],
    destaquesCurtos: ["Motor Digital V9", "Controle Térmico", "1600 W"],
    pros: [
      "Monitoramento eletrônico da temperatura do ar evita calor extremo acidental",
      "Motor posicionado no cabo melhora o equilíbrio durante a secagem",
      "Encaixe magnético facilita trocar bicos e difusor (inclui acessório Flyaway)",
    ],
    contras: [
      "Posicionamento de luxo no mercado brasileiro",
      "Não é bivolt e a fabricante não recomenda o uso com transformadores",
    ],
    ofertas: ofertasPadrao("Secador Dyson Supersonic HD08 Original"),
    fonteEspecificacoes: "Ficha técnica oficial Dyson",
    atualizadoEm: DATA_V3,
  },
  {
    id: "gama-eleganza-plus-2100w",
    nome: "Secador de Cabelo GA.MA Italy Eleganza Plus Ceramic Ion 2100W",
    marca: "GA.MA Italy",
    modelo: "Eleganza Plus 2100W",
    categoriaSlug: "beleza",
    resumo:
      "Secador com motor AC profissional de 2100 W, tecnologia Ceramic Ion para emissão de íons negativos, 3 níveis de temperatura, 2 velocidades, jato de ar frio e bocal direcionador.",
    idealPara:
      "Uso doméstico frequente de quem deseja motor AC durável sem ir para a faixa de 2500 W.",
    especificacoes: [
      { chave: "Potência", valor: "2100 W (versões 127V ou 220V)" },
      { chave: "Motor", valor: "AC Profissional" },
      { chave: "Ajustes", valor: "3 temperaturas, 2 velocidades e jato de ar frio" },
      { chave: "Tecnologias", valor: "Ceramic Ion (emissão de íons negativos)" },
      { chave: "Cabo / Peso", valor: "1,8 m a 2 m (conforme lote) · aprox. 590–640 g" },
    ],
    destaquesCurtos: ["2100 W AC", "Ceramic Ion", "Jato Frio"],
    pros: [
      "Motor AC entrega maior longevidade frente a secadores residenciais DC simples",
      "Emissão de íons negativos auxilia na redução de estática e frizz",
      "Boa combinação de potência e peso administrável no dia a dia",
    ],
    contras: [
      "Não é bivolt: confirme a voltagem antes da compra",
      "Cabo mais curto que modelos voltados exclusivamente a bancadas de salão",
    ],
    ofertas: ofertasPadrao("Secador GA.MA Italy Eleganza Plus 2100W"),
    fonteEspecificacoes: "Ficha técnica oficial GA.MA Italy Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "philco-escova-secadora-pes09",
    nome: "Escova Secadora Philco Soft Beauty PES09 Bivolt 1300W",
    marca: "Philco",
    modelo: "PES09 / PES09BG",
    categoriaSlug: "beleza",
    resumo:
      "Escova secadora 4 em 1 (seca, alisa, modela e dá volume) com 1300 W de potência, chaveamento bivolt, revestimento cerâmico com íons tourmaline, 3 temperaturas e cabo giratório 360°.",
    idealPara:
      "Quem busca praticidade para secar e alinhar os fios com uma só mão em casa ou em viagens.",
    especificacoes: [
      { chave: "Potência", valor: "1300 W" },
      { chave: "Voltagem", valor: "Bivolt (chave seletora manual)" },
      { chave: "Ajustes", valor: "3 temperaturas e 2 velocidades" },
      { chave: "Tecnologias", valor: "Revestimento cerâmico e íons tourmaline" },
      { chave: "Ergonomia", valor: "Cabo giratório 360° (1,8 m) · aprox. 540 g" },
    ],
    destaquesCurtos: ["1300 W Bivolt", "Íons Tourmaline", "Cerâmica"],
    pros: [
      "Funcionamento bivolt facilita levar a escova em viagens pelo Brasil",
      "Cerdas mistas com pontas emborrachadas auxiliam na aderência sem desconforto",
      "Cabo giratório 360° de 1,8 m dá boa mobilidade na finalização",
    ],
    contras: [
      "Atenção ao ajuste correto da chave bivolt antes de ligar na tomada",
      "Não substitui a vazão de ar concentrada de um secador profissional em cabelos muito densos",
    ],
    ofertas: ofertasPadrao("Escova Secadora Philco Soft Beauty PES09 Bivolt"),
    fonteEspecificacoes: "Ficha técnica oficial Philco Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "lizze-extreme-prancha",
    nome: "Prancha Alisadora Profissional Lizze Extreme Titânio 250 °C",
    marca: "Lizze",
    modelo: "Extreme",
    categoriaSlug: "beleza",
    resumo:
      "Prancha profissional com placas flutuantes de titânio (29 × 110 mm), 5 ajustes de temperatura de 170 °C a 250 °C (480 °F), display digital, potência de 44 W e desligamento automático após 1 hora.",
    idealPara:
      "Uso profissional ou quem deseja alisamento preciso em placas de titânio com controle digital.",
    especificacoes: [
      { chave: "Potência", valor: "44 W (aquecimento elétrico sem motor)" },
      { chave: "Temperatura", valor: "5 níveis: 170 °C a 250 °C (480 °F)" },
      { chave: "Placas", valor: "Titânio flutuante (29 × 110 mm)" },
      { chave: "Segurança", valor: "Desligamento automático após 1 h · visor digital" },
      { chave: "Voltagem / Cabo", valor: "127V ou 220V (não bivolt) · cabo 2,7 a 3 m · 450 g" },
    ],
    destaquesCurtos: ["Placas Titânio", "Até 250 °C", "Display Digital"],
    pros: [
      "Placas flutuantes de titânio mantêm distribuição homogênea de calor",
      "5 níveis selecionáveis permitem reduzir a temperatura para fios mais sensíveis",
      "Desligamento automático após 1 hora reforça a segurança de uso",
    ],
    contras: [
      "Não é bivolt: confirme 127V ou 220V antes da compra",
      "Temperaturas elevadas (250 °C) exigem protetor térmico e uso consciente em casa",
    ],
    ofertas: ofertasPadrao("Prancha Lizze Extreme Profissional Titanio"),
    fonteEspecificacoes: "Ficha técnica oficial Lizze Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 2. BELEZA — BARBEADORES E APARADORES (5 produtos)
  // ===========================================================================
  {
    id: "wahl-super-taper-com-fio",
    nome: "Máquina de Corte Profissional Wahl Super Taper Com Fio (V5000)",
    marca: "Wahl",
    modelo: "Super Taper",
    categoriaSlug: "beleza",
    resumo:
      "Máquina clássica de corte com fio equipada com motor eletromagnético vibratório V5000 (~6.000 rpm), lâmina cromada Standard Taper com alavanca de ajuste (1,0 a 3,5 mm) e cabo reforçado de 2,4 m.",
    idealPara:
      "Cortes frequentes de cabelo em casa ou barbearia com torque contínuo sem depender de bateria.",
    especificacoes: [
      { chave: "Motor", valor: "Vibratório eletromagnético V5000 (~6.000 rpm)" },
      { chave: "Lâmina", valor: "Aço cromado Standard Taper (ajuste 1,0 a 3,5 mm)" },
      { chave: "Alimentação", valor: "Com fio · 127V ou 220V (não bivolt)" },
      { chave: "Cabo / Peso", valor: "2,4 m · aprox. 620 g (sem cabo)" },
      { chave: "Kit padrão", valor: "8 pentes de altura, pente flat top, óleo e escova" },
    ],
    destaquesCurtos: ["Motor V5000", "Com Fio Contínuo", "8 Pentes Guia"],
    pros: [
      "Operação com fio mantém potência constante durante cortes longos",
      "Alavanca lateral metálica facilita graduar altura de 1,0 a 3,5 mm sem trocar pente",
      "Ampla oferta de lâminas de reposição e pentes no Brasil",
    ],
    contras: [
      "Peso elevado (aprox. 620 g) frente a modelos sem fio compactos",
      "Não é bivolt e não é indicada para uso no banho",
    ],
    ofertas: ofertasPadrao("Maquina Corte Wahl Super Taper Com Fio V5000"),
    fonteEspecificacoes: "Ficha técnica oficial Wahl Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "wahl-magic-clip-cordless",
    nome: "Máquina de Corte Wahl 5-Star Magic Clip Cordless Sem Fio",
    marca: "Wahl",
    modelo: "Magic Clip Cordless",
    categoriaSlug: "beleza",
    resumo:
      "Máquina da linha profissional 5-Star com operação híbrida (com ou sem fio), bateria de íons de lítio com autonomia de 90 a 100 minutos, lâmina Stagger-Tooth Crunch Blade e peso reduzido de 290 g.",
    idealPara:
      "Quem busca mobilidade sem fio, leveza e transições suaves em cortes graduados (fade).",
    especificacoes: [
      { chave: "Motor", valor: "Rotativo de alta potência (5.500 a 6.500 rpm)" },
      { chave: "Lâmina", valor: "Stagger-Tooth Crunch Blade (0,5 a 1,2 mm)" },
      { chave: "Bateria", valor: "Íon de lítio · 90–100 min de uso · 120 min de carga" },
      { chave: "Operação", valor: "Híbrida (sem fio ou conectada ao cabo) · bivolt" },
      { chave: "Peso", valor: "Aprox. 290 g" },
    ],
    destaquesCurtos: ["Sem Fio 90–100 min", "Crunch Blade", "290 g"],
    pros: [
      "Corpo leve de 290 g reduz bastante a fadiga em cortes detalhados",
      "Lâmina de dentes alternados favorece transições graduadas (fade) sem marcação",
      "Pode funcionar ligada ao cabo se a bateria acabar durante o corte",
    ],
    contras: [
      "Uso exclusivamente a seco (não lavável em água corrente)",
      "Atenção à procedência para garantir produto original com garantia nacional",
    ],
    ofertas: ofertasPadrao("Wahl Magic Clip Cordless Sem Fio Original"),
    fonteEspecificacoes: "Ficha técnica oficial Wahl Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "philips-series-3000-s3134",
    nome: "Barbeador Elétrico Rotativo Philips Series 3000 S3134 Wet & Dry",
    marca: "Philips",
    modelo: "Series 3000 S3134",
    categoriaSlug: "beleza",
    resumo:
      "Barbeador elétrico rotativo bivolt para uso seco e molhado com 27 lâminas PowerCut autoafiáveis, cabeças flexíveis 5D Pivot & Flex e bateria de até 60 minutos com recarga em 1 hora.",
    idealPara:
      "Quem prefere barbear rente com praticidade no chuveiro ou a seco e lavagem rápida na torneira.",
    especificacoes: [
      { chave: "Sistema de corte", valor: "27 lâminas PowerCut autoafiáveis" },
      { chave: "Cabeças", valor: "Flexíveis 5D Pivot & Flex" },
      { chave: "Uso", valor: "Seco e molhado (Wet & Dry · lavável)" },
      { chave: "Bateria", valor: "Íon de lítio · até 60 min · carga completa em 1 h" },
      { chave: "Voltagem", valor: "Bivolt automático (100–240V)" },
    ],
    destaquesCurtos: ["Seco e Molhado", "60 min Bateria", "Cabeça 5D Flex"],
    pros: [
      "Uso seco ou com espuma/gel permite adaptar o conforto à rotina",
      "Cabeças 5D acompanham os contornos do rosto e pescoço com facilidade",
      "Autonomia de até 60 minutos com recarga completa em 1 hora",
    ],
    contras: [
      "Sistema rotativo não substitui aparador com pente para modelar barbas compridas",
      "Requer troca periódica das cabeças de corte conforme desgaste",
    ],
    ofertas: ofertasPadrao("Barbeador Philips Series 3000 S3134 Wet Dry"),
    fonteEspecificacoes: "Ficha técnica oficial Philips Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "mondial-super-groom-bg-03",
    nome: "Aparador de Pelos 10 em 1 Mondial Super Groom BG-03",
    marca: "Mondial",
    modelo: "BG-03 (Super Groom 10)",
    categoriaSlug: "beleza",
    resumo:
      "Kit multifuncional 10 em 1 sem fio bivolt com lâminas em aço inox, 5 cabeças intercambiáveis (cabelo/corpo, barba, precisão, microbarbeador e nariz/orelha), bateria de até 90 minutos e base organizadora.",
    idealPara:
      "Manutenção doméstica variada de barba, acabamentos, pelos do corpo e nariz em um único kit.",
    especificacoes: [
      { chave: "Acessórios", valor: "5 cabeças + 4 pentes fixos (3/6/9/12 mm) + 1 ajustável" },
      { chave: "Lâminas", valor: "Aço inoxidável" },
      { chave: "Bateria", valor: "Íon de lítio · até 90 min sem fio" },
      { chave: "Voltagem / Uso", valor: "Bivolt automático · 6 W · uso a seco" },
      { chave: "Extras", valor: "Base carregadora/organizadora e indicador LED" },
    ],
    destaquesCurtos: ["Kit 10 em 1", "90 min Bateria", "Bivolt"],
    pros: [
      "Base organizadora mantém cabeças e pentes guardados juntos na bancada",
      "Boa autonomia de até 90 minutos com bateria de íon de lítio",
      "Atende barba, nariz, orelha e aparos leves no corpo em um único aparelho",
    ],
    contras: [
      "Uso apenas a seco: o corpo não deve ser submerso nem usado no banho",
      "Para corte pesado de cabelo frequente, uma máquina dedicada tem motor mais forte",
    ],
    ofertas: ofertasPadrao("Aparador Pelos Mondial Super Groom BG-03 10 em 1"),
    fonteEspecificacoes: "Ficha técnica oficial Mondial Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "braun-series-3-300s",
    nome: "Barbeador Elétrico Foil Braun Series 3 300s Lavável",
    marca: "Braun",
    modelo: "Series 3 300s",
    categoriaSlug: "beleza",
    resumo:
      "Barbeador elétrico de lâminas retas (foil) com sistema flutuante triplo SensoFoil, corpo lavável em água corrente (IPX7), bateria Ni-MH de 30 minutos e carga rápida de 5 minutos para um barbear.",
    idealPara:
      "Quem prefere barbeador de lâminas lineares (foil) em vez de cabeças rotativas, com foco em uso a seco.",
    especificacoes: [
      { chave: "Sistema de corte", valor: "Triple Action flutuante com lâminas SensoFoil" },
      { chave: "Uso / Limpeza", valor: "Foco em uso a seco · lavável (IPX7)" },
      { chave: "Bateria", valor: "Ni-MH · 30 min de uso · carga rápida 5 min" },
      { chave: "Voltagem", valor: "SmartPlug bivolt automático (100–240V)" },
      { chave: "Indicadores", valor: "LEDs de status de carga e bateria baixa" },
    ],
    destaquesCurtos: ["Foil SensoFoil", "Lavável IPX7", "Carga Rápida 5 min"],
    pros: [
      "Cabeça fina com 3 elementos flutuantes facilita contornar queixo e buço",
      "Limpeza prática sob água corrente com vedação IPX7",
      "Carga rápida de 5 minutos resolve imprevistos antes de sair",
    ],
    contras: [
      "Autonomia menor (30 min) que modelos de íon de lítio mais recentes",
      "Projetado prioritariamente para uso a seco (não usar submerso no banho)",
    ],
    ofertas: ofertasPadrao("Barbeador Eletrico Braun Series 3 300s"),
    fonteEspecificacoes: "Ficha técnica oficial Braun",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 3. BELEZA — ESCOVAS DENTAIS ELÉTRICAS (5 produtos)
  // ===========================================================================
  {
    id: "oral-b-vitality-100",
    nome: "Escova Dental Elétrica Recarregável Oral-B Vitality 100",
    marca: "Oral-B",
    modelo: "Vitality 100",
    categoriaSlug: "beleza",
    resumo:
      "Escova elétrica recarregável de entrada com movimento oscilante-rotatório 2D, temporizador de 2 minutos integrado, cabo resistente à água e compatibilidade com refis redondos padrão Oral-B.",
    idealPara:
      "Quem quer migrar da escova manual para uma escova elétrica recarregável simples e confiável.",
    especificacoes: [
      { chave: "Movimento", valor: "Oscilante-rotatório 2D" },
      { chave: "Alimentação", valor: "Bateria recarregável interna (base indutiva)" },
      { chave: "Temporizador", valor: "Timer de 2 min integrado" },
      { chave: "Refis compatíveis", valor: "Linha redonda Oral-B (exceto linha iO)" },
      { chave: "Voltagem da base", valor: "Confira 127V ou 220V conforme SKU" },
    ],
    destaquesCurtos: ["Oscilante 2D", "Recarregável", "Timer 2 min"],
    pros: [
      "Ampla disponibilidade de refis oficiais Oral-B em farmácias no Brasil",
      "Cabo emborrachado resistente à água e operação com botão único",
      "Timer de 2 minutos ajuda a cumprir o tempo recomendado de escovação",
    ],
    contras: [
      "Não possui sensor visual de pressão excessiva",
      "Verifique a voltagem da base carregadora no momento da compra",
    ],
    ofertas: ofertasPadrao("Escova Eletrica Oral-B Vitality 100 Recarregavel"),
    fonteEspecificacoes: "Ficha técnica oficial Oral-B Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "oral-b-io-series-3",
    nome: "Escova Dental Elétrica Oral-B iO Series 3 Magnética",
    marca: "Oral-B",
    modelo: "iO Series 3",
    categoriaSlug: "beleza",
    resumo:
      "Escova elétrica com tecnologia magnética iO (oscilação e microvibrações suaves), sensor de pressão inteligente com anel de luz 360° (verde/vermelho), 3 modos de limpeza e bateria de íon de lítio.",
    idealPara:
      "Quem deseja feedback visual imediato de pressão para cuidar da gengiva sem precisar de aplicativo.",
    especificacoes: [
      { chave: "Movimento", valor: "Oscilante-rotatório com microvibrações magnéticas iO" },
      { chave: "Sensor de pressão", valor: "Anel luminoso 360° (verde ideal / vermelho forte)" },
      { chave: "Modos", valor: "3 modos: Limpeza Diária, Sensível e Branqueamento" },
      { chave: "Alimentação", valor: "Bateria de íon de lítio recarregável" },
      { chave: "Refis compatíveis", valor: "Exclusivamente refis da linha Oral-B iO" },
    ],
    destaquesCurtos: ["Anel Luz 360°", "3 Modos", "Tecnologia iO"],
    pros: [
      "Anel luminoso 360° indica claramente se a pressão aplicada está ideal ou excessiva",
      "Motor magnético entrega funcionamento mais suave e silencioso que a linha básica",
      "Temporizador de 2 minutos com alerta de quadrantes integrado",
    ],
    contras: [
      "Usa exclusivamente refis da linha iO (não aceita refis redondos antigos Oral-B)",
      "Não inclui Bluetooth nem integração com aplicativo nessa versão",
    ],
    ofertas: ofertasPadrao("Escova Eletrica Oral-B iO Series 3"),
    fonteEspecificacoes: "Ficha técnica oficial Oral-B Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "oral-b-pro-2000",
    nome: "Escova Dental Elétrica Oral-B Pro 2000 com Sensor de Pressão",
    marca: "Oral-B",
    modelo: "Pro 2000",
    categoriaSlug: "beleza",
    resumo:
      "Escova elétrica intermediária com limpeza 3D (oscilação, rotação e pulsação), sensor de pressão com alerta em LED vermelho que reduz a velocidade automaticamente e 2 modos de escovação.",
    idealPara:
      "Quem quer proteção ativa da gengiva mantendo compatibilidade com os refis redondos tradicionais Oral-B.",
    especificacoes: [
      { chave: "Movimento", valor: "Oscilante-rotatório com pulsação (3D)" },
      { chave: "Sensor de pressão", valor: "Sim (LED vermelho + redução automática de rotação)" },
      { chave: "Modos", valor: "2 modos: Limpeza Diária e Cuidado Sensível" },
      { chave: "Temporizador", valor: "2 min com avisos a cada 30 s" },
      { chave: "Alimentação", valor: "Bateria recarregável interna (até 2 semanas)" },
    ],
    destaquesCurtos: ["Sensor Pressão", "2 Modos", "Limpeza 3D"],
    pros: [
      "Reduz fisicamente a pulsação e a rotação quando há força excessiva",
      "Aceita toda a linha tradicional de refis redondos Oral-B",
      "Timer com alerta a cada 30 segundos auxilia na divisão por quadrantes",
    ],
    contras: [
      "Apenas 2 modos de escovação frente a modelos mais caros",
      "Confira a voltagem correta da base de carregamento antes da compra",
    ],
    ofertas: ofertasPadrao("Escova Eletrica Oral-B Pro 2000 Sensor Pressao"),
    fonteEspecificacoes: "Ficha técnica oficial Oral-B Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "philips-sonicare-1100",
    nome: "Escova Dental Elétrica Sônica Philips Sonicare 1100 (HX3641)",
    marca: "Philips",
    modelo: "Sonicare 1100 (HX3641)",
    categoriaSlug: "beleza",
    resumo:
      "Escova elétrica de tecnologia sônica com até 31.000 movimentos por minuto, SmarTimer de 2 minutos, QuadPacer por quadrantes, função de adaptação EasyStart e carregamento via cabo USB.",
    idealPara:
      "Quem prefere vibração sônica suave e recarga USB prática em vez de cabeça redonda oscilante.",
    especificacoes: [
      { chave: "Movimento", valor: "Sônico (até 31.000 escovadelas/min)" },
      { chave: "Temporizador", valor: "SmarTimer (2 min) + QuadPacer (30 s)" },
      { chave: "Alimentação", valor: "Bateria recarregável via USB (até 14 dias)" },
      { chave: "Sensor de pressão", valor: "Não" },
      { chave: "Adaptação", valor: "Função EasyStart e refis encaixe Sonicare" },
    ],
    destaquesCurtos: ["Tecnologia Sônica", "Recarga USB", "Até 14 dias"],
    pros: [
      "Recarga por cabo USB facilita o uso em viagens sem base 127V/220V",
      "Função EasyStart aumenta a intensidade gradualmente nas primeiras semanas",
      "Cabo esguio e leve, próximo da pegada de uma escova manual",
    ],
    contras: [
      "Refis oficiais Sonicare costumam ter menor capilaridade em farmácias locais que Oral-B",
      "Não conta com sensor de pressão dedicado",
    ],
    ofertas: ofertasPadrao("Escova Eletrica Philips Sonicare 1100 HX3641"),
    fonteEspecificacoes: "Ficha técnica oficial Philips",
    atualizadoEm: DATA_V3,
  },
  {
    id: "oral-b-advance-power-aa",
    nome: "Escova Dental Elétrica a Pilhas Oral-B Advance Power (Pro-Saúde)",
    marca: "Oral-B",
    modelo: "Advance Power (Pilhas AA)",
    categoriaSlug: "beleza",
    resumo:
      "Escova elétrica portátil de entrada movida a 2 pilhas AA, com movimento oscilante-rotatório básico, cabo ergonômico resistente à água e cabeças substituíveis compatíveis com refis padrão Oral-B.",
    idealPara:
      "Primeiro teste com escova elétrica ou uso em viagens curtas sem levar carregador de tomada.",
    especificacoes: [
      { chave: "Movimento", valor: "Oscilante-rotatório básico" },
      { chave: "Alimentação", valor: "2 pilhas alcalinas AA (substituíveis)" },
      { chave: "Sensor de pressão", valor: "Não" },
      { chave: "Compatibilidade", valor: "Refis redondos padrão Oral-B" },
      { chave: "Corpo", valor: "Emborrachado resistente à água" },
    ],
    destaquesCurtos: ["2 Pilhas AA", "Sem Carregador", "Refis Oral-B"],
    pros: [
      "Dispensa tomadas e bases indutivas, ideal para nécessaire de viagem",
      "Baixo compromisso inicial para testar a adaptação ao movimento oscilante",
      "Compatível com refis redondos amplamente encontrados no Brasil",
    ],
    contras: [
      "Potência cai conforme as pilhas descarregam e gera custo contínuo de pilhas",
      "Não possui timer de 2 minutos nem sensor de pressão",
    ],
    ofertas: ofertasPadrao("Escova Eletrica Oral-B Advance Power Pilha AA"),
    fonteEspecificacoes: "Ficha técnica oficial Oral-B Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 4. SAÚDE E BEM-ESTAR — MONITORES DOMÉSTICOS (5 produtos)
  // ===========================================================================
  {
    id: "omron-hem-7142",
    nome: "Monitor de Pressão Arterial de Braço Omron HEM-7142 (Anvisa)",
    marca: "Omron",
    modelo: "HEM-7142",
    categoriaSlug: "saude-e-bem-estar",
    resumo:
      "Monitor automático de braço com tecnologia Intellisense, registro Anvisa 81952079005, detector de batimentos irregulares e movimento corporal, memória para 14 medições e compatibilidade com app Omron Connect via OCR.",
    idealPara:
      "Acompanhamento residencial diário e direto da pressão arterial com leitura clara em um botão.",
    especificacoes: [
      { chave: "Registro Anvisa", valor: "81952079005" },
      { chave: "Braçadeira", valor: "Padrão 22 a 32 cm (adulto)" },
      { chave: "Memória / Recursos", valor: "14 medições · alerta de movimento e batimento irregular" },
      { chave: "Alimentação", valor: "4 pilhas AA (adaptador CA opcional)" },
      { chave: "App", valor: "Compatível com Omron Connect (leitura OCR da tela)" },
    ],
    destaquesCurtos: ["Anvisa", "Intellisense", "14 Memórias"],
    pros: [
      "Operação simplificada com um único botão e inflação suave Intellisense",
      "Detector de movimento corporal avisa se houve interferência durante a aferição",
      "Permite registrar o histórico no app Omron Connect pela câmera do celular",
    ],
    contras: [
      "Braçadeira padrão (22–32 cm) não atende braços acima de 32 cm",
      "Não substitui diagnóstico nem acompanhamento médico presencial",
    ],
    ofertas: ofertasPadrao("Monitor Pressao Omron HEM-7142 Anvisa"),
    fonteEspecificacoes: "Ficha técnica oficial Omron Healthcare Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "omron-hem-7320",
    nome: "Monitor de Pressão Arterial Omron HEM-7320 Intelli Wrap",
    marca: "Omron",
    modelo: "HEM-7320",
    categoriaSlug: "saude-e-bem-estar",
    resumo:
      "Monitor automático avançado de braço equipado com braçadeira rígida Intelli Wrap 360° (22 a 42 cm), memória para 100 registros com data e hora, modo convidado, indicador de hipertensão matinal e adaptador CA incluso.",
    idealPara:
      "Famílias e usuários que buscam braçadeira de encaixe fácil e ampla faixa de circunferência (22–42 cm).",
    especificacoes: [
      { chave: "Braçadeira", valor: "Intelli Wrap 22 a 42 cm (encaixe 360°)" },
      { chave: "Memória", valor: "Até 100 leituras com data/hora + modo convidado" },
      { chave: "Recursos", valor: "Média das últimas leituras, indicador matinal e arritmia" },
      { chave: "Alimentação", valor: "4 pilhas AA e adaptador CA bivolt (conforme kit)" },
      { chave: "Conformidade", valor: "Linha hospitalar/residencial Omron regularizada na Anvisa" },
    ],
    destaquesCurtos: ["Intelli Wrap 22–42", "100 Memórias", "Guia Encaixe"],
    pros: [
      "Braçadeira rígida Intelli Wrap reduz erros de posicionamento no braço",
      "Cobre grande faixa de tamanhos (22 a 42 cm) em um único acessório",
      "100 memórias com data e hora facilitam levar histórico organizado ao médico",
    ],
    contras: [
      "Ocupa um pouco mais de espaço na gaveta pela braçadeira pré-moldada",
      "Não dispensa orientação clínica na interpretação dos valores",
    ],
    ofertas: ofertasPadrao("Monitor Pressao Omron HEM-7320 Intelli Wrap"),
    fonteEspecificacoes: "Ficha técnica oficial Omron Healthcare Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "g-tech-la800",
    nome: "Monitor de Pressão Arterial de Braço G-Tech LA800 Smart Inflate",
    marca: "G-Tech",
    modelo: "LA800",
    categoriaSlug: "saude-e-bem-estar",
    resumo:
      "Aparelho de pressão digital de braço com registro Anvisa 80275319017, tecnologia Smart Inflate que mede durante a inflação, braçadeira universal (23 a 43 cm), 240 memórias e alimentação por pilhas AAA ou USB.",
    idealPara:
      "Casais ou famílias que precisam de memória dividida para múltiplos usuários e braçadeira universal.",
    especificacoes: [
      { chave: "Registro Anvisa", valor: "80275319017" },
      { chave: "Braçadeira", valor: "Universal 23 a 43 cm" },
      { chave: "Memória", valor: "240 registros (zonas de usuário com data/hora)" },
      { chave: "Tecnologia", valor: "Smart Inflate · alerta de arritmia e movimento" },
      { chave: "Alimentação", valor: "Pilhas AAA ou cabo USB (conforme kit)" },
    ],
    destaquesCurtos: ["Anvisa", "240 Memórias", "23 a 43 cm"],
    pros: [
      "Medição durante a inflação (Smart Inflate) reduz o tempo de aperto no braço",
      "Braçadeira universal de 23 a 43 cm atende diferentes perfis na mesma casa",
      "Memória ampla de 240 registros com suporte a mais de um usuário",
    ],
    contras: [
      "Confirme se o cabo/adaptador USB acompanha a embalagem do vendedor escolhido",
      "Aferições residenciais são apoio de acompanhamento — consulte um médico",
    ],
    ofertas: ofertasPadrao("Monitor Pressao Digital G-Tech LA800 Anvisa"),
    fonteEspecificacoes: "Ficha técnica oficial G-Tech / Accumed Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "g-tech-nebcom-v",
    nome: "Inalador e Nebulizador Compressor G-Tech Nebcom V (Anvisa)",
    marca: "G-Tech",
    modelo: "Nebcom V",
    categoriaSlug: "saude-e-bem-estar",
    resumo:
      "Inalador e nebulizador doméstico por compressão de ar com registro Anvisa 80275310055, tecnologia Super Flow (partículas ~3 µm), operação bivolt e máscaras anatômicas adulto e infantil.",
    idealPara:
      "Inalações domésticas para adultos e crianças com kit completo pronto para uso e suporte nacional.",
    especificacoes: [
      { chave: "Registro Anvisa", valor: "80275310055" },
      { chave: "Tecnologia", valor: "Compressor Super Flow (MMAD aprox. 3 µm)" },
      { chave: "Voltagem", valor: "Bivolt" },
      { chave: "Acessórios", valor: "Máscaras adulto e infantil, tubo, câmara e filtros" },
      { chave: "Indicação", valor: "Inalação/nebulização conforme prescrição médica" },
    ],
    destaquesCurtos: ["Anvisa", "Super Flow", "Bivolt"],
    pros: [
      "Acompanha máscaras adulto e infantil na mesma caixa",
      "Tecnologia Super Flow busca reduzir o resíduo de medicamento no copinho",
      "Operação bivolt e ampla rede de peças de reposição no Brasil",
    ],
    contras: [
      "Inaladores de compressor emitem ruído mecânico contínuo durante a sessão",
      "Utilize apenas medicamentos e doses prescritos por profissional de saúde",
    ],
    ofertas: ofertasPadrao("Inalador Nebulizador G-Tech Nebcom V Bivolt"),
    fonteEspecificacoes: "Ficha técnica oficial G-Tech / Accumed Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "omron-ne-c803",
    nome: "Inalador e Nebulizador Compressor Omron NE-C803 Elite Silencioso",
    marca: "Omron",
    modelo: "NE-C803",
    categoriaSlug: "saude-e-bem-estar",
    resumo:
      "Inalador compressor ultracompacto (~180 g) e de baixo ruído (abaixo de 45 dB) com tecnologia D.A.T. de atomização direta, adaptador bivolt (100–240V) e regularização na Anvisa.",
    idealPara:
      "Quem busca inalador leve, compacto para guardar/viajar e mais silencioso que compressores tradicionais.",
    especificacoes: [
      { chave: "Registro Anvisa", valor: "81952070013 (linha Omron Brasil)" },
      { chave: "Ruído / Peso", valor: "Abaixo de 45 dB · aprox. 180 g" },
      { chave: "Tecnologia", valor: "D.A.T. (Direct Atomization Technology)" },
      { chave: "Alimentação", valor: "Adaptador CA bivolt (100–240V)" },
      { chave: "Faixa etária", valor: "Adulto e infantil (consulte manual/pediatra)" },
    ],
    destaquesCurtos: ["Abaixo de 45 dB", "180 g Compacto", "Bivolt"],
    pros: [
      "Baixo nível de ruído facilita o uso em ambientes silenciosos e com crianças",
      "Peso de cerca de 180 g permite transportar facilmente em viagens",
      "Tecnologia D.A.T. favorece atomização eficiente com menor desperdício",
    ],
    contras: [
      "Taxa de nebulização pode ser moderada frente a compressores de clínica",
      "Higienize câmara e máscaras rigorosamente após cada uso conforme manual",
    ],
    ofertas: ofertasPadrao("Inalador Compressor Omron NE-C803 Bivolt"),
    fonteEspecificacoes: "Ficha técnica oficial Omron Healthcare Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 5. SAÚDE E BEM-ESTAR — BALANÇAS BIOIMPEDÂNCIA (5 produtos)
  // ===========================================================================
  {
    id: "xiaomi-body-composition-scale-s400",
    nome: "Balança de Bioimpedância Dupla Frequência Xiaomi Scale S400",
    marca: "Xiaomi",
    modelo: "Body Composition Scale S400",
    categoriaSlug: "saude-e-bem-estar",
    resumo:
      "Balança inteligente com bioimpedância de dupla frequência (50 kHz / 250 kHz), Bluetooth 5.0 integrado ao app Xiaomi Home, estimativa de 25 métricas corporais e suporte até 150 kg.",
    idealPara:
      "Quem busca atualização tecnológica frente à Mi Scale 2 com leitura de dupla frequência no app.",
    especificacoes: [
      { chave: "Capacidade", valor: "Até 150 kg (graduação 0,1 kg)" },
      { chave: "Tecnologia", valor: "Bioimpedância dupla frequência (50/250 kHz)" },
      { chave: "Conectividade", valor: "Bluetooth 5.0 (app Xiaomi Home)" },
      { chave: "Métricas", valor: "Estimativa de 25 indicadores incluindo FC em pé" },
      { chave: "Alimentação", valor: "3 pilhas AAA" },
    ],
    destaquesCurtos: ["Dupla Frequência", "Até 150 kg", "Xiaomi Home"],
    pros: [
      "Bioimpedância de dupla frequência amplia o nível de detalhamento estimado no app",
      "Inclui medição de frequência cardíaca estática diretamente na plataforma",
      "Integração direta com o ecossistema Xiaomi Home",
    ],
    contras: [
      "Estimativas residenciais não substituem avaliação clínica (ex.: DEXA)",
      "Contraindicada para portadores de marca-passo ou implantes eletrônicos",
    ],
    ofertas: ofertasPadrao("Balanca Xiaomi Body Composition Scale S400"),
    fonteEspecificacoes: "Ficha técnica oficial Xiaomi Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "withings-body-smart",
    nome: "Balança Inteligente Wi-Fi Withings Body Smart (200 kg)",
    marca: "Withings",
    modelo: "Body Smart",
    categoriaSlug: "saude-e-bem-estar",
    resumo:
      "Balança premium com Wi-Fi e Bluetooth, capacidade até 200 kg (precisão 50 g), bioimpedância multifrequência, visor colorido, frequência cardíaca em pé e sincronização automática no app Withings.",
    idealPara:
      "Usuários exigentes que preferem sincronização automática via Wi-Fi sem abrir o app na hora da pesagem.",
    especificacoes: [
      { chave: "Capacidade", valor: "Até 200 kg (precisão 50 g)" },
      { chave: "Conectividade", valor: "Wi-Fi + Bluetooth (app Withings)" },
      { chave: "Tecnologia", valor: "Bioimpedância multifrequência (BIA)" },
      { chave: "Métricas", valor: "Peso, gordura, músculo, osso, água, visceral e FC" },
      { chave: "Alimentação", valor: "4 pilhas AAA" },
    ],
    destaquesCurtos: ["Wi-Fi + BT", "Até 200 kg", "Precisão 50 g"],
    pros: [
      "Conexão Wi-Fi envia os dados à nuvem automaticamente sem celular por perto",
      "Suporta até 200 kg com sensibilidade de 50 g",
      "Visor colorido de alto contraste com boa leitura em ambientes claros ou escuros",
    ],
    contras: [
      "Disponibilidade no Brasil costuma depender de importadores oficiais/marketplaces",
      "Contraindicada para portadores de marca-passo",
    ],
    ofertas: ofertasPadrao("Balanca Inteligente Withings Body Smart Wi-Fi"),
    fonteEspecificacoes: "Ficha técnica oficial Withings",
    atualizadoEm: DATA_V3,
  },
  {
    id: "omron-hbf-514c",
    nome: "Balança de Bioimpedância Corpo Inteiro Omron HBF-514C",
    marca: "Omron",
    modelo: "HBF-514C",
    categoriaSlug: "saude-e-bem-estar",
    resumo:
      "Monitor de composição corporal tetrapolar da linha médica Omron com sensores nos pés e na barra de mãos retrátil, 7 indicadores corporais, suporte até 150 kg e operação independente de celular.",
    idealPara:
      "Quem prefere bioimpedância tetrapolar (mãos + pés) de marca médica sem depender de aplicativo.",
    especificacoes: [
      { chave: "Capacidade", valor: "Até 150 kg (graduação 0,1 kg)" },
      { chave: "Tecnologia", valor: "Bioimpedância tetrapolar (pés e mãos)" },
      { chave: "Conectividade", valor: "Não (visor retrátil acoplado à barra)" },
      { chave: "Métricas", valor: "7 índices: peso, gordura, IMC, músculo, visceral, TMB e idade" },
      { chave: "Alimentação", valor: "4 pilhas AA" },
    ],
    destaquesCurtos: ["Tetrapolar", "Visor na Mão", "Até 150 kg"],
    pros: [
      "Eletrodos nas mãos e pés ampliam a leitura em relação a balanças só de plataforma",
      "Funciona de forma autônoma sem Bluetooth, conta ou assinatura de aplicativo",
      "Assistência oficial Omron Healthcare no Brasil",
    ],
    contras: [
      "Não envia histórico automaticamente para o smartphone",
      "Contraindicada para portadores de marca-passo",
    ],
    ofertas: ofertasPadrao("Balanca Bioimpedancia Omron HBF-514C"),
    fonteEspecificacoes: "Ficha técnica oficial Omron Healthcare Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "g-tech-glass-pro",
    nome: "Balança Digital de Bioimpedância G-Tech Glass PRO",
    marca: "G-Tech",
    modelo: "Glass PRO",
    categoriaSlug: "saude-e-bem-estar",
    resumo:
      "Balança digital de plataforma em vidro temperado com estimativa de composição corporal sem aplicativo, memória interna para até 12 perfis, capacidade de 150 kg e alimentação por 3 pilhas AAA.",
    idealPara:
      "Quem quer acompanhar gordura corporal, água e massa muscular diretamente no visor sem parear celular.",
    especificacoes: [
      { chave: "Capacidade", valor: "Até 150 kg (graduação 0,1 kg · verifique lote)" },
      { chave: "Conectividade", valor: "Não (até 12 memórias internas na balança)" },
      { chave: "Métricas", valor: "Peso, gordura, água, massa muscular, óssea e kcal" },
      { chave: "Alimentação", valor: "3 pilhas AAA" },
    ],
    destaquesCurtos: ["Sem App", "12 Perfis", "Até 150 kg"],
    pros: [
      "Operação offline direta no visor para quem prefere não instalar apps",
      "Memória interna para múltiplos usuários da residência",
      "Suporte e marca consolidada em saúde doméstica no Brasil",
    ],
    contras: [
      "Não gera gráficos automáticos de evolução no celular",
      "Contraindicada para portadores de marca-passo",
    ],
    ofertas: ofertasPadrao("Balanca Bioimpedancia G-Tech Glass PRO"),
    fonteEspecificacoes: "Ficha técnica oficial G-Tech / Accumed Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "multilaser-saude-hc060",
    nome: "Balança de Bioimpedância 8 Sensores Multi Saúde BioHealth Pro HC060",
    marca: "Multi (Multilaser)",
    modelo: "HC060 BioHealth Pro",
    categoriaSlug: "saude-e-bem-estar",
    resumo:
      "Balança de bioimpedância com 8 eletrodos (4 na base e 4 na barra de mãos com cabo), capacidade ampliada até 180 kg, Bluetooth integrado ao app Fitdays e visor LED retroiluminado.",
    idealPara:
      "Quem busca leitura segmentada (tronco e membros) com aplicativo e suporte até 180 kg.",
    especificacoes: [
      { chave: "Capacidade", valor: "6 kg a 180 kg" },
      { chave: "Sensores", valor: "8 eletrodos (4 plataforma + 4 barra de mãos)" },
      { chave: "Conectividade", valor: "Bluetooth (app Fitdays · Android/iOS)" },
      { chave: "Métricas", valor: "13+ índices corporais incluindo gordura visceral e TMB" },
      { chave: "Alimentação", valor: "4 pilhas AAA" },
    ],
    destaquesCurtos: ["8 Sensores", "Até 180 kg", "Bluetooth"],
    pros: [
      "Combina 8 sensores (mãos e pés) com sincronização Bluetooth no celular",
      "Capacidade de 180 kg superior à média das balanças de 150 kg",
      "Inclui modo bebê e visor em LED de fácil leitura",
    ],
    contras: [
      "Fio retrátil da barra exige cuidado ao manusear e guardar",
      "Contraindicada para portadores de marca-passo; não substitui avaliação médica",
    ],
    ofertas: ofertasPadrao("Balanca Bioimpedancia Multi Saude HC060 8 Sensores"),
    fonteEspecificacoes: "Ficha técnica oficial Multi / Multilaser Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 6. SAÚDE E BEM-ESTAR — CUIDADOS PORTÁTEIS (5 produtos)
  // ===========================================================================
  {
    id: "bioland-oximetro-at101c",
    nome: "Oxímetro de Pulso Digital Bioland AT101C OLED (Anvisa/Inmetro)",
    marca: "Bioland",
    modelo: "AT101C",
    categoriaSlug: "saude-e-bem-estar",
    resumo:
      "Oxímetro de dedo compacto com registro Anvisa 10410130042 e aprovação Inmetro, visor OLED colorido rotacional com curva pletismográfica, leitura de SpO2 e BPM e uso com apenas 1 pilha AAA.",
    idealPara:
      "Farmacinha doméstica que busca oxímetro certificado Anvisa/Inmetro com tela OLED fácil de ler.",
    especificacoes: [
      { chave: "Registro Anvisa", valor: "10410130042 (com selo Inmetro)" },
      { chave: "Visor", valor: "OLED colorido rotacional com curva pletismográfica" },
      { chave: "Faixa", valor: "SpO2 0–100% · BPM 30–250 (dedos 0,8 a 2,3 cm)" },
      { chave: "Alimentação", valor: "1 pilha AAA (aprox. 18 h de uso)" },
    ],
    destaquesCurtos: ["Anvisa + Inmetro", "OLED Rotacional", "1 Pilha AAA"],
    pros: [
      "Dupla certificação Anvisa e Inmetro garante conformidade regulatória nacional",
      "Tela rotacional facilita a leitura tanto para quem mede quanto para um cuidador",
      "Baixo consumo operando com apenas uma pilha AAA e desligamento automático",
    ],
    contras: [
      "Esmalte escuro, unhas postiças ou mãos muito frias podem afetar a leitura óptica",
      "Ferramenta de triagem doméstica — procure médico diante de sintomas",
    ],
    ofertas: ofertasPadrao("Oximetro Pulso Digital Bioland AT101C Anvisa"),
    fonteEspecificacoes: "Ficha técnica oficial Bioland Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "dellamed-oximetro-md300cf3",
    nome: "Oxímetro de Pulso Digital com Alarme Dellamed MD300CF3 (Anvisa)",
    marca: "Dellamed",
    modelo: "MD300CF3",
    categoriaSlug: "saude-e-bem-estar",
    resumo:
      "Oxímetro de dedo com registro Anvisa e certificação Inmetro equipado com visor OLED de alto contraste e alarme visual/sonoro configurável para faixas alteradas de SpO2 e frequência cardíaca.",
    idealPara:
      "Cuidadores e acompanhamento doméstico frequente que valorizam alarme configurável no aparelho.",
    especificacoes: [
      { chave: "Certificação", valor: "Registro Anvisa e certificação Inmetro" },
      { chave: "Visor", valor: "OLED de alta visibilidade com leitura SpO2 e BPM" },
      { chave: "Diferencial", valor: "Alarme visual e sonoro configurável" },
      { chave: "Uso", valor: "Portátil a pilhas com desligamento automático" },
    ],
    destaquesCurtos: ["Anvisa + Inmetro", "Alarme Config.", "Visor OLED"],
    pros: [
      "Alarme sonoro e visual alerta rapidamente se a leitura sair da faixa definida",
      "Certificação oficial Anvisa e Inmetro para maior segurança metrológica",
      "Suporte e distribuição nacional da marca Dellamed",
    ],
    contras: [
      "Confirme com o médico os limites adequados antes de configurar alarmes",
      "Não substitui monitor multiparamétrico hospitalar em uso contínuo",
    ],
    ofertas: ofertasPadrao("Oximetro Pulso Dellamed MD300CF3 Alarme Anvisa"),
    fonteEspecificacoes: "Ficha técnica oficial Dellamed Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "dellamed-termometro-kf-hw-005",
    nome: "Termômetro Infravermelho 3 em 1 Dellamed KF-HW-005 (Anvisa)",
    marca: "Dellamed",
    modelo: "KF-HW-005",
    categoriaSlug: "saude-e-bem-estar",
    resumo:
      "Termômetro infravermelho digital sem contato com registro Anvisa e certificação Inmetro, resposta em 1 segundo, 50 memórias, visor LCD retroiluminado com 3 cores de alerta e medição corporal/objetos/líquidos.",
    idealPara:
      "Famílias com crianças pequenas que precisam medir temperatura sem acordar o bebê ou em líquidos.",
    especificacoes: [
      { chave: "Certificação", valor: "Registro Anvisa e certificação Inmetro" },
      { chave: "Tempo de leitura", valor: "Aprox. 1 segundo (sem contato)" },
      { chave: "Modos", valor: "Corporal (testa), objetos e líquidos" },
      { chave: "Memória / Alerta", valor: "50 memórias · visor LCD 3 cores (verde/amarelo/vermelho)" },
      { chave: "Alimentação", valor: "Pilhas AAA com desligamento automático" },
    ],
    destaquesCurtos: ["Anvisa + Inmetro", "Leitura 1 s", "50 Memórias"],
    pros: [
      "Medição sem contato em 1 segundo evita desconforto e facilita uso infantil",
      "Visor colorido de 3 faixas torna imediata a leitura mesmo à noite",
      "Guarda até 50 registros para acompanhar a evolução ao longo do dia",
    ],
    contras: [
      "Siga exatamente a distância recomendada no manual para evitar desvios",
      "Em caso de febre persistente, procure avaliação médica presencial",
    ],
    ofertas: ofertasPadrao("Termometro Infravermelho Dellamed KF-HW-005 Anvisa"),
    fonteEspecificacoes: "Ficha técnica oficial Dellamed Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "relaxmedic-mini-deep-therapy",
    nome: "Pistola Massageadora Percussiva Relaxmedic Mini Deep Therapy",
    marca: "Relaxmedic",
    modelo: "RM-MP0113A",
    categoriaSlug: "saude-e-bem-estar",
    resumo:
      "Pistola massageadora compacta sem fio para liberação miofascial e relaxamento muscular, com 3 velocidades (até 3.200 rpm), amplitude de 7 mm, 4 ponteiras intercambiáveis, desligamento em 10 min e maleta.",
    idealPara:
      "Alívio pontual de tensão muscular pós-treino ou após longas horas no computador em formato compacto.",
    especificacoes: [
      { chave: "Velocidades", valor: "3 níveis (até 3.200 rpm)" },
      { chave: "Amplitude", valor: "7 mm de profundidade percussiva" },
      { chave: "Acessórios", valor: "4 ponteiras (1 metálica + 3 silicone) e maleta" },
      { chave: "Bateria / Segurança", valor: "USB recarregável (~1 h) · timer 10 min" },
    ],
    destaquesCurtos: ["Até 3.200 rpm", "4 Ponteiras", "Compacta + Case"],
    pros: [
      "Tamanho compacto e maleta inclusa facilitam levar na mochila de treino",
      "Ponteiras de silicone e metálica variam a sensação conforme o grupo muscular",
      "Desligamento automático após 10 minutos evita superaquecimento e uso excessivo",
    ],
    contras: [
      "Eletroportátil de bem-estar (não é equipamento médico nem possui registro Anvisa)",
      "Autonomia média de 1 hora exige recargas mais frequentes em uso compartilhado",
    ],
    ofertas: ofertasPadrao("Pistola Massageadora Relaxmedic Mini Deep Therapy"),
    fonteEspecificacoes: "Ficha técnica oficial Relaxmedic Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "acte-sports-massage-gun-r45",
    nome: "Pistola Massageadora Portátil Acte Sports Massage Gun Slim R45",
    marca: "Acte Sports",
    modelo: "R45-P",
    categoriaSlug: "saude-e-bem-estar",
    resumo:
      "Pistola de massagem percussiva portátil em ABS e silicone com 4 velocidades (1.500 a 2.800 rpm), amplitude de 7 mm, 4 ponteiras intercambiáveis, bateria de 1.500 mAh com recarga USB-C e peso próximo de 500–600 g.",
    idealPara:
      "Rotinas de recuperação pós-treino em casa ou academia com carregamento moderno via USB-C.",
    especificacoes: [
      { chave: "Velocidades", valor: "4 níveis LED (1.500 a 2.800 rpm)" },
      { chave: "Amplitude", valor: "7 mm · corpo em ABS/PP e silicone" },
      { chave: "Bateria", valor: "1.500 mAh · recarga USB-C (aprox. 2 h contínuas)" },
      { chave: "Acessórios / Peso", valor: "4 ponteiras intercambiáveis · aprox. 500–600 g" },
    ],
    destaquesCurtos: ["4 Velocidades", "USB-C 1500 mAh", "4 Ponteiras"],
    pros: [
      "Carregamento USB-C dispensa fontes proprietárias na mochila",
      "4 ponteiras específicas (esférica, plana, ponto-gatilho e em U)",
      "Autonomia de até 2 horas contínuas em intensidade moderada",
    ],
    contras: [
      "Equipamento de bem-estar esportivo (não substitui fisioterapia clínica)",
      "Evite aplicar diretamente sobre ossos, articulações ou lesões inflamadas",
    ],
    ofertas: ofertasPadrao("Pistola Massageadora Acte Sports Slim R45"),
    fonteEspecificacoes: "Ficha técnica oficial Acte Sports Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 7. MODA ESPORTIVA — ROUPAS ESPORTIVAS (5 produtos)
  // ===========================================================================
  {
    id: "under-armour-tech-2-0",
    nome: "Camiseta Esportiva Under Armour Tech 2.0 Manga Curta",
    marca: "Under Armour",
    modelo: "Tech 2.0 Short Sleeve",
    categoriaSlug: "moda-esportiva",
    resumo:
      "Camiseta de treino em 100% poliéster UA Tech de toque macio, modelagem solta, absorção rápida de suor e tratamento antiodor para academia, corrida e uso esportivo cotidiano.",
    idealPara:
      "Treinos de academia e cardio de quem prefere tecido sintético leve com toque suave e caimento solto.",
    especificacoes: [
      { chave: "Composição", valor: "100% poliéster (malha UA Tech)" },
      { chave: "Secagem / Suor", valor: "Secagem rápida com transporte de umidade" },
      { chave: "Modelagem", valor: "Solta (Loose) com bainha moldada" },
      { chave: "Tecnologia extra", valor: "Tratamento antiodor" },
    ],
    destaquesCurtos: ["UA Tech 100% Pol.", "Secagem Rápida", "Antiodor"],
    pros: [
      "Toque mais macio que poliésteres esportivos tradicionais de entrada",
      "Excelente dispersão de suor e secagem rápida entre lavagens",
      "Modelagem solta favorece mobilidade em musculação e funcional",
    ],
    contras: [
      "Não declara certificação específica de proteção solar UV50+",
      "Cuidado com peças falsificadas em ofertas muito fora do padrão oficial",
    ],
    ofertas: ofertasPadrao("Camiseta Under Armour Tech 2.0 Original"),
    fonteEspecificacoes: "Ficha técnica oficial Under Armour Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "mizuno-run-spark-camiseta",
    nome: "Camiseta de Corrida Mizuno Run Spark Poliéster Dry",
    marca: "Mizuno",
    modelo: "Run Spark",
    categoriaSlug: "moda-esportiva",
    resumo:
      "Camiseta esportiva leve em 100% poliéster com foco em gerenciamento de umidade e secagem rápida, modelagem regular para treinos de corrida, caminhada e academia.",
    idealPara:
      "Corredores iniciantes e uso diário em treinos ao ar livre ou esteira sem peças pesadas.",
    especificacoes: [
      { chave: "Composição", valor: "100% poliéster leve" },
      { chave: "Secagem", valor: "Tecnologia de gerenciamento de umidade / secagem rápida" },
      { chave: "Modelagem", valor: "Regular esportiva" },
      { chave: "Indicação", valor: "Corrida, caminhada e treino diário" },
    ],
    destaquesCurtos: ["100% Poliéster", "Secagem Rápida", "Leveza"],
    pros: [
      "Tecido leve evita sensação de encharcamento durante corridas moderadas",
      "Secagem rápida facilita o ciclo de uso semanal em múltiplos treinos",
      "Corte regular atende diferentes biotipos com conforto",
    ],
    contras: [
      "Não conta com declaração oficial de proteção UV50+ em todas as versões",
      "Evite amaciante na lavagem para preservar a respirabilidade do poliéster",
    ],
    ofertas: ofertasPadrao("Camiseta Mizuno Run Spark Corrida"),
    fonteEspecificacoes: "Ficha técnica oficial Mizuno Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "puma-essentials-tee-cotton",
    nome: "Camiseta Casual Esportiva Puma Essentials Tee Logo Algodão",
    marca: "Puma",
    modelo: "Essentials Tee",
    categoriaSlug: "moda-esportiva",
    resumo:
      "Camiseta clássica de malha jersey em algodão (ou algodão/poliéster nas cores mescla), modelagem regular confortável para rotina urbana, caminhadas leves e pós-treino.",
    idealPara:
      "Quem busca visual esportivo limpo para o dia a dia e conforto natural do algodão.",
    especificacoes: [
      { chave: "Composição", valor: "100% algodão (ou 80% algodão / 20% poliéster em mesclas)" },
      { chave: "Tecido", valor: "Malha jersey simples respirável" },
      { chave: "Modelagem", valor: "Regular casual" },
      { chave: "Indicação", valor: "Uso casual diário e atividades leves" },
    ],
    destaquesCurtos: ["Malha Algodão", "Corte Regular", "Uso Casual"],
    pros: [
      "Toque natural do algodão traz ótimo conforto térmico em ambientes urbanos",
      "Visual minimalista fácil de combinar com jeans, bermuda ou tênis casual",
      "Boa disponibilidade de cores e numerações oficiais no Brasil",
    ],
    contras: [
      "Não é indicada para corrida intensa por reter mais umidade que poliéster/poliamida",
      "Não possui proteção solar UV50+ declarada",
    ],
    ofertas: ofertasPadrao("Camiseta Puma Essentials Tee Original"),
    fonteEspecificacoes: "Ficha técnica oficial Puma Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "live-run-uv50-camiseta",
    nome: "Camiseta Técnica de Corrida Live! Run Poliamida UV50+",
    marca: "Live!",
    modelo: "Linha Run UV50+",
    categoriaSlug: "moda-esportiva",
    resumo:
      "Camiseta esportiva de marca brasileira confeccionada em poliamida com elastano, toque gelado, alta respirabilidade, secagem rápida e proteção solar UV50+ incorporada ao fio para treinos sob o sol.",
    idealPara:
      "Corridas de rua, caminhadas e treinos externos ao ar livre que exigem poliamida leve e UV50+.",
    especificacoes: [
      { chave: "Composição", valor: "Poliamida com elastano (toque gelado)" },
      { chave: "Proteção solar", valor: "UV50+ incorporada ao tecido" },
      { chave: "Secagem", valor: "Secagem rápida e alta respirabilidade" },
      { chave: "Indicação", valor: "Corrida de rua e treinos externos" },
    ],
    destaquesCurtos: ["Poliamida + Elastano", "UV50+", "Secagem Rápida"],
    pros: [
      "Proteção UV50+ auxilia na proteção das áreas cobertas durante corridas sob sol",
      "Poliamida entrega toque mais fresco e macio que poliésteres básicos",
      "Marca nacional com ampla rede de atendimento e trocas no Brasil",
    ],
    contras: [
      "Não substitui protetor solar nas áreas expostas (rosto, pescoço e braços)",
      "Requer lavagem suave para preservar o caimento e a durabilidade do fio",
    ],
    ofertas: ofertasPadrao("Camiseta Live Run Poliamida UV50+"),
    fonteEspecificacoes: "Ficha técnica oficial Live! Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "hering-sports-easy-dry",
    nome: "Camiseta Esportiva Hering Sports Easy Dry Poliamida",
    marca: "Hering Sports",
    modelo: "Easy Dry",
    categoriaSlug: "moda-esportiva",
    resumo:
      "Camiseta básica de treino da linha Hering Sports em malha leve Easy Dry (poliamida nas versões premium da linha) com toque fresco, respirabilidade e secagem rápida para academia e caminhadas.",
    idealPara:
      "Quem procura peça nacional versátil e leve para revezar nos treinos da semana.",
    especificacoes: [
      { chave: "Composição", valor: "Poliamida (conforme SKU da linha Easy Dry)" },
      { chave: "Secagem", valor: "Tecnologia Easy Dry de secagem rápida" },
      { chave: "Modelagem", valor: "Regular básica sem excesso de estampas" },
      { chave: "Indicação", valor: "Academia, caminhada e rotina esportiva leve" },
    ],
    destaquesCurtos: ["Easy Dry", "Toque Fresco", "Marca Nacional"],
    pros: [
      "Visual discreto sem logos grandes permite uso tanto no treino quanto casualmente",
      "Boa respirabilidade e secagem rápida para dias quentes",
      "Facilidade de troca e numeração padrão brasileira",
    ],
    contras: [
      "Confirme a etiqueta de composição (poliéster vs. poliamida) antes de comprar",
      "Não inclui proteção UV50+ em todas as referências da linha",
    ],
    ofertas: ofertasPadrao("Camiseta Hering Sports Easy Dry Poliamida"),
    fonteEspecificacoes: "Ficha técnica oficial Hering Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 8. MODA ESPORTIVA — TÊNIS CASUAIS (5 produtos)
  // ===========================================================================
  {
    id: "adidas-stan-smith",
    nome: "Tênis Casual Unissex Adidas Stan Smith Clássico",
    marca: "Adidas",
    modelo: "Stan Smith",
    categoriaSlug: "moda-esportiva",
    resumo:
      "Ícone minimalista da Adidas com perfil limpo, cabedal sintético de fácil limpeza (com conteúdo reciclado nas edições atuais), três listras perfuradas laterais e solado cupsole em borracha.",
    idealPara:
      "Visual urbano atemporal que transita entre escritório casual, passeios e produções minimalistas.",
    especificacoes: [
      { chave: "Cabedal", valor: "Material sintético liso de fácil limpeza" },
      { chave: "Solado", valor: "Borracha cupsole costurada" },
      { chave: "Fechamento / Perfil", valor: "Cadarço · unissex de cano baixo" },
      { chave: "Estilo", valor: "Minimalista com 3 listras perfuradas" },
    ],
    destaquesCurtos: ["Cupsole Borracha", "Fácil Limpeza", "Unissex"],
    pros: [
      "Visual extremamente versátil combina com calça social leve, sarja ou jeans",
      "Cabedal liso facilita a limpeza cotidiana com pano úmido",
      "Construção clássica em borracha cupsole de boa durabilidade urbana",
    ],
    contras: [
      "Amortecimento mais firme que tênis esportivos de corrida em caminhadas longas",
      "Verifique a tabela em centímetros antes de escolher o número",
    ],
    ofertas: ofertasPadrao("Tenis Adidas Stan Smith Original"),
    fonteEspecificacoes: "Ficha técnica oficial Adidas Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "puma-suede-classic",
    nome: "Tênis Casual Unissex Puma Suede Classic",
    marca: "Puma",
    modelo: "Suede Classic",
    categoriaSlug: "moda-esportiva",
    resumo:
      "Clássico do streetwear lançado em 1968 com cabedal em camurça macia, faixa lateral Formstrip contrastante, forro acolchoado no colarinho e solado de borracha cupsole texturizado.",
    idealPara:
      "Quem busca visual retrô marcante em camurça para uso urbano e produções casuais.",
    especificacoes: [
      { chave: "Cabedal", valor: "Camurça macia (lona/camurça no padrão casual)" },
      { chave: "Solado", valor: "Borracha cupsole com frisos antiderrapantes" },
      { chave: "Fechamento / Perfil", valor: "Cadarço · unissex" },
      { chave: "Detalhes", valor: "Faixa lateral Formstrip e logo metalizado" },
    ],
    destaquesCurtos: ["Cabedal Camurça", "Cupsole Borracha", "Clássico 1968"],
    pros: [
      "Estética retrô icônica com ótimo acabamento visual",
      "Colarinho acolchoado aumenta o conforto no tornozelo",
      "Solado plano em borracha entrega boa estabilidade para uso diário",
    ],
    contras: [
      "Camurça exige mais cuidado com chuva e produtos de limpeza adequados",
      "Menos indicado para caminhadas muito longas ou academia de corrida",
    ],
    ofertas: ofertasPadrao("Tenis Puma Suede Classic Original"),
    fonteEspecificacoes: "Ficha técnica oficial Puma Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "new-balance-574",
    nome: "Tênis Casual Unissex New Balance 574 Core",
    marca: "New Balance",
    modelo: "574 Core",
    categoriaSlug: "moda-esportiva",
    resumo:
      "Silhueta híbrida urbana inspirada nos modelos de corrida dos anos 80, combinando cabedal em camurça e mesh respirável, entressola com tecnologia ENCAP (EVA + borda PU) e solado de borracha.",
    idealPara:
      "Quem caminha mais durante o dia e quer visual casual clássico com amortecimento superior a solados retos.",
    especificacoes: [
      { chave: "Cabedal", valor: "Camurça e mesh respirável (lona/camurça)" },
      { chave: "Entressola", valor: "Tecnologia ENCAP (núcleo EVA + aro de suporte PU)" },
      { chave: "Solado", valor: "Borracha tratorada leve (cupsole)" },
      { chave: "Perfil", valor: "Unissex casual / lifestyle" },
    ],
    destaquesCurtos: ["Entressola ENCAP", "Camurça + Mesh", "Unissex"],
    pros: [
      "Entressola ENCAP entrega mais maciez e suporte ao calcanhar que tênis vulcanizados planos",
      "Painéis em mesh melhoram a ventilação dos pés no uso prolongado",
      "Design atemporal fácil de usar no trabalho casual e em viagens urbanas",
    ],
    contras: [
      "Partes em camurça pedem cuidado em dias de chuva intensa",
      "Forma costuma variar levemente: confira a medida em centímetros",
    ],
    ofertas: ofertasPadrao("Tenis New Balance 574 Core Original"),
    fonteEspecificacoes: "Ficha técnica oficial New Balance Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "converse-chuck-taylor-all-star",
    nome: "Tênis Casual Unissex Converse Chuck Taylor All Star Cano Baixo",
    marca: "Converse",
    modelo: "Chuck Taylor All Star OX",
    categoriaSlug: "moda-esportiva",
    resumo:
      "Tênis clássico em lona de algodão resistente com biqueira protetora em borracha, ilhoses laterais para ventilação e solado vulcanizado de borracha com padrão diamante.",
    idealPara:
      "Uso casual urbano versátil, festivais e treinos de musculação com base reta estável.",
    especificacoes: [
      { chave: "Cabedal", valor: "Lona de algodão (tecido respirável)" },
      { chave: "Solado", valor: "Borracha vulcanizada" },
      { chave: "Biqueira", valor: "Borracha reforçada clássica" },
      { chave: "Perfil", valor: "Unissex · cano baixo (OX)" },
    ],
    destaquesCurtos: ["Lona Clássica", "Solado Vulcanizado", "Unissex"],
    pros: [
      "Visual icônico que praticamente não sai de moda e combina com múltiplos estilos",
      "Solado reto vulcanizado oferece base firme apreciada também em treinos de força",
      "Lona leve dobra com facilidade e ocupa pouco espaço na mala",
    ],
    contras: [
      "Amortecimento mínimo: pode cansar em caminhadas urbanas muito longas",
      "A forma da Converse costuma ser grande — verifique o guia de tamanhos oficial",
    ],
    ofertas: ofertasPadrao("Tenis Converse Chuck Taylor All Star Original"),
    fonteEspecificacoes: "Ficha técnica oficial Converse Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "vans-authentic-classico",
    nome: "Tênis Casual Unissex Vans Authentic Lona Solado Waffle",
    marca: "Vans",
    modelo: "Authentic",
    categoriaSlug: "moda-esportiva",
    resumo:
      "Modelo original da Vans com silhueta limpa de cano baixo, cabedal em lona resistente com ilhoses metálicos e o característico solado vulcanizado de borracha em padrão waffle.",
    idealPara:
      "Quem prefere um tênis de lona minimalista, leve e flexível para o dia a dia urbano.",
    especificacoes: [
      { chave: "Cabedal", valor: "Lona resistente com costuras reforçadas" },
      { chave: "Solado", valor: "Borracha vulcanizada padrão Waffle" },
      { chave: "Fechamento", valor: "Cadarço com ilhoses metálicos" },
      { chave: "Perfil", valor: "Unissex · cano baixo" },
    ],
    destaquesCurtos: ["Solado Waffle", "Lona Leve", "Unissex"],
    pros: [
      "Solado waffle vulcanizado oferece ótima aderência em pisos secos",
      "Silhueta baixa e leve facilita compor looks despojados no verão",
      "Construção simples com boa flexibilidade natural ao caminhar",
    ],
    contras: [
      "Pouco acolchoamento no calcanhar e amortecimento firme para longas distâncias",
      "Não possui proteção impermeável contra chuva",
    ],
    ofertas: ofertasPadrao("Tenis Vans Authentic Original Lona Waffle"),
    fonteEspecificacoes: "Ficha técnica oficial Vans Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 9. MODA ESPORTIVA — RELÓGIOS CASUAIS (5 produtos)
  // ===========================================================================
  {
    id: "casio-mtp-v002d",
    nome: "Relógio Analógico Social Casio MTP-V002D Aço Inox",
    marca: "Casio",
    modelo: "MTP-V002D",
    categoriaSlug: "moda-esportiva",
    resumo:
      "Relógio analógico clássico com movimento quartz confiável, mostrador limpo com janela de data, pulseira em aço inoxidável com fecho triplo dobrável e resistência básica a respingos (30 m).",
    idealPara:
      "Uso social e de escritório de quem busca relógio discreto e confiável com pulseira metálica.",
    especificacoes: [
      { chave: "Mostrador", valor: "Analógico com calendário (dia do mês)" },
      { chave: "Pulseira", valor: "Aço inoxidável com fecho triplo" },
      { chave: "Resistência à água", valor: "30 m / respingos diários (não nadar)" },
      { chave: "Movimento", valor: "Quartz a bateria" },
    ],
    destaquesCurtos: ["Aço Inox", "Analógico + Data", "Quartz Casio"],
    pros: [
      "Design sóbrio e tamanho confortável combinam com camisa social ou look casual",
      "Movimento quartz Casio entrega boa precisão e baixa manutenção",
      "Pulseira em aço inox tem maior durabilidade ao suor que couro comum",
    ],
    contras: [
      "Resistência apenas a respingos e chuva leve — não indicado para banho ou piscina",
      "Sem iluminação de fundo para leitura no escuro total",
    ],
    ofertas: ofertasPadrao("Relogio Casio MTP-V002D Aco Inox Original"),
    fonteEspecificacoes: "Ficha técnica oficial Casio Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "casio-g-shock-ga-2100",
    nome: "Relógio Casio G-Shock GA-2100-1A1 Carbon Core Guard",
    marca: "Casio",
    modelo: "G-Shock GA-2100-1A1",
    categoriaSlug: "moda-esportiva",
    resumo:
      "Relógio analógico-digital de caixa octogonal fina com estrutura Carbon Core Guard reforçada em fibra de carbono, resistência a choques, vedação de 200 m (20 ATM), luz LED dupla e pulseira de resina.",
    idealPara:
      "Quem precisa de resistência extrema G-Shock em um perfil mais fino e discreto que os modelos gigantes.",
    especificacoes: [
      { chave: "Mostrador", valor: "Analógico + visor digital (anadigi)" },
      { chave: "Pulseira / Caixa", valor: "Resina · estrutura Carbon Core Guard" },
      { chave: "Resistência à água", valor: "200 m (20 ATM) · resistente a choques" },
      { chave: "Recursos", valor: "Hora mundial, cronômetro, 5 alarmes e LED duplo" },
    ],
    destaquesCurtos: ["200 m (20 ATM)", "Carbon Core", "Anti-choque"],
    pros: [
      "Perfil octogonal mais fino encaixa melhor sob mangas de camisa que outros G-Shock",
      "Vedação de 200 m e proteção contra impactos atendem esportes e natação",
      "Combina leitura analógica com recursos digitais úteis no dia a dia",
    ],
    contras: [
      "Na versão totalmente preta (1A1), o contraste do visor digital pode exigir a luz LED",
      "Exige compra em revendedor autorizado para garantir originalidade e garantia Casio",
    ],
    ofertas: ofertasPadrao("Relogio Casio G-Shock GA-2100-1A1 Original"),
    fonteEspecificacoes: "Ficha técnica oficial Casio G-Shock Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "seiko-5-sports-srpd55",
    nome: "Relógio Automático Seiko 5 Sports SRPD55 Aço Inox 100 m",
    marca: "Seiko",
    modelo: "5 Sports SRPD55",
    categoriaSlug: "moda-esportiva",
    resumo:
      "Relógio mecânico automático com calibre Seiko 4R36 (corda automática e manual + hacking), caixa e pulseira em aço inoxidável, bezel unidirecional, resistência de 100 m (10 ATM) e fundo transparente.",
    idealPara:
      "Entusiastas que desejam entrar no universo dos relógios automáticos mecânicos sem depender de bateria.",
    especificacoes: [
      { chave: "Mostrador", valor: "Analógico com calendário duplo (dia/data)" },
      { chave: "Movimento", valor: "Automático Seiko 4R36 (reserva ~41 h)" },
      { chave: "Pulseira / Caixa", valor: "Aço inoxidável · cristal Hardlex" },
      { chave: "Resistência à água", valor: "100 m (10 ATM)" },
    ],
    destaquesCurtos: ["Automático 4R36", "100 m (10 ATM)", "Aço Inox"],
    pros: [
      "Dispensa troca de bateria com corda automática pelo movimento do pulso (e manual pela coroa)",
      "Fundo de vidro expõe o calibre mecânico japonês 4R36",
      "Resistência de 100 m atende natação recreativa e rotina intensa",
    ],
    contras: [
      "Mais pesado e espesso que modelos quartz finos",
      "Relógios mecânicos variam alguns segundos por dia frente a modelos quartz",
    ],
    ofertas: ofertasPadrao("Relogio Seiko 5 Sports SRPD55 Automatico"),
    fonteEspecificacoes: "Ficha técnica oficial Seiko",
    atualizadoEm: DATA_V3,
  },
  {
    id: "technos-classic-steel-2035",
    nome: "Relógio Analógico Technos Classic Steel 2035 Aço Inox 50 m",
    marca: "Technos",
    modelo: "Classic Steel 2035",
    categoriaSlug: "moda-esportiva",
    resumo:
      "Relógio analógico clássico de marca consagrada no Brasil com caixa e pulseira em aço inoxidável, movimento quartz japonês, design atemporal e vedação de 50 m (5 ATM) para uso cotidiano.",
    idealPara:
      "Quem prefere relógio analógico tradicional em aço inox com ampla rede de assistência no Brasil.",
    especificacoes: [
      { chave: "Mostrador", valor: "Analógico minimalista" },
      { chave: "Pulseira / Caixa", valor: "Aço inoxidável" },
      { chave: "Resistência à água", valor: "50 m (5 ATM)" },
      { chave: "Movimento", valor: "Quartz com garantia nacional Technos" },
    ],
    destaquesCurtos: ["Aço Inox", "50 m (5 ATM)", "Garantia BR"],
    pros: [
      "Fácil manutenção e rede oficial de assistência técnica Technos em todo o país",
      "Visual limpo e clássico adequado para trabalho e ocasiões sociais",
      "Resistência de 50 m lida bem com chuva, lavagem de mãos e respingos",
    ],
    contras: [
      "Não é recomendado para natação intensa ou mergulho prolongado",
      "Acabamento simples sem iluminação noturna ativa",
    ],
    ofertas: ofertasPadrao("Relogio Technos Classic Steel 2035 Aco Inox"),
    fonteEspecificacoes: "Ficha técnica oficial Technos Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "casio-w-218h",
    nome: "Relógio Digital Esportivo Casio W-218H Resina 50 m",
    marca: "Casio",
    modelo: "W-218H",
    categoriaSlug: "moda-esportiva",
    resumo:
      "Relógio digital esportivo leve e acessível em resina com visual quadrado retrô, resistência à água de 50 m (5 ATM), cronômetro 1/100 s, alarme diário, luz de fundo LED e longa autonomia de bateria.",
    idealPara:
      "Quem busca um digital leve de uso severo cotidiano com mais resistência à água que o F-91W.",
    especificacoes: [
      { chave: "Mostrador", valor: "Digital quadrado de alto contraste" },
      { chave: "Pulseira / Caixa", valor: "Resina leve e resistente" },
      { chave: "Resistência à água", valor: "50 m (5 ATM)" },
      { chave: "Recursos", valor: "Cronômetro 1/100 s, alarme, calendário e LED âmbar" },
    ],
    destaquesCurtos: ["Digital 50 m", "Resina Leve", "Cronômetro + LED"],
    pros: [
      "Vedação de 50 m permite lavar as mãos, tomar chuva e nadar sem preocupação excessiva",
      "Dígitos grandes e claros facilitam leitura rápida durante caminhadas e treinos",
      "Construção leve e confortável no pulso durante o dia inteiro",
    ],
    contras: [
      "Não possui resistência a choques certificada como a linha G-Shock",
      "Vidro de resina pode riscar com mais facilidade sob atrito severo",
    ],
    ofertas: ofertasPadrao("Relogio Digital Casio W-218H Original 50m"),
    fonteEspecificacoes: "Ficha técnica oficial Casio Brasil",
    atualizadoEm: DATA_V3,
  },
]
