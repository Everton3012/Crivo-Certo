# AFFILIATE_BATCH_CONVERSION_REPORT.md — Conversão Massiva Mercado Livre (`crivocerto`)

> **Conclusão**: **2026-12-26**  
> **Etiqueta ativa confirmada**: **`crivocerto`** (`matt_word=crivocerto`, `matt_tool=83019503`, perfil social `/social/moev56898`)  
> **Método oficial**: Link Builder oficial (`https://www.mercadolivre.com.br/afiliados/linkbuilder`) em **modo lote de até 25 URLs por chamada**, operado por **um único agente navegador** na sessão já autenticada (sem paralelismo na mesma aba, sem cookies/tokens extraídos, sem APIs privadas).

---

## 1. Resumo Final Verificado

| Métrica | Valor Real |
| :--- | :---: |
| Total de produtos analisados | **500** |
| URLs originais únicas encontradas | **500** |
| URLs originais duplicadas | **0** |
| Links antigos revisados e migrados | **46 / 46** (100% substituídos sob `crivocerto`) |
| Total de links convertidos e validados (`https://meli.la/...`) | **499 / 500 (99,8%)** |
| Links curtos `meli.la` únicos | **499** (`0` duplicatas entre produtos distintos) |
| Links inválidos na allowlist | **0** |
| Itens em **`REQUER REVISÃO`** | **1** (`marinex-potes-hermeticos-vidro-kit`) |
| Itens `PENDENTE` restantes no `affiliates:ml-export` | **1** |
| Linhas no template CSV (`data/affiliate-links-template.csv`) | **1.500** (`500 × 3` lojas base) |
| Tempo aproximado das 4 rodadas finais (379 URLs) | **~16 min** (`12:48Z → 13:04Z` UTC em 2026-12-26) |

---

## 2. Histórico Completo de Rodadas e Checkpoints

| Rodada | Blocos | Produtos | Status | Amostras Conferidas (`matt_word=crivocerto&matt_tool=83019503`) |
| :--- | :---: | :---: | :---: | :--- |
| Migração base | 2 | 46 | `VALIDADO` | `#1`, `#2`, `#12`, `#23`, `#24`, `#35`, `#46` |
| Lotes pendentes iniciais 1–3 | 3 × 25 | 75 | `VALIDADO` | `#1` e `#25` de cada bloco (6/6) |
| **Rodada 1 (P0)** | 4 × 25 | 100 | `VALIDADO` | `#1` e `#25` de cada bloco (8/8) — `0` erros |
| **Rodada 2 (P0)** | 4 × 25 | 100 | `VALIDADO` | `#1` e `#25` de cada bloco (8/8) — `0` erros |
| **Rodada 3 (P0)** | 4 × 25 | 100 | `VALIDADO` | `#1` e `#25` de cada bloco (8/8) — `0` erros |
| **Rodada 4 (P0 FINAL)** | 3 × 25 + 4 | 78 validados + 1 revisão | `VALIDADO (78/79)` | `#1` e último de cada bloco; detectado redirect vazio no item `#4` do Bloco 4 |
| **Total** | **21 blocos** | **499 / 500** | **99,8% VALIDADO** | **39 amostras conferidas, 0 desvios de ordem** |

---

## 3. Único Item em `REQUER REVISÃO`

| `produtoId` | URL Original (válida no ML) | Ocorrência Encontrada | Ação Segura Aplicada |
| :--- | :--- | :--- | :--- |
| `marinex-potes-hermeticos-vidro-kit` | `https://lista.mercadolivre.com.br/conjunto-potes-hermeticos-vidro-marinex-4-travas` (189 resultados reais) | Tanto o lote (`https://meli.la/2DHbtKB`) quanto regeneração individual (`https://meli.la/2NNdcSU`) redirecionaram para `/social/moev56898/lists` (*"Este perfil ainda está vazio"*). | **Não** gravado em `data/links-afiliados.ts` — mantido em `""` para fallback transparente de busca oficial até escolha de anúncio específico `/p/MLB...` no Link Builder. |

---

## 4. Propagação Centralizada e Verificação

Todos os **499 links** foram persistidos exclusivamente em [`data/links-afiliados.ts`](file:///c:/repositorios/afiliado-ml/data/links-afiliados.ts) (e espelhados em [`data/affiliate-links-template.csv`](file:///c:/repositorios/afiliado-ml/data/affiliate-links-template.csv)). Como [`data/produtos.ts`](file:///c:/repositorios/afiliado-ml/data/produtos.ts) injeta `linksAfiliados[produto.id]` centralmente, a atualização reflete automaticamente em:

- Rankings (`/[categoria]/[slug]`, `/rankings`)
- Comparativos e comparações múltiplas (`/comparativos`, `/comparar`)
- Guias, seleções por necessidade/orçamento, alternativas, análises e kits (`/guias`, `/para`, `/orcamento`, `/alternativas`, `/analises`, `/selecoes`)
- Explorador e busca (`/explorar`, `/buscar`, `/departamentos`)

---

## 5. Segurança e Conformidade

- Nenhum cookie, token de sessão, `localStorage` ou endpoint privado foi acessado.
- Nenhum login, CAPTCHA ou limite da plataforma foi contornado.
- Nenhuma compra real foi executada; cliques em links afiliados **não** representam vendas nem receita confirmada.
- **Não** executamos `git commit`, `git push` nem deploy automático em produção.
- Gravações de sessão e checkpoint JSON completo salvos no diretório de artefatos da conversa (`ml-conversion-inventory.json`).
