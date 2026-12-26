import { tiposProdutoExpansao } from "@/data/taxonomia-expansao"
import type {
  Departamento,
  FaixaMercado,
  IntensidadeUso,
  JornadaNecessidade,
  NivelTecnico,
  PosicionamentoProduto,
  Subcategoria,
  TipoProduto,
} from "@/lib/validators/taxonomia"

/**
 * Prefixos reservados adicionais da plataforma de descoberta (além dos
 * formatos em data/experiencias.ts) — garantem zero colisão com /[categoria].
 */
export const RESERVED_DISCOVERY_PREFIXES = [
  "explorar",
  "departamentos",
] as const

export const FAIXA_MERCADO_LABELS: Record<FaixaMercado, string> = {
  entrada: "Econômico",
  intermediario: "Acessível / Intermediário",
  intermediario_avancado: "Intermediário Avançado",
  superior: "Alto investimento",
  luxo: "Luxo",
}

export const INTENSIDADE_USO_LABELS: Record<IntensidadeUso, string> = {
  ocasional: "Uso ocasional",
  frequente: "Uso diário / frequente",
  intensivo: "Uso intensivo",
  profissional: "Uso profissional",
}

export const NIVEL_TECNICO_LABELS: Record<NivelTecnico, string> = {
  basico: "Básico",
  funcional: "Funcional",
  intermediario: "Intermediário",
  avancado: "Avançado",
  profissional: "Profissional",
  especializado: "Especializado",
}

export const POSICIONAMENTO_LABELS: Record<PosicionamentoProduto, string> = {
  economico: "Econômico",
  essencial: "Essencial",
  custo_beneficio: "Custo-benefício",
  equilibrado: "Equilibrado",
  design_premium: "Design & Acabamento",
  especializado: "Especializado",
  profissional: "Profissional",
  luxo: "Luxo",
}

// =============================================================================
// 18 DEPARTAMENTOS UNIVERSALMENTE MODELADOS (BRASIL — 50 GRUPOS CONSOLIDADOS)
// Apenas departamentos com status "ativo" geram páginas indexáveis e sitemap.
// Departamentos "em_expansao" estão prontos na arquitetura para receber produtos
// via data/ ou CSV/DB sem refatoração de código — nunca geram páginas vazias.
// =============================================================================
export const departamentos: Departamento[] = [
  {
    slug: "tecnologia-e-eletronicos",
    nome: "Tecnologia e Eletrônicos",
    descricaoCurta:
      "Smartphones, notebooks, áudio sem fio, computadores, monitores e acessórios digitais.",
    descricaoSeo:
      "Hub de Tecnologia e Eletrônicos do Crivo Certo: compare smartphones 5G, notebooks para estudar, fones Bluetooth com ANC e eletrônicos por fichas oficiais.",
    status: "ativo",
    ordem: 1,
    categoriasSlugs: ["celulares", "informatica", "tecnologia"],
    subcategoriasPlanejadas: [
      "Smartphones e Acessórios",
      "Notebooks e Computadores",
      "Áudio, Fones e Vídeo",
      "Tablets e Leitores",
      "Monitores e Impressoras",
      "Roteadores, Redes e Armazenamento",
      "Smartwatches",
    ],
  },
  {
    slug: "casa-e-cozinha",
    nome: "Casa e Cozinha",
    descricaoCurta:
      "Eletroportáteis, cozinha, cafeteiras, eletrodomésticos, organização e limpeza prática.",
    descricaoSeo:
      "Hub de Casa e Cozinha: compare air fryers de cesto e Oven, cafeteiras, aspiradores robôs e eletrodomésticos por capacidade, potência e medidas reais.",
    status: "ativo",
    ordem: 2,
    categoriasSlugs: ["casa-e-cozinha", "eletrodomesticos"],
    subcategoriasPlanejadas: [
      "Eletroportáteis de Cozinha",
      "Cafeteiras e Preparo de Café",
      "Limpeza e Aspiradores Robôs",
      "Eletrodomésticos de Linha Branca",
      "Utensílios e Panelas",
      "Organização e Lavanderia",
    ],
  },
  {
    slug: "games-e-entretenimento",
    nome: "Games e Entretenimento",
    descricaoCurta:
      "Teclados mecânicos, mouses FPS, headsets, consoles, controles e setup para streaming.",
    descricaoSeo:
      "Hub de Games e Entretenimento: compare teclados mecânicos ABNT2, mouses leves para FPS e headsets gamer por especificações técnicas verificáveis.",
    status: "ativo",
    ordem: 3,
    categoriasSlugs: ["teclados", "mouses", "headsets"],
    subcategoriasPlanejadas: [
      "Teclados Mecânicos",
      "Mouses para FPS",
      "Headsets Gamer",
      "Consoles e Controles",
      "Monitores e Cadeiras Gamer",
      "Streaming e Microfones",
    ],
  },
  {
    slug: "casa-decoracao-e-moveis",
    nome: "Móveis, Decoração e Clima",
    descricaoCurta:
      "Móveis, colchões certificados, decoração, iluminação, cama/mesa/banho e climatização residencial.",
    descricaoSeo:
      "Hub de Móveis, Decoração e Clima: compare colchões de espuma D33, molas ensacadas e híbridos certificados pelo Inmetro por suporte de peso e conforto.",
    status: "ativo",
    ordem: 4,
    categoriasSlugs: ["moveis-e-colchoes"],
    subcategoriasPlanejadas: [
      "Móveis e Estantes",
      "Colchões e Camas",
      "Decoração e Iluminação",
      "Cama, Mesa e Banho",
      "Climatização e Ventilação",
    ],
  },
  {
    slug: "casa-inteligente-e-seguranca",
    nome: "Casa Inteligente e Segurança",
    descricaoCurta:
      "Câmeras Wi-Fi, fechaduras digitais, lâmpadas e tomadas inteligentes e segurança residencial.",
    descricaoSeo:
      "Hub de Casa Inteligente e Segurança: compare câmeras Wi-Fi internas 360° e externas IP67 por resolução, visão noturna, microSD e compatibilidade.",
    status: "ativo",
    ordem: 5,
    categoriasSlugs: ["casa-inteligente"],
    subcategoriasPlanejadas: [
      "Câmeras de Segurança Wi-Fi",
      "Fechaduras Digitais",
      "Iluminação e Tomadas Smart",
      "Assistentes de Voz e Hubs",
      "Sensores e Alarmes Residenciais",
    ],
  },
  {
    slug: "escritorio-e-estudos",
    nome: "Escritório, Estudos e Livros",
    descricaoCurta:
      "Cadeiras ergonômicas NR-17, mesas, papelaria, livros e acessórios para produtividade diária.",
    descricaoSeo:
      "Hub de Escritório e Estudos: compare cadeiras ergonômicas em tela mesh NR-17 para home office por ajustes 3D, pistão e carga suportada.",
    status: "ativo",
    ordem: 6,
    categoriasSlugs: ["escritorio"],
    subcategoriasPlanejadas: [
      "Cadeiras Ergonômicas",
      "Mesas e Estações de Trabalho",
      "Suportes e Ergonomia",
      "Papelaria e Organização",
      "Livros e Leitura",
    ],
  },
  {
    slug: "beleza-e-cuidados-pessoais",
    nome: "Beleza e Cuidados Pessoais",
    descricaoCurta:
      "Cabelo, pele, maquiagem, barbear, perfumes e aparelhos de higiene e estética pessoal.",
    descricaoSeo:
      "Hub de Beleza e Cuidados Pessoais: compare secadores de cabelo AC, compactos e motores digitais brushless por potência, peso e tecnologia iônica.",
    status: "ativo",
    ordem: 7,
    categoriasSlugs: ["beleza"],
    subcategoriasPlanejadas: [
      "Cuidados com Cabelo",
      "Barbear e Aparadores",
      "Cuidados com a Pele",
      "Maquiagem e Perfumes",
      "Higiene Oral e Corporal",
    ],
  },
  {
    slug: "saude-bem-estar-e-acessibilidade",
    nome: "Saúde, Bem-Estar e Acessibilidade",
    descricaoCurta:
      "Medidores domésticos certificados, inaladores, conforto ergonômico e cuidados em casa.",
    descricaoSeo:
      "Hub de Saúde e Bem-Estar: compare aparelhos de pressão de braço e inaladores com registro Anvisa e selo Inmetro por fichas oficiais.",
    status: "ativo",
    ordem: 8,
    categoriasSlugs: ["saude-e-bem-estar"],
    subcategoriasPlanejadas: [
      "Monitoramento e Saúde Doméstica",
      "Bem-Estar e Relaxamento",
      "Produtos para Idosos",
      "Acessibilidade e Mobilidade Assistida",
    ],
  },
  {
    slug: "moda-e-acessorios",
    nome: "Moda, Calçados e Acessórios",
    descricaoCurta:
      "Roupas tecnológicas, moda esportiva UV50+, calçados, bolsas e acessórios funcionais.",
    descricaoSeo:
      "Hub de Moda e Acessórios: compare camisetas esportivas e funcionais por tecido respirável, proteção UV50+ e secagem rápida.",
    status: "ativo",
    ordem: 9,
    categoriasSlugs: ["moda-esportiva"],
    subcategoriasPlanejadas: [
      "Roupas e Moda Esportiva",
      "Calçados Casuais e Esportivos",
      "Bolsas, Carteiras e Acessórios",
      "Joias e Relógios",
    ],
  },
  {
    slug: "esporte-e-lazer",
    nome: "Esportes, Fitness e Aventura",
    descricaoCurta:
      "Corrida, musculação, bicicletas aro 29, mobilidade urbana, camping e atividades ao ar livre.",
    descricaoSeo:
      "Hub de Esportes, Fitness e Aventura: compare tênis de corrida de treino e prova e bicicletas MTB aro 29 por especificações oficiais.",
    status: "ativo",
    ordem: 10,
    categoriasSlugs: ["esporte-e-corrida"],
    subcategoriasPlanejadas: [
      "Corrida e Caminhada",
      "Fitness e Musculação em Casa",
      "Bicicletas e Mobilidade Urbana",
      "Camping, Trilhas e Aventura",
      "Esportes Coletivos",
    ],
  },
  {
    slug: "automotivo",
    nome: "Automotivo e Motos",
    descricaoCurta:
      "Compressores portáteis, dashcams, limpeza automotiva pH neutro e segurança veicular.",
    descricaoSeo:
      "Hub Automotivo e Motos: compare compressores de ar portáteis, câmeras veiculares Full HD e produtos de estética automotiva por fichas oficiais.",
    status: "ativo",
    ordem: 11,
    categoriasSlugs: ["automotivo-e-motos"],
    subcategoriasPlanejadas: [
      "Acessórios para Carros",
      "Motos, Capacetes e Acessórios",
      "Limpeza e Estética Automotiva",
      "Eletrônicos e Segurança Veicular",
      "Ferramentas de Emergência",
    ],
  },
  {
    slug: "ferramentas-e-construcao",
    nome: "Ferramentas, Reforma e Jardim",
    descricaoCurta:
      "Parafusadeiras e furadeiras a bateria, ferramentas manuais, reforma, jardim e oficina.",
    descricaoSeo:
      "Hub de Ferramentas, Reforma e Jardim: compare parafusadeiras 12V e 20V brushless por torque em Nm, função impacto e mandril.",
    status: "ativo",
    ordem: 12,
    categoriasSlugs: ["ferramentas"],
    subcategoriasPlanejadas: [
      "Ferramentas Elétricas e a Bateria",
      "Ferramentas Manuais e Medição",
      "Construção, Reforma e Pintura",
      "Jardim, Piscina e Agro",
      "Organização de Oficina",
    ],
  },
  {
    slug: "pets",
    nome: "Pets",
    descricaoCurta:
      "Fontes bebedouro, comedouros inox, higiene, camas e transporte seguro para cães e gatos.",
    descricaoSeo:
      "Hub Pets: compare fontes bebedouro, comedouros em aço inox e caixas de transporte por porte, segurança de material e facilidade de limpeza.",
    status: "ativo",
    ordem: 13,
    categoriasSlugs: ["pets-e-cuidados"],
    subcategoriasPlanejadas: [
      "Alimentação e Hidratação",
      "Higiene e Limpeza Pet",
      "Camas e Conforto",
      "Transporte e Passeio",
      "Brinquedos e Enriquecimento",
    ],
  },
  {
    slug: "bebes-e-criancas",
    nome: "Bebês, Crianças e Brinquedos",
    descricaoCurta:
      "Cadeirinhas certificadas pelo Inmetro, ISOFIX 360°, carrinhos e itens infantis.",
    descricaoSeo:
      "Hub Bebês e Crianças: compare cadeirinhas automotivas com registro Inmetro por grupos de peso, fixação ISOFIX e rotação 360°.",
    status: "ativo",
    ordem: 14,
    categoriasSlugs: ["bebes-e-infantil"],
    subcategoriasPlanejadas: [
      "Carrinhos e Passeio",
      "Cadeirinhas e Segurança (Inmetro)",
      "Berços e Quarto Infantil",
      "Alimentação Infantil",
      "Brinquedos e Jogos Infantis",
    ],
  },
  {
    slug: "viagem-e-mobilidade",
    nome: "Viagem, Malas e Mochilas",
    descricaoCurta:
      "Malas padrão bordo ANAC, malas de despacho, mochilas para notebook e organizadores.",
    descricaoSeo:
      "Hub de Viagem e Mobilidade: compare malas de bordo padrão ANAC em ABS, polipropileno e policarbonato com cadeado TSA e rodas 360°.",
    status: "ativo",
    ordem: 15,
    categoriasSlugs: ["viagem-e-malas"],
    subcategoriasPlanejadas: [
      "Malas de Bordo (ANAC) e Despacho",
      "Mochilas de Viagem e Notebook",
      "Organizadores e Nécessaires",
      "Adaptadores e Acessórios Portáteis",
    ],
  },
  {
    slug: "hobbies-e-criatividade",
    nome: "Hobbies, Música e Fotografia",
    descricaoCurta:
      "Mesas digitalizadoras, microfones USB, instrumentos musicais, fotografia e projetos criativos.",
    descricaoSeo:
      "Hub de Hobbies, Música e Fotografia: compare mesas digitalizadoras, microfones condensadores USB e instrumentos para estudo por especificações oficiais.",
    status: "ativo",
    ordem: 16,
    categoriasSlugs: ["hobbies-e-criatividade"],
    subcategoriasPlanejadas: [
      "Fotografia e Vídeo",
      "Música e Instrumentos",
      "Desenho e Ilustração",
      "Artesanato e Hobbies",
    ],
  },
  {
    slug: "alimentos-bebidas-e-festas",
    nome: "Alimentos, Festas e Sustentáveis",
    descricaoCurta:
      "Cafés 100% Arábica, copos e garrafas térmicas reutilizáveis e itens sustentáveis para o dia a dia.",
    descricaoSeo:
      "Hub de Alimentos, Café e Sustentáveis: compare copos térmicos em aço inox, garrafas térmicas e cafés em grãos por fichas oficiais.",
    status: "ativo",
    ordem: 17,
    categoriasSlugs: ["alimentos-e-sustentaveis"],
    subcategoriasPlanejadas: [
      "Cafés Especiais e Bebidas",
      "Alimentos Funcionais e Despensa",
      "Festas e Eventos",
      "Produtos Sustentáveis e Reutilizáveis",
    ],
  },
  {
    slug: "profissional-industria-e-presentes",
    nome: "Profissional, Indústria e Presentes",
    descricaoCurta:
      "Impressoras laser e térmicas para comércio, leitores digitais e presentes úteis duráveis.",
    descricaoSeo:
      "Hub Profissional, Comércio e Presentes: compare impressoras laser multifuncionais, térmicas 80 mm e leitores digitais por especificações oficiais.",
    status: "ativo",
    ordem: 18,
    categoriasSlugs: ["profissional-e-presentes"],
    subcategoriasPlanejadas: [
      "Equipamentos Profissionais",
      "Indústria e Comércio",
      "Ideias de Presentes",
      "Seleções Sazonais",
    ],
  },
]

