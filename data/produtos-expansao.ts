import type { OfertaAfiliado, ProdutoCatalogo } from "@/lib/validators/catalogo"

function ofertasPadrao(termoBusca: string): OfertaAfiliado[] {
  return [
    {
      lojaId: "mercadolivre",
      termoBusca,
      statusLink: "busca_oficial_pendente",
    },
    {
      lojaId: "shopee",
      termoBusca,
      statusLink: "busca_oficial_pendente",
    },
    {
      lojaId: "amazon",
      termoBusca,
      statusLink: "busca_oficial_pendente",
    },
  ]
}

const DATA_EXPANSAO = "2026-12-25"

export const produtosExpansaoBase: ProdutoCatalogo[] = [
  // ===========================================================================
  // 1. MÓVEIS E COLCHÕES (3 modelos reais certificados Inmetro)
  // ===========================================================================
  {
    id: "emma-original-colchao",
    nome: "Colchão Emma Original",
    marca: "Emma",
    modelo: "Emma Original",
    categoriaSlug: "moveis-e-colchoes",
    resumo:
      "Colchão em espuma multicamadas (espuma viscoelástica + Airgocell + base de suporte), entregue a vácuo na caixa com capa removível lavável e certificação Inmetro.",
    idealPara: "Casais e quem busca redução de transferência de movimento com capa lavável.",
    especificacoes: [
      { chave: "Estrutura", valor: "Híbrido (3 camadas de espuma tecnológica)" },
      { chave: "Altura", valor: "25 cm" },
      { chave: "Suporte de peso", valor: "Até 130 kg por lado" },
      { chave: "Certificação", valor: "Inmetro · Capa removível lavável" },
    ],
    destaquesCurtos: ["25 cm", "Até 130 kg/lado", "Capa lavável"],
    pros: [
      "Camada viscoelástica ajuda a reduzir a transferência de movimentos entre o casal",
      "Capa superior com zíper removível facilita a higienização periódica",
      "Entrega compactada na caixa facilita passagem por elevadores e escadas estreitas",
    ],
    contras: [
      "Exige aguardar a expansão total da espuma após abrir a embalagem a vácuo",
      "Conforto intermediário pode parecer macio para quem prefere colchão ortopédico rígido",
    ],
    ofertas: ofertasPadrao("Colchao Emma Original"),
    fonteEspecificacoes: "Ficha técnica oficial Emma Colchões Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "ortobom-physical-spring",
    nome: "Colchão Ortobom Physical Spring Molas Ensacadas",
    marca: "Ortobom",
    modelo: "Physical Spring",
    categoriaSlug: "moveis-e-colchoes",
    resumo:
      "Colchão de molas ensacadas individualmente com pillow em espuma de alta performance, tecido em malha e certificação Inmetro para uso diário.",
    idealPara: "Quem prefere o suporte tradicional de molas ensacadas com boa ventilação.",
    especificacoes: [
      { chave: "Estrutura", valor: "Molas Ensacadas individualmente" },
      { chave: "Altura", valor: "26 cm" },
      { chave: "Suporte de peso", valor: "Até 120 kg por pessoa" },
      { chave: "Certificação", valor: "Selo Inmetro · Tecnologia No Turn" },
    ],
    destaquesCurtos: ["Molas Ensacadas", "26 cm", "Até 120 kg"],
    pros: [
      "Molas ensacadas individualmente minimizam o balanço ao virar durante a noite",
      "Sistema No Turn dispensa virar o colchão de cabeça para baixo (basta girar)",
      "Forte presença de assistência e disponibilidade em múltiplos tamanhos no Brasil",
    ],
    contras: [
      "Não é compactado na caixa — confira largura de portas e elevador antes da compra",
      "Confira sempre o tamanho exato (Solteiro, Casal, Queen ou King) no anúncio",
    ],
    ofertas: ofertasPadrao("Colchao Ortobom Physical Spring Molas Ensacadas"),
    fonteEspecificacoes: "Ficha técnica oficial Ortobom Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "castor-silver-star-d33",
    nome: "Colchão Castor Silver Star Espuma D33",
    marca: "Castor",
    modelo: "Silver Star D33",
    categoriaSlug: "moveis-e-colchoes",
    resumo:
      "Colchão de espuma selada D33 dupla face da Castor, voltado para quem busca firmeza equilibrada, durabilidade clássica e certificação Inmetro.",
    idealPara: "Quem prefere firmeza consistente em espuma D33 e uso nos dois lados.",
    especificacoes: [
      { chave: "Estrutura", valor: "Espuma D33 certificada (Dupla face)" },
      { chave: "Altura", valor: "20 cm" },
      { chave: "Suporte de peso", valor: "Até 100 kg por pessoa" },
      { chave: "Certificação", valor: "Selo Inmetro e Pró-Espuma" },
    ],
    destaquesCurtos: ["Espuma D33", "Dupla Face", "Selo Inmetro"],
    pros: [
      "Construção dupla face permite virar o colchão periodicamente para desgaste uniforme",
      "Espuma D33 certificada oferece sustentação firme sem afundamento excessivo",
      "Boa opção para quartos de apoio, jovens e adultos dentro do limite de 100 kg",
    ],
    contras: [
      "Suporte de 100 kg por pessoa exige avaliar D45 ou molas para usuários acima dessa faixa",
      "Altura de 20 cm é mais baixa do que modelos com pillow top espesso",
    ],
    ofertas: ofertasPadrao("Colchao Castor Silver Star Espuma D33"),
    fonteEspecificacoes: "Ficha técnica oficial Colchões Castor",
    atualizadoEm: DATA_EXPANSAO,
  },

  // ===========================================================================
  // 2. CASA INTELIGENTE E SEGURANÇA (3 câmeras Wi-Fi reais)
  // ===========================================================================
  {
    id: "intelbras-im3-c",
    nome: "Câmera Wi-Fi Interna Intelbras iM3 C Full HD",
    marca: "Intelbras",
    modelo: "iM3 C",
    categoriaSlug: "casa-inteligente",
    resumo:
      "Câmera interna compacta Full HD 1080p com amplo campo de visão, áudio bidirecional, gravação em cartão microSD e suporte no app Mibo Smart.",
    idealPara: "Monitoramento interno de sala, quarto de bebê ou pets com aplicativo em português.",
    especificacoes: [
      { chave: "Resolução", valor: "Full HD 1080p" },
      { chave: "Uso", valor: "Interno (fixa com base magnética)" },
      { chave: "Armazenamento", valor: "Cartão microSD até 256 GB ou nuvem Mibo" },
      { chave: "Recursos", valor: "Áudio bidirecional, visão noturna IR e alerta de ruído" },
    ],
    destaquesCurtos: ["Full HD 1080p", "MicroSD 256 GB", "App Mibo"],
    pros: [
      "Gravação local em cartão microSD dispensa assinatura mensal obrigatória",
      "Base magnética simplifica fixação em superfícies metálicas ou paredes",
      "Suporte técnico nacional e integração oficial com Alexa e Google Assistente",
    ],
    contras: [
      "Não possui proteção contra chuva (uso estritamente interno)",
      "Lente fixa — não faz rotação motorizada 360° pelo aplicativo",
    ],
    ofertas: ofertasPadrao("Camera Wi-Fi Intelbras iM3 C Full HD"),
    fonteEspecificacoes: "Ficha técnica oficial Intelbras Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "tp-link-tapo-c200",
    nome: "Câmera Wi-Fi TP-Link Tapo C200 360°",
    marca: "TP-Link",
    modelo: "Tapo C200",
    categoriaSlug: "casa-inteligente",
    resumo:
      "Câmera interna motorizada com rotação horizontal de 360° e vertical de 114°, vídeo Full HD 1080p, visão noturna infravermelha e suporte a microSD.",
    idealPara: "Quem precisa cobrir um ambiente inteiro movimentando a câmera pelo celular.",
    especificacoes: [
      { chave: "Resolução", valor: "Full HD 1080p" },
      { chave: "Movimentação", valor: "Pan 360° horizontal / Tilt 114° vertical" },
      { chave: "Armazenamento", valor: "Cartão microSD (até 512 GB em revisões recentes)" },
      { chave: "Visão noturna", valor: "Infravermelho até 9 metros" },
    ],
    destaquesCurtos: ["Rotação 360°", "Full HD 1080p", "Áudio 2 vias"],
    pros: [
      "Movimentação motorizada 360° elimina pontos cegos em salas e corredores",
      "Modo de privacidade oculta fisicamente a lente quando desejado",
      "Aplicativo Tapo estável com suporte a armazenamento local via microSD",
    ],
    contras: [
      "Opera apenas em Wi-Fi 2,4 GHz e uso exclusivo em ambientes internos",
      "Cartão microSD precisa ser adquirido separadamente",
    ],
    ofertas: ofertasPadrao("Camera Wi-Fi TP-Link Tapo C200 360"),
    fonteEspecificacoes: "Ficha técnica oficial TP-Link Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "intelbras-im5-sc",
    nome: "Câmera Externa Wi-Fi Intelbras iM5 SC IP67",
    marca: "Intelbras",
    modelo: "iM5 SC",
    categoriaSlug: "casa-inteligente",
    resumo:
      "Câmera externa resistente à chuva e poeira (IP67) com resolução Full HD 1080p, alcance infravermelho de até 30 m, microfone embutido e detecção de pessoas.",
    idealPara: "Monitoramento de garagens, quintais, portões e áreas externas expostas ao tempo.",
    especificacoes: [
      { chave: "Resolução", valor: "Full HD 1080p" },
      { chave: "Proteção externa", valor: "IP67 (chuva e poeira)" },
      { chave: "Visão noturna", valor: "Infravermelho até 30 metros" },
      { chave: "Armazenamento", valor: "Cartão microSD até 256 GB ou NVR/nuvem" },
    ],
    destaquesCurtos: ["Externa IP67", "IR 30 metros", "MicroSD 256 GB"],
    pros: [
      "Certificação IP67 preparada para sol forte e chuva direta em áreas abertas",
      "Visão noturna infravermelha de 30 metros cobre quintais e entradas amplas",
      "Suporta gravação local em microSD e integração com gravadores NVR compatíveis",
    ],
    contras: [
      "Requer ponto de energia protegido (fonte bivolt inclusa, não opera a bateria)",
      "Verifique a intensidade do sinal Wi-Fi 2,4 GHz no ponto externo de instalação",
    ],
    ofertas: ofertasPadrao("Camera Externa Wi-Fi Intelbras iM5 SC IP67"),
    fonteEspecificacoes: "Ficha técnica oficial Intelbras Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },

  // ===========================================================================
  // 3. ESCRITÓRIO E ERGONOMIA (3 cadeiras ergonômicas reais NR-17)
  // ===========================================================================
  {
    id: "elements-astra-pro",
    nome: "Cadeira Ergonômica Elements Astra Pro",
    marca: "Elements",
    modelo: "Astra Pro",
    categoriaSlug: "escritorio",
    resumo:
      "Cadeira ergonômica em tela mesh respirável com apoio lombar, encosto de cabeça ajustável, braços 3D e estrutura projetada para longas jornadas de home office.",
    idealPara: "Quem trabalha 8 horas por dia no computador e quer tela mesh com braços 3D.",
    especificacoes: [
      { chave: "Revestimento", valor: "Tela Mesh respirável" },
      { chave: "Peso suportado", valor: "Até 140 kg" },
      { chave: "Braços", valor: "Ajustáveis 3D" },
      { chave: "Conformidade", valor: "Padrão ergonômico NR-17" },
    ],
    destaquesCurtos: ["Tela Mesh", "Braços 3D", "Até 140 kg"],
    pros: [
      "Tela mesh no encosto reduz acúmulo de calor em climas quentes brasileiros",
      "Braços 3D facilitam o alinhamento dos antebraços com a altura da mesa",
      "Apoio de cabeça e lombar ajustáveis auxiliam na postura prolongada",
    ],
    contras: [
      "Chega desmontada — reserve tempo para montagem seguindo o manual",
      "Verifique a altura do assento em relação à sua estatura antes da compra",
    ],
    ofertas: ofertasPadrao("Cadeira Ergonomica Elements Astra Pro"),
    fonteEspecificacoes: "Ficha técnica oficial Elements Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "flexform-uni-pro",
    nome: "Cadeira Ergonômica Flexform Uni Pro",
    marca: "Flexform",
    modelo: "Uni Pro",
    categoriaSlug: "escritorio",
    resumo:
      "Cadeira de escritório corporativa fabricada no Brasil com laudo NR-17, encosto em tela, regulagem lombar, pistão classe 4 e garantia oficial estendida da Flexform.",
    idealPara: "Quem prioriza certificação NR-17 de fábrica nacional e garantia longa.",
    especificacoes: [
      { chave: "Revestimento", valor: "Encosto em tela Mesh + assento estofado" },
      { chave: "Peso suportado", valor: "Até 136 kg" },
      { chave: "Braços", valor: "Reguláveis em altura (1D)" },
      { chave: "Conformidade", valor: "Certificação NR-17 e ABNT NBR 13962" },
    ],
    destaquesCurtos: ["NR-17 / ABNT", "Até 136 kg", "Garantia longa"],
    pros: [
      "Certificação oficial NR-17 e ABNT NBR 13962 voltada para uso corporativo contínuo",
      "Assento estofado com espuma injetada oferece sustentação firme por horas",
      "Peças de reposição e garantia estrutural respaldadas por fabricante nacional",
    ],
    contras: [
      "Não acompanha encosto de cabeça de fábrica",
      "Braços ajustam apenas em altura (sem rotação lateral 3D)",
    ],
    ofertas: ofertasPadrao("Cadeira Ergonomica Flexform Uni Pro"),
    fonteEspecificacoes: "Ficha técnica oficial Flexform Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "dt3-moira",
    nome: "Cadeira Ergonômica DT3 Moira",
    marca: "DT3",
    modelo: "Moira",
    categoriaSlug: "escritorio",
    resumo:
      "Cadeira office integralmente em tela mesh (assento e encosto), mecanismo sincronizado com trava, apoio de cabeça ajustável e braços 3D.",
    idealPara: "Usuários de regiões quentes que preferem tanto encosto quanto assento em tela mesh.",
    especificacoes: [
      { chave: "Revestimento", valor: "Tela Mesh (encosto e assento)" },
      { chave: "Peso suportado", valor: "Até 130 kg" },
      { chave: "Braços", valor: "Ajustáveis 3D" },
      { chave: "Conformidade", valor: "Atende NR-17 · Mecanismo sincronizado" },
    ],
    destaquesCurtos: ["Full Mesh", "Braços 3D", "Syncron"],
    pros: [
      "Assento e encosto em tela mesh maximizam a ventilação em dias quentes",
      "Mecanismo sincronizado acompanha a inclinação do tronco de forma fluida",
      "Equilíbrio entre ajustes ergonômicos completos e visual discreto para escritório",
    ],
    contras: [
      "Assento em mesh tem toque diferente da espuma tradicional (questão de preferência)",
      "Confira a versão atualizada do modelo (Moira vs. variantes de base)",
    ],
    ofertas: ofertasPadrao("Cadeira Ergonomica DT3 Moira"),
    fonteEspecificacoes: "Ficha técnica oficial DT3 Office Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },

  // ===========================================================================
  // 4. BELEZA E CUIDADOS PESSOAIS (3 secadores de cabelo reais)
  // ===========================================================================
  {
    id: "taiff-style-2000w",
    nome: "Secador de Cabelo Taiff Style 2000W",
    marca: "Taiff",
    modelo: "Style 2000W",
    categoriaSlug: "beleza",
    resumo:
      "Secador com motor AC profissional de 2000 W, silencioso para a categoria, leve, com 5 combinações de temperatura e velocidade e jato de ar frio.",
    idealPara: "Uso doméstico diário intenso buscando agilidade de secagem com motor AC durável.",
    especificacoes: [
      { chave: "Potência", valor: "2000 W" },
      { chave: "Motor", valor: "AC Profissional" },
      { chave: "Combinações", valor: "5 níveis (temperaturas + velocidades) + jato frio" },
      { chave: "Cabo", valor: "1,8 m com bico direcionador" },
    ],
    destaquesCurtos: ["2000 W", "Motor AC", "Jato frio"],
    pros: [
      "Motor AC profissional tem vida útil superior a secadores DC simples",
      "Potência de 2000 W seca fios volumosos com rapidez no uso cotidiano",
      "Grade traseira removível facilita a limpeza de poeira e fios",
    ],
    contras: [
      "Não é bivolt — escolha com atenção entre 127V e 220V antes de finalizar",
      "Cabo de 1,8 m é focado em uso doméstico (versões de salão usam 3 m)",
    ],
    ofertas: ofertasPadrao("Secador de Cabelo Taiff Style 2000W"),
    fonteEspecificacoes: "Ficha técnica oficial Taiff Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "philips-essential-care-bhc010",
    nome: "Secador Compacto Philips EssentialCare BHC010",
    marca: "Philips",
    modelo: "EssentialCare BHC010",
    categoriaSlug: "beleza",
    resumo:
      "Secador portátil de 1200 W com cabo dobrável, ajuste ThermoProtect para temperatura moderada e design leve pensado para viagens e academia.",
    idealPara: "Quem precisa de um secador leve e dobrável para mala de viagem ou mochila.",
    especificacoes: [
      { chave: "Potência", valor: "1200 W" },
      { chave: "Motor", valor: "DC Compacto" },
      { chave: "Portabilidade", valor: "Cabo dobrável + bico concentrador" },
      { chave: "Ajustes", valor: "3 níveis incl. ThermoProtect e ar frio" },
    ],
    destaquesCurtos: ["1200 W", "Dobrável", "ThermoProtect"],
    pros: [
      "Cabo dobrável ocupa pouquíssimo espaço na mala de bordo ou bolsa de treino",
      "Ajuste ThermoProtect reduz superaquecimento excessivo durante a secagem",
      "Baixo peso evita cansaço no braço em usos rápidos",
    ],
    contras: [
      "Potência de 1200 W leva mais tempo em cabelos muito longos ou espessos",
      "Verifique a voltagem do SKU anunciado (127V vs. 220V vs. bivolt)",
    ],
    ofertas: ofertasPadrao("Secador Philips EssentialCare BHC010"),
    fonteEspecificacoes: "Ficha técnica oficial Philips Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "gama-iq-perfetto",
    nome: "Secador Profissional GA.MA Italy iQ Perfetto",
    marca: "GA.MA Italy",
    modelo: "iQ Perfetto",
    categoriaSlug: "beleza",
    resumo:
      "Secador ultraleve (~294 g) com motor digital brushless de alta rotação, 2000 W, tecnologia Oxy Active (íons) e design compacto voltado para alta performance.",
    idealPara: "Profissionais ou usuários exigentes que buscam peso ultraleve com motor digital.",
    especificacoes: [
      { chave: "Potência", valor: "2000 W" },
      { chave: "Motor", valor: "Digital Brushless (alta rotação)" },
      { chave: "Peso", valor: "Aprox. 294 g (sem cabo)" },
      { chave: "Tecnologia", valor: "Oxy Active (Íons) + autolimpeza do filtro" },
    ],
    destaquesCurtos: ["294 g Ultraleve", "Motor Digital", "Íons Oxy Active"],
    pros: [
      "Peso próximo de 294 g reduz drasticamente a fadiga em escovas demoradas",
      "Motor digital brushless entrega forte fluxo de ar em corpo compacto",
      "Tecnologia iônica auxilia na redução de frizz e vem com difusor/bicos",
    ],
    contras: [
      "Posicionamento de investimento alto frente a secadores AC tradicionais",
      "Exige limpeza regular do microfiltro traseiro conforme manual e escolha correta de voltagem",
    ],
    ofertas: ofertasPadrao("Secador GA.MA Italy iQ Perfetto"),
    fonteEspecificacoes: "Ficha técnica oficial GA.MA Italy Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },

  // ===========================================================================
  // 5. SAÚDE E BEM-ESTAR (3 aparelhos reais Anvisa / Inmetro)
  // ===========================================================================
  {
    id: "omron-hem-7122",
    nome: "Aparelho de Pressão Digital Omron HEM-7122 (Braço)",
    marca: "Omron",
    modelo: "HEM-7122",
    categoriaSlug: "saude-e-bem-estar",
    resumo:
      "Monitor automático de pressão arterial de braço com tecnologia Intellisense, detector de batimentos irregulares, guia de aplicação da braçadeira e registro Anvisa/Inmetro.",
    idealPara: "Acompanhamento doméstico confiável da pressão arterial por adultos e idosos.",
    especificacoes: [
      { chave: "Tipo", valor: "Monitor de Pressão (Braço)" },
      { chave: "Certificação", valor: "Registro Anvisa e selo Inmetro" },
      { chave: "Memória", valor: "30 últimas medições" },
      { chave: "Recursos", valor: "Tecnologia Intellisense e guia de braçadeira" },
    ],
    destaquesCurtos: ["Braço · Anvisa", "Intellisense", "30 memórias"],
    pros: [
      "Medição no braço segue recomendação clínica padrão frente a aparelhos de pulso",
      "Guia visual indica se a braçadeira foi posicionada corretamente no braço",
      "Botão único grande facilita o uso independente por pessoas idosas",
    ],
    contras: [
      "Armazena 30 leituras sem conectividade Bluetooth para aplicativo",
      "Verifique se o kit inclui fonte bivolt ou opera apenas com 4 pilhas AA",
    ],
    ofertas: ofertasPadrao("Aparelho de Pressao Omron HEM-7122"),
    fonteEspecificacoes: "Ficha técnica oficial Omron Healthcare Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "g-tech-bsp11",
    nome: "Aparelho de Pressão Digital G-Tech BSP11 (Braço)",
    marca: "G-Tech",
    modelo: "BSP11",
    categoriaSlug: "saude-e-bem-estar",
    resumo:
      "Monitor digital automático de braço validado pelo Inmetro e Anvisa, com memória para 120 registros, média das últimas 3 medições e indicador de arritmia.",
    idealPara: "Famílias que precisam de histórico amplo de medições com bom custo-benefício.",
    especificacoes: [
      { chave: "Tipo", valor: "Monitor de Pressão (Braço)" },
      { chave: "Certificação", valor: "Registro Anvisa e verificação Inmetro" },
      { chave: "Memória", valor: "120 resultados com data e hora" },
      { chave: "Recursos", valor: "Média das 3 últimas leituras e detector de arritmia" },
    ],
    destaquesCurtos: ["120 memórias", "Selo Inmetro", "Braço"],
    pros: [
      "Memória ampla de 120 medições com data e hora facilita levar histórico ao médico",
      "Cálculo automático da média das 3 últimas leituras reduz ruído pontual",
      "Operação prática via pilhas AAA (confira se o anúncio acompanha adaptador USB/fonte)",
    ],
    contras: [
      "Confira a faixa de circunferência da braçadeira padrão (22 a 32 cm) para braços maiores",
      "Visor sem iluminação traseira para ambientes totalmente escuros",
    ],
    ofertas: ofertasPadrao("Aparelho de Pressao G-Tech BSP11"),
    fonteEspecificacoes: "Ficha técnica oficial G-Tech Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "omron-ne-c801",
    nome: "Inalador Nebulizador Compressor Omron NE-C801",
    marca: "Omron",
    modelo: "NE-C801",
    categoriaSlug: "saude-e-bem-estar",
    resumo:
      "Inalador compressor leve e compacto com tecnologia V.V.T. (menor desperdício de medicamento), bivolt automático e registro Anvisa/Inmetro com máscaras adulto e infantil.",
    idealPara: "Famílias com crianças ou adultos que buscam inalação eficiente com baixo ruído.",
    especificacoes: [
      { chave: "Tipo", valor: "Inalador / Nebulizador Compressor" },
      { chave: "Certificação", valor: "Registro Anvisa e Inmetro" },
      { chave: "Alimentação", valor: "Bivolt automático (100–240 V)" },
      { chave: "Acessórios", valor: "Máscaras adulto e infantil + bolsa" },
    ],
    destaquesCurtos: ["Bivolt", "Tecnologia V.V.T.", "Adulto + Infantil"],
    pros: [
      "Sistema compressor aceita ampla variedade de soluções recomendadas por médicos",
      "Mais leve e silencioso do que compressores tradicionais antigos",
      "Já acompanha máscaras adulto e infantil com bivolt automático",
    ],
    contras: [
      "Exige uso na posição vertical para o copo nebulizador funcionar corretamente",
      "Possui mangueira de ar e fonte externa (não funciona a pilha)",
    ],
    ofertas: ofertasPadrao("Inalador Nebulizador Omron NE-C801"),
    fonteEspecificacoes: "Ficha técnica oficial Omron Healthcare Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },

  // ===========================================================================
  // 6. MODA ESPORTIVA E FUNCIONAL (3 camisetas reais)
  // ===========================================================================
  {
    id: "insider-tech-t-shirt",
    nome: "Camiseta Insider Tech T-Shirt Modal",
    marca: "Insider",
    modelo: "Tech T-Shirt",
    categoriaSlug: "moda-esportiva",
    resumo:
      "Camiseta funcional em fibra modal tecnológica com elastano, foco em toque macio, controle de odor, respirabilidade e praticidade de não precisar passar.",
    idealPara: "Rotina de trabalho, viagens e uso diário buscando conforto térmico e pouca manutenção.",
    especificacoes: [
      { chave: "Tecido", valor: "Algodão tecnológico / Modal (92% Modal, 8% Elastano)" },
      { chave: "Secagem", valor: "Rápida, praticamente não amassa no corpo" },
      { chave: "Controle térmico", valor: "Alta respirabilidade e tratamento antiodor" },
      { chave: "Uso indicado", valor: "Casual, escritório e viagens" },
    ],
    destaquesCurtos: ["Fibra Modal", "Antiodor", "Não amassa"],
    pros: [
      "Toque muito macio e caimento limpo que transita do home office a reuniões",
      "Alta respirabilidade e secagem rápida reduzem a necessidade de várias trocas em viagens",
      "Dispensa ferro de passar quando seca estendida corretamente",
    ],
    contras: [
      "Tecido modal delicado exige lavagem em ciclo suave sem atrito com velcros ou zíperes",
      "Não é uma peça de proteção solar técnica dedicada como poliamidas UV50+ de corrida",
    ],
    ofertas: ofertasPadrao("Camiseta Insider Tech T-Shirt"),
    fonteEspecificacoes: "Ficha técnica oficial Insider Store Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "track-field-thermodry",
    nome: "Camiseta Track&Field Thermodry UV50+",
    marca: "Track&Field",
    modelo: "Thermodry",
    categoriaSlug: "moda-esportiva",
    resumo:
      "Camiseta esportiva em poliamida tecnológica Thermodry de secagem acelerada, toque gelado, leveza e proteção solar UV50+ para treinos ao ar livre.",
    idealPara: "Corrida, caminhada sob sol forte e academia com máxima transpiração.",
    especificacoes: [
      { chave: "Tecido", valor: "Poliamida tecnológica Thermodry" },
      { chave: "Proteção solar", valor: "UV50+" },
      { chave: "Secagem", valor: "Secagem rápida com rápida dispersão de suor" },
      { chave: "Acabamento", valor: "Costuras suaves voltadas para conforto em movimento" },
    ],
    destaquesCurtos: ["Poliamida", "UV50+", "Secagem rápida"],
    pros: [
      "Poliamida entrega toque mais fresco e menos retenção de odor do que poliéster básico",
      "Proteção UV50+ agrega segurança real em corridas e atividades externas",
      "Evapora suor rapidamente evitando sensação de tecido encharcado",
    ],
    contras: [
      "Posicionamento superior frente a camisetas de poliéster de entrada",
      "Verifique a tabela de medidas (modelagem esportiva tende a ser mais ajustada)",
    ],
    ofertas: ofertasPadrao("Camiseta Track Field Thermodry"),
    fonteEspecificacoes: "Ficha técnica oficial Track&Field Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "nike-dri-fit-legend",
    nome: "Camiseta Nike Dri-FIT Legend",
    marca: "Nike",
    modelo: "Dri-FIT Legend",
    categoriaSlug: "moda-esportiva",
    resumo:
      "Camiseta de treino em poliéster leve com tecnologia Nike Dri-FIT para absorção e evaporação do suor, modelagem regular e acabamento antiodor.",
    idealPara: "Treinos diários na academia e caminhadas com modelagem solta e durável.",
    especificacoes: [
      { chave: "Tecido", valor: "Poliéster (100% tecnologia Dri-FIT)" },
      { chave: "Secagem", valor: "Secagem rápida (evaporação de umidade)" },
      { chave: "Modelagem", valor: "Regular fit (caimento padrão)" },
      { chave: "Indicação", valor: "Academia, musculação e treinos funcionais" },
    ],
    destaquesCurtos: ["Dri-FIT", "Secagem rápida", "Treino diário"],
    pros: [
      "Tecido leve e resistente para aguentar lavagens frequentes de academia",
      "Modelagem padrão confortável sem apertar nos ombros ou abdômen",
      "Ampla disponibilidade de cores e tamanhos no varejo brasileiro",
    ],
    contras: [
      "Poliéster retém mais calor que poliamidas finas em provas longas sob sol forte",
      "Não declara proteção UV50+ como foco técnico principal",
    ],
    ofertas: ofertasPadrao("Camiseta Nike Dri-FIT Legend"),
    fonteEspecificacoes: "Ficha técnica oficial Nike Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },

  // ===========================================================================
  // 7. ESPORTE, CORRIDA E BIKES (3 tênis de corrida + 2 bicicletas aro 29)
  // ===========================================================================
  {
    id: "olympikus-corre-3",
    nome: "Tênis de Corrida Olympikus Corre 3",
    marca: "Olympikus",
    modelo: "Corre 3",
    categoriaSlug: "esporte-e-corrida",
    resumo:
      "Tênis brasileiro de treino diário leve (~210 g no tam. 40), drop de 8 mm, espuma Eleva Pro e solado com borracha Gripper desenvolvido para asfalto.",
    idealPara: "Corredores iniciantes e intermediários buscando leveza e versatilidade nos treinos diários.",
    especificacoes: [
      { chave: "Drop", valor: "8 mm" },
      { chave: "Peso aprox.", valor: "210 g (referência tam. 40)" },
      { chave: "Entressola", valor: "Espuma Eleva Pro (sem placa)" },
      { chave: "Solado", valor: "Borracha Gripper de alta aderência" },
    ],
    destaquesCurtos: ["210 g Leve", "Drop 8 mm", "Eleva Pro"],
    pros: [
      "Excelente combinação de baixo peso e amortecimento equilibrado para treinos diários",
      "Cabedal Oxitec altamente respirável para o clima brasileiro",
      "Sem placa rígida, permitindo transição natural para quem está evoluindo na corrida",
    ],
    contras: [
      "Espuma menos macia do que modelos maximalistas dedicados a rodagens muito longas",
      "Confirme a numeração (corredores costumam optar por 1 número acima do casual)",
    ],
    ofertas: ofertasPadrao("Tenis Olympikus Corre 3"),
    fonteEspecificacoes: "Ficha técnica oficial Olympikus Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "asics-gel-nimbus-26",
    nome: "Tênis de Corrida ASICS Gel-Nimbus 26",
    marca: "ASICS",
    modelo: "Gel-Nimbus 26",
    categoriaSlug: "esporte-e-corrida",
    resumo:
      "Tênis de amortecimento máximo com espuma FF Blast+ Eco, tecnologia PureGEL no calcanhar, drop de 8 mm e solado Hybrid ASICSGRIP voltado para conforto em rodagens longas.",
    idealPara: "Quem prioriza máximo conforto articular em caminhadas, rodagens leves e treinos longos.",
    especificacoes: [
      { chave: "Drop", valor: "8 mm" },
      { chave: "Peso aprox.", valor: "304 g (referência masculino)" },
      { chave: "Entressola", valor: "FF Blast+ Eco + PureGEL (sem placa)" },
      { chave: "Solado", valor: "Hybrid ASICSGRIP" },
    ],
    destaquesCurtos: ["Máximo Conforto", "Drop 8 mm", "PureGEL"],
    pros: [
      "Amortecimento generoso suaviza impactos em treinos longos e asfalto irregular",
      "Solado Hybrid ASICSGRIP melhorou a tração em pisos úmidos frente à geração anterior",
      "Cabedal acolchoado oferece conforto imediato desde o primeiro uso",
    ],
    contras: [
      "Peso próximo de 304 g o torna menos ágil para tiros curtos de velocidade",
      "Investimento mais alto na linha de rodagem premium da ASICS",
    ],
    ofertas: ofertasPadrao("Tenis ASICS Gel-Nimbus 26"),
    fonteEspecificacoes: "Ficha técnica oficial ASICS Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "olympikus-corre-grafeno-2",
    nome: "Tênis de Corrida Olympikus Corre Grafeno 2",
    marca: "Olympikus",
    modelo: "Corre Grafeno 2",
    categoriaSlug: "esporte-e-corrida",
    resumo:
      "Tênis de performance com placa propulsora de grafeno de 1,8 mm, espuma Eleva Pro de dupla densidade, drop de 8 mm e solado com borracha Michelin.",
    idealPara: "Corredores já adaptados que buscam resposta firme e placa propulsora para provas e treinos de ritmo.",
    especificacoes: [
      { chave: "Drop", valor: "8 mm" },
      { chave: "Peso aprox.", valor: "215 g (referência tam. 40)" },
      { chave: "Placa", valor: "Placa propulsora de Grafeno (1,8 mm)" },
      { chave: "Solado", valor: "Borracha antiderrapante Michelin" },
    ],
    destaquesCurtos: ["Placa Grafeno", "215 g", "Solado Michelin"],
    pros: [
      "Placa de grafeno oferece propulsão mais acessível e menos rígida do que super-tênis extremos",
      "Solado em parceria com a Michelin entrega alta durabilidade no asfalto",
      "Peso baixo (~215 g) favorece ritmo em provas de 5 km a 21 km",
    ],
    contras: [
      "Tênis com placa exige adaptação muscular prévia — não é ideal como único par de iniciante",
      "Batida mais firme do que modelos focados exclusivamente em maciez",
    ],
    ofertas: ofertasPadrao("Tenis Olympikus Corre Grafeno 2"),
    fonteEspecificacoes: "Ficha técnica oficial Olympikus Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "caloi-vulcan-aro-29",
    nome: "Bicicleta Mountain Bike Caloi Vulcan Aro 29",
    marca: "Caloi",
    modelo: "Vulcan Aro 29",
    categoriaSlug: "esporte-e-corrida",
    resumo:
      "Bicicleta aro 29 de entrada com quadro em alumínio 6061, suspensão dianteira de 60 mm, 21 velocidades e freios a disco mecânicos para ciclovias e parques.",
    idealPara: "Quem quer começar no pedal urbano, parques e estradões leves com quadro em alumínio.",
    especificacoes: [
      { chave: "Aro", valor: "29 polegadas" },
      { chave: "Quadro", valor: "Alumínio 6061 tratado" },
      { chave: "Marchas / Freio", valor: "21 velocidades · Freio a disco mecânico" },
      { chave: "Suspensão", valor: "Dianteira 60 mm" },
    ],
    destaquesCurtos: ["Aro 29", "Alumínio 6061", "21 marchas"],
    pros: [
      "Quadro em alumínio 6061 é mais leve e resistente à corrosão do que aço carbono",
      "Aro 29 proporciona melhor rolagem em ciclovias e pisos irregulares",
      "Manutenção simples e peças fáceis de encontrar em qualquer bicicletaria",
    ],
    contras: [
      "Freios a disco mecânicos e componentes de entrada não são indicados para trilhas técnicas pesadas",
      "Chega pré-montada — recomenda-se revisão/regulagem de câmbio em oficina antes do primeiro pedal",
    ],
    ofertas: ofertasPadrao("Bicicleta Caloi Vulcan Aro 29"),
    fonteEspecificacoes: "Ficha técnica oficial Caloi Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "oggi-hacker-hds-29",
    nome: "Bicicleta MTB Oggi Hacker HDS Aro 29",
    marca: "Oggi",
    modelo: "Hacker HDS Aro 29",
    categoriaSlug: "esporte-e-corrida",
    resumo:
      "Mountain bike aro 29 em alumínio 6061 equipada com freios a disco hidráulicos, câmbios Shimano Tourney de 24 velocidades e suspensão dianteira de 100 mm.",
    idealPara: "Pedais frequentes urbanos e trilhas leves exigindo frenagem hidráulica segura.",
    especificacoes: [
      { chave: "Aro", valor: "29 polegadas" },
      { chave: "Quadro", valor: "Alumínio 6061 T6" },
      { chave: "Marchas / Freio", valor: "24 velocidades Shimano · Disco hidráulico" },
      { chave: "Suspensão", valor: "Dianteira 100 mm" },
    ],
    destaquesCurtos: ["Freio Hidráulico", "24v Shimano", "Aro 29"],
    pros: [
      "Freios a disco hidráulicos oferecem frenagem muito mais precisa e com menos esforço nas mãos",
      "Transmissão de 24 velocidades com cassete facilita subidas íngremes",
      "Disponível em múltiplos tamanhos de quadro (15,5\", 17\", 19\", 21\") conforme altura do ciclista",
    ],
    contras: [
      "Exige conferir o tamanho correto do quadro para sua estatura antes da compra",
      "Peso ainda na faixa de MTB intermediária de entrada",
    ],
    ofertas: ofertasPadrao("Bicicleta Oggi Hacker HDS Aro 29"),
    fonteEspecificacoes: "Ficha técnica oficial Oggi Bikes Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },

  // ===========================================================================
  // 8. AUTOMOTIVO E MOTOS (3 acessórios reais)
  // ===========================================================================
  {
    id: "xiaomi-portable-electric-air-compressor-2",
    nome: "Compressor de Ar Portátil Xiaomi Air Compressor 2",
    marca: "Xiaomi",
    modelo: "Portable Air Compressor 2",
    categoriaSlug: "automotivo-e-motos",
    resumo:
      "Calibrador portátil sem fio com bateria recarregável USB-C, pressão máxima de 150 PSI, visor digital com parada automática e lanterna LED embutida.",
    idealPara: "Manter no porta-malas ou mochila para calibrar pneus de carro, moto, bicicleta e bolas.",
    especificacoes: [
      { chave: "Tipo", valor: "Calibrador / Compressor portátil sem fio" },
      { chave: "Pressão máxima", valor: "Até 150 PSI (10,3 bar)" },
      { chave: "Alimentação", valor: "Bateria interna recarregável USB-C" },
      { chave: "Modos", valor: "6 modos pré-definidos + parada automática" },
      { chave: "Aplicação", valor: "Carro, moto, bicicleta (Presta/Schrader) e bolas" },
    ],
    destaquesCurtos: ["150 PSI", "USB-C Sem Fio", "Parada Auto"],
    pros: [
      "Dispensa fios ligados no acendedor 12V e para automaticamente na pressão programada",
      "Compacto o bastante para ir no porta-luvas do carro ou baú da moto",
      "Lanterna LED integrada ajuda em emergências noturnas na estrada",
    ],
    contras: [
      "Projetado para calibragem e emergências — não substitui compressor industrial para encher 4 pneus zerados seguidos",
      "Cuidado para evitar réplicas — prefira anúncios de lojas oficiais ou vendedores bem avaliados",
    ],
    ofertas: ofertasPadrao("Compressor de Ar Portatil Xiaomi Air Compressor 2"),
    fonteEspecificacoes: "Ficha técnica oficial Xiaomi",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "intelbras-dc-3102",
    nome: "Câmera Veicular Dashcam Intelbras DC 3102 Full HD",
    marca: "Intelbras",
    modelo: "DC 3102",
    categoriaSlug: "automotivo-e-motos",
    resumo:
      "Câmera veicular Full HD 1080p com lente grande-angular, sensor de impacto (G-Sensor) que protege gravações em colisões, gravação em loop e conexão Wi-Fi via app.",
    idealPara: "Motoristas de aplicativo, viagens rodoviárias e registro de segurança no trânsito.",
    especificacoes: [
      { chave: "Tipo", valor: "Câmera veicular Dashcam Full HD" },
      { chave: "Resolução", valor: "Full HD 1080p (grande-angular)" },
      { chave: "Segurança", valor: "G-Sensor (bloqueia vídeo em caso de impacto)" },
      { chave: "Armazenamento", valor: "Cartão microSD com gravação em loop" },
      { chave: "Aplicação", valor: "Carros de passeio, viagens e motoristas de app (12V)" },
    ],
    destaquesCurtos: ["Full HD 1080p", "G-Sensor", "App Wi-Fi"],
    pros: [
      "Gravação em loop sobreescreve arquivos antigos automaticamente mantendo registros protegidos pelo G-Sensor",
      "Design discreto atrás do retrovisor sem atrapalhar a visibilidade",
      "Suporte e garantia oficial Intelbras no Brasil",
    ],
    contras: [
      "Cartão microSD Classe 10/High Endurance vendido separadamente",
      "Modo estacionamento 24h exige kit de ligação direta compatível (não basta tomada 12V pós-chave)",
    ],
    ofertas: ofertasPadrao("Camera Veicular Intelbras DC 3102"),
    fonteEspecificacoes: "Ficha técnica oficial Intelbras Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "vonixx-v-floc-1-5l",
    nome: "Shampoo Automotivo Vonixx V-Floc 1,5L (pH Neutro)",
    marca: "Vonixx",
    modelo: "V-Floc 1,5L",
    categoriaSlug: "automotivo-e-motos",
    resumo:
      "Lava-autos superconcentrado de pH neutro com agentes condicionadores e alto poder de lubrificação (diluição até 1:400), seguro para pinturas enceradas ou vitrificadas.",
    idealPara: "Quem lava o carro ou moto em casa e quer proteger verniz, ceras e selantes.",
    especificacoes: [
      { chave: "Tipo", valor: "Shampoo automotivo superconcentrado (pH neutro)" },
      { chave: "Volume", valor: "1,5 Litro (seguro para ceras e vitrificadores)" },
      { chave: "Diluição", valor: "Até 1:400 (balde) ou 1:20 (snow foam)" },
      { chave: "Aplicação", valor: "Lavagem de carros e motos" },
    ],
    destaquesCurtos: ["pH Neutro", "Diluição 1:400", "1,5 Litro"],
    pros: [
      "Alta lubrificação reduz risco de micro-riscos na pintura durante a esfregação com luva de microfibra",
      "Rendimento extremo na diluição 1:400 faz o frasco de 1,5 L durar dezenas de lavagens",
      "Não remove ceras, selantes ou vitrificação existentes na lataria",
    ],
    contras: [
      "Por ter pH neutro, sujeiras muito pesadas (piche/graxa) exigem pré-lavagem específica",
      "Requer respeitar a diluição para evitar desperdício de produto",
    ],
    ofertas: ofertasPadrao("Shampoo Automotivo Vonixx V-Floc 1,5L"),
    fonteEspecificacoes: "Ficha técnica oficial Vonixx Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },

  // ===========================================================================
  // 9. FERRAMENTAS (3 parafusadeiras/furadeiras reais)
  // ===========================================================================
  {
    id: "bosch-gsr-120-li",
    nome: "Parafusadeira e Furadeira Bosch GSR 120-LI 12V",
    marca: "Bosch",
    modelo: "GSR 120-LI",
    categoriaSlug: "ferramentas",
    resumo:
      "Parafusadeira e furadeira compacta 12V da linha profissional azul da Bosch, com 2 velocidades mecânicas, 20+1 níveis de torque (até 30 Nm) e proteção eletrônica ECP.",
    idealPara: "Montagem de móveis, marcenaria leve e reparos frequentes em madeira e metal.",
    especificacoes: [
      { chave: "Alimentação", valor: "Bateria 12V (plataforma Bosch 12V)" },
      { chave: "Torque máximo", valor: "30 Nm (duro) / 14 Nm (macio)" },
      { chave: "Mandril", valor: "10 mm (3/8\") aperto rápido · Sem impacto" },
      { chave: "Velocidades", valor: "2 velocidades mecânicas + luz LED" },
    ],
    destaquesCurtos: ["30 Nm", "12V Bosch", "2 Velocidades"],
    pros: [
      "Leve e ergonômica para montagens demoradas dentro de armários e nichos",
      "Sistema ECP protege a bateria contra sobrecarga e superaquecimento",
      "Compatível com toda a linha de baterias Bosch 12V",
    ],
    contras: [
      "Não possui função impacto — para furar concreto/alvenaria pesada, opte pela GSB ou 20V com impacto",
      "Confira no anúncio se acompanha 1 ou 2 baterias e carregador bivolt",
    ],
    ofertas: ofertasPadrao("Parafusadeira Bosch GSR 120-LI 12V"),
    fonteEspecificacoes: "Ficha técnica oficial Bosch Ferramentas Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "wap-bpfi-12k4",
    nome: "Parafusadeira e Furadeira de Impacto WAP BPFI 12K4",
    marca: "WAP",
    modelo: "BPFI 12K4",
    categoriaSlug: "ferramentas",
    resumo:
      "Kit doméstico prático 12V com função impacto para pequenos furos em alvenaria, 18 níveis de torque + perfuração, iluminação LED e maleta com acessórios.",
    idealPara: "Uso doméstico ocasional e quem quer um kit completo com maleta, bits e brocas.",
    especificacoes: [
      { chave: "Alimentação", valor: "Bateria 12V (lítio) com carregador bivolt" },
      { chave: "Torque máximo", valor: "17 Nm" },
      { chave: "Função impacto", valor: "Sim (alvenaria leve, madeira e metal)" },
      { chave: "Acessórios", valor: "Maleta + kit de brocas e bits" },
    ],
    destaquesCurtos: ["12V + Impacto", "Kit c/ Maleta", "Bivolt"],
    pros: [
      "Já traz maleta, brocas e bits para começar reparos em casa imediatamente",
      "Função impacto auxilia em furos eventuais de bucha 6 mm/8 mm em parede de tijolo",
      "Carregador bivolt e seletor de 18 níveis de torque evitam espanar parafusos",
    ],
    contras: [
      "Torque de 17 Nm é voltado para uso doméstico/hobby, não para uso diário em obra",
      "Bateria integrada/encaixe simples oferece menor autonomia que plataformas 20V profissionais",
    ],
    ofertas: ofertasPadrao("Parafusadeira de Impacto WAP BPFI 12K4"),
    fonteEspecificacoes: "Ficha técnica oficial WAP Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "dewalt-dcd7781-20v",
    nome: "Parafusadeira/Furadeira de Impacto DeWalt DCD7781 20V Brushless",
    marca: "DeWalt",
    modelo: "DCD7781 20V",
    categoriaSlug: "ferramentas",
    resumo:
      "Furadeira/parafusadeira de impacto 20V MAX com motor Brushless (sem escovas de carvão), torque máximo de 65 Nm e mandril de 13 mm (1/2\") para uso intenso.",
    idealPara: "Oficina exigente, instalações frequentes em alvenaria, madeira maciça e uso profissional.",
    especificacoes: [
      { chave: "Alimentação", valor: "Bateria 20V MAX (ecossistema DeWalt)" },
      { chave: "Motor", valor: "Brushless (sem escovas de carvão)" },
      { chave: "Torque máximo", valor: "65 Nm" },
      { chave: "Mandril / Impacto", valor: "13 mm (1/2\") · Com impacto" },
    ],
    destaquesCurtos: ["65 Nm", "20V Brushless", "Impacto 13 mm"],
    pros: [
      "Motor Brushless aumenta autonomia da bateria e reduz manutenção interna",
      "Torque de 65 Nm + mandril 13 mm encaram alvenaria, serra-copo e parafusos longos",
      "Integra-se ao amplo ecossistema de baterias DeWalt 20V MAX",
    ],
    contras: [
      "Mais pesada do que modelos 12V compactos para montagens leves em altura",
      "Confirme se o kit inclui 1 ou 2 baterias, carregador bivolt e maleta",
    ],
    ofertas: ofertasPadrao("Parafusadeira DeWalt DCD7781 20V Brushless"),
    fonteEspecificacoes: "Ficha técnica oficial DeWalt Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },

  // ===========================================================================
  // 10. PETS (3 acessórios reais verificáveis no Brasil)
  // ===========================================================================
  {
    id: "furacao-pet-bebedouro-fonte",
    nome: "Fonte Bebedouro Furacão Pet Acqua Mini (Bivolt)",
    marca: "Furacão Pet",
    modelo: "Acqua Mini",
    categoriaSlug: "pets-e-cuidados",
    resumo:
      "Bebedouro tipo fonte com água corrente contínua, bomba submersa bivolt silenciosa e filtro de carvão ativado para estimular a hidratação de gatos e cães pequenos.",
    idealPara: "Tutores de gatos e cães de pequeno porte que querem estimular maior ingestão de água.",
    especificacoes: [
      { chave: "Porte indicado", valor: "Gatos e cães de pequeno porte" },
      { chave: "Material", valor: "Polipropileno atóxico (livre de BPA)" },
      { chave: "Filtragem", valor: "Filtro de carvão ativado substituível" },
      { chave: "Alimentação", valor: "Bomba bivolt desmontável para lavagem" },
    ],
    destaquesCurtos: ["Água Corrente", "Filtro Carvão", "Bivolt"],
    pros: [
      "Água em movimento estimula naturalmente o consumo hídrico, especialmente em gatos",
      "Bomba bivolt com baixa vazão sonora e desmontagem simples para higienização",
      "Refis de filtro fáceis de encontrar no mercado brasileiro",
    ],
    contras: [
      "Exige troca periódica do filtro de carvão e lavagem semanal do reservatório",
      "Para cães de médio/grande porte, prefira fontes de maior litragem",
    ],
    ofertas: ofertasPadrao("Fonte Bebedouro Furacao Pet Acqua Mini"),
    fonteEspecificacoes: "Ficha técnica oficial Furacão Pet Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "chalesco-comedouro-duplo-inox",
    nome: "Comedouro Duplo Chalesco Aço Inox Antiderrapante",
    marca: "Chalesco",
    modelo: "Comedouro Duplo Inox",
    categoriaSlug: "pets-e-cuidados",
    resumo:
      "Conjunto com duas tigelas removíveis em aço inoxidável sobre base antiderrapante, fáceis de higienizar e resistentes à proliferação de odores e bactérias.",
    idealPara: "Rotina higiênica de água e ração sem manchas ou riscos do plástico.",
    especificacoes: [
      { chave: "Material", valor: "Aço Inox removível + base antiderrapante" },
      { chave: "Porte indicado", valor: "Universal (disponível em múltiplos volumes)" },
      { chave: "Higienização", valor: "Tigelas destacáveis e laváveis" },
      { chave: "Segurança", valor: "Livre de BPA e sem porosidade" },
    ],
    destaquesCurtos: ["Aço Inox", "Antiderrapante", "Fácil lavagem"],
    pros: [
      "Aço inox não acumula gordura nem riscos profundos como potes plásticos comuns",
      "Base antiderrapante reduz o deslizamento das tigelas pelo piso",
      "Tigelas removíveis simplificam a lavagem diária",
    ],
    contras: [
      "Confira sempre o volume em ml de cada tigela conforme o porte do seu pet",
      "Não possui ajuste de elevação para cães de porte gigante",
    ],
    ofertas: ofertasPadrao("Comedouro Duplo Chalesco Aco Inox"),
    fonteEspecificacoes: "Ficha técnica oficial Chalesco Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "furacao-pet-caixa-transporte-n3",
    nome: "Caixa de Transporte Furacão Pet Luxo N° 3",
    marca: "Furacão Pet",
    modelo: "Luxo N° 3",
    categoriaSlug: "pets-e-cuidados",
    resumo:
      "Caixa de transporte rígida em polipropileno injetado com ventilação lateral, porta com trava dupla de segurança, parafusos de fixação e alça superior.",
    idealPara: "Idas ao veterinário e viagens de carro com gatos grandes ou cães de pequeno/médio porte.",
    especificacoes: [
      { chave: "Porte indicado", valor: "Médio (confira medidas internas e peso do pet)" },
      { chave: "Material", valor: "Plástico resistente livre de BPA" },
      { chave: "Estrutura", valor: "Desmontável com travas + parafusos laterais" },
      { chave: "Ventilação", valor: "Aberturas laterais e porta frontal vazada" },
    ],
    destaquesCurtos: ["Trava Dupla", "Desmontável", "Ventilada"],
    pros: [
      "Corpo rígido desmontável facilita a lavagem completa após viagens",
      "Fixação combinada de travas e parafusos reforça a segurança durante o transporte",
      "Alça superior integrada e boa circulação de ar",
    ],
    contras: [
      "Antes de voos aéreos, confirme sempre as dimensões e exigências específicas da companhia aérea",
      "Meça o comprimento e altura do pet em pé para confirmar se o tamanho N° 3 é o ideal",
    ],
    ofertas: ofertasPadrao("Caixa de Transporte Furacao Pet Luxo N3"),
    fonteEspecificacoes: "Ficha técnica oficial Furacão Pet Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },

  // ===========================================================================
  // 11. BEBÊS E INFANTIL (3 cadeirinhas certificadas Inmetro)
  // ===========================================================================
  {
    id: "burigotto-matrix-evolution-k",
    nome: "Cadeirinha Burigotto Matrix Evolution K (0 a 25 kg)",
    marca: "Burigotto",
    modelo: "Matrix Evolution K",
    categoriaSlug: "bebes-e-infantil",
    resumo:
      "Cadeira automotiva certificada pelo Inmetro para grupos 0+, 1 e 2 (0 a 25 kg), instalação por cinto de 3 pontos do carro, 4 posições de reclínio e protetor lateral.",
    idealPara: "Carros sem ISOFIX buscando cadeirinha robusta com excelente reclínio e tradição no Brasil.",
    especificacoes: [
      { chave: "Grupos de peso", valor: "0+, 1 e 2 (0 a 25 kg)" },
      { chave: "Fixação", valor: "Cinto de segurança de 3 pontos do veículo" },
      { chave: "Segurança", valor: "Registro Inmetro + cinto 5 pontos + apoio cabeça" },
      { chave: "Conforto", valor: "4 posições de reclínio + redutor de assento" },
    ],
    destaquesCurtos: ["Selo Inmetro", "4 Reclínios", "0 a 25 kg"],
    pros: [
      "Compatível com praticamente qualquer carro com cinto de 3 pontos (não depende de ISOFIX)",
      "4 posições de reclínio ajustáveis sem precisar desconectar a base",
      "Marca consolidada no Brasil com manual claro e assistência técnica acessível",
    ],
    contras: [
      "Não possui ancoragem ISOFIX nem rotação 360°",
      "Atende até 25 kg (após isso exige assento de elevação/booster para o grupo 3)",
    ],
    ofertas: ofertasPadrao("Cadeirinha Burigotto Matrix Evolution K"),
    fonteEspecificacoes: "Ficha técnica oficial Burigotto Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "cosco-unique-2-isofix",
    nome: "Cadeirinha Cosco Unique 2 ISOFIX (0 a 36 kg)",
    marca: "Cosco",
    modelo: "Unique 2 ISOFIX",
    categoriaSlug: "bebes-e-infantil",
    resumo:
      "Cadeira multigrupos certificada pelo Inmetro para todas as fases (0 a 36 kg), com instalação ISOFIX + Top Tether (ou cinto de 3 pontos), ajuste simultâneo de altura e capa lavável.",
    idealPara: "Famílias que querem uma única cadeirinha com ISOFIX acompanhando do recém-nascido aos 36 kg.",
    especificacoes: [
      { chave: "Grupos de peso", valor: "0+ a 3 (0 a 36 kg)" },
      { chave: "Fixação", valor: "ISOFIX + Top Tether ou cinto de 3 pontos" },
      { chave: "Segurança", valor: "Registro Inmetro · Proteção lateral" },
      { chave: "Higienização", valor: "Capa removível lavável em máquina" },
    ],
    destaquesCurtos: ["0 a 36 kg", "ISOFIX", "Inmetro"],
    pros: [
      "Acompanha todas as fases (grupos 0+, 1, 2 e 3) sem exigir múltiplas trocas de cadeira",
      "Instalação rígida ISOFIX + Top Tether aumenta praticidade e reduz erros de fixação",
      "Também aceita instalação por cinto de 3 pontos caso mude de carro",
    ],
    contras: [
      "Não possui base giratória 360° para virar a criança de frente para a porta",
      "Confirme se o veículo possui pontos de ancoragem ISOFIX + Top Tether",
    ],
    ofertas: ofertasPadrao("Cadeirinha Cosco Unique 2 ISOFIX"),
    fonteEspecificacoes: "Ficha técnica oficial Cosco Kids Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "maxi-cosi-spinel-360",
    nome: "Cadeirinha Maxi-Cosi Spinel 360° Plus ISOFIX (0 a 36 kg)",
    marca: "Maxi-Cosi",
    modelo: "Spinel 360° Plus",
    categoriaSlug: "bebes-e-infantil",
    resumo:
      "Cadeira multigrupos (0 a 36 kg) com certificação Inmetro, ancoragem ISOFIX + haste de apoio, rotação 360° para colocar o bebê sem esforço e proteção lateral G-CELL.",
    idealPara: "Pais que buscam máxima ergonomia diária com giro 360° e instalação ISOFIX completa.",
    especificacoes: [
      { chave: "Grupos de peso", valor: "0+ a 3 (0 a 36 kg)" },
      { chave: "Fixação", valor: "ISOFIX com haste frontal (support leg)" },
      { chave: "Ergonomia", valor: "Rotação 360° + múltiplos reclínios" },
      { chave: "Segurança", valor: "Registro Inmetro + proteção lateral G-CELL" },
    ],
    destaquesCurtos: ["Giro 360°", "ISOFIX", "0 a 36 kg"],
    pros: [
      "Base giratória 360° permite virar o assento para a porta ao colocar e tirar a criança",
      "Atende do nascimento aos 36 kg com redutor acolchoado e ajustes de cabeça",
      "Proteção contra impactos laterais e tecidos respiráveis laváveis",
    ],
    contras: [
      "Mais pesada e volumosa — menos prática para trocar de carro todo dia",
      "Requer carro equipado com ISOFIX e piso compatível com a haste frontal",
    ],
    ofertas: ofertasPadrao("Cadeirinha Maxi-Cosi Spinel 360 Plus ISOFIX"),
    fonteEspecificacoes: "Ficha técnica oficial Maxi-Cosi Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },

  // ===========================================================================
  // 12. VIAGEM E MALAS (3 malas de bordo padrão ANAC)
  // ===========================================================================
  {
    id: "sestini-360-ultra-light-p",
    nome: "Mala de Bordo Sestini 360° Ultra Light P (Polipropileno)",
    marca: "Sestini",
    modelo: "360° Ultra Light P",
    categoriaSlug: "viagem-e-malas",
    resumo:
      "Mala de bordo no padrão ANAC (até 10 kg) fabricada em polipropileno resistente a impactos, com 4 rodas duplas 360°, cadeado TSA embutido e divisória interna.",
    idealPara: "Viajantes frequentes que querem resistência superior ao ABS dentro do padrão ANAC.",
    especificacoes: [
      { chave: "Padrão de cabine", valor: "Bordo ANAC (55 × 35 × 25 cm aprox.)" },
      { chave: "Material", valor: "Polipropileno rígido" },
      { chave: "Segurança", valor: "Cadeado TSA embutido" },
      { chave: "Mobilidade", valor: "4 rodas duplas com giro 360°" },
    ],
    destaquesCurtos: ["Polipropileno", "Cadeado TSA", "Bordo ANAC"],
    pros: [
      "Polipropileno absorve impactos melhor e racha menos do que cascos em ABS básico",
      "Cadeado TSA integrado atende inspeções internacionais sem arrombamento",
      "Rodas duplas 360° deslizam com estabilidade em pisos de aeroporto",
    ],
    contras: [
      "Verifique sempre as dimensões externas exatas (incluindo rodinhas) no SKU escolhido",
      "Sem bolso frontal externo para acesso rápido a notebook",
    ],
    ofertas: ofertasPadrao("Mala de Bordo Sestini Polipropileno TSA"),
    fonteEspecificacoes: "Ficha técnica oficial Sestini Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "samsonite-fiero-2-bordo",
    nome: "Mala de Bordo Samsonite Fiero 2.0 (Policarbonato)",
    marca: "Samsonite",
    modelo: "Fiero 2.0 Bordo",
    categoriaSlug: "viagem-e-malas",
    resumo:
      "Mala rígida de bordo em policarbonato com acabamento microtexturizado antirrisco, expansor de capacidade, rodas spinner 360° e cadeado TSA integrado.",
    idealPara: "Quem viaja muito a trabalho ou exterior e prioriza leveza, policarbonato e acabamento durável.",
    especificacoes: [
      { chave: "Padrão de cabine", valor: "Bordo (confira medidas sem expansor aberto)" },
      { chave: "Material", valor: "Policarbonato microtexturizado" },
      { chave: "Segurança", valor: "Cadeado TSA embutido" },
      { chave: "Recursos", valor: "Rodas spinner 360° + zíper expansor" },
    ],
    destaquesCurtos: ["Policarbonato", "Cadeado TSA", "Antirrisco"],
    pros: [
      "Policarbonato alia excelente resistência estrutural com baixo peso",
      "Textura microdiamantada disfarça arranhões comuns em bagageiros",
      "Zíper expansor dá margem extra quando optar por despachar na volta",
    ],
    contras: [
      "Com o expansor aberto pode ultrapassar os 25 cm de profundidade de bordo — use fechado na cabine",
      "Posicionamento superior frente a malas nacionais de entrada",
    ],
    ofertas: ofertasPadrao("Mala de Bordo Samsonite Fiero 2.0"),
    fonteEspecificacoes: "Ficha técnica oficial Samsonite Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "swiss-move-bordo-abs-p",
    nome: "Mala de Bordo Swiss Move Rígida P (ABS)",
    marca: "Swiss Move",
    modelo: "Bordo ABS P",
    categoriaSlug: "viagem-e-malas",
    resumo:
      "Mala rígida econômica de bordo padrão ANAC em ABS leve, com 4 rodinhas 360°, puxador retrátil com regulagem de altura, cintas internas e cadeado numérico acoplado.",
    idealPara: "Viagens ocasionais nacionais onde a mala vai sempre na cabine com você.",
    especificacoes: [
      { chave: "Padrão de cabine", valor: "Bordo ANAC (até 10 kg)" },
      { chave: "Material", valor: "ABS rígido leve" },
      { chave: "Segurança", valor: "Cadeado numérico acoplado (não TSA)" },
      { chave: "Mobilidade", valor: "4 rodas 360° + alça retrátil" },
    ],
    destaquesCurtos: ["Bordo ANAC", "ABS Leve", "Rodas 360°"],
    pros: [
      "Opção acessível para quem viaja algumas vezes por ano com bagagem de mão",
      "Interior organizado com divisor de zíper e cintas elásticas",
      "Leve para levantar no bagageiro superior do avião",
    ],
    contras: [
      "Casco em ABS é mais vulnerável a trincas se despachada frequentemente no porão",
      "Cadeado numérico simples sem padrão internacional TSA",
    ],
    ofertas: ofertasPadrao("Mala de Bordo Swiss Move ABS P"),
    fonteEspecificacoes: "Ficha técnica oficial Swiss Move Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },

  // ===========================================================================
  // 13. HOBBIES, MÚSICA E CRIATIVIDADE (3 equipamentos criativos reais)
  // ===========================================================================
  {
    id: "wacom-one-ctl472",
    nome: "Mesa Digitalizadora Wacom One CTL472 (Pequena)",
    marca: "Wacom",
    modelo: "One by Wacom CTL472",
    categoriaSlug: "hobbies-e-criatividade",
    resumo:
      "Mesa digitalizadora compacta com caneta sem bateria de 2048 níveis de pressão, conexão USB simples e compatibilidade ampla com Windows, macOS e Chromebook.",
    idealPara: "Estudantes, professores, iniciantes em ilustração digital e edição de fotos.",
    especificacoes: [
      { chave: "Tipo", valor: "Mesa digitalizadora compacta (USB)" },
      { chave: "Área ativa", valor: "152 × 95 mm (Pequena)" },
      { chave: "Caneta", valor: "Sem bateria (ressonância eletromagnética · 2048 níveis)" },
      { chave: "Indicação", valor: "Ilustração digital, anotações e edição (Windows/macOS)" },
    ],
    destaquesCurtos: ["2048 Níveis", "Caneta s/ Pilha", "Plug & Play"],
    pros: [
      "Caneta leve sem bateria nunca precisa recarregar durante estudos ou desenhos",
      "Drivers estáveis da Wacom com altíssima durabilidade",
      "Compacta para caber facilmente na mochila ao lado do notebook",
    ],
    contras: [
      "Não possui botões de atalho físicos na moldura (usa atalhos do teclado do PC)",
      "Área pequena — ilustradores avançados podem preferir o tamanho médio (CTL672)",
    ],
    ofertas: ofertasPadrao("Mesa Digitalizadora Wacom One CTL472"),
    fonteEspecificacoes: "Ficha técnica oficial Wacom Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "fifine-ampligame-a8",
    nome: "Microfone Condensador USB Fifine AmpliGame A8",
    marca: "Fifine",
    modelo: "AmpliGame A8",
    categoriaSlug: "hobbies-e-criatividade",
    resumo:
      "Microfone condensador USB cardioide plug-and-play com botão mute touch no topo, dial físico de ganho, retorno de fone P2, pop filter e shock mount inclusos.",
    idealPara: "Criadores de conteúdo, podcasts iniciantes, aulas gravadas, lives e reuniões com voz limpa.",
    especificacoes: [
      { chave: "Tipo", valor: "Microfone condensador USB cardioide" },
      { chave: "Conexão", valor: "USB-C para USB-A (plug-and-play)" },
      { chave: "Controles", valor: "Mute touch no topo + ganho físico + saída P2" },
      { chave: "Indicação", valor: "Podcasts, aulas gravadas, lives e reuniões" },
    ],
    destaquesCurtos: ["Cardioide USB", "Mute Touch", "Shock Mount"],
    pros: [
      "Já vem completo com shock mount e pop filter na caixa — dispensa extras iniciais",
      "Botão de mudo por toque evita ruído de clique na gravação",
      "Saída P2 permite monitorar a própria voz em tempo real sem atraso",
    ],
    contras: [
      "Por ser condensador, capta mais reverberação em salas muito ecoantes sem tratamento",
      "Conexão exclusiva USB (não possui saída XLR para mesas de som profissionais)",
    ],
    ofertas: ofertasPadrao("Microfone USB Fifine AmpliGame A8"),
    fonteEspecificacoes: "Ficha técnica oficial Fifine Audio",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "yamaha-c40m-violao",
    nome: "Violão Clássico Acústico Yamaha C40M (Nylon)",
    marca: "Yamaha",
    modelo: "C40M",
    categoriaSlug: "hobbies-e-criatividade",
    resumo:
      "Violão acústico clássico tamanho adulto (4/4) com cordas de nylon, tampo em Spruce com acabamento fosco natural — referência histórica para estudantes de música.",
    idealPara: "Iniciantes e estudantes que buscam afinação estável, conforto nos dedos e ótimo acabamento.",
    especificacoes: [
      { chave: "Tipo", valor: "Clássico acústico (cordas de nylon)" },
      { chave: "Tampo", valor: "Spruce (acabamento fosco natural)" },
      { chave: "Escala / Braço", valor: "Nato / Rosewood · Tamanho 4/4" },
      { chave: "Indicação", valor: "Estudo musical, MPB, clássico e iniciantes" },
    ],
    destaquesCurtos: ["Cordas Nylon", "Tampo Spruce", "Referência Estudo"],
    pros: [
      "Controle de qualidade consistente da Yamaha garante boa afinação ao longo do braço",
      "Cordas de nylon são muito mais confortáveis para iniciantes do que cordas de aço",
      "Acabamento fosco no braço facilita o deslizamento da mão",
    ],
    contras: [
      "Versão puramente acústica — não possui captação elétrica/afinador embutido",
      "Capa/bag e afinador de clipe costumam ser adquiridos separadamente",
    ],
    ofertas: ofertasPadrao("Violao Classico Yamaha C40M Nylon"),
    fonteEspecificacoes: "Ficha técnica oficial Yamaha Musical Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },

  // ===========================================================================
  // 14. ALIMENTOS, CAFÉ E SUSTENTÁVEIS (3 itens reais)
  // ===========================================================================
  {
    id: "stanley-quencher-1-18l",
    nome: "Copo Térmico Stanley Quencher H2.0 1,18L (Aço Inox)",
    marca: "Stanley",
    modelo: "Quencher H2.0 1,18L",
    categoriaSlug: "alimentos-e-sustentaveis",
    resumo:
      "Copo térmico reutilizável de 1,18 L em aço inox 18/8 reciclado livre de BPA, isolamento a vácuo de parede dupla, alça lateral ergonômica, canudo reutilizável e base compatível com porta-copos.",
    idealPara: "Manter hidratação gelada o dia inteiro na mesa de trabalho, academia ou carro reduzindo descartáveis.",
    especificacoes: [
      { chave: "Tipo", valor: "Copo térmico reutilizável (parede dupla a vácuo)" },
      { chave: "Material", valor: "Aço Inox 18/8 reciclado (livre de BPA)" },
      { chave: "Capacidade / Peso", valor: "1,18 Litros" },
      { chave: "Tampa", valor: "FlowState 3 posições + canudo reutilizável" },
    ],
    destaquesCurtos: ["1,18 Litros", "Inox 18/8", "Livre de BPA"],
    pros: [
      "Alta capacidade reduz idas constantes ao filtro e substitui garrafas plásticas descartáveis",
      "Base afunilada encaixa na maioria dos porta-copos de veículos",
      "Pode ir à lava-louças e tem construção robusta de longa vida útil",
    ],
    contras: [
      "Tampa com canudo não é 100% hermética se tombada dentro de mochila",
      "Prefira lojas oficiais/autorizadas para evitar falsificações comuns no mercado",
    ],
    ofertas: ofertasPadrao("Copo Termico Stanley Quencher 1,18L"),
    fonteEspecificacoes: "Ficha técnica oficial Stanley Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "orfeu-classico-graos-1kg",
    nome: "Café em Grãos Orfeu Clássico 100% Arábica (1 kg)",
    marca: "Orfeu",
    modelo: "Clássico em Grãos 1 kg",
    categoriaSlug: "alimentos-e-sustentaveis",
    resumo:
      "Café especial em grãos 100% Arábica de fazendas certificadas no Sul de Minas e Mogiana, torra média equilibrada com notas florais e frutadas, ideal para moagem na hora.",
    idealPara: "Quem usa moedor ou cafeteira espresso/coada e busca café especial consistente no dia a dia.",
    especificacoes: [
      { chave: "Tipo", valor: "Café especial em grãos 100% Arábica" },
      { chave: "Torra", valor: "Média equilibrada (intensidade 6)" },
      { chave: "Capacidade / Peso", valor: "1 kg com válvula aromática" },
      { chave: "Origem", valor: "Fazendas certificadas (Sul de Minas / Alta Mogiana)" },
    ],
    destaquesCurtos: ["100% Arábica", "Torra Média", "Pacote 1 kg"],
    pros: [
      "Moer os grãos na hora preserva muito mais aroma do que café pré-moído tradicional",
      "Perfil sensorial equilibrado funciona bem tanto no espresso quanto no coado",
      "Embalagem de 1 kg com válvula desgaseificadora oferece ótimo rendimento mensal",
    ],
    contras: [
      "Exige moedor de café ou máquina superautomática (não vem moído)",
      "Confira sempre a data de torra/validade informada pelo vendedor",
    ],
    ofertas: ofertasPadrao("Cafe em Graos Orfeu Classico 1kg"),
    fonteEspecificacoes: "Ficha técnica oficial Orfeu Cafés Especiais",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "termolar-garrafa-magic-pump-1l",
    nome: "Garrafa Térmica Termolar Magic Pump 1L",
    marca: "Termolar",
    modelo: "Magic Pump 1L",
    categoriaSlug: "alimentos-e-sustentaveis",
    resumo:
      "Garrafa térmica clássica de 1 litro com sistema de bombeamento por pressão (sem precisar inclinar), ampola de vidro de alta conservação térmica e jato forte sem pingar.",
    idealPara: "Servir café coado quente na mesa de casa ou escritório durante toda a manhã.",
    especificacoes: [
      { chave: "Tipo", valor: "Garrafa térmica de mesa com bomba de pressão" },
      { chave: "Capacidade / Peso", valor: "1 Litro" },
      { chave: "Ampola", valor: "Vidro com isolamento térmico (até 12h quente)" },
      { chave: "Material externo", valor: "Plástico resistente livre de BPA" },
    ],
    destaquesCurtos: ["1 Litro", "Sistema Bomba", "Ampola Vidro"],
    pros: [
      "Ampola de vidro conserva a temperatura do café por muitas horas sem alterar o sabor",
      "Acionamento por pressão superior permite servir com uma mão sem abrir a tampa",
      "Peças de reposição (ampola e bomba) amplamente encontradas no Brasil",
    ],
    contras: [
      "Ampola de vidro requer cuidado contra quedas e choques térmicos bruscos",
      "Formato de mesa não foi feito para transportar deitada em bolsas",
    ],
    ofertas: ofertasPadrao("Garrafa Termica Termolar Magic Pump 1L"),
    fonteEspecificacoes: "Ficha técnica oficial Termolar Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },

  // ===========================================================================
  // 15. PROFISSIONAL, COMÉRCIO E PRESENTES (3 equipamentos reais)
  // ===========================================================================
  {
    id: "kindle-11-geracao-16gb",
    nome: "Leitor Digital Amazon Kindle 11ª Geração (16 GB)",
    marca: "Amazon",
    modelo: "Kindle 11ª Geração 16 GB",
    categoriaSlug: "profissional-e-presentes",
    resumo:
      "Leitor de e-books ultraleve (~158 g) com tela antirreflexo de 6 polegadas e 300 ppi, luz frontal ajustável, porta USB-C, 16 GB de armazenamento e semanas de bateria.",
    idealPara: "Leitores frequentes, estudantes e como presente útil durável de altíssima aceitação.",
    especificacoes: [
      { chave: "Tipo", valor: "Leitor digital E-Ink (e-books)" },
      { chave: "Tela", valor: "6\" E-Ink antirreflexo 300 ppi com luz frontal" },
      { chave: "Armazenamento", valor: "16 GB (milhares de livros)" },
      { chave: "Conectividade", valor: "Wi-Fi + USB-C" },
      { chave: "Peso / Bateria", valor: "Aprox. 158 g · Semanas por recarga" },
    ],
    destaquesCurtos: ["Tela 300 ppi", "16 GB · USB-C", "158 g Leve"],
    pros: [
      "Tela E-Ink de 300 ppi permite ler sob sol direto sem reflexo nem cansaço visual de telas LCD",
      "16 GB guardam milhares de livros com bateria durando semanas",
      "Presente útil que agrada diferentes idades e perfis de leitura",
    ],
    contras: [
      "Não possui proteção à prova d'água IPX8 (recurso presente no Kindle Paperwhite)",
      "Tela em tons de cinza não é indicada para quadrinhos coloridos ou PDFs técnicos pesados",
    ],
    ofertas: ofertasPadrao("Kindle 11 Geracao 16GB"),
    fonteEspecificacoes: "Ficha técnica oficial Amazon Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "brother-dcp-l2540dw",
    nome: "Multifuncional Laser Monocromática Brother DCP-L2540DW",
    marca: "Brother",
    modelo: "DCP-L2540DW",
    categoriaSlug: "profissional-e-presentes",
    resumo:
      "Multifuncional laser preto e branco com impressão frente e verso automática (duplex), alimentador automático de documentos (ADF) para 35 folhas, Wi-Fi e Ethernet.",
    idealPara: "Escritórios, estudantes que imprimem apostilas e pequenos negócios com alto volume em P&B.",
    especificacoes: [
      { chave: "Tipo", valor: "Multifuncional Laser Monocromática (Duplex + ADF)" },
      { chave: "Recursos", valor: "Duplex automático + Scanner c/ ADF 35 folhas" },
      { chave: "Conectividade", valor: "Wi-Fi, Ethernet e USB" },
      { chave: "Bandeja", valor: "Capacidade para até 250 folhas" },
    ],
    destaquesCurtos: ["Laser P&B", "Duplex + ADF", "Wi-Fi + Rede"],
    pros: [
      "Impressão a laser não resseca cabeçote mesmo se ficar semanas sem uso",
      "Duplex automático e ADF de 35 folhas aceleram digitalização e impressão de contratos/apostilas",
      "Ampla oferta de toners compatíveis e originais no mercado brasileiro",
    ],
    contras: [
      "Imprime apenas em preto e branco (não faz impressões coloridas)",
      "Atenção à voltagem (modelos laser no Brasil geralmente são 127V exclusivos — confira antes de ligar)",
    ],
    ofertas: ofertasPadrao("Impressora Laser Brother DCP-L2540DW"),
    fonteEspecificacoes: "Ficha técnica oficial Brother Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
  {
    id: "elgin-i9-impressora-termica",
    nome: "Impressora Térmica Não Fiscal Elgin i9 (USB / Guilhotina)",
    marca: "Elgin",
    modelo: "Elgin i9",
    categoriaSlug: "profissional-e-presentes",
    resumo:
      "Impressora térmica não fiscal de 80 mm amplamente adotada em balcões, delivery e PDV no Brasil, com velocidade de até 300 mm/s, guilhotina automática e alta robustez.",
    idealPara: "Comércios, restaurantes, delivery, emissão de cupons NFC-e/SAT e etiquetas de pedidos.",
    especificacoes: [
      { chave: "Tipo", valor: "Impressora térmica não fiscal 80 mm (ESC/POS)" },
      { chave: "Velocidade", valor: "Até 300 mm/s com guilhotina automática" },
      { chave: "Conectividade", valor: "USB (confira variantes com Ethernet ou Serial)" },
      { chave: "Alimentação", valor: "Fonte externa bivolt · Bobina 80 mm / 58 mm" },
    ],
    destaquesCurtos: ["Bobina 80 mm", "300 mm/s", "Guilhotina Auto"],
    pros: [
      "Dispensa tinta ou toner — utiliza apenas bobina térmica padrão 80 mm",
      "Guilhotina automática e velocidade de 300 mm/s agilizam filas e pedidos de delivery",
      "Padrão ESC/POS reconhecido pela maioria dos softwares de PDV e gestão no Brasil",
    ],
    contras: [
      "Confirme as portas exatas do anúncio (somente USB vs. USB + Ethernet/Serial)",
      "Imprime apenas em papel térmico monocromático (cupons e comprovantes)",
    ],
    ofertas: ofertasPadrao("Impressora Termica Elgin i9"),
    fonteEspecificacoes: "Ficha técnica oficial Elgin Automação Brasil",
    atualizadoEm: DATA_EXPANSAO,
  },
]
