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
    <footer className="mt-20 border-t border-border bg-surface-subtle text-muted-foreground">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Marca e propósito editorial */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <BrandLogo variant="primary" />
            </Link>
            <p className="font-heading mt-4 text-base font-semibold text-foreground">
              {SITE_TAGLINE}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
              Plataforma brasileira de descoberta, comparação e guias de compra.
              Comparamos fichas oficiais para ajudar você a decidir com clareza
              antes de comprar nas lojas parceiras.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link
                href="/explorar"
                className="inline-flex min-h-[40px] items-center rounded-xl bg-primary px-4 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary-hover"
              >
                Explorar catálogo
              </Link>
              <Link
                href="/departamentos"
                className="inline-flex min-h-[40px] items-center rounded-xl border border-border bg-card px-4 text-xs font-semibold text-foreground transition-colors hover:border-primary/60 hover:bg-surface-elevated"
              >
                Departamentos
              </Link>
            </div>
          </div>

          {/* Descubra & Rankings */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Rankings populares
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {rankings.map((rank) => (
                <li key={rank.id}>
                  <Link
                    href={`/${rank.categoriaSlug}/${rank.slug}`}
                    className="transition-colors hover:text-foreground hover:underline underline-offset-4"
                  >
                    {rank.titulo}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/rankings"
                  className="text-xs font-semibold text-primary transition-colors hover:underline underline-offset-4"
                >
                  Ver todos os rankings →
                </Link>
              </li>
            </ul>
          </div>

          {/* Categorias */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Categorias
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {categorias.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/${cat.slug}`}
                    className="transition-colors hover:text-foreground hover:underline underline-offset-4"
                  >
                    {cat.nome}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/categorias"
                  className="text-xs font-semibold text-primary transition-colors hover:underline underline-offset-4"
                >
                  Todas as categorias →
                </Link>
              </li>
            </ul>
          </div>

          {/* Institucional & LGPD */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Transparência e institucional
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/sobre"
                  className="transition-colors hover:text-foreground hover:underline underline-offset-4"
                >
                  Sobre o {SITE_NAME}
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-editorial"
                  className="transition-colors hover:text-foreground hover:underline underline-offset-4"
                >
                  Como avaliamos (Política Editorial)
                </Link>
              </li>
              <li>
                <Link
                  href="/divulgacao-de-afiliados"
                  className="transition-colors hover:text-foreground hover:underline underline-offset-4"
                >
                  Divulgação de Afiliados
                </Link>
              </li>
              <li>
                <Link
                  href="/contato"
                  className="transition-colors hover:text-foreground hover:underline underline-offset-4"
                >
                  Contato
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-de-privacidade"
                  className="transition-colors hover:text-foreground hover:underline underline-offset-4"
                >
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-de-cookies"
                  className="transition-colors hover:text-foreground hover:underline underline-offset-4"
                >
                  Política de Cookies
                </Link>
              </li>
              <li>
                <Link
                  href="/termos-de-uso"
                  className="transition-colors hover:text-foreground hover:underline underline-offset-4"
                >
                  Termos de Uso
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-3xl leading-relaxed">
            © {anoAtual} {SITE_NAME}. Não vendemos produtos diretamente. Links
            para lojas parceiras (Mercado Livre, Amazon, Magalu e outros
            parceiros autorizados) podem gerar comissão de afiliado sem custo
            extra para você. Preços e estoque são definidos exclusivamente por
            cada loja.
          </p>
          <CookiePreferencesButton
            className="h-auto p-0 text-xs font-semibold text-primary hover:underline underline-offset-4"
            label="Preferências de cookies"
          />
        </div>
      </div>
    </footer>
  )
}
