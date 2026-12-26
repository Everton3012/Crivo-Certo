import type { MetadataRoute } from "next"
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
import { getDepartamentosAtivos } from "@/lib/discovery"
import { absoluteUrl, INSTITUTIONAL_PATHS } from "@/lib/seo/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const departamentosAtivos = getDepartamentosAtivos()
  const categorias = getCategoriasAtivas()
  const rankings = getRankingsPublicados()
  const guias = getGuiasPublicados()
  const comparativos = getComparativosPublicados()
  const comparacoesMultiplas = getComparacoesMultiplasPublicadas()
  const necessidades = getSelecoesNecessidadePublicadas()
  const orcamentos = getSelecoesOrcamentoPublicadas()
  const alternativas = getAlternativasPublicadas()
  const analises = getAnalisesPublicadas()
  const selecoes = getSelecoesEditoriaisPublicadas()

  const latestDate =
    [
      ...rankings.map((r) => r.atualizadoEm),
      ...guias.map((g) => g.atualizadoEm),
      ...comparativos.map((c) => c.atualizadoEm),
    ]
      .sort()
      .at(-1) ?? "2026-12-26"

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
      url: absoluteUrl("/departamentos"),
      lastModified: latestDate,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/explorar"),
      lastModified: latestDate,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    ...departamentosAtivos.map((dept) => ({
      url: absoluteUrl(`/departamentos/${dept.slug}`),
      lastModified: latestDate,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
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
    {
      url: absoluteUrl("/comparar"),
      lastModified: latestDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/para"),
      lastModified: latestDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/orcamento"),
      lastModified: latestDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/alternativas"),
      lastModified: latestDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/analises"),
      lastModified: latestDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/selecoes"),
      lastModified: latestDate,
      changeFrequency: "weekly",
      priority: 0.75,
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
    ...comparacoesMultiplas.map((item) => ({
      url: absoluteUrl(`/comparar/${item.slug}`),
      lastModified: item.atualizadoEm,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...necessidades.map((item) => ({
      url: absoluteUrl(`/para/${item.slug}`),
      lastModified: item.atualizadoEm,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...orcamentos.map((item) => ({
      url: absoluteUrl(`/orcamento/${item.slug}`),
      lastModified: item.atualizadoEm,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...alternativas.map((item) => ({
      url: absoluteUrl(`/alternativas/${item.slug}`),
      lastModified: item.atualizadoEm,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...analises.map((item) => ({
      url: absoluteUrl(`/analises/${item.slug}`),
      lastModified: item.atualizadoEm,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...selecoes.map((item) => ({
      url: absoluteUrl(`/selecoes/${item.slug}`),
      lastModified: item.atualizadoEm,
      changeFrequency: "weekly" as const,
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
