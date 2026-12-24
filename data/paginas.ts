import { rankings } from "@/data/rankings"

export type Categoria =
  | "teclados"
  | "mouses"
  | "headsets"
  | "casa-e-cozinha"
  | "celulares"
  | "informatica"
  | "tecnologia"
  | "eletrodomesticos"

export type PaginaSeo = {
  categoria: Categoria
  slug: string
  titulo: string
  query: string
}

export const paginas: PaginaSeo[] = rankings
  .filter((r) => r.status === "publicado")
  .map((r) => ({
    categoria: r.categoriaSlug as Categoria,
    slug: r.slug,
    titulo: r.titulo,
    query: r.queryReferencia,
  }))

export function getPagina(categoria: string, slug: string) {
  return paginas.find((p) => p.categoria === categoria && p.slug === slug)
}
