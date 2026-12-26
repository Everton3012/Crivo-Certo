import type { TipoProduto } from "@/lib/validators/taxonomia"

/**
 * 26 novos TipoProduto ativos da Expansão Universal v2 (total: 51 tipos ativos).
 * Cada tipo traz sua escala contextual própria e atributos técnicos reais
 * para filtros dinâmicos e comparações estritamente compatíveis no /explorar.
 */
export const tiposProdutoExpansao: TipoProduto[] = [
  // 1. SMART TV 4K
  {
    slug: "smart-tv",
    nome: "Smart TV 4K",
    nomePlural: "Smart TVs 4K",
    departamentoSlug: "tecnologia-e-eletronicos",
    categoriaSlug: "tecnologia",
    descricao:
      "Televisores 4K UHD avaliados por sistema operacional, painel, HDR e conexões HDMI.",
    status: "ativo",
    escalaNiveis: [
      { slug: "entrada_4k", rotulo: "4K Essencial", descricao: "Painel LED 4K 60 Hz com apps populares integrados.", ordem: 1, criterioVerificavel: "Resolução 4K UHD 60 Hz com Wi-Fi e sistema smart oficial." },
      { slug: "intermediario", rotulo: "4K Recursos Extras", descricao: "Google TV/Tizen/webOS atualizado, HDR10+ ou Dolby Vision.", ordem: 2, criterioVerificavel: "Suporte a Dolby Vision/HDR10+, assistente de voz e 3+ HDMI." },
    ],
    atributosDefinidos: [
      { codigo: "tamanho_pol", rotulo: "Tela (pol)", tipo: "numero", unidade: "pol", filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "sistema_tv", rotulo: "Sistema Smart", tipo: "enum", opcoesPermitidas: ["Tizen", "webOS", "Google TV"], filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "taxa_hz", rotulo: "Taxa nativa (Hz)", tipo: "numero", unidade: "Hz", filtravel: false, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Sistema operacional e suporte a aplicativos no Brasil",
      "Recursos HDR, áudio e número de portas HDMI",
      "Tamanho adequado à distância do sofá",
    ],
  },

  // 2. CAIXA DE SOM BLUETOOTH
  {
    slug: "caixa-som-bluetooth",
    nome: "Caixa de Som Bluetooth",
    nomePlural: "Caixas de Som Bluetooth",
    departamentoSlug: "tecnologia-e-eletronicos",
    categoriaSlug: "tecnologia",
    descricao:
      "Caixas portáteis avaliadas por potência RMS, proteção contra água IP67 e autonomia de bateria.",
    status: "ativo",
    escalaNiveis: [
      { slug: "ultracompacta", rotulo: "Ultracompacta (Bolso/Mochila)", descricao: "Leve para viagens e ambientes pequenos com IP67.", ordem: 1, criterioVerificavel: "Peso abaixo de 250 g e proteção IP67." },
      { slug: "intermediario", rotulo: "Portátil Equilibrada", descricao: "Mais corpo sonoro (20–30 W RMS), IP67/IPX7 e 12h+ de bateria.", ordem: 2, criterioVerificavel: "Potência ≥ 20 W RMS, resistência à água e autonomia ≥ 12 h." },
    ],
    atributosDefinidos: [
      { codigo: "potencia_rms_w", rotulo: "Potência RMS (W)", tipo: "numero", unidade: "W", filtravel: false, comparavel: true, ordemComparacao: 1 },
      { codigo: "protecao_agua", rotulo: "Proteção água", tipo: "enum", opcoesPermitidas: ["IP67", "IPX7"], filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "autonomia_h", rotulo: "Autonomia até (h)", tipo: "numero", unidade: "h", filtravel: false, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Potência RMS real e portabilidade",
      "Resistência à água e poeira (IP67/IPX7)",
      "Autonomia contínua e recarga USB-C",
    ],
  },

  // 3. TABLET
  {
    slug: "tablet",
    nome: "Tablet",
    nomePlural: "Tablets",
    departamentoSlug: "tecnologia-e-eletronicos",
    categoriaSlug: "informatica",
    descricao:
      "Tablets para leitura, faculdade e entretenimento avaliados por tela, caneta inclusa e memória.",
    status: "ativo",
    escalaNiveis: [
      { slug: "entrada", rotulo: "Estudo & Mídia (11\")", descricao: "Telas amplas de 90 Hz e som estéreo para PDFs e aulas.", ordem: 1, criterioVerificavel: "Tela 11\" Full HD+ 90 Hz e bateria ≥ 7.000 mAh." },
      { slug: "intermediario", rotulo: "Anotações com Caneta", descricao: "Acompanha caneta stylus na caixa para escrever em PDFs.", ordem: 2, criterioVerificavel: "Caneta S Pen inclusa de fábrica e modo produtividade." },
    ],
    atributosDefinidos: [
      { codigo: "tela_pol", rotulo: "Tela (pol)", tipo: "numero", unidade: "pol", filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "caneta_inclusa", rotulo: "Caneta inclusa na caixa", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "taxa_hz", rotulo: "Taxa da tela (Hz)", tipo: "numero", unidade: "Hz", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Presença de caneta nativa para anotações à mão",
      "Tamanho e fluidez da tela para leitura prolongada",
      "Expansão microSD e atualizações de sistema",
    ],
  },

  // 4. MONITOR
  {
    slug: "monitor",
    nome: "Monitor",
    nomePlural: "Monitores",
    departamentoSlug: "tecnologia-e-eletronicos",
    categoriaSlug: "informatica",
    descricao:
      "Monitores de 24 polegadas Full HD avaliados por tipo de painel (IPS/VA), taxa em Hz e furação VESA.",
    status: "ativo",
    escalaNiveis: [
      { slug: "essencial", rotulo: "Produtividade 75 Hz", descricao: "Full HD 24\" com suporte VESA para trabalho e estudos.", ordem: 1, criterioVerificavel: "24\" Full HD 75 Hz com furação VESA." },
      { slug: "intermediario", rotulo: "Fluido 100 Hz IPS", descricao: "Painel IPS com 100 Hz para rolagem mais suave e ângulos amplos.", ordem: 2, criterioVerificavel: "Painel IPS 100 Hz com 2x HDMI ou modo leitura." },
    ],
    atributosDefinidos: [
      { codigo: "painel_tipo", rotulo: "Tipo de painel", tipo: "enum", opcoesPermitidas: ["IPS", "VA"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "taxa_hz", rotulo: "Taxa de atualização (Hz)", tipo: "numero", unidade: "Hz", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "suporte_vesa", rotulo: "Furação VESA", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Fidelidade de cores e ângulo de visão (IPS vs. VA)",
      "Fluidez de 75 Hz vs. 100 Hz",
      "Compatibilidade com braços articulados VESA",
    ],
  },

  // 5. SMARTWATCH / SMARTBAND
  {
    slug: "smartwatch",
    nome: "Smartwatch / Smartband",
    nomePlural: "Smartwatches e Smartbands",
    departamentoSlug: "tecnologia-e-eletronicos",
    categoriaSlug: "celulares",
    descricao:
      "Relógios e pulseiras inteligentes avaliados por tela AMOLED, GPS integrado, resistência 5 ATM e bateria.",
    status: "ativo",
    escalaNiveis: [
      { slug: "pulseira", rotulo: "Smartband Leve", descricao: "Monitoramento esportivo e notificações com bateria longa sem GPS próprio.", ordem: 1, criterioVerificavel: "Tela AMOLED, 5 ATM e autonomia de 13 a 21 dias." },
      { slug: "gps_integrado", rotulo: "Smartwatch com GPS", descricao: "GPS integrado para correr sem celular e chamadas Bluetooth.", ordem: 2, criterioVerificavel: "GPS integrado + chamadas Bluetooth + tela ampla." },
    ],
    atributosDefinidos: [
      { codigo: "gps_integrado", rotulo: "GPS integrado", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "tela_amoled", rotulo: "Tela AMOLED", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "resistencia_agua", rotulo: "Resistência à água", tipo: "enum", opcoesPermitidas: ["5 ATM", "IP68"], filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Presença de GPS próprio vs. GPS conectado do celular",
      "Legibilidade ao sol (AMOLED vs. LCD)",
      "Autonomia real entre recargas",
    ],
  },

  // 6. PANELA DE PRESSÃO ELÉTRICA
  {
    slug: "panela-eletrica",
    nome: "Panela de Pressão Elétrica",
    nomePlural: "Panelas de Pressão Elétricas",
    departamentoSlug: "casa-e-cozinha",
    categoriaSlug: "casa-e-cozinha",
    subcategoriaSlug: "eletroportateis-cozinha",
    descricao:
      "Panelas de pressão elétricas digitais avaliadas por litragem, potência, dispositivos de segurança e cuba.",
    status: "ativo",
    escalaNiveis: [
      { slug: "essencial", rotulo: "5 Litros Compacta", descricao: "Ideal para casais e famílias de 2 a 4 pessoas.", ordem: 1, criterioVerificavel: "Capacidade de 5 L com timer e 900 W." },
      { slug: "familia", rotulo: "6 Litros Família", descricao: "Cuba ampla de 6 L, 1000 W e múltiplos níveis de segurança.", ordem: 2, criterioVerificavel: "Capacidade de 6 L, 1000 W e programação digital." },
    ],
    atributosDefinidos: [
      { codigo: "capacidade_litros", rotulo: "Capacidade (L)", tipo: "numero", unidade: "L", filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "potencia_w", rotulo: "Potência (W)", tipo: "numero", unidade: "W", filtravel: false, comparavel: true, ordemComparacao: 2 },
      { codigo: "dispositivos_seguranca", rotulo: "Travas de segurança", tipo: "numero", unidade: "itens", filtravel: false, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Capacidade da cuba removível (5 L vs. 6 L)",
      "Sistemas redundantes de segurança e válvula de alívio",
      "Voltagem e facilidade de limpeza",
    ],
  },

  // 7. PURIFICADOR DE ÁGUA
  {
    slug: "purificador-agua",
    nome: "Purificador de Água",
    nomePlural: "Purificadores de Água",
    departamentoSlug: "casa-e-cozinha",
    categoriaSlug: "eletrodomesticos",
    descricao:
      "Purificadores certificados pelo Inmetro avaliados por classe de retenção (A ou C), refrigeração eletrônica vs. compressor.",
    status: "ativo",
    escalaNiveis: [
      { slug: "eletronico", rotulo: "Refrigeração Eletrônica", descricao: "Compacto e bivolt para consumo moderado de 1 a 3 pessoas.", ordem: 1, criterioVerificavel: "Placa Peltier bivolt e certificado Inmetro." },
      { slug: "compressor", rotulo: "Compressor (Alta Vazão Gelada)", descricao: "Gela água rapidamente mesmo em regiões muito quentes e famílias grandes.", ordem: 2, criterioVerificavel: "Refrigeração por compressor com reservatório amplo." },
    ],
    atributosDefinidos: [
      { codigo: "sistema_refrigeracao", rotulo: "Refrigeração", tipo: "enum", opcoesPermitidas: ["Eletrônica (Peltier)", "Compressor"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "classe_inmetro", rotulo: "Retenção Inmetro", tipo: "enum", opcoesPermitidas: ["Classe A", "Classe C"], filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "bivolt", rotulo: "Bivolt", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Refrigeração eletrônica vs. compressor em clima quente",
      "Classificação de filtragem Inmetro e custo do refil",
      "Espaço na parede/bancada e pressão da rede",
    ],
  },

  // 8. LIQUIDIFICADOR
  {
    slug: "liquidificador",
    nome: "Liquidificador",
    nomePlural: "Liquidificadores",
    departamentoSlug: "casa-e-cozinha",
    categoriaSlug: "eletrodomesticos",
    descricao:
      "Liquidificadores domésticos avaliados por potência nominal, capacidade da jarra e número de lâminas.",
    status: "ativo",
    escalaNiveis: [
      { slug: "essencial", rotulo: "Uso Diário Leve", descricao: "Sucos, vitaminas e receitas rápidas (550 W).", ordem: 1, criterioVerificavel: "Potência de 550 W com 3 velocidades e função pulsar." },
      { slug: "alta_potencia", rotulo: "Alta Potência (1200–1400 W)", descricao: "Massas mais densas, gelo e grandes porções acima de 3 litros.", ordem: 2, criterioVerificavel: "Potência ≥ 1200 W e jarra ≥ 3 L com lâminas reforçadas." },
    ],
    atributosDefinidos: [
      { codigo: "potencia_w", rotulo: "Potência (W)", tipo: "numero", unidade: "W", filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "capacidade_litros", rotulo: "Jarra total (L)", tipo: "numero", unidade: "L", filtravel: false, comparavel: true, ordemComparacao: 2 },
      { codigo: "velocidades", rotulo: "Velocidades", tipo: "numero", unidade: "níveis", filtravel: false, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Potência nominal compatível com massas e gelo",
      "Capacidade total vs. útil da jarra e facilidade de lavar lâminas",
      "Voltagem correta (127V ou 220V)",
    ],
  },

  // 9. CONTROLE GAMER
  {
    slug: "controle-gamer",
    nome: "Controle Sem Fio",
    nomePlural: "Controles Sem Fio",
    departamentoSlug: "games-e-entretenimento",
    categoriaSlug: "teclados",
    subcategoriaSlug: "perifericos-competitivos",
    descricao:
      "Gamepads sem fio para PC e consoles avaliados por conectividade, sensores Hall Effect e recursos hápticos.",
    status: "ativo",
    escalaNiveis: [
      { slug: "pc_hall_effect", rotulo: "PC Custo-Benefício (Hall Effect)", descricao: "Analógicos magnéticos anti-drift com dongle 2,4 GHz.", ordem: 1, criterioVerificavel: "Analógicos Hall Effect + 2,4 GHz dedicado." },
      { slug: "console_oficial", rotulo: "Oficial Console & PC", descricao: "Integração nativa Xbox ou PlayStation com ergonomia de referência.", ordem: 2, criterioVerificavel: "Controle oficial Microsoft ou Sony com Bluetooth/USB-C." },
    ],
    atributosDefinidos: [
      { codigo: "hall_effect", rotulo: "Analógicos Hall Effect", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "plataforma_principal", rotulo: "Plataforma principal", tipo: "enum", opcoesPermitidas: ["PC / Xbox / Mobile", "PC / Android", "PS5 / PC"], filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "alimentacao_controle", rotulo: "Alimentação", tipo: "enum", opcoesPermitidas: ["Pilhas AA / Bateria opcional", "Bateria interna USB-C"], filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Compatibilidade nativa com PC, Xbox, PS5 e Android",
      "Analógicos Hall Effect vs. tradicionais e recursos hápticos",
      "Bateria recarregável interna vs. pilhas AA",
    ],
  },

  // 10. WEBCAM / STREAMING
  {
    slug: "streaming-webcam",
    nome: "Webcam & Streaming",
    nomePlural: "Webcams e Áudio para Streaming",
    departamentoSlug: "games-e-entretenimento",
    categoriaSlug: "mouses",
    subcategoriaSlug: "perifericos-competitivos",
    descricao:
      "Webcams Full HD e microfones USB plug-and-play para reuniões, aulas e transmissões ao vivo.",
    status: "ativo",
    escalaNiveis: [
      { slug: "essencial", rotulo: "Essencial Full HD", descricao: "Imagem 1080p limpa e tampa de privacidade integrada.", ordem: 1, criterioVerificavel: "Full HD 1080p USB com tampa física de privacidade." },
      { slug: "criador", rotulo: "Criador & Streaming", descricao: "Foco automático preciso ou microfone cardioide USB dedicado.", ordem: 2, criterioVerificavel: "Autofoco Full HD com lente de vidro ou microfone cardioide USB." },
    ],
    atributosDefinidos: [
      { codigo: "funcao_streaming", rotulo: "Categoria", tipo: "enum", opcoesPermitidas: ["Webcam Full HD", "Microfone USB Cardioide"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "tampa_ou_mute", rotulo: "Privacidade física (tampa/mute)", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "plug_and_play_usb", rotulo: "USB Plug-and-Play", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Qualidade de captação em baixa luz ou foco de voz",
      "Recursos físicos de privacidade (tampa / toque mute)",
      "Facilidade de montagem em monitor ou braço articulado",
    ],
  },

  // 11. TRAVESSEIRO
  {
    slug: "travesseiro",
    nome: "Travesseiro",
    nomePlural: "Travesseiros",
    departamentoSlug: "casa-decoracao-e-moveis",
    categoriaSlug: "moveis-e-colchoes",
    descricao:
      "Travesseiros viscoelásticos, ajustáveis em camadas e de fibra firme avaliados por material e suporte cervical.",
    status: "ativo",
    escalaNiveis: [
      { slug: "essencial", rotulo: "Fibra Suporte Firme", descricao: "Lavável em máquina com boa sustentação para dormir de lado.", ordem: 1, criterioVerificavel: "Fibra siliconizada de suporte firme lavável." },
      { slug: "ergonomico", rotulo: "Viscoelástico / Altura Ajustável", descricao: "Espuma NASA ou camadas removíveis para ajustar altura exata.", ordem: 2, criterioVerificavel: "Espuma viscoelástica ou ajuste modular em camadas." },
    ],
    atributosDefinidos: [
      { codigo: "enchimento", rotulo: "Enchimento", tipo: "enum", opcoesPermitidas: ["Espuma Viscoelástica (NASA)", "Espuma 3 Camadas Ajustável", "Fibra Siliconizada"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "altura_ajustavel", rotulo: "Altura ajustável", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "capa_lavavel", rotulo: "Capa removível / lavável", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Posição de dormir (de lado, de costas ou bruços)",
      "Tipo de enchimento e adaptação à cervical",
      "Facilidade de higienização",
    ],
  },

  // 12. VENTILADOR
  {
    slug: "ventilador",
    nome: "Ventilador",
    nomePlural: "Ventiladores",
    departamentoSlug: "casa-decoracao-e-moveis",
    categoriaSlug: "moveis-e-colchoes",
    descricao:
      "Ventiladores residenciais de 40 cm a 50 cm avaliados por diâmetro, número de pás, potência e limpeza.",
    status: "ativo",
    escalaNiveis: [
      { slug: "essencial", rotulo: "Mesa 40 cm Custo-Benefício", descricao: "Boa vazão de ar com 6 pás e grade desmontável.", ordem: 1, criterioVerificavel: "40 cm, 6 pás, 140 W e 3 velocidades." },
      { slug: "silencioso_turbo", rotulo: "Silencioso / 8 Pás", descricao: "Foco em menor ruído noturno ou maior fluxo de ar em salas.", ordem: 2, criterioVerificavel: "Tecnologia de baixo ruído ou hélice de 8 pás de alta vazão." },
    ],
    atributosDefinidos: [
      { codigo: "diametro_cm", rotulo: "Diâmetro (cm)", tipo: "numero", unidade: "cm", filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "numero_pas", rotulo: "Número de pás", tipo: "numero", unidade: "pás", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "potencia_w", rotulo: "Potência (W)", tipo: "numero", unidade: "W", filtravel: false, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Relação entre fluxo de ar e ruído para dormir",
      "Facilidade de desmontar a grade para limpeza",
      "Voltagem (127V vs. 220V) e selo Procel",
    ],
  },

  // 13. FECHADURA DIGITAL
  {
    slug: "fechadura-digital",
    nome: "Fechadura Digital",
    nomePlural: "Fechaduras Digitais",
    departamentoSlug: "casa-inteligente-e-seguranca",
    categoriaSlug: "casa-inteligente",
    descricao:
      "Fechaduras digitais de sobrepor e embutir avaliadas por métodos de abertura, alimentação e tipo de porta.",
    status: "ativo",
    escalaNiveis: [
      { slug: "sobrepor", rotulo: "Sobrepor (Instalação Simples)", descricao: "Abertura por senha sem substituir a maçaneta principal.", ordem: 1, criterioVerificavel: "Modelo de sobrepor a pilhas AA com teclado touch." },
      { slug: "embutir_smart", rotulo: "Embutir / Biometria / App", descricao: "Substitui a fechadura completa adicionando biometria ou integração smart.", ordem: 2, criterioVerificavel: "Maçaneta de embutir com biometria ou hub smart." },
    ],
    atributosDefinidos: [
      { codigo: "instalacao_fechadura", rotulo: "Instalação", tipo: "enum", opcoesPermitidas: ["Sobrepor", "Embutir"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "tem_biometria", rotulo: "Abertura por biometria", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "emergencia_energia", rotulo: "Alimentação de emergência", tipo: "booleano", filtravel: false, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Tipo de porta (madeira, metal, espessura em mm)",
      "Instalação de sobrepor vs. embutir",
      "Métodos de abertura (senha, biometria, tag, chave física)",
    ],
  },

  // 14. CASA INTELIGENTE (ALEXA / TOMADAS / LÂMPADAS)
  {
    slug: "dispositivo-smart-home",
    nome: "Automação Residencial",
    nomePlural: "Dispositivos de Automação Smart",
    departamentoSlug: "casa-inteligente-e-seguranca",
    categoriaSlug: "casa-inteligente",
    descricao:
      "Caixas inteligentes com Alexa, tomadas Wi-Fi de 16 A e lâmpadas LED RGB para automatizar a casa.",
    status: "ativo",
    escalaNiveis: [
      { slug: "acessorio_wifi", rotulo: "Lâmpada / Tomada Wi-Fi", descricao: "Automação pontual direta no Wi-Fi 2,4 GHz sem hub obrigatório.", ordem: 1, criterioVerificavel: "Conexão Wi-Fi 2,4 GHz direta com controle por app e voz." },
      { slug: "assistente_voz", rotulo: "Hub / Assistente de Voz", descricao: "Centraliza rotinas de voz, música e sensores de temperatura.", ordem: 2, criterioVerificavel: "Smart speaker com Alexa integrada e sensor de ambiente." },
    ],
    atributosDefinidos: [
      { codigo: "tipo_smart", rotulo: "Função", tipo: "enum", opcoesPermitidas: ["Smart Speaker Alexa", "Tomada Smart 16A", "Lâmpada Smart RGB"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "compativel_alexa_google", rotulo: "Compatível Alexa / Google", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "dispensa_hub", rotulo: "Funciona direto no Wi-Fi", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Compatibilidade com Alexa e Google Assistente",
      "Corrente máxima suportada em tomadas (10 A vs. 16 A)",
      "Qualidade do app e suporte oficial no Brasil",
    ],
  },

  // 15. SUPORTE ERGONÔMICO
  {
    slug: "suporte-ergonomico",
    nome: "Suporte Ergonômico",
    nomePlural: "Suportes Articulados e para Notebook",
    departamentoSlug: "escritorio-e-estudos",
    categoriaSlug: "escritorio",
    descricao:
      "Braços articulados a gás VESA para 1 ou 2 monitores e suportes dobráveis em alumínio para notebook.",
    status: "ativo",
    escalaNiveis: [
      { slug: "notebook", rotulo: "Suporte Portátil Notebook", descricao: "Eleva a tela à altura dos olhos na mesa ou mochila.", ordem: 1, criterioVerificavel: "Estrutura dobrável em alumínio com níveis de inclinação." },
      { slug: "pistao_gas", rotulo: "Braço Articulado Pistão a Gás", descricao: "Libera espaço total na mesa com ajuste fluido para 1 ou 2 telas.", ordem: 2, criterioVerificavel: "Pistão a gás VESA 75/100 com organizador de cabos." },
    ],
    atributosDefinidos: [
      { codigo: "aplicacao_suporte", rotulo: "Aplicação", tipo: "enum", opcoesPermitidas: ["1 Monitor (Pistão a Gás)", "2 Monitores (Pistão a Gás)", "Notebook (Dobrável)"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "carga_max_kg", rotulo: "Carga máx. por braço (kg)", tipo: "numero", unidade: "kg", filtravel: false, comparavel: true, ordemComparacao: 2 },
      { codigo: "padrao_vesa", rotulo: "Padrão VESA 75/100", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Peso mínimo e máximo do monitor compatível com o pistão",
      "Espessura da mesa para fixação por morsa ou furo",
      "Ganho ergonômico na altura da tela",
    ],
  },

  // 16. ACESSÓRIO HOME OFFICE
  {
    slug: "acessorio-home-office",
    nome: "Acessório Home Office",
    nomePlural: "Acessórios de Produtividade Home Office",
    departamentoSlug: "escritorio-e-estudos",
    categoriaSlug: "escritorio",
    descricao:
      "Combos sem fio ABNT2, luminárias de monitor sem reflexo e filtros de linha com proteção DPS real.",
    status: "ativo",
    escalaNiveis: [
      { slug: "essencial", rotulo: "Essencial de Mesa", descricao: "Resolve ergonomia básica, fios e proteção contra surtos elétricos.", ordem: 1, criterioVerificavel: "Combo sem fio ABNT2 ou filtro DPS certificado." },
      { slug: "conforto_visual", rotulo: "Conforto Visual & Iluminação", descricao: "Iluminação assimétrica sobre a mesa sem refletir na tela.", ordem: 2, criterioVerificavel: "Barra LED assimétrica com controle sem fio de brilho/temperatura." },
    ],
    atributosDefinidos: [
      { codigo: "categoria_office", rotulo: "Tipo", tipo: "enum", opcoesPermitidas: ["Kit Teclado + Mouse", "Luminária de Monitor", "Filtro de Linha DPS"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "sem_fio_ou_bivolt", rotulo: "Pronto para qualquer setup", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "melhora_ergonomia_seguranca", rotulo: "Conforto / Proteção", tipo: "booleano", filtravel: false, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Impacto real em conforto visual e organização de cabos",
      "Proteção elétrica (DPS vs. régua simples)",
      "Durabilidade no trabalho diário",
    ],
  },

  // 17. BARBEADOR / APARADOR
  {
    slug: "barbeador-aparador",
    nome: "Barbeador / Aparador",
    nomePlural: "Barbeadores e Aparadores Elétricos",
    departamentoSlug: "beleza-e-cuidados-pessoais",
    categoriaSlug: "beleza",
    descricao:
      "Aparadores de barba, kits multifunção e máquinas de corte avaliados por lâminas, uso seco/molhado e bateria.",
    status: "ativo",
    escalaNiveis: [
      { slug: "corte_fio", rotulo: "Corte com Fio (Constante)", descricao: "Potência contínua sem depender de recarga para cabelo.", ordem: 1, criterioVerificavel: "Motor eletromagnético com fio e pentes guia variados." },
      { slug: "multifuncao_sem_fio", rotulo: "Sem Fio Versátil / Uso Molhado", descricao: "Bateria recarregável bivolt para barba, rosto e corpo.", ordem: 2, criterioVerificavel: "Sem fio bivolt com pentes dedicados ou lâmina substituível." },
    ],
    atributosDefinidos: [
      { codigo: "uso_molhado", rotulo: "Uso seco e molhado", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "sem_fio", rotulo: "Operação sem fio", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "bivolt", rotulo: "Bivolt automático", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Custo de reposição de lâminas vs. lâminas autoafiáveis",
      "Uso com fio vs. bateria sem fio e lavagem em água",
      "Voltagem e variedade de pentes inclusos",
    ],
  },

  // 18. BALANÇA / BIOIMPEDÂNCIA
  {
    slug: "balanca-bioimpedancia",
    nome: "Balança / Bioimpedância",
    nomePlural: "Balanças Digitais e de Bioimpedância",
    departamentoSlug: "saude-bem-estar-e-acessibilidade",
    categoriaSlug: "saude-e-bem-estar",
    descricao:
      "Balanças digitais com bioimpedância Bluetooth avaliadas por capacidade máxima, app e consistência de acompanhamento.",
    status: "ativo",
    escalaNiveis: [
      { slug: "essencial_app", rotulo: "Bioimpedância com App", descricao: "Sincronização Bluetooth no celular para acompanhar tendências.", ordem: 1, criterioVerificavel: "Bluetooth + aplicativo de histórico + vidro temperado." },
      { slug: "clinica_validada", rotulo: "Marca Médica (Omron)", descricao: "Reconhecimento automático de usuários e integração Omron Connect.", ordem: 2, criterioVerificavel: "Linha Omron Healthcare com reconhecimento automático de perfis." },
    ],
    atributosDefinidos: [
      { codigo: "tem_bluetooth", rotulo: "Conexão Bluetooth / App", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "capacidade_kg", rotulo: "Peso máximo (kg)", tipo: "numero", unidade: "kg", filtravel: false, comparavel: true, ordemComparacao: 2 },
      { codigo: "bioimpedancia", rotulo: "Estimativa bioimpedância", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Qualidade do aplicativo e suporte a vários perfis",
      "Capacidade máxima e graduação da leitura",
      "Restrições de uso (ex.: portadores de marca-passo)",
    ],
  },

  // 19. CUIDADO SAÚDE PORTÁTIL (OXÍMETRO / TERMÔMETRO / MASSAGEADOR)
  {
    slug: "cuidado-saude-portatil",
    nome: "Cuidado & Recuperação",
    nomePlural: "Oxímetros, Termômetros e Recuperação",
    departamentoSlug: "saude-bem-estar-e-acessibilidade",
    categoriaSlug: "saude-e-bem-estar",
    descricao:
      "Oxímetro de dedo, termômetro infravermelho certificados Anvisa e pistola massageadora para alívio muscular.",
    status: "ativo",
    escalaNiveis: [
      { slug: "monitoramento", rotulo: "Monitoramento Anvisa", descricao: "Aferição rápida sem contato ou saturação SpO2 certificada.", ordem: 1, criterioVerificavel: "Registro Anvisa/Inmetro e leitura digital rápida." },
      { slug: "recuperacao", rotulo: "Recuperação Muscular", descricao: "Massagem percussiva recarregável para pós-treino e tensão.", ordem: 2, criterioVerificavel: "Múltiplas velocidades e ponteiras intercambiáveis." },
    ],
    atributosDefinidos: [
      { codigo: "subtipo_saude", rotulo: "Função", tipo: "enum", opcoesPermitidas: ["Oxímetro SpO2", "Termômetro Infravermelho", "Pistola Massageadora"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "registro_anvisa", rotulo: "Registro Anvisa (médico)", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "uso_portatil", rotulo: "Portátil (pilhas / bateria)", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Registro oficial Anvisa em instrumentos clínicos",
      "Legibilidade do visor e tempo de resposta",
      "Alimentação (pilhas AAA vs. bateria recarregável)",
    ],
  },

  // 20. RELÓGIO CASUAL / ESPORTIVO
  {
    slug: "relogio-casual",
    nome: "Relógio",
    nomePlural: "Relógios Casuais e Esportivos",
    departamentoSlug: "moda-e-acessorios",
    categoriaSlug: "moda-esportiva",
    descricao:
      "Relógios clássicos digitais, G-Shock resistentes a impactos e analógicos em aço inox.",
    status: "ativo",
    escalaNiveis: [
      { slug: "classico_acessivel", rotulo: "Clássico Dia a Dia", descricao: "Design atemporal confiável para trabalho e lazer.", ordem: 1, criterioVerificavel: "Movimento quartz confiável e resistência básica/50 m." },
      { slug: "alta_resistencia", rotulo: "Alta Resistência (200 m / Choques)", descricao: "Construção reforçada para esportes, água e uso severo.", ordem: 2, criterioVerificavel: "Resistência a choques G-Shock e vedação 200 m (20 bar)." },
    ],
    atributosDefinidos: [
      { codigo: "mostrador", rotulo: "Mostrador", tipo: "enum", opcoesPermitidas: ["Digital", "Analógico"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "resistencia_m", rotulo: "Resistência água (m)", tipo: "numero", unidade: "m", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "material_pulseira", rotulo: "Pulseira", tipo: "enum", opcoesPermitidas: ["Aço Inox", "Resina"], filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Nível real de resistência à água (respingos vs. 50 m vs. 200 m)",
      "Estilo digital retrô, esportivo ou analógico social",
      "Durabilidade da bateria e garantia de revendedor autorizado",
    ],
  },

  // 21. CALÇADO CASUAL
  {
    slug: "calcado-casual",
    nome: "Tênis Casual",
    nomePlural: "Tênis Casuais",
    departamentoSlug: "moda-e-acessorios",
    categoriaSlug: "moda-esportiva",
    descricao:
      "Tênis casuais icônicos para rotina urbana avaliados por cabedal, versatilidade de look e solado.",
    status: "ativo",
    escalaNiveis: [
      { slug: "urbano_versatil", rotulo: "Urbano Clássico", descricao: "Combina com trabalho casual, passeios e uso diário.", ordem: 1, criterioVerificavel: "Solado cupsole ou vulcanizado clássico com fácil limpeza." },
      { slug: "streetwear_premium", rotulo: "Streetwear & Acabamento Especial", descricao: "Combinações em couro/camurça ou palmilhas de maior amortecimento.", ordem: 2, criterioVerificavel: "Cabedal premium e construção reforçada para uso diário prolongado." },
    ],
    atributosDefinidos: [
      { codigo: "cabedal_material", rotulo: "Cabedal", tipo: "enum", opcoesPermitidas: ["Sintético fácil limpeza", "Lona e Camurça"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "tipo_solado", rotulo: "Solado", tipo: "enum", opcoesPermitidas: ["Borracha Cupsole", "Vulcanizado Waffle"], filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "unissex", rotulo: "Estilo unissex", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Facilidade de limpeza no dia a dia",
      "Conforto para caminhadas urbanas",
      "Atenção à tabela de centímetros da marca",
    ],
  },

  // 22. FITNESS EM CASA
  {
    slug: "fitness-casa",
    nome: "Fitness em Casa",
    nomePlural: "Equipamentos para Treino em Casa",
    departamentoSlug: "esporte-e-lazer",
    categoriaSlug: "esporte-e-corrida",
    descricao:
      "Acessórios compactos para força, cardio e mobilidade em apartamentos e salas pequenas.",
    status: "ativo",
    escalaNiveis: [
      { slug: "compacto", rotulo: "Compacto de Apartamento", descricao: "Cabe em qualquer gaveta para treino diário de força, cardio ou yoga.", ordem: 1, criterioVerificavel: "Fácil armazenamento e material resistente ao suor." },
      { slug: "intermediario", rotulo: "Home Gym Modular", descricao: "Acessórios de maior carga e resistência progressiva.", ordem: 2, criterioVerificavel: "Cargas ajustáveis ou estrutura dedicada para uso frequente." },
    ],
    atributosDefinidos: [
      { codigo: "foco_treino", rotulo: "Foco do treino", tipo: "enum", opcoesPermitidas: ["Força / Resistência", "Cardio / Agilidade", "Mobilidade / Yoga"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "portatil", rotulo: "Fácil de levar na mochila", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "uso_apartamento", rotulo: "Ideal para apartamento", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Espaço necessário no ambiente",
      "Durabilidade do material (TPE vs. EVA, rolamento vs. corda simples)",
      "Progressão de intensidade",
    ],
  },

  // 23. CAPACETES E SUPORTES VEICULARES
  {
    slug: "capacete-e-suporte",
    nome: "Capacetes & Suportes",
    nomePlural: "Capacetes Inmetro e Suportes Veiculares",
    departamentoSlug: "automotivo",
    categoriaSlug: "automotivo-e-motos",
    descricao:
      "Capacetes fechados certificados pelo Inmetro e suportes metálicos firmes para celular no carro.",
    status: "ativo",
    escalaNiveis: [
      { slug: "essencial", rotulo: "Urbano Essencial", descricao: "Certificação Inmetro obrigatória para uso diário ou fixação firme no painel.", ordem: 1, criterioVerificavel: "Selo Inmetro (capacete) ou estrutura metálica (suporte)." },
      { slug: "estrada", rotulo: "Estrada & Conforto (LS2)", descricao: "Forração removível, viseira antirrisco e melhor aerodinâmica.", ordem: 2, criterioVerificavel: "Casco ABS de alta pressão, forro lavável e selo Inmetro." },
    ],
    atributosDefinidos: [
      { codigo: "subtipo_mobilidade", rotulo: "Categoria", tipo: "enum", opcoesPermitidas: ["Capacete Fechado (Moto)", "Suporte Celular (Carro)"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "selo_inmetro_item", rotulo: "Selo Inmetro (capacete)", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "uso_diario", rotulo: "Indicado para trânsito diário", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Certificação Inmetro e medição correta da circunferência da cabeça",
      "Forração removível lavável e troca fácil de viseira",
      "Firmeza de encaixe sem obstruir visão do motorista",
    ],
  },

  // 24. LAVADORA DE ALTA PRESSÃO
  {
    slug: "lavadora-alta-pressao",
    nome: "Lavadora de Alta Pressão",
    nomePlural: "Lavadoras de Alta Pressão",
    departamentoSlug: "ferramentas-e-construcao",
    categoriaSlug: "ferramentas",
    descricao:
      "Lavadoras residenciais avaliadas por pressão máxima em PSI, potência, vazão de água e sistema Stop Total.",
    status: "ativo",
    escalaNiveis: [
      { slug: "domestico_leve", rotulo: "Residencial Compacta (1400–1600 PSI)", descricao: "Quintais pequenos, calçadas e lavagem de carro/moto.", ordem: 1, criterioVerificavel: "1400–1600 PSI com Stop Total e bico regulável." },
      { slug: "domestico_intenso", rotulo: "Alta Pressão Residencial (1800 PSI)", descricao: "Mais força para pisos porosos, muros e sujeira incrustada.", ordem: 2, criterioVerificavel: "1800 PSI, mangueira ampla e aplicador de detergente." },
    ],
    atributosDefinidos: [
      { codigo: "pressao_psi", rotulo: "Pressão máx. (PSI)", tipo: "numero", unidade: "PSI", filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "potencia_w", rotulo: "Potência (W)", tipo: "numero", unidade: "W", filtravel: false, comparavel: true, ordemComparacao: 2 },
      { codigo: "stop_total", rotulo: "Sistema Stop Total", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Pressão real em PSI vs. vazão em L/h",
      "Comprimento da mangueira e disponibilidade de bico leque/turbo",
      "Voltagem correta (127V ou 220V)",
    ],
  },

  // 25. FERRAMENTA MANUAL E MEDIÇÃO
  {
    slug: "ferramenta-manual-medicao",
    nome: "Maletas & Medição",
    nomePlural: "Maletas de Ferramentas e Medição",
    departamentoSlug: "ferramentas-e-construcao",
    categoriaSlug: "ferramentas",
    descricao:
      "Trenas a laser digitais e maletas completas de chaves e soquetes para casa, carro e oficina.",
    status: "ativo",
    escalaNiveis: [
      { slug: "casa_oficina", rotulo: "Kit Casa & Mecânica Leve", descricao: "Chaves, alicates e soquetes organizados em maleta rígida.", ordem: 1, criterioVerificavel: "Maleta rígida com aço cromo-vanádio ou peças essenciais." },
      { slug: "medicao_precisa", rotulo: "Medição Digital Laser", descricao: "Medidas rápidas de ambientes, área e volume com precisão milimétrica.", ordem: 2, criterioVerificavel: "Alcance de 40 m com precisão ±1,5 mm e cálculo de área." },
    ],
    atributosDefinidos: [
      { codigo: "subtipo_ferramenta", rotulo: "Tipo", tipo: "enum", opcoesPermitidas: ["Trena a Laser", "Maleta de Ferramentas", "Jogo de Soquetes/Catraca"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "maleta_inclusa", rotulo: "Estojo / Maleta inclusa", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "aco_ou_ip54", rotulo: "Construção reforçada", tipo: "booleano", filtravel: false, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Qualidade do aço (ex.: Cromo-Vanádio) e encaixe das chaves",
      "Alcance e precisão milimétrica em medição a laser",
      "Organização e portabilidade da maleta",
    ],
  },

  // 26. CARRINHO DE BEBÊ
  {
    slug: "carrinho-bebe",
    nome: "Carrinho de Bebê",
    nomePlural: "Carrinhos de Bebê",
    departamentoSlug: "bebes-e-criancas",
    categoriaSlug: "bebes-e-infantil",
    descricao:
      "Carrinhos berço, reversíveis e compactos certificados pelo Inmetro avaliados por fechamento, peso e limite de carga.",
    status: "ativo",
    escalaNiveis: [
      { slug: "passeio_berco", rotulo: "Berço / Alça Reversível", descricao: "Conforto desde recém-nascido com encosto reclinável.", ordem: 1, criterioVerificavel: "Registro Inmetro, função berço e cinto de 5 pontos." },
      { slug: "compacto_viagem", rotulo: "Compacto Ultraleve", descricao: "Fechamento compacto pensado para porta-malas pequenos e viagens.", ordem: 2, criterioVerificavel: "Fechamento pocket/compacto com alça de transporte e selo Inmetro." },
    ],
    atributosDefinidos: [
      { codigo: "tipo_carrinho", rotulo: "Formato", tipo: "enum", opcoesPermitidas: ["Berço / Travel System", "Alça Reversível", "Compacto de Viagem"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "peso_suportado_kg", rotulo: "Limite de peso (kg)", tipo: "numero", unidade: "kg", filtravel: false, comparavel: true, ordemComparacao: 2 },
      { codigo: "registro_inmetro", rotulo: "Registro Inmetro", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Tamanho fechado para o porta-malas do carro",
      "Alça reversível vs. peso total mais baixo",
      "Registro Inmetro e compatibilidade com bebê conforto",
    ],
  },

  // 27. CUIDADO BEBÊ (BABÁ ELETRÔNICA / MAMADEIRA / TAPETE)
  {
    slug: "cuidado-bebe",
    nome: "Cuidados & Desenvolvimento",
    nomePlural: "Babás Eletrônicas e Cuidados do Bebê",
    departamentoSlug: "bebes-e-criancas",
    categoriaSlug: "bebes-e-infantil",
    descricao:
      "Babá eletrônica dedicada sem depender de Wi-Fi, mamadeira anticólica livre de BPA e tapete sensorial.",
    status: "ativo",
    escalaNiveis: [
      { slug: "rotina_bebe", rotulo: "Essencial do Enxoval", descricao: "Segurança no sono, alimentação livre de BPA e estímulo motor.", ordem: 1, criterioVerificavel: "Certificação Inmetro/Anatel ou livre de BPA." },
      { slug: "avancado", rotulo: "Monitoramento Conectado", descricao: "Modelos com tela ampliada, sensor de temperatura ou múltiplos recursos.", ordem: 2, criterioVerificavel: "Recursos extras de monitoramento infantil certificados." },
    ],
    atributosDefinidos: [
      { codigo: "subtipo_bebe", rotulo: "Categoria", tipo: "enum", opcoesPermitidas: ["Babá Eletrônica", "Alimentação Infantil", "Desenvolvimento / Brinquedo"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "certificado_seguranca", rotulo: "Certificado (Inmetro/Anatel)", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "livre_bpa_seguro", rotulo: "Uso seguro desde recém-nascido", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Segurança de materiais (livre de BPA / selo Inmetro)",
      "Independência de Wi-Fi em babás eletrônicas dedicadas",
      "Facilidade de higienização diária",
    ],
  },

  // 28. MOCHILA DE VIAGEM E NOTEBOOK
  {
    slug: "mochila-viagem",
    nome: "Mochila Notebook & Viagem",
    nomePlural: "Mochilas para Notebook e Viagem",
    departamentoSlug: "viagem-e-mobilidade",
    categoriaSlug: "viagem-e-malas",
    descricao:
      "Mochilas executivas e universitárias para notebooks até 15,6\" avaliadas por proteção acolchoada e resistência à água.",
    status: "ativo",
    escalaNiveis: [
      { slug: "essencial_leve", rotulo: "Leve para Estudos/Trabalho", descricao: "Compartimento acolchoado 15,6\" com tecido resistente à água.", ordem: 1, criterioVerificavel: "Comporta notebook 15,6\", tecido resistente à água e leve." },
      { slug: "executiva_viagem", rotulo: "Executiva & Alça para Mala", descricao: "Divisórias reforçadas, encaixe na alça da mala e alta durabilidade.", ordem: 2, criterioVerificavel: "Múltiplos compartimentos, alça carona ou acabamento reforçado." },
    ],
    atributosDefinidos: [
      { codigo: "notebook_pol", rotulo: "Notebook até (pol)", tipo: "numero", unidade: "pol", filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "resistente_agua", rotulo: "Resistente à água", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "alca_mala", rotulo: "Encaixe em mala de bordo", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Proteção acolchoada do compartimento de notebook",
      "Conforto nas alças e costado respirável",
      "Encaixe na haste da mala de rodinhas",
    ],
  },

  // 29. ACESSÓRIO DE VIAGEM
  {
    slug: "acessorio-viagem",
    nome: "Acessório de Viagem",
    nomePlural: "Acessórios Essenciais de Viagem",
    departamentoSlug: "viagem-e-mobilidade",
    categoriaSlug: "viagem-e-malas",
    descricao:
      "Power banks de 10.000 mAh liberados na cabine, carregadores GaN 65W multiportas e organizadores de mala.",
    status: "ativo",
    escalaNiveis: [
      { slug: "organizacao", rotulo: "Organização de Mala", descricao: "Separação de roupas e acessórios otimizando a bagagem de bordo.", ordem: 1, criterioVerificavel: "Conjunto multi-peças leve e lavável." },
      { slug: "energia_viagem", rotulo: "Energia Portátil & GaN", descricao: "Carrega celular e notebook ocupando uma única tomada no hotel ou voo.", ordem: 2, criterioVerificavel: "Certificação de segurança, USB-C PD ou 10.000 mAh para cabine." },
    ],
    atributosDefinidos: [
      { codigo: "subtipo_viagem", rotulo: "Categoria", tipo: "enum", opcoesPermitidas: ["Power Bank 10.000 mAh", "Carregador GaN 65W", "Kit Organizador de Mala"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "liberado_cabine", rotulo: "Apto para bagagem de mão", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "compacto_leve", rotulo: "Ultracompacto para bordo", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Conformidade com regras de bateria em voos (sempre na bagagem de mão)",
      "Potência USB-C PD para carregar celular e notebook juntos",
      "Peso e volume reduzidos na mala",
    ],
  },

  // 30. ACESSÓRIO FOTO E VÍDEO
  {
    slug: "acessorio-foto-video",
    nome: "Foto, Vídeo & Criadores",
    nomePlural: "Acessórios de Foto e Vídeo",
    departamentoSlug: "hobbies-e-criatividade",
    categoriaSlug: "hobbies-e-criatividade",
    descricao:
      "Microfone de lapela universal, iluminador LED RGB recarregável e cartão SDXC UHS-I para vídeo 4K.",
    status: "ativo",
    escalaNiveis: [
      { slug: "criador_movel", rotulo: "Kit Criador Móvel & Câmera", descricao: "Áudio limpo, luz portátil e armazenamento rápido sem travamentos.", ordem: 1, criterioVerificavel: "Compatível com câmeras e smartphones com especificação U3/V30 ou LED recarregável." },
      { slug: "estudio_pro", rotulo: "Estúdio & Produção Avançada", descricao: "Equipamentos dedicados para produção contínua em 4K.", ordem: 2, criterioVerificavel: "Alta taxa de sustentação de dados ou iluminação de alto CRI." },
    ],
    atributosDefinidos: [
      { codigo: "subtipo_foto", rotulo: "Função", tipo: "enum", opcoesPermitidas: ["Microfone Lapela", "Iluminação LED RGB", "Cartão SDXC 4K"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "portatil", rotulo: "Ultraportátil", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "uso_camera_ou_celular", rotulo: "Pronto para gravação 4K/vídeo", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Compatibilidade com câmeras e adaptadores de smartphone",
      "Classe de velocidade real (V30/U3) para gravação 4K",
      "Autonomia e portabilidade em gravações externas",
    ],
  },

  // 31. PREPARO DE CAFÉ ESPECIAL
  {
    slug: "preparo-cafe-especial",
    nome: "Preparo de Café Especial",
    nomePlural: "Moedores e Métodos de Café",
    departamentoSlug: "alimentos-bebidas-e-festas",
    categoriaSlug: "alimentos-e-sustentaveis",
    descricao:
      "Moedor elétrico, coador Hario V60 e cafeteira italiana Bialetti Moka para extrair o melhor dos grãos.",
    status: "ativo",
    escalaNiveis: [
      { slug: "metodo_manual", rotulo: "Método Manual (V60 / Moka)", descricao: "Controle total da extração sem depender de energia elétrica.", ordem: 1, criterioVerificavel: "Método clássico reconhecido (Hario V60 ou Bialetti Moka)." },
      { slug: "moagem_eletrica", rotulo: "Moedor Elétrico Rápido", descricao: "Moagem fresca em segundos para coado, prensa ou moka.", ordem: 2, criterioVerificavel: "Câmara de inox removível com seletor de granulometria." },
    ],
    atributosDefinidos: [
      { codigo: "metodo_cafe", rotulo: "Tipo", tipo: "enum", opcoesPermitidas: ["Moedor Elétrico", "Coador V60", "Cafeteira Italiana Moka"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "dispensa_energia", rotulo: "Uso manual (sem tomada)", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "sem_capsulas", rotulo: "Zero cápsulas descartáveis", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Perfil da xícara (limpo no V60 vs. encorpado na Moka)",
      "Facilidade de limpeza e disponibilidade de filtros de papel",
      "Compatibilidade com fogão a gás vs. indução",
    ],
  },

  // 32. PROTEÇÃO ELÉTRICA E NOBREAKS
  {
    slug: "protecao-eletrica",
    nome: "Nobreaks & Proteção DPS",
    nomePlural: "Nobreaks e Filtros DPS",
    departamentoSlug: "profissional-industria-e-presentes",
    categoriaSlug: "profissional-e-presentes",
    descricao:
      "Nobreaks interativos de 600 VA para manter PC e roteador ligados em quedas e filtros DPS de 8 tomadas.",
    status: "ativo",
    escalaNiveis: [
      { slug: "protecao_surtos", rotulo: "Proteção Contra Surtos (DPS)", descricao: "Protege eletrônicos contra raios e picos sem bateria interna.", ordem: 1, criterioVerificavel: "DPS classe III certificado com chave disjuntora." },
      { slug: "nobreak_600va", rotulo: "Nobreak 600 VA (Bateria Backup)", descricao: "Segura PC, roteador ou PDV ligados durante quedas breves.", ordem: 2, criterioVerificavel: "Potência nominal 600 VA com bateria selada interna e tomadas NBR 14136." },
    ],
    atributosDefinidos: [
      { codigo: "tem_bateria_backup", rotulo: "Mantém ligado sem energia", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "tomadas_qtd", rotulo: "Número de tomadas", tipo: "numero", unidade: "tomadas", filtravel: false, comparavel: true, ordemComparacao: 2 },
      { codigo: "bivolt_entrada", rotulo: "Entrada Bivolt", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Potência em VA/Watts compatível com a fonte do computador ou equipamento",
      "Onda senoidal por aproximação vs. senoidal pura (fontes PFC ativo)",
      "Voltagem de entrada e saída (120V vs. bivolt)",
    ],
  },

  // 33. SSD / ARMAZENAMENTO
  {
    slug: "ssd-armazenamento",
    nome: "SSD e Armazenamento",
    nomePlural: "SSDs e Armazenamento",
    departamentoSlug: "tecnologia-e-eletronicos",
    categoriaSlug: "informatica",
    subcategoriaSlug: "redes-e-armazenamento",
    descricao:
      "SSDs internos SATA/NVMe e SSDs externos portáteis avaliados por interface, leitura sequencial e capacidade.",
    status: "ativo",
    escalaNiveis: [
      { slug: "sata_upgrade", rotulo: "SATA III (Upgrade PC/Notebook)", descricao: "Substitui HDs antigos com grande ganho de resposta no sistema.", ordem: 1, criterioVerificavel: "Interface SATA III 2,5\" até 560 MB/s." },
      { slug: "nvme_portatil", rotulo: "NVMe PCIe / SSD Externo", descricao: "Altas taxas de leitura acima de 1.000 MB/s para projetos e backups rápidos.", ordem: 2, criterioVerificavel: "Interface NVMe PCIe 3.0/4.0 ou USB-C 3.2 Gen 2." },
    ],
    atributosDefinidos: [
      { codigo: "interface_ssd", rotulo: "Interface", tipo: "enum", opcoesPermitidas: ["SATA III", "NVMe PCIe 3.0", "NVMe PCIe 4.0", "USB-C Externo"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "capacidade_gb", rotulo: "Capacidade (GB)", tipo: "numero", unidade: "GB", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "leitura_mbs", rotulo: "Leitura até (MB/s)", tipo: "numero", unidade: "MB/s", filtravel: false, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Compatibilidade da placa-mãe ou porta USB-C com o padrão de interface",
      "Capacidade em GB e taxa de leitura sequencial oficial",
      "Durabilidade declarada (TBW) e garantia do fabricante",
    ],
  },

  // 34. ROTEADOR WI-FI
  {
    slug: "roteador-wifi",
    nome: "Roteador Wi-Fi",
    nomePlural: "Roteadores Wi-Fi e Mesh",
    departamentoSlug: "tecnologia-e-eletronicos",
    categoriaSlug: "informatica",
    subcategoriaSlug: "redes-e-armazenamento",
    descricao:
      "Roteadores Wi-Fi 5, Wi-Fi 6 e sistemas Mesh avaliados por portas Gigabit, velocidade combinada e cobertura.",
    status: "ativo",
    escalaNiveis: [
      { slug: "dual_band_ac", rotulo: "Dual Band AC Gigabit", descricao: "Atende planos de fibra até 300–500 Mbps em apartamentos compactos.", ordem: 1, criterioVerificavel: "Wi-Fi 5 Dual Band com portas Gigabit." },
      { slug: "wifi6_mesh", rotulo: "Wi-Fi 6 / Sistema Mesh", descricao: "Menor latência com vários aparelhos conectados ou cobertura multi-ambientes.", ordem: 2, criterioVerificavel: "Padrão Wi-Fi 6 (AX) ou kits Mesh de 2+ nós." },
    ],
    atributosDefinidos: [
      { codigo: "padrao_wifi", rotulo: "Padrão Wi-Fi", tipo: "enum", opcoesPermitidas: ["Wi-Fi 5 (AC)", "Wi-Fi 6 (AX)"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "portas_gigabit", rotulo: "Portas Gigabit", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "suporta_mesh", rotulo: "Compatível com Mesh", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Presença de portas Ethernet Gigabit para não limitar planos de fibra",
      "Wi-Fi 6 vs. Wi-Fi 5 em casas com muitos celulares e TVs",
      "Possibilidade de expansão em rede Mesh",
    ],
  },

  // 35. IMPRESSORA DOMÉSTICA
  {
    slug: "impressora-domestica",
    nome: "Impressora",
    nomePlural: "Impressoras e Multifuncionais",
    departamentoSlug: "tecnologia-e-eletronicos",
    categoriaSlug: "informatica",
    subcategoriaSlug: "redes-e-armazenamento",
    descricao:
      "Impressoras tanque de tinta e laser monocromáticas avaliadas por conectividade Wi-Fi, duplex e tipo de insumo.",
    status: "ativo",
    escalaNiveis: [
      { slug: "tanque_tinta", rotulo: "Tanque de Tinta (Colorida)", descricao: "Baixo custo por página para trabalhos escolares e fotos ocasionais.", ordem: 1, criterioVerificavel: "Sistema de reservatórios recarregáveis com Wi-Fi." },
      { slug: "laser_mono", rotulo: "Laser Monocromática (Escritório)", descricao: "Velocidade alta em texto P&B e toner sem ressecamento.", ordem: 2, criterioVerificavel: "Tecnologia laser P&B com toner de alto rendimento." },
    ],
    atributosDefinidos: [
      { codigo: "tecnologia_impressao", rotulo: "Tecnologia", tipo: "enum", opcoesPermitidas: ["Tanque de Tinta", "Laser Monocromática"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "wifi_integrado", rotulo: "Conectividade Wi-Fi", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "multifuncional", rotulo: "Multifuncional (scanner)", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Impressão colorida frequente (tanque) vs. texto esporádico/intenso (laser)",
      "Presença de scanner integrado e conexão Wi-Fi Direct",
      "Disponibilidade e rendimento oficial dos refis de tinta/toner",
    ],
  },

  // 36. MICRO-ONDAS
  {
    slug: "micro-ondas",
    nome: "Micro-ondas",
    nomePlural: "Micro-ondas",
    departamentoSlug: "casa-e-cozinha",
    categoriaSlug: "eletrodomesticos",
    subcategoriaSlug: "micro-ondas-e-tratamento-agua",
    descricao:
      "Fornos de micro-ondas residenciais de 20 L a 34 L avaliados por litragem, potência útil, eficiência energética e acabamento.",
    status: "ativo",
    escalaNiveis: [
      { slug: "compacto_20l", rotulo: "Compacto (20 L a 23 L)", descricao: "Atende casais, estúdios e aquecimento diário de pratos padrão.", ordem: 1, criterioVerificavel: "Capacidade até 23 L e selo Procel." },
      { slug: "familia_30l", rotulo: "Família (30 L a 34 L)", descricao: "Comporta travessas maiores com potência entre 900 W e 1400 W.", ordem: 2, criterioVerificavel: "Capacidade ≥ 30 L com trava de segurança e modos pré-programados." },
    ],
    atributosDefinidos: [
      { codigo: "capacidade_litros", rotulo: "Capacidade (L)", tipo: "numero", unidade: "L", filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "potencia_w", rotulo: "Potência (W)", tipo: "numero", unidade: "W", filtravel: false, comparavel: true, ordemComparacao: 2 },
      { codigo: "acabamento", rotulo: "Acabamento", tipo: "enum", opcoesPermitidas: ["Branco", "Espelhado / Inox", "Preto"], filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Medidas internas e externas para nichos de marcenaria",
      "Potência real de micro-ondas vs. potência de consumo",
      "Voltagem (127V ou 220V) e classe energética Procel",
    ],
  },

  // 37. BATEDEIRA / MULTIPROCESSADOR
  {
    slug: "batedeira-multiprocessador",
    nome: "Batedeira e Processador",
    nomePlural: "Batedeiras e Processadores",
    departamentoSlug: "casa-e-cozinha",
    categoriaSlug: "casa-e-cozinha",
    subcategoriaSlug: "preparo-e-batedeiras",
    descricao:
      "Batedeiras planetárias e multiprocessadores de alimentos avaliados por potência, capacidade da tigela e acessórios.",
    status: "ativo",
    escalaNiveis: [
      { slug: "essencial", rotulo: "Uso Doméstico", descricao: "Bolos, cremes e cortes cotidianos com tigela de 2 L a 4,5 L.", ordem: 1, criterioVerificavel: "Potência entre 400 W e 750 W para preparos diários." },
      { slug: "pesado", rotulo: "Massas Pesadas / Multifuncional", descricao: "Planetárias de 700 W+ ou multiprocessadores 3 em 1 acima de 1000 W.", ordem: 2, criterioVerificavel: "Potência ≥ 700 W e batedores metálicos ou múltiplos discos." },
    ],
    atributosDefinidos: [
      { codigo: "categoria_preparo", rotulo: "Tipo", tipo: "enum", opcoesPermitidas: ["Batedeira Planetária", "Multiprocessador", "Mixer / Mini Processador"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "potencia_w", rotulo: "Potência (W)", tipo: "numero", unidade: "W", filtravel: false, comparavel: true, ordemComparacao: 2 },
      { codigo: "capacidade_litros", rotulo: "Tigela (L)", tipo: "numero", unidade: "L", filtravel: false, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Capacidade e material da tigela (plástico vs. aço inox)",
      "Variedade de velocidades e estabilidade na bancada (ventosas)",
      "Voltagem compatível (127V ou 220V)",
    ],
  },

  // 38. ESCOVA DE DENTES ELÉTRICA
  {
    slug: "escova-dente-eletrica",
    nome: "Escova Dental Elétrica",
    nomePlural: "Escovas de Dentes Elétricas",
    departamentoSlug: "beleza-e-cuidados-pessoais",
    categoriaSlug: "beleza",
    subcategoriaSlug: "cabelo-barba-e-higiene",
    descricao:
      "Escovas elétricas oscilantes e sônicas avaliadas por temporizador de 2 minutos, sensor de pressão e bateria.",
    status: "ativo",
    escalaNiveis: [
      { slug: "entrada_pilha", rotulo: "Essencial (Pilha/Básica)", descricao: "Primeiro contato com escovação oscilante ou sônica.", ordem: 1, criterioVerificavel: "Cabeça substituível e proteção contra respingos." },
      { slug: "recarregavel", rotulo: "Recarregável com Sensor", descricao: "Base indutiva/USB, timer de quadrantes e alerta de pressão.", ordem: 2, criterioVerificavel: "Bateria recarregável e timer de 2 minutos integrado." },
    ],
    atributosDefinidos: [
      { codigo: "tecnologia_escova", rotulo: "Movimento", tipo: "enum", opcoesPermitidas: ["Oscilante-Rotatória", "Sônica"], filtravel: true, comparavel: true, ordemComparacao: 1 },
      { codigo: "sensor_pressao", rotulo: "Sensor de pressão", tipo: "booleano", filtravel: true, comparavel: true, ordemComparacao: 2 },
      { codigo: "alimentacao_escova", rotulo: "Alimentação", tipo: "enum", opcoesPermitidas: ["Recarregável", "Pilhas AA"], filtravel: true, comparavel: true, ordemComparacao: 3 },
    ],
    criteriosComparacao: [
      "Disponibilidade e preço dos refis oficiais no Brasil",
      "Sensor de pressão para proteger a gengiva",
      "Duração da bateria e facilidade em viagens",
    ],
  },
]
