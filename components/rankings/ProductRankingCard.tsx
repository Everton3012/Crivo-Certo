import { Check, ClipboardCheck, Minus, Sparkles, Store } from "lucide-react"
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

function getPreClickChecklist(categoriaSlug: string): string {
  switch (categoriaSlug) {
    case "casa-e-cozinha":
    case "eletrodomesticos":
      return "Confirme voltagem (127V ou 220V), medidas externas na bancada e capacidade útil."
    case "celulares":
      return "Verifique versão de RAM/armazenamento, compatibilidade 5G e nota fiscal com garantia no Brasil."
    case "informatica":
      return "Confira layout do teclado (ABNT2), possibilidade de expansão de RAM e sistema operacional incluído."
    case "tecnologia":
      return "Valide versão Bluetooth, autonomia informada pelo fabricante e acessórios na caixa."
    case "teclados":
    case "mouses":
    case "headsets":
      return "Confira padrão do layout (ABNT2/ANSI), tipo de conexão e compatibilidade com PC ou console."
    default:
      return "Confirme o código exato do modelo (SKU), garantia oficial e política de devolução da loja."
  }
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

  const isTopPick = posicao === 1
  const checklistTip = getPreClickChecklist(produto.categoriaSlug)

  return (
    <article
      id={`produto-${produto.id}`}
      className={`scroll-mt-32 overflow-hidden rounded-2xl border bg-white shadow-2xs transition-shadow hover:shadow-md ${
        isTopPick ? "border-[#0F4C5C]/45 ring-1 ring-[#0F4C5C]/15" : "border-[#E5DFD5]"
      }`}
    >
      {/* Faixa superior do card */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DFD5] bg-[#FAF8F4] px-5 py-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`tabular-nums inline-flex size-8 items-center justify-center rounded-lg text-sm font-extrabold text-white ${
              isTopPick ? "bg-[#C85A3A]" : "bg-[#182026]"
            }`}
          >
            #{posicao}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F2F4] px-3 py-1 text-xs font-semibold text-[#0F4C5C]">
            <Sparkles className="size-3.5 text-[#0F4C5C]" aria-hidden="true" />
            {seloPerfil}
          </span>
        </div>
        <span className="text-xs text-[#4B5762]">
          Fonte: {produto.fonteEspecificacoes}
        </span>
      </div>

      {/* Corpo principal */}
      <div className="grid grid-cols-1 gap-6 p-5 md:grid-cols-[256px_1fr] md:p-6">
        <div className="flex flex-col gap-3">
          <ProductVisual produto={produto} />
          <div className="rounded-xl border border-[#CCE0D4] bg-[#ECF4F0]/65 p-3.5 text-xs leading-relaxed text-[#2C363F]">
            <span className="block font-bold uppercase tracking-wide text-[#1F4E3A]">
              Perfil recomendado
            </span>
            <p className="mt-1">{produto.idealPara}</p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5">
          <div>
            <h3 className="font-editorial text-2xl font-bold tracking-tight text-[#182026]">
              {produto.nome}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#2C363F]">
              {produto.resumo}
            </p>
            <p className="mt-3 rounded-r-xl border-l-4 border-[#0F4C5C] bg-[#E8F2F4]/60 px-4 py-2.5 text-sm leading-relaxed text-[#182026]">
              {notaEditorial}
            </p>

            {/* Grade de especificações */}
            <dl className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {produto.especificacoes.map((spec) => (
                <div
                  key={spec.chave}
                  className="rounded-lg border border-[#ECE7DE] bg-[#FAF8F4] px-3 py-2"
                >
                  <dt className="text-[11px] font-bold uppercase tracking-wide text-[#4B5762]">
                    {spec.chave}
                  </dt>
                  <dd className="tabular-nums mt-0.5 text-sm font-medium text-[#182026]">
                    {spec.valor}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Pontos positivos e negativos */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[#CCE0D4] bg-[#ECF4F0]/55 p-3.5">
                <h4 className="text-xs font-bold uppercase tracking-wide text-[#1F4E3A]">
                  Pontos positivos
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm text-[#2C363F]">
                  {produto.pros.map((pro) => (
                    <li key={pro} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-[#2D6A4F]"
                        aria-hidden="true"
                      />
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#EED9AE] bg-[#FEF7E6]/70 p-3.5">
                <h4 className="text-xs font-bold uppercase tracking-wide text-[#784909]">
                  Pontos de atenção
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm text-[#2C363F]">
                  {produto.contras.map((contra) => (
                    <li key={contra} className="flex items-start gap-2">
                      <Minus
                        className="mt-0.5 size-4 shrink-0 text-[#B45309]"
                        aria-hidden="true"
                      />
                      <span>{contra}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Lembrete prático pré-compra */}
            <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-[#4B5762]">
              <ClipboardCheck
                className="mt-0.5 size-3.5 shrink-0 text-[#0F4C5C]"
                aria-hidden="true"
              />
              <span>
                <strong className="text-[#182026]">
                  O que conferir antes de comprar:
                </strong>{" "}
                {checklistTip}
              </span>
            </p>
          </div>

          {/* Bloco de lojas disponíveis e CTAs */}
          <div className="rounded-xl border border-[#E5DFD5] bg-[#FAF8F4] p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wide text-[#182026]">
                <Store className="size-3.5 text-[#0F4C5C]" aria-hidden="true" />
                Lojas disponíveis ({linksResolvidos.length})
              </span>
              <span className="text-[#4B5762]">
                Conferir preço e disponibilidade nas lojas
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
