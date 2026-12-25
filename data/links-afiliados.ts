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
    mercadolivre: "https://meli.la/17yWHof",
    shopee: "",
    amazon: "",
  },
  "mondial-afn-50-bi": {
    mercadolivre: "https://meli.la/2LitDts",
    shopee: "",
    amazon: "",
  },
  "philips-walita-ri9252": {
    mercadolivre: "https://meli.la/2MdE4uc",
    shopee: "",
    amazon: "",
  },
  "electrolux-eaf50": {
    mercadolivre: "https://meli.la/1RoSbAp",
    shopee: "",
    amazon: "",
  },
  "oster-ofrt520": {
    mercadolivre: "https://meli.la/2sR3NV9",
    shopee: "",
    amazon: "",
  },
  "arno-afd7": {
    mercadolivre: "https://meli.la/2FtqPBW",
    shopee: "",
    amazon: "",
  },
  "electrolux-eaf90": {
    mercadolivre: "https://meli.la/1UepouM",
    shopee: "",
    amazon: "",
  },
  "oster-ofrt780": {
    mercadolivre: "https://meli.la/1rDizCB",
    shopee: "",
    amazon: "",
  },
  "mondial-afon-12l-bi": {
    mercadolivre: "https://meli.la/1V3LVaZ",
    shopee: "",
    amazon: "",
  },
  "philco-pfr15p": {
    mercadolivre: "https://meli.la/1Az2esm",
    shopee: "",
    amazon: "",
  },

  // ==========================================================================
  // PRIORIDADE 2 — CELULARES 5G (/celulares/melhores-celulares-custo-beneficio)
  // ==========================================================================
  "samsung-galaxy-a55-5g": {
    mercadolivre: "https://meli.la/15md8Mi",
    shopee: "",
    amazon: "",
  },
  "samsung-galaxy-a35-5g": {
    mercadolivre: "https://meli.la/323PrrF",
    shopee: "",
    amazon: "",
  },
  "motorola-moto-g84-5g": {
    mercadolivre: "https://meli.la/2ffaUp6",
    shopee: "",
    amazon: "",
  },
  "motorola-moto-g54-5g": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "xiaomi-redmi-note-13-5g": {
    mercadolivre: "https://meli.la/27my8GY",
    shopee: "",
    amazon: "",
  },

  // ==========================================================================
  // PRIORIDADE 3 — NOTEBOOKS (/informatica/melhores-notebooks-para-estudar)
  // ==========================================================================
  "acer-aspire-5": {
    mercadolivre: "https://meli.la/1ytqW78",
    shopee: "",
    amazon: "",
  },
  "lenovo-ideapad-slim-3": {
    mercadolivre: "https://meli.la/1tqTM1B",
    shopee: "",
    amazon: "",
  },
  "samsung-galaxy-book4": {
    mercadolivre: "https://meli.la/1eaxgSh",
    shopee: "",
    amazon: "",
  },
  "dell-inspiron-15": {
    mercadolivre: "https://meli.la/2wEeFXA",
    shopee: "",
    amazon: "",
  },
  "asus-vivobook-15": {
    mercadolivre: "https://meli.la/2WuK2o2",
    shopee: "",
    amazon: "",
  },

  // ==========================================================================
  // PRIORIDADE 4 — FONES BLUETOOTH (/tecnologia/melhores-fones-bluetooth)
  // ==========================================================================
  "anker-soundcore-q30": {
    mercadolivre: "https://meli.la/26dSqiK",
    shopee: "",
    amazon: "",
  },
  "edifier-w820nb-plus": {
    mercadolivre: "https://meli.la/22LUFq8",
    shopee: "",
    amazon: "",
  },
  "jbl-tune-520bt": {
    mercadolivre: "https://meli.la/2YkwFtY",
    shopee: "",
    amazon: "",
  },
  "samsung-galaxy-buds-fe": {
    mercadolivre: "https://meli.la/2zLivGP",
    shopee: "",
    amazon: "",
  },
  "qcy-t13-enc": {
    mercadolivre: "https://meli.la/16Grfnu",
    shopee: "",
    amazon: "",
  },

  // ==========================================================================
  // PRIORIDADE 5 — ASPIRADORES ROBÔS (/eletrodomesticos/melhores-aspiradores-robo)
  // ==========================================================================
  "xiaomi-robot-vacuum-s20": {
    mercadolivre: "https://meli.la/1fVFWEX",
    shopee: "",
    amazon: "",
  },
  "kabum-smart-700": {
    mercadolivre: "https://meli.la/2mLr4Uz",
    shopee: "",
    amazon: "",
  },
  "wap-robot-w400": {
    mercadolivre: "https://meli.la/19MBENx",
    shopee: "",
    amazon: "",
  },
  "electrolux-erb20": {
    mercadolivre: "https://meli.la/1kHmjKm",
    shopee: "",
    amazon: "",
  },
  "wap-robot-w100": {
    mercadolivre: "https://meli.la/2TuyrK7",
    shopee: "",
    amazon: "",
  },

  // ==========================================================================
  // PRIORIDADE 6 — CAFETEIRAS (/casa-e-cozinha/melhores-cafeteiras)
  // ==========================================================================
  "nespresso-essenza-mini": {
    mercadolivre: "https://meli.la/1uihrHL",
    shopee: "",
    amazon: "",
  },
  "dolce-gusto-genio-s": {
    mercadolivre: "https://meli.la/2V6VMvR",
    shopee: "",
    amazon: "",
  },
  "oster-primalatte": {
    mercadolivre: "https://meli.la/16y4bsk",
    shopee: "",
    amazon: "",
  },
  "electrolux-ecm10": {
    mercadolivre: "https://meli.la/1o6HCMM",
    shopee: "",
    amazon: "",
  },
  "mondial-c-08": {
    mercadolivre: "https://meli.la/2wnaHRD",
    shopee: "",
    amazon: "",
  },

  // ==========================================================================
  // PRIORIDADE 7 — PERIFÉRICOS (Teclados, Mouses FPS, Headsets)
  // ==========================================================================
  "redragon-kumara-k552": {
    mercadolivre: "https://meli.la/2Mw8biL",
    shopee: "",
    amazon: "",
  },
  "husky-blizzard": {
    mercadolivre: "https://meli.la/1dshcNY",
    shopee: "",
    amazon: "",
  },
  "machenike-k500": {
    mercadolivre: "https://meli.la/2in4Pk3",
    shopee: "",
    amazon: "",
  },
  "hyperx-alloy-mkw100": {
    mercadolivre: "https://meli.la/2mFkuQ9",
    shopee: "",
    amazon: "",
  },
  "logitech-g305-lightspeed": {
    mercadolivre: "https://meli.la/1QKXLHq",
    shopee: "",
    amazon: "",
  },
  "razer-cobra": {
    mercadolivre: "https://meli.la/23wM7RE",
    shopee: "",
    amazon: "",
  },
  "logitech-g203-lightsync": {
    mercadolivre: "https://meli.la/2j2Q7wr",
    shopee: "",
    amazon: "",
  },
  "razer-deathadder-essential": {
    mercadolivre: "https://meli.la/2bBMrzW",
    shopee: "",
    amazon: "",
  },
  "havit-h2002d": {
    mercadolivre: "https://meli.la/2Hcqt1g",
    shopee: "",
    amazon: "",
  },
  "hyperx-cloud-stinger-2": {
    mercadolivre: "https://meli.la/1p22tqr",
    shopee: "",
    amazon: "",
  },
  "redragon-zeus-h510": {
    mercadolivre: "https://meli.la/2w1s8uu",
    shopee: "",
    amazon: "",
  },
  "jbl-quantum-100": {
    mercadolivre: "https://meli.la/2oYE1UX",
    shopee: "",
    amazon: "",
  },

  // ==========================================================================
  // EXPANSÃO UNIVERSAL — 15 DEPARTAMENTOS ADICIONAIS (47 modelos reais)
  // Nota: Amazon (tag automática) e Magalu (vitrine automática) já funcionam
  // em todos os modelos abaixo; preencha `mercadolivre` com meli.la ou /sec/.
  // ==========================================================================

  // MÓVEIS E COLCHÕES
  "emma-original-colchao": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "ortobom-physical-spring": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "castor-silver-star-d33": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },

  // CASA INTELIGENTE E SEGURANÇA
  "intelbras-im3-c": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "tp-link-tapo-c200": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "intelbras-im5-sc": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },

  // ESCRITÓRIO E ERGONOMIA
  "elements-astra-pro": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "flexform-uni-pro": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "dt3-moira": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },

  // BELEZA E CUIDADOS PESSOAIS
  "taiff-style-2000w": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "philips-essential-care-bhc010": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "gama-iq-perfetto": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },

  // SAÚDE E BEM-ESTAR
  "omron-hem-7122": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "g-tech-bsp11": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "omron-ne-c801": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },

  // MODA ESPORTIVA E FUNCIONAL
  "insider-tech-t-shirt": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "track-field-thermodry": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "nike-dri-fit-legend": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },

  // ESPORTE, CORRIDA E BICICLETAS
  "olympikus-corre-3": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "asics-gel-nimbus-26": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "olympikus-corre-grafeno-2": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "caloi-vulcan-aro-29": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "oggi-hacker-hds-29": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },

  // AUTOMOTIVO E MOTOS
  "xiaomi-portable-electric-air-compressor-2": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "intelbras-dc-3102": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "vonixx-v-floc-1-5l": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },

  // FERRAMENTAS E CONSTRUÇÃO
  "bosch-gsr-120-li": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "wap-bpfi-12k4": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "dewalt-dcd7781-20v": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },

  // PETS
  "furacao-pet-bebedouro-fonte": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "chalesco-comedouro-duplo-inox": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "furacao-pet-caixa-transporte-n3": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },

  // BEBÊS E INFANTIL
  "burigotto-matrix-evolution-k": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "cosco-unique-2-isofix": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "maxi-cosi-spinel-360": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },

  // VIAGEM E MALAS
  "sestini-360-ultra-light-p": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "samsonite-fiero-2-bordo": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "swiss-move-bordo-abs-p": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },

  // HOBBIES, MÚSICA E CRIATIVIDADE
  "wacom-one-ctl472": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "fifine-ampligame-a8": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "yamaha-c40m-violao": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },

  // ALIMENTOS, CAFÉ E SUSTENTÁVEIS
  "stanley-quencher-1-18l": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "orfeu-classico-graos-1kg": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "termolar-garrafa-magic-pump-1l": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },

  // PROFISSIONAL, COMÉRCIO E PRESENTES
  "kindle-11-geracao-16gb": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "brother-dcp-l2540dw": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
  "elgin-i9-impressora-termica": {
    mercadolivre: "",
    shopee: "",
    amazon: "",
  },
}
