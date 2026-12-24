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
    <footer className="mt-20 border-t-2 border-[#111111] bg-[#141413] text-[#D6D1C7]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 lg:border-r lg:border-white/15 lg:pr-8">
            <Link
              href="/"
              className="inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A63429]"
            >
              <BrandLogo variant="mono" tone="dark" />
            </Link>
            <p className="font-editorial mt-4 text-lg italic leading-snug text-[#F7F5F0]">
              &ldquo;{SITE_TAGLINE}&rdquo;
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#B5B0A6]">
              Caderno editorial independente de recomendações, comparações
              objetivas e guias práticos para o Brasil. Conteúdo fundamentado em
              especificações oficiais dos fabricantes.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="rubric text-[#F7F5F0]">Rankings em destaque</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B5B0A6]">
              {rankings.map((rank) => (
                <li key={rank.id}>
                  <Link
                    href={`/${rank.categoriaSlug}/${rank.slug}`}
                    className="transition-colors hover:text-[#F7F5F0] hover:underline underline-offset-4"
                  >
                    {rank.titulo}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="rubric text-[#F7F5F0]">Categorias</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B5B0A6]">
              {categorias.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/${cat.slug}`}
                    className="transition-colors hover:text-[#F7F5F0] hover:underline underline-offset-4"
                  >
                    {cat.nome}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/categorias"
                  className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#E6887D] transition-colors hover:text-white"
                >
                  Ver todas →
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="rubric text-[#F7F5F0]">Expediente & Legal</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B5B0A6]">
              <li>
                <Link
                  href="/sobre"
                  className="transition-colors hover:text-[#F7F5F0] hover:underline underline-offset-4"
                >
                  Sobre o {SITE_NAME}
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-editorial"
                  className="transition-colors hover:text-[#F7F5F0] hover:underline underline-offset-4"
                >
                  Política Editorial
                </Link>
              </li>
              <li>
                <Link
                  href="/divulgacao-de-afiliados"
                  className="transition-colors hover:text-[#F7F5F0] hover:underline underline-offset-4"
                >
                  Divulgação de Afiliados
                </Link>
              </li>
              <li>
                <Link
                  href="/contato"
                  className="transition-colors hover:text-[#F7F5F0] hover:underline underline-offset-4"
                >
                  Contato
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-de-privacidade"
                  className="transition-colors hover:text-[#F7F5F0] hover:underline underline-offset-4"
                >
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-de-cookies"
                  className="transition-colors hover:text-[#F7F5F0] hover:underline underline-offset-4"
                >
                  Política de Cookies
                </Link>
              </li>
              <li>
                <Link
                  href="/termos-de-uso"
                  className="transition-colors hover:text-[#F7F5F0] hover:underline underline-offset-4"
                >
                  Termos de Uso
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-[#B5B0A6] sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-3xl leading-relaxed">
            © {anoAtual} {SITE_NAME}. Links para lojas parceiras (Mercado Livre,
            Shopee e Amazon) podem gerar comissão de afiliado sem custo extra
            para você. Valores e disponibilidade são definidos exclusivamente
            por cada lojista.
          </p>
          <CookiePreferencesButton
            className="h-auto p-0 font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#E6887D] hover:text-white"
            label="Preferências de cookies"
          />
        </div>
      </div>
    </footer>
  )
}
