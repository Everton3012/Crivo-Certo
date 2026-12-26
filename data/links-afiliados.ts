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

  // ==========================================================================
  // EXPANSÃO UNIVERSAL V2 — +39 LISTAS / +117 PRODUTOS REAIS (TOTAL: 211)
  // ==========================================================================
  "samsung-crystal-uhd-du7700-50": { mercadolivre: "", shopee: "", amazon: "" },
  "lg-ut8050-4k-50": { mercadolivre: "", shopee: "", amazon: "" },
  "tcl-p755-4k-50": { mercadolivre: "", shopee: "", amazon: "" },
  "jbl-flip-6": { mercadolivre: "", shopee: "", amazon: "" },
  "jbl-go-4": { mercadolivre: "", shopee: "", amazon: "" },
  "anker-soundcore-motion-300": { mercadolivre: "", shopee: "", amazon: "" },
  "samsung-galaxy-tab-s6-lite-2024": { mercadolivre: "", shopee: "", amazon: "" },
  "samsung-galaxy-tab-a9-plus": { mercadolivre: "", shopee: "", amazon: "" },
  "redmi-pad-se-11": { mercadolivre: "", shopee: "", amazon: "" },
  "lg-24ms500-ips-100hz": { mercadolivre: "", shopee: "", amazon: "" },
  "samsung-t350-24-ips": { mercadolivre: "", shopee: "", amazon: "" },
  "dell-se2422h-24": { mercadolivre: "", shopee: "", amazon: "" },
  "xiaomi-smart-band-9": { mercadolivre: "", shopee: "", amazon: "" },
  "amazfit-bip-5": { mercadolivre: "", shopee: "", amazon: "" },
  "samsung-galaxy-fit3": { mercadolivre: "", shopee: "", amazon: "" },
  "electrolux-pcc20": { mercadolivre: "", shopee: "", amazon: "" },
  "mondial-pratic-cook-pe-49": { mercadolivre: "", shopee: "", amazon: "" },
  "philco-digital-ppp01p": { mercadolivre: "", shopee: "", amazon: "" },
  "consul-cpb34as": { mercadolivre: "", shopee: "", amazon: "" },
  "electrolux-pe12b": { mercadolivre: "", shopee: "", amazon: "" },
  "ibbl-fr600-speciale": { mercadolivre: "", shopee: "", amazon: "" },
  "oster-oliq610-1400w": { mercadolivre: "", shopee: "", amazon: "" },
  "mondial-turbo-power-l-99": { mercadolivre: "", shopee: "", amazon: "" },
  "philips-walita-problend-ri2240": { mercadolivre: "", shopee: "", amazon: "" },
  "xbox-wireless-controller-carbon": { mercadolivre: "", shopee: "", amazon: "" },
  "8bitdo-ultimate-2c-wireless": { mercadolivre: "", shopee: "", amazon: "" },
  "dualsense-ps5-branco": { mercadolivre: "", shopee: "", amazon: "" },
  "logitech-c920s-pro-hd": { mercadolivre: "", shopee: "", amazon: "" },
  "logitech-brio-100": { mercadolivre: "", shopee: "", amazon: "" },
  "hyperx-solocast-usb": { mercadolivre: "", shopee: "", amazon: "" },
  "duoflex-nasa-viscoelastico": { mercadolivre: "", shopee: "", amazon: "" },
  "emma-antistress-travesseiro": { mercadolivre: "", shopee: "", amazon: "" },
  "altenburg-suporte-firme": { mercadolivre: "", shopee: "", amazon: "" },
  "arno-ultra-silence-force-40cm": { mercadolivre: "", shopee: "", amazon: "" },
  "mondial-super-power-vsp-40": { mercadolivre: "", shopee: "", amazon: "" },
  "wap-flow-turbo-8-pas": { mercadolivre: "", shopee: "", amazon: "" },
  "intelbras-fr-101": { mercadolivre: "", shopee: "", amazon: "" },
  "intelbras-ifr-1001": { mercadolivre: "", shopee: "", amazon: "" },
  "elsys-esf-de4000b": { mercadolivre: "", shopee: "", amazon: "" },
  "echo-dot-5-geracao": { mercadolivre: "", shopee: "", amazon: "" },
  "positivo-smart-plug-wifi-16a": { mercadolivre: "", shopee: "", amazon: "" },
  "intelbras-ews-410-lampada-smart": { mercadolivre: "", shopee: "", amazon: "" },
  "elg-f80n-suporte-pistao": { mercadolivre: "", shopee: "", amazon: "" },
  "elg-f160n-duplo-pistao": { mercadolivre: "", shopee: "", amazon: "" },
  "reliza-suporte-notebook-aluminio": { mercadolivre: "", shopee: "", amazon: "" },
  "logitech-mk235-combo-sem-fio": { mercadolivre: "", shopee: "", amazon: "" },
  "xiaomi-mi-computer-monitor-light-bar": { mercadolivre: "", shopee: "", amazon: "" },
  "iclamper-energia-5-tomadas": { mercadolivre: "", shopee: "", amazon: "" },
  "mondial-black-rose-es-14": { mercadolivre: "", shopee: "", amazon: "" },
  "taiff-ceramica-chapa-180": { mercadolivre: "", shopee: "", amazon: "" },
  "britania-soft-bec02": { mercadolivre: "", shopee: "", amazon: "" },
  "philips-oneblade-qp2724": { mercadolivre: "", shopee: "", amazon: "" },
  "philips-multigroom-mg3711": { mercadolivre: "", shopee: "", amazon: "" },
  "wahl-home-cut-basic": { mercadolivre: "", shopee: "", amazon: "" },
  "xiaomi-mi-body-composition-scale-2": { mercadolivre: "", shopee: "", amazon: "" },
  "omron-hbf-222t-bioimpedancia": { mercadolivre: "", shopee: "", amazon: "" },
  "relaxmedic-balanca-bioimpedancia": { mercadolivre: "", shopee: "", amazon: "" },
  "g-tech-oximetro-oled-graph": { mercadolivre: "", shopee: "", amazon: "" },
  "g-tech-termometro-infravermelho-fr1dz1": { mercadolivre: "", shopee: "", amazon: "" },
  "wap-pistola-massageadora-wp-mp01": { mercadolivre: "", shopee: "", amazon: "" },
  "casio-vintage-a168wa": { mercadolivre: "", shopee: "", amazon: "" },
  "casio-g-shock-dw-5600e": { mercadolivre: "", shopee: "", amazon: "" },
  "orient-mbss1155a-aco": { mercadolivre: "", shopee: "", amazon: "" },
  "adidas-grand-court-base-2": { mercadolivre: "", shopee: "", amazon: "" },
  "nike-court-vision-low": { mercadolivre: "", shopee: "", amazon: "" },
  "vans-old-skool-classico": { mercadolivre: "", shopee: "", amazon: "" },
  "acte-sports-kit-faixas-elasticas": { mercadolivre: "", shopee: "", amazon: "" },
  "vollo-corda-pular-rolamento": { mercadolivre: "", shopee: "", amazon: "" },
  "acte-sports-tapete-yoga-tpe": { mercadolivre: "", shopee: "", amazon: "" },
  "wap-car-12v2-aspirador": { mercadolivre: "", shopee: "", amazon: "" },
  "vonixx-blend-ceramic-spray": { mercadolivre: "", shopee: "", amazon: "" },
  "vonixx-sintra-fast-500ml": { mercadolivre: "", shopee: "", amazon: "" },
  "ls2-ff358-capacete-fechado": { mercadolivre: "", shopee: "", amazon: "" },
  "pro-tork-r8-capacete": { mercadolivre: "", shopee: "", amazon: "" },
  "baseus-suporte-celular-carro-gravidade": { mercadolivre: "", shopee: "", amazon: "" },
  "wap-atacama-smart-2200": { mercadolivre: "", shopee: "", amazon: "" },
  "karcher-k2-plus-turbo": { mercadolivre: "", shopee: "", amazon: "" },
  "electrolux-ews30-powerwash": { mercadolivre: "", shopee: "", amazon: "" },
  "bosch-glm-40-trena-laser": { mercadolivre: "", shopee: "", amazon: "" },
  "tramontina-maleta-ferramentas-110-pecas": { mercadolivre: "", shopee: "", amazon: "" },
  "vonder-jogo-chaves-catraca-46-pecas": { mercadolivre: "", shopee: "", amazon: "" },
  "super-secao-tapete-higienico-30un": { mercadolivre: "", shopee: "", amazon: "" },
  "pipicat-classic-areia-12kg": { mercadolivre: "", shopee: "", amazon: "" },
  "chalesco-rasqueadeira-autolimpante": { mercadolivre: "", shopee: "", amazon: "" },
  "zeedog-peitoral-mesh-plus": { mercadolivre: "", shopee: "", amazon: "" },
  "pickorruchos-cama-impermeavel-g": { mercadolivre: "", shopee: "", amazon: "" },
  "furacao-pet-arranhador-rampa-gatos": { mercadolivre: "", shopee: "", amazon: "" },
  "galzerano-olympus-carrinho": { mercadolivre: "", shopee: "", amazon: "" },
  "cosco-reverse-carrinho-berco": { mercadolivre: "", shopee: "", amazon: "" },
  "burigotto-up-carrinho-compacto": { mercadolivre: "", shopee: "", amazon: "" },
  "motorola-vm481-baba-eletronica": { mercadolivre: "", shopee: "", amazon: "" },
  "philips-avent-mamadeira-petala-3": { mercadolivre: "", shopee: "", amazon: "" },
  "fisher-price-tapete-atividades-piano": { mercadolivre: "", shopee: "", amazon: "" },
  "dell-essential-backpack-15": { mercadolivre: "", shopee: "", amazon: "" },
  "samsonite-ikonn-mochila-notebook": { mercadolivre: "", shopee: "", amazon: "" },
  "swissport-mochila-executiva-impermeavel": { mercadolivre: "", shopee: "", amazon: "" },
  "anker-powercore-10000-powerbank": { mercadolivre: "", shopee: "", amazon: "" },
  "baseus-carregador-gan-65w": { mercadolivre: "", shopee: "", amazon: "" },
  "jacki-design-kit-organizador-mala-6p": { mercadolivre: "", shopee: "", amazon: "" },
  "casio-ct-s100-teclado-61": { mercadolivre: "", shopee: "", amazon: "" },
  "tagima-memphis-ac39-violao": { mercadolivre: "", shopee: "", amazon: "" },
  "fender-afinador-clipe-ft-1": { mercadolivre: "", shopee: "", amazon: "" },
  "boya-by-m1-lapela": { mercadolivre: "", shopee: "", amazon: "" },
  "ulanzi-vl49-led-rgb-portatil": { mercadolivre: "", shopee: "", amazon: "" },
  "sandisk-extreme-pro-128gb-sdxc": { mercadolivre: "", shopee: "", amazon: "" },
  "hamilton-beach-moedor-cafe-80335": { mercadolivre: "", shopee: "", amazon: "" },
  "hario-v60-02-coador-acrilico": { mercadolivre: "", shopee: "", amazon: "" },
  "bialetti-moka-express-3-xicaras": { mercadolivre: "", shopee: "", amazon: "" },
  "stanley-classic-bottle-950ml": { mercadolivre: "", shopee: "", amazon: "" },
  "kouda-garrafa-termica-660ml": { mercadolivre: "", shopee: "", amazon: "" },
  "electrolux-potes-hermeticos-vidro-kit": { mercadolivre: "", shopee: "", amazon: "" },
  "intelbras-attive-600va-nobreak": { mercadolivre: "", shopee: "", amazon: "" },
  "apc-bz600-br-nobreak": { mercadolivre: "", shopee: "", amazon: "" },
  "iclamper-energia-8-tomadas": { mercadolivre: "", shopee: "", amazon: "" },
  "kindle-paperwhite-16gb": { mercadolivre: "", shopee: "", amazon: "" },
  "echo-pop-smart-speaker": { mercadolivre: "", shopee: "", amazon: "" },
  "jbl-clip-5-portatil": { mercadolivre: "", shopee: "", amazon: "" },
}
