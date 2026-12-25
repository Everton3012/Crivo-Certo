# REDESIGN_REPORT.md — Relatório de Rebranding e Redesign Crivo Certo 5.0 (`D-017`)

> **Data**: `2026-12-25` · **Decisão**: ADR [`D-017`](file:///c:/repositorios/afiliado-ml/DECISIONS.md) (substitui oficialmente a direção *Caderno Técnico* `D-014`)  
> **Pesquisa de base**: [`MARKET_UX_RESEARCH.md`](file:///c:/repositorios/afiliado-ml/MARKET_UX_RESEARCH.md) · **Arquitetura**: [`INFORMATION_ARCHITECTURE.md`](file:///c:/repositorios/afiliado-ml/INFORMATION_ARCHITECTURE.md)

---

## 1. Mudança de Direção

A direção editorial monocromática/séria *Caderno Técnico* (`D-014`) foi formalmente substituída por uma experiência **popular, amigável, moderna, equilibradamente colorida e extremamente intuitiva** para o público amplo brasileiro.

| Aspecto | Antes (`D-014` — Rejeitada) | Agora (`D-017` — Crivo Certo 5.0) |
| :--- | :--- | :--- |
| Paleta | Papel `#F7F5F0`, Nanquim `#111111`, Lacre `#A63429` | Azul `#2563EB`, Verde `#16A34A`, Amarelo `#FACC15`, Coral `#F97360`, Fundo `#F8FAFC`, Cards `#FFFFFF`, Texto `#1F2937` |
| Tipografia | 3 famílias (`Newsreader` + `IBM Plex Sans` + `IBM Plex Mono`) | 2 famílias amigáveis (`Plus Jakarta Sans` + `Nunito Sans`) |
| Navegação | Botão `Buscar` (modal) + Mega-Painel jornalístico de 3 colunas | **Barra de busca sempre visível** em Desktop, Tablet e Mobile com autocomplete instantâneo + dropdown limpo de **Departamentos** + `Explorar`, `Rankings`, `Comparar`, `Guias` |
| Home | Capa de jornal assimétrica com filetes | Hero amigável com busca grande, chips em alta, 3 departamentos ativos, Categorias Populares, Necessidades, Rankings, Comparações, Orçamento, Kits/Presentes, Guias e Transparência simples |
| Catálogo & Filtros | 13 departamentos, 14 tipos, 6 dimensões | **18 departamentos** (50 grupos consolidados), **20 tipos de produto** (incl. moda, colchão, bike, pet, bebê, câmera smart), **7 dimensões** (`+ intensidadeUso`) e barra de chips ativos estilo Baymard |
| Cobertura visual | Parcial em institucionais | **100% de `app/` e `components/` unificados** (`LEFTOVER_COUNT: 0` para tokens antigos) |

---

## 2. Preservação de Funcionalidades e Garantias

- Todas as rotas legadas preservadas (`/teclados/melhor-teclado-ate-200`, `/mouses/melhor-mouse-para-fps`, `/headsets/melhor-headset-custo-beneficio`).
- Todos os 47 produtos reais, 141 ofertas mapeadas, AdSense fail-safe, Consent Mode v2 (`afiliados_ml_consent_v1`), `/admin` fail-closed e SEO JSON-LD preservados e validados (`51/51` testes, build `82/82`, smoke test `FAILURES COUNT: 0`).
