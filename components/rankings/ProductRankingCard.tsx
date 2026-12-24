import { Check, Minus, Sparkles, Store } from "lucide-react"
import { AffiliateButton } from "@/components/affiliates/AffiliateButton"
import { ProductVisual } from "@/components/products/ProductVisual"
import { resolverLinkOferta } from "@/lib/affiliates"
import type { ProdutoCatalogo } from "@/lib/validators/catalogo"

type ProductRankingCardProps = {
  posicao: number
  seloPerfil: string
  notaEditorial: string
  produto: ProdutoCatalogo
  rankingSlug: string
}

export function ProductRankingCard({
  posicao,
  seloPerfil,
  notaEditorial,
  produto,
  rankingSlug,
}: ProductRankingCardProps) {
  const linksResolvidos = produto.ofertas
    .filter((o) => o.statusLink !== "inativo")
    .map((o) => resolverLinkOferta(o, produto))

  return (
    <article
      id={`produto-${produto.id}`}
      className="scroll-mt-32 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-shadow hover:shadow-md"
    >
      {/* Faixa superior do card */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/90 px-5 py-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="tabular-nums inline-flex size-8 items-center justify-center rounded-lg bg-slate-950 text-sm font-extrabold text-white">
            #{posicao}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-900 ring-1 ring-teal-200">
            <Sparkles className="size-3.5 text-teal-700" aria-hidden="true" />
            {seloPerfil}
          </span>
        </div>
        <span className="text-xs text-slate-500">
          Fonte: {produto.fonteEspecificacoes}
        </span>
      </div>

      {/* Corpo principal */}
      <div className="grid grid-cols-1 gap-6 p-5 md:grid-cols-[248px_1fr] md:p-6">
        <div className="flex flex-col gap-3">
          <ProductVisual produto={produto} />
          <div className="rounded-xl border border-teal-100 bg-teal-50/40 p-3.5 text-xs leading-relaxed text-slate-700">
            <span className="block font-bold uppercase tracking-wide text-teal-900">
              Perfil recomendado
            </span>
            <p className="mt-1">{produto.idealPara}</p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5">
          <div>
            <h3 className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
              {produto.nome}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {produto.resumo}
            </p>
            <p className="mt-3 rounded-r-xl border-l-4 border-teal-600 bg-teal-50/50 px-4 py-2.5 text-sm leading-relaxed text-slate-800">
              {notaEditorial}
            </p>

            {/* Grade de especificações */}
            <dl className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {produto.especificacoes.map((spec) => (
                <div
                  key={spec.chave}
                  className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2"
                >
                  <dt className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                    {spec.chave}
                  </dt>
                  <dd className="tabular-nums mt-0.5 text-sm font-medium text-slate-900">
                    {spec.valor}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Pontos positivos e negativos */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-emerald-200/70 bg-emerald-50/40 p-3.5">
                <h4 className="text-xs font-bold uppercase tracking-wide text-emerald-900">
                  Pontos positivos
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                  {produto.pros.map((pro) => (
                    <li key={pro} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-amber-200/70 bg-amber-50/40 p-3.5">
                <h4 className="text-xs font-bold uppercase tracking-wide text-amber-900">
                  Pontos de atenção
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                  {produto.contras.map((contra) => (
                    <li key={contra} className="flex items-start gap-2">
                      <Minus
                        className="mt-0.5 size-4 shrink-0 text-amber-600"
                        aria-hidden="true"
                      />
                      <span>{contra}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Bloco de lojas disponíveis e CTAs */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wide text-slate-700">
                <Store className="size-3.5 text-teal-700" aria-hidden="true" />
                Lojas disponíveis ({linksResolvidos.length})
              </span>
              <span className="text-slate-500">
                Confira preço e estoque atual diretamente na loja
              </span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {linksResolvidos.map((oferta) => (
                <AffiliateButton
                  key={oferta.lojaId}
                  oferta={oferta}
                  produtoId={produto.id}
                  produtoNome={produto.nome}
                  contexto={rankingSlug}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
