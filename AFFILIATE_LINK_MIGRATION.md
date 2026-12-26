# AFFILIATE_LINK_MIGRATION.md — Migração de Etiqueta Mercado Livre e Cobertura Multilojas

> **Data**: 2026-12-26  
> **Etiqueta ativa confirmada no Link Builder oficial**: **`crivocerto`** (`matt_word=crivocerto`, `matt_tool=83019503`, perfil social `/social/moev56898`).

---

## 1. Resumo Executivo

| Loja | Status no Catálogo (500 produtos) | Observações Reais |
| :--- | :--- | :--- |
| **Mercado Livre** | **`499 / 500` (99,8%) links curtos `meli.la/...` ativos** (`1` em revisão) | **46/46** links antigos migrados + **453** novos gerados no Link Builder oficial sob a nova etiqueta **`crivocerto`**. Único item em revisão: `marinex-potes-hermeticos-vidro-kit` (mantido em busca oficial transparente). |
| **Amazon Brasil** | **Automático via env (`500 / 500` buscas com tag)** | Utiliza `AMAZON_ASSOCIATE_TAG` / `NEXT_PUBLIC_AMAZON_AFFILIATE_TAG` (`crivocerto06-20` no ambiente do proprietário). Nenhum segredo foi gravado no repositório. |
| **Magalu (Magazine Você)** | **Automático via env (`500 / 500` vitrine)** | Utiliza `NEXT_PUBLIC_MAGALU_STORE_SLUG` (`magazinecrivocerto` no ambiente do proprietário). |
| **Shopee Brasil** | **Oculta em stand-by (`ativo: false`)** | Permanece oculta até aprovação externa e ativação explícita de `NEXT_PUBLIC_SHOPEE_ENABLED=true`. |

> **Conformidade total**: nenhum cookie, `localStorage`, token de sessão ou endpoint privado foi acessado; nenhum CAPTCHA ou login foi contornado; todos os links foram gerados pela interface oficial `https://www.mercadolivre.com.br/afiliados/linkbuilder`.

---

## 2. Verificação da Nova Etiqueta (`crivocerto`)

- **Etiqueta selecionada no Link Builder**: `crivocerto`
- **Compatibilidade com `lista.mercadolivre.com.br/...`**: **ACEITA**
- **Amostras verificadas em aba temporária**:
  - Migração lote 1 (`#1`, `#2`, `#12`, `#23`): `matt_word=crivocerto&matt_tool=83019503`, ordem exata preservada.
  - Migração lote 2 (`#24`, `#35`, `#46`): `matt_word=crivocerto&matt_tool=83019503`, ordem exata preservada.
  - Novos lotes pendentes (`#1` e `#25` de cada um dos 3 lotes de 25): `matt_word=crivocerto&matt_tool=83019503`, ordem exata preservada.

---

## 3. Melhoria de Ferramental para Migrações Futuras

