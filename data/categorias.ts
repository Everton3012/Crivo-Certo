import type { Categoria } from "@/lib/validators/catalogo"

export const categorias: Categoria[] = [
  {
    slug: "casa-e-cozinha",
    nome: "Casa e Cozinha",
    descricaoCurta: "Air fryers, cafeteiras e portáteis práticos para o dia a dia.",
    descricaoSeo:
      "Rankings, comparativos e guias de compra de Casa e Cozinha com base em especificações oficiais: air fryers, cafeteiras e eletroportáteis para o Brasil.",
    icone: "UtensilsCrossed",
    destaqueHome: true,
    ordem: 1,
  },
  {
    slug: "celulares",
    nome: "Celulares",
    descricaoCurta: "Smartphones intermediários e custo-benefício com 5G e boa tela.",
    descricaoSeo:
      "Compare especificações oficiais de celulares custo-benefício no Brasil: telas AMOLED/pOLED, câmeras com OIS, bateria e política de atualizações.",
    icone: "Smartphone",
    destaqueHome: true,
    ordem: 2,
  },
  {
    slug: "informatica",
    nome: "Informática",
    descricaoCurta: "Notebooks para estudar, trabalhar e acompanhar sua rotina.",
    descricaoSeo:
      "Guias e seleções de notebooks para estudar e trabalhar, avaliando processador, memória RAM, SSD, tela e possibilidade de upgrade.",
    icone: "Laptop",
    destaqueHome: true,
    ordem: 3,
  },
  {
    slug: "tecnologia",
    nome: "Tecnologia e Áudio",
    descricaoCurta: "Fones Bluetooth over-ear, on-ear e TWS com autonomia real.",
    descricaoSeo:
      "Seleções e guias de fones Bluetooth no Brasil comparando autonomia, cancelamento ativo de ruído (ANC), codecs e ergonomia.",
    icone: "Headphones",
    destaqueHome: true,
    ordem: 4,
  },
  {
    slug: "eletrodomesticos",
    nome: "Eletrodomésticos",
    descricaoCurta: "Aspiradores robôs e equipamentos que facilitam a limpeza da casa.",
    descricaoSeo:
      "Compare aspiradores robôs e eletrodomésticos por tipo de navegação, sucção, capacidade de reservatório e recursos inteligentes.",
    icone: "Home",
    destaqueHome: true,
    ordem: 5,
  },
  {
    slug: "teclados",
    nome: "Teclados",
    descricaoCurta: "Teclados mecânicos compactos, TKL e ABNT2 para jogar e digitar.",
    descricaoSeo:
      "Recomendações de teclados mecânicos de entrada e custo-benefício avaliando switches, padrão ABNT2, construção e hot-swap.",
    icone: "Keyboard",
    destaqueHome: true,
    ordem: 6,
  },
  {
    slug: "mouses",
    nome: "Mouses",
    descricaoCurta: "Mouses gamer leves, com fio e sem fio, focados em precisão FPS.",
    descricaoSeo:
      "Seleção de mouses gamer para FPS comparando peso, formato ergonômico, sensor, conectividade e switches.",
    icone: "Mouse",
    destaqueHome: true,
    ordem: 7,
  },
  {
    slug: "headsets",
    nome: "Headsets",
    descricaoCurta: "Headsets gamer com bom microfone, conforto e drivers de 50 mm+.",
    descricaoSeo:
      "Headsets gamer custo-benefício avaliando drivers, peso, compatibilidade multiplataforma e construção.",
    icone: "Mic",
    destaqueHome: true,
    ordem: 8,
  },
  {
    slug: "moveis-e-colchoes",
    nome: "Móveis e Colchões",
    descricaoCurta: "Colchões de espuma certificada, molas ensacadas e híbridos.",
    descricaoSeo:
      "Compare colchões certificados pelo Inmetro no Brasil por estrutura, suporte de peso por lado, altura e conforto diário.",
    icone: "BedDouble",
    destaqueHome: false,
    ordem: 9,
  },
  {
    slug: "casa-inteligente",
    nome: "Casa Inteligente",
    descricaoCurta: "Câmeras Wi-Fi internas e externas para segurança residencial.",
    descricaoSeo:
      "Rankings e comparativos de câmeras Wi-Fi e dispositivos de casa inteligente por resolução, visão noturna, microSD e proteção IP.",
    icone: "Camera",
    destaqueHome: false,
    ordem: 10,
  },
  {
    slug: "escritorio",
    nome: "Escritório e Ergonomia",
    descricaoCurta: "Cadeiras ergonômicas NR-17 em tela mesh para home office.",
    descricaoSeo:
      "Compare cadeiras ergonômicas para home office e estudos por conformidade NR-17, ajustes de braços, suporte lombar e carga suportada.",
    icone: "Armchair",
    destaqueHome: false,
    ordem: 11,
  },
  {
    slug: "beleza",
    nome: "Beleza e Cabelos",
    descricaoCurta: "Secadores AC, compactos e motores digitais para cuidado capilar.",
    descricaoSeo:
      "Seleção de secadores de cabelo avaliando tipo de motor, potência real, tecnologia iônica, peso e praticidade de uso.",
    icone: "Sparkles",
    destaqueHome: false,
    ordem: 12,
  },
  {
    slug: "saude-e-bem-estar",
    nome: "Saúde e Bem-Estar",
    descricaoCurta: "Aparelhos de pressão e inaladores com registro Anvisa/Inmetro.",
    descricaoSeo:
      "Compare medidores de pressão arterial e inaladores domésticos com validação clínica e registro Anvisa/Inmetro no Brasil.",
    icone: "HeartPulse",
    destaqueHome: false,
    ordem: 13,
  },
  {
    slug: "moda-esportiva",
    nome: "Moda Esportiva e Funcional",
    descricaoCurta: "Camisetas respiráveis, poliamida UV50+ e tecidos tecnológicos.",
    descricaoSeo:
      "Compare camisetas funcionais e roupas esportivas por tipo de fibra, proteção UV50+, controle térmico e secagem rápida.",
    icone: "Shirt",
    destaqueHome: false,
    ordem: 14,
  },
  {
    slug: "esporte-e-corrida",
    nome: "Esporte, Corrida e Bikes",
    descricaoCurta: "Tênis de corrida de treino ou prova e bicicletas MTB aro 29.",
    descricaoSeo:
      "Rankings de tênis de corrida e bicicletas aro 29 comparando drop, peso, amortecimento, quadro de alumínio e sistema de freios.",
    icone: "Footprints",
    destaqueHome: false,
    ordem: 15,
  },
  {
    slug: "automotivo-e-motos",
    nome: "Automotivo e Motos",
    descricaoCurta: "Compressores portáteis, dashcams e estética automotiva segura.",
    descricaoSeo:
      "Compare acessórios automotivos práticos: compressores de ar portáteis, câmeras veiculares Full HD e limpeza pH neutro.",
    icone: "Car",
    destaqueHome: false,
    ordem: 16,
  },
  {
    slug: "ferramentas",
    nome: "Ferramentas",
    descricaoCurta: "Parafusadeiras e furadeiras 12V e 20V brushless para casa e obra.",
    descricaoSeo:
      "Compare parafusadeiras e furadeiras a bateria por torque em Nm, função impacto, motor brushless e plataforma de baterias.",
    icone: "Wrench",
    destaqueHome: false,
    ordem: 17,
  },
  {
    slug: "pets-e-cuidados",
    nome: "Pets e Cuidados",
    descricaoCurta: "Fontes bebedouro, comedouros inox e transporte seguro para pets.",
    descricaoSeo:
      "Seleção de acessórios essenciais para cães e gatos avaliando materiais livres de BPA, aço inox, porte e facilidade de higienização.",
    icone: "PawPrint",
    destaqueHome: false,
    ordem: 18,
  },
  {
    slug: "bebes-e-infantil",
    nome: "Bebês e Infantil",
    descricaoCurta: "Cadeirinhas automotivas certificadas pelo Inmetro com ou sem ISOFIX.",
    descricaoSeo:
      "Compare cadeirinhas de carro para bebês e crianças por registro Inmetro, grupos de peso, ancoragem ISOFIX e rotação 360°.",
    icone: "Baby",
    destaqueHome: false,
    ordem: 19,
  },
  {
    slug: "viagem-e-malas",
    nome: "Viagem e Malas",
    descricaoCurta: "Malas de bordo padrão ANAC em polipropileno, policarbonato e ABS.",
    descricaoSeo:
      "Compare malas de bordo padrão ANAC avaliando material do casco, cadeado TSA, rodas duplas 360° e durabilidade em viagem.",
    icone: "Luggage",
    destaqueHome: false,
    ordem: 20,
  },
  {
    slug: "hobbies-e-criatividade",
    nome: "Hobbies e Criatividade",
    descricaoCurta: "Mesas digitalizadoras, microfones USB e instrumentos de entrada.",
    descricaoSeo:
      "Compare equipamentos para criatividade, música e criação de conteúdo por especificações oficiais verificáveis.",
    icone: "Palette",
    destaqueHome: false,
    ordem: 21,
  },
  {
    slug: "alimentos-e-sustentaveis",
    nome: "Cafés, Térmicos e Sustentáveis",
    descricaoCurta: "Copos e garrafas térmicas reutilizáveis e cafés 100% Arábica.",
    descricaoSeo:
      "Compare copos térmicos reutilizáveis, garrafas térmicas e cafés em grãos por isolamento, material livre de BPA e conservação.",
    icone: "Coffee",
    destaqueHome: false,
    ordem: 22,
  },
  {
    slug: "profissional-e-presentes",
    nome: "Profissional e Presentes",
    descricaoCurta: "Leitores digitais, impressoras laser e térmicas para comércio e presente.",
    descricaoSeo:
      "Compare equipamentos confiáveis para escritório, comércio e presentes úteis de alta durabilidade por fichas oficiais.",
    icone: "Briefcase",
    destaqueHome: false,
    ordem: 23,
  },
]
