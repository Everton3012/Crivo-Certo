import Link from "next/link"
import { BrandLogo } from "@/components/brand/BrandLogo"
import { CookiePreferencesButton } from "@/components/privacy/CookiePreferencesButton"
import { getCategoriasAtivas, getRankingsDestaqueHome } from "@/lib/catalogo"
import { SITE_NAME, SITE_TAGLINE } from "@/lib/seo/site"

export function SiteFooter() {
  const categorias = getCategoriasAtivas().slice(0, 6)
  const rankings = getRankingsDestaqueHome().slice(0, 5)
  const anoAtual = new Date().getFullYear()

  return (
    <footer className="mt-16 border-t border-[#26323B] bg-[#182026] text-[#D8DEE4]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C85A3A]"
            >
              <BrandLogo variant="mono" tone="dark" />
            </Link>
            <p className="mt-3 text-xs font-semibold tracking-wide text-[#F6A48B]">
              {SITE_TAGLINE}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#BAC4CD]">
              Portal editorial independente de recomendações, rankings e guias
              de compra para o mercado brasileiro. Conteúdo baseado em
              especificações oficiais de fabricantes.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#FAF8F4]">
              Rankings Populares
            </h2>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#BAC4CD]">
              {rankings.map((rank) => (
                <li key={rank.id}>
                  <Link
                    href={`/${rank.categoriaSlug}/${rank.slug}`}
                    className="transition-colors hover:text-white hover:underline underline-offset-2"
                  >
                    {rank.titulo}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#FAF8F4]">
              Categorias
            </h2>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#BAC4CD]">
              {categorias.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/${cat.slug}`}
                    className="transition-colors hover:text-white hover:underline underline-offset-2"
                  >
                    {cat.nome}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/categorias"
                  className="font-semibold text-[#F6A48B] transition-colors hover:text-white hover:underline underline-offset-2"
                >
                  Ver todas as categorias →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#FAF8F4]">
              Institucional e Legal
            </h2>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#BAC4CD]">
              <li>
                <Link
                  href="/sobre"
                  className="transition-colors hover:text-white hover:underline underline-offset-2"
                >
                  Sobre nós
                </Link>
              </li>
              <li>
                <Link
                  href="/contato"
                  className="transition-colors hover:text-white hover:underline underline-offset-2"
                >
                  Contato
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-editorial"
                  className="transition-colors hover:text-white hover:underline underline-offset-2"
                >
                  Política Editorial
                </Link>
              </li>
              <li>
                <Link
                  href="/divulgacao-de-afiliados"
                  className="transition-colors hover:text-white hover:underline underline-offset-2"
                >
                  Divulgação de Afiliados
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-de-privacidade"
                  className="transition-colors hover:text-white hover:underline underline-offset-2"
                >
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-de-cookies"
                  className="transition-colors hover:text-white hover:underline underline-offset-2"
                >
                  Política de Cookies
                </Link>
              </li>
              <li>
                <Link
                  href="/termos-de-uso"
                  className="transition-colors hover:text-white hover:underline underline-offset-2"
                >
                  Termos de Uso
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#BAC4CD] sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-3xl leading-relaxed">
            © {anoAtual} {SITE_NAME}. Links de lojas parceiras (Mercado Livre,
            Shopee e Amazon) podem gerar comissão de afiliado sem custo extra
            para você. Valores e estoques são definidos exclusivamente por cada
            lojista.
          </p>
          <CookiePreferencesButton
            className="h-auto p-0 text-xs font-semibold text-[#F6A48B] hover:text-white"
            label="Preferências de cookies"
          />
        </div>
      </div>
    </footer>
  )
}
