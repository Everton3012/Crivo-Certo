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
    <footer className="mt-20 border-t border-slate-800 bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Marca e propósito em linguagem amigável */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <BrandLogo variant="horizontal" tone="dark" />
            </Link>
            <p className="font-heading mt-4 text-base font-semibold text-white">
              {SITE_TAGLINE}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              Plataforma brasileira de descoberta, comparação e guias de compra.
              Comparamos fichas oficiais para ajudar você a decidir com
              clareza antes de comprar nas lojas parceiras.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href="/explorar"
                className="inline-flex min-h-[38px] items-center rounded-xl bg-[#2563EB] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                Explorar catálogo
              </Link>
              <Link
                href="/departamentos"
                className="inline-flex min-h-[38px] items-center rounded-xl border border-slate-700 bg-slate-800/70 px-3.5 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
              >
                Departamentos
              </Link>
            </div>
          </div>

          {/* Descubra & Rankings */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-sm font-bold text-white">
              Rankings populares
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {rankings.map((rank) => (
                <li key={rank.id}>
                  <Link
                    href={`/${rank.categoriaSlug}/${rank.slug}`}
                    className="transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {rank.titulo}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/rankings"
                  className="text-xs font-semibold text-[#FACC15] transition-colors hover:text-yellow-200"
                >
                  Ver todos os rankings →
                </Link>
              </li>
            </ul>
          </div>

          {/* Categorias e Formatos */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-sm font-bold text-white">
              Categorias
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {categorias.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/${cat.slug}`}
                    className="transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {cat.nome}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/categorias"
                  className="text-xs font-semibold text-[#FACC15] transition-colors hover:text-yellow-200"
                >
                  Todas as categorias →
                </Link>
              </li>
            </ul>
          </div>

          {/* Institucional & LGPD */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-sm font-bold text-white">
              Transparência e institucional
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link
                  href="/sobre"
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Sobre o {SITE_NAME}
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-editorial"
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Como avaliamos (Política Editorial)
                </Link>
              </li>
              <li>
                <Link
                  href="/divulgacao-de-afiliados"
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Divulgação de Afiliados
                </Link>
              </li>
              <li>
                <Link
                  href="/contato"
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Contato
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-de-privacidade"
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-de-cookies"
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Política de Cookies
                </Link>
              </li>
              <li>
                <Link
                  href="/termos-de-uso"
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Termos de Uso
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-3xl leading-relaxed">
            © {anoAtual} {SITE_NAME}. Não vendemos produtos diretamente. Links
            para lojas parceiras (Mercado Livre, Amazon, Magalu e outros
            parceiros autorizados) podem gerar comissão de afiliado sem custo
            extra para você. Preços e estoque são definidos exclusivamente por
            cada loja.
          </p>
          <CookiePreferencesButton
            className="h-auto p-0 text-xs font-semibold text-[#FACC15] hover:text-yellow-200"
            label="Preferências de cookies"
          />
        </div>
      </div>
    </footer>
  )
}