- [`lib/affiliates/batch-workflow.ts`](file:///c:/repositorios/afiliado-ml/lib/affiliates/batch-workflow.ts): adicionado suporte a `{ incluirConfigurados?: boolean }` em `gerarLotePendentesLoja()` e helper `gerarLoteMigracaoLoja()`.
- [`scripts/affiliates-ml-export.ts`](file:///c:/repositorios/afiliado-ml/scripts/affiliates-ml-export.ts): adicionada flag `--all` para exportar todo o catálogo sem apagar links existentes antes da validação.
- [`data/ml-lote-pendentes.txt`](file:///c:/repositorios/afiliado-ml/data/ml-lote-pendentes.txt) e [`data/ml-lote-ordem.json`](file:///c:/repositorios/afiliado-ml/data/ml-lote-ordem.json): regenerados ao final com apenas **`1` produto restante** (`marinex-potes-hermeticos-vidro-kit`).
- [`data/affiliate-links-template.csv`](file:///c:/repositorios/afiliado-ml/data/affiliate-links-template.csv): regenerado com **`1.500` linhas** (`500 × 3` lojas base), já contendo os **499** links `meli.la/...` atualizados.

---

## 4. Auditoria Completa dos 46 Links Migrados (Etiqueta Antiga → `crivocerto`)

| # | `produtoId` | Novo Link (`crivocerto`) |
| :---: | :--- | :--- |
| 1 | `mondial-afn-40-bi` | `https://meli.la/2NhbiQu` |
| 2 | `mondial-afn-50-bi` | `https://meli.la/2Xee8uY` |
| 3 | `philips-walita-ri9252` | `https://meli.la/1LtrGAG` |
| 4 | `electrolux-eaf50` | `https://meli.la/1wfXiyT` |
| 5 | `oster-ofrt520` | `https://meli.la/318ntzi` |
| 6 | `arno-afd7` | `https://meli.la/1j1NxH5` |
| 7 | `electrolux-eaf90` | `https://meli.la/2rVUWBo` |
| 8 | `oster-ofrt780` | `https://meli.la/2sv6pKj` |
| 9 | `mondial-afon-12l-bi` | `https://meli.la/24ADsqd` |
| 10 | `philco-pfr15p` | `https://meli.la/1kHTuTm` |
| 11 | `samsung-galaxy-a55-5g` | `https://meli.la/2y31wMT` |
| 12 | `samsung-galaxy-a35-5g` | `https://meli.la/1yaEK9s` |
| 13 | `motorola-moto-g84-5g` | `https://meli.la/1oiWyZQ` |
| 14 | `xiaomi-redmi-note-13-5g` | `https://meli.la/1cevLDa` |
| 15 | `acer-aspire-5` | `https://meli.la/1vV6qRQ` |
| 16 | `lenovo-ideapad-slim-3` | `https://meli.la/2TjUVZW` |
| 17 | `samsung-galaxy-book4` | `https://meli.la/1fTzjVP` |
| 18 | `dell-inspiron-15` | `https://meli.la/2nrcPu3` |
| 19 | `asus-vivobook-15` | `https://meli.la/1wj4Vgb` |
| 20 | `anker-soundcore-q30` | `https://meli.la/2Ebvh4d` |
| 21 | `edifier-w820nb-plus` | `https://meli.la/2LpTRg3` |
| 22 | `jbl-tune-520bt` | `https://meli.la/1vjTjXK` |
| 23 | `samsung-galaxy-buds-fe` | `https://meli.la/2W8dUT2` |
| 24 | `qcy-t13-enc` | `https://meli.la/1aHs5cm` |
| 25 | `xiaomi-robot-vacuum-s20` | `https://meli.la/2Ux66Je` |
| 26 | `kabum-smart-700` | `https://meli.la/2gdNbuW` |
| 27 | `wap-robot-w400` | `https://meli.la/2YDekNh` |
| 28 | `electrolux-erb20` | `https://meli.la/1wGSkYV` |
| 29 | `wap-robot-w100` | `https://meli.la/2PFVYJh` |
| 30 | `nespresso-essenza-mini` | `https://meli.la/31PVjLw` |
| 31 | `dolce-gusto-genio-s` | `https://meli.la/278GfDJ` |
| 32 | `oster-primalatte` | `https://meli.la/1G3ZQTf` |
| 33 | `electrolux-ecm10` | `https://meli.la/2bhLABR` |
| 34 | `mondial-c-08` | `https://meli.la/1jggG4E` |
| 35 | `redragon-kumara-k552` | `https://meli.la/1vugSCL` |
| 36 | `husky-blizzard` | `https://meli.la/1bvq4ye` |
| 37 | `machenike-k500` | `https://meli.la/1Fy8LUo` |
| 38 | `hyperx-alloy-mkw100` | `https://meli.la/2FkDaPf` |
| 39 | `logitech-g305-lightspeed` | `https://meli.la/14Fhfu1` |
| 40 | `razer-cobra` | `https://meli.la/2zNunZP` |
| 41 | `logitech-g203-lightsync` | `https://meli.la/2hzt4uj` |
| 42 | `razer-deathadder-essential` | `https://meli.la/2UGFKpW` |
| 43 | `havit-h2002d` | `https://meli.la/24TEAyd` |
| 44 | `hyperx-cloud-stinger-2` | `https://meli.la/1zAkq8V` |
| 45 | `redragon-zeus-h510` | `https://meli.la/2zYBJ91` |
| 46 | `jbl-quantum-100` | `https://meli.la/1b78qXz` |

Além destes 46, foram gerados e aplicados **453 links adicionais** (lotes iniciais + 4 rodadas P0 em lote de 25), somando **`499 / 500` (99,8%)** links curtos oficiais únicos ativos sob **`crivocerto`**. Relatório completo em [`AFFILIATE_BATCH_CONVERSION_REPORT.md`](file:///c:/repositorios/afiliado-ml/AFFILIATE_BATCH_CONVERSION_REPORT.md).

---

## 5. Como Concluir os 379 Links Restantes (Sem Código)

1. Abra [`data/ml-lote-pendentes.txt`](file:///c:/repositorios/afiliado-ml/data/ml-lote-pendentes.txt) (16 blocos de até 25 URLs).
2. Converta os blocos no Link Builder oficial (`https://www.mercadolivre.com.br/afiliados/linkbuilder`) garantindo a etiqueta **`crivocerto`**.
3. Salve os links curtos gerados (um por linha, mesma ordem) em `data/ml-links-gerados.txt`.
4. Rode `npm run affiliates:ml-import` e `npm test`.