// =============================================================================
// SUBCATEGORIAS OPCIONAIS (PROFUNDIDADE VARIÁVEL SEM HIERARQUIA ARTIFICIAL)
// =============================================================================
export const subcategorias: Subcategoria[] = [
  {
    slug: "eletroportateis-cozinha",
    nome: "Eletroportáteis de Cozinha",
    departamentoSlug: "casa-e-cozinha",
    categoriaSlug: "casa-e-cozinha",
    descricao: "Fritadeiras sem óleo de cesto e forno (Oven) para preparo diário.",
    status: "ativo",
  },
  {
    slug: "preparo-de-cafe",
    nome: "Preparo de Café",
    departamentoSlug: "casa-e-cozinha",
    categoriaSlug: "casa-e-cozinha",
    descricao: "Cafeteiras de cápsulas, espresso semiautomáticas e elétricas de filtro.",
    status: "ativo",
  },
  {
    slug: "limpeza-inteligente",
    nome: "Limpeza Inteligente",
    departamentoSlug: "casa-e-cozinha",
    categoriaSlug: "eletrodomesticos",
    descricao: "Aspiradores robôs de entrada, perfil slim e mapeamento a laser LDS.",
    status: "ativo",
  },
  {
    slug: "smartphones-5g",
    nome: "Smartphones 5G",
    departamentoSlug: "tecnologia-e-eletronicos",
    categoriaSlug: "celulares",
    descricao: "Celulares intermediários e de entrada com conectividade 5G no Brasil.",
    status: "ativo",
  },
  {
    slug: "notebooks-produtividade",
    nome: "Notebooks para Estudos e Produtividade",
    departamentoSlug: "tecnologia-e-eletronicos",
    categoriaSlug: "informatica",
    descricao: "Notebooks de 15,6\" com SSD NVMe focados em rotina acadêmica e trabalho.",
    status: "ativo",
  },
  {
    slug: "audio-sem-fio",
    nome: "Áudio Sem Fio",
    departamentoSlug: "tecnologia-e-eletronicos",
    categoriaSlug: "tecnologia",
    descricao: "Fones Bluetooth intra-auriculares TWS, on-ear e over-ear com ANC.",
    status: "ativo",
  },
  {
    slug: "perifericos-competitivos",
    nome: "Periféricos Competitivos e Setup",
    departamentoSlug: "games-e-entretenimento",
    descricao: "Teclados mecânicos, mouses de baixa latência e headsets multiplataforma.",
    status: "ativo",
  },
  {
    slug: "redes-e-armazenamento",
    nome: "Redes, Armazenamento e Impressão",
    departamentoSlug: "tecnologia-e-eletronicos",
    categoriaSlug: "informatica",
    descricao: "Roteadores Wi-Fi 6/Mesh, SSDs NVMe/externos e impressoras multifuncionais.",
    status: "ativo",
  },
  {
    slug: "tvs-e-caixas-som",
    nome: "Smart TVs e Caixas Portáteis",
    departamentoSlug: "tecnologia-e-eletronicos",
    categoriaSlug: "tecnologia",
    descricao: "Smart TVs 4K UHD, soundbars e caixas Bluetooth resistentes à água.",
    status: "ativo",
  },
  {
    slug: "smartwatches-e-wearables",
    nome: "Smartwatches e Pulseiras Fitness",
    departamentoSlug: "tecnologia-e-eletronicos",
    categoriaSlug: "celulares",
    descricao: "Relógios inteligentes com GPS, chamadas Bluetooth e pulseiras esportivas.",
    status: "ativo",
  },
  {
    slug: "preparo-e-batedeiras",
    nome: "Batedeiras, Processadores e Fornos",
    departamentoSlug: "casa-e-cozinha",
    categoriaSlug: "casa-e-cozinha",
    descricao: "Batedeiras planetárias, multiprocessadores, grills e sanduicheiras.",
    status: "ativo",
  },
  {
    slug: "micro-ondas-e-tratamento-agua",
    nome: "Micro-ondas, Purificadores e Cozinha",
    departamentoSlug: "casa-e-cozinha",
    categoriaSlug: "eletrodomesticos",
    descricao: "Micro-ondas 20L a 34L, purificadores certificados e liquidificadores.",
    status: "ativo",
  },
  {
    slug: "sono-e-climatizacao",
    nome: "Colchões, Travesseiros e Climatização",
    departamentoSlug: "casa-decoracao-e-moveis",
    categoriaSlug: "moveis-e-colchoes",
    descricao: "Colchões Inmetro, travesseiros ergonômicos e ventiladores silenciosos.",
    status: "ativo",
  },
  {
    slug: "seguranca-e-automacao",
    nome: "Câmeras, Fechaduras e Automação",
    departamentoSlug: "casa-inteligente-e-seguranca",
    categoriaSlug: "casa-inteligente",
    descricao: "Câmeras Wi-Fi, fechaduras digitais, tomadas e alto-falantes inteligentes.",
    status: "ativo",
  },
  {
    slug: "ergonomia-home-office",
    nome: "Cadeiras, Suportes e Organização",
    departamentoSlug: "escritorio-e-estudos",
    categoriaSlug: "escritorio",
    descricao: "Cadeiras NR-17, braços articulados, luminárias e suportes ergonômicos.",
    status: "ativo",
  },
  {
    slug: "cabelo-barba-e-higiene",
    nome: "Cabelo, Barbear e Higiene Oral",
    departamentoSlug: "beleza-e-cuidados-pessoais",
    categoriaSlug: "beleza",
    descricao: "Secadores, modeladores, aparadores sem fio e escovas de dentes elétricas.",
    status: "ativo",
  },
  {
    slug: "monitoramento-saude-casa",
    nome: "Monitoramento e Recuperação",
    departamentoSlug: "saude-bem-estar-e-acessibilidade",
    categoriaSlug: "saude-e-bem-estar",
    descricao: "Medidores de pressão, balanças de bioimpedância, oxímetros e termômetros.",
    status: "ativo",
  },
  {
    slug: "moda-e-calcados-diarios",
    nome: "Roupas Técnicas, Tênis e Relógios",
    departamentoSlug: "moda-e-acessorios",
    categoriaSlug: "moda-esportiva",
    descricao: "Camisetas dry-fit/UV50+, tênis casuais urbanos e relógios resistentes.",
    status: "ativo",
  },
  {
    slug: "corrida-ciclismo-e-fitness",
    nome: "Corrida, Ciclismo e Treino em Casa",
    departamentoSlug: "esporte-e-lazer",
    categoriaSlug: "esporte-e-corrida",
    descricao: "Tênis de corrida, bicicletas aro 29, faixas elásticas e colchonetes.",
    status: "ativo",
  },
  {
    slug: "estetica-e-seguranca-veicular",
    nome: "Estética, Capacetes e Acessórios",
    departamentoSlug: "automotivo",
    categoriaSlug: "automotivo-e-motos",
    descricao: "Aspiradores 12V, compressores, produtos de limpeza e capacetes certificados.",
    status: "ativo",
  },
  {
    slug: "eletricas-lavadoras-e-manuais",
    nome: "Elétricas, Lavadoras e Medição",
    departamentoSlug: "ferramentas-e-construcao",
    categoriaSlug: "ferramentas",
    descricao: "Parafusadeiras, lavadoras de alta pressão, trenas a laser e maletas.",
    status: "ativo",
  },
  {
    slug: "higiene-conforto-e-passeio-pet",
    nome: "Hidratação, Higiene e Passeio Pet",
    departamentoSlug: "pets",
    categoriaSlug: "pets-e-cuidados",
    descricao: "Bebedouros fonte, comedouros inox, tapetes higiênicos e camas.",
    status: "ativo",
  },
  {
    slug: "seguranca-e-passeio-bebe",
    nome: "Cadeirinhas, Carrinhos e Cuidados",
    departamentoSlug: "bebes-e-criancas",
    categoriaSlug: "bebes-e-infantil",
    descricao: "Cadeirinhas Inmetro, carrinhos de passeio, babás eletrônicas e acessórios.",
    status: "ativo",
  },
  {
    slug: "malas-mochilas-e-viagem",
    nome: "Malas, Mochilas e Energia Portátil",
    departamentoSlug: "viagem-e-mobilidade",
    categoriaSlug: "viagem-e-malas",
    descricao: "Malas de bordo ANAC, mochilas executivas, powerbanks e carregadores GaN.",
    status: "ativo",
  },
  {
    slug: "musica-foto-e-criacao",
    nome: "Música, Fotografia e Desenho Digital",
    departamentoSlug: "hobbies-e-criatividade",
    categoriaSlug: "hobbies-e-criatividade",
    descricao: "Teclados, violões, mesas digitalizadoras, LEDs e microfones de lapela.",
    status: "ativo",
  },
  {
    slug: "cafe-especial-e-termicos",
    nome: "Café Especial e Recipientes Térmicos",
    departamentoSlug: "alimentos-bebidas-e-festas",
    categoriaSlug: "alimentos-e-sustentaveis",
    descricao: "Moedores, métodos manuais, garrafas e potes herméticos reutilizáveis.",
    status: "ativo",
  },
  {
    slug: "energia-comercio-e-presentes",
    nome: "Proteção Elétrica, Comércio e Presentes",
    departamentoSlug: "profissional-industria-e-presentes",
    categoriaSlug: "profissional-e-presentes",
    descricao: "Nobreaks, filtros DPS, leitores digitais e presentes úteis duráveis.",
    status: "ativo",
  },
]

