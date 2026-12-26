import { linksAfiliados } from "@/data/links-afiliados"
import { produtosExpansaoBase } from "@/data/produtos-expansao"
import { produtosExpansaoV2A } from "@/data/produtos-expansao-v2-a"
import { produtosExpansaoV2B } from "@/data/produtos-expansao-v2-b"
import { produtosV3Casa } from "@/data/produtos-v3-casa"
import { produtosV3EsporteAutoFerr } from "@/data/produtos-v3-esporte-auto-ferr"
import { produtosV3EstiloSaude } from "@/data/produtos-v3-estilo-saude"
import { produtosV3FamiliaHobbies } from "@/data/produtos-v3-familia-hobbies"
import { produtosV3GamesOffice } from "@/data/produtos-v3-games-office"
import { produtosV3Tech } from "@/data/produtos-v3-tech"
import type { OfertaAfiliado, ProdutoCatalogo } from "@/lib/validators/catalogo"

function ofertasPadrao(termoBusca: string): OfertaAfiliado[] {
  return [
    {
      lojaId: "mercadolivre",
      termoBusca,
      statusLink: "busca_oficial_pendente",
    },
    {
      lojaId: "shopee",
      termoBusca,
      statusLink: "busca_oficial_pendente",
    },
    {
      lojaId: "amazon",
      termoBusca,
      statusLink: "busca_oficial_pendente",
    },
  ]
}

const DATA_CURADORIA = "2026-12-24"

