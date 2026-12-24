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
  variant?: "detailed" | "compact"
}

function getPreClickChecklist(categoriaSlug: string): string {
  switch (categoriaSlug) {
    case "casa-e-cozinha":
    case "eletrodomesticos":
      return "Confirme voltagem (127V ou 220V), medidas externas na bancada e capacidade útil."
    case "celulares":
      return "Verifique versão de RAM/armazenamento, suporte 5G e nota fiscal com garantia no Brasil."
    case "informatica":
      return "Confira layout do teclado (ABNT2), possibilidade de expansão de RAM e sistema operacional."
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
  variant = "detailed",
}: ProductRankingCardProps) {
  const linksResolvidos = produto.ofertas
    .filter((o) => o.statusLink !== "inativo")
    .map((o) => resolverLinkOferta(o, produto))

  const isTopPick = posicao === 1
  const checklistTip = getPreClickChecklist(produto.categoriaSlug)
  const numero = String(posicao).padStart(2, "0")

  return (
    <article
      id={`produto-${produto.id}`}
      className={`scroll-mt-24 border-t-2 pt-7 pb-4 ${
        isTopPick ? "border-[#A63429]" : "border-[#111111]"
      }`}
    >
      {/* Cabeçalho de capítulo editorial */}
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div className="flex flex-wrap items-baseline gap-3">
          <span
            className={`font-editorial tabular-nums text-4xl font-medium leading-none sm:text-5xl ${
              isTopPick ? "text-[#A63429]" : "text-[#111111]"
            }`}
          >
            {numero}
          </span>
          <span className="rubric font-semibold text-[#A63429]">
            {seloPerfil}
          </span>
        </div>
        <span className="font-mono-tech text-[11px] text-[#52504B]">
          Fonte: {produto.fonteEspecificacoes}
        </span>
      </div>

      {/* Corpo aberto sem caixas aninhadas */}
      <div
        className={`mt-6 grid grid-cols-1 gap-8 ${
          variant === "compact"
            ? "md:grid-cols-[224px_1fr]"
            : "md:grid-cols-[256px_1fr]"
        }`}
      >
        {/* Coluna do Objeto (Distinção visual Matéria vs Objeto) */}
        <div className="flex flex-col gap-5">
          <ProductVisual produto={produto} posicao={posicao} />

          <div className="border-l-2 border-[#111111] pl-3.5 text-xs leading-relaxed text-[#3A3936]">
            <span className="rubric block font-semibold text-[#111111]">
              Para quem faz sentido
            </span>
            <p className="mt-1">{produto.idealPara}</p>
          </div>
        </div>

        {/* Coluna Editorial & Ficha */}
        <div className="flex flex-col justify-between gap-6">
          <div>
            <h3 className="font-editorial text-2xl font-medium leading-tight tracking-tight text-[#111111] sm:text-[32px]">
              {produto.nome}
            </h3>

            <p className="mt-3 max-w-[65ch] text-[15px] leading-[1.7] text-[#222220]">
              {produto.resumo}
            </p>

            <blockquote className="font-editorial mt-4 max-w-[62ch] border-l-2 border-[#A63429] pl-4 text-lg italic leading-relaxed text-[#222220]">
              {notaEditorial}
            </blockquote>

            {/* Ficha técnica em linhas finas (zero caixinhas individuais) */}
            <dl className="mt-6 grid grid-cols-1 border-y border-[#D6D1C7] sm:grid-cols-2">
              {produto.especificacoes.map((spec, idx) => (
                <div
                  key={spec.chave}
                  className={`flex flex-col justify-between py-2.5 sm:px-3 ${
                    idx > 0 ? "border-t border-[#EDEAE2]" : ""
                  } ${
                    idx === 1 ? "sm:border-t-0" : ""
                  } ${idx % 2 === 1 ? "sm:border-l sm:border-[#EDEAE2]" : "sm:pl-0"}`}
                >
                  <dt className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#52504B]">
                    {spec.chave}
                  </dt>
                  <dd className="tabular-nums mt-0.5 text-sm font-medium text-[#111111]">
                    {spec.valor}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Prós e Pontos de atenção em duas colunas limpas */}
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-0">
              <div className="sm:pr-6">
                <h4 className="rubric font-semibold text-[#1B5E43]">
                  + Pontos fortes
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-[#222220]">
                  {produto.pros.map((pro) => (
                    <li key={pro} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="font-mono-tech mt-0.5 font-semibold text-[#1B5E43]"
                      >
                        +
                      </span>
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#D6D1C7] pt-5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
                <h4 className="rubric font-semibold text-[#A63429]">
                  — Pontos de atenção
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-[#222220]">
                  {produto.contras.map((contra) => (
                    <li key={contra} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="font-mono-tech mt-0.5 font-semibold text-[#A63429]"
                      >
                        —
                      </span>
                      <span>{contra}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-[#52504B]">
              <strong className="font-mono-tech uppercase tracking-[0.06em] text-[#111111]">
                O que conferir antes de comprar:
              </strong>{" "}
              {checklistTip}
            </p>
          </div>

          {/* Faixa limpa de lojas parceiras */}
          <div className="border-t border-[#D6D1C7] pt-4">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <span className="rubric font-semibold text-[#111111]">
                Onde conferir ({linksResolvidos.length} lojas)
              </span>
              <span className="text-xs text-[#52504B]">
                Preços e estoques atualizados na loja parceira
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
