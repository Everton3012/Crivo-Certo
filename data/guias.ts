import { guiasExpansaoA } from "@/data/guias-expansao-a"
import { guiasExpansaoB } from "@/data/guias-expansao-b"
import type { GuiaCompra } from "@/lib/validators/catalogo"

const DATA_CURADORIA = "2026-12-24"

export const guias: GuiaCompra[] = [
  {
    slug: "como-escolher-air-fryer",
    categoriaSlug: "casa-e-cozinha",
    titulo: "Como Escolher uma Air Fryer: Capacidade, Potência e Formato",
    tituloSeo: "Como Escolher Air Fryer: Guia Prático de Compra",
    metaDescription:
      "Aprenda a escolher a air fryer ideal para sua cozinha avaliando capacidade em litros, cesto quadrado ou redondo, potência em watts e modelo Oven.",
    resumo:
      "Entenda o que realmente importa na ficha técnica antes de comprar sua fritadeira elétrica sem óleo no Brasil.",
    tempoLeituraMin: 5,
    status: "publicado",
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "Comprar uma air fryer apenas pelo preço ou pela litragem impressa na caixa é o erro mais comum. Dois modelos anunciados com 4 litros podem ter áreas úteis bem diferentes dependendo do formato do cesto, e a potência precisa conversar com o volume interno.",
      "Este guia reúne critérios práticos e verificáveis para você acertar na escolha sem depender de promessas exageradas.",
    ],
    secoes: [
      {
        id: "capacidade-ideal",
        titulo: "1. Capacidade em litros vs. área útil do cesto",
        paragrafos: [
          "Para uma ou duas pessoas, air fryers de 3,5 L a 4,1 L costumam dar conta do dia a dia. Casais que gostam de preparar marmitas ou famílias de 3 a 5 pessoas aproveitam melhor modelos entre 5 L e 7,5 L.",
          "Observe sempre se o cesto é quadrado ou redondo. Como a maioria dos alimentos é colocada em camada única para dourar por igual, o cesto quadrado normalmente aproveita melhor o espaço disponível.",
        ],
        topicos: [
          "1 a 2 pessoas: 3,5 L a 4,1 L (ex.: Mondial AFN-40-BI ou Philips Walita RI9252).",
          "3 a 5 pessoas: 5 L a 7,5 L (ex.: Mondial AFN-50-BI, Electrolux EAF50 ou Arno AFD7).",
          "Múltiplas receitas e assados maiores: modelos Oven de 12 L.",
        ],
      },
      {
        id: "potencia-e-voltagem",
        titulo: "2. Potência em watts e cuidados elétricos",
        paragrafos: [
          "Modelos de 4 L geralmente trabalham entre 1400 W e 1500 W. Versões de 5 L costumam ir de 1700 W a 1900 W, enquanto modelos Oven de 12 L podem chegar a 2000 W ou 2200 W.",
          "Como fritadeiras elétricas não são bivolt, confira a voltagem (127V ou 220V) da sua tomada e verifique se ela suporta a amperagem recomendada no manual (muitos aparelhos acima de 1500 W em 127V exigem tomada de 20 A).",
        ],
      },
      {
        id: "cesto-ou-oven",
        titulo: "3. Formato tradicional (cesto) ou Oven (forninho)?",
        paragrafos: [
          "Air fryers de cesto são rápidas para limpar e ótimas para batatas, carnes e lanches cotidianos. Já os modelos Oven oferecem bandejas, visor frontal e, em alguns casos, espeto giratório — funcionando quase como um forno elétrico compacto.",
          "Se você tem pouco tempo para higienização e bancada estreita, prefira o formato de cesto. Se gosta de assar várias receitas ao mesmo tempo e acompanhar visualmente o ponto, o formato Oven faz mais sentido.",
        ],
      },
      {
        id: "painel-e-limpeza",
        titulo: "4. Painel mecânico, digital e revestimento antiaderente",
        paragrafos: [
          "O painel mecânico (botões giratórios) é robusto, simples e direto. O painel digital facilita ajustar o tempo minuto a minuto e traz predefinições convenientes — nenhum dos dois muda magicamente o sabor do alimento, mas o digital oferece mais precisão.",
          "Dê preferência a cestos removíveis com revestimento antiaderente e evite esponjas abrasivas ou utensílios metálicos para prolongar a vida útil da cuba.",
        ],
      },
    ],
    checklist: [
      "Conferir se a litragem atende o número de pessoas da casa.",
      "Medir a largura, profundidade e altura disponíveis na bancada (deixando folga para saída de ar traseira).",
      "Confirmar a voltagem (127V ou 220V) e o padrão da tomada (10 A vs. 20 A).",
      "Verificar se há assistência técnica e peças (cesto/grelha) fáceis de achar no Brasil.",
    ],
    faq: [
      {
        pergunta: "Air fryer gasta muita energia elétrica?",
        resposta:
          "Apesar da potência alta (1400 W a 2200 W), o tempo de uso costuma ser curto e não exige pré-aquecimento longo como um forno elétrico grande. Em ciclos rápidos de 15 a 25 minutos, o impacto na conta tende a ser moderado.",
      },
      {
        pergunta: "Posso usar papel manteiga ou forma de silicone?",
        resposta:
          "Sim, desde que o acessório seja próprio para altas temperaturas e não bloqueie completamente a circulação de ar quente. Nunca deixe papel leve solto sem alimento por cima, pois ele pode encostar na resistência.",
      },
    ],
    rankingsRelacionados: ["melhores-air-fryers", "melhores-cafeteiras"],
    comparativosRelacionados: ["air-fryer-digital-ou-analogica"],
  },

  {
    slug: "como-escolher-celular-custo-beneficio",
    categoriaSlug: "celulares",
    titulo: "Como Escolher um Celular Custo-Benefício sem Cair em Armadilhas",
    tituloSeo: "Como Escolher Celular Custo-Benefício: Guia Completo",
    metaDescription:
      "Veja o que avaliar em smartphones intermediários no Brasil: tela AMOLED/pOLED, RAM/armazenamento, OIS na câmera, 5G e anos de atualização.",
    resumo:
      "Critérios objetivos para comparar fichas técnicas de celulares Samsung, Motorola e Xiaomi antes de comprar.",
    tempoLeituraMin: 5,
    status: "publicado",
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "Fichas técnicas de smartphones costumam destacar números grandes — como câmeras de 108 MP ou 'RAM virtual' — que nem sempre refletem uma experiência melhor no dia a dia. Saber filtrar o que realmente importa evita arrependimentos.",
    ],
    secoes: [
      {
        id: "tela-e-brilho",
        titulo: "1. Tipo de tela e taxa de atualização",
        paragrafos: [
          "Painéis AMOLED, Super AMOLED e pOLED entregam preto mais profundo e contraste superior em relação às telas IPS LCD de entrada. Já a taxa de atualização de 120 Hz torna a rolagem de redes sociais e menus muito mais fluida.",
        ],
      },
      {
        id: "ram-e-armazenamento",
        titulo: "2. Memória RAM real e armazenamento interno",
        paragrafos: [
          "Para uso tranquilo pelos próximos anos, procure ao menos 6 GB ou 8 GB de RAM física (desconsidere promessas de 'RAM expansível por software' na hora da comparação). No armazenamento, 256 GB trazem folga muito maior que 128 GB para fotos e aplicativos.",
        ],
      },
      {
        id: "camera-ois",
        titulo: "3. Megapixels não são tudo: procure OIS",
        paragrafos: [
          "A presença de estabilização óptica (OIS) na câmera principal costuma melhorar mais fotos noturnas e vídeos do que pular de 50 MP para 108 MP sem estabilização. Também vale conferir a resolução e abertura da câmera ultrawide e frontal.",
        ],
      },
      {
        id: "atualizacoes-e-protecao",
        titulo: "4. Política de atualizações e resistência (IP)",
        paragrafos: [
          "Um aparelho intermediário com 3 a 4 anos de atualizações de Android e segurança continua recebendo recursos e patches por muito mais tempo. Já certificações IP54 protegem contra respingos, enquanto IP67 entrega resistência superior à água e poeira.",
        ],
      },
    ],
    checklist: [
      "Confirmar se a versão anunciada é 5G ou 4G (muitos modelos têm nomes parecidos).",
      "Conferir memória RAM física e armazenamento (128 GB vs. 256 GB).",
      "Checar se o carregador vem incluso na caixa ou precisa ser comprado à parte.",
      "Verificar garantia nacional e homologação da Anatel.",
    ],
    faq: [
      {
        pergunta: "Vale a pena comprar celular só por causa da 'RAM Plus / RAM virtual'?",
        resposta:
          "Não. A memória virtual usa parte do armazenamento interno, que é muito mais lento que a RAM física. Sempre compare os gigabytes reais de RAM.",
      },
      {
        pergunta: "5G já é indispensável no Brasil?",
        resposta:
          "Mesmo que sua cidade ainda tenha cobertura parcial, optar por um aparelho 5G na faixa intermediária prepara o celular para os próximos anos sem grande acréscimo de preço em várias linhas.",
      },
    ],
    rankingsRelacionados: ["melhores-celulares-custo-beneficio", "melhores-fones-bluetooth"],
    comparativosRelacionados: [],
  },

  {
    slug: "como-escolher-notebook-para-estudar",
    categoriaSlug: "informatica",
    titulo: "Como Escolher Notebook para Estudar: Guia de RAM, SSD e Tela",
    tituloSeo: "Como Escolher Notebook para Estudar sem Errar",
    metaDescription:
      "Guia direto para estudantes escolherem notebook no Brasil: processador, 8 GB vs. 16 GB de RAM, SSD NVMe, tela Full HD/IPS e upgrade.",
    resumo:
      "Entenda as especificações essenciais para evitar lentidão em aulas online, editores de texto, planilhas e pesquisas.",
    tempoLeituraMin: 5,
    status: "publicado",
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "Na compra de um notebook para escola ou faculdade, dois aparelhos visualmente idênticos podem ter desempenhos completamente diferentes dependendo do SKU. Este guia resume o mínimo recomendado para uma compra segura.",
    ],
    secoes: [
      {
        id: "ram-e-ssd",
        titulo: "1. Priorize no mínimo 8 GB de RAM e SSD NVMe",
        paragrafos: [
          "O maior gargalo em notebooks de entrada antigos era o HD mecânico e 4 GB de RAM. Hoje, um SSD NVMe (256 GB ou 512 GB) combinado a pelo menos 8 GB de RAM garante inicialização rápida e boa fluidez ao alternar entre navegador, PDFs e reuniões em vídeo.",
        ],
      },
      {
        id: "tela-conforto",
        titulo: "2. Resolução Full HD e painel IPS fazem diferença na leitura",
        paragrafos: [
          "Se você lê artigos e apostilas por várias horas, dê preferência a telas de 15,6\" com resolução Full HD (1920 × 1080) e, quando o orçamento permitir, painel IPS. Telas HD com painel TN exibem menos área útil e perdem contraste quando vistas de lado.",
        ],
      },
      {
        id: "expansibilidade",
        titulo: "3. RAM soldada vs. expansível",
        paragrafos: [
          "Modelos ultrafinos costumam vir com memória RAM soldada na placa-mãe, o que impede upgrades futuros. Se planeja manter o notebook por 4 ou 5 anos de curso, confira nas especificações se há ao menos um slot livre para expansão.",
        ],
      },
    ],
    checklist: [
      "Confirmar código completo do modelo (SKU) antes de pagar.",
      "Checar quantidade de RAM e se é expansível ou soldada.",
      "Verificar resolução da tela (Full HD vs. HD) e tipo de painel.",
      "Confirmar se o sistema operacional é Windows ou Linux.",
    ],
    faq: [
      {
        pergunta: "Core i3 ou Ryzen 3 servem para estudar?",
        resposta:
          "De gerações recentes e acompanhados de 8 GB de RAM e SSD, atendem bem tarefas leves como navegação, textos e aulas online. Para maior longevidade e multitarefa intensa, Core i5 ou Ryzen 5 oferecem margem melhor.",
      },
      {
        pergunta: "Notebook gamer é necessário para faculdade?",
        resposta:
          "Somente se o curso exigir modelagem 3D, renderização pesada, CAD avançado ou edição de vídeo em alta resolução. Para a maioria dos cursos, um intermediário fino tem bateria melhor e pesa menos na mochila.",
      },
    ],
    rankingsRelacionados: ["melhores-notebooks-para-estudar", "melhor-teclado-ate-200"],
    comparativosRelacionados: ["teclado-mecanico-ou-membrana"],
  },

  {
    slug: "como-escolher-fone-bluetooth",
    categoriaSlug: "tecnologia",
    titulo: "Como Escolher Fone Bluetooth: ANC, Codecs, Bateria e Formato",
    tituloSeo: "Como Escolher Fone Bluetooth: Guia de Compra",
    metaDescription:
      "Descubra como escolher entre TWS, on-ear e over-ear, entenda ANC vs. ENC, proteção IPX e autonomia real antes de comprar seu fone sem fio.",
    resumo:
      "Guia técnico simples para acertar no fone Bluetooth para estudo, trabalho, transporte público ou academia.",
    tempoLeituraMin: 4,
    status: "publicado",
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "Escolher um fone Bluetooth começa definindo onde você mais vai usá-lo. O melhor modelo para viajar de avião dificilmente é o mesmo que se encaixa melhor na academia.",
    ],
    secoes: [
      {
        id: "escolha-formato",
        titulo: "1. TWS intra-auricular, on-ear ou over-ear?",
        paragrafos: [
          "TWS (intra-auriculares) cabem no bolso e são ideais para caminhadas e academia. On-ear apoiam sobre a orelha sendo leves e dobráveis. Já os over-ear envolvem toda a orelha, oferecendo melhor conforto acústico e baterias que passam de 40 horas.",
        ],
      },
      {
        id: "anc-vs-enc",
        titulo: "2. Não confunda ANC com ENC",
        paragrafos: [
          "ANC (Cancelamento Ativo de Ruído) usa microfones externos e ondas opostas para reduzir sons contínuos como ônibus, avião e ar-condicionado. ENC atua somente na voz do microfone para quem está do outro lado da ligação.",
        ],
      },
      {
        id: "multiponto-e-protecao",
        titulo: "3. Conexão multiponto, baixa latência e IPX",
        paragrafos: [
          "Se você trabalha no notebook e atende o celular com frequência, procure suporte a conexão multiponto. Para exercícios ao ar livre ou academia, busque proteção contra suor e respingos (como IPX4 ou superior).",
        ],
      },
    ],
    checklist: [
      "Definir uso principal (trabalho/viagem, esporte ou dia a dia casual).",
      "Confirmar se a versão anunciada realmente inclui ANC (quando desejado).",
      "Verificar autonomia por carga e tempo de recarga rápida.",
      "Checar existência de aplicativo oficial para equalização e atualizações.",
    ],
    faq: [
      {
        pergunta: "Fone Bluetooth serve para jogos competitivos?",
        resposta:
          "O Bluetooth comum introduz pequena latência de áudio. Para jogos casuais no celular ou modos de baixa latência (Game Mode) funciona bem, mas em FPS competitivo no PC prefira headsets com fio ou wireless 2,4 GHz dedicado.",
      },
      {
        pergunta: "Versão Bluetooth mais nova melhora a qualidade do som sozinha?",
        resposta:
          "Ela melhora principalmente eficiência energética e estabilidade da conexão. A qualidade sonora depende mais do projeto acústico dos drivers, do ajuste (tuning) e dos codecs suportados pelo fone e pelo celular.",
      },
    ],
    rankingsRelacionados: ["melhores-fones-bluetooth", "melhor-headset-custo-beneficio"],
    comparativosRelacionados: ["fone-intra-auricular-ou-over-ear"],
  },

  {
    slug: "como-escolher-aspirador-robo",
    categoriaSlug: "eletrodomesticos",
    titulo: "Como Escolher um Aspirador Robô: Navegação, Sucção e Altura",
    tituloSeo: "Como Escolher Aspirador Robô: Guia Prático",
    metaDescription:
      "Compare navegação aleatória, giroscópio e laser LDS, potência em Pa, filtro HEPA e altura dos móveis antes de comprar um aspirador robô.",
    resumo:
      "Tudo o que você precisa conferir para que o robô limpe sua casa de verdade e não fique preso em móveis ou tapetes.",
    tempoLeituraMin: 4,
    status: "publicado",
    publicadoEm: DATA_CURADORIA,
    atualizadoEm: DATA_CURADORIA,
    introducao: [
      "Um aspirador robô economiza tempo na rotina doméstica quando compatível com a planta da sua casa. Avaliar navegação, altura dos móveis e presença de pets evita frustração na primeira semana de uso.",
    ],
    secoes: [
      {
        id: "tipo-navegacao",
        titulo: "1. Aleatório vs. Giroscópio vs. Laser LDS",
        paragrafos: [
          "Modelos aleatórios são os mais baratos e atendem cômodos simples. Robôs com mapeamento a laser (LDS 360°) geram o mapa da casa no aplicativo, limpam em linhas paralelas organizadas, permitem criar áreas proibidas e voltam automaticamente para a base.",
        ],
      },
      {
        id: "succao-e-pets",
        titulo: "2. Sucção em Pa e reservatório de pó",
        paragrafos: [
          "Para casas com pisos frios e poeira leve, valores de entrada ou intermediários (~2.000 Pa) já ajudam bastante. Para quem tem pets que soltam muito pelo ou tapetes baixos, modelos de 4.000 Pa a 5.000 Pa oferecem desempenho superior.",
        ],
      },
      {
        id: "altura-moveis",
        titulo: "3. Meça o vão de sofás e camas",
        paragrafos: [
          "A torre do sensor laser aumenta a altura total para algo em torno de 9,5 cm a 10,5 cm. Se o seu sofá tiver apenas 8 cm de vão livre, um robô ultra slim sem torre (como modelos de 7 cm) conseguirá entrar onde um laser ficaria barrado.",
        ],
      },
    ],
    checklist: [
      "Medir a altura livre sob camas, sofás e racks.",
      "Verificar se há retorno automático à base de carregamento.",
      "Conferir disponibilidade de peças de reposição (filtros HEPA, escovas e panos).",
      "Avaliar compatibilidade com Wi-Fi 2,4 GHz e assistentes de voz (se desejado).",
    ],
    faq: [
      {
        pergunta: "Aspirador robô cai da escada?",
        resposta:
          "Modelos com sensores antiqueda identificam degraus e mudam de direção. Ainda assim, vale testar supervisionando nas primeiras limpezas e limpar os sensores com pano seco periodicamente.",
      },
      {
        pergunta: "Dá para usar produtos de limpeza no reservatório de água?",
        resposta:
          "Na maioria dos modelos, fabricantes recomendam usar apenas água limpa no tanque para evitar entupimento dos bicos dosadores e dano às bombas internas. Consulte sempre o manual do aparelho.",
      },
    ],
    rankingsRelacionados: ["melhores-aspiradores-robo", "melhores-air-fryers"],
    comparativosRelacionados: [],
  },

  {
    slug: "como-escolher-cadeira-ergonomica",
    categoriaSlug: "escritorio",
    titulo: "Como Escolher Cadeira Ergonômica NR-17 para Home Office",
    tituloSeo: "Como Escolher Cadeira Ergonômica NR-17: Guia Prático de Compra",
    metaDescription:
      "Aprenda a avaliar cadeira ergonômica para trabalhar 8 horas: tela mesh vs. espuma injetada, braços 3D, pistão classe 4, NR-17 e altura da mesa.",
    resumo:
      "Os critérios técnicos reais para evitar dores lombares e comprar a cadeira certa para o clima brasileiro.",
    tempoLeituraMin: 5,
    status: "publicado",
    publicadoEm: "2026-12-25",
    atualizadoEm: "2026-12-25",
    introducao: [
      "Escolher cadeira de escritório apenas pela foto leva a dois erros clássicos: comprar modelos de courino que esquentam no verão brasileiro ou escolher braços fixos que não alinham com a mesa.",
      "Este guia resume os critérios objetivos da norma NR-17 e das fichas técnicas oficiais para decidir com clareza.",
    ],
    secoes: [
      {
        id: "tela-mesh-vs-espuma",
        titulo: "1. Tela mesh no encosto vs. full mesh vs. espuma injetada",
        paragrafos: [
          "Encostos em tela mesh respirável (como na Elements Astra Pro e Flexform Uni Pro) são muito mais frescos para quem trabalha horas seguidas no Brasil do que revestimentos fechados em courino sintético.",
          "No assento, a escolha é pessoal: espuma injetada oferece toque firme tradicional de escritório, enquanto modelos full mesh (como a DT3 Moira) priorizam máxima circulação de ar.",
        ],
      },
      {
        id: "ajustes-nr17-e-bracos",
        titulo: "2. Braços 3D, apoio lombar e norma NR-17",
        paragrafos: [
          "A conformidade NR-17 garante requisitos essenciais de ergonomia laboral, como regulagem de altura, encosto estável e apoio lombar. Já os braços 3D (altura, profundidade e ângulo) fazem enorme diferença para apoiar os antebraços sem elevar os ombros.",
        ],
      },
      {
        id: "peso-suportado-e-medidas",
        titulo: "3. Peso suportado, estatura e altura da mesa",
        paragrafos: [
          "Prefira modelos com margem de carga de 130 kg a 140 kg e verifique sempre se a altura mínima/máxima do assento permite apoiar totalmente os pés no chão com os joelhos próximos de 90°.",
        ],
      },
    ],
    checklist: [
      "Confirmar conformidade NR-17 e limite de peso suportado.",
      "Medir a altura livre sob sua escrivaninha para encaixar os braços da cadeira.",
      "Decidir se precisa de encosto de cabeça (presente na Astra Pro e DT3 Moira).",
      "Verificar garantia estrutural do fabricante no Brasil.",
    ],
    faq: [
      {
        pergunta: "Cadeira gamer serve para trabalhar 8 horas por dia?",
        resposta:
          "Algumas entregam bom conforto, mas a maioria em material sintético fechado retém mais calor e tem menos ajustes lombares precisos do que cadeiras ergonômicas NR-17 em tela mesh.",
      },
      {
        pergunta: "Preciso de apoio de pés junto com a cadeira ergonômica?",
        resposta:
          "Se, ao alinhar seus cotovelos com a mesa, seus pés não ficarem totalmente firmes no chão, um apoio de pés ergonômico melhora muito a circulação nas pernas.",
      },
    ],
    rankingsRelacionados: [
      "melhores-cadeiras-ergonomicas-home-office",
      "melhores-suportes-articulados-monitor-e-notebook",
    ],
    comparativosRelacionados: [],
  },

  {
    slug: "como-escolher-parafusadeira",
    categoriaSlug: "ferramentas",
    titulo: "Como Escolher Parafusadeira e Furadeira a Bateria (12V vs. 20V)",
    tituloSeo: "Como Escolher Parafusadeira a Bateria: Torque Nm, Impacto e Brushless",
    metaDescription:
      "Entenda torque em Nm, diferença entre 12V e 20V, função impacto para alvenaria e motor Brushless antes de comprar sua parafusadeira.",
    resumo:
      "Guia direto ao ponto para acertar na ferramenta certa para móveis, casa ou oficina sem desperdiçar dinheiro.",
    tempoLeituraMin: 5,
    status: "publicado",
    publicadoEm: "2026-12-25",
    atualizadoEm: "2026-12-25",
    introducao: [
      "Comprar parafusadeira olhando apenas a voltagem impressa na caixa (12V vs. 20V) engana facilmente: o que realmente mostra a força da máquina é o torque máximo em Nm, o tipo de motor e a presença de impacto.",
    ],
    secoes: [
      {
        id: "torque-e-voltagem",
        titulo: "1. Torque em Nm e plataforma de bateria (12V vs. 20V)",
        paragrafos: [
          "Para montar móveis, apertar dobradiças e reparos leves em casa, modelos de 12V com 17 a 30 Nm (como WAP BPFI 12K4 ou Bosch GSR 120-LI) são leves e muito confortáveis em espaços apertados.",
          "Já para perfurar alvenaria com frequência, madeira maciça ou parafusos longos estruturais, ferramentas de 20V com 50–65 Nm (como a DeWalt DCD7781) oferecem outra categoria de força.",
        ],
      },
      {
        id: "impacto-para-parede",
        titulo: "2. Preciso de função impacto para furar parede?",
        paragrafos: [
          "Sim! Sem função impacto, furar tijolo ou concreto desgasta brocas e força o motor. Confira sempre na ficha se o modelo tem seletor de impacto (martelinho) antes de comprar.",
        ],
      },
      {
        id: "brushless-e-mandril",
        titulo: "3. Motor Brushless e tamanho do mandril (10 mm vs. 13 mm)",
        paragrafos: [
          "Motores Brushless (sem escovas de carvão) entregam mais autonomia de bateria, aquecem menos e duram mais. O mandril de 13 mm (1/2\") amplia a compatibilidade com brocas mais espessas frente ao mandril 10 mm (3/8\").",
        ],
      },
    ],
    checklist: [
      "Definir se haverá perfuração frequente em alvenaria (exige função impacto).",
      "Confirmar se o anúncio inclui 1 ou 2 baterias e carregador bivolt.",
      "Avaliar o ecossistema de baterias da marca caso planeje comprar outras ferramentas.",
      "Usar sempre brocas adequadas ao material (madeira, aço rápido ou vídea para parede).",
    ],
    faq: [
      {
        pergunta: "Posso usar parafusadeira 12V para montar guarda-roupa inteiro?",
        resposta:
          "Sim — na verdade, modelos 12V leves como a Bosch GSR 120-LI são os preferidos de montadores porque cansam muito menos o punho e têm controle de embreagem para não estourar o MDF.",
      },
      {
        pergunta: "O que significa 'bare tool' em anúncios de ferramentas 20V?",
        resposta:
          "Significa que o anúncio vende apenas o corpo da ferramenta, sem bateria nem carregador — atenção redobrada antes de fechar o carrinho.",
      },
    ],
    rankingsRelacionados: [
      "melhores-parafusadeiras-e-furadeiras",
      "melhores-maletas-ferramentas-e-medicao",
    ],
    comparativosRelacionados: [],
  },

  {
    slug: "como-escolher-smart-tv-4k",
    categoriaSlug: "tecnologia",
    titulo: "Como Escolher Smart TV 4K: Tamanho, Sistema (Tizen, webOS, Google TV) e HDR",
    tituloSeo: "Como Escolher Smart TV 4K no Brasil: Guia Prático de Compra",
    metaDescription:
      "Aprenda a escolher sua Smart TV 4K avaliando distância do sofá, Tizen vs. webOS vs. Google TV, portas HDMI eARC, HDR10+/Dolby Vision e taxa em Hz.",
    resumo:
      "Os 4 pontos técnicos que realmente fazem diferença na sala — sem se perder em siglas de marketing.",
    tempoLeituraMin: 5,
    status: "publicado",
    publicadoEm: "2026-12-25",
    atualizadoEm: "2026-12-25",
    introducao: [
      "Ao comparar Smart TVs 4K no Brasil, cada fabricante cria siglas próprias de imagem que dificultam a comparação direta. Focar em tamanho proporcional à sala, sistema operacional, entradas HDMI e taxa de atualização resolve 90% da decisão.",
    ],
    secoes: [
      {
        id: "tamanho-e-distancia",
        titulo: "1. Tamanho ideal da tela para sua sala",
        paragrafos: [
          "Com a nitidez do 4K UHD, você pode sentar mais perto da tela sem ver pixels. Para salas com 1,8 m a 2,6 m de distância entre o sofá e a parede, TVs de 50 polegadas entregam imersão equilibrada.",
        ],
      },
      {
        id: "tizen-webos-google-tv",
        titulo: "2. Tizen (Samsung) vs. webOS (LG) vs. Google TV (TCL)",
        paragrafos: [
          "Tizen destaca-se pela fluidez, Gaming Hub e controle SolarCell; webOS traz navegação limpa com Modo Filmmaker e compromisso de atualizações; Google TV oferece a maior biblioteca de aplicativos e Chromecast nativo.",
        ],
      },
      {
        id: "hdmi-hdr-e-60hz",
        titulo: "3. Portas HDMI eARC, HDR e 60 Hz vs. 120 Hz",
        paragrafos: [
          "Priorize modelos com pelo menos 3 portas HDMI (com suporte a eARC para ligar soundbar em um único cabo). Para filmes, séries e jogos casuais, 60 Hz atendem muito bem; apenas jogadores competitivos de PS5/Xbox/PC precisam pagar mais por 120 Hz nativos.",
        ],
      },
    ],
    checklist: [
      "Medir a largura do rack (distância entre os pés da TV) ou conferir suporte VESA de parede.",
      "Verificar se há ao menos 3 portas HDMI e Bluetooth para fones noturnos.",
      "Confirmar se seu serviço de streaming favorito está presente nativamente no sistema.",
      "Ligar a TV em filtro de linha com proteção DPS (como iCLAMPER) contra surtos.",
    ],
    faq: [
      {
        pergunta: "Toda TV 4K tem o mesmo HDR?",
        resposta:
          "Não. Modelos Samsung usam HDR10+; modelos LG e TCL costumam suportar HDR10 Pro ou Dolby Vision (como a TCL P755). Além do formato, o brilho real do painel influencia o impacto visual.",
      },
      {
        pergunta: "Vale comprar TV 4K para assistir TV aberta e streaming Full HD?",
        resposta:
          "Sim — processadores modernos (Crystal 4K, α5 Gen7) fazem upscaling automático, e quase todos os streamings já oferecem catálogo extenso em 4K.",
      },
    ],
    rankingsRelacionados: [
      "melhores-smart-tvs-4k-custo-beneficio",
      "melhores-caixas-de-som-bluetooth",
    ],
    comparativosRelacionados: [],
  },
  ...guiasExpansaoA,
  ...guiasExpansaoB,
]
