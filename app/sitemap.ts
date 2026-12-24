import type { MetadataRoute } from "next"
import {
  getCategoriasAtivas,
  getComparativosPublicados,
  getGuiasPublicados,
  getRankingsPublicados,
} from "@/lib/catalogo"
import { absoluteUrl, INSTITUTIONAL_PATHS } from "@/lib/seo/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const categorias = getCategoriasAtivas()
  const rankings = getRankingsPublicados()
  const guias = getGuiasPublicados()
  const comparativos = getComparativosPublicados()

  const latestDate =
    rankings
      .map((r) => r.atualizadoEm)
      .sort()
      .at(-1) ?? "2026-12-24"

  return [
    {
      url: absoluteUrl("/"),
      lastModified: latestDate,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/rankings"),
      lastModified: latestDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/categorias"),
      lastModified: latestDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/guias"),
      lastModified: latestDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/comparativos"),
      lastModified: latestDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...categorias.map((cat) => ({
      url: absoluteUrl(`/${cat.slug}`),
      lastModified: latestDate,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...rankings.map((rank) => ({
      url: absoluteUrl(`/${rank.categoriaSlug}/${rank.slug}`),
      lastModified: rank.atualizadoEm,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...guias.map((guia) => ({
      url: absoluteUrl(`/guias/${guia.slug}`),
      lastModified: guia.atualizadoEm,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...comparativos.map((comp) => ({
      url: absoluteUrl(`/comparativos/${comp.slug}`),
      lastModified: comp.atualizadoEm,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...INSTITUTIONAL_PATHS.map((path) => ({
      url: absoluteUrl(path),
      lastModified: latestDate,
      changeFrequency: "yearly" as const,
      priority: 0.4,
    })),
  ]
}
