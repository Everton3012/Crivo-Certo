import {
  AlertCircle,
  CheckCircle2,
  Info,
  Store,
  ThumbsUp,
} from "lucide-react"
import { AffiliateButton } from "@/components/affiliates/AffiliateButton"
import { ProductVisual } from "@/components/products/ProductVisual"
import { getLoja } from "@/data/lojas"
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
    .filter((o) => getLoja(o.lojaId).ativo && o.statusLink !== "inativo")
    .map((o) => resolverLinkOferta(o, produto))

  const isTopPick = posicao === 1
  const checklistTip = getPreClickChecklist(produto.categoriaSlug)

  return (
    <article
      id={`produto-${produto.id}`}
      className={`scroll-mt-32 overflow-hidden rounded-2xl border bg-white p-5 shadow-2xs transition-shadow hover:shadow-md sm:p-6 ${
        isTopPick
          ? "border-[#2563EB] ring-1 ring-[#2563EB]/20"
          : "border-slate-200"
      }`}
    >
      {/* Cabeçalho do produto */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`inline-flex items-center justify-center rounded-xl px-3 py-1 text-sm font-extrabold tabular-nums ${
              isTopPick
                ? "bg-[#FACC15] text-[#1F2937]"
                : "bg-[#EFF6FF] text-[#1D4ED8]"
            }`}
          >
            #{posicao}
          </span>
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
              isTopPick
                ? "bg-[#EFF6FF] text-[#1D4ED8]"
                : "bg-slate-100 text-slate-700"
            }`}
          >
            {seloPerfil}
          </span>
        </div>
        <span className="text-xs text-slate-500">
          Fonte: {produto.fonteEspecificacoes}
        </span>
      </div>

      {/* Corpo principal */}
      <div
        className={`mt-5 grid grid-cols-1 gap-6 ${
          variant === "compact"
            ? "md:grid-cols-[224px_1fr]"
            : "md:grid-cols-[256px_1fr]"
        }`}
      >
        {/* Coluna visual e indicação */}
        <div className="flex flex-col gap-4">
          <ProductVisual produto={produto} posicao={posicao} />

          <div className="rounded-xl border border-blue-100 bg-[#EFF6FF]/60 p-3.5 text-xs leading-relaxed text-slate-700">
            <span className="font-bold text-[#1D4ED8]">
              Ideal para quem:
            </span>
            <p className="mt-1">{produto.idealPara}</p>
          </div>
        </div>

        {/* Coluna de informações, ficha técnica e botões */}
        <div className="flex flex-col justify-between gap-5">
          <div>
            <h3 className="font-heading text-xl font-extrabold leading-tight text-[#1F2937] sm:text-2xl">
              {produto.nome}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              {produto.resumo}
            </p>

            <div className="mt-3.5 rounded-xl border-l-4 border-[#2563EB] bg-[#F8FAFC] px-4 py-3 text-sm leading-relaxed text-[#1F2937]">
              <span className="font-bold text-[#2563EB]">Por que entrou na lista: </span>
              {notaEditorial}
            </div>

            {/* Ficha técnica em grade clara */}
            <dl className="mt-5 grid grid-cols-1 gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 sm:grid-cols-2">
              {produto.especificacoes.map((spec) => (
                <div
                  key={spec.chave}
                  className="rounded-lg bg-white px-3 py-2 ring-1 ring-slate-100"
                >
                  <dt className="text-[11px] font-semibold text-slate-500">
                    {spec.chave}
                  </dt>
                  <dd className="tabular-nums mt-0.5 text-sm font-bold text-[#1F2937]">
                    {spec.valor}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Pontos positivos e pontos de atenção */}
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-green-200/80 bg-[#F0FDF4]/70 p-4">
                <h4 className="flex items-center gap-1.5 text-xs font-bold text-[#15803D]">
                  <ThumbsUp className="size-3.5" aria-hidden="true" />
                  Pontos positivos
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700">
                  {produto.pros.map((pro) => (
                    <li key={pro} className="flex items-start gap-2">
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-[#16A34A]"
                      />
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-orange-200/80 bg-[#FFF1EE]/70 p-4">
                <h4 className="flex items-center gap-1.5 text-xs font-bold text-[#C2410C]">
                  <AlertCircle className="size-3.5" aria-hidden="true" />
                  Pontos de atenção
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700">
                  {produto.contras.map((contra) => (
                    <li key={contra} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#F97360]"
                      />
                      <span>{contra}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-600">
              <Info className="mt-0.5 size-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
              <p>
                <strong className="font-bold text-[#1F2937]">
                  Antes de comprar:
                </strong>{" "}
                {checklistTip}
              </p>
            </div>
          </div>

          {/* Botões de lojas parceiras */}
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1F2937]">
                <Store className="size-4 text-[#2563EB]" aria-hidden="true" />
                Onde conferir preço e estoque ({linksResolvidos.length} lojas)
              </span>
              <span className="text-[11px] text-slate-500">
                Valores atualizados diretamente na loja
              </span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {linksResolvidos.map((oferta, idx) => (
                <AffiliateButton
                  key={oferta.lojaId}
                  oferta={oferta}
                  produtoId={produto.id}
                  produtoNome={produto.nome}
                  contexto={rankingSlug}
                  emphasis={idx === 0 ? "primary" : "secondary"}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
