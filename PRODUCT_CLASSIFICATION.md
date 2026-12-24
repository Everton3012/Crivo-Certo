# PRODUCT_CLASSIFICATION.md — Classificação Multidimensional e Níveis Contextuais

> **Código-fonte real**: [`lib/validators/taxonomia.ts`](file:///c:/repositorios/afiliado-ml/lib/validators/taxonomia.ts), [`data/taxonomia.ts`](file:///c:/repositorios/afiliado-ml/data/taxonomia.ts), [`data/classificacao-produtos.ts`](file:///c:/repositorios/afiliado-ml/data/classificacao-produtos.ts)

---

## 1. Por Que Abandonamos a Escala Única Linear

Classificar todo produto apenas como *Básico / Intermediário / Premium* gera distorções sérias:
- **Luxo ≠ Desempenho técnico**: uma mala de alumínio ou cadeira de design assinado pode ser de luxo sem ser tecnicamente mais funcional que uma opção ergonômica de trabalho.
- **Custo-benefício ≠ Mais barato**: um produto intermediário ou avançado (ex.: `Xiaomi Robot Vacuum S20` ou `Samsung Galaxy A35 5G`) pode ter excelente custo-benefício pelo pacote entregue.
- **Profissional ≠ Automaticamente superior a Premium**: uma furadeira industrial prioriza torque e resistência a poeira; uma opção doméstica premium prioriza leveza e ergonomia.

---

## 2. Sistema de 6 Dimensões Ortogonais (Verificáveis)

Cada produto cadastrado em [`data/classificacao-produtos.ts`](file:///c:/repositorios/afiliado-ml/data/classificacao-produtos.ts) (todos os **47 produtos** atuais cobertos e validados por Zod) possui seis eixos independentes:

| Dimensão | Campo | Valores / Tipo | Regra de Honestidade |
| :--- | :--- | :--- | :--- |
| **1. Nível Contextual** | `nivelContextualSlug` | Definido pela `escalaNiveis` do próprio `TipoProduto` | Validado em `validarIntegridadeTaxonomia()` contra a escala do tipo — impede atribuir `workstation` a uma air fryer. |
| **2. Patamar de Mercado** | `faixaMercado` | `entrada`, `intermediario`, `intermediario_avancado`, `superior`, `luxo` | Posicionamento qualitativo de linha — **nunca** exibe preços fixos em reais inventados. |
| **3. Nível Técnico** | `nivelTecnico` | `basico`, `funcional`, `intermediario`, `avancado`, `profissional`, `especializado` | Baseado exclusivamente em recursos e especificações declaradas pelo fabricante. |
| **4. Posicionamento** | `posicionamento` | `economico`, `essencial`, `custo_beneficio`, `equilibrado`, `design_premium`, `especializado`, `profissional`, `luxo` | Explica a proposta de valor sem confundir preço com utilidade. |
| **5. Perfis de Uso** | `perfisUso` | Lista de perfis (`casais`, `familias`, `estudantes`, `home-office`, `apartamento-pequeno`, `casas-com-pets`, `jogadores-fps`...) | Permite filtrar sem depender de jargão técnico. |
| **6. Finalidade + Evidência** | `finalidades` + `criterioVerificavel` | Lista de objetivos + justificativa factual obrigatória (mín. 15 chars) | Nenhuma classificação existe sem explicação verificável na ficha oficial. |

---

## 3. Escalas Contextuais Configuradas por Tipo de Produto

| Tipo de Produto | Status | Escala Contextual Própria (`escalaNiveis`) |
| :--- | :--- | :--- |
| **Air Fryers** (`air-fryer`) | `ativo` | Compacta Econômica → Essencial Otimizada → Família 5 L / Digital → Grande Porte / Oven 12 L |
| **Cafeteiras** (`cafeteira`) | `ativo` | Essencial (Coado) → Intermediária (Cápsulas) → Entusiasta (Semiautomática) → Profissional / Barista |
| **Smartphones** (`smartphone`) | `ativo` | Entrada 5G → Intermediário → Intermediário Avançado → Premium / Flagship |
| **Notebooks** (`notebook`) | `ativo` | Entrada Acadêmica → Intermediário Produtividade → Avançado / Expansível → Profissional / Workstation |
| **Fones Bluetooth** (`fone-bluetooth`) | `ativo` | Econômico (TWS Entrada) → Intermediário → Avançado com ANC Híbrido → Referência em Áudio |
| **Aspiradores Robôs** (`aspirador-robo`) | `ativo` | Entrada (Aleatório) → Intermediário (Base Auto / Slim) → Avançado (Laser LDS) → Especializado (Autolimpeza) |
| **Teclados Mecânicos** (`teclado-mecanico`) | `ativo` | Entrada Mecânico → Intermediário / Construção Reforçada → Entusiasta / Customizável |
| **Mouses Gamer** (`mouse-gamer`) | `ativo` | Entrada Competitiva → Competitivo Leve / Sem Fio 1 ms → Esports / Profissional |
| **Headsets Gamer** (`headset-gamer`) | `ativo` | Entrada Plug-and-Play → Intermediário Reforçado → Avançado / Wireless 2,4 GHz |
| **Cadeiras Ergonômicas** (`cadeira-ergonomica`) | `em_expansao` | Econômica → Funcional (NR-17) → Design & Ergonomia Premium → Luxo / Referência Corporativa |
| **Furadeiras / Parafusadeiras** (`furadeira-parafusadeira`) | `em_expansao` | Uso Ocasional → Hobby / Bricolagem → Semiprofissional → Profissional → Industrial |
| **Tênis de Corrida** (`tenis-corrida`) | `em_expansao` | Iniciante / Caminhada → Treino Diário → Performance / Velocidade → Competição (Placa) |
| **Secadores / Modeladores** (`secador-modelador`) | `em_expansao` | Essencial Doméstico → Intermediário (Íons + Cerâmica) → Salão / Motor AC → Luxo / Motor Digital |
| **Malas de Viagem** (`mala-viagem`) | `em_expansao` | Econômica (ABS) → Funcional (Polipropileno) → Premium (Policarbonato + TSA) → Alto Luxo (Alumínio) |

---

## 4. Exemplo Real Verificado no Catálogo

- **Produto**: `Acer Aspire 5 (15,6" Full HD)` (`acer-aspire-5`)
  - **Tipo**: `notebook` · **Nível contextual**: `Avançado / Expansível`
  - **Patamar de mercado**: `Patamar Intermediário`
  - **Nível técnico**: `Avançado`
  - **Posicionamento**: `Custo-benefício`
  - **Finalidades**: `produtividade-estudos`
  - **Critério verificável**: *"Tela 15,6" Full HD com opções IPS, SSD NVMe e facilidade de expansão de RAM/SSD."*
