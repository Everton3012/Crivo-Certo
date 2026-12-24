import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME } from "@/lib/seo/site"
import type { FaqItem, ProdutoCatalogo, Ranking } from "@/lib/validators/catalogo"

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}

export function buildOrganizationJsonLd(
  env: Record<string, string | undefined> = process.env
) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: absoluteUrl("/", env),
    description: SITE_DESCRIPTION,
  }
}

export function buildWebSiteJsonLd(
  env: Record<string, string | undefined> = process.env
) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: absoluteUrl("/", env),
    inLanguage: "pt-BR",
    description: SITE_DESCRIPTION,
    potentialAction: {
      "@type": "SearchAction",
      target: `${absoluteUrl("/buscar", env)}?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  }
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
  env: Record<string, string | undefined> = process.env
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path, env),
    })),
  }
}

export function buildArticleJsonLd(
  params: {
    headline: string
    description: string
    path: string
    datePublished: string
    dateModified: string
  },
  env: Record<string, string | undefined> = process.env
) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: params.headline,
    description: params.description,
    inLanguage: "pt-BR",
    mainEntityOfPage: absoluteUrl(params.path, env),
    datePublished: params.datePublished,
    dateModified: params.dateModified,
    author: {
      "@type": "Organization",
      name: `Equipe Editorial ${SITE_NAME}`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: absoluteUrl("/", env),
    },
  }
}

export function buildRankingItemListJsonLd(
  ranking: Pick<Ranking, "titulo" | "categoriaSlug" | "slug">,
  itens: Array<{ posicao: number; produto: ProdutoCatalogo }>,
  env: Record<string, string | undefined> = process.env
) {
  const pageUrl = absoluteUrl(
    `/${ranking.categoriaSlug}/${ranking.slug}`,
    env
  )

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: ranking.titulo,
    url: pageUrl,
    numberOfItems: itens.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: itens.map((entry) => ({
      "@type": "ListItem",
      position: entry.posicao,
      url: `${pageUrl}#produto-${entry.produto.id}`,
      item: {
        "@type": "Product",
        name: entry.produto.nome,
        brand: {
          "@type": "Brand",
          name: entry.produto.marca,
        },
        model: entry.produto.modelo,
        description: entry.produto.resumo,
      },
    })),
  }
}

export function buildFaqJsonLd(faq: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.pergunta,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.resposta,
      },
    })),
  }
}

export function buildProductsItemListJsonLd(
  params: {
    name: string
    path: string
    produtos: ProdutoCatalogo[]
  },
  env: Record<string, string | undefined> = process.env
) {
  const pageUrl = absoluteUrl(params.path, env)

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: params.name,
    url: pageUrl,
    numberOfItems: params.produtos.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: params.produtos.map((produto, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      url: `${pageUrl}#produto-${produto.id}`,
      item: {
        "@type": "Product",
        name: produto.nome,
        brand: {
          "@type": "Brand",
          name: produto.marca,
        },
        model: produto.modelo,
        description: produto.resumo,
      },
    })),
  }
}

/**
 * Product JSON-LD estritamente técnico para Análises Individuais:
 * inclui marca, modelo e descrição verificável, sem offers.price, review ou aggregateRating inventados.
 */
export function buildProductAnalysisJsonLd(
  produto: ProdutoCatalogo,
  path: string,
  env: Record<string, string | undefined> = process.env
) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: produto.nome,
    brand: {
      "@type": "Brand",
      name: produto.marca,
    },
    model: produto.modelo,
    description: produto.resumo,
    url: absoluteUrl(path, env),
  }
}