const produtosBase: ProdutoCatalogo[] = [
  // ===========================================================================
  // AIR FRYERS (10 modelos reais comercializados no Brasil)
  // ===========================================================================
  {
    id: "mondial-afn-40-bi",
    nome: "Mondial Family AFN-40-BI 4L",
    marca: "Mondial",
    modelo: "AFN-40-BI",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Air fryer mecânica de 4 litros com cesto quadrado, pensada para otimizar a área útil da cuba no preparo diário de porções para casais e famílias pequenas.",
    idealPara: "Casais ou famílias de 2 a 3 pessoas que buscam simplicidade e boa área de cesto.",
    especificacoes: [
      { chave: "Capacidade", valor: "4 L (cesto quadrado)" },
      { chave: "Potência", valor: "1500 W" },
      { chave: "Painel", valor: "Mecânico (botões giratórios)" },
      { chave: "Temperatura / Timer", valor: "Até 200 °C / 60 min" },
      { chave: "Revestimento", valor: "Antiaderente Duraflon" },
    ],
    destaquesCurtos: ["4 Litros", "1500 W"],
    pros: [
      "Cesto quadrado acomoda melhor alimentos maiores lado a lado do que cestos redondos de mesmo volume",
      "Operação mecânica direta e intuitiva para uso cotidiano",
      "Ampla rede de assistência técnica da Mondial no Brasil",
    ],
    contras: [
      "Não possui painel digital nem receitas pré-programadas",
      "Exige conferir a voltagem correta (127V ou 220V) antes da compra",
    ],
    ofertas: ofertasPadrao("Air Fryer Mondial Family AFN-40-BI 4L"),
    fonteEspecificacoes: "Ficha técnica oficial Mondial Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "mondial-afn-50-bi",
    nome: "Mondial Grand Family AFN-50-BI 5L",
    marca: "Mondial",
    modelo: "AFN-50-BI",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Versão maior da linha Family da Mondial, unindo cesto quadrado de 5 litros com alta potência de 1900 W para acelerar o preparo de receitas em maior volume.",
    idealPara: "Famílias de 3 a 5 pessoas que querem cesto amplo e aquecimento rápido.",
    especificacoes: [
      { chave: "Capacidade", valor: "5 L (cesto quadrado)" },
      { chave: "Potência", valor: "1900 W" },
      { chave: "Painel", valor: "Mecânico (controle de tempo e temperatura)" },
      { chave: "Temperatura / Timer", valor: "Até 200 °C / 60 min" },
      { chave: "Diferencial", valor: "Cesto removível com revestimento antiaderente" },
    ],
    destaquesCurtos: ["5 Litros", "1900 W"],
    pros: [
      "Potência de 1900 W favorece aquecimento e preparo mais ágeis",
      "Capacidade de 5 L com formato quadrado atende bem porções familiares",
      "Controle simples e baixa curva de aprendizado",
    ],
    contras: [
      "Ocupa mais espaço na bancada do que modelos compactos de 4 L",
      "Não conta com visor frontal nem funções digitais",
    ],
    ofertas: ofertasPadrao("Air Fryer Mondial Grand Family AFN-50-BI 5L"),
    fonteEspecificacoes: "Ficha técnica oficial Mondial Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "philips-walita-ri9252",
    nome: "Philips Walita Série 3000 RI9252 Digital",
    marca: "Philips Walita",
    modelo: "RI9252",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Modelo digital da linha Série 3000 com tecnologia RapidAir em formato de estrela no fundo, projetado para circulação de ar uniforme e limpeza facilitada.",
    idealPara: "Quem valoriza painel digital touch, marca pioneira e garantia de 2 anos de fábrica.",
    especificacoes: [
      { chave: "Capacidade", valor: "4,1 L total (2,6 L úteis no cesto)" },
      { chave: "Potência", valor: "1400 W" },
      { chave: "Painel", valor: "Digital Touch com predefinições" },
      { chave: "Tecnologia", valor: "RapidAir + cesto QuickClean" },
      { chave: "Garantia", valor: "2 anos (fabricante)" },
    ],
    destaquesCurtos: ["Digital 4,1 L", "1400 W"],
    pros: [
      "Tecnologia RapidAir com fundo em estrela favorece fluxo de ar homogêneo",
      "Painel touch com atalhos de temperatura e tempo",
      "Acabamento sólido e 2 anos de garantia de fábrica",
    ],
    contras: [
      "Capacidade útil do cesto (2,6 L) é mais indicada para porções médias",
      "Potência nominal inferior à de modelos concorrentes de 5 L",
    ],
    ofertas: ofertasPadrao("Air Fryer Philips Walita Serie 3000 RI9252"),
    fonteEspecificacoes: "Ficha técnica oficial Philips Walita",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "electrolux-eaf50",
    nome: "Electrolux Grand Airfryer EAF50 5L",
    marca: "Electrolux",
    modelo: "EAF50",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Fritadeira elétrica sem óleo da Electrolux com boa capacidade de 5 litros e 1800 W de potência, combinando design minimalista com operação prática.",
    idealPara: "Cozinhas que buscam visual discreto, 5 L de espaço e boa potência no dia a dia.",
    especificacoes: [
      { chave: "Capacidade", valor: "5 L" },
      { chave: "Potência", valor: "1800 W" },
      { chave: "Painel", valor: "Mecânico com indicações de receitas" },
      { chave: "Temperatura / Timer", valor: "Até 200 °C / 60 min" },
      { chave: "Cesto", valor: "Removível antiaderente" },
    ],
    destaquesCurtos: ["5 Litros", "1800 W"],
    pros: [
      "Boa combinação entre volume de 5 L e potência de 1800 W",
      "Design limpo e moderno que harmoniza facilmente na bancada",
      "Cesto prático para manuseio e higienização",
    ],
    contras: [
      "Painel mecânico sem visor de contagem regressiva exata",
      "Dimensões externas exigem atenção em bancadas muito estreitas",
    ],
    ofertas: ofertasPadrao("Air Fryer Electrolux Grand EAF50 5L"),
    fonteEspecificacoes: "Ficha técnica oficial Electrolux Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "oster-ofrt520",
    nome: "Oster Compact Inox OFRT520 4,6L",
    marca: "Oster",
    modelo: "OFRT520",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Air fryer compacta com acabamento frontal em aço inox e capacidade de 4,6 litros, equilibrando tamanho reduzido na bancada e bom espaço interno.",
    idealPara: "Quem tem pouco espaço na bancada mas quer mais de 4 L de capacidade.",
    especificacoes: [
      { chave: "Capacidade", valor: "4,6 L" },
      { chave: "Potência", valor: "1500 W" },
      { chave: "Painel", valor: "Mecânico" },
      { chave: "Acabamento", valor: "Detalhes em inox" },
      { chave: "Temperatura / Timer", valor: "Até 200 °C / 60 min" },
    ],
    destaquesCurtos: ["4,6 Litros", "1500 W"],
    pros: [
      "Corpo estreito otimiza o uso em cozinhas pequenas",
      "Acabamento em inox confere visual refinado e fácil limpeza externa",
      "Bom equilíbrio de capacidade para 2 a 4 pessoas",
    ],
    contras: [
      "Sem painel digital nem funções pré-programadas",
      "Cesto menor do que modelos família de 5 L ou 7,5 L",
    ],
    ofertas: ofertasPadrao("Air Fryer Oster Compact Inox OFRT520"),
    fonteEspecificacoes: "Ficha técnica oficial Oster Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "arno-afd7",
    nome: "Arno Mega Digital AFD7 7,5L",
    marca: "Arno",
    modelo: "AFD7",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Air fryer de cesto de grande porte com 7,5 litros e painel digital, desenvolvida para preparar grandes porções de uma só vez com menos levas.",
    idealPara: "Famílias grandes que preferem cesto tradicional amplo em vez de formato forno.",
    especificacoes: [
      { chave: "Capacidade", valor: "7,5 L" },
      { chave: "Potência", valor: "1700 W a 1800 W (conforme voltagem)" },
      { chave: "Painel", valor: "Digital Touch" },
      { chave: "Formato", valor: "Cesto único de grande capacidade" },
      { chave: "Diferencial", valor: "Programas pré-configurados" },
    ],
    destaquesCurtos: ["7,5 Litros", "Digital"],
    pros: [
      "Grande capacidade de 7,5 L reduz a necessidade de dividir receitas",
      "Painel digital facilita controle de tempo e temperatura",
      "Alternativa prática ao forno elétrico tradicional para porções maiores",
    ],
    contras: [
      "Corpo robusto ocupa espaço considerável na bancada",
      "Limpeza da cuba maior pede pia espaçosa",
    ],
    ofertas: ofertasPadrao("Air Fryer Arno Mega Digital AFD7 7,5L"),
    fonteEspecificacoes: "Ficha técnica oficial Arno Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "electrolux-eaf90",
    nome: "Electrolux Oven EAF90 12L",
    marca: "Electrolux",
    modelo: "EAF90",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Air fryer no formato forno (Oven) com 12 litros, bandejas e espeto giratório (rotisserie), unindo funções de fritadeira sem óleo e forno compacto.",
    idealPara: "Quem deseja assar receitas em múltiplos níveis e preparar aves inteiras.",
    especificacoes: [
      { chave: "Capacidade", valor: "12 L (formato Oven)" },
      { chave: "Potência", valor: "1700 W" },
      { chave: "Painel", valor: "Digital" },
      { chave: "Acessórios", valor: "Bandejas e espeto giratório rotisserie" },
      { chave: "Porta", valor: "Frontal com visor transparente" },
    ],
    destaquesCurtos: ["12L Oven", "1700 W"],
    pros: [
      "Versatilidade para assar em vários níveis simultaneamente",
      "Visor frontal permite acompanhar o ponto sem abrir a porta",
      "Espeto giratório amplia possibilidades de preparo",
    ],
    contras: [
      "Higienização interna envolve mais acessórios e cantos do que modelos de cesto",
      "Exige mais espaço livre para ventilação ao redor do gabinete",
    ],
    ofertas: ofertasPadrao("Air Fryer Oven Electrolux EAF90 12L"),
    fonteEspecificacoes: "Ficha técnica oficial Electrolux Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "oster-ofrt780",
    nome: "Oster Oven Digital OFRT780 12L",
    marca: "Oster",
    modelo: "OFRT780",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Modelo Oven de 12 litros da Oster com 1800 W e painel digital touch, reunindo funções de air fryer, forno elétrico e desidratador em um único aparelho.",
    idealPara: "Cozinhas completas que buscam um eletroportátil multifuncional de 12 L.",
    especificacoes: [
      { chave: "Capacidade", valor: "12 L (formato Oven)" },
      { chave: "Potência", valor: "1800 W" },
      { chave: "Painel", valor: "Digital Touch" },
      { chave: "Funções", valor: "Air fryer, forno e desidratador" },
      { chave: "Acabamento", valor: "Design multifuncional com visor frontal" },
    ],
    destaquesCurtos: ["12L Oven", "1800 W"],
    pros: [
      "Multifuncionalidade substitui ou complementa um forno pequeno",
      "Boa potência de 1800 W para o volume interno de 12 L",
      "Painel digital touch com modos dedicados",
    ],
    contras: [
      "Maior altura e profundidade exigem planejamento na bancada",
      "Cuidado extra na limpeza das resistências e porta de vidro",
    ],
    ofertas: ofertasPadrao("Air Fryer Oven Oster OFRT780 12L"),
    fonteEspecificacoes: "Ficha técnica oficial Oster Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "mondial-afon-12l-bi",
    nome: "Mondial Air Fryer Oven AFON-12L-BI",
    marca: "Mondial",
    modelo: "AFON-12L-BI",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Air fryer Oven 2 em 1 da Mondial com 12 litros totais, cesto removível de 5 litros e 3 assadeiras rasas, combinando a praticidade do cesto com o espaço de forno.",
    idealPara: "Famílias que querem alternar entre cesto removível (5 L) e assadeiras tipo forno.",
    especificacoes: [
      { chave: "Capacidade", valor: "12 L total / cesto removível de 5 L" },
      { chave: "Potência", valor: "2000 W (127V) / 2200 W (220V)" },
      { chave: "Painel", valor: "Digital com timer de 90 min" },
      { chave: "Temperatura", valor: "Até 200 °C" },
      { chave: "Acessórios", valor: "Cesto de 5 L + 3 assadeiras rasas" },
    ],
    destaquesCurtos: ["12L + Cesto 5L", "2000–2200 W"],
    pros: [
      "Combina cesto tradicional de 5 L e 3 assadeiras no mesmo equipamento",
      "Potência elevada (2000 W / 2200 W) acelera o pré-aquecimento",
      "Timer digital de até 90 minutos atende assados mais longos",
    ],
    contras: [
      "Consumo elétrico exige tomada compatível com a corrente da potência",
      "Dimensões generosas não favorecem bancadas muito compactas",
    ],
    ofertas: ofertasPadrao("Air Fryer Oven Mondial AFON-12L-BI 12L"),
    fonteEspecificacoes: "Ficha técnica oficial Mondial Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "philco-pfr15p",
    nome: "Philco Gourmet Black PFR15P 4L",
    marca: "Philco",
    modelo: "PFR15P",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Fritadeira elétrica tradicional da Philco com cuba de 4 litros (3,2 L úteis no cesto), potência de 1500 W e faixa padrão de temperatura de 80 °C a 200 °C.",
    idealPara: "Uso individual ou para casais que procuram um modelo simples de 1500 W.",
    especificacoes: [
      { chave: "Capacidade", valor: "4 L na cuba (3,2 L úteis no cesto)" },
      { chave: "Potência", valor: "1500 W" },
      { chave: "Painel", valor: "Mecânico" },
      { chave: "Temperatura / Timer", valor: "80 °C a 200 °C / 60 min" },
      { chave: "Linha", valor: "Gourmet Black" },
    ],
    destaquesCurtos: ["4L (3,2L úteis)", "1500 W"],
    pros: [
      "Boa potência de 1500 W para um corpo compacto",
      "Controles simples de temperatura e timer até 60 minutos",
      "Fácil encaixe em cozinhas pequenas e apartamentos",
    ],
    contras: [
      "Volume útil de 3,2 L pode ficar limitado para famílias maiores",
      "Não possui painel digital nem visor frontal",
    ],
    ofertas: ofertasPadrao("Air Fryer Philco Gourmet Black PFR15P"),
    fonteEspecificacoes: "Ficha técnica oficial Philco Brasil",
    atualizadoEm: DATA_CURADORIA,
  },

  // ===========================================================================
  // CELULARES CUSTO-BENEFÍCIO (5 modelos reais)
  // ===========================================================================
  {
    id: "samsung-galaxy-a55-5g",
    nome: "Samsung Galaxy A55 5G",
    marca: "Samsung",
    modelo: "Galaxy A55 5G",
    categoriaSlug: "celulares",
    resumo:
      "Intermediário avançado da Samsung com construção em vidro e laterais em alumínio, certificação IP67, tela Super AMOLED de 120 Hz e política estendida de atualizações.",
    idealPara: "Quem busca longevidade de software, acabamento premium e resistência à água.",
    especificacoes: [
      { chave: "Tela", valor: "Super AMOLED 6,6\" FHD+ 120 Hz (Gorilla Glass Victus+)" },
      { chave: "Processador", valor: "Exynos 1480 (4 nm)" },
      { chave: "Memória / Armazenamento", valor: "6/8 GB RAM · 128/256 GB (microSD híbrido)" },
      { chave: "Câmeras", valor: "50 MP (OIS) + 12 MP + 5 MP | Frontal 32 MP" },
      { chave: "Bateria / Proteção", valor: "5.000 mAh (25W) · IP67" },
    ],
    destaquesCurtos: ["AMOLED 120 Hz", "IP67 + OIS"],
    pros: [
      "Política oficial de 4 atualizações de Android e 5 anos de segurança",
      "Estrutura em alumínio com vidro e certificação IP67 contra água e poeira",
      "Câmera principal de 50 MP com estabilização óptica (OIS) e frontal de 32 MP",
    ],
    contras: [
      "Suporte máximo de carregamento é de 25 W",
      "Versão de memória varia conforme anúncio — confirme 128 GB ou 256 GB",
    ],
    ofertas: ofertasPadrao("Samsung Galaxy A55 5G"),
    fonteEspecificacoes: "Especificações oficiais Samsung Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "samsung-galaxy-a35-5g",
    nome: "Samsung Galaxy A35 5G",
    marca: "Samsung",
    modelo: "Galaxy A35 5G",
    categoriaSlug: "celulares",
    resumo:
      "Alternativa mais acessível ao A55 que preserva a tela Super AMOLED de 120 Hz com Gorilla Glass Victus+, câmera principal de 50 MP com OIS e certificação IP67.",
    idealPara: "Quem quer tela Samsung de 120 Hz, IP67 e atualizações longas gastando menos que no A55.",
    especificacoes: [
      { chave: "Tela", valor: "Super AMOLED 6,6\" FHD+ 120 Hz (Gorilla Glass Victus+)" },
      { chave: "Processador", valor: "Exynos 1380 (5 nm)" },
      { chave: "Memória / Armazenamento", valor: "6/8 GB RAM · 128/256 GB (expansível)" },
      { chave: "Câmeras", valor: "50 MP (OIS) + 8 MP + 5 MP | Frontal 13 MP" },
      { chave: "Bateria / Proteção", valor: "5.000 mAh (25W) · IP67" },
    ],
    destaquesCurtos: ["AMOLED 120 Hz", "IP67"],
    pros: [
      "Mesma política de longo prazo de atualizações Android da linha Galaxy A",
      "Mantém certificação IP67 e câmera principal com OIS",
      "Tela Super AMOLED de ótima legibilidade",
    ],
    contras: [
      "Laterais em plástico em vez do alumínio do A55",
      "Câmera ultrawide (8 MP) e frontal (13 MP) mais simples que as do A55",
    ],
    ofertas: ofertasPadrao("Samsung Galaxy A35 5G"),
    fonteEspecificacoes: "Especificações oficiais Samsung Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "motorola-moto-g84-5g",
    nome: "Motorola Moto G84 5G",
    marca: "Motorola",
    modelo: "Moto G84 5G",
    categoriaSlug: "celulares",
    resumo:
      "Smartphone leve com painel pOLED de 6,55\" a 120 Hz (10-bit), 8 GB de RAM, 256 GB de armazenamento de fábrica e câmera principal de 50 MP com estabilização óptica.",
    idealPara: "Quem valoriza aparelho leve, 256 GB nativos e carregamento de 30 W na caixa.",
    especificacoes: [
      { chave: "Tela", valor: "pOLED 6,55\" FHD+ 120 Hz (10-bit)" },
      { chave: "Processador", valor: "Snapdragon 695 5G (6 nm)" },
      { chave: "Memória / Armazenamento", valor: "8 GB RAM · 256 GB (expansível)" },
      { chave: "Câmeras", valor: "50 MP (OIS) + 8 MP | Frontal 16 MP" },
      { chave: "Bateria / Peso", valor: "5.000 mAh (30W TurboPower) · ~166 g" },
    ],
    destaquesCurtos: ["pOLED 120 Hz", "8 GB / 256 GB"],
    pros: [
      "Muito leve (~166 g) e confortável para uso prolongado com uma mão",
      "Já traz 8 GB de RAM e 256 GB de armazenamento na configuração padrão",
      "Acompanha carregador TurboPower de 30 W na embalagem",
    ],
    contras: [
      "Proteção IP54 protege apenas contra respingos, não imersão",
      "Política de atualizações de Android mais curta que a da Samsung",
    ],
    ofertas: ofertasPadrao("Motorola Moto G84 5G 256GB"),
    fonteEspecificacoes: "Especificações oficiais Motorola Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "motorola-moto-g54-5g",
    nome: "Motorola Moto G54 5G",
    marca: "Motorola",
    modelo: "Moto G54 5G",
    categoriaSlug: "celulares",
    resumo:
      "Opção de entrada com 5G da Motorola que combina tela FHD+ de 120 Hz, câmera principal de 50 MP com OIS e bateria de 5.000 mAh.",
    idealPara: "Quem prioriza conectividade 5G, câmera com OIS e economia.",
    especificacoes: [
      { chave: "Tela", valor: "IPS LCD 6,5\" FHD+ 120 Hz" },
      { chave: "Processador", valor: "MediaTek Dimensity 7020 (6 nm)" },
      { chave: "Memória / Armazenamento", valor: "4/8 GB RAM · 128/256 GB (expansível)" },
      { chave: "Câmeras", valor: "50 MP (OIS) + 2 MP | Frontal 16 MP" },
      { chave: "Bateria / Proteção", valor: "5.000 mAh · IP52" },
    ],
    destaquesCurtos: ["5G acessível", "50 MP OIS"],
    pros: [
      "Conectividade 5G e câmera principal com estabilização óptica",
      "Interface limpa e fluida próxima ao Android puro",
      "Bom equilíbrio geral na versão de 8 GB de RAM",
    ],
    contras: [
      "Tela IPS LCD não tem o mesmo contraste de painéis OLED/AMOLED",
      "Evite a versão de 4 GB de RAM se pretende usar muitos apps simultâneos",
    ],
    ofertas: ofertasPadrao("Motorola Moto G54 5G"),
    fonteEspecificacoes: "Especificações oficiais Motorola Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "xiaomi-redmi-note-13-5g",
    nome: "Xiaomi Redmi Note 13 5G",
    marca: "Xiaomi",
    modelo: "Redmi Note 13 5G",
    categoriaSlug: "celulares",
    resumo:
      "Intermediário popular com tela AMOLED de 6,67\" a 120 Hz, câmera principal de 108 MP e carregamento rápido de 33 W.",
    idealPara: "Quem busca tela AMOLED ampla, carregamento de 33 W e boa nitidez diurna.",
    especificacoes: [
      { chave: "Tela", valor: "AMOLED 6,67\" FHD+ 120 Hz" },
      { chave: "Processador", valor: "MediaTek Dimensity 6080 (6 nm)" },
      { chave: "Memória / Armazenamento", valor: "6/8 GB RAM · 128/256 GB (expansível)" },
      { chave: "Câmeras", valor: "108 MP + 8 MP + 2 MP | Frontal 16 MP" },
      { chave: "Bateria / Proteção", valor: "5.000 mAh (33W) · IP54" },
    ],
    destaquesCurtos: ["AMOLED 120 Hz", "33 W / 108 MP"],
    pros: [
      "Painel AMOLED de 6,67\" e 120 Hz oferece ótimo contraste para vídeos",
      "Carregamento rápido de 33 W supera os 25 W de rivais diretos",
      "Design fino com proteção básica IP54 contra respingos",
    ],
    contras: [
      "Não possui estabilização óptica (OIS) na câmera principal",
      "Verifique se o anúncio é da versão 5G (Dimensity 6080) e não da 4G",
    ],
    ofertas: ofertasPadrao("Xiaomi Redmi Note 13 5G"),
    fonteEspecificacoes: "Especificações oficiais Xiaomi",
    atualizadoEm: DATA_CURADORIA,
  },

  // ===========================================================================
  // NOTEBOOKS PARA ESTUDAR (5 linhas reais no Brasil)
  // ===========================================================================
  {
    id: "acer-aspire-5",
    nome: "Acer Aspire 5 (15,6\" Full HD)",
    marca: "Acer",
    modelo: "Aspire 5",
    categoriaSlug: "informatica",
    resumo:
      "Notebook intermediário versátil muito procurado por estudantes pela tela Full HD (com opções IPS), bom desempenho com Core i5 ou Ryzen 5 e facilidade de upgrade.",
    idealPara: "Estudantes universitários que querem longevidade e possibilidade de expandir RAM e SSD.",
    especificacoes: [
      { chave: "Tela", valor: "15,6\" Full HD (opções com painel IPS)" },
      { chave: "Processador", valor: "Intel Core i5 (13ª ger.) ou AMD Ryzen 5 (conforme SKU)" },
      { chave: "Memória RAM", valor: "8 GB ou 16 GB (expansível em vários SKUs)" },
      { chave: "Armazenamento", valor: "SSD NVMe 256 GB ou 512 GB" },
      { chave: "Perfil", valor: "Estudos, escritório e multitarefa" },
    ],
    destaquesCurtos: ["15,6\" Full HD", "Expansível"],
    pros: [
      "Facilidade de upgrade de RAM e armazenamento prolonga a vida útil",
      "Configurações com painel IPS oferecem melhores ângulos de visão",
      "Bom equilíbrio entre desempenho, teclado numérico e construção",
    ],
    contras: [
      "Atenção ao código exato (SKU): confirme se vem com Linux ou Windows e tipo de painel",
      "Peso típico de 15,6\" exige mochila adequada para transporte diário",
    ],
    ofertas: ofertasPadrao("Notebook Acer Aspire 5 15.6 Full HD SSD"),
    fonteEspecificacoes: "Catálogo oficial Acer Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "lenovo-ideapad-slim-3",
    nome: "Lenovo IdeaPad 1 / Slim 3",
    marca: "Lenovo",
    modelo: "IdeaPad 1 / Slim 3",
    categoriaSlug: "informatica",
    resumo:
      "Linha de entrada e intermediária da Lenovo reconhecida pelo teclado confortável no padrão ABNT2, SSD NVMe ágil e opções com Intel Core ou AMD Ryzen.",
    idealPara: "Estudantes focados em leitura, textos, aulas online e planilhas.",
    especificacoes: [
      { chave: "Tela", valor: "15,6\" (HD TN nos básicos; FHD antirreflexo nos Slim)" },
      { chave: "Processador", valor: "Intel Core i3/i5 ou AMD Ryzen 5 (conforme SKU)" },
      { chave: "Memória RAM", valor: "8 GB (confira expansibilidade por modelo)" },
      { chave: "Armazenamento", valor: "SSD NVMe 256 GB ou 512 GB" },
      { chave: "Teclado", valor: "Padrão ABNT2 com numérico" },
    ],
    destaquesCurtos: ["SSD NVMe", "ABNT2"],
    pros: [
      "Teclado confortável para digitação longa de trabalhos acadêmicos",
      "Ampla oferta de configurações para diferentes orçamentos",
      "SSD NVMe garante abertura rápida do sistema e navegadores",
    ],
    contras: [
      "Versões mais baratas utilizam tela TN — prefira Full HD se ler por muitas horas",
      "Algumas subversões trazem parte da RAM soldada",
    ],
    ofertas: ofertasPadrao("Notebook Lenovo IdeaPad Slim 3 8GB SSD"),
    fonteEspecificacoes: "Catálogo oficial Lenovo Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "samsung-galaxy-book4",
    nome: "Samsung Galaxy Book4",
    marca: "Samsung",
    modelo: "Galaxy Book4",
    categoriaSlug: "informatica",
    resumo:
      "Notebook fino e moderno com acabamento refinado, tela de 15,6\" Full HD e integração prática com celulares e tablets da linha Galaxy.",
    idealPara: "Quem leva o notebook na mochila diariamente e prioriza portabilidade e design.",
    especificacoes: [
      { chave: "Tela", valor: "15,6\" Full HD LED" },
      { chave: "Processador", valor: "Intel Core i3 ou i5 (ex.: i5-1335U conforme SKU)" },
      { chave: "Memória RAM", valor: "8 GB (soldada em vários SKUs)" },
      { chave: "Armazenamento", valor: "SSD NVMe 256 GB ou 512 GB" },
      { chave: "Diferencial", valor: "Corpo fino e integração ao ecossistema Galaxy" },
    ],
    destaquesCurtos: ["Design Fino", "15,6\" Full HD"],
    pros: [
      "Visual discreto, perfil fino e construção com aspecto sofisticado",
      "Recursos práticos de compartilhamento com smartphones Samsung",
      "Tela Full HD agradável para estudo e consumo de aulas em vídeo",
    ],
    contras: [
      "Memória RAM soldada impede upgrade futuro em diversos modelos da linha",
      "Verifique se o SKU escolhido já entrega 512 GB se armazenar muitos arquivos",
    ],
    ofertas: ofertasPadrao("Notebook Samsung Galaxy Book4 15.6 Full HD"),
    fonteEspecificacoes: "Catálogo oficial Samsung Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "dell-inspiron-15",
    nome: "Dell Inspiron 15",
    marca: "Dell",
    modelo: "Inspiron 15",
    categoriaSlug: "informatica",
    resumo:
      "Linha tradicional para estudos e trabalho corporativo, com boa ergonomia de digitação, opções de tela Full HD 120 Hz e suporte técnico consolidado no Brasil.",
    idealPara: "Quem prioriza estabilidade, digitação confortável e suporte pós-venda tradicional.",
    especificacoes: [
      { chave: "Tela", valor: "15,6\" Full HD (versões com 120 Hz)" },
      { chave: "Processador", valor: "Intel Core i3 ou i5 (ex.: i5-1334U conforme SKU)" },
      { chave: "Memória RAM", valor: "8 GB (slots expansíveis na maioria dos SKUs)" },
      { chave: "Armazenamento", valor: "SSD NVMe 256 GB ou 512 GB" },
      { chave: "Ergonomia", valor: "Dobradiça eleva levemente a base para ventilação" },
    ],
    destaquesCurtos: ["15,6\" FHD", "Suporte Dell"],
    pros: [
      "Dobradiça inclinável melhora postura de digitação e fluxo de ar",
      "Possibilidade de upgrade de RAM na maioria das variantes de 15 polegadas",
      "Algumas versões trazem tela de 120 Hz para rolagem mais fluida",
    ],
    contras: [
      "Acabamento sóbrio foca em durabilidade, não em ultraleveza",
      "Confira o sistema operacional (Windows ou Ubuntu Linux) na ficha do anúncio",
    ],
    ofertas: ofertasPadrao("Notebook Dell Inspiron 15 Core i5 SSD"),
    fonteEspecificacoes: "Catálogo oficial Dell Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "asus-vivobook-15",
    nome: "Asus Vivobook 15",
    marca: "Asus",
    modelo: "Vivobook 15",
    categoriaSlug: "informatica",
    resumo:
      "Notebook de visual moderno com bordas finas na tela de 15,6\" Full HD, disponível com processadores Intel Core ou AMD Ryzen e foco em uso acadêmico cotidiano.",
    idealPara: "Universitários que procuram tela ampla de bordas finas e estética atual.",
    especificacoes: [
      { chave: "Tela", valor: "15,6\" Full HD com bordas finas" },
      { chave: "Processador", valor: "Intel Core i3/i5 ou AMD Ryzen (conforme SKU)" },
      { chave: "Memória RAM", valor: "8 GB (modelos Go costumam ser soldados)" },
      { chave: "Armazenamento", valor: "SSD NVMe 256 GB ou 512 GB" },
      { chave: "Diferencial", valor: "Design leve e moderno com teclado numérico" },
    ],
    destaquesCurtos: ["Bordas Finas", "SSD NVMe"],
    pros: [
      "Visual contemporâneo e boa experiência de touchpad e teclado",
      "Tela Full HD facilita dividir PDF e editor de texto lado a lado",
      "Ampla disponibilidade no varejo brasileiro",
    ],
    contras: [
      "Verifique a diferença entre Vivobook 15 padrão e Vivobook Go antes de comprar",
      "Expansibilidade de RAM varia conforme a revisão do modelo",
    ],
    ofertas: ofertasPadrao("Notebook Asus Vivobook 15 Full HD SSD"),
    fonteEspecificacoes: "Catálogo oficial Asus Brasil",
    atualizadoEm: DATA_CURADORIA,
  },

  // ===========================================================================
  // FONES BLUETOOTH (5 modelos reais)
  // ===========================================================================
  {
    id: "anker-soundcore-q30",
    nome: "Anker Soundcore Life Q30",
    marca: "Anker Soundcore",
    modelo: "Life Q30",
    categoriaSlug: "tecnologia",
    resumo:
      "Headphone over-ear com cancelamento ativo de ruído híbrido (3 modos), drivers de 40 mm e até 60 horas de bateria com ANC desligado.",
    idealPara: "Viagens, transporte público, estudo e longas jornadas de home office.",
    especificacoes: [
      { chave: "Formato", valor: "Over-ear (envolve toda a orelha)" },
      { chave: "Cancelamento de Ruído", valor: "ANC híbrido com 3 modos + Transparência" },
      { chave: "Bateria", valor: "Até 40h (ANC ligado) / até 60h (ANC desligado)" },
      { chave: "Drivers", valor: "40 mm com certificação Hi-Res (via cabo)" },
      { chave: "Recursos", valor: "App Soundcore com equalizador e conexão multiponto" },
    ],
    destaquesCurtos: ["ANC Híbrido", "Até 60h"],
    pros: [
      "Excelente autonomia mesmo com cancelamento ativo ligado (40 h)",
      "App oficial completo com dezenas de perfis de equalização",
      "Conexão multiponto alterna facilmente entre notebook e celular",
    ],
    contras: [
      "Formato over-ear pode esquentar em dias muito quentes ou treinos intensos",
      "Lotes variam versão de Bluetooth (5.0 / 5.3) — confira na embalagem",
    ],
    ofertas: ofertasPadrao("Fone Anker Soundcore Life Q30"),
    fonteEspecificacoes: "Especificações oficiais Soundcore / Anker",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "edifier-w820nb-plus",
    nome: "Edifier W820NB Plus",
    marca: "Edifier",
    modelo: "W820NB Plus",
    categoriaSlug: "tecnologia",
    resumo:
      "Headphone over-ear confortável com cancelamento híbrido de ruído, certificação Hi-Res Audio, modo jogo de baixa latência e bateria de longa duração.",
    idealPara: "Quem prioriza conforto prolongado, áudio equilibrado e uso via USB-C ou Bluetooth.",
    especificacoes: [
      { chave: "Formato", valor: "Over-ear com almofadas macias" },
      { chave: "Cancelamento de Ruído", valor: "ANC híbrido + redução de ruído em chamadas" },
      { chave: "Bateria", valor: "Até 33–35h (ANC ligado) / até 49–50h (desligado)" },
      { chave: "Certificação", valor: "Hi-Res Audio (cabo USB-C e wireless avançado)" },
      { chave: "Extra", valor: "Modo Game de baixa latência" },
    ],
    destaquesCurtos: ["Hi-Res + ANC", "Até 49h"],
    pros: [
      "Conchas macias confortáveis para várias horas de estudo ou trabalho",
      "Som equilibrado com certificação Hi-Res Audio",
      "Suporta áudio digital direto via cabo USB-C",
    ],
    contras: [
      "Não possui entrada analógica P2 tradicional (3,5 mm)",
      "Versão Plus costuma custar mais que a W820NB padrão",
    ],
    ofertas: ofertasPadrao("Fone Edifier W820NB Plus"),
    fonteEspecificacoes: "Especificações oficiais Edifier Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "jbl-tune-520bt",
    nome: "JBL Tune 520BT",
    marca: "JBL",
    modelo: "Tune 520BT",
    categoriaSlug: "tecnologia",
    resumo:
      "Headphone on-ear leve com Bluetooth 5.3, graves marcantes JBL Pure Bass, conexão multiponto e até 57 horas de bateria com recarga rápida.",
    idealPara: "Uso urbano diário para quem quer fone leve, dobrável e com bateria duradoura.",
    especificacoes: [
      { chave: "Formato", valor: "On-ear (apoia sobre as orelhas)" },
      { chave: "Bluetooth", valor: "5.3 com conexão multiponto" },
      { chave: "Bateria", valor: "Até 57h + carga rápida (5 min ≈ 3h)" },
      { chave: "Drivers", valor: "33 mm (JBL Pure Bass)" },
      { chave: "App", valor: "JBL Headphones com equalizador e VoiceAware" },
    ],
    destaquesCurtos: ["Bluetooth 5.3", "Até 57h"],
    pros: [
      "Autonomia muito alta de até 57 horas em um fone leve e dobrável",
      "Bluetooth 5.3 com conexão multiponto e aplicativo oficial",
      "Carga rápida prática para rotinas corridas",
    ],
    contras: [
      "Não conta com cancelamento ativo de ruído (ANC)",
      "Apoio on-ear pode pressionar as orelhas em sessões muito longas",
    ],
    ofertas: ofertasPadrao("Fone JBL Tune 520BT"),
    fonteEspecificacoes: "Especificações oficiais JBL Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "samsung-galaxy-buds-fe",
    nome: "Samsung Galaxy Buds FE",
    marca: "Samsung",
    modelo: "Galaxy Buds FE",
    categoriaSlug: "tecnologia",
    resumo:
      "Earbud TWS intra-auricular com cancelamento ativo de ruído, abas de fixação auricular para maior firmeza e integração nativa com o ecossistema Galaxy.",
    idealPara: "Usuários de celulares Android/Samsung que preferem fone compacto com ANC.",
    especificacoes: [
      { chave: "Formato", valor: "TWS intra-auricular com abas de fixação" },
      { chave: "Bluetooth", valor: "5.2" },
      { chave: "Cancelamento de Ruído", valor: "ANC + Modo Som Ambiente" },
      { chave: "Bateria", valor: "Até 6h com ANC ligado (~21h totais com estojo)" },
      { chave: "Peso", valor: "5,6 g por fone" },
    ],
    destaquesCurtos: ["TWS com ANC", "5,6 g / fone"],
    pros: [
      "Abas de fixação melhoram a estabilidade ao caminhar ou se exercitar",
      "Cancelamento ativo eficiente para um fone compacto",
      "Integração fluida com o aplicativo Galaxy Wearable",
    ],
    contras: [
      "Autonomia por carga com ANC é menor que a de headphones over-ear",
      "Recursos avançados do ecossistema funcionam melhor em aparelhos Samsung",
    ],
    ofertas: ofertasPadrao("Samsung Galaxy Buds FE"),
    fonteEspecificacoes: "Especificações oficiais Samsung Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "qcy-t13-enc",
    nome: "QCY T13 / T13 ENC",
    marca: "QCY",
    modelo: "T13 ENC",
    categoriaSlug: "tecnologia",
    resumo:
      "Fone TWS de entrada muito popular no Brasil, entregando até 40 horas de autonomia total com o estojo, resistência IPX4 e aplicativo de ajustes.",
    idealPara: "Quem procura fone sem fio compacto de entrada para músicas e chamadas cotidianas.",
    especificacoes: [
      { chave: "Formato", valor: "TWS intra-auricular" },
      { chave: "Bluetooth", valor: "5.1" },
      { chave: "Bateria", valor: "Até 8h nos fones + 32h no estojo (~40h total)" },
      { chave: "Proteção", valor: "IPX4 (suor e respingos)" },
      { chave: "Extras", valor: "ENC em chamadas, App QCY e modo Sleep" },
    ],
    destaquesCurtos: ["40h Totais", "IPX4"],
    pros: [
      "Ótima autonomia para um TWS de entrada (até 8h contínuas)",
      "Aplicativo oficial permite customizar equalizador e controles por toque",
      "Proteção IPX4 atende caminhadas e treinos leves",
    ],
    contras: [
      "Versão padrão possui ENC (para chamadas), não ANC — confira se deseja a variante ANC",
      "Acabamento simples compatível com a faixa de entrada",
    ],
    ofertas: ofertasPadrao("Fone Bluetooth QCY T13 ENC"),
    fonteEspecificacoes: "Especificações oficiais QCY Brasil",
    atualizadoEm: DATA_CURADORIA,
  },

  // ===========================================================================
  // ASPIRADORES ROBÔS (5 modelos reais)
  // ===========================================================================
  {
    id: "xiaomi-robot-vacuum-s20",
    nome: "Xiaomi Robot Vacuum S20",
    marca: "Xiaomi",
    modelo: "Robot Vacuum S20",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Robô aspirador inteligente com navegação a laser LDS 360°, alta sucção de 5.000 Pa, tanque 2 em 1 e controle completo pelo app Mi Home / Xiaomi Home.",
    idealPara: "Residências com pelos de pets, tapetes e necessidade de mapeamento preciso.",
    especificacoes: [
      { chave: "Sucção", valor: "5.000 Pa" },
      { chave: "Navegação", valor: "Laser LDS 360° com mapeamento" },
      { chave: "Reservatórios", valor: "400 ml (pó) / 270 ml (água)" },
      { chave: "Autonomia", valor: "Até ~120 min (retorno automático à base)" },
      { chave: "Conectividade", valor: "Wi-Fi, App Xiaomi Home, Alexa e Google Assistant" },
    ],
    destaquesCurtos: ["5.000 Pa", "Laser LDS"],
    pros: [
      "Sucção elevada de 5.000 Pa lida muito bem com poeira fina e pelos de pets",
      "Navegação LDS traça rotas inteligentes em zigue-zague e em Y",
      "Retorno automático à base de carregamento",
    ],
    contras: [
      "Altura de aproximadamente 10,3 cm pode impedir entrada sob sofás muito baixos",
      "Não possui torre de autolimpeza integrada",
    ],
    ofertas: ofertasPadrao("Xiaomi Robot Vacuum S20"),
    fonteEspecificacoes: "Especificações oficiais Xiaomi Brasil / Global",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "kabum-smart-700",
    nome: "KaBuM! Smart 700",
    marca: "KaBuM! Smart",
    modelo: "Smart 700",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Robô aspirador com mapeamento a laser LDS 3D, sucção de 2.000 Pa, filtro HEPA, controle eletrônico de vazão de água e reservatório de pó de 600 ml.",
    idealPara: "Quem deseja mapeamento a laser e aplicativo em português com bom reservatório de pó.",
    especificacoes: [
      { chave: "Sucção", valor: "2.000 Pa (28 W nominal)" },
      { chave: "Navegação", valor: "Laser 3D (LDS) e giroscópio" },
      { chave: "Reservatórios", valor: "600 ml (pó) / 350 ml (água)" },
      { chave: "Autonomia", valor: "Até 140 min (bateria 3.000 mAh)" },
      { chave: "Extras", valor: "Filtro HEPA, Wi-Fi 2.4 GHz, Alexa/Google" },
    ],
    destaquesCurtos: ["Laser LDS", "600 ml pó"],
    pros: [
      "Reservatório de pó grande (600 ml) reduz frequência de esvaziamento",
      "Mapeamento a laser com controle eletrônico de água em 3 níveis",
      "Retorno automático à base e compatibilidade com assistentes de voz",
    ],
    contras: [
      "Sucção de 2.000 Pa é menor que a do Xiaomi S20 para tapetes densos",
      "Conecta apenas em redes Wi-Fi 2.4 GHz",
    ],
    ofertas: ofertasPadrao("Aspirador Robo Kabum Smart 700"),
    fonteEspecificacoes: "Ficha técnica oficial KaBuM! Smart",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "wap-robot-w400",
    nome: "WAP Robot W400",
    marca: "WAP",
    modelo: "Robot W400",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Modelo intermediário da fabricante nacional WAP que varre, aspira e passa pano com retorno automático à base e recursos de controle inteligente conforme versão.",
    idealPara: "Casas médias com pisos frios e laminados que buscam marca nacional consolidada.",
    especificacoes: [
      { chave: "Funções", valor: "Varre, aspira e passa pano" },
      { chave: "Base", valor: "Retorno automático para carregamento" },
      { chave: "Sensores", valor: "Antiqueda e anticolisão" },
      { chave: "Reservatórios", valor: "Compartimento para pó e tanque de água" },
      { chave: "Marca", valor: "WAP (assistência nacional)" },
    ],
    destaquesCurtos: ["3 em 1", "Base auto"],
    pros: [
      "Boa capilaridade de peças de reposição e assistência no Brasil",
      "Retorno automático à base traz mais autonomia à rotina",
      "Atende bem manutenção diária de pisos frios e laminados",
    ],
    contras: [
      "Não substitui aspiradores a laser de alta sucção em tapetes grossos",
      "Confira as funções exatas de app/assistente da revisão anunciada",
    ],
    ofertas: ofertasPadrao("Aspirador Robo WAP Robot W400"),
    fonteEspecificacoes: "Ficha técnica oficial WAP Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "electrolux-erb20",
    nome: "Electrolux ERB20 (Home-e Control)",
    marca: "Electrolux",
    modelo: "ERB20",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Robô aspirador ultracompacto com apenas 7 cm de altura, controle remoto físico, filtro HEPA e autonomia declarada de até 2h20 na potência mínima.",
    idealPara: "Apartamentos compactos com móveis baixos onde robôs a laser não entram.",
    especificacoes: [
      { chave: "Altura", valor: "7 cm (perfil ultra slim)" },
      { chave: "Navegação", valor: "Aleatória com controle remoto físico" },
      { chave: "Filtro / Reservatório", valor: "Filtro tipo HEPA · 220 ml" },
      { chave: "Autonomia", valor: "Até 2h20 (na potência mínima)" },
      { chave: "Recarga", valor: "Manual por cabo direto" },
    ],
    destaquesCurtos: ["7 cm altura", "Controle remoto"],
    pros: [
      "Apenas 7 cm de altura permite limpar embaixo de camas e sofás baixos",
      "Acompanha controle remoto sem exigir configuração de Wi-Fi",
      "Filtro HEPA ajuda a reter partículas finas",
    ],
    contras: [
      "Não possui base de retorno automático nem mapeamento inteligente",
      "Reservatório pequeno (220 ml) pede esvaziamento frequente",
    ],
    ofertas: ofertasPadrao("Aspirador Robo Electrolux ERB20"),
    fonteEspecificacoes: "Ficha técnica oficial Electrolux Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "wap-robot-w100",
    nome: "WAP Robot W100",
    marca: "WAP",
    modelo: "Robot W100",
    categoriaSlug: "eletrodomesticos",
    resumo:
      "Robô aspirador de entrada focado em manutenção leve de poeira e migalhas, com 3 modos de limpeza, sensores antiqueda e função de pano seco ou úmido manual.",
    idealPara: "Quem quer experimentar um robô aspirador básico investindo pouco.",
    especificacoes: [
      { chave: "Funções", valor: "Varre, aspira e passa pano (manual)" },
      { chave: "Navegação", valor: "Aleatória (cantos, espiral e aleatório)" },
      { chave: "Reservatório", valor: "Aprox. 250 ml" },
      { chave: "Autonomia", valor: "Até 1h40 a 2h (conforme piso/lote)" },
      { chave: "Sensores", valor: "Antiqueda e anticolisão" },
    ],
    destaquesCurtos: ["Entrada", "3 modos"],
    pros: [
      "Simplicidade máxima de operação com um toque",
      "Baixo custo de manutenção e fácil reposição de escovas",
      "Ajuda na limpeza leve diária de poeira e fios",
    ],
    contras: [
      "Sem aplicativo, mapeamento ou base de carregamento automática",
      "Potência modesta (~17 W) não é indicada para sujeira pesada ou tapetes felpudos",
    ],
    ofertas: ofertasPadrao("Aspirador Robo WAP Robot W100"),
    fonteEspecificacoes: "Ficha técnica oficial WAP Brasil",
    atualizadoEm: DATA_CURADORIA,
  },

  // ===========================================================================
  // CAFETEIRAS (5 modelos reais)
  // ===========================================================================
  {
    id: "nespresso-essenza-mini",
    nome: "Nespresso Essenza Mini",
    marca: "Nespresso",
    modelo: "Essenza Mini",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Cafeteira de cápsulas ultracompacta com bomba de 19 bar, aquecimento rápido em cerca de 25 segundos e preparo direto de Espresso (40 ml) e Lungo (110 ml).",
    idealPara: "Quem prioriza espresso encorpado, praticidade e ocupa mínimo espaço na bancada.",
    especificacoes: [
      { chave: "Sistema", valor: "Cápsulas Nespresso Original" },
      { chave: "Pressão", valor: "19 bar" },
      { chave: "Reservatório de Água", valor: "Aprox. 600 ml" },
      { chave: "Preparos", valor: "Espresso (40 ml) e Lungo (110 ml)" },
      { chave: "Peso", valor: "Aprox. 2,3 kg" },
    ],
    destaquesCurtos: ["19 bar", "Ultracompacta"],
    pros: [
      "Ocupa pouquíssimo espaço e aquece em cerca de 25 segundos",
      "Bomba de 19 bar entrega extração consistente e crema densa",
      "Ampla oferta de cápsulas originais e compatíveis no Brasil",
    ],
    contras: [
      "Não possui vaporizador de leite integrado",
      "Espaço reduzido sob o bico limita copos muito altos",
    ],
    ofertas: ofertasPadrao("Cafeteira Nespresso Essenza Mini"),
    fonteEspecificacoes: "Ficha técnica oficial Nespresso Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "dolce-gusto-genio-s",
    nome: "Nescafé Dolce Gusto Genio S",
    marca: "Arno / Nescafé",
    modelo: "Dolce Gusto Genio S",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Cafeteira multibebidas de cápsulas com 15 bar de pressão, reservatório de 800 ml, função XL (até 300 ml) e preparo de bebidas quentes e frias.",
    idealPara: "Famílias que apreciam cappuccinos, achocolatados, chás gelados e cafés.",
    especificacoes: [
      { chave: "Sistema", valor: "Cápsulas Dolce Gusto (multibebidas)" },
      { chave: "Pressão", valor: "15 bar" },
      { chave: "Reservatório de Água", valor: "Aprox. 800 ml" },
      { chave: "Função XL", valor: "Bebidas até 300 ml" },
      { chave: "Modo Eco", valor: "Desligamento automático após 1 min" },
    ],
    destaquesCurtos: ["15 bar", "Multibebidas"],
    pros: [
      "Grande variedade de cápsulas quentes, frias e com leite",
      "Função XL atende canecas maiores no café da manhã",
      "Desligamento rápido ajuda a economizar energia",
    ],
    contras: [
      "Bebidas cremosas em cápsula costumam ter custo unitário mais alto",
      "Cápsulas com leite usam leite em pó solúvel em vez de leite fresco vaporizado",
    ],
    ofertas: ofertasPadrao("Cafeteira Dolce Gusto Genio S"),
    fonteEspecificacoes: "Ficha técnica oficial Nescafé Dolce Gusto / Arno",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "oster-primalatte",
    nome: "Oster PrimaLatte (II / Touch)",
    marca: "Oster",
    modelo: "PrimaLatte",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Cafeteira espresso semiautomática com 19 bar, reservatório de leite removível para cappuccinos automáticos e compatibilidade 3 em 1 (pó, sachê e cápsulas Nespresso conforme versão).",
    idealPara: "Entusiastas de cappuccino e latte que querem alternar entre pó de café e cápsulas.",
    especificacoes: [
      { chave: "Tipo", valor: "Espresso semiautomática 3 em 1" },
      { chave: "Pressão", valor: "19 bar" },
      { chave: "Reservatório de Água", valor: "Aprox. 1,5 L" },
      { chave: "Reservatório de Leite", valor: "Removível (aprox. 300–500 ml)" },
      { chave: "Compatibilidade", valor: "Café moído, sachê E.S.E. e adaptador Nespresso" },
    ],
    destaquesCurtos: ["19 bar", "Leite automático"],
    pros: [
      "Prepara cappuccinos e lattes com leite fresco com um toque",
      "Liberdade para usar café moído fresco ou cápsulas compatíveis",
      "Reservatório de água amplo de 1,5 L",
    ],
    contras: [
      "Exige rotina de limpeza frequente no sistema e reservatório de leite",
      "Mais volumosa e barulhenta do que cafeteiras compactas",
    ],
    ofertas: ofertasPadrao("Cafeteira Oster PrimaLatte"),
    fonteEspecificacoes: "Ficha técnica oficial Oster Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "electrolux-ecm10",
    nome: "Electrolux Efficient ECM10",
    marca: "Electrolux",
    modelo: "ECM10",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Cafeteira elétrica de filtro compacta com sistema corta-pingos, filtro permanente reutilizável e placa aquecedora antiaderente para o café coado do dia a dia.",
    idealPara: "Quem prefere café preto coado tradicional com baixo custo por xícara.",
    especificacoes: [
      { chave: "Tipo", valor: "Cafeteira elétrica de filtro (coado)" },
      { chave: "Potência", valor: "Aprox. 550–600 W (conforme voltagem)" },
      { chave: "Jarra", valor: "Aprox. 600–750 ml" },
      { chave: "Filtro", valor: "Permanente reutilizável" },
      { chave: "Recursos", valor: "Sistema corta-pingos e placa aquecedora" },
    ],
    destaquesCurtos: ["Café Coado", "Filtro reutilizável"],
    pros: [
      "Filtro permanente elimina a compra constante de filtros de papel",
      "Sistema corta-pingos evita sujeira ao servir durante a passagem",
      "Formato compacto e fácil manutenção",
    ],
    contras: [
      "Não prepara espresso nem bebidas com pressão/crema",
      "Café mantido muito tempo na placa aquecedora pode perder aroma",
    ],
    ofertas: ofertasPadrao("Cafeteira Eletrica Electrolux ECM10"),
    fonteEspecificacoes: "Ficha técnica oficial Electrolux Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "mondial-c-08",
    nome: "Mondial Pratic / Dolce Arome C-08",
    marca: "Mondial",
    modelo: "C-08",
    categoriaSlug: "casa-e-cozinha",
    resumo:
      "Cafeteira elétrica tradicional de filtro, leve e simples, equipada com porta-filtro removível, corta-pingos, placa aquecedora e colher dosadora.",
    idealPara: "Uso individual ou casais que buscam uma cafeteira básica para café coado diário.",
    especificacoes: [
      { chave: "Tipo", valor: "Cafeteira elétrica de filtro" },
      { chave: "Potência", valor: "Aprox. 550 W (127V) / 600 W (220V)" },
      { chave: "Capacidade", valor: "Versões de 15 xícaras (550–600 ml)" },
      { chave: "Porta-filtro", valor: "Removível para fácil lavagem" },
      { chave: "Recursos", valor: "Corta-pingos e placa aquecedora" },
    ],
    destaquesCurtos: ["15 xícaras", "Simples"],
    pros: [
      "Muito prática para preparar café coado sem complicação",
      "Porta-filtro removível agiliza descarte do pó e limpeza",
      "Corpo leve que ocupa pouquíssimo espaço",
    ],
    contras: [
      "Construção simples em plástico compatível com modelo básico",
      "Jarra de vidro exige cuidado extra contra impactos",
    ],
    ofertas: ofertasPadrao("Cafeteira Eletrica Mondial C-08"),
    fonteEspecificacoes: "Ficha técnica oficial Mondial Brasil",
    atualizadoEm: DATA_CURADORIA,
  },

  // ===========================================================================
  // TECLADOS MECÂNICOS (4 modelos reais — rota /teclados/melhor-teclado-ate-200)
  // ===========================================================================
  {
    id: "redragon-kumara-k552",
    nome: "Redragon Kumara K552",
    marca: "Redragon",
    modelo: "Kumara K552",
    categoriaSlug: "teclados",
    resumo:
      "Clássico teclado mecânico TKL (sem numérico) amplamente vendido no Brasil em padrão ABNT2, com estrutura reforçada, switches Outemu e suporte hot-swap nas revisões recentes.",
    idealPara: "Quem quer teclado mecânico ABNT2 compacto com espaço extra para o mouse.",
    especificacoes: [
      { chave: "Formato / Layout", valor: "TKL (80%) · ABNT2 (com Ç)" },
      { chave: "Switches", valor: "Outemu (Blue, Red ou Brown conforme versão)" },
      { chave: "Hot-Swap", valor: "Sim, nas versões DIY recentes" },
      { chave: "Anti-Ghosting", valor: "100% (N-Key Rollover)" },
      { chave: "Iluminação", valor: "LED único vermelho ou RGB (conforme SKU)" },
    ],
    destaquesCurtos: ["TKL ABNT2", "Anti-Ghosting"],
    pros: [
      "Padrão ABNT2 facilita digitação em português no trabalho e jogos",
      "Formato TKL libera espaço lateral para movimentos amplos do mouse",
      "Construção firme com placa de reforço metálica",
    ],
    contras: [
      "Versões com switch Blue são bem barulhentas para ambientes compartilhados",
      "Preços variam bastante entre a edição LED único e a RGB",
    ],
    ofertas: ofertasPadrao("Teclado Mecanico Redragon Kumara K552 ABNT2"),
    fonteEspecificacoes: "Ficha técnica oficial Redragon Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "husky-blizzard",
    nome: "Husky Blizzard 60%",
    marca: "Husky Gaming",
    modelo: "Blizzard",
    categoriaSlug: "teclados",
    resumo:
      "Teclado mecânico ultracompacto 60% adaptado ao padrão ABNT2, equipado com switches Gateron, iluminação RGB e cabo USB-C destacável.",
    idealPara: "Jogadores de FPS que desejam formato 60% compacto sem abrir mão da tecla Ç.",
    especificacoes: [
      { chave: "Formato / Layout", valor: "60% ultracompacto · ABNT2" },
      { chave: "Switches", valor: "Gateron (Red, Brown ou Blue conforme versão)" },
      { chave: "Conexão", valor: "Cabo USB-C destacável (1,8 m)" },
      { chave: "Anti-Ghosting", valor: "100% em todas as teclas" },
      { chave: "Iluminação", valor: "RGB customizável via software" },
    ],
    destaquesCurtos: ["60% ABNT2", "USB-C destacável"],
    pros: [
      "Raro teclado 60% disponível nativamente em ABNT2",
      "Switches Gateron costumam agradar pela consistência de acionamento",
      "Cabo USB-C removível facilita transporte em mochila",
    ],
    contras: [
      "Ausência de setas dedicadas e linha F exige uso de atalhos com Fn",
      "Menos indicado para quem usa planilhas e atalhos numéricos intensamente",
    ],
    ofertas: ofertasPadrao("Teclado Mecanico Husky Blizzard 60 ABNT2"),
    fonteEspecificacoes: "Ficha técnica oficial Husky Gaming",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "machenike-k500",
    nome: "Machenike K500",
    marca: "Machenike",
    modelo: "K500",
    categoriaSlug: "teclados",
    resumo:
      "Linha popular de teclados mecânicos de entrada com diferentes formatos compactos (60%, 75%/84 ou 90%), RGB e versões hot-swap com switches Huano.",
    idealPara: "Quem busca recursos modernos (RGB e hot-swap) com boa relação custo-benefício.",
    especificacoes: [
      { chave: "Formato", valor: "Compacto (60%, 75% ou 90% conforme variante)" },
      { chave: "Switches", valor: "Huano Mecânicos (Red, Brown ou Blue)" },
      { chave: "Hot-Swap", valor: "Disponível em variantes selecionadas" },
      { chave: "Iluminação", valor: "RGB integrado" },
      { chave: "Layout", valor: "Frequentemente ANSI (internacional) — confira SKU" },
    ],
    destaquesCurtos: ["Compacto RGB", "Hot-Swap*"],
    pros: [
      "Boa variedade de formatos compactos na mesma linha",
      "Versões com hot-swap facilitam manutenção de longo prazo",
      "Construção agradável pelo patamar de entrada",
    ],
    contras: [
      "Maioria das unidades vendidas no Brasil usa layout ANSI (sem tecla Ç dedicada)",
      "Confira exatamente qual subversão do K500 está anunciada antes da compra",
    ],
    ofertas: ofertasPadrao("Teclado Mecanico Machenike K500"),
    fonteEspecificacoes: "Ficha técnica oficial Machenike",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "hyperx-alloy-mkw100",
    nome: "HyperX Alloy MKW100",
    marca: "HyperX",
    modelo: "Alloy MKW100",
    categoriaSlug: "teclados",
    resumo:
      "Teclado mecânico Full Size (100%) com estrutura superior em alumínio escovado, switches lineares TTC Red, descanso de punho removível e RGB por tecla.",
    idealPara: "Quem prefere teclado completo com numérico e apoio de punho para jogar e trabalhar.",
    especificacoes: [
      { chave: "Formato / Layout", valor: "Full Size (100%) · ANSI (US)" },
      { chave: "Switches", valor: "TTC Red (linear, 45 g)" },
      { chave: "Estrutura", valor: "Alumínio escovado" },
      { chave: "Conforto", valor: "Descanso de punho removível incluso" },
      { chave: "Software", valor: "RGB por tecla via HyperX NGENUITY" },
    ],
    destaquesCurtos: ["Full Size", "TTC Red"],
    pros: [
      "Chassi em alumínio escovado e apoio de punho agregam conforto e firmeza",
      "Switches TTC Red são silenciosos e lineares para digitação e jogos",
      "Iluminação RGB personalizável por tecla",
    ],
    contras: [
      "Layout US (ANSI) sem tecla Ç dedicada",
      "Ocupa mais largura na mesa por ser Full Size",
    ],
    ofertas: ofertasPadrao("Teclado Mecanico HyperX Alloy MKW100"),
    fonteEspecificacoes: "Ficha técnica oficial HyperX",
    atualizadoEm: DATA_CURADORIA,
  },

  // ===========================================================================
  // MOUSES PARA FPS (4 modelos reais — rota /mouses/melhor-mouse-para-fps)
  // ===========================================================================
  {
    id: "logitech-g305-lightspeed",
    nome: "Logitech G305 Lightspeed Wireless",
    marca: "Logitech G",
    modelo: "G305 Lightspeed",
    categoriaSlug: "mouses",
    resumo:
      "Mouse gamer sem fio de baixa latência (1 ms Lightspeed) equipado com sensor óptico HERO de até 12.000 DPI e longa autonomia usando uma única pilha AA.",
    idealPara: "Jogadores de FPS que querem liberdade sem fio confiável sem recarregar todo dia.",
    especificacoes: [
      { chave: "Sensor", valor: "HERO óptico (até 12.000 DPI)" },
      { chave: "Conexão", valor: "Sem fio Lightspeed 2,4 GHz (1 ms)" },
      { chave: "Alimentação", valor: "1 pilha AA (autonomia elevada)" },
      { chave: "Formato", valor: "Simétrico compacto" },
      { chave: "Peso", valor: "99 g (com pilha AA inclusa)" },
    ],
    destaquesCurtos: ["Sem fio 1 ms", "Sensor HERO"],
    pros: [
      "Sensor HERO consagrado pela precisão consistente em FPS",
      "Conexão Lightspeed entrega resposta de 1 ms sem cabo arrastando",
      "Autonomia muito longa com pilha AA comum",
    ],
    contras: [
      "Com 99 g, é mais pesado do que mouses ultraleves modernos com fio",
      "Não possui iluminação RGB",
    ],
    ofertas: ofertasPadrao("Mouse Gamer Logitech G305 Lightspeed"),
    fonteEspecificacoes: "Ficha técnica oficial Logitech G Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "razer-cobra",
    nome: "Razer Cobra",
    marca: "Razer",
    modelo: "Cobra",
    categoriaSlug: "mouses",
    resumo:
      "Mouse gamer simétrico e muito leve (58 g) com cabo flexível Speedflex, sensor óptico de até 8.500 DPI e switches ópticos Razer de 3ª geração.",
    idealPara: "Jogadores de FPS que preferem mouse ultraleve com pegada fingertip ou claw.",
    especificacoes: [
      { chave: "Sensor", valor: "Óptico (até 8.500 DPI)" },
      { chave: "Peso", valor: "58 g (com fio Speedflex)" },
      { chave: "Switches", valor: "Razer de 3ª geração (até 90 mi de cliques)" },
      { chave: "Formato", valor: "Simétrico compacto" },
      { chave: "Iluminação", valor: "Chroma RGB com underglow" },
    ],
    destaquesCurtos: ["58 g Ultraleve", "8.500 DPI"],
    pros: [
      "Peso muito baixo (58 g) facilita flicks rápidos em jogos competitivos",
      "Cabo Speedflex reduz o arrasto sobre o mousepad",
      "Switches de alta durabilidade com resposta rápida",
    ],
    contras: [
      "Formato compacto pode ficar pequeno para mãos grandes em pegada palm",
      "Requer cabo (não é wireless)",
    ],
    ofertas: ofertasPadrao("Mouse Gamer Razer Cobra"),
    fonteEspecificacoes: "Ficha técnica oficial Razer",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "logitech-g203-lightsync",
    nome: "Logitech G203 Lightsync",
    marca: "Logitech G",
    modelo: "G203 Lightsync",
    categoriaSlug: "mouses",
    resumo:
      "Mouse com fio de entrada muito popular no Brasil, com formato simétrico clássico, peso de 85 g, polling rate de 1.000 Hz e software G HUB.",
    idealPara: "Quem busca um primeiro mouse confiável para FPS e uso diário.",
    especificacoes: [
      { chave: "Sensor", valor: "Óptico (até 8.000 DPI)" },
      { chave: "Polling Rate", valor: "1.000 Hz (1 ms)" },
      { chave: "Peso", valor: "85 g (com fio)" },
      { chave: "Formato", valor: "Simétrico / ambidestro clássico" },
      { chave: "Software / LED", valor: "G HUB · RGB Lightsync 3 zonas" },
    ],
    destaquesCurtos: ["85 g · 1.000 Hz", "8.000 DPI"],
    pros: [
      "Formato versátil que atende bem diferentes estilos de pegada",
      "Polling rate real de 1.000 Hz e software G HUB maduro",
      "Boa durabilidade e ampla disponibilidade no varejo nacional",
    ],
    contras: [
      "Cabo emborrachado tradicional é menos flexível que cabos paracord",
      "Sensor de entrada inferior ao HERO do G305 em movimentos extremos",
    ],
    ofertas: ofertasPadrao("Mouse Gamer Logitech G203 Lightsync"),
    fonteEspecificacoes: "Ficha técnica oficial Logitech G Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "razer-deathadder-essential",
    nome: "Razer DeathAdder Essential",
    marca: "Razer",
    modelo: "DeathAdder Essential",
    categoriaSlug: "mouses",
    resumo:
      "Versão acessível do formato ergonômico clássico da Razer para destros, com sensor óptico de 6.400 DPI e 5 botões programáveis.",
    idealPara: "Jogadores destros de mãos médias/grandes que preferem pegada ergonômica palm.",
    especificacoes: [
      { chave: "Sensor", valor: "Óptico real de 6.400 DPI" },
      { chave: "Formato", valor: "Ergonômico para destros" },
      { chave: "Botões", valor: "5 botões Hyperesponse programáveis" },
      { chave: "Peso", valor: "96 g (com fio)" },
      { chave: "Iluminação", valor: "LED verde clássico" },
    ],
    destaquesCurtos: ["Ergonômico", "6.400 DPI"],
    pros: [
      "Formato anatômico consagrado para quem apoia toda a mão (palm grip)",
      "Laterais com boa área de apoio para estabilidade de mira",
      "5 botões responsivos configuráveis",
    ],
    contras: [
      "Com 96 g, é menos ágil que mouses ultraleves atuais",
      "Não indicado para canhotos devido ao molde assimétrico",
    ],
    ofertas: ofertasPadrao("Mouse Gamer Razer DeathAdder Essential"),
    fonteEspecificacoes: "Ficha técnica oficial Razer",
    atualizadoEm: DATA_CURADORIA,
  },

  // ===========================================================================
  // HEADSETS GAMER (4 modelos reais — rota /headsets/melhor-headset-custo-beneficio)
  // ===========================================================================
  {
    id: "havit-h2002d",
    nome: "Havit H2002D",
    marca: "Havit",
    modelo: "H2002D",
    categoriaSlug: "headsets",
    resumo:
      "Headset gamer com fio amplamente reconhecido no Brasil pela estrutura metálica na haste, drivers de 53 mm, microfone removível e compatibilidade multiplataforma.",
    idealPara: "Quem prioriza construção reforçada e bom áudio em PC e consoles gastando pouco.",
    especificacoes: [
      { chave: "Drivers", valor: "Dinâmicos de 53 mm" },
      { chave: "Conexão", valor: "P3 (3,5 mm) + adaptador P2 duplo" },
      { chave: "Construção", valor: "Haste em metal reforçado" },
      { chave: "Microfone", valor: "Flexível e destacável" },
      { chave: "Compatibilidade", valor: "PC, consoles e dispositivos com P3" },
    ],
    destaquesCurtos: ["Drivers 53 mm", "Haste metal"],
    pros: [
      "Estrutura em metal transmite solidez acima da média na categoria de entrada",
      "Microfone removível facilita usar apenas como fone",
      "Acompanha cabo adaptador para separar áudio e microfone no PC",
    ],
    contras: [
      "Não possui placa USB dedicada nem software de equalização",
      "Conchas em couro sintético podem reter calor em dias quentes",
    ],
    ofertas: ofertasPadrao("Headset Gamer Havit H2002D"),
    fonteEspecificacoes: "Ficha técnica oficial Havit",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "hyperx-cloud-stinger-2",
    nome: "HyperX Cloud Stinger 2",
    marca: "HyperX",
    modelo: "Cloud Stinger 2",
    categoriaSlug: "headsets",
    resumo:
      "Headset gamer leve (~275 g) com drivers de 50 mm, microfone com função flip-to-mute e almofadas confortáveis para longas sessões de jogo e chamadas.",
    idealPara: "Quem joga ou estuda por várias horas seguidas e faz questão de leveza.",
    especificacoes: [
      { chave: "Drivers", valor: "50 mm" },
      { chave: "Peso", valor: "Aprox. 275 g" },
      { chave: "Conexão", valor: "P3 (3,5 mm)" },
      { chave: "Microfone", valor: "Flip-to-mute (sobe para silenciar)" },
      { chave: "Espumas", valor: "Revestimento em couro sintético macio" },
    ],
    destaquesCurtos: ["275 g Leve", "Flip-to-Mute"],
    pros: [
      "Peso reduzido (275 g) alivia a pressão na cabeça em longas maratonas",
      "Função flip-to-mute é muito prática para reuniões e Discord",
      "Drivers de 50 mm oferecem boa espacialidade em jogos",
    ],
    contras: [
      "Construção predominantemente plástica exige cuidado ao transportar",
      "Verifique se o anúncio é do Stinger 2 padrão ou Core (diferentes acessórios)",
    ],
    ofertas: ofertasPadrao("Headset Gamer HyperX Cloud Stinger 2"),
    fonteEspecificacoes: "Ficha técnica oficial HyperX",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "redragon-zeus-h510",
    nome: "Redragon Zeus X / H510",
    marca: "Redragon",
    modelo: "Zeus H510",
    categoriaSlug: "headsets",
    resumo:
      "Headset robusto da linha Zeus com drivers de 53 mm, construção reforçada, conforto circumaural e conectividade versátil (confira variante P3/USB).",
    idealPara: "Jogadores que buscam conchas amplas e acabamento encorpado para PC e consoles.",
    especificacoes: [
      { chave: "Drivers", valor: "53 mm" },
      { chave: "Formato", valor: "Circumaural (over-ear)" },
      { chave: "Microfone", valor: "Direcional flexível" },
      { chave: "Conexão", valor: "P3 (3,5 mm) ou USB (conforme subversão H510/Zeus X)" },
      { chave: "Perfil", valor: "Jogos competitivos e comunicação em voz" },
    ],
    destaquesCurtos: ["Drivers 53 mm", "Circumaural"],
    pros: [
      "Boa vedação passiva e conforto em conchas amplas",
      "Drivers de 53 mm entregam boa presença em jogos e multimídia",
      "Versões disponíveis tanto para uso analógico P3 quanto USB",
    ],
    contras: [
      "Mais pesado e volumoso do que o Cloud Stinger 2",
      "Confirme se o anúncio corresponde à versão H510 (cabo destacável) ou Zeus X (USB fixa)",
    ],
    ofertas: ofertasPadrao("Headset Gamer Redragon Zeus H510"),
    fonteEspecificacoes: "Ficha técnica oficial Redragon Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  {
    id: "jbl-quantum-100",
    nome: "JBL Quantum 100",
    marca: "JBL",
    modelo: "Quantum 100",
    categoriaSlug: "headsets",
    resumo:
      "Headset de entrada da linha gamer da JBL, muito leve (~220 g), com drivers de 40 mm, microfone boom removível e conexão P3 universal.",
    idealPara: "Usuários que priorizam peso ultraleve e compatibilidade plug-and-play P3.",
    especificacoes: [
      { chave: "Drivers", valor: "40 mm" },
      { chave: "Peso", valor: "Aprox. 220 g" },
      { chave: "Conexão", valor: "P3 (3,5 mm) universal" },
      { chave: "Microfone", valor: "Boom destacável com botão de mudo" },
      { chave: "Assinatura", valor: "JBL QuantumSOUND Signature" },
    ],
    destaquesCurtos: ["220 g", "Mic removível"],
    pros: [
      "Extremamente leve (~220 g) para uso prolongado sem incômodo",
      "Microfone destacável aumenta a versatilidade fora dos jogos",
      "Plug-and-play em controles de console, notebooks e celulares com P3",
    ],
    contras: [
      "Drivers de 40 mm entregam menos sub-graves que modelos de 53 mm",
      "Construção básica sem ajuste de som via software USB",
    ],
    ofertas: ofertasPadrao("Headset Gamer JBL Quantum 100"),
    fonteEspecificacoes: "Ficha técnica oficial JBL Brasil",
    atualizadoEm: DATA_CURADORIA,
  },
  ...produtosExpansaoBase,
  ...produtosExpansaoV2A,
  ...produtosExpansaoV2B,
  ...produtosV3Tech,
  ...produtosV3Casa,
  ...produtosV3GamesOffice,
  ...produtosV3EstiloSaude,
  ...produtosV3EsporteAutoFerr,
  ...produtosV3FamiliaHobbies,
]

