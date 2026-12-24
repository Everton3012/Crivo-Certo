import type {
  Categoria,
  Comparativo,
  GuiaCompra,
  Loja,
  ProdutoCatalogo,
  Ranking,
} from "@/lib/validators/catalogo"
import type {
  ClassificacaoProduto,
  Departamento,
  JornadaNecessidade,
  Subcategoria,
  TipoProduto,
} from "@/lib/validators/taxonomia"
import type { FiltroCatalogo, ResultadoFiltroCatalogo } from "@/lib/discovery"

export type StorageBackend = "git_ts_modules" | "postgres_supabase" | "postgres_neon"

export interface CatalogRepository {
  readonly backend: StorageBackend
  listDepartamentos(): Promise<Departamento[]>
  listCategorias(): Promise<Categoria[]>
  listSubcategorias(): Promise<Subcategoria[]>
  listTiposProduto(): Promise<TipoProduto[]>
  listClassificacoes(): Promise<ClassificacaoProduto[]>
  listJornadasNecessidade(): Promise<JornadaNecessidade[]>
  listLojas(): Promise<Loja[]>
  listProdutos(): Promise<ProdutoCatalogo[]>
  queryCatalogo(filtro: FiltroCatalogo): Promise<ResultadoFiltroCatalogo>
  listRankings(): Promise<Ranking[]>
  listGuias(): Promise<GuiaCompra[]>
  listComparativos(): Promise<Comparativo[]>
}
