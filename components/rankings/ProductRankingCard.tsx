import {
  AlertCircle,
  CheckCircle2,
  Info,
  Store,
  ThumbsUp,
} from "lucide-react"
import { AffiliateButton } from "@/components/affiliates/AffiliateButton"
import { PriceReferenceBadge } from "@/components/products/PriceReferenceBadge"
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
    case "moveis-e-colchoes":
      return "Confirme o tamanho exato (Solteiro, Casal, Queen ou King), limite de peso por lado e selo Inmetro."
    case "casa-inteligente":
      return "Verifique se o local exige vedação externa (IP67), sinal Wi-Fi 2,4 GHz e se o microSD é vendido à parte."
    case "escritorio":
      return "Confira medidas do assento em relação à sua altura/mesa, limite de carga e laudo NR-17."
    case "beleza":
      return "Confirme atentamente a voltagem (127V, 220V ou bivolt) e a compatibilidade com sua tomada."
    case "saude-e-bem-estar":
      return "Verifique registro Anvisa/Inmetro, circunferência da braçadeira (ou máscaras) e tipo de alimentação."
    case "moda-esportiva":
      return "Consulte a tabela oficial de medidas em centímetros, composição do tecido e instruções de lavagem."
    case "esporte-e-corrida":
      return "Confira a tabela em cm para tênis (meia folga na ponta) ou o tamanho de quadro indicado para sua altura na bike."
    case "automotivo-e-motos":
      return "Valide compatibilidade com tomada 12V/bicos do veículo e prefira vendedores oficiais."
    case "ferramentas":
      return "Confirme se o kit inclui bateria(s) e carregador bivolt, além da função impacto se for furar alvenaria."
    case "pets-e-cuidados":
      return "Compare medidas internas/capacidade com o porte do seu pet e cheque disponibilidade de filtros refil."
    case "bebes-e-infantil":
      return "Confirme selo Inmetro, grupos de peso atendidos e se seu carro possui ancoragem ISOFIX + Top Tether."
    case "viagem-e-malas":
      return "Verifique medidas externas totais com rodinhas (padrão ANAC 55×35×25 cm) e tipo de cadeado."
    case "hobbies-e-criatividade":
      return "Confirme compatibilidade com seu sistema (Windows/macOS), cabos inclusos e acessórios iniciais."
    case "alimentos-e-sustentaveis":
      return "Prefira lojas oficiais (especialmente em térmicos) e verifique data de validade/torra nos alimentos."
    case "profissional-e-presentes":
      return "Atenção à voltagem (impressoras laser costumam ser 127V) e às conexões (USB, Wi-Fi ou Ethernet)."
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
      className={`scroll-mt-32 overflow-hidden rounded-2xl border bg-card p-5 transition-colors sm:p-6 ${
        isTopPick
          ? "border-primary/70 ring-1 ring-primary/25"
          : "border-border"
      }`}
    >
      {/* Cabeçalho do produto */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`inline-flex items-center justify-center rounded-xl px-3 py-1 font-mono text-sm font-bold tabular-nums ${
              isTopPick
                ? "bg-primary text-primary-foreground"
                : "bg-surface-elevated text-foreground"
            }`}
          >
            #{String(posicao).padStart(2, "0")}
          </span>
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
              isTopPick
                ? "bg-warning-soft text-warning"
                : "bg-accent text-accent-foreground"
            }`}
          >
            {seloPerfil}
          </span>
        </div>
        <span className="font-mono text-[11px] text-muted-foreground">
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

          <div className="rounded-xl border border-border bg-surface-subtle p-3.5 text-xs leading-relaxed text-muted-foreground">
            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-primary">
              Ideal para quem:
            </span>
            <p className="mt-1 text-foreground/90">{produto.idealPara}</p>
          </div>
        </div>

        {/* Coluna de informações, ficha técnica e botões */}
        <div className="flex flex-col justify-between gap-5">
          <div>
            <h3 className="font-heading text-xl font-bold leading-tight tracking-tight text-foreground sm:text-2xl">
              {produto.nome}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              {produto.resumo}
            </p>

            <div className="mt-3.5 rounded-xl border-l-4 border-primary bg-surface-subtle px-4 py-3 text-sm leading-relaxed text-foreground">
              <span className="font-bold text-primary">
                Por que entrou na lista:{" "}
              </span>
              {notaEditorial}
            </div>

            {/* Ficha técnica em grade clara */}
            <dl className="mt-5 grid grid-cols-1 gap-2 rounded-xl border border-border bg-surface-subtle p-3.5 sm:grid-cols-2">
              {produto.especificacoes.map((spec) => (
                <div
                  key={spec.chave}
                  className="rounded-lg border border-border/70 bg-card px-3 py-2"
                >
                  <dt className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-muted-foreground">
                    {spec.chave}
                  </dt>
                  <dd className="mt-0.5 font-mono text-xs font-semibold text-foreground tabular-nums sm:text-sm">
                    {spec.valor}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Pontos positivos e pontos de atenção */}
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-positive-border bg-positive-soft p-4">
                <h4 className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-positive">
                  <ThumbsUp className="size-3.5" aria-hidden="true" />
                  Pontos positivos
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-sm text-foreground/90">
                  {produto.pros.map((pro) => (
                    <li key={pro} className="flex items-start gap-2">
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-positive"
                      />
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-attention-border bg-attention-soft p-4">
                <h4 className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-attention">
                  <AlertCircle className="size-3.5" aria-hidden="true" />
                  Pontos de atenção
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-sm text-foreground/90">
                  {produto.contras.map((contra) => (
                    <li key={contra} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 size-1.5 shrink-0 rounded-full bg-attention"
                      />
                      <span>{contra}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-xl border border-border/80 bg-surface-subtle px-3.5 py-2.5 text-xs leading-relaxed text-muted-foreground">
              <Info
                className="mt-0.5 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <p>
                <strong className="font-bold text-foreground">
                  Antes de comprar:
                </strong>{" "}
                {checklistTip}
              </p>
            </div>
          </div>

          {/* Botões de lojas parceiras */}
          <div className="rounded-2xl border border-border bg-surface-subtle p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-foreground">
                <Store className="size-4 text-primary" aria-hidden="true" />
                Onde conferir preço e estoque ({linksResolvidos.length}{" "}
                {linksResolvidos.length === 1 ? "loja" : "lojas"})
              </span>
              <span className="font-mono text-[11px] text-muted-foreground">
                Valores atualizados diretamente na loja
              </span>
            </div>
            <PriceReferenceBadge produto={produto} variant="card" />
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