export const produtos: ProdutoCatalogo[] = produtosBase.map((produto) => {
  const mapaProduto = linksAfiliados[produto.id]
  const magaluSlugAtivo = Boolean(
    process.env.NEXT_PUBLIC_MAGALU_STORE_SLUG?.trim()
  )
  const magaluUrlDireta = mapaProduto?.magalu?.trim()

  const ofertasBase = produto.ofertas.map((oferta) => {
    if (oferta.urlAfiliado) return oferta
    const urlConfigurada = mapaProduto?.[oferta.lojaId]?.trim()
    if (!urlConfigurada) return oferta

    return {
      ...oferta,
      urlAfiliado: urlConfigurada,
      statusLink: "afiliado_configurado" as const,
    }
  })

  if (
    (magaluSlugAtivo || magaluUrlDireta) &&
    !ofertasBase.some((o) => o.lojaId === "magalu")
  ) {
    const termoRef = ofertasBase[0]?.termoBusca ?? produto.nome
    ofertasBase.push(
      magaluUrlDireta
        ? {
            lojaId: "magalu",
            termoBusca: termoRef,
            urlAfiliado: magaluUrlDireta,
            statusLink: "afiliado_configurado",
          }
        : {
            lojaId: "magalu",
            termoBusca: termoRef,
            statusLink: "busca_oficial_pendente",
          }
    )
  }

  return {
    ...produto,
    ofertas: ofertasBase,
  }
})
