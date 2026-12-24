import { Check, Minus, Sparkles } from "lucide-react"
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
      className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/80 px-5 py-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex size-8 items-center justify-center rounded-lg bg-slate-900 text-sm font-extrabold text-white">
            #{posicao}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-200">
            <Sparkles className="size-3.5" aria-hidden="true" />
            {seloPerfil}
          </span>
        </div>
        <span className="text-xs text-slate-500">
          Fonte: {produto.fonteEspecificacoes}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 p-5 md:grid-cols-[240px_1fr] md:p-6">
        <div className="flex flex-col gap-3">
          <ProductVisual produto={produto} />
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
            <span className="font-semibold text-slate-800">Ideal para: </span>
            {produto.idealPara}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5">
          <div>
            <h3 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              {produto.nome}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {produto.resumo}
            </p>
            <p className="mt-2 rounded-lg border-l-4 border-teal-600 bg-teal-50/50 px-3.5 py-2.5 text-sm leading-relaxed text-slate-800">
              {notaEditorial}
            </p>

            <dl className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {produto.especificacoes.map((spec) => (
                <div
                  key={spec.chave}
                  className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2"
                >
                  <dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    {spec.chave}
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-slate-900">
                    {spec.valor}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wide text-emerald-800">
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

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wide text-amber-800">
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

          <div className="border-t border-slate-100 pt-4">
            <div className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Conferir disponibilidade e preço atual nas lojas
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
