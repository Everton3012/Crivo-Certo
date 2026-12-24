# Templates de Continuidade — Crivo Certo

Modelos padrão usados pela Skill `project-continuity` ao atualizar `NEXT_STEPS.md`, `DECISIONS.md` e `PROJECT_STATE.md`.

---

## 1. Entrada em `NEXT_STEPS.md`

```markdown
### NS-### — Título curto e acionável
- **Prioridade**: P0 | P1 | P2 | P3
- **Status**: PENDENTE | EM ANDAMENTO | BLOQUEADO | AGUARDANDO AUTORIZAÇÃO DO USUÁRIO | CONCLUÍDO (TESTADO)
- **Dependências**: Nenhuma | NS-### | Credencial X | Decisão do usuário
- **Skills recomendadas**: `skill-a`, `skill-b`
- **Arquivos relevantes**: `<caminho/arquivo.ts>`, `<documento.md>`
- **Critérios de aceitação**:
  - [ ] Critério verificável 1
  - [ ] Critério verificável 2
- **Notas / Evidências**: (preencher com comando, resultado e data ao avançar ou concluir)
```

---

## 2. Registro de Decisão (ADR) em `DECISIONS.md`

```markdown
### D-### — Título da decisão
- **Data**: YYYY-MM-DD
- **Status**: Aceita | Revisável | Substituída por D-###
- **Contexto**: Qual problema, restrição ou trade-off exigiu esta decisão.
- **Decisão**: O que foi escolhido de forma objetiva.
- **Consequências**: Efeitos práticos positivos, limitações e o que passa a ser exigido.
- **Alternativas consideradas**: Opções avaliadas e motivo de descarte.
```

---

## 3. Bloco de "Registro de sessão" em `PROJECT_STATE.md`

```markdown
### YYYY-MM-DD — Resumo curto da sessão
- **Escopo**: O que foi pedido e o que ficou fora de escopo.
- **Arquivos criados**: lista curta ou "nenhum".
- **Arquivos modificados**: lista curta ou "nenhum".
- **Decisões registradas**: `D-###` (ou "nenhuma").
- **Testes / evidências**:
  - `comando`: resultado (ex.: `EXIT 0`, `N/N pass`).
- **Pendências / bloqueios abertos**: o que ficou para a próxima sessão e quem desbloqueia.
```
