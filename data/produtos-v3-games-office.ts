import type { OfertaAfiliado, ProdutoCatalogo } from "@/lib/validators/catalogo"

function ofertasPadrao(termoBusca: string): OfertaAfiliado[] {
  return [
    { lojaId: "mercadolivre", termoBusca, statusLink: "busca_oficial_pendente" },
    { lojaId: "shopee", termoBusca, statusLink: "busca_oficial_pendente" },
    { lojaId: "amazon", termoBusca, statusLink: "busca_oficial_pendente" },
  ]
}

const DATA_V3 = "2026-12-26"

/**
 * Expansão de Catálogo v3 — Games, Escritório & Profissional (45 produtos reais).
 * Zero preços, descontos, notas, avaliações ou testes físicos inventados.
 * Especificações baseadas exclusivamente em fichas oficiais dos fabricantes.
 */
export const produtosV3GamesOffice: ProdutoCatalogo[] = [
  // ===========================================================================
  // 1. TECLADOS MECÂNICOS (5 produtos · teclados)
  // ===========================================================================
  {
    id: "redragon-fizz-k617",
    nome: "Teclado Mecânico Redragon Fizz K617 RGB 60% ABNT2",
    marca: "Redragon",
    modelo: "Fizz K617",
    categoriaSlug: "teclados",
    resumo:
      "Teclado mecânico ultracompacto 60% (61 teclas) em layout ABNT2 nativo para o mercado brasileiro, com switches Outemu hot-swap DIY, keycaps ABS doubleshot e cabo USB-C destacável.",
    idealPara:
      "Jogadores de FPS e setups compactos que querem liberar espaço para o mouse mantendo a tecla Ç em ABNT2.",
    especificacoes: [
      { chave: "Formato / Layout", valor: "60% (61 teclas) · ABNT2" },
      { chave: "Switches / Hot-Swap", valor: "Outemu (Blue, Brown ou Red) · Hot-swap DIY (3 pinos)" },
      { chave: "Conexão", valor: "Cabo USB-C destacável" },
      { chave: "Keycaps / Iluminação", valor: "ABS Doubleshot · RGB Chroma MK.II" },
    ],
    destaquesCurtos: ["60% ABNT2", "Hot-Swap DIY", "USB-C Destacável"],
    pros: [
      "Layout ABNT2 nativo no formato 60% — raro nessa categoria de entrada",
      "Soquete hot-swap DIY permite trocar switches defeituosos sem solda",
      "Cabo USB-C removível facilita transporte para LANs e organização da mesa",
    ],
    contras: [
      "Não possui setas dedicadas nem linha F1–F12 (acessadas via tecla Fn)",
      "Soquetes DIY priorizam compatibilidade com switches de 3 pinos padrão Outemu",
    ],
    ofertas: ofertasPadrao("Teclado Mecanico Redragon Fizz K617 ABNT2"),
    fonteEspecificacoes: "Ficha técnica oficial Redragon Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "hyperx-alloy-origins-core",
    nome: "Teclado Mecânico HyperX Alloy Origins Core TKL RGB",
    marca: "HyperX",
    modelo: "Alloy Origins Core",
    categoriaSlug: "teclados",
    resumo:
      "Teclado tenkeyless (80%) construído com corpo inteiro em alumínio aeronáutico, switches mecânicos HyperX próprios, três ângulos ajustáveis de inclinação e cabo USB-C destacável.",
    idealPara:
      "Quem busca rigidez estrutural em alumínio, formato TKL compacto e switches lineares ou táteis de marca consolidada.",
    especificacoes: [
      { chave: "Formato / Layout", valor: "TKL (80%) · ANSI (padrão US predominante)" },
      { chave: "Switches / Estrutura", valor: "Switches mecânicos HyperX · Corpo em alumínio aeronáutico" },
      { chave: "Conexão", valor: "Cabo USB-C destacável (N-Key Rollover)" },
      { chave: "Ergonomia / RGB", valor: "3 níveis de inclinação · RGB por tecla (NGENUITY)" },
    ],
    destaquesCurtos: ["Alumínio", "TKL 80%", "USB-C Destacável"],
    pros: [
      "Chassi sólido em alumínio aeronáutico elimina flexões durante digitação intensa",
      "Mantém teclas de seta e bloco F1–F12 sem o teclado numérico lateral",
      "Memória interna salva até 3 perfis de iluminação e macros direto no teclado",
    ],
    contras: [
      "Switches soldados (não possui sistema hot-swap)",
      "Versão mais comum no varejo brasileiro está no padrão ANSI (sem Ç)",
    ],
    ofertas: ofertasPadrao("Teclado Mecanico HyperX Alloy Origins Core TKL"),
    fonteEspecificacoes: "Ficha técnica oficial HyperX",
    atualizadoEm: DATA_V3,
  },
  {
    id: "keychron-k2-v2",
    nome: "Teclado Mecânico Sem Fio Keychron K2 V2 75% (Mac/Windows)",
    marca: "Keychron",
    modelo: "K2 V2",
    categoriaSlug: "teclados",
    resumo:
      "Teclado mecânico compacto 75% (84 teclas) com Bluetooth 5.1 para até 3 dispositivos e modo USB-C com fio, chave física dedicada para macOS/Windows e bateria interna de 4.000 mAh.",
    idealPara:
      "Programadores, redatores e usuários híbridos de Mac e Windows que precisam de setas, F1–F12 e conexão sem fio confiável.",
    especificacoes: [
      { chave: "Formato / Layout", valor: "75% (84 teclas) · ANSI (US)" },
      { chave: "Switches", valor: "Gateron G Pro (versão fixa ou hot-swap conforme SKU)" },
      { chave: "Conectividade", valor: "Bluetooth 5.1 (até 3 dispositivos) + Cabo USB-C" },
      { chave: "Bateria / OS", valor: "4.000 mAh · Chave física macOS / Windows" },
    ],
    destaquesCurtos: ["75% Sem Fio", "Mac & Windows", "4.000 mAh"],
    pros: [
      "Alterna entre até 3 dispositivos via Bluetooth e acompanha keycaps para Mac e Windows",
      "Bateria de 4.000 mAh entrega excelente autonomia entre recargas",
      "Formato 75% preserva teclas de função e setas em largura reduzida",
    ],
    contras: [
      "Perfil mais alto do chassi pode pedir apoio de punho para digitação muito longa",
      "Confira no anúncio se o SKU escolhido é a versão hot-swap ou soldada e em padrão ANSI",
    ],
    ofertas: ofertasPadrao("Teclado Mecanico Keychron K2 V2"),
    fonteEspecificacoes: "Ficha técnica oficial Keychron",
    atualizadoEm: DATA_V3,
  },
  {
    id: "logitech-g-pro-x-tkl",
    nome: "Teclado Mecânico Sem Fio Logitech G Pro X TKL Lightspeed",
    marca: "Logitech G",
    modelo: "PRO X TKL LIGHTSPEED",
    categoriaSlug: "teclados",
    resumo:
      "Teclado competitivo TKL (80%) desenvolvido com atletas de esports, com conexão Lightspeed 2,4 GHz (1 ms), Bluetooth e USB-C, keycaps PBT doubleshot e switches mecânicos Logitech GX.",
    idealPara:
      "Jogadores competitivos que buscam baixa latência sem fio de referência, controles de mídia dedicados e keycaps PBT duráveis.",
    especificacoes: [
      { chave: "Formato / Layout", valor: "TKL (80%) · ANSI (US)" },
      { chave: "Switches / Keycaps", valor: "Logitech GX (Linear, Tátil ou Clicky) · PBT Doubleshot" },
      { chave: "Conectividade", valor: "Lightspeed 2,4 GHz (1 ms), Bluetooth e USB-C" },
      { chave: "Bateria / Peso", valor: "Até ~50 horas (RGB ativo) · ~950 g" },
    ],
    destaquesCurtos: ["Lightspeed 1 ms", "PBT Doubleshot", "TKL Sem Fio"],
    pros: [
      "Tri-mode completo com dongle Lightspeed 2,4 GHz de 1 ms e Bluetooth para segundo dispositivo",
      "Keycaps PBT doubleshot resistem ao desgaste e brilho excessivo com uso intenso",
      "Linha de fileira inferior padrão facilita substituição de keycaps e inclui case de transporte",
    ],
    contras: [
      "Switches são soldados de fábrica (diferente do Pro X com fio, não é hot-swap)",
      "Padrão ANSI (US) sem tecla Ç dedicada",
    ],
    ofertas: ofertasPadrao("Teclado Logitech G Pro X TKL Lightspeed"),
    fonteEspecificacoes: "Ficha técnica oficial Logitech G",
    atualizadoEm: DATA_V3,
  },
  {
    id: "akko-3068b-plus",
    nome: "Teclado Mecânico Tri-Mode Akko 3068B Plus 65% RGB",
    marca: "Akko",
    modelo: "3068B Plus",
    categoriaSlug: "teclados",
    resumo:
      "Teclado entusiasta 65% (68 teclas) tri-mode (Bluetooth 5.0, 2,4 GHz e USB-C) com soquetes hot-swap 5 pinos, keycaps PBT, espumas internas de amortecimento acústico e bateria de 1.800 mAh.",
    idealPara:
      "Entusiastas de digitação que querem sensação acústica refinada, personalização fácil de switches e formato 65% com setas.",
    especificacoes: [
      { chave: "Formato / Layout", valor: "65% (68 teclas) · ANSI (US)" },
      { chave: "Switches / Hot-Swap", valor: "Switches Akko CS · Hot-swap 5 pinos (exceto teclas 1/2)" },
      { chave: "Conectividade", valor: "Tri-mode: 2,4 GHz, Bluetooth 5.0 e USB-C" },
      { chave: "Acústica / Bateria", valor: "Espumas internas + keycaps PBT · 1.800 mAh" },
    ],
    destaquesCurtos: ["65% Tri-Mode", "Hot-Swap 5 Pinos", "Keycaps PBT"],
    pros: [
      "Espuma interna de plate e case suaviza o som de digitação logo fora da caixa",
      "Hot-swap de 5 pinos aceita ampla variedade de switches mecânicos MX",
      "Formato 65% mantém teclas de seta dedicadas ocupando quase o espaço de um 60%",
    ],
    contras: [
      "Bateria de 1.800 mAh exige recargas mais frequentes se o RGB ficar no brilho máximo",
      "Teclas 1 e 2 usam soquete de 3 pinos por limitação física perto da porta USB-C",
    ],
    ofertas: ofertasPadrao("Teclado Mecanico Akko 3068B Plus"),
    fonteEspecificacoes: "Ficha técnica oficial Akko Gear",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 2. CONTROLES GAMER (4 produtos · teclados)
  // ===========================================================================
  {
    id: "nintendo-switch-pro-controller",
    nome: "Controle Sem Fio Nintendo Switch Pro Controller (Oficial)",
    marca: "Nintendo",
    modelo: "HAC-013",
    categoriaSlug: "teclados",
    resumo:
      "Controle oficial do Nintendo Switch com ergonomia tradicional, vibração HD Rumble, giroscópio de 6 eixos, leitor NFC para amiibo e bateria interna de 1.300 mAh com até 40 horas de autonomia.",
    idealPara:
      "Donos de Nintendo Switch e Switch OLED que buscam conforto em sessões longas e até 40 horas sem recarregar.",
    especificacoes: [
      { chave: "Compatibilidade", valor: "Nintendo Switch / OLED (também funciona no PC via Steam)" },
      { chave: "Conexão", valor: "Bluetooth 3.0 e cabo USB-C" },
      { chave: "Bateria", valor: "1.300 mAh recarregável (até ~40 horas)" },
      { chave: "Recursos", valor: "HD Rumble, giroscópio 6 eixos e ponto NFC amiibo" },
    ],
    destaquesCurtos: ["Oficial Nintendo", "Até 40 h", "HD Rumble + NFC"],
    pros: [
      "Autonomia de até ~40 horas é referência entre controles oficiais de console",
      "Inclui giroscópio, HD Rumble e leitor NFC nativo para amiibo",
      "Conforto ergonômico superior aos Joy-Con para sessões prolongadas na TV",
    ],
    contras: [
      "Gatilhos ZL/ZR são digitais (sem curso analógico gradual para jogos de corrida)",
      "Atenção a réplicas — verifique sempre vendedor e embalagem oficial Nintendo",
    ],
    ofertas: ofertasPadrao("Controle Nintendo Switch Pro Controller Original"),
    fonteEspecificacoes: "Ficha técnica oficial Nintendo",
    atualizadoEm: DATA_V3,
  },
  {
    id: "gamesir-g7-se",
    nome: "Controle GameSir G7 SE com Fio (Hall Effect · Licenciado Xbox)",
    marca: "GameSir",
    modelo: "G7 SE",
    categoriaSlug: "teclados",
    resumo:
      "Gamepad com fio licenciado oficialmente para Xbox e Windows equipado com analógicos e gatilhos magnéticos Hall Effect (anti-drift), 2 botões traseiros com trava física e polling de até 1.000 Hz no PC.",
    idealPara:
      "Jogadores de Xbox Series/One e PC que priorizam zero drift, resposta imediata com fio e trava física nos botões traseiros.",
    especificacoes: [
      { chave: "Compatibilidade", valor: "Xbox Series X|S, Xbox One e Windows 10/11 (licenciado)" },
      { chave: "Conexão / Polling", valor: "USB-C destacável · Até 1.000 Hz no PC (GameSir Nexus)" },
      { chave: "Sensores", valor: "Analógicos e gatilhos magnéticos Hall Effect" },
      { chave: "Extras", valor: "2 botões traseiros traváveis + faceplate magnética" },
    ],
    destaquesCurtos: ["Licenciado Xbox", "Hall Effect", "Até 1.000 Hz"],
    pros: [
      "Licenciamento oficial Xbox garante funcionamento nativo no console e no Windows",
      "Sensores magnéticos Hall Effect nos analógicos e gatilhos reduzem risco de drift",
      "Faceplate magnética substituível e travas rápidas para desativar os botões traseiros",
    ],
    contras: [
      "Funciona exclusivamente com fio USB-C (não possui Bluetooth ou modo sem fio)",
      "Microfone/headset via P3 pode exigir ajuste no firmware em algumas configurações",
    ],
    ofertas: ofertasPadrao("Controle GameSir G7 SE Hall Effect Xbox PC"),
    fonteEspecificacoes: "Ficha técnica oficial GameSir",
    atualizadoEm: DATA_V3,
  },
  {
    id: "8bitdo-pro-2",
    nome: "Controle Sem Fio 8BitDo Pro 2 Bluetooth (Multiplataforma)",
    marca: "8BitDo",
    modelo: "Pro 2",
    categoriaSlug: "teclados",
    resumo:
      "Controle retrô-moderno com layout simétrico, chave física de 4 modos (Switch, PC X-Input, macOS e Android), 2 botões traseiros programáveis e bateria removível de 1.000 mAh (ou 2 pilhas AA).",
    idealPara:
      "Quem alterna entre Nintendo Switch, PC, emuladores retrô, Android e macOS e prefere D-pad preciso em layout simétrico.",
    especificacoes: [
      { chave: "Compatibilidade", valor: "Switch, Windows (X-Input), macOS, Android e SteamOS" },
      { chave: "Conexão", valor: "Bluetooth e USB-C com fio" },
      { chave: "Alimentação", valor: "Pack 1.000 mAh recarregável removível ou 2× pilhas AA" },
      { chave: "Extras", valor: "2 botões traseiros + 3 perfis via 8BitDo Ultimate Software" },
    ],
    destaquesCurtos: ["Multiplataforma", "Layout Simétrico", "1.000 mAh / AA"],
    pros: [
      "Chave física traseira permite alternar instantaneamente entre 4 plataformas",
      "Aceita tanto a bateria recarregável inclusa quanto pilhas AA comuns em emergência",
      "D-pad direcional em cruz muito bem resolvido para jogos 2D e plataforma",
    ],
    contras: [
      "Confira o lote do anúncio: revisões recentes adicionaram Hall Effect, enquanto lotes clássicos usam analógicos padrão",
      "Não é compatível nativamente com Xbox Series/One ou PS5",
    ],
    ofertas: ofertasPadrao("Controle 8BitDo Pro 2 Bluetooth"),
    fonteEspecificacoes: "Ficha técnica oficial 8BitDo",
    atualizadoEm: DATA_V3,
  },
  {
    id: "logitech-f710-wireless",
    nome: "Controle Sem Fio Logitech F710 (PC 2,4 GHz XInput/DirectInput)",
    marca: "Logitech",
    modelo: "F710",
    categoriaSlug: "teclados",
    resumo:
      "Gamepad clássico sem fio para PC via receptor nano USB 2,4 GHz, com chave seletora entre XInput e DirectInput para jogos modernos e antigos, vibração de motor duplo e alimentação por 2 pilhas AA.",
    idealPara:
      "Usuários de PC que precisam de compatibilidade simples tanto com jogos recentes (XInput) quanto títulos antigos (DirectInput).",
    especificacoes: [
      { chave: "Compatibilidade", valor: "Windows PC (XInput / DirectInput)" },
      { chave: "Conexão", valor: "Sem fio 2,4 GHz via receptor nano USB (incluso)" },
      { chave: "Alimentação", valor: "2 pilhas AA" },
      { chave: "Recursos", valor: "Vibração dupla e D-pad de 4 switches" },
    ],
    destaquesCurtos: ["2,4 GHz PC", "XInput/DirectInput", "Pilhas AA"],
    pros: [
      "Chave física XInput/DirectInput assegura compatibilidade até com jogos clássicos de PC",
      "Dispensa Bluetooth do computador graças ao receptor nano USB 2,4 GHz",
      "Layout simétrico familiar com pegada firme e motor duplo de vibração",
    ],
    contras: [
      "Projeto mais antigo sem Bluetooth, sem entrada P3 e sem analógicos Hall Effect",
      "Gatilhos mais firmes e pesados que os de controles Xbox ou PS5 atuais",
    ],
    ofertas: ofertasPadrao("Controle Sem Fio Logitech F710 PC"),
    fonteEspecificacoes: "Ficha técnica oficial Logitech Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 3. MOUSES GAMER (5 produtos · mouses)
  // ===========================================================================
  {
    id: "logitech-g-pro-x-superlight-2",
    nome: "Mouse Gamer Sem Fio Logitech G Pro X Superlight 2 (60 g)",
    marca: "Logitech G",
    modelo: "PRO X SUPERLIGHT 2",
    categoriaSlug: "mouses",
    resumo:
      "Mouse sem fio de referência em esports com peso de 60 g, sensor óptico HERO 2 (até 44.000 DPI via atualização G HUB), switches híbridos óptico-mecânicos LIGHTFORCE e recarga USB-C.",
    idealPara:
      "Jogadores competitivos de FPS que exigem formato simétrico versátil, 60 g sem furos e rastreamento topo de linha.",
    especificacoes: [
      { chave: "Peso", valor: "60 g (sem furos)" },
      { chave: "Sensor / DPI", valor: "HERO 2 óptico · 100 a 44.000 DPI" },
      { chave: "Conectividade", valor: "Lightspeed 2,4 GHz (sem fio) + recarga USB-C" },
      { chave: "Switches / Formato", valor: "LIGHTFORCE híbridos · Simétrico clássico" },
    ],
    destaquesCurtos: ["60 g Ultraleve", "Sensor HERO 2", "USB-C"],
    pros: [
      "Formato simétrico universal funciona muito bem com pegadas claw, fingertip e palm",
      "Switches híbridos LIGHTFORCE combinam clique tátil com atuação óptica rápida",
      "Corpo sólido de apenas 60 g com atualização para USB-C e taxa de polling ampliada",
    ],
    contras: [
      "Investimento elevado em comparação a opções intermediárias de 50–65 g",
      "Não possui Bluetooth (apenas dongle Lightspeed 2,4 GHz ou cabo USB-C)",
    ],
    ofertas: ofertasPadrao("Mouse Logitech G Pro X Superlight 2"),
    fonteEspecificacoes: "Ficha técnica oficial Logitech G",
    atualizadoEm: DATA_V3,
  },
  {
    id: "razer-viper-v3-hyperspeed",
    nome: "Mouse Gamer Sem Fio Razer Viper V3 HyperSpeed (30K DPI)",
    marca: "Razer",
    modelo: "Viper V3 HyperSpeed",
    categoriaSlug: "mouses",
    resumo:
      "Mouse esports sem fio com o novo molde simétrico de corcunda mais elevada da linha Viper V3, sensor óptico Razer Focus Pro 30K, switches mecânicos Gen-2 e operação por 1 pilha AA.",
    idealPara:
      "Jogadores de pegada claw ou fingertip que querem o sensor Focus Pro 30K e autonomia longa com pilha AA substituível.",
    especificacoes: [
      { chave: "Peso", valor: "82 g (com 1 pilha alcalina AA inclusa)" },
      { chave: "Sensor / DPI", valor: "Razer Focus Pro 30K · Até 30.000 DPI" },
      { chave: "Conectividade", valor: "Razer HyperSpeed 2,4 GHz (sem fio)" },
      { chave: "Formato / Switches", valor: "Simétrico clássico · Razer Gen-2 mecânicos" },
    ],
    destaquesCurtos: ["Focus Pro 30K", "HyperSpeed 2,4G", "Pilha AA"],
    pros: [
      "Sensor Focus Pro 30K traz precisão de referência mesmo em superfícies exigentes",
      "Alimentação por 1 pilha AA entrega longa autonomia e troca em segundos (aceita AAA com adaptador)",
      "Novo formato Viper V3 oferece melhor apoio traseiro para pegada claw",
    ],
    contras: [
      "Peso sobe para 82 g com pilha alcalina AA (mais pesado que modelos com bateria interna)",
      "Não funciona via cabo USB nem Bluetooth — depende do dongle HyperSpeed",
    ],
    ofertas: ofertasPadrao("Mouse Razer Viper V3 HyperSpeed"),
    fonteEspecificacoes: "Ficha técnica oficial Razer",
    atualizadoEm: DATA_V3,
  },
  {
    id: "hyperx-pulsefire-haste-2",
    nome: "Mouse Gamer HyperX Pulsefire Haste 2 Com Fio (53 g · 8K Hz)",
    marca: "HyperX",
    modelo: "Pulsefire Haste 2 Wired",
    categoriaSlug: "mouses",
    resumo:
      "Mouse competitivo ultraleve de 53 g em carcaça sólida (sem colmeia), sensor óptico HyperX 26K, polling rate de até 8.000 Hz via cabo flexível HyperFlex 2 e skates em PTFE virgem.",
    idealPara:
      "Jogadores de FPS que preferem mouse com fio leve (53 g), alta taxa de polling de até 8.000 Hz e zero preocupação com recarga.",
    especificacoes: [
      { chave: "Peso", valor: "53 g (sem cabo) / ~75 g (com cabo)" },
      { chave: "Sensor / DPI", valor: "HyperX 26K óptico · Até 26.000 DPI (650 IPS)" },
      { chave: "Conectividade / Polling", valor: "Com fio HyperFlex 2 · Até 8.000 Hz" },
      { chave: "Formato / Extras", valor: "Simétrico clássico · Grips e skates extras inclusos" },
    ],
    destaquesCurtos: ["53 g Sólido", "8.000 Hz", "HyperX 26K"],
    pros: [
      "Corpo fechado com apenas 53 g evita acúmulo de poeira comum em mouses perfurados",
      "Polling rate de até 8.000 Hz e sensor 26K atendem competições exigentes",
      "Acompanha adesivos grip e jogo extra de pés PTFE na caixa",
    ],
    contras: [
      "Modo 8.000 Hz exige CPU moderna e pode reduzir compatibilidade em jogos antigos",
      "Versão avaliada é com fio (existe versão Wireless separada com peso diferente)",
    ],
    ofertas: ofertasPadrao("Mouse HyperX Pulsefire Haste 2 Com Fio"),
    fonteEspecificacoes: "Ficha técnica oficial HyperX",
    atualizadoEm: DATA_V3,
  },
  {
    id: "attack-shark-x3",
    nome: "Mouse Gamer Sem Fio Attack Shark X3 (49 g · PAW3395)",
    marca: "Attack Shark",
    modelo: "X3",
    categoriaSlug: "mouses",
    resumo:
      "Mouse ultraleve de 49 g com conectividade tri-mode (2,4 GHz, Bluetooth e USB-C), sensor óptico PixArt PAW3395 de até 26.000 DPI (650 IPS · 50 G) e formato simétrico compacto.",
    idealPara:
      "Mãos pequenas a médias e setups competitivos que buscam peso abaixo de 50 g com sensor PAW3395 e tripla conexão.",
    especificacoes: [
      { chave: "Peso", valor: "49 g" },
      { chave: "Sensor / DPI", valor: "PixArt PAW3395 óptico · Até 26.000 DPI (650 IPS)" },
      { chave: "Conectividade", valor: "Tri-mode: 2,4 GHz (1.000 Hz), Bluetooth e USB-C" },
      { chave: "Formato", valor: "Simétrico compacto (destaque para claw/fingertip)" },
    ],
    destaquesCurtos: ["49 g Ultraleve", "PAW3395 26K", "Tri-Mode"],
    pros: [
      "Peso declarado de 49 g sem furos facilita microajustes rápidos em FPS",
      "Combina sensor topo de linha PixArt PAW3395 com conexão tri-mode",
      "Formato compacto encaixa muito bem em pegadas fingertip e mãos menores",
    ],
    contras: [
      "Suporte técnico e garantia no Brasil dependem do revendedor/importador",
      "Pés deslizantes originais e acabamento plástico são mais simples que flagships de esports",
    ],
    ofertas: ofertasPadrao("Mouse Attack Shark X3 PAW3395"),
    fonteEspecificacoes: "Ficha técnica oficial Attack Shark",
    atualizadoEm: DATA_V3,
  },
  {
    id: "logitech-mx-master-3s",
    nome: "Mouse Sem Fio Logitech MX Master 3S (Produtividade · 8K DPI)",
    marca: "Logitech",
    modelo: "MX Master 3S",
    categoriaSlug: "mouses",
    resumo:
      "Referência em produtividade ergonômica para destros com sensor Darkfield de até 8.000 DPI (rastreia até em vidro), cliques silenciosos, roda eletromagnética MagSpeed e roda lateral horizontal.",
    idealPara:
      "Editores de vídeo, programadores, analistas de planilhas e profissionais que usam até 3 computadores e querem conforto máximo.",
    especificacoes: [
      { chave: "Peso", valor: "141 g" },
      { chave: "Sensor / DPI", valor: "Darkfield alta precisão · 200 a 8.000 DPI (funciona em vidro)" },
      { chave: "Conectividade", valor: "Logi Bolt (2,4 GHz) e Bluetooth LE (até 3 dispositivos)" },
      { chave: "Formato / Extras", valor: "Ergonômico (Destro) · MagSpeed + cliques Quiet Click" },
    ],
    destaquesCurtos: ["MagSpeed", "Cliques Silenciosos", "Até 3 PCs"],
    pros: [
      "Roda eletromagnética MagSpeed alterna automaticamente entre rolagem precisa e ultrarrápida",
      "Cliques silenciosos e roda lateral agilizam edição em timeline e planilhas largas",
      "Sensor Darkfield rastreia diretamente sobre mesas de vidro sem mousepad",
    ],
    contras: [
      "Peso de 141 g e polling voltado para escritório não são indicados para FPS competitivo",
      "Formato esculpido exclusivamente para usuários destros",
    ],
    ofertas: ofertasPadrao("Mouse Sem Fio Logitech MX Master 3S"),
    fonteEspecificacoes: "Ficha técnica oficial Logitech Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 4. WEBCAMS E STREAMING (4 produtos · mouses)
  // ===========================================================================
  {
    id: "logitech-streamcam",
    nome: "Webcam Logitech StreamCam Full HD 1080p 60 fps (USB-C)",
    marca: "Logitech",
    modelo: "StreamCam",
    categoriaSlug: "mouses",
    resumo:
      "Webcam Full HD de 60 fps com lente de vidro f/2.0 (campo de visão de 78°), conexão USB 3.1 Tipo-C, enquadramento automático facial por software e suporte para gravação vertical ou horizontal.",
    idealPara:
      "Criadores de conteúdo, professores e streamers que querem imagem fluida de 60 fps e facilidade para alternar vídeo vertical.",
    especificacoes: [
      { chave: "Vídeo / Lente", valor: "Full HD 1080p até 60 fps · Lente de vidro f/2.0 (FOV 78°)" },
      { chave: "Conexão", valor: "Cabo integrado USB 3.1 Gen 1 Tipo-C (1,5 m)" },
      { chave: "Áudio / Privacidade", valor: "Microfone estéreo duplo · Sem tampa física integrada" },
      { chave: "Montagem", valor: "Suporte para monitor + adaptador de tripé (vertical/horizontal)" },
    ],
    destaquesCurtos: ["1080p 60 fps", "USB-C", "Modo Vertical"],
    pros: [
      "Captação em 1080p a 60 fps deixa transmissões e videoaulas muito mais fluidas",
      "Encaixe permite girar fisicamente a câmera para gravar em formato vertical 9:16",
      "Foco automático com rastreamento facial no software Logitech",
    ],
    contras: [
      "Exige porta USB-C no PC/notebook (ou adaptador USB-C para USB-A de boa qualidade)",
      "Não acompanha tampa física deslizante de privacidade",
    ],
    ofertas: ofertasPadrao("Webcam Logitech StreamCam 1080p 60fps USB-C"),
    fonteEspecificacoes: "Ficha técnica oficial Logitech Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "elgato-wave-3",
    nome: "Microfone Condensador USB Elgato Wave:3 (24-bit/96 kHz)",
    marca: "Elgato",
    modelo: "Wave:3",
    categoriaSlug: "mouses",
    resumo:
      "Microfone condensador USB-C cardioide de 17 mm com gravação 24-bit/96 kHz, tecnologia anti-distorção Clipguard, mute capacitivo no topo e mixer digital completo pelo software Wave Link.",
    idealPara:
      "Streamers, podcasters e criadores que precisam de controle rápido de ganho e roteamento profissional de múltiplos canais de áudio.",
    especificacoes: [
      { chave: "Cápsula / Padrão", valor: "Condensador eletreto 17 mm · Padrão cardioide" },
      { chave: "Qualidade", valor: "24-bit / 96 kHz · 70 Hz – 20 kHz · Clipguard" },
      { chave: "Controles", valor: "Botão giratório multifuncional + tap-to-mute capacitivo" },
      { chave: "Conexões", valor: "USB-C + saída P2 (3,5 mm) sem latência" },
    ],
    destaquesCurtos: ["24-bit/96 kHz", "Clipguard", "Wave Link"],
    pros: [
      "Tecnologia Clipguard evita estouro de áudio mesmo em picos repentinos de volume",
      "Botão frontal alterna entre ganho, volume do fone e mixagem mic/PC com facilidade",
      "Software Wave Link atua como um verdadeiro mixer digital sem exigir interface externa",
    ],
    contras: [
      "Capta apenas no padrão polar cardioide (focado em uma pessoa à frente)",
      "Braço articulado e shock mount são vendidos separadamente",
    ],
    ofertas: ofertasPadrao("Microfone USB Elgato Wave 3"),
    fonteEspecificacoes: "Ficha técnica oficial Elgato",
    atualizadoEm: DATA_V3,
  },
  {
    id: "hyperx-quadcast-s",
    nome: "Microfone Condensador USB HyperX QuadCast S RGB",
    marca: "HyperX",
    modelo: "QuadCast S",
    categoriaSlug: "mouses",
    resumo:
      "Microfone USB com 4 padrões polares selecionáveis (estéreo, omnidirecional, cardioide e bidirecional), shock mount antivibração integrado, pop filter interno, mute por toque e iluminação RGB.",
    idealPara:
      "Streamers, entrevistas a duas pessoas e chamadas no Discord que desejam kit pronto sem comprar shock mount à parte.",
    especificacoes: [
      { chave: "Cápsula / Padrões", valor: "3 condensadores 14 mm · 4 padrões polares selecionáveis" },
      { chave: "Qualidade", valor: "16-bit / 48 kHz · 20 Hz – 20 kHz" },
      { chave: "Controles / Extras", valor: "Tap-to-mute LED, dial de ganho e shock mount incluso" },
      { chave: "Conexões", valor: "USB-C para USB + saída P2 (3,5 mm) para monitoramento" },
    ],
    destaquesCurtos: ["4 Padrões Polares", "Shock Mount Incluso", "Tap-to-Mute"],
    pros: [
      "Já vem completo na caixa com base, suporte antivibração (shock mount) e pop filter interno",
      "Quatro padrões polares atendem gravação solo, podcasts e entrevistas presenciais",
      "Botão de mute por toque no topo com LED claro evita falar mutado ao vivo",
    ],
    contras: [
      "Gravação limitada a 16-bit / 48 kHz (suficiente para streaming, inferior ao Wave:3 em estúdio)",
      "Corpo grande exige cuidado ao posicionar no monitor para não obstruir a visão",
    ],
    ofertas: ofertasPadrao("Microfone HyperX QuadCast S RGB USB"),
    fonteEspecificacoes: "Ficha técnica oficial HyperX",
    atualizadoEm: DATA_V3,
  },
  {
    id: "razer-kiyo-pro",
    nome: "Webcam Razer Kiyo Pro Full HD 60 fps (Sensor Sony STARVIS)",
    marca: "Razer",
    modelo: "Kiyo Pro",
    categoriaSlug: "mouses",
    resumo:
      "Webcam USB 3.0 equipada com sensor CMOS Sony STARVIS de 1/2,8\" para alta performance em baixa iluminação, vídeo 1080p 60 fps (ou 30 fps HDR), campo de visão ajustável (80°/90°/103°) e tampa de privacidade.",
    idealPara:
      "Setups com pouca iluminação ambiente ou iluminação RGB onde webcams comuns ficam granuladas.",
    especificacoes: [
      { chave: "Sensor / Vídeo", valor: "Sony STARVIS 1/2,8\" · 1080p 60 fps (HDR em 30 fps)" },
      { chave: "Campo de Visão", valor: "Ajustável em 80°, 90° ou 103°" },
      { chave: "Privacidade / Conexão", valor: "Tampa física encaixável + cabo USB 3.0 destacável" },
      { chave: "Áudio", valor: "Microfone omnidirecional integrado" },
    ],
    destaquesCurtos: ["Sony STARVIS", "FOV 80°–103°", "1080p 60 fps"],
    pros: [
      "Sensor grande Sony STARVIS entrega imagem muito mais limpa em ambientes pouco iluminados",
      "Permite escolher ângulo aberto (103°) ou fechado (80°) direto no software",
      "Cabo USB 3.0 destacável facilita substituição e inclui tampa física de privacidade",
    ],
    contras: [
      "Exige porta USB 3.0 para atingir vídeo sem compressão em alta qualidade",
      "HDR funciona apenas até 30 fps (não em 60 fps simultâneos)",
    ],
    ofertas: ofertasPadrao("Webcam Razer Kiyo Pro 1080p 60fps"),
    fonteEspecificacoes: "Ficha técnica oficial Razer",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 5. HEADSETS GAMER (7 produtos · headsets)
  // ===========================================================================
  {
    id: "hyperx-cloud-iii",
    nome: "Headset Gamer HyperX Cloud III (Drivers 53 mm · P3/USB-C/USB-A)",
    marca: "HyperX",
    modelo: "Cloud III",
    categoriaSlug: "headsets",
    resumo:
      "Evolução da icônica linha Cloud com drivers dinâmicos angulados de 53 mm, espuma de memória confortável, estrutura metálica reforçada, microfone destacável de 10 mm com LED mute e adaptadores P3, USB-C e USB-A.",
    idealPara:
      "Jogadores que buscam conforto para longas sessões, construção metálica durável e compatibilidade plug-and-play em PC e consoles.",
    especificacoes: [
      { chave: "Drivers / Peso", valor: "53 mm angulados de neodímio · 308 g (320 g c/ mic)" },
      { chave: "Conexões", valor: "P3 (3,5 mm) + adaptador USB-C e USB-A na caixa" },
      { chave: "Microfone", valor: "Destacável (10 mm) com LED indicador de mute" },
      { chave: "Construção", valor: "Arco e garfos metálicos + espuma viscoelástica" },
    ],
    destaquesCurtos: ["Drivers 53 mm", "P3 + USB-C/A", "Arco Metálico"],
    pros: [
      "Acompanha conexão P3, USB-C e adaptador USB-A, atendendo PC, PS5, Xbox e Switch",
      "Drivers angulados de 53 mm aliados à tradicional espuma macia da linha Cloud",
      "Microfone destacável atualizado com filtro pop em malha metálica e LED de mute",
    ],
    contras: [
      "Cabo fixo (não removível) e peso de 320 g com microfone acoplado",
      "Sem conexão sem fio nesta versão com fio",
    ],
    ofertas: ofertasPadrao("Headset Gamer HyperX Cloud III"),
    fonteEspecificacoes: "Ficha técnica oficial HyperX",
    atualizadoEm: DATA_V3,
  },
  {
    id: "logitech-g435-lightspeed",
    nome: "Headset Gamer Sem Fio Logitech G435 Lightspeed + Bluetooth (165 g)",
    marca: "Logitech G",
    modelo: "G435 LIGHTSPEED",
    categoriaSlug: "headsets",
    resumo:
      "Headset sem fio ultraleve de apenas 165 g com dupla conectividade (Lightspeed 2,4 GHz + Bluetooth), drivers de 40 mm, microfones beamforming integrados sem haste e até 18 horas de autonomia.",
    idealPara:
      "Quem busca liberdade sem fio com peso mínimo para alternar facilmente entre PC, PS5 e smartphone.",
    especificacoes: [
      { chave: "Drivers / Peso", valor: "40 mm · 165 g (ultraleve)" },
      { chave: "Conexão", valor: "Lightspeed 2,4 GHz (dongle USB) + Bluetooth" },
      { chave: "Microfone", valor: "Duplo beamforming integrado (sem haste externa)" },
      { chave: "Bateria", valor: "Até 18 horas (recarga USB-C)" },
    ],
    destaquesCurtos: ["165 g Ultraleve", "2,4 GHz + BT", "Até 18 h"],
    pros: [
      "Apenas 165 g — um dos headsets sem fio mais leves do mercado, ótimo para uso prolongado",
      "Alternância rápida entre dongle Lightspeed 2,4 GHz (PC/PS5) e Bluetooth (celular)",
      "Almofadas em tecido respirável reduzem acúmulo de calor",
    ],
    contras: [
      "Microfones integrados nas conchas captam mais som ambiente do que hastes dedicadas",
      "Construção toda em plástico leve e sem entrada P3 com fio",
    ],
    ofertas: ofertasPadrao("Headset Sem Fio Logitech G435 Lightspeed"),
    fonteEspecificacoes: "Ficha técnica oficial Logitech G",
    atualizadoEm: DATA_V3,
  },
  {
    id: "razer-blackshark-v2-x",
    nome: "Headset Gamer Razer BlackShark V2 X (Drivers 50 mm · 240 g)",
    marca: "Razer",
    modelo: "BlackShark V2 X",
    categoriaSlug: "headsets",
    resumo:
      "Headset leve (240 g) voltado a esports com drivers Razer TriForce de 50 mm, microfone cardioide HyperClear, bom isolamento passivo nas conchas fechadas e conexão universal P3 (3,5 mm).",
    idealPara:
      "Jogadores competitivos com orçamento enxuto que valorizam leveza, isolamento acústico passivo e drivers de 50 mm.",
    especificacoes: [
      { chave: "Drivers / Peso", valor: "50 mm Razer TriForce · 240 g" },
      { chave: "Conexão", valor: "P3 (3,5 mm) analógico universal" },
      { chave: "Microfone", valor: "Cardioide HyperClear fixo (flexível)" },
      { chave: "Construção", valor: "Conchas fechadas com espuma de memória" },
    ],
    destaquesCurtos: ["240 g Leve", "Drivers 50 mm", "P3 Universal"],
    pros: [
      "Excelente leveza (240 g) e vedação passiva contra ruídos externos",
      "Drivers TriForce de 50 mm com foco em clareza de passos e médios em jogos",
      "Conexão P3 compatível diretamente com PC, PlayStation, Xbox e Switch",
    ],
    contras: [
      "Microfone não é destacável e o controle de volume fica atrás da concha esquerda",
      "Audio espacial 7.1 virtual é compatível apenas com Windows 64-bit",
    ],
    ofertas: ofertasPadrao("Headset Gamer Razer BlackShark V2 X"),
    fonteEspecificacoes: "Ficha técnica oficial Razer",
    atualizadoEm: DATA_V3,
  },
  {
    id: "steelseries-arctis-nova-1",
    nome: "Headset Gamer SteelSeries Arctis Nova 1 (236 g · P3)",
    marca: "SteelSeries",
    modelo: "Arctis Nova 1",
    categoriaSlug: "headsets",
    resumo:
      "Headset leve (236 g) com sistema de ajuste ComfortMAX (4 pontos + faixa elástica suspensa), drivers de neodímio de 40 mm, microfone retrátil ClearCast Gen 2 e conexão P3 universal.",
    idealPara:
      "Quem busca distribuição de peso por faixa suspensa elástica e microfone que recolhe totalmente dentro da concha.",
    especificacoes: [
      { chave: "Drivers / Peso", valor: "40 mm neodímio customizados · 236 g" },
      { chave: "Conexão", valor: "P3 (3,5 mm) com cabo destacável" },
      { chave: "Microfone", valor: "ClearCast Gen 2 retrátil" },
      { chave: "Ergonomia", valor: "ComfortMAX (faixa elástica) + conchas giratórias" },
    ],
    destaquesCurtos: ["236 g Leve", "Mic Retrátil", "Cabo Destacável"],
    pros: [
      "Microfone retrátil some completamente dentro da concha para uso fora do PC",
      "Faixa suspensa estilo ski goggle distribui o peso uniformemente sem pressionar o topo da cabeça",
      "Cabo P3 destacável facilita reposição em caso de desgaste",
    ],
    contras: [
      "Drivers de 40 mm e estrutura plástica priorizam leveza acima de graves profundos",
      "Software Sonar para equalização paramétrica é exclusivo de PC Windows",
    ],
    ofertas: ofertasPadrao("Headset SteelSeries Arctis Nova 1"),
    fonteEspecificacoes: "Ficha técnica oficial SteelSeries",
    atualizadoEm: DATA_V3,
  },
  {
    id: "corsair-hs55-stereo",
    nome: "Headset Gamer Corsair HS55 Stereo (Drivers 50 mm · 273 g)",
    marca: "Corsair",
    modelo: "HS55 Stereo",
    categoriaSlug: "headsets",
    resumo:
      "Headset estéreo multiplataforma de 273 g com drivers de neodímio de 50 mm, microfone omnidirecional flip-to-mute, almofadas em couro sintético com espuma viscoelástica e conector P3 (3,5 mm).",
    idealPara:
      "Quem deseja visual discreto, ajuste prático flip-to-mute e compatibilidade direta com consoles, PC e celular.",
    especificacoes: [
      { chave: "Drivers / Peso", valor: "50 mm neodímio · 273 g" },
      { chave: "Conexão", valor: "P3 (3,5 mm) + adaptador Y P2 (conforme região)" },
      { chave: "Microfone", valor: "Omnidirecional fixo com flip-to-mute" },
      { chave: "Construção", valor: "Arco ajustável acolchoado + espuma viscoelástica" },
    ],
    destaquesCurtos: ["Drivers 50 mm", "Flip-to-Mute", "273 g"],
    pros: [
      "Visual limpo e discreto funciona bem tanto em jogos quanto em videochamadas",
      "Levantar a haste do microfone ativa o mute automaticamente com feedback prático",
      "Conchas confortáveis com bom encaixe e 273 g de peso equilibrado",
    ],
    contras: [
      "Microfone não é removível e possui padrão omnidirecional",
      "Estrutura externa predominantemente plástica",
    ],
    ofertas: ofertasPadrao("Headset Gamer Corsair HS55 Stereo"),
    fonteEspecificacoes: "Ficha técnica oficial Corsair",
    atualizadoEm: DATA_V3,
  },
  {
    id: "astro-a10-gen-2",
    nome: "Headset Gamer Astro A10 Gen 2 (246 g · Flip-to-Mute)",
    marca: "ASTRO Gaming",
    modelo: "A10 Gen 2",
    categoriaSlug: "headsets",
    resumo:
      "Segunda geração do headset de entrada da linha ASTRO/Logitech G com arco altamente flexível resistente a torções, drivers dinâmicos de 32 mm, cabo P3 removível com controle de volume e microfone flip-to-mute.",
    idealPara:
      "Jogadores de console e uso intenso doméstico que priorizam durabilidade mecânica e cabo P3 substituível.",
    especificacoes: [
      { chave: "Drivers / Peso", valor: "32 mm dinâmicos · 246 g" },
      { chave: "Conexão", valor: "Cabo P3 (3,5 mm) removível com volume inline" },
      { chave: "Microfone", valor: "Unidirecional fixo flip-to-mute" },
      { chave: "Construção", valor: "Arco flexível + almofadas substituíveis" },
    ],
    destaquesCurtos: ["246 g", "Cabo Removível", "Arco Flexível"],
    pros: [
      "Cabo P3 destacável e almofadas substituíveis prolongam a vida útil do produto",
      "Arco flexível aguenta torções acidentais melhor que hastes rígidas baratas",
      "Microfone unidirecional com função prática de silenciar ao levantar a haste",
    ],
    contras: [
      "Drivers de 32 mm e conchas menores podem apertar quem tem orelhas maiores",
      "Microfone não se destaca completamente do chassi",
    ],
    ofertas: ofertasPadrao("Headset Astro A10 Gen 2"),
    fonteEspecificacoes: "Ficha técnica oficial Logitech G / ASTRO",
    atualizadoEm: DATA_V3,
  },
  {
    id: "logitech-g733-lightspeed",
    nome: "Headset Gamer Sem Fio Logitech G733 Lightspeed RGB (278 g)",
    marca: "Logitech G",
    modelo: "G733 LIGHTSPEED",
    categoriaSlug: "headsets",
    resumo:
      "Headset wireless 2,4 GHz de 278 g com drivers PRO-G de 40 mm, faixa suspensa elástica reversível, microfone destacável com suporte Blue VO!CE via G HUB e iluminação LIGHTSYNC RGB frontal.",
    idealPara:
      "Criadores e jogadores de PC/PS5 que buscam conforto leve com suspensão elástica, microfone destacável e áudio sem fio estável.",
    especificacoes: [
      { chave: "Drivers / Peso", valor: "40 mm PRO-G · 278 g" },
      { chave: "Conexão", valor: "Lightspeed 2,4 GHz (dongle USB · até 20 m)" },
      { chave: "Microfone", valor: "Destacável (suporte Blue VO!CE no G HUB)" },
      { chave: "Bateria / Extras", valor: "Recarga USB-C · Até ~29 h (sem RGB) / ~20 h (c/ RGB)" },
    ],
    destaquesCurtos: ["Lightspeed 2,4G", "Blue VO!CE", "278 g"],
    pros: [
      "Suspensão em faixa elástica combinada a almofadas de tecido gera pouco cansaço em horas de uso",
      "Filtros Blue VO!CE no software G HUB refinam bastante a voz para Discord e lives",
      "Microfone destacável e conexão wireless 2,4 GHz estável",
    ],
    contras: [
      "Não possui conexão Bluetooth nem cabo P3 analógico para uso em Xbox/celular",
      "Isolamento acústico passivo é moderado devido às almofadas em tecido macio",
    ],
    ofertas: ofertasPadrao("Headset Sem Fio Logitech G733 Lightspeed"),
    fonteEspecificacoes: "Ficha técnica oficial Logitech G",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 6. CADEIRAS ERGONÔMICAS (4 produtos · escritorio)
  // ===========================================================================
  {
    id: "flexform-tecton",
    nome: "Cadeira Ergonômica Flexform Tecton (NR-17 · Garantia 5 Anos)",
    marca: "Flexform",
    modelo: "Tecton",
    categoriaSlug: "escritorio",
    resumo:
      "Cadeira ergonômica corporativa fabricada no Brasil com conformidade NR-17 e ABNT, encosto em tela mesh respirável, suporte lombar ajustável, suporte até 136 kg e garantia oficial de 5 anos.",
    idealPara:
      "Profissionais de home office e escritórios que priorizam certificações nacionais, suporte até 136 kg e 5 anos de garantia Flexform.",
    especificacoes: [
      { chave: "Capacidade / Norma", valor: "Até 136 kg · Conforme NR-17 e ABNT" },
      { chave: "Revestimento", valor: "Encosto em tela mesh + assento em espuma injetada" },
      { chave: "Ajustes", valor: "Apoio lombar, braços reguláveis e inclinação do encosto" },
      { chave: "Garantia", valor: "5 anos de garantia oficial Flexform" },
    ],
    destaquesCurtos: ["NR-17 + ABNT", "Até 136 kg", "Garantia 5 Anos"],
    pros: [
      "5 anos de garantia oficial com assistência consolidada no Brasil",
      "Conformidade comprovada com NR-17 e suporte estrutural de até 136 kg",
      "Encosto em tela respirável reduz calor em jornadas prolongadas",
    ],
    contras: [
      "Design corporativo sóbrio e opções de cor/encosto variam conforme o SKU",
      "Verifique se o modelo selecionado inclui apoio de cabeça (Tecton Unique vs. padrão)",
    ],
    ofertas: ofertasPadrao("Cadeira Ergonomica Flexform Tecton"),
    fonteEspecificacoes: "Ficha técnica oficial Flexform Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "elements-vertta",
    nome: "Cadeira Ergonômica Elements Vertta (Tela Mesh · 150 kg)",
    marca: "Elements",
    modelo: "Vertta",
    categoriaSlug: "escritorio",
    resumo:
      "Cadeira ergonômica projetada segundo a NR-17 com revestimento em tela mesh de alta ventilação, pistão Classe 4, suporte estrutural de até 150 kg e apoios ajustáveis para lombar e cabeça.",
    idealPara:
      "Quem busca máxima ventilação em tela mesh, capacidade de até 150 kg e visual moderno para setups de trabalho.",
    especificacoes: [
      { chave: "Capacidade / Norma", valor: "Até 150 kg · Conforme NR-17 · Pistão Classe 4" },
      { chave: "Revestimento", valor: "Tela Mesh respirável" },
      { chave: "Ajustes", valor: "Lombar, apoio de cabeça e braços 3D (conforme versão)" },
      { chave: "Garantia", valor: "1 a 2 anos padrão (verifique extensão cadastral)" },
    ],
    destaquesCurtos: ["Até 150 kg", "Pistão Classe 4", "Tela Mesh"],
    pros: [
      "Capacidade estrutural declarada de até 150 kg com base reforçada",
      "Tela mesh oferece alta circulação de ar para ambientes quentes sem ar-condicionado",
      "Diferentes edições (Vertta, Pro e Special) permitem escolher recursos extras",
    ],
    contras: [
      "Garantia padrão inicial menor que a da Flexform Tecton sem cadastro promocional",
      "Confira exatamente as especificações de braço/assento entre Vertta padrão e Pro",
    ],
    ofertas: ofertasPadrao("Cadeira Ergonomica Elements Vertta"),
    fonteEspecificacoes: "Ficha técnica oficial Elements Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "comfy-ergopro",
    nome: "Cadeira Ergonômica Comfy ErgoPro (Mesh · NR-17 · BIFMA)",
    marca: "Comfy",
    modelo: "ErgoPro",
    categoriaSlug: "escritorio",
    resumo:
      "Cadeira ergonômica em tela mesh com pistão Classe 4 certificado (BIFMA/SGS e NR-17), suporte máximo de 150 kg (130 kg recomendado para uso ideal) e amplo pacote de ajustes de ergonomia.",
    idealPara:
      "Usuários que passam mais de 8 horas sentados e procuram ajustes completos com certificações BIFMA e NR-17.",
    especificacoes: [
      { chave: "Capacidade / Norma", valor: "Máx. 150 kg (130 kg recomendado) · NR-17 / BIFMA" },
      { chave: "Revestimento", valor: "Tela Mesh de alta respirabilidade" },
      { chave: "Ajustes", valor: "Braços 3D, apoio lombar e inclinação com trava" },
      { chave: "Pistão", valor: "Pistão a gás Classe 4 certificado SGS" },
    ],
    destaquesCurtos: ["NR-17 + BIFMA", "Pistão Classe 4", "Tela Mesh"],
    pros: [
      "Reúne certificações BIFMA, SGS e conformidade NR-17 em uma única estrutura",
      "Ajustes abrangentes de altura, braços e reclínio ajudam a adaptar à estatura",
      "Tela mesh mantém conforto térmico em dias quentes",
    ],
    contras: [
      "Peso máximo recomendado de ergonomia (130 kg) é inferior ao limite estrutural (150 kg)",
      "Requer montagem manual completa na entrega (manual incluso)",
    ],
    ofertas: ofertasPadrao("Cadeira Ergonomica Comfy ErgoPro"),
    fonteEspecificacoes: "Ficha técnica oficial Comfy Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "dt3-vita",
    nome: "Cadeira Ergonômica DT3 Vita (Tela Mesh · NR-17 · 120 kg)",
    marca: "DT3",
    modelo: "Vita",
    categoriaSlug: "escritorio",
    resumo:
      "Cadeira ergonômica acessível em tela mesh conforme a NR-17, projetada para uso doméstico diário com suporte máximo de 120 kg (recomendado até 100 kg) e garantia oficial de 1 ano.",
    idealPara:
      "Estudantes e home offices enxutos que querem sair de cadeiras comuns para uma tela mesh NR-17.",
    especificacoes: [
      { chave: "Capacidade / Norma", valor: "Máx. 120 kg (recomendado 100 kg) · NR-17" },
      { chave: "Revestimento", valor: "Encosto em Tela Mesh + assento em espuma" },
      { chave: "Ajustes", valor: "Altura, mecanismo relax/trava e apoio lombar" },
      { chave: "Garantia", valor: "1 ano oficial DT3 (3 meses legal + 9 meses contratual)" },
    ],
    destaquesCurtos: ["NR-17", "Tela Mesh", "Até 120 kg"],
    pros: [
      "Traz encosto em tela mesh e conformidade NR-17 na linha de entrada ergonômica",
      "Compacta, encaixa bem em escrivaninhas de quartos e apartamentos pequenos",
      "Suporte e linha nacional DT3 com peças identificadas por categoria no manual",
    ],
    contras: [
      "Ajustes mais simples (como braços) frente a linhas superiores como Tecton ou ErgoPro",
      "Garantia total de 1 ano, abaixo dos 5 anos oferecidos pela Flexform",
    ],
    ofertas: ofertasPadrao("Cadeira Ergonomica DT3 Vita"),
    fonteEspecificacoes: "Ficha técnica oficial DT3 Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 7. SUPORTES ERGONÔMICOS (3 produtos · escritorio)
  // ===========================================================================
  {
    id: "nb-north-bayou-f80",
    nome: "Suporte Articulado com Pistão a Gás North Bayou NB F80 (VESA)",
    marca: "North Bayou",
    modelo: "NB F80",
    categoriaSlug: "escritorio",
    resumo:
      "Clássico braço articulado com pistão a gás para monitores de 17\" a 30\" com peso entre 2 kg e 9 kg, compatível com furação VESA 75×75 e 100×100 mm, rotação 360° e organizador de cabos.",
    idealPara:
      "Quem deseja liberar espaço na mesa, ajustar altura/distância com um toque e usar o monitor na vertical ou horizontal.",
    especificacoes: [
      { chave: "Aplicação / Telas", valor: "1 Monitor de 17\" a 30\" (VESA 75×75 e 100×100)" },
      { chave: "Capacidade de Carga", valor: "2 kg a 9 kg (pistão a gás regulável)" },
      { chave: "Movimentos", valor: "Rotação 360° (retrato/paisagem), inclinação e avanço" },
      { chave: "Instalação", valor: "Morsa de borda ou furo passa-fios na mesa" },
    ],
    destaquesCurtos: ["2 a 9 kg", "Pistão a Gás", "VESA 75/100"],
    pros: [
      "Ampla compatibilidade com monitores de 17\" a 30\" entre 2 kg e 9 kg",
      "Canaleta interna esconde os cabos de energia e HDMI ao longo do braço",
      "Permite instalar por morsa sem precisar furar o tampo da escrivaninha",
    ],
    contras: [
      "Monitores ultraleves abaixo de 2 kg fazem o braço subir sozinho sem contrapeso",
      "Verifique a espessura da borda e se há travessa metálica atrás da sua mesa",
    ],
    ofertas: ofertasPadrao("Suporte Articulado North Bayou NB F80"),
    fonteEspecificacoes: "Ficha técnica oficial North Bayou",
    atualizadoEm: DATA_V3,
  },
  {
    id: "octoo-uptable",
    nome: "Suporte Portátil para Notebook em Aço Octoo Uptable (até 4 kg)",
    marca: "Octoo",
    modelo: "Uptable",
    categoriaSlug: "escritorio",
    resumo:
      "Suporte brasileiro fabricado em aço resistente e dobrável para elevar notebooks ou tablets de 7\" a 21\" (até 4 kg), favorecendo postura ergonômica e melhor circulação de ar sob o equipamento.",
    idealPara:
      "Estudantes e trabalhadores em home office ou viagem que usam teclado/mouse externos com o notebook elevado.",
    especificacoes: [
      { chave: "Aplicação", valor: "Notebooks e tablets de 7\" a 21\"" },
      { chave: "Carga Máxima", valor: "Até 4 kg" },
      { chave: "Material", valor: "Aço com acabamento anticorrosivo e apoios emborrachados" },
      { chave: "Portabilidade", valor: "Estrutura dobrável plana (fácil de levar na mochila)" },
    ],
    destaquesCurtos: ["Até 4 kg", "Aço Dobrável", "Ventilação Livre"],
    pros: [
      "Estrutura aberta em aço mantém as saídas de ar inferiores do notebook desobstruídas",
      "Dobra de forma compacta para transportar facilmente em mochila de trabalho",
      "Acompanha ponteiras/apoios para evitar riscos na base do aparelho",
    ],
    contras: [
      "Para digitar com conforto após elevar a tela, é recomendável usar teclado e mouse externos",
      "Não possui cooler ativo nem ajustes micrométricos de altura como um braço a gás",
    ],
    ofertas: ofertasPadrao("Suporte Notebook Octoo Uptable"),
    fonteEspecificacoes: "Ficha técnica oficial Octoo Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "elg-f90n-suporte-pistao",
    nome: "Suporte Articulado a Gás ELG F90N para Monitor 17\"–35\" (USB 3.0)",
    marca: "ELG",
    modelo: "F90N",
    categoriaSlug: "escritorio",
    resumo:
      "Braço articulado de maior alcance com pistão a gás da ELG para telas de 17\" a 35\" (2 kg a 9 kg), compatível com VESA 75/100 e portas USB integradas na base para conexão rápida de periféricos.",
    idealPara:
      "Monitores ultrawide até 35\" (dentro de 9 kg) e setups de mesa que aproveitam extensões USB na própria base do suporte.",
    especificacoes: [
      { chave: "Aplicação / Telas", valor: "1 Monitor 17\" a 35\" (VESA 75×75 e 100×100)" },
      { chave: "Capacidade de Carga", valor: "2 kg a 9 kg (pistão a gás)" },
      { chave: "Extras", valor: "Portas USB na base + organizador de cabos integrado" },
      { chave: "Instalação", valor: "Morsa ou furação no tampo da mesa" },
    ],
    destaquesCurtos: ["17\" a 35\"", "2 a 9 kg", "Base c/ USB"],
    pros: [
      "Suporta monitores maiores (até 35\" respeitando o limite de 9 kg sem base original)",
      "Portas USB integradas na base facilitam plugar pendrives ou receptores de mouse",
      "Marca nacional com ampla disponibilidade e manual em português",
    ],
    contras: [
      "Monitores curvos muito projetados para frente podem exigir aperto máximo do pistão",
      "Ocupa um pouco mais de profundidade traseira que o F80N em mesas encostadas na parede",
    ],
    ofertas: ofertasPadrao("Suporte Articulado ELG F90N Pistao a Gas"),
    fonteEspecificacoes: "Ficha técnica oficial ELG Brasil",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 8. ACESSÓRIOS HOME OFFICE (3 produtos · escritorio)
  // ===========================================================================
  {
    id: "logitech-mx-keys-mini",
    nome: "Teclado Sem Fio Logitech MX Keys Mini (Iluminação Inteligente)",
    marca: "Logitech",
    modelo: "MX Keys Mini",
    categoriaSlug: "escritorio",
    resumo:
      "Teclado compacto de perfil baixo com teclas côncavas Perfect Stroke, retroiluminação inteligente ativada por sensor de proximidade das mãos, conexão Bluetooth LE (até 3 dispositivos) e bateria de 1.500 mAh USB-C.",
    idealPara:
      "Quem trabalha com notebook elevado, Mac/Windows/iPad ou múltiplos computadores e quer digitação silenciosa e precisa.",
    especificacoes: [
      { chave: "Dimensões / Peso", valor: "296 × 132 × 21 mm · 506,4 g" },
      { chave: "Conectividade", valor: "Bluetooth Low Energy (Easy-Switch até 3 dispositivos)" },
      { chave: "Bateria", valor: "1.500 mAh USB-C (até 10 dias c/ luz ou 5 meses sem luz)" },
      { chave: "Extras", valor: "Retroiluminação inteligente + teclas Emoji e Mute Mic" },
    ],
    destaquesCurtos: ["Perfil Baixo", "Até 3 Dispositivos", "USB-C"],
    pros: [
      "Iluminação branca inteligente acende ao aproximar as mãos e adapta o brilho ao ambiente",
      "Atalhos dedicados para mutar microfone em reuniões, ditado e emojis",
      "Construção sólida em chapa metálica com digitação firme e silenciosa",
    ],
    contras: [
      "Não inclui o receptor USB Logi Bolt na embalagem padrão (vendido à parte)",
      "Sem teclado numérico dedicado e formato compacto exige adaptação inicial",
    ],
    ofertas: ofertasPadrao("Teclado Sem Fio Logitech MX Keys Mini"),
    fonteEspecificacoes: "Ficha técnica oficial Logitech Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "logitech-lift-vertical",
    nome: "Mouse Ergonômico Vertical Sem Fio Logitech Lift (57°)",
    marca: "Logitech",
    modelo: "Lift Vertical",
    categoriaSlug: "escritorio",
    resumo:
      "Mouse ergonômico vertical com inclinação de 57° para postura natural de aperto de mão, cliques silenciosos, roda SmartWheel, dupla conexão (Logi Bolt + Bluetooth) e até 24 meses com 1 pilha AA.",
    idealPara:
      "Profissionais de mãos pequenas a médias que passam longas horas no computador e buscam reduzir torção do antebraço.",
    especificacoes: [
      { chave: "Ergonomia / Peso", valor: "Ângulo vertical 57° · 125 g (108 × 70 × 71 mm)" },
      { chave: "Sensor / Botões", valor: "Óptico 400–4.000 DPI · 6 botões (cliques silenciosos)" },
      { chave: "Conectividade", valor: "Logi Bolt USB (incluso) + Bluetooth LE (até 3 PCs)" },
      { chave: "Alimentação", valor: "1 pilha AA inclusa (até 24 meses estimados)" },
    ],
    destaquesCurtos: ["Vertical 57°", "Logi Bolt + BT", "Até 24 Meses"],
    pros: [
      "Inclinação de 57° posiciona o punho de forma mais neutra durante o expediente",
      "Acompanha receptor Logi Bolt e conecta até 3 dispositivos com Easy-Switch",
      "Cliques silenciosos e SmartWheel tornam a rotina em escritório mais agradável",
    ],
    contras: [
      "Desenhado para mãos pequenas a médias (mãos muito grandes podem preferir o MX Vertical)",
      "Não é indicado para jogos competitivos de movimento rápido",
    ],
    ofertas: ofertasPadrao("Mouse Ergonomico Vertical Logitech Lift"),
    fonteEspecificacoes: "Ficha técnica oficial Logitech Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "baseus-i-wok-screenbar",
    nome: "Luminária de Monitor LED Assimétrica Baseus i-wok Screenbar",
    marca: "Baseus",
    modelo: "i-wok",
    categoriaSlug: "escritorio",
    resumo:
      "Barra de luz LED alimentada por USB-C (5 W) que se fixa no topo do monitor com contrapeso, projetando iluminação assimétrica sobre o teclado e papéis sem gerar reflexos na tela.",
    idealPara:
      "Setups de estudo e trabalho noturno em mesas pequenas onde não há espaço para luminária de base convencional.",
    especificacoes: [
      { chave: "Óptica", valor: "Projeção LED assimétrica (evita reflexo no monitor)" },
      { chave: "Alimentação / Potência", valor: "USB Tipo-C · 5 V / 5 W" },
      { chave: "Temperatura de Cor", valor: "3 modos ou ajuste contínuo (quente, neutra e fria)" },
      { chave: "Compatibilidade", valor: "Fixação por gravidade (~8 a 20 mm de espessura)" },
    ],
    destaquesCurtos: ["Sem Reflexo", "USB-C 5 W", "Economiza Mesa"],
    pros: [
      "Não ocupa espaço útil na escrivaninha e elimina reflexos diretos no painel do monitor",
      "Ligada diretamente em uma porta USB do PC, monitor ou carregador 5 V",
      "Permite ajustar temperatura de cor conforme preferência entre leitura e trabalho",
    ],
    contras: [
      "Verifique a espessura e curvatura da traseira do monitor antes da instalação",
      "Índice CRI e controle (na própria barra ou dial externo) variam entre as edições Youth e Pro",
    ],
    ofertas: ofertasPadrao("Luminaria Monitor Baseus i-wok Screenbar"),
    fonteEspecificacoes: "Ficha técnica oficial Baseus",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 9. PROTEÇÃO ELÉTRICA E NOBREAKS (5 produtos · profissional-e-presentes)
  // ===========================================================================
  {
    id: "sms-lite-600va-nobreak",
    nome: "Nobreak SMS Lite 600VA Bivolt Automático (4 Tomadas NBR)",
    marca: "SMS",
    modelo: "Lite 600VA Bi",
    categoriaSlug: "profissional-e-presentes",
    resumo:
      "Nobreak interativo bivolt automático de 600 VA / 300 W com saída 115 V, 4 tomadas NBR 14136, bateria selada 12 V 5 Ah, função DC Start e 5 níveis de proteção contra anomalias da rede.",
    idealPara:
      "Roteadores, modems, terminais de PDV leves e computadores de escritório que precisam de alguns minutos para salvar arquivos na queda de energia.",
    especificacoes: [
      { chave: "Potência / Onda", valor: "600 VA / 300 W · Senoidal por aproximação (PWM)" },
      { chave: "Entrada / Saída", valor: "Entrada bivolt automática · Saída 115 V" },
      { chave: "Tomadas / Bateria", valor: "4 tomadas NBR 14136 · 1× bateria 12 V / 5 Ah" },
      { chave: "Recursos", valor: "DC Start, Autoteste, Battery Saver e Strong Charger" },
    ],
    destaquesCurtos: ["600 VA / 300 W", "Bivolt Entrada", "4 Tomadas NBR"],
    pros: [
      "Função DC Start permite ligar o equipamento mesmo sem energia elétrica da rede",
      "Entrada bivolt automática facilita mudança de local entre redes 127 V e 220 V",
      "Marca tradicional com ampla rede de baterias e assistência no Brasil",
    ],
    contras: [
      "Saída de 300 W com onda aproximada não é recomendada para PCs gamers com fonte PFC ativo potente",
      "Saída fixa em 115 V — verifique se os aparelhos plugados são bivolt ou 115/127 V",
    ],
    ofertas: ofertasPadrao("Nobreak SMS Lite 600VA Bivolt"),
    fonteEspecificacoes: "Ficha técnica oficial SMS / Legrand",
    atualizadoEm: DATA_V3,
  },
  {
    id: "intelbras-xnb-720va-nobreak",
    nome: "Nobreak Intelbras XNB 720VA Bivolt (6 Tomadas · 12V 7Ah)",
    marca: "Intelbras",
    modelo: "XNB 720VA Bi",
    categoriaSlug: "profissional-e-presentes",
    resumo:
      "Nobreak interativo bivolt automático de 720 VA / 360 W com saída 120 V, 6 tomadas NBR 14136, bateria interna maior de 12 V 7 Ah, função DC Start e 6 níveis de proteção elétrica.",
    idealPara:
      "Home offices, câmeras/DVRs e roteadores que precisam de 6 tomadas e bateria de 7 Ah para maior autonomia em quedas rápidas.",
    especificacoes: [
      { chave: "Potência / Onda", valor: "720 VA / 360 W · Senoidal por aproximação" },
      { chave: "Entrada / Saída", valor: "Entrada bivolt automática · Saída 120 V" },
      { chave: "Tomadas / Bateria", valor: "6 tomadas NBR 14136 · 1× bateria 12 V / 7 Ah" },
      { chave: "Recursos", valor: "6 níveis de proteção, DC Start e carga automática desligado" },
    ],
    destaquesCurtos: ["720 VA / 360 W", "6 Tomadas", "Bateria 7 Ah"],
    pros: [
      "Bateria de 7 Ah entrega mais autonomia do que modelos de 600 VA com bateria de 5 Ah",
      "Seis tomadas no padrão brasileiro eliminam adaptadores adicionais na mesa",
      "Recarrega a bateria automaticamente mesmo com o nobreak desligado na tomada",
    ],
    contras: [
      "Onda senoidal por aproximação não é indicada para fontes de alto desempenho com PFC ativo exigente",
      "Não possui saída 220 V (saída fixa em 120 V)",
    ],
    ofertas: ofertasPadrao("Nobreak Intelbras XNB 720VA Bivolt"),
    fonteEspecificacoes: "Ficha técnica oficial Intelbras Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "ts-shara-ups-mini-600va",
    nome: "Nobreak TS Shara UPS Mini 600VA Bivolt (6 Tomadas)",
    marca: "TS Shara",
    modelo: "UPS Mini 600VA Bi",
    categoriaSlug: "profissional-e-presentes",
    resumo:
      "Nobreak microprocessado compacto bivolt automático com 6 tomadas (3 com backup de bateria + 3 apenas protegidas/filtradas), função Mute Inteligente, medição True RMS e bateria interna 12 V 5 Ah.",
    idealPara:
      "Quem quer manter modem/PC nas tomadas com bateria e usar as demais apenas com proteção contra surtos e estabilização.",
    especificacoes: [
      { chave: "Potência / Onda", valor: "600 VA · Semissenoidal (aproximação PWM)" },
      { chave: "Entrada / Saída", valor: "Entrada bivolt automática · Saída 115 V" },
      { chave: "Tomadas / Bateria", valor: "6 tomadas (3 backup + 3 protegidas) · 12 V / 5 Ah" },
      { chave: "Recursos", valor: "Mute Inteligente, função Blecaute e True RMS" },
    ],
    destaquesCurtos: ["600 VA Bivolt", "3 Backup + 3 Prot.", "Mute Inteligente"],
    pros: [
      "Divisão em 3 tomadas com bateria e 3 protegidas evita sobrecarregar o inversor com impressoras/acessórios",
      "Função Mute Inteligente reduz incômodo de bipes contínuos durante quedas breves",
      "Chassi compacto facilita instalação sob mesas pequenas",
    ],
    contras: [
      "Apenas 3 das 6 tomadas permanecem ligadas durante falta de energia",
      "Verifique a potência real em watts exigida pelo seu setup (não indicado para impressoras a laser)",
    ],
    ofertas: ofertasPadrao("Nobreak TS Shara UPS Mini 600VA Bivolt"),
    fonteEspecificacoes: "Ficha técnica oficial TS Shara",
    atualizadoEm: DATA_V3,
  },
  {
    id: "intelbras-epe-205-dps",
    nome: "Protetor Eletrônico Intelbras EPE 205+ (5 Tomadas · Bivolt)",
    marca: "Intelbras",
    modelo: "EPE 205+",
    categoriaSlug: "profissional-e-presentes",
    resumo:
      "Filtro de linha e protetor contra surtos bivolt automático (10 A) com 5 tomadas em diagonal, varistor contra picos de tensão e chave inteligente rearmável (sem necessidade de trocar fusível).",
    idealPara:
      "Mesas de estudo, TVs e roteadores que precisam de 5 tomadas bem espaçadas com chave disjuntora rearmável.",
    especificacoes: [
      { chave: "Tomadas", valor: "5 tomadas NBR 14136 em diagonal (10 A)" },
      { chave: "Tensão / Potência", valor: "Bivolt (100–240 V) · 1.270 W (127 V) / 2.200 W (220 V)" },
      { chave: "Proteção", valor: "Varistor (125 J) + chave disjuntora rearmável" },
      { chave: "Cabo", valor: "Versões de 1 m ou 3 m (confira no anúncio)" },
    ],
    destaquesCurtos: ["5 Tomadas", "Chave Rearmável", "Bivolt 10 A"],
    pros: [
      "Tomadas posicionadas em diagonal acomodam melhor fontes e plugues grandes",
      "Chave inteligente dispensa comprar fusíveis de reposição após sobrecarga",
      "Bivolt automático com opções de cabo de 1 m ou 3 m",
    ],
    contras: [
      "Não possui bateria interna (não mantém aparelhos ligados se faltar energia)",
      "Absorção de surto de 125 Joules é mais básica que protetores DPS avançados dedicados",
    ],
    ofertas: ofertasPadrao("Protetor Eletronico Intelbras EPE 205"),
    fonteEspecificacoes: "Ficha técnica oficial Intelbras Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "iclamper-pocket-fit-3p",
    nome: "Protetor DPS iCLAMPER Pocket Fit 3P (1 Tomada · 12 kA)",
    marca: "CLAMPER",
    modelo: "Pocket Fit 3P",
    categoriaSlug: "profissional-e-presentes",
    resumo:
      "DPS Classe III ultracompacto em 90° para tomada única 2P+T (10 A · bivolt), combinando varistor (MOV) e centelhador a gás (GDT) com descarga máxima de 12 kA mesmo em instalações sem fio terra.",
    idealPara:
      "Proteger geladeiras, TVs, modems, notebooks em viagem ou equipamentos individuais diretamente na tomada da parede.",
    especificacoes: [
      { chave: "Classe / Tecnologia", valor: "DPS Classe III · MOV + Centelhador a gás (GDT)" },
      { chave: "Tomadas / Corrente", valor: "1 tomada NBR 14136 (2P+T) · 10 A (ou SKU 20 A)" },
      { chave: "Descarga / Tensão", valor: "Imax 12 kA (8/20 µs) · Bivolt 127/220 V" },
      { chave: "Diferencial", valor: "Design em 90°, LED de status e atua sem terra" },
    ],
    destaquesCurtos: ["DPS Classe III", "Até 12 kA", "Atua sem Terra"],
    pros: [
      "Combinação MOV + GDT entrega proteção superior a réguas e adaptadores simples",
      "Continua protegendo entre fase e neutro mesmo em casas antigas sem fio terra",
      "Formato compacto em 90° cabe atrás de móveis e vai facilmente na mochila de viagem",
    ],
    contras: [
      "Protege apenas 1 aparelho por unidade (escolha versões Energia 5/8 para vários itens)",
      "Confira a amperagem correta no anúncio (10 A vs. 20 A para eletrodomésticos potentes)",
    ],
    ofertas: ofertasPadrao("iCLAMPER Pocket Fit 3P 10A"),
    fonteEspecificacoes: "Ficha técnica oficial CLAMPER",
    atualizadoEm: DATA_V3,
  },

  // ===========================================================================
  // 10. EQUIPAMENTOS PROFISSIONAIS E PRESENTES (5 produtos · profissional-e-presentes)
  // ===========================================================================
  {
    id: "brother-hl-1212w",
    nome: "Impressora Laser Monocromática Brother HL-1212W Wi-Fi",
    marca: "Brother",
    modelo: "HL-1212W",
    categoriaSlug: "profissional-e-presentes",
    resumo:
      "Impressora laser P&B compacta com Wi-Fi e USB, velocidade de até 20/21 ppm, resolução até 2400×600 dpi, bandeja para 150 folhas e ciclo mensal máximo de até 10.000 páginas.",
    idealPara:
      "Pequenos escritórios, estudantes e lojas que imprimem apenas documentos e etiquetas em preto e branco sem risco de ressecar tinta.",
    especificacoes: [
      { chave: "Tecnologia / Velocidade", valor: "Laser monocromática · Até 20/21 ppm (A4)" },
      { chave: "Conectividade", valor: "Wi-Fi (802.11b/g/n) e USB 2.0" },
      { chave: "Capacidade / Ciclo", valor: "Bandeja 150 folhas · Ciclo máx. 10.000 pág./mês" },
      { chave: "Dimensões / Peso", valor: "34 × 23,8 × 18,9 cm · ~4,6 kg" },
    ],
    destaquesCurtos: ["Laser P&B", "Wi-Fi", "Até 21 ppm"],
    pros: [
      "Toner seco não entope nem resseca mesmo se ficar semanas sem imprimir",
      "Chassi muito compacto para uma impressora laser de 150 folhas",
      "Conectividade Wi-Fi permite imprimir direto de vários PCs e celulares no escritório",
    ],
    contras: [
      "Não é multifuncional (não possui scanner nem copiadora) e não imprime colorido",
      "Não faz frente e verso automático (duplex manual) e escolha 127 V ou 220 V corretamente",
    ],
    ofertas: ofertasPadrao("Impressora Laser Brother HL-1212W Wi-Fi"),
    fonteEspecificacoes: "Ficha técnica oficial Brother Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "epson-tm-t20x",
    nome: "Impressora Térmica Não Fiscal Epson TM-T20X (80 mm · 200 mm/s)",
    marca: "Epson",
    modelo: "TM-T20X",
    categoriaSlug: "profissional-e-presentes",
    resumo:
      "Impressora térmica direta para PDV e comércio com velocidade de até 200 mm/s, guilhotina automática (1,5 milhão de cortes), compatibilidade ESC/POS, bobinas de 80 mm (ou 58 mm) e alta confiabilidade.",
    idealPara:
      "Comércios, restaurantes, farmácias e pontos de venda que exigem emissão rápida de comprovantes sem troca de cartucho.",
    especificacoes: [
      { chave: "Tecnologia / Velocidade", valor: "Térmica direta (203 dpi) · Até 200 mm/s" },
      { chave: "Bobina / Guilhotina", valor: "80 mm ou 58 mm (Ø 83 mm) · 1,5 milhão de cortes" },
      { chave: "Conectividade (SKU)", valor: "USB + Serial RS-232 ou versão Ethernet (LAN)" },
      { chave: "Confiabilidade", valor: "MTBF 360.000 h · Linguagem ESC/POS" },
    ],
    destaquesCurtos: ["200 mm/s", "Guilhotina 1,5M", "80 mm / 58 mm"],
    pros: [
      "Dispensa tinta ou toner e corta cupons automaticamente com longa vida útil de guilhotina",
      "Suporte amplo a Windows, Linux, Android, iOS e macOS em sistemas PDV ESC/POS",
      "Histórico de altíssima durabilidade (MTBF 360.000 horas declarado)",
    ],
    contras: [
      "Atenção ao SKU antes da compra: confirme versão USB+Serial vs. versão Ethernet (LAN)",
      "Não emite cupom fiscal eletrônico sozinha — requer software de PDV compatível",
    ],
    ofertas: ofertasPadrao("Impressora Termica Epson TM-T20X"),
    fonteEspecificacoes: "Ficha técnica oficial Epson Brasil",
    atualizadoEm: DATA_V3,
  },
  {
    id: "honeywell-voyager-1250g",
    nome: "Leitor de Código de Barras Laser Honeywell Voyager 1250g (1D)",
    marca: "Honeywell",
    modelo: "Voyager 1250g",
    categoriaSlug: "profissional-e-presentes",
    resumo:
      "Scanner laser de linha única voltado a varejo e expedição com leitura 1D estendida (até ~447 mm em códigos 13 mil), tecnologia CodeGate para conferência, proteção IP41 e peso leve de 133 g.",
    idealPara:
      "Lojas, estoques, farmácias e operação de e-commerce que precisam agilizar bipagem de etiquetas de papel e códigos 1D.",
    especificacoes: [
      { chave: "Tecnologia / Alcance", valor: "Laser 1D (GS1 DataBar) · Profundidade até ~447 mm" },
      { chave: "Velocidade / Proteção", valor: "60 varreduras/s · Índice IP41 · 133 g" },
      { chave: "Interface", valor: "USB (HID/Serial), RS-232 e detecção automática" },
      { chave: "Diferencial", valor: "Tecnologia CodeGate (confirma antes de enviar)" },
    ],
    destaquesCurtos: ["Laser 1D", "Alcance Estendido", "133 g · IP41"],
    pros: [
      "Profundidade de campo estendida lê etiquetas mesmo sem encostar na embalagem",
      "Detecção automática de interface facilita plug-and-play no caixa via USB",
      "Leve (133 g) e ergonômico para turnos longos de bipagem",
    ],
    contras: [
      "Lê apenas códigos 1D (não faz leitura de QR Code ou códigos 2D)",
      "Sensores laser têm menor desempenho em telas de celular refletivas que modelos imager 2D",
    ],
    ofertas: ofertasPadrao("Leitor Codigo de Barras Honeywell Voyager 1250g"),
    fonteEspecificacoes: "Ficha técnica oficial Honeywell",
    atualizadoEm: DATA_V3,
  },
  {
    id: "kobo-clara-bw",
    nome: "eReader Kobo Clara BW 6\" (Carta 1300 · 16 GB · IPX8)",
    marca: "Kobo",
    modelo: "Clara BW",
    categoriaSlug: "profissional-e-presentes",
    resumo:
      "Leitor digital antirreflexo com tela E Ink Carta 1300 de 6\" (300 ppi), iluminação ComfortLight PRO (temperatura quente/fria), 16 GB, certificação IPX8 à prova d'água, Bluetooth e suporte amplo a EPUB.",
    idealPara:
      "Leitores que consomem livros em EPUB/PDF fora da Amazon, buscam excelente contraste Carta 1300 e querem presente útil durável.",
    especificacoes: [
      { chave: "Tela", valor: "6\" E Ink Carta 1300 antirreflexo (300 ppi)" },
      { chave: "Armazenamento / Água", valor: "16 GB · Proteção IPX8 (até 2 m / 60 min)" },
      { chave: "Conectividade", valor: "Wi-Fi Dual Band, Bluetooth (audiolivros) e USB-C" },
      { chave: "Iluminação / Peso", valor: "ComfortLight PRO + modo escuro · ~174 g" },
    ],
    destaquesCurtos: ["Carta 1300", "IPX8 + 16 GB", "EPUB Nativo"],
    pros: [
      "Tela E Ink Carta 1300 traz contraste mais nítido e troca de páginas mais ágil",
      "Aceita nativamente formatos abertos como EPUB, EPUB3, CBZ/CBR e empréstimo de bibliotecas",
      "Leve (174 g), à prova d'água IPX8 e feito com plástico reciclado",
    ],
    contras: [
      "Não é compatível com compras da loja Kindle (ecossistema fechado da Amazon)",
      "Disponibilidade e garantia nacional exigem atenção ao vendedor no Brasil",
    ],
    ofertas: ofertasPadrao("eReader Kobo Clara BW 16GB"),
    fonteEspecificacoes: "Ficha técnica oficial Rakuten Kobo",
    atualizadoEm: DATA_V3,
  },
  {
    id: "kindle-colorsoft",
    nome: "eReader Amazon Kindle Colorsoft 7\" Colorido (IPX8 · USB-C)",
    marca: "Amazon",
    modelo: "Kindle Colorsoft",
    categoriaSlug: "profissional-e-presentes",
    resumo:
      "Primeiro Kindle com tela antirreflexo colorida de 7\" (300 ppi em P&B e 150 ppi em cores), luz frontal ajustável, resistência à água IPX8, marcações coloridas em 4 tons e 16 GB ou 32 GB (Signature Edition).",
    idealPara:
      "Fãs do ecossistema Kindle que leem quadrinhos, livros ilustrados, infográficos ou gostam de grifar textos em cores.",
    especificacoes: [
      { chave: "Tela", valor: "7\" colorida antirreflexo (300 ppi P&B / 150 ppi cor)" },
      { chave: "Armazenamento / Água", valor: "16 GB (padrão) ou 32 GB (Signature) · IPX8" },
      { chave: "Conectividade", valor: "Wi-Fi 2,4/5 GHz e recarga USB-C" },
      { chave: "Peso / Recursos", valor: "~219 g · Grifos em 4 cores + luz frontal" },
    ],
    destaquesCurtos: ["Tela 7\" Colorida", "IPX8", "Grifos em Cor"],
    pros: [
      "Exibe capas, HQs, diagramas e marcações coloridas mantendo conforto visual sem reflexo",
      "Integração completa com Kindle Unlimited e biblioteca existente na conta Amazon",
      "Resistência à água IPX8 e bateria de longa duração (semanas entre recargas)",
    ],
    contras: [
      "Camada colorida reduz levemente a resolução em cores (150 ppi) e o brilho de fundo frente a telas P&B puras",
      "Investimento superior ao Kindle 11ª geração e ao Paperwhite tradicional",
    ],
    ofertas: ofertasPadrao("Amazon Kindle Colorsoft 7"),
    fonteEspecificacoes: "Ficha técnica oficial Amazon Brasil",
    atualizadoEm: DATA_V3,
  },
]
