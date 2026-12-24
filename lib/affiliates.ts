import { getLoja } from "@/data/lojas"
import {
  getProvider,
} from "@/lib/affiliates/providers/registry"
import { slugifyStoreQuery } from "@/lib/affiliates/providers/types"
import type {
  LojaId,
  OfertaAfiliado,
  ProdutoCatalogo,
} from "@/lib/validators/catalogo"

export type ValidacaoUrlResultado = {
  valido: boolean
  motivo?: string
}

export function slugifyBusca(texto: string): string {
  return slugifyStoreQuery(texto)
}

export function validarUrlLoja(
  urlBruta: string,
  lojaId: LojaId
): ValidacaoUrlResultado {
  return getProvider(lojaId).validateAffiliateUrl(urlBruta)
}

export function construirUrlBuscaOficial(
  lojaId: LojaId,
  termoBusca: string
): string {
  return getProvider(lojaId).buildOfficialSearchUrl(termoBusca)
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
