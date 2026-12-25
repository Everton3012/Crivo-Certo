# PRODUCT_CLASSIFICATION.md — Classificação Multidimensional e Níveis Contextuais

> **Decisão vigente**: `D-016` + ampliação `D-017` (`intensidadeUso` + rótulos acessíveis em `2026-12-25`)  
> **Schema**: [`lib/validators/taxonomia.ts`](file:///c:/repositorios/afiliado-ml/lib/validators/taxonomia.ts) · **Dados**: [`data/classificacao-produtos.ts`](file:///c:/repositorios/afiliado-ml/data/classificacao-produtos.ts)

---

## 1. Sete Dimensões Independentes (Ortogonais)

Em vez de um rótulo único e engessado (*Básico / Intermediário / Premium*), todos os **47 produtos reais** do catálogo são classificados simultaneamente em 7 eixos verificáveis:

1. **Nível Contextual (`nivelContextualSlug`)**: escala própria definida por cada `TipoProduto` (ex.: em *Cafeteiras*, `Essencial (Coado) → Intermediária (Cápsulas) → Entusiasta → Profissional`; em *Ferramentas*, `Uso Ocasional → Hobby → Semiprofissional → Profissional → Industrial`; em *Colchões*, `Econômico → Conforto Diário → Premium → Alto Luxo`).
2. **Faixa de Investimento (`faixaMercado`)**: posicionamento qualitativo relativo **sem inventar preços em R$** — *Econômico*, *Acessível / Intermediário*, *Intermediário Avançado*, *Alto investimento*, *Luxo*.
3. **Nível Técnico (`nivelTecnico`)**: capacidade funcional real (`basico`, `funcional`, `intermediario`, `avancado`, `profissional`, `especializado`) — independente de luxo.
4. **Intensidade de Uso (`intensidadeUso`)**: frequência/carga recomendada (*Uso ocasional*, *Uso diário / frequente*, *Uso intensivo*, *Uso profissional*) — filtra modelos por rotina real e também aparece no comparador inteligente.
5. **Posicionamento (`posicionamento`)**: `economico`, `essencial`, `custo_beneficio`, `equilibrado`, `design_premium`, `especializado`, `profissional`, `luxo` — *custo-benefício* nunca é tratado como sinônimo automático de *mais barato*.
6. **Perfis de Uso (`perfisUso`)**: para quem o produto faz sentido (ex.: `estudantes`, `apartamento-pequeno`, `familias`, `casas-com-pets`).
7. **Finalidades (`finalidades`)**: problema prático que resolve (ex.: `cozinha-pratica`, `produtividade-estudos`, `foco-silencio`, `limpeza-automatizada`).

---

## 2. Garantias de Honestidade

- Toda classificação exige `criterioVerificavel` (mínimo 15 caracteres citando dados objetivos da ficha oficial).
- `tests/taxonomia.test.ts` valida que todos os 47 produtos estão classificados com `intensidadeUso`, `nivelContextualSlug` pertencente à escala do seu tipo e atributos compatíveis com o schema do tipo.
