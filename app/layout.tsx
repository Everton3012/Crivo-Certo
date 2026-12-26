import type { Metadata } from "next"
import { DM_Sans, JetBrains_Mono, Space_Grotesk } from "next/font/google"
import { AdSenseScript } from "@/components/ads/AdSenseScript"
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics"
import { SiteFooter } from "@/components/layout/SiteFooter"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { CookieConsentManager } from "@/components/privacy/CookieConsentManager"
import type { SearchIndexItem } from "@/components/search/SearchOverlay"
import {
  getBingSiteVerification,
  getGoogleSiteVerification,
} from "@/lib/analytics/config"
import {
  getAlternativasPublicadas,
  getAnalisesPublicadas,
  getCategoriasAtivas,
  getComparacoesMultiplasPublicadas,
  getComparativosPublicados,
  getGuiasPublicados,
  getRankingPrincipalDoProduto,
  getRankingsPublicados,
  getSelecoesEditoriaisPublicadas,
  getSelecoesNecessidadePublicadas,
  getSelecoesOrcamentoPublicadas,
  getTodosProdutos,
} from "@/lib/catalogo"
import {
  getDepartamentosAtivos,
  getTiposProdutoAtivos,
} from "@/lib/discovery"
import { getSiteUrl, SITE_DESCRIPTION, SITE_NAME } from "@/lib/seo/site"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
})

const dmSans = DM_Sans({
  variable: "--font-sans-ui",
  subsets: ["latin"],
})

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-tech",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
})

const googleVerification = getGoogleSiteVerification()
const bingVerification = getBingSiteVerification()

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("crivo-theme");if(t==="light"){document.documentElement.classList.remove("dark");document.documentElement.style.colorScheme="light";}else{document.documentElement.classList.add("dark");document.documentElement.style.colorScheme="dark";}}catch(e){}})();`

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${SITE_NAME} — Descubra, Compare e Escolha Produtos`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Descubra, Compare e Escolha Produtos`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Descubra, Compare e Escolha Produtos`,
    description: SITE_DESCRIPTION,
  },
  ...(googleVerification || bingVerification
    ? {
        verification: {
          ...(googleVerification ? { google: googleVerification } : {}),
          ...(bingVerification
            ? { other: { "msvalidate.01": bingVerification } }
            : {}),
        },
      }
    : {}),
}

function buildSearchIndex(): SearchIndexItem[] {
  const departamentosAtivos = getDepartamentosAtivos().map((d) => ({
    tipo: "Departamento" as const,
    titulo: d.nome,
    href: `/departamentos/${d.slug}`,
    detalhe: d.descricaoCurta,
  }))
  const tiposAtivos = getTiposProdutoAtivos().map((t) => ({
    tipo: "Tipo de produto" as const,
    titulo: t.nomePlural,
    href: `/explorar?tipo=${t.slug}`,
    detalhe: t.descricao,
  }))
  const rankings = getRankingsPublicados().map((r) => ({
    tipo: "Ranking" as const,
    titulo: r.titulo,
    href: `/${r.categoriaSlug}/${r.slug}`,
    detalhe: `${r.itens.length} modelos comparados`,
  }))
  const categorias = getCategoriasAtivas().map((cat) => ({
    tipo: "Categoria" as const,
    titulo: cat.nome,
    href: `/${cat.slug}`,
    detalhe: cat.descricaoCurta,
  }))
  const comparativos = getComparativosPublicados().map((c) => ({
    tipo: "Comparativo" as const,
    titulo: c.titulo,
    href: `/comparativos/${c.slug}`,
    detalhe: `${c.opcaoANome} vs ${c.opcaoBNome}`,
  }))
  const guias = getGuiasPublicados().map((g) => ({
    tipo: "Guia" as const,
    titulo: g.titulo,
    href: `/guias/${g.slug}`,
    detalhe: `Guia prático · ${g.tempoLeituraMin} min`,
  }))
  const comparacoesMultiplas = getComparacoesMultiplasPublicadas().map((c) => ({
    tipo: "Comparação múltipla" as const,
    titulo: c.titulo,
    href: `/comparar/${c.slug}`,
    detalhe: `${c.produtoIds.length} modelos lado a lado`,
  }))
  const necessidades = getSelecoesNecessidadePublicadas().map((n) => ({
    tipo: "Por necessidade" as const,
    titulo: n.titulo,
    href: `/para/${n.slug}`,
    detalhe: n.cenario,
  }))
  const orcamentos = getSelecoesOrcamentoPublicadas().map((o) => ({
    tipo: "Por orçamento" as const,
    titulo: o.titulo,
    href: `/orcamento/${o.slug}`,
    detalhe: `${o.patamares.length} faixas de escolha`,
  }))
  const alternativas = getAlternativasPublicadas().map((a) => ({
    tipo: "Alternativas" as const,
    titulo: a.titulo,
    href: `/alternativas/${a.slug}`,
    detalhe: `${a.alternativas.length} alternativas reais`,
  }))
  const analises = getAnalisesPublicadas().map((a) => ({
    tipo: "Análise técnica" as const,
    titulo: a.titulo,
    href: `/analises/${a.slug}`,
    detalhe: "Ficha completa verificada",
  }))
  const selecoes = getSelecoesEditoriaisPublicadas().map((s) => ({
    tipo: "Seleção editorial" as const,
    titulo: s.titulo,
    href: `/selecoes/${s.slug}`,
    detalhe: s.sazonalidade,
  }))
  const produtosIndex = getTodosProdutos().map((p) => {
    const ranking = getRankingPrincipalDoProduto(p.id)
    const href = ranking
      ? `/${ranking.categoriaSlug}/${ranking.slug}#produto-${p.id}`
      : `/explorar?q=${encodeURIComponent(p.nome)}`
    return {
      tipo: "Produto" as const,
      titulo: p.nome,
      href,
      detalhe: `${p.marca} · ${p.destaquesCurtos.slice(0, 2).join(" · ")}`,
    }
  })

  return [
    ...rankings,
    ...departamentosAtivos,
    ...categorias,
    ...tiposAtivos,
    ...necessidades,
    ...orcamentos,
    ...comparacoesMultiplas,
    ...comparativos,
    ...alternativas,
    ...selecoes,
    ...guias,
    ...analises,
    ...produtosIndex,
  ]
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const searchItems = buildSearchIndex()

  return (
    <html
      lang="pt-BR"
      className={`dark ${spaceGrotesk.variable} ${dmSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground transition-colors duration-200">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm font-semibold focus:text-primary-foreground focus:shadow-lg"
        >
          Ir para o conteúdo principal
        </a>
        <GoogleAnalytics />
        <AdSenseScript />
        <SiteHeader searchItems={searchItems} />
        <main id="conteudo-principal" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <CookieConsentManager />
      </body>
    </html>
  )
}
