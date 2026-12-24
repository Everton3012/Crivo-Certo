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
]
