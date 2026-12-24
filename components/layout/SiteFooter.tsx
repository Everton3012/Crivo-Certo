import Link from "next/link"
import { CookiePreferencesButton } from "@/components/privacy/CookiePreferencesButton"
import { getCategoriasAtivas, getRankingsDestaqueHome } from "@/lib/catalogo"

export function SiteFooter() {
  const categorias = getCategoriasAtivas().slice(0, 6)
  const rankings = getRankingsDestaqueHome().slice(0, 5)
  const anoAtual = new Date().getFullYear()

  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-slate-900"
            >
              <span className="flex size-8 items-center justify-center rounded-lg bg-teal-700 text-xs font-extrabold text-white">
                AM
              </span>
              <span className="text-base font-bold tracking-tight">
                Afiliados ML
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Portal editorial independente de recomendações, rankings e guias
              de compra para o mercado brasileiro. Conteúdo baseado em
              especificações oficiais de fabricantes.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Rankings Populares
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {rankings.map((rank) => (
                <li key={rank.id}>
                  <Link
                    href={`/${rank.categoriaSlug}/${rank.slug}`}
                    className="hover:text-teal-800 hover:underline underline-offset-2"
                  >
                    {rank.titulo}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-900">Categorias</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {categorias.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/${cat.slug}`}
                    className="hover:text-teal-800 hover:underline underline-offset-2"
                  >
                    {cat.nome}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/categorias"
                  className="font-medium text-teal-800 hover:underline underline-offset-2"
                >
                  Ver todas as categorias
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Institucional e Legal
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/sobre" className="hover:text-teal-800 hover:underline underline-offset-2">
                  Sobre nós
                </Link>
              </li>
              <li>
                <Link href="/contato" className="hover:text-teal-800 hover:underline underline-offset-2">
                  Contato
                </Link>
              </li>
              <li>
                <Link href="/politica-editorial" className="hover:text-teal-800 hover:underline underline-offset-2">
                  Política Editorial
                </Link>
              </li>
              <li>
                <Link href="/divulgacao-de-afiliados" className="hover:text-teal-800 hover:underline underline-offset-2">
                  Divulgação de Afiliados
                </Link>
              </li>
              <li>
                <Link href="/politica-de-privacidade" className="hover:text-teal-800 hover:underline underline-offset-2">
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link href="/politica-de-cookies" className="hover:text-teal-800 hover:underline underline-offset-2">
                  Política de Cookies
                </Link>
              </li>
              <li>
                <Link href="/termos-de-uso" className="hover:text-teal-800 hover:underline underline-offset-2">
                  Termos de Uso
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {anoAtual} Afiliados ML. Links de lojas parceiras (Mercado Livre,
            Shopee e Amazon) podem gerar comissão de afiliado sem custo extra
            para você. Valores e estoques são definidos exclusivamente por cada
            lojista.
          </p>
          <CookiePreferencesButton
            className="h-auto p-0 text-xs font-medium text-teal-800"
            label="Preferências de cookies"
          />
        </div>
      </div>
    </footer>
  )
}
