import { getLoja } from "@/data/lojas"
import type {
  LojaId,
  OfertaAfiliado,
  ProdutoCatalogo,
} from "@/lib/validators/catalogo"

const AMAZON_TAG_REGEX = /^[a-zA-Z0-9_-]{3,40}$/

export type ValidacaoUrlResultado = {
  valido: boolean
  motivo?: string
}

export function slugifyBusca(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .trim()
    .replace(/\s+/g, "-")
}

function hostPermitido(hostname: string, allowlist: string[]): boolean {
  const hostNormalizado = hostname.toLowerCase()
  return allowlist.some((permitido) => {
    const p = permitido.toLowerCase()
    return hostNormalizado === p || hostNormalizado.endsWith(`.${p}`)
  })
}

export function validarUrlLoja(
  urlBruta: string,
  lojaId: LojaId
): ValidacaoUrlResultado {
  const trimmed = urlBruta.trim()
  if (!trimmed) {
    return { valido: false, motivo: "URL vazia." }
  }

  let parsed: URL
  try {
    parsed = new URL(trimmed)
  } catch {
    return { valido: false, motivo: "Formato de URL inválido." }
  }

  if (parsed.protocol !== "https:") {
    return {
      valido: false,
      motivo: "Apenas links HTTPS são permitidos por segurança.",
    }
  }

  if (parsed.username || parsed.password) {
    return {
      valido: false,
      motivo: "Credenciais embutidas na URL não são permitidas.",
    }
  }

  const loja = getLoja(lojaId)
  if (!hostPermitido(parsed.hostname, loja.dominiosPermitidos)) {
    return {
      valido: false,
      motivo: `Domínio "${parsed.hostname}" não pertence à allowlist da loja ${loja.nome}.`,
    }
  }

  return { valido: true }
}

export function construirUrlBuscaOficial(
  lojaId: LojaId,
  termoBusca: string
): string {
  const termoLimpo = termoBusca.trim().slice(0, 120)

  switch (lojaId) {
    case "mercadolivre": {
      const slug = slugifyBusca(termoLimpo) || "produto"
      return `https://lista.mercadolivre.com.br/${slug}`
    }
    case "shopee":
      return `https://shopee.com.br/search?keyword=${encodeURIComponent(termoLimpo)}`
    case "amazon": {
      const url = new URL("https://www.amazon.com.br/s")
      url.searchParams.set("k", termoLimpo)
      const tag = process.env.NEXT_PUBLIC_AMAZON_AFFILIATE_TAG?.trim()
      if (tag && AMAZON_TAG_REGEX.test(tag)) {
        url.searchParams.set("tag", tag)
      }
      return url.toString()
    }
    case "magalu":
      return `https://www.magazineluiza.com.br/busca/${encodeURIComponent(termoLimpo)}/`
  }
}

export type LinkOfertaResolvido = {
  lojaId: LojaId
  nomeLoja: string
  ctaLabel: string
  corBotao: string
  url: string
  tipoLink: "afiliado_direto" | "busca_oficial"
  rel: "noopener noreferrer nofollow sponsored"
}

export function resolverLinkOferta(
  oferta: OfertaAfiliado,
  produto: Pick<ProdutoCatalogo, "nome">
): LinkOfertaResolvido {
  const loja = getLoja(oferta.lojaId)
  const termo = oferta.termoBusca || produto.nome

  if (
    oferta.statusLink === "afiliado_configurado" &&
    oferta.urlAfiliado &&
    validarUrlLoja(oferta.urlAfiliado, oferta.lojaId).valido
  ) {
    return {
      lojaId: loja.id,
      nomeLoja: loja.nome,
      ctaLabel: loja.ctaLabel,
      corBotao: loja.corBotao,
      url: oferta.urlAfiliado,
      tipoLink: "afiliado_direto",
      rel: "noopener noreferrer nofollow sponsored",
    }
  }

  return {
    lojaId: loja.id,
    nomeLoja: loja.nome,
    ctaLabel: loja.ctaLabel,
    corBotao: loja.corBotao,
    url: construirUrlBuscaOficial(loja.id, termo),
    tipoLink: "busca_oficial",
    rel: "noopener noreferrer nofollow sponsored",
  }
}
