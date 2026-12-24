import type {
  Categoria,
  Comparativo,
  GuiaCompra,
  Loja,
  ProdutoCatalogo,
  Ranking,
} from "@/lib/validators/catalogo"

export type StorageBackend = "git_ts_modules" | "postgres_supabase" | "postgres_neon"

export interface CatalogRepository {
  readonly backend: StorageBackend
  listCategorias(): Promise<Categoria[]>
  listLojas(): Promise<Loja[]>
  listProdutos(): Promise<ProdutoCatalogo[]>
  listRankings(): Promise<Ranking[]>
  listGuias(): Promise<GuiaCompra[]>
  listComparativos(): Promise<Comparativo[]>
}