// =============================================================================
// TIPOS DE PRODUTO CONFIGURÁVEIS (9 ATIVOS + 5 BLUEPRINTS DE EXPANSÃO)
// Cada tipo define: (1) escala contextual própria de níveis e (2) atributos
// técnicos dinâmicos que alimentam filtros e comparações contextuais.
// =============================================================================
export const tiposProduto: TipoProduto[] = [
  // --- 1. AIR FRYER (ATIVO) ---
  {
    slug: "air-fryer",
    nome: "Air Fryer",
    nomePlural: "Air Fryers",
    departamentoSlug: "casa-e-cozinha",
    categoriaSlug: "casa-e-cozinha",
    subcategoriaSlug: "eletroportateis-cozinha",
    descricao:
      "Fritadeiras elétricas sem óleo nos formatos de cesto tradicional ou forno (Oven).",
    status: "ativo",
    escalaNiveis: [
      {
        slug: "economico",
        rotulo: "Compacta Econômica",
        descricao: "Modelos diretos de 4 L e painel mecânico para 1 a 2 pessoas.",
        ordem: 1,
        criterioVerificavel: "Volume até 4 L, potência até 1500 W e painel mecânico.",
      },
      {
        slug: "essencial",
        rotulo: "Essencial Otimizada",
        descricao: "Compactas com cesto quadrado ou corpo estreito em inox.",
        ordem: 2,
        criterioVerificavel: "Cesto quadrado 4 L ou compacto 4,6 L com 1500 W.",
      },
      {
        slug: "intermediario",
        rotulo: "Família 5 L / Digital",
        descricao: "Maior área útil (5 L · 1800–1900 W) ou painel digital touch com 2 anos de garantia.",
        ordem: 3,
        criterioVerificavel: "Capacidade de 5 L (1800–1900 W) ou painel digital touch.",
      },
      {
        slug: "avancado",
        rotulo: "Grande Porte / Oven 12 L",
        descricao: "Cestos de 7,5 L ou fornos multifuncionais de 12 L com múltiplas bandejas.",
        ordem: 4,
        criterioVerificavel: "Capacidade ≥ 7,5 L ou formato Oven 12 L com painel digital.",
      },
    ],
    atributosDefinidos: [
      {
        codigo: "capacidade_litros",
        rotulo: "Capacidade (L)",
        tipo: "numero",
        unidade: "L",
        filtravel: true,
        comparavel: true,
        ordemComparacao: 1,
      },
      {
        codigo: "potencia_w",
        rotulo: "Potência (W)",
        tipo: "numero",
        unidade: "W",
        filtravel: true,
        comparavel: true,
        ordemComparacao: 2,
      },
      {
        codigo: "formato",
        rotulo: "Formato",
        tipo: "enum",
        opcoesPermitidas: ["Cesto tradicional", "Cesto quadrado", "Oven (Forno)"],
        filtravel: true,
        comparavel: true,
        ordemComparacao: 3,
      },
      {
        codigo: "painel",
        rotulo: "Tipo de painel",
        tipo: "enum",
        opcoesPermitidas: ["Mecânico", "Digital Touch"],
        filtravel: true,
        comparavel: true,
        ordemComparacao: 4,
      },
      {
        codigo: "visor_frontal",
        rotulo: "Visor transparente",
        tipo: "booleano",
        filtravel: true,
        comparavel: true,
        ordemComparacao: 5,
      },
    ],
    criteriosComparacao: [
      "Capacidade total e formato do cesto",
      "Potência nominal proporcional ao volume",
      "Tipo de painel e facilidade de higienização",
    ],
  },

  // --- 2. CAFETEIRA (ATIVO) ---
  {
    slug: "cafeteira",
    nome: "Cafeteira",
    nomePlural: "Cafeteiras",
    departamentoSlug: "casa-e-cozinha",
    categoriaSlug: "casa-e-cozinha",
    subcategoriaSlug: "preparo-de-cafe",
    descricao:
      "Máquinas de café coado elétrico, cápsulas espresso, multibebidas e semiautomáticas.",
    status: "ativo",
    escalaNiveis: [
      {
        slug: "essencial",
        rotulo: "Essencial (Coado)",
        descricao: "Cafeteiras elétricas de filtro com baixo custo por xícara.",
        ordem: 1,
        criterioVerificavel: "Sistema de filtro elétrico (550–600 W) com corta-pingos.",
      },
      {
        slug: "intermediario",
        rotulo: "Intermediária (Cápsulas)",
        descricao: "Extração sob pressão (15–19 bar) para espresso ou multibebidas rápidas.",
        ordem: 2,
        criterioVerificavel: "Sistema de cápsulas com bomba de 15 bar ou 19 bar.",
      },
      {
        slug: "entusiasta",
        rotulo: "Entusiasta (Semiautomática)",
        descricao: "Permite café moído, cápsulas e preparo automático com leite fresco.",
        ordem: 3,
        criterioVerificavel: "Extração 19 bar 3 em 1 com reservatório de leite removível.",
      },
      {
        slug: "profissional",
        rotulo: "Profissional / Barista",
        descricao: "Controle térmico PID, moedor integrado ou grupo comercial (em expansão).",
        ordem: 4,
        criterioVerificavel: "Controle de temperatura PID e vaporização manual dedicada.",
      },
    ],
    atributosDefinidos: [
      {
        codigo: "sistema_extracao",
        rotulo: "Sistema",
        tipo: "enum",
        opcoesPermitidas: [
          "Filtro (Coado)",
          "Cápsulas Espresso",
          "Cápsulas Multibebidas",
          "Semiautomática 3 em 1",
        ],
        filtravel: true,
        comparavel: true,
        ordemComparacao: 1,
      },
      {
        codigo: "pressao_bar",
        rotulo: "Pressão (bar)",
        tipo: "numero",
        unidade: "bar",
        filtravel: true,
        comparavel: true,
        ordemComparacao: 2,
      },
      {
        codigo: "reservatorio_ml",
        rotulo: "Reservatório (ml)",
        tipo: "numero",
        unidade: "ml",
        filtravel: false,
        comparavel: true,
        ordemComparacao: 3,
      },
      {
        codigo: "leite_fresco",
        rotulo: "Espumador de leite fresco",
        tipo: "booleano",
        filtravel: true,
        comparavel: true,
        ordemComparacao: 4,
      },
    ],
    criteriosComparacao: [
      "Tipo de bebida e insumo (pó vs. cápsula)",
      "Pressão nominal e capacidade do reservatório",
      "Rotina de limpeza e custo recorrente por xícara",
    ],
  },

  // --- 3. SMARTPHONE (ATIVO) ---
  {
    slug: "smartphone",
    nome: "Smartphone",
    nomePlural: "Smartphones",
    departamentoSlug: "tecnologia-e-eletronicos",
    categoriaSlug: "celulares",
    subcategoriaSlug: "smartphones-5g",
    descricao:
      "Celulares 5G avaliados por painel, estabilização óptica (OIS), proteção IP e atualizações.",
    status: "ativo",
    escalaNiveis: [
      {
        slug: "entrada",
        rotulo: "Entrada 5G",
        descricao: "Foco em conectividade 5G acessível e bateria de 5.000 mAh.",
        ordem: 1,
        criterioVerificavel: "Tela IPS LCD 120 Hz com 5G e proteção básica IP52.",
      },
      {
        slug: "intermediario",
        rotulo: "Intermediário",
        descricao: "Salto para painel OLED/AMOLED 120 Hz, 8 GB RAM ou IP67.",
        ordem: 2,
        criterioVerificavel: "Tela AMOLED/pOLED 120 Hz com 5G e 5.000 mAh.",
      },
      {
        slug: "intermediario_avancado",
        rotulo: "Intermediário Avançado",
        descricao: "Alumínio + vidro Victus+, IP67, OIS e 4 gerações de Android garantidas.",
        ordem: 3,
        criterioVerificavel: "IP67 + OIS + acabamento alumínio/vidro + política longa de updates.",
      },
      {
        slug: "premium",
        rotulo: "Premium / Flagship",
        descricao: "Teleobjetiva dedicada, carregamento sem fio e chip topo de linha (em expansão).",
        ordem: 4,
        criterioVerificavel: "Conjunto óptico com telefoto e plataforma flagship.",
      },
    ],
    atributosDefinidos: [
      {
        codigo: "tela_tecnologia",
        rotulo: "Tipo de tela",
        tipo: "enum",
        opcoesPermitidas: ["Super AMOLED", "AMOLED", "pOLED", "IPS LCD"],
        filtravel: true,
        comparavel: true,
        ordemComparacao: 1,
      },
      {
        codigo: "taxa_atualizacao_hz",
        rotulo: "Taxa de tela (Hz)",
        tipo: "numero",
        unidade: "Hz",
        filtravel: false,
        comparavel: true,
        ordemComparacao: 2,
      },
      {
        codigo: "camera_ois",
        rotulo: "Estabilização óptica (OIS)",
        tipo: "booleano",
        filtravel: true,
        comparavel: true,
        ordemComparacao: 3,
      },
      {
        codigo: "protecao_ip",
        rotulo: "Proteção água/poeira",
        tipo: "enum",
        opcoesPermitidas: ["IP67", "IP54", "IP52"],
        filtravel: true,
        comparavel: true,
        ordemComparacao: 4,
      },
      {
        codigo: "bateria_mah",
        rotulo: "Bateria (mAh)",
        tipo: "numero",
        unidade: "mAh",
        filtravel: false,
        comparavel: true,
        ordemComparacao: 5,
      },
      {
        codigo: "recarga_w",
        rotulo: "Recarga máxima (W)",
        tipo: "numero",
        unidade: "W",
        filtravel: true,
        comparavel: true,
        ordemComparacao: 6,
      },
    ],
    criteriosComparacao: [
      "Qualidade de tela e proteção contra impactos/água",
      "Câmera principal com estabilização óptica (OIS)",
      "Política oficial de atualizações e memória nativa",
    ],
  },

  // --- 4. NOTEBOOK (ATIVO) ---
  {
    slug: "notebook",
    nome: "Notebook",
    nomePlural: "Notebooks",
    departamentoSlug: "tecnologia-e-eletronicos",
    categoriaSlug: "informatica",
    subcategoriaSlug: "notebooks-produtividade",
    descricao:
      "Notebooks de 15,6\" para estudo, trabalho e produtividade avaliados por tela, RAM e upgrade.",
    status: "ativo",
    escalaNiveis: [
      {
        slug: "entrada",
        rotulo: "Entrada Acadêmica",
        descricao: "SSD NVMe e 8 GB RAM para textos, navegador e aulas online.",
        ordem: 1,
        criterioVerificavel: "SSD NVMe + 8 GB RAM com SKUs de tela HD/FHD.",
      },
      {
        slug: "intermediario",
        rotulo: "Intermediário Produtividade",
        descricao: "Tela 15,6\" Full HD, Core i5/Ryzen 5 e opção de upgrade ou corpo fino.",
        ordem: 2,
        criterioVerificavel: "Tela 15,6\" Full HD + SSD NVMe + linha Core i5 / Ryzen 5.",
      },
      {
        slug: "avancado",
        rotulo: "Avançado / Expansível",
        descricao: "Chassi com tela IPS ou 120 Hz e facilidade documentada de upgrade.",
        ordem: 3,
        criterioVerificavel: "Tela FHD IPS ou 120 Hz + expansão de RAM/SSD.",
      },
      {
        slug: "profissional",
        rotulo: "Profissional / Workstation",
        descricao: "GPU dedicada ou certificação corporativa para 3D/CAD (em expansão).",
        ordem: 4,
        criterioVerificavel: "GPU dedicada e 16–32 GB RAM para cargas pesadas.",
      },
    ],
    atributosDefinidos: [
      {
        codigo: "tela_pol",
        rotulo: "Tela (pol)",
        tipo: "numero",
        unidade: "pol",
        filtravel: false,
        comparavel: true,
        ordemComparacao: 1,
      },
      {
        codigo: "resolucao_tela",
        rotulo: "Resolução principal",
        tipo: "enum",
        opcoesPermitidas: ["Full HD (IPS opcional)", "Full HD (120 Hz opcional)", "Full HD", "HD / Full HD (conforme SKU)"],
        filtravel: true,
        comparavel: true,
        ordemComparacao: 2,
      },
      {
        codigo: "ram_expansivel",
        rotulo: "RAM expansível",
        tipo: "booleano",
        filtravel: true,
        comparavel: true,
        ordemComparacao: 3,
      },
      {
        codigo: "armazenamento_tipo",
        rotulo: "Armazenamento",
        tipo: "enum",
        opcoesPermitidas: ["SSD NVMe"],
        filtravel: false,
        comparavel: true,
        ordemComparacao: 4,
      },
      {
        codigo: "teclado_abnt2",
        rotulo: "Teclado ABNT2",
        tipo: "booleano",
        filtravel: true,
        comparavel: true,
        ordemComparacao: 5,
      },
    ],
    criteriosComparacao: [
      "Qualidade do painel (Full HD/IPS vs. TN)",
      "Expansibilidade de memória RAM e SSD NVMe",
      "Ergonomia de teclado ABNT2 e portabilidade",
    ],
  },

  // --- 5. FONE BLUETOOTH (ATIVO) ---
  {
    slug: "fone-bluetooth",
    nome: "Fone Bluetooth",
    nomePlural: "Fones Bluetooth",
    departamentoSlug: "tecnologia-e-eletronicos",
    categoriaSlug: "tecnologia",
    subcategoriaSlug: "audio-sem-fio",
    descricao:
      "Fones sem fio intra-auriculares TWS, on-ear e over-ear avaliados por ANC e autonomia real.",
    status: "ativo",
    escalaNiveis: [
      {
        slug: "economico",
        rotulo: "Econômico (TWS Entrada)",
        descricao: "Liberdade sem fio com IPX4 e boa bateria no estojo, sem ANC.",
        ordem: 1,
        criterioVerificavel: "TWS de entrada com ENC de chamadas e IPX4.",
      },
      {
        slug: "intermediario",
        rotulo: "Intermediário",
        descricao: "On-ear de longuíssima autonomia ou TWS compacto já com ANC.",
        ordem: 2,
        criterioVerificavel: "Multiponto 57 h (on-ear) ou TWS com ANC dedicado.",
      },
      {
        slug: "premium",
        rotulo: "Avançado com ANC Híbrido",
        descricao: "Over-ear circumaural com ANC híbrido, Hi-Res e 40–60 h de bateria.",
        ordem: 3,
        criterioVerificavel: "Over-ear com ANC híbrido, certificação Hi-Res e ≥ 49 h.",
      },
      {
        slug: "referencia_audio",
        rotulo: "Referência em Áudio",
        descricao: "Modelos audiófilos ou ANC flagship de topo (em expansão).",
        ordem: 4,
        criterioVerificavel: "Drivers de referência e codecs sem perda de alta taxa.",
      },
    ],
    atributosDefinidos: [
      {
        codigo: "formato_fone",
        rotulo: "Formato",
        tipo: "enum",
        opcoesPermitidas: ["Over-ear", "On-ear", "TWS Intra-auricular"],
        filtravel: true,
        comparavel: true,
        ordemComparacao: 1,
      },
      {
        codigo: "tem_anc",
        rotulo: "Cancelamento ativo (ANC)",
        tipo: "booleano",
        filtravel: true,
        comparavel: true,
        ordemComparacao: 2,
      },
      {
        codigo: "autonomia_max_h",
        rotulo: "Autonomia máx. (h)",
        tipo: "numero",
        unidade: "h",
        filtravel: false,
        comparavel: true,
        ordemComparacao: 3,
      },
      {
        codigo: "multiponto",
        rotulo: "Conexão multiponto",
        tipo: "booleano",
        filtravel: true,
        comparavel: true,
        ordemComparacao: 4,
      },
      {
        codigo: "hires_audio",
        rotulo: "Certificação Hi-Res",
        tipo: "booleano",
        filtravel: true,
        comparavel: true,
        ordemComparacao: 5,
      },
    ],
    criteriosComparacao: [
      "Formato físico (TWS, on-ear ou over-ear)",
      "Cancelamento ativo de ruído (ANC) real vs. ENC",
      "Autonomia contínua e recursos de conectividade",
    ],
  },

  // --- 6. ASPIRADOR ROBÔ (ATIVO) ---
  {
    slug: "aspirador-robo",
    nome: "Aspirador Robô",
    nomePlural: "Aspiradores Robôs",
    departamentoSlug: "casa-e-cozinha",
    categoriaSlug: "eletrodomesticos",
    subcategoriaSlug: "limpeza-inteligente",
    descricao:
      "Robôs de limpeza residencial classificados por navegação, sucção em Pa e altura útil.",
    status: "ativo",
    escalaNiveis: [
      {
        slug: "entrada",
        rotulo: "Entrada (Aleatório)",
        descricao: "Manutenção leve de poeira e migalhas sem mapeamento ou base automática.",
        ordem: 1,
        criterioVerificavel: "Navegação aleatória e recarga manual por cabo.",
      },
      {
        slug: "intermediario",
        rotulo: "Intermediário (Base Auto / Slim)",
        descricao: "Retorno automático à base ou perfil ultra slim de 7 cm com filtro HEPA.",
        ordem: 2,
        criterioVerificavel: "Base de retorno automático ou altura ≤ 7 cm com filtro HEPA.",
      },
      {
        slug: "avancado",
        rotulo: "Avançado (Laser LDS)",
        descricao: "Mapeamento a laser 360°, rotas inteligentes, app e sucção de 2.000 a 5.000 Pa.",
        ordem: 3,
        criterioVerificavel: "Sensor laser LDS com mapa por cômodos e retorno à base.",
      },
      {
        slug: "especializado",
        rotulo: "Especializado (Autolimpeza)",
        descricao: "Estação coletora de pó e lavagem automática de mop (em expansão).",
        ordem: 4,
        criterioVerificavel: "Torre autolimpante integrada + detecção de tapetes.",
      },
    ],
    atributosDefinidos: [
      {
        codigo: "navegacao",
        rotulo: "Navegação",
        tipo: "enum",
        opcoesPermitidas: ["Laser LDS", "Sensores / Base Auto", "Aleatória"],
        filtravel: true,
        comparavel: true,
        ordemComparacao: 1,
      },
      {
        codigo: "succao_pa",
        rotulo: "Sucção (Pa)",
        tipo: "numero",
        unidade: "Pa",
        filtravel: false,
        comparavel: true,
        ordemComparacao: 2,
      },
      {
        codigo: "base_automatica",
        rotulo: "Retorno automático à base",
        tipo: "booleano",
        filtravel: true,
        comparavel: true,
        ordemComparacao: 3,
      },
      {
        codigo: "perfil_slim",
        rotulo: "Perfil ultra slim (≤ 7,5 cm)",
        tipo: "booleano",
        filtravel: true,
        comparavel: true,
        ordemComparacao: 4,
      },
      {
        codigo: "reservatorio_po_ml",
        rotulo: "Reservatório de pó (ml)",
        tipo: "numero",
        unidade: "ml",
        filtravel: false,
        comparavel: true,
        ordemComparacao: 5,
      },
    ],
    criteriosComparacao: [
      "Tipo de navegação (aleatória vs. laser LDS)",
      "Sucção nominal em Pa e capacidade do depósito",
      "Altura total do chassi sob móveis baixos",
    ],
  },

  // --- 7. TECLADO MECÂNICO (ATIVO) ---
  {
    slug: "teclado-mecanico",
    nome: "Teclado Mecânico",
    nomePlural: "Teclados Mecânicos",
    departamentoSlug: "games-e-entretenimento",
    categoriaSlug: "teclados",
    subcategoriaSlug: "perifericos-competitivos",
    descricao:
      "Teclados mecânicos em formatos 60%, TKL e Full Size avaliados por layout ABNT2 e switches.",
    status: "ativo",
    escalaNiveis: [
      {
        slug: "entrada",
        rotulo: "Entrada Mecânico",
        descricao: "Switches mecânicos de entrada com anti-ghosting completo e formatos compactos.",
        ordem: 1,
        criterioVerificavel: "Switches Outemu/Huano com N-Key Rollover.",
      },
      {
        slug: "intermediario",
        rotulo: "Intermediário / Construção Reforçada",
        descricao: "Switches Gateron ou TTC, cabo destacável ou chassi em alumínio.",
        ordem: 2,
        criterioVerificavel: "Switches Gateron/TTC ou estrutura superior em alumínio.",
      },
      {
        slug: "entusiasta",
        rotulo: "Entusiasta / Customizável",
        descricao: "Gasket mount, keycaps PBT doubleshot e hot-swap universal (em expansão).",
        ordem: 3,
        criterioVerificavel: "Construção gasket mount e switches pré-lubrificados.",
      },
    ],
    atributosDefinidos: [
      {
        codigo: "formato_teclado",
        rotulo: "Formato",
        tipo: "enum",
        opcoesPermitidas: ["60%", "TKL (80%)", "Compacto (60–90%)", "Full Size (100%)"],
        filtravel: true,
        comparavel: true,
        ordemComparacao: 1,
      },
      {
        codigo: "layout_abnt2",
        rotulo: "Layout ABNT2 (com Ç)",
        tipo: "booleano",
        filtravel: true,
        comparavel: true,
        ordemComparacao: 2,
      },
      {
        codigo: "hot_swap",
        rotulo: "Hot-Swap",
        tipo: "booleano",
        filtravel: true,
        comparavel: true,
        ordemComparacao: 3,
      },
      {
        codigo: "switch_marca",
        rotulo: "Família de switches",
        tipo: "enum",
        opcoesPermitidas: ["Outemu", "Gateron", "Huano", "TTC Red"],
        filtravel: true,
        comparavel: true,
        ordemComparacao: 4,
      },
    ],
    criteriosComparacao: [
      "Formato físico (60%, TKL ou Full Size)",
      "Presença nativa do padrão ABNT2",
      "Tipo de switch e facilidade de troca (hot-swap)",
    ],
  },

  // --- 8. MOUSE GAMER (ATIVO) ---
  {
    slug: "mouse-gamer",
    nome: "Mouse Gamer",
    nomePlural: "Mouses Gamer",
    departamentoSlug: "games-e-entretenimento",
    categoriaSlug: "mouses",
    subcategoriaSlug: "perifericos-competitivos",
    descricao:
      "Mouses ópticos para FPS avaliados por peso em gramas, sensor, pegada e conexão 1 ms.",
    status: "ativo",
    escalaNiveis: [
      {
        slug: "entrada",
        rotulo: "Entrada Competitiva",
        descricao: "Sensores ópticos confiáveis com fio e 1.000 Hz para começar bem no FPS.",
        ordem: 1,
        criterioVerificavel: "Com fio, sensor óptico 6.400–8.000 DPI e peso 85–96 g.",
      },
      {
        slug: "intermediario",
        rotulo: "Competitivo Leve / Sem Fio 1 ms",
        descricao: "Ultraleve de 58 g ou wireless Lightspeed 2,4 GHz com sensor HERO.",
        ordem: 2,
        criterioVerificavel: "Peso ≤ 60 g (Speedflex) ou sem fio 2,4 GHz 1 ms (HERO).",
      },
      {
        slug: "profissional",
        rotulo: "Esports / Profissional",
        descricao: "Wireless ultraleve abaixo de 60 g com sensor topo de linha (em expansão).",
        ordem: 3,
        criterioVerificavel: "Sem fio 2,4 GHz com peso ≤ 60 g e polling ≥ 1.000 Hz.",
      },
    ],
    atributosDefinidos: [
      {
        codigo: "peso_g",
        rotulo: "Peso (g)",
        tipo: "numero",
        unidade: "g",
        filtravel: false,
        comparavel: true,
        ordemComparacao: 1,
      },
      {
        codigo: "sem_fio",
        rotulo: "Conexão sem fio 2,4 GHz",
        tipo: "booleano",
        filtravel: true,
        comparavel: true,
        ordemComparacao: 2,
      },
      {
        codigo: "formato_pegada",
        rotulo: "Formato",
        tipo: "enum",
        opcoesPermitidas: ["Simétrico compacto", "Simétrico clássico", "Ergonômico (Destro)"],
        filtravel: true,
        comparavel: true,
        ordemComparacao: 3,
      },
      {
        codigo: "dpi_max",
        rotulo: "DPI máximo",
        tipo: "numero",
        unidade: "DPI",
        filtravel: false,
        comparavel: true,
        ordemComparacao: 4,
      },
    ],
    criteriosComparacao: [
      "Peso total e agilidade em movimentos rápidos",
      "Tipo de conexão (cabo flexível vs. wireless 1 ms)",
      "Formato ergonômico vs. simétrico conforme pegada",
    ],
  },

  // --- 9. HEADSET GAMER (ATIVO) ---
  {
    slug: "headset-gamer",
    nome: "Headset Gamer",
    nomePlural: "Headsets Gamer",
    departamentoSlug: "games-e-entretenimento",
    categoriaSlug: "headsets",
    subcategoriaSlug: "perifericos-competitivos",
    descricao:
      "Headsets com microfone dedicado avaliados por drivers, peso, construção e compatibilidade P3/USB.",
    status: "ativo",
    escalaNiveis: [
      {
        slug: "entrada",
        rotulo: "Entrada Plug-and-Play",
        descricao: "Leves e compatíveis via P3 para PC, consoles e chamadas cotidianas.",
        ordem: 1,
        criterioVerificavel: "Conexão P3 universal, foco em leveza (220–275 g).",
      },
      {
        slug: "intermediario",
        rotulo: "Intermediário Reforçado",
        descricao: "Drivers de 53 mm, haste metálica ou conchas circumaurais amplas.",
        ordem: 2,
        criterioVerificavel: "Drivers de 53 mm e estrutura reforçada em metal ou USB/P3.",
      },
      {
        slug: "profissional",
        rotulo: "Avançado / Wireless 2,4 GHz",
        descricao: "Sem fio de baixa latência e microfone broadcast (em expansão).",
        ordem: 3,
        criterioVerificavel: "Conexão wireless 2,4 GHz dedicada + drivers de alta precisão.",
      },
    ],
    atributosDefinidos: [
      {
        codigo: "driver_mm",
        rotulo: "Drivers (mm)",
        tipo: "numero",
        unidade: "mm",
        filtravel: true,
        comparavel: true,
        ordemComparacao: 1,
      },
      {
        codigo: "microfone_removivel",
        rotulo: "Microfone destacável",
        tipo: "booleano",
        filtravel: true,
        comparavel: true,
        ordemComparacao: 2,
      },
      {
        codigo: "conexao_headset",
        rotulo: "Conexão",
        tipo: "enum",
        opcoesPermitidas: ["P3 (3,5 mm)", "P3 + Adaptador P2", "P3 ou USB (conforme SKU)"],
        filtravel: true,
        comparavel: true,
        ordemComparacao: 3,
      },
      {
        codigo: "haste_metalica",
        rotulo: "Haste reforçada em metal",
        tipo: "booleano",
        filtravel: true,
        comparavel: true,
        ordemComparacao: 4,
      },
    ],
    criteriosComparacao: [
      "Tamanho dos drivers e vedação passiva",
      "Peso e conforto em sessões longas",
      "Tipo de microfone e compatibilidade de conexão",
    ],
  },

  // ===========================================================================
  // 16 TIPOS DE PRODUTO ATIVADOS NA EXPANSÃO UNIVERSAL (TOTAL: 25 TIPOS ATIVOS)
  // ===========================================================================
  {
    slug: "cadeira-ergonomica",
    nome: "Cadeira Ergonômica",
    nomePlural: "Cadeiras Ergonômicas",
    departamentoSlug: "escritorio-e-estudos",
    categoriaSlug: "escritorio",
    descricao:
      "Cadeiras de escritório e home office avaliadas por NR-17, ajustes 3D/4D, tela mesh e carga suportada.",
    status: "ativo",
    escalaNiveis: [
      {
        slug: "economico",
        rotulo: "Econômica",
        descricao: "Uso esporádico com ajuste básico de altura.",
        ordem: 1,
        criterioVerificavel: "Pistão classe 3 e encosto simples sem lombar ajustável.",
      },
      {
        slug: "funcional",
        rotulo: "Funcional (NR-17)",
        descricao: "Apoio lombar, braços reguláveis e uso diário de 6–8 horas.",
        ordem: 2,
        criterioVerificavel: "Conformidade NR-17, braços 3D e suporte lombar ajustável.",
      },
      {
        slug: "design_premium",
        rotulo: "Design & Ergonomia Premium",
        descricao: "Mecanismo sincronizado, assento deslizante e garantia estendida.",
        ordem: 3,
        criterioVerificavel: "Mecanismo syncron, braços 4D, pistão classe 4 e garantia ≥ 3 anos.",
      },
      {
        slug: "luxo",
        rotulo: "Luxo / Referência Corporativa",
        descricao: "Projetos icônicos com certificação BIFMA e 10+ anos de garantia.",
        ordem: 4,
        criterioVerificavel: "Certificação internacional BIFMA e garantia de longo prazo.",
      },
    ],
    atributosDefinidos: [
      { codigo: "peso_suportado_kg", rotulo: "Peso suportado (kg)", tipo: "numero", unidade: "kg", filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "revestimento", rotulo: "Revestimento", tipo: "enum", opcoesPermitidas: ["Tela Mesh", "Tecido", "Couro Sintético"], filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "nr17", rotulo: "Atende NR-17", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
      { codigo: "ajuste_bracos", rotulo: "Ajuste de braços", tipo: "enum", opcoesPermitidas: ["Fixo", "1D", "3D", "4D"], filtravel: true, comparavel: true, ordemComparacao: 4 },
    ],
    criteriosComparacao: [
      "Ajustes ergonômicos (lombar, braços, assento)",
      "Peso suportado e classe do pistão",
      "Respirabilidade do revestimento e garantia",
    ],
  },
  {
    slug: "furadeira-parafusadeira",
    nome: "Furadeira / Parafusadeira",
    nomePlural: "Furadeiras e Parafusadeiras",
    departamentoSlug: "ferramentas-e-construcao",
    categoriaSlug: "ferramentas",
    descricao:
      "Ferramentas elétricas e a bateria classificadas por torque em Nm, motor brushless e ciclo de trabalho.",
    status: "ativo",
    escalaNiveis: [
      { slug: "uso_ocasional", rotulo: "Uso Ocasional", descricao: "Montagem leve de móveis e pequenos reparos.", ordem: 1, criterioVerificavel: "Bateria 12V e torque até 25 Nm sem impacto." },
      { slug: "hobby", rotulo: "Hobby / Bricolagem", descricao: "Madeira, metal leve e alvenaria eventual.", ordem: 2, criterioVerificavel: "Função impacto ou bateria 18–20V com 30–45 Nm." },
      { slug: "semiprofissional", rotulo: "Semiprofissional", descricao: "Uso frequente em oficina doméstica e instalações.", ordem: 3, criterioVerificavel: "Motor brushless, mandril 13 mm e torque ≥ 50 Nm." },
      { slug: "profissional", rotulo: "Profissional", descricao: "Rotina intensa em obra com plataforma de baterias intercambiáveis.", ordem: 4, criterioVerificavel: "Linha profissional brushless, mandril metálico e proteção eletrônica." },
      { slug: "industrial", rotulo: "Industrial", descricao: "Trabalho contínuo pesado com alto torque e assistência dedicada.", ordem: 5, criterioVerificavel: "Torque elevado ≥ 90 Nm e especificação industrial." },
    ],
    atributosDefinidos: [
      { codigo: "torque_nm", rotulo: "Torque máx. (Nm)", tipo: "numero", unidade: "Nm", filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "alimentacao", rotulo: "Alimentação", tipo: "enum", opcoesPermitidas: ["Bateria 12V", "Bateria 18V/20V", "Com fio (Elétrica)"], filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "funcao_impacto", rotulo: "Função impacto (alvenaria)", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
      { codigo: "motor_brushless", rotulo: "Motor Brushless", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 4 },
    ],
    criteriosComparacao: [
      "Torque máximo em Nm e tipo de motor",
      "Presença de impacto para alvenaria",
      "Ecossistema de baterias e segurança",
    ],
  },
  {
    slug: "tenis-corrida",
    nome: "Tênis de Corrida",
    nomePlural: "Tênis de Corrida",
    departamentoSlug: "esporte-e-lazer",
    categoriaSlug: "esporte-e-corrida",
    descricao:
      "Calçados para corrida avaliados por tipo de pisada, drop em mm, amortecimento e placa.",
    status: "ativo",
    escalaNiveis: [
      { slug: "iniciante", rotulo: "Iniciante / Caminhada", descricao: "Conforto e estabilidade para primeiros quilômetros.", ordem: 1, criterioVerificavel: "Entressola EVA simples e foco em durabilidade." },
      { slug: "treino_diario", rotulo: "Treino Diário", descricao: "Equilíbrio entre amortecimento responsivo e solado resistente.", ordem: 2, criterioVerificavel: "Espuma responsiva dedicada e boa borracha no solado." },
      { slug: "performance", rotulo: "Performance / Velocidade", descricao: "Baixo peso e resposta rápida para treinos de ritmo.", ordem: 3, criterioVerificavel: "Peso reduzido e espuma de alto retorno de energia." },
      { slug: "competicao", rotulo: "Competição (Placa)", descricao: "Placa de carbono ou nylon voltada para provas.", ordem: 4, criterioVerificavel: "Placa propulsora declarada e superespuma." },
    ],
    atributosDefinidos: [
      { codigo: "drop_mm", rotulo: "Drop (mm)", tipo: "numero", unidade: "mm", filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "peso_g", rotulo: "Peso aprox. (g)", tipo: "numero", unidade: "g", filtravel: false, comparavel: true, ordemComparacao: 2 },
      { codigo: "placa_propulsora", rotulo: "Placa propulsora", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Drop e altura de amortecimento",
      "Peso e tipo de espuma",
      "Indicação de treino vs. prova",
    ],
  },
  {
    slug: "secador-modelador",
    nome: "Secador / Modelador",
    nomePlural: "Secadores e Modeladores",
    departamentoSlug: "beleza-e-cuidados-pessoais",
    categoriaSlug: "beleza",
    descricao:
      "Equipamentos térmicos capilares avaliados por potência, motor AC/digital, íons e controle térmico.",
    status: "ativo",
    escalaNiveis: [
      { slug: "essencial", rotulo: "Essencial Doméstico", descricao: "Secagem rápida cotidiana com motor DC.", ordem: 1, criterioVerificavel: "Motor DC e 2 níveis de temperatura." },
      { slug: "intermediario", rotulo: "Intermediário (Íons + Cerâmica)", descricao: "Maior proteção térmica e difusor/bico direcionador.", ordem: 2, criterioVerificavel: "Tecnologia iônica, jato frio e acessórios inclusos." },
      { slug: "profissional", rotulo: "Salão / Motor AC", descricao: "Alta vazão de ar e cabo longo para uso prolongado.", ordem: 3, criterioVerificavel: "Motor AC de longa duração, ≥ 2000 W e cabo ≥ 2,5 m." },
      { slug: "luxo", rotulo: "Luxo / Motor Digital Inteligente", descricao: "Controle ativo de temperatura com sensores térmicos.", ordem: 4, criterioVerificavel: "Motor digital brushless com termostato ativo." },
    ],
    atributosDefinidos: [
      { codigo: "potencia_w", rotulo: "Potência (W)", tipo: "numero", unidade: "W", filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "tipo_motor", rotulo: "Motor", tipo: "enum", opcoesPermitidas: ["DC", "AC Profissional", "Digital Brushless"], filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "tecnologia_ions", rotulo: "Tecnologia Íons", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Tipo de motor e potência nominal",
      "Controle de temperatura e íons",
      "Voltagem e acessórios inclusos",
    ],
  },
  {
    slug: "mala-viagem",
    nome: "Mala de Viagem",
    nomePlural: "Malas de Viagem",
    departamentoSlug: "viagem-e-mobilidade",
    categoriaSlug: "viagem-e-malas",
    descricao:
      "Malas de bordo (padrão ANAC) e despacho avaliadas por material do casco, rodinhas 360° e cadeado TSA.",
    status: "ativo",
    escalaNiveis: [
      { slug: "economico", rotulo: "Econômica (ABS)", descricao: "Para viagens ocasionais priorizando baixo custo.", ordem: 1, criterioVerificavel: "Casco em ABS com 4 rodas." },
      { slug: "funcional", rotulo: "Funcional (Polipropileno)", descricao: "Mais resistente a impactos em despachos frequentes.", ordem: 2, criterioVerificavel: "Casco em polipropileno ou policarbonato + rodas duplas 360°." },
      { slug: "premium", rotulo: "Premium (Policarbonato + TSA)", descricao: "Leveza, zíper antifurto e cadeado TSA embutido.", ordem: 3, criterioVerificavel: "Policarbonato virgem, cadeado TSA e garantia estendida." },
      { slug: "alto_luxo", rotulo: "Alto Luxo (Alumínio / Assinatura)", descricao: "Acabamento de prestígio em alumínio aeronáutico.", ordem: 4, criterioVerificavel: "Estrutura metálica rígida e garantia vitalícia." },
    ],
    atributosDefinidos: [
      { codigo: "padrao_bordo_anac", rotulo: "Padrão bordo ANAC", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "material_casco", rotulo: "Material", tipo: "enum", opcoesPermitidas: ["ABS", "Polipropileno", "Policarbonato", "Tecido", "Alumínio"], filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "cadeado_tsa", rotulo: "Cadeado TSA", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Conformidade com medidas de bordo ANAC",
      "Resistência do material do casco",
      "Qualidade de rodinhas e segurança TSA",
    ],
  },
  {
    slug: "roupa-esportiva",
    nome: "Roupa Esportiva",
    nomePlural: "Roupas Esportivas",
    departamentoSlug: "moda-e-acessorios",
    categoriaSlug: "moda-esportiva",
    descricao:
      "Camisetas, bermudas e peças esportivas avaliadas por tecido respirável, proteção UV e caimento.",
    status: "ativo",
    escalaNiveis: [
      { slug: "basico", rotulo: "Básico para Treino", descricao: "Peças leves de poliéster para caminhadas e academia.", ordem: 1, criterioVerificavel: "Tecido sintético de secagem rápida e modelagem regular." },
      { slug: "intermediario", rotulo: "Performance Diária", descricao: "Poliamida respirável com costuras planas e proteção UV50+.", ordem: 2, criterioVerificavel: "Poliamida com elastano, costuras antiatrito e UV50+." },
      { slug: "especializado", rotulo: "Especializado / Compressão", descricao: "Compressão graduada, recortes a laser e bolsos funcionais.", ordem: 3, criterioVerificavel: "Compressão declarada ou tecido técnico ultraleve para provas." },
    ],
    atributosDefinidos: [
      { codigo: "tecido_principal", rotulo: "Tecido principal", tipo: "enum", opcoesPermitidas: ["Poliéster", "Poliamida", "Algodão tecnológico"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "protecao_uv", rotulo: "Proteção UV50+", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "secagem_rapida", rotulo: "Secagem rápida", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Tipo de tecido e conforto térmico",
      "Proteção UV e acabamento de costuras",
      "Durabilidade nas lavagens",
    ],
  },
  {
    slug: "colchao",
    nome: "Colchão",
    nomePlural: "Colchões",
    departamentoSlug: "casa-decoracao-e-moveis",
    categoriaSlug: "moveis-e-colchoes",
    descricao:
      "Colchões de espuma certificada e molas ensacadas avaliados por densidade, suporte de peso e conforto.",
    status: "ativo",
    escalaNiveis: [
      { slug: "economico", rotulo: "Econômico (Espuma D28/D33)", descricao: "Espuma selada Inmetro para quartos de apoio ou uso leve.", ordem: 1, criterioVerificavel: "Espuma certificada D28/D33 com suporte até 90–100 kg." },
      { slug: "funcional", rotulo: "Conforto Diário (D33/Molas)", descricao: "Molas ensacadas individualmente ou espuma D33/D45 para uso diário.", ordem: 2, criterioVerificavel: "Molas ensacadas ou D33/D45 com suporte ≥ 110 kg por lado." },
      { slug: "design_premium", rotulo: "Premium (Pillow Top / Visco)", descricao: "Camada viscoelástica, tecido malha respirável e garantia estendida.", ordem: 3, criterioVerificavel: "Pillow top em espuma viscoelástica/látex e suporte ≥ 120 kg." },
      { slug: "luxo", rotulo: "Alto Luxo / Hoteleiro", descricao: "Construção multicamadas híbrida de alto padrão.", ordem: 4, criterioVerificavel: "Altura ≥ 32 cm, molas de alta contagem e látex natural." },
    ],
    atributosDefinidos: [
      { codigo: "estrutura_colchao", rotulo: "Estrutura", tipo: "enum", opcoesPermitidas: ["Espuma D33", "Espuma D45", "Molas Ensacadas", "Híbrido"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "suporte_peso_kg", rotulo: "Suporte por pessoa (kg)", tipo: "numero", unidade: "kg", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "altura_cm", rotulo: "Altura (cm)", tipo: "numero", unidade: "cm", filtravel: false, comparavel: true, ordemComparacao: 3 },
      { codigo: "selo_inmetro", rotulo: "Certificação Inmetro", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 4 },
    ],
    criteriosComparacao: [
      "Tipo de estrutura e firmeza declarada",
      "Peso suportado por lado e certificação Inmetro",
      "Ventilação do revestimento e garantia",
    ],
  },
  {
    slug: "bicicleta",
    nome: "Bicicleta",
    nomePlural: "Bicicletas",
    departamentoSlug: "esporte-e-lazer",
    categoriaSlug: "esporte-e-corrida",
    descricao:
      "Bicicletas urbanas, mountain bike e dobráveis avaliadas por aro, material do quadro, marchas e freios.",
    status: "ativo",
    escalaNiveis: [
      { slug: "passeio", rotulo: "Passeio / Entrada", descricao: "Pedais leves em ciclovias e parques com manutenção simples.", ordem: 1, criterioVerificavel: "Quadro aço ou alumínio de entrada e freio V-Brake/disco mecânico." },
      { slug: "intermediario", rotulo: "Urbana / Trilha Leve", descricao: "Quadro alumínio, freios a disco hidráulicos e grupo Shimano.", ordem: 2, criterioVerificavel: "Alumínio 6061, 21–24 marchas e freio a disco hidráulico." },
      { slug: "avancado", rotulo: "Esportiva / Performance", descricao: "Transmissão 1x11/1x12, suspensão com trava e peso reduzido.", ordem: 3, criterioVerificavel: "Grupo 1x11 ou superior, suspensão a ar/trava no guidão." },
    ],
    atributosDefinidos: [
      { codigo: "aro_pol", rotulo: "Aro", tipo: "numero", unidade: "pol", filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "material_quadro", rotulo: "Quadro", tipo: "enum", opcoesPermitidas: ["Alumínio", "Aço", "Carbono"], filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "tipo_freio", rotulo: "Freio", tipo: "enum", opcoesPermitidas: ["V-Brake", "Disco mecânico", "Disco hidráulico"], filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Material do quadro e tamanho adequado à altura",
      "Sistema de marchas e tipo de freio",
      "Uso urbano vs. trilha leve",
    ],
  },
  {
    slug: "acessorio-pet",
    nome: "Acessório Pet",
    nomePlural: "Acessórios para Pets",
    departamentoSlug: "pets",
    categoriaSlug: "pets-e-cuidados",
    descricao:
      "Fontes bebedouro, comedouros, camas e caixas de transporte avaliados por material, porte e higiene.",
    status: "ativo",
    escalaNiveis: [
      { slug: "essencial", rotulo: "Essencial Diário", descricao: "Itens práticos, seguros e fáceis de higienizar.", ordem: 1, criterioVerificavel: "Material atóxico (PP livre de BPA ou aço inox) e lavagem simples." },
      { slug: "intermediario", rotulo: "Conforto / Filtragem", descricao: "Fontes silenciosas com filtro de carvão ou camas laváveis.", ordem: 2, criterioVerificavel: "Filtragem multicamada ou capa removível com zíper." },
      { slug: "avancado", rotulo: "Automação / Viagem Aérea", descricao: "Comedouros programáveis Wi-Fi ou caixas padrão IATA.", ordem: 3, criterioVerificavel: "Controle por app com backup a pilha ou norma aérea IATA." },
    ],
    atributosDefinidos: [
      { codigo: "porte_pet", rotulo: "Porte indicado", tipo: "enum", opcoesPermitidas: ["Gatos / Pequeno", "Médio", "Grande", "Universal"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "material_seguro", rotulo: "Material", tipo: "enum", opcoesPermitidas: ["Aço Inox", "Plástico livre de BPA", "Tecido impermeável", "Higiene / Granulado", "Sisal / Papelão / Mesh"], filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "facil_lavagem", rotulo: "Desmontável / lavável", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Segurança do material e ausência de BPA",
      "Adequação ao porte do animal",
      "Facilidade de limpeza e reposição de filtros",
    ],
  },
  {
    slug: "cadeirinha-bebe",
    nome: "Cadeirinha de Carro",
    nomePlural: "Cadeirinhas de Carro",
    departamentoSlug: "bebes-e-criancas",
    categoriaSlug: "bebes-e-infantil",
    descricao:
      "Dispositivos de retenção infantil avaliados por certificação Inmetro, grupos de peso e fixação ISOFIX.",
    status: "ativo",
    escalaNiveis: [
      { slug: "essencial", rotulo: "Essencial (Cinto 3 Pontos)", descricao: "Fixação universal por cinto com selo Inmetro obrigatório.", ordem: 1, criterioVerificavel: "Registro Inmetro válido e cinto de 5 pontos para a criança." },
      { slug: "intermediario", rotulo: "Multigrupos (0 a 36 kg)", descricao: "Acompanha o crescimento com múltiplos reclínios e redutores.", ordem: 2, criterioVerificavel: "Cobertura de grupos 0+/1/2/3 e ajuste de altura de cabeça." },
      { slug: "avancado", rotulo: "ISOFIX + Rotação 360°", descricao: "Instalação rígida ISOFIX com giro lateral para colocar o bebê.", ordem: 3, criterioVerificavel: "Ancoragem ISOFIX + Top Tether e base giratória 360°." },
    ],
    atributosDefinidos: [
      { codigo: "grupos_peso", rotulo: "Grupos de peso", tipo: "enum", opcoesPermitidas: ["0+ (até 13 kg)", "0+ a 3 (até 36 kg)", "1 a 3 (9 a 36 kg)"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "tem_isofix", rotulo: "Fixação ISOFIX", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "rotacao_360", rotulo: "Rotação 360°", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
      { codigo: "registro_inmetro", rotulo: "Registro Inmetro", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 4 },
    ],
    criteriosComparacao: [
      "Registro obrigatório no Inmetro e grupos de peso",
      "Compatibilidade ISOFIX vs. cinto de 3 pontos do carro",
      "Níveis de reclínio e lavagem do tecido",
    ],
  },
  {
    slug: "camera-seguranca-smart",
    nome: "Câmera de Segurança Wi-Fi",
    nomePlural: "Câmeras de Segurança Wi-Fi",
    departamentoSlug: "casa-inteligente-e-seguranca",
    categoriaSlug: "casa-inteligente",
    descricao:
      "Câmeras internas e externas conectadas avaliadas por resolução, visão noturna, proteção IP e microSD.",
    status: "ativo",
    escalaNiveis: [
      { slug: "essencial", rotulo: "Interna Fixa / 360°", descricao: "Monitoramento residencial Full HD com áudio bidirecional.", ordem: 1, criterioVerificavel: "Resolução Full HD 1080p, visão noturna IR e cartão microSD." },
      { slug: "intermediario", rotulo: "Externa Resistente (IP65/IP66)", descricao: "Proteção contra chuva e sol com detecção de movimento.", ordem: 2, criterioVerificavel: "Certificação IP65/IP66 e visão noturna colorida ou IR longo." },
      { slug: "avancado", rotulo: "2K/4K + Detecção Inteligente", descricao: "Alta definição 2K+, detecção de pessoas/veículos e Wi-Fi Dual Band.", ordem: 3, criterioVerificavel: "Resolução ≥ 2K, detecção inteligente local e criptografia." },
    ],
    atributosDefinidos: [
      { codigo: "resolucao_video", rotulo: "Resolução", tipo: "enum", opcoesPermitidas: ["Full HD 1080p", "2K QHD", "4K UHD"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "uso_externo_ip", rotulo: "Uso externo (IP65+)", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "suporta_microsd", rotulo: "Gravação local microSD", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Uso interno vs. proteção contra chuva (IP65/IP66)",
      "Armazenamento local microSD vs. nuvem paga",
      "Resolução real e compatibilidade de aplicativo",
    ],
  },
  {
    slug: "monitor-saude-domestico",
    nome: "Saúde Doméstica",
    nomePlural: "Aparelhos de Saúde Doméstica",
    departamentoSlug: "saude-bem-estar-e-acessibilidade",
    categoriaSlug: "saude-e-bem-estar",
    descricao:
      "Medidores de pressão arterial de braço e inaladores domésticos avaliados por registro Anvisa e Inmetro.",
    status: "ativo",
    escalaNiveis: [
      { slug: "essencial", rotulo: "Essencial Validado", descricao: "Operação simples com registro Anvisa/Inmetro para rotina doméstica.", ordem: 1, criterioVerificavel: "Registro Anvisa e Inmetro com leitura digital clara." },
      { slug: "intermediario", rotulo: "Memória Ampliada / Família", descricao: "Mais registros salvos, detector de arritmia ou kit adulto/infantil.", ordem: 2, criterioVerificavel: "Memória ampliada, detector de arritmia ou máscaras adulto/infantil." },
    ],
    atributosDefinidos: [
      { codigo: "categoria_aparelho", rotulo: "Tipo de aparelho", tipo: "enum", opcoesPermitidas: ["Monitor de Pressão (Braço)", "Inalador / Nebulizador"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "registro_anvisa", rotulo: "Registro Anvisa/Inmetro", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "alimentacao_bivolt", rotulo: "Bivolt / Pilhas", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Registro obrigatório Anvisa/Inmetro e validação clínica",
      "Facilidade de leitura do visor e uso por idosos",
      "Tipo de alimentação e garantia oficial no Brasil",
    ],
  },
  {
    slug: "acessorio-automotivo",
    nome: "Acessório Automotivo",
    nomePlural: "Acessórios Automotivos",
    departamentoSlug: "automotivo",
    categoriaSlug: "automotivo-e-motos",
    descricao:
      "Compressores portáteis digitais, dashcams Full HD e estética automotiva segura para carro e moto.",
    status: "ativo",
    escalaNiveis: [
      { slug: "essencial", rotulo: "Cuidado & Manutenção", descricao: "Itens essenciais para conservação segura e rotina do veículo.", ordem: 1, criterioVerificavel: "Fórmula pH neutro segura ou uso prático no dia a dia." },
      { slug: "intermediario", rotulo: "Emergência & Segurança", descricao: "Compressores digitais portáteis 150 PSI e câmeras veiculares Full HD.", ordem: 2, criterioVerificavel: "Operação autônoma digital (150 PSI) ou gravação Full HD em loop." },
    ],
    atributosDefinidos: [
      { codigo: "aplicacao_auto", rotulo: "Aplicação", tipo: "enum", opcoesPermitidas: ["Calibragem / Emergência", "Segurança / Vídeo", "Estética / Limpeza", "Aspiração Veicular"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "uso_carro_moto", rotulo: "Compatível Carro e Moto", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "alimentacao_auto", rotulo: "Alimentação", tipo: "enum", opcoesPermitidas: ["Bateria USB-C", "Tomada 12V Veicular", "Produto Químico (Sem energia)"], filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Utilidade prática em viagens e emergências",
      "Segurança de aplicação em pintura e elétrica do carro",
      "Portabilidade e durabilidade dos componentes",
    ],
  },
  {
    slug: "equipamento-criativo",
    nome: "Equipamento Criativo",
    nomePlural: "Equipamentos Criativos e Música",
    departamentoSlug: "hobbies-e-criatividade",
    categoriaSlug: "hobbies-e-criatividade",
    descricao:
      "Mesas digitalizadoras, microfones USB e instrumentos musicais de entrada para estudo e criação.",
    status: "ativo",
    escalaNiveis: [
      { slug: "iniciante", rotulo: "Iniciante / Estudo", descricao: "Plug-and-play confiável para começar a desenhar, gravar ou tocar.", ordem: 1, criterioVerificavel: "Operação simples plug-and-play ou instrumento de estudo reconhecido." },
      { slug: "intermediario", rotulo: "Criador de Conteúdo", descricao: "Recursos dedicados como controle de ganho, mute touch e monitoramento.", ordem: 2, criterioVerificavel: "Captação cardioide dedicada com mute rápido e suporte antivibração." },
    ],
    atributosDefinidos: [
      { codigo: "area_criativa", rotulo: "Área criativa", tipo: "enum", opcoesPermitidas: ["Desenho / Ilustração", "Áudio / Podcast", "Música / Instrumento"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "conexao_usb", rotulo: "Conexão USB Plug-and-Play", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "indicado_iniciantes", rotulo: "Indicado para iniciantes", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Curva de aprendizado e compatibilidade com PC/Mac",
      "Qualidade de construção e precisão de entrada",
      "Durabilidade para evoluir no hobby",
    ],
  },
  {
    slug: "bebida-e-sustentavel",
    nome: "Café & Térmico Sustentável",
    nomePlural: "Cafés e Térmicos Sustentáveis",
    departamentoSlug: "alimentos-bebidas-e-festas",
    categoriaSlug: "alimentos-e-sustentaveis",
    descricao:
      "Copos e garrafas térmicas reutilizáveis e cafés 100% Arábica avaliados por material e conservação.",
    status: "ativo",
    escalaNiveis: [
      { slug: "essencial", rotulo: "Uso Diário", descricao: "Conservação confiável para casa, mesa ou escritório.", ordem: 1, criterioVerificavel: "Isolamento eficiente ou café 100% Arábica certificado." },
      { slug: "premium", rotulo: "Alta Durabilidade (Inox 18/8)", descricao: "Aço inox parede dupla livre de BPA para anos de reuso.", ordem: 2, criterioVerificavel: "Aço inox 18/8 com isolamento a vácuo de parede dupla." },
    ],
    atributosDefinidos: [
      { codigo: "subtipo_item", rotulo: "Categoria", tipo: "enum", opcoesPermitidas: ["Copo Térmico Inox", "Garrafa Térmica", "Café em Grãos 100% Arábica", "Potes Herméticos de Vidro"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "reutilizavel_bpa_free", rotulo: "Livre de BPA / Reutilizável", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "capacidade_peso", rotulo: "Volume / Peso", tipo: "enum", opcoesPermitidas: ["1 Litro", "1,18 Litros", "1 kg (Grãos)", "660 ml – 950 ml", "Kit Multi-peças"], filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Qualidade do isolamento térmico e vedação",
      "Segurança alimentar (livre de BPA / aço inox 18/8)",
      "Rendimento e certificação de origem",
    ],
  },
  {
    slug: "equipamento-profissional-presente",
    nome: "Profissional & Presentes",
    nomePlural: "Equipamentos Profissionais e Presentes",
    departamentoSlug: "profissional-industria-e-presentes",
    categoriaSlug: "profissional-e-presentes",
    descricao:
      "Impressoras laser e térmicas para comércio/escritório e leitores digitais duráveis para presentear.",
    status: "ativo",
    escalaNiveis: [
      { slug: "presente_util", rotulo: "Presente Útil Durável", descricao: "Dispositivo de alto uso diário, bateria longa e apelo universal.", ordem: 1, criterioVerificavel: "Tela antirreflexo 300 ppi e leveza para leitura cotidiana." },
      { slug: "profissional", rotulo: "Escritório & Comércio (PDV)", descricao: "Impressão laser duplex Wi-Fi ou térmica 80 mm com guilhotina.", ordem: 2, criterioVerificavel: "Ciclo de trabalho comercial com conectividade de rede/USB." },
    ],
    atributosDefinidos: [
      { codigo: "perfil_aplicacao", rotulo: "Aplicação", tipo: "enum", opcoesPermitidas: ["Leitura / Presente", "Escritório Laser Duplex", "Comércio / PDV Térmico", "Áudio / Smart Presente"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "conectividade_wifi", rotulo: "Wi-Fi integrado", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "uso_comercial", rotulo: "Pronto para comércio/escritório", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Custo por página / consumíveis e facilidade de reposição",
      "Conectividade (Wi-Fi, Ethernet, USB) e compatibilidade",
      "Durabilidade e garantia oficial no Brasil",
    ],
  },
  ...tiposProdutoExpansao,
]

// =============================================================================
// JORNADAS DE DESCOBERTA POR NECESSIDADE (PROBLEM-ORIENTED DISCOVERY)
// =============================================================================
export const jornadasNecessidade: JornadaNecessidade[] = [
  {
    slug: "montar-home-office-e-estudos",
    titulo: "Quero montar meu home office ou espaço de estudos",
    perguntaConsumidor: "Preciso de equipamentos confiáveis para estudar e trabalhar em casa sem travar.",
    resumo:
      "Conecta notebooks Full HD com SSD NVMe, headphones com ANC híbrido e periféricos confortáveis para longas jornadas.",
    status: "ativo",
    departamentosSlugs: ["tecnologia-e-eletronicos", "games-e-entretenimento"],
    categoriasSlugs: ["informatica", "tecnologia", "teclados"],
    tiposProdutoSlugs: ["notebook", "fone-bluetooth", "teclado-mecanico"],
    criteriosEscolha: [
      "Tela 15,6\" Full HD com mínimo de 8 GB de RAM e SSD NVMe",
      "Fone over-ear com cancelamento ativo de ruído (ANC) e multiponto",
      "Teclado padrão ABNT2 confortável para digitação prolongada",
    ],
    finalidadeFiltro: "produtividade-estudos",
    paraSlug: "estudar-e-trabalhar-em-casa-com-foco",
    rankingSlugs: ["melhores-notebooks-para-estudar", "melhores-fones-bluetooth"],
  },
  {
    slug: "equipar-minha-cozinha",
    titulo: "Quero equipar minha cozinha com praticidade",
    perguntaConsumidor: "Quais eletroportáteis realmente facilitam a rotina diária de café e refeições?",
    resumo:
      "Reúne air fryers de 4 L a 12 L e cafeteiras de cápsula, espresso ou filtro conforme o tamanho da casa.",
    status: "ativo",
    departamentosSlugs: ["casa-e-cozinha"],
    categoriasSlugs: ["casa-e-cozinha"],
    tiposProdutoSlugs: ["air-fryer", "cafeteira"],
    criteriosEscolha: [
      "Volume da air fryer proporcional ao número de moradores",
      "Voltagem correta (127V ou 220V) e corrente da tomada",
      "Sistema de café alinhado ao hábito diário (coado vs. cápsula vs. leite)",
    ],
    finalidadeFiltro: "cozinha-pratica",
    rankingSlugs: ["melhores-air-fryers", "melhores-cafeteiras"],
  },
  {
    slug: "apartamento-pequeno-inteligente",
    titulo: "Preciso de produtos para apartamento pequeno",
    perguntaConsumidor: "Como escolher eletros eficientes quando a bancada e os móveis são compactos?",
    resumo:
      "Prioriza dimensões reduzidas, cafeteira ultracompacta e aspirador robô slim de 7 cm para móveis baixos.",
    status: "ativo",
    departamentosSlugs: ["casa-e-cozinha"],
    categoriasSlugs: ["casa-e-cozinha", "eletrodomesticos"],
    tiposProdutoSlugs: ["air-fryer", "cafeteira", "aspirador-robo"],
    criteriosEscolha: [
      "Chassi estreito com folga para ventilação na bancada",
      "Robô aspirador de 7 cm quando o vão do sofá impede torre laser",
      "Fácil lavagem em pias pequenas com poucos acessórios soltos",
    ],
    finalidadeFiltro: "espaco-compacto",
    paraSlug: "apartamento-pequeno-cozinha-e-limpeza",
    rankingSlugs: ["melhores-air-fryers", "melhores-aspiradores-robo"],
  },
  {
    slug: "melhorar-setup-gamer-competitivo",
    titulo: "Quero melhorar meu setup gamer competitivo",
    perguntaConsumidor: "O que priorizar em mouse, teclado mecânico e headset sem gastar à toa?",
    resumo:
      "Combina mouses leves de 1 ms, teclados TKL/60% com anti-ghosting e headsets confortáveis com drivers de 50–53 mm.",
    status: "ativo",
    departamentosSlugs: ["games-e-entretenimento"],
    categoriasSlugs: ["teclados", "mouses", "headsets"],
    tiposProdutoSlugs: ["mouse-gamer", "teclado-mecanico", "headset-gamer"],
    criteriosEscolha: [
      "Sensor óptico estável, 1.000 Hz e peso compatível com sua pegada",
      "Teclado compacto (TKL ou 60%) liberando espaço para o mouse",
      "Microfone claro e conforto para longas sessões",
    ],
    finalidadeFiltro: "precisao-competitiva",
    rankingSlugs: [
      "melhor-mouse-para-fps",
      "melhor-teclado-ate-200",
      "melhor-headset-custo-beneficio",
    ],
  },
  {
    slug: "manter-casa-limpa-com-pets",
    titulo: "Quero manter a casa limpa com pets e menos esforço",
    perguntaConsumidor: "Qual aspirador robô lida bem com pelos de cachorro ou gato e vários cômodos?",
    resumo:
      "Filtra robôs por sucção nominal em Pa, mapeamento a laser LDS, filtro HEPA e retorno automático à base.",
    status: "ativo",
    departamentosSlugs: ["casa-e-cozinha"],
    categoriasSlugs: ["eletrodomesticos"],
    tiposProdutoSlugs: ["aspirador-robo"],
    criteriosEscolha: [
      "Alta sucção (2.000 a 5.000 Pa) e filtro tipo HEPA",
      "Mapeamento a laser LDS para cobrir todos os cômodos sem repetir trajetos",
      "Conferência da altura livre sob sofás e camas",
    ],
    finalidadeFiltro: "limpeza-automatizada",
    rankingSlugs: ["melhores-aspiradores-robo"],
  },
  {
    slug: "comecar-a-correr",
    titulo: "Quero começar a correr com segurança",
    perguntaConsumidor: "Como escolher o primeiro tênis de corrida sem cair em marketing de placa?",
    resumo:
      "Reúne tênis de treino diário, máximo amortecimento e performance em asfalto com drop e peso oficiais verificados.",
    status: "ativo",
    departamentosSlugs: ["esporte-e-lazer"],
    categoriasSlugs: ["esporte-e-corrida"],
    tiposProdutoSlugs: ["tenis-corrida"],
    criteriosEscolha: [
      "Priorizar amortecimento e estabilidade antes de placa de carbono",
      "Conferir drop (mm) compatível com adaptação articular",
      "Solado com boa borracha para asfalto brasileiro",
    ],
    finalidadeFiltro: "corrida-iniciante",
    rankingSlugs: ["melhores-tenis-de-corrida"],
  },
  {
    slug: "montar-oficina-domestica",
    titulo: "Quero montar uma oficina doméstica funcional",
    perguntaConsumidor: "Qual furadeira/parafusadeira escolher entre uso ocasional, hobby e semiprofissional?",
    resumo:
      "Compara modelos 12V e 20V brushless de Bosch, WAP e DeWalt por torque em Nm, função impacto e autonomia de bateria.",
    status: "ativo",
    departamentosSlugs: ["ferramentas-e-construcao"],
    categoriasSlugs: ["ferramentas"],
    tiposProdutoSlugs: ["furadeira-parafusadeira"],
    criteriosEscolha: [
      "Definir se há perfuração em alvenaria (função impacto)",
      "Escolher torque em Nm e plataforma de bateria adequada à frequência de uso",
      "Verificar mandril, iluminação LED e disponibilidade de assistência",
    ],
    finalidadeFiltro: "oficina-domestica",
    rankingSlugs: ["melhores-parafusadeiras-e-furadeiras"],
  },
]
