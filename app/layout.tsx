import type { Metadata } from "next"
import {
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  Newsreader,
} from "next/font/google"
import { AdSenseScript } from "@/components/ads/AdSenseScript"
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics"
import { SiteFooter } from "@/components/layout/SiteFooter"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { CookieConsentManager } from "@/components/privacy/CookieConsentManager"
import type { SearchIndexItem } from "@/components/search/SearchOverlay"
import { getGoogleSiteVerification } from "@/lib/analytics/config"
import {
  getAlternativasPublicadas,
  getAnalisesPublicadas,
  getCategoriasAtivas,
  getComparacoesMultiplasPublicadas,
  getComparativosPublicados,
  getGuiasPublicados,
  getRankingsPublicados,
  getSelecoesEditoriaisPublicadas,
  getSelecoesNecessidadePublicadas,
  getSelecoesOrcamentoPublicadas,
} from "@/lib/catalogo"
import { getSiteUrl, SITE_DESCRIPTION, SITE_NAME } from "@/lib/seo/site"
import "./globals.css"

const newsreader = Newsreader({
  variable: "--font-editorial",
  subsets: ["latin"],
  style: ["normal", "italic"],
})

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-sans-ui",
  subsets: ["latin"],
})

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono-tech",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
})

const googleVerification = getGoogleSiteVerification()

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${SITE_NAME} — Rankings, Comparativos e Guias de Compra`,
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
    title: `${SITE_NAME} — Rankings, Comparativos e Guias de Compra`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Rankings, Comparativos e Guias de Compra`,
    description: SITE_DESCRIPTION,
  },
  ...(googleVerification
    ? {
        verification: {
          google: googleVerification,
        },
      }
    : {}),
}

function buildSearchIndex(): SearchIndexItem[] {
  const rankings = getRankingsPublicados().map((r) => ({
    tipo: "Ranking" as const,
    titulo: r.titulo,
    href: `/${r.categoriaSlug}/${r.slug}`,
    detalhe: `${r.itens.length} modelos comparados`,
  }))
  const comparativos = getComparativosPublicados().map((c) => ({
    tipo: "Comparativo" as const,
    titulo: c.titulo,
    href: `/comparativos/${c.slug}`,
    detalhe: `${c.opcaoANome} × ${c.opcaoBNome}`,
  }))
  const guias = getGuiasPublicados().map((g) => ({
    tipo: "Guia" as const,
    titulo: g.titulo,
    href: `/guias/${g.slug}`,
    detalhe: `Guia prático · ${g.tempoLeituraMin} min`,
  }))
  const categorias = getCategoriasAtivas().map((cat) => ({
    tipo: "Categoria" as const,
    titulo: cat.nome,
    href: `/${cat.slug}`,
    detalhe: cat.descricaoCurta,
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
    detalhe: `${o.patamares.length} patamares técnicos`,
  }))
  const alternativas = getAlternativasPublicadas().map((a) => ({
    tipo: "Alternativas" as const,
    titulo: a.titulo,
    href: `/alternativas/${a.slug}`,
    detalhe: `${a.alternativas.length} substitutos analisados`,
  }))
  const analises = getAnalisesPublicadas().map((a) => ({
    tipo: "Análise técnica" as const,
    titulo: a.titulo,
    href: `/analises/${a.slug}`,
    detalhe: "Ficha editorial oficial",
  }))
  const selecoes = getSelecoesEditoriaisPublicadas().map((s) => ({
    tipo: "Seleção editorial" as const,
    titulo: s.titulo,
    href: `/selecoes/${s.slug}`,
    detalhe: s.sazonalidade,
  }))
  return [
    ...rankings,
    ...comparacoesMultiplas,
    ...necessidades,
    ...orcamentos,
    ...alternativas,
    ...analises,
    ...selecoes,
    ...comparativos,
    ...guias,
    ...categorias,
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
      className={`${newsreader.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:border focus:border-[#F7F5F0] focus:bg-[#111111] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[#F7F5F0]"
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
