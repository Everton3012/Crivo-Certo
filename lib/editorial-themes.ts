export type TemaEditorial = {
  slug: string
  nome: string
  descricao: string
  categoriasSlugs: string[]
}

/**
 * 6 temas editoriais ativos que agrupam os 18 departamentos / 23 categorias
 * para navegação progressiva (Home, /guias, /rankings) e metas de cobertura
 * (mínimo de 9 guias e 9 listas/experiências distintas por tema).
 */
export const TEMAS_EDITORIAIS: TemaEditorial[] = [
  {
    slug: "tecnologia-e-eletronicos",
    nome: "Tecnologia e Eletrônicos",
    descricao:
      "Smartphones 5G, smartwatches, notebooks, tablets, monitores, SSDs, roteadores, Smart TVs e áudio sem fio.",
    categoriasSlugs: ["celulares", "informatica", "tecnologia"],
  },
  {
    slug: "casa-cozinha-e-eletrodomesticos",
    nome: "Casa, Cozinha e Eletrodomésticos",
    descricao:
      "Air fryers, cafeteiras, panelas elétricas, batedeiras, micro-ondas, purificadores, robôs, colchões e casa inteligente.",
    categoriasSlugs: [
      "casa-e-cozinha",
      "eletrodomesticos",
      "moveis-e-colchoes",
      "casa-inteligente",
    ],
  },
  {
    slug: "games-escritorio-e-produtividade",
    nome: "Games, Escritório e Produtividade",
    descricao:
      "Teclados mecânicos, mouses FPS, headsets, controles, webcams, cadeiras NR-17, suportes, nobreaks e comércio.",
    categoriasSlugs: [
      "teclados",
      "mouses",
      "headsets",
      "escritorio",
      "profissional-e-presentes",
    ],
  },
  {
    slug: "ferramentas-automotivo-e-mobilidade",
    nome: "Ferramentas, Automotivo e Mobilidade",
    descricao:
      "Parafusadeiras, lavadoras de alta pressão, medição, estética automotiva, capacetes, malas ANAC e mochilas.",
    categoriasSlugs: ["ferramentas", "automotivo-e-motos", "viagem-e-malas"],
  },
  {
    slug: "esporte-saude-beleza-e-moda",
    nome: "Esporte, Saúde, Beleza e Moda Funcional",
    descricao:
      "Corrida, bicicletas, treino em casa, saúde doméstica, balanças, cabelo, higiene oral, roupas técnicas e relógios.",
    categoriasSlugs: [
      "esporte-e-corrida",
      "saude-e-bem-estar",
      "beleza",
      "moda-esportiva",
    ],
  },
  {
    slug: "familia-pets-hobbies-e-cafe",
    nome: "Família, Pets, Hobbies e Café Especial",
    descricao:
      "Cadeirinhas e carrinhos Inmetro, cuidados para pets, instrumentos musicais, foto/vídeo, café especial e térmicos.",
    categoriasSlugs: [
      "bebes-e-infantil",
      "pets-e-cuidados",
      "hobbies-e-criatividade",
      "alimentos-e-sustentaveis",
    ],
  },
]

export function getTemaPorCategoria(
  categoriaSlug: string
): TemaEditorial | undefined {
  return TEMAS_EDITORIAIS.find((t) =>
    t.categoriasSlugs.includes(categoriaSlug)
  )
}
