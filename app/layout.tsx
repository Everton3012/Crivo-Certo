import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { AdSenseScript } from "@/components/ads/AdSenseScript"
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics"
import { SiteFooter } from "@/components/layout/SiteFooter"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { CookieConsentManager } from "@/components/privacy/CookieConsentManager"
import { getGoogleSiteVerification } from "@/lib/analytics/config"
import { getSiteUrl, SITE_DESCRIPTION, SITE_NAME } from "@/lib/seo/site"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-teal-800 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Ir para o conteúdo principal
        </a>
        <GoogleAnalytics />
        <AdSenseScript />
        <SiteHeader />
        <main id="conteudo-principal" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <CookieConsentManager />
      </body>
    </html>
  )
}
