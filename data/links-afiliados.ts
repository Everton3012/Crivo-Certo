import type { LojaId } from "@/lib/validators/catalogo"

/**
 * ============================================================================
 * MAPA CENTRAL DE LINKS DE AFILIADOS — CRIVO CERTO
 * ============================================================================
 *
 * COMO USAR (passo a passo completo em AFFILIATE_LINK_MAP.md):
 * 1. Gere o link oficial da loja no seu painel de afiliado:
 *    - Mercado Livre: https://www.mercadolivre.com.br/afiliados (gera meli.la ou /sec/)
 *    - Shopee Brasil: https://affiliate.shopee.com.br (gera s.shopee.com.br ou shope.ee)
 *    - Amazon Brasil: https://associados.amazon.com.br / SiteStripe (gera amzn.to ou ?tag=...)
 * 2. Cole o link HTTPS entre as aspas da loja correspondente abaixo.
 * 3. Deixe "" (vazio) onde ainda não tiver link — o site manterá automaticamente
 *    o botão transparente de busca oficial na loja, sem quebrar nada.
 * 4. Rode `npm test` para validar que todos os links respeitam HTTPS e a allowlist
 *    de domínios da loja correta (evita colar link da Shopee no campo do Mercado Livre).
 *
 * ATENÇÃO:
 * - Nunca remova parâmetros de rastreamento do link gerado pela loja.
 * - Nunca invente links curtos nem use encurtadores genéricos (bit.ly etc.).
 */
export type MapaLinksAfiliados = Partial<
  Record<string, Partial<Record<LojaId, string>>>
>

export const linksAfiliados: MapaLinksAfiliados = {
  // ==========================================================================
  // PRIORIDADE 1 — TOP 10 AIR FRYERS (/casa-e-cozinha/melhores-air-fryers)
  // ==========================================================================
  "mondial-afn-40-bi": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "mondial-afn-50-bi": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "philips-walita-ri9252": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "electrolux-eaf50": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "oster-ofrt520": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "arno-afd7": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "electrolux-eaf90": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "oster-ofrt780": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "mondial-afon-12l-bi": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "philco-pfr15p": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },

  // ==========================================================================
  // PRIORIDADE 2 — CELULARES 5G (/celulares/melhores-celulares-custo-beneficio)
  // ==========================================================================
  "samsung-galaxy-a55-5g": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "samsung-galaxy-a35-5g": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "motorola-moto-g84-5g": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "motorola-moto-g54-5g": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "xiaomi-redmi-note-13-5g": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },

  // ==========================================================================
  // PRIORIDADE 3 — NOTEBOOKS (/informatica/melhores-notebooks-para-estudar)
  // ==========================================================================
  "acer-aspire-5": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "lenovo-ideapad-slim-3": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "samsung-galaxy-book4": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "dell-inspiron-15": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "asus-vivobook-15": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },

  // ==========================================================================
  // PRIORIDADE 4 — FONES BLUETOOTH (/tecnologia/melhores-fones-bluetooth)
  // ==========================================================================
  "anker-soundcore-q30": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "edifier-w820nb-plus": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "jbl-tune-520bt": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "samsung-galaxy-buds-fe": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "qcy-t13-enc": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },

  // ==========================================================================
  // PRIORIDADE 5 — ASPIRADORES ROBÔS (/eletrodomesticos/melhores-aspiradores-robo)
  // ==========================================================================
  "xiaomi-robot-vacuum-s20": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "kabum-smart-700": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "wap-robot-w400": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "electrolux-erb20": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "wap-robot-w100": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },

  // ==========================================================================
  // PRIORIDADE 6 — CAFETEIRAS (/casa-e-cozinha/melhores-cafeteiras)
  // ==========================================================================
  "nespresso-essenza-mini": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "dolce-gusto-genio-s": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "oster-primalatte": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "electrolux-ecm10": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "mondial-c-08": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },

  // ==========================================================================
  // PRIORIDADE 7 — PERIFÉRICOS (Teclados, Mouses FPS, Headsets)
  // ==========================================================================
  "redragon-kumara-k552": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "husky-blizzard": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "machenike-k500": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "hyperx-alloy-mkw100": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "logitech-g305-lightspeed": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "razer-cobra": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "logitech-g203-lightsync": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "razer-deathadder-essential": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "havit-h2002d": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "hyperx-cloud-stinger-2": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "redragon-zeus-h510": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "jbl-quantum-100": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
}
