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
 * Expansão Universal v2 — Parte A (54 produtos reais: Grupos 1 a 18).
 * Tecnologia, Casa e Cozinha, Games, Móveis/Clima, Casa Inteligente, Escritório e Beleza.
 * Zero preços, notas ou avaliações inventadas.
 */
export const produtosExpansaoV2A: ProdutoCatalogo[] = [
  // ===========================================================================
  // 1. SMART TVs 4K (tecnologia)
  // ===========================================================================
  {
    id: "samsung-crystal-uhd-du7700-50",
    nome: "Smart TV Samsung 50\" Crystal UHD 4K DU7700",
    marca: "Samsung",
    modelo: "50DU7700",
    categoriaSlug: "tecnologia",
    resumo:
      "Smart TV 4K de 50 polegadas com processador Crystal 4K, sistema Tizen com Gaming Hub, design fino sem bordas aparentes e 3 entradas HDMI.",
    idealPara: "Salas de estar que buscam sistema fluido, controle SolarCell e apps de streaming nativos.",
    especificacoes: [
      { chave: "Tela", valor: "50\" LED 4K UHD (60 Hz)" },
      { chave: "Sistema", valor: "Tizen (Samsung Gaming Hub)" },
      { chave: "Conectividade", valor: "3× HDMI, 1× USB, Wi-Fi 5 e Bluetooth" },
      { chave: "Recursos", valor: "HDR, Som em Movimento Virtual e Alexa integrada" },
    ],
    destaquesCurtos: ["50\" 4K", "Tizen", "3× HDMI"],
    pros: [
      "Sistema Tizen consolidado com amplo catálogo de apps e Gaming Hub",
      "Controle remoto SolarCell recarregável por luz ambiente ou USB-C",
      "Processador Crystal 4K faz bom upscaling de conteúdos Full HD",
    ],
    contras: [
      "Taxa nativa de 60 Hz (não indicada para jogos competitivos 120 Hz)",
      "Áudio integrado de 20 W atende salas médias, mas ganha muito com soundbar",
    ],
    ofertas: ofertasPadrao("Smart TV Samsung 50 4K DU7700"),
    fonteEspecificacoes: "Ficha técnica oficial Samsung Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "lg-ut8050-4k-50",
    nome: "Smart TV LG 50\" 4K UHD UT8050 ThinQ AI",
    marca: "LG",
    modelo: "50UT8050",
    categoriaSlug: "tecnologia",
    resumo:
      "Smart TV 4K de 50 polegadas com processador α5 AI 4K Gen7, sistema webOS atualizado, HDR10 Pro e compatibilidade com controle Smart Magic.",
    idealPara: "Quem valoriza interface webOS intuitiva, modo Filmmaker e integração ThinQ AI.",
    especificacoes: [
      { chave: "Tela", valor: "50\" LED 4K UHD (60 Hz)" },
      { chave: "Sistema", valor: "webOS 24 (programa de atualizações LG)" },
      { chave: "Conectividade", valor: "3× HDMI (eARC), 2× USB, Wi-Fi e Bluetooth" },
      { chave: "Recursos", valor: "HDR10 Pro, Filmmaker Mode e Otimizador de Jogos" },
    ],
    destaquesCurtos: ["50\" 4K", "webOS 24", "α5 Gen7"],
    pros: [
      "Sistema webOS organizado com compromisso oficial de atualizações da LG",
      "Modo Filmmaker preserva fidelidade de imagem em filmes e séries",
      "3 portas HDMI com suporte a eARC para soundbars modernas",
    ],
    contras: [
      "Confirme se o anúncio inclui o controle Smart Magic (alguns SKUs trazem controle padrão)",
      "Painel de 60 Hz voltado para uso geral e consoles casuais",
    ],
    ofertas: ofertasPadrao("Smart TV LG 50 4K UT8050"),
    fonteEspecificacoes: "Ficha técnica oficial LG Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "tcl-p755-4k-50",
    nome: "Smart TV TCL 50\" 4K UHD Google TV P755",
    marca: "TCL",
    modelo: "50P755",
    categoriaSlug: "tecnologia",
    resumo:
      "Smart TV 4K de 50 polegadas com Google TV nativo, suporte a Dolby Vision, Dolby Atmos, design metálico fino e Chromecast embutido.",
    idealPara: "Quem quer liberdade de aplicativos do Google TV e suporte a Dolby Vision.",
    especificacoes: [
      { chave: "Tela", valor: "50\" LED 4K UHD (60 Hz)" },
      { chave: "Sistema", valor: "Google TV com Chromecast integrado" },
      { chave: "Conectividade", valor: "3× HDMI 2.1 (eARC), USB, Wi-Fi Dual Band e Bluetooth" },
      { chave: "Recursos", valor: "Dolby Vision, HDR10+ e Dolby Atmos" },
    ],
    destaquesCurtos: ["Google TV", "Dolby Vision", "50\" 4K"],
    pros: [
      "Suporta tanto Dolby Vision quanto HDR10+ na faixa de entrada/intermediária",
      "Google TV oferece busca unificada por voz e maior variedade de apps",
      "Acabamento metálico fino com bordas discretas",
    ],
    contras: [
      "Brilho de pico moderado em salas extremamente iluminadas por sol direto",
      "Taxa nativa de 60 Hz em resolução 4K",
    ],
    ofertas: ofertasPadrao("Smart TV TCL 50 4K P755 Google TV"),
    fonteEspecificacoes: "Ficha técnica oficial TCL Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 2. CAIXAS DE SOM BLUETOOTH (tecnologia)
  // ===========================================================================
  {
    id: "jbl-flip-6",
    nome: "Caixa de Som Bluetooth JBL Flip 6 IP67",
    marca: "JBL",
    modelo: "Flip 6",
    categoriaSlug: "tecnologia",
    resumo:
      "Caixa portátil com sistema de alto-falantes de 2 vias (woofer + tweeter separado), 30 W RMS, proteção IP67 contra água/poeira e até 12 horas de autonomia.",
    idealPara: "Churrascos, piscina, praia e salas médias buscando graves encorpados em formato cilíndrico.",
    especificacoes: [
      { chave: "Potência", valor: "30 W RMS (woofer 20 W + tweeter 10 W)" },
      { chave: "Proteção", valor: "IP67 (à prova de água e poeira)" },
      { chave: "Autonomia", valor: "Até 12 horas (recarga USB-C)" },
      { chave: "Recursos", valor: "Bluetooth 5.1, PartyBoost e app JBL Portable" },
    ],
    destaquesCurtos: ["30 W RMS", "IP67", "Até 12 h"],
    pros: [
      "Sistema de 2 vias com tweeter dedicado entrega agudos mais limpos que modelos de 1 driver",
      "Certificação IP67 suporta respingos, chuva, piscina e areia",
      "Equalizador ajustável pelo aplicativo JBL Portable",
    ],
    contras: [
      "Não possui entrada auxiliar P2 nem microfone para viva-voz",
      "Atenção a falsificações — prefira sempre lojas oficiais autorizadas",
    ],
    ofertas: ofertasPadrao("Caixa de Som JBL Flip 6 Original"),
    fonteEspecificacoes: "Ficha técnica oficial JBL Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "jbl-go-4",
    nome: "Caixa de Som Bluetooth JBL Go 4 Ultracompacta",
    marca: "JBL",
    modelo: "Go 4",
    categoriaSlug: "tecnologia",
    resumo:
      "Caixa ultraportátil que cabe na palma da mão com 4,2 W RMS, certificação IP67, suporte a Auracast, app JBL Portable e até 7 horas de reprodução.",
    idealPara: "Viagens, mochila, banheiro, quarto e mesa de trabalho ocupando espaço mínimo.",
    especificacoes: [
      { chave: "Potência", valor: "4,2 W RMS" },
      { chave: "Proteção", valor: "IP67 (à prova de água e poeira)" },
      { chave: "Autonomia", valor: "Até 7 horas (+ Playtime Boost)" },
      { chave: "Recursos", valor: "Bluetooth 5.3, Auracast e alça integrada" },
    ],
    destaquesCurtos: ["Ultracompacta", "IP67", "Bluetooth 5.3"],
    pros: [
      "Extremamente leve (~190 g) com alça renovada e base antiderrapante",
      "Compatível com aplicativo JBL Portable e pareamento Auracast",
      "Proteção IP67 completa mesmo no formato de bolso",
    ],
    contras: [
      "Potência de 4,2 W é voltada para uso próximo, não para festas em áreas abertas",
      "Autonomia menor do que caixas maiores",
    ],
    ofertas: ofertasPadrao("Caixa de Som JBL Go 4 Original"),
    fonteEspecificacoes: "Ficha técnica oficial JBL Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "anker-soundcore-motion-300",
    nome: "Caixa de Som Bluetooth Anker Soundcore Motion 300",
    marca: "Anker Soundcore",
    modelo: "Motion 300",
    categoriaSlug: "tecnologia",
    resumo:
      "Caixa estéreo portátil de 30 W com certificação Hi-Res Wireless (LDAC), tecnologia SmartTune que adapta o EQ à posição, IPX7 e até 13 horas de bateria.",
    idealPara: "Quem busca áudio estéreo detalhado com LDAC e boa autonomia em corpo plano fácil de guardar.",
    especificacoes: [
      { chave: "Potência", valor: "30 W estéreo (2× 15 W)" },
      { chave: "Proteção", valor: "IPX7 (resistente à imersão em água)" },
      { chave: "Autonomia", valor: "Até 13 horas (USB-C)" },
      { chave: "Recursos", valor: "Hi-Res Wireless (LDAC), SmartTune EQ e BassUp" },
    ],
    destaquesCurtos: ["30 W Estéreo", "Hi-Res LDAC", "IPX7"],
    pros: [
      "Suporte a codec LDAC (Hi-Res) raro na faixa de caixas portáteis",
      "Dois drivers de 15 W entregam som estéreo mais amplo e claro",
      "Equalizador completo no app Soundcore e alça removível",
    ],
    contras: [
      "Proteção IPX7 cobre água, mas não tem classificação formal contra poeira fina como IP67",
      "Formato retangular pesa um pouco mais que a Flip 6",
    ],
    ofertas: ofertasPadrao("Caixa de Som Anker Soundcore Motion 300"),
    fonteEspecificacoes: "Ficha técnica oficial Anker Soundcore",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 3. TABLETS PARA ESTUDO (informatica)
  // ===========================================================================
  {
    id: "samsung-galaxy-tab-s6-lite-2024",
    nome: "Tablet Samsung Galaxy Tab S6 Lite (2024) com S Pen",
    marca: "Samsung",
    modelo: "Tab S6 Lite 2024",
    categoriaSlug: "informatica",
    resumo:
      "Tablet de 10,4 polegadas amplamente usado por universitários por já trazer a caneta S Pen e capa protetora na caixa, Samsung Notes, modo DeX e bateria de 7.040 mAh.",
    idealPara: "Estudantes que querem escrever à mão em PDFs, resumos e aulas sem comprar caneta à parte.",
    especificacoes: [
      { chave: "Tela", valor: "10,4\" TFT LCD (2000 × 1200 · 60 Hz)" },
      { chave: "Caneta / Extras", valor: "S Pen sem bateria + capa protetora na caixa" },
      { chave: "Bateria", valor: "7.040 mAh (recarga USB-C)" },
      { chave: "Armazenamento", valor: "64 GB ou 128 GB + microSD até 1 TB" },
    ],
    destaquesCurtos: ["S Pen Inclusa", "Modo DeX", "10,4\""],
    pros: [
      "Já acompanha S Pen sem bateria (com rejeição de palma) e capa na caixa",
      "Aplicativo Samsung Notes é referência para organização de matérias e PDFs",
      "Modo Samsung DeX transforma a interface em estilo desktop com teclado",
    ],
    contras: [
      "4 GB de RAM exigem moderação ao abrir dezenas de abas pesadas simultâneas",
      "Tela de 60 Hz menos fluida que modelos de 90 Hz",
    ],
    ofertas: ofertasPadrao("Tablet Samsung Galaxy Tab S6 Lite 2024"),
    fonteEspecificacoes: "Ficha técnica oficial Samsung Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "samsung-galaxy-tab-a9-plus",
    nome: "Tablet Samsung Galaxy Tab A9+ 11\" 90 Hz",
    marca: "Samsung",
    modelo: "Tab A9+",
    categoriaSlug: "informatica",
    resumo:
      "Tablet de 11 polegadas com tela de 90 Hz, processador Snapdragon 695, quatro alto-falantes Dolby Atmos, modo DeX e opção Wi-Fi ou 5G.",
    idealPara: "Leitura em tela grande, videoaulas, streaming e multitarefa com tela dividida.",
    especificacoes: [
      { chave: "Tela", valor: "11\" LCD Full HD+ (90 Hz)" },
      { chave: "Caneta / Extras", valor: "Sem suporte nativo à S Pen (foco em toque/teclado)" },
      { chave: "Bateria", valor: "7.040 mAh" },
      { chave: "Áudio / Chip", valor: "4 alto-falantes Dolby Atmos · Snapdragon 695" },
    ],
    destaquesCurtos: ["Tela 11\" 90 Hz", "Snapdragon 695", "4 Falantes"],
    pros: [
      "Tela ampla de 11\" com 90 Hz deixa leitura e navegação muito mais suaves",
      "Snapdragon 695 entrega boa fluidez em multitarefa com tela dividida",
      "Quatro alto-falantes com Dolby Atmos ótimos para aulas e filmes",
    ],
    contras: [
      "Não possui digitalizador para S Pen (se faz questão de caneta de precisão, escolha o Tab S6 Lite)",
      "Confira a memória do SKU (4 GB/64 GB vs. 8 GB/128 GB)",
    ],
    ofertas: ofertasPadrao("Tablet Samsung Galaxy Tab A9 Plus 11"),
    fonteEspecificacoes: "Ficha técnica oficial Samsung Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "redmi-pad-se-11",
    nome: "Tablet Xiaomi Redmi Pad SE 11\" Full HD+",
    marca: "Xiaomi",
    modelo: "Redmi Pad SE",
    categoriaSlug: "informatica",
    resumo:
      "Tablet em corpo metálico de 11 polegadas com tela Full HD+ de 90 Hz (certificação TÜV baixa luz azul), bateria generosa de 8.000 mAh e 4 alto-falantes Dolby Atmos.",
    idealPara: "Leitura prolongada, cursos online e consumo de vídeo com alta autonomia de bateria.",
    especificacoes: [
      { chave: "Tela", valor: "11\" IPS LCD Full HD+ (90 Hz · TÜV Low Blue Light)" },
      { chave: "Caneta / Extras", valor: "Sem caneta ativa dedicada (foco leitura/mídia)" },
      { chave: "Bateria", valor: "8.000 mAh (USB-C)" },
      { chave: "Construção", valor: "Corpo unibody em liga de alumínio + entrada P2" },
    ],
    destaquesCurtos: ["8.000 mAh", "11\" 90 Hz", "Corpo Metal"],
    pros: [
      "Bateria de 8.000 mAh oferece excelente autonomia em estudos e viagens",
      "Construção em alumínio com entrada P2 (3,5 mm) para fones com fio",
      "Opções de 128 GB ou 256 GB com expansão via microSD",
    ],
    contras: [
      "Carregamento de 10 W na caixa leva bastante tempo para encher os 8.000 mAh",
      "Sem suporte a caneta com rejeição de palma nem GPS integrado",
    ],
    ofertas: ofertasPadrao("Tablet Xiaomi Redmi Pad SE 11"),
    fonteEspecificacoes: "Ficha técnica oficial Xiaomi Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 4. MONITORES IPS TRABALHO E ESTUDO (informatica)
  // ===========================================================================
  {
    id: "lg-24ms500-ips-100hz",
    nome: "Monitor LG 24\" IPS Full HD 100 Hz (24MS500)",
    marca: "LG",
    modelo: "24MS500-B",
    categoriaSlug: "informatica",
    resumo:
      "Monitor de 23,8\" com painel IPS Full HD, taxa de 100 Hz, duas entradas HDMI, Modo Leitura (Flicker Safe) e furação VESA 75×75 mm.",
    idealPara: "Home office, planilhas, estudos e jogos casuais buscando painel IPS fluido de 100 Hz.",
    especificacoes: [
      { chave: "Painel", valor: "23,8\" IPS Full HD (1920 × 1080)" },
      { chave: "Taxa / Resposta", valor: "100 Hz · 5 ms (GtG)" },
      { chave: "Conexões", valor: "2× HDMI + saída de fone P2" },
      { chave: "Ergonomia", valor: "Inclinação ajustável + Furação VESA 75×75" },
    ],
    destaquesCurtos: ["IPS 100 Hz", "2× HDMI", "VESA"],
    pros: [
      "100 Hz deixam a rolagem de documentos, códigos e páginas visivelmente mais suave",
      "Duas entradas HDMI facilitam alternar notebook de trabalho e PC/console",
      "Painel IPS mantém cores consistentes mesmo visto de ângulos laterais",
    ],
    contras: [
      "Base original ajusta apenas inclinação (use suporte VESA se quiser ajuste de altura)",
      "Não possui alto-falantes embutidos",
    ],
    ofertas: ofertasPadrao("Monitor LG 24 IPS 100Hz 24MS500"),
    fonteEspecificacoes: "Ficha técnica oficial LG Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "samsung-t350-24-ips",
    nome: "Monitor Samsung T350 24\" IPS Full HD 75 Hz",
    marca: "Samsung",
    modelo: "LF24T350FHLMZD",
    categoriaSlug: "informatica",
    resumo:
      "Clássico monitor de 24\" com painel IPS de bordas ultrafinas em 3 lados, 75 Hz, AMD FreeSync, Eye Saver Mode, entradas HDMI + VGA e VESA 100×100 mm.",
    idealPara: "Setups de escritório e estudos (inclusive em dupla) que precisam de HDMI + VGA e VESA 100.",
    especificacoes: [
      { chave: "Painel", valor: "24\" IPS Full HD (1920 × 1080)" },
      { chave: "Taxa / Resposta", valor: "75 Hz · 5 ms (GtG) · FreeSync" },
      { chave: "Conexões", valor: "1× HDMI 1.4 + 1× VGA (D-Sub)" },
      { chave: "Ergonomia", valor: "Bordas finas + Furação VESA 100×100" },
    ],
    destaquesCurtos: ["IPS 75 Hz", "Bordas Finas", "VESA 100"],
    pros: [
      "Bordas muito finas funcionam super bem em setups de dois monitores lado a lado",
      "Painel IPS com modo Eye Saver e Flicker Free reduz fadiga visual",
      "Furação VESA 100×100 compatível com praticamente qualquer braço articulado",
    ],
    contras: [
      "Possui apenas 1 entrada HDMI (a segunda porta é VGA analógica)",
      "Base simples sem ajuste de altura nem rotação vertical",
    ],
    ofertas: ofertasPadrao("Monitor Samsung T350 24 IPS"),
    fonteEspecificacoes: "Ficha técnica oficial Samsung Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "dell-se2422h-24",
    nome: "Monitor Dell 24\" Full HD VA 75 Hz (SE2422H)",
    marca: "Dell",
    modelo: "SE2422H",
    categoriaSlug: "informatica",
    resumo:
      "Monitor de 23,8\" da Dell com painel VA de alto contraste nativo (3000:1), revestimento antirreflexo, ComfortView, HDMI + VGA e suporte VESA.",
    idealPara: "Quem prioriza alto contraste para leitura em ambientes internos e garantia de 3 anos Dell.",
    especificacoes: [
      { chave: "Painel", valor: "23,8\" VA Full HD (Contraste 3000:1)" },
      { chave: "Taxa / Resposta", valor: "75 Hz · FreeSync · Antirreflexo" },
      { chave: "Conexões", valor: "1× HDMI + 1× VGA" },
      { chave: "Ergonomia", valor: "Furação VESA 100×100 + garantia 3 anos Dell" },
    ],
    destaquesCurtos: ["Contraste 3000:1", "Antirreflexo", "Garantia 3 anos"],
    pros: [
      "Contraste nativo de 3000:1 entrega pretos mais profundos que painéis IPS comuns",
      "Garantia oficial de 3 anos da Dell com excelente reputação de suporte no Brasil",
      "Fonte interna integrada elimina tijolo externo pendurado nos cabos",
    ],
    contras: [
      "Ângulos de visão laterais do painel VA são mais estreitos que os do IPS",
      "Tempo de resposta menos ágil para jogos competitivos muito rápidos",
    ],
    ofertas: ofertasPadrao("Monitor Dell 24 Full HD SE2422H"),
    fonteEspecificacoes: "Ficha técnica oficial Dell Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 5. SMARTWATCHES E PULSEIRAS FITNESS (celulares)
  // ===========================================================================
  {
    id: "xiaomi-smart-band-9",
    nome: "Smartband Xiaomi Smart Band 9 AMOLED",
    marca: "Xiaomi",
    modelo: "Smart Band 9",
    categoriaSlug: "celulares",
    resumo:
      "Pulseira inteligente com corpo em liga de alumínio, tela AMOLED de 1,62\" (60 Hz e até 1200 nits), resistência 5 ATM, mais de 150 modos esportivos e até 21 dias de uso típico.",
    idealPara: "Quem quer leveza extrema no pulso, brilho forte ao sol e bateria de semanas.",
    especificacoes: [
      { chave: "Tela", valor: "1,62\" AMOLED 60 Hz (até 1200 nits)" },
      { chave: "GPS / Água", valor: "GPS via celular · Resistência 5 ATM" },
      { chave: "Bateria", valor: "Até 21 dias (uso típico)" },
      { chave: "Compatibilidade", valor: "Android e iOS (app Mi Fitness)" },
    ],
    destaquesCurtos: ["AMOLED 1200 nits", "5 ATM", "Até 21 dias"],
    pros: [
      "Brilho de 1200 nits com ajuste automático garante leitura fácil sob sol forte",
      "Autonomia de até 21 dias elimina a rotina de carregar toda noite",
      "Peso ultraleve (~15,8 g sem pulseira) ideal para monitorar sono sem incômodo",
    ],
    contras: [
      "Não possui GPS integrado nem atende chamadas de voz pelo pulso",
      "Tela estreita estilo pulseira exibe menos texto que um smartwatch quadrado",
    ],
    ofertas: ofertasPadrao("Xiaomi Smart Band 9 Original"),
    fonteEspecificacoes: "Ficha técnica oficial Xiaomi",
    atualizadoEm: DATA_V2,
  },
  {
    id: "amazfit-bip-5",
    nome: "Smartwatch Amazfit Bip 5 com GPS Integrado",
    marca: "Amazfit",
    modelo: "Bip 5",
    categoriaSlug: "celulares",
    resumo:
      "Relógio inteligente leve com tela ampla de 1,91\", GPS integrado de 4 sistemas de satélite, microfone/alto-falante para chamadas Bluetooth, Alexa e até 10 dias de bateria.",
    idealPara: "Corredores e caminhantes que querem sair sem o celular usando GPS próprio no relógio.",
    especificacoes: [
      { chave: "Tela", valor: "1,91\" LCD TFT (320 × 380)" },
      { chave: "GPS / Água", valor: "GPS integrado (4 satélites) · IP68" },
      { chave: "Bateria", valor: "Até 10 dias (uso típico)" },
      { chave: "Recursos", valor: "Chamadas Bluetooth, Alexa e app Zepp (Android/iOS)" },
    ],
    destaquesCurtos: ["GPS Integrado", "Chamadas BT", "Tela 1,91\""],
    pros: [
      "GPS nativo de 4 satélites registra rotas de corrida e pedal sem depender do celular",
      "Faz e recebe chamadas Bluetooth diretamente do pulso",
      "Sincroniza treinos facilmente com Strava e Adidas Running pelo app Zepp",
    ],
    contras: [
      "Tela LCD (não AMOLED) tem menos contraste em ambientes muito claros",
      "Certificação IP68 protege contra chuva/suor, mas não é indicada para natação intensa como 5 ATM",
    ],
    ofertas: ofertasPadrao("Smartwatch Amazfit Bip 5 GPS"),
    fonteEspecificacoes: "Ficha técnica oficial Amazfit",
    atualizadoEm: DATA_V2,
  },
  {
    id: "samsung-galaxy-fit3",
    nome: "Smartband Samsung Galaxy Fit3 AMOLED",
    marca: "Samsung",
    modelo: "Galaxy Fit3",
    categoriaSlug: "celulares",
    resumo:
      "Pulseira inteligente com corpo em alumínio, tela AMOLED retangular ampla de 1,6\", resistência 5 ATM + IP68, detecção de queda e integração direta com Samsung Health.",
    idealPara: "Usuários de smartphones Android (especialmente Samsung) que buscam tela mais larga que smartbands finas.",
    especificacoes: [
      { chave: "Tela", valor: "1,6\" AMOLED retangular" },
      { chave: "GPS / Água", valor: "GPS via celular · 5 ATM + IP68" },
      { chave: "Bateria", valor: "Até 13 dias (uso típico)" },
      { chave: "Compatibilidade", valor: "Android 10+ (integração Samsung Health)" },
    ],
    destaquesCurtos: ["AMOLED 1,6\"", "5 ATM + IP68", "Alumínio"],
    pros: [
      "Tela retangular de 1,6\" facilita ler mensagens e responder com respostas rápidas",
      "Corpo em alumínio bem acabado com resistência 5 ATM e IP68",
      "Integração fluida com o ecossistema Samsung Health e detecção de queda",
    ],
    contras: [
      "Não é compatível oficialmente com iPhone (iOS)",
      "Não possui GPS integrado nem NFC para pagamentos",
    ],
    ofertas: ofertasPadrao("Samsung Galaxy Fit3 Original"),
    fonteEspecificacoes: "Ficha técnica oficial Samsung Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 6. PANELAS DE PRESSÃO ELÉTRICAS (casa-e-cozinha)
  // ===========================================================================
  {
    id: "electrolux-pcc20",
    nome: "Panela de Pressão Elétrica Electrolux Experience PCC20 6L",
    marca: "Electrolux",
    modelo: "PCC20",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Panela de pressão elétrica de 6 litros e 1000 W com 10 dispositivos de segurança, 15 receitas pré-programadas, 3 níveis de pressão e cuba removível antiaderente.",
    idealPara: "Famílias que buscam silêncio, segurança reforçada e preparo programável de feijão e carnes.",
    especificacoes: [
      { chave: "Capacidade", valor: "6 Litros (cuba removível antiaderente)" },
      { chave: "Potência", valor: "1000 W" },
      { chave: "Segurança", valor: "10 dispositivos de segurança" },
      { chave: "Funções", valor: "15 programas + 3 níveis de pressão + timer" },
    ],
    destaquesCurtos: ["6 Litros", "10 Travas", "1000 W"],
    pros: [
      "10 dispositivos de segurança e funcionamento muito silencioso comparado à panela de fogão",
      "Permite ajustar intensidade da pressão (alta, média ou baixa) conforme o alimento",
      "Função manter aquecido automática após o término do preparo",
    ],
    contras: [
      "Ocupa espaço considerável na bancada — confira dimensões antes da compra",
      "Não é bivolt: confirme 127V ou 220V no anúncio",
    ],
    ofertas: ofertasPadrao("Panela de Pressao Eletrica Electrolux PCC20 6L"),
    fonteEspecificacoes: "Ficha técnica oficial Electrolux Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "mondial-pratic-cook-pe-49",
    nome: "Panela de Pressão Elétrica Mondial Digital PE-49 5L",
    marca: "Mondial",
    modelo: "PE-49",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Panela de pressão elétrica digital de 5 litros com 900 W, 14 funções pré-programadas, válvula de alívio segura, timer até 24h e acabamento em inox.",
    idealPara: "Casais e famílias de até 4 pessoas buscando facilidade no dia a dia com boa assistência nacional.",
    especificacoes: [
      { chave: "Capacidade", valor: "5 Litros (cuba antiaderente removível)" },
      { chave: "Potência", valor: "900 W" },
      { chave: "Segurança", valor: "Múltiplas válvulas e trava de tampa sob pressão" },
      { chave: "Funções", valor: "14 funções digitais + função aquecer + timer" },
    ],
    destaquesCurtos: ["5 Litros", "900 W", "14 Funções"],
    pros: [
      "Volume de 5 L equilibra bom rendimento com menor ocupação de bancada",
      "Painel digital claro em português com atalhos para feijão, arroz, carnes e sopas",
      "Ampla disponibilidade de anel de vedação e cubas de reposição no Brasil",
    ],
    contras: [
      "Potência de 900 W leva alguns minutos a mais para pegar pressão quando cheia",
      "Confira a voltagem correta (127V ou 220V)",
    ],
    ofertas: ofertasPadrao("Panela de Pressao Eletrica Mondial PE-49 5L"),
    fonteEspecificacoes: "Ficha técnica oficial Mondial Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "philco-digital-ppp01p",
    nome: "Panela de Pressão Elétrica Philco Digital PPP01P 6L",
    marca: "Philco",
    modelo: "PPP01P",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Panela elétrica de 6 litros com 1000 W, painel digital com 14 opções de preparo, 9 sistemas de segurança, tampa com trava e função refogar com tampa aberta.",
    idealPara: "Quem faz marmitas da semana e quer refogar temperos na própria cuba antes de fechar a pressão.",
    especificacoes: [
      { chave: "Capacidade", valor: "6 Litros (cuba removível antiaderente)" },
      { chave: "Potência", valor: "1000 W" },
      { chave: "Segurança", valor: "9 sistemas de segurança" },
      { chave: "Funções", valor: "14 programas + refogar + manter aquecido" },
    ],
    destaquesCurtos: ["6 Litros", "9 Sistemas", "1000 W"],
    pros: [
      "Função refogar permite dourar alho, cebola e carne na própria panela",
      "Capacidade de 6 L atende receitas grandes e preparo de marmitas semanais",
      "Alça lateral prática e copo coletor de condensação removível",
    ],
    contras: [
      "Cabo de energia relativamente curto — planeje a posição perto da tomada",
      "Disponível separadamente em 127V ou 220V",
    ],
    ofertas: ofertasPadrao("Panela de Pressao Eletrica Philco Digital 6L PPP01P"),
    fonteEspecificacoes: "Ficha técnica oficial Philco Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 7. PURIFICADORES DE ÁGUA (eletrodomesticos)
  // ===========================================================================
  {
    id: "consul-cpb34as",
    nome: "Purificador de Água Gelada Consul CPB34AS (Classe A)",
    marca: "Consul",
    modelo: "CPB34AS",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Purificador compacto bivolt com filtragem Classe A (máxima retenção de partículas e redução de cloro livre com eficiência bacteriológica), alerta de troca de refil e funcionamento mesmo sem energia.",
    idealPara: "Apartamentos e famílias pequenas que priorizam filtragem Classe A e troca simples do refil.",
    especificacoes: [
      { chave: "Refrigeração", valor: "Eletrônica (bivolt · funciona água natural sem luz)" },
      { chave: "Filtragem", valor: "Classe A Inmetro + eficiência bacteriológica" },
      { chave: "Instalação", valor: "Mesa ou parede · Refil troca fácil (girou, trocou)" },
      { chave: "Temperatura", valor: "Natural e gelada" },
    ],
    destaquesCurtos: ["Classe A Inmetro", "Bivolt", "Refil Fácil"],
    pros: [
      "Retenção Classe A com eficiência bacteriológica certificada pelo Inmetro",
      "Continua fornecendo água purificada em temperatura natural mesmo se faltar energia",
      "Refil Consul amplamente encontrado e trocado sem ferramentas",
    ],
    contras: [
      "Refrigeração eletrônica tem reservatório gelado menor para dias muito quentes com muitas pessoas",
      "Não possui opção de água misturada dedicada (apenas natural ou gelada)",
    ],
    ofertas: ofertasPadrao("Purificador de Agua Consul CPB34AS"),
    fonteEspecificacoes: "Ficha técnica oficial Consul Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "electrolux-pe12b",
    nome: "Purificador de Água Electrolux PE12B Compacto",
    marca: "Electrolux",
    modelo: "PE12B",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Purificador compacto bivolt com painel touch para 3 temperaturas (natural, fria e gelada), tecnologia PowerJet para encher copos rápido e filtro de longa duração (3.000 L ou 6 meses).",
    idealPara: "Cozinhas compactas buscando encher garrafas rápido com 3 temperaturas em painel touch.",
    especificacoes: [
      { chave: "Refrigeração", valor: "Eletrônica (bivolt · 3 temperaturas)" },
      { chave: "Filtragem", valor: "Certificado Inmetro · Carvão ativado + PP (3.000 L)" },
      { chave: "Instalação", valor: "Mesa ou parede · Bandeja removível" },
      { chave: "Diferencial", valor: "Tecnologia PowerJet (alta vazão) + alerta troca filtro" },
    ],
    destaquesCurtos: ["3 Temperaturas", "PowerJet", "Bivolt"],
    pros: [
      "Corpo estreito cabe em bancadas pequenas e enche garrafas com boa vazão",
      "Painel touch seleciona água natural, fria ou gelada com facilidade",
      "Bandeja coletora removível facilita higienização",
    ],
    contras: [
      "Como todo sistema Peltier, a água gela menos em uso consecutivo intenso no verão",
      "Classificação de partículas Classe C (atende bem água tratada da rede pública)",
    ],
    ofertas: ofertasPadrao("Purificador de Agua Electrolux PE12B"),
    fonteEspecificacoes: "Ficha técnica oficial Electrolux Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "ibbl-fr600-speciale",
    nome: "Purificador de Água Compressor IBBL FR600 Speciale",
    marca: "IBBL",
    modelo: "FR600 Speciale",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Purificador com refrigeração por compressor de alta capacidade (até 1,24 L/h de água gelada), reservatório de 2,18 L, fluxo contínuo e refil Girou Trocou.",
    idealPara: "Famílias grandes, escritórios e regiões muito quentes que fazem questão de água realmente gelada.",
    especificacoes: [
      { chave: "Refrigeração", valor: "Compressor (água bem gelada · gás ecológico)" },
      { chave: "Filtragem", valor: "Certificado Inmetro · 3 etapas + bacteriostático" },
      { chave: "Instalação", valor: "Bancada ou parede · Bica articulável" },
      { chave: "Capacidade", valor: "Reservatório gelado 2,18 L · Alta vazão" },
    ],
    destaquesCurtos: ["Compressor", "Reservatório 2,18L", "IBBL"],
    pros: [
      "Compressor entrega água muito mais gelada e constante do que placas eletrônicas",
      "Grande capacidade de atendimento para famílias numerosas ou pequenos escritórios",
      "Bica articulável facilita encher jarras e garrafas grandes",
    ],
    contras: [
      "Mais largo e pesado do que purificadores eletrônicos compactos",
      "Não é bivolt — escolha obrigatoriamente 127V ou 220V conforme sua rede",
    ],
    ofertas: ofertasPadrao("Purificador de Agua IBBL FR600 Speciale"),
    fonteEspecificacoes: "Ficha técnica oficial IBBL Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 8. LIQUIDIFICADORES POTENTES (eletrodomesticos)
  // ===========================================================================
  {
    id: "oster-oliq610-1400w",
    nome: "Liquidificador Oster OLIQ610 1400W (3,2 Litros)",
    marca: "Oster",
    modelo: "OLIQ610",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Liquidificador de alta potência (1400 W) com jarra antimicrobiana de 3,2 litros totais, 15 velocidades + pulsar e tampa medidora de 100 ml.",
    idealPara: "Preparos volumosos, massas de bolo, vitaminas com frutas congeladas e famílias grandes.",
    especificacoes: [
      { chave: "Potência", valor: "1400 W" },
      { chave: "Capacidade", valor: "3,2 L total (2 L úteis)" },
      { chave: "Velocidades", valor: "15 velocidades + Pulsar" },
      { chave: "Jarra / Lâminas", valor: "Jarra plástica antimicrobiana + 4 lâminas inox" },
    ],
    destaquesCurtos: ["1400 W", "Jarra 3,2 L", "15 Velocidades"],
    pros: [
      "Potência de 1400 W encara massas densas e frutas congeladas sem perder rotação",
      "Jarra de 3,2 L totais comporta grandes receitas de uma só vez",
      "Tampa com copo dosador generoso de 100 ml",
    ],
    contras: [
      "Ruído mais alto característico de motores de alta potência",
      "Confira voltagem (127V ou 220V) antes de concluir",
    ],
    ofertas: ofertasPadrao("Liquidificador Oster OLIQ610 1400W"),
    fonteEspecificacoes: "Ficha técnica oficial Oster Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "mondial-turbo-power-l-99",
    nome: "Liquidificador Mondial Turbo Power L-99 550W",
    marca: "Mondial",
    modelo: "L-99 FB",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Liquidificador de entrada popular no Brasil com 550 W, jarra de 2,2 L totais em San Cristal, filtro separador de sementes/bagaço e 3 velocidades + pulsar.",
    idealPara: "Uso cotidiano de sucos naturais, vitaminas e molhos com investimento enxuto.",
    especificacoes: [
      { chave: "Potência", valor: "550 W" },
      { chave: "Capacidade", valor: "2,2 L total (1,6 L úteis)" },
      { chave: "Velocidades", valor: "3 velocidades + Pulsar / Autolimpeza" },
      { chave: "Jarra / Lâminas", valor: "San Cristal com filtro + faca integrada em aço inox" },
    ],
    destaquesCurtos: ["550 W", "Filtro Incluso", "2,2 Litros"],
    pros: [
      "Acompanha filtro interno prático para sucos sem precisar coar à parte",
      "Leve, direto de operar e com copos de reposição fáceis de achar",
      "Boa opção para uso diário leve em apartamentos",
    ],
    contras: [
      "Não indicado para triturar grandes quantidades de gelo ou massas pesadas",
      "Lâminas fixas na jarra exigem cuidado extra na lavagem manual",
    ],
    ofertas: ofertasPadrao("Liquidificador Mondial Turbo Power L-99 550W"),
    fonteEspecificacoes: "Ficha técnica oficial Mondial Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "philips-walita-problend-ri2240",
    nome: "Liquidificador Philips Walita Série 5000 RI2240 (1200W)",
    marca: "Philips Walita",
    modelo: "RI2240",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Liquidificador de 1200 W com tecnologia ProBlend de 6 lâminas removíveis para fácil limpeza, jarra de 3 litros, 5 velocidades + pulsar e 2 anos de garantia.",
    idealPara: "Quem quer 1200 W com lâminas destacáveis que facilitam higienização completa e garantia de 2 anos.",
    especificacoes: [
      { chave: "Potência", valor: "1200 W" },
      { chave: "Capacidade", valor: "3 L total (2 L úteis)" },
      { chave: "Velocidades", valor: "5 velocidades + Pulsar / Gelo" },
      { chave: "Jarra / Lâminas", valor: "ProBlend 6 lâminas removíveis · Garantia 2 anos" },
    ],
    destaquesCurtos: ["1200 W", "6 Lâminas Removíveis", "Garantia 2 anos"],
    pros: [
      "Conjunto de 6 lâminas removíveis simplifica muito a lavagem sem acumular resíduos",
      "Potência de 1200 W com ótimo desempenho em vitaminas e gelo",
      "Garantia oficial de 2 anos Philips Walita",
    ],
    contras: [
      "Verifique corretamente a vedação da borracha ao remontar a base das lâminas",
      "Escolha a voltagem correta (127V ou 220V)",
    ],
    ofertas: ofertasPadrao("Liquidificador Philips Walita RI2240 1200W"),
    fonteEspecificacoes: "Ficha técnica oficial Philips Walita",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 9. CONTROLES SEM FIO (teclados / Games e Entretenimento)
  // ===========================================================================
  {
    id: "xbox-wireless-controller-carbon",
    nome: "Controle Sem Fio Xbox Carbon Black (Bluetooth / USB-C)",
    marca: "Microsoft Xbox",
    modelo: "Xbox Wireless Controller",
    categoriaSlug: "teclados",
    resumo:
      "Referência em compatibilidade nativa no Windows, Xbox Series X|S, Xbox One e Android via Bluetooth ou cabo USB-C, com gatilhos texturizados e D-pad híbrido.",
    idealPara: "Jogadores de PC e Xbox que querem plug-and-play imediato em praticamente todo jogo.",
    especificacoes: [
      { chave: "Compatibilidade", valor: "Windows 10/11, Xbox Series/One, Android e iOS" },
      { chave: "Conexão", valor: "Xbox Wireless, Bluetooth e USB-C" },
      { chave: "Analógicos / Alimentação", valor: "Tradicionais · 2 pilhas AA (ou kit bateria à parte)" },
      { chave: "Extras", valor: "Entrada P3 para headset e botão Share" },
    ],
    destaquesCurtos: ["Nativo PC/Xbox", "Bluetooth + USB-C", "P3 Integrado"],
    pros: [
      "Reconhecimento nativo imediato no Windows e Game Pass sem configurar emuladores",
      "Ergonomia assimétrica confortável com superfície texturizada nos gatilhos",
      "Uso de pilhas AA recarregáveis permite trocar em segundos sem perder vida útil de bateria interna",
    ],
    contras: [
      "Não utiliza analógicos Hall Effect nem traz cabo USB-C em todas as edições",
      "Bateria recarregável oficial (Play & Charge) vendida separadamente",
    ],
    ofertas: ofertasPadrao("Controle Sem Fio Xbox Carbon Black Original"),
    fonteEspecificacoes: "Ficha técnica oficial Microsoft Xbox Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "8bitdo-ultimate-2c-wireless",
    nome: "Controle 8BitDo Ultimate 2C Wireless (Hall Effect)",
    marca: "8BitDo",
    modelo: "Ultimate 2C Wireless",
    categoriaSlug: "teclados",
    resumo:
      "Gamepad sem fio focado em PC e Android com analógicos e gatilhos magnéticos Hall Effect (resistentes a drift), polling rate de 1.000 Hz no dongle 2,4 GHz e botões extras L4/R4.",
    idealPara: "Jogadores de PC que querem zero drift (Hall Effect), 1.000 Hz e bateria interna recarregável.",
    especificacoes: [
      { chave: "Compatibilidade", valor: "Windows PC (2,4 GHz / cabo) e Android (Bluetooth)" },
      { chave: "Conexão", valor: "Dongle 2,4 GHz (1.000 Hz), Bluetooth e USB-C" },
      { chave: "Analógicos / Alimentação", valor: "Hall Effect (anti-drift) · Bateria interna 480 mAh" },
      { chave: "Extras", valor: "Gatilhos Hall Effect + botões remapeáveis L4/R4" },
    ],
    destaquesCurtos: ["Hall Effect", "1.000 Hz 2,4 GHz", "Botões L4/R4"],
    pros: [
      "Sensores magnéticos Hall Effect nos analógicos e gatilhos reduzem drasticamente o risco de drift",
      "Dongle 2,4 GHz incluso entrega latência baixíssima (1.000 Hz) no PC",
      "Botões extras L4 e R4 nos ombros programáveis sem exigir software pesado",
    ],
    contras: [
      "Não é compatível nativamente com consoles Xbox ou PlayStation",
      "Não possui entrada P3 para fone de ouvido no controle",
    ],
    ofertas: ofertasPadrao("Controle 8BitDo Ultimate 2C Wireless"),
    fonteEspecificacoes: "Ficha técnica oficial 8BitDo",
    atualizadoEm: DATA_V2,
  },
  {
    id: "dualsense-ps5-branco",
    nome: "Controle Sony DualSense PS5 Sem Fio",
    marca: "Sony PlayStation",
    modelo: "DualSense CFI-ZCT1W",
    categoriaSlug: "teclados",
    resumo:
      "Controle oficial do PlayStation 5 com resposta tátil avançada, gatilhos adaptáveis de resistência variável, microfone embutido, touchpad e suporte crescente em jogos de PC.",
    idealPara: "Donos de PS5 e jogadores de PC que valorizam imersão de gatilhos adaptáveis e feedback háptico.",
    especificacoes: [
      { chave: "Compatibilidade", valor: "PS5, Windows PC (USB-C / Steam), macOS e Mobile" },
      { chave: "Conexão", valor: "Bluetooth 5.1 e USB-C" },
      { chave: "Analógicos / Alimentação", valor: "Simétricos · Bateria interna recarregável USB-C" },
      { chave: "Extras", valor: "Gatilhos adaptáveis, feedback háptico, mic e P3" },
    ],
    destaquesCurtos: ["Háptico PS5", "Gatilhos Adapt.", "USB-C"],
    pros: [
      "Feedback háptico e gatilhos adaptáveis oferecem imersão única nos títulos compatíveis",
      "Microfone integrado com botão físico de mudo direto no controle",
      "Excelente acabamento ergonômico com suporte oficial na Steam para PC",
    ],
    contras: [
      "No PC, recursos hápticos completos exigem uso via cabo USB-C em grande parte dos jogos",
      "Autonomia da bateria tende a ser menor quando vibração e gatilhos atuam no máximo",
    ],
    ofertas: ofertasPadrao("Controle Sony DualSense PS5 Original"),
    fonteEspecificacoes: "Ficha técnica oficial PlayStation Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 10. WEBCAMS E STREAMING (mouses / Games e Entretenimento)
  // ===========================================================================
  {
    id: "logitech-c920s-pro-hd",
    nome: "Webcam Logitech C920s Pro Full HD 1080p",
    marca: "Logitech",
    modelo: "C920s Pro HD",
    categoriaSlug: "mouses",
    resumo:
      "Clássica webcam Full HD 1080p a 30 fps com lente de vidro, foco automático preciso, correção automática de luz RightLight 2, dois microfones estéreo e tampa de privacidade.",
    idealPara: "Reuniões profissionais, aulas gravadas e streams de entrada buscando nitidez confiável.",
    especificacoes: [
      { chave: "Tipo", valor: "Webcam Full HD 1080p (30 fps · Lente de vidro)" },
      { chave: "Conexão", valor: "USB-A plug-and-play (Windows/macOS/ChromeOS)" },
      { chave: "Privacidade / Recursos", valor: "Tampa física de privacidade + autofoco + rosca tripé" },
      { chave: "Áudio", valor: "Microfone duplo integrado" },
    ],
    destaquesCurtos: ["1080p Lente Vidro", "Autofoco", "Tampa Física"],
    pros: [
      "Lente de vidro com autofoco mantém nitidez muito superior a webcams integradas de notebook",
      "Tampa física acoplável protege a privacidade fora das reuniões",
      "Base universal encaixa em monitores ou tripés com rosca padrão 1/4\"",
    ],
    contras: [
      "Limitada a 30 fps em 1080p (sem modo 60 fps nativo)",
      "Microfones integrados atendem chamadas, mas ficam atrás de um microfone USB dedicado",
    ],
    ofertas: ofertasPadrao("Webcam Logitech C920s Pro Full HD"),
    fonteEspecificacoes: "Ficha técnica oficial Logitech Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "logitech-brio-100",
    nome: "Webcam Logitech Brio 100 Full HD com Tampa",
    marca: "Logitech",
    modelo: "Brio 100",
    categoriaSlug: "mouses",
    resumo:
      "Webcam compacta Full HD 1080p com balanceamento automático de luz RightLight, obturador de privacidade deslizante integrado e microfone embutido.",
    idealPara: "Home office, aulas online e chamadas de vídeo com ótimo equilíbrio e design discreto.",
    especificacoes: [
      { chave: "Tipo", valor: "Webcam Full HD 1080p (30 fps · Foco fixo)" },
      { chave: "Conexão", valor: "USB-A plug-and-play (Windows/macOS/ChromeOS)" },
      { chave: "Privacidade / Recursos", valor: "Obturador deslizante embutido + RightLight" },
      { chave: "Áudio", valor: "Microfone integrado (alcance até 1 m)" },
    ],
    destaquesCurtos: ["1080p Compacta", "Tampa Embutida", "RightLight"],
    pros: [
      "Obturador deslizante integrado não se perde e fecha a câmera em um movimento",
      "RightLight melhora visivelmente a iluminação do rosto em escritórios pouco iluminados",
      "Leve, discreta e fácil de levar junto com o notebook",
    ],
    contras: [
      "Foco fixo (não ajusta foco automático para objetos mostrados muito de perto)",
      "Não possui rosca de tripé na base",
    ],
    ofertas: ofertasPadrao("Webcam Logitech Brio 100 Full HD"),
    fonteEspecificacoes: "Ficha técnica oficial Logitech Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "hyperx-solocast-usb",
    nome: "Microfone Condensador USB HyperX SoloCast",
    marca: "HyperX",
    modelo: "SoloCast",
    categoriaSlug: "mouses",
    resumo:
      "Microfone condensador USB cardioide compacto com sensor toque-para-mudo no topo com LED indicador, suporte inclinável e rosca nativa 3/8\" e 5/8\" para braços articulados.",
    idealPara: "Streamers, jogadores e trabalho remoto que querem voz limpa sem ocupar espaço na mesa.",
    especificacoes: [
      { chave: "Tipo", valor: "Microfone Condensador USB Cardioide (24-bit / 96 kHz)" },
      { chave: "Conexão", valor: "USB-C para USB-A (PC, Mac e PS5/PS4)" },
      { chave: "Privacidade / Recursos", valor: "Toque-para-mudo no topo com LED + rosca 3/8\" e 5/8\"" },
      { chave: "Compatibilidade", valor: "Certificado Discord e TeamSpeak" },
    ],
    destaquesCurtos: ["Cardioide USB", "Tap-to-Mute", "Rosca Braço"],
    pros: [
      "Qualidade de captação de voz muito clara em um corpo compacto e discreto",
      "Sensor capacitivo de mudo no topo com LED evita deixar o microfone aberto por engano",
      "Encaixe direto em braços articulados (3/8\" e 5/8\") sem adaptadores extras",
    ],
    contras: [
      "Não traz shock mount nem saída P2 de retorno no próprio microfone",
      "Na base original de mesa, pode captar vibrações de digitação forte no teclado",
    ],
    ofertas: ofertasPadrao("Microfone HyperX SoloCast USB"),
    fonteEspecificacoes: "Ficha técnica oficial HyperX Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 11. TRAVESSEIROS (moveis-e-colchoes)
  // ===========================================================================
  {
    id: "duoflex-nasa-viscoelastico",
    nome: "Travesseiro Duoflex NASA Viscoelástico",
    marca: "Duoflex",
    modelo: "NASA Viscoelástico",
    categoriaSlug: "moveis-e-colchoes",
    resumo:
      "Clássico travesseiro brasileiro em espuma viscoelástica 100% poliuretano automoldável que se adapta ao contorno cervical, com proteção antiácaro e capa removível.",
    idealPara: "Quem busca alívio de pressão na cervical e adaptação suave ao formato da cabeça.",
    especificacoes: [
      { chave: "Enchimento", valor: "Espuma viscoelástica (NASA) automoldável" },
      { chave: "Medidas / Altura", valor: "Padrão 50 × 70 cm (confira altura 10/13/14 cm)" },
      { chave: "Higienização", valor: "Capa removível lavável (espuma não vai à água)" },
      { chave: "Proteção", valor: "Tratamento antiácaros, fungos e bactérias" },
    ],
    destaquesCurtos: ["Espuma NASA", "Antiácaro", "Capa Lavável"],
    pros: [
      "Espuma viscoelástica distribui a pressão evitando pontos duros na orelha e pescoço",
      "Disponível em diferentes alturas para quem dorme de lado ou de costas",
      "Marca brasileira tradicional especializada em espumas ergonômicas",
    ],
    contras: [
      "O bloco de espuma viscoelástica não pode ser lavado na máquina (apenas a capa externa)",
      "Pode parecer mais firme em noites muito frias até aquecer com o calor corporal",
    ],
    ofertas: ofertasPadrao("Travesseiro Duoflex NASA Viscoelastico"),
    fonteEspecificacoes: "Ficha técnica oficial Duoflex Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "emma-antistress-travesseiro",
    nome: "Travesseiro Emma Espuma Ajustável (3 Camadas)",
    marca: "Emma",
    modelo: "Travesseiro Emma Original",
    categoriaSlug: "moveis-e-colchoes",
    resumo:
      "Travesseiro modular composto por 3 camadas independentes de espuma (Hypergel, suporte firme e viscoelástica) que podem ser removidas ou invertidas para ajustar altura e maciez.",
    idealPara: "Quem tem dificuldade em acertar a altura exata do travesseiro para dormir de lado, costas ou bruços.",
    especificacoes: [
      { chave: "Enchimento", valor: "3 camadas removíveis de espuma (ajustável)" },
      { chave: "Medidas / Altura", valor: "50 × 70 cm · Altura personalizável (1 a 3 camadas)" },
      { chave: "Higienização", valor: "Capa externa respirável com zíper lavável" },
      { chave: "Versatilidade", valor: "Adapta-se a todas as posições de sono" },
    ],
    destaquesCurtos: ["3 Camadas", "Altura Ajustável", "Capa Lavável"],
    pros: [
      "Remover uma camada resolve facilmente o problema de travesseiro alto ou baixo demais",
      "Permite virar o lado mais macio ou mais firme conforme sua preferência",
      "Capa respirável com zíper simples de retirar e lavar",
    ],
    contras: [
      "Investimento mais alto frente a travesseiros convencionais de fibra",
      "Espumas internas não podem ser lavadas diretamente na máquina",
    ],
    ofertas: ofertasPadrao("Travesseiro Emma Espuma 3 Camadas"),
    fonteEspecificacoes: "Ficha técnica oficial Emma Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "altenburg-suporte-firme",
    nome: "Travesseiro Altenburg Suporte Firme (Fibra Siliconizada)",
    marca: "Altenburg",
    modelo: "Suporte Firme",
    categoriaSlug: "moveis-e-colchoes",
    resumo:
      "Travesseiro em fibra de poliéster siliconizada de suporte firme, indicado especialmente para quem dorme de lado, totalmente lavável em máquina e inodoro.",
    idealPara: "Quem dorme de lado e faz questão de poder lavar o travesseiro inteiro na máquina.",
    especificacoes: [
      { chave: "Enchimento", valor: "Fibra siliconizada de poliéster (Suporte Firme)" },
      { chave: "Medidas / Altura", valor: "50 × 70 cm (alto / suporte firme)" },
      { chave: "Higienização", valor: "Lavável e secável em máquina (conforme etiqueta)" },
      { chave: "Proteção", valor: "Antialérgico e inodoro" },
    ],
    destaquesCurtos: ["Suporte Firme", "Lavável Máquina", "50 × 70 cm"],
    pros: [
      "Pode ser lavado integralmente na máquina seguindo as instruções da etiqueta",
      "Sustentação firme preenche bem o vão entre o ombro e a cabeça ao dormir de lado",
      "Não retém calor como blocos fechados de espuma",
    ],
    contras: [
      "Como toda fibra, tende a compactar gradualmente após meses de uso intenso",
      "Pode ficar alto demais para quem dorme de bruços",
    ],
    ofertas: ofertasPadrao("Travesseiro Altenburg Suporte Firme 50x70"),
    fonteEspecificacoes: "Ficha técnica oficial Altenburg Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 12. VENTILADORES SILENCIOSOS (moveis-e-colchoes)
  // ===========================================================================
  {
    id: "arno-ultra-silence-force-40cm",
    nome: "Ventilador de Mesa Arno Ultra Silence Force 40 cm",
    marca: "Arno",
    modelo: "VU40 / VF40",
    categoriaSlug: "moveis-e-colchoes",
    resumo:
      "Ventilador de 40 cm com 6 pás, 126 W de potência, 3 velocidades incluindo modo Eco Fresh/Silêncio Dormir e grade frontal removível para limpeza rápida.",
    idealPara: "Quartos e salas buscando forte vazão de ar com nível sonoro reduzido para dormir.",
    especificacoes: [
      { chave: "Diâmetro / Pás", valor: "40 cm · 6 pás aerodinâmicas" },
      { chave: "Potência", valor: "126 W · 3 velocidades" },
      { chave: "Recursos", valor: "Oscilação 80°, inclinação vertical e grade clicável" },
      { chave: "Voltagem", valor: "127V ou 220V (selecione no anúncio)" },
    ],
    destaquesCurtos: ["40 cm · 6 Pás", "Baixo Ruído", "126 W"],
    pros: [
      "Excelente equilíbrio entre vento forte na velocidade 3 e funcionamento suave na velocidade 1",
      "Grade frontal removível sem chaves agiliza a limpeza periódica das pás",
      "Consumo eficiente com boa durabilidade do conjunto motor/hélice",
    ],
    contras: [
      "Não é bivolt — confirme 127V ou 220V antes da compra",
      "Botão seletor na base (sem controle remoto nesta versão padrão)",
    ],
    ofertas: ofertasPadrao("Ventilador Arno Ultra Silence Force 40cm"),
    fonteEspecificacoes: "Ficha técnica oficial Arno Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "mondial-super-power-vsp-40",
    nome: "Ventilador de Mesa Mondial Super Power VSP-40 (40 cm)",
    marca: "Mondial",
    modelo: "VSP-40-B",
    categoriaSlug: "moveis-e-colchoes",
    resumo:
      "Ventilador de 40 cm com 140 W de potência, hélice de 6 pás, 3 velocidades, alça de transporte traseira e grade desmontável para limpeza.",
    idealPara: "Uso cotidiano em quartos, cozinhas e escritórios com ótimo custo-benefício.",
    especificacoes: [
      { chave: "Diâmetro / Pás", valor: "40 cm · 6 pás" },
      { chave: "Potência", valor: "140 W · 3 velocidades" },
      { chave: "Recursos", valor: "Oscilação horizontal, inclinação e alça de transporte" },
      { chave: "Voltagem", valor: "127V ou 220V (selecione no anúncio)" },
    ],
    destaquesCurtos: ["140 W", "40 cm · 6 Pás", "Mondial"],
    pros: [
      "Motor de 140 W entrega boa força de ventilação em ambientes quentes",
      "Fácil montagem sem ferramentas e ampla rede de assistência Mondial",
      "Grade frontal removível facilita manter as pás limpas",
    ],
    contras: [
      "Nível de ruído na velocidade máxima é superior ao da linha Silence da Arno",
      "Confira a voltagem correta antes de comprar",
    ],
    ofertas: ofertasPadrao("Ventilador Mondial Super Power VSP-40 40cm"),
    fonteEspecificacoes: "Ficha técnica oficial Mondial Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "wap-flow-turbo-8-pas",
    nome: "Ventilador WAP Flow Turbo 50 cm (8 Pás)",
    marca: "WAP",
    modelo: "Flow Turbo",
    categoriaSlug: "moveis-e-colchoes",
    resumo:
      "Ventilador de grande porte com hélice de 8 pás e 180 W de potência, pensado para salas amplas e ambientes muito quentes com versatilidade de mesa ou parede.",
    idealPara: "Salas maiores, varandas cobertas ou dias de calor extremo exigindo alta vazão de ar.",
    especificacoes: [
      { chave: "Diâmetro / Pás", valor: "50 cm · 8 pás (alta vazão)" },
      { chave: "Potência", valor: "180 W · 3 velocidades" },
      { chave: "Recursos", valor: "Uso em mesa ou parede + oscilação horizontal" },
      { chave: "Voltagem", valor: "127V ou 220V (selecione no anúncio)" },
    ],
    destaquesCurtos: ["50 cm · 8 Pás", "180 W", "Mesa/Parede"],
    pros: [
      "Hélice de 50 cm com 8 pás e 180 W movimenta grande volume de ar",
      "Base versátil permite apoiar em móveis ou fixar na parede",
      "Design robusto com alça para movimentação",
    ],
    contras: [
      "Tamanho de 50 cm ocupa bastante espaço em quartos pequenos",
      "Vazão elevada gera mais som de vento na velocidade máxima",
    ],
    ofertas: ofertasPadrao("Ventilador WAP Flow Turbo 8 Pas"),
    fonteEspecificacoes: "Ficha técnica oficial WAP Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 13. FECHADURAS DIGITAIS (casa-inteligente)
  // ===========================================================================
  {
    id: "intelbras-fr-101",
    nome: "Fechadura Digital de Sobrepor Intelbras FR 101",
    marca: "Intelbras",
    modelo: "FR 101",
    categoriaSlug: "casa-inteligente",
    resumo:
      "Fechadura digital de sobrepor com teclado touch luminoso para até 4 senhas numéricas, travamento automático por sensor, alarme antiarrombamento e alimentação por 4 pilhas AA.",
    idealPara: "Apartamentos e portas de madeira buscando instalação simples sem trocar a fechadura mecânica.",
    especificacoes: [
      { chave: "Instalação", valor: "Sobrepor (portas de 25 a 50 mm)" },
      { chave: "Abertura", valor: "Senha numérica (até 4 senhas · teclado touch)" },
      { chave: "Alimentação", valor: "4 pilhas AA + bornes de emergência 9V" },
      { chave: "Segurança", valor: "Travamento automático + alarme de porta aberta" },
    ],
    destaquesCurtos: ["Sobrepor", "Senha Touch", "Emergência 9V"],
    pros: [
      "Dispensa levar chaves no bolso e trava automaticamente ao fechar a porta",
      "Bornes externos para bateria 9V permitem destravar caso as pilhas acabem",
      "Assistência técnica e manuais amplamente difundidos no Brasil",
    ],
    contras: [
      "Não possui leitor de biometria, tag nem acesso remoto por aplicativo Wi-Fi",
      "Recomendada para ambientes internos ou cobertos (não expor diretamente à chuva)",
    ],
    ofertas: ofertasPadrao("Fechadura Digital Intelbras FR 101"),
    fonteEspecificacoes: "Ficha técnica oficial Intelbras Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "intelbras-ifr-1001",
    nome: "Fechadura Digital Smart Intelbras IFR 1001 (Izy Smart)",
    marca: "Intelbras",
    modelo: "IFR 1001",
    categoriaSlug: "casa-inteligente",
    resumo:
      "Fechadura digital de sobrepor compatível com o ecossistema Izy Smart (via hub Zigbee ICA 1001), permitindo gerenciar senhas temporárias para hóspedes/visitantes, registros de entrada e abertura por senha.",
    idealPara: "Imóveis de aluguel por temporada (Airbnb) ou casas que querem gestão de senhas pelo celular.",
    especificacoes: [
      { chave: "Instalação", valor: "Sobrepor (portas de 25 a 50 mm)" },
      { chave: "Abertura", valor: "Senha (até 100 senhas) + app Izy (com hub Zigbee)" },
      { chave: "Alimentação", valor: "4 pilhas AA + entrada emergência USB-C" },
      { chave: "Segurança", valor: "Travamento automático + função não perturbe" },
    ],
    destaquesCurtos: ["App Izy Smart", "100 Senhas", "USB-C Emerg."],
    pros: [
      "Cadastra até 100 senhas, incluindo senhas temporárias quando integrada ao hub Zigbee",
      "Entrada USB-C externa facilita energizar com power bank se as pilhas zerarem",
      "Mantém a facilidade de instalação de sobrepor da linha Intelbras",
    ],
    contras: [
      "Acesso remoto pela internet exige adquirir o Hub de Automação Zigbee separadamente",
      "Não conta com leitor biométrico de digital",
    ],
    ofertas: ofertasPadrao("Fechadura Digital Intelbras IFR 1001"),
    fonteEspecificacoes: "Ficha técnica oficial Intelbras Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "elsys-esf-de4000b",
    nome: "Fechadura Digital de Embutir Elsys ESF-DE4000B (Biometria)",
    marca: "Elsys",
    modelo: "ESF-DE4000B",
    categoriaSlug: "casa-inteligente",
    resumo:
      "Fechadura completa de embutir com maçaneta reversível e 5 modos de abertura: biometria, senha, cartão/tag RFID, chave mecânica de emergência e app (via Bluetooth/gateway).",
    idealPara: "Portas principais de entrada buscando biometria rápida na maçaneta e chave mecânica reserva.",
    especificacoes: [
      { chave: "Instalação", valor: "Embutir com maçaneta (portas de 35 a 50 mm)" },
      { chave: "Abertura", valor: "Biometria, senha, tag RFID, chave mecânica e app" },
      { chave: "Alimentação", valor: "4 pilhas AA + entrada emergência USB" },
      { chave: "Segurança", valor: "Senha falsa anti-espião + travamento automático" },
    ],
    destaquesCurtos: ["Biometria", "Embutir", "5 Modos"],
    pros: [
      "Leitor biométrico posicionado na própria maçaneta abre a porta em um movimento",
      "Mantém cilindro de chave física mecânica como backup de segurança",
      "Função senha protegida permite digitar números aleatórios antes/depois da senha real",
    ],
    contras: [
      "Instalação de embutir exige marcenaria/chaveiro capacitado para recortar a porta corretamente",
      "Uso remoto fora de casa via Wi-Fi depende de gateway compatível à parte",
    ],
    ofertas: ofertasPadrao("Fechadura Digital Elsys ESF-DE4000B Biometria"),
    fonteEspecificacoes: "Ficha técnica oficial Elsys Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 14. ALEXA, TOMADAS E LÂMPADAS SMART (casa-inteligente)
  // ===========================================================================
  {
    id: "echo-dot-5-geracao",
    nome: "Smart Speaker Amazon Echo Dot 5ª Geração com Alexa",
    marca: "Amazon",
    modelo: "Echo Dot 5ª Geração",
    categoriaSlug: "casa-inteligente",
    resumo:
      "Caixa de som inteligente com Alexa em português, áudio aprimorado frente à geração anterior, sensor de temperatura ambiente integrado e controle de casa inteligente por voz.",
    idealPara: "Centralizar comandos de voz da casa, alarmes, música no quarto/sala e rotinas Alexa.",
    especificacoes: [
      { chave: "Tipo", valor: "Smart Speaker com Alexa + sensor de temperatura" },
      { chave: "Conectividade", valor: "Wi-Fi Dual Band + Bluetooth" },
      { chave: "Alimentação", valor: "Fonte bivolt inclusa (uso na tomada)" },
      { chave: "Privacidade", valor: "Botão físico para desligar os microfones" },
    ],
    destaquesCurtos: ["Alexa PT-BR", "Sensor Temp.", "Botão Mute"],
    pros: [
      "Reconhecimento de voz preciso em português e integração nativa com marcas smart do Brasil",
      "Sensor de temperatura interno permite criar rotinas automáticas com ventilador ou ar-condicionado",
      "Botão físico corta eletronicamente a captação de microfone quando desejado",
    ],
    contras: [
      "Funciona apenas conectada na tomada (não possui bateria interna)",
      "Não possui saída P2 de áudio nesta 5ª geração (apenas Bluetooth)",
    ],
    ofertas: ofertasPadrao("Amazon Echo Dot 5 Geracao Alexa"),
    fonteEspecificacoes: "Ficha técnica oficial Amazon Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "positivo-smart-plug-wifi-16a",
    nome: "Tomada Inteligente Positivo Casa Inteligente Wi-Fi 16A",
    marca: "Positivo Casa Inteligente",
    modelo: "Smart Plug Wi-Fi Max 16A",
    categoriaSlug: "casa-inteligente",
    resumo:
      "Plugue inteligente padrão brasileiro NBR 14136 de até 16 A (bivolt), com monitoramento de consumo elétrico em tempo real no app, agendamento e compatibilidade Alexa/Google.",
    idealPara: "Automatizar cafeteiras, ventiladores, luminárias e acompanhar consumo em kWh no celular.",
    especificacoes: [
      { chave: "Tipo", valor: "Tomada Smart Wi-Fi 16 A com medidor de consumo" },
      { chave: "Conectividade", valor: "Wi-Fi 2,4 GHz (dispensa hub) · Alexa e Google" },
      { chave: "Alimentação", valor: "Bivolt (100–240 V · até 16 A / pino 20A/10A)" },
      { chave: "Segurança", valor: "Certificação Anatel + botão liga/desliga físico" },
    ],
    destaquesCurtos: ["Até 16 A", "Mede Consumo", "Alexa/Google"],
    pros: [
      "Suporta até 16 A, mais seguro que plugues simples de 10 A em eletroportáteis compatíveis",
      "Exibe histórico de consumo energético (kWh) diretamente no aplicativo",
      "Configuração rápida direto no Wi-Fi 2,4 GHz sem exigir central separada",
    ],
    contras: [
      "Não conecte aparelhos que ultrapassem a corrente/potência nominal especificada no manual",
      "Requer rede Wi-Fi 2,4 GHz (não opera em 5 GHz puro)",
    ],
    ofertas: ofertasPadrao("Tomada Inteligente Positivo Smart Plug 16A"),
    fonteEspecificacoes: "Ficha técnica oficial Positivo Casa Inteligente",
    atualizadoEm: DATA_V2,
  },
  {
    id: "intelbras-ews-410-lampada-smart",
    nome: "Lâmpada LED Smart Wi-Fi Intelbras EWS 410 (10W RGB)",
    marca: "Intelbras",
    modelo: "EWS 410",
    categoriaSlug: "casa-inteligente",
    resumo:
      "Lâmpada LED inteligente bivolt padrão E27 de 10 W (803 lúmens) com ajuste de branco quente/frio (2700K–6500K), 16 milhões de cores RGB e suporte a Alexa e Google.",
    idealPara: "Criar cenas de estudo (luz branca) e descanso noturno (luz quente) por voz ou horário.",
    especificacoes: [
      { chave: "Tipo", valor: "Lâmpada Smart LED 10 W · 803 lm (E27)" },
      { chave: "Conectividade", valor: "Wi-Fi 2,4 GHz (app Izy Smart · Alexa e Google)" },
      { chave: "Alimentação", valor: "Bivolt automático (100–240 V)" },
      { chave: "Iluminação", valor: "Branco 2700K–6500K + 16 milhões de cores RGB" },
    ],
    destaquesCurtos: ["10 W · 803 lm", "2700K–6500K", "RGB + Voz"],
    pros: [
      "Ajuste de temperatura do branco (quente para relaxar, fria para trabalhar) é o recurso mais útil no dia a dia",
      "Dispensa hub e permite programar acendimento automático em viagens",
      "Soquete E27 padrão brasileiro compatível com luminárias e abajures comuns",
    ],
    contras: [
      "Se o interruptor físico da parede ficar desligado, a lâmpada fica offline até religar",
      "Fluxo de 803 lm funciona melhor em quartos, escritórios e abajures (salas grandes pedem 2+ unidades)",
    ],
    ofertas: ofertasPadrao("Lampada Smart Wi-Fi Intelbras EWS 410"),
    fonteEspecificacoes: "Ficha técnica oficial Intelbras Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 15. SUPORTES ARTICULADOS MONITOR E NOTEBOOK (escritorio)
  // ===========================================================================
  {
    id: "elg-f80n-suporte-pistao",
    nome: "Suporte Articulado a Gás ELG F80N para 1 Monitor (17\" a 35\")",
    marca: "ELG",
    modelo: "F80N",
    categoriaSlug: "escritorio",
    resumo:
      "Braço articulado de mesa com pistão a gás, padrão VESA 75×75 e 100×100, suporte para monitores de 2 kg a 9 kg, rotação 360° (retrato/paisagem) e organizador de cabos.",
    idealPara: "Liberar espaço sob o monitor e ajustar a tela exatamente na altura ergonômica dos olhos.",
    especificacoes: [
      { chave: "Compatibilidade", valor: "1 monitor de 17\" a 35\" · VESA 75×75 / 100×100" },
      { chave: "Carga suportada", valor: "2 kg a 9 kg (pistão a gás ajustável)" },
      { chave: "Fixação", valor: "Morsa na borda da mesa ou parafuso (serra-copo)" },
      { chave: "Movimentos", valor: "Altura, inclinação, giro lateral e rotação 360°" },
    ],
    destaquesCurtos: ["Pistão a Gás", "2 a 9 kg", "VESA 75/100"],
    pros: [
      "Remove a base original da mesa, liberando amplo espaço para teclado e cadernos",
      "Permite girar o monitor 90° na vertical para leitura de código e documentos",
      "Organizador embutido no braço esconde os cabos HDMI e energia",
    ],
    contras: [
      "Requer monitor com furação VESA traseira e peso mínimo de 2 kg para o pistão equilibrar",
      "Verifique se a borda traseira da sua mesa permite encaixar a morsa",
    ],
    ofertas: ofertasPadrao("Suporte Articulado ELG F80N Pistao a Gas"),
    fonteEspecificacoes: "Ficha técnica oficial ELG Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "elg-f160n-duplo-pistao",
    nome: "Suporte Articulado Duplo a Gás ELG F160N para 2 Monitores",
    marca: "ELG",
    modelo: "F160N",
    categoriaSlug: "escritorio",
    resumo:
      "Braço articulado duplo com dois pistões a gás independentes em uma única base de mesa, suportando dois monitores de 17\" a 27\" (2 a 9 kg cada) com VESA 75/100.",
    idealPara: "Setups de produtividade com dois monitores alinhados lado a lado em mesa limpa.",
    especificacoes: [
      { chave: "Compatibilidade", valor: "2 monitores de 17\" a 27\" · VESA 75×75 / 100×100" },
      { chave: "Carga suportada", valor: "2 kg a 9 kg em cada braço" },
      { chave: "Fixação", valor: "Base única por morsa ou furo na mesa" },
      { chave: "Movimentos", valor: "Ajuste independente de altura, giro e rotação 360°" },
    ],
    destaquesCurtos: ["2 Monitores", "Pistão Duplo", "2–9 kg/braço"],
    pros: [
      "Alinha dois monitores na mesma altura exata ocupando apenas um ponto da mesa",
      "Permite usar um monitor na horizontal e o segundo na vertical facilmente",
      "Construção robusta em alumínio e aço com canaletas de cabos",
    ],
    contras: [
      "Mesas muito finas de MDP oco exigem placa de reforço sob a morsa devido ao peso duplo",
      "Exige folga atrás da mesa para articular os braços corretamente",
    ],
    ofertas: ofertasPadrao("Suporte Articulado Duplo ELG F160N"),
    fonteEspecificacoes: "Ficha técnica oficial ELG Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "reliza-suporte-notebook-aluminio",
    nome: "Suporte Ergonômico Dobrável para Notebook em Alumínio",
    marca: "Reliza",
    modelo: "Suporte Alumínio Regulável",
    categoriaSlug: "escritorio",
    resumo:
      "Suporte portátil dobrável em liga de alumínio com 6 níveis de regulagem de altura/inclinação, proteções de silicone antiderrapante e abertura inferior para ventilação do notebook.",
    idealPara: "Quem trabalha com notebook sem monitor externo e precisa elevar a tela à linha dos olhos.",
    especificacoes: [
      { chave: "Compatibilidade", valor: "Notebooks e tablets de 10\" a 17\"" },
      { chave: "Carga suportada", valor: "Estrutura em liga de alumínio com silicone" },
      { chave: "Fixação", valor: "Apoio livre dobrável (cabe na mochila)" },
      { chave: "Movimentos", valor: "6 níveis de elevação ergonômica + ventilação livre" },
    ],
    destaquesCurtos: ["Alumínio Dobrável", "6 Níveis", "Portátil"],
    pros: [
      "Reduz dor cervical ao elevar a tela do notebook à altura correta (use com teclado externo)",
      "Base vazada melhora a circulação de ar nas entradas inferiores de refrigeração",
      "Dobra fino o suficiente para ir na mochila de trabalho ou faculdade",
    ],
    contras: [
      "Para postura realmente ergonômica, deve ser combinado com teclado e mouse externos",
      "Não substitui um braço articulado se você usa monitor grande",
    ],
    ofertas: ofertasPadrao("Suporte Notebook Aluminio Dobravel Ergonomico"),
    fonteEspecificacoes: "Especificações técnicas de referência (alinhamento NR-17)",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 16. ESTAÇÕES E ORGANIZAÇÃO HOME OFFICE (escritorio)
  // ===========================================================================
  {
    id: "logitech-mk235-combo-sem-fio",
    nome: "Kit Teclado e Mouse Sem Fio Logitech MK235 (ABNT2)",
    marca: "Logitech",
    modelo: "MK235",
    categoriaSlug: "escritorio",
    resumo:
      "Conjunto sem fio 2,4 GHz (um único receptor USB) com teclado completo padrão brasileiro ABNT2 resistente a respingos, mouse óptico ambidestro e autonomia de longa duração a pilhas.",
    idealPara: "Home office, estudos com suporte de notebook e quem quer mesa livre de fios com Ç nativo.",
    especificacoes: [
      { chave: "Tipo", valor: "Kit Teclado Full Size ABNT2 + Mouse sem fio" },
      { chave: "Conexão", valor: "Receptor USB Nano 2,4 GHz (alcance 10 m)" },
      { chave: "Autonomia / Proteção", valor: "Até 36 meses teclado / 12 meses mouse · Antirespingos" },
      { chave: "Compatibilidade", valor: "Windows, Linux e ChromeOS" },
    ],
    destaquesCurtos: ["ABNT2 c/ Ç", "1 Receptor USB", "Longa Pilha"],
    pros: [
      "Layout ABNT2 completo com teclado numérico e tecla Ç nativa",
      "Apenas um receptor USB conecta teclado e mouse simultaneamente",
      "Excelente durabilidade de pilhas e teclas resistentes a desgaste",
    ],
    contras: [
      "Não possui conexão Bluetooth (requer porta USB-A livre ou adaptador)",
      "Teclado de membrana padrão sem retroiluminação",
    ],
    ofertas: ofertasPadrao("Kit Teclado e Mouse Sem Fio Logitech MK235 ABNT2"),
    fonteEspecificacoes: "Ficha técnica oficial Logitech Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "xiaomi-mi-computer-monitor-light-bar",
    nome: "Luminária de Monitor Xiaomi Mi Computer Monitor Light Bar",
    marca: "Xiaomi",
    modelo: "MJGJD01YL",
    categoriaSlug: "escritorio",
    resumo:
      "Barra de luz LED acoplada por contrapeso magnético no topo do monitor, com óptica assimétrica que ilumina a mesa sem criar reflexo na tela, índice Ra95 e controle giratório sem fio.",
    idealPara: "Quem trabalha ou estuda à noite e quer iluminar cadernos e teclado sem cansar os olhos.",
    especificacoes: [
      { chave: "Tipo", valor: "Luminária LED assimétrica para monitor (CRI Ra95)" },
      { chave: "Conexão", valor: "Alimentação USB-C + controle giratório 2,4 GHz" },
      { chave: "Autonomia / Proteção", valor: "Corpo metálico · Ajuste 2700K–6500K sem reflexo" },
      { chave: "Compatibilidade", valor: "Monitores planos até 32 mm de espessura" },
    ],
    destaquesCurtos: ["Zero Reflexo", "CRI Ra95", "Controle Wireless"],
    pros: [
      "Feixe assimétrico ilumina teclado e mesa sem ofuscar o visor do monitor",
      "Controle giratório sem fio na mesa regula brilho e temperatura da luz em segundos",
      "Não ocupa nenhum centímetro útil da superfície da escrivaninha",
    ],
    contras: [
      "Não encaixa bem em telas de notebook ultrafinas nem em monitores curvos muito espessos",
      "Controle giratório utiliza 2 pilhas AAA (confira se acompanham na caixa)",
    ],
    ofertas: ofertasPadrao("Luminaria Monitor Xiaomi Mi Light Bar"),
    fonteEspecificacoes: "Ficha técnica oficial Xiaomi",
    atualizadoEm: DATA_V2,
  },
  {
    id: "iclamper-energia-5-tomadas",
    nome: "Filtro de Linha DPS iCLAMPER Energia 5 Tomadas",
    marca: "CLAMPER",
    modelo: "iCLAMPER Energia 5",
    categoriaSlug: "escritorio",
    resumo:
      "Dispositivo de Proteção contra Surtos (DPS Classe III) com filtro EMI/RFI, 5 tomadas padrão brasileiro 10 A, chave microdisjuntora rearmável (dispensa fusível) e bivolt automático.",
    idealPara: "Proteger notebook, monitor, roteador e carregadores contra raios e picos da rede elétrica.",
    especificacoes: [
      { chave: "Tipo", valor: "Filtro de Linha com DPS Classe III (5 tomadas 10A)" },
      { chave: "Conexão", valor: "Padrão NBR 14136 · Cabo de 1 metro · Bivolt" },
      { chave: "Autonomia / Proteção", valor: "Chave disjuntora rearmável + varistores/centelhador" },
      { chave: "Compatibilidade", valor: "127V (até 1270 W) ou 220V (até 2200 W)" },
    ],
    destaquesCurtos: ["DPS Real", "5 Tomadas", "Sem Fusível"],
    pros: [
      "Proteção DPS real contra surtos e oscilações — muito superior a extensões comuns",
      "Microdisjuntor rearmável dispensa procurar fusíveis queimados",
      "Funciona mesmo em instalações antigas sem aterramento (com proteção ainda maior quando aterrado)",
    ],
    contras: [
      "Não possui bateria interna (se acabar a luz, o equipamento desliga — para backup use nobreak)",
      "Limite de 10 A (não ligar aparelhos de pino 20 A como micro-ondas ou air fryers pesadas)",
    ],
    ofertas: ofertasPadrao("Filtro de Linha iClamper Energia 5 Tomadas"),
    fonteEspecificacoes: "Ficha técnica oficial CLAMPER Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 17. ESCOVAS SECADORAS E CHAPINHAS (beleza)
  // ===========================================================================
  {
    id: "mondial-black-rose-es-14",
    nome: "Escova Secadora Mondial Black Rose Argan ES-14 (1200W)",
    marca: "Mondial",
    modelo: "ES-14",
    categoriaSlug: "beleza",
    resumo:
      "Escova secadora 3 em 1 (seca, alisa e modela) de 1200 W com revestimento cerâmico com óleo de argan, cerdas mistas flexíveis, 3 temperaturas e cabo giratório 360°.",
    idealPara: "Agilizar a escovação cotidiana com uma única mão em cabelos úmidos.",
    especificacoes: [
      { chave: "Potência", valor: "1200 W" },
      { chave: "Tipo / Revestimento", valor: "Escova Secadora · Cerâmica com Argan" },
      { chave: "Ajustes", valor: "3 temperaturas + cabo giratório 360°" },
      { chave: "Voltagem", valor: "127V ou 220V (selecione no anúncio)" },
    ],
    destaquesCurtos: ["1200 W", "3 em 1", "Cabo 360°"],
    pros: [
      "Seca e modela ao mesmo tempo com apenas uma mão, economizando tempo na rotina",
      "Formato oval facilita dar volume na raiz e modelar pontas",
      "Cabo giratório 360° evita enrolar o fio durante o uso",
    ],
    contras: [
      "Não é bivolt nesta versão ES-14 — atenção à voltagem no anúncio",
      "Para maior durabilidade, retire sempre o excesso de água com toalha antes de usar",
    ],
    ofertas: ofertasPadrao("Escova Secadora Mondial Black Rose ES-14 1200W"),
    fonteEspecificacoes: "Ficha técnica oficial Mondial Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "taiff-ceramica-chapa-180",
    nome: "Prancha Chapinha Taiff Cerâmica 180 °C Bivolt",
    marca: "Taiff",
    modelo: "Chapa Cerâmica 180°C",
    categoriaSlug: "beleza",
    resumo:
      "Prancha alisadora clássica da Taiff com aquecimento cerâmico PTC estável a 180 °C, bivolt automático, leve e compacta para retoques e viagens.",
    idealPara: "Uso doméstico frequente e viagens com temperatura constante de 180 °C sem complicação.",
    especificacoes: [
      { chave: "Potência", valor: "42 W (aquecimento cerâmico PTC · 180 °C)" },
      { chave: "Tipo / Revestimento", valor: "Prancha Chapinha · Perfil Cerâmico" },
      { chave: "Ajustes", valor: "Temperatura constante 180 °C · Cabo 1,8 m" },
      { chave: "Voltagem", valor: "Bivolt automático (127V / 220V)" },
    ],
    destaquesCurtos: ["180 °C PTC", "Bivolt Auto", "Taiff"],
    pros: [
      "Bivolt automático — segura para levar em viagens por todo o Brasil",
      "Aquecimento cerâmico PTC mantém 180 °C constantes sem picos excessivos",
      "Reputação consolidada de longa durabilidade da Taiff",
    ],
    contras: [
      "Sem visor ou seletor variável de temperatura (fixa em 180 °C)",
      "Não deve ser utilizada em cabelos molhados (use apenas em fios secos com protetor térmico)",
    ],
    ofertas: ofertasPadrao("Chapinha Prancha Taiff Ceramica 180 Bivolt"),
    fonteEspecificacoes: "Ficha técnica oficial Taiff Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "britania-soft-bec02",
    nome: "Escova Secadora Britânia Soft BEC02 (1200W / Bivolt)",
    marca: "Britânia",
    modelo: "BEC02",
    categoriaSlug: "beleza",
    resumo:
      "Escova secadora bivolt (chave seletora) de 1200 W com revestimento cerâmico, tecnologia Natural Care (íons tourmaline), 3 temperaturas e 2 velocidades.",
    idealPara: "Quem busca uma escova secadora versátil com opção bivolt para casa e viagens.",
    especificacoes: [
      { chave: "Potência", valor: "1200 W (127V / 220V via chave seletora)" },
      { chave: "Tipo / Revestimento", valor: "Escova Secadora · Cerâmica + Íons Tourmaline" },
      { chave: "Ajustes", valor: "3 temperaturas, 2 velocidades e cabo 360°" },
      { chave: "Voltagem", valor: "Bivolt manual (confirme a chave antes de ligar)" },
    ],
    destaquesCurtos: ["Bivolt", "1200 W", "Tourmaline"],
    pros: [
      "Opção bivolt facilita levar a escova para viagens sem medo da voltagem do hotel",
      "Íons tourmaline ajudam a reduzir estática e frizz após a secagem",
      "Cerdas com pontas emborrachadas oferecem maior conforto no couro cabeludo",
    ],
    contras: [
      "Chave seletora de voltagem é manual — verifique sempre antes de plugar na tomada",
      "Corpo um pouco mais largo para cabelos curtíssimos",
    ],
    ofertas: ofertasPadrao("Escova Secadora Britania Soft BEC02 Bivolt"),
    fonteEspecificacoes: "Ficha técnica oficial Britânia Brasil",
    atualizadoEm: DATA_V2,
  },

  // ===========================================================================
  // 18. BARBEADORES E APARADORES ELÉTRICOS (beleza)
  // ===========================================================================
  {
    id: "philips-oneblade-qp2724",
    nome: "Aparador e Barbeador Philips OneBlade QP2724 (Seco e Molhado)",
    marca: "Philips",
    modelo: "OneBlade QP2724",
    categoriaSlug: "beleza",
    resumo:
      "Aparador híbrido bivolt à prova d'água para aparar, contornar e barbear rente sem irritar a pele sensível, acompanhando pentes para barba e recarga prática.",
    idealPara: "Quem busca versatilidade para desenhar e aparar a barba no chuveiro sem irritação de lâmina comum.",
    especificacoes: [
      { chave: "Uso", valor: "Seco e molhado (100% à prova d'água)" },
      { chave: "Alimentação", valor: "Sem fio · Bateria recarregável (Bivolt)" },
      { chave: "Lâminas / Pentes", valor: "Lâmina OneBlade dupla face + 3 pentes (1, 3 e 5 mm)" },
      { chave: "Manutenção", valor: "Refil de lâmina substituível (~4 meses de uso)" },
    ],
    destaquesCurtos: ["Seco/Molhado", "Sem Fio", "Contorno Preciso"],
    pros: [
      "Não raspa tão rente quanto navalha tradicional, reduzindo pelos encravados e irritação",
      "Pode ser usado com espuma ou direto no chuveiro com limpeza sob água corrente",
      "Lâmina dupla face facilita desenhar contornos da barba com precisão",
    ],
    contras: [
      "Exige compra periódica de refis de lâmina OneBlade (custo recorrente)",
      "Não entrega o acabamento 'liso espelho' de lâmina manual para quem prefere rosto 100% zerado",
    ],
    ofertas: ofertasPadrao("Philips OneBlade QP2724 Original"),
    fonteEspecificacoes: "Ficha técnica oficial Philips Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "philips-multigroom-mg3711",
    nome: "Aparador de Pelos Philips Multigroom MG3711 (6 em 1)",
    marca: "Philips",
    modelo: "MG3711/15",
    categoriaSlug: "beleza",
    resumo:
      "Aparador multifunção sem fio bivolt com lâminas de aço autoafiáveis que não precisam de óleo, 6 acessórios para barba e nariz/orelhas e até 60 minutos de bateria.",
    idealPara: "Quem quer um kit econômico de manutenção completa sem custo recorrente de refis de lâmina.",
    especificacoes: [
      { chave: "Uso", valor: "Uso a seco (acessórios laváveis em água)" },
      { chave: "Alimentação", valor: "Sem fio · Até 60 min (Bivolt)" },
      { chave: "Lâminas / Pentes", valor: "Lâminas autoafiáveis + 4 pentes + aparador nariz" },
      { chave: "Manutenção", valor: "Dispensa lubrificação constante e troca de refis" },
    ],
    destaquesCurtos: ["6 em 1", "Autoafiável", "60 min Bateria"],
    pros: [
      "Lâminas de aço autoafiáveis dispensam comprar refis periódicos",
      "Já inclui aparador rotativo para pelos do nariz e orelhas + 4 pentes de barba",
      "Garantia oficial Philips de 2 anos",
    ],
    contras: [
      "Não deve ser usado embaixo do chuveiro (apenas os pentes e cabeças destacáveis são laváveis)",
      "Tempo de recarga completa é longo (~16 horas) — carregue de véspera",
    ],
    ofertas: ofertasPadrao("Aparador de Pelos Philips Multigroom MG3711"),
    fonteEspecificacoes: "Ficha técnica oficial Philips Brasil",
    atualizadoEm: DATA_V2,
  },
  {
    id: "wahl-home-cut-basic",
    nome: "Máquina de Cortar Cabelo Wahl Home Cut Basic (Com Fio)",
    marca: "Wahl",
    modelo: "Home Cut Basic",
    categoriaSlug: "beleza",
    resumo:
      "Máquina de corte residencial com motor eletromagnético potente de uso contínuo com fio, lâminas em aço de alto carbono autoafiáveis, alavanca de altura e 8 pentes guia.",
    idealPara: "Cortar cabelo em casa com potência constante sem nunca ficar sem bateria no meio do corte.",
    especificacoes: [
      { chave: "Uso", valor: "Corte de cabelo a seco (com fio)" },
      { chave: "Alimentação", valor: "Com fio (127V ou 220V — confirme no anúncio)" },
      { chave: "Lâminas / Pentes", valor: "Aço alto carbono + 8 pentes guia + tesoura/pente" },
      { chave: "Manutenção", valor: "Acompanha óleo lubrificante e escova de limpeza" },
    ],
    destaquesCurtos: ["Motor Wahl", "8 Pentes Guia", "Uso Contínuo"],
    pros: [
      "Motor com fio mantém a mesma força do início ao fim do corte",
      "Alavanca lateral de ajuste fino facilita fazer degradês e acabamentos em casa",
      "Kit completo já vem com pentes guia variados, óleo e protetor de lâmina",
    ],
    contras: [
      "Não é bivolt e requer cabo conectado durante o uso",
      "Mais pesada e ruidosa do que aparadores pequenos de barba a bateria",
    ],
    ofertas: ofertasPadrao("Maquina de Cortar Cabelo Wahl Home Cut Basic"),
    fonteEspecificacoes: "Ficha técnica oficial Wahl Brasil",
    atualizadoEm: DATA_V2,
  },
]
