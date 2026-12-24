# PRODUCT_STRATEGY.md — Estratégia de Modelo de Negócio e Arquitetura de Dados

---

## 1. Comparação dos Modelos

| Critério | Modelo A: Portal Editorial | Modelo B: Comparador de Preços | **Modelo C: Híbrido (Rankings + Comparativos + Guias)** |
| :--- | :--- | :--- | :--- |
| Facilidade de implementação (MVP) | Alta | Baixa (exige feeds contínuos em tempo real) | **Alta** (sem depender de scraping ou APIs bloqueadas) |
| Potencial de SEO orgânico | Alto (informacional) | Médio (páginas dinâmicas concorrem com gigantes) | **Muito Alto** (comercial + comparativo + informacional) |
| Potencial de monetização | AdSense + afiliados médios | Afiliados altos (menor AdSense) | **Equilíbrio ideal: Afiliados + AdSense** |
| Experiência do usuário | Boa leitura | Útil para quem já sabe o SKU | **Excelente para quem ainda está decidindo** |
| Escalabilidade | Alta | Cara e frágil (mudanças de API/preço) | **Alta** (clusters modulares) |
| Custo operacional | Baixo | Alto (workers, banco, proxies, APIs) | **Muito Baixo no MVP** |
| Facilidade de automação | Média | Complexa e sujeita a bloqueios | **Gradual e modular (adaptadores oficiais + CSV)** |
| Manutenção | Baixa | Alta (preços quebrados queimam confiança) | **Baixa/Média** |
| Compatibilidade com AdSense | Excelente | Baixa (risco de conteúdo fino) | **Excelente** (conteúdo original rico) |

---

## 2. Decisão Oficial: **Modelo C (MVP Comercial)**

O **Crivo Certo** (anteriormente *Afiliados ML*) adota o **Modelo C — Portal Híbrido de Rankings, Comparativos e Recomendações Editoriais**.

### Por que NÃO construir um comparador de preços em tempo real agora?
- O **Mercado Livre** não oferece API pública oficial de afiliados e restringe buscas abertas na API comercial (`PolicyAgent` / HTTP 403).
- A **Amazon Brasil** exige **10 vendas qualificadas nos últimos 30 dias** para liberar acesso à **Creators API** (sucessora da PA-API 5.0).
- Exibir preços desatualizados ou raspados viola termos de parceiros e destrói a confiança do consumidor.

Por isso, o MVP compara **especificações oficiais, critérios práticos, prós/contras e perfis recomendados**, direcionando o usuário de forma transparente para conferir o valor e estoque atual diretamente no Mercado Livre, Shopee e Amazon.

---

## 3. Avaliação de Banco de Dados / Persistência

| Solução | Custo MVP | Manutenção | Integração Vercel | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Módulos TypeScript em `data/` + Zod + Git** | **Zero** | Mínima (CI/CD + PRs + rollback via Git) | **Nativa** (SSG ultra rápido, sem cold-start de DB) | **IMPLEMENTADO (MVP atual)** |
| **Supabase PostgreSQL** | Free tier generoso | Média (painel, RLS, backups) | Excelente | Blueprint pronto em `db/schema.sql` |
| **Neon PostgreSQL** | Free tier serverless | Baixa/Média (branching SQL) | Excelente (integração nativa Vercel) | Blueprint pronto em `db/schema.sql` |

### Decisão de arquitetura
- **No MVP (agora)**: manter `data/*.ts` validado por Zod — zero custo, zero risco de vazamento de banco, zero escrita em filesystem efêmero da Vercel e geração estática instantânea (`53/53` páginas no build).
- **Gatilho para migração (Fase P2)**: migrar para **Supabase** ou **Neon PostgreSQL** usando o blueprint [db/schema.sql](file:///c:/repositorios/afiliado-ml/db/schema.sql) e o contrato [types.ts](file:///c:/repositorios/afiliado-ml/lib/storage/types.ts) quando houver múltiplos editores simultâneos ou dezenas de atualizações diárias via APIs oficiais aprovadas.
